/* 037 — `today`: «И за этим зелёным сегодня очереди: в Киото ввели лимит — в одни руки! / Вердикт Тома: не краска. Матча зелёная — от темноты!» + кнопка «Твой балл матче — от одного до десяти? Подпишись — нальём ещё!»
   Вечерний Киото: фасад чайной лавки-матия (тёмное дерево, решётки-коси светятся изнутри, индиговый норэн с «茶», вывеска «抹茶»), фонарь, на полке в окне — банки.
   Вдоль фасада очередь с телефонами (свет экранов на лицах), велосипед, автомат с напитками, вдали пагода Ясака и холмы. Перед лавкой — штендер «ЛИМИТ: 1 В ОДНИ РУКИ».
   Том (графитовое худи) на «очереди» показывает на хвост, на «лимит» хлопает по штендеру (он качается); «Вердикт» — сверху всплывает тот самый комментарий из хука,
   на «краска.» на него падает штамп «НЕ КРАСКА»; «от темноты!» — Том поднимает чашу, матча светится неоном (отсылка к листу). Кнопка: шкала 1–10 загорается по очереди, Том подмигивает.
   Главный свет — тёплое сияние лавки сквозь решётки + фонарь; улица в синих сумерках. Переход В сцену: полосы норэна распахиваются в стороны. */
(() => {
  EV.td_queue = wtw('t1', 'очереди:');
  EV.td_kyoto = wtw('t1', 'Киото');
  EV.td_limit = wtw('t1', 'лимит');
  EV.td_hands = wtw('t1', 'руки!');
  EV.td_verd = wtw('t2', 'Вердикт');
  EV.td_paint = wtw('t2', 'краска.');
  EV.td_dark = wtw('t2', 'темноты!');
  EV.td_score = wtw('x1', 'балл');
  EV.td_ten = wtw('x1', 'десяти?');
  EV.td_sub = wtw('x1', 'Подпишись');
  SHAKES.push([EV.td_limit + 0.1, 0.12, 5], [EV.td_paint + 0.12, 0.16, 7]);
  KEYW.push('лимит', 'краска.', 'темноты!');
  const slapK = t => t > EV.td_limit - 0.05 ? Math.sin(Math.min(1, (t - EV.td_limit + 0.05) / 1.2) * 18) * Math.exp(-(t - EV.td_limit) * 3) : 0, neon = t => sm(clamp((t - EV.td_dark + 0.2) / 0.5));

  function back(t) {                                                // сумерки: небо, холмы Хигасияма, пагода Ясака, провода, крыши соседей
    vgrad(-600, 1000, ['#1a1a3a', '#3a3a6a', '#8a6a8a', '#e8a07a']); for (let i = 0; i < 18; i++) { const r = rng(38400 + i); ell(r() * 1200 - 60, r() * 400 - 200, 1.6, 1.6, { wash: '#ffffff', washA: 0.5 + Math.sin(t * 3 + i) * 0.3, line: false }); }
    const hl = blob([[-500, 760], [0, 640], [400, 690], [800, 620], [1300, 700], [1600, 660], [1600, 1000], [-500, 1000]], { wash: '#2a2a4a', washA: 1, w: 2, col: '#0a0a1a', key: 38402 }); shadeG(hl.path, 0, 620, 0, 900, '#0a0a1a', 0.35);
    push(300, 860, 1); for (let f = 0; f < 5; f++) { const y = -f * 64, w = 70 - f * 8; rect(-w * 0.4, y - 40, w * 0.8, 40, { wash: '#2a1a1a', washA: 1, w: 1.6, col: '#000000' }); poly([[-w, y - 34], [0, y - 56], [w, y - 34], [w - 10, y - 28], [-w + 10, y - 28]], { wash: '#1a1414', washA: 1, w: 1.6, col: '#000000' }); for (let c = -1; c <= 1; c++) ell(c * w * 0.3, y - 16, 4, 6, { wash: '#ffd890', washA: 0.7, line: false }); }
    pencil([[0, -320], [0, -400]], { w: 4, col: '#2a2a2a', pass2: false }); for (let k = 0; k < 5; k++) ell(0, -330 - k * 12, 8 - k, 3, { wash: '#3a3a3a', washA: 1, line: false }); glow(0, -200, 120, 'rgba(255,200,140,1)', 0.25); pop();
    for (const [x0, y0, x1, y1] of [[-200, 560, 1400, 620], [-200, 590, 1400, 660]]) pencil(spline([[x0, y0], [600, y0 + 60], [x1, y1]], false, 8), { w: 2, col: '#0a0a1a', a: 0.8, pass2: false }); pencil([[1040, 540], [1040, 1000]], { w: 10, col: '#1a1a24', pass2: false }); pencil([[990, 560], [1090, 560]], { w: 6, col: '#1a1a24', pass2: false });
    for (const [rx, rw2] of [[-300, 360], [80, 300]]) { const rf = poly([[rx, 900], [rx + rw2 / 2, 820], [rx + rw2, 900]], { wash: '#2a2a30', washA: 1, w: 2, col: '#0a0a10', key: 38404 + rx }); rect(rx + 20, 900, rw2 - 40, 140, { wash: '#3a2a24', washA: 1, w: 2, col: '#0a0a10' }); rect(rx + 60, 940, 60, 60, { wash: '#ffc070', washA: 0.8, w: 1.6, col: '#3a2410' }); }
  }
  function street(t) {                                              // фасад лавки, норэн, вывеска, фонарь, банки в окне, автомат, велосипед, очередь с телефонами, мостовая
    const st = poly([[-500, 1180], [1600, 1180], [1900, 2100], [-800, 2100]], { wash: '#5a5a62', washA: 1, w: 2, col: '#1a1a22', key: 38410 }); shadeG(st.path, 0, 1180, 0, 1900, '#1a1a22', 0.4);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 14; c++) { const yy = 1196 + r * r * 9 + r * 14, xx = -500 + c * 160 + (r % 2) * 80; rect(xx, yy, 150, 10 + r * 3, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.2, col: '#3a3a44' }); }
    const fc = rect(540, 560, 700, 640, { wash: '#3a2418', washA: 1, w: 3, col: '#0a0604', key: 38412 }); shadeG(fc.path, 540, 0, 1240, 0, '#0a0604', 0.4); hatch(fc.path, fc.bb, { gap: 7, a: 0.16, col: '#0a0604', ang: 1.55, key: 38413, w: 1.1 });
    const rf = poly([[480, 580], [1300, 580], [1260, 500], [520, 500]], { wash: '#2a2a32', washA: 1, w: 2.6, col: '#0a0a10', key: 38414 }); for (let i = 0; i < 18; i++) pencil([[500 + i * 44, 580], [530 + i * 42, 502]], { w: 2, col: '#4a4a54', a: 0.7, pass2: false });
    const win = rect(580, 700, 300, 300, { wash: '#ffcc80', washA: 1, w: 3, col: '#1a0e06', key: 38415 }); glow(730, 850, 300, 'rgba(255,190,110,1)', 0.5);
    for (let s2 = 0; s2 < 2; s2++) { rect(590, 790 + s2 * 110, 280, 10, { wash: '#5a3a1a', washA: 1, w: 1.2 }); for (let i = 0; i < 6; i++) { const tx = 600 + i * 45, ty = 790 + s2 * 110; const tn = rect(tx, ty - 60, 34, 60, { wash: ['#2a6a2a', '#c8a040', '#3a3a3a', '#a8281a'][(i + s2) % 4], washA: 1, w: 1.4, col: '#0a0a0a' }); ell(tx + 17, ty - 60, 17, 4, { wash: '#a8a8a8', washA: 1, w: 1 }); rect(tx + 4, ty - 40, 26, 20, { wash: '#f4ecd8', washA: 0.9, line: false }); } }
    for (let i = 0; i <= 15; i++) pencil([[580 + i * 20, 700], [580 + i * 20, 1000]], { w: 4, col: '#2a1608', pass2: false });
    const dr = rect(920, 680, 260, 520, { wash: '#ffb870', washA: 1, w: 3, col: '#1a0e06', key: 38416 }); glow(1050, 940, 280, 'rgba(255,180,100,1)', 0.45);
    for (let s2 = 0; s2 < 4; s2++) { const sx = 925 + s2 * 64, sw = Math.sin(t * 1.6 + s2) * 4; const n = poly([[sx, 640], [sx + 62, 640], [sx + 62 + sw, 900], [sx + sw, 900]], { wash: '#1e2a5a', washA: 1, w: 2, col: '#0a1030', key: 38417 + s2 }); shadeG(n.path, sx, 0, sx + 62, 0, '#0a1030', 0.4); }
    ell(1050, 790, 46, 46, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#f4f0e8' }); for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * 2.094; blob([[1050, 790], [1050 + Math.cos(a - 0.35) * 34, 790 + Math.sin(a - 0.35) * 34], [1050 + Math.cos(a) * 40, 790 + Math.sin(a) * 40], [1050 + Math.cos(a + 0.35) * 34, 790 + Math.sin(a + 0.35) * 34]], { wash: '#f4f0e8', washA: 1, line: false }); }   // мон-герб на норэне (без текста — край кадра)
    const kb = rect(640, 600, 200, 80, { wash: '#2a1a0e', washA: 1, w: 3, col: '#000000', key: 38421 }); rect(648, 608, 184, 64, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#c8a040' }); txt('抹茶', 740, 658, 52, { col: '#e8c060', align: 'center' }); hudBox('вывеска 抹茶', 640, 600, 840, 680);
    push(900, 640, 1); pencil([[0, -40], [0, 0]], { w: 3, col: '#1a1a1a', pass2: false }); const lt = ell(0, 50, 40, 56, { wash: '#f4e8d0', washA: 1, w: 2.4, col: '#3a2410', key: 38422 }); for (let k = -2; k <= 2; k++) pencil([[k * 14, 2], [k * 16, 100]], { w: 1.2, col: '#8a6a3a', a: 0.6, pass2: false }); rect(-26, -4, 52, 10, { wash: '#1a1a1a', washA: 1, w: 1.4 }); rect(-26, 100, 52, 10, { wash: '#1a1a1a', washA: 1, w: 1.4 }); glow(0, 50, 140, 'rgba(255,210,150,1)', 0.55); pop();
    push(-120, 1180, 1); const vm = rect(-90, -300, 180, 300, { wash: '#c8d0e0', washA: 1, w: 2.6, col: '#1a1a2a', key: 38423 }); glow(0, -150, 160, 'rgba(200,230,255,1)', 0.35); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { rect(-76 + c * 38, -280 + r * 60, 30, 44, { wash: ['#2a8a4a', '#c82a2a', '#2a5aa8', '#e8c040'][(r + c) % 4], washA: 1, w: 1, col: '#1a1a2a' }); ell(-61 + c * 38, -228 + r * 60, 4, 4, { wash: '#ff4040', washA: 1, line: false }); } rect(-70, -90, 140, 40, { wash: '#1a1a2a', washA: 1, w: 1.4 }); pop();
    push(470, 1200, 0.9); for (const wx of [-80, 80]) { ell(wx, -50, 50, 50, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#1a1a1a' }); for (let k = 0; k < 8; k++) { const a = k * 0.785; pencil([[wx, -50], [wx + Math.cos(a) * 48, -50 + Math.sin(a) * 48]], { w: 1.2, col: '#6a6a6a', pass2: false }); } } pencil([[-80, -50], [-20, -110], [60, -110], [80, -50]], { w: 6, col: '#a8281a', pass2: false }); pencil([[-20, -110], [0, -50]], { w: 6, col: '#a8281a', pass2: false }); pencil([[60, -110], [56, -140], [80, -146]], { w: 5, col: '#2a2a2a', pass2: false }); rect(-50, -130, 40, 10, { wash: '#2a2a2a', washA: 1, w: 1 }); pop();
    const Q = [[880, 1210, 0.88, '#e8e0d0', '#3a6a8a'], [760, 1206, 0.86, '#6a2a3a', '#d8b8a0'], [640, 1200, 0.85, '#2a4a3a', '#e8c890'], [520, 1196, 0.84, '#c8a050', '#2a2a2a'], [380, 1192, 0.84, '#3a3a6a', '#d8a8b0'], [250, 1188, 0.83, '#8a4a2a', '#4a3a2a']];
    for (const [qx, qy, qs, bc, hc] of Q) { const i = Q.findIndex(q => q[0] === qx), ph = i % 2 === 0; human(qx, qy, qs, t, { body: bc, legs: '#2a2a34', hair: hc, face: t > EV.td_limit + 0.1 && i > 2 ? 'shock' : 'calm', armL: 'hold', armR: ph ? 'point' : 'hold', prop: ph ? 'phone' : undefined, seed: 38430 + i, flip: 1 }); if (ph) glow(qx + 20, qy - 250 * qs, 50, 'rgba(160,210,255,1)', 0.35); if (i === 3) { push(qx, qy, qs); const bg = rect(-80, -200, 50, 70, { wash: '#e8dcc0', washA: 1, w: 1.8, col: '#4a3a2a' }); pencil([[-74, -200], [-60, -240], [-40, -200]], { w: 2, col: '#4a3a2a', pass2: false }); pop(); } }
    const inu = blob([[540, 1196], [560, 1110], [1240, 1110], [1260, 1196]], { wash: '#6a5a3a', washA: 1, w: 2.2, col: '#1a1208', key: 38440 }); for (let i = 0; i < 24; i++) pencil(spline([[550 + i * 29, 1196], [560 + i * 29, 1130], [580 + i * 29, 1112]], false, 4), { w: 3, col: '#3a2a14', pass2: false });
  }
  function sign(t) {                                                // штендер «ЛИМИТ: 1 В ОДНИ РУКИ» — качается от хлопка Тома
    const sw = slapK(t) * 0.12; push(500, 1650, 1, sw); pencil([[-90, 0], [-70, -300]], { w: 8, col: '#3a2410', pass2: false }); pencil([[90, 0], [70, -300]], { w: 8, col: '#3a2410', pass2: false });
    const bd = rect(-100, -320, 200, 230, { wash: '#1e1e22', washA: 1, w: 3, col: '#5a3a1a', key: 38450 }); shadeG(bd.path, -100, 0, 100, 0, '#000000', 0.3); hatch(bd.path, bd.bb, { gap: 6, a: 0.1, col: '#ffffff', ang: 0.6, key: 38451, w: 1 });
    txt('ЛИМИТ', 0, -270, fitSize('ЛИМИТ', 40, 'Osw', 170), { font: 'Osw', col: '#f4f0e0', align: 'center' }); const pk = t > EV.td_limit ? popK(t, EV.td_limit, 0.35) : 1; push(0, -195, pk); txt('1', 0, 30, 92, { font: 'Osw', col: '#7ad040', align: 'center' }); pop(); txt('в одни руки', 0, -104, fitSize('в одни руки', 38, 'Hand', 184), { col: '#f4f0e0', align: 'center' });
    hudBox('штендер ЛИМИТ', -100, -320, 100, -90); pop();
  }
  function front(t) {                                               // передний план: ветка сакуры-листвы сверху, урна-фонарь внизу слева, бумажный стакан с матча-латте справа
    push(1180, 40, 1.5, -0.2); pencil(spline([[0, 0], [-140, 80], [-300, 60], [-420, 130]], false, 8), { w: 12, col: '#1a1010', pass2: false }); for (let k = 0; k < 10; k++) { const lx = -40 - k * 38, ly = 50 + Math.sin(k * 1.3) * 36 + Math.sin(t * 1.2 + k) * 4; ell(lx, ly, 22, 12, { wash: k % 2 ? '#2a3a24' : '#3a4a2a', washA: 1, w: 1.2, col: '#0a1008' }); } pop();
    push(-40, 1890, 1.3); const ln = rect(-60, -260, 120, 260, { wash: '#7a746a', washA: 1, w: 2.4, col: '#1a1a14', key: 38460 }); shadeG(ln.path, -60, 0, 60, 0, '#1a1a14', 0.45); rect(-40, -230, 80, 70, { wash: '#ffd890', washA: 0.9, w: 1.6, col: '#3a2a10' }); glow(0, -195, 90, 'rgba(255,210,140,1)', 0.4); poly([[-90, -260], [0, -320], [90, -260]], { wash: '#6a645a', washA: 1, w: 2.2, col: '#1a1a14' }); pop();
    push(1160, 1900, 1.3); const cp = poly([[-60, 0], [-74, -200], [74, -200], [60, 0]], { wash: '#f4f0e8', washA: 1, w: 2.4, col: '#3a3a3a', key: 38462 }); shadeG(cp.path, -74, 0, 74, 0, '#8a8a8a', 0.35); rect(-74, -130, 148, 60, { wash: '#4a8a2a', washA: 1, w: 1.6, col: '#1a3a0a' }); rect(-80, -216, 160, 22, { wash: '#e8e8e8', washA: 1, w: 2, col: '#3a3a3a' }); pop();
  }
  WORLD.today = (t, u, cat) => {
    lay(14, () => { back(t); });
    lay(3, () => { street(t); shaft(1050, 900, 300, 900, 0.5, 'rgba(255,190,120,1)', 0.12); motes(14, [0, 600, 1100, 1300], '#ffe0b0', t, 38470, { sp: 4, sz: 2.6, a: 0.45, wob: 18 }); haze('#3a3a6a', 0.06); });
    lay(1, () => { lightPool(700, 1620, 600, 130, 'rgba(255,190,120,1)', 0.38); sign(t); cat(); castShadow(780, 1660, 230, 130, -0.5, 0.26);
      if (neon(t) > 0) { const n = neon(t); glow(780 - 160 * 1.15, 1650 - 330 * 1.15, 160, 'rgba(140,255,60,1)', 0.5 * n); } });
    lay(0.7, () => { front(t); moodDark(560, 1000, 640, 1500, '#0a0a1a', 0.32); });
  };
  DIR.today = {
    outfit: 'hoodMt', light: { side: 1, rim: '#ffc080' }, grade: ['#ffd0a0', 0.05],
    act: () => [[S0.today, 'talk'], [EV.td_queue, 'shock'], [EV.td_limit, 'annoyed'], [EV.td_hands, 'sideeye'], [EV.td_verd, 'smug'], [EV.td_paint, 'proud'], [EV.td_dark, 'grin']],
    pose: (t, u, b) => { const pt = t > EV.td_queue - 0.1 && t < EV.td_limit - 0.25, sl = t > EV.td_limit - 0.25 && t < EV.td_hands + 0.4, bowl = t > EV.td_verd - 0.2, up = t > EV.td_dark - 0.25;
      return Object.assign(b, { x: 780, y: 1650, s: 1.15, flip: true, look: pt ? [-0.8, 0.1] : sl ? [-0.6, 0.5] : up ? [-0.2, -0.3] : [-0.1, 0.2], hand: pt ? [170, -285] : sl ? [168, -222 + Math.max(0, slapK(t)) * 8] : up ? [160, -330] : bowl ? [150, -250] : [135, -235], handF: [-120, -205], prop: bowl ? 'bowlP' : undefined, tailUp: up }); },
    hud: t => { if (t > EV.td_verd - 0.1 && t < S0.button + 0.3) { const k = popK(t, EV.td_verd - 0.1, 0.35) * (1 - clamp((t - S0.button) / 0.3)); if (k > 0.01) { ctx.save(); ctx.globalAlpha *= Math.min(1, k * 1.5); hudBox('комментарий-вердикт', 720 - 196, 400 - 60, 720 + 196, 400 + 60); commentCard(720, 400, 0.63, k);
        if (t > EV.td_paint) { push(760, 410, 1, -0.14); sealStamp(0, 0, 0.95, popK(t, EV.td_paint, 0.3), 'НЕ КРАСКА'); pop(); } ctx.restore(); } } },
    cam: () => [[S0.today, 600, 1140, 0.22], [EV.td_queue, 590, 1150, 0.24], [EV.td_limit, 595, 1160, 0.26], [EV.td_verd, 615, 1140, 0.27], [EV.td_dark, 625, 1130, 0.29]]
  };
  TRANS_IN.today = { a: 0.1, b: 0.6, runA: 1, fx(k, t, A, B) {      // полосы индигового норэна закрывают кадр и распахиваются в стороны, открывая вечерний Киото
    const close = clamp(k / 0.35), open = sm(clamp((k - 0.35) / 0.65));
    if (k < 0.35) drawBuf(A, 1, 540, 960); else drawBuf(B, 1, 540, 960);
    scr(() => { for (let s2 = 0; s2 < 4; s2++) { const sx = s2 * 270, dir = s2 < 2 ? -1 : 1, rot = dir * open * 1.2 * (s2 === 0 || s2 === 3 ? 1.2 : 0.8), drop = sm(close) * 1980;
      push(sx + (dir < 0 ? 0 : 270), -20, 1, rot); const x0 = dir < 0 ? 0 : -270; const n = rect(x0 + 4, 0, 262, drop, { wash: '#1e2a5a', washA: 1, w: 3, col: '#0a1030', key: 38480 + s2 }); shadeG(n.path, x0, 0, x0 + 270, 0, '#0a1030', 0.35); hatch(n.path, n.bb, { gap: 7, a: 0.12, col: '#0a1030', ang: 1.5, key: 38481 + s2, w: 1 });
      if (s2 === 1 || s2 === 2) txt(s2 === 1 ? '抹' : '茶', x0 + 135, Math.min(drop, 1100) - 100, 150, { col: '#f4f0e8', align: 'center' }); pop(); } });
  } };
})();

(() => {                                                          // кнопка: тот же мир и кадр, Том протягивает чашу в камеру; шкала 1–10 загорается по очереди; подмигивает на «Подпишись»
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_sub, 'wink']],
    pose: (t, u, b) => Object.assign(DIR.today.pose(t, u, b), { look: [0, 0.1], hand: [150, -265], prop: 'bowlP', tailUp: true }),
    hud: t => { const k = popK(t, EV.td_score - 0.1, 0.35); if (k <= 0) return; hudBox('шкала 1–10', 520, 320, 960, 492);
      for (let i = 0; i < 10; i++) { const r = Math.floor(i / 5), c = i % 5, x = 570 + c * 85, y = 360 + r * 92, on = t > EV.td_ten - 0.6 + i * 0.07, kk = popK(t, EV.td_score + i * 0.05, 0.3); if (kk <= 0) continue;
        push(x, y, kk); ell(0, 0, 36, 36, { wash: on ? lerpC('#f4ecd8', '#5ac020', i / 9) : '#f4ecd8', washA: 1, w: 3, col: '#2b2622' }); txt(String(i + 1), 0, 13, 36, { font: 'Osw', col: on && i > 4 ? '#ffffff' : '#2b2622', align: 'center' }); pop(); } },
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 20, L[3] + 0.03]]; } });
})();
