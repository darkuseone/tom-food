/* 035 — `tahini`: «Глубже — тахини. Кунжут есть в клинописи — четыре тысячи лет назад!»
   Слой 3 (кремовая полоса): Том-писец (льняная накидка, охра) в Междуречье ≈ 2000 до н.э.: закат, зиккурат ступенями, пальмы, Евфрат с камышом, глинобитная стена,
   камышовый навес; бык ходит по кругу и вращает каменную маслобойку-жернов — семена кунжута сыплются, из жёлоба течёт кремовая паста в миску. «Глубже» — Том входит в кадр;
   «тахини» — паста течёт; «Кунжут» — стручки лопаются, семена сыплются в жернов; «клинописи» — Том вдавливает стило в глиняную табличку, клинья появляются один за другим;
   «четыре тысячи лет» — плашка-число; «назад!» — Том макает лапу в пасту и пробует. Главный свет — закат (оранжевый), второй — костёр у навеса. Переход В сцену:
   густая кремовая полоса пасты с семенами сметает прошлую сцену по диагонали слева направо. */
(() => {
  EV.th_deep = wtw('s3', 'Глубже');
  EV.th_tah = wtw('s3', 'тахини.');
  EV.th_ses = wtw('s3', 'Кунжут');
  EV.th_cun = wtw('s3', 'клинописи');
  EV.th_4000 = wtw('s3', 'четыре');
  EV.th_ago = wtw('s3', 'назад!');
  SHAKES.push([EV.th_ago + 0.05, 0.1, 3]);
  KEYW.push('тахини.', 'клинописи');
  const flow = t => clamp((t - EV.th_tah) / 0.6);
  const press = t => clamp((t - EV.th_cun) / 1.2);

  function back(t) {                                                      // дальний план: закат, ступенчатый зиккурат, пальмы, река с отблесками, стая птиц
    vgrad(-700, 1500, ['#4a2a5a', '#e8784a', '#f8c070']); ell(540, 800, 160, 160, { wash: '#fff0a0', washA: 1, line: false }); glow(540, 800, 600, 'rgba(255,200,100,1)', 0.35);
    for (let i = 0; i < 3; i++) ell(100 + i * 380 + ((t * 8) % 60), 300 + i * 70, 200, 26, { wash: '#f8d0a0', washA: 0.4, line: false });
    push(260, 900, 1); for (let i = 0; i < 4; i++) { const w = 460 - i * 90, h = 70; rect(-w / 2, -(i + 1) * h, w, h, { wash: ['#b88a58', '#c89a68', '#d8aa78', '#e8ba88'][i], washA: 1, w: 2.4, col: '#4a2a14', key: 35700 + i }); for (let k = 0; k < 6; k++) pencil([[-w / 2 + 20 + k * (w - 40) / 5, -(i + 1) * h + 8], [-w / 2 + 20 + k * (w - 40) / 5, -i * h - 8]], { w: 1.6, col: '#6a4a2a', a: 0.5, pass2: false }); }
    rect(-40, -4 * 70 - 70, 80, 70, { wash: '#4a8ac8', washA: 1, w: 2.4, col: '#1a3a5a' }); poly([[-50, -4 * 70 - 70], [0, -4 * 70 - 110], [50, -4 * 70 - 70]], { wash: '#d8a838', washA: 1, w: 2, col: '#5a3a08' }); pop();
    for (const px of [820, 960, 1120]) { push(px, 900, 1); pencil(spline([[0, 0], [8, -120], [-4, -240]], false, 8), { w: 8, col: '#4a2a10', pass2: false }); for (let i = 0; i < 6; i++) { const a = -2.6 + i * 0.5 + Math.sin(t * 1.5 + px) * 0.06; pencil(spline([[-4, -240], [-4 + Math.cos(a) * 60, -240 + Math.sin(a) * 40], [-4 + Math.cos(a) * 110, -240 + Math.sin(a) * 90 + 30]], false, 6), { w: 5, col: '#3a5a1a', pass2: false }); } pop(); }
    const rv = rect(-300, 900, 1900, 120, { wash: '#3a6a98', washA: 1, w: 2, col: '#1a3a5a', key: 35710 }); for (let i = 0; i < 12; i++) pencil([[-200 + i * 150 + ((t * 20) % 150), 920 + (i % 3) * 30], [-150 + i * 150 + ((t * 20) % 150), 920 + (i % 3) * 30]], { w: 3, col: '#ffd890', a: 0.6, pass2: false });
    for (let i = 0; i < 7; i++) { const bx = ((t * 60 + i * 90) % 1400) - 100, by = 200 + (i % 3) * 50 + Math.sin(t * 3 + i) * 10; pencil([[bx - 12, by], [bx, by - 8], [bx + 12, by]], { w: 2.4, col: '#2a1a2a', pass2: false }); }
    haze('#e89a68', 0.1);
  }
  function mid(t) {                                                       // средний план: глинобитная стена, камышовый навес с костром, кувшины, работники, бык с жерновом
    for (let r = 0; r < 8; r++) for (let c = 0; c < 14; c++) rect(-300 + c * 130 + (r % 2) * 65, 640 + r * 90, 124, 84, { wash: (r + c) % 3 ? '#b8884a' : '#a8783a', washA: 0.8, w: 1.6, col: '#4a2a10', a: 0.5, line: (r + c) % 3 === 0 });
    push(1030, 1000, 1); for (let i = 0; i < 9; i++) { pencil([[-150 + i * 38, 360], [-150 + i * 38 + (i % 2) * 6, -40]], { w: 7, col: '#6a4a1a', pass2: false }); } poly([[-200, -40], [0, -120], [200, -40]], { wash: '#c8a858', washA: 1, w: 3, col: '#4a3010', key: 35720 }); for (let i = 0; i < 10; i++) pencil([[-190 + i * 40, -40], [-90 + i * 20, -112]], { w: 2, col: '#8a6a28', a: 0.6, pass2: false }); pop();
    push(1060, 1300, 1); ell(0, 10, 80, 20, { wash: '#1a0a04', washA: 1, w: 2 }); for (let i = 0; i < 3; i++) { const fx = -30 + i * 30, fl = 0.8 + 0.2 * Math.sin(t * 13 + i * 2); poly([[fx - 14, 6], [fx, 6 - 70 * fl], [fx + 14, 6]], { wash: '#ff8a20', washA: 1, line: false }); poly([[fx - 6, 6], [fx, 6 - 36 * fl], [fx + 6, 6]], { wash: '#ffe070', washA: 1, line: false }); } glow(0, -10, 200, 'rgba(255,140,40,1)', 0.3); pop();
    for (let i = 0; i < 5; i++) { push(80 + i * 90, 1210 + (i % 2) * 24, 1); const j = blob([[-30, 0], [-44, -50], [-22, -96], [22, -96], [44, -50], [30, 0]], { wash: ['#c8743a', '#b8884a', '#a8582a'][i % 3], washA: 1, w: 2.4, col: '#3a1a08', key: 35730 + i }); shadeG(j.path, 44, -60, -30, 0, '#3a1a08', 0.5); pencil([[-30, -50], [30, -50]], { w: 2, col: '#3a1a08', a: 0.6, pass2: false }); pop(); }
    human(240, 1300, 1.05, t, { body: '#e8dcc0', bodyD: '#8a7a58', legs: '#8a7a58', hair: '#2a1a10', beard: 'short', face: 'smile', armL: 'hold', armR: 'swing', seed: 35740 });
    human(-60, 1290, 1.0, t, { body: '#d8c4a0', bodyD: '#7a6a4a', legs: '#7a6a4a', hair: '#1a1a1a', face: 'calm', armL: 'down', armR: 'up', seed: 35741, prop: 'stick' });
  }
  function mill(t) {                                                      // главный план: каменная маслобойка с бычьим приводом по кругу, жёлоб с пастой, миска
    const fl = flow(t), ang = t * 0.9; push(380, 1500, 0.85); ell(0, 40, 330, 38, { wash: '#000000', washA: 0.3, line: false });
    const bs = poly([[-150, 40], [-130, -90], [130, -90], [150, 40]], { wash: '#a89a88', washA: 1, w: 3.2, col: '#3a3028', key: 35750 }); shadeG(bs.path, 150, -90, -150, 40, '#3a3028', 0.5); hatch(bs.path, bs.bb, { gap: 9, a: 0.14, col: '#4a4038', ang: 1.0, key: 35751, w: 1 });
    ell(0, -90, 130, 30, { wash: '#8a7a68', washA: 1, w: 3, col: '#3a3028', key: 35752 }); ell(0, -92, 104, 22, { wash: '#e4c68e', washA: 1, w: 2, col: DC.tahD, key: 35753 });
    push(0, -92, 1); pencil([[0, 0], [0, -300]], { w: 12, col: '#5a3a18', pass2: false }); pop();
    const bx = Math.cos(ang) * 260, by = Math.sin(ang) * 36; pencil([[0, -250], [bx * 0.9, -250 + by * 0.4], [bx, -40 + by]], { w: 9, col: '#5a3a18', pass2: false });
    const ox = bx, oy = -40 + by, fl2 = Math.cos(ang) > 0 ? -1 : 1; push(ox, oy, 0.62, 0, fl2); ell(0, 70, 130, 16, { wash: '#000000', washA: 0.22, line: false });
    for (const lx of [-70, -40, 50, 80]) { const sw = Math.sin(t * 4 + lx) * 8; pencil([[lx, -20], [lx + sw, 66]], { w: 12, col: '#4a2a14', pass2: false }); }
    const bd = blob([[-110, -60], [-100, -110], [20, -130], [110, -100], [120, -30], [90, 20], [-90, 20]], { wash: '#6a4a2a', washA: 1, w: 3, col: '#1a0a04', key: 35760 }); shadeG(bd.path, 0, -130, 0, 20, '#1a0a04', 0.5);
    blob([[100, -110], [150, -110], [176, -70], [160, -34], [112, -48]], { wash: '#7a5a3a', washA: 1, w: 2.6, col: '#1a0a04', key: 35761 }); pencil([[126, -112], [136, -150], [150, -156]], { w: 6, col: '#e8dcc0', pass2: false }); ell(158, -78, 5, 5, { wash: '#1a0a04', washA: 1, line: false }); pop();
    if (t > EV.th_ses) for (let i = 0; i < 14; i++) { const q = (t * 1.6 + i / 14) % 1, qx = -60 + ((i * 37) % 120); ell(qx, -400 + q * 300, 4, 2.6, { wash: '#f4ecd0', washA: 1 - q * 0.5, w: 1, col: '#8a7a50' }); }
    if (fl > 0) { push(150, -40, 1); poly([[0, 0], [90, 14], [90, 30], [0, 16]], { wash: '#8a7a68', washA: 1, w: 2.4, col: '#3a3028' }); pencil([[90, 18], [96 + 10 * fl, 60 + 30 * fl]], { w: 14, col: DC.tah, a: 0.95, pass2: false }); pop(); }
    push(246, 40, 1); const bw = blob([[-70, -60], [-80, -20], [-40, 20], [40, 20], [80, -20], [70, -60]], { wash: '#a8582a', washA: 1, w: 2.8, col: '#3a1a08', key: 35770 }); shadeG(bw.path, 70, -60, -70, 20, '#3a1a08', 0.5); ell(0, -60, 70, 14, { wash: DC.tah, washA: 1, w: 2.2, col: DC.tahD }); ell(0, -62 - fl * 16, 52 * (0.4 + 0.6 * fl), 9, { wash: DC.tahL, washA: 1, line: false }); pencil([[-30, -64], [-4, -70]], { w: 4, col: '#ffffff', a: 0.6, pass2: false }); pop();
    pop();
  }
  function tablet(t) {                                                    // глиняная табличка с клиньями на столе; клинья появляются по одному
    const k = press(t); push(770, 1440, 1); ell(0, 44, 140, 16, { wash: '#000000', washA: 0.26, line: false });
    rect(-120, 0, 240, 40, { wash: '#8a6a4a', washA: 1, w: 3, col: '#2a1a0a', key: 35780 });
    const tb = poly([[-100, -150], [100, -150], [112, -10], [-112, -10]], { wash: '#c8985c', washA: 1, w: 3.2, col: '#4a2a10', key: 35781 }); shadeG(tb.path, 100, -150, -100, -10, '#4a2a10', 0.45); hatch(tb.path, tb.bb, { gap: 8, a: 0.1, col: '#6a4a24', ang: 0.5, key: 35782, w: 1 });
    const n = 5, m = 10; for (let r = 0; r < n; r++) for (let c = 0; c < m; c++) { const idx = r * m + c; if (idx / (n * m) > k) break; const q = rng(35790 + idx), x = -84 + c * 18, y = -128 + r * 24; const th = q() > 0.5 ? 1 : 0; poly([[x, y], [x + 12, y - 2], [x + 4, y + 8]], { wash: '#6a4a24', washA: 1, w: 1.2, col: '#3a2410' }); if (th) pencil([[x + 8, y + 2], [x + 16, y + 12]], { w: 2.4, col: '#3a2410', pass2: false }); }
    pop();
  }
  function front(t) {                                                     // передний план: камыш, корзина стручков кунжута, кувшин, пыль на закате
    for (let i = 0; i < 12; i++) { const q = rng(35800 + i), x = -80 + i * 100 + q() * 40; push(x, 1960, 1.4); pencil(spline([[0, 0], [Math.sin(t * 1.6 + i) * 14, -240], [Math.sin(t * 1.6 + i) * 30, -520 - q() * 120]], false, 8), { w: 6, col: '#6a8a2a', pass2: false }); if (i % 3 === 0) ell(Math.sin(t * 1.6 + i) * 30, -530, 14, 40, { wash: '#8a5a2a', washA: 1, w: 2, col: '#3a1a08' }); pop(); }
    push(-20, 1830, 1.3); const bk = blob([[-110, 0], [-130, -90], [130, -90], [110, 0]], { wash: '#b88a4a', washA: 1, w: 3, col: '#4a2a08', key: 35810 }); shadeG(bk.path, 130, -90, -110, 0, '#4a2a08', 0.5); for (let i = 0; i < 6; i++) pencil([[-100 + i * 40, 0], [-110 + i * 44, -90]], { w: 2, col: '#6a4a18', a: 0.6, pass2: false }); pop();
    sesamePod(70, 1760, 0.9, 0.5, { key: 35820 }); sesamePod(150, 1780, 0.8, -0.3, { key: 35830 }); sesamePod(-10, 1730, 0.8, 0.9, { key: 35840 });
  }
  WORLD.tahini = (t, u, cat) => {
    lay(18, () => { back(t); });
    lay(3.6, () => { mid(t); });
    lay(1.5, () => { rect(-300, 1540, 1900, 700, { wash: '#b8884a', washA: 1, w: 3, col: '#2a1a0a', key: 35850 }); for (let i = 0; i < 60; i++) { const q = rng(35851 + i); ell(-200 + q() * 1500, 1580 + q() * 420, 6 + q() * 10, 3 + q() * 4, { wash: '#8a5a24', washA: 0.5, line: false }); } lightPool(640, 1560, 600, 110, 'rgba(255,160,60,1)', 0.32); mill(t); tablet(t); });
    lay(1, () => { cat(); castShadow(900, 1690, 250, 110, 0.4, 0.24); });
    lay(0.65, () => { front(t); motes(16, [0, 200, 1100, 1500], '#ffd890', t, 35860, { sp: 2, sz: 3, a: 0.3, wob: 10 }); moodDark(560, 1000, 560, 1500, '#1a0a14', 0.38); });
  };
  DIR.tahini = {
    outfit: 'sumerA', light: { side: 1, rim: '#ff9a50' }, grade: ['#ff9a58', 0.07],
    act: () => [[S0.tahini, 'awe'], [EV.th_tah, 'talk'], [EV.th_ses, 'smug'], [EV.th_cun, 'proud'], [EV.th_4000, 'shock'], [EV.th_ago, 'grin']],
    pose: (t, u, b) => { const wr = t > EV.th_cun && t < EV.th_4000, ta = t > EV.th_ago; return Object.assign(b, { x: 900, y: 1690, s: 1.16, flip: true, look: [-0.4, 0.3], hand: wr ? [170 + Math.sin(t * 12) * 20, -190] : ta ? [178, -135] : [150, -260], handF: [-100, -230], tailUp: ta }); },
    afterCat: (t, u, P) => { if (t > EV.th_cun && t < EV.th_4000) { const hx = P.x - 170 * P.s, hy = P.y - 190 * P.s; pencil([[hx, hy - 80], [hx + 6, hy + 14]], { w: 6, col: '#6a4a1a', pass2: false }); ell(hx + 6, hy + 18, 5, 5, { wash: '#4a2a08', washA: 1, line: false }); } },
    hud: t => infoPlate(t, EV.th_4000 - 0.1, S1.tahini - 0.05, { kind: 'num', title: 'КЛИНОПИСЬ', big: '4000 ЛЕТ', sub: 'кунжут в записях Междуречья', y: 560 }),
    cam: () => [[S0.tahini, 640, 1110, 0.22], [EV.th_tah, 640, 1130, 0.24], [EV.th_cun, 690, 1100, 0.26], [EV.th_4000, 690, 1100, 0.26], [S1.tahini, 680, 1100, 0.27]]
  };
  // переход: кремовая полоса тахини с семенами проходит по диагонали слева направо, за ней — новая сцена
  TRANS_IN.tahini = { a: 0.2, b: 0.55, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), fx0 = -700 + e * 2500; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(-100, -100); ctx.lineTo(fx0 + 500, -100); for (let i = 0; i <= 20; i++) ctx.lineTo(fx0 + 500 - 700 * (i / 20) + Math.sin(i * 1.3 + t * 5) * 30, -100 + i * 110); ctx.lineTo(-100, 2100); ctx.closePath(); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.strokeStyle = DC.tah; ctx.lineWidth = 120; ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = fx0 + 500 - 700 * (i / 20) + Math.sin(i * 1.3 + t * 5) * 30 + 40, y = -100 + i * 110; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      ctx.strokeStyle = DC.tahL; ctx.lineWidth = 14; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = fx0 + 500 - 700 * (i / 20) + Math.sin(i * 1.3 + t * 5) * 30 + 10, y = -100 + i * 110; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      for (let i = 0; i < 40; i++) { const q = rng(35870 + i), yy = q() * 2000, xx = fx0 + 500 - 700 * (yy / 2200) + (q() - 0.5) * 140 + 40; ctx.fillStyle = '#f4ecd0'; ctx.beginPath(); ctx.ellipse(xx, yy, 7, 4, q() * 3, 0, 6.28); ctx.fill(); } });
  } };
})();
