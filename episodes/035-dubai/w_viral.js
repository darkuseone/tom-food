/* 035 — `viral` ★ (≈80 %): «Декабрь 2023-го: пятнадцать секунд хруста — больше ста миллионов просмотров!»
   Тёмная комната-«лента»: огромный телефон в центре, на его экране ролик — плитка ломается с хрустом, под ним счётчик просмотров растёт 0 → 122 000 000. Вокруг — толпа людей с телефонами (разные позы,
   лица), у каждого экран подсвечивает лицо; над толпой всплывают сердечки и пузыри-комментарии. «Декабрь 2023-го» — на календаре-листке над телефоном; «пятнадцать секунд» — таймер 0:15 заполняется кольцом;
   «хруста» — экран телефона раскалывается плиткой (хруст-удар, встряска, искры); «больше ста миллионов» — счётчик разгоняется, при 100 000 000 вспыхивает плашка; Том в шоке всё время.
   Главный свет — экран телефона (тёплый, бьёт на людей и Тома), второй — фиолетовый ореол комнаты. Переход В сцену: свайп вверх — старая сцена уезжает вверх, новая приезжает снизу, палец-кружок тянет. */
(() => {
  EV.vr_dec = wtw('s7', 'Декабрь');
  EV.vr_15 = wtw('s7', 'пятнадцать');
  EV.vr_crunch = wtw('s7', 'хруста');
  EV.vr_100 = wtw('s7', 'больше');
  EV.vr_views = wtw('s7', 'просмотров!');
  SHAKES.push([EV.vr_crunch + 0.05, 0.3, 11], [EV.vr_views + 0.1, 0.22, 7]);
  KEYW.push('Декабрь', 'хруста', 'просмотров!');
  const snap = t => sm(clamp((t - EV.vr_crunch) / 0.7));
  const ring = t => clamp((t - EV.vr_15) / (EV.vr_crunch - EV.vr_15 + 0.2));
  const V = t => { const k = clamp((t - (EV.vr_15 - 0.4)) / 4.2); return 122e6 * Math.pow(k, 1.6); };
  const fmt = v => Math.floor(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const PX = 720, PY = 1060, PSC = 1.7;

  function back(t) {                                                       // дальний план: тёмно-фиолетовая комната, боке огней, лучи от экрана
    vgrad(-700, 1700, ['#0e0618', '#2a1038', '#4a1c4a']);
    for (let i = 0; i < 40; i++) { const q = rng(35880 + i), x = -80 + q() * 1300, y = 760 + q() * 520; rect(x, y, 16, 26, { wash: i % 3 ? '#ffb878' : '#a8d0ff', washA: 0.5 + 0.3 * Math.sin(t * 2 + i), line: false }); glow(x + 8, y + 13, 46, 'rgba(255,190,130,1)', 0.08); }
    for (let i = 0; i < 26; i++) { const q = rng(35800 + i), x = -100 + q() * 1300, y = -200 + q() * 1100, r = 18 + q() * 40; ell(x + Math.sin(t * 0.4 + i) * 10, y, r, r, { wash: ['#ff6aa8', '#6aa8ff', '#ffd86a', '#a86aff'][i % 4], washA: 0.08 + 0.06 * Math.sin(t + i), line: false }); }
    rays(PX, PY, -1.57, 0.9, 1500, 'rgba(255,200,140,1)', 0.12, 8, t); glow(PX, PY, 760, 'rgba(255,170,110,1)', 0.18); haze('#4a1c4a', 0.07);
  }
  function crowd(t, depth) {                                                // толпа с телефонами: два ряда силуэтов и ближние, лица подсвечены экраном
    const rowB = [[150, 1400], [900, 1400], [1060, 1380]], rowF = [[960, 1520]];
    const set = depth ? rowF : rowB, sc = depth ? 1.05 : 0.8, col = depth ? 0.0 : 0.25;
    set.forEach(([x, y], i) => { const sd = 35820 + i + (depth ? 40 : 0), f = ['shock', 'grin', 'smile', 'shock', 'grin'][(i + (depth ? 2 : 0)) % 5];
      human(x, y, sc, t, { body: ['#4a6aa8', '#a84a6a', '#3a8a6a', '#a8884a', '#7a4aa8'][(i + (depth ? 1 : 0)) % 5], bodyD: '#1a1a2a', legs: '#2a2a3a', hair: ['#1a1008', '#6a3a18', '#2a1a2a', '#8a6a28'][i % 4], face: f, armR: 'up', armL: i % 2 ? 'wave' : 'hold', prop: 'phone', seed: sd, look: -0.5, flip: x > 700 ? -1 : 1 });
      glow(x + (x > 700 ? -40 : 40), y - 250 * sc, 120, 'rgba(255,190,130,1)', 0.12); });
    if (depth) return;
    ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#0e0618'; ctx.fillRect(-300, 1300, 1900, 600); ctx.restore();
  }
  function phone(t) {                                                       // главный предмет: гигантский телефон с роликом, счётчик, таймер 0:15, календарь «ДЕК 2023»
    const sn = snap(t), v = V(t), shk = t > EV.vr_crunch && t < EV.vr_crunch + 0.4 ? Math.sin(t * 90) * 4 * (1 - (t - EV.vr_crunch) / 0.4) : 0;
    push(PX + shk, PY, 1); ell(0, 510, 240, 26, { wash: '#000000', washA: 0.3, line: false }); pop();
    phone35(PX + shk, PY, PSC, t, { snap: sn, key: 35830 });
    const rg = ring(t); push(PX - 20, PY - 350, 0.9); ell(0, 0, 70, 70, { wash: '#fff4e0', washA: 0.96, w: 4, col: '#2a1a0a', key: 35835 });
    ctx.save(); ctx.strokeStyle = '#e83a3a'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 54, -1.57, -1.57 + 6.283 * rg); ctx.stroke(); ctx.restore();
    txt(rg >= 1 ? '0:15' : '0:' + String(Math.floor(rg * 15)).padStart(2, '0'), 0, 14, 40, { font: 'Osw', col: '#2a1a0a', align: 'center' }); pop();
    const pk = popK(t, EV.vr_dec, 0.4); if (pk > 0) { push(380, 1040, pk, -0.06); rect(-80, -70, 160, 140, { wash: '#fffaf0', washA: 1, w: 3, col: '#2a1a0a', key: 35836 }); rect(-80, -70, 160, 44, { wash: '#d83a3a', washA: 1, w: 3, col: '#2a1a0a' }); txt('ДЕК', 0, -38, 34, { font: 'Osw', col: '#ffffff', align: 'center' }); txt('2023', 0, 38, 56, { font: 'Osw', col: '#2a1a0a', align: 'center' }); pop(); }
    if (sn > 0 && sn < 1) for (let i = 0; i < 14; i++) { const a = i * 0.45, q = sn; ell(PX + Math.cos(a) * (60 + q * 330), PY + Math.sin(a) * (60 + q * 400), 5 * (1 - q) + 2, 5 * (1 - q) + 2, { wash: '#fff0b0', washA: 1 - q, line: false }); }
  }
  function floaters(t) {                                                    // сердечки и пузыри-комментарии поднимаются над толпой
    for (let i = 0; i < 16; i++) { const q = ((t - S0.viral) * 0.4 + i * 0.137) % 1, x = 60 + ((i * 197) % 1000) + Math.sin(q * 7 + i) * 24, y = 1500 - q * 1100; if (x > 360 && x < 1010 && y > 560 && y < 1500) continue; push(x, y, 0.8 + 0.3 * (i % 3) * 0.5, Math.sin(q * 5 + i) * 0.3);
      ctx.globalAlpha = Math.min(1, q * 4) * (1 - q * 0.6); ell(-9, -6, 11, 11, { wash: '#ff4a78', washA: 1, line: false }); ell(9, -6, 11, 11, { wash: '#ff4a78', washA: 1, line: false }); poly([[-19, -2], [19, -2], [0, 22]], { wash: '#ff4a78', washA: 1, line: false }); ctx.globalAlpha = 1; pop(); }
    const cm = [['где купить??', 380, 960], ['хрустит!!', 880, 1090]]; cm.forEach(([w, x, y], i) => { const q = popK(t, EV.vr_crunch + 0.3 + i * 0.35, 0.3); if (q <= 0) return; push(x, y - q * 20, q); rect(-92, -26, 184, 52, { wash: '#fff4e0', washA: 0.95, w: 2, col: '#2a1a0a', key: 35840 + i }); txt(w, 0, 10, 28, { font: 'Hand', col: '#2a1a0a', align: 'center' }); pop(); });
  }
  function front(t) {                                                       // передний план: тёмные силуэты рук с телефонами по краям, блики экрана, пыль
    push(-40, 1760, 1, -0.15); blob([[0, 0], [30, -240], [110, -300], [150, -200], [130, 0]], { wash: '#0a0410', washA: 0.96, w: 2, col: '#000000' }); rect(60, -330, 82, 130, { wash: '#2a2a3a', washA: 1, w: 2 }); rect(70, -320, 62, 108, { wash: '#ffb878', washA: 0.85, line: false }); pop();
    push(1130, 1800, 1, 0.12); blob([[0, 0], [-30, -220], [-100, -290], [-140, -190], [-120, 0]], { wash: '#0a0410', washA: 0.96, w: 2, col: '#000000' }); rect(-150, -320, 80, 126, { wash: '#2a2a3a', washA: 1, w: 2 }); rect(-140, -310, 60, 104, { wash: '#a8d0ff', washA: 0.8, line: false }); pop();
    for (let i = 0; i < 14; i++) { const q = (t * 0.2 + i / 14) % 1; ell(-100 + ((i * 127) % 1300), 200 + q * 1500, 2.6, 2.6, { wash: '#ffd8a0', washA: 0.5, line: false }); }
  }
  WORLD.viral = (t, u, cat) => {
    lay(14, () => { back(t); });
    lay(3.6, () => { crowd(t, 0); });
    lay(1.4, () => { lightPool(PX, 1520, 620, 150, 'rgba(255,190,130,1)', 0.3); phone(t); floaters(t); });
    lay(1.15, () => { crowd(t, 1); });
    lay(1, () => { cat(); castShadow(330, 1800, 130, 36, 0.35, 0.2); });
    lay(0.7, () => { front(t); moodDark(540, 1100, 640, 1500, '#08040e', 0.34); });
  };
  DIR.viral = {
    outfit: 'hoodDub', light: { side: 1, rim: '#ffb878' }, grade: ['#c070ff', 0.06],
    act: () => [[S0.viral, 'awe'], [EV.vr_15, 'suspicious'], [EV.vr_crunch, 'shock'], [EV.vr_100, 'scared'], [EV.vr_views, 'laugh']],
    pose: (t, u, b) => Object.assign(b, { x: 430, y: 1800, s: 1.12, flip: false, look: [0.7, -0.3], hand: [110, -250], handF: [-90, -200] }),
    hud: t => { const v = V(t), k = popK(t, EV.vr_15 - 0.3, 0.3); if (k > 0) { push(650, 1400, k); hudBox('счётчик', -215, -58, 215, 58); rect(-215, -58, 430, 116, { wash: '#0e0618', washA: 0.92, w: 4, col: '#ffb878', key: 35850 }); txt(v > 1 ? fmt(v) : '0', 0, 20, 62, { font: 'Osw', col: v >= 1e8 ? '#ffd86a' : '#ffffff', align: 'center' }); txt('просмотров', 0, 46, 22, { font: 'Hand', col: '#e8e0d0', align: 'center' }); pop(); }
      infoPlate(t, EV.vr_100 + 0.9, S1.viral - 0.05, { kind: 'num', title: 'ЛЕНТА, ДЕК. 2023', big: '100 МЛН+', sub: 'просмотров у «хруста»', y: 540 }); },
    cam: () => [[S0.viral, 580, 1150, 0.2], [EV.vr_15, 590, 1150, 0.22], [EV.vr_crunch, 600, 1160, 0.25], [EV.vr_100, 595, 1155, 0.23], [S1.viral, 590, 1150, 0.22]]
  };
  TRANS_IN.viral = { a: 0.1, b: 0.45, runA: 0.5, fx(k, t, A, B) {
    const e = sm(k), dy = 1920 * e;
    drawBuf(A, 1, 540, 960 - dy); drawBuf(B, 1, 540, 960 + 1920 - dy);
    scr(() => { const g = ctx.createLinearGradient(0, 1920 - dy - 40, 0, 1920 - dy + 20); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.6, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 1920 - dy - 40, 1080, 60);
      const fy = 1500 - 700 * e; ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.beginPath(); ctx.arc(540, fy, 58, 0, 6.283); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; ctx.stroke(); });
  } };
})();
