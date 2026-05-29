// script.js — Y2K Fortune Printer v3
// SVG-based: spawns sparkles, pixel icons, Win98 windows, floating 3D objects, live clock

(() => {
  // ====================== 数据 ======================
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
    '今天适合穿亮色系出门', '出门前对镜子笑一下',
    '给喜欢的人发条消息吧', '今天适合吃甜的东西',
    '下午三点会是灵感高峰', '今天适合整理房间换换气',
    '听一首新歌会有好心情', '拍张天空的照片存起来',
    '今天适合早点睡个美容觉', '给自己买一杯喜欢的饮料',
    '翻翻相册回忆开心的事', '今天适合戴一件银色配饰',
    '深呼吸三次再开始工作', '今天适合涂一个新的指甲色',
    '睡前写下三件今天的小确幸',
  ];

  const LUCKY_COLORS = [
    { name: '薰衣草紫', color: '#B088D0' }, { name: '蜜桃粉', color: '#FFB5B5' },
    { name: '天空蓝', color: '#87CEEB' }, { name: '柠檬黄', color: '#FFE066' },
    { name: '薄荷绿', color: '#98E8C8' }, { name: '奶油白', color: '#FFF5E1' },
    { name: '玫瑰金', color: '#E8B4B4' }, { name: '星空靛', color: '#6B6BB0' },
    { name: '珊瑚橙', color: '#FF8C6B' }, { name: '珍珠粉', color: '#F5E6F0' },
  ];

  const DIRECTIONS = ['东', '南', '西', '北', '东南', '东北', '西南', '西北'];

  // SVG palette
  const SPARK_COLORS = ['#FF6B9D','#FFB8D8','#FFE680','#B8D8FF','#C8A8FF','#88E0C8','#FF9F43','#FF7EB3'];
  const PIXEL_COLORS = ['#FF6B9D','#FF9F43','#FFDD57','#48C9B0','#5DADE2','#AF7AC5','#FF7EB3','#98E8C8'];
  const ICON_SYMS = ['px-heart','px-note','px-star','px-flower','px-smile','px-disc'];

  // 3D 物体 SVG（手写，没有放进 sprite library 因为需要独立 transform）
  function build3DObj(type, color) {
    const size = 64;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '-50 -50 100 100');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.classList.add('obj3d-svg');
    const defs = document.createElementNS(svgNS, 'defs');
    svg.appendChild(defs);

    if (type === 'cube') {
      const top = document.createElementNS(svgNS, 'polygon');
      top.setAttribute('points', '-30,-10 0,-30 30,-10 0,10');
      top.setAttribute('fill', color);
      top.setAttribute('opacity', '0.95');
      svg.appendChild(top);
      const left = document.createElementNS(svgNS, 'polygon');
      left.setAttribute('points', '-30,-10 0,10 0,40 -30,20');
      left.setAttribute('fill', shade(color, -20));
      svg.appendChild(left);
      const right = document.createElementNS(svgNS, 'polygon');
      right.setAttribute('points', '30,-10 0,10 0,40 30,20');
      right.setAttribute('fill', shade(color, -35));
      svg.appendChild(right);
      const edge = document.createElementNS(svgNS, 'polyline');
      edge.setAttribute('points', '-30,-10 0,-30 30,-10');
      edge.setAttribute('fill', 'none');
      edge.setAttribute('stroke', '#fff');
      edge.setAttribute('stroke-width', '1.2');
      edge.setAttribute('opacity', '0.6');
      svg.appendChild(edge);
    } else if (type === 'cone') {
      const left = document.createElementNS(svgNS, 'path');
      left.setAttribute('d', 'M 0,-40 Q -28,-5 -22,28 L 0,28 Z');
      left.setAttribute('fill', color);
      svg.appendChild(left);
      const right = document.createElementNS(svgNS, 'path');
      right.setAttribute('d', 'M 0,-40 Q 28,-5 22,28 L 0,28 Z');
      right.setAttribute('fill', shade(color, -25));
      svg.appendChild(right);
      const tip = document.createElementNS(svgNS, 'circle');
      tip.setAttribute('cx', '0'); tip.setAttribute('cy', '-40'); tip.setAttribute('r', '2.5');
      tip.setAttribute('fill', '#fff');
      svg.appendChild(tip);
      const base = document.createElementNS(svgNS, 'ellipse');
      base.setAttribute('cx', '0'); base.setAttribute('cy', '28'); base.setAttribute('rx', '22'); base.setAttribute('ry', '4');
      base.setAttribute('fill', shade(color, -50));
      svg.appendChild(base);
    } else if (type === 'sphere') {
      const r = 32;
      const radId = `rg-${Math.random().toString(36).slice(2,8)}`;
      const grad = document.createElementNS(svgNS, 'radialGradient');
      grad.setAttribute('id', radId);
      grad.setAttribute('cx', '35%'); grad.setAttribute('cy', '30%'); grad.setAttribute('r', '70%');
      grad.innerHTML = `
        <stop offset="0%" stop-color="#fff"/>
        <stop offset="40%" stop-color="${color}"/>
        <stop offset="100%" stop-color="${shade(color,-50)}"/>
      `;
      defs.appendChild(grad);
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', '0'); c.setAttribute('cy', '0'); c.setAttribute('r', r);
      c.setAttribute('fill', `url(#${radId})`);
      svg.appendChild(c);
      const hl = document.createElementNS(svgNS, 'ellipse');
      hl.setAttribute('cx', '-8'); hl.setAttribute('cy', '-10'); hl.setAttribute('rx', '8'); hl.setAttribute('ry', '5');
      hl.setAttribute('fill', '#fff'); hl.setAttribute('opacity', '0.6');
      svg.appendChild(hl);
    } else if (type === 'star') {
      const pts = '0,-40 9,-12 38,-12 14,5 24,32 0,18 -24,32 -14,5 -38,-12 -9,-12';
      const star = document.createElementNS(svgNS, 'polygon');
      star.setAttribute('points', pts);
      star.setAttribute('fill', color);
      svg.appendChild(star);
      const inner = document.createElementNS(svgNS, 'polygon');
      inner.setAttribute('points', '0,-18 4,-5 17,-5 7,3 11,15 0,9 -11,15 -7,3 -17,-5 -4,-5');
      inner.setAttribute('fill', '#fff');
      inner.setAttribute('opacity', '0.5');
      svg.appendChild(inner);
    } else if (type === 'heart') {
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', 'M 0,28 C -32,4 -32,-24 -14,-30 C -4,-32 0,-22 0,-18 C 0,-22 4,-32 14,-30 C 32,-24 32,4 0,28 Z');
      path.setAttribute('fill', color);
      svg.appendChild(path);
      const hl = document.createElementNS(svgNS, 'ellipse');
      hl.setAttribute('cx', '-10'); hl.setAttribute('cy', '-14'); hl.setAttribute('rx', '7'); hl.setAttribute('ry', '4');
      hl.setAttribute('fill', '#fff'); hl.setAttribute('opacity', '0.55');
      svg.appendChild(hl);
    }
    return svg;
  }

  function shade(hex, pct) {
    const m = hex.replace('#','').match(/.{1,2}/g);
    if (!m) return hex;
    const [r,g,b] = m.map(x => parseInt(x, 16));
    const f = (v) => Math.max(0, Math.min(255, v + Math.round(2.55 * pct)));
    return '#' + [f(r), f(g), f(b)].map(x => x.toString(16).padStart(2,'0')).join('');
  }

  // ====================== 工具函数 ======================
  function rand(min, max) { return Math.random() * (max - min) + min; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function getZodiac(month, day) {
    const signs = [
      { name: '摩羯座', icon: '♑', end: [1,19] }, { name: '水瓶座', icon: '♒', end: [2,18] },
      { name: '双鱼座', icon: '♓', end: [3,20] }, { name: '白羊座', icon: '♈', end: [4,19] },
      { name: '金牛座', icon: '♉', end: [5,20] }, { name: '双子座', icon: '♊', end: [6,21] },
      { name: '巨蟹座', icon: '♋', end: [7,22] }, { name: '狮子座', icon: '♌', end: [8,22] },
      { name: '处女座', icon: '♍', end: [9,22] }, { name: '天秤座', icon: '♎', end: [10,23] },
      { name: '天蝎座', icon: '♏', end: [11,22] }, { name: '射手座', icon: '♐', end: [12,21] },
      { name: '摩羯座', icon: '♑', end: [12,31] },
    ];
    for (const s of signs) {
      if (month < s.end[0] || (month === s.end[0] && day <= s.end[1])) return s;
    }
    return signs[0];
  }

  function getFortuneData() {
    const fortune = pick(FORTUNES);
    const tip = pick(TIPS);
    const luckyNum = Math.floor(rand(1, 10));
    const luckyColor = pick(LUCKY_COLORS);
    const direction = pick(DIRECTIONS);
    const now = new Date();
    const weekdays = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const dateStr = `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,'0')}.${String(now.getDate()).padStart(2,'0')}`;
    const weekday = weekdays[now.getDay()];
    const zodiac = getZodiac(now.getMonth()+1, now.getDate());
    return { fortune, tip, luckyNum, luckyColor, direction, dateStr, weekday, zodiac };
  }

  function generateBarcode() {
    let bars = '';
    for (let i = 0; i < 28; i++) bars += Math.random() > 0.5 ? '█' : '│';
    return bars;
  }

  function renderReceipt(data) {
    return `
      <div class="r-header">
        <div class="r-title">TODAY'S FORTUNE</div>
        <div class="r-subtitle">RECEIPT</div>
      </div>
      <hr class="r-divider">
      <div class="r-date-section">
        <div class="r-date">${data.dateStr}</div>
        <div class="r-weekday">${data.weekday}</div>
        <div class="r-zodiac">${data.zodiac.icon} ${data.zodiac.name}月</div>
      </div>
      <hr class="r-divider">
      <div class="r-fortune-section">
        <div class="r-fortune-label">★ 今日运势 ★</div>
        <div class="r-fortune-icon">${data.fortune.icon}</div>
        <div class="r-fortune-category">${data.fortune.category}</div>
        <div class="r-fortune-desc">${data.fortune.desc}</div>
        <div class="r-fortune-detail">${data.fortune.detail}</div>
      </div>
      <hr class="r-divider">
      <div class="r-tip-section">
        <div class="r-tip-label">♡ 小贴士</div>
        <div class="r-tip-text">「${data.tip}」</div>
      </div>
      <hr class="r-divider">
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
        <div class="r-barcode">${generateBarcode()}</div>
        <div class="r-footer-text">have a nice day ♡</div>
      </div>
    `;
  }

  // ====================== 装饰物生成 ======================
  // SVG sprite 引用 wrapper
  function svgUse(symId, color, size) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '-50 -50 100 100');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    const use = document.createElementNS(svgNS, 'use');
    use.setAttribute('href', `#${symId}`);
    if (color) use.setAttribute('style', `color:${color}`);
    svg.appendChild(use);
    return svg;
  }

  // 散落 sparkles — 偏左下 40% 区域
  function spawnSparkles() {
    const layer = document.getElementById('sparkle-layer');
    if (!layer) return;
    const SYMS = ['sprk-4pt','sprk-6pt','sprk-diamond'];
    const N = 48;
    for (let i = 0; i < N; i++) {
      const sym = pick(SYMS);
      const color = pick(SPARK_COLORS);
      const size = rand(10, 30);
      const svg = svgUse(sym, color, size);
      svg.classList.add('sparkle-svg');
      // 40% 强制落在左侧 (0-45%) 和底部 (50-100%)
      let l, t;
      if (Math.random() < 0.4) {
        l = rand(0, 45); t = rand(45, 100);
      } else {
        l = rand(0, 100); t = rand(0, 95);
      }
      svg.style.left = l + '%';
      svg.style.top = t + '%';
      svg.style.animationDelay = (rand(0, 4)) + 's';
      svg.style.animationDuration = (rand(2.5, 5.5)) + 's';
      svg.style.opacity = rand(0.65, 1).toFixed(2);
      layer.appendChild(svg);
    }
  }

  // 像素图标卡片（悬挂在打印机周围，30% 偏左下）
  function spawnPixelIcons() {
    const box = document.getElementById('pixel-icons');
    if (!box) return;
    const N = 16;
    for (let i = 0; i < N; i++) {
      const sym = pick(ICON_SYMS);
      const color = pick(PIXEL_COLORS);
      const size = rand(22, 40);
      const wrap = document.createElement('div');
      wrap.className = 'pixel-card';
      let l, t;
      if (Math.random() < 0.35) {
        l = rand(2, 40); t = rand(50, 90); // 左下
      } else {
        l = rand(0, 95); t = rand(0, 90);
      }
      wrap.style.left = l + '%';
      wrap.style.top = t + '%';
      wrap.style.animationDelay = (rand(0, 5)) + 's';
      wrap.style.animationDuration = (rand(4, 8)) + 's';
      wrap.appendChild(svgUse(sym, color, size));
      box.appendChild(wrap);
    }
  }

  // Win98 风格小窗口漂浮
  function spawnWinWindows() {
    const box = document.getElementById('win-windows');
    if (!box) return;
    const windows = [
      { title: 'INTERNET.EXE', body: 'connecting to 2000...', icon: 'px-smile', color: '#FF6B9D' },
      { title: 'AUDIO.exe',     body: 'now playing: bubblegum pop mix', icon: 'px-note', color: '#5DADE2' },
      { title: 'MSN Messenger', body: '✦ ur bestie is online ♡', icon: 'px-heart', color: '#FF7EB3' },
      { title: 'PAINT.exe',     body: 'untitled-3.bmp saved', icon: 'px-flower', color: '#AF7AC5' },
      { title: 'WINAMP',        body: '▶ milky chance - stolen', icon: 'px-disc', color: '#48C9B0' },
      { title: 'MY COMPUTER',   body: '3.5" floppy (A:) ready', icon: 'px-star', color: '#FFD700' },
    ];
    // 手动布置位置 — 至少 2 个在左侧/左下
    const positions = [
      { l: 3,  t: 12 }, // 左上
      { l: 65, t: 8 },  // 右上
      { l: 30, t: 36 }, // 中
      { l: 75, t: 32 }, // 右中
      { l: 4,  t: 62 }, // 左中下
      { l: 60, t: 62 }, // 右中下
    ];
    for (let i = 0; i < windows.length; i++) {
      const w = windows[i];
      const p = positions[i];
      const el = document.createElement('div');
      el.className = `win98-window win98-w-${i+1}`;
      el.style.left = (p.l + rand(-2, 2)) + '%';
      el.style.top = (p.t + rand(-2, 2)) + '%';
      el.style.animationDelay = (rand(0, 6)) + 's';
      el.innerHTML = `
        <div class="win98-titlebar">
          <svg viewBox="0 0 16 16" class="win98-icon"><use href="#${w.icon}" style="color:${w.color}"/></svg>
          <span class="win98-title">${w.title}</span>
          <span class="win98-buttons">
            <span class="win98-btn">_</span>
            <span class="win98-btn">□</span>
            <span class="win98-btn">×</span>
          </span>
        </div>
        <div class="win98-body">
          <p>${w.body}</p>
        </div>
      `;
      box.appendChild(el);
    }
  }

  // 漂浮 3D 物体（30% 偏左下）
  function spawnFloatingObjects() {
    const box = document.getElementById('float-top');
    if (!box) return;
    const TYPES = ['cube','cone','sphere','star','heart'];
    const COLORS = ['#FF6B9D','#88B8FF','#FFE680','#A8E0FF','#C8A0FF','#FFB8D8','#88E0C8'];
    const N = 12;
    for (let i = 0; i < N; i++) {
      const t = pick(TYPES);
      const c = pick(COLORS);
      const size = rand(36, 68);
      const wrap = document.createElement('div');
      wrap.className = `obj3d-wrap obj3d-${i+1}`;
      let l, t2;
      if (Math.random() < 0.3) {
        l = rand(1, 30); t2 = rand(50, 80); // 左下
      } else {
        l = rand(0, 90); t2 = rand(0, 80);
      }
      wrap.style.left = l + '%';
      wrap.style.top = t2 + '%';
      wrap.style.animationDelay = (rand(0, 8)) + 's';
      wrap.style.animationDuration = (rand(6, 12)) + 's';
      const svg = build3DObj(t, c);
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      wrap.appendChild(svg);
      box.appendChild(wrap);
    }
  }

  // ====================== 任务栏时钟 ======================
  function startClock() {
    const clock = document.getElementById('clock');
    if (!clock) return;
    const tick = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2,'0');
      const mm = String(now.getMinutes()).padStart(2,'0');
      clock.textContent = `${hh}:${mm}`;
    };
    tick();
    setInterval(tick, 30 * 1000);
  }

  // ====================== 打印逻辑 ======================
  let isPrinting = false;

  function startPrint() {
    if (isPrinting) return;
    isPrinting = true;

    const printer = document.getElementById('printer');
    const lcd = document.getElementById('lcd-text');
    const hint = document.getElementById('tap-hint');
    const area = document.getElementById('receipt-area');
    const content = document.getElementById('receipt-content');

    // 收回旧票
    area.classList.remove('printed');
    content.classList.remove('visible');
    content.innerHTML = '';
    hint.classList.add('hidden');

    // 阶段1: 震动 + LCD 闪烁
    printer.classList.add('printing');
    lcd.textContent = 'PRINTING...';
    lcd.classList.add('blink');

    // 阶段2: 出票
    setTimeout(() => {
      const data = getFortuneData();
      content.innerHTML = renderReceipt(data);

      printer.classList.remove('printing');
      lcd.textContent = '{ DONE! }';
      lcd.classList.remove('blink');

      area.classList.add('printed');

      // 阶段3: 内容淡入
      setTimeout(() => {
        content.classList.add('visible');
        isPrinting = false;
        setTimeout(() => { lcd.textContent = '{ FORTUNE }'; }, 2000);
      }, 1800);
    }, 1500);
  }

  // ====================== 启动 ======================
  function alignReceiptToSlot() {
    const printerEl = document.getElementById('printer');
    const area = document.getElementById('receipt-area');
    if (!printerEl || !area) return;
    const slot = printerEl.querySelector('.p-slot');
    if (!slot) return;

    const scene = printerEl.closest('.printer-scene');
    if (!scene) return;

    // 用 getBoundingClientRect 算实际像素位置（最稳）
    const sceneRect = scene.getBoundingClientRect();
    const printerRect = printerEl.getBoundingClientRect();
    const slotRect = slot.getBoundingClientRect();

    // slot 底部相对 .printer-scene 顶部的 Y
    // 让纸张顶部上移 5px，钻入出纸口内部，模拟纸张从缝隙吐出来
    const slotBottomY = slotRect.bottom - sceneRect.top - 5;
    area.style.top = slotBottomY + 'px';

    // receipt 水平中心对齐 printer 水平中心（不是 scene 中心——scene 会被 header 拉宽）
    const receiptW = area.offsetWidth || 250;
    const printerCenterRelScene = (printerRect.left - sceneRect.left) + printerRect.width / 2;
    const receiptLeft = printerCenterRelScene - receiptW / 2;
    area.style.left = Math.round(receiptLeft) + 'px';
  }

  function init() {
    spawnSparkles();
    spawnPixelIcons();
    spawnWinWindows();
    spawnFloatingObjects();
    startClock();
    alignReceiptToSlot();
    window.addEventListener('resize', alignReceiptToSlot);
    document.getElementById('printer')?.addEventListener('click', startPrint);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
