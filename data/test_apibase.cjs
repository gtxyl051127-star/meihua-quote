const fs = require('node:fs');
const vm = require('node:vm');

/* 从 assets/app.js 里原样抽出 API_BASE 的求值逻辑，避免测试代码和实现漂移 */
const appSrc = fs.readFileSync('assets/app.js', 'utf8');
const start = appSrc.indexOf('var API_BASE = (function () {');
const end = appSrc.indexOf('})();', start) + 5;
if (start < 0) throw new Error('没找到 API_BASE 定义');
const API_BASE_SRC = appSrc.slice(start, end);
console.log('抽到的实现片段：\n' + API_BASE_SRC + '\n' + '-'.repeat(60));

function run(cfgJs, search, protocol) {
  const sandbox = {
    window: {},
    location: { search: search, protocol: protocol },
    URLSearchParams: URLSearchParams
  };
  vm.createContext(sandbox);
  if (cfgJs) vm.runInContext(cfgJs, sandbox);
  return vm.runInContext('(function(){' + API_BASE_SRC + ' return API_BASE; })()', sandbox);
}

const cfgEmpty = fs.readFileSync('assets/config.js', 'utf8');
const cfgSet = cfgEmpty.replace("apiBase: ''", "apiBase: 'https://meihua-api.onrender.com/'");
if (cfgEmpty === cfgSet) throw new Error('替换失败：config.js 里的 apiBase 不是空字符串');

const cases = [
  ['空配置 + 同源 https', cfgEmpty, '', 'https:', ''],
  ['空配置 + file://', cfgEmpty, '', 'file:', 'http://127.0.0.1:8080'],
  ['空配置 + ?api 覆盖', cfgEmpty, '?api=http://192.168.1.9:8080/', 'https:', 'http://192.168.1.9:8080'],
  ['填了后端 + 同源 https', cfgSet, '', 'https:', 'https://meihua-api.onrender.com'],
  ['填了后端 + ?api 优先', cfgSet, '?api=https://other.example.com', 'https:', 'https://other.example.com'],
  ['空配置 + 同源 http', cfgEmpty, '', 'http:', '']
];

let bad = 0;
for (const [name, cfg, search, proto, want] of cases) {
  const got = run(cfg, search, proto);
  const ok = got === want;
  if (!ok) bad++;
  console.log((ok ? 'PASS  ' : 'FAIL  ') + name.padEnd(22) + ' => ' + JSON.stringify(got) +
    (ok ? '' : '  期望 ' + JSON.stringify(want)));
}
console.log('-'.repeat(60));
console.log(bad === 0 ? '全部 ' + cases.length + ' 条分支通过' : bad + ' 条失败');
process.exit(bad === 0 ? 0 : 1);
