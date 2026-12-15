/* 038 — `cellar`: «XVII век, Шампань: вино здесь тихое, без единого пузырька.»
   Устье мелового погреба аббатской деревни: в арке — склоны Монтань-де-Реймс в сентябрьском солнце, ряды лоз, сборщицы с корзинами-отт, телега с бочками,
   шпиль церкви. Внутри: деревянный пресс с длинным рычагом (двое крутят ворот), бочки, кувшины, глиняная лохань с розовым соком, связки лука под сводом.
   Том-винодел наливает из кувшина бледно-розовое вино, на «тихое» поднимает бокал к свету (ни пузырька), на «пузырька» щёлкает по стеклу — тишина, пожимает плечами.
   Плашка «ПУЗЫРЬКОВ: 0». Главный свет — солнце из арки (лучи, пыль). Переход В сцену: колонны пузырей поднимаются и смывают кадр. */
(() => {
  EV.cl_cent = wtw('s1', 'XVII');
  EV.cl_champ = wtw('s1', 'Шампань:');
  EV.cl_wine = wtw('s1', 'вино');
  EV.cl_quiet = wtw('s1', 'тихое,');
  EV.cl_none = wtw('s1', 'пузырька.');
  SHAKES.push([EV.cl_none + 0.1, 0.1, 3]);
  KEYW.push('тихое,', 'пузырька.');
  const pourK = t => sm(clamp((t - EV.cl_wine + 0.1) / 0.6)) * (1 - sm(clamp((t - EV.cl_quiet + 0.1) / 0.25)));

  function hills(t) {                                                     // в арке: небо, склоны с лозами, деревня, шпиль, сборщицы, телега
    vgrad(200, 1200, ['#8ac0e8', '#cfe4f0', '#f6e8c8']); for (let i = 0; i < 4; i++) { const r = rng(38500 + i); ell(r() * 1100, 320 + r() * 180, 120 + r() * 80, 30, { wash: '#ffffff', washA: 0.6, line: false }); }
    const h1 = blob([[-400, 900], [0, 700], [400, 760], [800, 660], [1400, 740], [1400, 1200], [-400, 1200]], { wash: '#8aa85a', washA: 1, w: 2, col: '#3a4a1a', key: 38502 }); shadeG(h1.path, 0, 660, 0, 1100, '#4a6a2a', 0.4);
    for (let r2 = 0; r2 < 9; r2++) pencil(spline([[-300, 790 + r2 * 34], [300, 770 + r2 * 36], [900, 740 + r2 * 40], [1400, 760 + r2 * 40]], false, 10), { w: 5, col: '#4a6a24', a: 0.7, pass2: false });   // ряды лоз
    for (let i = 0; i < 60; i++) { const r = rng(38510 + i); ell(-200 + r() * 1500, 790 + r() * 300, 7, 5, { wash: r() > 0.6 ? '#6a2a5a' : '#5a7a2a', washA: 0.9, line: false }); }   // грозди и листья
    push(860, 760, 0.8); rect(-30, -180, 60, 180, { wash: '#e8dcc0', washA: 1, w: 2, col: '#5a4a3a' }); poly([[-34, -180], [0, -300], [34, -180]], { wash: '#6a5a6a', washA: 1, w: 2, col: '#2a1a2a' }); pencil([[0, -300], [0, -340]], { w: 3, col: '#2a2a2a', pass2: false }); pencil([[-12, -326], [12, -326]], { w: 3, col: '#2a2a2a', pass2: false });
    for (let i = 0; i < 5; i++) { rect(-160 + i * 70 - (i > 2 ? 0 : 240), -60, 56, 60, { wash: '#efe2c4', washA: 1, w: 1.6, col: '#5a4a3a' }); poly([[-164 + i * 70 - (i > 2 ? 0 : 240), -60], [-132 + i * 70 - (i > 2 ? 0 : 240), -92], [-100 + i * 70 - (i > 2 ? 0 : 240), -60]], { wash: '#a8543a', washA: 1, w: 1.6, col: '#4a2010' }); } pop();
    for (let i = 0; i < 4; i++) { const hx = 120 + i * 150, sw = Math.sin(t * 2 + i) * 4; human(hx, 1010 + (i % 2) * 30, 0.42, t, { body: ['#c8584a', '#5a6a9a', '#d8b860', '#7a8a5a'][i], legs: '#4a3a2a', hair: '#3a2410', face: 'calm', armL: 'down', armR: i % 2 ? 'hold' : 'swing', seed: 38520 + i, flip: i % 2 ? -1 : 1 });
      push(hx - 30, 900 + (i % 2) * 30 + sw * 0.2, 0.42); const ho = blob([[-40, 0], [-50, -110], [50, -110], [40, 0]], { wash: '#a8844a', washA: 1, w: 2, col: '#4a3010' }); hatch(ho.path, ho.bb, { gap: 6, a: 0.3, col: '#5a3a10', ang: 0.8, key: 38530 + i, w: 1 }); for (let k = 0; k < 4; k++) ell(-24 + k * 16, -112, 10, 8, { wash: '#6a2a5a', washA: 1, w: 1, col: '#2a0a2a' }); pop(); }   // корзины-отт с гроздьями
    push(780, 1010, 0.5); ell(-90, 60, 46, 46, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#4a3010' }); ell(90, 60, 46, 46, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#4a3010' }); rect(-150, -10, 300, 40, { wash: '#8a6a3a', washA: 1, w: 2, col: '#3a2410' });
    for (let k = 0; k < 2; k++) { const bb = ell(-60 + k * 120, -50, 56, 50, { wash: '#8a5a2a', washA: 1, w: 2.4, col: '#3a2010' }); for (const dx of [-30, 0, 30]) pencil([[-60 + k * 120 + dx, -96], [-60 + k * 120 + dx, -4]], { w: 3, col: '#4a4a52', pass2: false }); } pop();
  }
  function cave(t) {                                                      // меловая арка-рама, своды, связки лука, пресс, бочки
    ctx.save(); const hole = new Path2D(); hole.rect(-800, 100, 2700, 1600); hole.moveTo(-60, 1300); hole.lineTo(-60, 720); hole.bezierCurveTo(-60, 380, 1060, 380, 1060, 720); hole.lineTo(1060, 1300); hole.closePath(); ctx.clip(hole, 'evenodd');
    ctx.fillStyle = '#e4dac2'; ctx.fillRect(-800, 100, 2700, 1600); const wl2 = rect(-800, 100, 2700, 1600, { wash: '#d8ccb0', washA: 0.5, line: false }); shadeG(wl2.path, -800, 0, 1900, 0, '#6a5a3a', 0.5); hatch(wl2.path, wl2.bb, { gap: 13, a: 0.12, col: '#6a5a3a', ang: 0.7, key: 38541, w: 1.2 });
    for (let k = 0; k < 18; k++) { const r = rng(38545 + k); pencil([[-600 + r() * 2300, 300 + r() * 1100], [-590 + r() * 2300, 320 + r() * 1100]], { w: 2, col: '#8a7a5a', a: 0.5, pass2: false }); }
    ctx.restore(); pencil(spline([[-60, 1300], [-60, 720], [500, 450], [1060, 720], [1060, 1300]], false, 16), { w: 8, col: '#7a6a4a', pass2: false });
    for (let i = 0; i < 9; i++) { const ax = -60 + i * 140, ay = 720 - Math.sin(i / 8 * Math.PI) * 270; rect(ax - 40, ay - 30, 80, 46, { wash: '#efe6d0', washA: 1, w: 1.6, col: '#6a5a3a' }); }   // кладка арки
    for (const lx of [-300, 1300]) { pencil([[lx, 300], [lx, 520]], { w: 2, col: '#5a4020', pass2: false }); for (let k = 0; k < 7; k++) ell(lx + Math.sin(k) * 14, 360 + k * 26, 16, 14, { wash: '#c89a5a', washA: 1, w: 1.4, col: '#5a3a10' }); }   // связки лука/чеснока
  }
  function press(t) {                                                     // пресс с длинным рычагом и двое у ворота, бочки, лохань с розовым соком
    const rk = Math.sin(t * 1.4) * 0.06;
    push(300, 1380, 0.85); for (const sx of [-180, 180]) { const p = rect(sx - 26, -560, 52, 560, { wash: '#6a4424', washA: 1, w: 2.6, col: '#1e1008', key: 38560 + sx }); shadeG(p.path, sx - 26, 0, sx + 26, 0, '#1e1008', 0.5); }
    push(0, -420, 1, rk); const lv = rect(-480, -30, 960, 60, { wash: '#7a5030', washA: 1, w: 2.6, col: '#1e1008', key: 38563 }); hatch(lv.path, lv.bb, { gap: 10, a: 0.2, col: '#2a1408', ang: 0.05, key: 38564, w: 1.2 }); pop();
    const tb = rect(-220, -140, 440, 140, { wash: '#8a6a40', washA: 1, w: 2.6, col: '#2a1408', key: 38565 }); shadeG(tb.path, 0, -140, 0, 0, '#2a1408', 0.4); for (let i = 0; i < 8; i++) pencil([[-200 + i * 56, -136], [-200 + i * 56, -6]], { w: 2, col: '#3a2010', a: 0.6, pass2: false });
    ell(0, -146, 210, 26, { wash: '#7a2a4a', washA: 1, w: 2, col: '#2a0a1a' }); for (let i = 0; i < 6; i++) { const ph = (t * 1.2 + i / 6) % 1; ell(-200 + i * 80, -10 + ph * 30, 5, 8, { wash: CHM.pink, washA: 1 - ph, line: false }); }   // сок течёт
    pop();
    for (let i = 0; i < 2; i++) human(60 + i * 480, 1390, 0.62, t, { body: i ? '#5a6a3a' : '#8a4a2a', legs: '#3a2a1a', hair: '#2a1a0a', face: i ? 'smile' : 'calm', armL: 'up', armR: 'hold', seed: 38570 + i, flip: i ? -1 : 1, beard: i ? 'short' : undefined });
    for (let i = 0; i < 3; i++) { push(-60 + i * 200, 1500, 0.7); const b = ell(0, 0, 100, 120, { wash: '#7a4a24', washA: 1, w: 2.6, col: '#1e0e04', key: 38580 + i }); shadeG(b.path, -100, 0, 100, 0, '#1e0e04', 0.5); hatch(b.path, b.bb, { gap: 14, a: 0.2, col: '#2a1408', ang: 1.57, key: 38583 + i, w: 1.4 });
      for (const dy of [-80, 80]) pencil(spline([[-98, dy], [0, dy + 8], [98, dy]], false, 6), { w: 6, col: '#3a3a42', pass2: false }); ell(0, 0, 14, 14, { wash: '#2a1408', washA: 1, w: 1.4 }); pop(); }
  }
  function table(t) {                                                     // стол у Тома: кувшин, хлеб, гроздь, глиняная лохань
    push(470, 1440, 1); ell(0, 14, 240, 26, { wash: '#000000', washA: 0.3, line: false }); const tp = rect(-230, -20, 460, 34, { wash: '#a07a4a', washA: 1, w: 2.6, col: '#3a2410', key: 38590 }); hatch(tp.path, tp.bb, { gap: 9, a: 0.2, col: '#4a3010', ang: 0.02, key: 38591, w: 1.2 });
    for (const lx of [-200, 200]) rect(lx - 14, 14, 28, 180, { wash: '#7a5030', washA: 1, w: 2, col: '#2a1408' });
    if (t < EV.cl_wine - 0.1 || t > EV.cl_quiet) { push(-140, -24, 1); const j = blob([[-40, 0], [-50, -70], [-30, -120], [-18, -140], [18, -140], [30, -120], [50, -70], [40, 0]], { wash: '#b8643a', washA: 1, w: 2.4, col: '#4a1e0a', key: 38592 }); shadeG(j.path, -50, 0, 50, 0, '#4a1e0a', 0.5); pencil(spline([[40, -110], [70, -90], [44, -50]], false, 6), { w: 7, col: '#b8643a', pass2: false }); pop(); }
    push(40, -24, 1); const br = blob([[-70, 0], [-60, -34], [0, -50], [60, -34], [70, 0]], { wash: '#d8a050', washA: 1, w: 2, col: '#6a3a10', key: 38594 }); shadeG(br.path, -70, -50, 70, 0, '#8a5a18', 0.4); for (let i = 0; i < 3; i++) pencil([[-34 + i * 30, -40], [-20 + i * 30, -20]], { w: 2, col: '#8a5a18', pass2: false }); pop();
    for (let i = 0; i < 9; i++) { const r = Math.floor(i / 3), c = i % 3; ell(150 + c * 18 + (r % 2) * 9, -40 + r * 16, 10, 10, { wash: i % 2 ? '#8a4ab0' : '#6a2a90', washA: 1, w: 1.2, col: '#2a0a3a' }); } blob([[150, -56], [190, -70], [176, -44]], { wash: '#5a9a3a', washA: 1, w: 1.2, col: '#2a4a1a' });
    pop();
  }
  function front(t) {                                                     // передний план: бочка-край, корзина с гроздьями, виноградная лоза по краю
    const bb = blob(spline([[1100, 2000], [1110, 1640], [1200, 1540], [1400, 1560], [1500, 2000]], false, 10), { wash: '#5a3416', washA: 1, w: 3, col: '#140802', key: 38600 }); shadeG(bb.path, 1100, 0, 1500, 0, '#140802', 0.55); hatch(bb.path, bb.bb, { gap: 22, a: 0.25, col: '#1e0e04', ang: 1.4, key: 38601, w: 2 });
    pencil(spline([[-200, 260], [80, 330], [160, 480], [120, 620]], false, 10), { w: 10, col: '#5a3a1a', pass2: false }); for (let i = 0; i < 6; i++) { const r = rng(38602 + i); push(-60 + i * 40, 320 + i * 50, 1.1, r() * 2); blob([[0, 0], [-30, -24], [-14, -50], [0, -36], [14, -50], [30, -24]], { wash: '#5a8a2a', washA: 1, w: 2, col: '#1e3a0a' }); pop(); }
    for (let i = 0; i < 7; i++) ell(130 + (i % 3) * 18, 560 + Math.floor(i / 3) * 18, 11, 11, { wash: '#6a2a90', washA: 1, w: 1.2, col: '#2a0a3a' });
  }
  WORLD.cellar = (t, u, cat) => {
    lay(20, () => { hills(t); haze('#fff4d8', 0.12); });
    lay(6, () => { cave(t); });
    lay(3, () => { press(t); rays(500, 500, 0.9, 0.5, 1500, 'rgba(255,240,200,1)', 0.14, 7, t); motes(24, [-100, 500, 1200, 1500], '#fff4d8', t, 38610, { sp: 4, sz: 2.6, a: 0.5, wob: 16 }); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#b8a888', washA: 1, w: 2, col: '#3a3020', key: 38615 }); hatch(fl.path, fl.bb, { gap: 26, a: 0.14, col: '#5a4a30', ang: 0.02, key: 38616, w: 2 });
      lightPool(640, 1560, 640, 140, 'rgba(255,236,190,1)', 0.4); table(t); cat(); castShadow(800, 1660, 240, 120, 0.6, 0.26); });
    lay(0.7, () => { front(t); moodDark(640, 1050, 620, 1500, '#140c06', 0.28); });
  };
  DIR.cellar = {
    outfit: 'vignA', light: { side: -1, rim: '#fff0c0' }, grade: ['#ffe6b0', 0.05],
    act: () => [[S0.cellar, 'talk'], [EV.cl_wine, 'smug'], [EV.cl_quiet, 'suspicious'], [EV.cl_none, 'sideeye']],
    pose: (t, u, b) => { const pour = pourK(t), up = t > EV.cl_quiet - 0.1 && t < EV.cl_none + 0.05, tap = t > EV.cl_none - 0.05, tk = tap ? Math.max(0, Math.sin((t - EV.cl_none) * 20)) * Math.exp(-(t - EV.cl_none) * 3) : 0;
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: up ? [-0.3, -0.6] : pour > 0 ? [-0.6, 0.5] : [-0.3, 0.1], hand: up ? [150, -350] : pour > 0 ? [168, -250] : tap ? [140, -290] : [140, -260],
        handF: tap ? [-60, -300 + tk * 10] : [-120, -205], prop: pour > 0 && pour < 1 ? 'wineJugP' : 'fluteFlat', propAng: pour > 0 && pour < 1 ? -0.9 * pour : 0 }); },
    hud: t => { infoPlate(t, EV.cl_quiet - 0.05, S1.cellar - 0.1, { kind: 'num', title: 'ПУЗЫРЬКОВ', big: '0', sub: 'в вине XVII века', y: 540 }); },
    cam: () => [[S0.cellar, 620, 1180, 0.27], [EV.cl_wine, 630, 1190, 0.29], [EV.cl_none, 640, 1200, 0.31], [S1.cellar, 645, 1200, 0.32]]
  };
  TRANS_IN.cellar = { a: 0.15, b: 0.55, runA: 1, fx(k, t, A, B) {        // колонны пузырей поднимаются снизу и смывают кадр: под ними уже погреб XVII века
    const up = sm(k); drawBuf(k < 0.5 ? A : B, 1, 540, 960);
    scr(() => { const cover = Math.sin(k * Math.PI); for (let c = 0; c < 12; c++) { const cx = 45 + c * 90; for (let i = 0; i < 22; i++) { const r = rng(38620 + c * 30 + i), yy = 2000 - up * 2600 + i * 120 + r() * 60, rr = (20 + r() * 34) * (0.4 + cover);
      if (yy < -80 || yy > 2000) continue; ell(cx + Math.sin(i + c + t * 6) * 14, yy, rr, rr, { wash: '#fff6d0', washA: 0.55 * cover + 0.2, w: 2, col: '#fffbe8', a: 0.9 }); ell(cx - rr * 0.3, yy - rr * 0.3, rr * 0.25, rr * 0.25, { wash: '#ffffff', washA: 0.9, line: false }); } } });
  } };
})();
