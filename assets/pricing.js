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
