/* 034 — `lassies`: «В Первую мировую девушки Армии спасения жарили пончики прямо у фронта.»
   Франция, 1917, сумерки: на горизонте вспышки артиллерии и осветительные ракеты, разбитый фермерский дом без крыши, голые деревья, колючая
   проволока; ближе — край окопа с мешками песка и дощатым настилом, палатка-кухня с керосиновой лампой. Две девушки Армии спасения в серых
   платьях и шляпках: одна раскатывает тесто бутылкой на ящике, другая жарит в котле на костре; солдаты в касках с кружками стоят в очереди.
   По словам: «Первую мировую» — далёкая вспышка; «девушки» — одна машет; «жарили» — масло шипит, пончик переворачивают; «пончики» —
   солдату протягивают пончик; «фронта» — ракета взлетает и освещает всё белым. Том (armyA) с горячим пончиком дует на него.
   Главный свет — костёр под котлом и лампа (тёплый), второй — ракета/вспышки (холодный). Переход В сцену: пузыри кипящего масла поднимаются
   снизу, растут и лопаются — в каждом уже новый кадр. */
(() => {
  EV.ls_war = wtw('s5', 'Первую');
  EV.ls_girls = wtw('s5', 'девушки');
  EV.ls_army = wtw('s5', 'Армии');
  EV.ls_fry = wtw('s5', 'жарили');
  EV.ls_dn = wtw('s5', 'пончики');
  EV.ls_front = wtw('s5', 'фронта.');
  SHAKES.push([EV.ls_war + 0.3, 0.2, 4], [EV.ls_front + 0.2, 0.15, 3]);
  KEYW.push('девушки', 'фронта.');
  const flare = t => t > EV.ls_front - 0.3 ? clamp((t - EV.ls_front + 0.3) / 0.5) : 0;

  function horizon(t) {                                                   // дальний план: сумеречное небо, вспышки, ракета, разбитый дом, голые деревья, проволока
    const fl = flare(t), bl = t > EV.ls_war && t < EV.ls_war + 0.6 ? 1 - (t - EV.ls_war) / 0.6 : 0;
    vgrad(-700, 1300, [lerpC('#1a1a2a', '#8a8aa8', fl * 0.6), lerpC('#3a2a3a', '#a89898', fl * 0.5), lerpC('#6a4a3a', '#c8a888', fl * 0.4)]);
    for (let i = 0; i < 5; i++) { const fx = -400 + i * 500, a = Math.max(bl * (i === 2 ? 1 : 0.4), Math.max(0, Math.sin(t * 1.7 + i * 2.1) - 0.9) * 8); if (a > 0) { glow(fx, 1000, 300, 'rgba(255,190,110,1)', 0.4 * a); ell(fx, 1000, 60 * a, 30 * a, { wash: '#ffe0a0', washA: a, line: false }); } }
    if (fl > 0) { const fy = 600 - fl * 500; ell(900, fy, 16, 16, { wash: '#ffffff', washA: 1, line: false }); glow(900, fy, 900, 'rgba(230,240,255,1)', 0.45 * fl); pencil([[900, fy], [880, 1100]], { w: 3, col: '#d8d8d8', a: 0.4, pass2: false }); }
    push(-100, 1000, 1); poly([[-260, 0], [-260, -260], [-120, -360], [-40, -300], [40, -340], [80, -220], [260, -200], [260, 0]], { wash: '#5a5048', washA: 1, w: 3, col: '#1a1410', key: 34901 }); for (let i = 0; i < 3; i++) rect(-200 + i * 150, -180, 60, 80, { wash: '#1a1410', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) pencil([[-120 + i * 50, -360 + i * 20], [-100 + i * 60, -420 + i * 10]], { w: 6, col: '#2a2018', pass2: false }); pop();
    for (let i = 0; i < 5; i++) { const tx = 400 + i * 260; pencil([[tx, 1000], [tx + 10, 640]], { w: 14, col: '#2a2018', pass2: false }); for (let k = 0; k < 3; k++) pencil([[tx + 6, 760 + k * 60], [tx + (k % 2 ? 80 : -70), 700 + k * 50]], { w: 5, col: '#2a2018', pass2: false }); }
    for (let i = 0; i < 12; i++) { const px = -600 + i * 220; pencil([[px, 1040], [px, 960]], { w: 6, col: '#2a2018', pass2: false }); pencil(spline([[px, 980], [px + 110, 1000], [px + 220, 980]], false, 6), { w: 2, col: '#4a4038', pass2: false }); for (let k = 0; k < 4; k++) pencil([[px + 30 + k * 50, 990], [px + 40 + k * 50, 980]], { w: 3, col: '#4a4038', pass2: false }); }
    for (let i = 0; i < 6; i++) { const q = (t * 0.15 + i / 6) % 1; ell(-200 + i * 300, 900 - q * 400, 120 + q * 100, 60 + q * 40, { wash: '#4a4048', washA: 0.25 * (1 - q), line: false }); }
  }
  function camp(t) {                                                      // средний план: палатка-кухня, лампа, мешки песка, девушка с бутылкой-скалкой, очередь солдат
    push(330, 1220, 1); const tn = poly([[-420, 0], [-320, -460], [320, -460], [420, 0]], { wash: '#8a7a5a', washA: 1, w: 3, col: '#3a3020', key: 34910 }); poly([[-320, -460], [0, -620], [320, -460]], { wash: '#9a8a6a', washA: 1, w: 3, col: '#3a3020' }); hatch(tn.path, bbOf([[-420, -460], [420, 0]]), { gap: 12, a: 0.2, col: '#3a3020', ang: 1.2, key: 34912, w: 1.2 }); shadeG(tn.path, -420, 0, 420, 0, '#2a2010', 0.35);
    pencil([[0, -620], [0, 0]], { w: 8, col: '#4a3a20', pass2: false }); push(0, -380, 1, Math.sin(t * 1.5) * 0.08); pencil([[0, -40], [0, 0]], { w: 2, col: '#1a1a1a', pass2: false }); rect(-22, 0, 44, 60, { wash: '#ffd890', washA: 0.95, w: 2, col: '#3a2a10' }); glow(0, 30, 200, 'rgba(255,200,120,1)', 0.5); pop();
    rect(-260, -170, 220, 120, { wash: '#7a5a34', washA: 1, w: 2, col: '#2a1a08' }); ell(-150, -180, 90, 16, { wash: PD.raw, washA: 1, w: 1.6, col: PD.rawD }); const rl = Math.sin(t * 5) * 30; push(-150 + rl, -200, 1, 0.1); rect(-60, -12, 120, 24, { wash: '#3a6a3a', washA: 0.85, w: 2, col: '#1a2a1a' }); rect(60, -6, 30, 12, { wash: '#3a6a3a', washA: 0.85, w: 1.4 }); pop();
    human(-150, 0, 1.15, t, { body: '#5a5a62', legs: '#2a2a2a', hair: '#8a5a2a', face: t > EV.ls_girls ? 'grin' : 'smile', armL: 'hold', armR: t > EV.ls_girls && t < EV.ls_army + 0.2 ? 'wave' : 'hold', seed: 34911, long: 1, hat: 'hood', hatCol: '#2a2a32', trim: '#c81a1a' }); pop();
    for (let i = 0; i < 4; i++) { const sx = 760 + i * 120; human(sx, 1240 + (i % 2) * 10, 0.95, t, { body: '#6a6a4a', legs: '#4a4a3a', hair: '#3a2a1a', face: i === 0 && t > EV.ls_dn ? 'grin' : 'calm', armL: i === 0 && t > EV.ls_dn ? 'up' : 'hold', armR: 'hold', seed: 34920 + i, hat: 'helmet', hatCol: '#5a6048', flip: -1 }); }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const bx = -700 + i * 150 + (r % 2) * 75, by = 1340 - r * 56; const s = ell(bx, by, 76, 32, { wash: lerpC('#a89068', '#8a7a58', ((i + r) % 3) / 3), washA: 1, w: 2, col: '#3a3020', key: 34930 + r * 10 + i }); shadeG(s.path, bx, by - 32, bx, by + 32, '#3a3020', 0.4); pencil([[bx - 40, by], [bx + 40, by]], { w: 1.4, col: '#3a3020', a: 0.5, pass2: false }); }
  }
  function fire(t) {                                                      // главный план: котёл на костре, девушка у котла переворачивает пончик, протягивает солдату
    push(500, 1460, 1); human(-110, -10, 1.2, t, { body: '#5a5a62', legs: '#2a2a2a', hair: '#3a1a10', face: t > EV.ls_dn ? 'grin' : 'smile', armL: 'hold', armR: t > EV.ls_dn ? 'point' : 'hold', seed: 34952, long: 1, hat: 'hood', hatCol: '#2a2a32', trim: '#c81a1a' }); pencil([[-160, -200], [-60, -140]], { w: 6, col: '#6a5a4a', pass2: false }); ell(-56, -138, 18, 8, { wash: '#a8a8a8', washA: 1, w: 1.4 });fryPot(0, -80, 1.15, t, { n: 4, fire: 1, key: 34950 }); glow(0, -40, 260, 'rgba(255,150,60,1)', 0.45);
    if (t > EV.ls_fry) { for (let i = 0; i < 8; i++) { const q = ((t - EV.ls_fry) * 1.8 + i / 8) % 1; ell(-120 + ((i * 37) % 240), -160 - q * 80, 3, 3, { wash: '#fff4c0', washA: 1 - q, line: false }); } const fq = clamp((t - EV.ls_fry) / 0.6); push(40, -170 - Math.sin(fq * 3.14) * 120, 0.36, fq * 3.14); donut(0, 0, 1, t, { glaze: null, key: 34951 }); pop(); }
    for (let k = 0; k < 4; k++) { const q = (t * 0.5 + k / 4) % 1; ell(-40 + Math.sin(t + k) * 30, -200 - q * 260, 40 + q * 50, 26 + q * 30, { wash: '#d8d0c8', washA: 0.3 * (1 - q), line: false }); }
    
    if (t > EV.ls_dn) { const q = sm(clamp((t - EV.ls_dn) / 0.5)); push(-330 + q * 10, -280 - q * 30, 0.3); donut(0, 0, 1, t, { glaze: '#fff4e8', glazeD: '#c8b8a0', spr: 0, key: 34953 }); pop(); }
    for (let i = 0; i < 5; i++) { push(220 + i * 40, -10, 1); rect(-14, -40, 28, 40, { wash: '#a8a8a8', washA: 1, w: 1.6, col: '#3a3a3a' }); pop(); } pop();
  }
  function front(t) {                                                     // передний план: настил из досок, грязь с лужами, каска на ящике, ящик с маркировкой
    push(-160, 1960, 1.4); rect(-200, -200, 400, 200, { wash: '#7a5a34', washA: 1, w: 3, col: '#2a1a08', key: 34960 }); for (const y of [-140, -70]) pencil([[-200, y], [200, y]], { w: 3, col: '#3a2a10', pass2: false }); blob([[-110, -200], [-100, -260], [0, -290], [100, -260], [110, -200]], { wash: '#5a6048', washA: 1, w: 3, col: '#1a1a14' }); pop();
    for (let i = 0; i < 4; i++) ell(200 + i * 300, 1880 + (i % 2) * 30, 110, 22, { wash: '#6a7a8a', washA: 0.35, w: 1.4, col: '#3a3a3a' });
    push(1280, 1960, 1.4); for (let i = 0; i < 4; i++) rect(-160, -60 - i * 50, 320, 46, { wash: '#6a4a24', washA: 1, w: 2, col: '#2a1408' }); pop();
  }
  WORLD.lassies = (t, u, cat) => {
    lay(12, () => { horizon(t); haze('#4a3a40', 0.12); });
    lay(3, () => { camp(t); });
    lay(1, () => { const g = rect(-800, 1400, 2700, 720, { wash: '#4a3a28', washA: 1, w: 2, col: '#1a1008', key: 34970 }); hatch(g.path, bbOf([[-800, 1400], [1900, 2120]]), { gap: 10, a: 0.2, col: '#2a1a08', ang: 0.4, key: 34971, w: 1.2 }); for (let i = 0; i < 10; i++) pencil([[-700 + i * 260, 1440], [-600 + i * 260, 1460]], { w: 4, col: '#2a1a08', a: 0.5, pass2: false });
      lightPool(500, 1460, 560, 130, 'rgba(255,170,80,1)', 0.4); fire(t); cat(); castShadow(780, 1640, 260, 110, 0.5, 0.26); });
    lay(0.65, () => { front(t); motes(18, [0, 400, 1100, 1300], '#ffb060', t, 34980, { sp: -4, sz: 3, a: 0.45, wob: 12 }); moodDark(500, 1000, 600, 1500, '#05040a', 0.45 - flare(t) * 0.2); });
  };
  DIR.lassies = {
    outfit: 'armyA', light: { side: -1, rim: '#ffb070' }, grade: ['#c8a080', 0.08],
    act: () => [[S0.lassies, 'talk'], [EV.ls_war, 'scared'], [EV.ls_girls, 'grin'], [EV.ls_fry, 'awe'], [EV.ls_dn, 'laugh'], [EV.ls_front, 'proud']],
    pose: (t, u, b) => { const blow = t > EV.ls_dn && t < EV.ls_front; return Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: t > EV.ls_girls && t < EV.ls_dn ? [-0.9, 0.1] : t > EV.ls_front ? [-0.3, -0.8] : [-0.2, 0.1], hand: blow ? [90, -330] : [140, -250], handF: [-90, -230], prop: 'sugarP', tailUp: t > EV.ls_dn }); },
    afterCat: (t, u, P) => { for (let k = 0; k < 3; k++) { const q = (t * 0.8 + k / 3) % 1; pencil(spline([[P.x - (140 - k * 14) * P.s, P.y - (290 + q * 120) * P.s], [P.x - (130 + Math.sin(t * 2 + k) * 14) * P.s, P.y - (320 + q * 120) * P.s], [P.x - (140 - k * 14) * P.s, P.y - (350 + q * 120) * P.s]], false, 6), { w: 3, col: '#ffffff', a: 0.4 * (1 - q), pass2: false }); } },
    cam: () => [[S0.lassies, 640, 1080, 0.22], [EV.ls_girls, 560, 1080, 0.22], [EV.ls_fry, 580, 1140, 0.24], [EV.ls_front, 620, 1060, 0.22], [S1.lassies, 650, 1100, 0.24]],
    hud: t => infoPlate(t, EV.ls_army - 0.1, S1.lassies - 0.05, { kind: 'num', title: 'DONUT LASSIES', big: '1917', sub: 'Армия спасения, Франция', y: 560 })
  };
  // переход: пузыри кипящего масла поднимаются снизу, растут и лопаются — внутри каждого уже новый кадр
  TRANS_IN.lassies = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k); drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); const B0 = []; for (let i = 0; i < 18; i++) { const r = rng(34990 + i), x = r() * 1080, y = 2100 - (e * 1.4 + r() * 0.4) * 1600, R = 60 + e * e * (500 + r() * 400); B0.push([x, y, R]); ctx.moveTo(x + R, y); ctx.arc(x, y, R, 0, 6.283); } ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.strokeStyle = 'rgba(255,230,150,' + (0.8 * (1 - e)) + ')'; ctx.lineWidth = 8; for (const [x, y, R] of B0) { ctx.beginPath(); ctx.arc(x, y, R, 0, 6.283); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,' + (0.5 * (1 - e)) + ')'; ctx.beginPath(); ctx.arc(x - R * 0.4, y - R * 0.4, R * 0.12, 0, 6.283); ctx.fill(); } });
  } };
})();
