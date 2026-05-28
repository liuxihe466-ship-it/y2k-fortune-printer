// script.js — Y2K 运势打印机逻辑

(() => {
  // ===== 运势数据 =====
  const FORTUNES = [
    { icon: '💰', category: '偏财运', desc: '意外收获就在转角处！', detail: '今天可能会收到一笔小惊喜' },
    { icon: '💰', category: '正财运', desc: '财运稳步上升中', detail: '你的努力正在被看见' },
    { icon: '💕', category: '桃花运', desc: '有人在暗暗注意你', detail: '不经意的微笑就是你的魅力' },
    { icon: '💕', category: '恋爱运', desc: '缘分悄悄靠近了', detail: '今天适合对喜欢的人说声嗨' },
    { icon: '✨', category: '事业运', desc: '灵感大爆发的一天', detail: '大胆说出你的想法吧' },
    { icon: '✨', category: '贵人运', desc: '贵人就在你身边', detail: '留意身边主动帮你的那个人' },
    { icon: '🍀', category: '幸运值MAX', desc: '今天是锦鲤本鲤', detail: '好运会接二连三地来' },
    { icon: '🍀', category: '转运日', desc: '好事正在赶来的路上', detail: '保持期待就好' },
    { icon: '💪', category: '元气满满', desc: '精力充沛的一天', detail: '适合开始一个新计划' },
    { icon: '💪', category: '健康运', desc: '身体状态在线', detail: '今天运动效果加倍哦' },
    { icon: '🎨', category: '灵感爆棚', desc: '审美在线的一天', detail: '适合拍照、搭配、做设计' },
    { icon: '🎨', category: '创意涌现', desc: '脑子里全是好点子', detail: '快把灵感记录下来' },
    { icon: '📚', category: '学习运', desc: '记忆力和专注力MAX', detail: '今天学什么都特别快' },
    { icon: '📚', category: '考试运', desc: '知识储备正在发光', detail: '相信自己的直觉' },
    { icon: '🌟', category: '人气爆棚', desc: '魅力值拉满的一天', detail: '你就是今天的焦点' },
    { icon: '🌟', category: '社交运', desc: '今天超适合交朋友', detail: '主动打招呼会有惊喜' },
    { icon: '🎁', category: '惊喜降临', desc: '会收到意想不到的好消息', detail: '保持手机畅通哦' },
    { icon: '🎁', category: '收获满满', desc: '之前种下的种子要开花了', detail: '耐心等待的事会有回音' },
    { icon: '🦋', category: '蜕变之日', desc: '适合做出一个小改变', detail: '换个发型、试试新风格' },
    { icon: '🦋', category: '突破运', desc: '今天有勇气跨出舒适区', detail: '尝试没做过的事吧' },
  ];

  const TIPS = [
    '今天适合穿亮色系出门',
    '出门前对镜子笑一下',
    '给喜欢的人发条消息吧',
    '今天适合吃甜的东西',
    '下午三点会是灵感高峰',
    '今天适合整理房间换换气',
    '听一首新歌会有好心情',
    '拍张天空的照片存起来',
    '今天适合早点睡个美容觉',
    '给自己买一杯喜欢的饮料',
    '翻翻相册回忆开心的事',
    '今天适合戴一件银色配饰',
    '深呼吸三次再开始工作',
    '今天适合涂一个新的指甲色',
    '睡前写下三件今天的小确幸',
  ];

  const LUCKY_COLORS = [
    { name: '薰衣草紫', color: '#B088D0' },
    { name: '蜜桃粉', color: '#FFB5B5' },
    { name: '天空蓝', color: '#87CEEB' },
    { name: '柠檬黄', color: '#FFE066' },
    { name: '薄荷绿', color: '#98E8C8' },
    { name: '奶油白', color: '#FFF5E1' },
    { name: '玫瑰金', color: '#E8B4B4' },
    { name: '星空靛', color: '#6B6BB0' },
    { name: '珊瑚橙', color: '#FF8C6B' },
    { name: '珍珠粉', color: '#F5E6F0' },
  ];

  const DIRECTIONS = ['东', '南', '西', '北', '东南', '东北', '西南', '西北'];

  // ===== 日期 seed 随机 =====
  function dateSeed() {
    const d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }

  function seededRandom(seed) {
    let s = seed;
    return function () {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      return s / 0x7fffffff;
    };
  }

  function getFortuneData() {
    const seed = dateSeed();
    const rand = seededRandom(seed);

    const fortune = FORTUNES[Math.floor(rand() * FORTUNES.length)];
    const tip = TIPS[Math.floor(rand() * TIPS.length)];
    const luckyNum = Math.floor(rand() * 9) + 1;
    const luckyColor = LUCKY_COLORS[Math.floor(rand() * LUCKY_COLORS.length)];
    const direction = DIRECTIONS[Math.floor(rand() * DIRECTIONS.length)];

    const now = new Date();
    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
    const weekday = weekdays[now.getDay()];

    // 星座月
    const zodiac = getZodiac(now.getMonth() + 1, now.getDate());

    return { fortune, tip, luckyNum, luckyColor, direction, dateStr, weekday, zodiac };
  }

  function getZodiac(month, day) {
    const signs = [
      { name: '摩羯座', icon: '♑', end: [1, 19] },
      { name: '水瓶座', icon: '♒', end: [2, 18] },
      { name: '双鱼座', icon: '♓', end: [3, 20] },
      { name: '白羊座', icon: '♈', end: [4, 19] },
      { name: '金牛座', icon: '♉', end: [5, 20] },
      { name: '双子座', icon: '♊', end: [6, 21] },
      { name: '巨蟹座', icon: '♋', end: [7, 22] },
      { name: '狮子座', icon: '♌', end: [8, 22] },
      { name: '处女座', icon: '♍', end: [9, 22] },
      { name: '天秤座', icon: '♎', end: [10, 23] },
      { name: '天蝎座', icon: '♏', end: [11, 22] },
      { name: '射手座', icon: '♐', end: [12, 21] },
      { name: '摩羯座', icon: '♑', end: [12, 31] },
    ];
    for (const s of signs) {
      if (month < s.end[0] || (month === s.end[0] && day <= s.end[1])) {
        return s;
      }
    }
    return signs[0];
  }

  // ===== 生成条形码 =====
  function generateBarcode(seed) {
    const rand = seededRandom(seed + 999);
    let bars = '';
    for (let i = 0; i < 30; i++) {
      const w = rand() > 0.5 ? '█' : '│';
      bars += w;
    }
    return bars;
  }

  // ===== 渲染小票内容 =====
  function renderReceipt(data) {
    return `
      <div class="r-header">
        <div class="r-title">✦ TODAY'S FORTUNE ✦</div>
        <div class="r-divider">- - - - - - - - - - - - - -</div>
      </div>

      <div class="r-date-section">
        <div class="r-date">${data.dateStr}</div>
        <div class="r-weekday">${data.weekday}</div>
        <div class="r-zodiac">${data.zodiac.icon} ${data.zodiac.name}月</div>
      </div>

      <div class="r-divider-thick">═══════════════════</div>

      <div class="r-fortune-section">
        <div class="r-fortune-label">★ 今日运势 ★</div>
        <div class="r-fortune-icon">${data.fortune.icon}</div>
        <div class="r-fortune-category">${data.fortune.category}</div>
        <div class="r-fortune-desc">${data.fortune.desc}</div>
        <div class="r-fortune-detail">${data.fortune.detail}</div>
      </div>

      <div class="r-divider">- - - - - - - - - - - - - -</div>

      <div class="r-tip-section">
        <div class="r-tip-label">♡ 小贴士</div>
        <div class="r-tip-text">「${data.tip}」</div>
      </div>

      <div class="r-divider">- - - - - - - - - - - - - -</div>

      <div class="r-lucky-section">
        <div class="r-lucky-row">
          <span class="r-lucky-label">幸运数字</span>
          <span class="r-lucky-value">${data.luckyNum}</span>
        </div>
        <div class="r-lucky-row">
          <span class="r-lucky-label">幸运颜色</span>
          <span class="r-lucky-value">
            <span class="r-color-dot" style="background:${data.luckyColor.color}"></span>
            ${data.luckyColor.name}
          </span>
        </div>
        <div class="r-lucky-row">
          <span class="r-lucky-label">幸运方位</span>
          <span class="r-lucky-value">${data.direction}</span>
        </div>
      </div>

      <div class="r-footer">
        <div class="r-stars">✦ · ♡ · ✦ · ♡ · ✦</div>
        <div class="r-barcode">${generateBarcode(dateSeed())}</div>
        <div class="r-footer-text">have a nice day ♡</div>
      </div>
    `;
  }

  // ===== 背景装饰 =====
  function createDecorations() {
    const container = document.getElementById('stickers');
    const items = [
      '✦', '★', '♡', '✧', '⋆',
      '🦋', '💿', '🌸', '⭐', '💫',
      '✨', '🫧', '🌈', '☁️',
    ];
    for (let i = 0; i < 18; i++) {
      const el = document.createElement('span');
      el.className = 'y2k-sticker';
      el.textContent = items[Math.floor(Math.random() * items.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.top = Math.random() * 85 + '%';
      el.style.animationDelay = Math.random() * 5 + 's';
      el.style.animationDuration = (4 + Math.random() * 4) + 's';
      el.style.fontSize = (14 + Math.random() * 18) + 'px';
      el.style.opacity = 0.4 + Math.random() * 0.4;
      container.appendChild(el);
    }
  }

  // ===== 打印动画 =====
  let isPrinting = false;

  function startPrint() {
    if (isPrinting) return;
    isPrinting = true;

    const printer = document.getElementById('printer');
    const led = document.getElementById('led-text');
    const btn = document.getElementById('print-btn');
    const wrapper = document.getElementById('receipt-wrapper');
    const inner = document.getElementById('receipt-inner');

    // 如果之前有小票，先收回
    wrapper.classList.remove('printed');
    inner.innerHTML = '';

    // 按钮禁用
    btn.disabled = true;
    btn.classList.add('pressing');

    // 阶段1: 打印中 - 震动 + LCD 闪烁
    setTimeout(() => btn.classList.remove('pressing'), 200);
    printer.classList.add('printing');
    led.textContent = 'PRINTING...';
    led.classList.add('blink');

    // 阶段2: 生成内容 + 出票
    setTimeout(() => {
      const data = getFortuneData();
      inner.innerHTML = renderReceipt(data);

      // 停止震动
      printer.classList.remove('printing');
      led.textContent = '{ DONE! }';
      led.classList.remove('blink');

      // 小票滑出
      wrapper.classList.add('printed');

      // 阶段3: 内容淡入
      setTimeout(() => {
        inner.classList.add('visible');
        btn.disabled = false;
        isPrinting = false;
        led.textContent = '{ FORTUNE }';
      }, 1800);
    }, 1500);
  }

  // ===== 初始化 =====
  document.addEventListener('DOMContentLoaded', () => {
    createDecorations();
    document.getElementById('print-btn').addEventListener('click', startPrint);
  });
})();
