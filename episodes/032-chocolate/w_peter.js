/* 032 — `peter`: «Швейцарец Петер семь лет искал мягкость — и взял сгущёнку у соседа Нестле!»
   Веве, 1875: мастерская Даниэля Петера — мраморный стол, медные тазы, весы, неудачные твёрдые плитки; в большом окне Женевское озеро, Альпы
   в снегу, пароход с колёсами, террасы виноградников; через узкий переулок — окно соседа Анри Нестле с банками сгущёнки. Том — швейцарский
   кондитер (swissP). По словам: «Швейцарец» — колокольчик коровы на лугу звенит; «Петер» — Петер с усами подкручивает ус; «семь лет» — на стене
   появляются 7 зарубок, календарь листается 1868→1875; «мягкость» — Том давит плитку, она не гнётся, лапа отскакивает; «взял сгущёнку» — сосед
   по верёвке-блоку переправляет банку через переулок; «Нестле!» — этикетка NESTLÉ светится, белая струя в таз, масса светлеет до молочной.
   Главный свет — дневное озёрное окно (косой луч), второй — блики на меди. Переход В сцену: молочный водоворот — круг-спираль раскрывает мастерскую. */
(() => {
  EV.pt_swiss = wtw('s6', 'Швейцарец');
  EV.pt_peter = wtw('s6', 'Петер');
  EV.pt_seven = wtw('s6', 'семь');
  EV.pt_soft = wtw('s6', 'мягкость');
  EV.pt_took = wtw('s6', 'взял');
  EV.pt_milk = wtw('s6', 'сгущёнку');
  EV.pt_nes = wtw('s6', 'Нестле!');
  SHAKES.push([EV.pt_soft + 0.2, 0.1, 3]);
  KEYW.push('семь', 'сгущёнку');
  const mix = t => sm(clamp((t - EV.pt_nes - 0.1) / 0.9));

  function view(t) {                                                      // дальний план: стена мастерской с большим окном: озеро, Альпы, пароход, виноградники, луг с коровой
    vgrad(-700, 1400, ['#3a3028', '#4a3e34', '#5a4a3c']);
    const w = rect(-700, -400, 2600, 1800, { wash: '#e8dcc4', washA: 1, line: false, key: 33001 }); shadeG(w.path, -700, 0, 1900, 0, '#a8987a', 0.35); hatch(w.path, bbOf([[-700, -400], [1900, 1400]]), { gap: 12, a: 0.08, col: '#6a5a3a', ang: 1.3, key: 33002, w: 1.1 });
    push(420, 260, 1); ctx.save(); ctx.beginPath(); ctx.rect(-420, -480, 840, 640); ctx.clip();
    vgrad(-480, 160, ['#7ab8e8', '#b8dcf4', '#e8f0f0']); for (let i = 0; i < 3; i++) { const x = ((i * 500 + t * 8) % 1600) - 600; blob([[x, -420 + i * 30], [x + 160, -450 + i * 30], [x + 300, -430 + i * 30], [x + 340, -400 + i * 30], [x + 40, -396 + i * 30]], { wash: '#ffffff', washA: 0.85, line: false }); }
    const al = poly([[-500, -60], [-340, -300], [-260, -220], [-140, -360], [-40, -260], [60, -330], [180, -200], [300, -380], [420, -240], [520, -100], [520, 0], [-500, 0]], { wash: '#8a9ab8', washA: 1, w: 2, col: '#3a4a6a', key: 33003 }); shadeG(al.path, -500, 0, 520, 0, '#5a6a8a', 0.35);
    for (const [px, py] of [[-140, -360], [60, -330], [300, -380], [-340, -300]]) poly([[px - 60, py + 70], [px, py], [px + 60, py + 70], [px + 20, py + 50], [px - 20, py + 64]], { wash: '#f8f8f4', washA: 1, w: 1.2 });
    const lk = rect(-500, -20, 1000, 200, { wash: '#4a90c0', washA: 1, line: false, key: 33004 }); shadeG(lk.path, 0, -20, 0, 180, '#2a6a98', 0.4); for (let i = 0; i < 8; i++) pencil([[-400 + i * 100 + Math.sin(t + i) * 10, 10 + i * 18], [-340 + i * 100 + Math.sin(t + i) * 10, 12 + i * 18]], { w: 3, col: '#e8f4ff', a: 0.6, pass2: false });
    const sx = ((t * 20) % 1200) - 500; push(sx, 40, 0.6); blob([[-120, 0], [120, 0], [100, 30], [-100, 30]], { wash: '#f4f0e6', washA: 1, w: 2 }); rect(-90, -40, 180, 40, { wash: '#f4f0e6', washA: 1, w: 1.6 }); rect(-10, -100, 22, 60, { wash: '#c8341a', washA: 1, w: 1.4 }); ell(30, 4, 30, 30, { wash: '#8a5a2a', washA: 1, w: 1.6 }); for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; ell(0 - q * 60, -110 - q * 80, 14 + q * 20, 10 + q * 14, { wash: '#8a8a8a', washA: 0.5 * (1 - q), line: false }); } pop();
    const vy = rect(-500, 110, 1000, 60, { wash: '#6a9a3a', washA: 1, line: false }); for (let i = 0; i < 20; i++) pencil([[-480 + i * 50, 120], [-470 + i * 50, 165]], { w: 4, col: '#3a6a1a', pass2: false });
    push(300, 150, 0.5); blob([[-60, 0], [-60, -50], [60, -50], [70, 0]], { wash: '#f4f0e6', washA: 1, w: 2 }); ell(-10, -30, 14, 10, { wash: '#3a2a1a', washA: 1, line: false }); ell(80, -60, 30, 24, { wash: '#f4f0e6', washA: 1, w: 2 }); const bell = t > EV.pt_swiss && t < EV.pt_swiss + 0.8; push(70, -30, 1, bell ? Math.sin(t * 30) * 0.5 : 0); poly([[-10, 0], [10, 0], [8, 24], [-8, 24]], { wash: '#e8c040', washA: 1, w: 1.4 }); pop(); pop();
    ctx.restore(); for (let i = 0; i < 3; i++) pencil([[-420 + i * 420, -480], [-420 + i * 420, 160]], { w: 14, col: '#5a3a1a', pass2: false }); pencil([[-420, -160], [420, -160]], { w: 10, col: '#5a3a1a', pass2: false }); rect(-450, 160, 900, 40, { wash: '#6a4a2a', washA: 1, w: 2 });
    for (let i = 0; i < 3; i++) { push(-300 + i * 300, 150, 0.6); blob([[-40, 0], [-30, -50], [30, -50], [40, 0]], { wash: '#c86a3a', washA: 1, w: 2 }); for (let j = 0; j < 5; j++) ell(-20 + j * 10, -60 - (j % 2) * 14, 12, 12, { wash: ['#e8342a', '#f4f0e6', '#e8c040'][j % 3], washA: 1, w: 1 }); pop(); }
    pop();
    shaft(420, 0, 520, 1600, 0.3, 'rgba(255,250,230,1)', 0.16);
    push(-300, 380, 1); rect(-100, -240, 200, 300, { wash: '#f4ecd8', washA: 1, w: 2.4, col: '#5a3a1a' }); const yr = t < EV.pt_seven ? 1868 : Math.min(1875, 1868 + Math.floor((t - EV.pt_seven) * 12)); rect(-100, -240, 200, 60, { wash: '#c8241a', washA: 1, w: 2 }); txt(String(yr), 0, -60, 70, { font: 'Osw', col: '#2a1a10' });
    if (t > EV.pt_seven && yr < 1875) { const q = ((t - EV.pt_seven) * 12) % 1; push(0, -180, 1, -q * 0.8); rect(-100, 0, 200, 240 * (1 - q), { wash: '#f8f0e0', washA: 1, w: 1.6 }); pop(); } pop();
    if (t > EV.pt_seven) { const n = Math.min(7, Math.floor((t - EV.pt_seven) * 12) + 1); for (let i = 0; i < n; i++) pencil([[-120 + i * 26, 560], [-112 + i * 26, 660]], { w: 6, col: '#3a2a1a', pass2: false }); if (n === 7) pencil([[-140, 640], [70, 580]], { w: 6, col: '#a8201a', pass2: false }); }
    push(1150, 160, 1); rect(-200, 0, 400, 18, { wash: '#6a4a2a', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) { const px = -150 + i * 100; const p = ell(px, -44, 44, 44, { wash: '#c86a3a', washA: 1, w: 2, col: '#5a2a10' }); shadeG(p.path, px - 44, 0, px + 44, 0, '#6a2a10', 0.45); ell(px - 14, -58, 10, 14, { wash: '#ffd8b0', washA: 0.7, line: false }); } pop();
  }
  function lane(t) {                                                      // средний план: переулок, окно соседа Нестле, верёвка-блок, банка едет через переулок
    push(1250, 700, 1); rect(-240, -400, 480, 900, { wash: '#d8c8a8', washA: 1, w: 3, col: '#5a4a3a', key: 33020 }); rect(-150, -280, 300, 360, { wash: '#2a2a32', washA: 1, w: 4, col: '#3a2a1a' }); for (let i = 0; i < 5; i++) { const sx = -110 + i * 52; rect(sx - 18, -150, 36, 60, { wash: '#2a6ac8', washA: 1, w: 1.4 }); ell(sx, -120, 10, 10, { wash: '#f4f0e6', washA: 1, line: false }); }
    rect(-180, 80, 360, 30, { wash: '#8a6a4a', washA: 1, w: 2 }); for (let i = 0; i < 3; i++) { push(-100 + i * 100, 80, 0.8); ell(0, -30, 36, 30, { wash: ['#e8342a', '#e8c040', '#f4f0e6'][i], washA: 1, w: 1.4 }); pop(); } pop();
    const on = t > EV.pt_took - 0.2; human(1250, 960, 0.8, t, { body: '#3a3a4a', legs: '#3a3a4a', hair: '#8a6a4a', face: t > EV.pt_nei ? 'grin' : 'smile', armL: on ? 'wave' : 'hold', armR: on ? 'up' : 'down', seed: 33021, beard: 1 });
    pencil([[1150, 400], [620, 560]], { w: 3, col: '#6a5a3a', pass2: false }); ell(1150, 400, 16, 16, { wash: '#5a5660', washA: 1, w: 1.6 }); ell(620, 560, 16, 16, { wash: '#5a5660', washA: 1, w: 1.6 });
    if (t > EV.pt_took - 0.1 && t < EV.pt_nes + 0.3) { const q = sm(clamp((t - EV.pt_took + 0.1) / 0.8)); const cx = lerp(1150, 640, q), cy = lerp(400, 555, q); pencil([[cx, cy], [cx, cy + 60]], { w: 2, col: '#6a5a3a', pass2: false }); milkCan(cx, cy + 180, 0.7, t, { label: 'NESTLÉ', key: 33022 }); }
  }
  function bench(t) {                                                     // ближний план: мраморный стол, таз с массой (светлеет), твёрдые плитки, весы, Петер, банка льёт молоко
    const tb = rect(-200, 1300, 1000, 50, { wash: '#e8e4dc', washA: 1, w: 3, col: '#5a5a5a', key: 33030 }); shadeG(tb.path, 0, 1300, 0, 1350, '#8a8a8a', 0.4); for (let i = 0; i < 6; i++) pencil([[-180 + i * 160, 1306], [-120 + i * 160, 1340]], { w: 1.4, col: '#a8a8b0', a: 0.6, pass2: false });
    for (const lx of [-180, 760]) rect(lx, 1350, 30, 120, { wash: '#6a4a2a', washA: 1, w: 2 });
    push(420, 1300, 1); const bw = shape(spline([[-130, -80], [-120, -20], [-80, 0], [80, 0], [120, -20], [130, -80]], false, 8), { wash: CH.copper, washA: 1, w: 2.6, col: CH.copperD, key: 33031 }); shadeG(bw.path, -130, 0, 130, 0, CH.copperD, 0.5);
    ell(0, -80, 130, 22, { wash: lerpC(CH.dark, CH.milkL, mix(t)), washA: 1, w: 2, col: CH.darkD }); if (mix(t) > 0) pencil(spline([[-80, -80], [-20, -90], [40, -74], [90, -84]], false, 6), { w: 8, col: '#fbf6ea', a: 0.8 * (1 - mix(t) * 0.6), pass2: false }); pop();
    if (t > EV.pt_nes - 0.1 && t < EV.pt_nes + 1.4) { milkCan(560, 1060, 0.6, t, { label: 'NESTLÉ', rot: -1.2, key: 33032 }); pourStream(520, 1060, 440, 1220, t, { w: 10, col: '#fbf6ea' }); if (t < EV.pt_nes + 0.8) glow(560, 1000, 120, 'rgba(255,250,220,1)', 0.3); }
    for (let i = 0; i < 3; i++) chocBar(40 + i * 70, 1280, 0.2, t, { cols: 3, rows: 4, rough: true, rot: 0.2 - i * 0.1, key: 33033 + i });
    balanceScale(-120, 1300, 0.45, t, { tip: 0.1, key: 33036, L: (cx, cy) => chocBar(cx, cy - 10, 0.12, t, { cols: 3, rows: 4, key: 33037 }) });
    human(140, 1300, 1.0, t, { body: '#f4f0e6', legs: '#3a3a44', hair: '#5a3a1a', face: t > EV.pt_nes ? 'grin' : t > EV.pt_soft ? 'calm' : 'smile', armL: t > EV.pt_peter && t < EV.pt_seven ? 'up' : 'hold', armR: 'hold', seed: 33040, beard: 1 });
    if (t > EV.pt_peter && t < EV.pt_seven + 0.4) { push(130, 1000, 1); pencil(spline([[-40, 0], [-20, 10], [0, 0], [20, 10], [40, 0]], false, 5), { w: 10, col: '#5a3a1a', pass2: false }); pop(); }
    if (t > EV.pt_soft && t < EV.pt_took) { const q = (t - EV.pt_soft) * 6; push(610, 1290, 1); chocBar(0, -10, 0.3, t, { cols: 3, rows: 4, rough: true, rot: 1.57, key: 33041 }); pop();
      if (Math.sin(q) > 0.6) for (let i = 0; i < 4; i++) pencil([[610 + Math.cos(i * 1.6) * 60, 1240 + Math.sin(i * 1.6) * 30], [610 + Math.cos(i * 1.6) * 90, 1240 + Math.sin(i * 1.6) * 45]], { w: 4, col: '#2a1a10', pass2: false }); }
  }
  function front(t) {                                                     // передний: дощатый пол, корзина с бобами, бидон молока, кошка-мышелов, тряпица
    const fl = rect(-500, 1440, 2200, 520, { wash: '#8a6440', washA: 1, w: 3, col: '#2a1408', key: 33050 }); shadeG(fl.path, 0, 1440, 0, 1960, '#2a1408', 0.45); for (let i = 0; i < 12; i++) pencil([[-500, 1460 + i * 42], [1700, 1460 + i * 42]], { w: 2, col: '#4a2a14', a: 0.5, pass2: false });
    push(150, 1540, 1); blob([[-80, 0], [-90, -90], [90, -90], [80, 0]], { wash: '#a8743a', washA: 1, w: 2 }); for (let i = 0; i < 10; i++) { const r = rng(33051 + i); cacaoBean(-60 + r() * 120, -96 - r() * 24, 0.4, r() * 3, { key: 33051 + i }); } pop();
    push(1180, 1570, 1); const c = rect(-60, -180, 120, 180, { wash: '#c8ccd2', washA: 1, w: 2.4, col: '#3a3e46' }); shadeG(c.path, -60, 0, 60, 0, '#4a4e56', 0.5); ell(0, -180, 60, 14, { wash: '#e8ecf0', washA: 1, w: 2 }); rect(-30, -210, 60, 30, { wash: '#a8acb4', washA: 1, w: 1.6 }); txt('LAIT', 0, -80, 26, { font: 'Osw', col: '#2a2a3a' }); pop();
    push(1300, 1600, 0.8); blob([[-40, 0], [-30, -40], [20, -50], [60, -30], [70, 0]], { wash: '#e8a060', washA: 1, w: 2 }); ell(60, -50, 24, 18, { wash: '#e8a060', washA: 1, w: 2 }); pencil([[-40, -10], [-70, -40 + Math.sin(t * 5) * 10]], { w: 6, col: '#e8a060', pass2: false }); pop();
  }
  WORLD.peter = (t, u, cat) => {
    lay(10, () => { view(t); haze('#e8e0d0', 0.05); });
    lay(3, () => { lane(t); });
    lay(1.6, () => { bench(t); lightPool(420, 1310, 500, 80, 'rgba(255,245,220,1)', 0.3); });
    lay(1, () => { lightPool(620, 1470, 720, 130, 'rgba(255,245,215,1)', 0.3); cat(); front(t); castShadow(820, 1450, 300, 180, 0.7, 0.3); });
    lay(0.65, () => { push(-170, 1960, 1.5); for (let i = 0; i < 3; i++) { const p = ell(-40 + i * 60, -200 - i * 40, 60, 60, { wash: CH.copper, washA: 1, w: 3, col: CH.copperD }); } pop();
      push(1270, 1960, 1.5); rect(-120, -200, 240, 200, { wash: '#e8e4dc', washA: 1, w: 3 }); pop();
      motes(12, [100, 300, 1000, 1400], '#fff8e0', t, 33060, { sp: 2, sz: 3, a: 0.3, wob: 4 }); moodDark(600, 1000, 560, 1500, '#1a1008', 0.3); });
  };
  DIR.peter = {
    outfit: 'swissP', light: { side: -1, rim: '#fff8e0' }, grade: ['#ffe8c0', 0.05],
    act: () => [[S0.peter, 'talk'], [EV.pt_peter, 'grin'], [EV.pt_seven, 'awe'], [EV.pt_soft, 'annoyed'], [EV.pt_took, 'shock'], [EV.pt_nes, 'laugh']],
    pose: (t, u, b) => Object.assign(b, { x: 800, y: 1620, s: 1.14, flip: true, look: t > EV.pt_took && t < EV.pt_nes ? [0.4, -0.7] : [-0.7, 0.2], hand: t > EV.pt_soft && t < EV.pt_took ? [250, -330 + Math.abs(Math.sin((t - EV.pt_soft) * 6)) * 40] : [180, -260], handF: [-90, -230], prop: t > EV.pt_nes ? 'canP' : null, propAng: 0, tailUp: t > EV.pt_nes }),
    cam: () => [[S0.peter, 620, 1040, 0.23], [EV.pt_seven, 560, 1020, 0.24], [EV.pt_took, 680, 1020, 0.24], [S1.peter, 620, 1100, 0.27]],
    hud: t => infoPlate(t, EV.pt_milk, S1.peter - 0.1, { kind: 'swap', title: 'ШОКОЛАД', a: 'ГОРЬКИЙ', b: 'МОЛОЧНЫЙ', ia: INGR_C32.bar, ib: INGR_C32.conche, tb: EV.pt_nes + 0.1, y: 560 })
  };
  // переход: молочный водоворот — круг со спиралью растёт из центра и раскрывает мастерскую
  TRANS_IN.peter = { a: 0.25, b: 0.5, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), R = e * 1250; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.arc(540, 960, Math.max(1, R), 0, 6.283); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.save(); ctx.translate(540, 960); ctx.rotate(e * 5); ctx.strokeStyle = 'rgba(251,246,234,0.9)'; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(0, 0, Math.max(1, R), 0, 6.283); ctx.stroke();
      ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(251,246,234,' + (0.7 * (1 - e)) + ')'; ctx.beginPath(); for (let a = 0; a < 12; a += 0.1) { const r = a / 12 * R; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.stroke(); ctx.restore(); });
  } };
})();
