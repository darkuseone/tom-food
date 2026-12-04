/* 032 — `fry`: «Плитку для еды отлил англичанин Фрай в 1847-м. Но грубую и горькую.»
   Фабрика J. S. Fry & Sons в Бристоле, 1847: кирпичный цех, высокие арочные окна с косыми лучами и пылью, паровая машина с маховиком и ремнями
   к потолочному валу, лента с формами, работницы в чепцах пакуют плитки, ящики FRY'S; сам Джозеф Фрай в цилиндре и бакенбардах.
   Том — рабочий-кондитер (victorianA) с ковшом. По словам: «Плитку» — по ленте едет форма; «для еды» — Том показывает на рот; «отлил» — из ковша
   льётся шоколад в форму; «Фрай» — Фрай приподнимает цилиндр, табличка FRY'S загорается; «1847-м» — пресс штампует «1847» на плитке;
   «грубую» — Том кусает — КРАК, крошки; «горькую» — Том морщится, язык наружу. Главный свет — дневные лучи из окон (пыль), второй — топка машины.
   Переход В сцену: сверху опускается чугунная плита пресса с заклёпками — над ней уже фабрика. */
(() => {
  EV.fr_bar = wtw('s5', 'Плитку');
  EV.fr_eat = wtw('s5', 'еды');
  EV.fr_pour = wtw('s5', 'отлил');
  EV.fr_fry = wtw('s5', 'Фрай');
  EV.fr_year = wtw('s5', '1847-м.');
  EV.fr_rough = wtw('s5', 'грубую');
  EV.fr_bitter = wtw('s5', 'горькую.');
  SHAKES.push([EV.fr_year + 0.1, 0.12, 4], [EV.fr_rough + 0.05, 0.15, 5]);
  KEYW.push('Фрай', 'грубую');
  Object.assign(PROPS, { ladleP() { push(0, -30, 1, -0.6); pencil([[0, 90], [0, -60]], { w: 8, col: '#5a3a1a' }); const b = blob([[-40, -60], [40, -60], [30, -100], [-30, -100]], { wash: '#8a8e96', washA: 1, w: 2, col: '#2a2a30' }); ell(0, -96, 30, 8, { wash: CH.dark, washA: 1, w: 1 }); pop(); },
    roughBarP() { chocBar(0, -20, 0.4, 0, { cols: 3, rows: 5, rough: true, bite: 1, key: 32900 }); } });
  const belt = t => t * 60;

  function hall(t) {                                                      // дальний план: кирпичные стены, арочные окна, потолочный вал с ремнями, балки, часы фабрики
    vgrad(-700, 1400, ['#2a1a14', '#3a2418', '#4a2e1e']);
    const w = rect(-700, -400, 2600, 1800, { wash: '#8a4a32', washA: 1, line: false, key: 32901 }); for (let j = 0; j < 40; j++) for (let i = 0; i < 30; i++) { if ((i * 7 + j * 3) % 5) continue; rect(-700 + i * 90 + (j % 2) * 45, -400 + j * 40, 86, 36, { wash: '#7a3a24', washA: 0.6, w: 0.8, col: '#4a1a10' }); }
    hatch(w.path, bbOf([[-700, -400], [1900, 1400]]), { gap: 40, a: 0.25, col: '#3a140a', ang: 0, key: 32902, w: 1.2 });
    for (let i = 0; i < 4; i++) { const wx = -320 + i * 440; push(wx, 300, 1); rect(-120, -420, 240, 520, { wash: '#c8d8e0', washA: 1, w: 4, col: '#2a1a10' }); ell(0, -420, 120, 90, { wash: '#c8d8e0', washA: 1, w: 4, col: '#2a1a10' });
      for (let k = 0; k < 3; k++) pencil([[-120 + k * 120, -480], [-120 + k * 120, 100]], { w: 6, col: '#2a1a10', pass2: false }); for (let k = 0; k < 6; k++) pencil([[-120, -360 + k * 90], [120, -360 + k * 90]], { w: 5, col: '#2a1a10', pass2: false });
      rect(-100, -60, 200, 140, { wash: '#8a9aa8', washA: 0.4, line: false }); pop(); shaft(wx, 100, 220, 1500, 0.32, 'rgba(255,245,215,1)', 0.13); }
    rect(-700, -360, 2600, 30, { wash: '#3a2a20', washA: 1, w: 2 }); for (let i = 0; i < 8; i++) { const px = -500 + i * 300; ell(px, -345, 40, 40, { wash: '#5a5660', washA: 1, w: 2 }); push(px, -345, 1, belt(t) / 40); for (let k = 0; k < 4; k++) { ctx.rotate(1.57); pencil([[0, 0], [0, -36]], { w: 3, col: '#2a2a30', pass2: false }); } pop();
      pencil([[px - 36, -345], [px - 30, 300]], { w: 6, col: '#3a2a1a', pass2: false }); pencil([[px + 36, -345], [px + 30, 300]], { w: 6, col: '#3a2a1a', pass2: false }); }
    for (let i = 0; i < 4; i++) pencil([[-700, -200 + i * 6], [1900, -200 + i * 6]], { w: 3, col: '#2a1a10', a: 0.4, pass2: false });
    push(560, -120, 1); ell(0, 0, 80, 80, { wash: '#f4ecd8', washA: 1, w: 4, col: '#3a2a1a' }); pencil([[0, 0], [0, -56]], { w: 5, col: '#2a1a10', pass2: false }); pencil([[0, 0], [Math.cos(t) * 64, Math.sin(t) * 64]], { w: 3, col: '#2a1a10', pass2: false }); txt("FRY'S", 0, 40, 22, { font: 'Osw', col: '#5a2a10' }); pop();
  }
  function machines(t) {                                                  // средний план: паровая машина с маховиком, топка, котлы-мешалки, работницы пакуют, ящики FRY'S
    push(1180, 1150, 1); rect(-160, -360, 160, 360, { wash: '#3a3a42', washA: 1, w: 3, col: '#0a0a10' }); rect(-150, -140, 140, 120, { wash: '#1a0a04', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) { const fy = -((t * 70 + i * 20) % 80); blob([[-120 + i * 30, -20], [-105 + i * 30, -60 + fy * 0.5], [-90 + i * 30, -20]], { wash: '#ff8a30', washA: 0.9, line: false }); } glow(-80, -80, 140, 'rgba(255,130,40,1)', 0.6);
    rect(-120, -560, 60, 200, { wash: '#2a2a30', washA: 1, w: 2 }); for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; ell(-90 + q * 30, -580 - q * 200, 30 + q * 40, 20 + q * 30, { wash: '#d8d0c8', washA: 0.5 * (1 - q), line: false }); }
    push(120, -200, 1, t * 2.4); ell(0, 0, 150, 150, { wash: 'rgba(0,0,0,0)', washA: 0, w: 14, col: '#2a2a30' }); for (let i = 0; i < 8; i++) { ctx.rotate(0.785); pencil([[0, 0], [0, -146]], { w: 8, col: '#3a3a42', pass2: false }); } ell(0, 0, 24, 24, { wash: '#5a5660', washA: 1, w: 2 }); pop();
    const pr = Math.sin(t * 2.4) * 60; pencil([[0, -200], [120 + Math.cos(t * 2.4) * 100, -200 + Math.sin(t * 2.4) * 100]], { w: 12, col: '#5a5660', pass2: false }); rect(-60 + pr, -230, 60, 60, { wash: '#8a8e96', washA: 1, w: 2 }); pop();
    for (let i = 0; i < 2; i++) { push(-260 + i * 300, 1080, 1); const p = shape(spline([[-90, -160], [-100, -40], [-70, 0], [70, 0], [100, -40], [90, -160]], false, 8), { wash: '#a8acb4', washA: 1, w: 2.4, col: '#2a2a30', key: 32910 + i }); shadeG(p.path, -100, 0, 100, 0, '#3a3a42', 0.5); ell(0, -160, 90, 18, { wash: CH.dark, washA: 1, w: 2 });
      push(0, -170, 1, Math.sin(t * 3 + i) * 0.3); pencil([[0, 0], [0, -120]], { w: 8, col: '#5a5660', pass2: false }); pencil([[-40, -20], [40, -20]], { w: 6, col: '#5a5660', pass2: false }); pop(); steamWisps(0, -180, 0.8, t, 2, 32912 + i, 0.3); pop(); }
    for (let i = 0; i < 3; i++) human(-120 + i * 180, 1200, 0.7, t, { body: ['#5a6a8a', '#7a4a5a', '#4a6a5a'][i], legs: '#3a3a42', long: 1, hair: '#5a3a1a', face: 'smile', armL: 'hold', armR: i === 1 ? 'up' : 'hold', seed: 32915 + i, hat: 'cap', hatCol: '#f4f0e6' });
    for (let i = 0; i < 4; i++) { push(620 + (i % 2) * 120, 1200 - Math.floor(i / 2) * 110, 1); const c = rect(-56, -100, 112, 100, { wash: '#b8884a', washA: 1, w: 2.4, col: '#4a2a10', key: 32920 + i }); hatch(c.path, bbOf([[-56, -100], [56, 0]]), { gap: 14, a: 0.3, col: '#6a4a1a', ang: 0, key: 32924 + i, w: 1.4 }); txt("FRY'S", 0, -40, 24, { font: 'Osw', col: '#5a1a0a' }); pop(); }
  }
  function line(t) {                                                      // лента с формами (ближний план), ковш льёт, пресс штампует 1847, Фрай в цилиндре
    const bx = rect(-400, 1260, 1300, 40, { wash: '#4a4a52', washA: 1, w: 3, col: '#0a0a10', key: 32930 }); for (let i = 0; i < 22; i++) { const x = -400 + ((i * 60 + belt(t)) % 1320); pencil([[x, 1262], [x, 1298]], { w: 2, col: '#2a2a30', pass2: false }); }
    for (const rx of [-380, 880]) { ell(rx, 1280, 26, 26, { wash: '#6a6a72', washA: 1, w: 2 }); }
    for (let i = 0; i < 6; i++) { const mx = -300 + ((i * 220 + belt(t) * 0.6) % 1320); if (mx > 900) continue; push(mx, 1258, 1); rect(-90, -40, 180, 40, { wash: '#7a7e86', washA: 1, w: 2, col: '#2a2a30' }); for (let k = 0; k < 3; k++) rect(-80 + k * 56, -34, 48, 28, { wash: mx > 300 ? CH.dark : '#3a3a42', washA: 1, w: 1.2 }); pop(); }
    if (t > EV.fr_pour - 0.1 && t < EV.fr_year + 0.3) pourStream(520, 1050, 470, 1220, t, { w: 14 });
    const press = t > EV.fr_year ? Math.max(0, 1 - Math.abs((t - EV.fr_year - 0.2) / 0.2)) : 0; push(300, 900 + press * 260, 1); rect(-90, -400, 180, 400, { wash: '#3a3a42', washA: 1, w: 3, col: '#0a0a10' }); rect(-110, -20, 220, 40, { wash: '#5a5660', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) ell(-80 + i * 54, -200, 6, 6, { wash: '#8a8e96', washA: 1, line: false }); pop();
    if (t > EV.fr_year + 0.2) { const k = popK(t, EV.fr_year + 0.25, 0.35); push(300, 1210, 1); chocBar(0, -10, 0.5, t, { cols: 3, rows: 4, rough: true, rot: 1.57, key: 32931 }); push(0, -10, k); txt('1847', 0, 10, 40, { font: 'Osw', col: '#c8a070' }); pop(); pop(); }
    const fx = -40, up = t > EV.fr_fry && t < EV.fr_rough; human(fx, 1300, 1.0, t, { body: '#2a2a3a', legs: '#5a5a6a', hair: '#8a6a4a', face: up ? 'grin' : 'smile', armL: up ? 'up' : 'hold', armR: 'point', seed: 32940, beard: 1, hat: up ? null : 'merchant', hatCol: '#1a1a1a' });
    if (up) { push(fx - 40, 740 - Math.sin((t - EV.fr_fry) * 4) * 20, 1, -0.2); rect(-50, -120, 100, 120, { wash: '#1a1a1a', washA: 1, w: 2 }); rect(-80, -10, 160, 20, { wash: '#1a1a1a', washA: 1, w: 2 }); pop(); }
    if (t > EV.fr_fry) { const k = popK(t, EV.fr_fry, 0.35); push(445, 830, k * 0.8); rect(-130, -44, 260, 88, { wash: '#2a1a10', washA: 1, w: 3, col: '#c8a040' }); txt("J. S. FRY", 0, 16, 44, { font: 'Osw', col: '#f0d080' }); hudBox('вывеска FRY', -130, -44, 130, 44); pop(); }
  }
  function front(t) {                                                     // передний: дощатый пол, ящик с плитками, мешки сахара, крошки, кошка цеха
    const fl = rect(-500, 1440, 2200, 520, { wash: '#6a4a30', washA: 1, w: 3, col: '#1a0a04', key: 32950 }); shadeG(fl.path, 0, 1440, 0, 1960, '#1a0a04', 0.5); for (let i = 0; i < 12; i++) pencil([[-500, 1460 + i * 42], [1700, 1460 + i * 42]], { w: 2, col: '#3a2414', a: 0.6, pass2: false });
    push(120, 1540, 1); const b = rect(-120, -90, 240, 90, { wash: '#b8884a', washA: 1, w: 2.4, col: '#4a2a10' }); for (let i = 0; i < 5; i++) chocBar(-90 + i * 45, -96, 0.14, t, { cols: 3, rows: 5, rough: true, rot: 0.1, key: 32951 + i }); pop();
    for (let i = 0; i < 2; i++) { push(1120 + i * 140, 1560, 1); const s = blob([[-60, 0], [-70, -110], [-40, -140], [40, -140], [70, -110], [60, 0]], { wash: '#e8e0cc', washA: 1, w: 2.4, col: '#5a5040' }); txt('SUGAR', 0, -60, 22, { font: 'Osw', col: '#3a3a5a' }); pop(); }
    if (t > EV.fr_rough) for (let i = 0; i < 10; i++) { const r = rng(32960 + i), q = clamp((t - EV.fr_rough) / 0.9); poly([[680 + (r() - 0.5) * 200 * q, 1080 + q * 380 * r()], [690 + (r() - 0.5) * 200 * q, 1076 + q * 380 * r()], [686 + (r() - 0.5) * 200 * q, 1090 + q * 380 * r()]], { wash: i % 2 ? CH.dark : '#7a5a3a', washA: 1, w: 0.6 }); }
    if (t > EV.fr_rough && t < EV.fr_rough + 0.5) { const q = (t - EV.fr_rough) / 0.5, k = popK(t, EV.fr_rough, 0.2); push(520, 980, k * (1 - q * 0.3), -0.1); txt('КРАК!', 0, 0, 60, { font: 'Osw', col: '#f0d080' }); pop(); }
  }
  WORLD.fry = (t, u, cat) => {
    lay(14, () => { hall(t); haze('#4a2a1a', 0.05); });
    lay(3.4, () => { machines(t); haze('#5a3a24', 0.03); });
    lay(1.7, () => { line(t); lightPool(300, 1290, 520, 80, 'rgba(255,230,190,1)', 0.25); });
    lay(1, () => { lightPool(600, 1470, 720, 130, 'rgba(255,225,180,1)', 0.3); cat(); front(t); castShadow(800, 1450, 300, 180, 0.6, 0.32); });
    lay(0.65, () => { push(-170, 1960, 1.5); rect(-30, -700, 60, 700, { wash: '#2a2a30', washA: 1, w: 3 }); for (let i = 0; i < 6; i++) ell(0, -600 + i * 100, 8, 8, { wash: '#6a6a72', washA: 1, line: false }); pop();
      push(1270, 1960, 1.5); ell(0, -120, 140, 140, { wash: 'rgba(0,0,0,0)', washA: 0, w: 18, col: '#3a3a42' }); pop();
      motes(18, [0, 300, 1100, 1400], '#ffe8c0', t, 32970, { sp: 2, sz: 3, a: 0.4, wob: 4 }); moodDark(560, 1000, 560, 1500, '#0a0604', 0.4); });
  };
  DIR.fry = {
    outfit: 'victorianA', light: { side: -1, rim: '#ffe8c0' }, grade: ['#ffc890', 0.05],
    act: () => [[S0.fry, 'talk'], [EV.fr_eat, 'grin'], [EV.fr_pour, 'proud'], [EV.fr_fry, 'awe'], [EV.fr_year, 'proud'], [EV.fr_rough, 'shock'], [EV.fr_bitter, 'annoyed']],
    pose: (t, u, b) => { const pour = t > EV.fr_pour - 0.1 && t < EV.fr_year + 0.3, eat = t > EV.fr_rough;
      return Object.assign(b, { x: 800, y: 1620, s: 1.14, flip: true, look: pour ? [-0.9, 0.5] : [-0.5, 0.1], hand: eat ? [100, -330] : pour ? [300, -420] : t > EV.fr_eat && t < EV.fr_pour ? [60, -360] : [180, -260], handF: [-90, -230], prop: eat ? 'roughBarP' : 'ladleP', propAng: pour ? -0.8 : 0, squint: t > EV.fr_bitter, tongue: t > EV.fr_bitter + 0.2 }); },
    cam: () => [[S0.fry, 620, 1060, 0.24], [EV.fr_pour, 580, 1080, 0.25], [EV.fr_rough, 660, 1100, 0.27], [S1.fry, 680, 1110, 0.28]],
    hud: t => infoPlate(t, EV.fr_year, S1.fry - 0.15, { kind: 'num', title: 'ПЕРВАЯ ПЛИТКА', big: '1847', sub: 'Фрай, Бристоль', y: 560 })
  };
  // переход: сверху опускается чугунная плита пресса с заклёпками; над ней — уже фабрика Фрая, под ней — монастырь
  TRANS_IN.fry = { a: 0.25, b: 0.5, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), y = -80 + e * 2080; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, Math.max(0, y - 40)); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.fillStyle = '#2e2e36'; ctx.fillRect(0, y - 40, 1080, 80); ctx.fillStyle = '#5a5a64'; ctx.fillRect(0, y - 40, 1080, 10); ctx.fillStyle = '#16161c'; ctx.fillRect(0, y + 30, 1080, 10);
      ctx.fillStyle = '#8a8e96'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.arc(45 + i * 90, y, 9, 0, 6.283); ctx.fill(); } });
  } };
})();
