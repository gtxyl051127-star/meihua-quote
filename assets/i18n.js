/* ==========================================================================
 * 页面语言切换（简体中文 / English）
 * --------------------------------------------------------------------------
 * 做法：以「文本节点 + 少量属性」为单位整页翻译。
 *  - 词条表 assets/i18n.dict.js 由 data/build_i18n.js 生成，键按长度倒序排列，
 *    因此同一个正则里天然是「最长匹配优先」，拼出来的句子也能逐段替换。
 *  - 原文保存在 WeakMap 里，切回中文时原样还原，不做反向翻译（不会二次损失）。
 *  - MutationObserver 跟着 app.js 的动态渲染走：新写入的中文会自动翻译，
 *    写入的英文（本引擎自己的输出）会被识别并跳过，不会来回抖动。
 * - 用户自己填的数据（客户名、备注、电话等）所在容器加 data-i18n-skip 即可免疫。
 * ========================================================================== */
(function (global) {
  'use strict';

  var DICT = global.I18N_DICT || {};
  var LANG_KEY = 'plum-lang';
  var CJK = /[\u4e00-\u9fa5]/;
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1, PRE: 1, SVG: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  /* ---------------------------------------------------------------- 词表编译 */
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  var multi = [], singleCjk = [], singlePunct = [];
  Object.keys(DICT).forEach(function (k) {
    if (!k) return;
    if (k.length > 1) { multi.push(k); return; }
    if (CJK.test(k)) singleCjk.push(k); else singlePunct.push(k);
  });
  multi.sort(function (a, b) { return b.length - a.length || (a < b ? -1 : 1); });

  var RE_MULTI = multi.length ? new RegExp(multi.map(esc).join('|'), 'g') : null;
  var RE_CJK1 = singleCjk.length
    ? new RegExp('(?<![\\u4e00-\\u9fa5])(' + singleCjk.map(esc).join('|') + ')(?![\\u4e00-\\u9fa5])', 'g')
    : null;
  var RE_PUNCT1 = singlePunct.length
    ? new RegExp(singlePunct.map(esc).join('|'), 'g')
    : null;

  /* ---------------------------------------------------------------- 语言状态 */
  var lang = 'zh';
  try {
    var saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'zh') lang = saved;
    else if ((navigator.language || '').toLowerCase().indexOf('zh') !== 0) lang = 'en';
  } catch (e) { /* 隐私模式忽略 */ }

  function tr(str) {
    if (!str || lang === 'zh') return str;
    var out = str;
    if (RE_MULTI) out = out.replace(RE_MULTI, function (m) { return DICT[m] != null ? DICT[m] : m; });
    if (RE_CJK1) out = out.replace(RE_CJK1, function (m) { return DICT[m] != null ? DICT[m] : m; });
    if (RE_PUNCT1) out = out.replace(RE_PUNCT1, function (m) { return DICT[m] != null ? DICT[m] : m; });
    return out;
  }

  /* ------------------------------------------------------------ 节点原文簿 */
  var textOrig = new WeakMap();   // Text -> { zh, en }
  var attrOrig = new WeakMap();   // Element -> { attrName: { zh, en } }

  function skipped(node) {
    var p = node.parentNode;
    while (p && p.nodeType === 1) {
      if (SKIP_TAGS[p.tagName]) return true;
      if (p.getAttribute && p.getAttribute('data-i18n-skip') != null) return true;
      if (p.classList && p.classList.contains('i18n-skip')) return true;
      p = p.parentNode;
    }
    return false;
  }

  function applyText(node) {
    var v = node.nodeValue;
    if (v == null) return;
    var rec = textOrig.get(node);

    if (lang === 'zh') {
      if (rec && rec.en != null && v === rec.en) node.nodeValue = rec.zh;
      return;
    }
    if (rec && rec.en != null && v === rec.en) return;   // 已是本引擎的输出
    if (!CJK.test(v)) { if (rec) { rec.zh = v; rec.en = null; } return; }
    var en = tr(v);
    if (en === v) { textOrig.set(node, { zh: v, en: null }); return; }
    textOrig.set(node, { zh: v, en: en });
    node.nodeValue = en;
  }

  function applyAttr(el, name) {
    var raw = el.getAttribute(name);
    if (raw == null || !raw) return;
    var box = attrOrig.get(el) || {};
    var rec = box[name];

    if (lang === 'zh') {
      if (rec && rec.en != null && raw === rec.en) el.setAttribute(name, rec.zh);
      return;
    }
    if (rec && rec.en != null && raw === rec.en) return;
    if (!CJK.test(raw)) { if (rec) { rec.zh = raw; rec.en = null; } attrOrig.set(el, box); return; }
    var en = tr(raw);
    if (en === raw) { box[name] = { zh: raw, en: null }; attrOrig.set(el, box); return; }
    box[name] = { zh: raw, en: en };
    attrOrig.set(el, box);
    el.setAttribute(name, en);
  }

  function applyElement(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      if (el.hasAttribute && el.hasAttribute(ATTRS[i])) applyAttr(el, ATTRS[i]);
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!skipped(root)) applyText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;

    if (root.nodeType === 1 && !skipped(root)) applyElement(root);
    /* 表单控件的占位符/标题也要翻译，但其文本内容不能碰 */
    if (root.nodeType === 1 && root.tagName === 'TEXTAREA') return;

    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) {
          if (SKIP_TAGS[n.tagName]) {
            if (n.tagName === 'TEXTAREA' && !skipped(n) && n.hasAttribute('placeholder')) applyAttr(n, 'placeholder');
            return NodeFilter.FILTER_REJECT;
          }
          if (n.getAttribute && n.getAttribute('data-i18n-skip') != null) return NodeFilter.FILTER_REJECT;
          if (n.classList && n.classList.contains('i18n-skip')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n, guard = 0;
    while ((n = tw.nextNode()) && guard++ < 20000) {
      if (n.nodeType === 3) applyText(n);
      else applyElement(n);
    }
  }

  /* ------------------------------------------------------- 动态渲染跟随 */
  var queued = new Set();
  var observer = null;
  var scheduled = false;

  function flush() {
    scheduled = false;
    try {
      observer.takeRecords();
    } catch (e) { /* ignore */ }
    queued.forEach(function (n) { if (n.isConnected) walk(n); });
    queued.clear();
  }

  function enqueue(node) {
    var host = node.nodeType === 3 ? node.parentNode : node;
    if (!host || !host.isConnected) return;
    if (queued.has(host)) return;
    queued.add(host);
    if (!scheduled) { scheduled = true; Promise.resolve().then(flush); }
  }

  function startObserver() {
    if (observer || typeof MutationObserver === 'undefined') return;
    observer = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'characterData') enqueue(r.target);
        else if (r.type === 'attributes') enqueue(r.target);
        else if (r.addedNodes) {
          for (var j = 0; j < r.addedNodes.length; j++) {
            var a = r.addedNodes[j];
            if (a.nodeType === 3 || a.nodeType === 1) enqueue(a);
          }
        }
      }
    });
    observer.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  /* --------------------------------------------------------- 日期 / 数字本地化 */
  var nativeDateLocale = Date.prototype.toLocaleDateString;
  var nativeTimeLocale = Date.prototype.toLocaleString;
  function locale() { return lang === 'zh' ? 'zh-CN' : 'en-US'; }
  function zhLocaleArg(a) {
    var l = (a === undefined || a === null) ? locale() : a;
    if (String(l).toLowerCase().indexOf('zh') === 0) return locale();
    return l;
  }
  Date.prototype.toLocaleDateString = function (l, o) {
    return nativeDateLocale.call(this, zhLocaleArg(l), o);
  };
  Date.prototype.toLocaleString = function (l, o) {
    return nativeTimeLocale.call(this, zhLocaleArg(l), o);
  };

  /* ------------------------------------------------------------- 原生弹窗 */
  var nativePrompt = global.prompt;
  var nativeConfirm = global.confirm;
  var nativeAlert = global.alert;
  if (nativePrompt) {
    global.prompt = function (msg, def) { return nativePrompt.call(global, tr(String(msg == null ? '' : msg)), def); };
  }
  if (nativeConfirm) {
    global.confirm = function (msg) { return nativeConfirm.call(global, tr(String(msg == null ? '' : msg))); };
  }
  if (nativeAlert) {
    global.alert = function (msg) { return nativeAlert.call(global, tr(String(msg == null ? '' : msg))); };
  }

  /* ------------------------------------------------------------- 切换语言 */
  function paintSwitches() {
    var list = document.querySelectorAll('.lang-switch [data-lang]');
    Array.prototype.forEach.call(list, function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setLang(next, opts) {
    next = next === 'en' ? 'en' : 'zh';
    var changed = next !== lang;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }

    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.documentElement.setAttribute('data-lang', lang);
    paintSwitches();

    /* 先整体回中文（把上一次的英文还原成原文），再按需翻译成英文 */
    if (lang === 'en') {
      walk(document.body || document.documentElement);
      if (document.title) {
        var t = tr(document.title);
        if (t !== document.title) document.title = t;
      }
    } else {
      walk(document.body || document.documentElement);
      var orig = document.querySelector('title');
      /* 标题也是文本节点，walk 覆盖不到 head 以外的情况，单独处理 */
      walk(document.head || document.documentElement);
      if (orig && orig.firstChild && orig.firstChild.__noop) { /* noop */ }
      var head = document.querySelector('head');
      if (head) walk(head);
    }
    var silent = !!(opts && typeof opts === 'object' && opts.silent === true);
    if (changed && !silent) {
      var ev = new CustomEvent('langchange', { detail: { lang: lang } });
      document.dispatchEvent(ev);
    }
  }

  function bindSwitches() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.lang-switch [data-lang]') : null;
      if (!btn) return;
      e.preventDefault();
      if (btn.dataset.lang !== lang) setLang(btn.dataset.lang);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var btn = e.target.closest ? e.target.closest('.lang-switch [data-lang]') : null;
      if (!btn) return;
      e.preventDefault();
      if (btn.dataset.lang !== lang) setLang(btn.dataset.lang);
    });
  }

  /* ------------------------------------------------------------------ 启动 */
  function boot() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.documentElement.setAttribute('data-lang', lang);
    paintSwitches();
    bindSwitches();
    startObserver();
    if (lang === 'en') setLang('en', { silent: true });
  }

  global.I18N = {
    get lang() { return lang; },
    setLang: setLang,
    t: function (s) { return tr(s); },
    refresh: function (root) { walk(root || document.body); },
    dict: DICT
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  /* 页面可能在语言包之外还有动态插入（例如报价单弹层），boot 之后的 DOM 由 observer 兜住 */
  global.addEventListener('load', function () { if (lang === 'en') walk(document.body); });
})(typeof window !== 'undefined' ? window : this);
