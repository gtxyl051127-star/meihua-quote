/* ==========================================================================
 * 梅花伞 · 定制报价系统 —— 本地服务端 (server.js)
 * --------------------------------------------------------------------------
 * 零依赖：只用 Node 内置模块（node:http / node:sqlite / node:crypto）。
 * 启动：  node server.js        或   npm start
 * 数据库：./data/meihua.db      （SQLite，随服务自动建表、自动种入演示账号）
 *
 * 角色：
 *   customer 客户     —— 用手机号登录，选配 → 出报价单 → 存在自己名下
 *   rep      业务员   —— 用 4 位工号登录，看全部历史报价单并跟进客户
 *   admin    管理员   —— 用账号 admin 登录，只看订单、不管报价；可增删改业务员账号
 * 数据口径：报价单按下单日期（Asia/Shanghai）归档，索引在 order_date 上。
 * ========================================================================== */
'use strict';

const http = require('node:http');
const os = require('node:os');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || '0.0.0.0';
/* 数据库目录：本地默认 ./data。托管平台（Render / Fly.io / Railway）把持久磁盘
   挂到别处时，用环境变量 DATA_DIR 指过去，例如 DATA_DIR=/var/data */
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(ROOT, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

/* 口令最短长度：新注册、新开业务员、改密码都按这个来。
   老账号的短密码照样能登录（登录不校验长度），下次改密码时才提升。 */
const PWD_MIN = 6;

/* ------------------------------------------------------- 登录失败限流 */
/* 同一来源 IP + 同一账号，15 分钟内连续失败 5 次就锁 15 分钟。
   只挡暴力猜密码，不影响正常手误：登录成功即清零。 */
const LOGIN_FAIL_MAX = 5;
const LOGIN_FAIL_WINDOW = 15 * 60 * 1000;
const loginFails = new Map();          // key -> { n, first, until }

function clientIp(req) {
  const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const ip = xf || (req.socket && req.socket.remoteAddress) || 'unknown';
  return ip.replace(/^::ffff:/, '');
}
function loginKey(req, role, acc) {
  return clientIp(req) + '|' + role + '|' + String(acc || '').toLowerCase();
}
function loginLockLeft(key) {
  const rec = loginFails.get(key);
  if (!rec) return 0;
  const left = rec.until - Date.now();
  if (left > 0) return left;
  if (Date.now() - rec.first > LOGIN_FAIL_WINDOW) loginFails.delete(key);
  return 0;
}
function noteLoginFail(key) {
  const now = Date.now();
  let rec = loginFails.get(key);
  if (!rec || now - rec.first > LOGIN_FAIL_WINDOW) rec = { n: 0, first: now, until: 0 };
  rec.n += 1;
  if (rec.n >= LOGIN_FAIL_MAX) rec.until = now + LOGIN_FAIL_WINDOW;
  loginFails.set(key, rec);
  /* 防止 Map 无限膨胀 */
  if (loginFails.size > 5000) {
    for (const [k, v] of loginFails) if (v.until < now && now - v.first > LOGIN_FAIL_WINDOW) loginFails.delete(k);
  }
}
function clearLoginFail(key) { loginFails.delete(key); }

const db = new DatabaseSync(path.join(DATA_DIR, 'meihua.db'));

/* --------------------------------------------------------------- 建表 */
db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS users (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    role        TEXT NOT NULL,            -- customer | rep | admin
    name        TEXT NOT NULL,
    phone       TEXT,                     -- 客户登录手机号
    email       TEXT,                     -- 客户登录邮箱（可与手机号二选一登录）
    code        TEXT,                     -- 业务员工号（4 位）／管理员登录名 admin
    company     TEXT,
    city        TEXT,
    pwd_hash    TEXT NOT NULL,
    pwd_salt    TEXT NOT NULL,
    created_at  TEXT NOT NULL
  );
  CREATE UNIQUE INDEX IF NOT EXISTS ix_user_phone ON users(phone) WHERE phone IS NOT NULL;
  CREATE UNIQUE INDEX IF NOT EXISTS ix_user_code  ON users(code)  WHERE code  IS NOT NULL;

  CREATE TABLE IF NOT EXISTS sessions (
    token       TEXT PRIMARY KEY,
    user_id     INTEGER NOT NULL,
    role        TEXT NOT NULL,
    created_at  TEXT NOT NULL,
    expires_at  TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS quotes (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    no           TEXT NOT NULL UNIQUE,
    order_date   TEXT NOT NULL,           -- 下单日期 YYYY-MM-DD（Asia/Shanghai）
    created_at   TEXT NOT NULL,
    customer_id  INTEGER,
    company      TEXT,
    contact      TEXT,
    phone        TEXT,
    im           TEXT,
    city         TEXT,
    due          TEXT,
    memo         TEXT,
    rep_id       INTEGER,
    rep_name     TEXT,
    rep_code     TEXT,
    summary      TEXT,
    cfg          TEXT,                    -- 配置 JSON
    qty          INTEGER,
    unit         REAL,
    total        REAL,
    status       TEXT NOT NULL DEFAULT 'new',
    action       TEXT,
    updated_at   TEXT
  );
  CREATE INDEX IF NOT EXISTS ix_quote_date  ON quotes(order_date);
  CREATE INDEX IF NOT EXISTS ix_quote_cust  ON quotes(customer_id);
  CREATE INDEX IF NOT EXISTS ix_quote_rep   ON quotes(rep_id);
  CREATE INDEX IF NOT EXISTS ix_quote_state ON quotes(status);
`);

/* 轻量迁移：老库补 email 列（客户下单邮箱，必填） */
(function migrate() {
  const cols = db.prepare('PRAGMA table_info(quotes)').all().map(c => c.name);
  if (!cols.includes('email')) db.exec('ALTER TABLE quotes ADD COLUMN email TEXT');
  /* 客户账号补登录邮箱（手机号或邮箱都能登），建唯一索引防止两个账号抢同一邮箱 */
  const ucols = db.prepare('PRAGMA table_info(users)').all().map(c => c.name);
  if (!ucols.includes('email')) db.exec('ALTER TABLE users ADD COLUMN email TEXT');
  db.exec(`CREATE UNIQUE INDEX IF NOT EXISTS ix_user_email ON users(lower(email)) WHERE email IS NOT NULL`);
  db.exec(`CREATE INDEX IF NOT EXISTS ix_quote_email ON quotes(email)`);
})();

/* ----------------------------------------------------------- 口令散列 */
function hashPwd(pwd, salt) {
  const s = salt || crypto.randomBytes(8).toString('hex');
  const h = crypto.scryptSync(String(pwd), s, 32).toString('hex');
  return { salt: s, hash: h };
}
function verifyPwd(pwd, salt, hash) {
  const h = crypto.scryptSync(String(pwd), salt, 32).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(h, 'hex'), Buffer.from(hash, 'hex'));
}
function nowISO() { return new Date().toISOString(); }

/* Asia/Shanghai 的当天日期，用于「下单日期」归档 */
function todayCN(d) {
  const t = d ? new Date(d) : new Date();
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(t);
}

/* ----------------------------------------------------------- 邮箱规范化 */
/* 客户可能从 Excel / 微信里粘过来：全角＠、全角字母数字、全角句点、前后空格、
   <> 括号、域名末尾多一个点。这里统一洗干净再校验，全国各家的邮箱（QQ、163、
   126、企业邮、政府/学校域名、.com.cn 多级域名、手机号邮箱、中文域名）都放行，
   只挡明显打错的（漏 @、漏后缀、连续点、@ 两边有空格等）。 */
function normEmail(v) {
  let s = String(v == null ? '' : v);
  s = s.replace(/[\uFF01-\uFF5E]/g, ch =>          // 全角 ASCII → 半角
    String.fromCharCode(ch.charCodeAt(0) - 0xFEE0));
  s = s.replace(/[\u3002\uFE52]/g, '.');            // 。﹒ → .
  s = s.replace(/[\u3000\u00A0]/g, ' ');            // 全角空格 → 普通空格
  s = s.trim().replace(/^[<（("']+|[>）)"']+$/g, ''); // 去掉 <> （ ） 引号包裹
  s = s.replace(/\s*@\s*/g, '@');                   // 清掉 @ 两边的空格
  s = s.replace(/\.+$/, '');                        // 域名末尾多余的句点
  return s.trim();
}
function isEmail(v) {
  const s = normEmail(v);
  if (!s || s.length > 100) return false;
  if (/\s/.test(s)) return false;                               // 不允许任何空格
  if ((s.match(/@/g) || []).length !== 1) return false;         // 必须且只有一个 @
  const [name, domain] = s.split('@');
  if (!name || name.length > 64) return false;
  if (!/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.\-\u4e00-\u9fa5]+$/.test(name)) return false;
  if (/^\.|\.$|\.\./.test(name)) return false;                   // 首尾点、连续点
  if (!domain || !domain.includes('.')) return false;            // 必须有域名后缀
  if (/^[.\-]|[.\-]$|\.\./.test(domain)) return false;
  const labels = domain.split('.');
  if (labels.some(l => !l || l.length > 63)) return false;
  const tld = labels[labels.length - 1];
  if (!/^[A-Za-z\u4e00-\u9fa5]{2,}$/.test(tld)) return false;     // 顶级域至少两位字母/中文
  return /^[A-Za-z0-9.\-\u4e00-\u9fa5]+$/.test(domain);
}

/* --------------------------------------------------------------- 种子 */
/* 客户用手机号做唯一键，业务员用 4 位工号，管理员用登录名（都存在 code 列） */
function accountTaken(role) { return role !== 'customer'; }

function seedUser(role, name, pwd, extra) {
  const e = extra || {};
  const byCode = accountTaken(role);
  const key = byCode ? e.code : (e.phone || e.email);
  const col = byCode ? 'code' : (e.phone ? 'phone' : 'email');
  const hit = db.prepare(`SELECT id FROM users WHERE role = ? AND ${col} = ?`).get(role, key);
  if (hit) return hit.id;
  const { salt, hash } = hashPwd(pwd);
  const r = db.prepare(`INSERT INTO users (role, name, phone, email, code, company, city, pwd_hash, pwd_salt, created_at)
                        VALUES (?,?,?,?,?,?,?,?,?,?)`)
    .run(role, name, e.phone || null, e.email || null, e.code || null, e.company || null, e.city || null, hash, salt, nowISO());
  return Number(r.lastInsertRowid);
}

/* 演示数据：本地默认种入，方便直接点开看。公网部署时设 SEED_DEMO=0，
   只留管理员账号（密码用 ADMIN_PWD 指定），免得演示客户/业务员被人随手登进去。 */
const SEED_DEMO = String(process.env.SEED_DEMO || '1') !== '0';
const ADMIN_PWD = String(process.env.ADMIN_PWD || 'admin888');

seedUser('admin', '管理员', ADMIN_PWD, { code: 'admin' });
if (SEED_DEMO) {
  seedUser('rep', '王琳', '8888', { code: '1024' });
  seedUser('rep', '陈昊', '8888', { code: '2088' });
  seedUser('rep', '李梦', '8888', { code: '3007' });
  seedUser('customer', '王小姐', '8888', { phone: '13800000001', email: 'wang@qq.com', company: '杭州云栖文创有限公司', city: '杭州' });
  seedUser('customer', '周先生', '8888', { phone: '13900000002', email: 'zhou@163.com', company: '苏州锦鲤礼品有限公司', city: '苏州' });
}

/* --------------------------------------------------------------- 工具 */
function json(res, code, obj) {
  const body = JSON.stringify(obj);
  const head = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  };
  /* 接口也压缩：订单列表一次就是 6KB，压完只剩 1.3KB。
     走隧道的时候这点体积极其要命 —— 每个请求的底价都在 1 秒左右，
     能少一个来回就少一秒。 */
  if (res.req && body.length >= GZ_MIN && /\bgzip\b/.test(String(res.req.headers['accept-encoding'] || ''))) {
    try {
      const z = zlib.gzipSync(Buffer.from(body), { level: 6 });
      head['Content-Encoding'] = 'gzip';
      head['Vary'] = 'Accept-Encoding';
      head['Content-Length'] = z.length;
      res.writeHead(code, head);
      return res.end(z);
    } catch (e) { /* 压不了就发明文，绝不因此报错 */ }
  }
  head['Content-Length'] = Buffer.byteLength(body);
  res.writeHead(code, head);
  res.end(body);
}
function fail(res, code, msg) { json(res, code, { ok: false, error: msg }); }

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const cap = limit || 512 * 1024;
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > cap) { reject(new Error('请求体过大')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
      catch (e) { reject(new Error('请求不是合法 JSON')); }
    });
    req.on('error', reject);
  });
}

function currentUser(req) {
  /* 令牌优先从 Authorization 头读；没有就读查询串上的 _t。
     前端为了让请求变成「CORS 简单请求」、免掉 OPTIONS 预检，
     跨源时把令牌放在 URL 上（详见 assets/app.js 的 api()）。
     两种都认，同源入口照旧用头。 */
  const h = String(req.headers.authorization || '');
  let token = h.replace(/^Bearer\s+/i, '').trim();
  if (!token) {
    try {
      const u = new URL(req.url, 'http://localhost');
      token = String(u.searchParams.get('_t') || '').trim();
    } catch (e) { /* 畸形 URL 就当没带令牌 */ }
  }
  if (!token) return null;
  const row = db.prepare(
    `SELECT u.id, u.role, u.name, u.phone, u.email, u.code, u.company, u.city, s.token
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token = ? AND s.expires_at > ?`
  ).get(token, nowISO());
  return row || null;
}

function issueSession(user) {
  const token = crypto.randomBytes(24).toString('hex');
  const exp = new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(); // 14 天
  db.prepare('INSERT INTO sessions (token, user_id, role, created_at, expires_at) VALUES (?,?,?,?,?)')
    .run(token, user.id, user.role, nowISO(), exp);
  return { token, expiresAt: exp };
}

function publicUser(u) {
  return { id: u.id, role: u.role, name: u.name, phone: u.phone, email: u.email, code: u.code, company: u.company, city: u.city };
}

function nextQuoteNo(orderDate) {
  const head = 'MH' + orderDate.replace(/-/g, '') + '-';
  /* 取当天已有的最大流水号 +1；不能用 COUNT，删过单之后会重号撞 UNIQUE */
  const row = db.prepare("SELECT MAX(CAST(substr(no, ?) AS INTEGER)) AS mx FROM quotes WHERE no LIKE ?")
    .get(head.length + 1, head + '%');
  const seq = String((Number(row && row.mx) || 0) + 1).padStart(3, '0');
  return head + seq;
}

function shapeQuote(row) {
  if (!row) return null;
  let cfg = null;
  try { cfg = row.cfg ? JSON.parse(row.cfg) : null; } catch (e) { cfg = null; }
  return {
    id: row.id, no: row.no,
    orderDate: row.order_date, ts: row.created_at, updatedAt: row.updated_at,
    customerId: row.customer_id,
    company: row.company, contact: row.contact, phone: row.phone, im: row.im,
    email: row.email, city: row.city, due: row.due, memo: row.memo,
    repId: row.rep_id, repName: row.rep_name, repCode: row.rep_code,
    summary: row.summary, cfg: cfg,
    qty: row.qty, unit: row.unit, total: row.total,
    status: row.status, action: row.action
  };
}

/* 一次把「登录 / 恢复会话」需要的订单数据全打包。
   隧道只有十几 KB/s，登录后单独再打一次 /quotes 要多花 0.7–1.6 秒，
   而登录响应本来就要回传，顺手带上就是省掉一次完整往返。 */
function bootPayload(u) {
  const where = [];
  const args = [];
  if (u.role === 'customer') { where.push('customer_id = ?'); args.push(u.id); }
  const items = db.prepare(
    `SELECT * FROM quotes ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
     ORDER BY order_date DESC, id DESC LIMIT 500`
  ).all(...args).map(shapeQuote);

  const stat = db.prepare(
    `SELECT status, COUNT(*) AS c FROM quotes ${u.role === 'customer' ? 'WHERE customer_id = ?' : ''} GROUP BY status`
  ).all(...(u.role === 'customer' ? [u.id] : []));
  const stats = { all: 0, new: 0, quoted: 0, follow: 0, won: 0, lost: 0 };
  stat.forEach((s) => { stats[s.status] = s.c; stats.all += s.c; });

  const byDay = db.prepare(
    `SELECT order_date AS d, COUNT(*) AS c, SUM(total) AS amt FROM quotes
     ${u.role === 'customer' ? 'WHERE customer_id = ?' : ''}
     GROUP BY order_date ORDER BY order_date DESC LIMIT 60`
  ).all(...(u.role === 'customer' ? [u.id] : []));

  return { items, stats, byDay };
}

/* --------------------------------------------------------------- 路由 */
const STATUSES = ['new', 'quoted', 'follow', 'won', 'lost'];
/* 写库的跟进备注用中文状态名，前端切英文时整句可被词表逐段翻译 */
const STATUS_LABEL = { new: '待跟进', quoted: '已报价', follow: '跟进中', won: '已成单', lost: '已丢单' };

/* 跨域：前端部署在 GitHub Pages（另一个域名）时必须放行。
   默认回显请求来源，任何静态托管地址都能用；想收紧就设 CORS_ORIGINS，
   逗号分隔，例如 CORS_ORIGINS=https://abc.github.io,https://meihua.example.com */
const CORS_ORIGINS = String(process.env.CORS_ORIGINS || '')
  .split(',').map(s => s.trim().replace(/\/+$/, '')).filter(Boolean);

/* 本机 / 局域网 / 静态托管一律默认放行：
   页面可能从 GitHub Pages、隧道域名、http://127.0.0.1:8080、
   或 http://192.168.x.x:8080（同事的电脑、手机同网段）打开，
   这些都不该要求用户去设环境变量。 */
function isLocalOrLan(origin) {
  if (/^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?$/.test(origin)) return true;
  /* 私有网段：10.x / 172.16-31.x / 192.168.x，任意端口 */
  if (/^https?:\/\/(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3})(:\d+)?$/.test(origin)) return true;
  return false;
}

function allowOrigin(origin) {
  if (!origin) return '*';
  /* 直接双击 index.html（file://）时浏览器发的 Origin 字面量就是 "null"。
     本地小工具，一并放行，免得用户双击打开后登不进去。 */
  if (origin === 'null') return 'null';
  if (isLocalOrLan(origin)) return origin;
  if (/^https:\/\/([a-z0-9-]+\.)*github\.io$/.test(origin)) return origin;
  /* serveo 隧道：固定子域（meihua2026.serveo.net）以及每次分配的
     *.serveousercontent.com。页面可能由隧道发出（同源，走不到这里），
     也可能从 GitHub Pages 打开再来调这个接口（跨源，必须放行）。 */
  if (/^https:\/\/([a-z0-9-]+\.)*serveo\.net$/.test(origin)) return origin;
  if (/^https:\/\/[a-z0-9-]+\.serveousercontent\.com$/.test(origin)) return origin;
  /* Cloudflare 隧道：临时隧道（*.trycloudflare.com，每次重启会变）和
     命名隧道绑定的自有域名、以及 Cloudflare 的 cfargotunnel 域名。
     页面由隧道直接发出时是同源、走不到这里；这里管的是「页面在 GitHub Pages、
     接口在隧道」那种跨源调用的情形 —— 不写死具体子域，否则换个隧道就登不进去。 */
  if (/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/.test(origin)) return origin;
  if (/^https:\/\/([a-z0-9-]+\.)*cfargotunnel\.com$/.test(origin)) return origin;
  /* 自有域名 gtxyl.com（命名隧道绑定的正式地址）：页面仍可能从 GitHub Pages
     打开再来调 https://api.gtxyl.com，属于跨源，必须放行。 */
  if (/^https:\/\/([a-z0-9-]+\.)*gtxyl\.com$/.test(origin)) return origin;
  if (CORS_ORIGINS.indexOf(origin) >= 0) return origin;
  /* 不认识的来源：不回 Access-Control-Allow-Origin（而不是回一个别的域名）。
     回一个对不上的值会让浏览器报「含糊的 CORS 错误」，语义也更错。 */
  return null;
}

async function handleApi(req, res, url) {
  const p = url.pathname.replace(/^\/api/, '') || '/';
  const m = req.method;

  /* 允许前端部署在别的域名（GitHub Pages / 自建站点）时跨源访问 */
  const acao = allowOrigin(req.headers.origin);
  if (acao) res.setHeader('Access-Control-Allow-Origin', acao);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Max-Age', '86400');
  if (m === 'OPTIONS') { res.writeHead(204); return res.end(); }

  /* ---------- 健康检查（托管平台探活 + 前端自检用） ---------- */
  if (p === '/health' && m === 'GET') {
    return json(res, 200, { ok: true, service: 'meihua-quote', time: nowISO() });
  }

  /* ---------- 登录 / 注册 ---------- */
  /* 客户账号：手机号、邮箱至少留一个，两个都填就两个都能用来登录 */
  function pickCustomerKey(b) {
    const phoneRaw = normEmail(String(b.phone || b.account || '').trim());  // 顺手洗全角＠、。
    const emailRaw = normEmail(String(b.email || '').trim());
    const looksEmail = emailRaw || (/@/.test(phoneRaw) ? phoneRaw : '');
    const phone = /@/.test(phoneRaw) ? '' : phoneRaw.replace(/[^\d]/g, '');
    const email = normEmail(looksEmail);
    return { phone, email };
  }

  if (p === '/auth/register' && m === 'POST') {
    const b = await readBody(req);
    const pwd = String(b.pwd || '');
    const { phone, email } = pickCustomerKey(b);
    if (!phone && !email) return fail(res, 400, '请填写手机号或邮箱，两者至少填一个');
    if (phone && !/^1\d{10}$/.test(phone)) return fail(res, 400, '手机号需为 11 位，例如 13800000001');
    if (email && !isEmail(email)) return fail(res, 400, '邮箱格式不正确，请检查是否有 @ 和域名，例如 li@company.com');
    if (pwd.length < PWD_MIN) return fail(res, 400, '密码至少 ' + PWD_MIN + ' 位');
    if (phone) {
      const dup = db.prepare("SELECT id FROM users WHERE role='customer' AND phone = ?").get(phone);
      if (dup) return fail(res, 409, '该手机号已注册，请直接登录');
    }
    if (email) {
      const dup = db.prepare("SELECT id FROM users WHERE role='customer' AND lower(email) = lower(?)").get(email);
      if (dup) return fail(res, 409, '该邮箱已注册，请直接登录');
    }
    const name = String(b.name || '').trim() || ('客户' + (phone ? phone.slice(-4) : email.split('@')[0].slice(0, 8)));
    const { salt, hash } = hashPwd(pwd);
    const r = db.prepare(`INSERT INTO users (role, name, phone, email, code, company, city, pwd_hash, pwd_salt, created_at)
                         VALUES ('customer',?,?,?,NULL,?,?,?,?,?)`)
      .run(name, phone || null, email || null, String(b.company || ''), String(b.city || ''), hash, salt, nowISO());
    const u = db.prepare('SELECT * FROM users WHERE id = ?').get(Number(r.lastInsertRowid));
    return json(res, 200, { ok: true, user: publicUser(u), session: issueSession(u), created: true, boot: bootPayload(u) });
  }

  if (p === '/auth/login' && m === 'POST') {
    const b = await readBody(req);
    const role = b.role === 'rep' ? 'rep' : (b.role === 'admin' ? 'admin' : 'customer');
    const pwd = String(b.pwd || '');
    const accShown = String(b.code || b.phone || b.account || '').trim();
    const lk = loginKey(req, role, accShown);

    /* 失败计数：同一个 IP 猜同一个账号，超过 5 次先锁 15 分钟 */
    const locked = loginLockLeft(lk);
    if (locked > 0) {
      const mins = Math.ceil(locked / 60000);
      res.setHeader('Retry-After', String(Math.ceil(locked / 1000)));
      return fail(res, 429, '密码错误次数过多，请 ' + mins + ' 分钟后再试');
    }
    const bad = (code, msg) => { noteLoginFail(lk); return fail(res, code, msg); };

    if (role === 'admin') {
      const acc = String(b.code || '').trim().toLowerCase();
      if (!acc) return fail(res, 400, '请输入管理员账号');
      const u = db.prepare("SELECT * FROM users WHERE role='admin' AND lower(code) = ?").get(acc);
      if (!u) return bad(404, '管理员账号不存在');
      if (!pwd || !verifyPwd(pwd, u.pwd_salt, u.pwd_hash)) return bad(401, '密码不正确');
      clearLoginFail(lk);
      return json(res, 200, { ok: true, user: publicUser(u), session: issueSession(u), boot: bootPayload(u) });
    }
    if (role === 'rep') {
      const code = String(b.code || '').trim();
      if (!/^\d{4}$/.test(code)) return fail(res, 400, '工号需为 4 位数字');
      const u = db.prepare("SELECT * FROM users WHERE role='rep' AND code = ?").get(code);
      if (!u) return bad(404, '工号不存在，请联系管理员开通');
      if (!pwd || !verifyPwd(pwd, u.pwd_salt, u.pwd_hash)) return bad(401, '密码不正确');
      clearLoginFail(lk);
      return json(res, 200, { ok: true, user: publicUser(u), session: issueSession(u), boot: bootPayload(u) });
    }

    /* 客户：手机号或邮箱都能登（有 @ 就按邮箱查，否则按手机号查） */
    const raw = normEmail(String(b.phone || b.account || '').trim());  // 全角＠、。先洗成半角
    const asEmail = raw;
    if (raw.includes('@')) {
      if (!isEmail(asEmail)) return fail(res, 400, '邮箱格式不正确，请检查是否有 @ 和域名');
      if (!pwd) return fail(res, 400, '请输入密码');
      const u = db.prepare("SELECT * FROM users WHERE role='customer' AND lower(email) = lower(?)").get(asEmail);
      if (!u) return bad(404, '该邮箱还没有注册，请先点「注册新账号」');
      if (!verifyPwd(pwd, u.pwd_salt, u.pwd_hash)) return bad(401, '密码不正确');
      clearLoginFail(lk);
      return finishCustomerLogin(u, b);
    }

    const phone = raw.replace(/[^\d]/g, '');
    if (!/^1\d{10}$/.test(phone)) return fail(res, 400, '请输入 11 位手机号，或改用邮箱登录');
    if (!pwd) return fail(res, 400, '请输入密码');

    const u = db.prepare("SELECT * FROM users WHERE role='customer' AND phone = ?").get(phone);
    if (!u) return bad(404, '该手机号还没有注册，请先点「注册新账号」');
    if (!verifyPwd(pwd, u.pwd_salt, u.pwd_hash)) return bad(401, '密码不正确');
    clearLoginFail(lk);
    return finishCustomerLogin(u, b);
  }

  function finishCustomerLogin(u, b) {
    if (b.name || b.company) {
      db.prepare('UPDATE users SET name = COALESCE(NULLIF(?,\'\'), name), company = COALESCE(NULLIF(?,\'\'), company), city = COALESCE(NULLIF(?,\'\'), city) WHERE id = ?')
        .run(String(b.name || ''), String(b.company || ''), String(b.city || ''), u.id);
      const u2 = db.prepare('SELECT * FROM users WHERE id = ?').get(u.id);
      return json(res, 200, { ok: true, user: publicUser(u2), session: issueSession(u2), created: false, boot: bootPayload(u2) });
    }
    return json(res, 200, { ok: true, user: publicUser(u), session: issueSession(u), created: false, boot: bootPayload(u) });
  }

  if (p === '/auth/logout' && m === 'POST') {
    const u = currentUser(req);
    if (u) db.prepare('DELETE FROM sessions WHERE token = ?').run(u.token);
    return json(res, 200, { ok: true });
  }

  if (p === '/auth/me' && m === 'GET') {
    const u = currentUser(req);
    if (!u) return fail(res, 401, '未登录');
    return json(res, 200, { ok: true, user: publicUser(u), boot: bootPayload(u) });
  }

  /* ---------- 报价单 ---------- */
  if (p === '/quotes' && m === 'GET') {
    const u = currentUser(req);
    if (!u) return fail(res, 401, '未登录');

    const q = url.searchParams;
    const where = [];
    const args = [];
    if (u.role === 'customer') { where.push('customer_id = ?'); args.push(u.id); }
    else if (u.role === 'rep' && q.get('mine') === '1') { where.push('rep_id = ?'); args.push(u.id); }
    else if (q.get('rep')) { where.push('rep_code = ?'); args.push(String(q.get('rep'))); }

    const from = q.get('from'), to = q.get('to');
    if (from) { where.push('order_date >= ?'); args.push(from); }
    if (to) { where.push('order_date <= ?'); args.push(to); }

    const status = q.get('status');
    if (status && status !== 'all') { where.push('status = ?'); args.push(status); }

    const kw = (q.get('q') || '').trim();
    if (kw) {
      where.push('(no LIKE ? OR company LIKE ? OR contact LIKE ? OR phone LIKE ? OR email LIKE ? OR summary LIKE ? OR rep_name LIKE ? OR rep_code LIKE ?)');
      const like = '%' + kw + '%';
      args.push(like, like, like, like, like, like, like, like);
    }

    const sql = `SELECT * FROM quotes ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
                 ORDER BY order_date DESC, id DESC LIMIT 500`;
    const items = db.prepare(sql).all(...args).map(shapeQuote);

    const stat = db.prepare(
      `SELECT status, COUNT(*) AS c FROM quotes ${u.role === 'customer' ? 'WHERE customer_id = ?' : ''} GROUP BY status`
    ).all(...(u.role === 'customer' ? [u.id] : []));
    const stats = { all: 0, new: 0, quoted: 0, follow: 0, won: 0, lost: 0 };
    stat.forEach((s) => { stats[s.status] = s.c; stats.all += s.c; });

    // 按日汇总，供「按日期归档」视图
    const byDay = db.prepare(
      `SELECT order_date AS d, COUNT(*) AS c, SUM(total) AS amt FROM quotes
       ${u.role === 'customer' ? 'WHERE customer_id = ?' : ''}
       GROUP BY order_date ORDER BY order_date DESC LIMIT 60`
    ).all(...(u.role === 'customer' ? [u.id] : []));

    return json(res, 200, { ok: true, role: u.role, items, stats, byDay });
  }

  if (p === '/quotes' && m === 'POST') {
    const u = currentUser(req);
    if (!u) return fail(res, 401, '请先登录后再生成报价单');
    if (u.role === 'admin') return fail(res, 403, '管理员账号只查看订单，不参与报价，请用业务员账号代客报价');
    const b = await readBody(req);

    const lead = b.lead || {};
    const cfg = b.cfg || {};
    const qty = Math.max(1, Math.round(Number(b.qty) || 1));
    const unit = Number(b.unit) || 0;
    const total = Number(b.total) || 0;

    let customerId = null, company = String(lead.company || '').trim(),
        contact = String(lead.contact || '').trim(),
        phone = String(lead.phone || '').trim(),
        im = String(lead.im || '').trim(),
        email = String(lead.email || '').trim(),
        city = String(lead.city || '').trim(),
        due = String(lead.due || '').trim(),
        memo = String(lead.memo || '').trim();

    let repId = null, repName = '', repCode = '';

    if (u.role === 'customer') {
      customerId = u.id;
      phone = phone || u.phone || '';
      email = email || u.email || '';        // 邮箱注册的账号，下单时自动带上自己的邮箱
      company = company || u.company || '';
      contact = contact || u.name || '';
      city = city || u.city || '';
    } else {
      const code = String(b.repCode || u.code || '').trim();
      const rep = db.prepare("SELECT * FROM users WHERE role='rep' AND code = ?").get(code);
      if (!rep) return fail(res, 400, '归属业务员工号无效');
      repId = rep.id; repName = rep.name; repCode = rep.code;
    }

    if (!company || !contact || !phone) {
      return fail(res, 400, '客户名称、联系人、联系电话为必填项');
    }
    email = normEmail(email);
    if (!email) return fail(res, 400, '请填写客户邮箱，报价单与后续跟进都会用到');
    if (!isEmail(email)) return fail(res, 400, '邮箱格式不正确，请检查是否有 @ 和域名，例如 li@company.com');

    const orderDate = todayCN();
    const no = nextQuoteNo(orderDate);
    const status = u.role === 'customer' ? 'new' : 'quoted';

    const r = db.prepare(`INSERT INTO quotes
      (no, order_date, created_at, customer_id, company, contact, phone, im, email, city, due, memo,
       rep_id, rep_name, rep_code, summary, cfg, qty, unit, total, status, action, updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .run(no, orderDate, nowISO(), customerId, company, contact, phone, im, email, city, due, memo,
        repId, repName, repCode, String(b.summary || ''), JSON.stringify(cfg), qty, unit, total,
        status, u.role === 'customer' ? '客户自助生成报价单' : '业务员生成报价单', nowISO());

    const row = db.prepare('SELECT * FROM quotes WHERE id = ?').get(Number(r.lastInsertRowid));
    return json(res, 200, { ok: true, quote: shapeQuote(row) });
  }

  const idm = p.match(/^\/quotes\/(\d+)$/);
  if (idm && m === 'GET') {
    const u = currentUser(req);
    if (!u) return fail(res, 401, '未登录');
    const row = db.prepare('SELECT * FROM quotes WHERE id = ?').get(Number(idm[1]));
    if (!row) return fail(res, 404, '报价单不存在');
    if (u.role === 'customer' && row.customer_id !== u.id) return fail(res, 403, '无权查看他人报价单');
    return json(res, 200, { ok: true, quote: shapeQuote(row) });
  }

  if (idm && (m === 'PATCH' || m === 'PUT')) {
    const u = currentUser(req);
    if (!u) return fail(res, 401, '未登录');
    if (u.role === 'admin') return fail(res, 403, '管理员账号只查看订单，改状态请用业务员账号操作');
    const b = await readBody(req);
    const row = db.prepare('SELECT * FROM quotes WHERE id = ?').get(Number(idm[1]));
    if (!row) return fail(res, 404, '报价单不存在');

    if (u.role === 'customer') {
      if (row.customer_id !== u.id) return fail(res, 403, '无权修改他人报价单');
      const now = nowISO();
      db.prepare('UPDATE quotes SET im = ?, email = ?, city = ?, due = ?, memo = ?, updated_at = ? WHERE id = ?')
        .run(String(b.im != null ? b.im : row.im || ''),
          String(b.email != null ? b.email : row.email || ''),
          String(b.city != null ? b.city : row.city || ''),
          String(b.due != null ? b.due : row.due || ''), String(b.memo != null ? b.memo : row.memo || ''),
          now, row.id);
      return json(res, 200, { ok: true, quote: shapeQuote(db.prepare('SELECT * FROM quotes WHERE id = ?').get(row.id)) });
    }

    const status = b.status && STATUSES.indexOf(b.status) >= 0 ? b.status : row.status;
    const action = String(b.action || ('状态改为「' + (STATUS_LABEL[status] || status) + '」'));
    const repCode = String(b.repCode || row.rep_code || u.code || '');
    const rep = db.prepare("SELECT * FROM users WHERE role='rep' AND code = ?").get(repCode);
    db.prepare('UPDATE quotes SET status = ?, action = ?, rep_id = ?, rep_name = ?, rep_code = ?, updated_at = ? WHERE id = ?')
      .run(status, action, rep ? rep.id : row.rep_id, rep ? rep.name : row.rep_name, repCode, nowISO(), row.id);
    return json(res, 200, { ok: true, quote: shapeQuote(db.prepare('SELECT * FROM quotes WHERE id = ?').get(row.id)) });
  }

  /* ---------- 管理员：业务员账号管理 ---------- */
  const ADMIN_ONLY = () => {
    const u = currentUser(req);
    if (!u) { fail(res, 401, '未登录'); return null; }
    if (u.role !== 'admin') { fail(res, 403, '只有管理员可以管理业务员账号'); return null; }
    return u;
  };

  if (p === '/admin/reps' && m === 'GET') {
    if (!ADMIN_ONLY()) return;
    const rows = db.prepare("SELECT id, name, code, phone, company, city, created_at FROM users WHERE role='rep' ORDER BY code").all();
    const stat = db.prepare(`SELECT rep_code, COUNT(*) AS c, SUM(total) AS amt FROM quotes
                             WHERE rep_code IS NOT NULL AND rep_code <> '' GROUP BY rep_code`).all();
    const byCode = {};
    stat.forEach((s) => { byCode[s.rep_code] = { count: s.c, amount: s.amt || 0 }; });
    return json(res, 200, {
      ok: true,
      items: rows.map((r) => ({
        id: r.id, name: r.name, code: r.code, phone: r.phone,
        company: r.company, city: r.city, createdAt: r.created_at,
        orders: (byCode[r.code] && byCode[r.code].count) || 0,
        amount: (byCode[r.code] && byCode[r.code].amount) || 0
      }))
    });
  }

  if (p === '/admin/reps' && m === 'POST') {
    if (!ADMIN_ONLY()) return;
    const b = await readBody(req);
    const name = String(b.name || '').trim();
    const code = String(b.code || '').trim();
    const pwd = String(b.pwd || '888888');
    if (!name) return fail(res, 400, '请填写业务员姓名');
    if (!/^\d{4}$/.test(code)) return fail(res, 400, '工号需为 4 位数字');
    if (pwd.length < PWD_MIN) return fail(res, 400, '密码至少 ' + PWD_MIN + ' 位');
    const dup = db.prepare("SELECT id FROM users WHERE role='rep' AND code = ?").get(code);
    if (dup) return fail(res, 409, '工号 ' + code + ' 已被占用');
    const { salt, hash } = hashPwd(pwd);
    const r = db.prepare(`INSERT INTO users (role, name, phone, code, company, city, pwd_hash, pwd_salt, created_at)
                          VALUES ('rep',?,?,?,?,?,?,?,?)`)
      .run(name, String(b.phone || '') || null, code,
        String(b.company || '') || null, String(b.city || '') || null, hash, salt, nowISO());
    return json(res, 200, { ok: true, id: Number(r.lastInsertRowid), code });
  }

  const repm = p.match(/^\/admin\/reps\/(\d+)$/);
  if (repm && (m === 'PATCH' || m === 'PUT') && ADMIN_ONLY()) {
    const b = await readBody(req);
    const row = db.prepare("SELECT * FROM users WHERE role='rep' AND id = ?").get(Number(repm[1]));
    if (!row) return fail(res, 404, '业务员不存在');
    const code = b.code != null ? String(b.code).trim() : row.code;
    if (!/^\d{4}$/.test(code)) return fail(res, 400, '工号需为 4 位数字');
    if (code !== row.code) {
      const dup = db.prepare("SELECT id FROM users WHERE role='rep' AND code = ? AND id <> ?").get(code, row.id);
      if (dup) return fail(res, 409, '工号 ' + code + ' 已被占用');
      /* 业务员改了工号，历史报价单上的 rep_code 要一起跟过去 */
      db.prepare('UPDATE quotes SET rep_code = ?, rep_name = ? WHERE rep_code = ?')
        .run(code, String(b.name != null ? String(b.name).trim() || row.name : row.name), row.code);
    }
    const name = String(b.name != null ? String(b.name).trim() || row.name : row.name);
    const pwd = b.pwd != null ? String(b.pwd) : '';
    if (pwd && pwd.length < PWD_MIN) return fail(res, 400, '密码至少 ' + PWD_MIN + ' 位');
    if (pwd) {
      const { salt, hash } = hashPwd(pwd);
      db.prepare('UPDATE users SET name = ?, code = ?, phone = ?, company = ?, city = ?, pwd_hash = ?, pwd_salt = ? WHERE id = ?')
        .run(name, code, String(b.phone != null ? b.phone : row.phone || '') || null,
          String(b.company != null ? b.company : row.company || '') || null,
          String(b.city != null ? b.city : row.city || '') || null, hash, salt, row.id);
      db.prepare('DELETE FROM sessions WHERE user_id = ?').run(row.id);  // 改密码后旧登录态失效
    } else {
      db.prepare('UPDATE users SET name = ?, code = ?, phone = ?, company = ?, city = ? WHERE id = ?')
        .run(name, code, String(b.phone != null ? b.phone : row.phone || '') || null,
          String(b.company != null ? b.company : row.company || '') || null,
          String(b.city != null ? b.city : row.city || '') || null, row.id);
    }
    db.prepare('UPDATE quotes SET rep_name = ? WHERE rep_code = ?').run(name, code);
    return json(res, 200, { ok: true });
  }

  if (repm && m === 'DELETE' && ADMIN_ONLY()) {
    const row = db.prepare("SELECT * FROM users WHERE role='rep' AND id = ?").get(Number(repm[1]));
    if (!row) return fail(res, 404, '业务员不存在');
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(row.id);
    db.prepare('DELETE FROM users WHERE id = ?').run(row.id);
    /* 人和单不一起删：历史报价单留在台账里，标成「已离职」以免账目断档 */
    db.prepare("UPDATE quotes SET rep_id = NULL, rep_name = ? WHERE rep_code = ?")
      .run(row.name + '（已停用）', row.code);
    return json(res, 200, { ok: true });
  }

  return fail(res, 404, '接口不存在：' + p);
}

/* --------------------------------------------------------------- 静态 */
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8'
};

/* 只有这些目录/文件可以对外提供。data/ 里放着数据库和源码脚本，绝不能裸露。 */
const PUBLIC_DIRS = new Set(['assets']);
const PUBLIC_FILES = new Set(['index.html', 'favicon.ico', 'robots.txt']);
/* assets/ 下仍要挡掉的东西（备份、隐藏文件、构建中间产物） */
const DENY_EXT = /\.(db|db-wal|db-shm|sqlite|sqlite3|bak|log|md|exe|ps1|bat|cmd|map|tmp|env|key|pem|crt|pfx)$/i;

function isPublicPath(relPath) {
  const rel = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!rel) return false;
  const parts = rel.split('/');
  if (parts.some(p => !p || p === '.' || p === '..')) return false;
  if (parts.some(p => p.startsWith('.') || p.startsWith('_'))) return false;
  if (DENY_EXT.test(rel)) return false;
  if (parts.length === 1) return PUBLIC_FILES.has(rel);
  return PUBLIC_DIRS.has(parts[0]);
}

/* 静态资源压缩缓存：key = 路径|mtime|大小，文件一改就自动失效。
   之前的实测：这台机器对公网的出口只有 ~10-25KB/s，而首页一套资源
   明文有 273KB，不压缩就得等十几秒 —— 这是「点了没反应」的头号原因。 */
const gzCache = new Map();
const GZ_TYPES = /^(text\/|application\/(javascript|json)|image\/svg)/;
const GZ_MIN = 512;

function gzipCached(file, st) {
  const key = file + '|' + st.mtimeMs + '|' + st.size;
  const hit = gzCache.get(key);
  if (hit) return hit;
  const buf = zlib.gzipSync(fs.readFileSync(file), { level: 6 });
  /* 缓存别无限长：超过 200 个就整体丢掉重建 */
  if (gzCache.size > 200) gzCache.clear();
  gzCache.set(key, buf);
  return buf;
}

function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/' || rel === '') rel = '/index.html';

  if (!isPublicPath(rel)) {
    /* 不给探测者任何线索：一律 404，不说 forbidden */
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end('<h1>404</h1><p>页面不存在</p>');
  }

  const file = path.join(ROOT, path.normalize(rel).replace(/^([\\/])+/, ''));
  if (!file.startsWith(ROOT + path.sep) && file !== ROOT) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end('<h1>404</h1><p>页面不存在</p>');
  }

  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end('<h1>404</h1><p>页面不存在</p>');
    }

    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    /* 用「大小 + 修改时间」当 ETag：文件一改，标签就变，浏览器立刻拿新的。
       这样长缓存是安全的，也省掉每次上线都要用户手动刷新的麻烦。 */
    const etag = 'W/"' + st.size.toString(16) + '-' + Math.round(st.mtimeMs).toString(16) + '"';

    /* 缓存策略分两档 —— 这是「用着很卡」的主因之一：
       以前所有资源都发 no-cache，热缓存下浏览器仍需为每个文件回源一次
       协商，而隧道单次往返就是 450~500ms，6 个资源串起来 3 秒起步。
       资源文件名不带指纹，所以不能发 immutable；折中方案：
         · 入口页 index.html：no-cache（每次协商，保证新版本立刻可见）
         · 其余静态资源：max-age=300 + must-revalidate
           5 分钟内直接用本地副本（0 次往返），过期后走 ETag 协商，
           没变就是 304（几百字节），变了立刻拿到新文件。
       改版时只要 index.html 变了，里面的 ?v= 查询串也会跟着变，
       等于强制刷新子资源，不会被 5 分钟的窗口挡住。
    */
    const isEntry = rel === '/index.html';
    const headers = {
      'Content-Type': type,
      'Vary': 'Accept-Encoding',
      'ETag': etag,
      'Cache-Control': isEntry ? 'no-cache' : 'public, max-age=300, must-revalidate',
      'X-Content-Type-Options': 'nosniff'
    };

    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, headers);
      return res.end();
    }

    const acceptGzip = /\bgzip\b/.test(String(req.headers['accept-encoding'] || ''));
    if (acceptGzip && st.size >= GZ_MIN && GZ_TYPES.test(type)) {
      let body;
      try { body = gzipCached(file, st); }
      catch (e) { body = null; }
      if (body) {
        headers['Content-Encoding'] = 'gzip';
        headers['Content-Length'] = body.length;
        res.writeHead(200, headers);
        res.end(body);
        return;
      }
    }

    headers['Content-Length'] = st.size;
    res.writeHead(200, headers);
    fs.createReadStream(file).pipe(res);
  });
}

/* ---------------------------------------------------------------------------
 * 进程兜底：不许因为一个请求出错就把整个服务带走
 *
 * 这里以前只有一个包在 async 回调里的同步 try/catch —— 它拦不住 await 之后
 * 抛出的异常。Node 22 默认 --unhandled-rejections=throw，任何一个 Promise
 * 拒绝都会直接杀掉进程。看护日志里那两次「后端没在跑 -> 启动 node server.js」
 * 就是这么来的：客户正在下单，页面突然全白，看着就是「点了没反应」。
 *
 * 所以两件事都做：
 *   1. 处理器内部自己兜住每个请求的 rejection（下面 .catch）；
 *   2. 进程级再挂一层，万一还有漏网的，只记日志、不退出。
 * 宁可留一个报错日志，也不能让在线的人撞上「服务已停止」。
 * ------------------------------------------------------------------------- */
process.on('unhandledRejection', (reason) => {
  console.error('[unhandledRejection]', (reason && reason.stack) || reason);
});
process.on('uncaughtException', (err) => {
  console.error('[uncaughtException]', (err && err.stack) || err);
});

/* 前端脚本打包：assets/ 下的 5 个源文件合成 assets/bundle.js。
   每次启动都检查一遍，源文件比 bundle 新就自动重建 —— 这样改了 app.js
   忘了跑构建也不会把旧代码发给客户。构建失败不影响启动（用已有的 bundle）。 */
try {
  const bundler = require(path.join(__dirname, 'data', 'build_bundle.cjs'));
  if (bundler.isStale()) {
    const r = bundler.build();
    console.log('已重建 assets/bundle.js（' + r.bytes + ' 字节，合并 ' + r.files + ' 个源文件）');
  }
} catch (e) {
  console.error('[bundle] 构建跳过：' + (e && e.message));
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
    if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
    return serveStatic(req, res, url);
  } catch (err) {
    console.error('[api]', err && err.message);
    if (!res.headersSent) json(res, 500, { ok: false, error: String((err && err.message) || err) });
    else res.end();
  }
}).on('clientError', (err, socket) => {
  /* 浏览器提前掐断连接（用户关了标签、刷新）会走到这里。
     默认行为是销毁 socket，但如果不回一个 400 有些客户端会重试到天荒地老。 */
  if (socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
});

/* 局域网地址：给同一 WiFi 下的同事 / 手机用 */
function lanAddresses() {
  const out = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const ni of nets[name] || []) {
      if (ni.family === 'IPv4' && !ni.internal) out.push(ni.address);
    }
  }
  return out;
}

server.listen(PORT, HOST, () => {
  const lan = lanAddresses();
  console.log('梅花伞报价系统已启动');
  console.log('  本机访问：http://127.0.0.1:' + PORT + '/');
  if (lan.length) {
    lan.forEach((ip) => console.log('  局域网访问：http://' + ip + ':' + PORT + '/'));
  } else {
    console.log('  局域网访问：未检测到局域网 IP（可能没连 WiFi/网线）');
  }
  console.log('  监听地址：' + HOST + ':' + PORT + (HOST === '0.0.0.0' ? '（已对局域网开放）' : '（只允许本机）'));
  console.log('  数据库：' + path.join(DATA_DIR, 'meihua.db'));
  console.log('  演示账号：客户 13800000001 / 8888 · 业务员工号 1024 / 2088 / 3007，密码 8888');
});
