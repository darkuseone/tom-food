/* 030 — `siege`: «1756-й. Французы берут британскую крепость Маон на острове Менорка.»
   Ночь, залив Маона: на скале — звёздная крепость Сан-Фелипе с британским флагом, в бухте французские линейные корабли с белыми знамёнами,
   на берегу батарея: пушкари, барабанщик, офицер с картой; луна, дым, вспышки выстрелов. Том — офицер (гусарский доломан, hussarA) с подзорной трубой.
   По словам: «1756-й» — выстрел пушки, табличка-год; «Французы» — барабан, солдаты поднимают ружья; «берут» — британский флаг ползёт вниз,
   белый с лилиями — вверх, «ура» на берегу; «Маон» — над крепостью табличка; «Менорка» — Том опускает трубу. Главный свет — луна (холодный),
   второй — вспышки пушек и костёр батареи (тёплый). Переход В сцену: крышка банки майонеза откручивается и уносит кадр вращением. */
(() => {
  EV.sg_year = wtw('s1', '1756-й.');
  EV.sg_fr = wtw('s1', 'Французы');
  EV.sg_take = wtw('s1', 'берут');
  EV.sg_mahon = wtw('s1', 'Маон');
  EV.sg_men = wtw('s1', 'Менорка.');
  SHAKES.push([EV.sg_year + 0.05, 0.2, 7], [EV.sg_take + 0.4, 0.15, 5]);
  KEYW.push('Маон');
  const flagK = t => sm(clamp((t - EV.sg_take) / 1.4));

  function sky(t) {                                                       // ночное небо: градиент, звёзды, луна с ореолом, облака, далёкие холмы Менорки
    vgrad(-700, 1400, ['#0a0e2a', '#1a2450', '#3a3a5a', '#6a4a4a']); const r = rng(30301);
    for (let i = 0; i < 60; i++) ell(-400 + r() * 2000, -600 + r() * 900, 1.5 + r() * 2, 1.5 + r() * 2, { wash: '#ffffff', washA: 0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i)), line: false });
    ell(1100, -300, 70, 70, { wash: '#f4f0d8', washA: 1, w: 2, col: '#a8a488' }); ell(1080, -310, 14, 10, { wash: '#d8d4b8', washA: 1, line: false }); ell(1120, -280, 10, 8, { wash: '#d8d4b8', washA: 1, line: false }); glow(1100, -300, 220, 'rgba(200,220,255,1)', 0.28);
    for (let i = 0; i < 5; i++) { const x = ((i * 420 + t * 12) % 2400) - 600, y = -420 + i * 70; blob([[x, y], [x + 80, y - 40], [x + 220, y - 30], [x + 300, y + 10], [x + 120, y + 24]], { wash: '#3a4070', washA: 0.55, line: false }); }
    sil([[-600, 500], [-300, 380], [0, 420], [300, 340], [600, 400], [900, 330], [1300, 420], [1700, 380], [1700, 700], [-600, 700]], '#2a2a40', 1);
    for (let i = 0; i < 14; i++) { const x = -400 + i * 150; rect(x, 440 - (i % 3) * 20, 26, 30, { wash: '#3a3a50', washA: 1, line: false }); if (i % 3 === 0) ell(x + 13, 450, 4, 4, { wash: '#ffd880', washA: 0.8, line: false }); }
  }
  function bay(t) {                                                       // залив: лунная дорожка, волны, корабли французов и англичан, всплески ядер
    const sea = rect(-600, 620, 2400, 700, { wash: '#1a2a4a', washA: 1, line: false }); shadeG(sea.path, 0, 1300, 0, 620, '#0a1428', 0.6);
    for (let i = 0; i < 14; i++) { const y = 640 + i * 40; pencil([[-600, y], [1800, y + Math.sin(t * 2 + i) * 6]], { w: 2, col: '#3a5a8a', a: 0.35, pass2: false }); }
    for (let i = 0; i < 12; i++) { const y = 640 + i * 30, w = 40 + i * 10; pencil([[1100 - w, y], [1100 + w, y + Math.sin(t * 3 + i) * 3]], { w: 4, col: '#e0e8ff', a: 0.4 - i * 0.025, pass2: false }); }
    shipXVIII(-180, 760, 0.55, t, { key: 30310, flag: 'fr', ph: 0 }); shipXVIII(280, 700, 0.4, t, { key: 30311, flag: 'fr', ph: 1.3 }); shipXVIII(1250, 720, 0.45, t, { key: 30312, flag: 'uk', ph: 2.1, sail: '#d8d0b8' });
    const r = rng(hsh(FRAME, 30313)); for (let i = 0; i < 3; i++) if (r() > 0.6) { const x = 100 + r() * 900; pencil([[x, 700], [x - 10, 640], [x + 10, 620]], { w: 6, col: '#e0e8ff', a: 0.7, pass2: false }); }
  }
  function fort(t) {                                                      // крепость: смена флагов на «берут», вспышки амбразур, табличка «МАОН»
    push(660, 600, 0.95); fortMahon(0, 0, 1, t, { key: 30320, flag: 'none', fire: t > EV.sg_year }); pop();
    const fk = flagK(t); push(642, 277, 0.8); pencil([[0, 0], [0, -280]], { w: 6, col: '#4a3a2a', pass2: false }); pop();
    if (fk < 1) { push(642, 277 - 200 * 0.8 * (1 - fk), 0.8); ukFlag(0, 60, 0.6, t); pop(); }
    if (fk > 0) { push(642, 277 - 200 * 0.8 * fk, 0.8); frFlag(0, 60, 0.6, t); pop(); }
    if (t > EV.sg_mahon) { const k = popK(t, EV.sg_mahon, 0.35); push(700, 380, k, 0.04); rect(-110, -36, 220, 72, { wash: '#f4e6c8', washA: 1, w: 3, col: '#2b2622' }); txt('МАОН', 0, 18, 50, { font: 'Osw', col: '#a8201a' }); hudBox('табличка МАОН', -110, -36, 110, 36); pop(); }
    for (let i = 0; i < 5; i++) { const q = ((t * 0.12 + i * 0.2) % 1); ell(560 + i * 60 + q * 60, 360 - q * 300, 40 + q * 70, 30 + q * 50, { wash: '#8a8aa0', washA: 0.3 * (1 - q), line: false }); }
  }
  function battery(t) {                                                   // береговая батарея: пушки, пушкари, барабанщик, знаменосец, офицер с картой, ящики ядер, костёр
    const gr = blob([[-500, 1160], [-100, 1120], [400, 1150], [900, 1130], [1600, 1170], [1600, 1600], [-500, 1600]], { wash: '#5a4a34', washA: 1, w: 2.6, col: '#2a1a0a', key: 30330 }); shadeG(gr.path, 0, 1600, 0, 1120, '#2a1e12', 0.5); hatch(gr.path, gr.bb, { gap: 14, a: 0.12, col: '#2a1a0a', ang: 0.2, key: 30331 });
    for (let i = 0; i < 9; i++) { const x = -420 + i * 110; blob([[x, 1170], [x + 20, 1110], [x + 80, 1100], [x + 100, 1170]], { wash: '#a88a5a', washA: 1, w: 2, col: '#4a3a1a' }); pencil([[x + 10, 1140], [x + 90, 1140]], { w: 2, col: '#6a5a3a', pass2: false }); }
    cannon18(-120, 1180, 0.9, t, { fire: EV.sg_year }); cannon18(260, 1170, 0.8, t, { fire: EV.sg_take + 0.3 });
    if (t > EV.sg_year && t < EV.sg_year + 0.15) screenFill('rgba(255,200,120,1)', 0.12, 'lighter');
    const hur = t > EV.sg_take + 0.3;
    human(-260, 1240, 1.05, t, { body: '#2a3a8a', legs: '#f0ece0', hair: '#f0f0f0', face: hur ? 'grin' : 'calm', armL: 'hold', armR: hur ? 'up' : 'point', seed: 30332, hat: 'cap', hatCol: '#1a1a1a', belt: '#f0ece0' });
    human(60, 1250, 1.0, t, { body: '#2a3a8a', legs: '#f0ece0', hair: '#c8a060', face: t > EV.sg_fr ? 'grin' : 'calm', armL: 'swing', armR: 'swing', seed: 30333, hat: 'cap', hatCol: '#1a1a1a', belt: '#f0ece0' });
    push(60, 1100, 1); ell(0, 0, 38, 26, { wash: '#c8201a', washA: 1, w: 2, col: '#4a0a0a' }); for (let i = 0; i < 5; i++) pencil([[-34 + i * 17, -20], [-30 + i * 17, 20]], { w: 2, col: '#f0e0a0', pass2: false }); pop();
    human(440, 1220, 0.95, t, { body: '#2a3a8a', legs: '#f0ece0', hair: '#6a4a2a', face: hur ? 'shock' : 'calm', armL: 'hold', armR: hur ? 'wave' : 'hold', seed: 30334, prop: 'spear', hat: 'cap', hatCol: '#1a1a1a', flip: -1 });
    for (let i = 0; i < 6; i++) ell(-380 + (i % 3) * 22, 1250 - Math.floor(i / 3) * 18, 11, 11, { wash: '#2a2a2e', washA: 1, w: 1.4 });
    rect(560, 1180, 110, 70, { wash: '#8a6a3a', washA: 1, w: 2, col: '#3a2a10' }); txt('POUDRE', 615, 1222, 18, { font: 'Osw', col: '#2a1a0a' }); rect(-40, 1210, 70, 50, { wash: '#8a6a3a', washA: 1, w: 2, col: '#3a2a10' });
    push(780, 1260, 1); for (let i = 0; i < 4; i++) pencil([[-30 + i * 20, 10], [i * 6 - 10, -20]], { w: 8, col: '#4a2a10', pass2: false }); const fl = 1 + Math.sin(t * 17) * 0.15; blob([[-24, 0], [-10, -50 * fl], [6, -30], [14, -70 * fl], [26, 0]], { wash: '#ff9a30', washA: 0.95, line: false }); blob([[-10, 0], [0, -30 * fl], [10, 0]], { wash: '#ffe070', washA: 1, line: false }); glow(0, -30, 110, 'rgba(255,150,60,1)', 0.3); pop();
    motes(16, [700, 900, 900, 1260], '#ffb050', t, 30335, { sp: -30, sz: 3, a: 0.7, wob: 6 });
  }
  function front(t) {                                                     // передний план: парапет из мешков, ядра, ведро, банник, барабан, фонарь, стопка карт
    const pp = blob([[-400, 1640], [-300, 1540], [200, 1530], [700, 1550], [1400, 1530], [1500, 1700], [-400, 1700]], { wash: '#c8b48a', washA: 1, w: 3, col: '#4a3a1a', key: 30340 }); shadeG(pp.path, 0, 1700, 0, 1530, '#6a5a3a', 0.5);
    for (let i = 0; i < 12; i++) { const x = -360 + i * 150; blob([[x, 1560], [x + 20, 1520], [x + 130, 1520], [x + 150, 1560], [x + 130, 1590], [x + 20, 1590]], { wash: '#d8c49a', washA: 1, w: 2, col: '#5a4a2a' }); pencil([[x + 70, 1520], [x + 74, 1590]], { w: 2, col: '#8a7a54', pass2: false }); }
    push(240, 1530, 1); rect(-60, -40, 120, 50, { wash: '#e8dcc0', washA: 1, w: 2, col: '#4a3a1a' }); pencil([[-50, -30], [40, -14]], { w: 2, col: '#6a4a24', pass2: false }); txt('Mahón', 0, -6, 20, { font: 'Hand', col: '#4a2a10' }); pop();
    push(980, 1500, 1); rect(-24, -60, 48, 60, { wash: '#2a2a2a', washA: 1, w: 2 }); ell(0, -30, 16, 20, { wash: '#ffd070', washA: 0.9, line: false }); glow(0, -30, 80, 'rgba(255,200,100,1)', 0.25); pencil([[0, -60], [0, -84]], { w: 3, col: '#2a2a2a', pass2: false }); pop();
    castShadow(720, 1560, 240, 160, 0.5, 0.22);
  }
  WORLD.siege = (t, u, cat) => {
    lay(26, () => { sky(t); });
    lay(9, () => { bay(t); haze('#3a4a7a', 0.06); });
    lay(5, () => { fort(t); });
    lay(1.5, () => { battery(t); });
    lay(1, () => { lightPool(780, 1520, 600, 110, 'rgba(255,170,90,1)', 0.25); shaft(1100, -300, 0, 1500, 1400, 'rgba(190,210,255,1)', 0.08); cat(); });
    lay(0.7, () => { front(t); motes(10, [-200, 400, 1300, 1500], '#c8c8d8', t, 30350, { sp: 6, sz: 5, a: 0.25, wob: 6 }); moodDark(600, 1000, 560, 1500, '#05060f', 0.45); });
  };
  DIR.siege = {
    outfit: 'hussarA', light: { side: 1, rim: '#b8c8ff' }, grade: ['#6a80c0', 0.08],
    act: () => [[S0.siege, 'proud'], [EV.sg_year, 'shock'], [EV.sg_fr, 'talk'], [EV.sg_take, 'grin'], [EV.sg_mahon, 'proud'], [EV.sg_men, 'smug']],
    pose: (t, u, b) => { const tel = t < EV.sg_men; return Object.assign(b, { x: 760, y: 1640, s: 1.14, flip: true, look: tel ? [-0.3, -0.6] : [-0.5, 0.1], hand: tel ? [110, -420] : [150, -250], handF: [-90, -240], prop: 'telescopeP', propAng: tel ? -1.2 : -0.3, chatter: t > EV.sg_year && t < EV.sg_year + 0.4 }); },
    hud: t => infoPlate(t, EV.sg_take - 0.1, S1.siege - 0.15, { kind: 'num', title: 'ОСАДА МАОНА', big: '1756', sub: 'форт сдался французам', y: 760 }),
    cam: () => [[S0.siege, 640, 1000, 0.22], [EV.sg_take, 660, 900, 0.24], [EV.sg_mahon, 680, 880, 0.25], [S1.siege, 690, 1040, 0.27]]
  };
  // переход: крышка банки откручивается — кадр хука вращается и уходит вверх, под ним — ночь 1756-го
  TRANS_IN.siege = { a: 0.2, b: 0.5, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k); drawBuf(B, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.arc(540, 960 - e * 1500, 1300, 0, 6.283); ctx.clip(); drawBuf(A, 1, 540, 960, 1, null, 0, -e * 1500, e * 2.6); ctx.restore();
      push(540, 960 - e * 1500, 1, e * 2.6); for (let i = 0; i < 60; i++) { const a = i * 0.105; pencil([[Math.cos(a) * 1180, Math.sin(a) * 1180], [Math.cos(a) * 1300, Math.sin(a) * 1300]], { w: 8, col: '#1a3a8a', a: 0.9 * (1 - e), pass2: false }); } pop(); });
  } };
})();
