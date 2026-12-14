/* 覆盖率扫描：找出「含中文但词表里没有、翻译后仍会残留中文」的文案。
   来源：index.html 的文本节点与 placeholder/title/aria-label/alt 属性；
         assets/app.js 里的中文字符串字面量。
   判定口径与 assets/i18n.js 完全一致（按长度倒序的全局替换）。
   注意：不做 trim —— 词表里有大量「结尾带空格」的碎片键（如 '改过 '），
         trim 会制造假阳性；也保留行号（把注释块替换成等量换行，不改变行数）。
   用法：node data/scan_i18n.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'assets/i18n.dict.js'), 'utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(src + '\n;window.__D = window.I18N_DICT;', sandbox);
const DICT = sandbox.window.__D || {};

const CJK = /[\u4e00-\u9fa5]/;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const keys = Object.keys(DICT).filter(Boolean);
const multi = keys.filter((k) => k.length > 1).sort((a, b) => b.length - a.length || (a < b ? -1 : 1));
const single = keys.filter((k) => k.length === 1);
const RE_MULTI = multi.length ? new RegExp(multi.map(esc).join('|'), 'g') : null;
const RE_CJK1 = single.filter((k) => CJK.test(k)).length
  ? new RegExp('(?<![\\u4e00-\\u9fa5])(' + single.filter((k) => CJK.test(k)).map(esc).join('|') + ')(?![\\u4e00-\\u9fa5])', 'g')
  : null;
const punct = single.filter((k) => !CJK.test(k));
const RE_PUNCT1 = punct.length ? new RegExp(punct.map(esc).join('|'), 'g') : null;

/* 模拟 tr()，返回翻完后仍残留的中文片段 */
function leftover(s) {
  let out = String(s);
  if (RE_MULTI) out = out.replace(RE_MULTI, (m) => (DICT[m] != null ? DICT[m] : m));
  if (RE_CJK1) out = out.replace(RE_CJK1, (m) => (DICT[m] != null ? DICT[m] : m));
  if (RE_PUNCT1) out = out.replace(RE_PUNCT1, (m) => (DICT[m] != null ? DICT[m] : m));
  return out.match(/[\u4e00-\u9fa5]+/g) || [];
}

const missing = new Map();
function note(text, where) {
  const t = String(text).replace(/\s+/g, ' ');
  if (!CJK.test(t)) return;
  const left = leftover(t);
  if (!left.length) return;
  const k = left.join('|');
  if (!missing.has(k)) missing.set(k, { sample: t.trim(), left, where, n: 0 });
  missing.get(k).n += 1;
}

/* ---------------- 1. index.html：注释与 script/style 换成等量空行 ---------------- */
const htmlPath = path.join(ROOT, 'index.html');
const rawHtml = fs.readFileSync(htmlPath, 'utf8');
/* 先把整段注释 / <script> / <style> 的内容抹掉，但保留其中的换行，行号才不会错位 */
function blankOut(text, openRe, closeRe) {
  let out = '', i = 0;
  while (i < text.length) {
    openRe.lastIndex = i;
    const m = openRe.exec(text);
    if (!m) { out += text.slice(i); break; }
    out += text.slice(i, m.index);
    closeRe.lastIndex = m.index + m[0].length;
    const e = closeRe.exec(text);
    const end = e ? e.index + e[0].length : text.length;
    out += text.slice(m.index, end).replace(/[^\n]/g, ' ');
    i = end;
  }
  return out;
}
const BODY_HTML = blankOut(
  blankOut(rawHtml, /<!--/g, /-->/g),
  /<script\b[^>]*>/gi, /<\/script\s*>/gi);
/* data-i18n-skip 的子树本来就不该翻译（语言切换按钮自己写各语言的名字），
   整段替换成等量空白、保留换行，行号不受影响 */
const SKIPPABLE = BODY_HTML.replace(
  /<([a-zA-Z][\w-]*)([^>]*data-i18n-skip[^>]*)>[\s\S]*?<\/\1>/g,
  (m) => m.replace(/[^\n]/g, ' '));
const htmlLines = SKIPPABLE.split(/\r?\n/);
htmlLines.forEach((s, i) => {
  const where = 'index.html:' + (i + 1);
  s.replace(/<[^>]*>/g, '\u0001').split('\u0001').forEach((seg) => note(seg, where));
  (s.match(/(?:placeholder|title|aria-label|alt)="([^"]*)"/g) || []).forEach((a) =>
    note(a.slice(a.indexOf('"') + 1, -1), where));
});

/* ---------------- 2. assets/app.js：跳过注释与注释块 ---------------- */
const appLines = fs.readFileSync(path.join(ROOT, 'assets/app.js'), 'utf8').split(/\r?\n/);
let inBlock = false;
const LIT = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g;
appLines.forEach((line, i) => {
  const where = 'assets/app.js:' + (i + 1);
  const t = line.trim();
  if (inBlock) { if (t.indexOf('*/') >= 0) inBlock = false; return; }
  if (t.indexOf('/*') === 0 || (t.indexOf('/*') >= 0 && t.indexOf('*/') < 0)) { inBlock = true; return; }
  if (t.indexOf('//') === 0) return;
  const code = line.replace(/\/\/.*$/, '');
  let m;
  while ((m = LIT.exec(code))) note(m[1] != null ? m[1] : m[2], where);
});

const rows = [...missing.values()].sort((a, b) => b.n - a.n || a.sample.length - b.sample.length);
console.log('词表键数 =', keys.length, '| 缺词组 =', rows.length);
rows.forEach((r) => console.log('  ×' + String(r.n).padEnd(2), '残留=' + JSON.stringify(r.left.join('|')),
  ' 原文=' + JSON.stringify(r.sample.slice(0, 80)), ' @' + r.where));
fs.writeFileSync(path.join(ROOT, 'data/_i18n_missing.log'),
  rows.map((r) => [r.n, r.left.join('|'), r.sample, r.where].join('\t')).join('\n'), 'utf8');
