/* 033 — еда выпуска «Попкорн»: зерно (лопается по o.pop), хлопья, горка, ведро в полоску, бумажный кулёк, древний початок, паровая тележка
   Креторса, шкаф-магнетрон 1940-х, иконки шкалы INGR_C33, реквизит Тома. Общее — food_001.js, food_018.js (steamWisps). */
const PC = { hull: '#e8a020', hullD: '#a8600a', hullL: '#ffd060', tip: '#f8ecd0', flake: '#fbf6e8', flakeD: '#d8c8a0', flakeL: '#ffffff', butter: '#f0c840',
  red: '#d02a22', redD: '#7a1010', white: '#f6f0e4', gold: '#d8a838', goldD: '#7a5a14', brass: '#c89a40', steel: '#8a9098', steelD: '#3a4048', paper: '#d8b888', paperD: '#8a6a3a' };
function popFlake(x, y, s, rot = 0, key = 33000) {                          // хлопья попкорна: 5 пухлых долей, тени, жёлтые чешуйки оболочки
  push(x, y, s, rot); const r = rng(key);
  for (let i = 0; i < 5; i++) { const a = i * 1.257 + r() * 0.4, d = 14 + r() * 6, rr = 16 + r() * 6;
    const b = blob([[Math.cos(a) * d - rr, Math.sin(a) * d], [Math.cos(a) * d, Math.sin(a) * d - rr], [Math.cos(a) * d + rr, Math.sin(a) * d], [Math.cos(a) * d, Math.sin(a) * d + rr * 0.9]], { wash: PC.flake, washA: 1, w: 1.6, col: PC.flakeD, key: key + i });
    if (i % 2) shadeG(b.path, 0, -rr, 0, rr, PC.flakeD, 0.35); }
  ell(-4, 6, 9, 6, { wash: PC.hull, washA: 1, w: 1, col: PC.hullD }); ell(8, -10, 5, 4, { wash: PC.hullL, washA: 0.9, line: false }); pencil([[-12, -14], [-4, -18]], { w: 3, col: PC.flakeL, a: 0.8, pass2: false });
  pop();
}
function kernel(x, y, s, rot = 0, o = {}) {                                   // зерно: капля-оболочка с белым носиком; o.pop 0..1 — раздувается и выворачивается в хлопья; o.glow — нагрето
  const p = o.pop || 0, key = o.key || 33010;
  if (p > 0.55) { popFlake(x, y, s * (0.6 + 0.5 * sm((p - 0.55) / 0.45)), rot + p * 2, key); return; }
  push(x, y, s * (1 + p * 0.5), rot); const k = blob([[0, -40], [24, -22], [26, 14], [0, 36], [-26, 14], [-24, -22]], { wash: lerpC(PC.hull, '#ff7a20', o.glow || 0), washA: 1, w: 2, col: PC.hullD, key });
  shadeG(k.path, -26, 0, 26, 0, PC.hullD, 0.45); blob([[-10, 22], [0, 18], [10, 22], [0, 38]], { wash: PC.tip, washA: 1, w: 1.2, col: PC.flakeD });
  pencil([[-12, -24], [-4, -32]], { w: 4, col: PC.hullL, a: 0.8, pass2: false });
  if (p > 0.15) { const q = (p - 0.15) / 0.4; for (let i = 0; i < 3; i++) pencil([[-14 + i * 14, -10 + i * 6], [-8 + i * 14, 4 + i * 6]], { w: 2, col: '#5a2a0a', a: q, pass2: false }); }
  pop();
}
function popPile(x, y, s, t, n = 14, seed = 33030) {                          // горка попкорна: снизу шире, сверху верхушка, пара зёрен
  push(x, y, s); const r = rng(seed);
  for (let i = 0; i < n; i++) { const row = Math.floor(Math.sqrt(i * 2)), w = 110 - row * 26; popFlake(-w / 2 + r() * w, -row * 28 - r() * 10, 0.7 + r() * 0.25, r() * 6, seed + i * 7); }
  kernel(-50, 6, 0.4, 0.6, { key: seed + 200 }); pop();
}
function popBucket(x, y, s, t, o = {}) {                                     // ведро кинотеатра: красно-белые полосы сужаются вниз, кайма, горка сверху, масляные блики
  push(x, y, s, o.rot || 0); const key = o.key || 33050, H = 220, T = 110, B = 76;
  const sh = poly([[-T, -H], [T, -H], [B, 0], [-B, 0]], { wash: PC.white, washA: 1, w: 3, col: PC.redD, key });
  ctx.save(); ctx.clip(sh.path); for (let i = -3; i <= 3; i += 2) poly([[i * 32 - 16, -H - 4], [i * 32 + 16, -H - 4], [i * 22 + 11, 4], [i * 22 - 11, 4]], { wash: PC.red, washA: 1, line: false }); ctx.restore();
  shadeG(sh.path, -T, 0, T, 0, PC.redD, 0.35); rect(-T - 6, -H - 10, 2 * T + 12, 18, { wash: PC.white, washA: 1, w: 2, col: PC.redD });
  if ((o.fill ?? 1) > 0) { const r = rng(key + 5); for (let i = 0; i < 16; i++) { const a = r() * Math.PI, rr = r() * T * 0.9; popFlake(Math.cos(a) * rr, -H - 10 - Math.sin(a) * 50 * (o.fill ?? 1) - r() * 20, 0.75, r() * 6, key + 10 + i); }
    for (let i = 0; i < 4; i++) ell(-60 + i * 40, -H - 30 - (i % 2) * 18, 8, 4, { wash: PC.butter, washA: 0.8, line: false }); }
  if (o.label) { push(0, -H * 0.5, 1); ell(0, 0, 58, 38, { wash: PC.white, washA: 1, w: 2, col: PC.redD }); ctx.save(); if (o.mirror) ctx.scale(-1, 1); txt(o.label, 0, 12, 34, { font: 'Osw', col: PC.red }); ctx.restore(); pop(); }
  pop();
}
function paperBag(x, y, s, t, o = {}) {                                      // бумажный кулёк 1930-х: сложенный верх, горка, надпись-цена o.label
  push(x, y, s, o.rot || 0); const key = o.key || 33070;
  const b = poly([[-60, -170], [60, -170], [50, 0], [-50, 0]], { wash: PC.paper, washA: 1, w: 2.4, col: PC.paperD, key }); hatch(b.path, bbOf([[-60, -170], [60, 0]]), { gap: 9, a: 0.2, col: PC.paperD, ang: 1.5, key: key + 1, w: 1 });
  for (let i = 0; i < 3; i++) pencil([[-56 + i * 4, -150 + i * 50], [56 - i * 4, -150 + i * 50]], { w: 1.4, col: PC.paperD, a: 0.5, pass2: false });
  const r = rng(key + 2); for (let i = 0; i < 9; i++) popFlake(-44 + r() * 88, -175 - r() * 40, 0.65, r() * 6, key + 3 + i);
  if (o.label) { ctx.save(); if (o.mirror) ctx.scale(-1, 1); txt(o.label, 0, -70, 44, { font: 'Osw', col: '#7a1a10' }); ctx.restore(); }
  pop();
}
function ancientCob(x, y, s, rot = 0, o = {}) {                               // древний початок Перу: маленький, кривой, зёрна-бусины разных цветов, сухие листья-обёртка
  push(x, y, s, rot); const key = o.key || 33090, r = rng(key);
  blob([[-30, 60], [-50, -20], [-20, -110], [-6, 40]], { wash: '#c8b07a', washA: 1, w: 1.6, col: '#6a5a30' }); blob([[30, 60], [52, -10], [24, -100], [6, 40]], { wash: '#b89a62', washA: 1, w: 1.6, col: '#6a5a30' });
  const c = blob([[0, -90], [22, -50], [20, 40], [0, 60], [-20, 40], [-22, -50]], { wash: '#a8742a', washA: 1, w: 2, col: '#4a2a0a', key });
  for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) ell(-12 + i * 12, -76 + j * 15, 6, 6, { wash: ['#e8a020', '#c8341a', '#f4e0b0', '#5a2a5a'][Math.floor(r() * 4)], washA: 1, w: 1, col: '#3a1a08' });
  pop();
}
function cretorsWagon(x, y, s, t, o = {}) {                                  // паровая тележка 1885: красный короб, стеклянная витрина с попкорном, медный котёл, труба с паром, колёса со спицами, позолота
  push(x, y, s); const key = o.key || 33110, run = o.run ?? 1;
  for (const wx of [-170, 170]) { push(wx, 60, 1, -(o.roll || 0)); ell(0, 0, 70, 70, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#3a1a10' }); for (let i = 0; i < 10; i++) { ctx.rotate(0.628); pencil([[0, 0], [0, -66]], { w: 4, col: PC.gold, pass2: false }); } ell(0, 0, 12, 12, { wash: PC.brass, washA: 1, w: 2 }); pop(); }
  const b = rect(-240, -160, 480, 200, { wash: PC.red, washA: 1, w: 4, col: PC.redD, key }); shadeG(b.path, 0, -160, 0, 40, PC.redD, 0.4); hatch(b.path, bbOf([[-240, -160], [240, 40]]), { gap: 11, a: 0.15, col: PC.redD, ang: 1.2, key: key + 1, w: 1 });
  for (const gx of [-200, 0, 200]) { pencil(spline([[gx - 30, -60], [gx, -90], [gx + 30, -60], [gx, -30]], true, 6), { w: 3, col: PC.gold, pass2: false }); }
  rect(-240, -170, 480, 14, { wash: PC.gold, washA: 1, w: 2, col: PC.goldD });
  const g = rect(-220, -420, 440, 250, { wash: '#e8eef0', washA: 0.25, w: 4, col: PC.goldD }); for (const gx of [-110, 0, 110]) pencil([[gx, -420], [gx, -170]], { w: 4, col: PC.goldD, pass2: false });
  popPile(-110, -180, 0.9 * run, t, 12, key + 10); popPile(90, -180, 0.8 * run, t, 10, key + 30);
  push(-10, -300, 1); ell(0, 0, 70, 46, { wash: PC.brass, washA: 1, w: 3, col: PC.goldD }); shadeG(ell(0, 0, 70, 46, { wash: 'rgba(0,0,0,0)', washA: 0, line: false }).path, -70, 0, 70, 0, PC.goldD, 0.5); pencil([[-40, -20], [-10, -36]], { w: 5, col: '#fff0c0', a: 0.7, pass2: false });
  if (o.popping) for (let i = 0; i < 6; i++) { const q = (t * 1.8 + i / 6) % 1; popFlake(Math.cos(i * 1.1) * 60 * q, -40 - Math.sin(q * 3.14) * 90 + q * 80, 0.5, q * 8, key + 60 + i); } pop();
  rect(-240, -440, 480, 26, { wash: PC.red, washA: 1, w: 3, col: PC.redD }); poly([[-260, -440], [0, -520], [260, -440]], { wash: PC.red, washA: 1, w: 3, col: PC.redD }); ell(0, -520, 14, 14, { wash: PC.gold, washA: 1, w: 2 });
  push(270, -120, 1); rect(-40, -200, 80, 200, { wash: PC.steel, washA: 1, w: 3, col: PC.steelD }); for (let i = 0; i < 5; i++) ell(-30, -180 + i * 40, 4, 4, { wash: PC.steelD, washA: 1, line: false });
  pencil([[0, -200], [0, -330]], { w: 22, col: '#2a2a30', pass2: false }); ell(0, -334, 20, 8, { wash: '#2a2a30', washA: 1, line: false }); if (o.steam !== false) steamWisps(0, -350, 1.3, t, 4, key + 80, 0.55);
  ell(30, -100, 20, 20, { wash: '#f4f0e6', washA: 1, w: 2, col: PC.goldD }); pencil([[30, -100], [30 + Math.cos(t * 3) * 14, -100 - Math.abs(Math.sin(t * 3)) * 14]], { w: 2, col: '#2a1a10', pass2: false }); pop();
  pencil([[-240, 20], [-340, 60]], { w: 10, col: '#4a2a14', pass2: false });
  pop();
}
function magnetron(x, y, s, t, o = {}) {                                     // шкаф радара 1940-х: стальной корпус с заклёпками, рупор-волновод, шкалы со стрелками, светящаяся лампа, кабели
  push(x, y, s); const key = o.key || 33150, on = o.on ?? 1;
  const c = rect(-180, -420, 360, 420, { wash: '#6a7a6a', washA: 1, w: 4, col: '#1a2a1a', key }); shadeG(c.path, -180, 0, 180, 0, '#2a3a2a', 0.45); hatch(c.path, bbOf([[-180, -420], [180, 0]]), { gap: 10, a: 0.12, col: '#1a2a1a', ang: 0.9, key: key + 1, w: 1 });
  for (let i = 0; i < 6; i++) for (const sx of [-166, 166]) ell(sx, -400 + i * 76, 4, 4, { wash: '#3a4a3a', washA: 1, line: false });
  for (let i = 0; i < 3; i++) { push(-110 + i * 110, -320, 1); ell(0, 0, 40, 40, { wash: '#f4f0e0', washA: 1, w: 3, col: '#1a1a1a' }); for (let k = 0; k < 7; k++) { const a = -2.4 + k * 0.8; pencil([[Math.cos(a) * 30, Math.sin(a) * 30], [Math.cos(a) * 38, Math.sin(a) * 38]], { w: 2, col: '#1a1a1a', pass2: false }); }
    const na = -1.6 + Math.sin(t * (2 + i) + i) * 0.6 * on + on * 0.8; pencil([[0, 0], [Math.cos(na) * 32, Math.sin(na) * 32]], { w: 3, col: '#c8201a', pass2: false }); pop(); }
  rect(-140, -230, 280, 120, { wash: '#2a2a2a', washA: 1, w: 3, col: '#0a0a0a' }); for (let i = 0; i < 5; i++) { const lit = on && Math.sin(t * 4 + i * 1.7) > 0; ell(-100 + i * 50, -170, 12, 12, { wash: lit ? '#ff9040' : '#5a3a2a', washA: 1, w: 1.6, col: '#0a0a0a' }); }
  push(0, -440, 1); ell(0, 0, 40, 60, { wash: on ? '#ffb070' : '#8a7a6a', washA: 0.9, w: 3, col: '#3a2a1a' }); pencil([[0, 40], [0, -30]], { w: 3, col: '#5a2a0a', pass2: false }); if (on) glow(0, 0, 90, 'rgba(255,160,90,1)', 0.45); pop();
  push(180, -260, 1); poly([[0, -40], [160, -90], [160, 90], [0, 40]], { wash: '#8a9a8a', washA: 1, w: 3, col: '#1a2a1a' }); pop();
  if (on) for (let i = 0; i < 4; i++) { const q = (t * 1.4 + i / 4) % 1; pencil(spline([[350 + q * 160, -260 - 70 * (0.4 + q)], [380 + q * 180, -260], [350 + q * 160, -260 + 70 * (0.4 + q)]], false, 6), { w: 4, col: '#ffb070', a: (1 - q) * 0.7, pass2: false }); }
  pencil(spline([[-180, -60], [-260, -20], [-300, 0]], false, 6), { w: 10, col: '#1a1a1a', pass2: false });
  pop();
}
Object.assign(PROPS, {
  bucketP() { popBucket(0, 60, 0.42, 0, { key: 33300 }); },                        // ведро попкорна в лапе
  bagP() { paperBag(0, 50, 0.55, 0, { label: '5¢', mirror: 1, key: 33302 }); },         // кулёк за 5 центов
  cobP() { ancientCob(0, -40, 0.8, 0.2, { key: 33304 }); },
  kernelP() { kernel(0, -20, 0.8, 0.3, { key: 33306 }); },
  flakeP() { popFlake(0, -20, 1.1, 0.3, 33308); },
});
const INGR_C33 = {                                                           // иконки шкалы 033 (квадрат ±30)
  kernel(s, t) { kernel(0, 0, 0.62, 0.3, { key: 33350 }); },
  fire(s, t) { for (let i = 0; i < 3; i++) blob([[-14 + i * 14, 24], [-22 + i * 14, 0], [-10 + i * 14, -26 + Math.sin(t * 8 + i) * 4], [0 + i * 14, 0], [-4 + i * 14, 24]], { wash: ['#e8401a', '#f8a020', '#e8601a'][i], washA: 1, w: 1.2, col: '#7a1a08' }); },
  drop(s, t) { blob([[0, -28], [16, 4], [10, 22], [-10, 22], [-16, 4]], { wash: '#5aa8e8', washA: 1, w: 1.6, col: '#1a4a7a' }); pencil([[-6, 0], [-8, 10]], { w: 3, col: '#ffffff', a: 0.8, pass2: false }); },
  oil(s, t) { rect(-12, -26, 24, 50, { wash: '#e8c040', washA: 1, w: 1.6, col: '#7a5a10' }); rect(-6, -34, 12, 10, { wash: '#4a3a20', washA: 1, w: 1 }); },
  salt(s, t) { rect(-14, -18, 28, 42, { wash: '#f4f4f4', washA: 1, w: 1.6, col: '#5a5a5a' }); ell(0, -20, 14, 6, { wash: '#a8a8b0', washA: 1, w: 1.2 }); for (let i = 0; i < 3; i++) ell(-6 + i * 6, -20, 1.5, 1.5, { wash: '#2a2a2a', washA: 1, line: false }); },
  wave(s, t) { rect(-28, -20, 56, 40, { wash: '#d8dce0', washA: 1, w: 1.6, col: '#3a4048' }); rect(-22, -14, 32, 28, { wash: '#2a3a4a', washA: 1, w: 1 }); for (let i = 0; i < 3; i++) ell(18, -10 + i * 10, 2.5, 2.5, { wash: '#3a4048', washA: 1, line: false }); },
  bucket(s, t) { popBucket(0, 26, 0.2, t, { key: 33352 }); },
  flake(s, t) { popFlake(0, 0, 0.8, 0.3, 33354); },
  caramel(s, t) { popFlake(0, 0, 0.8, 0.3, 33356); blob([[-20, -8], [0, -18], [20, -6], [16, 6], [6, 2], [4, 18], [-2, 4], [-14, 8]], { wash: '#c8741a', washA: 0.85, w: 1.4, col: '#6a3a08' }); pencil([[-8, -10], [4, -12]], { w: 3, col: '#ffe0a0', a: 0.8, pass2: false }); },
};
