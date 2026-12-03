/* 030 — `hook`: «Майонез — „соус из Маона“! Я нашёл город: там гремела битва. При чём соус? / Откусим историю!»
   ВАУ-КАДР: макро сверху — глянцевый майонез во весь экран, ложка закручивает спираль, камера ныряет в вихрь, белая «корона» брызг → отъезд:
   ночная кухня-гостиная, на стене старая карта Средиземноморья с островом Менорка, Том в домашнем свитере за столом с огромной банкой майонеза,
   соседи: бабушка в дверях с полотенцем, друг с бутербродом. По словам: «Майонез» — крышка банки слетает; «Маона» — на этикетке проступает MAHON;
   «город» — красная булавка втыкается в Менорку; «битва» — на карте вспыхивают пушки, кораблики, дым, лампа качается (тряска); «соус?» — «?» из
   майонеза; «Откусим» — Том ест ложку. Главный свет — тёплая лампа над столом; второй — холодная луна в окне. */
(() => {
  EV.hk_mayo = wtw('h1', 'Майонез');
  EV.hk_mahon = wtw('h1', 'Маона»!');
  EV.hk_city = wtw('h1', 'город:');
  EV.hk_battle = wtw('h1', 'битва.');
  EV.hk_q = wtw('h1', 'чём');
  EV.hk_bite = wtw('h2', 'Откусим');
  SHAKES.push([EV.hk_battle + 0.1, 0.2, 7], [EV.hk_bite + 0.05, 0.12, 4]);
  KEYW.push('«соус', 'Маона»!');
  const pk = t => sm(clamp((t - 0.5) / 0.95));

  function wall(t) {                                                      // стена: изразцы снизу, обои с ромбами сверху, полка банок, часы, окно с луной и морем
    vgrad(-500, 1500, ['#2a2030', '#3a2c3a', '#4a3a3a']); const r = rng(30201);
    for (let i = 0; i < 16; i++) for (let j = 0; j < 9; j++) { const x = -400 + i * 110, y = -400 + j * 110; poly([[x, y - 30], [x + 30, y], [x, y + 30], [x - 30, y]], { wash: '#4a3a48', washA: 0.5, line: false }); ell(x, y, 5, 5, { wash: '#8a6a5a', washA: 0.6, line: false }); }
    const tl = rect(-500, 900, 2100, 560, { wash: '#d8d0c0', washA: 1, w: 2, col: '#6a6058', key: 30202 }); for (let i = 0; i < 22; i++) pencil([[-500 + i * 96, 900], [-500 + i * 96, 1460]], { w: 2, col: '#8a8478', a: 0.6, pass2: false }); for (let j = 0; j < 6; j++) pencil([[-500, 900 + j * 96], [1600, 900 + j * 96]], { w: 2, col: '#8a8478', a: 0.6, pass2: false });
    shadeG(tl.path, 0, 1460, 0, 900, '#8a7a6a', 0.4); for (let i = 0; i < 8; i++) { const x = -400 + i * 230; poly([[x, 950], [x + 26, 976], [x, 1002], [x - 26, 976]], { wash: '#2a5aa8', washA: 0.7, w: 1 }); }
    push(-80, 360, 1); const win = rect(-170, -260, 340, 440, { wash: '#0e1838', washA: 1, w: 8, col: '#5a4030', key: 30203 }); ctx.save(); ctx.clip(win.path); vgrad(-260, 180, ['#0a1030', '#1a2a5a', '#2a3a6a']); ell(60, -160, 40, 40, { wash: '#f0ecd0', washA: 1, w: 1.4 }); glow(60, -160, 90, 'rgba(200,220,255,1)', 0.3);
    for (let i = 0; i < 6; i++) pencil([[-170, 60 + i * 22], [170, 64 + i * 22 + Math.sin(t * 2 + i) * 4]], { w: 3, col: '#5a7ab8', a: 0.5, pass2: false }); sil([[-170, 60], [-120, 20], [-60, 40], [0, 10], [60, 50], [170, 30], [170, 70], [-170, 70]], '#0a0e20', 1); for (let i = 0; i < 12; i++) ell(-150 + r() * 300, -240 + r() * 120, 2, 2, { wash: '#ffffff', washA: 0.8, line: false }); ctx.restore();
    pencil([[0, -260], [0, 180]], { w: 6, col: '#5a4030', pass2: false }); pencil([[-170, -40], [170, -40]], { w: 6, col: '#5a4030', pass2: false }); blob([[-200, -280], [-150, -100], [-190, 200], [-220, 200]], { wash: '#a83a3a', washA: 1, w: 2 }); pop();
    push(1060, 300, 0.9); ell(0, 0, 70, 70, { wash: '#f8f0dc', washA: 1, w: 4, col: '#4a3a2a' }); for (let i = 0; i < 12; i++) { const a = i * 0.524; pencil([[Math.cos(a) * 56, Math.sin(a) * 56], [Math.cos(a) * 64, Math.sin(a) * 64]], { w: 3, col: '#4a3a2a', pass2: false }); } pencil([[0, 0], [0, -46]], { w: 5, col: '#2a1a0a', pass2: false }); pencil([[0, 0], [Math.cos(t * 0.5) * 36, Math.sin(t * 0.5) * 36]], { w: 3, col: '#c8201a', pass2: false }); pop();
  }
  function mapWall(t) {                                                   // старая карта Средиземноморья: берега, Менорка, корабли и пушки на «битва», булавка на «город»
    push(560, 640, 1, -0.02); const m = rect(-320, -220, 640, 440, { wash: '#e8d4a4', washA: 1, w: 4, col: '#6a4a24', key: 30210 }); shadeG(m.path, 320, 220, -100, -100, '#b89a64', 0.5); if (t > 1.5) hudBox('карта', -320, -220, 320, 220);
    ctx.save(); ctx.clip(m.path); rect(-320, -220, 640, 440, { wash: '#a8c8c8', washA: 0.55, line: false });
    blob([[-320, -220], [-100, -220], [-40, -170], [-120, -120], [-200, -150], [-320, -100]], { wash: '#d8c08a', washA: 1, w: 2, col: '#6a4a24' }); blob([[120, -220], [320, -220], [320, -60], [220, -110], [160, -170]], { wash: '#d8c08a', washA: 1, w: 2, col: '#6a4a24' });
    blob([[-320, 140], [-60, 120], [100, 150], [320, 120], [320, 220], [-320, 220]], { wash: '#d8c08a', washA: 1, w: 2, col: '#6a4a24' }); blob([[-150, -20], [-90, -40], [-60, 0], [-120, 20]], { wash: '#d8c08a', washA: 1, w: 1.8, col: '#6a4a24' });
    const mk = blob([[40, -10], [100, -30], [150, -10], [120, 20], [60, 16]], { wash: t > EV.hk_city ? '#f0c060' : '#d8c08a', washA: 1, w: 2.4, col: '#6a4a24', key: 30211 }); txt('Menorca', 96, 50, 24, { font: 'Hand', col: '#4a2a10' });
    for (let i = 0; i < 18; i++) { const a = i * 0.35; pencil([[0, 0], [Math.cos(a) * 400, Math.sin(a) * 400]], { w: 1, col: '#6a4a24', a: 0.25, pass2: false }); }
    if (t > EV.hk_battle - 0.1) { const q = clamp((t - EV.hk_battle) / 1.2), r = rng(hsh(FRAME, 30212)); for (let i = 0; i < 4; i++) { const bx = 40 + i * 40 + Math.sin(i * 3) * 20, by = -60 + (i % 2) * 120; push(bx + q * 20, by, 0.12); shipXVIII(0, 0, 1, t, { ph: i, key: 30213 + i, flag: i % 2 ? 'uk' : 'fr' }); pop(); }
      for (let i = 0; i < 5; i++) { if (r() > 0.5) glow(60 + r() * 100, -30 + r() * 60, 18, 'rgba(255,170,60,1)', 0.35); ell(60 + i * 24, -20 - q * 40 - i * 6, 14 + q * 20, 10 + q * 12, { wash: '#e8e0d8', washA: 0.5 * (1 - q * 0.6), line: false }); } }
    ctx.restore(); txt('MARE NOSTRUM', -150, -180, 22, { font: 'Hand', col: '#6a4a24' }); push(-250, 150, 0.6); for (let i = 0; i < 8; i++) { const a = i * 0.785; poly([[0, 0], [Math.cos(a) * 50, Math.sin(a) * 50], [Math.cos(a + 0.2) * 18, Math.sin(a + 0.2) * 18]], { wash: i % 2 ? '#a83a2a' : '#4a2a10', washA: 1, w: 1 }); } pop();
    if (t > EV.hk_city) { const k = popK(t, EV.hk_city, 0.35); push(100, -10 - (1 - k) * 80, 1); pencil([[0, 0], [10, -60]], { w: 3, col: '#5a5a5a', pass2: false }); ell(10, -66, 14, 14, { wash: '#d8201a', washA: 1, w: 2 }); ell(6, -70, 4, 4, { wash: '#ffffff', washA: 0.8, line: false }); pop(); ell(100, -4, 60 * k, 40 * k, { wash: '#d8201a', washA: 0, w: 4, col: '#d8201a' }); }
    pop();
  }
  function folk(t) {                                                      // бабушка в дверях с полотенцем, друг с бутербродом — реагируют на «битва»
    const bt = t > EV.hk_battle && t < EV.hk_q + 0.5;
    push(1000, 420, 1); rect(-110, -320, 220, 740, { wash: '#3a2a1a', washA: 1, w: 5, col: '#1a0e06' }); rect(-96, -306, 192, 712, { wash: '#f8d890', washA: 0.25, line: false }); glow(0, 0, 160, 'rgba(255,210,140,1)', 0.18); pop();
    human(1000, 1180, 1.05, t, { body: '#7a5a9a', legs: '#4a3a5a', hair: '#d8d8d8', face: bt ? 'shock' : 'smile', armL: 'hold', armR: bt ? 'up' : 'hold', look: -0.6, seed: 30220, flip: -1 }); pencil([[1030, 1010], [1040, 1100]], { w: 14, col: '#f8f4ec', pass2: false });
    human(150, 1240, 1.0, t, { body: '#3a8a6a', legs: '#2a3a4a', hair: '#2a1a0a', face: bt ? 'shock' : t > EV.hk_bite ? 'grin' : 'smile', armL: 'hold', armR: 'hold', look: 0.5, seed: 30221 });
    push(190, 1010, 1); rect(-50, -14, 100, 28, { wash: '#d8a860', washA: 1, w: 2, col: '#6a4a20' }); pencil([[-46, 0], [46, 0]], { w: 6, col: '#7ab840', pass2: false }); pencil([[-44, 6], [44, 6]], { w: 5, col: MY.mayo, pass2: false }); rect(-50, 8, 100, 20, { wash: '#d8a860', washA: 1, w: 2, col: '#6a4a20' }); pop();
  }
  function lamp(t) {                                                      // абажур над столом — главный свет, качается после «битва»
    const sw = t > EV.hk_battle ? Math.sin((t - EV.hk_battle) * 5) * 0.12 * Math.exp(-(t - EV.hk_battle) * 0.8) : Math.sin(t) * 0.01;
    push(600, -560, 1, sw); pencil([[0, 0], [0, 640]], { w: 3, col: '#1a1a1a', pass2: false }); blob([[-120, 760], [-70, 640], [70, 640], [120, 760]], { wash: '#c8783a', washA: 1, w: 3, col: '#4a2a10', key: 30230 }); ell(0, 770, 26, 16, { wash: '#fff4c0', washA: 1, w: 1.4 }); glow(0, 760, 140, 'rgba(255,200,120,1)', 0.33); pop();
  }
  function table(t) {                                                     // стол: клетчатая скатерть, банка-герой, хлеб, нож, бутерброды, горчица, чеснок, лимон, крошки
    const tb = rect(-500, 1440, 2200, 600, { wash: '#c8402a', washA: 1, w: 3, col: '#4a1408', key: 30240 }); for (let i = 0; i < 24; i++) { pencil([[-500 + i * 92, 1440], [-500 + i * 92, 2000]], { w: 18, col: '#f8f0e0', a: 0.45, pass2: false }); } for (let j = 0; j < 6; j++) pencil([[-500, 1470 + j * 92], [1700, 1470 + j * 92]], { w: 18, col: '#f8f0e0', a: 0.45, pass2: false });
    shadeG(tb.path, 0, 1440, 0, 1900, '#4a1408', 0.4);
    const lid = t < EV.hk_mayo ? 0 : t < EV.hk_mayo + 0.6 ? null : 'off'; mayoJar(340, 1460, 1.0, t, { key: 30241, lid: lid === null ? 'off' : lid, label: t > EV.hk_mahon ? 'MAHONNAISE' : 'MAYONNAISE', sub: t > EV.hk_mahon ? '«из Маона»' : 'домашний' });
    if (t > EV.hk_mayo && t < EV.hk_mayo + 1.2) { const q = (t - EV.hk_mayo) / 1.2; push(360 - q * 260, 1190 - Math.sin(q * 3.1) * 300, 1.3, q * 9); rect(-82, -34, 164, 34, { wash: '#2a4a9a', washA: 1, w: 2.4, col: '#0a1a3a' }); pop(); }
    if (t > EV.hk_mahon) { const k = popK(t, EV.hk_mahon, 0.3); ell(340, 1340, 100 * k, 34 * k, { wash: '#d8201a', washA: 0, w: 5, col: '#d8201a' }); }
    push(-60, 1500, 1); blob([[-120, 0], [-110, -60], [0, -80], [110, -60], [120, 0]], { wash: '#c8883a', washA: 1, w: 2.4, col: '#5a3010' }); for (let i = 0; i < 4; i++) pencil([[-70 + i * 46, -60], [-50 + i * 46, -20]], { w: 3, col: '#8a5a20', pass2: false }); pop();
    push(80, 1560, 1, -0.2); rect(-100, -6, 140, 12, { wash: '#c8ccd4', washA: 1, w: 1.6 }); rect(40, -9, 80, 18, { wash: '#4a2a10', washA: 1, w: 1.6 }); pop();
    mustardJar(560, 1480, 0.9); garlicBulb(640, 1500, 0.8); lemonSlice(200, 1580, 40, 0.4, {}); crumbs(0, 1600, t, 0, 16, 30242);
    if (t > EV.hk_q - 0.1 && t < EV.hk_bite + 0.3) { const k = clamp((t - EV.hk_q + 0.1) / 0.6); push(330, 1120, 1.2); const P = spline([[-30, -60], [0, -100], [40, -70], [10, -20], [0, 20]], false, 10); pencil(P.slice(0, Math.max(2, Math.floor(P.length * k))), { w: 24, col: MY.mayo, pass2: false }); pencil(P.slice(0, Math.max(2, Math.floor(P.length * k))).map(([x, y]) => [x - 5, y - 5]), { w: 6, col: '#ffffff', a: 0.8, pass2: false }); if (k > 0.9) ell(0, 50, 14, 12, { wash: MY.mayo, washA: 1, w: 1.4, col: MY.mayoS }); pop(); }
    castShadow(720, 1450, 280, 120, 0.5, 0.25);
  }
  function macro(t) {                                                     // ВАУ: майонез сверху во весь экран, ложка закручивает вихрь, камера ныряет в центр, корона брызг
    const k = pk(t); if (k >= 1) return; const a = 1 - sm(clamp((k - 0.72) / 0.28));
    scr(() => { ctx.save(); ctx.globalAlpha = a; vgrad(0, 1920, ['#e8d8a8', '#f8ecc8', '#e8d8a8']); const z = 1 + k * 3.5;
      push(540, 960, z, t * 0.8); mayoGloss(0, 0, 700, 700, t, { key: 30250, spin: -t * 4 }); for (let i = 0; i < 5; i++) pencil(ellPts(0, 0, 120 + i * 120, 120 + i * 120, 0, 0, 40).slice(0, 30), { w: 6, col: MY.mayoS, a: 0.3, pass2: false }); pop();
      const sp = clamp(t / 0.5); push(lerp(900, 600, sp), lerp(300, 900, sp), 2.2 * (1 - k * 0.5), -0.6 + t * 2); pencil([[0, 0], [0, -520]], { w: 34, col: '#c8ccd4', pass2: false }); ell(0, 70, 76, 110, { wash: '#d8dce4', washA: 1, w: 3 }); ell(-20, 40, 18, 40, { wash: '#ffffff', washA: 0.7, line: false }); pop();
      if (t > 0.6) { const q = clamp((t - 0.6) / 0.6), r = rng(30251); for (let i = 0; i < 22; i++) { const an = r() * 6.28, d = 80 + q * (300 + r() * 500); ell(540 + Math.cos(an) * d, 960 + Math.sin(an) * d - q * 200, 22 * (1 - q) + 6, 30 * (1 - q) + 6, { wash: MY.mayo, washA: 1 - q * 0.5, w: 1.4, col: MY.mayoS }); } }
      ctx.restore(); });
  }
  WORLD.hook = (t, u, cat) => {
    lay(12, () => { wall(t); haze('#4a3a5a', 0.05); });
    lay(3.2, () => { mapWall(t); folk(t); motes(14, [0, 200, 1100, 1300], '#ffe8b0', t, 30260, { sp: 2, sz: 3, a: 0.35, wob: 3 }); });
    lay(1.6, () => { lamp(t); });
    lay(1, () => { lightPool(560, 1460, 720, 140, 'rgba(255,200,130,1)', 0.3); cat(); table(t); });
    lay(0.65, () => { push(-160, 1900, 1.4); oilBottle(0, 0, 1.4, {}); pop(); push(1250, 1950, 1.5); for (let i = 0; i < 3; i++) ell(i * 40, -30 - i * 16, 70, 22, { wash: ['#f8f0e0', '#c8402a'][i % 2], washA: 1, w: 2 }); pop();
      motes(8, [100, 500, 1000, 1400], '#ffffff', t, 30270, { sp: -4, sz: 4, a: 0.25, wob: 4 }); moodDark(560, 1000, 540, 1500, '#0a0610', 0.42); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'homeA', light: { side: -1, rim: '#ffd8a0' }, grade: ['#ffb070', 0.05],
    act: () => [[0, 'awe'], [EV.hk_mayo, 'shock'], [EV.hk_mahon, 'proud'], [EV.hk_city, 'suspicious'], [EV.hk_battle, 'scared'], [EV.hk_q, 'sideeye'], [EV.hk_bite, 'smug'], [EV.hk_bite + 0.3, 'grin']],
    pose: (t, u, b) => { const pt = t > EV.hk_city && t < EV.hk_battle + 0.3, bite = t > EV.hk_bite;
      return Object.assign(b, { x: 720, y: 1600, s: 1.16, flip: true, look: pt ? [-0.4, -0.9] : t > EV.hk_battle && t < EV.hk_q ? [-0.5, -0.7] : [-0.5, 0.3], hand: pt ? [120, -470] : bite ? [80, -330] : [190, -250], handF: [-90, -230], point: pt ? 1 : undefined,
        prop: 'spoonMayoP', propAng: 0, squint: bite && t < EV.hk_bite + 0.6, tailUp: bite, chatter: t > EV.hk_battle && t < EV.hk_battle + 0.5 }); },
    cam: () => [[0, 560, 1080, 0.24], [EV.hk_mahon, 540, 1100, 0.26], [EV.hk_city, 580, 980, 0.27], [EV.hk_q, 600, 1120, 0.28], [EV.hk_bite, 620, 1160, 0.32], [S1.hook, 630, 1170, 0.34]]
  };
})();
