/* ==========================================================================
 * 梅花伞 · 定制报价系统 —— 前端交互 (app.js)
 * 依赖：pricing.js（window.UmbrellaPricing） + server.js 提供的 /api 接口
 *
 * 两种身份共用同一个页面：
 *   customer 客户  —— 选配 → 生成报价单 → 存入「我的报价单」（按日期归档）
 *   rep      业务员 —— 代客出单 + 「跟单台账」看全部历史报价单并联系客户
 * ========================================================================== */
(function () {
  'use strict';

  var P = window.UmbrellaPricing;
  var C = P.CATALOG;
  var state = Object.assign({}, P.DEFAULTS);

  var $ = function (id) { return document.getElementById(id); };
  /* 导出 / 复制的纯文本走 I18N 的词表（这些字符串不进 DOM，翻译引擎的
     MutationObserver 抓不到，必须手动过一次 tr()）。
     whole=true 表示 s 是拼好的整句：先看整句有没有词条，没有再按片段翻 —— 
     分片翻译会漏掉夹在中间的全角标点，英文里就会残留「。」。 */
  function T(s, whole) {
    var i = window.I18N;
    if (!i || !i.t) return String(s);
    if (whole && i.dict && i.dict[s] != null) return String(i.dict[s]);
    return i.t(String(s));
  }
  function langTag() {
    var i = window.I18N;
    return (i && i.lang === 'en') ? 'en-US' : 'zh-CN';
  }
  var el = function (tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  function priceTag(d) {
    if (!d) return '<span class="opt-price free">标配</span>';
    var txt = d > 0 ? '+' + P.money(d) : '−' + P.money(-d);
    return '<span class="opt-price ' + (d > 0 ? 'pos' : 'neg') + '">' + txt + '</span>';
  }
  function signed(d) { return d ? (d > 0 ? ' +' + P.money(d) : ' −' + P.money(-d)) : ''; }

  /* 页面是不是放在「纯静态托管」上（只发文件、不跑后端）？
     GitHub Pages / Netlify / Vercel / Cloudflare Pages 这类域名永远不会有接口，
     所以只能去 config.js 里找后端地址；其余域名（隧道域名、自己的服务器域名）
     一律优先同源 —— 页面既然是这个后端发出来的，接口就在同一个域名下。 */
  function servedByStaticHost() {
    var h = (location.hostname || '').toLowerCase();
    if (!h) return false;
    if (/(^|\.)github\.io$/.test(h)) return true;
    if (/(^|\.)gitlab\.io$/.test(h)) return true;
    if (/(^|\.)netlify\.app$/.test(h)) return true;
    if (/(^|\.)vercel\.app$/.test(h)) return true;
    if (/(^|\.)pages\.dev$/.test(h)) return true;
    if (/(^|\.)surge\.sh$/.test(h)) return true;
    return false;
  }

  /* ===================================================================== */
  /* 身份与接口                                                            */
  /* ===================================================================== */
  var TOKEN_KEY = 'plum-token-v2';
  var STORE_KEY = 'plum-umbrella-quote-v2';

  var me = null;                 // { id, role, name, phone, code, company, city }
  var token = '';
  var lead = {                   // 客户 / 跟单信息（两套面板共用一份）
    company: '', contact: '', phone: '', im: '', email: '', city: '', due: '', memo: ''
  };
  var records = [];              // 当前筛选结果（渲染用）
  var allRecords = [];           // 服务端返回的全量（本地筛选用）
  var stats = { all: 0, new: 0, quoted: 0, follow: 0, won: 0, lost: 0 };
  var activeRecord = null;       // 正在展示的那条记录
  var justOrdered = false;       // 刚下单成功：展示「关闭」而非导出 PDF
  var quoteNo = 'MH—';

  /* 改单模式：从报价单点「修改这张单」进来，结账面板变成编辑面板。
     保存前把改动项列出来给人确认，保存后立刻用返回的 quote 刷新页面。 */
  var editing = null;            // 正在修改的那条记录（null = 正常下单）
  var sheetRevs = [];            // 当前展示的报价单的修改记录
  var revOpen = false;           // 修改记录是否展开

  function isRep() { return !!me && me.role === 'rep'; }
  function isAdmin() { return !!me && me.role === 'admin'; }
  function isStaff() { return isRep() || isAdmin(); }   // 能看全量单据的账号

  /* 这张页面是不是由我们自己的 server.js 直接发出来的？
     是的话就走同源，不用管 config.js 里填的隧道地址 ——
     这样同事用 http://192.168.x.x:8080/、或云服务器 http://47.x.x.x:8080/
     打开都能直接登录。判断依据：页面来自 localhost 或某个 IP 字面量。
     静态托管（GitHub Pages / Netlify 等）永远跑在域名上，不会用裸 IP。 */
  function servedByOwnBackend() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return false;
    var h = location.hostname;
    if (!h) return false;
    if (h === 'localhost') return true;
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) return true;   // IPv4 字面量（含 127.0.0.1、192.168.x.x、公网 IP）
    if (h.charAt(0) === '[' || h.indexOf(':') >= 0) return true;  // IPv6 字面量
    return false;
  }

  /* 接口根地址，优先级从高到低：
     1. URL 上的 ?api=https://xxx  —— 临时指向别的后端，不改文件
     2. 页面由裸 IP / localhost 打开（= server.js 自己发的）→ 同源 ''，
        局域网 http://192.168.x.x:8080/ 、云服务器 http://47.x.x.x:8080/ 都走这条
     3. 页面域名正好就是配置里的后端域名（= 隧道域名直接发的页面）→ 同源 ''，
        这样 https://meihua.example.com/ 本身就是完整入口，不必再绕 GitHub Pages
     4. 页面不在静态托管上（隧道域名 / 自有域名，页面就是后端发的）→ 同源 ''
     5. assets/config.js 里的 window.PLUM_CONFIG.apiBase —— 前端在 GitHub Pages 时填这里
     6. 同源 '' —— 本地/局域网/自建服务器走这条
     7. 双击 index.html（file://）→ 兜底指向本机 8080，免得满屏 Failed to fetch */
  var API_BASE = (function () {
    var q = new URLSearchParams(location.search).get('api');
    if (q) return q.replace(/\/+$/, '');
    if (servedByOwnBackend()) return '';
    var cfg = window.PLUM_CONFIG;
    var fromCfg = (cfg && cfg.apiBase) ? String(cfg.apiBase).replace(/\/+$/, '') : '';
    /* 页面放在静态托管（GitHub Pages 等）上 —— 那儿没有接口，只能用配置里的地址。 */
    if (servedByStaticHost()) return fromCfg;
    /* 其余的域名（serveo 隧道、自有服务器）页面就是后端自己发的，直接同源。
       以前这里无条件读 config.js，结果是：隧道域名打开页面时，接口被指向
       config.js 里写死的另一个域名，跨域被拦，满屏「浏览器拦住了这个来源」。 */
    if (location.protocol === 'http:' || location.protocol === 'https:') return '';
    if (fromCfg) return fromCfg;
    if (location.protocol === 'file:') return 'http://127.0.0.1:8080';
    return '';
  })();

  /* 连接预热：跨源（GitHub Pages → serveo 隧道）时，浏览器要先建 TCP、
     再做 TLS 握手才能发第一个请求。隧道那头在公网上，这一步实测 0.5–3 秒，
     而它只在「第一个请求」付一次，之后同源连接复用。所以页面一解析到
     API_BASE，就先发一个最轻的 /api/health 把它焐热；用户还在输账号密码的
     那几秒，握手已经做完了，点登录就只剩一个往返。
     用 GET + 不带自定义头 = 简单请求，不触发 OPTIONS 预检（预检也是一个往返）。

     发 3 条而不是 1 条：后端走的是 HTTP/1.1（隧道这头不支持多路复用），
     一条连接同时只能跑一个请求。登录成功后会同时打 /quotes 和 /admin/reps，
     两条新请求各自要重新握手 —— 实测这 2 秒纯是握手钱。预先开 3 条，
     后面并发请求直接捡现成的。
     每条带不同的 cache-busting 参数，否则浏览器会合并成一次请求。
     失败也无所谓，真请求会照常报错。 */
  function warmUp() {
    if (!API_BASE) return;
    /* 有令牌时不要预热 —— 反而更慢。
       隧道是 HTTP/1.1，一条连接同时只跑一个请求（实测 3 个并发串成 3.1 秒，
       加速比 0.95x，等于完全串行）。刷新页面时真正的关键路径是
       /auth/me（拿身份），如果先塞一条 /api/health 进去，它必然排在
       /auth/me 前面，白白多花整整一个往返。握手那点钱由 index.html 里的
       <link rel="preconnect"> 先垫掉了，不需要再发一条真请求去焐。
       没有令牌时不冲突：那会儿用户在输账号密码，隧道空着，预热正好。 */
    var hasToken = false;
    try { hasToken = !!localStorage.getItem(TOKEN_KEY); } catch (e) { hasToken = false; }
    if (hasToken) return;
    try {
      fetch(API_BASE + '/api/health', { method: 'GET', cache: 'no-store', keepalive: true })
        .catch(function () { /* 预热失败不影响任何流程，真请求会给出准确报错 */ });
    } catch (e) { /* 老浏览器不支持 keepalive 也无妨 */ }
  }

  /* 失败时探一下：后端到底通不通。
     用 no-cors 发一个真实请求 —— 这个模式不看 CORS 头，能收到响应就说明
     域名解析、隧道、服务进程都活着，那失败就只可能是被跨域拦了；
     连它都失败，才是真的连不上（后端没启动 / 隧道地址过期 / 域名写错）。 */
  function probeReachable() {
    if (!API_BASE) return Promise.resolve(true);
    return fetch(API_BASE + '/api/health', { mode: 'no-cors', cache: 'no-store' })
      .then(function () { return true; }, function () { return false; });
  }

  function api(path, opts) {
    var o = opts || {};
    var method = o.method || 'GET';

    /* ---------------------------------------------------------------
       让每个请求都成为「CORS 简单请求」，把 OPTIONS 预检整个消灭掉。
       预检是实打实的两次往返：浏览器先发 OPTIONS，等服务端回 204 和
       一堆 Allow-* 头，再发真正的请求。隧道那头是 HTTP/1.1、RTT 又高，
       实测 /api/auth/login 的 POST 因为带了 Content-Type: application/json
       和 Authorization，被预检拖成 3.2 秒；三个并发请求就冒出三个 OPTIONS，
       合计 5.3 秒白等。

       触发预检的只有两件事，这里各拆一招：
         1. Content-Type 不是 safelisted 的那三种 → 改用 text/plain。
            服务端 readBody 只看字节、不看这个头，JSON 一样能解。
         2. 自定义头（Authorization）→ 令牌改放 URL 参数 _t。
       代价：令牌会出现在 URL 里（浏览器历史、代理日志）。这是内网小工具、
       令牌 14 天有效，权衡下宁可要这个速度；服务端两种方式都认，
       同源部署时 URL 干净、照样能走。 */

    var headers = {};
    if (o.body) headers['Content-Type'] = 'text/plain;charset=UTF-8';

    var url = API_BASE + '/api' + path;
    if (token) {
      url += (url.indexOf('?') >= 0 ? '&' : '?') + '_t=' + encodeURIComponent(token);
    }

    /* 超时：以前这里没有上限。隧道偶尔会「连接established 了但数据不回」——
       浏览器就那样干等，按钮一直转，用户看到的就是「点了没反应」。
       实测正常请求 0.5–1.7 秒，给 20 秒足够宽容；到点主动 abort，
       走的是同一个失败分支，于是能落到「连不上服务器」的明确提示上，
       而不是无限转圈。调用方想更急可以传 o.timeout。 */
    var ms = o.timeout || 20000;
    var ctl = null;
    var timer = null;
    try {
      if (typeof AbortController === 'function') {
        ctl = new AbortController();
        timer = setTimeout(function () {
          try { ctl.abort(); } catch (e) { /* ignore */ }
        }, ms);
      }
    } catch (e) { ctl = null; }

    return fetch(url, {
      method: method,
      headers: headers,
      body: o.body ? JSON.stringify(o.body) : undefined,
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      if (timer) clearTimeout(timer);
      return r;
    }, function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    }).catch(function (err) {
      /* 到点 abort 会走到这里。它是「服务器活着但这次没回」，
         跟「根本连不上」是两回事，文案不能混，否则又把人引去查后端有没有启动。 */
      var timedOut = !!(err && (err.name === 'AbortError' || err.code === 20));
      var crossOrigin = !!API_BASE && API_BASE.indexOf(location.origin) !== 0;
      /* 超时了就别再探活：那又是一次 0.5 秒以上的往返，等于让已经觉得卡的
         人多等一轮，而且探出来「通」也改变不了「这次没回」的事实。 */
      if (timedOut) {
        var et = new Error(T(
          '等了 ' + Math.round(ms / 1000) + ' 秒服务器还没回应（' + url + '）。' +
          '接口本身可能是好的，只是这条线路此刻太慢；请稍等几秒再点一次。', true).trim());
        et.timeout = true;
        et.network = true;
        et.cause = err;
        return Promise.reject(et);
      }
      return probeReachable().then(function (reachable) {
        var e;
        if (crossOrigin && reachable) {
          /* 接口活着、只是这个来源没被放行 —— 原文案会把人往「后端没启动」
             上引，白折腾半天。直接把两边的地址摆出来。
             整句拼好再整体过一次 T：分片翻译会漏掉夹在中间的全角句号，
             英文里就会冒出「。」，连接处也会少空格。 */
          e = new Error(T(
            '浏览器拦住了这个来源的跨域请求：' + location.origin + ' → ' + API_BASE + '。' +
            '接口本身是通的，是后端的跨域白名单没放行该来源；' +
            '要么把页面和接口放在同一个域名下，要么在服务器上启动时用 CORS_ORIGINS 加上 ' +
            location.origin + '。', true).trim());
          e.cors = true;
        } else {
          e = new Error(T(
            '连不上服务器（' + url + '）。' +
            '请确认后端服务已启动、地址可访问；' +
            '如果前端是部署在 GitHub Pages 上的，还要检查 assets/config.js 里的 apiBase 是否填对了后端地址。', true));
          e.cors = false;
        }
        e.network = true;
        e.cause = err;
        throw e;
      });
    }).then(function (r) {
      return r.json().catch(function () { return { ok: false, error: '服务端返回异常' }; })
        .then(function (j) {
          if (!r.ok || j.ok === false) {
            var e = new Error(j.error || ('HTTP ' + r.status));
            e.status = r.status;
            throw e;
          }
          return j;
        });
    });
  }

  /* ===================================================================== */
  /* 配置项定义                                                            */
  /* ===================================================================== */
  var PARTS = [
    {
      key: 'type', host: 'g-type', hint: 'h-type', build: function (it) {
        var b = el('button', 'opt type-card');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML =
          '<span class="opt-name">' + it.name + '</span>' +
          '<span class="opt-desc">' + it.desc + '</span>' +
          '<span class="opt-foot"><span>起订 ' + it.moq + ' 支</span><span>基价 ¥' + P.money(it.base) + '</span></span>';
        return b;
      },
      hintText: function () {
        var t = P.byId(C.TYPES, state.type);
        return '当前伞型：' + t.name + '，起订量 ' + t.moq + ' 支；可选开收方式：' +
          t.allowOpen.map(function (o) { return P.byId(C.OPENINGS, o).name; }).join(' / ') + '。';
      }
    },
    {
      key: 'fabric', host: 'g-fabric', hint: 'h-fabric', build: function (it) {
        var b = el('button', 'opt fabric-card');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML =
          '<span class="fabric-top"><span class="swatch-dot" style="background:' + it.sw + '"></span>' +
          '<span class="opt-name">' + it.name + '</span></span>' +
          '<span class="spec">' + it.spec + '</span>';
        return b;
      },
      hintText: function () {
        var f = P.byId(C.FABRICS, state.fabric);
        return f.note + '（可用工艺：' + f.print.map(function (p) { return P.byId(C.PRINTS, p).name; }).join('、') + '）';
      }
    },
    {
      key: 'print', host: 'g-print', hint: 'h-print', build: function (it) {
        var b = el('button', 'opt');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML = '<span class="opt-name">' + it.name + '</span><span class="opt-sub">' + it.note + '</span>' +
          (it.perColor ? '<span class="opt-price pos">+' + P.money(it.perColor) + '/色</span>' : priceTag(it.d));
        return b;
      },
      hintText: function () {
        var pr = P.byId(C.PRINTS, state.print);
        var s = pr.note;
        if (pr.perColor) s += '；当前 ' + state.printColors + ' 色 × ' + (Number(state.printSides) === 2 ? '双面' : '单面');
        return s;
      }
    },
    {
      key: 'ribs', host: 'g-ribs', hint: 'h-ribs', build: function (it) {
        var b = el('button', 'opt');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML = '<span class="opt-name">' + it.name + '</span><span class="opt-sub">' + it.spec + '</span>' + priceTag(it.d);
        return b;
      },
      hintText: function () {
        var t = P.byId(C.TYPES, state.type);
        var s = P.byId(C.RIBS, state.ribs).spec + ' · ' + P.byId(C.RIBCOUNTS, state.ribcount).note;
        s += '。' + (t.folding ? '折叠伞建议 8 骨以内，骨数越多收纳越粗。' : '直杆伞可上到 12-16 骨，抗风更好。');
        return s;
      }
    },
    {
      key: 'shaft', host: 'g-shaft', hint: 'h-shaft', build: function (it) {
        var b = el('button', 'opt');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML = '<span class="opt-name">' + it.name + '</span><span class="opt-sub">' + it.spec + '</span>' + priceTag(it.d);
        return b;
      },
      hintText: function () {
        var sh = P.byId(C.SHAFTS, state.shaft);
        var fin = P.byId(C.FINISHES, state.finish);
        return sh.name + ' + ' + fin.name + '。' + sh.spec + (fin.id !== 'raw' ? '；电镀色差属正常工艺范围，需以样品为准。' : '。');
      }
    },
    {
      key: 'handle', host: 'g-handle', hint: 'h-handle', build: function (it) {
        var b = el('button', 'opt');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML = '<span class="opt-name">' + it.name + '</span><span class="opt-sub">' + it.note + '</span>' + priceTag(it.d);
        return b;
      },
      hintText: function () {
        var hd = P.byId(C.HANDLES, state.handle);
        var hs = P.byId(C.HANDLESHAPES, state.handleshape);
        var special = ['leather', 'rattan', 'acrylic'].indexOf(state.handle) >= 0;
        return hd.name + ' · ' + hs.name + '。' + hd.note +
          (special ? '；该材质需开模（600 元），起订 500 支以上。' : '。');
      }
    },
    {
      key: 'tip', host: 'g-tip', hint: 'h-tip', build: function (it) {
        var b = el('button', 'opt fabric-card');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML =
          '<span class="fabric-top"><span class="swatch-dot" style="background:' + it.sw + '"></span>' +
          '<span class="opt-name">' + it.name + '</span></span>' +
          '<span class="spec">' + (it.d ? '+' + P.money(it.d) + ' 元 / 支' : '标配 · 不加价') + '</span>';
        return b;
      },
      hintText: function () {
        var tp = P.byId(C.TIPS, state.tip);
        var ts = P.byId(C.TIPSHAPES, state.tipshape);
        var special = ['wood', 'metal'].indexOf(state.tip) >= 0;
        return '伞珠 ' + tp.name + ' · 形态 ' + ts.name + (special ? '；金属 / 木质伞珠需开模（600 元）。' : '。');
      }
    },
    {
      key: 'opening', host: 'g-opening', hint: 'h-opening', build: function (it) {
        var b = el('button', 'opt');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML = '<span class="opt-name">' + it.name + '</span><span class="opt-sub">' + it.note + '</span>' + priceTag(it.d);
        return b;
      },
      hintText: function () {
        var op = P.byId(C.OPENINGS, state.opening);
        return op.name + '：' + op.note + '。' +
          (op.id === 'manual' ? '结构最简单、故障率最低，适合大批量礼品单。' : '自动机构需每支出厂测试，交期会增加 2-3 天。');
      }
    }
  ];

  var SEGS = [
    {
      key: 'ribcount', host: 'g-ribcount', list: C.RIBCOUNTS, part: 'ribcount',
      label: function (it) { return it.name + signed(it.d); }
    },
    {
      key: 'finish', host: 'g-finish', list: C.FINISHES, part: 'finish', grid: true,
      label: function (it) {
        return '<span class="swatch-dot" style="background:' + it.sw + ';width:12px;height:12px;display:inline-block;vertical-align:-1px;margin-right:5px"></span>' + it.name;
      }
    },
    { key: 'handleshape', host: 'g-handleshape', list: C.HANDLESHAPES, part: 'handleshape', label: function (it) { return it.name; } },
    { key: 'tipshape', host: 'g-tipshape', list: C.TIPSHAPES, part: 'tipshape', label: function (it) { return it.name; } },
    { key: 'strap', host: 'g-strap', list: C.STRAPS, part: 'strap', label: function (it) { return it.name; } },
    { key: 'label', host: 'g-label', list: C.LABELS, part: 'label', label: function (it) { return it.name; } }
  ];

  var PRINT_COLORS = [1, 2, 3, 4, 5, 6];
  var PRINT_SIDES = [{ id: 1, name: '单面' }, { id: 2, name: '双面（+85%）' }];
  var STATUS_TXT = { all: '全部', new: '待跟进', quoted: '已报价', follow: '跟进中', won: '已成单', lost: '已丢单' };

  /* ===================================================================== */
  /* 渲染选项                                                              */
  /* ===================================================================== */
  function buildOptionButtons() {
    PARTS.forEach(function (part) {
      var host = $(part.host);
      host.innerHTML = '';
      var src = ({
        type: C.TYPES, fabric: C.FABRICS, print: C.PRINTS, ribs: C.RIBS,
        shaft: C.SHAFTS, handle: C.HANDLES, tip: C.TIPS, opening: C.OPENINGS
      })[part.key];
      src.forEach(function (it) {
        var b = part.build(it);
        b.addEventListener('click', function () {
          if (b.classList.contains('disabled')) { toast(b.dataset.reason || '该组合不可选'); return; }
          state[part.key] = it.id;
          sanitize();
          sync();
        });
        host.appendChild(b);
      });
    });

    SEGS.forEach(function (seg) {
      var host = $(seg.host);
      host.innerHTML = '';
      seg.list.forEach(function (it) {
        var b = el('button', seg.grid ? 'opt' : '');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML = seg.label(it);
        b.addEventListener('click', function () {
          if (b.disabled) return;
          state[seg.key] = it.id;
          sanitize();
          sync();
        });
        host.appendChild(b);
      });
    });

    var hc = $('g-printColors');
    hc.innerHTML = '';
    PRINT_COLORS.forEach(function (n) {
      var b = el('button', '', n + ' 色');
      b.type = 'button';
      b.dataset.id = n;
      b.addEventListener('click', function () { state.printColors = n; sanitize(); sync(); });
      hc.appendChild(b);
    });

    var hs = $('g-printSides');
    hs.innerHTML = '';
    PRINT_SIDES.forEach(function (s) {
      var b = el('button', '', s.name);
      b.type = 'button';
      b.dataset.id = s.id;
      b.addEventListener('click', function () { state.printSides = s.id; sync(); });
      hs.appendChild(b);
    });

    var hp = $('g-pack');
    hp.innerHTML = '';
    C.PACKS.forEach(function (it) {
      var b = el('button', 'opt');
      b.type = 'button';
      b.dataset.id = it.id;
      b.innerHTML = '<span class="opt-name">' + it.name + '</span>' + priceTag(it.d);
      b.addEventListener('click', function () { state.pack = it.id; sync(); });
      hp.appendChild(b);
    });
  }

  /* ===================================================================== */
  /* 收敛：把不合法选择回退到第一个可用项                                  */
  /* ===================================================================== */
  function firstValid(partKey, list, cfg) {
    for (var i = 0; i < list.length; i++) {
      if (!P.reason(state.type, partKey, list[i].id, cfg)) return list[i].id;
    }
    return list[0].id;
  }

  function sanitize() {
    /* 伞型是其余所有项的父级：万一某个 id 不在目录里（老单据、手改过的 cfg），
       先把它收回一个真实存在的伞型，否则后面的卡片一张都点不亮。 */
    var typeOk = false;
    for (var ti = 0; ti < C.TYPES.length; ti++) {
      if (C.TYPES[ti].id === state.type) { typeOk = true; break; }
    }
    if (!typeOk) state.type = C.TYPES[0].id;

    var map = {
      fabric: C.FABRICS, print: C.PRINTS, ribs: C.RIBS, ribcount: C.RIBCOUNTS,
      shaft: C.SHAFTS, finish: C.FINISHES, handle: C.HANDLES, handleshape: C.HANDLESHAPES,
      tip: C.TIPS, tipshape: C.TIPSHAPES, opening: C.OPENINGS, strap: C.STRAPS,
      label: C.LABELS, pack: C.PACKS
    };
    ['opening', 'shaft', 'finish', 'handleshape', 'ribcount', 'ribs',
      'handle', 'tip', 'print', 'fabric'].forEach(function (k) {
      if (!map[k]) return;
      if (P.reason(state.type, k, state[k], state)) state[k] = firstValid(k, map[k], state);
    });
    var fab = P.byId(C.FABRICS, state.fabric);
    if (fab.translucent && state.printColors > 2) state.printColors = 2;
  }

  /* ===================================================================== */
  /* 同步 UI                                                               */
  /* ===================================================================== */
  function sync(softMsg) {
    var r = P.quote(state);

    PARTS.forEach(function (part) {
      var host = $(part.host);
      Array.prototype.forEach.call(host.children, function (b) {
        var rsn = P.reason(state.type, part.key, b.dataset.id, state);
        b.classList.toggle('active', state[part.key] === b.dataset.id);
        b.classList.toggle('disabled', !!rsn);
        if (rsn) { b.dataset.reason = rsn; b.title = rsn; } else { delete b.dataset.reason; b.removeAttribute('title'); }
      });
      var h = $(part.hint);
      if (h) {
        var ht = part.hintText();
        if (part.key === 'fabric' || part.key === 'print') {
          var pf = P.reason(state.type, 'fabric', state.fabric, state);
          if (pf) { ht = pf; h.classList.add('err'); } else { h.classList.remove('err'); }
        }
        h.textContent = ht;
      }
    });

    SEGS.forEach(function (seg) {
      var host = $(seg.host);
      Array.prototype.forEach.call(host.children, function (b) {
        var rsn = P.reason(state.type, seg.part, b.dataset.id, state);
        var isSegBtn = b.classList.contains('opt');
        b.classList.toggle('active', String(state[seg.key]) === String(b.dataset.id));
        if (isSegBtn) {
          b.classList.toggle('disabled', !!rsn);
          if (rsn) { b.dataset.reason = rsn; b.title = rsn; } else { delete b.dataset.reason; b.removeAttribute('title'); }
        } else {
          b.disabled = !!rsn;
          b.title = rsn || '';
        }
      });
    });

    var pr = P.byId(C.PRINTS, state.print);
    Array.prototype.forEach.call($('g-printColors').children, function (b) {
      var n = Number(b.dataset.id);
      b.classList.toggle('active', n === Number(state.printColors));
      var blocked = !pr.perColor || (P.byId(C.FABRICS, state.fabric).translucent && n > 2);
      b.disabled = blocked;
      b.title = blocked ? (pr.perColor ? '透明布建议不超过 2 色' : '该工艺不支持按色数计价') : '';
    });
    $('g-printColors').style.opacity = pr.perColor ? 1 : .45;

    Array.prototype.forEach.call($('g-printSides').children, function (b) {
      b.classList.toggle('active', Number(state.printSides) === Number(b.dataset.id));
      b.disabled = state.print === 'none';
    });
    $('g-printSides').style.opacity = state.print === 'none' ? .45 : 1;

    Array.prototype.forEach.call($('g-pack').children, function (b) {
      b.classList.toggle('active', state.pack === b.dataset.id);
    });

    $('qtyNum').value = state.qty;
    $('qtyRange').value = Math.min(20000, Math.max(100, state.qty));
    updateRangeFill();
    $('opt-sample').checked = !!state.needSample;
    $('opt-rush').checked = !!state.rush;
    $('opt-design').checked = !!state.needDesign;

    $('p-unit').textContent = P.money(r.unit);
    $('p-material').textContent = '¥' + P.money(r.material);
    $('p-fac').textContent = '×' + r.tier.f.toFixed(2);
    $('p-rush').textContent = '×' + r.rushFactor.toFixed(2);
    $('row-rush').classList.toggle('hidden', !state.rush);
    $('p-qty').textContent = r.qty;
    $('p-goods').textContent = '¥' + P.money(r.goods);
    $('p-onetime').textContent = '¥' + P.money(r.oneTimeTotal);
    $('row-onetime').classList.toggle('hidden', r.oneTimeTotal === 0);
    $('p-total').textContent = '¥' + P.money(r.total);
    $('p-amort').textContent = '¥' + P.money(r.amortized);
    $('p-tier').textContent = r.tier.label + ' · ' + (r.tier.f === 1 ? '标准价' : r.tier.tip);
    $('p-lead').textContent = '交期 ' + r.leadTime;
    $('tierTag').textContent = r.tier.label + ' · ' + (r.tier.f === 1 ? '标准价' : r.tier.tip);

    var fab = P.byId(C.FABRICS, state.fabric);
    var fin = P.byId(C.FINISHES, state.finish);
    var hd = P.byId(C.HANDLES, state.handle);
    var tp = P.byId(C.TIPS, state.tip);
    $('pv-canopy').setAttribute('fill', fab.sw);
    $('pv-canopy').setAttribute('opacity', fab.translucent ? .55 : 1);
    $('pv-shaft').setAttribute('stroke', fin.sw);
    $('pv-handle').setAttribute('stroke', hd.sw);
    $('pv-tip').setAttribute('fill', tp.sw);
    $('pv-type').textContent = r.typeName + ' · ' + P.byId(C.HANDLESHAPES, state.handleshape).name;
    $('pv-fabric').textContent = fab.name + ' / ' + pr.name;

    var ol = $('onetimeList');
    ol.innerHTML = '';
    r.oneTime.forEach(function (o) {
      var d = el('div', 'ot');
      d.innerHTML = '<span>' + o.name + '</span><b>¥' + P.money(o.amount) + '</b>';
      ol.appendChild(d);
    });

    var wl = $('warnList');
    wl.innerHTML = '';
    r.warnings.forEach(function (w) {
      var d = el('div', 'warn ' + w.level);
      d.innerHTML = '<span class="ic">' + (w.level === 'warn' ? '!' : 'i') + '</span><span>' + w.text + '</span>';
      wl.appendChild(d);
    });
    if (softMsg) {
      var d2 = el('div', 'warn info');
      d2.innerHTML = '<span class="ic">i</span><span>' + softMsg + '</span>';
      wl.appendChild(d2);
    }

    /* 配置一变，之前那份已下单的单据就不再对应当前配置，回到预览态 */
    activeRecord = null;
    quoteNo = '';
    renderSheet(r);
    saveLocal();
  }

  function updateRangeFill() {
    var rg = $('qtyRange');
    var pct = (Number(rg.value) - 100) / (20000 - 100) * 100;
    rg.style.setProperty('--fill', pct + '%');
  }

  /* ===================================================================== */
  /* 报价单表格分组                                                        */
  /* ===================================================================== */
  var GROUPS = [
    {
      title: '伞型与伞面', rows: [
        ['伞型', function () { return P.byId(C.TYPES, state.type).name; }],
        ['伞面布', function () { return P.byId(C.FABRICS, state.fabric).name; }],
        ['印刷工艺', function () {
          var p = P.byId(C.PRINTS, state.print);
          if (p.id === 'none') return '不印刷';
          if (p.perColor) return p.name.replace('（按色数）', '') + ' ' + state.printColors + ' 色 · ' + (Number(state.printSides) === 2 ? '双面' : '单面');
          return p.name + ' · ' + (Number(state.printSides) === 2 ? '双面' : '单面');
        }]
      ]
    },
    {
      title: '骨架', rows: [
        ['伞骨', function () { return P.byId(C.RIBS, state.ribs).name + ' · ' + P.byId(C.RIBCOUNTS, state.ribcount).name; }],
        ['伞杆', function () { return P.byId(C.SHAFTS, state.shaft).name + ' · ' + P.byId(C.FINISHES, state.finish).name; }],
        ['开收机构', function () { return P.byId(C.OPENINGS, state.opening).name; }]
      ]
    },
    {
      title: '配件与包装', rows: [
        ['伞头', function () { return P.byId(C.HANDLES, state.handle).name + ' · ' + P.byId(C.HANDLESHAPES, state.handleshape).name; }],
        ['伞帽 / 伞珠', function () { return P.byId(C.TIPS, state.tip).name + ' · ' + P.byId(C.TIPSHAPES, state.tipshape).name; }],
        ['收伞扎带', function () { return P.byId(C.STRAPS, state.strap).name; }],
        ['品牌标签', function () { return P.byId(C.LABELS, state.label).name; }],
        ['包装', function () { return P.byId(C.PACKS, state.pack).name; }]
      ]
    }
  ];

  function summarize(cfg) {
    return [P.byId(C.TYPES, cfg.type).name,
      P.byId(C.FABRICS, cfg.fabric).name,
      P.byId(C.RIBS, cfg.ribs).name,
      P.byId(C.HANDLES, cfg.handle).name,
      P.byId(C.PACKS, cfg.pack).name].join(' · ');
  }

  /* ===================================================================== */
  /* 客户信息                                                              */
  /* ===================================================================== */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  function fmtDate(ts) {
    var d = new Date(ts);
    if (isNaN(d)) return '—';
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  /* 精确到分秒：修改记录要能分辨「同一次进来点了两回」和「隔了三天改的」 */
  function fmtFull(ts) {
    var d = new Date(ts);
    if (isNaN(d)) return '—';
    var en = window.I18N && window.I18N.lang === 'en';
    return (en
      ? (d.getMonth() + 1) + '/' + d.getDate() + '/' + d.getFullYear()
      : d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate())) +
      ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
  }
  /* 下单时间：中文「2026-12-14 11:42」，英文「12/14/2026 11:42」 */
  function fmtStamp(ts, withSec) {
    var d = new Date(ts);
    if (isNaN(d)) return '—';
    var en = window.I18N && window.I18N.lang === 'en';
    var day = en
      ? (d.getMonth() + 1) + '/' + d.getDate() + '/' + d.getFullYear()
      : d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    return day + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) +
      (withSec ? ':' + pad2(d.getSeconds()) : '');
  }
  function fmtDay(d) { return String(d || '').replace(/-/g, '/'); }

  /* 邮箱规范化：客户常从微信 / Excel 粘过来，带全角＠、全角字母数字、前后空格。
     这里统一洗一遍，全国各家邮箱（QQ、163、126、企业邮、政府/学校域名、
     .com.cn 多级域名、手机号邮箱、中文域名）都放行，只挡明显打错的。 */
  function normEmail(v) {
    var s = String(v == null ? '' : v);
    s = s.replace(/[\uFF01-\uFF5E]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
    });
    s = s.replace(/[\u3002\uFE52]/g, '.');
    s = s.replace(/[\u3000\u00A0]/g, ' ');
    s = s.trim().replace(/^[<（("']+|[>）)"']+$/g, '');
    s = s.replace(/\s*@\s*/g, '@');
    s = s.replace(/\.+$/, '');
    return s.trim();
  }
  function isEmail(v) {
    var s = normEmail(v);
    if (!s || s.length > 100) return false;
    if (/\s/.test(s)) return false;
    if ((s.match(/@/g) || []).length !== 1) return false;
    var parts = s.split('@'), name = parts[0], domain = parts[1];
    if (!name || name.length > 64) return false;
    if (!/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~.\-\u4e00-\u9fa5]+$/.test(name)) return false;
    if (/^\.|\.$|\.\./.test(name)) return false;
    if (!domain || domain.indexOf('.') < 0) return false;
    if (/^[.\-]|[.\-]$|\.\./.test(domain)) return false;
    var labels = domain.split('.');
    for (var i = 0; i < labels.length; i++) {
      if (!labels[i] || labels[i].length > 63) return false;
    }
    var tld = labels[labels.length - 1];
    if (!/^[A-Za-z\u4e00-\u9fa5]{2,}$/.test(tld)) return false;
    return /^[A-Za-z0-9.\-\u4e00-\u9fa5]+$/.test(domain);
  }

  function missingLead() {
    var miss = [];
    if (!String(lead.company || '').trim()) miss.push('客户名称');
    if (!String(lead.contact || '').trim()) miss.push('联系人');
    if (!String(lead.phone || '').trim()) miss.push('联系电话');
    var em = normEmail(lead.email);
    if (!em) miss.push('邮箱');
    else if (!isEmail(em)) miss.push('正确的邮箱');
    else if (em !== lead.email) { lead.email = em; paintLead(); }   // 顺手洗掉全角字符
    return miss;
  }

  function paintLead() {
    var row = [
      ['leadCompany', 'leadCompany2', 'company'],
      ['leadContact', 'leadContact2', 'contact'],
      ['leadPhone', 'leadPhone2', 'phone'],
      ['leadIm', 'leadIm2', 'im'],
      ['leadEmail', 'leadEmail2', 'email'],
      ['leadCity', 'leadCity2', 'city'],
      ['leadDue', 'leadDue2', 'due'],
      ['leadMemo', 'leadMemo2', 'memo']
    ];
    row.forEach(function (r) {
      [r[0], r[1]].forEach(function (id) {
        var n = $(id);
        if (n && n.value !== (lead[r[2]] || '')) n.value = lead[r[2]] || '';
      });
    });
    paintLeadMini();
  }

  function paintLeadMini() {
    var n = $('leadMini');
    if (!n) return;
    var miss = missingLead();
    if (miss.length) {
      n.className = 'lead-mini warn';
      n.textContent = '尚未填写：' + miss.join('、') + ' · 报价单需要客户信息';
    } else if (!me) {
      n.className = 'lead-mini warn';
      n.textContent = '请先登录后再生成报价单';
    } else {
      n.className = 'lead-mini ok';
      n.textContent = isAdmin()
        ? '正在修改 ' + (editing ? editing.no : '订单') + ' · 保存后自动刷新单据'
        : (isRep()
          ? '客户信息已就绪 · 归属业务员 ' + me.name + '（' + me.code + '）'
          : '客户信息已就绪 · 报价单将存入「我的报价单」');
    }
    var hint = $('repOwnerHint');
    if (hint) hint.textContent = isAdmin()
      ? '管理员改单 · 归属业务员可在台账里调整'
      : (isRep() ? '归属业务员：' + me.name + '（工号 ' + me.code + '）' : '归属业务员：—');
  }

  function blankLead() {
    return { company: '', contact: '', phone: '', im: '', email: '', city: '', due: '', memo: '' };
  }

  /* 历史客户信息：从本人已有的报价单里挑出不同的客户，供一键带入。
     下单页默认全空，只有下过单的人才有历史可点。 */
  var leadHistory = [];

  function collectLeadHistory() {
    var seen = {}, out = [];
    /* 历史客户取自全量，不受当前筛选影响 —— 否则搜了个关键词，
       常用客户按钮就跟着 disappear 了。 */
    var base = allRecords.length ? allRecords : records;
    /* 自己出的单排前面，其余可见的客户信息排在后面 */
    var ordered = base.slice().sort(function (a, b) {
      var am = me && a.repId === me.id ? 0 : 1;
      var bm = me && b.repId === me.id ? 0 : 1;
      return am - bm;
    });
    ordered.forEach(function (r) {
      var o = {
        company: r.company || '', contact: r.contact || '', phone: r.phone || '',
        im: r.im || '', email: r.email || '', city: r.city || '', due: r.due || '', memo: r.memo || ''
      };
      if (!o.company && !o.contact && !o.phone) return;
      /* 同一客户（公司+联系人）只留最近一条，避免同一客户因换号出现多个重复按钮 */
      var k = (o.company + '\u0001' + o.contact).toLowerCase();
      if (seen[k]) return;
      seen[k] = 1;
      out.push(o);
    });
    return out.slice(0, 6);
  }

  function renderLeadHistory() {
    leadHistory = me ? collectLeadHistory() : [];
    ['leadHistory', 'leadHistory2'].forEach(function (id) {
      var host = $(id);
      if (!host) return;
      host.innerHTML = '';
      if (!leadHistory.length) { host.hidden = true; return; }
      host.hidden = false;
      host.appendChild(el('span', 'lead-hist-label', isRep() ? '常用客户：' : '本账号历史客户：'));
      leadHistory.forEach(function (o, i) {
        var b = el('button', 'lead-hist-btn');
        b.type = 'button';
        b.dataset.idx = String(i);
        b.innerHTML = '<b>' + esc(o.company || o.contact || o.phone) + '</b>' +
          (o.company && o.contact ? '<i>' + esc(o.contact) + '</i>' : '');
        host.appendChild(b);
      });
      host.appendChild(el('span', 'lead-hist-tip', '点一下带入，可继续修改'));
    });
  }

  /* ===================================================================== */
  /* 视图切换：下单 / 我的报价单 / 报价跟单台 / 定制须知                    */
  /* ===================================================================== */
  var VIEWS = ['config', 'mine', 'ledger', 'orders', 'staff', 'notice'];

  /* data-only 支持逗号分隔的多角色：data-only="customer,rep" */
  function onlyMatches(need) {
    if (!need) return true;
    if (!me) return false;
    return need.split(',').map(function (s) { return s.trim(); }).indexOf(me.role) >= 0;
  }

  function viewAllowed(v) {
    /* 管理员平时不下单、不报价，但「改单」要借用下单页当编辑器，
       所以改单态（editing 不为空）允许进 config。 */
    if (v === 'config') return !me || !isAdmin() || !!editing;
    if (v === 'mine') return !!me && me.role === 'customer';
    if (v === 'ledger') return !!me && me.role === 'rep';
    if (v === 'orders' || v === 'staff') return isAdmin();
    return true;
  }

  function setView(v) {
    if (VIEWS.indexOf(v) < 0) v = 'config';
    if (!viewAllowed(v)) v = landingView();
    document.body.dataset.view = v;

    Array.prototype.forEach.call(document.querySelectorAll('[data-view-block]'), function (n) {
      n.hidden = n.dataset.viewBlock !== v;
    });
    Array.prototype.forEach.call(document.querySelectorAll('#topNav .nav-btn'), function (b) {
      b.classList.toggle('active', b.dataset.view === v);
    });
    if (v !== 'config') window.scrollTo(0, 0);

    if (v === 'ledger') {
      Array.prototype.forEach.call(document.querySelectorAll('#statRow .stat'), function (s) {
        s.classList.toggle('active', s.dataset.status === ($('ledgerFilter').value || 'all'));
      });
    }
    if (v === 'orders') {
      Array.prototype.forEach.call(document.querySelectorAll('#aoStatRow .stat'), function (s) {
        s.classList.toggle('active', s.dataset.status === ($('aoFilter').value || 'all'));
      });
    }
  }

  function bindNav() {
    Array.prototype.forEach.call(document.querySelectorAll('#topNav .nav-btn'), function (b) {
      b.addEventListener('click', function () {
        if (!b.classList.contains('active')) setView(b.dataset.view);
      });
    });
  }

  /* ===================================================================== */
  /* 报价单文档                                                            */
  /* ===================================================================== */
  /* 修改记录：默认只有一行小字「这张单修改过 N 次」，点开才逐条列出。
     需求是「可隐藏，需要查看可以点击查看」，所以不加 aria-expanded 之外的习惯，
     用原生 <details> 会跟打印样式打架，这里自己控制 hidden。 */
  function revPanelHtml() {
    if (!activeRecord || !sheetRevs.length) return '';
    var rows = sheetRevs.map(function (rv) {
      var who = rv.role === 'rep'
        ? (rv.name || '业务员') + (rv.code ? '（' + rv.code + '）' : '')
        : rv.role === 'admin' ? '管理员' : (rv.name || '客户');
      var n = (rv.changes || []).length;
      var items = (rv.changes || []).map(function (c) {
        return '<li><em>' + esc(c.f) + '</em>' +
          '<span class="rv-from">' + esc(c.from || '（空）') + '</span>' +
          '<i>→</i><span class="rv-to">' + esc(c.to || '（空）') + '</span></li>';
      }).join('');
      return '<div class="rev-item">' +
        '<div class="rev-head"><b>' + esc(fmtFull(rv.ts)) + '</b>' +
        /* 单复数分开写：英文里 "changed 1 items" 一眼就露馅 */
        '<span>' + esc(who) + ' · ' +
          (n === 1 ? T('改了 1 项') : T('改了 ') + n + T(' 项')) + '</span></div>' +
        '<ul class="rev-list">' + items + '</ul>' +
      '</div>';
    }).join('');
    return '<div class="rev-box screen-only">' +
      '<button type="button" class="rev-toggle" id="revToggle">' +
        '<b>修改记录：这张报价单改过 ' + sheetRevs.length + ' 次</b>' +
        '<span>' + (revOpen ? '收起' : '点开查看每次改了哪几项') + '</span>' +
      '</button>' +
      '<div class="rev-body" id="revBody"' + (revOpen ? '' : ' hidden') + '>' + rows + '</div>' +
    '</div>';
  }

  function renderSheet(r) {
    var party =
      '<div class="party">' +
        '<div class="party-title">客户信息 / 跟单联系人</div>' +
        '<div class="party-grid">' +
          '<div><em>客户名称</em><b>' + esc(lead.company || '　') + '</b></div>' +
          '<div><em>联系人</em><b>' + esc(lead.contact || '　') + '</b></div>' +
          '<div><em>联系电话</em><b>' + esc(lead.phone || '　') + '</b></div>' +
          '<div><em>微信</em><b>' + esc(lead.im || '　') + '</b></div>' +
          '<div><em>邮箱</em><b>' + esc(lead.email || '　') + '</b></div>' +
          '<div><em>交付城市</em><b>' + esc(lead.city || '　') + '</b></div>' +
          '<div><em>期望交期</em><b>' + esc(lead.due || '　') + '</b></div>' +
          (lead.memo ? '<div class="wide"><em>用途备注</em><b>' + esc(lead.memo) + '</b></div>' : '') +
        '</div>' +
      '</div>';

    var rowsHtml = '';
    GROUPS.forEach(function (g) {
      rowsHtml += '<tr><th colspan="2" style="background:#fff;border-top:2px solid #e6e3dc;color:#a52a25">' + g.title + '</th></tr>';
      g.rows.forEach(function (row) {
        rowsHtml += '<tr><td style="width:34%;color:#6b7280">' + row[0] + '</td><td>' + row[1]() + '</td></tr>';
      });
    });

    var itemRows = r.items.map(function (it) {
      return '<tr><td>' + it.name + '</td><td style="color:#6b7280;font-size:11.5px">' + (it.sub || '—') + '</td>' +
        '<td class="num">' + (it.amount >= 0 ? '+' : '') + P.money(it.amount) + '</td></tr>';
    }).join('');

    var otRows = r.oneTime.length
      ? r.oneTime.map(function (o) { return '<tr><td>' + o.name + '</td><td class="num">' + P.money(o.amount) + '</td></tr>'; }).join('')
      : '<tr><td>无</td><td class="num">0.00</td></tr>';

    /* 报价人：业务员自己出的单显示自己；管理员/客户看的是单据上记的归属人 */
    var owner = (activeRecord && activeRecord.repName)
      ? activeRecord.repName + ' / ' + (activeRecord.repCode || '')
      : (isRep() ? me.name + ' / ' + me.code : (me ? '客户自助报价' : '—'));
    var theDate = activeRecord && activeRecord.orderDate
      ? fmtDay(activeRecord.orderDate)
      : new Date().toLocaleDateString('zh-CN');
    var isDraft = !activeRecord;
    /* 下单时间精确到分：单据归档在日期上，但客户和业务员对账时要看到几点下的 */
    var stampLine = activeRecord
      ? '下单时间：' + fmtStamp(activeRecord.ts, false) + '<br>' +
        (activeRecord.updatedAt && activeRecord.updatedAt !== activeRecord.ts
          ? '最近更新：' + fmtStamp(activeRecord.updatedAt, false) + '<br>' : '')
      : '';

    var html =
      (isDraft
        ? '<div class="draft-bar">' +
            '<b>报价预览 · 尚未下单</b>' +
            '<span>确认配置与价格无误后，点下方「确定下单」才会生成报价编号并存入系统。</span>' +
          '</div>'
        : (justOrdered
          ? '<div class="done-bar">' +
              '<b>下单成功 · 报价单编号 ' + esc(quoteNo) + '</b>' +
              '<span>业务员会在 1 个工作日内通过电话或邮箱联系您确认细节，报价单已按今日日期归档。关闭本页即可，无需导出 PDF。</span>' +
            '</div>'
          : '')) +
      '<div class="doc-head">' +
        '<div class="doc-brand">' +
          '<svg viewBox="0 0 40 40"><path d="M20 5c9.6 0 17 7 17 16.4 0 0-8.4-1.9-17-1.9S3 21.4 3 21.4C3 12 10.4 5 20 5Z" fill="currentColor"/>' +
          '<rect x="18.6" y="21" width="2.8" height="12.5" rx="1.4" fill="#8b5f34"/>' +
          '<path d="M20 32.5c0 3-1.3 4.6-3.4 4.6" fill="none" stroke="#8b5f34" stroke-width="2.6" stroke-linecap="round"/></svg>' +
          '<div><h1>梅花伞</h1><div style="font-size:11px;color:#6b7280;letter-spacing:.16em">定制伞报价单</div></div>' +
        '</div>' +
        '<div class="doc-meta">' +
          '报价编号：' + (isDraft ? '下单后生成' : quoteNo) + '<br>' +
          '出具日期：' + theDate + '<br>' +
          stampLine +
          (isRep() ? '业务员：' : '报价人：') + esc(owner) + '<br>' +
          '货币单位：人民币元（未税）' +
        '</div>' +
      '</div>' +
      party +
      '<div class="cols"><div class="col-a">' +
        '<div class="doc-title"><b>一、定制配置</b></div>' +
        '<table>' + rowsHtml + '</table>' +
      '</div><div class="col-b">' +
        '<div class="doc-title"><b>二、单价构成（元 / 支）</b></div>' +
        '<table>' +
          '<thead><tr><th>项目</th><th>说明</th><th class="num">单价</th></tr></thead><tbody>' + itemRows +
          '<tr class="sum-row"><td>配置合计</td><td style="color:#6b7280;font-size:10.5px">数量系数 ×' + r.tier.f.toFixed(2) +
          (state.rush ? ' · 加急 ×1.15' : '') + '</td><td class="num">' + P.money(r.material) + '</td></tr>' +
          '<tr class="sum-row"><td>建议单价</td><td></td><td class="num">¥' + P.money(r.unit) + '</td></tr>' +
        '</tbody></table>' +
        '<div class="doc-title"><b>三、订单金额</b></div>' +
        '<table><tbody>' +
          '<tr><td style="width:50%">数量</td><td class="num">' + r.qty.toLocaleString(langTag()) + ' 支</td></tr>' +
          '<tr><td>单价</td><td class="num">¥' + P.money(r.unit) + '</td></tr>' +
          '<tr><td>货款小计</td><td class="num">¥' + P.money(r.goods) + '</td></tr>' +
          '<tr><td>一次性费用</td><td class="num">¥' + P.money(r.oneTimeTotal) + '</td></tr>' +
          '<tr class="sum-row"><td>订单预估总价</td><td class="num">¥' + P.money(r.total) + '</td></tr>' +
          '<tr><td>摊薄到单支</td><td class="num">¥' + P.money(r.amortized) + '</td></tr>' +
          '<tr><td>预估交期</td><td class="num">' + r.leadTime + '</td></tr>' +
        '</tbody></table>' +
        '<div class="doc-title"><b>四、一次性费用明细</b></div>' +
        '<table><tbody>' + otRows + '</tbody></table>' +
      '</div></div>' +
      '<div class="note">' +
        '<b>说明：</b>' +
        '<div class="nts">' +
          '<div class="nt"><i>1</i>以上为工厂出厂参考价，含常规生产工艺，不含税费、运费与特殊包装运费。</div>' +
          '<div class="nt"><i>2</i>低于各伞型起订量时按小批量系数计价，实际以正式合同为准。</div>' +
          '<div class="nt"><i>3</i>打样费在量产订单确认后可从货款中抵扣。</div>' +
          '<div class="nt"><i>4</i>印刷文件请提供 AI / PDF 矢量稿，字体需转曲，出血 3mm。</div>' +
          '<div class="nt"><i>5</i>电镀色、布料色与潘通色存在工艺色差，以双方确认样品为准。</div>' +
          '<div class="nt"><i>6</i>本报价有效期 30 天，最终解释权归供方所有。</div>' +
        '</div>' +
      '</div>' +
      '<div class="stamp">' +
        '<span>' + (isRep() || isAdmin() ? '报价人：' + esc(owner) : '客户确认：______________') + '</span>' +
        '<span>客户确认：______________</span>' +
        '<span>日期：' + theDate + '</span>' +
      '</div>' +
      revPanelHtml();

    $('sheetBody').innerHTML = html;

    /* 修改记录的展开/收起：只换 hidden，不整张单重绘，免得把滚动位置抖掉 */
    var tg = $('revToggle');
    if (tg) tg.addEventListener('click', function () {
      revOpen = !revOpen;
      var b = $('revBody');
      if (b) b.hidden = !revOpen;
      var hint = tg.querySelector('span');
      if (hint) hint.textContent = revOpen ? '收起' : '点开查看每次改了哪几项';
    });

    var bc = $('btnConfirm'), bp = $('btnPrint'), bd = $('btnCloseDone'), ba = $('btnBackAdjust'),
        be = $('btnEditOrder');
    if (bc) bc.hidden = !isDraft;                    // 草稿：确定下单
    if (ba) ba.hidden = !isDraft;                    // 草稿：继续调整
    if (bp) bp.hidden = isDraft || justOrdered;      // 历史单据仍可打印 / 存 PDF
    if (bd) bd.hidden = isDraft;                     // 已落库：只留「关闭」
    /* 历史单据：客户改自己的单、业务员改客户的单、管理员改任意单 */
    if (be) be.hidden = isDraft || !me;
  }

  /* ===================================================================== */
  /* 提示 / 弹层                                                            */
  /* ===================================================================== */
  var toastTimer;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  function openModal(id) {
    $(id).classList.add('open');
    $(id).setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    $(id).classList.remove('open');
    $(id).setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ===================================================================== */
  /* 登录                                                                  */
  /* ===================================================================== */
  var gateRole = 'customer';
  var gateMode = 'login';        // login | register

  /* 三种身份的登录口径：客户手机号或邮箱、业务员 4 位工号、管理员账号名 */
  var GATE_ROLE = {
    customer: {
      label: '手机号 / 邮箱<i>*</i>', max: 80, ph: '手机号或邮箱，例如 13800000001 / li@qq.com',
      login: '手机号、邮箱都能登录；第一次用请点上方「注册新账号」。',
      reg: '手机号或邮箱填一个就能注册（也可以都填，之后两个都能登录）。注册后自动登录，报价单记在你自己名下。'
    },
    rep: {
      label: '业务员工号（4 位数字）<i>*</i>', max: 4, ph: '例如 1024',
      login: '用 4 位工号登录，登录后可查看全部客户报价单并跟进状态。'
    },
    admin: {
      label: '管理员账号<i>*</i>', max: 20, ph: '例如 admin',
      login: '管理员账号可查看全部订单、开通与停用业务员；不参与报价与跟单。'
    }
  };

  function syncGateExtra() {
    /* 注册时的「另一项联系方式」跟着账号框走：填手机号就提示补邮箱，反之亦然 */
    if (gateRole !== 'customer') return;
    var isMail = ($('accInput').value || '').indexOf('@') >= 0;
    if ($('regExtraLabel')) $('regExtraLabel').textContent = isMail ? '补充手机号（可不填）' : '补充邮箱（可不填）';
    if ($('regEmail')) $('regEmail').placeholder = isMail
      ? '填了邮箱可再留手机号，两者都能登录'
      : '填了手机号可再留邮箱，两者都能登录';
  }

  function setGateMode(mode) {
    gateMode = mode;
    Array.prototype.forEach.call(document.querySelectorAll('.gate-mode'), function (b) {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    $('gateNew').style.display = (gateRole !== 'customer' || mode === 'login') ? 'none' : '';
    syncGateExtra();
    $('btnLogin').textContent = (gateRole === 'customer' && mode === 'register')
      ? '注册并进入系统' : '登录 / 进入系统';
    if (gateRole in GATE_ROLE) {
      var cfg = GATE_ROLE[gateRole];
      $('gateTip').textContent = (gateRole === 'customer' && mode === 'register') ? cfg.reg : cfg.login;
    }
    $('gateErr').textContent = '';
  }

  function setGateRole(role) {
    gateRole = role;
    Array.prototype.forEach.call(document.querySelectorAll('.gate-tab'), function (b) {
      b.classList.toggle('active', b.dataset.tab === role);
    });
    var cfg = GATE_ROLE[role] || GATE_ROLE.customer;
    /* 只有客户能自助注册，业务员由管理员开通，管理员账号唯一 */
    $('gateModes').style.display = role === 'customer' ? '' : 'none';
    $('accLabel').innerHTML = cfg.label;
    var acc = $('accInput');
    acc.value = '';
    acc.maxLength = cfg.max;
    acc.type = role === 'rep' ? 'tel' : 'text';
    acc.placeholder = cfg.ph;
    acc.inputMode = role === 'rep' ? 'numeric' : 'text';
    $('gateTip').textContent = cfg.login;
    $('gateErr').textContent = '';
    if (role !== 'customer') {
      gateMode = 'login';
      $('gateNew').style.display = 'none';
      $('btnLogin').textContent = '登录 / 进入系统';
    } else {
      setGateMode(gateMode);
    }
  }

  function showGate(msg) {
    $('gate').classList.add('open');
    document.body.classList.add('locked');
    if (msg) $('gateErr').textContent = msg;
    setTimeout(function () { if (gateRole === 'customer') $('accInput').focus(); }, 80);
  }
  function hideGate() {
    $('gate').classList.remove('open');
    document.body.classList.remove('locked');
    $('gateErr').textContent = '';
  }

  /* 撤掉启动占位。index.html 的 head 里那段脚本负责「显不显示」，
     这里负责「什么时候收」：身份拿到、或者判定没有身份、或者彻底失败。
     无论走哪条路都必须调用一次 —— 漏掉的话用户就被一块遮罩永久挡在外面。 */
  function bootDone() {
    if (window.__plumBootDone) return;
    window.__plumBootDone = true;
    document.documentElement.className =
      document.documentElement.className.replace(/\s*boot-armed\b/, '');
    var b = $('boot');
    if (b && b.parentNode) b.parentNode.removeChild(b);
  }

  function doLogin() {
    var acc = ($('accInput').value || '').trim();
    var pwd = ($('pwdInput').value || '').trim();
    var isEmailAcc = acc.indexOf('@') >= 0;
    if (!acc) {
      $('gateErr').textContent = gateRole === 'rep' ? '请填写工号'
        : (gateRole === 'admin' ? '请填写管理员账号' : '请填写手机号或邮箱');
      return;
    }
    if (!pwd) { $('gateErr').textContent = '请输入密码'; return; }
    if (gateRole === 'rep' && !/^\d{4}$/.test(acc)) { $('gateErr').textContent = '工号需为 4 位数字'; return; }
    if (gateRole === 'customer' && isEmailAcc && !isEmail(acc)) {
      $('gateErr').textContent = '邮箱格式不对，请检查是否漏了 @ 或域名'; return;
    }
    if (gateRole === 'customer' && !isEmailAcc && !/^1\d{10}$/.test(acc.replace(/\D/g, ''))) {
      $('gateErr').textContent = '请输入 11 位手机号，或改用邮箱登录'; return;
    }

    var registering = gateRole === 'customer' && gateMode === 'register';
    var extra = ($('regEmail').value || '').trim();
    if (registering) {
      /* 新密码才要求 6 位以上；老账号的短密码照样能登录 */
      if (pwd.length < 6) { $('gateErr').textContent = '密码至少 6 位'; return; }
      /* 手机号注册时，另一个输入框里补的邮箱（或反过来）一起提交，两个都能登录 */
      if (!isEmailAcc && extra && !isEmail(extra)) {
        $('gateErr').textContent = '补充的邮箱格式不对，请检查'; return;
      }
      if (isEmailAcc && extra && !/^1\d{10}$/.test(extra.replace(/\D/g, ''))) {
        $('gateErr').textContent = '补充的手机号需为 11 位'; return;
      }
    }

    var body;
    if (gateRole === 'rep') body = { role: 'rep', code: acc, pwd: pwd };
    else if (gateRole === 'admin') body = { role: 'admin', code: acc, pwd: pwd };
    else {
      body = {
        role: 'customer',
        account: acc,
        phone: isEmailAcc ? (extra || '') : acc,
        email: isEmailAcc ? acc : (extra || ''),
        pwd: pwd,
        name: ($('regName').value || '').trim(),
        company: ($('regCompany').value || '').trim()
      };
    }

    $('btnLogin').disabled = true;
    $('btnLogin').textContent = registering ? '注册中…' : '登录中…';
    api(registering ? '/auth/register' : '/auth/login', { method: 'POST', body: body }).then(function (j) {
      token = j.session.token;
      me = j.user;
      try { localStorage.setItem(TOKEN_KEY, token); } catch (e) { /* ignore */ }
      afterLogin(j.created || registering, j.boot);
    }).catch(function (e) {
      $('gateErr').textContent = e.message || '登录失败';
    }).then(function () {
      $('btnLogin').disabled = false;
      $('btnLogin').textContent = gateRole === 'rep'
        ? '登录 / 进入系统'
        : (gateMode === 'register' ? '注册并进入系统' : '登录 / 进入系统');
    });
  }

  function afterLogin(created, boot) {
    hideGate();
    paintIdentity();
    /* 下单页默认留空：只有历史客户信息可以一键带入，绝不预先塞当前账号的资料 */
    lead = blankLead();
    paintLead();
    sync();

    /* 先落地到目标页面再等数据。
       以前是「等 /quotes 回来 → 才切视图」，于是点完登录人还站在登录框上，
       隧道一慢就是三四秒的完全静默 —— 用户只会觉得「卡死了/没反应」。
       现在立刻切过去，表格区域自己显示加载态，数据到了再填。 */
    setView(landingView());

    /* 登录响应已经带回了全量订单，先画上；万一服务端是老版本没带 boot，
       再补一次请求兜底。 */
    var hadBoot = applyBoot(boot);
    if (!hadBoot) paintQuotesLoading(true);

    var jobs = [hadBoot ? Promise.resolve() : loadQuotes()];
    if (isAdmin()) jobs.push(refreshStaff());
    return Promise.all(jobs).then(function () {
      if (!hadBoot) renderLeadHistory();
      /* 文案整句先拼好再过 T()：分片翻会把「（管理员）」括号里那半句漏掉 */
      toast(created
        ? T('账号已开通，') + T(isRep() ? '开始接单吧' : '开始选配吧')
        : (isAdmin()
          ? T('欢迎回来，') + me.name + T('（管理员）')
          : T('欢迎回来，') + me.name));
    });
  }

  function landingView() {
    if (isAdmin()) return 'orders';
    return isRep() ? 'ledger' : 'config';
  }

  function roleText() {
    return isAdmin() ? '管理员' : (isRep() ? '业务员' : '客户');
  }

  function paintIdentity() {
    var has = !!me;
    $('whoChip').classList.toggle('set', has);
    $('whoDot').textContent = has ? me.name.slice(0, 1) : '?';
    $('whoName').textContent = has ? me.name : '未登录';
    $('whoMeta').textContent = has
      ? (isAdmin() ? '账号 ' + me.code
        : (isRep() ? '工号 ' + me.code : (me.company || me.phone || me.email || '')))
      : '点击登录';
    $('whoRole').textContent = has ? roleText() : '—';
    $('whoRole').className = 'role-badge ' + (has ? me.role : '');
    document.body.dataset.role = has ? me.role : '';

    Array.prototype.forEach.call(document.querySelectorAll('[data-only]'), function (n) {
      n.style.display = onlyMatches(n.dataset.only) ? '' : 'none';
    });
    $('heroEyebrow').textContent = !has ? '定制伞 · 在线即时报价'
      : (isAdmin() ? '管理员后台 · 订单与业务员'
        : (isRep() ? '业务员工作台 · 代客报价与跟单' : '客户自助选配 · 实时报价'));
    var lo = $('ledgerOwner');
    if (lo) lo.textContent = has ? me.name + (isRep() ? ' · 工号 ' + me.code : ' · 客户账号') : '—';
    var rd2 = $('repDot2');
    if (rd2) {
      rd2.textContent = has ? me.name.slice(0, 1) : '?';
      rd2.classList.toggle('is-cust', has && !isRep());
    }
    var lsc = $('ledgerScope');
    if (lsc) lsc.textContent = !has ? '全部客户与业务员的报价单'
      : (isRep() ? '业务员视角 · 可见全部客户与业务员的报价单'
        : (isAdmin() ? '管理员视角 · 全部订单可修改' : '客户视角 · 仅显示你自己的报价单'));
  }

  function logout() {
    var t = token;
    token = t;
    api('/auth/logout', { method: 'POST' }).catch(function () { }).then(function () {
      token = '';
      me = null;
      records = [];
      allRecords = [];
      activeRecord = null;
      try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
      paintIdentity();
      renderMine();
      renderLedger();
      renderOrders();
      renderLeadHistory();
      setView('config');
      showGate();
      toast('已退出登录');
    });
  }

  /* ===================================================================== */
  /* 报价单：生成 / 读取                                                   */
  /* ===================================================================== */
  /* 数据还没回来时，表格区域要明确说「正在读取」，而不是一片空白。
     空白会让人以为页面没反应 —— 恰恰是慢线路下最容易被误读的形态。 */
  function paintQuotesLoading(on) {
    ['ledgerEmpty', 'aoEmpty', 'mineEmpty'].forEach(function (id) {
      var n = $(id);
      if (!n) return;
      if (on) { n.style.display = ''; n.textContent = T('正在读取…'); }
    });
  }

  /* ---------------------------------------------------------------
     筛选改成在本地做。

     以前每动一次筛选（点状态标签、敲一个字、勾「只看我名下」）都重发
     GET /api/quotes，把整张表再拉一遍。走隧道一次 0.5～1.6 秒，于是
     点个「待跟进」要等一秒多才变，键盘输入更是每 220ms 就排一个请求。
     而单据本来就不多（当前 7 条），全量数据登录时已经在内存里了，
     本地筛一遍是 0 毫秒的事。请求只留两类：真正的重新取数、以及写操作。 */
  function matchKw(r, kw) {
    if (!kw) return true;
    var hay = [r.no, r.company, r.contact, r.phone, r.email, r.summary, r.repName, r.repCode]
      .map(function (v) { return String(v == null ? '' : v).toLowerCase(); })
      .join('\u0001');
    return hay.indexOf(kw) >= 0;
  }

  function localFilter(list) {
    /* 业务员用跟单台的筛选器，管理员用全部订单页的筛选器 */
    var sfx = isAdmin() ? 'ao' : 'ledger';
    var kw = String(($(sfx + 'Search') && $(sfx + 'Search').value) || '').trim().toLowerCase();
    var st = ($(sfx + 'Filter') && $(sfx + 'Filter').value) || 'all';
    var from = ($(sfx + 'From') && $(sfx + 'From').value) || '';
    var to = ($(sfx + 'To') && $(sfx + 'To').value) || '';
    var mineOnly = isRep() && $('ledgerMine') && $('ledgerMine').checked;
    var repCode = ($('aoRep') && $('aoRep').value) || '';

    return list.filter(function (r) {
      if (st && st !== 'all' && r.status !== st) return false;
      if (from && String(r.orderDate || '') < from) return false;
      if (to && String(r.orderDate || '') > to) return false;
      if (mineOnly && (!me || r.repId !== me.id)) return false;
      if (repCode && r.repCode !== repCode) return false;
      return matchKw(r, kw);
    });
  }

  /* 本地筛完直接重绘：这个路径上一次网络请求都没有 */
  function applyFilters() {
    if (!me) { allRecords = []; records = []; renderMine(); renderLedger(); renderOrders(); return; }
    records = localFilter(allRecords);
    renderMine();
    renderLedger();
    renderOrders();
  }

  /* 真正去服务端取全量。只在登录、刷新、写完库之后调用。 */
  function loadQuotes() {
    if (!me) { allRecords = []; records = []; renderMine(); renderLedger(); renderOrders(); return Promise.resolve(); }
    if (!allRecords.length) paintQuotesLoading(true);
    return api('/quotes').then(function (j) {
      allRecords = j.items || [];
      stats = j.stats || stats;
      paintStats();
      applyFilters();
      renderLeadHistory();
    }).catch(function (e) {
      if (e.status === 401) { token = ''; me = null; paintIdentity(); showGate('登录已过期，请重新登录'); }
      else toast('读取报价单失败：' + e.message);
    });
  }

  /* 登录响应里已经带了全量订单（服务端 boot 字段），直接落地，不再补一次请求 */
  function applyBoot(boot) {
    if (!boot) return false;
    allRecords = boot.items || [];
    stats = boot.stats || stats;
    paintStats();
    applyFilters();
    renderLeadHistory();
    return true;
  }

  function paintStats() {
    ['all', 'new', 'quoted', 'follow', 'won', 'lost'].forEach(function (k) {
      ['st-', 'ao-'].forEach(function (pfx) {
        var n = $(pfx + k);
        if (n) n.textContent = stats[k] || 0;
      });
    });
  }

  /* 第一步：预览。只渲染、不落库，等用户点「确定下单」才写数据库。 */
  function previewQuote() {
    /* 改单态下这个按钮就是「保存修改」，避免用户以为又要下一张新单 */
    if (editing) { saveEditing(); return; }
    if (!me) { showGate('请先登录再生成报价单'); return; }
    var miss = missingLead();
    if (miss.length) {
      toast(miss.indexOf('正确的邮箱') >= 0
        ? '邮箱格式不对，请检查是否漏了 @ 或域名，例如 123456@qq.com、li@company.com.cn'
        : '请先填写' + miss.join('、'));
      setView('config');
      var order = [
        ['company', 'Company'], ['contact', 'Contact'], ['phone', 'Phone'], ['email', 'Email']
      ];
      var first = 'company';
      for (var i = 0; i < order.length; i++) {
        if (!String(lead[order[i][0]] || '').trim() || (order[i][0] === 'email' && miss.indexOf('正确的邮箱') >= 0)) {
          first = order[i][0]; break;
        }
      }
      var id = 'lead' + first.charAt(0).toUpperCase() + first.slice(1) + (isRep() ? '2' : '');
      var panel = isRep() ? 'repLeadPanel' : 'custPanel';
      $(panel).scrollIntoView({ behavior: 'smooth', block: 'center' });
      if ($(id)) { $(id).focus(); $(id).closest('.field').classList.add('err'); }
      return;
    }

    var r = P.quote(state);
    activeRecord = null;
    justOrdered = false;
    quoteNo = '预览中（未下单）';
    renderSheet(r);
    openSheetModal();
  }

  /* 第二步：确定下单。这一步才真正生成编号并写入数据库。 */
  function confirmOrder() {
    if (!me) { showGate('请先登录再下单'); return; }
    var btn = $('btnConfirm');
    if (btn.disabled) return;
    btn.disabled = true;
    btn.textContent = '正在下单…';

    var r = P.quote(state);
    api('/quotes', {
      method: 'POST',
      body: {
        lead: lead, cfg: state, qty: r.qty, unit: r.unit, total: r.total,
        summary: summarize(state), repCode: isRep() ? me.code : ''
      }
    }).then(function (j) {
      activeRecord = j.quote;
      justOrdered = true;
      quoteNo = j.quote.no;
      renderSheet(r);
      toast('下单成功，报价单已生成：' + j.quote.no);
      /* 新单刚落库，本地补进去就能立刻看到，不必再拉一次全量 */
      if (j.quote) allRecords.unshift(j.quote);
      stats[j.quote.status] = (stats[j.quote.status] || 0) + 1;
      stats.all += 1;
      paintStats();
      applyFilters();
      return Promise.resolve();
    }).catch(function (e) {
      if (e.status === 401) { showGate('登录已过期，请重新登录'); return; }
      toast('下单失败：' + e.message);
    }).then(function () {
      btn.disabled = false;
      btn.textContent = '确定下单';
    });
  }

  function openSheetModal() { openModal('quoteModal'); }

  /* ===================================================================== */
  /* 客户：我的报价单（按日期归档）                                        */
  /* ===================================================================== */
  function renderMine() {
    var host = $('mineList');
    if (!host) return;
    host.innerHTML = '';
    var empty = $('mineEmpty');
    if (!me || isRep()) { if (empty) empty.style.display = 'none'; return; }

    if (!records.length) { if (empty) empty.style.display = ''; return; }
    if (empty) empty.style.display = 'none';

    var byDay = {};
    records.forEach(function (r) {
      var d = r.orderDate || '—';
      (byDay[d] = byDay[d] || []).push(r);
    });

    Object.keys(byDay).sort().reverse().forEach(function (day) {
      var list = byDay[day];
      var sum = list.reduce(function (a, b) { return a + (Number(b.total) || 0); }, 0);
      var box = el('div', 'day-group');
      var en = window.I18N && window.I18N.lang === 'en';
      var head = en
        ? list.length + (list.length === 1 ? ' quotation' : ' quotations') + ' · total ¥'
        : list.length + ' 份报价单 · 合计 ¥';
      box.appendChild(el('div', 'day-head',
        '<b>' + fmtDay(day) + '</b><span>' + head + P.money(sum) + '</span>'));

      var grid = el('div', 'day-cards');
      list.forEach(function (r) {
        var card = el('button', 'qcard');
        card.type = 'button';
        card.innerHTML =
          '<div class="qcard-top"><span class="qcard-no">' + esc(r.no) + '</span>' +
          '<span class="st ' + r.status + '">' + (STATUS_TXT[r.status] || r.status) + '</span></div>' +
          '<div class="qcard-sum">' + esc(r.summary) + '</div>' +
          '<div class="qcard-foot"><span>' + Number(r.qty).toLocaleString(langTag()) + (window.I18N && window.I18N.lang === 'en' ? ' pcs' : ' 支') + '</span>' +
          '<b>¥' + P.money(r.total) + '</b></div>' +
          '<div class="qcard-time">' + fmtDate(r.ts) + (r.repName ? ' · 跟进 ' + esc(r.repName) : '') + '</div>';
        card.addEventListener('click', function () { openRecord(r); });
        grid.appendChild(card);
      });
      box.appendChild(grid);
      host.appendChild(box);
    });
  }

  /* ===================================================================== */
  /* 业务员：跟单台账                                                      */
  /* ===================================================================== */
  function renderLedger() {
    var body = $('ledgerBody');
    if (!body) return;
    body.innerHTML = '';
    var empty = $('ledgerEmpty');
    if (!me || !isRep()) { if (empty) empty.style.display = 'none'; return; }
    empty.style.display = records.length ? 'none' : '';
    empty.textContent = records.length ? '' : '当前筛选条件下没有记录。客户一生成报价单就会自动出现在这里。';

    records.forEach(function (rec) {
      var tr = el('tr');

      var tdNo = el('td', 'no', esc(rec.no));

      var tdCust = el('td', 'cust',
        '<b>' + esc(rec.company || '—') + '</b><i>' + esc(rec.contact || '') +
        (rec.city ? ' · ' + esc(rec.city) : '') + '</i>');

      var tdPhone = el('td', 'col-phone',
        '<a class="tel" href="tel:' + esc(rec.phone || '') + '">' + esc(rec.phone || '—') + '</a>' +
        (rec.im ? '<br><span class="im">' + esc(rec.im) + '</span>' : '') +
        (rec.email ? '<br><span class="im">' + esc(rec.email) + '</span>' : ''));

      var tdCfg = el('td', 'cfg col-cfg', esc(rec.summary));

      var tdQty = el('td', 'num', Number(rec.qty).toLocaleString(langTag()));
      var tdUnit = el('td', 'num col-unit', '¥' + P.money(rec.unit));
      var tdTotal = el('td', 'num col-total', '<b style="font-weight:600">¥' + P.money(rec.total) + '</b>');
      var tdRep = el('td', 'rep col-rep', rec.repName
        ? '<span class="rep-name">' + esc(rec.repName) + '</span><i class="muted">' + esc(rec.repCode) + '</i>'
        : esc('客户自助'));

      var tdStatus = el('td');
      var sel = el('select');
      sel.className = 'st ' + rec.status;
      ['new', 'quoted', 'follow', 'won', 'lost'].forEach(function (s) {
        var o = el('option', '', STATUS_TXT[s]);
        o.value = s;
        sel.appendChild(o);
      });
      sel.value = rec.status;
      var prevStatus = rec.status;
      sel.addEventListener('change', function () {
        var next = sel.value;
        /* 乐观更新：状态徽章立刻变色，PATCH 在路上。
          以前是等 PATCH 回来再整表重拉一次，一个下拉要点一秒多才认。 */
        sel.className = 'st ' + next;
        if (stats[prevStatus] > 0) stats[prevStatus] -= 1;
        stats[next] = (stats[next] || 0) + 1;
        rec.status = next;
        paintStats();
        api('/quotes/' + rec.id, { method: 'PATCH', body: { status: next } })
          .then(function (j) {
            prevStatus = next;
            /* 服务端会把「状态改为…」写进 action 字段，用它覆盖本地那条，
               时间列和跟进备注才不会停在旧值上。 */
            if (j && j.quote) {
              var idx = allRecords.indexOf(rec);
              if (idx >= 0) allRecords[idx] = j.quote;
            }
            toast('已标记为「' + STATUS_TXT[next] + '」');
            applyFilters();
          })
          .catch(function (e) {
            /* 失败就退回原状态，不能让界面停在假成功上 */
            if (stats[next] > 0) stats[next] -= 1;
            stats[prevStatus] = (stats[prevStatus] || 0) + 1;
            rec.status = prevStatus;
            sel.value = prevStatus;
            sel.className = 'st ' + prevStatus;
            paintStats();
            applyFilters();
            toast('更新失败：' + e.message);
          });
      });
      tdStatus.appendChild(sel);

      /* 下单时间那一格顺手带上「改过 N 次」，业务员扫一眼就知道哪张单反复改过 */
      var nRev = Number(rec.revCount) || 0;
      var tdTime = el('td', 'tm col-tm',
        fmtDate(rec.ts) + '<br><span class="muted">' + esc(rec.action || '') + '</span>' +
        (nRev
          ? '<br><span class="rev-tag" title="' + esc(T('这张单改过 ') + nRev + T(' 次，点开可看每次改了什么')) + '">' +
            esc(nRev === 1 ? T('改过 1 次') : T('改过 ') + nRev + T(' 次')) + '</span>'
          : ''));

      var tdOps = el('td', 'ops-cell');
      var ops = el('div', 'ops');
      var bOpen = el('button', '', '打开');
      bOpen.type = 'button';
      bOpen.addEventListener('click', function () { openRecord(rec); });
      var bCopy = el('button', '', '复制');
      bCopy.type = 'button';
      bCopy.addEventListener('click', function () { copyLead(rec); });
      var bClaim = el('button', '', '认领');
      bClaim.type = 'button';
      bClaim.title = '把这条报价单挂到自己名下';
      bClaim.addEventListener('click', function () {
        bClaim.disabled = true;
        api('/quotes/' + rec.id, { method: 'PATCH', body: { status: rec.status, repCode: me.code, action: '认领跟进：' + me.name } })
          .then(function () {
            /* 认领结果本地改掉即可，不用把整张表再拉一遍 */
            rec.repId = me.id;
            rec.repName = me.name;
            rec.repCode = me.code;
            toast('已认领，客户归你跟进');
            applyFilters();
          })
          .catch(function (e) { toast('认领失败：' + e.message); })
          .then(function () { bClaim.disabled = false; });
      });
      ops.appendChild(bOpen);
      ops.appendChild(bCopy);
      ops.appendChild(bClaim);
      tdOps.appendChild(ops);

      [tdNo, tdCust, tdPhone, tdCfg, tdQty, tdUnit, tdTotal, tdRep, tdStatus, tdTime, tdOps]
        .forEach(function (td) { tr.appendChild(td); });
      body.appendChild(tr);
    });
  }

  /* ===================================================================== */
  /* 管理员：全部订单（可查看、可改单）                                    */
  /* ===================================================================== */
  function renderOrders() {
    var body = $('aoBody');
    if (!body) return;
    body.innerHTML = '';
    var empty = $('aoEmpty');
    if (!isAdmin()) { if (empty) empty.style.display = 'none'; return; }
    empty.style.display = records.length ? 'none' : '';
    empty.textContent = records.length ? '' : '当前筛选条件下没有订单。';

    records.forEach(function (rec) {
      var tr = el('tr');
      var tdNo = el('td', 'no', esc(rec.no));
      var tdCust = el('td', 'cust',
        '<b>' + esc(rec.company || '—') + '</b><i>' + esc(rec.contact || '') +
        (rec.city ? ' · ' + esc(rec.city) : '') + '</i>');
      var tdPhone = el('td', 'col-phone',
        '<a class="tel" href="tel:' + esc(rec.phone || '') + '">' + esc(rec.phone || '—') + '</a>' +
        (rec.im ? '<br><span class="im">' + esc(rec.im) + '</span>' : '') +
        (rec.email ? '<br><span class="im">' + esc(rec.email) + '</span>' : ''));
      var tdCfg = el('td', 'cfg col-cfg', esc(rec.summary));
      var tdQty = el('td', 'num', Number(rec.qty).toLocaleString(langTag()));
      var tdUnit = el('td', 'num col-unit', '¥' + P.money(rec.unit));
      var tdTotal = el('td', 'num col-total', '<b style="font-weight:600">¥' + P.money(rec.total) + '</b>');
      var tdRep = el('td', 'rep col-rep', rec.repName
        ? '<span class="rep-name">' + esc(rec.repName) + '</span><i class="muted">' + esc(rec.repCode) + '</i>'
        : esc('客户自助'));
      var tdStatus = el('td', '', '<span class="st ' + rec.status + '">' + (STATUS_TXT[rec.status] || rec.status) + '</span>');
      var tdTime = el('td', 'tm col-tm',
        fmtDate(rec.ts) + '<br><span class="muted">' + esc(rec.action || '') + '</span>');

      var tdOps = el('td', 'ops-cell');
      var ops = el('div', 'ops');
      var bOpen = el('button', '', '查看');
      bOpen.type = 'button';
      bOpen.addEventListener('click', function () { openRecord(rec); });
      var bCopy = el('button', '', '复制');
      bCopy.type = 'button';
      bCopy.addEventListener('click', function () { copyLead(rec); });
      /* 管理员也能改单：直接从这里进编辑器，省得先打开再点「修改这张单」 */
      var bEdit = el('button', '', '修改');
      bEdit.type = 'button';
      bEdit.addEventListener('click', function () { startEditing(rec); });
      ops.appendChild(bOpen);
      ops.appendChild(bEdit);
      ops.appendChild(bCopy);
      tdOps.appendChild(ops);

      [tdNo, tdCust, tdPhone, tdCfg, tdQty, tdUnit, tdTotal, tdRep, tdStatus, tdTime, tdOps]
        .forEach(function (td) { tr.appendChild(td); });
      body.appendChild(tr);
    });
  }

  /* ===================================================================== */
  /* 管理员：业务员管理                                                    */
  /* ===================================================================== */
  var repList = [];

  function refreshStaff() {
    if (!isAdmin()) return Promise.resolve();
    return api('/admin/reps').then(function (j) {
      repList = j.items || [];
      renderStaff();
      fillRepFilter();
    }).catch(function (e) { toast('读取业务员失败：' + e.message); });
  }

  function fillRepFilter() {
    var sel = $('aoRep');
    if (!sel) return;
    var keep = sel.value;
    sel.innerHTML = '<option value="">全部业务员</option>';
    repList.forEach(function (r) {
      var o = el('option', '', esc(r.name + ' / ' + r.code));
      o.value = r.code;
      sel.appendChild(o);
    });
    sel.value = keep && repList.some(function (r) { return r.code === keep; }) ? keep : '';
  }

  function renderStaff() {
    var body = $('staffBody');
    if (!body) return;
    body.innerHTML = '';
    var empty = $('staffEmpty');
    if (!isAdmin()) { if (empty) empty.style.display = 'none'; return; }
    empty.style.display = repList.length ? 'none' : '';

    repList.forEach(function (r) {
      var tr = el('tr');
      tr.appendChild(el('td', 'no', esc(r.code)));
      tr.appendChild(el('td', 'cust', '<b>' + esc(r.name) + '</b>'));
      tr.appendChild(el('td', 'col-phone', esc(r.phone || '—')));
      tr.appendChild(el('td', 'num', String(r.orders || 0)));
      tr.appendChild(el('td', 'num', '¥' + P.money(r.amount || 0)));
      tr.appendChild(el('td', 'tm col-tm', fmtDate(r.createdAt)));

      var ops = el('div', 'ops');
      var bEdit = el('button', '', '修改');
      bEdit.type = 'button';
      bEdit.addEventListener('click', function () { editRep(r); });
      var bPwd = el('button', '', '重置密码');
      bPwd.type = 'button';
      bPwd.addEventListener('click', function () {
        var p = prompt('给「' + r.name + '」设置新密码（至少 6 位）：', '888888');
        if (p == null) return;
        if (String(p).trim().length < 6) { toast('密码至少 6 位'); return; }
        api('/admin/reps/' + r.id, { method: 'PATCH', body: { pwd: String(p).trim() } })
          .then(function () { toast('密码已重置，该业务员需重新登录'); })
          .catch(function (e) { toast('重置失败：' + e.message); });
      });
      var bDel = el('button', '', '停用');
      bDel.type = 'button';
      bDel.addEventListener('click', function () {
        if (!confirm('停用「' + r.name + '（' + r.code + '）」？\n\n他会立即无法登录；名下的历史订单不会被删除，仍留在台账里。')) return;
        api('/admin/reps/' + r.id, { method: 'DELETE' })
          .then(function () { toast('已停用 ' + r.name); return refreshStaff(); })
          .catch(function (e) { toast('停用失败：' + e.message); });
      });
      ops.appendChild(bEdit);
      ops.appendChild(bPwd);
      ops.appendChild(bDel);

      var tdOps = el('td', 'ops-cell');
      tdOps.appendChild(ops);
      tr.appendChild(tdOps);
      body.appendChild(tr);
    });
  }

  function editRep(r) {
    var name = prompt('业务员姓名：', r.name);
    if (name == null) return;
    if (!String(name).trim()) { toast('姓名不能为空'); return; }
    var code = prompt('工号（4 位数字）：', r.code);
    if (code == null) return;
    if (!/^\d{4}$/.test(String(code).trim())) { toast('工号需为 4 位数字'); return; }
    var phone = prompt('手机（可留空）：', r.phone || '');
    if (phone == null) return;
    api('/admin/reps/' + r.id, {
      method: 'PATCH',
      body: { name: String(name).trim(), code: String(code).trim(), phone: String(phone).trim() }
    }).then(function () {
      toast('已保存');
      /* 改了工号会影响单据上的 rep_code，必须重新取数，不能只本地改 */
      return refreshStaff().then(loadQuotes);
    }).catch(function (e) { toast('保存失败：' + e.message); });
  }

  function copyLead(rec) {
    var en = window.I18N && window.I18N.lang === 'en';
    var sep = en ? ': ' : '：';
    var txt = [
      T('报价编号') + sep + rec.no,
      T('下单日期') + sep + fmtDay(rec.orderDate),
      T('客户') + sep + rec.company + (en ? ' (' : '（') + rec.contact + (en ? ')' : '）'),
      T('电话') + sep + rec.phone + (rec.im ? '  ' + T('微信') + sep + rec.im : '') + (rec.email ? '  ' + T('邮箱') + sep + rec.email : ''),
      (en ? 'Configuration' : '配置') + sep + (T(rec.summary) || rec.summary),
      T('数量') + sep + Number(rec.qty).toLocaleString(langTag()) + (en ? ' pcs' : ' 支') +
        ' · ' + T('单价') + ' ¥' + P.money(rec.unit) + ' · ' + T('总价') + ' ¥' + P.money(rec.total),
      T('业务员') + sep + (rec.repName ? rec.repName + (en ? ' (' : '（') + rec.repCode + (en ? ')' : '）') : T('客户自助报价'))
    ].join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast('客户信息已复制'); }, function () { fallbackCopy(txt); });
    } else fallbackCopy(txt);
  }
  function fallbackCopy(txt) {
    var ta = el('textarea');
    ta.value = txt;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast('客户信息已复制'); } catch (e) { toast('复制失败，请手动选择'); }
    document.body.removeChild(ta);
  }

  function exportCsv() {
    if (!records.length) { toast('暂无可导出的记录'); return; }
    var en = window.I18N && window.I18N.lang === 'en';
    /* 表头与状态值都是纯文本，不进 DOM，必须手动走词表 */
    var head = ['报价编号', '下单日期', '生成时间', '客户', '联系人', '电话', '微信', '邮箱', '城市',
      '配置摘要', '数量', '单价', '总价', '业务员', '工号', '状态', '备注'].map(T);
    var lines = [head.join(',')];
    records.forEach(function (r) {
      lines.push([r.no, r.orderDate, fmtDate(r.ts), r.company, r.contact, r.phone, r.im, r.email, r.city,
        T(r.summary) || r.summary,
        r.qty, Number(r.unit).toFixed(2), Number(r.total).toFixed(2), r.repName || '', r.repCode || '',
        T(STATUS_TXT[r.status] || r.status), r.memo]
        .map(function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }).join(','));
    });
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = el('a');
    a.href = URL.createObjectURL(blob);
    a.download = (en ? 'Plum-Umbrella-ledger-' : '梅花伞-跟单台账-') + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
    toast('已导出 ' + records.length + ' 条记录');
  }

  function openRecord(rec) {
    stopEditing(true);
    Object.keys(P.DEFAULTS).forEach(function (k) {
      if (rec.cfg && rec.cfg[k] !== undefined && rec.cfg[k] !== null) state[k] = rec.cfg[k];
    });
    lead = {
      company: rec.company || '', contact: rec.contact || '', phone: rec.phone || '',
      im: rec.im || '', email: rec.email || '', city: rec.city || '', due: rec.due || '', memo: rec.memo || ''
    };
    paintLead();
    sanitize();
    sync();
    quoteNo = rec.no;
    activeRecord = rec;
    justOrdered = false;
    revOpen = false;
    /* 列表里可能没带全修改记录（台账只带回条数），打开时按需补一次 */
    sheetRevs = rec.revisions || [];
    renderSheet(P.quote(state));
    openSheetModal();
    if (!sheetRevs.length && rec.revCount) loadRevisions(rec.id);
  }

  /* ===================================================================== */
  /* 改单                                                                  */
  /* ===================================================================== */
  function loadRevisions(id) {
    return api('/quotes/' + id + '/revisions').then(function (j) {
      sheetRevs = j.revisions || [];
      var live = findRecord(id);
      if (live) { live.revisions = sheetRevs; live.revCount = sheetRevs.length; }
      if (activeRecord && activeRecord.id === id) renderSheet(P.quote(state));
    }).catch(function () { /* 记录拉不到不影响单据本身 */ });
  }

  function findRecord(id) {
    for (var i = 0; i < allRecords.length; i++) if (allRecords[i].id === id) return allRecords[i];
    return null;
  }

  /* 进入改单：关掉报价单弹层，把配置/客户信息面板当成编辑器用。
     顶部出现一条醒目的条，告诉你正在改哪张单、怎么退出。 */
  function startEditing(rec) {
    if (!rec || !me) return;
    editing = rec;
    Object.keys(P.DEFAULTS).forEach(function (k) {
      if (rec.cfg && rec.cfg[k] !== undefined && rec.cfg[k] !== null) state[k] = rec.cfg[k];
    });
    state.qty = Number(rec.qty) || state.qty;
    lead = {
      company: rec.company || '', contact: rec.contact || '', phone: rec.phone || '',
      im: rec.im || '', email: rec.email || '', city: rec.city || '', due: rec.due || '', memo: rec.memo || ''
    };
    paintLead();
    sanitize();
    sync();

    var bar = $('editBar'), no = $('editNo');
    if (no) no.textContent = rec.no;
    if (bar) bar.hidden = false;
    closeModal('quoteModal');
    setView('config');
    if (bar) bar.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.body.classList.add('editing-order');
    toast('正在修改 ' + rec.no + '，改完点顶部「保存修改」');
  }

  /* quiet=true 用于「打开另一张单」前顺手收尾，不要弹提示 */
  function stopEditing(quiet) {
    var had = !!editing;
    editing = null;
    var bar = $('editBar');
    if (bar) bar.hidden = true;
    document.body.classList.remove('editing-order');
    var btn = $('btnEditSave');
    if (btn) { btn.disabled = false; btn.textContent = '保存修改'; }
    if (had && !quiet) toast('已退出改单，配置回到当前下单页');
    return had;
  }

  function saveEditing() {
    if (!editing) return;
    var miss = missingLead();
    if (miss.length) {
      toast(miss.indexOf('正确的邮箱') >= 0
        ? '邮箱格式不对，请检查是否漏了 @ 或域名，例如 123456@qq.com、li@company.com.cn'
        : '请先填写' + miss.join('、'));
      return;
    }
    var btn = $('btnEditSave');
    if (btn && btn.disabled) return;
    if (btn) { btn.disabled = true; btn.textContent = '正在保存…'; }

    var rec = editing;
    var r = P.quote(state);
    api('/quotes/' + rec.id, {
      method: 'PATCH',
      body: {
        company: lead.company, contact: lead.contact, phone: lead.phone,
        im: lead.im, email: lead.email, city: lead.city, due: lead.due, memo: lead.memo,
        cfg: state, qty: r.qty
      }
    }).then(function (j) {
      var fresh = j.quote;
      /* 用服务端回的那条覆盖本地列表里的旧值，再把页面刷成新价 */
      var idx = allRecords.indexOf(rec);
      if (idx < 0) idx = allRecords.indexOf(findRecord(rec.id));
      if (idx >= 0) allRecords[idx] = fresh;
      else allRecords.unshift(fresh);

      var before = rec.status;
      if (before !== fresh.status) {
        if (stats[before] > 0) stats[before] -= 1;
        stats[fresh.status] = (stats[fresh.status] || 0) + 1;
        paintStats();
      }
      applyFilters();

      editing = null;
      var bar = $('editBar');
      if (bar) bar.hidden = true;
      document.body.classList.remove('editing-order');
      if (btn) { btn.disabled = false; btn.textContent = '保存修改'; }
      /* 管理员改完回到「全部订单」：弹层后面别停在下单页，关掉就是刷新过的台账 */
      if (isAdmin()) setView('orders');

      /* 自动刷新展示：直接把刚存的这张单重新打开在报价单里 */
      activeRecord = fresh;
      quoteNo = fresh.no;
      justOrdered = false;
      revOpen = false;
      sheetRevs = j.revisions || [];
      renderSheet(P.quote(state));
      openSheetModal();

      var nCh = Number(j.changed) || 0;
      if (nCh) {
        toast(nCh === 1
          ? '已保存 1 处修改，' + fresh.no + ' 已更新'
          : '已保存 ' + nCh + ' 处修改，' + fresh.no + ' 已更新');
      } else toast('内容没有变化，' + fresh.no + ' 保持原样');
    }).catch(function (e) {
      if (e.status === 401) { showGate('登录已过期，请重新登录'); return; }
      toast('保存失败：' + e.message);
    }).then(function () {
      if (btn) { btn.disabled = false; btn.textContent = '保存修改'; }
    });
  }

  /* ===================================================================== */
  /* 事件绑定                                                              */
  /* ===================================================================== */
  function setQty(v) {
    state.qty = Math.max(1, Math.round(Number(v) || 1));
    sync();
  }

  function bind() {
    /* ---- 登录 ---- */
    Array.prototype.forEach.call(document.querySelectorAll('.gate-tab'), function (b) {
      b.addEventListener('click', function () { setGateRole(b.dataset.tab); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('.gate-mode'), function (b) {
      b.addEventListener('click', function () { setGateMode(b.dataset.mode); });
    });
    $('gateForm').addEventListener('submit', function (e) { e.preventDefault(); doLogin(); });
    $('accInput').addEventListener('input', function (e) {
      /* 业务员工号只收 4 位数字；客户是手机号或邮箱，不能洗字母和 @；
         管理员账号原样保留 */
      if (gateRole === 'rep') e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
      syncGateExtra();
    });
    $('accInput').addEventListener('blur', function (e) {
      if (gateRole !== 'customer') return;
      var v = (e.target.value || '').trim();
      if (v.indexOf('@') >= 0) {
        var n = normEmail(v);
        if (n !== e.target.value) e.target.value = n;      // 全角＠、。等自动纠正
      }
    });
    $('whoChip').addEventListener('click', function () {
      if (!me) return showGate();
      toast((isRep() ? '业务员 ' : '客户 ') + me.name
        + (isRep() ? ' · 工号 ' + me.code : ' · ' + (me.phone || me.email || '')));
    });
    $('btnLogout').addEventListener('click', logout);

    /* ---- 数量 ---- */
    $('qtyNum').addEventListener('input', function (e) {
      if (e.target.value === '') return;
      var n = Math.min(200000, Math.max(1, Math.round(Number(e.target.value))));
      state.qty = n;
      $('qtyRange').value = Math.min(20000, Math.max(100, n));
      updateRangeFill();
      refreshMathOnly();
    });
    $('qtyNum').addEventListener('blur', function () { sync(); });
    $('qtyRange').addEventListener('input', function (e) {
      state.qty = Number(e.target.value);
      $('qtyNum').value = state.qty;
      updateRangeFill();
      refreshMathOnly();
    });
    Array.prototype.forEach.call($('g-qtyPreset').children, function (b) {
      b.addEventListener('click', function () {
        setQty(b.dataset.qty);
        Array.prototype.forEach.call($('g-qtyPreset').children, function (x) { x.classList.remove('active'); });
        b.classList.add('active');
      });
    });

    $('opt-sample').addEventListener('change', function (e) { state.needSample = e.target.checked; sync(); });
    $('opt-rush').addEventListener('change', function (e) { state.rush = e.target.checked; sync(); });
    $('opt-design').addEventListener('change', function (e) { state.needDesign = e.target.checked; sync(); });

    $('btnReset').addEventListener('click', function () {
      state = Object.assign({}, P.DEFAULTS);
      sync();
      toast('已恢复默认配置');
    });

    $('btnSheet').addEventListener('click', previewQuote);
    $('btnConfirm').addEventListener('click', confirmOrder);
    $('btnPrint').addEventListener('click', function () { window.print(); });
    var bcd = $('btnCloseDone');
    if (bcd) bcd.addEventListener('click', function () { closeModal('quoteModal'); });

    /* ---- 改单 ---- */
    var beo = $('btnEditOrder');
    if (beo) beo.addEventListener('click', function () {
      if (!activeRecord) return;
      startEditing(activeRecord);
    });
    var bes = $('btnEditSave');
    if (bes) bes.addEventListener('click', saveEditing);
    var bec = $('btnEditCancel');
    if (bec) bec.addEventListener('click', function () {
      if (!editing) return;
      stopEditing(false);
      activeRecord = null;
      setView('config');
    });

    /* ---- 客户信息输入（两套面板共用） ---- */
    var LEAD_FIELDS = {
      leadCompany: 'company', leadCompany2: 'company',
      leadContact: 'contact', leadContact2: 'contact',
      leadPhone: 'phone', leadPhone2: 'phone',
      leadIm: 'im', leadIm2: 'im',
      leadEmail: 'email', leadEmail2: 'email',
      leadCity: 'city', leadCity2: 'city',
      leadDue: 'due', leadDue2: 'due',
      leadMemo: 'memo', leadMemo2: 'memo'
    };
    Object.keys(LEAD_FIELDS).forEach(function (id) {
      var node = $(id);
      if (!node) return;
      node.addEventListener('input', function () {
        lead[LEAD_FIELDS[id]] = node.value;
        node.closest('.field').classList.remove('err');
        paintLeadMini();
      });
      /* 邮箱离开输入框时自动规整（去空格、全角＠→@、全角句点→.），
         用户不用自己发现哪里多打了个全角符号。 */
      if (LEAD_FIELDS[id] === 'email') {
        node.addEventListener('blur', function () {
          var v = normEmail(node.value);
          if (v !== node.value) {
            node.value = v;
            lead.email = v;
            paintLeadMini();
          }
        });
      }
    });

    /* ---- 历史客户信息一键带入 ---- */
    ['leadHistory', 'leadHistory2'].forEach(function (hid) {
      var host = $(hid);
      if (!host) return;
      host.addEventListener('click', function (e) {
        var b = e.target.closest('.lead-hist-btn');
        if (!b) return;
        var o = leadHistory[Number(b.dataset.idx)];
        if (!o) return;
        Object.keys(blankLead()).forEach(function (k) { lead[k] = o[k] || ''; });
        paintLead();
        Array.prototype.forEach.call(document.querySelectorAll('.field.err'), function (f) { f.classList.remove('err'); });
        var who = o.company || o.contact || o.phone;
        /* 老单据入库时还没有「邮箱」这一栏，带入后邮箱会是空的。
           这里不能只提示「已带入」就把用户晾着，直接把缺的那一栏亮出来。 */
        if (missingLead().length) {
          var em = $(isRep() ? 'leadEmail2' : 'leadEmail');
          if (em) {
            em.closest('.field').classList.add('err');
            em.focus();
          }
          toast('已带入「' + who + '」的历史信息，请补填邮箱后再生成报价单');
        } else {
          toast('已带入「' + who + '」的历史信息');
        }
      });
    });

    /* ---- 台账筛选（全部本地，0 网络） ---- */
    var debounce;
    $('ledgerSearch').addEventListener('input', function () {
      clearTimeout(debounce);
      debounce = setTimeout(applyFilters, 60);
    });
    $('ledgerFilter').addEventListener('change', function () {
      Array.prototype.forEach.call(document.querySelectorAll('#statRow .stat'), function (s) {
        s.classList.toggle('active', s.dataset.status === $('ledgerFilter').value);
      });
      applyFilters();
    });
    $('ledgerFrom').addEventListener('change', applyFilters);
    $('ledgerTo').addEventListener('change', applyFilters);
    $('ledgerMine').addEventListener('change', applyFilters);
    $('btnLedgerExport').addEventListener('click', exportCsv);

    Array.prototype.forEach.call(document.querySelectorAll('.stat'), function (s) {
      s.addEventListener('click', function () {
        var minePage = s.closest('#aoStatRow');
        var selId = minePage ? 'aoFilter' : 'ledgerFilter';
        var scope = minePage ? '#aoStatRow .stat' : '#statRow .stat';
        $(selId).value = s.dataset.status;
        Array.prototype.forEach.call(document.querySelectorAll(scope), function (x) {
          x.classList.toggle('active', x === s);
        });
        applyFilters();
      });
    });

    /* ---- 管理员：全部订单筛选（同样本地） ---- */
    var aoS = $('aoSearch');
    if (aoS) {
      var t2 = null;
      aoS.addEventListener('input', function () {
        clearTimeout(t2);
        t2 = setTimeout(applyFilters, 60);
      });
      $('aoFilter').addEventListener('change', applyFilters);
      $('aoFrom').addEventListener('change', applyFilters);
      $('aoTo').addEventListener('change', applyFilters);
      $('aoRep').addEventListener('change', applyFilters);
      $('btnAoExport').addEventListener('click', exportCsv);
    }

    /* ---- 管理员：开通业务员 ---- */
    var sf = $('staffForm');
    if (sf) {
      sf.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = $('staffErr');
        err.textContent = '';
        var body = {
          name: ($('staffName').value || '').trim(),
          code: ($('staffCode').value || '').trim(),
          pwd: ($('staffPwd').value || '').trim() || '888888',
          phone: ($('staffPhone').value || '').trim()
        };
        if (!body.name) { err.textContent = '请填写业务员姓名'; return; }
        if (!/^\d{4}$/.test(body.code)) { err.textContent = '工号需为 4 位数字'; return; }
        if (body.pwd.length < 6) { err.textContent = '密码至少 6 位'; return; }
        $('btnStaffAdd').disabled = true;
        api('/admin/reps', { method: 'POST', body: body }).then(function () {
          toast('已开通 ' + body.name + '（工号 ' + body.code + '）');
          $('staffName').value = '';
          $('staffCode').value = '';
          $('staffPhone').value = '';
          $('staffPwd').value = '888888';
          return refreshStaff();
        }).catch(function (er) {
          err.textContent = er.message;
        }).then(function () { $('btnStaffAdd').disabled = false; });
      });
    }

    /* ---- 弹层 ---- */
    Array.prototype.forEach.call(document.querySelectorAll('[data-close]'), function (n) {
      n.addEventListener('click', function () { closeModal('quoteModal'); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal('quoteModal');
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var step = e.shiftKey ? 1000 : 100;
        setQty(state.qty + (e.key === 'ArrowRight' ? step : -step));
      }
    });
  }

  function refreshMathOnly() {
    var r = P.quote(state);
    $('p-unit').textContent = P.money(r.unit);
    $('p-material').textContent = '¥' + P.money(r.material);
    $('p-fac').textContent = '×' + r.tier.f.toFixed(2);
    $('p-qty').textContent = r.qty;
    $('p-goods').textContent = '¥' + P.money(r.goods);
    $('p-total').textContent = '¥' + P.money(r.total);
    $('p-amort').textContent = '¥' + P.money(r.amortized);
    $('p-tier').textContent = r.tier.label + ' · ' + (r.tier.f === 1 ? '标准价' : r.tier.tip);
    $('tierTag').textContent = r.tier.label + ' · ' + (r.tier.f === 1 ? '标准价' : r.tier.tip);
    $('p-lead').textContent = '交期 ' + r.leadTime;
    saveLocal();
  }

  /* ===================================================================== */
  /* 本地记忆：配置草稿                                                    */
  /* ===================================================================== */
  function saveLocal() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var obj = JSON.parse(raw);
      if (obj && typeof obj === 'object') {
        Object.keys(P.DEFAULTS).forEach(function (k) {
          if (obj[k] !== undefined && obj[k] !== null) state[k] = obj[k];
        });
      }
    } catch (e) { /* ignore */ }
  }

  /* ===================================================================== */
  /* 启动                                                                  */
  /* ===================================================================== */
  /* 切换语言后，凡是由 JS 直接拼出来的文案（单复数、单位等）都要重绘一次，
     否则词表引擎还原中文时会把「英文」原样留在页面上。 */
  function onLangChange() {
    paintStats();
    renderMine();
    renderLedger();
    renderOrders();
    renderLeadHistory();
    refreshMathOnly();
  }

  function init() {
    loadLocal();
    buildOptionButtons();
    sanitize();
    bind();
    bindNav();
    sync();
    paintIdentity();
    paintLead();
    setGateRole('customer');
    setView('config');
    document.addEventListener('langchange', onLangChange);

    try { token = localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { token = ''; }
    if (!token) { bootDone(); showGate(); return; }

    /* 慢线路下第一次没问到很正常。留着重试几次，成功就悄悄把人送回原处，
       失败也把令牌留着 —— 下次刷新还能接着用，不用重新输账号。 */
    var tries = 0;
    (function restore() {
      tries++;
      api('/auth/me', { timeout: 12000 }).then(function (j) {
        me = j.user;
        hideGate();
        paintIdentity();
        lead = blankLead();
        paintLead();
        sync();
        /* 同上：先把人送到目标页面，再让数据自己追上来 */
        setView(landingView());
        var hadBoot = applyBoot(j.boot);
        if (!hadBoot) paintQuotesLoading(true);
        /* 身份、视图、台账数据都已就位，这时候撤遮罩，用户看到的第一眼就是
           完整的界面 —— 而不是先看到空表格再跳成有数据。 */
        bootDone();
        var jobs = [hadBoot ? Promise.resolve() : loadQuotes()];
        if (isAdmin()) jobs.push(refreshStaff());
        return Promise.all(jobs).then(function () { if (!hadBoot) renderLeadHistory(); });
      }).catch(function (err) {
        /* 只有「令牌过期」才该清掉重登。网络慢、连不上是「这次没问到」，
           不是「你没身份」；以前一律清，结果线路卡一下就把人踢下线，
           下次还得重新输账号 —— 用户说的「卡」有一半是这么来的。 */
        var expired = !!(err && err.status === 401);
        if (expired) {
          token = '';
          try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
          bootDone();
          showGate();
          return;
        }
        /* 网络类失败：遮罩先撤掉，让人看得见登录框，但底下继续安静重试。 */
        bootDone();
        if (tries < 3) {
          /* 整句（含色号）一起过 T：词表按最长匹配吃掉前面那句，
             剩下的全角括号由单字表转成半角，英文里才不会冒出「1/3）」。 */
          showGate(T('网络有点慢，正在重新连接…（' + tries + '/3）', true).trim());
          setTimeout(restore, tries * 2500);
        } else {
          showGate(T('暂时连不上服务器，登录状态先留着，稍后会自动恢复。', true).trim());
        }
      });
    })();

    Array.prototype.forEach.call($('g-qtyPreset').children, function (b) {
      b.classList.toggle('active', Number(b.dataset.qty) === Number(state.qty));
    });
  }

  /* 预热必须在启动时就发起，不能等 init（init 要等 DOMContentLoaded）。
     脚本是 defer 的，执行时 DOM 已解析完但资源可能还在下，这一行越早越好。 */
  warmUp();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();