const fs = require('node:fs');
const vm = require('node:vm');

/* 从 assets/app.js 里原样抽出 API_BASE 的求值逻辑，避免测试代码和实现漂移 */
const appSrc = fs.readFileSync('assets/app.js', 'utf8');

function slice(fromMarker, toMarker) {
  const s = appSrc.indexOf(fromMarker);
  if (s < 0) throw new Error('没找到片段：' + fromMarker);
  const e = appSrc.indexOf(toMarker, s) + toMarker.length;
  if (e < toMarker.length) throw new Error('片段没闭合：' + fromMarker);
  return appSrc.slice(s, e);
}

/* API_BASE 依赖这两个判定函数，一起抽出来，保证测的就是线上同一份代码 */
const HELPERS = [
  slice('function servedByStaticHost() {', '\n  }'),
  slice('function servedByOwnBackend() {', '\n  }')
].join('\n');
const API_BASE_SRC = slice('var API_BASE = (function () {', '})();');
console.log('抽到的实现片段：\n' + HELPERS + '\n' + API_BASE_SRC + '\n' + '-'.repeat(70));

function run(cfgJs, opt) {
  const o = opt || {};
  const sandbox = {
    window: {},
    location: {
      search: o.search || '',
      protocol: o.protocol || 'https:',
      hostname: o.hostname === undefined ? 'gtxyl051127-star.github.io' : o.hostname
    },
    URLSearchParams: URLSearchParams
  };
  vm.createContext(sandbox);
  if (cfgJs) vm.runInContext(cfgJs, sandbox);
  return vm.runInContext(
    '(function(){' + HELPERS + '\n' + API_BASE_SRC + '\nreturn API_BASE; })()',
    sandbox
  );
}

const cfgReal = fs.readFileSync('assets/config.js', 'utf8');
/* 用例需要「空配置」和「填了别的地址」两个变体，都从真实文件里按行替换得来，
   这样 config.js 里当前填的是哪个域名都不影响用例 */
const cfgEmpty = cfgReal.replace(/apiBase:\s*'[^']*'/, "apiBase: ''");
const cfgSet = cfgReal.replace(/apiBase:\s*'[^']*'/, "apiBase: 'https://meihua-api.onrender.com/'");
if (cfgEmpty === cfgReal || cfgSet === cfgReal) throw new Error("替换失败：config.js 里没找到 apiBase: '...'");

const GHP = 'gtxyl051127-star.github.io';
const cases = [
  // [说明, 配置, 选项, 期望]
  ['Pages 页面 + 填了后端', cfgSet, { hostname: GHP }, 'https://meihua-api.onrender.com'],
  ['Pages 页面 + 空配置', cfgEmpty, { hostname: GHP }, ''],
  ['Pages 页面 + ?api 优先', cfgSet, { hostname: GHP, search: '?api=https://other.example.com/' }, 'https://other.example.com'],
  ['api 自有域名发页面', cfgSet, { hostname: 'api.gtxyl.com' }, ''],
  ['serveo 隧道发页面', cfgSet, { hostname: 'meihualong.serveousercontent.com' }, ''],
  ['trycloudflare 发页面', cfgSet, { hostname: 'terrain-outsourcing-nobody-dec.trycloudflare.com' }, ''],
  ['localhost 打开', cfgSet, { hostname: 'localhost', protocol: 'http:' }, ''],
  ['局域网 IP 打开', cfgSet, { hostname: '192.168.1.9', protocol: 'http:' }, ''],
  ['file:// 双击打开', cfgSet, { hostname: '', protocol: 'file:' }, 'https://meihua-api.onrender.com'],
  ['file:// 且空配置', cfgEmpty, { hostname: '', protocol: 'file:' }, 'http://127.0.0.1:8080']
];

let bad = 0;
for (const [name, cfg, opt, want] of cases) {
  const got = run(cfg, opt);
  const ok = got === want;
  if (!ok) bad++;
  console.log((ok ? 'PASS  ' : 'FAIL  ') + name + '  => ' + JSON.stringify(got) +
    (ok ? '' : '  期望 ' + JSON.stringify(want)));
}
console.log('-'.repeat(70));
console.log(bad === 0 ? '全部 ' + cases.length + ' 条分支通过' : bad + ' 条失败');
process.exit(bad === 0 ? 0 : 1);
