/* 040 — еда выпуска «Творог»: зёрна и горка творога (curdGrain, curdPile), неолитическое глиняное сито с дырочками (sievePot), кувшин (clayJug),
   миска сыворотки (wheyBowl), ведёрко QUARK (quarkTub), ложка с творогом (spoonC), три кварка с глюонами (quark3), чайка (gull), лепёшка (flatbread),
   блендер с «мороженым» (blender40). Иконки шкалы INGR_C40 (±30), реквизит Тома — PROPS: spoonP, spoonBiteP, tubP, jugP, curdP, cardP, bookP, phoneP40, flatP. */
const CTV = { curd: '#fbf6ea', curdD: '#d8caa8', curdL: '#ffffff', whey: '#bfe0e4', wheyD: '#4a8a9a', milk: '#f6f4ee', milkD: '#c2bdb0', clay: '#b8693a', clayD: '#5e2e12', clayL: '#d8915a',
  cream: '#fff2d2', creamD: '#e2c88e', tub: '#eef3f8', tubD: '#6a7a90', blue: '#2a5aa8', red: '#d8382a', gold: '#e8b040', ink: '#2b2622' };

function curdGrain(x, y, r, o = {}) {                                      // одно зерно творога: комковатое, с тенью снизу и бликом
  const q = rng(o.key || 40001), pts = []; for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, rr = r * (0.78 + q() * 0.34); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.86]); }
  const b = blob(pts, { wash: o.col || CTV.curd, washA: 1, w: o.w ?? 1.4, col: o.line || '#9a8a6a', key: o.key });
  if (r > 9) { ell(x + r * 0.15, y + r * 0.35, r * 0.6, r * 0.28, { wash: CTV.curdD, washA: 0.55, line: false }); ell(x - r * 0.3, y - r * 0.32, r * 0.24, r * 0.16, { wash: '#ffffff', washA: 0.85, line: false, rot: -0.5 }); }
  return b;
}
function curdPile(x, y, w, h, t, o = {}) {                                 // горка творога: купол + зёрна по поверхности; y — низ; o.wet — блеск сливок, o.n — зёрен
  const key = o.key || 40010, q = rng(key);
  const base = blob([[x - w / 2, y], [x - w * 0.42, y - h * 0.55], [x - w * 0.18, y - h * 0.95], [x + w * 0.12, y - h], [x + w * 0.4, y - h * 0.6], [x + w / 2, y]], { wash: o.col || CTV.curd, washA: 1, w: 1.8, col: '#8a7a5a', key });
  shadeG(base.path, x, y - h, x, y, CTV.curdD, 0.45);
  const n = o.n || Math.round(w * h / 900);
  for (let i = 0; i < n; i++) { const u = q(), v = Math.pow(q(), 0.7), gx = x + (u - 0.5) * w * (1 - v * 0.55), gy = y - v * h * 0.92 - 4, rr = 5 + q() * Math.min(14, w / 14); curdGrain(gx, gy, rr, { key: key + 3 + i, w: 1 }); }
  if (o.wet) { for (let i = 0; i < 6; i++) ell(x - w * 0.3 + i * w * 0.12, y - h * (0.5 + 0.3 * Math.sin(i)), 8, 4, { wash: '#ffffff', washA: 0.7, line: false, rot: -0.4 }); }
  return base;
}
function sievePot(x, y, s, t, o = {}) {                                    // неолитическое сито: глиняный сосуд-воронка с рядами дырочек; y — низ; o.fill — творог сверху, o.drip — капли сыворотки
  const key = o.key || 40040; push(x, y, s);
  const b = poly([[-120, -230], [120, -230], [90, -40], [40, 0], [-40, 0], [-90, -40]], { wash: CTV.clay, washA: 1, w: 2.4, col: CTV.clayD, key });
  shadeG(b.path, -120, -230, 120, -230, CTV.clayD, 0.4); hatch(b.path, b.bb, { gap: 10, a: 0.14, col: CTV.clayD, ang: 0.5, key: key + 1 });
  ell(0, -230, 124, 22, { wash: CTV.clayL, washA: 1, w: 2.2, col: CTV.clayD, key: key + 2 });
  if (o.fill) { ell(0, -232, 110 * Math.min(1, o.fill + 0.2), 16, { wash: CTV.curd, washA: 1, w: 1.4, col: '#9a8a6a' }); const q = rng(key + 3); for (let i = 0; i < 12 * o.fill; i++) curdGrain(-80 + q() * 160, -236 - q() * 10, 6 + q() * 5, { key: key + 10 + i, w: 1 }); }
  else ell(0, -228, 110, 16, { wash: '#4a2410', washA: 1, line: false });
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9 - r * 2; i++) { const yy = -190 + r * 45, half = 100 - r * 18, xx = -half + (i + 0.5) * (2 * half) / (9 - r * 2); ell(xx, yy, 4.5, 4, { wash: '#2a1206', washA: 1, line: false }); }   // дырочки
  for (let i = 0; i < 5; i++) pencil([[-110 + i * 6, -216 + i * 3], [110 - i * 6, -216 + i * 3]], { w: 1, col: CTV.clayD, a: 0.25, pass2: false });   // насечки орнамента
  if (o.drip) for (let i = 0; i < 7; i++) { const ph = (t * 1.3 + i * 0.37) % 1, xx = -70 + i * 23, yy = -150 + (i % 3) * 40 + ph * (o.dripLen || 160); ell(xx, yy, 4, 6 + ph * 3, { wash: CTV.whey, washA: 0.9 * (1 - ph * 0.6), w: 1, col: CTV.wheyD }); }
  pop(); return b;
}
function clayJug(x, y, s, t, o = {}) {                                     // глиняный кувшин; y — низ; o.tilt — наклон при наливании
  push(x, y, s, o.tilt || 0); const key = o.key || 40070;
  const b = blob([[-60, 0], [-80, -80], [-60, -160], [-34, -190], [-40, -230], [40, -230], [34, -190], [60, -160], [80, -80], [60, 0]], { wash: CTV.clayL, washA: 1, w: 2.2, col: CTV.clayD, key });
  shadeG(b.path, -80, -230, 80, -230, CTV.clayD, 0.45); for (let i = 0; i < 3; i++) pencil(spline([[-72, -70 - i * 22], [0, -64 - i * 22], [72, -70 - i * 22]], false, 8), { w: 1.4, col: CTV.clayD, a: 0.5, pass2: false });
  ell(0, -230, 40, 9, { wash: '#3a1a08', washA: 1, w: 1.6, col: CTV.clayD }); pencil(spline([[60, -170], [100, -150], [90, -90], [66, -80]], false, 10), { w: 7, col: CTV.clayD, pass2: false });
  pop();
}
function wheyBowl(x, y, s, t, o = {}) {                                    // миска с сывороткой: голубоватая жидкость, круги от капель
  push(x, y, s); const key = o.key || 40080;
  const b = poly([[-110, -50], [110, -50], [80, 0], [-80, 0]], { wash: o.bowl || '#8a5a32', washA: 1, w: 2.2, col: '#3a1e0a', key }); shadeG(b.path, -110, -50, 110, -50, '#3a1e0a', 0.4);
  ell(0, -50, 110, 18, { wash: CTV.whey, washA: 1, w: 2, col: '#3a1e0a' }); ell(-30, -54, 34, 5, { wash: '#ffffff', washA: 0.5, line: false });
  for (let i = 0; i < 3; i++) { const ph = (t * 1.4 + i / 3) % 1; ell(-40 + i * 40, -50, 10 + ph * 50, 2 + ph * 8, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: CTV.wheyD, a: 0.6 * (1 - ph) }); }
  pop();
}
function quarkTub(x, y, s, t, o = {}) {                                    // ведёрко творога: пластик, синяя этикетка o.label (≤ 8 букв), крышка рядом или o.lid; y — низ
  push(x, y, s, o.rot || 0); const key = o.key || 40100;
  const b = poly([[-90, -150], [90, -150], [74, 0], [-74, 0]], { wash: CTV.tub, washA: 1, w: 2.2, col: CTV.tubD, key }); shadeG(b.path, -90, -150, 90, -150, '#8a9ab0', 0.35);
  rect(-80, -118, 160, 64, { wash: o.col || CTV.blue, washA: 1, w: 1.6, col: '#0a1a3a' });
  if (o.label) { const L = o.label; txt(L, 0, -78, fitSize(L, 40, 'Osw', 140), { font: 'Osw', col: '#ffffff', align: 'center' }); if (o.hb) hudBox(o.hb, -80, -118, 80, -54); }
  ell(0, -150, 92, 16, { wash: CTV.curd, washA: 1, w: 2, col: CTV.tubD }); const q = rng(key + 1); for (let i = 0; i < 9; i++) curdGrain(-66 + q() * 132, -152 - q() * 8, 6 + q() * 4, { key: key + 2 + i, w: 1 });
  if (o.scoop) ell(18, -150, 30, 9, { wash: CTV.curdD, washA: 0.8, line: false });
  pop(); return b;
}
function spoonC(x, y, s, rot = 0, o = {}) {                                 // ложка с горкой творога: (x, y) — черпак
  push(x, y, s, rot); const key = o.key || 40130;
  pencil([[0, 20], [0, 190]], { w: 12, col: '#8a8e98', pass2: false }); pencil([[0, 20], [0, 190]], { w: 6, col: '#d8dce4', pass2: false });
  ell(0, 0, 40, 26, { wash: '#c8ccd6', washA: 1, w: 2, col: '#4a4e58', key }); ell(-12, -8, 12, 6, { wash: '#ffffff', washA: 0.6, line: false, rot: -0.4 });
  if (!o.empty) { const h = o.bite ? 14 : 30; blob([[-34, -4], [-26, -h], [0, -h - 8], [24, -h + 2], [34, -4]], { wash: CTV.curd, washA: 1, w: 1.4, col: '#9a8a6a', key: key + 1 }); const q = rng(key + 2); for (let i = 0; i < 7; i++) curdGrain(-22 + q() * 44, -8 - q() * h * 0.8, 4 + q() * 3, { key: key + 3 + i, w: 1 }); }
  pop();
}
function quark3(x, y, r, t, o = {}) {                                      // три кварка (красный, зелёный, синий) на пружинках-глюонах, дрожат
  const C = [['#ff4a4a', '#8a0a0a'], ['#4ad86a', '#0a5a1a'], ['#4a8aff', '#0a2a8a']], P = [0, 1, 2].map(i => { const a = -Math.PI / 2 + i * Math.PI * 2 / 3 + t * 0.6; return [x + Math.cos(a) * r + Math.sin(t * 13 + i) * r * 0.06, y + Math.sin(a) * r + Math.cos(t * 11 + i) * r * 0.06]; });
  for (let i = 0; i < 3; i++) { const A = P[i], B = P[(i + 1) % 3], pts = []; for (let k = 0; k <= 24; k++) { const u = k / 24, nx = -(B[1] - A[1]), ny = B[0] - A[0], L = Math.hypot(nx, ny) || 1, w = Math.sin(u * Math.PI * 8 + t * 10) * r * 0.08; pts.push([A[0] + (B[0] - A[0]) * u + nx / L * w, A[1] + (B[1] - A[1]) * u + ny / L * w]); } pencil(pts, { w: Math.max(1.4, r * 0.035), col: o.glu || '#ffe08a', a: 0.85, pass2: false }); }
  P.forEach(([px, py], i) => { ell(px, py, r * 0.32, r * 0.32, { wash: C[i][0], washA: 1, w: 1.6, col: C[i][1], key: (o.key || 40150) + i }); ell(px - r * 0.1, py - r * 0.12, r * 0.1, r * 0.07, { wash: '#ffffff', washA: 0.8, line: false, rot: -0.5 }); });
}
function gull(x, y, s, t, o = {}) {                                        // чайка: o.flap — фаза взмаха (или t), o.cry — клюв открыт, o.flip −1; o.sit — сидит
  push(x, y, s, o.rot || 0, o.flip || 1); const f = o.sit ? 0 : Math.sin((o.flap ?? t) * 9);
  if (!o.sit) { for (const sd of [-1, 1]) { const wy = -30 - f * 50; poly([[sd * 14, -6], [sd * 70, wy], [sd * 120, wy + 14 + f * 10], [sd * 60, -2]], { wash: sd < 0 ? '#c8ccd4' : '#dfe3ea', washA: 1, w: 1.6, col: '#3a3e48' }); poly([[sd * 100, wy + 6], [sd * 122, wy + 14 + f * 10], [sd * 96, wy + 18]], { wash: '#1a1a20', washA: 1, line: false }); } }
  else { blob([[-40, -10], [10, -24], [44, -12], [20, 4]], { wash: '#c8ccd4', washA: 1, w: 1.6, col: '#3a3e48' }); pencil([[-6, 16], [-6, 40]], { w: 3, col: '#e8a040', pass2: false }); pencil([[8, 16], [8, 40]], { w: 3, col: '#e8a040', pass2: false }); }
  ell(0, 0, 46, 20, { wash: '#ffffff', washA: 1, w: 1.8, col: '#3a3e48', key: o.key || 40160 }); ell(-44, 6, 14, 8, { wash: '#ffffff', washA: 1, w: 1.4, col: '#3a3e48' });   // тело + хвост
  ell(40, -12, 18, 16, { wash: '#ffffff', washA: 1, w: 1.6, col: '#3a3e48' }); ell(46, -16, 3, 3, { wash: '#1a1a1a', washA: 1, line: false });
  const op = o.cry ? 9 : 2; poly([[54, -14], [80, -12], [54, -10 + op * 0.2]], { wash: '#f0b030', washA: 1, w: 1.2, col: '#8a5a10' }); poly([[54, -8], [76, -6 + op], [54, -4]], { wash: '#e8a020', washA: 1, w: 1.2, col: '#8a5a10' }); ell(74, -6, 2, 2, { wash: '#d02020', washA: 1, line: false });
  pop();
}
function flatbread(x, y, s, t, o = {}) {                                   // лепёшка из творога и яиц: золотая, с подпалинами и травами
  push(x, y, s, o.rot || 0); const key = o.key || 40180, q = rng(key);
  const b = blob([[-110, 0], [-90, -40], [-20, -54], [70, -46], [112, -10], [90, 30], [10, 44], [-80, 34]], { wash: '#e8b860', washA: 1, w: 2, col: '#7a4a10', key }); shadeG(b.path, 0, -54, 0, 44, '#a86a20', 0.35);
  for (let i = 0; i < 16; i++) ell(-80 + q() * 170, -36 + q() * 66, 5 + q() * 9, 3 + q() * 5, { wash: '#a8641c', washA: 0.55, line: false, rot: q() * 3 });
  for (let i = 0; i < 10; i++) ell(-70 + q() * 150, -30 + q() * 56, 2, 1.4, { wash: '#3a7a2a', washA: 1, line: false });
  pop(); return b;
}
function blender40(x, y, s, t, o = {}) {                                   // блендер: колба с розовым творожным «мороженым», o.spin — крутится
  push(x, y, s); const key = o.key || 40200, sp = o.spin || 0;
  rect(-70, -70, 140, 70, { wash: '#2a2e36', washA: 1, w: 2, col: '#0a0a10', key }); ell(0, -36, 14, 14, { wash: sp > 0 ? '#7aff9a' : '#5a5e66', washA: 1, w: 1.2, col: '#0a0a10' });
  const j = poly([[-60, -300], [60, -300], [50, -70], [-50, -70]], { wash: 'rgba(220,240,255,0.35)', washA: 1, w: 2, col: '#5a6a7a', key: key + 1 });
  const lv = -70 - 170; poly([[-55, lv], [55, lv], [50, -72], [-50, -72]], { wash: o.col || '#f4b8c8', washA: 1, w: 1.2, col: '#a85a70' });
  if (sp > 0) for (let i = 0; i < 4; i++) pencil(spline([[-40, lv + 30 + i * 36], [0, lv + 20 + i * 36 + Math.sin(t * 20 + i) * 6], [40, lv + 30 + i * 36]], false, 8), { w: 2, col: '#ffffff', a: 0.6 * sp, pass2: false });
  for (let i = 0; i < 6; i++) ell(-36 + (i % 3) * 30, lv + 50 + Math.floor(i / 3) * 70, 7, 7, { wash: '#c82a4a', washA: 0.9, line: false });   // ягоды
  pencil([[-46, -290], [-40, -90]], { w: 6, col: '#ffffff', a: 0.45, pass2: false }); rect(-66, -316, 132, 20, { wash: '#2a2e36', washA: 1, w: 1.6, col: '#0a0a10' });
  void j; pop();
}
const INGR_C40 = {                                                          // иконки шкалы 040
  milk(s, t) { clayJug(0, 26, 0.22, t || 0, { key: 40300 }); },
  sieve(s, t) { sievePot(0, 26, 0.22, t || 0, { key: 40310 }); },
  whey(s, t) { blob([[0, -24], [14, 0], [10, 16], [-10, 16], [-14, 0]], { wash: CTV.whey, washA: 1, w: 1.6, col: CTV.wheyD }); ell(-4, 0, 3, 5, { wash: '#ffffff', washA: 0.8, line: false }); },
  sour(s, t) { rect(-16, -20, 32, 40, { wash: CTV.milk, washA: 1, w: 1.6, col: '#6a6a6a' }); for (let i = 0; i < 4; i++) ell(-8 + i * 5, 4 - i * 6, 3, 3, { wash: '#ffffff', washA: 1, w: 1, col: '#8a8a8a' }); },
  cream(s, t) { poly([[-14, -18], [14, -18], [10, 18], [-10, 18]], { wash: '#e8eef4', washA: 1, w: 1.6, col: '#5a6a7a' }); ell(0, -18, 14, 5, { wash: CTV.cream, washA: 1, w: 1.2, col: CTV.creamD }); blob([[14, -16], [22, -10], [18, 0], [14, -6]], { wash: CTV.cream, washA: 1, line: false }); },
  egg(s, t) { ell(0, 0, 16, 21, { wash: '#fff4e0', washA: 1, w: 1.6, col: '#8a6a4a' }); ell(-5, -8, 4, 6, { wash: '#ffffff', washA: 0.8, line: false }); },
  curd(s, t) { curdPile(0, 20, 64, 40, t || 0, { key: 40320, n: 6 }); },
  ice(s, t) { poly([[-12, 2], [12, 2], [0, 28]], { wash: '#d8a060', washA: 1, w: 1.4, col: '#6a3a10' }); ell(0, -6, 16, 13, { wash: '#f4b8c8', washA: 1, w: 1.4, col: '#a85a70' }); ell(4, -16, 5, 5, { wash: '#c82a4a', washA: 1, line: false }); },
};
Object.assign(PROPS, {
  spoonP(t) { spoonC(0, -60, 0.7, 0, { key: 40400 }); },                                                // ложка с горкой творога
  spoonBiteP(t) { spoonC(0, -60, 0.7, 0, { key: 40404, bite: 1 }); },                                    // ложка: половину съел
  spoonEmptyP(t) { spoonC(0, -60, 0.7, 0, { key: 40408, empty: 1 }); },
  tubP(t) { quarkTub(0, 60, 0.6, t || 0, { key: 40410, label: 'QUARK', hb: 'p_tub' }); },                // ведёрко «QUARK» в лапе
  jugP(t) { clayJug(0, 60, 0.55, t || 0, { key: 40420 }); },
  curdP(t) { curdPile(0, 20, 90, 60, t || 0, { key: 40430, n: 8 }); },                                    // комок творога на ладони
  cardP(t) { push(0, 0, 1, -0.1); rect(-60, -40, 120, 80, { wash: '#f4ecd8', washA: 1, w: 2, col: '#5a4a2a' }); rect(30, -32, 22, 26, { wash: '#c8382a', washA: 1, w: 1, col: '#5a1a0a' }); for (let i = 0; i < 4; i++) pencil([[-50, -14 + i * 14], [16, -14 + i * 14]], { w: 1.4, col: '#8a7a5a', pass2: false }); pop(); },   // открытка-рецепт 1918
  bookP(t) { push(0, 0, 1, -0.15); rect(-56, -74, 112, 148, { wash: '#2a5a3a', washA: 1, w: 2.2, col: '#0a1a0a' }); rect(-56, -74, 14, 148, { wash: '#1a3a24', washA: 1, line: false }); ell(6, -10, 26, 26, { wash: '#e8c860', washA: 0.9, w: 1.4, col: '#6a5010' }); pop(); },   // роман (без надписи)
  phoneP40(t) { rect(-40, -120, 80, 150, { wash: '#16161c', washA: 1, w: 3, col: '#000000' }); rect(-34, -112, 68, 132, { wash: '#f4b8c8', washA: 1, w: 1, col: '#000000' }); ell(0, -50, 20, 20, { wash: '#ffffff', washA: 0.8, line: false }); poly([[-6, -60], [10, -50], [-6, -40]], { wash: '#e83a5a', washA: 1, line: false }); },
  flatP(t) { pencil([[0, 40], [0, -40]], { w: 8, col: '#3a2a1a', pass2: false }); rect(-50, -70, 100, 34, { wash: '#4a4e58', washA: 1, w: 1.6, col: '#1a1a20' }); flatbread(0, -82, 0.45, t || 0, { key: 40440 }); },   // лопатка с лепёшкой
});
