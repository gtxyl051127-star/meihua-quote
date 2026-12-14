/* ==========================================================================
 * 语言词表构建：把 data/*.json 与零散补充条目合成 assets/i18n.dict.js
 * 用法：node data/build_i18n.js
 * ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets/i18n.dict.js');

/* ---------------------------------------------------------------- 源词条 */
const sources = [
  ['data/dict_pricing.json', 'pricing'],
  ['data/dict_html.json', 'html'],
  ['data/dict_js.json', 'js'],
];

const dict = {};
const origin = {};
function put(k, v, from) {
  if (!k || v == null) return;
  dict[k] = String(v);
  origin[k] = from;
}

for (const [file, tag] of sources) {
  const p = path.join(ROOT, file);
  if (!fs.existsSync(p)) continue;
  const json = JSON.parse(fs.readFileSync(p, 'utf8'));
  for (const k of Object.keys(json)) put(k, json[k], tag);
}

/* ------------------------------------------------- 修正：多份字典间的冲突 */
/* 后合并的会覆盖前面的，这里点名改回更贴合上下文的那一条。 */
const CHOICE = {
  '收伞扎带': 'Closure strap',
  '手机号或邮箱，例如 13800000001': 'Phone or email, e.g. 13800000001',
  '手机号或邮箱，例如 13800000001 / li@qq.com': 'Phone or email, e.g. 13800000001 / li@qq.com',
  '登录 / 进入系统': 'Sign in / Enter',
  '定制伞 · 在线即时报价': 'Custom umbrella · instant online quote',
  '报价编号': 'Quotation number',
};
for (const k of Object.keys(CHOICE)) put(k, CHOICE[k], 'choice');

/* ------------------------------------- 把含标签的整句拆成「文本节点级」片段 */
/* app.js 用 innerHTML 拼字符串，翻译引擎按文本节点替换，
 * 所以 "登录<i>*</i>" 这种键要拆成 "登录" 才能命中。 */
const TAG = /<[^>]*>/g;
const extra = {};
for (const k of Object.keys(dict).slice()) {
  if (!/<[^>]*>/.test(k)) continue;
  const parts = k.split(TAG);
  const vals = dict[k].split(TAG);
  if (parts.length !== vals.length) continue;
  parts.forEach((p, i) => {
    if (!p.trim()) return;
    if (extra[p] == null) extra[p] = vals[i];
  });
}

/* --------------------------------------------------- 手工补充：碎片与单位 */
const MANUAL = {
  /* 单位 / 量词 */
  ' 支': ' pcs',
  '支': 'pcs',
  '支）': 'pcs)',
  '支，': 'pcs, ',
  '支。': 'pcs.',
  ' 色': ' colors',
  ' 色 ×': ' colors ×',
  '色 ×': ' colors × ',
  '色）': ' colors)',
  ' 层': ' layers',
  ' 天': ' days',
  '天': 'days',
  ' 份': ' ',
  '份报价单': ' quotations',
  ' 张': ' ',
  '个': ' ',
  '元': ' CNY',
  '元/支': ' CNY/pcs',
  ' 元 / 支': ' / pc',
  '支基价 ¥': ' pcs · base price ¥',
  '折': '-fold',
  '％': '%',
  '%': '%',
  '¥': '¥ ',
  '（含税）': ' (tax incl.)',
  '起': 'and up',

  /* 标点：全角 → 半角 + 西文空格 */
  '，': ', ',
  '。': '. ',
  '、': ', ',
  '：': ': ',
  '；': '; ',
  '（': ' (',
  '）': ')',
  '「': '"',
  '」': '"',
  '／': '/',
  '～': '-',
  '－': '-',
  '＜': '<',
  '＞': '>',
  '＋': '+',
  '＝': '=',
  '×': '×',
  '·': '·',
  '—': '—',
  '…': '…',

  /* 界面小块 */
  '无': 'None',
  '有': 'Yes',
  '选填': 'Optional',
  '必选': 'Required',
  '全部': 'All',
  '合计': 'Total',
  '以上': 'and above',
  '以下': 'and below',
  '当前': 'current',
  '已': '',
  '共': 'Total ',
  '件': ' items',
  '条': ' records',
  '次': ' times',
  '种': ' types',
  '项': ' items',
  '步': 'Step ',
  '第': '',
  '（按色数）': ' (by color count)',
  '按色数': 'by color count',
  '（小批量）': ' (small batch)',
  '小批量': 'small batch',
  '加价': 'surcharge',
  '系数': 'factor',
  '倒推': 'work back',
  '单价': 'Unit price',
  '总价': 'Total',
  '配置': 'Configuration',
  '数量': 'Quantity',
  '总计': 'Total',
  '小计': 'Subtotal',
  '单支': 'per piece',
  '每支': 'per piece',

  /* 骨架拼装里会被单独取用的词 */
  '伞珠': 'Rib tips',
  '骨': ' ribs',
  ' 骨': ' ribs',
  '骨数': 'Rib count',
  '伞头': 'Handle',
  '伞杆': 'Shaft',
  '伞骨': 'Ribs',
  '伞面': 'Canopy',
  '开收': 'Open/close',
  '机构': 'Mechanism',
  '扎带': 'Strap',
  '标签': 'Label',
  '包装': 'Packaging',
  '礼盒': 'Gift box',
  '印刷': 'Printing',
  '丝印': 'Screen print',
  '色数': 'color count',
  '打样': 'Sample',
  '交货': 'Delivery',
  '工期': 'Lead time',
  '交期': 'Lead time',

  /* 句子碎片（app.js / pricing.js 里拼接用的） */
  '支；可选开收方式：': ' pcs; open/close options: ',
  '，起订量': ', MOQ ',
  '；当前': '; current ',
  '支，已按小批量系数': ' pcs, small-batch factor ',
  '计价，建议凑单至': ' applied, suggest topping up to ',
  '」仅支持': '" only supports ',
  '」起订量': '" MOQ ',
  '」只支持：': '" only supports: ',
  '」可选：': '" options: ',
  '」不支持': '" doesn\'t support ',
  '」：': '": ',
  '（深色布需白底打底 +1.5）': ' (dark fabric needs white base +1.5)',
  '深色布需白底打底': 'dark fabric needs white base',
  '色 ×': ' colors × ',
  ' × ': ' × ',
  '1 色 × ': '1 color × ',
  '2 色 × ': '2 colors × ',
  '3 色 × ': '3 colors × ',
  '4 色 × ': '4 colors × ',
  '5 色 × ': '5 colors × ',
  '6 色 × ': '6 colors × ',
  '1 色 ×': '1 color ×',
  '2 色 ×': '2 colors ×',
  '3 色 ×': '3 colors ×',
  '4 色 ×': '4 colors ×',
  '5 色 ×': '5 colors ×',
  '6 色 ×': '6 colors ×',
  '1 色）': '1 color)',
  '2 色）': '2 colors)',
  '3 色）': '3 colors)',
  '4 色）': '4 colors)',
  '5 色）': '5 colors)',
  '6 色）': '6 colors)',
  '1 色': '1 color',
  '2 色': '2 colors',
  '3 色': '3 colors',
  '4 色': '4 colors',
  '5 色': '5 colors',
  '6 色': '6 colors',
  '丝印 ': 'Screen print ',
  '热转印 ': 'heat transfer ',
  '数码印花 ': 'digital print ',
  '个颜色': ' colors',
  ' 个颜色': ' colors',
  '支起订': ' pcs MOQ',
  '起订量': 'MOQ',
  '起订': 'MOQ',
  '建议补足至': 'suggest topping up to',
  '已按小批量系数': 'small-batch factor applied',
  '丝印版费（': 'Screen print plate fee (',
  '伞头开模费（': 'Handle mold fee (',
  '版费（': 'plate fee (',
  '开模费（': 'mold fee (',
  '按 1.18 系数加价，建议补足至': 'factor 1.18 applied, suggest topping up to',
  '当单笔订单不足「': 'When a single order is below "',
  '时，按': '" MOQ, ',
  '系数加价，建议补足至': ' factor applied, suggest topping up to',
  '，「': '", "',
  '」的起订量为': '" has an MOQ of',
  '的起订量为': ' has an MOQ of',
  '支；': ' pcs; ',

  /* 业务员 / 跟单相关 */
  '跟进': 'Follow-up',
  '认领跟进：': 'Claim follow-up: ',
  '认领跟进': 'claim follow-up',
  '业务员': 'Sales rep',
  '客户自助': 'Customer self-service',
  '工号': 'Staff ID',
  '客户确认：______________': 'Customer confirmation: ______________',

  /* 整句长文案（含标签/全角标点，碎片拼接会出错，必须整句入表） */
  '演示账号 — 客户：手机 13800000001 或邮箱 wang@qq.com，密码 8888 · 业务员：工号 1024、2088、3007，密码 8888 · 管理员：admin / admin888':
    'Demo accounts — Customer: phone 13800000001 or email wang@qq.com, password 8888 · Sales rep: staff ID 1024, 2088, 3007, password 8888 · Admin: admin / admin888',
  '伞面、伞骨、伞杆、伞头、伞珠、开收机构、扎带标签、包装礼盒 —— 逐项可选，':
    'Canopy, ribs, shaft, handle, rib tips, opening mechanism, strap & label, gift packaging — every part is selectable, ',
  '单价随配置与数量实时变化。选完即可生成带编号的报价单，按下单日期自动归档。':
    'the unit price updates live with your configuration and quantity. When you are done, generate a numbered quotation — it is archived by order date.',
  '选好每一个部位，': 'Choose every part, ',
  '* 以上为工厂出厂参考价，含常规工艺，不含税、运费与印版以外的特殊开模。':
    '* Prices above are ex-works factory reference prices covering standard processes; tax, freight and special tooling beyond print plates are not included.',
  '最终价格以正式报价单与打样确认件为准。':
    'The final price is subject to the formal quotation and the approved sample.',
  '）」？\n\n他会立即无法登录；名下的历史订单不会被删除，仍留在台账里。':
    ')"?\n\nThey will be unable to sign in right away; past orders are not deleted and stay in the ledger.',

  /* 登录页「另一项联系方式」随账号框切换 */
  '补充手机号（可不填）': 'Extra phone (optional)',
  '补充邮箱（可不填）': 'Extra email (optional)',
  '填了邮箱可再留手机号，两者都能登录': 'You can also add a phone number; either one works for signing in',

  /* 记账 */
  '份报价单 · 合计': ' quotations · total',
  ' · 合计': ' · total',
  ' · 跟进 ': ' · rep ',
  '「': '"',

  /* 服务端写入的操作流水（状态改为 + 原始英文状态码） */
  '改为new': ' changed to new',
  '改为quoted': ' changed to quoted',
  '改为follow': ' changed to in progress',
  '改为won': ' changed to won',
  '改为lost': ' changed to lost',
  '改为': ' changed to ',
  '状态改为': 'Status changed to ',

  /* 服务端返回的整句提示（碎片替换会把中文句子拼残，必须整句入表） */
  '请求体过大': 'Request body too large',
  '请求不是合法 JSON': 'Request body is not valid JSON',
  '请填写手机号或邮箱，两者至少填一个': 'Please enter a phone number or an email — at least one is required',
  '手机号需为 11 位，例如 13800000001': 'A phone number must be 11 digits, e.g. 13800000001',
  '邮箱格式不正确，请检查是否有 @ 和域名，例如 li@company.com':
    'The email format is wrong — check for the @ and the domain, e.g. li@company.com',
  '该手机号已注册，请直接登录': 'This phone number is already registered — please sign in instead',
  '该邮箱已注册，请直接登录': 'This email is already registered — please sign in instead',
  '请输入管理员账号': 'Please enter the administrator account',
  '管理员账号不存在': 'The administrator account does not exist',
  '密码不正确': 'Incorrect password',
  '工号不存在，请联系管理员开通': 'Staff ID not found — ask an administrator to create it',
  '邮箱格式不正确，请检查是否有 @ 和域名': 'The email format is wrong — check for the @ and the domain',
  '该邮箱还没有注册，请先点「注册新账号」': 'This email is not registered yet — click "Create account" first',
  '该手机号还没有注册，请先点「注册新账号」': 'This phone number is not registered yet — click "Create account" first',
  '管理员账号只查看订单，不参与报价，请用业务员账号代客报价':
    'The administrator account can only view orders and does not quote — use a sales rep account to quote for customers',
  '管理员账号只查看订单，改状态请用业务员账号操作':
    'The administrator account can only view orders — use a sales rep account to change status',
  '归属业务员工号无效': 'The owning sales rep staff ID is invalid',
  '客户名称、联系人、联系电话为必填项': 'Customer name, contact person and phone are required',
  '请填写客户邮箱，报价单与后续跟进都会用到':
    'Please fill in the customer email — it is used for the quotation and for follow-up',
  '客户自助生成报价单': 'Customer self-service quotation',
  '业务员生成报价单': 'Quotation issued by sales rep',
  '报价单不存在': 'Quotation not found',
  '无权查看他人报价单': 'You are not allowed to view another user\'s quotation',
  '无权修改他人报价单': 'You are not allowed to change another user\'s quotation',
  '只有管理员可以管理业务员账号': 'Only an administrator can manage sales rep accounts',
  '业务员不存在': 'This sales rep does not exist',
  '（已停用）': ' (disabled)',
  '接口不存在：': 'No such API: ',
  '页面不存在：': 'Page not found: ',
  '请先登录后再生成报价单': 'Please sign in before generating a quotation',
  '请先登录后再下单': 'Please sign in before placing an order',
  ' 已被占用': ' is already taken',

  /* app.js 的接口失败提示：整句拆成几段，是因为中间要插入动态地址。
     每段必须整段入表，否则会被单字表逐字翻成中英混排。 */
  '浏览器拦住了这个来源的跨域请求：': 'The browser blocked this origin\'s cross-origin request: ',
  '接口本身是通的，是后端的跨域白名单没放行该来源；':
    'The API itself is reachable — the server\'s CORS allow-list does not include this origin; ',
  '要么把页面和接口放在同一个域名下，要么在服务器上启动时用 CORS_ORIGINS 加上':
    'either serve the page and the API from the same domain, or add',
  '请确认后端服务已启动、地址可访问；':
    'Make sure the backend is running and the address is reachable; ',
  '如果前端是部署在 GitHub Pages 上的，还要检查 assets/config.js 里的 apiBase 是否填对了后端地址。':
    'if the frontend is deployed on GitHub Pages, also check that apiBase in assets/config.js points at the right backend.',

  /* 句内半句（与前面的名称/说明拼在一起，必须整句入表） */
  '；该材质需开模（600 元），起订 500 支以上。':
    '; this material needs a mold (CNY 600) and a minimum order of 500 pcs.',
  ' · 加急 ×1.15': ' · rush ×1.15',

  /* 启动占位与「慢线路」文案。
     这些字符串出现在刷新后的头两秒，正是用户判断「是不是卡死了」的时候，
     英文用户看到的必须是同一套说法，不能留在中文。 */
  '正在恢复登录状态…': 'Restoring your session…',
  '网络较慢，正在重试连接服务器…': 'The network is slow — retrying the connection…',
  '网络有点慢，正在重新连接…': 'The network is a bit slow — reconnecting…',
  '暂时连不上服务器，登录状态先留着，稍后会自动恢复。':
    'Cannot reach the server right now. Your sign-in is kept — it will recover automatically in a moment.',

  /* 超时文案是「拼接 + 动态秒数/地址」，只能按片段入表：
     片段本身带上后面的全角标点，才不会先被单字表翻成中英混排。 */
  '等了 ': 'Waited ',
  ' 秒服务器还没回应（': 's and the server has not answered (',
  '）。接口本身可能是好的，只是这条线路此刻太慢；请稍等几秒再点一次。':
    '). The API itself is probably fine — this route is just slow right now. Give it a few seconds and try again.',

  /* ---- 改单（客户改自己的单 / 业务员改客户的单）与修改记录 ----
     这一块几乎全是 JS 拼出来的句子，页面扫描扫不到，
     整句（含动态数字前后的碎片）必须手工入表。 */
  '修改记录：这张报价单改过 ': 'Change log: this quotation has been edited ',
  '点开查看每次改了哪几项': 'Tap to see exactly what changed each time',
  '收起': 'Collapse',
  ' · 改了 ': ' · changed ',
  /* 带前导「 · 」的整句必须单独入表：词表按长度倒序匹配，
     ' · 改了 '（5 字）会抢在 '改了 1 项' 前面，结果剩个「 项」→ "changed 1 items" */
  ' · 改了 1 项': ' · changed 1 item',
  '改了 1 项': 'changed 1 item',
  '改了 ': 'changed ',
  ' 项': ' items',
  /* 台账「下单时间」格里的修改次数小签（含 title 悬停说明），两头都是空格，
     必须整句入表，否则英文里会剩下「改过 10  times」这种两头中文 */
  '改过 1 次': 'Edited once',
  '改过 ': 'Edited ',
  ' 次': ' times',
  '这张单改过 ': 'This quotation has been edited ',
  ' 次，点开可看每次改了什么':
    ' times — open it to see what changed each time',
  '（空）': '(empty)',
  '下单时间：': 'Order placed: ',
  '最近更新：': 'Last updated: ',
  '出具日期：': 'Issued on: ',
  '正在修改 ': 'Editing ',
  '正在修改报价单 ': 'Editing quotation ',
  '改完点右侧「保存修改」。系统会记下这次改了哪几项、从什么变成什么，可在报价单里翻看。':
    'Tap “Save changes” on the right when you are done. The system records which items changed and from what to what, and you can review it in the quotation.',
  '取消': 'Cancel',
  '正在读取…': 'Loading…',
  '接口本身可能是好的，只是这条线路此刻太慢；请稍等几秒再点一次。':
    'The API itself is probably fine — this route is just slow right now. Please wait a few seconds and tap again.',
  '，改完点顶部「保存修改」': ' — tap "Save changes" at the top when you are done',
  '修改这张单': 'Edit this order',
  '保存修改': 'Save changes',
  '正在保存…': 'Saving…',
  '已退出改单，配置回到当前下单页':
    'Edit cancelled — the configurator is back to a new quote',
  '已保存 ': 'Saved ',
  '已保存 1 处修改，': 'Saved 1 change — ',
  ' 处修改，': ' changes — ',
  ' 已更新': ' is now updated',
  '内容没有变化，': 'Nothing changed — ',
  ' 保持原样': ' stays as it was',
  '客户名称、联系人、联系电话不能为空':
    'Customer name, contact person and phone cannot be empty',
  '跟进状态': 'Follow-up status',
  '归属业务员': 'Owning sales rep',
  '伞头形态': 'Handle shape',
  '伞珠形态': 'Tip shape',
  '加急': 'Rush',
  '需要设计': 'Design service',
  '需要打样': 'Pre-production sample',
  '报价人：': 'Quoted by: ',

  /* 管理员改单（m12134） */
  ' · 保存后自动刷新单据': ' · the quotation refreshes as soon as you save',
  '管理员改单 · 归属业务员可在台账里调整':
    'Editing as administrator · the owning sales rep can be adjusted in the ledger',
  '修改': 'Edit',
  '订单': 'order',
  '全部订单可修改': 'all orders are editable',
  '管理员视角 · 全部订单可修改': 'Administrator view · all orders are editable',
  '所有客户与业务员的报价单都在这里，按下单日期归档。点开任意一张可以修改客户信息与配置，改完单据会自动刷新，每次改动都留痕。':
    'Every customer and sales-rep quotation is here, archived by order date. Open any of them to change the customer details and configuration — the document refreshes as soon as you save, and every change is recorded.',

  /* 材质详情弹层（m00001） */
  '查看详情': 'View details',
  '材质详情': 'Material details',
  '选用此项': 'Select this option',
  '当前配置下不可选': 'Not available with the current configuration',
  '当前已选用此项': 'Currently selected',
  '当前配置下不可选：': 'Not available with the current configuration: ',
  '规格': 'Specs',
  '基价': 'Base price',
  '可选开收方式': 'Opening options',
  '适用印刷工艺': 'Printing methods',
  '元 / 色': 'per color',
  '材质需开模': 'Requires a new mold',
  /* 详情页示意图（m00773） */
  '整体效果': 'Overall look',
  '局部特写': 'Close-up',
  '按当前配置渲染': 'rendered from the current configuration',
  '示意图': 'Illustration',
};

for (const k of Object.keys(MANUAL)) put(k, MANUAL[k], 'manual');
for (const k of Object.keys(extra)) put(k, extra[k], 'frag');

/* --------------------------------------------- 兜底：清掉值里的中文残留 */
let dirty = 0;
for (const k of Object.keys(dict)) {
  if (/[\u4e00-\u9fa5]+/.test(dict[k])) dirty++;
}

/* ------------------------------------------- 键按长度倒序（最长匹配优先） */
const keys = Object.keys(dict).sort((a, b) => (b.length - a.length) || (a < b ? -1 : 1));
const flat = {};
for (const k of keys) flat[k] = dict[k];

/* --------------------------------------------------------------- 写文件 */
const banner = `/* 自动生成，勿手改 —— 源 data/dict_*.json + data/build_i18n.js
 * 条目：${keys.length}　生成时间：${new Date().toISOString()}
 * 键按长度倒序，i18n.js 用单条正则做最长匹配替换。 */
`;
const body =
  banner +
  '(function (root, dict) {\n' +
  '  if (typeof module === "object" && module.exports) module.exports = dict;\n' +
  '  root.I18N_DICT = dict;\n' +
  '})(typeof window !== "undefined" ? window : this, ' +
  JSON.stringify(flat, null, 2) +
  ');\n';

fs.writeFileSync(OUT, body, 'utf8');

console.log('entries: ' + keys.length + ' | frag-from-mixed: ' + Object.keys(extra).length +
  ' | manual: ' + Object.keys(MANUAL).length +
  ' | values still Chinese: ' + dirty +
  ' | longest key: ' + keys.reduce((a, k) => Math.max(a, k.length), 0) + ' chars');
