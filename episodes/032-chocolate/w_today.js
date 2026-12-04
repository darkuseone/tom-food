/* 032 — `today`: «Так деньги ацтеков стали плиткой. А почти сорок процентов какао теперь растит Кот-д’Ивуар!» + «Отправь тому, кто прячет шоколадку.
   Горький или молочный?» + кнопка «Пиши блюдо — растопим следующее!»
   Наши дни, вечер, шоколадный бутик: стена-витрина с плитками в цветных обёртках, подвесные лампы, большая карта мира в раме, прилавок с шоколадным
   фонтаном (три яруса, течёт), стеклянная витрина конфет, шоколатье за прилавком, друг за столиком; на мраморном столе — какао с паром.
   Том — в худи цвета какао (hoodC) с плиткой. По словам: «деньги» — над столом крутится боб-монета; «плиткой» — боб превращается в плитку; «сорок
   процентов» — на карте загорается Африка, падает булавка на Кот-д’Ивуар, круговая доля 40 % заливается; «Отправь» — у друга загорается телефон;
   «прячет» — друг прячет плитку за спину, она блестит; «Горький» — подпрыгивает тёмная плитка, «молочный» — молочная; «растопим» — плитка в лапе
   Тома тает и капает. Главный свет — подвесные лампы над прилавком (тёплые конусы), второй — холодный вечер в окне. Переход В сцену: прошлая
   сцена — плитка шоколада: ломается на дольки по бороздкам, и дольки по одной падают вниз, открывая бутик. */
(() => {
  EV.td_money = wtw('s8', 'деньги');
  EV.td_bar = wtw('s8', 'плиткой.');
  EV.td_forty = wtw('s8', 'сорок');
  EV.td_ci = wtw('s8', 'Кот-д');
  EV.td_send = wtw('t1', 'Отправь');
  EV.td_hide = wtw('t1', 'прячет');
  EV.td_dark = wtw('t1', 'Горький');
  EV.td_milk = wtw('t1', 'молочный?');
  EV.td_melt = wtw('x1', 'растопим');
  SHAKES.push([EV.td_bar + 0.05, 0.12, 4]);
  KEYW.push('сорок', 'Кот-д’Ивуар!', 'Горький', 'молочный?');
  const WRAPS = ['#c8241a', '#2a5aa8', '#e8b020', '#2a8a5a', '#7a2a8a', '#e86a2a', '#f4ecd8', '#1a1a2a'];

  function wall(t) {                                                      // дальний план: стена бутика, окно с вечерним городом, полки с плитками, карта мира
    vgrad(-700, 1700, ['#2a1610', '#4a2a1a', '#5a3622']);
    const w = rect(-800, -500, 2700, 2100, { wash: '#5a3420', washA: 1, line: false, key: 33201 }); hatch(w.path, bbOf([[-800, -500], [1900, 1600]]), { gap: 14, a: 0.12, col: '#1a0a04', ang: 1.4, key: 33202, w: 1.2 });
    for (let i = 0; i < 9; i++) pencil([[-760 + i * 320, -500], [-760 + i * 320, 1600]], { w: 4, col: '#3a1e10', a: 0.6, pass2: false });
    push(1380, 300, 1); rect(-260, -360, 520, 720, { wash: '#1a1424', washA: 1, w: 5, col: '#2a1608' }); ctx.save(); ctx.beginPath(); ctx.rect(-250, -350, 500, 700); ctx.clip();
    vgrad(-350, 350, ['#1a2048', '#3a3a6a', '#8a5a6a']); const r = rng(33203); for (let i = 0; i < 7; i++) { const bx = -250 + i * 76, bh = 200 + r() * 260; rect(bx, 350 - bh, 70, bh, { wash: '#14102a', washA: 1, line: false }); for (let k = 0; k < 8; k++) if (r() > 0.45) rect(bx + 10 + (k % 3) * 18, 360 - bh + 20 + Math.floor(k / 3) * 40, 10, 16, { wash: '#ffd890', washA: 0.5 + 0.4 * Math.sin(t * 2 + i + k), line: false }); }
    for (let i = 0; i < 18; i++) ell(-240 + ((i * 97 + t * 30) % 480), -330 + ((i * 53 + t * 90) % 680), 3, 3, { wash: '#e8eef8', washA: 0.7, line: false }); ctx.restore();
    pencil([[0, -350], [0, 350]], { w: 10, col: '#2a1608', pass2: false }); pencil([[-250, 0], [250, 0]], { w: 10, col: '#2a1608', pass2: false }); pop();
    for (let row = 0; row < 3; row++) { const sy = 700 + row * 220; rect(780, sy, 400, 22, { wash: '#8a5a32', washA: 1, w: 2, col: '#2a1608' });
      for (let i = 0; i < 6; i++) { const bx = 800 + i * 64, col = WRAPS[(i + row * 3) % 8]; const p = rect(bx, sy - 150, 54, 150, { wash: col, washA: 1, w: 2, col: '#1a0a04' }); rect(bx, sy - 110, 54, 40, { wash: '#f4ecd8', washA: 0.85, line: false }); rect(bx + 4, sy - 146, 8, 140, { wash: '#ffffff', washA: 0.18, line: false }); } }
    push(250, 420, 1);                                                    // карта мира в раме: материки, Африка загорается, булавка на Кот-д’Ивуар
    rect(-330, -210, 660, 420, { wash: '#a87a3a', washA: 1, w: 5, col: '#3a2008' }); rect(-305, -185, 610, 370, { wash: '#e8dcc0', washA: 1, w: 2, col: '#6a4a1a' });
    hatch(rect(-305, -185, 610, 370, { wash: 'rgba(0,0,0,0)', washA: 0, line: false }).path, bbOf([[-305, -185], [305, 185]]), { gap: 16, a: 0.15, col: '#6a8aa8', ang: 0, key: 33204, w: 1 });
    const glowA = t > EV.td_forty ? clamp((t - EV.td_forty) / 0.4) : 0, land = '#b8a070';
    blob([[-250, -120], [-170, -150], [-110, -110], [-130, -30], [-170, 10], [-200, -40]], { wash: land, washA: 1, w: 1.6, col: '#5a4a2a' });
    blob([[-150, 30], [-100, 40], [-90, 110], [-130, 160], [-150, 100]], { wash: land, washA: 1, w: 1.6, col: '#5a4a2a' });
    blob([[-20, -140], [60, -150], [70, -100], [10, -80], [-30, -100]], { wash: land, washA: 1, w: 1.6, col: '#5a4a2a' });
    blob([[80, -150], [240, -150], [270, -60], [180, -20], [100, -60]], { wash: land, washA: 1, w: 1.6, col: '#5a4a2a' });
    blob([[200, 70], [260, 70], [270, 120], [210, 130]], { wash: land, washA: 1, w: 1.6, col: '#5a4a2a' });
    const af = blob([[-30, -60], [60, -70], [100, -20], [80, 60], [40, 150], [10, 140], [0, 40], [-40, 0]], { wash: lerpC(land, '#e88a2a', glowA), washA: 1, w: 2, col: '#5a3a1a' });
    if (glowA > 0) { glow(10, -20, 90, 'rgba(255,170,80,1)', 0.35 * glowA); const pq = popK(t, EV.td_ci, 0.4); if (t > EV.td_ci) { push(-12, -4, pq); pencil([[0, 0], [0, -46]], { w: 4, col: '#2a1a10', pass2: false }); ell(0, -50, 12, 12, { wash: '#c8241a', washA: 1, w: 2 }); pop(); } }
    pop();
    for (const lx of [420, 760, 1100]) { pencil([[lx, -500], [lx, 160 + Math.sin(t + lx) * 3]], { w: 3, col: '#1a0a04', pass2: false }); poly([[lx - 60, 220], [lx - 30, 160], [lx + 30, 160], [lx + 60, 220]], { wash: '#2a2a30', washA: 1, w: 2 }); ell(lx, 224, 30, 10, { wash: '#fff0c8', washA: 1, line: false }); glow(lx, 230, 90, 'rgba(255,220,150,1)', 0.55); }
  }
  function counter(t) {                                                   // средний план: прилавок, шоколадный фонтан, витрина конфет, шоколатье
    human(560, 980, 1.25, t, { body: '#f4ecd8', legs: '#2a2a30', hair: '#2a1a10', face: t > EV.td_milk ? 'grin' : 'smile', armL: 'hold', armR: t > EV.td_forty && t < EV.td_send ? 'point' : 'down', seed: 33210, hat: 'cap', hatCol: '#4a2414' });
    const c = rect(-300, 960, 1600, 360, { wash: '#6a3a1e', washA: 1, w: 4, col: '#1a0a04', key: 33211 }); shadeG(c.path, 0, 960, 0, 1320, '#2a1208', 0.5); rect(-300, 940, 1600, 30, { wash: '#e8e0d4', washA: 1, w: 3, col: '#5a5048' });
    for (let i = 0; i < 6; i++) rect(-260 + i * 260, 1000, 220, 280, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#3a1a0a' });
    push(1030, 940, 1); rect(-170, -170, 340, 170, { wash: '#c8dce8', washA: 0.35, w: 3, col: '#5a6a78' }); const r = rng(33212);
    for (let i = 0; i < 14; i++) { const px = -140 + (i % 7) * 46, py = -120 + Math.floor(i / 7) * 60; ell(px, py, 18, 14, { wash: [CH.dark, CH.milk, '#f0e0c8', '#c8241a'][i % 4], washA: 1, w: 1.4, col: '#2a1208' }); pencil([[px - 8, py - 6], [px + 4, py - 8]], { w: 3, col: '#ffffff', a: 0.4, pass2: false }); }
    pencil([[-160, -160], [-40, -60]], { w: 8, col: '#ffffff', a: 0.25, pass2: false }); pop();
    push(250, 940, 1);                                                    // шоколадный фонтан: три яруса, струи стекают, текут волны
    for (let k = 0; k < 3; k++) { const ty = -80 - k * 110, tw = 150 - k * 40; ell(0, ty, tw, 26, { wash: '#c8c8d0', washA: 1, w: 3, col: '#3a3a44' });
      for (let j = 0; j < 9; j++) { const jx = -tw + j * tw / 4, ph = (t * 1.4 + j * 0.3) % 1; pencil([[jx, ty + 6], [jx * 1.04, ty + 100 - 6]], { w: 8 + Math.sin(t * 6 + j) * 2, col: CH.dark, pass2: false }); ell(jx * 1.02, ty + 20 + ph * 70, 5, 7, { wash: CH.darkL, washA: 0.8, line: false }); } }
    pencil([[0, -420], [0, -80]], { w: 16, col: '#a8a8b0', pass2: false }); ell(0, -430, 30, 30, { wash: CH.dark, washA: 1, w: 2 }); ell(0, 0, 200, 30, { wash: CH.dark, washA: 1, w: 3, col: CH.darkD });
    pencil(spline([[-170, -4], [-60, 4 + Math.sin(t * 3) * 4], [60, -2], [170, 4]], false, 6), { w: 5, col: CH.darkL, a: 0.7, pass2: false }); pop();
  }
  function friend(t) {                                                    // друг за столиком: прячет плитку, телефон загорается
    const hide = t > EV.td_hide ? sm(clamp((t - EV.td_hide) / 0.4)) : 0;
    human(-90, 1260, 1.5, t, { body: '#2a6a8a', legs: '#2a2a3a', hair: '#6a3a1a', face: t > EV.td_hide ? 'grin' : 'smile', armL: t > EV.td_send && t < EV.td_hide ? 'phone' : 'down', armR: 'hold', seed: 33220, flip: true });
    if (t > EV.td_send - 0.1 && t < EV.td_hide + 0.3) { glow(-150, 980, 60, 'rgba(160,220,255,1)', 0.4); }
    chocBar(-30 - hide * 150, 1110 + hide * 60, 0.55, t, { rows: 3, cols: 2, wrap: true, rot: -0.3 - hide * 0.8, key: 33221 });
    if (hide > 0.9) for (let i = 0; i < 4; i++) { const a = i * 1.57 + t * 3; pencil([[-170 + Math.cos(a) * 20, 1160 + Math.sin(a) * 20], [-170 + Math.cos(a) * 44, 1160 + Math.sin(a) * 44]], { w: 4, col: '#fff4c0', a: 0.7, pass2: false }); }
    const tb = rect(-420, 1280, 520, 40, { wash: '#8a5a32', washA: 1, w: 3, col: '#2a1608' }); pencil([[-380, 1320], [-380, 1560]], { w: 18, col: '#4a2a14', pass2: false }); pencil([[60, 1320], [60, 1560]], { w: 18, col: '#4a2a14', pass2: false });
    hotCocoaCup(-250, 1270, 0.6, t);
  }
  function table(t) {                                                     // ближний план: мраморный стол, какао, боб-монета → плитка, плитки «горький/молочный»
    const tb = rect(150, 1460, 1100, 70, { wash: '#ece6dc', washA: 1, w: 3, col: '#6a645c', key: 33230 }); hatch(tb.path, bbOf([[150, 1460], [1250, 1530]]), { gap: 20, a: 0.18, col: '#8a847c', ang: 0.5, key: 33231, w: 1 });
    for (let i = 0; i < 4; i++) pencil(spline([[200 + i * 260, 1470], [260 + i * 260, 1500], [330 + i * 260, 1480]], false, 5), { w: 2, col: '#a8a298', a: 0.6, pass2: false });
    rect(150, 1530, 1100, 40, { wash: '#c8c0b4', washA: 1, w: 2, col: '#6a645c' });
    hotCocoaCup(300, 1458, 0.85, t);
    if (t > EV.td_money - 0.1 && t < EV.td_forty) {                       // боб-монета крутится и превращается в плитку
      const q = popK(t, EV.td_money - 0.1, 0.4), m = t > EV.td_bar ? sm(clamp((t - EV.td_bar) / 0.35)) : 0, out = clamp((t - EV.td_forty + 0.3) / 0.3), y = 1300 - Math.sin(t * 3) * 10;
      if (m < 1) { push(540, y, q * (1 - m) * (1 - out), 0); ctx.scale(Math.cos(t * 5), 1); cacaoBean(0, 0, 2, 0.4, { key: 33232 }); pop(); }
      if (m > 0) chocBar(540, y, m * 1.1 * (1 - out), t, { rows: 4, cols: 2, rot: -0.15, key: 33233 });
      glow(540, y, 120, 'rgba(255,210,120,1)', 0.25 * q * (1 - out));
    }
    const dj = t > EV.td_dark ? Math.max(0, Math.sin(clamp((t - EV.td_dark) / 0.45) * 3.14)) * 80 : 0, mj = t > EV.td_milk ? Math.max(0, Math.sin(clamp((t - EV.td_milk) / 0.45) * 3.14)) * 80 : 0;
    chocBar(470, 1440 - dj, 0.75, t, { rows: 4, cols: 2, rot: 0.08, key: 33234 });
    chocBar(640, 1440 - mj, 0.75, t, { rows: 4, cols: 2, milk: true, rot: -0.06, key: 33235 });
    if (t > EV.td_dark) castShadow(470, 1456, 60, 20, 0, 0.2); if (t > EV.td_milk) castShadow(640, 1456, 60, 20, 0, 0.2);
    for (let i = 0; i < 8; i++) { const r = rng(33236 + i); ell(380 + r() * 400, 1450 + r() * 8, 4 + r() * 3, 2, { wash: CH.dark, washA: 0.8, line: false }); }
  }
  function front(t) {                                                     // передний план: корзина с какао-стручками, фольга
    push(-160, 1960, 1.5); const bk = poly([[-150, 0], [-130, -140], [130, -140], [150, 0]], { wash: '#a87a3a', washA: 1, w: 3, col: '#3a2008' }); hatch(bk.path, bbOf([[-150, -140], [150, 0]]), { gap: 14, a: 0.4, col: '#5a3a14', ang: 0.8, key: 33240, w: 1.6 });
    cacaoPod(-60, -170, 0.6, t, { rot: -0.4 }); cacaoPod(60, -180, 0.6, t, { rot: 0.3, col: CH.podR }); pop();
    push(1260, 1940, 1.4); blob([[-140, 0], [-110, -80], [-20, -110], [80, -70], [140, 0]], { wash: CH.foil, washA: 1, w: 2, col: CH.foilD }); for (let i = 0; i < 5; i++) pencil([[-110 + i * 50, -10], [-80 + i * 40, -70]], { w: 3, col: '#ffffff', a: 0.6, pass2: false }); pop();
  }
  WORLD.today = (t, u, cat) => {
    lay(14, () => { wall(t); haze('#3a1a10', 0.05); });
    lay(3.4, () => { counter(t); lightPool(500, 960, 600, 60, 'rgba(255,210,150,1)', 0.3); shaft(760, 200, 280, 900, 0, 'rgba(255,220,160,1)', 0.08); });
    lay(2, () => { friend(t); });
    lay(1, () => { lightPool(620, 1480, 700, 110, 'rgba(255,200,140,1)', 0.3); table(t); cat(); castShadow(830, 1470, 280, 130, -0.6, 0.26); });
    lay(0.65, () => { front(t); motes(14, [0, 300, 1100, 1300], '#ffe0b0', t, 33250, { sp: -2, sz: 3, a: 0.3, wob: 5 }); moodDark(600, 1000, 560, 1500, '#140604', 0.36); });
  };
  DIR.today = {
    outfit: 'hoodC', light: { side: -1, rim: '#ffd8a0' }, grade: ['#ffa070', 0.05],
    act: () => [[S0.today, 'talk'], [EV.td_bar, 'proud'], [EV.td_forty, 'awe'], [EV.td_send, 'grin'], [EV.td_hide, 'suspicious'], [EV.td_dark, 'sideeye'], [EV.td_milk, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: 800, y: 1620, s: 1.15, flip: true, look: t > EV.td_forty && t < EV.td_send ? [-0.8, -0.8] : t > EV.td_hide && t < EV.td_dark ? [-0.9, -0.1] : t > EV.td_dark ? [-0.6, 0.5] : [-0.3, 0.1], hand: t > EV.td_dark ? [170, -330] : [120, -260], handF: [-100, -230], prop: 'barP', propAng: 0.2, tailUp: t > EV.td_milk }),
    cam: () => [[S0.today, 640, 1120, 0.21], [EV.td_forty - 0.2, 560, 1060, 0.21], [EV.td_send, 600, 1120, 0.22], [EV.td_dark, 660, 1140, 0.24], [S1.today, 690, 1150, 0.27]],
    hud: t => { if (t > EV.td_forty && t < EV.td_send + 0.15) { const k = popK(t, EV.td_forty, 0.4), out = clamp((t - EV.td_send + 0.2) / 0.35), g = clamp((t - EV.td_forty) / 0.5);   // карта-открытка: Африка загорается, булавка на Кот-д’Ивуар
        push(360, 830, (0.6 + 0.4 * k) * (1 - out * 0.2), -0.04); ctx.globalAlpha = 1 - out; if (k > 0.9 && out < 0.1) hudBox('карта мира', -165, -115, 165, 115);
        rect(-165, -115, 330, 230, { wash: '#a87a3a', washA: 1, w: 4, col: '#3a2008' }); rect(-150, -100, 300, 200, { wash: '#dfe8ec', washA: 1, w: 2, col: '#6a4a1a' });
        for (let i = 0; i < 6; i++) pencil([[-150, -80 + i * 32], [150, -80 + i * 32]], { w: 1, col: '#8aa8c0', a: 0.5, pass2: false });
        const L = '#b8a070', D = '#5a4a2a'; blob([[-130, -70], [-90, -85], [-60, -60], [-70, -15], [-95, 5], [-110, -25]], { wash: L, washA: 1, w: 1.4, col: D }); blob([[-80, 15], [-55, 22], [-50, 60], [-70, 85], [-82, 55]], { wash: L, washA: 1, w: 1.4, col: D });
        blob([[-10, -80], [30, -85], [36, -58], [6, -48], [-14, -58]], { wash: L, washA: 1, w: 1.4, col: D }); blob([[42, -85], [125, -85], [140, -35], [95, -12], [52, -35]], { wash: L, washA: 1, w: 1.4, col: D }); blob([[105, 40], [135, 40], [140, 66], [110, 70]], { wash: L, washA: 1, w: 1.4, col: D });
        blob([[-14, -36], [32, -42], [52, -12], [42, 32], [22, 84], [6, 80], [0, 24], [-20, 0]], { wash: lerpC(L, '#e8862a', g), washA: 1, w: 2, col: '#5a3a1a' });
        if (t > EV.td_ci) { const pq = popK(t, EV.td_ci, 0.4); push(-6, 4, pq); pencil([[0, 0], [0, -34]], { w: 3, col: '#2a1a10', pass2: false }); ell(0, -38, 9, 9, { wash: '#c8241a', washA: 1, w: 2 }); pop(); }
        ctx.globalAlpha = 1; pop(); }
      infoPlate(t, EV.td_forty, EV.td_send - 0.2, { kind: 'num', title: 'КАКАО МИРА', big: '≈ 40 %', sub: 'растит Кот-д’Ивуар', y: 560 });
      infoPlate(t, EV.td_dark - 0.1, S1.today - 0.1, { kind: 'swap', title: 'ТВОЙ ВЫБОР?', a: 'ГОРЬКИЙ', b: 'МОЛОЧНЫЙ', ia: INGR_C32.bar, ib: INGR_C32.conche, tb: EV.td_milk, y: 560 }); }
  };
  // переход: прошлая сцена — плитка: ломается по бороздкам на дольки 3×5, дольки по одной падают вниз и открывают бутик
  TRANS_IN.today = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    drawBuf(B, 1, 540, 960); const C = 3, R = 5, cw = 1080 / C, ch = 1920 / R;
    scr(() => { for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) { const d = ((R - 1 - j) * C + (i * 2 + j) % C) / (C * R), q = clamp((k - d * 0.55) / 0.45), fall = q * q * 2300, rot = q * (i - 1) * 0.5;
      if (fall > 1950) continue; const x0 = i * cw, y0 = j * ch;
      ctx.save(); ctx.translate(x0 + cw / 2, y0 + ch / 2 + fall); ctx.rotate(rot); ctx.beginPath(); ctx.rect(-cw / 2, -ch / 2, cw, ch); ctx.clip(); ctx.rotate(-rot); ctx.translate(-(x0 + cw / 2), -(y0 + ch / 2 + fall)); drawBuf(A, 1, 540, 960 + fall); ctx.restore();
      ctx.save(); ctx.translate(x0 + cw / 2, y0 + ch / 2 + fall); ctx.rotate(rot); ctx.strokeStyle = '#2a1208'; ctx.lineWidth = 14; ctx.strokeRect(-cw / 2 + 7, -ch / 2 + 7, cw - 14, ch - 14); ctx.strokeStyle = 'rgba(160,96,56,0.7)'; ctx.lineWidth = 4; ctx.strokeRect(-cw / 2 + 16, -ch / 2 + 16, cw - 32, ch - 32); ctx.restore(); } });
  } };
})();

(() => {                                                                  // кнопка: тот же кадр, плитка в лапе Тома тает и капает на «растопим»
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_melt, 'laugh']], hud: null, pose: (t, u, b) => Object.assign(DIR.today.pose(t, u, b), { look: [0.2, 0.1], hand: [170, -360] }),
    afterCat: (t, u, P) => { if (t > EV.td_melt) { const q = clamp((t - EV.td_melt) / 0.9); push(P.x - 170 * P.s, P.y - 360 * P.s, P.s);
      for (let i = 0; i < 3; i++) { const len = q * (60 + i * 40) + Math.sin(t * 3 + i) * 4; pencil([[-30 + i * 30, 10], [-30 + i * 30, 10 + len]], { w: 12 - i * 2, col: CH.dark, pass2: false }); ell(-30 + i * 30, 14 + len, 9 - i, 11 - i, { wash: CH.dark, washA: 1, line: false }); }
      pencil([[-40, 0], [-20, 6]], { w: 4, col: CH.darkL, a: 0.7, pass2: false }); pop(); } },
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 30, L[3] + 0.04]]; } });   // продолжение кадра today без склейки; ПОДПИШИСЬ всплывает поверх
})();
