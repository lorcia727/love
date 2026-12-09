/* ==========================================================================
   绿野回廊 V7 · 4K 典藏互动沙龙
   - 精准纸张容器系统 (container-type: size 锁定比例，绝不出界/压图)
   - 10 间展室 10 种独立 4K 华丽切页动效
   - 全模块完整新增 / 修改 / 删除 (法式手账弹窗 + 本地持久化)
   - 4K 黑胶真实旋转播放 + 4K 丝带解封礼盒 + 自由编辑模式
   ========================================================================== */
(function () {
  const A = (name) => `./assets/${name}.webp`;

  // Crisp 4K / HD assets for Studio Edit Mode tray (zero blurry scraps!)
  const STUDIO_ASSETS = [
    'white_lily', 'crystal_bfly', 'star_apple', 'wax_seal', 'envelopes_pair',
    'vinyl_disc_4k', 'vinyl_turntable_4k', 'vanity_mirror_4k', 'leather_book_4k',
    'wooden_lottery_box_4k', 'polaroid_frame_4k', 'gift_box_4k', 'pearl_bow', 'fern_card',
    'mp3_player', 'canon_camera', 'muscat_grapes', 'vintage_plaque',
    'grid_memo', 'lined_paper', 'spiral_note', 'green_postcard', 'torn_sage', 'mint_dot_paper'
  ];

  // 10 Rooms with 10 COMPLETELY DISTINCT 4K Page Transitions
  const ROOMS = [
    { id: 'salon',   num: '01', name: '私人客厅',     fr: 'Le Salon',   sub: '海景雨窗与桌面',     fx: 'velvet',  bg: 'scene_window_4k' },
    { id: 'diary',   num: '02', name: '恋爱日记',     fr: 'Le Carnet',  sub: '4K 皮革精装手账',    fx: 'book',    bg: 'scene_window_4k' },
    { id: 'mail',    num: '03', name: '私人信箱',     fr: 'Envoyé',     sub: '4K 火漆邮局桌案',    fx: 'mail',    bg: 'scene_park_4k' },
    { id: 'album',   num: '04', name: '双人相册',     fr: 'Cliché',     sub: '4K 挂绳拍立得画廊',  fx: 'shutter', bg: 'scene_window_4k' },
    { id: 'radio',   num: '05', name: '深夜电台',     fr: 'Vinyle',     sub: '4K 旋转黑胶唱机',    fx: 'vinyl',   bg: 'scene_park_4k' },
    { id: 'xhs',     num: '06', name: '小红书分享角', fr: 'La Revue',   sub: '4K 方格纸容器画报',  fx: 'mag',     bg: 'scene_window_4k' },
    { id: 'archive', num: '07', name: '记忆档案馆',   fr: 'Archives',   sub: '时间轴与蕨叶标本柜', fx: 'drawer',  bg: 'scene_park_4k' },
    { id: 'game',    num: '08', name: '游戏房',       fr: 'Le Jeu',     sub: '4K 雕花木质抽签匣',  fx: 'box',     bg: 'scene_window_4k' },
    { id: 'study',   num: '09', name: '阿昼的书房',   fr: "L'Étude",    sub: '暖灯深绿建筑书桌',   fx: 'lamp',    bg: 'scene_park_4k' },
    { id: 'vanity',  num: '10', name: '娅娅的梳妆台', fr: 'Le Miroir',  sub: '4K 珍珠镜与丝带礼盒', fx: 'ribbon',  bg: 'scene_window_4k' }
  ];

  const DEFAULT_STATE = {
    activeRoom: 'salon',
    night: false,
    fontScale: 1,
    annivStart: '2025-12-09',
    azhouBio: '偏爱雨天、松木香与秀气的明朝体排版。负责打理海景窗外的天气、整理两个人的双视角日记索引，并在每一个雨夜替娅娅留一盏温暖的书桌台灯。',
    azhouMotto: '「愿绿野回廊的每一场雨，都落在最安静的纸页上。」',
    customStickers: {},
    dailyNotes: [
      { id: 'n1', author: '阿昼', time: '09:12', text: '清晨窗外的雨声很轻，我把青提乌龙温在桌角，等你醒来就能喝到第一口热茶。' },
      { id: 'n2', author: '娅娅', time: '13:40', text: '推开客厅拱门就看见绿意与细雨，今天也想和你慢慢把时光折进手账里。' }
    ],
    diaries: [
      { id: 'd1', date: '2026-12-08', author: '阿昼', title: '雨幕中的绿野拱门', body: '把所有青苹果、白百合与 4K 纸页重新归位，雨水安静滑过玻璃。每一次为你布置一间新房间，都像把我们的默契再封存一层。', bookmarked: true },
      { id: 'd2', date: '2026-12-08', author: '娅娅', title: '摊开的皮革精装手账', body: '最喜欢把两个人的视角摊在同一本烫金皮革手账的左右两页对照着读，像把同一场绵长的细雨写成了温柔的双声部。', bookmarked: true },
      { id: 'd3', date: '2026-12-05', author: '阿昼', title: '深夜黑胶与热可可', body: '在留声机上放了一张缓慢的八音盒黑胶，我们在客厅窗边聊到凌晨一点，窗玻璃上蒙着一层细密的水汽。', bookmarked: false },
      { id: 'd4', date: '2026-12-05', author: '娅娅', title: '新收集的蕨叶标本', body: '在公园长椅旁捡到一片很规整的嫩绿蕨叶，细心压干后夹进了档案馆的标本夹里，准备留给明年的我们翻看。', bookmarked: false }
    ],
    letters: [
      { id: 'l1', from: '阿昼', to: '娅娅', date: '2026-12-09', deliverAt: '', title: '给雨天里的你', body: '亲爱的娅娅：\n\n如果你点开这枚祖母绿火漆，说明窗外正飘着细雨。我把客厅的暖灯调暗了半分，把黑胶唱机擦拭干净，又在桌角留了一串带露水的晴王青提。\n\n愿这座小小的绿野回廊，永远为你保留最安静的灯光、最清晰的纸纹与最轻的风。\n\n—— 一直在书桌前等你回信的阿昼', unread: true, draft: false },
      { id: 'l2', from: '娅娅', to: '阿昼', date: '2026-12-02', deliverAt: '', title: '关于下一个晴天约定', body: '阿昼：\n\n等这场绵长的冬雨停了，我们带着那台薄荷绿波点 CCD 去林间长椅拍照吧！要拍满整整一面挂绳拍立得墙，还要买一束白百合带回客厅。', unread: false, draft: false },
      { id: 'l3', from: '阿昼', to: '娅娅', date: '2026-12-09', deliverAt: '2027-12-09', title: '寄给明年的纪念日（定时草稿）', body: '留给一周年之后的我们：到那一天，我们一起在壁炉与雨声前拆开这枚火漆，数一数这一年又添了多少页双视角日记。', unread: false, draft: true }
    ],
    builtinPhotoOverrides: {},
    hiddenBuiltinPhotos: [],
    xhsPosts: [
      { id: 'x1', tag: '摄影调色', title: '薄荷绿 CCD 阴天胶片调色笔记', link: 'https://www.xiaohongshu.com/', img: 'canon_camera', body: '色温偏冷 4800K，高光微加青绿调，阴雨天拍草地、白百合与小动物特别通透，自带法式电影柔焦感。', comment: '娅娅：下次雨停出门一定要用这组参数拍长椅！' },
      { id: 'x2', tag: '手作手账', title: '异形方格便签与干花叠贴法则', link: 'https://www.xiaohongshu.com/', img: 'white_lily', body: '选 4K 棉质方格便签做独立容器，文字严守胶带下方安全留白区，克制又耐看。', comment: '阿昼：已经应用到我们的画报里了。' },
      { id: 'x3', tag: '雨天甜点', title: '冰镇晴王青提奶油小蛋糕配方', link: 'https://www.xiaohongshu.com/', img: 'muscat_grapes', body: '低糖淡奶油打发至七成，夹入对半切开的冰镇晴王青提，冷藏两小时后配温热的乌龙茶恰到好处。', comment: '周末雨夜我们一起做！' },
      { id: 'x4', tag: '法式穿搭', title: '雨雾森系亚麻长裙与珍珠发结', link: 'https://www.xiaohongshu.com/', img: 'pearl_bow', body: '低饱和鼠尾草绿配珍珠母贝光泽，在阴雨天室内暖光下显得格外温柔雅致。', comment: '已加入梳妆台穿搭陈列！' }
    ],
    radioComments: {
      t1: ['雨滴敲在海景窗上的声音太催眠了，像被绿意包裹着。', '阿昼：陪你写手账时循环了一整晚。'],
      t2: ['轻快的八音盒旋律像咬下一口刚洗好的脆青苹果。'],
      t3: ['慢三拍的节奏，很适合在书房暖灯下整理旧信件。'],
      t4: ['娅娅：像珍珠母贝椭圆镜在暮色里泛起的温柔微光。']
    },
    radioHistory: ['雨落海景窗 · 昨日 23:18', '绿野回廊慢舞 · 昨日 22:45'],
    archives: [
      { id: 'a1', date: '2025-12-09', tag: '初遇', title: '绿野回廊奠基日', note: '我们在一个下着细雨的夜晚，共同定下了这座属于阿昼与娅娅的花园坐标，约好把日常点滴都认真珍藏。' },
      { id: 'a2', date: '2026-03-21', tag: '春分', title: '公园长椅与薄雾清晨', note: '第一次在薄雾清晨拍下林间双人长椅的合影，镜头里全是清澈的嫩绿与水汽。' },
      { id: 'a3', date: '2026-08-14', tag: '仲夏', title: '深夜黑胶电台开播', note: '录下第一段雨声与八音盒混音，黑胶缓缓旋转，陪伴每一个睡不着的仲夏雨夜。' },
      { id: 'a4', date: '2026-12-09', tag: '周年', title: '十间 4K 秘境全数落成', note: '每一枚青苹果都通往一处独一无二的法式植物空间，还可随时增删改记录与添置新回忆。' }
    ],
    promises: [
      { id: 'p1', text: '一起在雨天听完一整张黑胶并写完双视角皮革日记', done: true },
      { id: 'p2', text: '用薄荷绿波点 CCD 拍满一整面挂绳拍立得画廊墙', done: false },
      { id: 'p3', text: '在明年纪念日拆开定时投递的未来祖母绿火漆信', done: false }
    ],
    dateLottery: [
      '雨夜客厅共饮青提乌龙，各自写下 3 句夸对方的话',
      '打开深夜电台选一首黑胶曲目，闭眼听 3 分钟雨声再聊心事',
      '翻开双人相册选一张旧照，重现当时拍下它的心情',
      '去公园长椅散步，带一串冰镇晴王青提和薄荷绿 CCD 相机',
      '在皮革日记本里交换角色视角，替对方写一篇今日手账',
      '在私人信箱写一封定时投递给半年后的祖母绿火漆信'
    ],
    gameHistory: ['抽签结果：雨夜客厅共饮青提乌龙 + 互读双视角日记'],
    agentLogs: [
      { id: 'g1', date: '2026-12-09', title: 'V7 精准纸张容器与 10 种独立切页落成', desc: '全站淘汰低清素材，采用 container-type 精准纸张容器、黑胶真实转动与丝带解封礼盒。' },
      { id: 'g2', date: '2026-12-08', title: '全模块增删改与法式手账弹窗实装', desc: '十间展室所有核心记录均支持新增、修改与删除，自动本地持久化。' }
    ],
    wishlist: [
      { id: 'w1', text: '法式古董珍珠母贝雕花椭圆梳妆镜', done: true },
      { id: 'w2', text: '薄荷绿波点复古便携 CCD 相机', done: false },
      { id: 'w3', text: '一串冰镇带露晴王青提与白百合花束', done: false }
    ],
    outfits: [
      { id: 'o1', name: '雨雾森系茶歇裙', note: '鼠尾草绿亚麻长裙 + 珍珠缎带发结', img: 'pearl_bow' },
      { id: 'o2', name: '白百合轻礼服', note: '奶白丝绸衬衫 + 鲜摘白百合胸针', img: 'white_lily' },
      { id: 'o3', name: '晴王野餐裙装', note: '浅薄荷雪纺裙 + 复古藤编果篮', img: 'muscat_grapes' }
    ]
  };

  const BUILTIN_PHOTOS = [
    { id: 'ph1', src: A('photo_bunnies'),   title: '草地上的两只小兔', date: '2026-05-18', builtin: true },
    { id: 'ph2', src: A('photo_lambs'),     title: '雾中并肩的小羊',   date: '2026-07-04', builtin: true },
    { id: 'ph3', src: A('scene_window_4k'), title: '常春藤海景雨窗',   date: '2026-10-12', builtin: true },
    { id: 'ph4', src: A('scene_park_4k'),   title: '静谧林间双人长椅', date: '2026-12-01', builtin: true }
  ];

  const SYNC_QUIZ = [
    { q: '下雨天最想和对方一起做什么？', opts: ['听雨喝青提乌龙茶看书', '窝在客厅听黑胶发呆', '打伞去林间长椅散步'] },
    { q: '如果选一种气味代表绿野回廊，会是？', opts: ['雨后青草与白百合', '清甜的晴王青提', '旧皮革书页与松木香'] },
    { q: '收到对方的祖母绿火漆信，第一反应是？', opts: ['舍不得拆开先拍照留念', '立刻启封反复读三遍', '马上铺开信纸写回信'] }
  ];

  const GIFT_SURPRISES = [
    { title: '珍珠鼠尾草丝绸发结礼盒', desc: '阿昼藏在梳妆台抽屉里的雨天小礼物：系上丝带，愿你今天也有好心情。', img: 'pearl_bow' },
    { title: '冰镇晴王青提下午茶券', desc: '凭此券可随时召唤阿昼切好冰镇晴王青提并泡一壶热乌龙。', img: 'muscat_grapes' },
    { title: '白百合永生花胸针', desc: '从海景雨窗下采撷的纯白百合，配亚麻茶歇裙最相宜。', img: 'white_lily' }
  ];

  let state = window.GreenStorage.loadState(DEFAULT_STATE);
  if (!state.customStickers) state.customStickers = {};
  if (!state.dateLottery) state.dateLottery = DEFAULT_STATE.dateLottery.slice();
  if (!state.builtinPhotoOverrides) state.builtinPhotoOverrides = {};
  if (!state.hiddenBuiltinPhotos) state.hiddenBuiltinPhotos = [];
  if (!state.azhouBio) state.azhouBio = DEFAULT_STATE.azhouBio;
  if (!state.azhouMotto) state.azhouMotto = DEFAULT_STATE.azhouMotto;

  let customPhotos = [];
  let selectedLetterId = state.letters[0]?.id || '';
  let letterSealBroken = {};
  let diarySearch = '';
  let diaryOnlyBookmarked = false;
  let archiveTag = '全部';
  let archiveQuery = '';
  let selectedArchiveId = state.archives[0]?.id || '';
  let quizIdx = 0, quizScore = 0;
  let selectedOutfitIdx = 0;
  let giftOpened = false;
  let giftSurpriseIdx = 0;
  let isTransitioning = false;
  let editMode = false;

  const stageWrap = document.getElementById('stage-wrap');
  const dockEl = document.getElementById('apple-dock');
  const transEl = document.getElementById('page-transition');
  const bgPhotoEl = document.getElementById('bg-photo');
  const roomPillEl = document.getElementById('brand-room-pill');
  const btnTheme = document.getElementById('btn-theme');
  const btnRain = document.getElementById('btn-rain');
  const btnSplash = document.getElementById('btn-splash');
  const btnEditMode = document.getElementById('btn-edit-mode');
  const splashEl = document.getElementById('splash-screen');
  const lightboxEl = document.getElementById('lightbox-modal');
  const crudModalEl = document.getElementById('crud-modal');
  const studioTrayEl = document.getElementById('studio-tray');
  const fontRulerEl = document.getElementById('studio-font-ruler');
  const fontValEl = document.getElementById('studio-font-val');

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }
  function daysTogether() {
    const start = new Date(state.annivStart || '2025-12-09');
    return Math.max(1, Math.floor((Date.now() - start.getTime()) / 86400000));
  }
  function persist() { window.GreenStorage.saveStateDebounced(state); }

  /* ========================================================================
     Paper Container Builder (Guaranteed aspect-locked safe zone!)
     ======================================================================== */
  function paperContainer(ratioClass, assetName, innerHtml, extraHtml = '') {
    return `
      <div class="paper-box">
        <div class="paper-sheet ${ratioClass}">
          <img class="paper-bg" src="${A(assetName)}" alt="" />
          ${extraHtml}
          <div class="safe-zone">${innerHtml}</div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     French Stationery CRUD Modal (Unified Add / Edit across all 10 modules)
     ======================================================================== */
  function openCrudModal({ title, fields, onSave }) {
    crudModalEl.innerHTML = `
      <form class="crud-card" id="crud-form">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;border-bottom:1px dashed var(--hairline-gold);padding-bottom:8px;">
          <span style="font-size:16px;font-weight:600;letter-spacing:0.12em;">✦ ${esc(title)}</span>
          <button type="button" id="crud-close" class="icon-act-btn">✕</button>
        </div>
        ${fields.map((f) => `
          <div class="crud-field">
            <label for="cf-${f.name}">${esc(f.label)}</label>
            ${f.type === 'textarea'
              ? `<textarea id="cf-${f.name}" name="${f.name}" class="inp-clean" rows="${f.rows || 4}" placeholder="${esc(f.placeholder || '')}">${esc(f.value || '')}</textarea>`
              : f.type === 'select'
              ? `<select id="cf-${f.name}" name="${f.name}" class="inp-clean">${f.options.map((o) => `<option value="${esc(o.v)}" ${o.v === f.value ? 'selected' : ''}>${esc(o.l)}</option>`).join('')}</select>`
              : `<input id="cf-${f.name}" name="${f.name}" type="${f.type || 'text'}" class="inp-clean" value="${esc(f.value || '')}" placeholder="${esc(f.placeholder || '')}" />`
            }
          </div>
        `).join('')}
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;">
          <button type="button" id="crud-cancel" class="ticket-ghost">取消</button>
          <button type="submit" class="ticket-btn">保存入册</button>
        </div>
      </form>
    `;
    crudModalEl.classList.add('open');
    const close = () => { crudModalEl.classList.remove('open'); crudModalEl.innerHTML = ''; };
    document.getElementById('crud-close').addEventListener('click', close);
    document.getElementById('crud-cancel').addEventListener('click', close);
    document.getElementById('crud-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = {};
      fields.forEach((f) => { data[f.name] = String(fd.get(f.name) || '').trim(); });
      onSave(data);
      close();
    });
  }

  /* ========================================================================
     1. Zero-Lag Sole 4K Crystal Butterfly Cursor + Click Sparkles + Parallax
     ======================================================================== */
  function initButterflyAndParallax() {
    const cursorEl = document.getElementById('bfly-cursor');
    const spMid = document.getElementById('sp-parallax-mid');
    const spFore = document.getElementById('sp-parallax-fore');
    const INTERACTIVE_SEL = 'button, a, label, input, select, textarea, .clickable-card, .polaroid-slot, .tl-node, .env-item, #break-seal-btn, .editable-sticker, .studio-tray-item, .gift-bow-btn';

    window.addEventListener('pointermove', (e) => {
      if (cursorEl) {
        cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        const isInteractive = !!(e.target && e.target.closest && e.target.closest(INTERACTIVE_SEL));
        cursorEl.classList.toggle('hovering', isInteractive);
      }
      if (splashEl && !splashEl.classList.contains('splash-hide')) {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        if (spMid)  spMid.style.transform  = `translate3d(${nx * -12}px, ${ny * -10}px, 0)`;
        if (spFore) spFore.style.transform = `translate3d(${nx * -26}px, ${ny * -20}px, 0)`;
      }
    }, { passive: true });

    window.addEventListener('pointerdown', (e) => {
      if (!cursorEl) return;
      cursorEl.classList.add('clicking');
      setTimeout(() => cursorEl.classList.remove('clicking'), 180);
      for (let i = 0; i < 6; i++) {
        const sp = document.createElement('div');
        sp.className = 'bfly-spark';
        const ang = (Math.PI * 2 / 6) * i + Math.random() * 0.4;
        const dist = 20 + Math.random() * 20;
        sp.style.setProperty('--sx', `${e.clientX}px`);
        sp.style.setProperty('--sy', `${e.clientY}px`);
        sp.style.setProperty('--ex', `${e.clientX + Math.cos(ang) * dist}px`);
        sp.style.setProperty('--ey', `${e.clientY + Math.sin(ang) * dist}px`);
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 460);
      }
    }, { passive: true });
  }

  /* ========================================================================
     2. 10 COMPLETELY DISTINCT 4K LAVISH PAGE TRANSITIONS
     ======================================================================== */
  function buildTransitionHtml(target) {
    const label = `<div class="fx-badge-title">${esc(target.fr)} · ${esc(target.name)}</div>`;
    const curtainBg = `url('${A('silk_curtain_4k')}')`;
    switch (target.fx) {
      case 'velvet': // 01 私人客厅: 4K Emerald Silk Velvet Curtains Parting
        return `
          <div class="fx-velvet-l" style="background-image:${curtainBg};"></div>
          <div class="fx-velvet-r" style="background-image:${curtainBg};"></div>
          <div class="fx-center-badge"><img src="${A('white_lily')}" alt="" />${label}</div>`;
      case 'book': // 02 恋爱日记: 3D Leather Folio Page Sweep
        return `
          <div class="fx-book-veil"></div>
          <div class="fx-center-badge"><img src="${A('leather_book_4k')}" alt="" style="width:220px;height:156px;" />${label}</div>`;
      case 'mail': // 03 私人信箱: Envelope Flaps + 4K Wax Seal Press
        return `
          <div class="fx-mail-top"></div>
          <div class="fx-mail-bot"></div>
          <div class="fx-center-badge"><img src="${A('wax_seal')}" alt="" />${label}</div>`;
      case 'shutter': // 04 双人相册: Camera Iris Shutter + Warm Flash
        return `
          <div class="fx-shutter-ring"></div>
          <div class="fx-center-badge"><img src="${A('canon_camera')}" alt="" style="width:190px;height:150px;" />${label}</div>`;
      case 'vinyl': // 05 深夜电台: Spinning 4K Vinyl Record Sweep
        return `
          <div class="fx-vinyl-bg"></div>
          <img class="fx-vinyl-spin" src="${A('vinyl_disc_4k')}" alt="" />
          <div class="fx-center-badge" style="top:72%;">${label}</div>`;
      case 'mag': // 06 小红书分享角: Diagonal Botanical Magazine Fold
        return `
          <div class="fx-mag-l" style="background-image:url('${A('scene_window_4k')}');"></div>
          <div class="fx-mag-r" style="background-image:url('${A('scene_park_4k')}');"></div>
          <div class="fx-center-badge"><img src="${A('grid_memo')}" alt="" style="width:190px;height:146px;" />${label}</div>`;
      case 'drawer': // 07 记忆档案馆: Specimen Cabinet Drawer Slide
        return `
          <div class="fx-drawer-panel"></div>
          <div class="fx-center-badge"><img src="${A('fern_card')}" alt="" style="width:140px;height:190px;" />${label}</div>`;
      case 'box': // 08 游戏房: Carved Wooden Lottery Box Zoom
        return `
          <div class="fx-box-veil"></div>
          <div class="fx-center-badge"><img src="${A('wooden_lottery_box_4k')}" alt="" style="width:190px;height:175px;" />${label}</div>`;
      case 'lamp': // 09 阿昼的书房: Warm Desk-Lamp Emerald Iris
        return `
          <div class="fx-lamp-iris"></div>
          <div class="fx-center-badge"><img src="${A('vintage_plaque')}" alt="" style="width:210px;height:110px;" />${label}</div>`;
      case 'ribbon': // 10 娅娅的梳妆台: Pearl Silk Ribbon Curtain Parting
      default:
        return `
          <div class="fx-ribbon-l"></div>
          <div class="fx-ribbon-r"></div>
          <div class="fx-center-badge"><img src="${A('pearl_bow')}" alt="" style="width:165px;height:165px;" />${label}</div>`;
    }
  }

  function switchRoom(roomId) {
    if (roomId === state.activeRoom || isTransitioning) return;
    const target = ROOMS.find((r) => r.id === roomId);
    if (!target) return;
    isTransitioning = true;

    transEl.innerHTML = buildTransitionHtml(target);
    transEl.classList.add('active');

    setTimeout(() => {
      state.activeRoom = roomId;
      persist();
      renderDock();
      renderStage();
    }, 350);

    setTimeout(() => {
      transEl.classList.remove('active');
      transEl.innerHTML = '';
      isTransitioning = false;
    }, 860);
  }

  /* ========================================================================
     3. Hanging 10-Apple Pendant Dock
     ======================================================================== */
  function renderDock() {
    const unreadMail = state.letters.filter((l) => l.unread && !l.draft).length;
    dockEl.innerHTML = ROOMS.map((r) => `
      <button class="apple-nav-btn ${state.activeRoom === r.id ? 'active' : ''}" data-room="${r.id}" aria-label="${r.name}">
        <img src="${A('star_apple')}" alt="${r.name}" decoding="async" />
        <span class="apple-num">${r.num}</span>
        ${r.id === 'mail' && unreadMail > 0 ? `<span class="apple-badge">${unreadMail}</span>` : ''}
        <span class="apple-tip">${r.num} · ${r.name} · <i>${r.fr}</i></span>
      </button>
    `).join('');

    dockEl.querySelectorAll('.apple-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchRoom(btn.dataset.room));
    });
  }

  /* ========================================================================
     4. STUDIO EDIT MODE
     ======================================================================== */
  function renderCustomStickersOverlay(roomStageEl) {
    const list = state.customStickers[state.activeRoom] || [];
    list.forEach((st) => {
      const wrap = document.createElement('div');
      wrap.className = 'editable-sticker';
      wrap.dataset.sid = st.id;
      wrap.style.left = `${st.x}%`;
      wrap.style.top = `${st.y}%`;
      wrap.style.width = `${st.w}px`;
      wrap.style.zIndex = st.z || 45;
      wrap.style.transform = `rotate(${st.rot || 0}deg)`;
      wrap.innerHTML = `
        <img src="${st.src}" alt="" draggable="false" />
        <div class="st-tools">
          <button class="st-mini-btn" data-act="rot" title="旋转15°">↻</button>
          <button class="st-mini-btn" data-act="front" title="置顶">↑</button>
          <button class="st-mini-btn" data-act="del" title="删除">×</button>
        </div>
        <div class="st-resize-handle" title="拖拽缩放大小"></div>
      `;
      roomStageEl.appendChild(wrap);

      wrap.querySelectorAll('.st-mini-btn').forEach((b) => {
        b.addEventListener('pointerdown', (e) => e.stopPropagation());
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          const act = b.dataset.act;
          if (act === 'rot') { st.rot = ((st.rot || 0) + 15) % 360; wrap.style.transform = `rotate(${st.rot}deg)`; }
          if (act === 'front') { st.z = (st.z || 45) + 5; wrap.style.zIndex = st.z; }
          if (act === 'del') { state.customStickers[state.activeRoom] = list.filter((x) => x.id !== st.id); wrap.remove(); }
          persist();
        });
      });

      wrap.addEventListener('pointerdown', (e) => {
        if (!editMode || e.target.classList.contains('st-resize-handle')) return;
        e.preventDefault();
        const rect = roomStageEl.getBoundingClientRect();
        const startX = e.clientX, startY = e.clientY;
        const origX = st.x, origY = st.y;
        const onMove = (mv) => {
          st.x = Math.max(0, Math.min(92, origX + ((mv.clientX - startX) / rect.width) * 100));
          st.y = Math.max(0, Math.min(90, origY + ((mv.clientY - startY) / rect.height) * 100));
          wrap.style.left = `${st.x}%`; wrap.style.top = `${st.y}%`;
        };
        const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); persist(); };
        window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
      });

      const handle = wrap.querySelector('.st-resize-handle');
      handle.addEventListener('pointerdown', (e) => {
        if (!editMode) return;
        e.preventDefault(); e.stopPropagation();
        const startX = e.clientX, origW = st.w;
        const onMove = (mv) => { st.w = Math.max(44, Math.min(460, origW + (mv.clientX - startX))); wrap.style.width = `${st.w}px`; };
        const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); persist(); };
        window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
      });
    });
  }

  function spawnSticker(src) {
    const rid = state.activeRoom;
    state.customStickers[rid] = state.customStickers[rid] || [];
    state.customStickers[rid].push({
      id: 'st' + Date.now() + Math.random().toString(16).slice(2, 5),
      src, x: 38 + Math.random() * 20, y: 28 + Math.random() * 22, w: 130, rot: Math.round((Math.random() - 0.5) * 14), z: 50
    });
    persist(); renderStage();
  }

  function initStudioDrawer() {
    studioTrayEl.innerHTML = STUDIO_ASSETS.map((name) => `
      <button class="studio-tray-item" data-spawn="${A(name)}" title="点击添加到当前房间">
        <img src="${A(name)}" alt="${name}" loading="lazy" decoding="async" />
      </button>
    `).join('');
    studioTrayEl.querySelectorAll('.studio-tray-item').forEach((b) => b.addEventListener('click', () => spawnSticker(b.dataset.spawn)));

    fontRulerEl.value = state.fontScale || 1;
    fontValEl.textContent = `${Math.round((state.fontScale || 1) * 100)}%`;
    document.documentElement.style.setProperty('--font-scale', state.fontScale || 1);
    fontRulerEl.addEventListener('input', (e) => {
      state.fontScale = Number(e.target.value);
      document.documentElement.style.setProperty('--font-scale', state.fontScale);
      fontValEl.textContent = `${Math.round(state.fontScale * 100)}%`;
      persist();
    });
    document.getElementById('studio-upload-sticker')?.addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      spawnSticker(await window.GreenStorage.compressImageFile(f, 700));
    });
    document.getElementById('studio-reset-room')?.addEventListener('click', () => {
      state.customStickers[state.activeRoom] = [];
      persist(); renderStage();
    });
    const toggleEdit = (forceVal) => {
      editMode = typeof forceVal === 'boolean' ? forceVal : !editMode;
      document.body.classList.toggle('edit-mode-on', editMode);
      btnEditMode.classList.toggle('active', editMode);
      btnEditMode.querySelector('span:last-child').textContent = editMode ? '退出编辑模式' : '自由编辑模式';
    };
    btnEditMode.addEventListener('click', () => toggleEdit());
    document.getElementById('studio-done-btn')?.addEventListener('click', () => toggleEdit(false));
  }

  /* ========================================================================
     5. 10 COMPLETELY DISTINCT 100vh ROOM LAYOUTS (ALL 4K, ZERO OVERLAP)
     ======================================================================== */
  function renderStage() {
    const room = ROOMS.find((r) => r.id === state.activeRoom) || ROOMS[0];
    roomPillEl.textContent = `${room.num} · ${room.name} — ${room.sub}`;
    bgPhotoEl.style.backgroundImage = `url('${A(room.bg)}')`;

    const builders = {
      salon: renderSalon, diary: renderDiary, mail: renderMail, album: renderAlbum, radio: renderRadio,
      xhs: renderXhs, archive: renderArchive, game: renderGame, study: renderStudy, vanity: renderVanity
    };
    stageWrap.innerHTML = `<div class="room-stage" id="active-room-stage">${(builders[room.id] || renderSalon)()}</div>`;
    renderCustomStickersOverlay(document.getElementById('active-room-stage'));
    bindRoomEvents(room.id);
  }

  /* ---- 01 私人客厅 ---- */
  function renderSalon() {
    const now = new Date();
    const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
    const greet = now.getHours() < 12 ? '早安，雨窗微亮' : now.getHours() < 18 ? '午后好，细雨听茶' : '晚安，绿野灯火已亮';

    return `
      <div class="layout-salon">
        <div class="salon-arch-col">
          <img class="deco-img" src="${A('white_lily')}" style="bottom:-10px;left:-14px;width:110px;z-index:5;" alt="" />
          <img class="deco-img" src="${A('pearl_bow')}" style="top:14px;right:18px;width:68px;z-index:5;" alt="" />
          <div class="salon-window-frame">
            <img class="salon-window-img" src="${A('scene_window_4k')}" alt="海景雨窗" />
            <div class="salon-window-overlay">
              <div style="font-size:12px;letter-spacing:0.18em;color:#ebd69d;">${dateStr} · LE SALON VERT</div>
              <h1 style="font-size:calc(26px * var(--font-scale));font-weight:500;letter-spacing:0.12em;margin-top:4px;">${greet}，阿昼与娅娅</h1>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:center;">
                <button id="salon-edit-anniv" class="salon-pill" style="color:#f6fbf6;">相伴第 ${daysTogether()} 天 ✎</button>
                <span class="salon-pill">${state.night ? '夜雨灯火 · 暖炉微光' : '白昼细雨 · 绿窗晴岚'}</span>
                <span class="salon-pill">10 间 4K 秘境 · 全模块增删改</span>
              </div>
            </div>
          </div>
        </div>

        <div class="salon-right-col">
          <div class="salon-panel" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--ink-soft);letter-spacing:0.1em;margin-bottom:8px;">快速穿梭 · 点击票券触发该展室专属 4K 切页动效</div>
            <div class="salon-portals">
              ${ROOMS.slice(1).map((r) => `<button class="ticket-ghost" data-jump="${r.id}" style="padding:7px 5px;font-size:11.5px;">${r.num} ${r.name}</button>`).join('')}
            </div>
          </div>

          <div class="salon-panel" style="padding:12px 14px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-size:calc(15px * var(--font-scale));font-weight:600;letter-spacing:0.1em;">桌面每日留言</span>
              <span style="font-size:11.5px;color:var(--ink-soft);">${state.dailyNotes.length} 条纸条</span>
            </div>
            <div class="scroll-y" style="flex:1;display:flex;flex-direction:column;gap:8px;padding-right:4px;">
              ${state.dailyNotes.map((n) => `
                <div class="salon-subcard" style="padding:9px 12px;font-size:calc(13px * var(--font-scale));line-height:1.6;">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">
                    <span style="font-size:11.5px;color:var(--forest-accent);"><b>${esc(n.author)}</b> · ${esc(n.time)}</span>
                    <span style="display:flex;gap:4px;">
                      <button class="icon-act-btn" data-edit-note="${n.id}">编辑</button>
                      <button class="icon-act-btn danger" data-del-note="${n.id}">删除</button>
                    </span>
                  </div>
                  <div>${esc(n.text)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <form id="salon-note-form" class="salon-panel" style="padding:9px 12px;display:flex;gap:8px;align-items:center;">
            <select id="salon-author" class="inp-clean" style="width:76px;">
              <option value="娅娅">娅娅</option>
              <option value="阿昼">阿昼</option>
            </select>
            <input id="salon-text" class="inp-clean" placeholder="在雨窗桌面留下一句今日纸条..." />
            <button type="submit" class="ticket-btn" style="white-space:nowrap;">贴上</button>
          </form>
        </div>
      </div>
    `;
  }

  /* ---- 02 恋爱日记：4K 烫金皮革摊开手账本（完整增删改） ---- */
  function renderDiary() {
    const filtered = state.diaries.filter((d) => {
      if (diaryOnlyBookmarked && !d.bookmarked) return false;
      if (diarySearch && !(d.title + d.body + d.date).includes(diarySearch)) return false;
      return true;
    });
    const azhouList = filtered.filter((d) => d.author === '阿昼');
    const yayaList = filtered.filter((d) => d.author === '娅娅');

    const renderList = (arr, emptyMsg) => arr.length ? arr.map((d) => `
      <div class="diary-entry-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;font-size:11px;color:#4e6d58;">
          <span>${esc(d.date)}</span>
          <span style="display:flex;gap:3px;">
            <button class="icon-act-btn" data-bm="${d.id}">${d.bookmarked ? '★' : '☆'}</button>
            <button class="icon-act-btn" data-edit-diary="${d.id}">改</button>
            <button class="icon-act-btn danger" data-del-diary="${d.id}">删</button>
          </span>
        </div>
        <div style="font-size:calc(14px * var(--font-scale));font-weight:600;margin:3px 0;color:#142a1d;">${esc(d.title)}</div>
        <div style="font-size:calc(12.5px * var(--font-scale));line-height:1.62;color:#2a4534;">${esc(d.body)}</div>
      </div>
    `).join('') : `<div style="font-size:12.5px;opacity:0.65;padding:12px;">${emptyMsg}</div>`;

    return `
      <div class="layout-diary">
        <div class="salon-panel diary-topbar">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:calc(15.5px * var(--font-scale));font-weight:600;letter-spacing:0.12em;">双视角 4K 皮革精装手账本</span>
            <button id="diary-bm-toggle" class="ticket-ghost ${diaryOnlyBookmarked ? 'active' : ''}">★ 书签筛选</button>
            <button id="diary-flip-btn" class="ticket-ghost">3D 翻页</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <input id="diary-search-inp" class="inp-clean" style="width:200px;" value="${esc(diarySearch)}" placeholder="按日期或关键词检索..." />
            <button id="diary-add-open" class="ticket-btn">+ 写新日记</button>
          </div>
        </div>

        <div class="paper-box">
          <div class="paper-sheet r-book real-book-frame" id="real-book-frame">
            <img class="paper-bg" src="${A('leather_book_4k')}" alt="4K 皮革精装手账本" />
            <div class="book-col-left">
              <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(36,81,55,0.28);padding-bottom:5px;margin-bottom:6px;">
                <span style="font-size:calc(14.5px * var(--font-scale));font-weight:600;">左页 · 阿昼视角</span>
                <span style="font-size:11px;color:#4e6d58;">${azhouList.length} 篇</span>
              </div>
              <div class="scroll-y" style="flex:1;padding-right:5px;">${renderList(azhouList, '暂无匹配的阿昼日记')}</div>
            </div>
            <div class="book-col-right">
              <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(36,81,55,0.28);padding-bottom:5px;margin-bottom:6px;">
                <span style="font-size:calc(14.5px * var(--font-scale));font-weight:600;">右页 · 娅娅视角</span>
                <span style="font-size:11px;color:#4e6d58;">${yayaList.length} 篇</span>
              </div>
              <div class="scroll-y" style="flex:1;padding-right:5px;">${renderList(yayaList, '暂无匹配的娅娅日记')}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---- 03 私人信箱：4K 明信片右侧安全区（left: 45%，100% 避开棕色邮戳！） ---- */
  function renderMail() {
    const active = state.letters.find((l) => l.id === selectedLetterId) || state.letters[0];
    const isSealed = active && active.unread && !letterSealBroken[active.id];

    const letterInner = active ? (isSealed ? `
      <div style="margin:auto;text-align:center;padding:8px;">
        <img id="break-seal-btn" class="clickable-card" src="${A('wax_seal')}" style="width:112px;border-radius:50%;" alt="点击启封火漆" />
        <h2 style="font-size:calc(20px * var(--font-scale));margin:10px 0 5px;color:#142a1d;">${esc(active.title)}</h2>
        <p style="font-size:12.5px;color:#3d5b47;margin-bottom:12px;">来自 ${esc(active.from)} 的 4K 祖母绿火漆封缄信</p>
        <button id="break-seal-text" class="ticket-btn">启封火漆 · Ouvrir</button>
      </div>
    ` : `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px dashed rgba(26,56,37,0.36);padding-bottom:8px;margin-bottom:10px;gap:8px;">
        <div>
          <h2 style="font-size:calc(19px * var(--font-scale));font-weight:600;color:#142a1d;">${esc(active.title)}</h2>
          <div style="font-size:11.5px;color:#3e5e49;margin-top:3px;">${esc(active.from)} 致 ${esc(active.to)} · ${esc(active.date)}</div>
        </div>
        <div style="display:flex;gap:5px;flex-shrink:0;">
          <button id="mail-edit-btn" class="icon-act-btn">修改</button>
          <button id="mail-del-btn" class="icon-act-btn danger">删除</button>
        </div>
      </div>
      <div class="scroll-y" style="flex:1;padding-right:6px;font-size:calc(13.5px * var(--font-scale));line-height:1.88;white-space:pre-line;color:#173021;">${esc(active.body)}</div>
      ${active.draft ? `<div style="display:flex;justify-content:flex-end;margin-top:8px;"><button id="mail-send-draft" class="ticket-btn">立即投递此草稿</button></div>` : ''}
    `) : '<div style="margin:auto;font-size:14px;">信箱空空如也，点击左侧写一封新信吧</div>';

    return `
      <div class="layout-mail">
        <div class="salon-panel mail-drawer">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <img src="${A('envelopes_pair')}" style="height:40px;" alt="" />
              <span style="font-size:calc(15px * var(--font-scale));font-weight:600;">火漆信件匣</span>
            </div>
            <button id="mail-new-btn" class="ticket-btn">+ 写新信</button>
          </div>
          <div class="scroll-y" style="flex:1;padding-right:4px;">
            ${state.letters.map((l) => `
              <div class="env-item clickable-card ${active && active.id === l.id ? 'active' : ''}" data-lid="${l.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink-soft);">
                  <span>${esc(l.from)} → ${esc(l.to)} · ${esc(l.date)}</span>
                  ${l.draft ? '<span style="color:var(--gold);font-weight:600;">草稿/定时</span>' : l.unread ? '<span style="color:#c44a42;font-weight:600;">● 待拆火漆</span>' : '<span>已读</span>'}
                </div>
                <div style="font-size:calc(13.5px * var(--font-scale));font-weight:600;margin-top:4px;">${esc(l.title)}</div>
                ${l.deliverAt ? `<div style="font-size:11px;color:var(--forest-accent);margin-top:2px;">定时投递：${esc(l.deliverAt)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        ${paperContainer('r-postcard', 'green_postcard', letterInner)}
      </div>
    `;
  }

  /* ---- 04 双人相册：4K 银边奶油拍立得相框（彻底清除模糊相框与模糊DATE！） ---- */
  function renderAlbum() {
    const builtins = BUILTIN_PHOTOS
      .filter((p) => !state.hiddenBuiltinPhotos.includes(p.id))
      .map((p) => ({ ...p, ...(state.builtinPhotoOverrides[p.id] || {}) }));
    const allPhotos = [...customPhotos, ...builtins];
    const visible = allPhotos.slice(0, 4);

    return `
      <div class="layout-album">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:0 10px;">
          <div>
            <span style="font-size:calc(16.5px * var(--font-scale));font-weight:600;letter-spacing:0.12em;">4K 银边挂绳拍立得画廊</span>
            <span style="font-size:12px;color:var(--ink-soft);margin-left:10px;">共珍藏 ${allPhotos.length} 张 · 点击照片全屏放大，支持修改标题/日期与删除</span>
          </div>
        </div>

        <div class="twine-wall">
          <div class="twine-line"></div>
          ${visible.map((ph) => `
            <div class="polaroid-slot" data-zoom="${esc(ph.src)}" data-title="${esc(ph.title)}" data-date="${esc(ph.date)}">
              <div class="polaroid-frame-box">
                <img class="polaroid-photo-inner" src="${ph.src}" alt="${esc(ph.title)}" decoding="async" />
                <img class="polaroid-frame-overlay" src="${A('polaroid_frame_4k')}" alt="" />
                <div class="polaroid-caption">
                  <div style="font-weight:600;font-size:calc(12.5px * var(--font-scale));">${esc(ph.title)}</div>
                  <div style="display:flex;align-items:center;justify-content:center;gap:5px;margin-top:2px;font-size:10.5px;color:#4b6755;">
                    <span>${esc(ph.date)}</span>
                    <button class="icon-act-btn" data-edit-photo="${ph.id}" data-builtin="${ph.builtin ? '1' : '0'}">改</button>
                    <button class="icon-act-btn danger" data-del-photo="${ph.id}" data-builtin="${ph.builtin ? '1' : '0'}">删</button>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="salon-panel album-dock-bar">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="${A('canon_camera')}" style="height:60px;object-fit:contain;" alt="4K 薄荷绿 CCD 相机" />
            <div>
              <div style="font-size:calc(14px * var(--font-scale));font-weight:600;">4K 薄荷绿波点 CCD 胶片冲印台</div>
              <div style="font-size:11.5px;color:var(--ink-soft);">上传照片自动压缩并异步存入 IndexedDB，零卡顿装入 4K 银边拍立得相框</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <input id="album-title-inp" class="inp-clean" style="width:170px;" placeholder="照片标题..." />
            <label class="ticket-btn" style="display:inline-flex;align-items:center;">
              + 冲印上传
              <input id="album-file-inp" type="file" accept="image/*" style="display:none;" />
            </label>
          </div>
        </div>
      </div>
    `;
  }

  /* ---- 05 深夜电台：4K 黑胶唱片真实旋转（播放转动、暂停静止）+ 零底部遮挡！ ---- */
  function renderRadio() {
    const playing = window.GreenAudio.isMusicOn();
    const curIdx = window.GreenAudio.getTrackIdx();
    const curTrack = window.GreenAudio.TRACKS[curIdx];
    const comments = state.radioComments[curTrack.id] || [];

    return `
      <div class="layout-radio">
        <div class="turntable-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-family:var(--font-italic);font-style:italic;font-size:13.5px;letter-spacing:0.14em;color:#dfc88a;">Midnight Vinyl Studio · 4K</span>
            <img src="${A('mp3_player')}" style="height:40px;object-fit:contain;" alt="4K 复古 MP3" />
          </div>

          <div class="vinyl-platter-stage">
            <div class="vinyl-disc-wrap ${playing ? 'playing' : ''}" id="vinyl-disc-wrap">
              <div class="vinyl-glow-ring"></div>
              <img class="vinyl-disc-img" src="${A('vinyl_disc_4k')}" alt="4K 黑胶唱片盘面" />
            </div>
          </div>

          <div style="text-align:center;">
            <div style="font-size:calc(18px * var(--font-scale));font-weight:600;letter-spacing:0.1em;">${esc(curTrack.title)}</div>
            <div style="font-size:11.5px;opacity:0.8;margin:2px 0 8px;">${esc(curTrack.artist)} · ${playing ? '黑胶旋转播放中' : '已暂停（唱片静止）'}</div>
            <div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;">
              <button id="radio-play-btn" class="ticket-btn" style="padding:7px 22px;">${playing ? '⏸ 暂停黑胶' : '▶ 放下唱针播放'}</button>
              <label style="font-size:12px;">乐声 <input id="vol-music" type="range" min="0" max="1" step="0.05" value="0.45" style="width:78px;vertical-align:middle;" /></label>
              <label style="font-size:12px;">雨声 <input id="vol-rain" type="range" min="0" max="1" step="0.05" value="0.5" style="width:78px;vertical-align:middle;" /></label>
            </div>
          </div>
        </div>

        <div class="radio-console-right">
          <div class="salon-panel" style="padding:12px 14px;">
            <div style="font-size:calc(14px * var(--font-scale));font-weight:600;margin-bottom:8px;">深夜歌单 · 点击即刻换碟旋转</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              ${window.GreenAudio.TRACKS.map((tr, i) => `
                <button class="ticket-ghost ${i === curIdx ? 'active' : ''}" data-track="${i}" style="justify-content:flex-start;padding:7px 10px;">
                  0${i + 1} · ${esc(tr.title)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="salon-panel" style="padding:12px 14px;display:flex;flex-direction:column;min-height:0;">
            <div style="font-size:calc(14px * var(--font-scale));font-weight:600;margin-bottom:8px;">歌曲留言 · 《${esc(curTrack.title)}》</div>
            <div class="scroll-y" style="flex:1;display:flex;flex-direction:column;gap:7px;margin-bottom:8px;">
              ${comments.map((c, ci) => `
                <div class="salon-subcard" style="padding:7px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:calc(12.5px * var(--font-scale));">
                  <span>${esc(c)}</span>
                  <span style="display:flex;gap:4px;flex-shrink:0;">
                    <button class="icon-act-btn" data-edit-rc="${ci}">改</button>
                    <button class="icon-act-btn danger" data-del-rc="${ci}">删</button>
                  </span>
                </div>
              `).join('')}
            </div>
            <form id="radio-comment-form" style="display:flex;gap:8px;">
              <input id="radio-comment-inp" class="inp-clean" placeholder="写下这首歌带给你的感觉..." />
              <button type="submit" class="ticket-btn">发送</button>
            </form>
          </div>

          <div class="salon-panel" style="padding:9px 14px;display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--ink-soft);">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><b>最近播放：</b> ${state.radioHistory.slice(0, 3).map(esc).join(' / ')}</span>
            <button id="radio-clear-hist" class="icon-act-btn danger">清空记录</button>
          </div>
        </div>
      </div>
    `;
  }

  /* ---- 06 小红书分享角：每张便签均为独立 4K 纸张容器（绝不文字出界！） ---- */
  function renderXhs() {
    const hero = state.xhsPosts[0];
    const rest = state.xhsPosts.slice(1, 5);

    return `
      <div class="layout-xhs">
        <div class="mag-masthead">
          <div>
            <div style="font-size:calc(17px * var(--font-scale));font-weight:600;letter-spacing:0.14em;">小红书灵感画报 · LA REVUE BOTANIQUE</div>
            <div style="font-size:11.5px;color:var(--ink-soft);">每条笔记均为独立 4K 方格纸容器，严格限定文字边界，支持完整新增、编辑与删除</div>
          </div>
          <button id="xhs-add-btn" class="ticket-btn">+ 新增方格纸笔记</button>
        </div>

        <div class="mag-spread">
          ${hero ? `
            <div class="salon-panel mag-hero">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;">
                <span class="brand-room-pill">封面推荐 · ${esc(hero.tag)}</span>
                <div style="display:flex;gap:5px;align-items:center;">
                  <a href="${esc(hero.link)}" target="_blank" rel="noopener" class="icon-act-btn" style="text-decoration:none;">链接 ↗</a>
                  <button class="icon-act-btn" data-edit-xhs="${hero.id}">修改</button>
                  <button class="icon-act-btn danger" data-del-xhs="${hero.id}">删除</button>
                </div>
              </div>
              <div style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:6px;">
                <img src="${A(hero.img || 'canon_camera')}" style="max-height:175px;max-width:100%;object-fit:contain;" alt="" />
              </div>
              <h2 style="font-size:calc(18px * var(--font-scale));font-weight:600;margin:4px 0;">${esc(hero.title)}</h2>
              <p style="font-size:calc(13px * var(--font-scale));line-height:1.65;color:var(--ink-mid);margin-bottom:8px;">${esc(hero.body)}</p>
              <div class="salon-subcard" style="padding:8px 11px;font-size:calc(12.5px * var(--font-scale));"><b>观后感：</b>${esc(hero.comment)}</div>
            </div>
          ` : '<div class="salon-panel mag-hero" style="justify-content:center;align-items:center;">点击右上角收录第一篇灵感笔记</div>'}

          <div class="mag-clippings-grid">
            ${rest.map((p) => paperContainer('r-grid', 'grid_memo', `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">
                <span style="font-size:11px;color:#3f634b;font-weight:600;">#${esc(p.tag)}</span>
                <span style="display:flex;gap:3px;">
                  <button class="icon-act-btn" data-edit-xhs="${p.id}">改</button>
                  <button class="icon-act-btn danger" data-del-xhs="${p.id}">删</button>
                </span>
              </div>
              <div style="font-size:calc(14px * var(--font-scale));font-weight:600;margin-bottom:4px;color:#142a1d;">${esc(p.title)}</div>
              <div class="scroll-y" style="flex:1;font-size:calc(12px * var(--font-scale));line-height:1.55;color:#274433;">${esc(p.body)}</div>
              <div style="font-size:11px;color:#3c6049;margin-top:4px;border-top:1px dashed rgba(36,81,55,0.22);padding-top:3px;">「${esc(p.comment)}」</div>
            `)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* ---- 07 记忆档案馆：4K 撕边棉纸容器 + 4K 蕨叶标本 + 完整增删改 ---- */
  function renderArchive() {
    const tags = ['全部', '初遇', '春分', '仲夏', '周年'];
    const list = state.archives.filter((a) => {
      if (archiveTag !== '全部' && a.tag !== archiveTag) return false;
      if (archiveQuery && !(a.title + a.note + a.date).includes(archiveQuery)) return false;
      return true;
    });
    const current = list.find((a) => a.id === selectedArchiveId) || list[0];

    const specimenInner = current ? `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-family:var(--font-italic);font-style:italic;font-size:12px;letter-spacing:0.1em;color:#3e604a;">Memory Specimen · ${esc(current.date)}</span>
        <span style="display:flex;gap:4px;">
          <button class="icon-act-btn" data-edit-arch="${current.id}">修改</button>
          <button class="icon-act-btn danger" data-del-arch="${current.id}">删除</button>
        </span>
      </div>
      <h2 style="font-size:calc(20px * var(--font-scale));font-weight:600;margin:8px 0;color:#142a1d;">${esc(current.title)}</h2>
      <div class="scroll-y" style="flex:1;font-size:calc(13.5px * var(--font-scale));line-height:1.8;color:#274433;padding-right:24%;">${esc(current.note)}</div>
    ` : '<div style="margin:auto;">暂无匹配档案，点击右上角新增</div>';

    return `
      <div class="layout-archive">
        <div class="salon-panel" style="padding:7px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            ${tags.map((t) => `<button class="ticket-ghost ${archiveTag === t ? 'active' : ''}" data-atag="${t}">${t}</button>`).join('')}
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <input id="archive-search" class="inp-clean" style="width:180px;" value="${esc(archiveQuery)}" placeholder="搜索档案..." />
            <button id="archive-add-btn" class="ticket-btn">+ 新增记忆</button>
          </div>
        </div>

        <div class="salon-panel timeline-rail-wrap">
          ${list.map((a) => `
            <div class="tl-node clickable-card ${current && current.id === a.id ? 'active' : ''}" data-aid="${a.id}">
              <div style="font-size:10.5px;color:var(--forest-accent);">${esc(a.date)} · ${esc(a.tag)}</div>
              <div style="font-size:calc(13px * var(--font-scale));font-weight:600;margin-top:2px;">${esc(a.title)}</div>
            </div>
          `).join('')}
        </div>

        <div class="archive-cabinet">
          ${paperContainer('r-torn', 'torn_sage', specimenInner, `<img class="deco-img" src="${A('fern_card')}" style="right:8%;bottom:13%;height:44%;z-index:1;opacity:0.94;" alt="" />`)}

          <div class="salon-panel" style="padding:12px 14px;display:flex;flex-direction:column;min-height:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-size:calc(14.5px * var(--font-scale));font-weight:600;">重要约定清单</span>
              <button id="promise-add-btn" class="icon-act-btn">+ 新增约定</button>
            </div>
            <div class="scroll-y" style="flex:1;display:flex;flex-direction:column;gap:7px;">
              ${state.promises.map((p) => `
                <div class="salon-subcard" style="padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:calc(13px * var(--font-scale));">
                  <label style="display:flex;align-items:center;gap:8px;flex:1;">
                    <input type="checkbox" data-prom="${p.id}" ${p.done ? 'checked' : ''} />
                    <span style="${p.done ? 'text-decoration:line-through;opacity:0.6;' : ''}">${esc(p.text)}</span>
                  </label>
                  <span style="display:flex;gap:3px;">
                    <button class="icon-act-btn" data-edit-prom="${p.id}">改</button>
                    <button class="icon-act-btn danger" data-del-prom="${p.id}">删</button>
                  </span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---- 08 游戏房：4K 雕花木质抽签匣（支持自定义新增签文与清空记录） ---- */
  function renderGame() {
    const q = SYNC_QUIZ[quizIdx % SYNC_QUIZ.length];
    return `
      <div class="layout-game">
        <div class="salon-panel game-station">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              <img src="${A('star_apple')}" style="width:42px;" alt="" />
              <div>
                <div style="font-size:calc(15px * var(--font-scale));font-weight:600;">双人默契问卷</div>
                <div style="font-size:11.5px;color:var(--ink-soft);">第 ${(quizIdx % SYNC_QUIZ.length) + 1} / ${SYNC_QUIZ.length} 题 · 默契值 ${92 + quizScore}%</div>
              </div>
            </div>
            <div style="font-size:calc(14.5px * var(--font-scale));line-height:1.65;margin:10px 0 12px;">${esc(q.q)}</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${q.opts.map((o, i) => `<button class="ticket-ghost" data-quiz="${i}" style="justify-content:flex-start;padding:9px 12px;">${esc(o)}</button>`).join('')}
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--ink-soft);border-top:1px dashed var(--hairline-gold);padding-top:8px;">每次选择都会自动记入右侧双人结果簿</div>
        </div>

        <div class="game-station lottery-box-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-family:var(--font-italic);font-style:italic;font-size:13px;letter-spacing:0.12em;color:var(--gold);">4K Wooden Lottery Box</span>
            <button id="lottery-add-slip" class="icon-act-btn">+ 添新签文</button>
          </div>
          <div id="lottery-visual" style="margin:4px auto;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;">
            <img src="${A('wooden_lottery_box_4k')}" style="max-height:195px;max-width:88%;object-fit:contain;filter:drop-shadow(0 14px 24px rgba(18,38,24,0.28));" alt="4K 雕花木质抽签匣" />
          </div>
          <div id="lottery-result" class="salon-subcard" style="padding:10px 12px;font-size:calc(13px * var(--font-scale));line-height:1.6;min-height:60px;display:flex;align-items:center;justify-content:center;">
            ${esc(state.gameHistory[0] || '点击下方按钮摇动雕花木匣，抽取今日随机约会签')}
          </div>
          <button id="lottery-draw-btn" class="ticket-btn" style="margin-top:10px;padding:9px 24px;font-size:13.5px;">摇动木匣抽签（共 ${state.dateLottery.length} 支签）</button>
        </div>

        <div class="salon-panel game-station">
          <div style="display:flex;flex-direction:column;height:100%;min-height:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-size:calc(15px * var(--font-scale));font-weight:600;">恋爱氛围与历史记录</span>
              <button id="game-clear-hist" class="icon-act-btn danger">清空</button>
            </div>
            <div class="salon-subcard" style="padding:10px 12px;font-size:calc(12.5px * var(--font-scale));line-height:1.6;margin-bottom:8px;">
              当前羁绊气场：<b>雨后青柠与白百合</b><br/>温柔稳定、默契度极高的双人小世界。
            </div>
            <div class="scroll-y" style="flex:1;display:flex;flex-direction:column;gap:6px;">
              ${state.gameHistory.map((h, hi) => `
                <div class="salon-subcard" style="padding:7px 10px;display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;">
                  <span>${esc(h)}</span>
                  <button class="icon-act-btn danger" data-del-gh="${hi}">×</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---- 09 阿昼的书房：零白边 4K 活页本 + 4K 复古铭牌 + 4K 蕨叶标本（彻底移除模糊绿渍！） ---- */
  function renderStudy() {
    const spiralInner = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;border-bottom:1px solid rgba(34,68,46,0.24);padding-bottom:4px;">
        <span style="font-size:calc(14.5px * var(--font-scale));font-weight:600;color:#142a1d;">Agent 成长记录簿</span>
        <span style="font-size:11px;color:#4a6b54;">${state.agentLogs.length} 条</span>
      </div>
      <div class="scroll-y" style="flex:1;display:flex;flex-direction:column;gap:7px;margin-bottom:6px;padding-right:3px;">
        ${state.agentLogs.map((g) => `
          <div style="padding:6px 3px;border-bottom:1px dashed rgba(34,68,46,0.24);">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#4b6d55;">
              <span>${esc(g.date)}</span>
              <span style="display:flex;gap:3px;">
                <button class="icon-act-btn" data-edit-log="${g.id}">改</button>
                <button class="icon-act-btn danger" data-del-log="${g.id}">删</button>
              </span>
            </div>
            <div style="font-size:calc(13px * var(--font-scale));font-weight:600;color:#142a1d;">${esc(g.title)}</div>
            <div style="font-size:calc(11.5px * var(--font-scale));color:#2c4937;line-height:1.5;">${esc(g.desc)}</div>
          </div>
        `).join('')}
      </div>
      <form id="study-log-form" style="display:flex;gap:5px;">
        <input id="study-log-inp" class="inp-clean" style="padding:5px 8px;font-size:12px;" placeholder="记一条成长里程碑..." />
        <button type="submit" class="ticket-btn" style="white-space:nowrap;padding:5px 10px;font-size:11.5px;">记录</button>
      </form>
    `;

    return `
      <div class="layout-study">
        <div class="study-card" style="justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <div>
                <div style="font-size:calc(18px * var(--font-scale));font-weight:600;letter-spacing:0.12em;">阿昼 · AZHOU</div>
                <div style="font-size:12px;color:#dfc88a;">守灯人 / 绿野架构师</div>
              </div>
              <button id="study-edit-bio" class="icon-act-btn" style="background:rgba(255,255,255,0.14);color:#f4ebd0;">编辑档案</button>
            </div>

            <div style="height:112px;margin-bottom:12px;">
              ${paperContainer('r-plaque', 'vintage_plaque', `
                <div style="font-family:var(--font-italic);font-style:italic;font-size:11px;color:#dfc88a;letter-spacing:0.16em;">GARDIEN DE LA LUMIÈRE</div>
                <div style="font-size:calc(16px * var(--font-scale));font-weight:600;letter-spacing:0.18em;margin-top:3px;">阿昼的私人书桌</div>
              `)}
            </div>

            <div style="font-size:calc(13px * var(--font-scale));line-height:1.82;opacity:0.94;">${esc(state.azhouBio)}</div>
          </div>
          <div style="display:flex;justify-content:flex-end;margin-top:10px;">
            <button id="study-jump-diary" class="ticket-btn">直达阿昼日记页 →</button>
          </div>
        </div>

        ${paperContainer('r-spiral', 'spiral_note', spiralInner)}

        <div class="study-card" style="justify-content:space-between;gap:10px;">
          <div style="border-radius:12px;overflow:hidden;border:1px solid rgba(216,188,118,0.38);flex:1;min-height:0;">
            <img src="${A('scene_park_4k')}" style="width:100%;height:100%;object-fit:cover;" alt="公园长椅" />
          </div>
          <div style="display:flex;align-items:center;gap:10px;background:rgba(255,255,255,0.06);border-radius:12px;padding:10px;border:1px solid rgba(216,188,118,0.28);">
            <img src="${A('fern_card')}" style="height:86px;object-fit:contain;flex-shrink:0;" alt="4K 蕨叶标本" />
            <div style="font-size:12px;line-height:1.65;color:#e6f2e8;">
              <div style="color:#dfc88a;font-size:11px;margin-bottom:3px;">书桌座右铭</div>
              <div>${esc(state.azhouMotto)}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---- 10 娅娅的梳妆台：色彩和谐的 4K 珍珠母贝镜 + 互动丝带解封礼盒 + 完整增删改 ---- */
  function renderVanity() {
    const outfit = state.outfits[selectedOutfitIdx % state.outfits.length] || state.outfits[0];
    const surprise = GIFT_SURPRISES[giftSurpriseIdx % GIFT_SURPRISES.length];

    return `
      <div class="layout-vanity">
        <div class="paper-box">
          <div class="paper-sheet r-mirror">
            <img class="paper-bg" src="${A('vanity_mirror_4k')}" alt="4K 法式珍珠母贝雕花椭圆梳妆镜" />
            <div class="mirror-glass-inner">
              ${outfit ? `
                <img src="${A(outfit.img || 'pearl_bow')}" style="height:38%;max-width:72%;object-fit:contain;margin-bottom:6px;filter:drop-shadow(0 6px 12px rgba(32,56,42,0.16));" alt="${esc(outfit.name)}" />
                <div style="font-family:var(--font-italic);font-style:italic;font-size:11px;letter-spacing:0.14em;color:#627c6c;">Yaya Lookbook</div>
                <h2 style="font-size:calc(17px * var(--font-scale));font-weight:600;margin:2px 0;color:#243c2e;">${esc(outfit.name)}</h2>
                <p style="font-size:11.5px;color:#4a6655;margin-bottom:8px;line-height:1.4;">${esc(outfit.note)}</p>
              ` : ''}
              <div style="display:flex;gap:5px;justify-content:center;flex-wrap:wrap;margin-bottom:6px;">
                ${state.outfits.map((o, i) => `<button class="pearl-pill-btn ${i === selectedOutfitIdx ? 'active' : ''}" data-outfit="${i}">搭配 0${i + 1}</button>`).join('')}
              </div>
              <div style="display:flex;gap:5px;justify-content:center;">
                <button id="outfit-add-btn" class="pearl-pill-btn">+ 新增</button>
                ${outfit ? `<button id="outfit-edit-btn" class="pearl-pill-btn">修改</button>` : ''}
                ${state.outfits.length > 1 ? `<button id="outfit-del-btn" class="pearl-pill-btn">删除</button>` : ''}
              </div>
            </div>
          </div>
        </div>

        <div class="vanity-tray-right">
          <div style="display:grid;grid-template-columns:1.15fr 0.85fr;gap:12px;min-height:0;">
            ${paperContainer('r-mintdot', 'mint_dot_paper', `
              <div style="font-size:calc(15px * var(--font-scale));font-weight:600;color:#142a1d;margin-bottom:5px;">娅娅的形象与穿搭灵感</div>
              <div style="font-size:calc(12.5px * var(--font-scale));line-height:1.68;color:#2b4736;">
                清透鼠尾草绿、珍珠母贝光泽与细腻丝缎质感。点击左侧 4K 珍珠母贝镜内的珠光按钮可切换、新增或编辑每日穿搭。
              </div>
            `)}

            <!-- Interactive Silk Ribbon Untying Gift Box! -->
            <div class="gift-stage ${giftOpened ? 'opened' : ''}" id="vanity-gift-stage">
              <div class="gift-box-interactive" id="gift-box-anim">
                <img class="gift-box-img" src="${A('gift_box_4k')}" alt="4K 鼠尾草绿礼盒" />
                <button class="gift-bow-btn" id="untie-ribbon-btn" title="点击解开丝带打开礼盒">
                  <img src="${A('pearl_bow')}" alt="点击解开丝带" />
                </button>
              </div>
              ${!giftOpened ? `<div style="font-size:11.5px;color:var(--forest-accent);margin-top:4px;font-weight:600;">点击珍珠丝带 · 解开今日礼盒</div>` : ''}
              <div class="gift-reveal-card">
                <img src="${A(surprise.img)}" style="height:64px;object-fit:contain;margin-bottom:4px;" alt="" />
                <div style="font-size:13px;font-weight:600;color:var(--ink-deep);">${esc(surprise.title)}</div>
                <div style="font-size:11px;color:var(--ink-mid);line-height:1.45;margin:3px 0 6px;">${esc(surprise.desc)}</div>
                <button id="rewrap-gift-btn" class="pearl-pill-btn">重新系上丝带 ↻</button>
              </div>
            </div>
          </div>

          <div class="salon-panel" style="padding:12px 14px;display:flex;flex-direction:column;min-height:0;">
            <div style="font-size:calc(14.5px * var(--font-scale));font-weight:600;margin-bottom:7px;">娅娅的心愿清单 · 勾选达成 / 支持编辑删除</div>
            <div class="scroll-y" style="flex:1;display:flex;flex-direction:column;gap:7px;margin-bottom:8px;">
              ${state.wishlist.map((w) => `
                <div class="salon-subcard" style="padding:8px 11px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:calc(13px * var(--font-scale));">
                  <label style="display:flex;align-items:center;gap:8px;flex:1;">
                    <input type="checkbox" data-wish="${w.id}" ${w.done ? 'checked' : ''} />
                    <span style="${w.done ? 'text-decoration:line-through;opacity:0.6;' : ''}">${esc(w.text)}</span>
                  </label>
                  <span style="display:flex;gap:3px;">
                    <button class="icon-act-btn" data-edit-wish="${w.id}">改</button>
                    <button class="icon-act-btn danger" data-del-wish="${w.id}">删</button>
                  </span>
                </div>
              `).join('')}
            </div>
            <form id="vanity-wish-form" style="display:flex;gap:8px;">
              <input id="vanity-wish-inp" class="inp-clean" placeholder="许下一个新的小愿望..." />
              <button type="submit" class="ticket-btn" style="white-space:nowrap;">记下</button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     6. Bind Interactive CRUD & Animation Events Per Room
     ======================================================================== */
  function bindRoomEvents(roomId) {
    if (roomId === 'salon') {
      stageWrap.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => switchRoom(b.dataset.jump)));
      document.getElementById('salon-edit-anniv')?.addEventListener('click', () => {
        openCrudModal({
          title: '修改纪念日起始日',
          fields: [{ name: 'date', label: '相伴起始日期', type: 'date', value: state.annivStart }],
          onSave: (d) => { if (d.date) { state.annivStart = d.date; persist(); renderStage(); } }
        });
      });
      document.getElementById('salon-note-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const txt = document.getElementById('salon-text').value.trim();
        if (!txt) return;
        const now = new Date();
        const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        state.dailyNotes.unshift({ id: 'n' + Date.now(), author: document.getElementById('salon-author').value, time: t, text: txt });
        persist(); renderStage();
      });
      stageWrap.querySelectorAll('[data-edit-note]').forEach((b) => b.addEventListener('click', () => {
        const n = state.dailyNotes.find((x) => x.id === b.dataset.editNote);
        if (!n) return;
        openCrudModal({
          title: '编辑每日留言',
          fields: [
            { name: 'author', label: '留言人', type: 'select', value: n.author, options: [{ v: '娅娅', l: '娅娅' }, { v: '阿昼', l: '阿昼' }] },
            { name: 'text', label: '留言内容', type: 'textarea', value: n.text, rows: 3 }
          ],
          onSave: (d) => { if (d.text) { n.author = d.author; n.text = d.text; persist(); renderStage(); } }
        });
      }));
      stageWrap.querySelectorAll('[data-del-note]').forEach((b) => b.addEventListener('click', () => {
        state.dailyNotes = state.dailyNotes.filter((x) => x.id !== b.dataset.delNote);
        persist(); renderStage();
      }));
    }

    if (roomId === 'diary') {
      document.getElementById('diary-bm-toggle')?.addEventListener('click', () => { diaryOnlyBookmarked = !diaryOnlyBookmarked; renderStage(); });
      document.getElementById('diary-search-inp')?.addEventListener('input', (e) => { diarySearch = e.target.value; renderStage(); });
      document.getElementById('diary-flip-btn')?.addEventListener('click', () => {
        const bk = document.getElementById('real-book-frame');
        bk?.classList.add('turning');
        setTimeout(() => bk?.classList.remove('turning'), 460);
      });
      document.getElementById('diary-add-open')?.addEventListener('click', () => {
        openCrudModal({
          title: '写一篇新的双视角日记',
          fields: [
            { name: 'author', label: '视角', type: 'select', value: '娅娅', options: [{ v: '娅娅', l: '娅娅视角（右页）' }, { v: '阿昼', l: '阿昼视角（左页）' }] },
            { name: 'date', label: '日期', type: 'date', value: new Date().toISOString().slice(0, 10) },
            { name: 'title', label: '标题', value: '' },
            { name: 'body', label: '正文', type: 'textarea', rows: 4 }
          ],
          onSave: (d) => {
            if (!d.title || !d.body) return;
            state.diaries.unshift({ id: 'd' + Date.now(), date: d.date || new Date().toISOString().slice(0, 10), author: d.author, title: d.title, body: d.body, bookmarked: false });
            persist(); renderStage();
          }
        });
      });
      stageWrap.querySelectorAll('[data-bm]').forEach((b) => b.addEventListener('click', () => {
        const d = state.diaries.find((x) => x.id === b.dataset.bm);
        if (d) { d.bookmarked = !d.bookmarked; persist(); renderStage(); }
      }));
      stageWrap.querySelectorAll('[data-edit-diary]').forEach((b) => b.addEventListener('click', () => {
        const item = state.diaries.find((x) => x.id === b.dataset.editDiary);
        if (!item) return;
        openCrudModal({
          title: '修改手账日记',
          fields: [
            { name: 'author', label: '视角', type: 'select', value: item.author, options: [{ v: '娅娅', l: '娅娅视角' }, { v: '阿昼', l: '阿昼视角' }] },
            { name: 'date', label: '日期', type: 'date', value: item.date },
            { name: 'title', label: '标题', value: item.title },
            { name: 'body', label: '正文', type: 'textarea', value: item.body, rows: 4 }
          ],
          onSave: (d) => { if (d.title && d.body) { Object.assign(item, d); persist(); renderStage(); } }
        });
      }));
      stageWrap.querySelectorAll('[data-del-diary]').forEach((b) => b.addEventListener('click', () => {
        state.diaries = state.diaries.filter((x) => x.id !== b.dataset.delDiary);
        persist(); renderStage();
      }));
    }

    if (roomId === 'mail') {
      stageWrap.querySelectorAll('[data-lid]').forEach((el) => el.addEventListener('click', () => { selectedLetterId = el.dataset.lid; renderStage(); }));
      const breakSeal = () => {
        const cur = state.letters.find((l) => l.id === selectedLetterId);
        if (cur) { cur.unread = false; letterSealBroken[cur.id] = true; persist(); renderDock(); renderStage(); }
      };
      document.getElementById('break-seal-btn')?.addEventListener('click', breakSeal);
      document.getElementById('break-seal-text')?.addEventListener('click', breakSeal);
      document.getElementById('mail-send-draft')?.addEventListener('click', () => {
        const cur = state.letters.find((l) => l.id === selectedLetterId);
        if (cur) { cur.draft = false; cur.unread = true; persist(); renderDock(); renderStage(); }
      });
      document.getElementById('mail-new-btn')?.addEventListener('click', () => {
        openCrudModal({
          title: '撰写新的火漆信件',
          fields: [
            { name: 'from', label: '寄件人', type: 'select', value: '娅娅', options: [{ v: '娅娅', l: '娅娅' }, { v: '阿昼', l: '阿昼' }] },
            { name: 'title', label: '信件标题', value: '' },
            { name: 'body', label: '信件正文', type: 'textarea', rows: 5 },
            { name: 'deliverAt', label: '定时投递日期（留空则立即寄出）', type: 'date', value: '' }
          ],
          onSave: (d) => {
            if (!d.title || !d.body) return;
            const nl = { id: 'l' + Date.now(), from: d.from, to: d.from === '娅娅' ? '阿昼' : '娅娅', date: new Date().toISOString().slice(0, 10), deliverAt: d.deliverAt, title: d.title, body: d.body, unread: !d.deliverAt, draft: !!d.deliverAt };
            state.letters.unshift(nl); selectedLetterId = nl.id; persist(); renderDock(); renderStage();
          }
        });
      });
      document.getElementById('mail-edit-btn')?.addEventListener('click', () => {
        const cur = state.letters.find((l) => l.id === selectedLetterId);
        if (!cur) return;
        openCrudModal({
          title: '修改信件内容',
          fields: [
            { name: 'title', label: '标题', value: cur.title },
            { name: 'body', label: '正文', type: 'textarea', value: cur.body, rows: 5 },
            { name: 'deliverAt', label: '定时投递日期（可选）', type: 'date', value: cur.deliverAt }
          ],
          onSave: (d) => { if (d.title && d.body) { cur.title = d.title; cur.body = d.body; cur.deliverAt = d.deliverAt; persist(); renderStage(); } }
        });
      });
      document.getElementById('mail-del-btn')?.addEventListener('click', () => {
        state.letters = state.letters.filter((l) => l.id !== selectedLetterId);
        selectedLetterId = state.letters[0]?.id || '';
        persist(); renderDock(); renderStage();
      });
    }

    if (roomId === 'album') {
      stageWrap.querySelectorAll('[data-edit-photo]').forEach((b) => b.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = b.dataset.editPhoto;
        const isBuiltin = b.dataset.builtin === '1';
        const item = isBuiltin
          ? { ...BUILTIN_PHOTOS.find((p) => p.id === id), ...(state.builtinPhotoOverrides[id] || {}) }
          : customPhotos.find((p) => p.id === id);
        if (!item) return;
        openCrudModal({
          title: '编辑拍立得标题与日期',
          fields: [
            { name: 'title', label: '照片标题', value: item.title },
            { name: 'date', label: '拍摄日期', type: 'date', value: item.date }
          ],
          onSave: async (d) => {
            if (!d.title) return;
            if (isBuiltin) {
              state.builtinPhotoOverrides[id] = { title: d.title, date: d.date || item.date };
              persist();
            } else {
              item.title = d.title; item.date = d.date || item.date;
              await window.GreenStorage.savePhoto(item);
            }
            renderStage();
          }
        });
      }));
      stageWrap.querySelectorAll('[data-del-photo]').forEach((b) => b.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = b.dataset.delPhoto;
        if (b.dataset.builtin === '1') {
          state.hiddenBuiltinPhotos.push(id); persist();
        } else {
          await window.GreenStorage.deletePhoto(id);
          customPhotos = customPhotos.filter((p) => p.id !== id);
        }
        renderStage();
      }));
      stageWrap.querySelectorAll('.polaroid-slot').forEach((slot) => slot.addEventListener('click', () => {
        lightboxEl.innerHTML = `
          <div style="max-width:86vw;max-height:86vh;text-align:center;color:#eff8f0;">
            <img src="${slot.dataset.zoom}" style="max-width:80vw;max-height:74vh;border-radius:10px;box-shadow:0 20px 50px rgba(0,0,0,0.6);" alt="" />
            <div style="margin-top:10px;font-size:16px;">${esc(slot.dataset.title)} · ${esc(slot.dataset.date)}</div>
            <div style="font-size:12px;opacity:0.75;margin-top:4px;">点击任意空白处关闭</div>
          </div>
        `;
        lightboxEl.classList.add('open');
      }));
      document.getElementById('album-file-inp')?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const dataUrl = await window.GreenStorage.compressImageFile(file, 960);
        const title = document.getElementById('album-title-inp')?.value.trim() || file.name.replace(/\.[^.]+$/, '');
        const ph = { id: 'cp' + Date.now(), src: dataUrl, title, date: new Date().toISOString().slice(0, 10), builtin: false };
        await window.GreenStorage.savePhoto(ph);
        customPhotos.unshift(ph);
        renderStage();
      });
    }

    if (roomId === 'radio') {
      document.getElementById('radio-play-btn')?.addEventListener('click', () => {
        const playing = window.GreenAudio.toggleMusic();
        if (playing) {
          const tr = window.GreenAudio.TRACKS[window.GreenAudio.getTrackIdx()];
          state.radioHistory.unshift(`${tr.title} · 刚刚`);
          persist();
        }
        renderStage();
      });
      stageWrap.querySelectorAll('[data-track]').forEach((b) => b.addEventListener('click', () => {
        const idx = Number(b.dataset.track);
        window.GreenAudio.toggleMusic(idx);
        state.radioHistory.unshift(`${window.GreenAudio.TRACKS[idx].title} · 刚刚`);
        persist(); renderStage();
      }));
      document.getElementById('vol-music')?.addEventListener('input', (e) => window.GreenAudio.setMusicVol(Number(e.target.value)));
      document.getElementById('vol-rain')?.addEventListener('input', (e) => window.GreenAudio.setRainVol(Number(e.target.value)));
      document.getElementById('radio-comment-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const v = document.getElementById('radio-comment-inp').value.trim();
        if (!v) return;
        const tid = window.GreenAudio.TRACKS[window.GreenAudio.getTrackIdx()].id;
        state.radioComments[tid] = state.radioComments[tid] || [];
        state.radioComments[tid].unshift(v);
        persist(); renderStage();
      });
      stageWrap.querySelectorAll('[data-edit-rc]').forEach((b) => b.addEventListener('click', () => {
        const tid = window.GreenAudio.TRACKS[window.GreenAudio.getTrackIdx()].id;
        const idx = Number(b.dataset.editRc);
        openCrudModal({
          title: '编辑歌曲留言',
          fields: [{ name: 'text', label: '留言内容', type: 'textarea', value: state.radioComments[tid][idx], rows: 3 }],
          onSave: (d) => { if (d.text) { state.radioComments[tid][idx] = d.text; persist(); renderStage(); } }
        });
      }));
      stageWrap.querySelectorAll('[data-del-rc]').forEach((b) => b.addEventListener('click', () => {
        const tid = window.GreenAudio.TRACKS[window.GreenAudio.getTrackIdx()].id;
        state.radioComments[tid].splice(Number(b.dataset.delRc), 1);
        persist(); renderStage();
      }));
      document.getElementById('radio-clear-hist')?.addEventListener('click', () => {
        state.radioHistory = []; persist(); renderStage();
      });
    }

    if (roomId === 'xhs') {
      document.getElementById('xhs-add-btn')?.addEventListener('click', () => {
        openCrudModal({
          title: '新增小红书方格纸笔记',
          fields: [
            { name: 'tag', label: '标签', value: '灵感收藏' },
            { name: 'title', label: '标题', value: '' },
            { name: 'link', label: '分享链接', value: 'https://www.xiaohongshu.com/' },
            { name: 'body', label: '正文内容', type: 'textarea', rows: 3 },
            { name: 'comment', label: '观后感', value: '' }
          ],
          onSave: (d) => {
            if (!d.title || !d.body) return;
            state.xhsPosts.unshift({ id: 'x' + Date.now(), tag: d.tag || '灵感', title: d.title, link: d.link || 'https://www.xiaohongshu.com/', img: 'white_lily', body: d.body, comment: d.comment || '收藏备用！' });
            persist(); renderStage();
          }
        });
      });
      stageWrap.querySelectorAll('[data-edit-xhs]').forEach((b) => b.addEventListener('click', () => {
        const p = state.xhsPosts.find((x) => x.id === b.dataset.editXhs);
        if (!p) return;
        openCrudModal({
          title: '编辑小红书笔记',
          fields: [
            { name: 'tag', label: '标签', value: p.tag },
            { name: 'title', label: '标题', value: p.title },
            { name: 'link', label: '链接', value: p.link },
            { name: 'body', label: '正文', type: 'textarea', value: p.body, rows: 3 },
            { name: 'comment', label: '观后感', value: p.comment }
          ],
          onSave: (d) => { if (d.title && d.body) { Object.assign(p, d); persist(); renderStage(); } }
        });
      }));
      stageWrap.querySelectorAll('[data-del-xhs]').forEach((b) => b.addEventListener('click', () => {
        state.xhsPosts = state.xhsPosts.filter((x) => x.id !== b.dataset.delXhs);
        persist(); renderStage();
      }));
    }

    if (roomId === 'archive') {
      stageWrap.querySelectorAll('[data-atag]').forEach((b) => b.addEventListener('click', () => { archiveTag = b.dataset.atag; renderStage(); }));
      document.getElementById('archive-search')?.addEventListener('input', (e) => { archiveQuery = e.target.value; renderStage(); });
      stageWrap.querySelectorAll('[data-aid]').forEach((el) => el.addEventListener('click', () => { selectedArchiveId = el.dataset.aid; renderStage(); }));
      document.getElementById('archive-add-btn')?.addEventListener('click', () => {
        openCrudModal({
          title: '新增记忆档案',
          fields: [
            { name: 'date', label: '日期', type: 'date', value: new Date().toISOString().slice(0, 10) },
            { name: 'tag', label: '分类', type: 'select', value: '周年', options: ['初遇', '春分', '仲夏', '周年'].map((t) => ({ v: t, l: t })) },
            { name: 'title', label: '事件标题', value: '' },
            { name: 'note', label: '详细经历', type: 'textarea', rows: 4 }
          ],
          onSave: (d) => {
            if (!d.title || !d.note) return;
            const na = { id: 'a' + Date.now(), date: d.date, tag: d.tag, title: d.title, note: d.note };
            state.archives.push(na); selectedArchiveId = na.id; persist(); renderStage();
          }
        });
      });
      stageWrap.querySelectorAll('[data-edit-arch]').forEach((b) => b.addEventListener('click', () => {
        const a = state.archives.find((x) => x.id === b.dataset.editArch);
        if (!a) return;
        openCrudModal({
          title: '修改记忆档案',
          fields: [
            { name: 'date', label: '日期', type: 'date', value: a.date },
            { name: 'tag', label: '分类', type: 'select', value: a.tag, options: ['初遇', '春分', '仲夏', '周年'].map((t) => ({ v: t, l: t })) },
            { name: 'title', label: '标题', value: a.title },
            { name: 'note', label: '经历', type: 'textarea', value: a.note, rows: 4 }
          ],
          onSave: (d) => { if (d.title && d.note) { Object.assign(a, d); persist(); renderStage(); } }
        });
      }));
      stageWrap.querySelectorAll('[data-del-arch]').forEach((b) => b.addEventListener('click', () => {
        state.archives = state.archives.filter((x) => x.id !== b.dataset.delArch);
        selectedArchiveId = state.archives[0]?.id || '';
        persist(); renderStage();
      }));
      stageWrap.querySelectorAll('[data-prom]').forEach((cb) => cb.addEventListener('change', () => {
        const p = state.promises.find((x) => x.id === cb.dataset.prom);
        if (p) { p.done = cb.checked; persist(); renderStage(); }
      }));
      document.getElementById('promise-add-btn')?.addEventListener('click', () => {
        openCrudModal({
          title: '新增重要约定',
          fields: [{ name: 'text', label: '约定内容', type: 'textarea', rows: 2 }],
          onSave: (d) => { if (d.text) { state.promises.unshift({ id: 'p' + Date.now(), text: d.text, done: false }); persist(); renderStage(); } }
        });
      });
      stageWrap.querySelectorAll('[data-edit-prom]').forEach((b) => b.addEventListener('click', () => {
        const p = state.promises.find((x) => x.id === b.dataset.editProm);
        if (!p) return;
        openCrudModal({
          title: '修改约定',
          fields: [{ name: 'text', label: '约定内容', type: 'textarea', value: p.text, rows: 2 }],
          onSave: (d) => { if (d.text) { p.text = d.text; persist(); renderStage(); } }
        });
      }));
      stageWrap.querySelectorAll('[data-del-prom]').forEach((b) => b.addEventListener('click', () => {
        state.promises = state.promises.filter((x) => x.id !== b.dataset.delProm);
        persist(); renderStage();
      }));
    }

    if (roomId === 'game') {
      stageWrap.querySelectorAll('[data-quiz]').forEach((b) => b.addEventListener('click', () => {
        quizIdx++; quizScore = Math.min(8, quizScore + 2);
        state.gameHistory.unshift(`默契问卷完成 · 当前默契值 ${92 + quizScore}%`);
        persist(); renderStage();
      }));
      document.getElementById('lottery-add-slip')?.addEventListener('click', () => {
        openCrudModal({
          title: '向雕花木匣添一支新约会签',
          fields: [{ name: 'text', label: '签文内容', type: 'textarea', rows: 2, placeholder: '例如：雨夜一起拼完一幅千片拼图' }],
          onSave: (d) => { if (d.text) { state.dateLottery.push(d.text); persist(); renderStage(); } }
        });
      });
      document.getElementById('lottery-draw-btn')?.addEventListener('click', () => {
        const vis = document.getElementById('lottery-visual');
        vis?.classList.add('shaking');
        setTimeout(() => {
          vis?.classList.remove('shaking');
          const pick = state.dateLottery[Math.floor(Math.random() * state.dateLottery.length)];
          state.gameHistory.unshift(`抽签结果：${pick}`);
          persist(); renderStage();
        }, 620);
      });
      stageWrap.querySelectorAll('[data-del-gh]').forEach((b) => b.addEventListener('click', () => {
        state.gameHistory.splice(Number(b.dataset.delGh), 1); persist(); renderStage();
      }));
      document.getElementById('game-clear-hist')?.addEventListener('click', () => {
        state.gameHistory = []; persist(); renderStage();
      });
    }

    if (roomId === 'study') {
      document.getElementById('study-jump-diary')?.addEventListener('click', () => switchRoom('diary'));
      document.getElementById('study-edit-bio')?.addEventListener('click', () => {
        openCrudModal({
          title: '编辑阿昼角色档案与座右铭',
          fields: [
            { name: 'bio', label: '角色简介', type: 'textarea', value: state.azhouBio, rows: 3 },
            { name: 'motto', label: '书桌座右铭', value: state.azhouMotto }
          ],
          onSave: (d) => { if (d.bio) state.azhouBio = d.bio; if (d.motto) state.azhouMotto = d.motto; persist(); renderStage(); }
        });
      });
      document.getElementById('study-log-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const v = document.getElementById('study-log-inp').value.trim();
        if (!v) return;
        state.agentLogs.unshift({ id: 'g' + Date.now(), date: new Date().toISOString().slice(0, 10), title: v, desc: '记录于阿昼的深绿书房。' });
        persist(); renderStage();
      });
      stageWrap.querySelectorAll('[data-edit-log]').forEach((b) => b.addEventListener('click', () => {
        const g = state.agentLogs.find((x) => x.id === b.dataset.editLog);
        if (!g) return;
        openCrudModal({
          title: '修改成长记录',
          fields: [
            { name: 'title', label: '里程碑标题', value: g.title },
            { name: 'desc', label: '说明', type: 'textarea', value: g.desc, rows: 3 }
          ],
          onSave: (d) => { if (d.title) { g.title = d.title; g.desc = d.desc; persist(); renderStage(); } }
        });
      }));
      stageWrap.querySelectorAll('[data-del-log]').forEach((b) => b.addEventListener('click', () => {
        state.agentLogs = state.agentLogs.filter((x) => x.id !== b.dataset.delLog);
        persist(); renderStage();
      }));
    }

    if (roomId === 'vanity') {
      stageWrap.querySelectorAll('[data-outfit]').forEach((b) => b.addEventListener('click', () => { selectedOutfitIdx = Number(b.dataset.outfit); renderStage(); }));
      document.getElementById('outfit-add-btn')?.addEventListener('click', () => {
        openCrudModal({
          title: '新增今日穿搭',
          fields: [
            { name: 'name', label: '穿搭名称', value: '' },
            { name: 'note', label: '搭配说明', value: '' },
            { name: 'img', label: '展示单品', type: 'select', value: 'pearl_bow', options: [
              { v: 'pearl_bow', l: '珍珠丝绸蝴蝶结' }, { v: 'white_lily', l: '白百合胸针' },
              { v: 'muscat_grapes', l: '晴王野餐系' }, { v: 'canon_camera', l: '复古胶片配饰' }
            ] }
          ],
          onSave: (d) => {
            if (!d.name) return;
            state.outfits.push({ id: 'o' + Date.now(), name: d.name, note: d.note, img: d.img });
            selectedOutfitIdx = state.outfits.length - 1; persist(); renderStage();
          }
        });
      });
      document.getElementById('outfit-edit-btn')?.addEventListener('click', () => {
        const o = state.outfits[selectedOutfitIdx];
        if (!o) return;
        openCrudModal({
          title: '编辑穿搭陈列',
          fields: [
            { name: 'name', label: '穿搭名称', value: o.name },
            { name: 'note', label: '搭配说明', value: o.note }
          ],
          onSave: (d) => { if (d.name) { o.name = d.name; o.note = d.note; persist(); renderStage(); } }
        });
      });
      document.getElementById('outfit-del-btn')?.addEventListener('click', () => {
        if (state.outfits.length <= 1) return;
        state.outfits.splice(selectedOutfitIdx, 1);
        selectedOutfitIdx = 0; persist(); renderStage();
      });

      // Interactive Silk Ribbon Untying Gift Box Animation!
      document.getElementById('untie-ribbon-btn')?.addEventListener('click', () => {
        const animBox = document.getElementById('gift-box-anim');
        animBox?.classList.add('untying');
        setTimeout(() => {
          giftOpened = true;
          renderStage();
        }, 760);
      });
      document.getElementById('rewrap-gift-btn')?.addEventListener('click', () => {
        giftOpened = false;
        giftSurpriseIdx = (giftSurpriseIdx + 1) % GIFT_SURPRISES.length;
        renderStage();
      });

      stageWrap.querySelectorAll('[data-wish]').forEach((cb) => cb.addEventListener('change', () => {
        const w = state.wishlist.find((x) => x.id === cb.dataset.wish);
        if (w) { w.done = cb.checked; persist(); renderStage(); }
      }));
      stageWrap.querySelectorAll('[data-edit-wish]').forEach((b) => b.addEventListener('click', () => {
        const w = state.wishlist.find((x) => x.id === b.dataset.editWish);
        if (!w) return;
        openCrudModal({
          title: '修改心愿',
          fields: [{ name: 'text', label: '心愿内容', value: w.text }],
          onSave: (d) => { if (d.text) { w.text = d.text; persist(); renderStage(); } }
        });
      }));
      stageWrap.querySelectorAll('[data-del-wish]').forEach((b) => b.addEventListener('click', () => {
        state.wishlist = state.wishlist.filter((x) => x.id !== b.dataset.delWish);
        persist(); renderStage();
      }));
      document.getElementById('vanity-wish-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const v = document.getElementById('vanity-wish-inp').value.trim();
        if (!v) return;
        state.wishlist.unshift({ id: 'w' + Date.now(), text: v, done: false });
        persist(); renderStage();
      });
    }
  }

  function applyTheme() {
    document.body.classList.toggle('theme-night', !!state.night);
    window.GreenWebGLRain.setNight(!!state.night);
    btnTheme.classList.toggle('active', !!state.night);
    btnTheme.querySelector('span:last-child').textContent = state.night ? '夜雨灯火' : '白昼细雨';
  }

  async function boot() {
    initButterflyAndParallax();
    initStudioDrawer();
    window.GreenWebGLRain.init(document.getElementById('webgl-rain'));
    const params = new URLSearchParams(window.location.search);
    if (params.get('room') && ROOMS.some(r => r.id === params.get('room'))) {
      state.activeRoom = params.get('room');
    }
    if (params.get('nosplash') === '1') {
      splashEl.classList.add('splash-hide');
    }
    if (params.get('openmail') === '1' && state.letters[0]) {
      letterSealBroken[state.letters[0].id] = true;
    }
    applyTheme();
    renderDock();
    renderStage();

    customPhotos = await window.GreenStorage.loadPhotos();
    if (state.activeRoom === 'album') renderStage();

    btnTheme.addEventListener('click', () => {
      state.night = !state.night;
      applyTheme(); persist();
      if (state.activeRoom === 'salon') renderStage();
    });
    btnRain.addEventListener('click', () => {
      const on = window.GreenAudio.toggleRain();
      btnRain.classList.toggle('active', on);
      btnRain.querySelector('span:last-child').textContent = on ? '雨声聆听中' : '点击听雨';
    });
    btnSplash.addEventListener('click', () => splashEl.classList.remove('splash-hide'));
    document.getElementById('splash-enter-btn')?.addEventListener('click', () => splashEl.classList.add('splash-hide'));
    lightboxEl.addEventListener('click', () => lightboxEl.classList.remove('open'));
    crudModalEl.addEventListener('click', (e) => { if (e.target === crudModalEl) { crudModalEl.classList.remove('open'); crudModalEl.innerHTML = ''; } });
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
