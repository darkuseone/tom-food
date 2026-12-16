/* 041 — `chamber`: «1982-й: рецепт сдают на хранение — к золотой лапше. Там томат… и молоко!»
   Готический зал Торговой палаты Болоньи (Палаццо делла Мерканция), 1982: кирпичные стрельчатые арки, деревянный кессонный
   потолок, витраж справа — главный свет (лучи наискосок через пыль). Академик в сером костюме приносит папку, нотариус стучит
   на машинке, оператор RAI снимает плечевой камерой. Посередине — витрина на мраморном постаменте: золотая тальятелле на бархате.
   Том — служащий палаты: на «сдают» бьёт штампом DEPOSITATO, на «хранение» рецепт улетает в витрину к золотой ленте,
   на «золотой» витрина вспыхивает; на «томат…» на стол шлёпается томат, на «молоко!» выпрыгивает бутылка — Том хватает её.
   Переход В сцену: дверь сейфа захлопывается, штурвал крутится, дверь распахивается уже в зал палаты. */
(() => {
  EV.ch_y = wtw('s8', '1982-й:');
  EV.ch_dep = wtw('s8', 'сдают');
  EV.ch_keep = wtw('s8', 'хранение');
  EV.ch_gold = wtw('s8', 'золотой');
  EV.ch_tom = wtw('s8', 'томат…');
  EV.ch_milk = wtw('s8', 'молоко!');
  SHAKES.push([EV.ch_dep + 0.12, 0.14, 5], [EV.ch_milk + 0.05, 0.16, 6]);
  KEYW.push('хранение', 'молоко!');

  const sun = t => 0.9 + 0.06 * Math.sin(t * 0.9) + 0.04 * Math.sin(t * 2.3);
  const fly = t => clamp((t - EV.ch_keep - 0.05) / 0.7);                         // полёт рецепта со стола в витрину
  function hall(t) {                                                // зал: кирпич, стрельчатые арки, кессонный потолок, витраж, герб, архив
    vgrad(-600, 1800, ['#2a1a14', '#4a3022', '#3a2418']);
    const wl = rect(-600, 120, 2300, 1500, { wash: '#8a4a30', washA: 1, w: 2, col: '#2a1008', key: 45000 }); hatch(wl.path, wl.bb, { gap: 14, a: 0.1, col: '#3a1408', ang: 0.15, key: 45001, w: 1 });
    for (let r = 0; r < 26; r++) for (let c = 0; c < 22; c++) { const rr = rng(45010 + r * 30 + c); if (rr() < 0.55) continue; rect(-560 + c * 104 + (r % 2) * 52, 130 + r * 56, 98, 50, { wash: rr() < 0.5 ? '#9a5638' : '#7a3e26', washA: 0.55, line: false }); }   // кирпичи
    for (let i = 0; i < 7; i++) { const y = -60 + i * 26; rect(-600, y, 2300, 22, { wash: i % 2 ? '#5a3418' : '#6a4020', washA: 1, w: 1.4, col: '#1a0a04' }); }   // балки потолка
    for (let c = 0; c < 9; c++) { const x = -420 + c * 200; rect(x, 120, 180, 110, { wash: '#4a2a12', washA: 1, w: 2, col: '#1a0a04' }); rect(x + 18, 136, 144, 78, { wash: '#6a3e1c', washA: 1, w: 1.4, col: '#2a1408' }); ell(x + 90, 175, 22, 14, { wash: '#c89a3a', washA: 0.7, w: 1, col: '#5a3a10' }); }   // кессоны с розетками
    for (const ax of [-200, 300]) { const A = new Path2D(); A.moveTo(ax - 170, 1350); A.lineTo(ax - 170, 640); A.quadraticCurveTo(ax - 170, 330, ax, 270); A.quadraticCurveTo(ax + 170, 330, ax + 170, 640); A.lineTo(ax + 170, 1350); A.closePath();
      ctx.save(); ctx.fillStyle = '#3a2014'; ctx.fill(A); ctx.restore(); pencil([[ax - 170, 1350], [ax - 170, 640], [ax - 140, 420], [ax, 270], [ax + 140, 420], [ax + 170, 640], [ax + 170, 1350]], { w: 14, col: '#d8c8a8', pass2: false });   // арка, мраморный кант
      for (let k = 0; k < 5; k++) pencil([[ax - 150, 700 + k * 120], [ax + 150, 700 + k * 120]], { w: 8, col: '#2a1408', pass2: false }); }   // стеллажи архива в нишах
    for (const ax of [-200, 300]) for (let s = 0; s < 5; s++) { const r = rng(45040 + ax + s); let x = ax - 146; while (x < ax + 140) { const w = 24 + r() * 26, h = 70 + r() * 36; rect(x, 692 + s * 120 - h, w, h, { wash: ['#6a1a1a', '#2a3a5a', '#4a5a2a', '#8a6a2a', '#dcd0b0'][Math.floor(r() * 5)], washA: 1, w: 1, col: '#1a0a04' }); if (r() < 0.5) rect(x + 4, 692 + s * 120 - h + 14, w - 8, 12, { wash: '#f0e8d0', washA: 0.9, line: false }); x += w + 3; } }   // папки и гроссбухи
    const S = sun(t), W = new Path2D(); W.moveTo(770, 1000); W.lineTo(770, 520); W.quadraticCurveTo(770, 330, 890, 270); W.quadraticCurveTo(1010, 330, 1010, 520); W.lineTo(1010, 1000); W.closePath();   // витраж — главный свет
    ctx.save(); ctx.clip(W); vgrad(260, 1000, ['#fff4d0', '#ffd890', '#e8a860']); const cols = ['#c8241e', '#2a5ab0', '#e8b840', '#3a8a3a'];
    for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) rect(774 + c * 60, 300 + r * 80, 56, 76, { wash: cols[(r + c) % 4], washA: 0.38, w: 3, col: '#2a1a10' });
    ell(890, 420, 70, 70, { wash: '#fff8e0', washA: 0.85, w: 4, col: '#2a1a10' }); for (let k = 0; k < 8; k++) { const a = k * 0.785; pencil([[890, 420], [890 + Math.cos(a) * 70, 420 + Math.sin(a) * 70]], { w: 3, col: '#2a1a10', pass2: false }); }   // роза
    ctx.restore(); pencil([[770, 1000], [770, 520], [800, 380], [890, 270], [980, 380], [1010, 520], [1010, 1000], [770, 1000]], { w: 12, col: '#d8c8a8', pass2: false });
    glow(890, 560, 420, 'rgba(255,232,170,1)', 0.45 * S);
    push(600, 250, 0.9); pencil([[-90, -10], [90, -10]], { w: 6, col: '#3a2410', pass2: false }); const bn = poly([[-80, -10], [80, -10], [80, 250], [0, 300], [-80, 250]], { wash: '#f4eedc', washA: 1, w: 2.4, col: '#3a2410', key: 45060 });
    shadeG(bn.path, 80, 0, -80, 0, '#a89878', 0.3); poly([[-60, 20], [0, 20], [0, 120], [-60, 120]], { wash: '#c8241e', washA: 1, w: 1.4, col: '#5a0a0a' }); rect(4, 20, 56, 100, { wash: '#f4eedc', washA: 1, w: 1.4, col: '#5a0a0a' }); pencil([[32, 26], [32, 114]], { w: 12, col: '#c8241e', pass2: false }); pencil([[8, 70], [56, 70]], { w: 12, col: '#c8241e', pass2: false });
    rect(-62, 136, 124, 30, { wash: '#2a4ab0', washA: 1, w: 1.4, col: '#0a1a4a' }); txt('LIBERTAS', 0, 158, fitSize('LIBERTAS', 20, 'Osw', 110), { font: 'Osw', col: '#e8c860', align: 'center' }); hudBox('ch_lib', -62, 136, 62, 166);
    for (let i = 0; i < 4; i++) ell(-40 + i * 26, 200, 6, 6, { wash: '#e8b840', washA: 1, w: 1, col: '#6a4a10' }); pop();   // знамя Болоньи: крест и LIBERTAS
    for (const px of [80, 520]) { const cl = rect(px, 300, 60, 1300, { wash: '#d8ccb0', washA: 1, w: 2, col: '#4a3a20', key: 45070 + px }); shadeG(cl.path, px + 60, 0, px, 0, '#8a7a5a', 0.45); rect(px - 16, 280, 92, 40, { wash: '#e8dcc0', washA: 1, w: 2, col: '#4a3a20' }); for (let k = 0; k < 4; k++) pencil([[px + 10 + k * 13, 330], [px + 10 + k * 13, 1580]], { w: 1.4, col: '#a89878', a: 0.6, pass2: false }); }   // колонны с каннелюрами
  }
  function people(t) {                                              // академик с папкой, нотариус за машинкой, оператор RAI
    const shk = t > EV.ch_milk ? 'shock' : t > EV.ch_gold ? 'smile' : 'calm';
    human(300, 1300, 1.25, t, { body: '#5a5a62', legs: '#2a2a32', hair: '#8a8a8a', face: shk, armL: 'hold', armR: t < EV.ch_dep ? 'hold' : 'hips', seed: 45100 });   // академик
    push(300, 1300 - 284 * 1.25, 1.25); for (const sg of [-1, 1]) ell(sg * 17, -2, 11, 9, { wash: 'rgba(200,220,240,0.3)', washA: 0.3, w: 2, col: '#1a1a1a' }); pencil([[-6, -2], [6, -2]], { w: 2, col: '#1a1a1a', pass2: false }); pop();   // очки
    push(300, 1300, 1.25); poly([[-5, -226], [5, -226], [8, -160], [0, -150], [-8, -160]], { wash: '#b8241e', washA: 1, w: 1, col: '#5a0a0a' }); pop();   // галстук
    if (t < EV.ch_dep) { push(300 + 38 * 1.25, 1300 - 132 * 1.25, 1, 0.1); rect(-40, -30, 80, 56, { wash: '#2a5a8a', washA: 1, w: 2, col: '#0a1a3a' }); rect(-30, -20, 60, 10, { wash: '#f0e8d0', washA: 1, line: false }); pop(); }   // синяя папка
    const ty = Math.sin(t * 22) > 0 ? 1 : 0;
    human(640, 1330, 1.1, t, { body: '#7a3a5a', legs: '#2a2a3a', hair: '#2a1a10', face: t > EV.ch_milk ? 'shock' : 'calm', armL: 'hold', armR: 'hold', seed: 45110 });   // нотариус
    push(640, 1330 - 284 * 1.1, 1.1); ell(0, -40, 50, 30, { wash: '#2a1a10', washA: 1, line: false }); for (let k = 0; k < 3; k++) ell(-30 + k * 30, -50, 18, 16, { wash: '#3a2a18', washA: 1, w: 1, col: '#1a0a04' }); pop();   // пышная причёска 80-х
    const dk = rect(520, 1180, 260, 160, { wash: '#4a2a14', washA: 1, w: 2.4, col: '#1a0a04', key: 45115 }); hatch(dk.path, dk.bb, { gap: 9, a: 0.18, col: '#2a1408', ang: 0.05, key: 45116, w: 1 });
    push(640, 1180, 1); const tw = poly([[-70, 0], [70, 0], [56, -40], [-56, -40]], { wash: '#2a2a2e', washA: 1, w: 2, col: '#0a0a0a', key: 45117 }); metalG(tw.path, 0, -30, 70, '#6a6a72', '#2a2a2e', '#0a0a0a', 0.5);
    for (let k = 0; k < 9; k++) ell(-48 + k * 12, -12 - ty * (k % 3 === 0 ? 3 : 0), 4, 4, { wash: '#d8d8d0', washA: 1, w: 0.8, col: '#2a2a2a' }); rect(-40, -92, 80, 54, { wash: '#fbf8f0', washA: 1, w: 1.4, col: '#6a6050' }); for (let k = 0; k < 3; k++) pencil([[-30, -80 + k * 12], [20 - k * 10, -80 + k * 12]], { w: 1.2, col: '#3a3a3a', a: 0.6, pass2: false }); pop();   // пишущая машинка
    human(1010, 1320, 1.2, t, { body: '#2a3a4a', legs: '#1a2a3a', hair: '#3a2a1a', face: t > EV.ch_milk ? 'grin' : 'calm', armL: 'up', armR: 'hold', seed: 45120, flip: -1 });   // оператор RAI
    push(1010 - 30, 1320 - 300 * 1.2, 1); const cm = rect(-110, -40, 150, 70, { wash: '#3a3a40', washA: 1, w: 2, col: '#0a0a0a', key: 45121 }); metalG(cm.path, -40, -20, 90, '#7a7a82', '#3a3a40', '#0a0a0a', 0.5); rect(-160, -26, 50, 42, { wash: '#1a1a1e', washA: 1, w: 2, col: '#0a0a0a' }); ell(-162, -5, 16, 18, { wash: '#4a6a9a', washA: 0.8, w: 2, col: '#0a0a0a' });
    rect(-60, -30, 54, 18, { wash: '#f4f4f0', washA: 1, w: 1, col: '#2a2a2a' }); txt('RAI', -33, -15, 15, { font: 'Osw', col: '#1a3a8a', align: 'center' }); ell(20, -48, 7, 7, { wash: '#ff2a1a', washA: 0.6 + 0.4 * (Math.sin(t * 6) > 0), line: false }); pop();
    glow(1010 - 30 + 20, 1320 - 360 - 48, 40, 'rgba(255,60,40,1)', 0.35);   // огонёк «запись» — сам источник
  }
  function floorC(t) {                                              // пол зала: красно-белая мраморная шахматка
    const fl = rect(-700, 1450, 2500, 1200, { wash: '#d8ccb4', washA: 1, w: 2, col: '#3a2a1a', key: 45125 }); shadeG(fl.path, 0, 1450, 0, 2100, '#5a4030', 0.5);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 26; c++) if ((r + c) % 2) { const y0 = 1450 + r * 70, x0 = -700 + c * 100 - r * 12; poly([[x0, y0], [x0 + 100, y0], [x0 + 88, y0 + 70], [x0 - 12, y0 + 70]], { wash: '#8a2a1e', washA: 0.85, w: 1, col: '#3a1008' }); }
    lightPool(700, 1600, 520, 120, 'rgba(255,226,160,1)', 0.25);
  }
  function vitrine(t) {                                             // витрина на мраморном постаменте: золотая тальятелле на бархате, рецепт ложится рядом
    const gl = sm(clamp((t - EV.ch_gold + 0.1) / 0.4)) * (0.6 + 0.4 * clamp((EV.ch_tom - t) / 0.6));
    const pd = rect(370, 1170, 200, 360, { wash: '#e8e0d0', washA: 1, w: 2.4, col: '#5a4a3a', key: 45130 }); shadeG(pd.path, 570, 0, 370, 0, '#a89880', 0.45); for (let k = 0; k < 4; k++) pencil(spline([[380 + k * 46, 1180], [400 + k * 40, 1300], [384 + k * 46, 1520]], false, 6), { w: 1.4, col: '#a89878', a: 0.55, pass2: false });   // мрамор с прожилками
    rect(350, 1150, 240, 26, { wash: '#f0e8d8', washA: 1, w: 2, col: '#5a4a3a' });
    const vb = rect(354, 920, 232, 230, { wash: '#3a0610', washA: 1, w: 2.4, col: '#2a0408', key: 45132 }); hatch(vb.path, vb.bb, { gap: 6, a: 0.16, col: '#2a0408', ang: 0.9, key: 45133, w: 1 }); ell(470, 1100, 100, 28, { wash: '#7a1420', washA: 1, w: 1.6, col: '#3a0408' });   // бархат
    const pts = []; for (let k = 0; k < 26; k++) { const a = k * 0.55, r = 70 - k * 2.2; pts.push([470 + Math.cos(a) * r, 1060 + Math.sin(a) * r * 0.42 - k * 1.6]); } goldTag(pts, 14, t, { key: 45134 });   // золотая лента-спираль
    const fk = fly(t); if (fk >= 1) { push(536, 1080, 0.5 + 0.5 * popK(t, EV.ch_keep + 0.75, 0.3), 0.18); rect(-34, -46, 68, 92, { wash: '#fbf6e6', washA: 1, w: 1.6, col: '#6a5a40' }); for (let k = 0; k < 4; k++) pencil([[-24, -28 + k * 14], [24, -28 + k * 14]], { w: 1.2, col: '#3a3a3a', a: 0.5, pass2: false }); ell(14, 30, 13, 13, { wash: '#b8241e', washA: 1, w: 1, col: '#5a0a0a' }); pop(); }   // рецепт в витрине
    if (gl > 0) { rays(470, 1050, -1.57, 1.5, 700, 'rgba(255,220,120,1)', 0.32 * gl, 10, t); glow(470, 1050, 300, 'rgba(255,214,110,1)', 0.7 * gl); }   // вспышка на «золотой»
    ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#d8ecff'; ctx.fillRect(354, 920, 232, 230); ctx.restore();   // стекло
    pencil([[350, 916], [590, 916], [590, 1150], [350, 1150], [350, 916]], { w: 6, col: '#b8903a', pass2: false }); pencil([[380, 930], [420, 1130]], { w: 6, col: '#ffffff', a: 0.4, pass2: false }); pencil([[540, 930], [556, 1010]], { w: 3, col: '#ffffff', a: 0.5, pass2: false });
    rect(394, 1210, 152, 44, { wash: '#c8a040', washA: 1, w: 1.6, col: '#5a3a08' }); txt("TAGLIATELLA D'ORO", 470, 1230, fitSize("TAGLIATELLA D'ORO", 15, 'Osw', 138), { font: 'Osw', col: '#2a1a04', align: 'center' }); txt('1972 · 8 mm', 470, 1248, 13, { font: 'Osw', col: '#2a1a04', align: 'center' }); hudBox('ch_plq', 394, 1210, 546, 1254);
    for (const sx of [300, 640]) { pencil([[sx, 1530], [sx, 1250]], { w: 8, col: '#b8903a', pass2: false }); ell(sx, 1244, 12, 12, { wash: '#e8c060', washA: 1, w: 1.4, col: '#6a4a10' }); } pencil(spline([[300, 1262], [470, 1320], [640, 1262]], false, 8), { w: 10, col: '#8a0a14', pass2: false });   // латунные столбики с бархатным канатом
  }
  function desk(t) {                                                // стол палаты: зелёное сукно, гроссбух, лампа, телефон, рецепт со штампом; томат и молоко
    const top = poly([[90, 1330], [800, 1330], [830, 1380], [60, 1380]], { wash: '#2a5a3a', washA: 1, w: 2.4, col: '#0a1a0a', key: 45140 }); hatch(top.path, top.bb, { gap: 7, a: 0.14, col: '#0a2a0a', ang: 0.02, key: 45141, w: 1 });
    const fr = rect(60, 1380, 770, 230, { wash: '#5a3418', washA: 1, w: 2.4, col: '#1a0a04', key: 45142 }); hatch(fr.path, fr.bb, { gap: 10, a: 0.2, col: '#2a1408', ang: 1.52, key: 45143, w: 1.2 }); for (let k = 0; k < 3; k++) { rect(100 + k * 250, 1410, 210, 160, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#2a1408' }); ell(205 + k * 250, 1490, 9, 9, { wash: '#c8a040', washA: 1, w: 1, col: '#5a3a08' }); }
    push(170, 1340, 1); const lb = ell(0, 0, 50, 14, { wash: '#2a2a2a', washA: 1, w: 1.6, col: '#0a0a0a' }); pencil([[0, 0], [0, -110]], { w: 6, col: '#b8903a', pass2: false }); const sh = poly([[-70, -110], [70, -110], [50, -150], [-50, -150]], { wash: '#2a6a3a', washA: 1, w: 2, col: '#0a2a0a', key: 45145 }); shadeG(sh.path, 0, -150, 0, -110, '#5aaa6a', 0.4); pop();   // банкирская лампа
    lightPool(170, 1350, 150, 30, 'rgba(255,236,180,1)', 0.35);
    push(270, 1342, 1); const lg = rect(-60, -22, 120, 22, { wash: '#6a1a1a', washA: 1, w: 1.6, col: '#2a0a0a' }); for (let k = 0; k < 4; k++) pencil([[-56, -18 + k * 5], [56, -18 + k * 5]], { w: 1, col: '#f0e8d0', a: 0.7, pass2: false }); pop();   // гроссбух
    push(760, 1344, 1); const ph = poly([[-40, 0], [40, 0], [30, -34], [-30, -34]], { wash: '#d8ccb0', washA: 1, w: 1.6, col: '#5a4a30' }); ell(0, -20, 16, 10, { wash: '#f0e8d8', washA: 1, w: 1, col: '#5a4a30' }); for (let k = 0; k < 8; k++) ell(Math.cos(k * 0.78) * 10, -20 + Math.sin(k * 0.78) * 6, 2, 2, { wash: '#3a3a3a', washA: 1, line: false }); blob([[-44, -36], [-30, -50], [30, -50], [44, -36], [30, -40], [-30, -40]], { wash: '#d8ccb0', washA: 1, w: 1.6, col: '#5a4a30' }); pop();   // дисковый телефон
    push(420, 1344, 1); ell(0, -6, 26, 8, { wash: '#1a1a1a', washA: 1, w: 1, col: '#0a0a0a' }); rect(-22, -14, 44, 8, { wash: '#4a2a4a', washA: 1, line: false }); pop();   // штемпельная подушка
    const fk = fly(t), dx = lerp(600, 483, sm(fk)), dy = lerp(1336, 1110, sm(fk)) - Math.sin(fk * 3.14) * 160, ds = lerp(1, 0.6, fk);   // рецепт: лежит → летит в витрину
    if (fk < 1) { push(dx, dy, ds, -0.04 + fk * 0.5); const dc = rect(-64, -48, 128, 96, { wash: '#fbf6e6', washA: 1, w: 1.8, col: '#6a5a40', key: 45150 }); shadeG(dc.path, 64, 0, -64, 0, '#d8ccb0', 0.3);
      txt('RAGÙ', 0, -26, fitSize('RAGÙ', 20, 'Osw', 110), { font: 'Osw', col: '#6a1a14', align: 'center' }); txt('ALLA BOLOGNESE', 0, -8, fitSize('ALLA BOLOGNESE', 13, 'Osw', 110), { font: 'Osw', col: '#2a2420', align: 'center' }); txt('17·10·1982', 0, 8, 12, { font: 'Osw', col: '#5a4a30', align: 'center' });
      for (let k = 0; k < 2; k++) pencil([[-50, 20 + k * 10], [40, 20 + k * 10]], { w: 1.2, col: '#3a3a3a', a: 0.45, pass2: false }); if (fk < 0.05) hudBox('ch_doc', -64, -48, 64, 48);
      if (t > EV.ch_dep + 0.12) { const sk = popK(t, EV.ch_dep + 0.12, 0.2); push(18, 30, sk, -0.25); rect(-46, -12, 92, 24, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#b8241e' }); txt('DEPOSITATO', 0, 6, fitSize('DEPOSITATO', 15, 'Osw', 84), { font: 'Osw', col: '#b8241e', align: 'center' }); pop(); }
      pop(); }
    if (t > EV.ch_tom - 0.05) { const k = clamp((t - EV.ch_tom + 0.05) / 0.3), y = lerp(900, 1318, k * k), b = t > EV.ch_tom + 0.25 ? Math.abs(Math.sin((t - EV.ch_tom - 0.25) * 12)) * 30 * Math.max(0, 1 - (t - EV.ch_tom - 0.25) * 2.5) : 0;
      tomatoF(560, y - b, 34, 45160); if (k >= 1 && b < 4) for (let i = 0; i < 5; i++) { const a = -2.6 + i * 0.5, q = clamp((t - EV.ch_tom - 0.25) / 0.3); ell(560 + Math.cos(a) * (40 + 40 * q), 1326 + Math.sin(a) * 18 * q, 4, 3, { wash: '#c8241e', washA: 0.8 * (1 - q * 0.5), line: false }); } }   // томат шлёпается на сукно
  }
  function front(t) {                                               // передний план: фикус, пепельница с дымком, край канцелярского шкафа
    const r = rng(45180); for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.32 + Math.sin(t * 1.2 + i) * 0.03, L = 170 + r() * 90; const bx = 300, by = 1830; blob([[bx, by], [bx + Math.cos(a) * L * 0.5 - 30, by + Math.sin(a) * L * 0.5], [bx + Math.cos(a) * L, by + Math.sin(a) * L], [bx + Math.cos(a) * L * 0.5 + 30, by + Math.sin(a) * L * 0.5]], { wash: i % 2 ? '#2a5a2a' : '#3a7a34', washA: 1, w: 1.6, col: '#0a2a0a', key: 45181 + i }); }   // фикус
    const pt = poly([[220, 1830], [400, 1830], [380, 1700], [240, 1700]], { wash: '#b8582a', washA: 1, w: 2.2, col: '#4a1a08', key: 45195 }); shadeG(pt.path, 400, 0, 220, 0, '#6a2a10', 0.4);
    push(480, 1660, 1); ell(0, 0, 54, 16, { wash: '#c8d0d8', washA: 0.8, w: 2, col: '#4a5a6a' }); ell(0, -4, 40, 10, { wash: '#6a6a6a', washA: 0.8, line: false }); pencil([[10, -6], [60, -14]], { w: 6, col: '#f4f0e8', pass2: false }); ell(62, -14, 4, 4, { wash: '#ff6a2a', washA: 0.9, line: false }); pop();
    for (let i = 0; i < 3; i++) { const q = (t * 0.4 + i / 3) % 1; pencil(spline([[542, 1644], [542 + Math.sin(t * 2 + i) * 14, 1644 - q * 60], [546 + Math.sin(t * 1.4 + i) * 20, 1644 - q * 130]], false, 6), { w: 3, col: '#d8d8e0', a: 0.28 * (1 - q), pass2: false }); }   // дымок сигареты
  }
  WORLD.chamber = (t, u, cat) => {
    lay(14, () => { hall(t); haze('#3a2418', 0.12); });
    lay(4, () => { people(t); });
    lay(2, () => { floorC(t); vitrine(t); });
    lay(1.4, () => { desk(t); });
    lay(1, () => { lightPool(700, 1660, 360, 90, 'rgba(255,230,170,1)', 0.22); cat(); castShadow(800, 1690, 220, 150, -0.7, 0.26); });
    lay(0.72, () => { front(t); });
    scr(() => { const S = sun(t); shaft(860, 300, 300, 1500, 0.42, 'rgba(255,226,160,1)', 0.13 * S); shaft(760, 360, 180, 1300, 0.52, 'rgba(255,214,140,1)', 0.08 * S); }); motes(18, [250, 350, 900, 1450], '#fff0c8', t, 45200, { sp: 0.4, sz: 2.4, a: 0.5, wob: 24 });
    moodDark(600, 1050, 480, 1250, '#120804', 0.5);
  };
  DIR.chamber = {
    outfit: 'clerkT', light: { side: 1, rim: '#ffe4b0' }, grade: ['#ffb060', 0.06],
    act: () => [[S0.chamber, 'talk'], [EV.ch_dep - 0.2, 'smug'], [EV.ch_keep, 'proud'], [EV.ch_gold, 'awe'], [EV.ch_tom, 'suspicious'], [EV.ch_milk, 'shock'], [EV.ch_milk + 0.55, 'laugh']],
    pose: (t, u, b) => { const st = t - EV.ch_dep, up = st > -0.4 && st < 0.05, hit = st >= 0.05 && st < 0.4, milk = t > EV.ch_milk;
      return Object.assign(b, { x: 780, y: 1650, s: 1.15, flip: true, look: milk ? [-0.3, -0.5] : t > EV.ch_gold - 0.1 && t < EV.ch_tom ? [-0.9, -0.2] : t > EV.ch_tom ? [-0.6, 0.4] : up || hit ? [-0.5, 0.6] : [-0.4, 0.1],
        hand: milk ? [130, -360] : up ? [150, -330] : hit ? [160, -250] : t < EV.ch_keep + 0.3 ? [110, -240] : [100, -230], handF: t > EV.ch_milk ? [-150, -320] : [-100, -170],
        prop: milk ? 'milkP' : t < EV.ch_tom - 0.2 ? 'stampBoP' : null, propAng: hit ? 0 : 0.15, tailUp: milk && t < EV.ch_milk + 0.6, squash: t > EV.ch_milk && t < EV.ch_milk + 0.2 ? 0.05 : 0 }); },
    afterCat: (t, u, P) => {
      if (t > EV.ch_milk && t < EV.ch_milk + 0.7) { const q = clamp((t - EV.ch_milk) / 0.7), hx = P.x - 130 * P.s, hy = P.y - 360 * P.s - 140; for (let i = 0; i < 7; i++) { const a = -2.9 + i * 0.4; ell(hx + Math.cos(a) * 90 * q, hy + Math.sin(a) * 70 * q + 120 * q * q, 7 * (1 - q * 0.5), 9 * (1 - q * 0.5), { wash: '#fbfbf6', washA: 0.9 * (1 - q), w: 1, col: '#b8c4d0' }); } }   // всплеск молока
      if (t > EV.ch_dep + 0.05 && t < EV.ch_dep + 0.45) { const q = clamp((t - EV.ch_dep - 0.05) / 0.4), hx = P.x - 160 * P.s, hy = P.y - 250 * P.s + 30; for (let i = 0; i < 6; i++) { const a = -3.1 + i * 0.6; pencil([[hx + Math.cos(a) * 40 * (0.6 + q), hy + Math.sin(a) * 16], [hx + Math.cos(a) * 70 * (0.6 + q), hy + Math.sin(a) * 28]], { w: 3, col: '#fff4d0', a: 1 - q, pass2: false }); } }   // удар штампа
    },
    hud: t => { infoPlate(t, EV.ch_keep - 0.05, EV.ch_tom - 0.25, { kind: 'list', title: 'В СЕЙФЕ ПАЛАТЫ', rows: [['тальятелле', '8 мм · 1972', '#e8b840'], ['рагу', 'рецепт · 1982', '#b8321e']] }); },
    cam: () => [[S0.chamber, 560, 1100, 0.22], [EV.ch_dep, 590, 1130, 0.28], [EV.ch_gold, 540, 1090, 0.3], [EV.ch_tom, 580, 1140, 0.32], [S1.chamber, 590, 1150, 0.34]]
  };
  TRANS_IN.chamber = { a: 0.08, b: 0.7, runA: 1, fx(k, t, A, B) {   // дверь сейфа: захлопывается (петля справа), штурвал крутится, распахивается (петля слева) — уже зал палаты
    const shut = k < 0.38, open = k > 0.62, sx = shut ? sm(k / 0.38) : open ? 1 - sm((k - 0.62) / 0.38) : 1, hx = open ? 0 : 1080, spin = sm(clamp((k - 0.3) / 0.4)) * 4.2;
    drawBuf(open ? B : A, 1, 540, 960);
    scr(() => { if (sx <= 0.01) return; ctx.save(); ctx.translate(hx, 0); ctx.scale(sx, 1); ctx.translate(-hx, 0);
      const d = rect(-10, -10, 1100, 1940, { wash: '#4a4e56', washA: 1, w: 6, col: '#0a0a0c', key: 45220 }); metalG(d.path, 380, 700, 1100, '#9aa0aa', '#4a4e56', '#16181c', 0.55);
      for (let i = 0; i < 2; i++) rect(40 + i * 30, 40 + i * 30, 1000 - i * 60, 1840 - i * 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#2a2c32' });
      for (let i = 0; i < 18; i++) { const a = i * 0.349; ell(540 + Math.cos(a) * 430, 960 + Math.sin(a) * 430, 16, 16, { wash: '#7a7e88', washA: 1, w: 2, col: '#1a1a1e' }); }   // заклёпки
      const bs = ell(540, 960, 330, 330, { wash: '#5a5e68', washA: 1, w: 5, col: '#0a0a0c', key: 45221 }); metalG(bs.path, 440, 860, 330, '#b0b6c0', '#5a5e68', '#1a1c20', 0.6);
      push(540, 960, 1, spin); for (let i = 0; i < 6; i++) { const a = i * 1.047; pencil([[0, 0], [Math.cos(a) * 250, Math.sin(a) * 250]], { w: 26, col: '#2a2c32', pass2: false }); ell(Math.cos(a) * 262, Math.sin(a) * 262, 26, 26, { wash: '#c8a040', washA: 1, w: 2, col: '#3a2a08' }); } ell(0, 0, 70, 70, { wash: '#8a8e98', washA: 1, w: 3, col: '#0a0a0c' }); pop();
      for (const y of [300, 1620]) { const h = rect(980, y - 70, 60, 140, { wash: '#3a3c42', washA: 1, w: 3, col: '#0a0a0c' }); metalG(h.path, 1000, y, 60, '#8a8e98', '#3a3c42', '#0a0a0c', 0.5); }   // петли
      rect(390, 1360, 300, 60, { wash: '#c8a040', washA: 1, w: 2, col: '#3a2a08' }); txt('CAMERA DI COMMERCIO', 540, 1388, fitSize('CAMERA DI COMMERCIO', 22, 'Osw', 280), { font: 'Osw', col: '#2a1a04', align: 'center' }); txt('BOLOGNA', 540, 1410, 16, { font: 'Osw', col: '#2a1a04', align: 'center' });
      ctx.fillStyle = 'rgba(0,0,0,' + (0.45 * (1 - sx)) + ')'; ctx.fillRect(-10, -10, 1100, 1940); ctx.restore(); });
  } };
})();
