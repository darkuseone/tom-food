/* 039 — `beijing`: «Первая запись — Пекин, 1900-й: на палочке уже виноград и яблочки. / Едят зимней ночью — «хорошо снимает угольный чад». /
   Так что клубника на палочке — новинка вековой давности.»
   Зимняя ночь в пекинском хутуне: вдали воротная башня с фонарями и луна, крыши в снегу, трубы дымят; серые кирпичные стены, красные ворота с медными
   кольцами, два фонаря, голое дерево; в тёплом окне летописец пишет кистью (на «запись» кисть бежит по листу). Торговец в ватнике несёт на плече соломенный
   сноп, утыканный шпажками, и выкрикивает. Том в стёганом халате и меховой шапке: на «палочке» поднимает шпажку 1900-го (виноград, яблочки, боярышник),
   на «ночью» снег гуще — Том ёжится; на «снимает» хрустит; на «чад» отмахивается от угольного дыма жаровни; на «клубника» достаёт из рукава
   клубничную шпажку — торговец роняет челюсть; на «новинка» Том подмигивает. Главный свет — фонари и жаровня, луна контровым.
   Переход В сцену: с кисти архива падает капля туши и расплывается пятном — внутри пятна уже ночной Пекин. */
(() => {
  EV.bj_rec = wtw('s3', 'запись');
  EV.bj_1900 = wtw('s3', '1900-й:');
  EV.bj_stick = wtw('s3', 'палочке');
  EV.bj_grape = wtw('s3', 'виноград');
  EV.bj_apple = wtw('s3', 'яблочки.');
  EV.bj_night = wtw('s4', 'ночью');
  EV.bj_bite = wtw('s4', 'снимает');
  EV.bj_coal = wtw('s4', 'угольный');
  EV.bj_straw = wtw('s5', 'клубника');
  EV.bj_new = wtw('s5', 'новинка');
  SHAKES.push([EV.bj_bite + 0.1, 0.1, 3], [EV.bj_straw + 0.2, 0.1, 3]);
  KEYW.push('виноград', 'чад».', 'клубника');
  const snowK = t => 0.5 + 0.5 * sm(clamp((t - EV.bj_night + 0.2) / 0.8)), smokeK = t => sm(clamp((t - EV.bj_coal + 0.3) / 0.6)) * (1 - sm(clamp((t - EV.bj_straw + 0.3) / 1.2)));

  function sky(t) {                                                       // ночь: луна, воротная башня с фонарями, крыши в снегу, дымящие трубы
    vgrad(0, 1400, ['#0a0e24', '#1a2244', '#3a3a5a']); ell(880, 330, 70, 70, { wash: '#fff8e0', washA: 1, line: false }); glow(880, 330, 220, 'rgba(255,248,220,1)', 0.25);
    for (let i = 0; i < 40; i++) { const r = rng(40400 + i); ell(r() * 1080, r() * 700, 1.6, 1.6, { wash: '#ffffff', washA: 0.5 + 0.4 * Math.sin(t * 2 + i), line: false }); }
    push(380, 900, 0.9); const tw = rect(-260, -200, 520, 300, { wash: '#2a2a3a', washA: 1, w: 2, col: '#0a0a14', key: 40410 }); shadeG(tw.path, -260, 0, 260, 0, '#0a0a14', 0.4);
    for (let f = 0; f < 2; f++) { const yy = -200 - f * 170; blob([[-300 + f * 50, yy], [-240 + f * 50, yy - 60], [0, yy - 90], [240 - f * 50, yy - 60], [300 - f * 50, yy], [340 - f * 50, yy - 20], [260 - f * 50, yy + 20], [-260 + f * 50, yy + 20], [-340 + f * 50, yy - 20]], { wash: '#1a1a26', washA: 1, w: 2, col: '#000' });
      pencil(spline([[-300 + f * 50, yy - 4], [0, yy - 88], [300 - f * 50, yy - 4]], false, 10), { w: 8, col: '#e8eef8', a: 0.85, pass2: false }); if (f === 0) rect(-200, yy - 160, 400, 150, { wash: '#2a2a3a', washA: 1, w: 2, col: '#0a0a14' }); }
    for (let i = 0; i < 6; i++) { rect(-220 + i * 80, -150, 40, 60, { wash: '#ffcf70', washA: 0.85, w: 1, col: '#3a2a0a' }); } for (const lx of [-200, 200]) { ell(lx, -40, 22, 28, { wash: '#e8401a', washA: 1, w: 1.4, col: '#5a0a04' }); glow(lx, -40, 60, 'rgba(255,120,60,1)', 0.25); } pop();   // воротная башня
    for (let i = 0; i < 6; i++) { const rx = -300 + i * 260, ry = 1080 + (i % 2) * 40; blob([[rx - 140, ry], [rx - 110, ry - 50], [rx + 110, ry - 50], [rx + 140, ry]], { wash: '#1a1a24', washA: 1, w: 2, col: '#000' }); pencil([[rx - 116, ry - 50], [rx + 116, ry - 50]], { w: 10, col: '#e8eef8', pass2: false });
      if (i % 2) { rect(rx + 40, ry - 120, 30, 70, { wash: '#3a3030', washA: 1, w: 1.6, col: '#000' }); for (let k = 0; k < 4; k++) { const ph = (t * 0.2 + k / 4 + i * 0.1) % 1; ell(rx + 55 + ph * 80 + Math.sin(t + k) * 10, ry - 130 - ph * 260, 20 + ph * 50, 16 + ph * 36, { wash: '#4a4a52', washA: (0.35 + smokeK(t) * 0.3) * (1 - ph), line: false }); } } }   // крыши, трубы, дым
  }
  function hutong(t) {                                                    // хутун: кирпичные стены, красные ворота с кольцами, фонари, окно летописца, дерево
    const wl = rect(-800, 760, 2700, 900, { wash: '#7a7a82', washA: 1, w: 2, col: '#2a2a30', key: 40420 }); shadeG(wl.path, -800, 0, 1900, 0, '#2a2a34', 0.4);
    for (let r2 = 0; r2 < 20; r2++) for (let c = 0; c < 30; c++) { const bx = -800 + c * 92 + (r2 % 2) * 46, by = 770 + r2 * 44; rect(bx, by, 88, 40, { wash: '#8a8a92', washA: 0.25, w: 1, col: '#4a4a52', a: 0.35 }); }   // кирпич
    blob([[-820, 770], [-820, 700], [1900, 700], [1900, 770]], { wash: '#2a2a34', washA: 1, w: 2, col: '#000' }); for (let i = 0; i < 40; i++) ell(-800 + i * 70, 735, 30, 30, { wash: '#3a3a44', washA: 1, w: 1.4, col: '#0a0a10' }); pencil([[-820, 704], [1900, 704]], { w: 16, col: '#eef2fa', pass2: false });   // карниз черепицы в снегу
    push(840, 1500, 1); const gt = rect(-190, -560, 380, 560, { wash: '#a8241e', washA: 1, w: 3, col: '#3a0404', key: 40425 }); shadeG(gt.path, -190, 0, 190, 0, '#3a0404', 0.45); pencil([[0, -560], [0, 0]], { w: 5, col: '#3a0404', pass2: false });
    for (const sx of [-1, 1]) { for (let r2 = 0; r2 < 4; r2++) for (let c = 0; c < 3; c++) ell(sx * (40 + c * 50), -480 + r2 * 120, 9, 9, { wash: '#d8a830', washA: 1, w: 1, col: '#5a3a0a' }); pencil(ellPts(sx * 40, -280, 26, 26, 0, 0.02, 30), { w: 5, col: '#d8a830', pass2: false }); }   // гвозди и кольца
    rect(-230, -600, 460, 50, { wash: '#2a2a34', washA: 1, w: 2, col: '#000' }); pencil([[-230, -604], [230, -604]], { w: 10, col: '#eef2fa', pass2: false }); pop();
    for (const lx of [600, 1080]) { const sw = Math.sin(t * 1.3 + lx) * 0.05; push(lx, 900, 1, sw); pencil([[0, 0], [0, 40]], { w: 3, col: '#000', pass2: false }); const ln = ell(0, 90, 50, 56, { wash: '#e8301a', washA: 1, w: 2.4, col: '#5a0404', key: 40430 + lx }); shadeG(ln.path, -50, 0, 50, 0, '#5a0404', 0.4);
      for (let k = 0; k < 3; k++) pencil(spline([[-48 + k * 48 - 10, 40], [-50 + k * 50, 90], [-48 + k * 48 - 10, 140]], false, 6), { w: 1.6, col: '#8a1a0a', a: 0.6, pass2: false }); rect(-26, 32, 52, 12, { wash: '#d8a830', washA: 1, w: 1, col: '#5a3a0a' }); pencil([[0, 146], [0, 190]], { w: 4, col: '#d8a830', pass2: false }); glow(0, 90, 130, 'rgba(255,110,60,1)', 0.32); pop(); }   // фонари
    push(330, 1130, 1); const wn = rect(-150, -130, 300, 220, { wash: '#ffd88a', washA: 1, w: 4, col: '#2a1a0a', key: 40440 }); shadeG(wn.path, -150, 0, 150, 0, '#c88a3a', 0.3); glow(0, -20, 220, 'rgba(255,214,140,1)', 0.25);   // тёплое окно: летописец пишет
    human(-20, 150, 0.6, t, { body: '#3a4a6a', legs: '#2a2a3a', hair: '#1a1a1a', face: 'calm', armL: 'down', armR: 'hold', long: 1, seed: 40442, hat: 'fur', hatCol: '#2a1a0a', look: 0.6 });
    const wr = t > EV.bj_rec - 0.1 && t < EV.bj_stick ? Math.sin(t * 16) * 6 : 0; rect(-10, 40, 160, 14, { wash: '#6a4a2a', washA: 1, w: 1.6, col: '#2a1a0a' }); rect(20, 22, 90, 18, { wash: '#f8f0dc', washA: 1, w: 1.4, col: '#6a5a3a' }); pencil([[50 + wr, 22], [62 + wr, -30]], { w: 3, col: '#5a3a1a', pass2: false });
    if (t > EV.bj_rec) for (let i = 0; i < Math.min(6, Math.floor((t - EV.bj_rec) * 6)); i++) pencil([[94 - i * 12, 26], [94 - i * 12, 36]], { w: 2, col: '#1a1a1a', pass2: false });   // строчки туши
    for (let i = 1; i < 4; i++) pencil([[-150 + i * 75, -130], [-150 + i * 75, 90]], { w: 4, col: '#2a1a0a', pass2: false }); pencil([[-150, -20], [150, -20]], { w: 4, col: '#2a1a0a', pass2: false }); pencil([[-170, -134], [170, -134]], { w: 12, col: '#eef2fa', pass2: false }); pop();
    pencil(spline([[100, 1500], [80, 1100], [140, 860], [60, 640]], false, 10), { w: 16, col: '#2a2420', pass2: false }); pencil(spline([[90, 1000], [-40, 880], [-90, 780]], false, 8), { w: 8, col: '#2a2420', pass2: false }); pencil(spline([[130, 900], [240, 780], [280, 700]], false, 8), { w: 7, col: '#2a2420', pass2: false });   // голое дерево
  }
  function vendor(t) {                                                    // торговец со снопом шпажек на плече: выкрикивает, на «клубника» роняет челюсть
    const sh = t > EV.bj_straw + 0.15, bob = Math.sin(t * 2.2) * 4;
    push(370, 1540 + bob * 0.3, 0.95); human(0, 0, 1, t, { body: '#4a5a7a', legs: '#2a2a3a', hair: '#1a1a1a', face: sh ? 'shock' : 'grin', armL: sh ? 'up' : 'wave', armR: 'hold', long: 1, seed: 40450, hat: 'fur', hatCol: '#5a3a1a', look: 0.5 });
    strawBundle(78, 10, 0.88, t, { key: 40452, n: 14, mix: 1, rot: 0.05 });
    if (!sh && Math.sin(t * 3) > 0.3) { for (let k = 0; k < 3; k++) pencil(spline([[60 + k * 14, -300 - k * 10], [80 + k * 18, -310 - k * 14]], false, 4), { w: 3, col: '#f4f4f4', a: 0.7, pass2: false }); }   // выкрик
    pop();
    for (let i = 0; i < 3; i++) { const ph = (t * 0.35 + i / 3) % 1; ell(300 + i * 30 + ph * 20, 1240 - ph * 120, 14 + ph * 16, 10 + ph * 10, { wash: '#ffffff', washA: 0.25 * (1 - ph), line: false }); }   // пар изо рта
  }
  function stove(t) {                                                     // угольная жаровня на улице: угли, решётка, дым («угольный чад»), вёдра угля
    push(590, 1590, 0.74); ell(0, 14, 140, 20, { wash: '#000000', washA: 0.3, line: false }); const bd = blob([[-90, 0], [-110, -150], [110, -150], [90, 0]], { wash: '#4a3a32', washA: 1, w: 2.6, col: '#140a04', key: 40460 }); shadeG(bd.path, -110, 0, 110, 0, '#140a04', 0.5);
    rect(-40, -100, 80, 50, { wash: '#ff7a2a', washA: 1, w: 2, col: '#3a0a04' }); glow(0, -80, 140, 'rgba(255,120,40,1)', 0.4); for (let i = 0; i < 6; i++) { const fl = 0.5 + 0.5 * Math.sin(t * 8 + i); ell(-70 + i * 28, -152, 14, 8, { wash: lerpC('#3a1a0a', '#ff8a2a', fl), washA: 1, line: false }); }
    for (let i = 0; i < 5; i++) pencil([[-100, -158 + 0], [100, -158]].map(([x, y]) => [x, y - i * 0]), { w: 2, col: '#1a1a1a', pass2: false });
    const sk = smokeK(t); for (let i = 0; i < 9; i++) { const ph = (t * 0.35 + i / 9) % 1; ell(Math.sin(t * 0.9 + i) * 40 + ph * (160 + sk * 260), -180 - ph * (300 + sk * 420), 26 + ph * (60 + sk * 110), 20 + ph * (40 + sk * 80), { wash: '#1e1e26', washA: (0.2 + sk * 0.5) * (1 - ph), line: false }); }   // угольный чад
    pop();
    push(470, 1620, 0.8); const bk = blob([[-40, 0], [-46, -70], [46, -70], [40, 0]], { wash: '#5a5a5e', washA: 1, w: 2, col: '#1a1a1a', key: 40465 }); shadeG(bk.path, -46, 0, 46, 0, '#1a1a1a', 0.4); for (let i = 0; i < 7; i++) ell(-30 + i * 10, -72 - (i % 2) * 6, 9, 7, { wash: '#1a1a1e', washA: 1, w: 1, col: '#000' }); pop();   // ведро угля
  }
  function snow(t, n, seed, sz, a) {                                     // снег: густеет на «ночью»
    const k = snowK(t); for (let i = 0; i < Math.floor(n * k); i++) { const r = rng(seed + i), ph = (t * (0.06 + r() * 0.05) + r()) % 1; ell((r() * 1500 - 200) + Math.sin(t * 1.4 + i) * 24, -100 + ph * 2100, sz * (0.6 + r()), sz * (0.6 + r()), { wash: '#ffffff', washA: a, line: false }); }
  }
  function front(t) {                                                     // передний план: заснеженный угол стены с сосульками, пушистые хлопья, санки с мешком
    const cw = blob([[-300, 2000], [-300, 600], [40, 640], [90, 2000]], { wash: '#5a5a64', washA: 1, w: 3, col: '#14141a', key: 40470 }); shadeG(cw.path, -300, 0, 90, 0, '#0a0a10', 0.55); for (let r2 = 0; r2 < 12; r2++) pencil([[-300, 700 + r2 * 110], [70, 720 + r2 * 110]], { w: 2, col: '#2a2a34', a: 0.5, pass2: false });
    blob([[-320, 620], [-100, 580], [60, 610], [70, 650], [-320, 660]], { wash: '#f4f8ff', washA: 1, w: 2, col: '#8a9ab0' }); for (let i = 0; i < 5; i++) poly([[-260 + i * 60, 650], [-250 + i * 60, 720 + (i % 3) * 40], [-240 + i * 60, 650]], { wash: '#e0f0ff', washA: 0.9, w: 1.4, col: '#8ab0d0' });   // сосульки
    push(1180, 1990, 1.2, -0.05); rect(-180, -60, 360, 30, { wash: '#6a4a2a', washA: 1, w: 3, col: '#1a0a04' }); pencil(spline([[-200, -20], [-180, 0], [200, 0], [240, -40]], false, 8), { w: 8, col: '#3a2a1a', pass2: false }); const sk = blob([[-130, -60], [-120, -200], [120, -210], [130, -60]], { wash: '#a8946a', washA: 1, w: 2.4, col: '#4a3a1a', key: 40475 }); hatch(sk.path, sk.bb, { gap: 12, a: 0.2, col: '#4a3a1a', ang: 0.9, key: 40476, w: 1.4 }); blob([[-120, -200], [0, -230], [120, -210], [90, -196], [-100, -190]], { wash: '#f4f8ff', washA: 1, w: 1.6, col: '#8a9ab0' }); pop();   // санки с мешком
    snow(t, 26, 40480, 9, 0.85);
  }
  WORLD.beijing = (t, u, cat) => {
    lay(22, () => { sky(t); snow(t, 40, 40490, 3, 0.6); });
    lay(7, () => { hutong(t); haze('#2a3050', 0.1); });
    lay(2, () => { vendor(t); snow(t, 30, 40500, 5, 0.75); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#e8eef8', washA: 1, w: 2, col: '#6a7a90', key: 40505 }); shadeG(fl.path, 0, 1500, 0, 2000, '#8a9ab8', 0.35); for (let i = 0; i < 14; i++) { const r = rng(40506 + i); ell(-400 + r() * 1800, 1560 + r() * 300, 60 + r() * 80, 8, { wash: '#b8c4d8', washA: 0.4, line: false }); }   // снег на земле, следы
      lightPool(560, 1600, 560, 130, 'rgba(255,150,80,1)', 0.32); stove(t); cat(); castShadow(820, 1660, 240, 110, 0.4, 0.28); });
    lay(0.7, () => { front(t); moodDark(620, 1050, 640, 1500, '#05060e', 0.36); });
  };
  DIR.beijing = {
    outfit: 'qingA', light: { side: -1, rim: '#ffb080' }, grade: ['#8aa0d8', 0.06],
    act: () => [[S0.beijing, 'talk'], [EV.bj_stick, 'proud'], [EV.bj_night, 'cold'], [EV.bj_bite, 'grin'], [EV.bj_coal, 'annoyed'], [EV.bj_straw, 'smug'], [EV.bj_new, 'wink']],
    pose: (t, u, b) => { const raise = t > EV.bj_stick - 0.1 && t < EV.bj_night - 0.1, cold = t > EV.bj_night - 0.1 && t < EV.bj_bite - 0.1, bite = t > EV.bj_bite - 0.1 && t < EV.bj_coal - 0.05, wave = t > EV.bj_coal - 0.05 && t < EV.bj_straw - 0.1, straw = t > EV.bj_straw - 0.1, sh = cold ? Math.sin(t * 30) * 4 : 0, wv = wave ? Math.sin(t * 9) : 0;
      return Object.assign(b, { x: 800 + sh, y: 1650, s: 1.15, flip: true, look: raise ? [-0.3, -0.6] : straw ? [-0.7, 0] : wave ? [-0.6, 0.3] : [-0.4, 0],
        hand: raise ? [120, -380] : bite ? [60, -350] : straw ? [150, -360] : cold ? [-20, -248] : [140, -270], prop: straw ? 'strawSkP' : 'mixSkP', propAng: bite ? -0.5 : straw ? -0.15 : 0,
        handF: wave ? [-40 + wv * 40, -360] : cold ? [24, -262] : [-110, -210], squint: bite || wave, tailUp: straw }); },
    afterCat: (t, u, P) => { if (t > EV.bj_straw - 0.1 && t < EV.bj_straw + 0.8) { const q = (t - EV.bj_straw + 0.1) / 0.9; for (let i = 0; i < 8; i++) { const an = i * 0.785 + q * 2, d = 30 + q * 70;   // искры: клубника «из рукава»
        poly([[0, -8], [3, 0], [0, 8], [-3, 0]].map(([x, y]) => [P.x - 150 * P.s + Math.cos(an) * d + x, P.y - 470 * P.s + Math.sin(an) * d + y]), { wash: '#fff6c8', washA: 1 - q, line: false }); } }
      if (t > EV.bj_grape - 0.05 && t < EV.bj_apple + 0.6) { const gx = P.x - 120 * P.s, gy = P.y - 380 * P.s - 0.5 * 60 * 1.15; glow(gx, gy - 40, 50, 'rgba(255,240,200,1)', 0.22); } },
    hud: t => { infoPlate(t, EV.bj_stick, EV.bj_night - 0.15, { kind: 'list', title: 'ПЕКИН 1900: НА ПАЛОЧКЕ', rows: [['боярышник', 'как в легенде', '#c8241e'], ['виноград', 'уже тогда', '#6a2a7a'], ['яблочки-хайтан', 'и ямс-бобы', '#e8a040']], y: 520 });
      infoPlate(t, EV.bj_coal - 0.1, EV.bj_straw - 0.15, { kind: 'num', title: 'ЗАЧЕМ ЕЛИ ЗИМОЙ', big: '«от чада»', sub: 'дым угольных печек', y: 520 });
      infoPlate(t, EV.bj_straw + 0.1, S1.beijing - 0.1, { kind: 'swap', title: 'КЛУБНИКА НА ПАЛОЧКЕ', a: 'новинка?', b: 'век назад', ia: (s, tt) => INGR_C39.straw(s, tt), ib: (s, tt) => INGR_C39.grape(s, tt), tb: EV.bj_new, y: 520 }); },
    cam: () => [[S0.beijing, 600, 1160, 0.26], [EV.bj_stick, 600, 1185, 0.29], [EV.bj_night, 595, 1170, 0.27], [EV.bj_coal, 600, 1190, 0.3], [EV.bj_straw, 570, 1195, 0.3], [S1.beijing, 590, 1200, 0.32]]
  };
  TRANS_IN.beijing = { a: 0.1, b: 0.8, runA: 1, fx(k, t, A, B) {        // капля туши падает с кисти архива и расплывается пятном — внутри пятна ночной Пекин
    drawBuf(A, 1 + k * 0.03, 540, 960); const cx = 470, cy = 1150, fall = clamp(k / 0.22), R = Math.pow(clamp((k - 0.18) / 0.82), 1.6) * 1900;
    if (fall < 1) scr(() => { const y = lerp(300, cy, fall * fall); blob([[cx - 16, y], [cx, y - 46], [cx + 16, y], [cx, y + 18]], { wash: '#0a0a14', washA: 1, w: 2, col: '#000' }); });
    if (R > 1) { const pb = new Path2D(), N = 48; for (let i = 0; i <= N; i++) { const a = i / N * 6.283, w = 1 + 0.12 * Math.sin(a * 5 + 1.3) + 0.08 * Math.sin(a * 11 + 2.1) + 0.05 * Math.sin(a * 17); const x = cx + Math.cos(a) * R * w, y = cy + Math.sin(a) * R * w; i ? pb.lineTo(x, y) : pb.moveTo(x, y); } pb.closePath();
      scr(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineWidth = 34; ctx.strokeStyle = 'rgba(8,8,20,0.85)'; ctx.stroke(pb); ctx.restore(); }); inPath(pb, () => drawBuf(B, 1.05 - k * 0.05, 540, 960));
      scr(() => { for (let i = 0; i < 10; i++) { const r = rng(40520 + i), a = r() * 6.283, d = R * (1.05 + r() * 0.2); if (R < 1500) ell(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 8 + r() * 18, 8 + r() * 18, { wash: '#0a0a14', washA: 0.9, line: false }); } }); }
  } };
})();
