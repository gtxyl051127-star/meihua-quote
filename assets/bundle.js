/* 自动生成，勿手改 —— 源文件 assets/config.js + i18n.dict.js + i18n.js + pricing.js + app.js */
/* 指纹 92f960488f · 重新生成：node data/build_bundle.cjs（server.js 启动时也会自动补） */
/* ==== config.js ==== */
/* ==========================================================================
 * 后端地址配置（部署到 GitHub Pages / 任何静态托管时必须改这里）
 * --------------------------------------------------------------------------
 * 留空 ''  = 同源：前端和接口由同一个服务提供（node server.js 一起发），
 *            本地开发、局域网、自建服务器都走这条，不用改。
 * 填地址   = 前后端分离：前端在 GitHub Pages，接口在别的域名上，
 *            例如 'https://meihualong.serveousercontent.com'（结尾不要带 /）。
 *
 * 改完保存、提交、等 GitHub Pages 重新发布即可，不用改别的文件。
 * 临时指向别的后端也可以不改这个文件，在网址后加 ?api= 即可：
 *   https://你的用户名.github.io/仓库名/?api=https://meihualong.serveousercontent.com
 * ========================================================================== */
window.PLUM_CONFIG = {
  // 这个文件只在「页面被放到纯静态托管」时才起作用（GitHub Pages / Netlify 等）。
  // 那时页面本身没有接口，只能靠这个地址找后端 —— 所以填的是固定域名。
  //
  // 现在用的是 serveo 固定子域（0 元，地址永久不变）：
  //   https://meihualong.serveousercontent.com
  //     -> ssh -R meihualong:80:127.0.0.1:8080 serveo.net
  //     -> 本机 node server.js（127.0.0.1:8080）
  //
  // 换子域：双击「长期地址配置.bat」，选 A 时输入新名字，脚本会自动改这一行并推送。
  //
  // 如果页面是由后端自己发出来的（serveo 域名本身、局域网 IP、本机 8080），
  // app.js 会直接走同源，根本不看这一行，所以这里填什么都不影响那些入口。
  apiBase: 'https://meihualong.serveousercontent.com'
};
;
/* ==== i18n.dict.js ==== */
/* 自动生成，勿手改 —— 源 data/dict_*.json + data/build_i18n.js
 * 条目：948　生成时间：2026-12-14T09:52:02.035Z
 * 键按长度倒序，i18n.js 用单条正则做最长匹配替换。 */
(function (root, dict) {
  if (typeof module === "object" && module.exports) module.exports = dict;
  root.I18N_DICT = dict;
})(typeof window !== "undefined" ? window : this, {
  "1": "1",
  "2": "2",
  "3": "3",
  "4": "4",
  "5": "5",
  "6": "6",
  "演示账号 — 客户：手机 13800000001 或邮箱 wang@qq.com，密码 8888 · 业务员：工号 1024、2088、3007，密码 8888 · 管理员：admin / admin888": "Demo accounts — Customer: phone 13800000001 or email wang@qq.com, password 8888 · Sales rep: staff ID 1024, 2088, 3007, password 8888 · Admin: admin / admin888",
  "<div><h1>梅花伞</h1><div style=\"font-size:11px;color:#6b7280;letter-spacing:.16em\">定制伞报价单</div></div>": "<div><h1>Plum Umbrella</h1><div style=\"font-size:11px;color:#6b7280;letter-spacing:.16em\">Custom Umbrella Quotation</div></div>",
  "演示账号 — 客户：13800000001 / 8888 · 业务员：工号 1024、2088、3007，密码 8888 · 管理员：admin / admin888": "Demo accounts — Customer: 13800000001 / 8888 · Sales rep: staff ID 1024, 2088, 3007, password 8888 · Administrator: admin / admin888",
  "<tr class=\"sum-row\"><td>配置合计</td><td style=\"color:#6b7280;font-size:10.5px\">数量系数 ×": "<tr class=\"sum-row\"><td>Configuration total</td><td style=\"color:#6b7280;font-size:10.5px\">Quantity factor ×",
  "<thead><tr><th>项目</th><th>说明</th><th class=\"num\">单价</th></tr></thead><tbody>": "<thead><tr><th>Item</th><th>Description</th><th class=\"num\">Unit price</th></tr></thead><tbody>",
  "伞面、伞骨、伞杆、伞头、伞珠、开收机构、扎带标签、包装礼盒 —— 逐项可选， 单价随配置与数量实时变化。选完即可生成带编号的报价单，按下单日期自动归档。": "Canopy, ribs, shaft, handle, rib tips, opening mechanism, strap and label, packaging and gift box — every item is selectable, and the unit price changes in real time with the configuration and quantity. When you are done, generate a numbered quotation that is filed automatically by order date.",
  "<span>业务员会在 1 个工作日内通过电话或邮箱联系您确认细节，报价单已按今日日期归档。关闭本页即可，无需导出 PDF。</span>": "<span>A sales rep will contact you by phone or email within 1 business day to confirm the details. The quotation has been filed under today's date. You can close this page; no PDF export is needed.</span>",
  "如果前端是部署在 GitHub Pages 上的，还要检查 assets/config.js 里的 apiBase 是否填对了后端地址。": "if the frontend is deployed on GitHub Pages, also check that apiBase in assets/config.js points at the right backend.",
  "<div class=\"nt\"><i>1</i>以上为工厂出厂参考价，含常规生产工艺，不含税费、运费与特殊包装运费。</div>": "<div class=\"nt\"><i>1</i>Prices above are factory ex-works reference prices including standard production processes, excluding taxes, freight and special packaging freight.</div>",
  "<div class=\"nt\"><i>4</i>印刷文件请提供 AI / PDF 矢量稿，字体需转曲，出血 3mm。</div>": "<div class=\"nt\"><i>4</i>Please provide print artwork as AI / PDF vector files with fonts outlined and 3mm bleed.</div>",
  "所有客户与业务员的报价单都在这里，按下单日期归档。点开任意一张可以修改客户信息与配置，改完单据会自动刷新，每次改动都留痕。": "Every customer and sales-rep quotation is here, archived by order date. Open any of them to change the customer details and configuration — the document refreshes as soon as you save, and every change is recorded.",
  "<tr class=\"sum-row\"><td>建议单价</td><td></td><td class=\"num\">¥": "<tr class=\"sum-row\"><td>Suggested unit price</td><td></td><td class=\"num\">¥",
  "<div class=\"nt\"><i>2</i>低于各伞型起订量时按小批量系数计价，实际以正式合同为准。</div>": "<div class=\"nt\"><i>2</i>Orders below the minimum order quantity of each umbrella type are priced with a small-batch factor; the formal contract prevails.</div>",
  "<div class=\"nt\"><i>5</i>电镀色、布料色与潘通色存在工艺色差，以双方确认样品为准。</div>": "<div class=\"nt\"><i>5</i>Plating colors, fabric colors and Pantone colors may vary due to the process; the sample confirmed by both parties prevails.</div>",
  "* 以上为工厂出厂参考价，含常规工艺，不含税、运费与印版以外的特殊开模。 最终价格以正式报价单与打样确认件为准。": "* Figures above are factory ex-works reference prices including standard processes, excluding tax, freight and special tooling beyond printing plates. Final prices are subject to the formal quotation and the approved sampling piece.",
  "业务员会在 1 个工作日内通过电话或邮箱联系您确认细节，报价单已按今日日期归档。关闭本页即可，无需导出 PDF。": "A sales rep will contact you by phone or email within 1 business day to confirm the details. The quotation has been filed under today's date. You can close this page; no PDF export is needed.",
  "管理员用账号 admin 登录（初始密码 admin888），可查看全部订单、开通与停用业务员，不参与报价跟单。": "The administrator signs in with the account admin (initial password admin888), can view all orders and create or deactivate sales reps, and does not take part in quoting or follow-up.",
  "邮箱格式不对，请检查是否漏了 @ 或域名，例如 123456@qq.com、li@company.com.cn": "Invalid email format; please check whether the @ or the domain is missing, e.g. 123456@qq.com, li@company.com.cn",
  "<div class=\"nt\"><i>6</i>本报价有效期 30 天，最终解释权归供方所有。</div>": "<div class=\"nt\"><i>6</i>This quotation is valid for 30 days; the supplier reserves the right of final interpretation.</div>",
  "<tr class=\"sum-row\"><td>订单预估总价</td><td class=\"num\">¥": "<tr class=\"sum-row\"><td>Estimated order total</td><td class=\"num\">¥",
  "<div class=\"doc-title\"><b>二、单价构成（元 / 支）</b></div>": "<div class=\"doc-title\"><b>2. Unit price breakdown (¥ / pc)</b></div>",
  "<div class=\"nt\"><i>3</i>打样费在量产订单确认后可从货款中抵扣。</div>": "<div class=\"nt\"><i>3</i>The sampling fee can be deducted from the goods amount once the mass-production order is confirmed.</div>",
  "<tr><td style=\"width:50%\">数量</td><td class=\"num\">": "<tr><td style=\"width:50%\">Quantity</td><td class=\"num\">",
  "手机号或邮箱填一个就能注册（也可以都填，之后两个都能登录）。注册后自动登录，报价单记在你自己名下。": "Fill in either a phone number or an email to register (you may fill in both and sign in with either later). You are signed in automatically after registering, and your quotations are saved under your own name.",
  "开通、修改、停用业务员账号。停止的业务员不能再登录，但他名下的历史单据会留在台账里，账目不断档。": "Create, edit and deactivate sales rep accounts. A deactivated rep can no longer sign in, but the records under their name stay in the ledger, so the accounts never break.",
  "<span>确认配置与价格无误后，点下方「确定下单」才会生成报价编号并存入系统。</span>": "<span>Once the configuration and price are confirmed, click \"Place order\" below to generate a quotation number and save it in the system.</span>",
  "<div class=\"doc-title\"><b>四、一次性费用明细</b></div>": "<div class=\"doc-title\"><b>4. One-time fee details</b></div>",
  "<tr><td>无</td><td class=\"num\">0.00</td></tr>": "<tr><td>None</td><td class=\"num\">0.00</td></tr>",
  "并且浏览器打开的是 http://127.0.0.1:8080/ 而不是双击的本地文件。": "and that the browser is showing http://127.0.0.1:8080/ rather than a local file opened by double-clicking.",
  "要么把页面和接口放在同一个域名下，要么在服务器上启动时用 CORS_ORIGINS 加上": "either serve the page and the API from the same domain, or add",
  "<div class=\"party-title\">客户信息 / 跟单联系人</div>": "<div class=\"party-title\">Customer / follow-up contact</div>",
  "<div class=\"doc-title\"><b>一、定制配置</b></div>": "<div class=\"doc-title\"><b>1. Custom configuration</b></div>",
  "<div class=\"doc-title\"><b>三、订单金额</b></div>": "<div class=\"doc-title\"><b>3. Order amount</b></div>",
  "所有客户与业务员的报价单都在这里，按下单日期归档。管理员只查看，不改状态、不出报价。": "All customer and sales rep quotations are here, filed by order date. Administrators can view only — they cannot change status or issue quotes.",
  "改完点右侧「保存修改」。系统会记下这次改了哪几项、从什么变成什么，可在报价单里翻看。": "Tap “Save changes” on the right when you are done. The system records which items changed and from what to what, and you can review it in the quotation.",
  "用手机号登录，首次使用会自动开通账号。登录后即可自由挑选材质、实时看价、生成报价单。": "Sign in with your mobile number — an account is created automatically on first use. Once signed in, pick materials freely, see live pricing and generate a quotation.",
  "所有客户和业务员生成的报价单都汇总在这里，按下单日期归档；点客户电话即可直接联系。": "Quotations generated by all customers and sales reps are collected here and filed by order date; tap a customer's phone number to call them directly.",
  "每次生成的报价单都按下单日期保存在系统里，刷新或换设备登录也还在；点开可重新打印。": "Every quotation generated is saved in the system by order date — it is still there after a refresh or a sign-in on another device; open one to print it again.",
  "<span class=\"opt-price free\">标配</span>": "<span class=\"opt-price free\">Standard</span>",
  "伞面、伞骨、伞杆、伞头、伞珠、开收机构、扎带标签、包装礼盒 —— 逐项可选，": "Canopy, ribs, shaft, handle, rib tips, opening mechanism, strap & label, gift packaging — every part is selectable, ",
  "邮箱格式不正确，请检查是否有 @ 和域名，例如 li@company.com": "The email format is wrong — check for the @ and the domain, e.g. li@company.com",
  "单价随配置与数量实时变化。选完即可生成带编号的报价单，按下单日期自动归档。": "the unit price updates live with your configuration and quantity. When you are done, generate a numbered quotation — it is archived by order date.",
  "换一样，单价、货款、一次性费用立刻重算；挑满意了，一键生成带编号的报价单。": "swap one item and the unit price, goods total and one-off fees are recalculated instantly; when you are happy, generate a numbered quotation in one click.",
  "* 以上为工厂出厂参考价，含常规工艺，不含税、运费与印版以外的特殊开模。": "* Prices above are ex-works factory reference prices covering standard processes; tax, freight and special tooling beyond print plates are not included.",
  "<tr><td>一次性费用</td><td class=\"num\">¥": "<tr><td>One-time fees</td><td class=\"num\">¥",
  "<tr><td>摊薄到单支</td><td class=\"num\">¥": "<tr><td>Amortized per unit</td><td class=\"num\">¥",
  "例如：年会礼品，需在伞面印公司 logo 与年份，需提供增值税专用发票": "e.g. annual party gift, company logo and year printed on the canopy, VAT invoice required",
  "这些信息会随每条报价单一起入库；业务员在台账里看到的就是这里填的内容。": "This information is stored with every quotation; it is exactly what the sales rep sees in the ledger.",
  "<div class=\"wide\"><em>用途备注</em><b>": "<div class=\"wide\"><em>Usage notes</em><b>",
  "<tr><td>货款小计</td><td class=\"num\">¥": "<tr><td>Goods subtotal</td><td class=\"num\">¥",
  "以上为工厂出厂参考价，含常规生产工艺，不含税费、运费与特殊包装运费。": "Prices above are factory ex-works reference prices including standard production processes, excluding taxes, freight and special packaging freight.",
  "印刷文件请提供 AI / PDF 矢量稿，字体需转曲，出血 3mm。": "Please provide print artwork as AI / PDF vector files with fonts outlined and 3mm bleed.",
  "确认配置与价格无误后，点下方「确定下单」才会生成报价编号并存入系统。": "Once the configuration and price are confirmed, click \"Place order\" below to generate a quotation number and save it in the system.",
  "默认留空，请按本次订单填写；下过单的客户可在下方点选历史信息一键带入": "Left blank by default — fill it in for this order; returning customers can tap a saved entry below to fill it in with one click",
  "）」？\n\n他会立即无法登录；名下的历史订单不会被删除，仍留在台账里。": ")\"?\n\nThey will be unable to sign in right away; past orders are not deleted and stay in the ledger.",
  "<tr><td>预估交期</td><td class=\"num\">": "<tr><td>Estimated lead time</td><td class=\"num\">",
  "加急 15-20 天，单价 +15%，5000 支以上需分批发货。": "Rush is 15-20 days, unit price +15%; above 5000 pcs we ship in batches.",
  "手机号或邮箱，例如 13800000001 / li@qq.com": "Phone or email, e.g. 13800000001 / li@qq.com",
  "）。接口本身可能是好的，只是这条线路此刻太慢；请稍等几秒再点一次。": "). The API itself is probably fine — this route is just slow right now. Give it a few seconds and try again.",
  "<span class=\"opt-foot\"><span>起订 ": "<span class=\"opt-foot\"><span>MOQ ",
  "<span>客户确认：______________</span>": "<span>Customer confirmation: ______________</span>",
  "<tr><td>单价</td><td class=\"num\">¥": "<tr><td>Unit price</td><td class=\"num\">¥",
  "QQ / 163 / 企业邮都行，如 123456@qq.com": "QQ / 163 / corporate mail all work, e.g. 123456@qq.com",
  "<option value=\"\">全部业务员</option>": "<option value=\"\">All sales reps</option>",
  "常规交期 20-25 天；5000 支以上约 30-35 天。": "Standard lead time is 20-25 days; about 30-35 days for 5000 pcs and above.",
  "折叠伞（两折 / 三折 / 五折）不能用弯钩、弯柄或木质伞杆。": "Folding umbrellas (two-fold / three-fold / five-fold) cannot use a crook hook, a curved handle or a wooden shaft.",
  "接口本身可能是好的，只是这条线路此刻太慢；请稍等几秒再点一次。": "The API itself is probably fine — this route is just slow right now. Please wait a few seconds and tap again.",
  "满版印花建议改用 210T 碰击布或白底布，深色布上色会发灰。": "For full-bleed print, switch to 210T pongee or white base fabric; colors go grey on dark fabric.",
  "管理员账号可查看全部订单、开通与停用业务员；不参与报价与跟单。": "Administrator accounts can view all orders and enable or disable sales reps; they do not quote or follow up.",
  "还没有报价单。选好配置后点「生成报价单」，这里就会按日期归档。": "No quotations yet. Configure your umbrella and tap “Generate quotation” — it will be filed here by date.",
  "透明布（POE / PVC）仅支持 1-2 色丝印或数码印花。": "Clear fabric (POE / PVC) supports only 1-2 color screen printing or digital printing.",
  "客户用手机号登录，报价单自动记在自己名下，可随时回看与打印。": "Customers sign in with a mobile number; quotations are filed under their own name automatically and can be reviewed and printed at any time.",
  "当前筛选条件下没有记录。客户一生成报价单就会自动出现在这里。": "No records match the current filters. A quotation appears here as soon as a customer generates one.",
  "首件打样 220 元 / 次，加急打样 380 元 / 次。": "First-article sampling is ¥220 per order, rush sampling ¥380 per order.",
  "业务员用 4 位工号登录，可查看全部客户报价单并跟进状态。": "Sales reps sign in with a 4-digit staff ID and can view all customer quotations and update their status.",
  "双面丝印 ≥3 色时版费较高，可考虑改用热转印进一步降本。": "Double-sided screen print at ≥3 colors costs more in plate fees; consider heat transfer to cut cost further.",
  "同一账号可在多台设备同时登录，数据以服务器为准，互不覆盖。": "The same account can be signed in on several devices at once; the server is the source of truth, and nothing overwrites anything else.",
  "梅花伞 · 定制报价系统 | 客户自助选配 · 业务员跟单": "Plum Umbrella · Custom Quotation System | Customer self-configuration · Sales rep follow-up",
  "用 4 位工号登录，登录后可查看全部客户报价单并跟进状态。": "Sign in with your 4-digit staff ID to view all customer quotations and follow up on their status.",
  "）。请确认命令行里 node server.js 还开着，": "). Please check that node server.js is still running in the command line,",
  "5000 支以上加急需分批发货，交期约 20-25 天。": "Rush orders over 5000 pcs ship in batches; lead time about 20-25 days.",
  "低于各伞型起订量时按小批量系数计价，实际以正式合同为准。": "Orders below the minimum order quantity of each umbrella type are priced with a small-batch factor; the formal contract prevails.",
  "电镀色、布料色与潘通色存在工艺色差，以双方确认样品为准。": "Plating colors, fabric colors and Pantone colors may vary due to the process; the sample confirmed by both parties prevails.",
  "管理员账号只查看订单，不参与报价，请用业务员账号代客报价": "The administrator account can only view orders and does not quote — use a sales rep account to quote for customers",
  "手机号、邮箱都能登录；第一次用请点上方「注册新账号」。": "You can sign in with either a phone number or an email; for first use, click \"Create an account\" above.",
  "110g/m² · 黑胶/银胶可选 · UPF50+": "110 g/m² · black/silver coating · UPF50+",
  "五折伞伞面小，满版印花与烫金效果受限，建议单色丝印。": "Five-fold canopies are small, so full-bleed printing and gold foil are limited — single-color screen printing is recommended.",
  "皮革、藤编、亚克力伞头及金属 / 木质伞珠需开模费。": "Leather, rattan and acrylic handles, and metal / wooden rib tips, require a mold fee.",
  "；该材质需开模（600 元），起订 500 支以上。": "; this material needs a mold (CNY 600) and a minimum order of 500 pcs.",
  "150g/m² · Teflon 防泼水 · 轻量": "150 g/m² · Teflon water-repellent · lightweight",
  "180g/m² · 加厚耐磨 · 防水 4-5 级": "180 g/m² · thick and abrasion-resistant · water resistance class 4-5",
  "500 支以下订单通常只能用标准配件库内的现成件。": "Orders under 500 pcs can usually only use items already in the standard parts library.",
  "业务员代客报价时填写，生成后自动入库并挂在本人名下": "Filled in by the sales rep quoting on the customer's behalf; saved automatically and assigned to the rep once generated",
  "全自动开收机构只做折叠伞型，直杆伞做全自动需另议。": "Full-auto open/close mechanisms are only made for folding types; full-auto on a straight umbrella must be quoted separately.",
  "手机号需为 11 位，例如 13800000001": "A phone number must be 11 digits, e.g. 13800000001",
  "暂时连不上服务器，登录状态先留着，稍后会自动恢复。": "Cannot reach the server right now. Your sign-in is kept — it will recover automatically in a moment.",
  "最主流的商务 / 礼品定制伞型，折叠后约 28cm": "The most popular business / gift custom type, about 28 cm folded",
  "140g/m² · 哑光高级感 · 防水 4 级": "140 g/m² · matte premium look · water resistance class 4",
  "例如：年会礼品，需在伞面印公司 logo 与年份": "e.g. annual party gift, company logo and year printed on the canopy",
  "接口本身是通的，是后端的跨域白名单没放行该来源；": "The API itself is reachable — the server's CORS allow-list does not include this origin; ",
  "搜客户 / 联系人 / 电话 / 邮箱 / 编号": "Search customer / contact / phone / email / no.",
  "自动机构需每支出厂测试，交期会增加 2-3 天。": "Automatic mechanisms are tested unit by unit at the factory, adding 2-3 days to the lead time.",
  "125g/m² · 手感细腻 · UPF50+": "125 g/m² · fine hand feel · UPF50+",
  "丝印按色计价，每色一次版费，颜色越多版费越高。": "Screen printing is priced per color, with one plate fee per color; the more colors, the higher the plate fees.",
  "各伞型起订量不同，低于起订量按小批量系数计价。": "MOQ differs by umbrella type; orders below the MOQ are priced with a small-batch factor.",
  "客户信息已就绪 · 报价单将存入「我的报价单」": "Customer information ready · the quotation will be saved to \"My quotations\"",
  "本报价有效期 30 天，最终解释权归供方所有。": "This quotation is valid for 30 days; the supplier reserves the right of final interpretation.",
  "深色布做热转印需白底打底，单价 +1.5 元。": "Heat transfer on dark fabric needs a white base coat, unit price +¥1.5.",
  "直杆伞做全自动开收属特殊机构，需另行确认样品。": "Full-auto on a straight umbrella is a special mechanism; sample must be confirmed separately.",
  "管理员账号只查看订单，改状态请用业务员账号操作": "The administrator account can only view orders — use a sales rep account to change status",
  "透明布不支持该印刷工艺，请改选丝印或数码印花。": "Clear fabric doesn't support this print method; choose screen print or digital print.",
  "下单前请确认以下限制，避免选到做不了的组合。": "Check the following limits before ordering, so you don't pick a combination we cannot make.",
  "业务员视角 · 可见全部客户与业务员的报价单": "Sales rep view · see quotations from all customers and sales reps",
  "中棒材质与表面处理，金属电镀色是高端感的来源": "Shaft material and finish — metal plating is where the premium look comes from",
  "手握的第一触感，也是最容易做出品牌记忆的部分": "The first thing the hand feels, and the easiest place to build brand memory",
  "数量越多单价越低；加急与打样会影响一次性费用": "The larger the quantity, the lower the unit price; rush and sampling affect one-time fees",
  "160g/m² · 斜纹肌理 · 复古质感": "160 g/m² · twill texture · vintage feel",
  "<div><em>交付城市</em><b>": "<div><em>Delivery city</em><b>",
  "<div><em>客户名称</em><b>": "<div><em>Customer name</em><b>",
  "<div><em>期望交期</em><b>": "<div><em>Requested lead time</em><b>",
  "<div><em>联系电话</em><b>": "<div><em>Phone</em><b>",
  "伞布影响质感与防水，印刷工艺决定画面表现力": "The fabric affects feel and water resistance; the printing method determines how the artwork reproduces",
  "只能 1-2 色丝印或数码，不能满版与烫金": "Screen or digital print in 1-2 colors only; no full-bleed, no foil",
  "手动最耐用，自动最方便，机构越复杂成本越高": "Manual is the most durable, auto the most convenient; the more complex the mechanism, the higher the cost",
  "手机号或邮箱，例如 13800000001": "Phone or email, e.g. 13800000001",
  "折叠伞建议 8 骨以内，骨数越多收纳越粗。": "Folding umbrellas are best kept to 8 ribs or fewer; the more ribs, the bulkier the folded umbrella.",
  "收伞绑带与交付包装，礼赠场景建议做到礼盒级": "Closing strap and delivery packaging — for gifting, go to gift-box level",
  "收纳后仅约 18cm，口袋伞，工艺受限较多": "Only about 18 cm packed, pocket umbrella, more process limits",
  "结构最简单、故障率最低，适合大批量礼品单。": "Simplest structure with the lowest failure rate, ideal for large gift orders.",
  "还没有业务员账号，用上面的表单开通第一个。": "No sales rep accounts yet — use the form above to create the first one.",
  "；金属 / 木质伞珠需开模（600 元）。": "; metal / wooden rib tips require mold making (¥600).",
  "130g/m² · 涤棉混纺 · 手感厚": "130 g/m² · poly-cotton blend · thick hand feel",
  "<div><em>联系人</em><b>": "<div><em>Contact person</em><b>",
  "一键开收，机构成本高，伞型与配件选择受限": "One-touch open and close, costlier mechanism, fewer type and fitting options",
  "业务员工号（4 位数字）<i>*</i>": "Sales rep staff ID (4 digits)<i>*</i>",
  "归属业务员：—（登录后自动带上本人工号）": "Assigned sales rep: — (your staff ID is added automatically once signed in)",
  "直杆伞可上到 12-16 骨，抗风更好。": "Straight umbrellas can go up to 12-16 ribs for better wind resistance.",
  "管理员改单 · 归属业务员可在台账里调整": "Editing as administrator · the owning sales rep can be adjusted in the ledger",
  "该手机号还没有注册，请先点「注册新账号」": "This phone number is not registered yet — click \"Create account\" first",
  "请填写客户邮箱，报价单与后续跟进都会用到": "Please fill in the customer email — it is used for the quotation and for follow-up",
  "邮箱格式不对，请检查是否漏了 @ 或域名": "Invalid email format; please check whether the @ or the domain is missing",
  "邮箱格式不正确，请检查是否有 @ 和域名": "The email format is wrong — check for the @ and the domain",
  "；电镀色差属正常工艺范围，需以样品为准。": "; plating color variation is normal for this process; the sample prevails.",
  " 支</span><span>基价 ¥": " pcs</span><span>Base price ¥",
  "0.12mm · 全透明 · 观感清爽": "0.12 mm · fully transparent · clean look",
  "220 元 / 次，确认后从货款中抵扣": "¥220 per order, credited against the goods amount once confirmed",
  "<div><em>微信</em><b>": "<div><em>WeChat</em><b>",
  "<div><em>邮箱</em><b>": "<div><em>Email</em><b>",
  "」的历史信息，请补填邮箱后再生成报价单": "\"; please add an email address before generating the quotation",
  "低成本促销款，只保留基础配置以压低单价": "Low-cost promotional style, basic spec only to keep unit price down",
  "客户确认：______________": "Customer confirmation: ______________",
  "打样费在量产订单确认后可从货款中抵扣。": "The sampling fee can be deducted from the goods amount once the mass-production order is confirmed.",
  "最终价格以正式报价单与打样确认件为准。": "The final price is subject to the formal quotation and the approved sample.",
  "木质 / 竹质杆无法伸缩，仅直杆伞可选": "Wood / bamboo shafts can't telescope, straight umbrellas only",
  "渐变、照片级画面只能热转印或数码印花。": "Gradients and photo-grade images can only be done with heat transfer or digital printing.",
  "该邮箱还没有注册，请先点「注册新账号」": "This email is not registered yet — click \"Create account\" first",
  "请输入 11 位手机号，或改用邮箱登录": "Please enter an 11-digit phone number, or sign in with email",
  "骨料决定抗风与重量，骨数决定伞面圆整度": "Rib material affects wind resistance and weight; rib count affects how round the canopy sits",
  "115g/m² · 内衬常用 · 轻": "115 g/m² · common as lining · light",
  "<b>报价预览 · 尚未下单</b>": "<b>Quotation preview · not yet ordered</b>",
  "交期缩短，含加急打样，单价 +15%": "Shorter lead time, includes rush sampling, unit price +15%",
  "伞面更完整、印刷面积大，适合品牌大图": "Fuller canopy and larger print area, suits big brand artwork",
  "决定基础价位、起订量与后面可选的机构": "Sets the base price, the MOQ and which mechanisms are available below",
  "每色 3.2 元，版费 80 元/色": "¥3.2 per color, plate fee ¥80/color",
  "顶部伞帽与骨端伞珠，细节决定成品质感": "Top cap and rib tips — the details decide the quality feel of the finished product",
  "1000-2999 支 · 标准价": "1000-2999 pcs · standard price",
  "300 元，4 版方案，含打样文件": "¥300, 4 design options, includes sampling files",
  "填了手机号可再留邮箱，两者都能登录": "Add an email after the mobile number — either one can sign in",
  "填了邮箱可再留手机号，两者都能登录": "You can also add a phone number; either one works for signing in",
  "客户名称、联系人、联系电话不能为空": "Customer name, contact person and phone cannot be empty",
  "客户名称、联系人、联系电话为必填项": "Customer name, contact person and phone are required",
  "客户视角 · 仅显示你自己的报价单": "Customer view · shows only your own quotations",
  "性价比最高，广告伞与常规礼品伞首选": "Best value, first choice for promo and standard gift umbrellas",
  "按 1.18 系数加价，建议补足至": "factor 1.18 applied, suggest topping up to",
  "请填写手机号或邮箱，两者至少填一个": "Please enter a phone number or an email — at least one is required",
  "请确认后端服务已启动、地址可访问；": "Make sure the backend is running and the address is reachable; ",
  "长柄经典款，可做弯钩手柄与木质配件": "Classic long-handle style, takes J-hook handles and wood fittings",
  "<b>下单成功 · 报价单编号 ": "<b>Order placed · quotation number ",
  "业务员工作台 · 代客报价与跟单": "Sales rep workspace · quote on behalf of customers and follow up",
  "伞面大、双层防风，商务礼赠高档款": "Large canopy, double-layer windproof, premium business gift",
  "例如：138 0000 0000": "e.g. 138 0000 0000",
  "可做渐变、照片，版费 320 元": "Gradients and photos possible, plate fee ¥320",
  "如需含税、含运价，请在备注中说明": "If you need tax-inclusive or freight-inclusive pricing, please say so in the notes",
  "客户信息已就绪 · 归属业务员 ": "Customer information ready · assigned sales rep ",
  "尚未填写客户信息 · 报价单必填": "Customer details not filled in yet · required for the quotation",
  "手机号 / 邮箱<i>*</i>": "Phone / email<i>*</i>",
  "报价口径：元 / 支，未税出厂价": "Basis: ¥ / pc, ex-works price excl. tax",
  "浏览器拦住了这个来源的跨域请求：": "The browser blocked this origin's cross-origin request: ",
  "」设置新密码（至少 6 位）：": "\" (at least 6 characters):",
  "密码已重置，该业务员需重新登录": "Password reset; this sales rep must sign in again",
  "已退出改单，配置回到当前下单页": "Edit cancelled — the configurator is back to a new quote",
  "弯钩 / 弯柄手柄只用于直杆伞": "J-hook / bent handles are straight umbrellas only",
  "木质 / 竹质杆只支持手动开收": "Wood / bamboo shafts support manual open/close only",
  "登录密码（新注册至少 6 位）": "Password (at least 6 characters for new sign-ups)",
  "管理员视角 · 全部订单可修改": "Administrator view · all orders are editable",
  "网络较慢，正在重试连接服务器…": "The network is slow — retrying the connection…",
  "（深色布需白底打底 +1.5）": " (dark fabric needs white base +1.5)",
  "中高端定制主力，色彩饱和度高": "Mainstay of mid-to-high-end custom work, high color saturation",
  "只有管理员可以管理业务员账号": "Only an administrator can manage sales rep accounts",
  "工号不存在，请联系管理员开通": "Staff ID not found — ask an administrator to create it",
  "整面铺满花纹，需浅色/白底布": "Pattern over the whole panel, needs light or white base fabric",
  "枫木 / 橡胶木，可激光刻字": "Maple / rubberwood, laser engraving possible",
  "管理员后台 · 订单与业务员": "Administrator console · orders and sales reps",
  "管理员视角 · 只读全部订单": "Administrator view · read-only access to all orders",
  "高尔夫伞 / 户外广告伞常用": "Common for golf / outdoor promo umbrellas",
  " 次，点开可看每次改了什么": " times — open it to see what changed each time",
  "下单成功 · 报价单编号 ": "Order placed · quotation number ",
  "二、单价构成（元 / 支）": "2. Unit price breakdown (¥ / pc)",
  "例如：杭州云栖文创有限公司": "e.g. Hangzhou Yunqi Creative Co., Ltd.",
  "修改记录：这张报价单改过 ": "Change log: this quotation has been edited ",
  "可电镀 / 喷漆，造型自由": "Can be plated / painted, free shaping",
  "可见全部客户与业务员的订单": "Can see all customer and sales rep orders",
  "客户自助选配 · 实时报价": "Customer self-service configuration · real-time quote",
  "布面更密实，丝印边缘更清晰": "Denser weave, sharper screen print edges",
  "强度高、成本低，需注意防锈": "Strong and low cost, but needs rust protection",
  "折叠伞一般不做到 16 骨": "Folding umbrellas rarely go up to 16 ribs",
  "木质 / 竹质杆无自动机构": "Wood / bamboo shafts have no auto mechanism",
  "管理员账号<i>*</i>": "Administrator account<i>*</i>",
  "网络有点慢，正在重新连接…": "The network is a bit slow — reconnecting…",
  "补充的手机号需为 11 位": "The additional phone number must be 11 digits",
  "补充的邮箱格式不对，请检查": "The additional email format is invalid; please check",
  "该手机号已注册，请直接登录": "This phone number is already registered — please sign in instead",
  "货币单位：人民币元（未税）": "Currency: CNY (excl. tax)",
  "适合做亚麻感 / 日系风格": "Good for linen-look / Japanese-style designs",
  "透明 / 镭射效果，需开模": "Clear / laser effect, needs a mold",
  "韧性强、抗风好，中高端标配": "Tough and wind-resistant, standard on mid-to-high-end",
  " · 保存后自动刷新单据": " · the quotation refreshes as soon as you save",
  " · 报价单需要客户信息": " · a quotation needs customer information",
  " 份报价单 · 合计 ¥": " quotations · total ¥",
  " 支</td></tr>": " pcs</td></tr>",
  "下单成功，报价单已生成：": "Order placed; quotation generated: ",
  "业务员工号（4 位数字）": "Sales rep staff ID (4 digits)",
  "全部客户与业务员的报价单": "Quotations from all customers and sales reps",
  "另一项联系方式（可不填）": "Additional contact (optional)",
  "夜间识别，安全类礼品常用": "Visible at night, common on safety gifts",
  "定制伞 · 在线即时报价": "Custom umbrella · instant online quote",
  "客户信息 / 跟单联系人": "Customer / follow-up contact",
  "开、收一键完成，机构最重": "Open and close in one touch, heaviest mechanism",
  "当前筛选条件下没有订单。": "No orders match the current filters.",
  "扎带 · 标签 · 包装": "Strap · label · packaging",
  "把这条报价单挂到自己名下": "Assign this quotation to yourself",
  "柔软、易收纳，五折伞常配": "Soft and easy to pack, often paired with five-fold umbrellas",
  "梅花伞 · 定制报价系统": "Plum Umbrella · Custom Quotation System",
  "该邮箱已注册，请直接登录": "This email is already registered — please sign in instead",
  "透明 POE / PVC": "Clear POE / PVC",
  "透明布建议不超过 2 色": "Transparent fabric: no more than 2 colors recommended",
  "金属质感，深色布效果最佳": "Metallic look, best on dark fabric",
  "（透明布建议 ≤2 色）": " (clear fabric: ≤2 colors suggested)",
  "，改完点顶部「保存修改」": " — tap \"Save changes\" at the top when you are done",
  " · 加急 ×1.15": " · rush ×1.15",
  " 支，已按小批量系数 ": " pcs, small-batch factor ",
  "1000-2999 支": "1000-2999 pcs",
  "210T 涤纶（加密）": "210T polyester (high-density)",
  "3000-9999 支": "3000-9999 pcs",
  "内藏式短柄仅折叠伞可选": "Telescopic short handles are folding umbrellas only",
  "塑料珠（ABS/PP）": "Plastic tip (ABS/PP)",
  "复古手工感，直杆伞专用": "Vintage handmade feel, straight umbrellas only",
  "多用于内衬或超低价方案": "Mostly used as lining or for ultra-low-cost options",
  "密码错误次数过多，请 ": "Too many failed attempts. Please try again in ",
  "小批量友好，无色数限制": "Small-batch friendly, no color limit",
  "打印 / 存为 PDF": "Print / Save as PDF",
  "报价预览 · 尚未下单": "Quotation preview · not yet ordered",
  "极轻、抗风最佳，高端款": "Very light, best wind resistance, high-end models",
  "点一下带入，可继续修改": "Click to fill in; you can still edit it",
  "点开查看每次改了哪几项": "Tap to see exactly what changed each time",
  "登录已过期，请重新登录": "Your session has expired; please sign in again",
  "直杆伞专用，不可做自动": "Straight umbrellas only, not for auto",
  "该工艺不支持按色数计价": "This method is not priced by number of colors",
  "该表面处理仅直杆伞可选": "This finish is straight umbrellas only",
  "请先登录后再生成报价单": "Please sign in before generating a quotation",
  "请求不是合法 JSON": "Request body is not valid JSON",
  "选填，方便业务员加微信": "Optional — makes it easier for your sales rep to add you on WeChat",
  "高尔夫 / 大伞面常用": "Common for golf / large canopies",
  " 支；可选开收方式：": " pcs; available opening mechanisms: ",
  " 秒服务器还没回应（": "s and the server has not answered (",
  " 计价，建议凑单至 ": " applied, suggest topping up to ",
  "<b>说明：</b>": "<b>Notes: </b>",
  "交期 20-25 天": "Lead time 20-25 days",
  "复制失败，请手动选择": "Copy failed; please select the text manually",
  "工号需为 4 位数字": "Staff ID must be 4 digits",
  "工号（4 位数字）：": "Staff ID (4 digits): ",
  "已保存 1 处修改，": "Saved 1 change — ",
  "已认领，客户归你跟进": "Claimed; this customer is now yours to follow up",
  "成本低，适合单色丝印": "Low cost, suits single-color screen print",
  "按一下打开，需手动收": "Press to open, close by hand",
  "直杆伞专用，天然纹理": "Straight umbrellas only, natural grain",
  "系数加价，建议补足至": " factor applied, suggest topping up to",
  "补充手机号（可不填）": "Extra phone (optional)",
  "请先登录再生成报价单": "Please sign in before generating a quotation",
  "金属质感，可阳极氧化": "Metal look, can be anodized",
  " · 改了 1 项": " · changed 1 item",
  " 支 · 单价 ¥": " pcs · unit price ¥",
  " 支</span>": " pcs</span>",
  "/色</span>": "/color</span>",
  "500-999 支": "500-999 pcs",
  "<span>日期：": "<span>Date: ",
  "」仅支持基础伞面布": "\" only supports basic canopy fabrics",
  "份报价单 · 合计": " quotations · total",
  "例如：1 月中旬前": "e.g. by mid-January",
  "四、一次性费用明细": "4. One-time fee details",
  "客户 / 公司名称": "Customer / company name",
  "客户自助生成报价单": "Customer self-service quotation",
  "小批量加价 18%": "Small-batch surcharge 18%",
  "工号（4 位数字）": "Staff ID (4 digits)",
  "归属业务员工号无效": "The owning sales rep staff ID is invalid",
  "当前配置下不可选：": "Not available with the current configuration: ",
  "手工感强，起订量高": "Strong handmade feel, high MOQ",
  "折叠 / 直杆通用": "Folding / straight both",
  "支，已按小批量系数": " pcs, small-batch factor ",
  "支；可选开收方式：": " pcs; open/close options: ",
  "无权修改他人报价单": "You are not allowed to change another user's quotation",
  "无权查看他人报价单": "You are not allowed to view another user's quotation",
  "梅花伞-跟单台账-": "Plum Umbrella-Follow-up Ledger-",
  "正在恢复登录状态…": "Restoring your session…",
  "电泳黑漆，观感统一": "Electrophoretic black paint for a uniform look",
  "登录 / 进入系统": "Sign in / Enter",
  "竹木骨只能配直杆伞": "Bamboo/wood ribs pair with straight umbrellas only",
  "纯色伞面，最省成本": "Plain canopy, lowest cost",
  "补充邮箱（可不填）": "Extra email (optional)",
  "请填写手机号或邮箱": "Please enter a phone number or email",
  "210D 牛津布": "210D Oxford",
  "210T 碰击布": "210T Pongee",
  "≥10000 支": "≥10000 pcs",
  "」仅可选基础伞头": "\" only takes basic handles",
  "」仅可选塑料伞珠": "\" only takes plastic rib tips",
  "业务员生成报价单": "Quotation issued by sales rep",
  "价格当场算给你看": "the price is calculated on the spot",
  "例如 admin": "e.g. admin",
  "关于起订量与开模": "MOQ & tooling",
  "加强防风，成本高": "Extra wind resistance, higher cost",
  "双面（+85%）": "Double-sided (+85%)",
  "商务高档，需开模": "Premium business look, needs a mold",
  "客户 / 联系人": "Customer / contact",
  "密码至少 6 位": "Password must be at least 6 characters",
  "当前配置下不可选": "Not available with the current configuration",
  "当单笔订单不足「": "When a single order is below \"",
  "手机号 / 邮箱": "Phone / email",
  "手机（可留空）：": "Phone (optional): ",
  "改为follow": " changed to in progress",
  "改为quoted": " changed to quoted",
  "暂无可导出的记录": "No records to export",
  "最稳定，成本最低": "Most reliable, lowest cost",
  "本账号历史客户：": "Past customers of this account: ",
  "标配 · 不加价": "Standard · no extra charge",
  "树脂 / 亚克力": "Resin / acrylic",
  "正在修改报价单 ": "Editing quotation ",
  "深色布需白底打底": "dark fabric needs white base",
  "管理员账号不存在": "The administrator account does not exist",
  "耐用，雨后不生锈": "Durable, no rust after rain",
  "计价，建议凑单至": " applied, suggest topping up to ",
  "请先登录后再下单": "Please sign in before placing an order",
  "请填写业务员姓名": "Please enter the sales rep name",
  "请填写管理员账号": "Please enter the administrator account",
  "请输入管理员账号": "Please enter the administrator account",
  "读取业务员失败：": "Failed to load sales reps: ",
  "读取报价单失败：": "Failed to load quotations: ",
  "轻、防滑，最常用": "Light and non-slip, most common",
  "选好每一个部位，": "Choose every part, ",
  "预估单价（未税）": "Estimated unit price (excl. tax)",
  "预览中（未下单）": "Preview (not ordered)",
  " · 客户账号": " · customer account",
  " · 总价 ¥": " · total ¥",
  "15-20 天": "15-20 days",
  "190T 涤纶": "190T Polyester",
  "20-25 天": "20-25 days",
  "30-35 天": "30-35 days",
  "」不适用该工艺": "\" doesn't support this print method",
  "丝印（按色数）": "Screen print (per color)",
  "伞帽 / 伞珠": "Top cap / rib tip",
  "伞珠 / 伞帽": "Rib tip / top cap",
  "例如 1024": "e.g. 1024",
  "全部订单可修改": "all orders are editable",
  "公司 / 单位": "Company / organization",
  "关于交期与打样": "Lead time & sampling",
  "关于伞型与机构": "Umbrella types & mechanisms",
  "关于账号与跟单": "Accounts & follow-up",
  "内容没有变化，": "Nothing changed — ",
  "同色伞套（布）": "Matching sleeve (fabric)",
  "客户与跟单信息": "Customer & follow-up details",
  "客户信息已复制": "Customer information copied",
  "小幅加价 6%": "Small surcharge 6%",
  "已恢复默认配置": "Default configuration restored",
  "已按小批量系数": "small-batch factor applied",
  "弯钩（J 型）": "J-hook",
  "归属业务员：—": "Assigned sales rep: —",
  "当前已选用此项": "Currently selected",
  "手机 / 电话": "Mobile / phone",
  "按当前配置渲染": "rendered from the current configuration",
  "数量与附加服务": "Quantity & add-on services",
  "服务端返回异常": "The server returned an error",
  "本色 / 原色": "Natural / raw",
  "材质与工艺选项": "Material & process options",
  "注册并进入系统": "Create account and enter",
  "烫金 / 烫银": "Gold/silver foil",
  "热转印（全彩）": "Heat transfer (full color)",
  "独属于你的浪漫": "a romance all your own",
  "用途 / 备注": "Use / notes",
  "请先登录再下单": "Please sign in before placing an order",
  "轻便，抗风较弱": "Light, weaker wind resistance",
  "连不上服务器（": "Cannot reach the server (",
  "金属珠（镀色）": "Metal tip (plated)",
  "防锈耐用，偏重": "Rust-proof and durable, on the heavy side",
  " · 工号 ": " · staff ID ",
  " · 形态 ": " · shape ",
  " · 改了 ": " · changed ",
  " · 跟进 ": " · rep ",
  " 元 / 支": " / pc",
  " 分钟后再试": " minutes",
  "1 色 × ": "1 color × ",
  "2 色 × ": "2 colors × ",
  "3 色 × ": "3 colors × ",
  "4 色 × ": "4 colors × ",
  "5 色 × ": "5 colors × ",
  "6 色 × ": "6 colors × ",
  "ABS 塑料": "ABS plastic",
  "EVA 泡棉": "EVA foam",
  "TC 混纺布": "TC blend fabric",
  "TPR 软胶": "TPR rubber",
  "」的历史信息": "\"",
  "」的起订量为": "\" has an MOQ of",
  "一、定制配置": "1. Custom configuration",
  "一把定制伞，": "A custom umbrella, ",
  "三、订单金额": "3. Order amount",
  "下浮 12%": "12% discount",
  "业务员不存在": "This sales rep does not exist",
  "业务员姓名：": "Sales rep name: ",
  "仅折叠伞可用": "Folding umbrellas only",
  "仅直杆伞可用": "Straight umbrellas only",
  "伞头开模费（": "Handle mold fee (",
  "伞珠开模费（": "Rib tip mold fee (",
  "伞面布与印刷": "Canopy fabric & printing",
  "例如：李经理": "e.g. Mr. Li",
  "例如：王小姐": "e.g. Ms. Wang",
  "全自动开收伞": "Full-auto umbrella",
  "可选开收方式": "Opening options",
  "喷涂（哑光）": "Spray (matte)",
  "处可定制部位": "Customizable parts",
  "大可定制部位": "Customizable parts",
  "姓名不能为空": "Name cannot be empty",
  "定制伞报价单": "Custom Umbrella Quotation",
  "定制报价系统": "Custom Quotation System",
  "客户自助报价": "Customer self-service quote",
  "导出 CSV": "Export CSV",
  "尼龙防泼水布": "Nylon water-repellent fabric",
  "归属业务员：": "Assigned sales rep: ",
  "我的联系信息": "My contact details",
  "手机（选填）": "Mobile (optional)",
  "报价单不存在": "Quotation not found",
  "报价跟单台账": "Quote follow-up ledger",
  "接口不存在：": "No such API: ",
  "握感软，耐磨": "Soft grip, wear-resistant",
  "改为lost": " changed to lost",
  "改了 1 项": "changed 1 item",
  "改过 1 次": "Edited once",
  "数量系数 ×": "Quantity factor ×",
  "更圆、更抗风": "Rounder shape, better wind resistance",
  "结束下单日期": "Order date to",
  "至少 6 位": "At least 6 characters",
  "订单预估总价": "Estimated order total",
  "该组合不可选": "This combination is not available",
  "账号已开通，": "Your account is ready, ",
  "起始下单日期": "Order date from",
  "轻量自动机构": "Lightweight auto mechanism",
  "轻，抗风一般": "Light, average wind resistance",
  "还没有记录。": "No records yet.",
  "这张单改过 ": "This quotation has been edited ",
  "适用印刷工艺": "Printing methods",
  "页面不存在：": "Page not found: ",
  "（可用工艺：": " (available methods: ",
  "＜500 支": "<500 pcs",
  "  微信：": "  WeChat: ",
  "  邮箱：": "  Email: ",
  " · 单面": " · single-sided",
  " · 双面": " · double-sided",
  " · 合计": " · total",
  " 保持原样": " stays as it was",
  " 处修改，": " changes — ",
  " 已被占用": " is already taken",
  " 色 · ": " colors · ",
  " 色 × ": " colors × ",
  " 认领跟进": " claimed for follow-up",
  "1 色 ×": "1 color ×",
  "2 色 ×": "2 colors ×",
  "3 色 ×": "3 colors ×",
  "4 色 ×": "4 colors ×",
  "5 色 ×": "5 colors ×",
  "6 色 ×": "6 colors ×",
  "」仅支持 ": "\" only supports ",
  "」只支持：": "\" only supports: ",
  "」起订量 ": "\" MOQ ",
  "一次性费用": "One-time fees",
  "下单后生成": "Generated after ordering",
  "下单失败：": "Failed to place order: ",
  "下单日期：": "Order date: ",
  "下单时间：": "Order placed: ",
  "下浮 6%": "6% discount",
  "业务员管理": "Sales reps",
  "丝印版费（": "Screen print plate fee (",
  "伞型与伞面": "Umbrella type & canopy",
  "伞型基础价": "Base price",
  "伞头与伞把": "Handles",
  "伞头形态：": "Handle style: ",
  "伞帽与伞珠": "Top cap & rib tips",
  "伞杆表面：": "Shaft finish: ",
  "伞珠形态：": "Rib tip style: ",
  "例如：杭州": "e.g. Hangzhou",
  "例如：王琳": "e.g. Wang Lin",
  "保存失败：": "Save failed: ",
  "修改这张单": "Edit this order",
  "停用失败：": "Disable failed: ",
  "元 / 色": "per color",
  "全自动开收": "Full auto",
  "全部业务员": "All sales reps",
  "内藏式短柄": "Telescopic short",
  "出具日期：": "Issued on: ",
  "加急打样费": "Rush sampling fee",
  "反光条印刷": "Reflective strip print",
  "只看我名下": "Only mine",
  "定制报价单": "Custom Quotation",
  "密码不正确": "Incorrect password",
  "尚未填写：": "Not yet filled in: ",
  "已标记为「": "Marked as \"",
  "已退出登录": "Signed out",
  "常用客户：": "Frequent customers: ",
  "广告礼品伞": "Promo umbrella",
  "建议补足至": "suggest topping up to",
  "开始接单吧": "start taking orders",
  "开始选配吧": "start configuring",
  "开通业务员": "Create sales rep",
  "归属业务员": "Owning sales rep",
  "当前伞型：": "Current umbrella type: ",
  "我是业务员": "Sales rep",
  "我是管理员": "Admin",
  "我的报价单": "My quotations",
  "报价单出具": "Quotations issued",
  "报价编号：": "Quotation number: ",
  "报价跟单台": "Quote & follow-up desk",
  "摊薄到单支": "Amortized per unit",
  "支基价 ¥": " pcs · base price ¥",
  "改为new": " changed to new",
  "改为won": " changed to won",
  "数码印花 ": "digital print ",
  "更新失败：": "Update failed: ",
  "最近更新：": "Last updated: ",
  "材质需开模": "Requires a new mold",
  "档数量系数": "Quantity factor tiers",
  "欢迎回来，": "Welcome back, ",
  "正在下单…": "Placing order…",
  "正在保存…": "Saving…",
  "正在修改 ": "Editing ",
  "正在读取…": "Loading…",
  "正确的邮箱": "a valid email address",
  "注册新账号": "Create account",
  "热转印版费": "Heat transfer plate fee",
  "玻璃纤维骨": "Fiberglass ribs",
  "生成报价单": "Generate quotation",
  "电镀玫瑰金": "Rose gold plating",
  "的起订量为": " has an MOQ of",
  "管理员视角": "Administrator view",
  "管理员账号": "Administrator account",
  "素色涤塔夫": "Solid-color taffeta",
  "认领失败：": "Claim failed: ",
  "认领跟进：": "Claim follow-up: ",
  "设计稿服务": "Design service",
  "请填写工号": "Please enter your staff ID",
  "请求体过大": "Request body too large",
  "请输入密码": "Please enter your password",
  "货款合计（": "Goods amount (",
  "配件与包装": "Accessories & packaging",
  "重置失败：": "Reset failed: ",
  "（小批量）": " (small batch)",
  "（已停用）": " (disabled)",
  "（按色数）": " (by color count)",
  "（管理员）": " (administrator)",
  "，起订量 ": ", minimum order quantity ",
  " 个颜色": " colors",
  " 已更新": " is now updated",
  " 条记录": " records",
  " 色 ×": " colors ×",
  "0.00": "0.00",
  "1 色）": "1 color)",
  "10 骨": "10 ribs",
  "12 骨": "12 ribs",
  "16 骨": "16 ribs",
  "2 色）": "2 colors)",
  "3 色）": "3 colors)",
  "4 色）": "4 colors)",
  "5 色）": "5 colors)",
  "6 色）": "6 colors)",
  "」不支持": "\" doesn't support ",
  "」仅支持": "\" only supports ",
  "」可选：": "\" options: ",
  "」起订量": "\" MOQ ",
  "一键开收": "One-touch",
  "下单日期": "Order date",
  "下单时间": "Ordered at",
  "不加标签": "No label",
  "不锈钢杆": "Stainless steel shaft",
  "不锈钢骨": "Stainless steel ribs",
  "业务员 ": "Sales rep ",
  "业务员：": "Sales rep: ",
  "丝印内标": "Printed inner label",
  "交付城市": "Delivery city",
  "份报价单": " quotations",
  "伞头形态": "Handle shape",
  "伞杆材质": "Shaft material",
  "伞珠形态": "Tip shape",
  "伞骨材质": "Rib material",
  "保存修改": "Save changes",
  "全部状态": "All statuses",
  "全部订单": "All orders",
  "关于印刷": "Printing",
  "初始密码": "Initial password",
  "加急生产": "Rush production",
  "加急系数": "Rush factor",
  "印刷工艺": "Printing method",
  "印色数量": "Print colors",
  "双色包胶": "Dual-color overmold",
  "名下订单": "Orders",
  "品牌标签": "Brand label",
  "基价 ¥": "Base price ¥",
  "定制须知": "Customization notes",
  "客户名称": "Customer name",
  "客户自助": "Customer self-service",
  "局部特写": "Close-up",
  "已保存 ": "Saved ",
  "已停用 ": "Disabled ",
  "已导出 ": "Exported ",
  "已带入「": "Imported the past information of \"",
  "已开通 ": "Enabled ",
  "常规强度": "Standard strength",
  "建议单价": "Suggested unit price",
  "开收机构": "Opening mechanism",
  "开模费（": "mold fee (",
  "开通时间": "Created at",
  "我是客户": "Customer",
  "手动开收": "Manual",
  "报价人：": "Quoted by: ",
  "报价编号": "Quotation number",
  "收伞扎带": "Closure strap",
  "数码印花": "Digital print",
  "数量系数": "Quantity factor",
  "整体效果": "Overall look",
  "期望交期": "Requested lead time",
  "材质详情": "Material details",
  "查看详情": "View details",
  "注册中…": "Creating account…",
  "满版印花": "Full-bleed print",
  "点击登录": "Click to sign in",
  "烫金版费": "Foil plate fee",
  "热转印 ": "heat transfer ",
  "状态改为": "Status changed to ",
  "生成时间": "Created at",
  "用途备注": "Usage notes",
  "电镀枪色": "Gunmetal plating",
  "电镀金色": "Gold plating",
  "电镀银色": "Silver plating",
  "电镀黑钛": "Black titanium plating",
  "登录中…": "Signing in…",
  "登录失败": "Sign-in failed",
  "皮革包覆": "Leather wrap",
  "确定下单": "Place order",
  "碳纤维骨": "Carbon fiber ribs",
  "磨砂喷涂": "Frosted spray",
  "累计金额": "Total amount",
  "继续调整": "Keep editing",
  "联系方式": "Contact",
  "联系电话": "Phone",
  "表面处理": "Finish",
  "认领跟进": "claim follow-up",
  "设计稿费": "Design fee",
  "请先填写": "Please fill in ",
  "账户信息": "Account details",
  "货款小计": "Goods subtotal",
  "跟进状态": "Follow-up status",
  "轻、抗弯": "Light and bend-resistant",
  "轻量防锈": "Lightweight and rust-proof",
  "选用此项": "Select this option",
  "通用标准": "Standard all-purpose",
  "配置合计": "Configuration total",
  "配置摘要": "Configuration",
  "采购数量": "Order quantity",
  "重置密码": "Reset password",
  "铝合金杆": "Aluminum alloy shaft",
  "铝合金骨": "Aluminum alloy ribs",
  "附加服务": "Add-on services",
  "需要打样": "Pre-production sample",
  "需要设计": "Design service",
  "预估交期": "Estimated lead time",
  "首件打样": "First-article sampling",
  "高尔夫伞": "Golf umbrella",
  "黑漆钢骨": "Black-painted steel ribs",
  "（含税）": " (tax incl.)",
  "（工号 ": " (staff ID ",
  "，起订量": ", MOQ ",
  "；当前 ": "; current ",
  " × ": " × ",
  " 支。": " pcs.",
  " 色）": " colors)",
  "/ 支": "/ pc",
  "1 色": "1 color",
  "2 色": "2 colors",
  "3 色": "3 colors",
  "4 色": "4 colors",
  "5 色": "5 colors",
  "6 色": "6 colors",
  "6 骨": "6 ribs",
  "8 骨": "8 ribs",
  "T 型": "T-shape",
  "三折伞": "Three-fold umbrella",
  "不印刷": "No printing",
  "业务员": "Sales rep",
  "丝印 ": "Screen print ",
  "两折伞": "Two-fold umbrella",
  "个颜色": " colors",
  "五折伞": "Five-fold umbrella",
  "亚克力": "Acrylic",
  "交期 ": "Lead time ",
  "仅外箱": "Carton only",
  "伞珠 ": "Rib tip ",
  "伞面布": "Canopy fabric",
  "低于「": "Below \"",
  "停用「": "Disable \"",
  "元/支": " CNY/pcs",
  "全自动": "Full auto",
  "包装：": "Packaging: ",
  "印刷面": "Print side",
  "客户 ": "Customer ",
  "客户：": "Customer: ",
  "小批量": "small batch",
  "工号 ": "Staff ID ",
  "已丢单": "Lost",
  "已保存": "Saved",
  "已成单": "Won",
  "已报价": "Quoted",
  "广告伞": "Promo",
  "待跟进": "New",
  "手提袋": "Tote bag",
  "扎带：": "Strap: ",
  "打样费": "Sampling fee",
  "按色数": "by color count",
  "支起订": " pcs MOQ",
  "改了 ": "changed ",
  "改过 ": "Edited ",
  "数量：": "Quantity: ",
  "日期：": "Date: ",
  "时，按": "\" MOQ, ",
  "木质杆": "Wood shaft",
  "木质珠": "Wood tip",
  "未登录": "Not signed in",
  "松紧带": "Elastic band",
  "标准价": "Standard price",
  "标签：": "Label: ",
  "梅花伞": "Plum Umbrella",
  "版费（": "plate fee (",
  "电话：": "Phone: ",
  "直杆伞": "Straight umbrella",
  "直筒帽": "Straight cap",
  "硬纸筒": "Hard tube",
  "磁吸扣": "Magnetic clip",
  "示意图": "Illustration",
  "竹木骨": "Bamboo/wood ribs",
  "等了 ": "Waited ",
  "管理员": "Administrator",
  "纤维杆": "Fiber shaft",
  "纱卡布": "Twill fabric",
  "织唛标": "Woven label",
  "联系人": "Contact person",
  "自动开": "Auto open",
  "色 ×": " colors × ",
  "葫芦珠": "Gourd",
  "说明：": "Notes: ",
  "账号 ": "Account ",
  "起订 ": "MOQ ",
  "起订量": "MOQ",
  "跟进中": "In progress",
  "配置：": "Configuration: ",
  "铝合金": "Aluminum alloy",
  "高尔夫": "Golf",
  "魔术贴": "Hook-and-loop",
  "（空）": "(empty)",
  "；当前": "; current ",
  " 份": " ",
  " 天": " days",
  " 层": " layers",
  " 张": " ",
  " 支": " pcs",
  " 次": " times",
  " 色": " colors",
  " 项": " items",
  " 骨": " ribs",
  "/色": "/color",
  "」：": "\": ",
  "三折": "Three-fold",
  "下单": "Place order",
  "丝印": "Screen print",
  "两折": "Two-fold",
  "五折": "Five-fold",
  "交期": "Lead time",
  "交货": "Delivery",
  "以上": "and above",
  "以下": "and below",
  "伞型": "Umbrella type",
  "伞头": "Handle",
  "伞杆": "Shaft",
  "伞珠": "Rib tips",
  "伞面": "Canopy",
  "伞骨": "Ribs",
  "修改": "Edit",
  "倒推": "work back",
  "停用": "Disable",
  "全部": "All",
  "关闭": "Close",
  "加价": "surcharge",
  "加急": "Rush",
  "包装": "Packaging",
  "单价": "Unit price",
  "单支": "per piece",
  "单面": "Single-sided",
  "印刷": "Printing",
  "双面": "Double-sided",
  "取消": "Cancel",
  "合计": "Total",
  "圆珠": "Round",
  "城市": "City",
  "基价": "Base price",
  "备注": "Notes",
  "复制": "Copy",
  "姓名": "Name",
  "客户": "Customer",
  "密码": "Password",
  "小计": "Subtotal",
  "工号": "Staff ID",
  "工期": "Lead time",
  "开收": "Open/close",
  "弯柄": "Bent",
  "当前": "current",
  "形态": "Shape",
  "微信": "WeChat",
  "必选": "Required",
  "总价": "Total",
  "总计": "Total",
  "手机": "Mobile",
  "扎带": "Strap",
  "打开": "Open",
  "打样": "Sample",
  "按扣": "Snap",
  "支。": "pcs.",
  "支）": "pcs)",
  "支，": "pcs, ",
  "支；": " pcs; ",
  "收起": "Collapse",
  "改为": " changed to ",
  "数量": "Quantity",
  "方珠": "Square",
  "木质": "Wood",
  "机构": "Mechanism",
  "材质": "Material",
  "查看": "View",
  "标签": "Label",
  "标配": "Standard",
  "橡胶": "Rubber",
  "每支": "per piece",
  "烫标": "Foil label",
  "状态": "Status",
  "由 ": "by ",
  "电话": "Phone",
  "登录": "Sign in",
  "皮套": "Leather case",
  "皮扣": "Leather loop",
  "皮标": "Leather label",
  "直杆": "Straight",
  "直柄": "Straight",
  "礼盒": "Gift box",
  "称呼": "Name",
  "竹杆": "Bamboo shaft",
  "系数": "factor",
  "给「": "Set a new password for \"",
  "网袋": "Mesh bag",
  "色数": "color count",
  "色）": " colors)",
  "藤编": "Rattan",
  "规格": "Specs",
  "订单": "order",
  "认领": "Claim",
  "说明": "Description",
  "起订": "MOQ",
  "跟进": "Follow-up",
  "退出": "Sign out",
  "选填": "Optional",
  "通用": "All-purpose",
  "邮箱": "Email",
  "配置": "Configuration",
  "重置": "Reset",
  "钢杆": "Steel shaft",
  "钢骨": "Steel ribs",
  "项目": "Item",
  "骨数": "Rib count",
  "骨架": "Frame",
  "，「": "\", \"",
  "%": "%",
  "*": "*",
  "¥": "¥",
  "·": "·",
  "×": "×",
  "—": "—",
  "…": "…",
  "、": ", ",
  "。": ". ",
  "「": "\"",
  "」": "\"",
  "个": " ",
  "件": " items",
  "元": " CNY",
  "共": "Total ",
  "天": "days",
  "已": "",
  "折": "-fold",
  "支": "pcs",
  "无": "None",
  "有": "Yes",
  "条": " records",
  "次": " times",
  "步": "Step ",
  "种": " types",
  "第": "",
  "起": "and up",
  "项": " items",
  "骨": " ribs",
  "％": "%",
  "（": " (",
  "）": ")",
  "＋": "+",
  "，": ", ",
  "－": "-",
  "／": "/",
  "：": ": ",
  "；": "; ",
  "＜": "<",
  "＝": "=",
  "＞": ">",
  "～": "-"
});
;
/* ==== i18n.js ==== */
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
;
/* ==== pricing.js ==== */
/* ==========================================================================
 * 梅花伞 · 定制报价引擎 (pricing.js)
 * --------------------------------------------------------------------------
 * 纯逻辑文件，不依赖 DOM，可在浏览器 / Node 中运行。
 * 对外暴露：window.UmbrellaPricing = { CATALOG, DEFAULTS, quote, reason, money }
 *
 * 价格口径：均为「元/支」的工厂出厂参考价，含常规工艺，不含税与运费。
 * 修改价格只需改本文件的 CATALOG，页面会自动跟随。
 * ========================================================================== */
(function (global) {
  'use strict';

  /* ------------------------------------------------------------------ 伞型 */
  var TYPES = [
    {
      id: 'fold3', name: '三折伞', short: '三折', base: 26, moq: 300, folding: true,
      desc: '最主流的商务 / 礼品定制伞型，折叠后约 28cm',
      allowOpen: ['manual', 'auto', 'oneKey']
    },
    {
      id: 'fold5', name: '五折伞', short: '五折', base: 23, moq: 500, folding: true,
      desc: '收纳后仅约 18cm，口袋伞，工艺受限较多',
      allowOpen: ['manual'],
      allowFabric: ['poly190', 'poly210', 'pongee', 'nylon', 'poe', 'tassel'],
      allowRibs: ['6', '8'],
      allowHandle: ['eva', 'abs', 'rubber', 'tpr']
    },
    {
      id: 'fold2', name: '两折伞', short: '两折', base: 28, moq: 300, folding: true,
      desc: '伞面更完整、印刷面积大，适合品牌大图',
      allowOpen: ['manual', 'auto', 'oneKey']
    },
    {
      id: 'straight', name: '直杆伞', short: '直杆', base: 32, moq: 200, folding: false,
      desc: '长柄经典款，可做弯钩手柄与木质配件',
      allowOpen: ['manual', 'auto']
    },
    {
      id: 'golf', name: '高尔夫伞', short: '高尔夫', base: 62, moq: 100, folding: false,
      desc: '伞面大、双层防风，商务礼赠高档款',
      allowOpen: ['manual', 'auto'],
      allowRibs: ['8', '10', '12', '16'],
      allowFabric: ['pongee', 'oxford', 'nylon', 'poly190']
    },
    {
      id: 'auto', name: '全自动开收伞', short: '全自动', base: 46, moq: 300, folding: true,
      desc: '一键开收，机构成本高，伞型与配件选择受限',
      allowOpen: ['autoClose']
    },
    {
      id: 'ad', name: '广告礼品伞', short: '广告伞', base: 17, moq: 1000, folding: true,
      desc: '低成本促销款，只保留基础配置以压低单价',
      allowOpen: ['manual'],
      allowRibs: ['6', '8'],
      allowFabric: ['poly190', 'tc'],
      allowHandle: ['eva', 'abs'],
      allowTip: ['plastic']
    }
  ];

  /* --------------------------------------------------------------- 伞面布 */
  var FABRICS = [
    {
      id: 'poly190', name: '190T 涤纶', sw: '#2f3d52', d: 0,
      spec: '110g/m² · 黑胶/银胶可选 · UPF50+',
      note: '性价比最高，广告伞与常规礼品伞首选',
      print: ['silk', 'transfer', 'digital', 'full', 'reflective']
    },
    {
      id: 'poly210', name: '210T 涤纶（加密）', sw: '#3c4d63', d: 2,
      spec: '125g/m² · 手感细腻 · UPF50+',
      note: '布面更密实，丝印边缘更清晰',
      print: ['silk', 'transfer', 'digital', 'full', 'gold', 'reflective']
    },
    {
      id: 'pongee', name: '210T 碰击布', sw: '#5a6f5c', d: 4,
      spec: '140g/m² · 哑光高级感 · 防水 4 级',
      note: '中高端定制主力，色彩饱和度高',
      print: ['silk', 'transfer', 'digital', 'full', 'gold', 'reflective']
    },
    {
      id: 'oxford', name: '210D 牛津布', sw: '#6b5a44', d: 7,
      spec: '180g/m² · 加厚耐磨 · 防水 4-5 级',
      note: '高尔夫伞 / 户外广告伞常用',
      print: ['silk', 'transfer', 'digital', 'full', 'reflective']
    },
    {
      id: 'nylon', name: '尼龙防泼水布', sw: '#44506b', d: 6,
      spec: '150g/m² · Teflon 防泼水 · 轻量',
      note: '柔软、易收纳，五折伞常配',
      print: ['silk', 'transfer', 'digital', 'gold']
    },
    {
      id: 'tc', name: 'TC 混纺布', sw: '#7a6f63', d: -2,
      spec: '130g/m² · 涤棉混纺 · 手感厚',
      note: '成本低，适合单色丝印',
      print: ['silk', 'transfer']
    },
    {
      id: 'sakha', name: '纱卡布', sw: '#7d6852', d: 3,
      spec: '160g/m² · 斜纹肌理 · 复古质感',
      note: '适合做亚麻感 / 日系风格',
      print: ['silk', 'digital', 'gold']
    },
    {
      id: 'poe', name: '透明 POE / PVC', sw: '#cfe6ee', d: 4, translucent: true,
      spec: '0.12mm · 全透明 · 观感清爽',
      note: '只能 1-2 色丝印或数码，不能满版与烫金',
      print: ['silk', 'digital']
    },
    {
      id: 'tassel', name: '素色涤塔夫', sw: '#8f8a99', d: -1,
      spec: '115g/m² · 内衬常用 · 轻',
      note: '多用于内衬或超低价方案',
      print: ['silk']
    }
  ];

  /* --------------------------------------------------------------- 印刷工艺 */
  var PRINTS = [
    { id: 'none', name: '不印刷', d: 0, perColor: false, note: '纯色伞面，最省成本' },
    { id: 'silk', name: '丝印（按色数）', d: 0, perColor: 3.2, note: '每色 3.2 元，版费 80 元/色' },
    { id: 'transfer', name: '热转印（全彩）', d: 9, perColor: false, note: '可做渐变、照片，版费 320 元' },
    { id: 'digital', name: '数码印花', d: 13, perColor: false, note: '小批量友好，无色数限制' },
    { id: 'full', name: '满版印花', d: 17, perColor: false, note: '整面铺满花纹，需浅色/白底布' },
    { id: 'gold', name: '烫金 / 烫银', d: 11, perColor: false, note: '金属质感，深色布效果最佳' },
    { id: 'reflective', name: '反光条印刷', d: 15, perColor: false, note: '夜间识别，安全类礼品常用' }
  ];

  /* ------------------------------------------------------------- 伞骨 / 骨数 */
  var RIBS = [
    { id: 'steel', name: '钢骨', d: 0, spec: '强度高、成本低，需注意防锈' },
    { id: 'black', name: '黑漆钢骨', d: -0.5, spec: '电泳黑漆，观感统一' },
    { id: 'alu', name: '铝合金骨', d: 2, spec: '轻，抗风一般' },
    { id: 'fiber', name: '玻璃纤维骨', d: 3.5, spec: '韧性强、抗风好，中高端标配' },
    { id: 'cf', name: '碳纤维骨', d: 22, spec: '极轻、抗风最佳，高端款' },
    { id: 'sst', name: '不锈钢骨', d: 6, spec: '防锈耐用，偏重' },
    { id: 'bamboo', name: '竹木骨', d: 12, spec: '复古手工感，直杆伞专用' }
  ];

  var RIBCOUNTS = [
    { id: '6', name: '6 骨', d: -1.5, note: '轻便，抗风较弱' },
    { id: '8', name: '8 骨', d: 0, note: '通用标准' },
    { id: '10', name: '10 骨', d: 2, note: '更圆、更抗风' },
    { id: '12', name: '12 骨', d: 4, note: '高尔夫 / 大伞面常用' },
    { id: '16', name: '16 骨', d: 8, note: '加强防风，成本高' }
  ];

  /* ------------------------------------------------------------------ 伞杆 */
  var SHAFTS = [
    { id: 'steel', name: '钢杆', d: 0, spec: '常规强度' },
    { id: 'alu', name: '铝合金杆', d: 2, spec: '轻量防锈' },
    { id: 'sst', name: '不锈钢杆', d: 5, spec: '耐用，雨后不生锈' },
    { id: 'fiber', name: '纤维杆', d: 8, spec: '轻、抗弯' },
    { id: 'wood', name: '木质杆', d: 10, rigidOnly: true, spec: '直杆伞专用，不可做自动' },
    { id: 'bamboo', name: '竹杆', d: 9, rigidOnly: true, spec: '直杆伞专用，天然纹理' }
  ];

  var FINISHES = [
    { id: 'raw', name: '本色 / 原色', d: 0, sw: '#b9c1cc', rigidOnly: false },
    { id: 'paint', name: '喷涂（哑光）', d: 1, sw: '#3a3f47' },
    { id: 'sand', name: '磨砂喷涂', d: 1.4, sw: '#6c7078' },
    { id: 'gold', name: '电镀金色', d: 2, sw: '#c9a24a' },
    { id: 'silver', name: '电镀银色', d: 2, sw: '#c3c8cf' },
    { id: 'gun', name: '电镀枪色', d: 2.2, sw: '#4a4e55' },
    { id: 'rose', name: '电镀玫瑰金', d: 2.6, sw: '#c08a76' },
    { id: 'blackti', name: '电镀黑钛', d: 2.8, sw: '#24262b' }
  ];

  /* --------------------------------------------------------------- 伞头伞把 */
  var HANDLES = [
    { id: 'eva', name: 'EVA 泡棉', d: 0, sw: '#2b2b2e', note: '轻、防滑，最常用' },
    { id: 'abs', name: 'ABS 塑料', d: 0.5, sw: '#e8e2d8', note: '可电镀 / 喷漆，造型自由' },
    { id: 'rubber', name: '橡胶', d: 1.2, sw: '#3a3a3a', note: '握感软，耐磨' },
    { id: 'tpr', name: 'TPR 软胶', d: 1.8, sw: '#4b4b52', note: '双色包胶' },
    { id: 'alu', name: '铝合金', d: 4, sw: '#a8b0ba', note: '金属质感，可阳极氧化' },
    { id: 'wood', name: '木质', d: 6, sw: '#8a5f3a', note: '枫木 / 橡胶木，可激光刻字' },
    { id: 'leather', name: '皮革包覆', d: 9, sw: '#5c3a2e', note: '商务高档，需开模' },
    { id: 'rattan', name: '藤编', d: 12, sw: '#b59463', note: '手工感强，起订量高' },
    { id: 'acrylic', name: '亚克力', d: 5, sw: '#9bc7d8', note: '透明 / 镭射效果，需开模' }
  ];

  var HANDLESHAPES = [
    { id: 'straight', name: '直柄', d: 0, note: '通用' },
    { id: 'hook', name: '弯钩（J 型）', d: 1.2, note: '仅直杆伞可用' },
    { id: 'curve', name: '弯柄', d: 0.8, note: '仅直杆伞可用' },
    { id: 't', name: 'T 型', d: 0.4, note: '折叠 / 直杆通用' },
    { id: 'hidden', name: '内藏式短柄', d: 0.6, foldingOnly: true, note: '仅折叠伞可用' }
  ];

  /* --------------------------------------------------------------- 伞珠伞帽 */
  var TIPS = [
    { id: 'plastic', name: '塑料珠（ABS/PP）', d: 0, sw: '#2a2a2a' },
    { id: 'metal', name: '金属珠（镀色）', d: 2.2, sw: '#bfa35e' },
    { id: 'wood', name: '木质珠', d: 3, sw: '#8a5f3a' },
    { id: 'resin', name: '树脂 / 亚克力', d: 1.6, sw: '#d8b0c0' }
  ];

  var TIPSHAPES = [
    { id: 'round', name: '圆珠', d: 0 },
    { id: 'gourd', name: '葫芦珠', d: 0.6 },
    { id: 'square', name: '方珠', d: 0.4 },
    { id: 'tube', name: '直筒帽', d: 0.2 }
  ];

  /* ------------------------------------------------------------ 开收机构 */
  var OPENINGS = [
    { id: 'manual', name: '手动开收', d: 0, note: '最稳定，成本最低' },
    { id: 'auto', name: '自动开', d: 8, note: '按一下打开，需手动收' },
    { id: 'oneKey', name: '一键开收', d: 7, note: '轻量自动机构' },
    { id: 'autoClose', name: '全自动开收', d: 14, note: '开、收一键完成，机构最重' }
  ];

  /* --------------------------------------------------------- 扎带 / 标签 / 包装 */
  var STRAPS = [
    { id: 'velcro', name: '魔术贴', d: 0 },
    { id: 'snap', name: '按扣', d: 0.5 },
    { id: 'elastic', name: '松紧带', d: 0.3 },
    { id: 'magnet', name: '磁吸扣', d: 1.6 },
    { id: 'leather', name: '皮扣', d: 2.2 }
  ];

  var LABELS = [
    { id: 'none', name: '不加标签', d: 0 },
    { id: 'woven', name: '织唛标', d: 0.9 },
    { id: 'printed', name: '丝印内标', d: 0.5 },
    { id: 'heat', name: '烫标', d: 0.7 },
    { id: 'leather', name: '皮标', d: 2.2 }
  ];

  var PACKS = [
    { id: 'none', name: '仅外箱', d: 0 },
    { id: 'sleeve', name: '同色伞套（布）', d: 1.6 },
    { id: 'mesh', name: '网袋', d: 1 },
    { id: 'pouch', name: '皮套', d: 6.5 },
    { id: 'tube', name: '硬纸筒', d: 3.2 },
    { id: 'gift', name: '礼盒', d: 9 },
    { id: 'bag', name: '手提袋', d: 2.6 }
  ];

  /* --------------------------------------------------------------- 数量阶梯 */
  var TIERS = [
    { min: 0, max: 499, f: 1.18, label: '＜500 支', tip: '小批量加价 18%' },
    { min: 500, max: 999, f: 1.06, label: '500-999 支', tip: '小幅加价 6%' },
    { min: 1000, max: 2999, f: 1, label: '1000-2999 支', tip: '标准价' },
    { min: 3000, max: 9999, f: 0.94, label: '3000-9999 支', tip: '下浮 6%' },
    { min: 10000, max: Infinity, f: 0.88, label: '≥10000 支', tip: '下浮 12%' }
  ];

  /* ------------------------------------------------------------ 一次性费用 */
  var ONETIME = {
    platePerColor: 80,      // 丝印版费 / 色
    plateTransfer: 320,     // 热转印版费
    plateGold: 280,         // 烫金版费
    plateDigital: 0,
    moldHandle: 600,        // 特殊伞头开模
    moldTip: 600,           // 特殊伞珠开模
    design: 300,            // 设计稿
    sample: 220,            // 打样（含寄样）
    sampleRush: 380         // 加急打样
  };

  var SPECIAL_HANDLES = ['leather', 'rattan', 'acrylic'];
  var SPECIAL_TIPS = ['wood', 'metal'];

  /* ===================================================================== */
  /* 工具                                                                  */
  /* ===================================================================== */
  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0];
  }
  function round2(n) { return Math.round(n * 100) / 100; }
  function money(n) {
    return (Math.round(n * 100) / 100).toLocaleString('zh-CN', {
      minimumFractionDigits: 2, maximumFractionDigits: 2
    });
  }

  /* ===================================================================== */
  /* 兼容性规则：返回不可选原因，可选用返回 null                            */
  /* part: fabric | print | ribs | ribcount | shaft | finish | handle       */
  /*       | handleshape | tip | tipshape | opening                         */
  /* ===================================================================== */
  function reason(typeId, part, optId, cfg) {
    var t = byId(TYPES, typeId);

    if (part === 'fabric') {
      if (t.allowFabric && t.allowFabric.indexOf(optId) < 0) return '「' + t.name + '」仅支持基础伞面布';
      return null;
    }

    if (part === 'ribs') {
      if (optId === 'bamboo' && t.folding) return '竹木骨只能配直杆伞';
      return null;
    }

    if (part === 'ribcount') {
      if (t.allowRibs && t.allowRibs.indexOf(optId) < 0) return '「' + t.name + '」仅支持 ' + t.allowRibs.join(' / ') + ' 骨';
      if (optId === '16' && t.folding) return '折叠伞一般不做到 16 骨';
      return null;
    }

    if (part === 'shaft') {
      var s = byId(SHAFTS, optId);
      if (s.rigidOnly && t.folding) return '木质 / 竹质杆无法伸缩，仅直杆伞可选';
      var op = cfg && byId(OPENINGS, cfg.opening);
      if (s.rigidOnly && op && op.id !== 'manual') return '木质 / 竹质杆只支持手动开收';
      return null;
    }

    if (part === 'finish') {
      var f = byId(FINISHES, optId);
      if (f.rigidOnly && t.folding) return '该表面处理仅直杆伞可选';
      return null;
    }

    if (part === 'handle') {
      if (t.allowHandle && t.allowHandle.indexOf(optId) < 0) return '「' + t.name + '」仅可选基础伞头';
      return null;
    }

    if (part === 'handleshape') {
      var hs = byId(HANDLESHAPES, optId);
      if (hs.foldingOnly && !t.folding) return '内藏式短柄仅折叠伞可选';
      if ((optId === 'hook' || optId === 'curve') && t.folding) return '弯钩 / 弯柄手柄只用于直杆伞';
      return null;
    }

    if (part === 'tip') {
      if (t.allowTip && t.allowTip.indexOf(optId) < 0) return '「' + t.name + '」仅可选塑料伞珠';
      return null;
    }

    if (part === 'opening') {
      if (t.allowOpen.indexOf(optId) < 0) {
        var names = t.allowOpen.map(function (o) { return byId(OPENINGS, o).name; }).join(' / ');
        return '「' + t.name + '」只支持：' + names;
      }
      var sh = cfg && byId(SHAFTS, cfg.shaft);
      if (sh && sh.rigidOnly && optId !== 'manual') return '木质 / 竹质杆无自动机构';
      return null;
    }

    if (part === 'print') {
      var fab = byId(FABRICS, (cfg && cfg.fabric) || DEFAULTS.fabric);
      if (fab.print.indexOf(optId) < 0) return '「' + fab.name + '」不适用该工艺';
      return null;
    }

    return null;
  }

  /* ===================================================================== */
  /* 默认配置                                                              */
  /* ===================================================================== */
  var DEFAULTS = {
    type: 'fold3',
    fabric: 'poly210',
    print: 'silk',
    printColors: 1,
    printSides: 1,
    ribs: 'fiber',
    ribcount: '8',
    shaft: 'alu',
    finish: 'paint',
    handle: 'abs',
    handleshape: 'straight',
    tip: 'plastic',
    tipshape: 'round',
    opening: 'manual',
    strap: 'velcro',
    label: 'woven',
    pack: 'sleeve',
    qty: 1000,
    rush: false,
    needDesign: false,
    needSample: true
  };

  /* ===================================================================== */
  /* 核心：报价                                                             */
  /* ===================================================================== */
  function quote(cfg) {
    var c = Object.assign({}, DEFAULTS, cfg || {});
    var t = byId(TYPES, c.type);
    var fab = byId(FABRICS, c.fabric);
    var pr = byId(PRINTS, c.print);
    var rib = byId(RIBS, c.ribs);
    var rc = byId(RIBCOUNTS, c.ribcount);
    var sh = byId(SHAFTS, c.shaft);
    var fin = byId(FINISHES, c.finish);
    var hd = byId(HANDLES, c.handle);
    var hds = byId(HANDLESHAPES, c.handleshape);
    var tip = byId(TIPS, c.tip);
    var tips = byId(TIPSHAPES, c.tipshape);
    var op = byId(OPENINGS, c.opening);
    var st = byId(STRAPS, c.strap);
    var lb = byId(LABELS, c.label);
    var pk = byId(PACKS, c.pack);

    var sides = Number(c.printSides) === 2 ? 1.85 : 1;
    var colors = Math.max(1, Math.min(6, Number(c.printColors) || 1));

    var items = [];
    function add(key, name, sub, amount, extra) {
      items.push({ key: key, name: name, sub: sub || '', amount: round2(amount), extra: extra || '' });
    }

    add('type', t.name, '伞型基础价', t.base);

    add('fabric', fab.name, fab.spec, fab.d);

    // 印刷
    var printCost = 0;
    var printSub = pr.note;
    if (pr.perColor) {
      printCost = pr.perColor * colors * sides;
      printSub = colors + ' 色 × ' + (sides === 1 ? '单面' : '双面');
      if (fab.translucent && colors > 2) printSub += '（透明布建议 ≤2 色）';
    } else {
      printCost = pr.d * sides;
      if (pr.id !== 'none') printSub = pr.name + (sides === 1 ? ' · 单面' : ' · 双面');
    }
    // 深色布热转印需白底打底
    var darkFabric = ['poly190', 'poly210', 'nylon', 'oxford'];
    var darkAdd = (pr.id === 'transfer' || pr.id === 'digital') && darkFabric.indexOf(fab.id) >= 0 ? 1.5 : 0;
    if (darkAdd) printSub += '（深色布需白底打底 +1.5）';
    add('print', pr.name, printSub, printCost + darkAdd);

    add('ribs', rib.name, rib.spec, rib.d);
    add('ribcount', rc.name, rc.note, rc.d);
    add('shaft', sh.name, sh.spec, sh.d);
    add('finish', '伞杆表面：' + fin.name, '', fin.d);
    add('handle', hd.name, hd.note, hd.d);
    add('handleshape', '伞头形态：' + hds.name, hds.note, hds.d);
    add('tip', tip.name, '伞珠 / 伞帽', tip.d);
    add('tipshape', '伞珠形态：' + tips.name, '', tips.d);
    add('opening', op.name, op.note, op.d);
    add('strap', '扎带：' + st.name, '', st.d);
    add('label', '标签：' + lb.name, '', lb.d);
    add('pack', '包装：' + pk.name, '', pk.d);

    var material = 0;
    for (var i = 0; i < items.length; i++) material += items[i].amount;
    material = round2(material);

    // 数量阶梯
    var qty = Math.max(1, Math.round(Number(c.qty) || 1));
    var tier = TIERS[TIERS.length - 1];
    for (var j = 0; j < TIERS.length; j++) {
      if (qty >= TIERS[j].min && qty <= TIERS[j].max) { tier = TIERS[j]; break; }
    }
    var rushF = c.rush ? 1.15 : 1;
    var unit = round2(material * tier.f * rushF);
    var goods = round2(unit * qty);

    // 一次性费用
    var oneTime = [];
    if (pr.id === 'silk') {
      oneTime.push({ name: '丝印版费（' + colors + ' 色）', amount: ONETIME.platePerColor * colors });
    } else if (pr.id === 'transfer') {
      oneTime.push({ name: '热转印版费', amount: ONETIME.plateTransfer });
    } else if (pr.id === 'gold') {
      oneTime.push({ name: '烫金版费', amount: ONETIME.plateGold });
    }
    if (SPECIAL_HANDLES.indexOf(c.handle) >= 0) {
      oneTime.push({ name: '伞头开模费（' + hd.name + '）', amount: ONETIME.moldHandle });
    }
    if (SPECIAL_TIPS.indexOf(c.tip) >= 0) {
      oneTime.push({ name: '伞珠开模费（' + tip.name + '）', amount: ONETIME.moldTip });
    }
    if (c.needSample) {
      oneTime.push({ name: c.rush ? '加急打样费' : '打样费', amount: c.rush ? ONETIME.sampleRush : ONETIME.sample });
    }
    if (c.needDesign) oneTime.push({ name: '设计稿费', amount: ONETIME.design });

    var oneTimeTotal = 0;
    for (var k = 0; k < oneTime.length; k++) oneTimeTotal += oneTime[k].amount;

    var total = round2(goods + oneTimeTotal);

    /* ---------------------------------------------------- 提示 / 校验 */
    var warnings = [];
    if (qty < t.moq) {
      warnings.push({
        level: 'warn',
        text: '低于「' + t.name + '」起订量 ' + t.moq + ' 支，已按小批量系数 ' + tier.f + ' 计价，建议凑单至 ' + t.moq + ' 支。'
      });
    }
    if (pr.id === 'silk' && Number(c.printSides) === 2 && colors >= 3) {
      warnings.push({ level: 'info', text: '双面丝印 ≥3 色时版费较高，可考虑改用热转印进一步降本。' });
    }
    if (pr.id === 'full' && ['poly190', 'tc', 'nylon'].indexOf(fab.id) >= 0) {
      warnings.push({ level: 'warn', text: '满版印花建议改用 210T 碰击布或白底布，深色布上色会发灰。' });
    }
    if (fab.translucent && ['full', 'gold'].indexOf(pr.id) >= 0) {
      warnings.push({ level: 'warn', text: '透明布不支持该印刷工艺，请改选丝印或数码印花。' });
    }
    if (c.rush && qty > 5000) {
      warnings.push({ level: 'warn', text: '5000 支以上加急需分批发货，交期约 20-25 天。' });
    }
    if (op.id === 'autoClose' && !t.folding) {
      warnings.push({ level: 'info', text: '直杆伞做全自动开收属特殊机构，需另行确认样品。' });
    }

    return {
      config: c,
      typeName: t.name,
      material: material,
      tier: tier,
      rushFactor: rushF,
      unit: unit,
      qty: qty,
      goods: goods,
      items: items,
      oneTime: oneTime,
      oneTimeTotal: oneTimeTotal,
      total: total,
      amortized: round2(total / qty),
      warnings: warnings,
      leadTime: c.rush ? '15-20 天' : (qty >= 5000 ? '30-35 天' : '20-25 天')
    };
  }

  var API = {
    CATALOG: {
      TYPES: TYPES, FABRICS: FABRICS, PRINTS: PRINTS, RIBS: RIBS, RIBCOUNTS: RIBCOUNTS,
      SHAFTS: SHAFTS, FINISHES: FINISHES, HANDLES: HANDLES, HANDLESHAPES: HANDLESHAPES,
      TIPS: TIPS, TIPSHAPES: TIPSHAPES, OPENINGS: OPENINGS, STRAPS: STRAPS,
      LABELS: LABELS, PACKS: PACKS, TIERS: TIERS, ONETIME: ONETIME
    },
    DEFAULTS: DEFAULTS,
    quote: quote,
    reason: reason,
    money: money,
    round2: round2,
    byId: byId
  };

  global.UmbrellaPricing = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
;
/* ==== app.js ==== */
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
  var editBackup = null;         // 进入改单前的页面配置，取消时还原
  var editBase = null;           // 这张原单的配置基线：对比、计数、还原都以它为准
  var editReturnView = 'config'; // 取消改单后回到哪个页面（台账 / 全部订单 / 我的报价单）
  var editNavPanel = '';         // 分区导航当前高亮的那一节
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
        var b = el('div', 'opt type-card');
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
        var b = el('div', 'opt fabric-card');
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
        var b = el('div', 'opt');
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
        var b = el('div', 'opt');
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
        var b = el('div', 'opt');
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
        var b = el('div', 'opt');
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
        var b = el('div', 'opt fabric-card');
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
        var b = el('div', 'opt');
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
  function addDetailButton(b, part, it) {
    b.classList.add('has-detail');
    if (b.tagName !== 'BUTTON') {
      b.setAttribute('role', 'button');
      b.setAttribute('tabindex', '0');
    }
    /* 宿主是 <button> 时不能嵌套 <button>，改用 span 承担点击与键盘 */
    var tag = b.tagName === 'BUTTON' ? 'span' : 'button';
    var info = el(tag, 'opt-info', 'i');
    if (tag === 'button') {
      info.type = 'button';
    } else {
      info.setAttribute('role', 'button');
      info.setAttribute('tabindex', '0');
      info.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); info.click(); }
      });
    }
    info.title = '查看详情';
    info.setAttribute('aria-label', '查看详情');
    info.addEventListener('click', function (e) {
      e.stopPropagation();
      openDetail(part, it.id);
    });
    b.appendChild(info);
  }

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
        b.dataset.id = it.id;
        b.addEventListener('click', function (e) {
          if (b.classList.contains('disabled')) { toast(b.dataset.reason || '该组合不可选'); return; }
          state[part.key] = it.id;
          sanitize();
          sync();
        });
        b.addEventListener('keydown', function (e) {
          if (e.target !== b) return;
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); }
        });
        addDetailButton(b, part.key, it);
        host.appendChild(b);
      });
    });

    SEGS.forEach(function (seg) {
      var host = $(seg.host);
      host.innerHTML = '';
      seg.list.forEach(function (it) {
        var b = el(seg.grid ? 'div' : 'button', seg.grid ? 'opt has-detail' : '');
        b.type = 'button';
        b.dataset.id = it.id;
        b.innerHTML = seg.label(it);
        b.addEventListener('click', function () {
          if (b.disabled) return;
          state[seg.key] = it.id;
          sanitize();
          sync();
        });
        if (seg.grid) {
          b.setAttribute('role', 'button');
          b.setAttribute('tabindex', '0');
          b.addEventListener('keydown', function (e) {
            if (e.target !== b) return;
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); }
          });
          var info = el('button', 'opt-info', 'i');
          info.type = 'button';
          info.title = '查看详情';
          info.setAttribute('aria-label', '查看详情');
          info.addEventListener('click', function (e) {
            e.stopPropagation();
            openDetail(seg.key, it.id);
          });
          b.appendChild(info);
        } else {
          addDetailButton(b, seg.key, it);
        }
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
      var b = el('div', 'opt');
      b.type = 'button';
      b.dataset.id = it.id;
      b.innerHTML = '<span class="opt-name">' + it.name + '</span>' + priceTag(it.d);
      b.addEventListener('click', function () { state.pack = it.id; sync(); });
      addDetailButton(b, 'pack', it);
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
    if (editing) {
      /* 改单中：正在改的就是这张单，不能把它丢掉；同步刷新改单对比面板 */
      activeRecord = editing;
      quoteNo = editing.no;
      if (typeof paintEditUI === 'function') paintEditUI();
    } else {
      activeRecord = null;
      quoteNo = '';
    }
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
        if (!b.classList.contains('active')) {
          if (editing && b.dataset.view !== 'config') stopEditing(true);
          setView(b.dataset.view);
        }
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
  /* 材质详情弹层                                                          */
  /* ===================================================================== */
  var DETAIL_META = {
    type: { label: '伞型', list: C.TYPES },
    fabric: { label: '伞面布', list: C.FABRICS },
    print: { label: '印刷工艺', list: C.PRINTS },
    ribs: { label: '伞骨', list: C.RIBS },
    shaft: { label: '伞杆', list: C.SHAFTS },
    handle: { label: '伞头', list: C.HANDLES },
    tip: { label: '伞珠', list: C.TIPS },
    opening: { label: '开收机构', list: C.OPENINGS },
    finish: { label: '表面处理', list: C.FINISHES },
    pack: { label: '包装', list: C.PACKS },
    ribcount: { label: '伞骨数', list: C.RIBCOUNTS },
    handleshape: { label: '伞头形态', list: C.HANDLESHAPES },
    tipshape: { label: '伞珠形态', list: C.TIPSHAPES },
    strap: { label: '伞带', list: C.STRAPS },
    label: { label: '标签', list: C.LABELS }
  };
  var detailCtx = null;

  function detailPriceText(it) {
    if (it.perColor) return '+' + P.money(it.perColor) + ' / 色';
    if (it.d == null) return '';
    if (!it.d) return '标配 · 不加价';
    return (it.d > 0 ? '+' : '−') + P.money(Math.abs(it.d)) + ' 元 / 支';
  }

  function detailRow(k, v, cls) {
    if (v == null || v === '') return '';
    return '<div class="dt-row' + (cls ? ' ' + cls : '') + '"><span class="dt-k">' + esc(k) +
      '</span><span class="dt-v">' + v + '</span></div>';
  }

  /* ---------------------------------------------------------------------
   * 示意图：项目里没有实拍素材，这里按目录参数（颜色 / 骨数 / 形状）现画 SVG。
   * 好处是新增材质不用补图，换语言、换配置也不会失真；
   * 左图看整体，右图是这一项放大后的特写。
   * ------------------------------------------------------------------- */
  var artSeq = 0;
  function artUid(p) { artSeq += 1; return p + artSeq; }
  function pickOne(list, id) { return P.byId(list, id) || list[0]; }
  function r1(v) { return Math.round(v * 10) / 10; }

  var RIB_COLOR = {
    steel: '#9aa3ad', black: '#2f3339', alu: '#c3c8cf', fiber: '#3a3f47',
    cf: '#24262b', sst: '#b9c1cc', bamboo: '#b59463'
  };

  function canopyGeom(n) {
    n = Math.max(6, Math.min(16, n || 8));
    var tips = [];
    for (var i = 0; i <= n; i++) {
      var th = Math.PI - Math.PI * i / n;
      tips.push({ x: 120 + 92 * Math.cos(th), y: 140 + 44 * Math.sin(th) });
    }
    return { tips: tips, n: n };
  }

  function canopyOutline(g) {
    var t = g.tips;
    var d = 'M120 24 Q62 30 ' + r1(t[0].x) + ' ' + r1(t[0].y);
    for (var i = 0; i < t.length - 1; i++) {
      var a = t[i], b = t[i + 1];
      d += ' Q' + r1((a.x + b.x) / 2) + ' ' + r1((a.y + b.y) / 2 + 9) +
        ' ' + r1(b.x) + ' ' + r1(b.y);
    }
    return d + ' Q178 30 120 24 Z';
  }

  /* 印刷工艺的叠加纹理：图案 / 渐变都行，统一用 url(#id) 引用 */
  function printDef(printId, pid) {
    if (printId === 'none') return '';
    if (printId === 'silk') {
      return '<pattern id="' + pid + '" width="30" height="30" patternUnits="userSpaceOnUse">' +
        '<circle cx="8" cy="9" r="3.6" fill="#fff" fill-opacity=".8"/>' +
        '<rect x="16" y="15" width="8" height="8" rx="1.4" fill="#fff" fill-opacity=".55"/>' +
        '</pattern>';
    }
    if (printId === 'transfer') {
      return '<linearGradient id="' + pid + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#f7b3a4"/><stop offset="45%" stop-color="#8fc4e8"/>' +
        '<stop offset="100%" stop-color="#b7e4c7"/></linearGradient>';
    }
    if (printId === 'digital') {
      return '<pattern id="' + pid + '" width="9" height="9" patternUnits="userSpaceOnUse">' +
        '<circle cx="2.5" cy="2.5" r="1.5" fill="#fff" fill-opacity=".75"/>' +
        '<circle cx="6.5" cy="6.5" r="1.5" fill="#fff" fill-opacity=".45"/></pattern>';
    }
    if (printId === 'full') {
      return '<pattern id="' + pid + '" width="22" height="22" patternUnits="userSpaceOnUse">' +
        '<circle cx="6" cy="6" r="4" fill="#fff" fill-opacity=".62"/>' +
        '<circle cx="16" cy="16" r="4" fill="#fff" fill-opacity=".4"/>' +
        '<circle cx="17" cy="5" r="2" fill="#fff" fill-opacity=".5"/></pattern>';
    }
    if (printId === 'gold') {
      return '<linearGradient id="' + pid + '" x1="0" y1="0" x2="1" y2="0.6">' +
        '<stop offset="0%" stop-color="#fbf1d2"/><stop offset="40%" stop-color="#c9a24a"/>' +
        '<stop offset="70%" stop-color="#8a6520"/><stop offset="100%" stop-color="#e8d29a"/></linearGradient>';
    }
    /* reflective */
    return '<linearGradient id="' + pid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#ffffff" stop-opacity=".15"/>' +
      '<stop offset="42%" stop-color="#e8f2ff" stop-opacity=".95"/>' +
      '<stop offset="58%" stop-color="#c8d8e8" stop-opacity=".5"/>' +
      '<stop offset="100%" stop-color="#ffffff" stop-opacity=".15"/></linearGradient>';
  }

  var ART_FOCUS = {
    type: [120, 128, 76], fabric: [120, 116, 66], print: [120, 116, 66],
    ribs: [120, 120, 70], ribcount: [120, 120, 70], shaft: [120, 198, 26],
    finish: [120, 198, 26], handle: [116, 238, 30], handleshape: [116, 238, 30],
    tip: [120, 22, 20], tipshape: [120, 22, 20], opening: [120, 172, 24],
    pack: [120, 250, 34], strap: [120, 150, 42], label: [120, 150, 42]
  };

  function handleArt(hs, color) {
    var c = color || '#2b2b2e';
    if (hs === 'hook') {
      return '<path d="M120 228 v12 c0 16 -11 23 -23 19" fill="none" stroke="' + c +
        '" stroke-width="9" stroke-linecap="round"/>';
    }
    if (hs === 'curve') {
      return '<path d="M120 228 v10 c0 12 -8 17 -17 15" fill="none" stroke="' + c +
        '" stroke-width="8.5" stroke-linecap="round"/>';
    }
    if (hs === 't') {
      return '<rect x="102" y="226" width="36" height="9" rx="4.5" fill="' + c + '"/>' +
        '<rect x="116.5" y="222" width="7" height="8" fill="' + c + '"/>';
    }
    if (hs === 'hidden') {
      return '<rect x="115" y="226" width="10" height="14" rx="5" fill="' + c + '"/>';
    }
    return '<rect x="114" y="226" width="12" height="26" rx="6" fill="' + c + '"/>';
  }

  /* 特写画框里的手柄：200×170 坐标系，杆身自上而下接手柄 */
  function handleZoomArt(hs, color) {
    var c = color || '#2b2b2e';
    var shaft = '<rect x="92" y="8" width="16" height="76" rx="8" fill="#c3c8cf"/>' +
      '<rect x="97" y="8" width="6" height="76" fill="#fff" opacity=".45"/>';
    var g = '';
    if (hs === 'hook') {
      g = '<path d="M100 78 v16 c0 26 -17 38 -33 30" fill="none" stroke="' + c +
        '" stroke-width="14" stroke-linecap="round"/>';
    } else if (hs === 'curve') {
      g = '<path d="M100 78 v14 c0 20 -13 28 -26 24" fill="none" stroke="' + c +
        '" stroke-width="13" stroke-linecap="round"/>';
    } else if (hs === 't') {
      g = '<rect x="74" y="76" width="52" height="13" rx="6.5" fill="' + c + '"/>' +
        '<rect x="93" y="70" width="14" height="10" fill="' + c + '"/>';
    } else if (hs === 'hidden') {
      g = '<rect x="92" y="76" width="16" height="24" rx="8" fill="' + c + '"/>';
    } else {
      g = '<rect x="90" y="76" width="20" height="62" rx="10" fill="' + c + '"/>' +
        '<rect x="96" y="84" width="5" height="46" rx="2.5" fill="#fff" opacity=".18"/>';
    }
    return shaft + g;
  }

  function tipArt(ts, color) {
    var c = color || '#2a2a2a';
    if (ts === 'gourd') {
      return '<circle cx="120" cy="13" r="3.2" fill="' + c + '"/>' +
        '<circle cx="120" cy="21" r="4.8" fill="' + c + '"/>';
    }
    if (ts === 'square') {
      return '<rect x="115.4" y="12" width="9.2" height="9.2" rx="1.2" fill="' + c + '"/>';
    }
    if (ts === 'tube') {
      return '<rect x="115.6" y="6" width="8.8" height="16" rx="2.4" fill="' + c + '"/>';
    }
    return '<circle cx="120" cy="17" r="4.8" fill="' + c + '"/>';
  }

  function umbrellaSvg(cfg, partKey) {
    var fab = pickOne(C.FABRICS, cfg.fabric);
    var rib = pickOne(C.RIBS, cfg.ribs);
    var fin = pickOne(C.FINISHES, cfg.finish);
    var hd = pickOne(C.HANDLES, cfg.handle);
    var hs = pickOne(C.HANDLESHAPES, cfg.handleshape);
    var tp = pickOne(C.TIPS, cfg.tip);
    var ts = pickOne(C.TIPSHAPES, cfg.tipshape);
    var pr = pickOne(C.PRINTS, cfg.print);
    var rc = parseInt(cfg.ribcount, 10) || 8;

    var uid = artUid('u');
    var clipId = uid + 'c', texId = uid + 't', prId = uid + 'p';
    var g = canopyGeom(rc);
    var outline = canopyOutline(g);
    var shaftColor = fin.id === 'raw' ? '#b9c1cc' : fin.sw;
    var ribColor = RIB_COLOR[rib.id] || '#8d949e';

    var s = '<svg viewBox="0 0 240 268" class="art-umbrella" role="img">';
    s += '<defs><clipPath id="' + clipId + '"><path d="' + outline + '"/></clipPath>';
    s += '<pattern id="' + texId + '" width="7" height="7" patternUnits="userSpaceOnUse">' +
      '<path d="M0 0H7M0 3.5H7" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/>' +
      '<path d="M0 0V7M3.5 0V7" stroke="#000" stroke-opacity=".09" stroke-width=".8"/>' +
      '</pattern>' + printDef(pr.id, prId) + '</defs>';

    s += '<ellipse cx="120" cy="258" rx="62" ry="7" fill="#000" opacity=".07"/>';

    /* 伞杆：先画，被伞面压住上半段 */
    s += '<rect x="116.4" y="26" width="7.2" height="206" rx="3.6" fill="' + shaftColor + '"/>';
    s += '<rect x="117.6" y="26" width="2.2" height="206" fill="#fff" opacity=".3"/>';

    /* 伞面 */
    s += '<path d="' + outline + '" fill="' + fab.sw + '" fill-opacity="' +
      (fab.translucent ? .5 : 1) + '" stroke="rgba(0,0,0,.28)" stroke-width="1.2"/>';

    var t = g.tips, i;
    for (i = 0; i < t.length - 1; i++) {
      var a = t[i], b = t[i + 1];
      s += '<path d="M120 24 L' + r1(a.x) + ' ' + r1(a.y) + ' Q' +
        r1((a.x + b.x) / 2) + ' ' + r1((a.y + b.y) / 2 + 9) + ' ' +
        r1(b.x) + ' ' + r1(b.y) + ' Z" fill="' + (i % 2 ? '#000' : '#fff') +
        '" opacity="' + (i % 2 ? .13 : .07) + '"/>';
    }
    for (i = 0; i < t.length; i++) {
      s += '<line x1="120" y1="30" x2="' + r1(t[i].x) + '" y2="' + r1(t[i].y) +
        '" stroke="' + ribColor + '" stroke-opacity=".55" stroke-width="1"/>';
    }

    s += '<g clip-path="url(#' + clipId + ')">';
    s += '<rect x="0" y="0" width="240" height="268" fill="url(#' + texId + ')"/>';
    if (pr.id !== 'none' && fab.print.indexOf(pr.id) >= 0) {
      s += '<rect x="0" y="0" width="240" height="268" fill="url(#' + prId + ')" opacity=".8"/>';
    }
    s += '</g>';

    s += tipArt(ts.id, tp.sw);
    s += handleArt(hs.id, hd.sw);

    var f = ART_FOCUS[partKey];
    if (f) {
      s += '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="' + f[2] +
        '" fill="none" stroke="#a52a25" stroke-opacity=".5" stroke-width="1.3" stroke-dasharray="4 5"/>';
    }
    return s + '</svg>';
  }

  /* 特写画框里的伞带：布带 + 不同扣件 */
  function strapZoomArt(sid) {
    var band = '<path d="M26 62 h148 v52 h-148 z" fill="#5a6f5c"/>' +
      '<path d="M26 62 h148 v8 h-148 z" fill="#000" opacity=".18"/>' +
      '<path d="M26 106 h148 v8 h-148 z" fill="#000" opacity=".12"/>' +
      '<path d="M48 62 v52 M152 62 v52" stroke="#fff" stroke-opacity=".18" stroke-dasharray="3 3"/>';
    var hook = '<circle cx="100" cy="88" r="18" fill="none" stroke="#c9c4b8" stroke-width="6"/>';
    if (sid === 'velcro') {
      return band +
        '<rect x="56" y="58" width="46" height="60" rx="5" fill="#4a5c4c"/>' +
        '<path d="M56 70 h46 M56 82 h46 M56 94 h46 M56 106 h46" stroke="#fff" stroke-opacity=".28" stroke-width="1.6"/>' +
        '<rect x="98" y="58" width="46" height="60" rx="5" fill="#6d8070"/>' +
        '<path d="M98 70 h46 M98 82 h46 M98 94 h46 M98 106 h46" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/>';
    }
    if (sid === 'snap') {
      return band +
        '<circle cx="100" cy="88" r="22" fill="#b9b2a4"/>' +
        '<circle cx="100" cy="88" r="22" fill="none" stroke="#8d8677"/>' +
        '<circle cx="100" cy="88" r="12" fill="#d8d2c6"/>' +
        '<circle cx="100" cy="88" r="12" fill="none" stroke="#8d8677" stroke-width="1.3"/>' +
        '<path d="M95 83 l10 10 M105 83 l-10 10" stroke="#8d8677" stroke-width="1.6"/>';
    }
    if (sid === 'elastic') {
      return band +
        '<path d="M60 52 q40 16 80 0 v16 q-40 16 -80 0 z" fill="#6d8070"/>' +
        '<path d="M60 52 q40 16 80 0" fill="none" stroke="#3f4f41" stroke-width="1.8"/>' +
        '<rect x="84" y="46" width="32" height="24" rx="5" fill="#3f4f41"/>';
    }
    if (sid === 'magnet') {
      return band +
        '<rect x="66" y="66" width="30" height="46" rx="4" fill="#c9a24a"/>' +
        '<rect x="104" y="66" width="30" height="46" rx="4" fill="#c9a24a"/>' +
        '<rect x="66" y="66" width="30" height="10" rx="4" fill="#e6cf94"/>' +
        '<rect x="104" y="66" width="30" height="10" rx="4" fill="#e6cf94"/>' +
        '<path d="M96 78 q6 10 0 22" fill="none" stroke="#a52a25" stroke-opacity=".6" stroke-width="1.8" stroke-dasharray="3 3"/>';
    }
    if (sid === 'leather') {
      return band +
        '<path d="M56 58 h88 q10 0 10 10 v26 q0 10 -10 10 h-88 q-10 0 -10 -10 v-26 q0 -10 10 -10 z" fill="#8a5f3a"/>' +
        '<path d="M56 58 h88 q10 0 10 10 v6 h-108 v-6 q0 -10 10 -10 z" fill="#a3744c"/>' +
        '<circle cx="80" cy="92" r="4.2" fill="#f2ead9"/>' +
        '<circle cx="120" cy="92" r="4.2" fill="#f2ead9"/>' +
        '<path d="M88 92 h24" stroke="#f2ead9" stroke-width="2"/>';
    }
    return band + hook;
  }

  /* 特写画框里的标签：不同工艺的标样 */
  function labelZoomArt(lid) {
    var cloth = '<rect x="44" y="46" width="112" height="78" rx="6" fill="#3f4a3f"/>' +
      '<path d="M44 60 h112 M44 74 h112 M44 88 h112 M44 102 h112" stroke="#fff" stroke-opacity=".1"/>' +
      '<path d="M64 46 v78 M88 46 v78 M112 46 v78 M136 46 v78" stroke="#fff" stroke-opacity=".1"/>';
    if (lid === 'none') {
      return cloth +
        '<circle cx="100" cy="85" r="26" fill="none" stroke="#f2ead9" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="4 5"/>' +
        '<path d="M84 85 h32" stroke="#f2ead9" stroke-opacity=".5" stroke-width="1.6"/>';
    }
    if (lid === 'woven') {
      return cloth +
        '<rect x="62" y="66" width="76" height="38" rx="3" fill="#f2ead9"/>' +
        '<rect x="62" y="66" width="76" height="38" rx="3" fill="none" stroke="#c9bda0"/>' +
        '<path d="M70 78 h60 M70 86 h52 M70 94 h44" stroke="#5a4a34" stroke-width="2.6" stroke-linecap="round"/>';
    }
    if (lid === 'printed') {
      return cloth +
        '<rect x="62" y="66" width="76" height="38" rx="3" fill="#fbfaf7"/>' +
        '<rect x="62" y="66" width="76" height="38" rx="3" fill="none" stroke="#d8d2c6"/>' +
        '<path d="M70 78 h58 M70 86 h46 M70 94 h38" stroke="#2f3339" stroke-width="1.8" stroke-linecap="round" stroke-opacity=".8"/>';
    }
    if (lid === 'heat') {
      return cloth +
        '<rect x="62" y="66" width="76" height="38" rx="3" fill="#2f3339"/>' +
        '<path d="M70 78 h60 M70 86 h50 M70 94 h40" stroke="#c9a24a" stroke-width="2.6" stroke-linecap="round"/>';
    }
    if (lid === 'leather') {
      return cloth +
        '<path d="M64 68 h72 q6 0 6 6 v22 q0 6 -6 6 h-72 q-6 0 -6 -6 v-22 q0 -6 6 -6 z" fill="#8a5f3a"/>' +
        '<path d="M64 68 h72 q6 0 6 6 v3 h-84 v-3 q0 -6 6 -6 z" fill="#a3744c"/>' +
        '<path d="M70 88 h60" stroke="#f2ead9" stroke-width="2" stroke-linecap="round" stroke-opacity=".8"/>';
    }
    return cloth;
  }

  /* 特写画框里的包装：按包装类型画不同容器 */
  function packZoomArt(pid) {
    var box = '<rect x="46" y="52" width="108" height="76" rx="6" fill="#e8e2d8" stroke="#c9c4b8"/>' +
      '<rect x="46" y="52" width="108" height="20" rx="6" fill="#d8d0c2"/>' +
      '<rect x="96" y="52" width="8" height="76" fill="#c9c4b8" opacity=".55"/>' +
      '<path d="M46 80 h108" stroke="#c9c4b8"/>';
    var fabric = '#5a6f5c';
    if (pid === 'none') {
      return '<rect x="34" y="58" width="132" height="70" rx="4" fill="#d8c9ae" stroke="#bfae90"/>' +
        '<path d="M34 74 h132 M34 112 h132" stroke="#bfae90"/>' +
        '<path d="M78 58 v70" stroke="#bfae90" stroke-dasharray="4 4"/>';
    }
    if (pid === 'sleeve') {
      return '<path d="M64 40 h72 l6 88 h-84 z" fill="' + fabric + '"/>' +
        '<path d="M64 40 h72 l2 20 h-76 z" fill="#000" opacity=".16"/>' +
        '<path d="M70 108 h60" stroke="#fff" stroke-opacity=".4" stroke-width="1.6"/>' +
        '<path d="M100 40 v88" stroke="#fff" stroke-opacity=".22"/>';
    }
    if (pid === 'mesh') {
      var d = '', i;
      for (i = 0; i < 9; i++) d += '<path d="M' + (58 + i * 11) + ' 42 v86" stroke="#8d949e" stroke-width=".9" stroke-opacity=".8"/>';
      for (i = 0; i < 7; i++) d += '<path d="M56 ' + (46 + i * 13) + ' h90" stroke="#8d949e" stroke-width=".9" stroke-opacity=".8"/>';
      return '<path d="M56 40 h90 l-6 90 h-78 z" fill="#f2f1ec" opacity=".7"/>' + d +
        '<path d="M56 40 h90" stroke="#6b7178" stroke-width="2.6"/>';
    }
    if (pid === 'pouch') {
      return '<path d="M60 38 h80 l8 92 h-96 z" fill="#6b4a34"/>' +
        '<path d="M60 38 h80 l2 16 h-84 z" fill="#000" opacity=".2"/>' +
        '<path d="M74 96 h52" stroke="#c9a06a" stroke-width="2"/>' +
        '<circle cx="100" cy="96" r="5" fill="#c9a06a"/>';
    }
    if (pid === 'tube') {
      return '<rect x="70" y="26" width="60" height="112" rx="8" fill="#e0d6c6" stroke="#c1b39c"/>' +
        '<ellipse cx="100" cy="26" rx="30" ry="9" fill="#efe8dc" stroke="#c1b39c"/>' +
        '<rect x="70" y="52" width="60" height="14" fill="#c1b39c" opacity=".35"/>' +
        '<path d="M100 26 v112" stroke="#c1b39c" stroke-opacity=".5" stroke-dasharray="4 4"/>';
    }
    if (pid === 'bag') {
      return '<path d="M56 52 h88 v78 h-88 z" fill="#efe6d6" stroke="#cbbfa8"/>' +
        '<path d="M78 52 c0 -22 44 -22 44 0" fill="none" stroke="#cbbfa8" stroke-width="3"/>' +
        '<rect x="56" y="52" width="88" height="10" fill="#dccfb8"/>' +
        '<circle cx="100" cy="92" r="14" fill="none" stroke="#a52a25" stroke-opacity=".55" stroke-width="1.6"/>';
    }
    if (pid === 'gift') {
      return '<rect x="48" y="56" width="104" height="72" rx="4" fill="#f0e7d8" stroke="#cbbfa8"/>' +
        '<rect x="96" y="56" width="10" height="72" fill="#a52a25" opacity=".8"/>' +
        '<rect x="48" y="88" width="104" height="10" fill="#a52a25" opacity=".8"/>' +
        '<path d="M100 56 c-16 -14 -34 -4 -22 8" fill="none" stroke="#a52a25" stroke-width="3"/>' +
        '<path d="M104 56 c16 -14 34 -4 22 8" fill="none" stroke="#a52a25" stroke-width="3"/>';
    }
    return box;
  }

  /* 局部特写：200×170 的小画框，按部件换画法 */
  function zoomSvg(partKey, it) {
    var uid = artUid('z');
    var s = '<svg viewBox="0 0 200 170" class="art-zoom" role="img">';
    var body = '';

    if (partKey === 'fabric') {
      var tid = uid + 't';
      body = '<defs><pattern id="' + tid + '" width="7" height="7" patternUnits="userSpaceOnUse">' +
        '<path d="M0 0H7M0 3.5H7" stroke="#fff" stroke-opacity=".24" stroke-width=".9"/>' +
        '<path d="M0 0V7M3.5 0V7" stroke="#000" stroke-opacity=".1" stroke-width=".9"/></pattern></defs>' +
        '<rect x="16" y="14" width="168" height="142" rx="10" fill="' + (it.sw || '#8a8f98') + '"/>' +
        '<rect x="16" y="14" width="168" height="142" rx="10" fill="url(#' + tid + ')"/>' +
        '<path d="M16 44 Q100 26 184 44" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.2"/>' +
        '<path d="M16 104 Q100 88 184 104" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="1.2"/>' +
        '<rect x="24" y="22" width="152" height="126" rx="6" fill="none" stroke="#fff" ' +
        'stroke-opacity=".35" stroke-dasharray="3 4"/>';
    } else if (partKey === 'strap') {
      body = strapZoomArt(it.id);
    } else if (partKey === 'label') {
      body = labelZoomArt(it.id);
    } else if (partKey === 'print') {
      var base = pickOne(C.FABRICS, state.fabric);
      var pid = uid + 'p';
      body = '<defs>' + printDef(it.id, pid) + '</defs>' +
        '<rect x="16" y="14" width="168" height="142" rx="10" fill="' + base.sw + '"/>' +
        (it.id === 'none' ? '' :
          '<rect x="16" y="14" width="168" height="142" rx="10" fill="url(#' + pid + ')" opacity=".9"/>') +
        '<rect x="16" y="14" width="168" height="142" rx="10" fill="none" stroke="rgba(0,0,0,.25)"/>';
    } else if (partKey === 'ribs' || partKey === 'ribcount') {
      var ribColor = RIB_COLOR[it.id] || '#8d949e';
      var n = partKey === 'ribcount' ? (parseInt(it.id, 10) || 8) : 8;
      body = '<circle cx="100" cy="120" r="7" fill="#4a4e55"/>';
      for (var i = 0; i < n; i++) {
        var ang = Math.PI + Math.PI * i / (n - 1);
        var x2 = 100 + 82 * Math.cos(ang), y2 = 120 + 84 * Math.sin(ang);
        body += '<line x1="100" y1="120" x2="' + r1(x2) + '" y2="' + r1(y2) +
          '" stroke="' + ribColor + '" stroke-width="3" stroke-linecap="round"/>';
        body += '<circle cx="' + r1(x2) + '" cy="' + r1(y2) + '" r="2.6" fill="' + ribColor + '"/>';
      }
      body += '<line x1="100" y1="120" x2="100" y2="150" stroke="#b9c1cc" stroke-width="4" stroke-linecap="round"/>';
      if (partKey === 'ribs') {
        body += '<circle cx="100" cy="120" r="13" fill="none" stroke="#a52a25" stroke-opacity=".45" stroke-width="1.3"/>';
      }
    } else if (partKey === 'shaft' || partKey === 'finish') {
      var col = it.sw || '#b9c1cc';
      /* 左侧一段杆件（带高光与镀层反光），右侧一个截面圆示意管壁 */
      body = '<rect x="56" y="16" width="38" height="138" rx="8" fill="' + col + '"/>' +
        '<rect x="62" y="16" width="9" height="138" fill="#fff" opacity=".4"/>' +
        '<rect x="84" y="16" width="6" height="138" fill="#000" opacity=".16"/>' +
        '<ellipse cx="75" cy="16" rx="19" ry="6" fill="' + col + '"/>' +
        '<ellipse cx="75" cy="16" rx="19" ry="6" fill="#fff" opacity=".22"/>' +
        '<ellipse cx="75" cy="154" rx="19" ry="6" fill="#000" opacity=".18"/>' +
        '<circle cx="146" cy="85" r="26" fill="' + col + '"/>' +
        '<circle cx="146" cy="85" r="26" fill="none" stroke="#000" stroke-opacity=".12"/>' +
        '<circle cx="146" cy="85" r="16" fill="#fbfaf7"/>' +
        '<circle cx="146" cy="85" r="16" fill="none" stroke="#000" stroke-opacity=".12"/>' +
        '<path d="M120 85 h52" stroke="#c9c4b8" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<path d="M146 59 v52" stroke="#c9c4b8" stroke-width="1" stroke-dasharray="3 3"/>';
    } else if (partKey === 'handle' || partKey === 'handleshape') {
      var hcol = it.sw || (partKey === 'handleshape' ? pickOne(C.HANDLES, state.handle).sw : '#2b2b2e');
      var hshape = partKey === 'handleshape' ? it.id : state.handleshape;
      body = handleZoomArt(hshape, hcol) +
        '<circle cx="100" cy="112" r="46" fill="none" stroke="#a52a25" stroke-opacity=".35" stroke-width="1.3" stroke-dasharray="4 5"/>';
    } else if (partKey === 'tip' || partKey === 'tipshape') {
      var tcol = it.sw || (partKey === 'tipshape' ? pickOne(C.TIPS, state.tip).sw : '#2a2a2a');
      var tshape = partKey === 'tipshape' ? it.id : state.tipshape;
      /* 杆先画、珠后画：珠压在杆顶端，不会出现杆穿过珠子的错觉 */
      body = '<path d="M100 132 v30" stroke="#c3c8cf" stroke-width="5" stroke-linecap="round"/>' +
        '<g transform="translate(100,86) scale(6) translate(-120,-17)">' + tipArt(tshape, tcol) + '</g>' +
        '<circle cx="100" cy="76" r="42" fill="none" stroke="#a52a25" stroke-opacity=".35" stroke-width="1.3" stroke-dasharray="4 5"/>';
    } else if (partKey === 'opening') {
      body = '<rect x="86" y="8" width="28" height="154" rx="14" fill="#c3c8cf"/>' +
        '<rect x="92" y="8" width="8" height="154" fill="#fff" opacity=".45"/>' +
        '<rect x="60" y="58" width="34" height="20" rx="6" fill="#a52a25"/>' +
        '<rect x="60" y="58" width="34" height="20" rx="6" fill="none" stroke="rgba(0,0,0,.25)"/>' +
        '<path d="M78 96 h30 M78 104 h30 M78 112 h30" stroke="#8d949e" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M76 96 q-6 4 0 8 M76 104 q-6 4 0 8 M76 112 q-6 4 0 8" fill="none" stroke="#8d949e" stroke-width="1.6"/>';
    } else if (partKey === 'type') {
      /* 伞型特写：折叠伞画收拢轮廓 + 收纳长度标注；直杆伞画侧面轮廓 + 伞面直径标注 */
      var tcol2 = pickOne(C.FABRICS, state.fabric).sw;
      var finCol = pickOne(C.FINISHES, state.finish).sw || '#9aa3ad';
      var hdCol = pickOne(C.HANDLES, state.handle).sw || '#2b2b2e';
      var isFold = !!pickOne(C.TYPES, it.id).folding;
      body = isFold
        ? '<rect x="74" y="14" width="28" height="118" rx="14" fill="' + tcol2 + '"/>' +
          '<rect x="80" y="14" width="8" height="118" rx="4" fill="#fff" opacity=".22"/>' +
          '<rect x="70" y="58" width="36" height="10" rx="5" fill="#2f3339" opacity=".45"/>' +
          '<rect x="83" y="132" width="10" height="24" rx="5" fill="' + hdCol + '"/>' +
          '<path d="M126 14 v142" stroke="#c9c4b8" stroke-width="1.3" stroke-dasharray="3 4"/>' +
          '<path d="M121 14 h10 M121 156 h10" stroke="#c9c4b8" stroke-width="1.3"/>'
        : '<path d="M22 92 Q100 30 178 92 Q100 108 22 92 Z" fill="' + tcol2 + '"/>' +
          '<path d="M22 92 Q100 44 178 92" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.4"/>' +
          '<path d="M100 100 v44" stroke="' + finCol + '" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M100 144 c0 13 -16 15 -20 5" fill="none" stroke="' + hdCol + '" stroke-width="6" stroke-linecap="round"/>' +
          '<path d="M18 92 h164" stroke="#c9c4b8" stroke-width="1.3" stroke-dasharray="3 4"/>' +
          '<path d="M18 87 v10 M182 87 v10" stroke="#c9c4b8" stroke-width="1.3"/>';
    } else if (partKey === 'pack') {
      body = packZoomArt(it.id);
    } else {
      body = '<rect x="34" y="30" width="132" height="110" rx="12" fill="' + (it.sw || '#8a8f98') + '"/>' +
        '<rect x="34" y="30" width="132" height="110" rx="12" fill="none" stroke="rgba(0,0,0,.2)"/>';
    }

    s += '<rect x="4" y="4" width="192" height="162" rx="12" fill="#fbfaf7"/>' + body + '</svg>';
    return s;
  }

  function detailFigure(partKey, it) {
    var cfg = {}, k;
    for (k in state) cfg[k] = state[k];
    cfg[partKey] = it.id;
    var meta = DETAIL_META[partKey];
    return '<div class="dt-fig">' +
      '<figure class="dt-tile"><div class="dt-frame">' + umbrellaSvg(cfg, partKey) + '</div>' +
      '<figcaption>整体效果 · 按当前配置渲染</figcaption></figure>' +
      '<figure class="dt-tile"><div class="dt-frame">' + zoomSvg(partKey, it) + '</div>' +
      '<figcaption>局部特写 · ' + esc(meta.label) + '</figcaption></figure>' +
      '</div>';
  }

  function detailHtml(partKey, it) {
    var meta = DETAIL_META[partKey];
    var head = '<div class="dt-head">' +
      (it.sw ? '<span class="swatch-dot dt-sw" style="background:' + it.sw + '"></span>' : '') +
      '<div><div class="dt-name">' + esc(it.name) + '</div>' +
      '<div class="dt-part">' + esc(meta.label) + '</div></div></div>';

    var rows = [];
    var hasPrice = false;
    if (partKey === 'type') {
      rows.push(detailRow('起订量', it.moq + ' 支'));
      rows.push(detailRow('基价', '¥' + P.money(it.base) + ' / 支'));
      rows.push(detailRow('可选开收方式', it.allowOpen.map(function (o) {
        return esc(P.byId(C.OPENINGS, o).name);
      }).join(' / ')));
    } else if (partKey === 'fabric') {
      rows.push(detailRow('规格', esc(it.spec)));
      rows.push(detailRow('适用印刷工艺', it.print.map(function (p) {
        return esc(P.byId(C.PRINTS, p).name);
      }).join('、')));
    } else if (partKey === 'print') {
      if (it.perColor) {
        rows.push(detailRow('加价', '+' + P.money(it.perColor) + ' 元 / 色'));
      } else {
        rows.push(detailRow('加价', detailPriceText(it)));
      }
      hasPrice = true;
    } else if (partKey === 'ribs' || partKey === 'shaft') {
      rows.push(detailRow('规格', esc(it.spec)));
    } else if (partKey === 'opening' || partKey === 'handle' || partKey === 'tip' || partKey === 'pack') {
      /* 文字说明在 desc 里，加价在通用价格行 */
    }
    if (!hasPrice && partKey !== 'type' && detailPriceText(it)) {
      rows.push(detailRow('加价', detailPriceText(it)));
    }

    var desc = '';
    if (it.desc) desc += '<p class="dt-desc">' + esc(it.desc) + '</p>';
    if (it.note) desc += '<p class="dt-desc">' + esc(it.note) + '</p>';

    var rsn = P.reason(state.type, partKey, it.id, state);
    var st = '';
    if (rsn) {
      st = '<div class="dt-warn">当前配置下不可选：' + esc(rsn) + '</div>';
    } else if (state[partKey] === it.id) {
      st = '<div class="dt-ok">当前已选用此项</div>';
    }

    return head + detailFigure(partKey, it) + desc +
      (rows.length ? '<div class="dt-rows">' + rows.join('') + '</div>' : '') + st;
  }

  function openDetail(partKey, optId) {
    var meta = DETAIL_META[partKey];
    if (!meta) return;
    var it = P.byId(meta.list, optId);
    if (!it) return;
    detailCtx = { partKey: partKey, id: it.id };
    $('detailKicker').textContent = '材质详情';
    $('detailBody').innerHTML = detailHtml(partKey, it);
    var pick = $('detailPick');
    var rsn = P.reason(state.type, partKey, it.id, state);
    pick.disabled = !!rsn;
    pick.title = rsn || '';
    pick.textContent = rsn ? '当前配置下不可选' : '选用此项';
    openModal('detailModal');
  }

  function closeDetail() {
    detailCtx = null;
    closeModal('detailModal');
  }

  function refreshDetail() {
    if (detailCtx) openDetail(detailCtx.partKey, detailCtx.id);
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

  /* ===================================================================== */
  /* 改单模式：抬头 / 分区导航 / 对比面板 / 底部编辑坞                      */
  /* ===================================================================== */
  var EDIT_CFG_LABEL = {
    type: '伞型', fabric: '伞面布', print: '印刷工艺', printColors: '印色数量',
    printSides: '印刷面', ribs: '伞骨材质', ribcount: '骨数', shaft: '伞杆',
    finish: '表面处理', handle: '伞头', handleshape: '伞头形态', tip: '伞珠',
    tipshape: '伞珠形态', opening: '开收机构', strap: '收伞扎带',
    label: '品牌标签', pack: '包装', rush: '加急生产', needDesign: '设计稿服务',
    needSample: '首件打样', qty: '采购数量'
  };
  var EDIT_LEAD_LABEL = {
    company: '客户名称', contact: '联系人', phone: '联系电话', im: '微信',
    email: '邮箱', city: '交付城市', due: '期望交期', memo: '用途备注'
  };
  var EDIT_LISTS = {
    type: C.TYPES, fabric: C.FABRICS, print: C.PRINTS, ribs: C.RIBS,
    ribcount: C.RIBCOUNTS, shaft: C.SHAFTS, finish: C.FINISHES,
    handle: C.HANDLES, handleshape: C.HANDLESHAPES, tip: C.TIPS,
    tipshape: C.TIPSHAPES, opening: C.OPENINGS, strap: C.STRAPS,
    label: C.LABELS, pack: C.PACKS
  };
  /* 哪一节对应哪些配置项 —— 导航红点、面板「已改」徽标都靠它 */
  var EDIT_STEP_KEYS = {
    '1': ['type'],
    '2': ['fabric', 'print', 'printColors', 'printSides'],
    '3': ['ribs', 'ribcount'],
    '4': ['shaft', 'finish'],
    '5': ['handle', 'handleshape'],
    '6': ['tip', 'tipshape'],
    '7': ['opening'],
    '8': ['strap', 'label', 'pack'],
    '9': ['qty', 'rush', 'needDesign', 'needSample']
  };

  function snapState() {
    var o = {};
    Object.keys(P.DEFAULTS).forEach(function (k) { o[k] = state[k]; });
    return o;
  }
  function snapLead() {
    return {
      company: lead.company || '', contact: lead.contact || '', phone: lead.phone || '',
      im: lead.im || '', email: lead.email || '', city: lead.city || '',
      due: lead.due || '', memo: lead.memo || ''
    };
  }
  function editStepOf(k) {
    for (var s in EDIT_STEP_KEYS) {
      if (EDIT_STEP_KEYS[s].indexOf(k) >= 0) return s;
    }
    return '9';
  }
  function editVal(key, v) {
    if (key === 'printSides') return Number(v) === 2 ? '双面' : '单面';
    if (key === 'printColors') return Number(v) + ' 色';
    if (key === 'rush' || key === 'needDesign' || key === 'needSample') return v ? '需要' : '不需要';
    if (key === 'qty') return Number(v).toLocaleString(langTag()) + ' 支';
    var list = EDIT_LISTS[key];
    if (list) {
      var it = P.byId(list, v);
      if (it) return it.name;
    }
    return (v == null || v === '') ? '—' : String(v);
  }

  /* 当前配置 / 客户信息 与 原单基线 的差异 */
  function editDiff() {
    if (!editing || !editBase) return [];
    var out = [];
    Object.keys(EDIT_CFG_LABEL).forEach(function (k) {
      var a = editBase.state[k], b = state[k];
      if (String(a == null ? '' : a) === String(b == null ? '' : b)) return;
      out.push({
        key: k, label: EDIT_CFG_LABEL[k], from: editVal(k, a), to: editVal(k, b),
        step: editStepOf(k)
      });
    });
    Object.keys(EDIT_LEAD_LABEL).forEach(function (k) {
      var a = editBase.lead[k] || '', b = lead[k] || '';
      if (a === b) return;
      out.push({ key: 'lead.' + k, label: EDIT_LEAD_LABEL[k], from: a || '—', to: b || '—', step: '10' });
    });
    return out;
  }

  /* 当前身份真正能看到的那些分区（第 10 节分成客户版 / 业务员版） */
  function editPanels() {
    return Array.prototype.filter.call(document.querySelectorAll('.config > section.panel'), function (p) {
      return p.style.display !== 'none' && !p.hidden;
    });
  }
  function editPanelTitle(p) {
    var h = p.querySelector('.panel-head h2');
    if (!h) return '';
    var t = '';
    Array.prototype.forEach.call(h.childNodes, function (n) {
      if (n.nodeType === 3) t += n.textContent;
    });
    return t.trim();
  }
  function editPanelNo(p) {
    var i = p.querySelector('.panel-head h2 i');
    return i ? i.textContent.trim() : (p.dataset.step || '');
  }

  /* 手机端导航条是横滑的：把当前一节滚到可见范围里，不然用户看不出自己在哪里 */
  function revealNavChip(nav, chip) {
    if (!nav || !chip) return;
    if (nav.scrollWidth <= nav.clientWidth + 2) return;
    var left = chip.offsetLeft - 12;
    var right = chip.offsetLeft + chip.offsetWidth + 12;
    if (left < nav.scrollLeft) {
      nav.scrollLeft = left;
    } else if (right > nav.scrollLeft + nav.clientWidth) {
      nav.scrollLeft = right - nav.clientWidth;
    }
  }

  function buildEditNav() {
    var nav = $('editNav');
    if (!nav) return;
    nav.innerHTML = '';
    var seen = {};
    editPanels().forEach(function (p) {
      var step = p.dataset.step || '';
      if (seen[step]) return;
      seen[step] = true;
      var b = el('button', 'edit-nav-chip');
      b.type = 'button';
      b.dataset.step = step;
      b.innerHTML = '<span class="n">' + esc(editPanelNo(p)) + '</span>' +
        '<span>' + esc(editPanelTitle(p)) + '</span><span class="dot"></span>';
      b.addEventListener('click', function () {
        editNavPanel = step;
        paintEditNav(editDiff());
        revealNavChip(nav, b);
        p.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      nav.appendChild(b);
    });
    /* 顶栏和导航条的高度都会随换行变化，把真实高度告诉 CSS，吸顶和滚动定位才不会压住标题 */
    var measureNav = function () {
      var tb = document.querySelector('.topbar');
      if (tb) {
        document.documentElement.style.setProperty('--topbar-h', tb.offsetHeight + 'px');
      }
      if (!nav || nav.hidden) return;
      document.documentElement.style.setProperty('--edit-nav-h', nav.offsetHeight + 'px');
    };
    measureNav();
    if (!window.__editNavResize) {
      window.__editNavResize = true;
      window.addEventListener('resize', function () {
        var n = $('editNav');
        var tb = document.querySelector('.topbar');
        if (tb) {
          document.documentElement.style.setProperty('--topbar-h', tb.offsetHeight + 'px');
        }
        if (n && !n.hidden) {
          document.documentElement.style.setProperty('--edit-nav-h', n.offsetHeight + 'px');
        }
      });
      /* 滚动时高亮当前看到的那一节，不用回头猜自己在哪 */
      var spyTick = 0;
      window.addEventListener('scroll', function () {
        if (!editing || spyTick) return;
        spyTick = requestAnimationFrame(function () {
          spyTick = 0;
          if (!editing) return;
          /* 阈值跟着实际吸顶条走：顶栏 + 导航条下面那一条线才算「当前在看的节」 */
          var navEl = $('editNav');
          var tbEl = document.querySelector('.topbar');
          var top = (tbEl ? tbEl.offsetHeight : 62) + (navEl ? navEl.offsetHeight : 52) + 12;
          var visible = document.querySelectorAll('#config .panel[data-step]');
          var cur = '';
          /* 取已经滚过顶线的那一节（最后越过线的那节），面板之间的留白间隙也不会让高亮断掉 */
          Array.prototype.forEach.call(visible, function (p) {
            if (p.style.display === 'none' || p.hidden) return;
            if (p.getBoundingClientRect().top <= top) cur = p.dataset.step;
          });
          if (!cur) return;
          if (cur === editNavPanel) return;
          editNavPanel = cur;
          paintEditNav(editDiff());
          Array.prototype.forEach.call(document.querySelectorAll('#editNav .edit-nav-chip'), function (b) {
            if (b.dataset.step === cur) revealNavChip(document.getElementById('editNav'), b);
          });
        });
      }, { passive: true });
    }
  }

  function paintEditNav(diff) {
    var nav = $('editNav');
    if (!nav) return;
    var dirty = {};
    diff.forEach(function (d) { if (d.step) dirty[d.step] = true; });
    Array.prototype.forEach.call(nav.children, function (b) {
      b.classList.toggle('dirty', !!dirty[b.dataset.step]);
      b.classList.toggle('current', b.dataset.step === editNavPanel);
    });
  }

  function paintPanelFlags(diff) {
    var dirty = {};
    diff.forEach(function (d) { if (d.step) dirty[d.step] = true; });
    Array.prototype.forEach.call(document.querySelectorAll('.config > section.panel'), function (p) {
      var h = p.querySelector('.panel-head h2');
      if (!h) return;
      var flag = h.querySelector('.edit-flag');
      if (dirty[p.dataset.step]) {
        if (!flag) { flag = el('i', 'edit-flag', '已改'); h.appendChild(flag); }
      } else if (flag) flag.parentNode.removeChild(flag);
    });
  }

  function paintEditUI() {
    if (!editing) return;
    var diff = editDiff();
    var n = diff.length;

    var cnt = $('editChanged');
    if (cnt) cnt.textContent = String(n);
    var bar = $('editBar');
    var cbox = bar ? bar.querySelector('.edit-head-count') : null;
    if (cbox) cbox.classList.toggle('zero', n === 0);

    var sub = $('editSub');
    if (sub) {
      sub.textContent = (editing.company ? '客户 ' + editing.company + ' · ' : '') +
        '原单 ' + Number(editing.qty || state.qty).toLocaleString(langTag()) + ' 支' +
        ' · 保存后按修改项记入修改记录';
    }

    var dockSub = $('dockSub');
    if (dockSub) {
      dockSub.textContent = n
        ? '已改 ' + n + ' 项 · 确认无误后点「保存修改」'
        : '还没改动 · 选好要调整的项目后点「保存修改」';
    }
    var undo = $('btnEditUndo');
    if (undo) undo.disabled = !n;

    /* 右侧对比：原单报价 → 现在报价 */
    var panel = $('editPanel');
    if (panel) panel.hidden = false;
    var r0 = P.quote(Object.assign({}, P.DEFAULTS, editBase.state));
    var r1 = P.quote(state);
    var lines = $('epLines');
    if (lines) {
      function deltaSpan(d) {
        return d ? ' <span class="delta ' + (d > 0 ? 'up' : 'down') + '">' +
          (d > 0 ? '+' : '−') + P.money(Math.abs(d)) + '</span>' : '';
      }
      /* 没变就不划掉旧价，免得一行里两个一样的数字看着像出 bug */
      function priceLine(label, a, b) {
        return '<div class="ep-line"><span>' + label + '</span><span>' +
          (a !== b ? '<i class="was">¥' + P.money(a) + '</i> ' : '') +
          '<b>¥' + P.money(b) + '</b>' + deltaSpan(b - a) + '</span></div>';
      }
      lines.innerHTML =
        priceLine('预估单价', r0.unit, r1.unit) +
        priceLine('订单总价', r0.total, r1.total) +
        (r0.leadTime !== r1.leadTime
          ? '<div class="ep-line"><span>交期</span><span>' +
            '<i class="was">' + esc(r0.leadTime) + '</i> <b>' + esc(r1.leadTime) + '</b></span></div>'
          : '');
    }
    var list = $('epList');
    if (list) {
      list.innerHTML = n ? diff.map(function (d) {
        return '<div class="ep-item"><em>' + esc(d.label) + '</em>' +
          '<span class="from">' + esc(d.from) + '</span><i>→</i>' +
          '<span class="to">' + esc(d.to) + '</span></div>';
      }).join('') : '<div class="ep-empty">还没有改动，点左侧任意选项即可看到对比</div>';
    }
    paintEditNav(diff);
    paintPanelFlags(diff);
  }

  /* 进入改单：关掉报价单弹层，把配置/客户信息面板当成编辑器用。
     顶部说明在改哪张单，导航条随时跳回要改的一节，底部编辑坞负责保存 / 还原 / 取消。 */
  function startEditing(rec) {
    if (!rec || !me) return;
    /* 记下进改单前的页面配置 —— 取消时原样还回去 */
    editBackup = { state: snapState(), lead: snapLead() };
    var curView = document.body.dataset.view || 'config';
    editReturnView = curView === 'config' ? 'config' : curView;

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
    /* 基线取「收拾干净后的原单」，否则不合法项被回退时会被算成改动 */
    editBase = { state: snapState(), lead: snapLead() };
    editNavPanel = '1';

    document.body.classList.add('editing-order');
    closeModal('quoteModal');
    setView('config');
    var bar = $('editBar'), no = $('editNo'), dock = $('editDock'), dno = $('dockNo');
    if (no) no.textContent = rec.no;
    if (dno) dno.textContent = rec.no;
    if (bar) bar.hidden = false;
    if ($('editNav')) $('editNav').hidden = false;
    if (dock) dock.hidden = false;
    /* 先露出来再量高度，否则 hidden 时 offsetHeight 是 0，吸顶与滚动定位会拿错值 */
    buildEditNav();
    paintEditUI();
    sync();
    window.scrollTo(0, 0);
    toast('正在修改 ' + rec.no + '，改完点底部「保存修改」');
  }

  /* quiet=true 用于「打开另一张单」前顺手收尾，不要弹提示 */
  function stopEditing(quiet) {
    var had = !!editing;
    editing = null;
    editBase = null;
    editNavPanel = '';
    ['editBar', 'editNav', 'editDock', 'editPanel'].forEach(function (id) {
      var n = $(id);
      if (!n) return;
      if (id === 'editPanel') n.hidden = true; else n.hidden = true;
    });
    var nav = $('editNav');
    if (nav) nav.innerHTML = '';
    Array.prototype.forEach.call(document.querySelectorAll('.edit-flag'), function (f) {
      f.parentNode.removeChild(f);
    });
    document.body.classList.remove('editing-order');
    var btn = $('btnEditSave');
    if (btn) { btn.disabled = false; btn.textContent = '保存修改'; }
    var undo = $('btnEditUndo');
    if (undo) undo.disabled = true;
    var cnt = $('editChanged');
    if (cnt) cnt.textContent = '0';
    if (had && !quiet) toast('已退出改单');
    return had;
  }

  /* 取消改单：还原进改单前的页面配置，回到进来时的那一页 */
  function cancelEditing() {
    if (!editing) return;
    var back = editBackup;
    if (back) {
      Object.keys(P.DEFAULTS).forEach(function (k) {
        if (back.state[k] !== undefined) state[k] = back.state[k];
      });
      lead = {
        company: back.lead.company || '', contact: back.lead.contact || '',
        phone: back.lead.phone || '', im: back.lead.im || '',
        email: back.lead.email || '', city: back.lead.city || '',
        due: back.lead.due || '', memo: back.lead.memo || ''
      };
    }
    editBackup = null;
    stopEditing(true);
    activeRecord = null;
    paintLead();
    sanitize();
    sync();
    setView(editReturnView || 'config');
    toast('已取消修改，配置已还原');
  }

  /* 还原原单：把配置和客户信息都拉回这张单入库时的样子，取消改单但不退出 */
  function undoEditing() {
    if (!editing || !editBase) return;
    Object.keys(P.DEFAULTS).forEach(function (k) {
      if (editBase.state[k] !== undefined) state[k] = editBase.state[k];
    });
    lead = {
      company: editBase.lead.company || '', contact: editBase.lead.contact || '',
      phone: editBase.lead.phone || '', im: editBase.lead.im || '',
      email: editBase.lead.email || '', city: editBase.lead.city || '',
      due: editBase.lead.due || '', memo: editBase.lead.memo || ''
    };
    paintLead();
    sanitize();
    sync();
    toast('已还原为原单配置');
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
      stopEditing(true);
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
    if (bec) bec.addEventListener('click', cancelEditing);
    var beu = $('btnEditUndo');
    if (beu) beu.addEventListener('click', undoEditing);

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
        if (editing && typeof paintEditUI === 'function') paintEditUI();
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
    Array.prototype.forEach.call(document.querySelectorAll('[data-detail-close]'), function (n) {
      n.addEventListener('click', closeDetail);
    });
    $('detailPick').addEventListener('click', function () {
      if (!detailCtx) return;
      var meta = DETAIL_META[detailCtx.partKey];
      if (!meta) return;
      if (!P.byId(meta.list, detailCtx.id)) return;
      if (P.reason(state.type, detailCtx.partKey, detailCtx.id, state)) return;
      state[detailCtx.partKey] = detailCtx.id;
      sanitize();
      sync();
      closeDetail();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if ($('detailModal').classList.contains('open')) closeDetail();
        else closeModal('quoteModal');
      }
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
    if (editing && typeof paintEditUI === 'function') paintEditUI();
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
    refreshDetail();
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
