/* ==========================================================================
 * 构建：把 5 个前端脚本合成 1 个 resources/bundle.js
 * --------------------------------------------------------------------------
 * 为什么需要这一步（实测数据，2026-12-13）：
 *   serveo 免费隧道把并发请求串行化，每多一个请求就多约 495ms。
 *   冷缓存首屏 = index.html + styles.css + 5 个脚本 = 7 次往返 ≈ 4.4s，
 *   热缓存下也要 3.4s —— 用户的原话就是「用着很卡，没有反应」。
 *   合到 1 个脚本后只剩 3 次往返（html / css / js），实测 ~2.1s。
 *
 * 顺序不能乱：config 定义 PLUM_CONFIG，词表要先于 i18n.js 加载（它启动时
 * 直接读 I18N_DICT），pricing 定义引擎，app.js 最后跑并调用它们。
 *
 * 每个源文件都是 IIFE，拼接安全；仍用 ';' 分隔，防止缺分号导致语法粘连。
 * ========================================================================== */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const SRC = ['config.js', 'i18n.dict.js', 'i18n.js', 'pricing.js', 'app.js'];
const OUT = path.join(ROOT, 'assets', 'bundle.js');

function build() {
  const parts = SRC.map((name) => {
    const p = path.join(ROOT, 'assets', name);
    const body = fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '');
    return '/* ==== ' + name + ' ==== */\n' + body.trim();
  });

  const joined = parts.join('\n;\n');
  /* 把源文件的指纹写进产物：内容变了 tag 就变，缓存与 ETag 都不会含糊 */
  const h = crypto.createHash('sha1').update(joined).digest('hex').slice(0, 10);

  const banner = [
    '/* 自动生成，勿手改 —— 源文件 assets/' + SRC.join(' + ') + ' */',
    '/* 指纹 ' + h + ' · 重新生成：node data/build_bundle.cjs（server.js 启动时也会自动补） */',
  ].join('\n');

  const out = banner + '\n' + joined + '\n';
  fs.writeFileSync(OUT, out, 'utf8');
  return { bytes: Buffer.byteLength(out), files: SRC.length, hash: h };
}

/* 是否需要重建：任一源文件比 bundle 新 */
function isStale() {
  if (!fs.existsSync(OUT)) return true;
  const outTime = fs.statSync(OUT).mtimeMs;
  return SRC.some((name) => {
    const p = path.join(ROOT, 'assets', name);
    return fs.existsSync(p) && fs.statSync(p).mtimeMs > outTime;
  });
}

module.exports = { build, isStale, OUT, SRC };

if (require.main === module) {
  const r = build();
  console.log('已生成 assets/bundle.js  ' + r.bytes + ' 字节  （合并 ' + r.files + ' 个源文件）');
}
