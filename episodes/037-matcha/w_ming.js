/* 037 — `ming`: «Но потом император Китая требует чай листом — и порошок там забывают.»
   Минский дворец, 1391. Высоко на стене справа — шёлковая карта Восточной Азии на валиках: Китай, Корея, Япония. Слева на троне император в жёлтом с драконом,
   евнух держит указ; рядом столик со стопкой прессованных лепёшек. Том — минский чиновник (тёмно-красный халат с журавлём, шапка ушамао): на «требует» поднимает лапу к карте —
   на Китай падает красная печать «令»; «листом» — лепёшки со столика валятся, вместо них корзина листа, на карте над Китаем взлетают листья;
   «порошок … забывают» — зелёная пыль над Китаем сдувается, дуга уходит в Японию, там остаётся светящаяся зелёная точка.
   Главный свет — высокое решётчатое окно слева (дневные лучи), всё от него. Переход В сцену: мазок туши — широкая кисть закрашивает кадр новым миром. */
(() => {
  EV.mg_emp = wtw('s6', 'император');
  EV.mg_dem = wtw('s6', 'требует');
  EV.mg_leaf = wtw('s6', 'листом');
  EV.mg_pow = wtw('s6', 'порошок');
  EV.mg_forget = wtw('s6', 'забывают.');
  SHAKES.push([EV.mg_dem + 0.25, 0.14, 6]);
  KEYW.push('требует', 'листом', 'забывают.');
  const stampK = t => popK(t, EV.mg_dem + 0.2, 0.3), blowK = t => sm(clamp((t - EV.mg_forget + 0.2) / 0.7)), arcK = t => sm(clamp((t - EV.mg_forget + 0.1) / 0.5));

  function back(t) {                                                // дальняя стена: красные колонны, золотая ширма с облаками, высокие решётчатые окна со светом, балки с росписью
    vgrad(-600, 1500, ['#3a1410', '#6a2418', '#4a1a10']);
    const wl = rect(-500, -400, 2100, 1600, { wash: '#8a2a1a', washA: 1, w: 0, line: false, key: 38000 }); shadeG(wl.path, -500, 0, 1600, 0, '#2a0804', 0.4); hatch(wl.path, wl.bb, { gap: 10, a: 0.1, col: '#2a0804', ang: 1.4, key: 38001, w: 1.2 });
    for (const wx of [-80, 1060]) { const w = rect(wx - 130, 40, 260, 420, { wash: '#f8e0a0', washA: 1, w: 3, col: '#2a0804', key: 38002 + wx }); glow(wx, 250, 260, 'rgba(255,230,160,1)', 0.45);
      for (let i = 1; i < 6; i++) pencil([[wx - 130 + i * 43, 40], [wx - 130 + i * 43, 460]], { w: 5, col: '#5a1a0a', pass2: false }); for (let j = 1; j < 9; j++) pencil([[wx - 130, 40 + j * 46], [wx + 130, 40 + j * 46]], { w: 5, col: '#5a1a0a', pass2: false });
      for (let d = 0; d < 4; d++) pencil([[wx - 130 + d * 86, 40], [wx - 130 + d * 86 + 86, 460]], { w: 2, col: '#5a1a0a', a: 0.6, pass2: false }); }
    const gs = rect(160, 520, 760, 560, { wash: '#c8a040', washA: 1, w: 3, col: '#3a2408', key: 38006 }); shadeG(gs.path, 160, 0, 920, 0, '#6a4a10', 0.4); for (let p = 1; p < 6; p++) pencil([[160 + p * 127, 520], [160 + p * 127, 1080]], { w: 2.4, col: '#6a4a10', pass2: false });
    for (let c = 0; c < 6; c++) { const cx = 220 + c * 130, cy = 600 + (c % 3) * 140; for (let k = 0; k < 3; k++) pencil(spline([[cx - 50 + k * 10, cy + k * 16], [cx - 20, cy - 20 + k * 16], [cx + 20, cy + k * 16], [cx + 50, cy - 16 + k * 16]], false, 6), { w: 3, col: '#f4e8c0', a: 0.8, pass2: false }); }
    for (const cx of [100, 980]) { const c = rect(cx - 40, -400, 80, 1700, { wash: '#a8281a', washA: 1, w: 2.6, col: '#2a0804', key: 38008 + cx }); shadeG(c.path, cx - 40, 0, cx + 40, 0, '#2a0804', 0.55); for (let k = 0; k < 6; k++) pencil(spline([[cx - 36, 200 + k * 180], [cx, 170 + k * 180], [cx + 36, 200 + k * 180]], false, 5), { w: 3, col: '#e8b030', a: 0.7, pass2: false }); }
    const bm = rect(-500, -40, 2100, 90, { wash: '#2a5a5a', washA: 1, w: 3, col: '#0a1a1a', key: 38010 }); for (let i = 0; i < 16; i++) { ell(-440 + i * 130, 5, 40, 26, { wash: '#e8b030', washA: 0.9, w: 1.6, col: '#5a3a08' }); ell(-440 + i * 130, 5, 18, 12, { wash: '#2a4a8a', washA: 1, line: false }); }
    const fl = rect(-500, 1100, 2100, 900, { wash: '#2a2420', washA: 1, w: 0, line: false, key: 38012 }); shadeG(fl.path, 0, 1100, 0, 1600, '#000000', 0.4); for (let i = 0; i < 10; i++) pencil([[-500, 1110 + i * i * 9], [1600, 1110 + i * i * 9]], { w: 1.6, col: '#5a4a40', a: 0.5, pass2: false });
    const cp = poly([[180, 1100], [420, 1100], [760, 2000], [-260, 2000]], { wash: '#9a1a14', washA: 1, w: 2.4, col: '#3a0404', key: 38014 }); shadeG(cp.path, 0, 1100, 0, 1900, '#2a0404', 0.4); hatch(cp.path, cp.bb, { gap: 7, a: 0.12, col: '#2a0404', ang: 0.3, key: 38015, w: 1.1 });
    for (const sd of [-1, 1]) pencil([[300 + sd * 100, 1104], [250 + sd * 470, 2000]], { w: 10, col: '#d8a030', pass2: false }); for (let i = 0; i < 6; i++) { const yy = 1180 + i * 130, xx = 300 + (yy - 1100) * 0.05; ell(xx, yy, 40 + i * 10, 14 + i * 3, { wash: '#d8a030', washA: 0.8, w: 1.4, col: '#6a3a08' }); }
    for (const cx of [100, 980]) { const rf = rect(cx - 40, 1110, 80, 400, { wash: '#a8281a', washA: 0.22, line: false }); }
  }
  function map(t) {                                                 // шёлковая карта на валиках: море, Китай, Корея, Япония; печать, листья, пыль, дуга
    push(735, 590, 1); const W = 480, H = 470, sk = stampK(t), bk = blowK(t), ak = arcK(t);
    pencil([[0, -H / 2 - 70], [-120, -H / 2 - 10]], { w: 3, col: '#3a2a1a', pass2: false }); pencil([[0, -H / 2 - 70], [120, -H / 2 - 10]], { w: 3, col: '#3a2a1a', pass2: false }); ell(0, -H / 2 - 72, 8, 8, { wash: '#c8a040', washA: 1, w: 1.6 });
    const sh = rect(-W / 2 + 10, -H / 2 + 10, W, H, { wash: '#000000', washA: 0.3, line: false });
    const sea = rect(-W / 2, -H / 2, W, H, { wash: '#a8c8b0', washA: 1, w: 2.6, col: '#3a2a1a', key: 38020 }); shadeG(sea.path, -W / 2, 0, W / 2, 0, '#4a7a6a', 0.35); hatch(sea.path, sea.bb, { gap: 8, a: 0.1, col: '#2a4a40', ang: 0.1, key: 38021, w: 1 });
    for (let i = 0; i < 6; i++) pencil(spline([[60 + i * 8, -150 + i * 50], [80 + i * 8, -160 + i * 50], [100 + i * 8, -150 + i * 50]], false, 4), { w: 1.6, col: '#3a6a5a', a: 0.6, pass2: false });
    const cn = blob([[-240, -235], [-60, -235], [-20, -170], [30, -120], [10, -60], [40, 0], [20, 60], [-20, 130], [-90, 200], [-160, 235], [-240, 235]], { wash: '#d8c08a', washA: 1, w: 2.4, col: '#5a3a14', key: 38022 }); shadeG(cn.path, -240, 0, 40, 0, '#8a6a30', 0.35); hatch(cn.path, cn.bb, { gap: 9, a: 0.12, col: '#5a3a14', ang: 1.0, key: 38023, w: 1 });
    for (const [rx, ry] of [[-200, -60], [-150, 40], [-100, 120]]) pencil(spline([[rx, ry], [rx + 40, ry + 10], [rx + 80, ry - 6], [rx + 120, ry + 14]], false, 5), { w: 2.4, col: '#4a7a8a', a: 0.8, pass2: false });
    for (let m = 0; m < 5; m++) { const mx = -200 + m * 40, my = -150 + (m % 2) * 30; poly([[mx - 14, my + 10], [mx, my - 12], [mx + 14, my + 10]], { wash: '#8a6a3a', washA: 0.8, w: 1.2, col: '#3a2a10' }); }
    const kr = blob([[60, -150], [90, -160], [104, -100], [92, -40], [74, -30], [66, -80]], { wash: '#d8c08a', washA: 1, w: 2, col: '#5a3a14', key: 38024 }); shadeG(kr.path, 60, 0, 104, 0, '#8a6a30', 0.3);
    const jp = blob([[150, -190], [180, -170], [196, -120], [210, -60], [200, 0], [176, 40], [140, 70], [120, 60], [150, 20], [172, -40], [166, -110], [146, -160]], { wash: '#d8c08a', washA: 1, w: 2.4, col: '#5a3a14', key: 38025 }); shadeG(jp.path, 120, 0, 210, 0, '#8a6a30', 0.3);
    blob([[96, 70], [124, 76], [120, 104], [92, 98]], { wash: '#d8c08a', washA: 1, w: 2, col: '#5a3a14' }); blob([[150, -230], [190, -226], [196, -200], [160, -204]], { wash: '#d8c08a', washA: 1, w: 2, col: '#5a3a14' });
    txt('КИТАЙ', -130, -170, 34, { font: 'Osw', col: '#5a2a10', align: 'center' }); hudBox('карта: КИТАЙ', -200, -204, -60, -164);
    txt('ЯПОНИЯ', 150, 150, 30, { font: 'Osw', col: '#5a2a10', align: 'center' }); hudBox('карта: ЯПОНИЯ', 86, 120, 214, 156);
    const pa = 1 - bk; if (pa > 0.02) for (let i = 0; i < 40; i++) { const r = rng(38030 + i), px = -160 + r() * 150 + bk * 300 * r(), py = -40 + r() * 160 - bk * 120 * r(); ell(px, py, 5 + r() * 6, 5 + r() * 6, { wash: ['#6fae35', '#a6d65a', '#4f8f22'][i % 3], washA: 0.75 * pa, line: false }); }
    if (t > EV.mg_leaf) { const q = clamp((t - EV.mg_leaf) / 0.9); for (let i = 0; i < 9; i++) { const r = rng(38040 + i), a = -1.6 + (r() - 0.5) * 2.4; teaLeaf(-110 + Math.cos(a) * q * 150, -10 + Math.sin(a) * q * 150 - q * 30, 0.22 * (0.4 + q * 0.6), r() * 6 + q * 2, {}); } }
    if (sk > 0) { push(-110, 20, 0.6 + 0.4 * sk, -0.12); ctx.globalAlpha *= Math.min(1, sk * 1.4); const se = rect(-56, -56, 112, 112, { wash: '#c8201a', washA: 0.92, w: 3, col: '#7a0a04', key: 38028 }); hatch(se.path, se.bb, { gap: 5, a: 0.18, col: '#ffffff', ang: 0.7, key: 38029, w: 1 }); rect(-44, -44, 88, 88, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#f8e8e0' }); txt('令', 0, 26, 70, { col: '#f8f0e8', align: 'center' }); ctx.globalAlpha = 1; pop(); }
    if (ak > 0) { const pts = []; for (let i = 0; i <= 20 * ak; i++) { const q = i / 20; pts.push([lerp(-90, 170, q), lerp(20, -40, q) - Math.sin(q * 3.14) * 110]); } if (pts.length > 1) { pencil(pts, { w: 10, col: '#ffffff', a: 0.7, pass2: false }); pencil(pts, { w: 6, col: '#2f8a1a', pass2: false }); const [ex, ey] = pts[pts.length - 1], [px2, py2] = pts[Math.max(0, pts.length - 3)], an = Math.atan2(ey - py2, ex - px2); poly([[ex + Math.cos(an) * 18, ey + Math.sin(an) * 18], [ex + Math.cos(an + 2.4) * 16, ey + Math.sin(an + 2.4) * 16], [ex + Math.cos(an - 2.4) * 16, ey + Math.sin(an - 2.4) * 16]], { wash: '#2f8a1a', washA: 1, w: 1.6, col: '#0a3a04' }); }
      if (ak > 0.95) { const pk = 0.5 + 0.5 * Math.sin(t * 6); glow(172, -40, 70, 'rgba(140,230,80,1)', 0.5 + 0.3 * pk); ell(172, -40, 16, 16, { wash: '#8ad040', washA: 1, w: 2, col: '#2a5a10' }); } }
    for (const ry of [-H / 2 - 14, H / 2 + 14]) { const rl = rect(-W / 2 - 30, ry - 14, W + 60, 28, { wash: '#5a2a14', washA: 1, w: 2.4, col: '#1a0804', key: 38050 + ry }); shadeG(rl.path, 0, ry - 14, 0, ry + 14, '#000000', 0.4); for (const ex of [-W / 2 - 40, W / 2 + 40]) ell(ex, ry, 14, 18, { wash: '#c8a040', washA: 1, w: 1.6, col: '#5a3a08' }); }
    pencil([[0, H / 2 + 28], [0, H / 2 + 70]], { w: 3, col: '#c8201a', pass2: false }); ell(0, H / 2 + 78, 10, 14, { wash: '#c8201a', washA: 1, w: 1.4 });
    pop();
  }
  function court(t) {                                               // трон с драконом, император, евнух с указом, столик: лепёшки → корзина листа; бронзовая курильница
    const dem = t > EV.mg_dem, lf = t > EV.mg_leaf;
    push(290, 1260, 1); const th = rect(-170, -470, 340, 440, { wash: '#c8a040', washA: 1, w: 2.6, col: '#3a2408', key: 38060 }); shadeG(th.path, -150, 0, 150, 0, '#6a4a10', 0.45);
    hatch(th.path, th.bb, { gap: 8, a: 0.14, col: '#6a4a10', ang: 1.2, key: 38059, w: 1.2 }); pencil(spline([[-140, -430], [-70, -380], [0, -440], [70, -370], [140, -430]], false, 7), { w: 10, col: '#a8281a', pass2: false }); ell(-140, -430, 22, 16, { wash: '#a8281a', washA: 1, w: 1.6 }); for (const ex of [-170, 170]) ell(ex, -470, 26, 26, { wash: '#e8c040', washA: 1, w: 2, col: '#5a3a08' }); poly([[-60, -470], [0, -530], [60, -470]], { wash: '#e8c040', washA: 1, w: 2, col: '#5a3a08' });
    rect(-170, -30, 340, 40, { wash: '#6a1a10', washA: 1, w: 2.4, col: '#1a0404' }); pop();
    human(420, 1210, 0.82, t, { body: '#3a2a5a', bodyD: '#1a1030', legs: '#1a1030', hair: '#1a1410', long: true, face: 'calm', armL: 'hold', armR: 'hold', seed: 38062, flip: -1 }); cnHat(420, 1210, 0.82, 'wusha', -1);
    push(420, 1210 - 150 * 0.82, 0.82); const un = dem ? sm(clamp((t - EV.mg_dem) / 0.4)) : 0; rect(-50, -10, 100, 20 + un * 110, { wash: '#f4d060', washA: 1, w: 2, col: '#6a4a08', key: 38063 }); for (let k = 0; k < 4 * un; k++) pencil([[-34, 24 + k * 24], [34, 24 + k * 24]], { w: 2, col: '#3a2a1a', a: 0.6, pass2: false }); ell(-54, 0, 8, 14, { wash: '#6a3a14', washA: 1, w: 1.4 }); ell(54, 0, 8, 14, { wash: '#6a3a14', washA: 1, w: 1.4 }); pop();
    human(290, 1240, 1.0, t, { body: '#e8c030', bodyD: '#8a6a10', legs: '#8a6a10', hair: '#1a1410', long: true, beard: 'long', face: dem && !lf ? 'angry' : 'calm', armL: 'hips', armR: dem && t < EV.mg_forget ? 'point' : 'hold', seed: 38061, trim: '#a8281a' });
    push(290, 1240, 1); const hy = -284; rect(-36, hy - 60, 72, 34, { wash: '#1a1a1a', washA: 1, w: 2, col: '#000000' }); rect(-70, hy - 46, 140, 10, { wash: '#1a1a1a', washA: 1, w: 1.6 }); for (let k = -3; k <= 3; k++) pencil([[k * 18, hy - 36], [k * 18, hy - 10]], { w: 2, col: '#c8a040', a: 0.8, pass2: false });
    pencil(spline([[-30, hy + 130], [0, hy + 110], [30, hy + 130], [10, hy + 160], [-20, hy + 150]], false, 6), { w: 4, col: '#a8281a', pass2: false }); pop();
    push(470, 1350, 1); const tb = rect(-110, -100, 220, 20, { wash: '#2a0a0a', washA: 1, w: 2.4, col: '#000000', key: 38064 }); for (const lx of [-100, 86]) rect(lx, -80, 14, 80, { wash: '#1a0404', washA: 1, w: 1.4 });
    if (!lf || t < EV.mg_leaf + 0.6) { const q = lf ? clamp((t - EV.mg_leaf) / 0.6) : 0; for (let i = 0; i < 4; i++) { push(-30 + q * (i - 1.5) * 70, -124 - i * 26 + q * q * (120 + i * 40), 1, q * (i - 1.5) * 1.4); teaCake(0, 0, 0.32, { key: 38065 + i }); pop(); } }
    if (lf) { const k = popK(t, EV.mg_leaf + 0.3, 0.35); push(30, -100, k); const bs = blob([[-60, 0], [-70, -70], [70, -70], [60, 0]], { wash: '#b8904a', washA: 1, w: 2.2, col: '#3a2408', key: 38069 }); for (let j = 0; j < 4; j++) pencil([[-66, -14 - j * 16], [66, -14 - j * 16]], { w: 1.4, col: '#6a4a18', a: 0.6, pass2: false }); for (let i = 0; i < 9; i++) teaLeaf(-50 + i * 12, -76 - (i % 3) * 8, 0.14, i * 0.7, {}); pop(); }
    pop();
    push(500, 1250, 0.7); for (let s2 = 0; s2 < 3; s2++) { const q = (t * 0.25 + s2 / 3) % 1; pencil(spline([[0, 0], [Math.sin(t + s2) * 30, -90 - q * 120], [Math.sin(t * 1.2 + s2) * 50, -190 - q * 200]], false, 6), { w: 8, col: '#e8e0e0', a: 0.22 * (1 - q), pass2: false }); } const db = blob([[-30, 0], [-36, -30], [36, -30], [30, 0]], { wash: '#5a6a4a', washA: 1, w: 2, col: '#1a2010', key: 38070 }); shadeG(db.path, -36, 0, 36, 0, '#1a2010', 0.45); pop();
  }
  function front(t) {                                               // передний план: жёлтый шёлковый занавес с кистью, ваза с пионами, ступени
    push(-60, -60, 1.4); const cu = blob([[0, 0], [300, 0], [260, 200], [160, 320], [60, 420], [0, 460]], { wash: '#e8c030', washA: 1, w: 2.6, col: '#5a3a08', key: 38080 }); shadeG(cu.path, 0, 0, 300, 0, '#8a6a10', 0.45); hatch(cu.path, cu.bb, { gap: 8, a: 0.14, col: '#6a4a08', ang: 0.9, key: 38081, w: 1.2 });
    for (let k = 0; k < 4; k++) pencil(spline([[40 + k * 60, 10], [30 + k * 50, 200], [10 + k * 30, 380]], false, 6), { w: 2, col: '#8a6a10', a: 0.6, pass2: false }); pencil([[160, 320], [170, 400]], { w: 4, col: '#a8281a', pass2: false }); ell(172, 420, 14, 26, { wash: '#a8281a', washA: 1, w: 1.6 }); pop();
    push(1150, 1890, 1.3); const vs = blob([[-50, 0], [-70, -90], [-40, -170], [-24, -200], [24, -200], [40, -170], [70, -90], [50, 0]], { wash: '#e8eef4', washA: 1, w: 2.4, col: '#2a3a5a', key: 38082 }); shadeG(vs.path, -70, 0, 70, 0, '#6a7a9a', 0.4); for (let k = 0; k < 3; k++) pencil(spline([[-50, -60 - k * 40], [0, -80 - k * 40], [50, -60 - k * 40]], false, 5), { w: 3, col: '#2a4a9a', pass2: false });
    for (const [fx, fy, fc] of [[-60, -260, '#e85a7a'], [20, -290, '#f8a0b0'], [70, -240, '#d83a5a']]) { pencil([[0, -200], [fx, fy]], { w: 3, col: '#2a4a1a', pass2: false }); for (let p = 0; p < 7; p++) ell(fx + Math.cos(p * 0.9) * 22, fy + Math.sin(p * 0.9) * 18, 20, 16, { wash: fc, washA: 0.95, w: 1.2, col: '#6a1a2a' }); ell(fx, fy, 8, 8, { wash: '#e8c040', washA: 1, line: false }); } pop();
  }
  WORLD.ming = (t, u, cat) => {
    lay(14, () => { back(t); });
    lay(5, () => { shaft(-80, 250, 260, 1700, -0.45, 'rgba(255,230,160,1)', 0.14); map(t); motes(20, [0, 300, 1000, 1300], '#ffe8b0', t, 38090, { sp: 5, sz: 3, a: 0.5, wob: 20 }); haze('#c86a3a', 0.06); });
    lay(3, () => { court(t); });
    lay(1, () => { lightPool(560, 1580, 560, 120, 'rgba(255,220,150,1)', 0.32); cat(); castShadow(800, 1660, 230, 150, 0.4, 0.26); });
    lay(0.7, () => { front(t); moodDark(560, 1000, 620, 1500, '#1a0604', 0.34); });
  };
  DIR.ming = {
    outfit: 'mingA', light: { side: -1, rim: '#ffe0a0' }, grade: ['#ffcc90', 0.05],
    act: () => [[S0.ming, 'talk'], [EV.mg_dem, 'annoyed'], [EV.mg_leaf, 'sideeye'], [EV.mg_forget, 'shock']],
    pose: (t, u, b) => { const up = t > EV.mg_dem - 0.2 && t < EV.mg_forget + 0.8;
      return Object.assign(b, { x: 780, y: 1650, s: 1.15, flip: true, look: up ? [-0.35, -0.7] : [-0.4, 0.2], hand: up ? [150, -330] : [135, -235], handF: [-120, -205], prop: up && t < EV.mg_dem + 0.25 ? 'stampP' : undefined, squint: t > EV.mg_dem && t < EV.mg_leaf }); },
    cam: () => [[S0.ming, 590, 1130, 0.24], [EV.mg_leaf, 600, 1140, 0.26], [EV.mg_forget, 610, 1150, 0.28]]
  };
  TRANS_IN.ming = { a: 0.12, b: 0.7, runA: 1, fx(k, t, A, B) {      // мазок туши: четыре широких мазка кисти один за другим закрашивают кадр новым миром
    drawBuf(A, 1, 540, 960); const strokes = [[-200, 120], [-200, 640], [-200, 1160], [-200, 1680]];
    const p = new Path2D(); strokes.forEach(([x0, y0], i) => { const q = clamp(k * 4.4 - i * 0.95); if (q <= 0) return; const x1 = lerp(x0, 1300, q); p.moveTo(x0, y0 - 300); for (let x = x0; x <= x1; x += 40) p.lineTo(x, y0 - 300 + (x - x0) * 0.25 + Math.sin(x * 0.02 + i) * 30); for (let x = x1; x >= x0; x -= 40) p.lineTo(x, y0 + 300 + (x - x0) * 0.25 + Math.sin(x * 0.017 + i * 2) * 40); p.closePath(); });
    inPath(p, () => drawBuf(B, 1, 540, 960));
    scr(() => {
      strokes.forEach(([x0, y0], i) => { const q = clamp(k * 4.4 - i * 0.95); if (q <= 0 || q >= 1) return; const x1 = lerp(x0, 1300, q), yc = y0 + (x1 - x0) * 0.25; for (let j = 0; j < 22; j++) { const r = rng(38095 + i * 30 + j), yy = yc + (r() - 0.5) * 560; pencil([[x1 - 160 - r() * 120, yy], [x1 + r() * 20, yy + 6]], { w: 6 + r() * 14, col: '#140e0a', a: 0.5 + r() * 0.4, pass2: false }); if (j < 10) ell(x1 + 40 + r() * 90, yc + (r() - 0.5) * 640, 4 + r() * 10, 4 + r() * 10, { wash: '#140e0a', washA: 0.8, line: false }); } }); });
  } };
})();
