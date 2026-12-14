/* 036 — еда выпуска «Японский чизкейк»: дрожащий корж cakeSlab (макро/разрез с пузырями), ложка, пена-пузыри foam36, иконки INGR_C36 (рис, творог, сливочный сыр, белки-пена, водяная баня),
   стилизованная карта мира world36Map (США · Германия · Япония, дуги рецепта), журнал, ценник «Дядя Тэцу». Палитра CK. */
const CK = { crust: '#c98a3a', crustD: '#6a3a10', crustL: '#f2c070', sp: '#f7e394', spD: '#c9a244', spL: '#fff4c0', cream: '#fff7e0', creamD: '#d9c598', white: '#fffdf6',
  rice: '#f6f2e8', riceD: '#b8ae98', paper: '#b88a52', paperD: '#6a4a22', sea: '#27445e', seaL: '#4a7a98', land: '#d9bd86', landD: '#7a5a30', steel: '#d8dde0', steelD: '#6a7278' };
function spoon36(x, y, s, rot = 0, o = {}) {                                // ложка: длинная ручка, овальный черпак; o.tilt — наклон черпака
  push(x, y, s, rot); const k = o.key || 36050;
  pencil([[0, 0], [0, 190]], { w: 11, col: CK.steelD, pass2: false }); pencil([[0, 0], [0, 190]], { w: 6, col: CK.steel, pass2: false }); pencil([[-2, 8], [-2, 120]], { w: 2, col: '#ffffff', a: 0.7, pass2: false });
  const b = blob([[-30, -4], [-34, -34], [-14, -62], [14, -62], [34, -34], [30, -4], [0, 8]], { wash: CK.steel, washA: 1, w: 2.8, col: CK.steelD, key: k });
  shadeG(b.path, -34, -62, 34, 8, CK.steelD, 0.45); ell(-8, -38, 8, 16, { wash: '#ffffff', washA: 0.5, line: false });
  if (o.cream) ell(0, -34, 20, 24, { wash: CK.cream, washA: 0.95, w: 1.2, col: CK.creamD });
  pop();
}
function cakeSlab(x, y, s, t, o = {}) {                                     // чизкейк-корж. o.wob 0..1 — дрожь (маятник, затухающий), o.ph — когда началась дрожь, o.cut — разрез с воздушными порами, o.dent 0..1 — вмятина от ложки, o.crumb — бока без бумаги
  push(x, y, s); const key = o.key || 36100, wob = o.wob || 0, q = Math.max(0, t - (o.ph || 0)), dec = Math.exp(-q * 2.1),
    sk = wob * 0.13 * Math.sin(q * 15) * dec, sq = 1 + wob * 0.05 * Math.sin(q * 15 + 1.2) * dec, rp = wob * 0.045 * Math.sin(q * 15 + 0.6) * dec, HW = 170, H = 150;
  ell(0, 6, HW + 40, 24, { wash: '#000000', washA: 0.22, line: false });
  push(0, 0, 1, 0); ctx.transform(1, 0, sk, sq, -sk * 0, 0);                                    // сдвиг верха относительно основания: корж «плывёт» как желе
  const fr = poly([[-HW + 10, -H + 2], [-HW + 2, -H + 12], [-HW - 2, -H + 40], [-HW - 6, 0], [HW + 6, 0], [HW + 2, -H + 40], [HW - 2, -H + 12], [HW - 10, -H + 2]], { wash: CK.sp, washA: 1, w: 3, col: CK.crustD, key });
  poly([[-HW + 8, -H + 4], [HW - 8, -H + 4], [HW - 1, -H + 22], [-HW + 1, -H + 22]], { wash: CK.crustL, washA: 0.55, line: false });                                  // зарумяненный край под корочкой
  shadeG(fr.path, 0, -H, 0, 0, CK.spD, 0.5); shadeG(fr.path, -HW, 0, HW, 0, CK.spD, 0.25);
  const top = poly([[-HW, -H], [HW, -H], [HW - 40, -H - 54], [-HW + 40, -H - 54]], { wash: CK.crust, washA: 1, w: 3, col: CK.crustD, key: key + 1 });
  shadeG(top.path, 0, -H - 54, 0, -H, CK.crustD, 0.55); hatch(top.path, top.bb, { gap: 9, a: 0.16, col: CK.crustD, ang: 0.35, key: key + 2, w: 1.2 });
  for (let i = 0; i < 14; i++) { const r = rng(key + 10 + i); ell(-HW + 60 + r() * (2 * HW - 120), -H - 10 - r() * 38, 12 + r() * 22, 4 + r() * 5, { wash: i % 3 ? CK.crustL : CK.crustD, washA: i % 3 ? 0.5 : 0.32, line: false }); }      // блики и румяные пятна на корочке
  pencil([[-HW + 30, -H - 40], [-HW + 130, -H - 48 + rp * 40]], { w: 5, col: '#fff0c0', a: 0.55, pass2: false });
  if (o.dent) { const d = sm(o.dent); ell(40, -H - 28, 40 * d, 9 * d, { wash: CK.crustD, washA: 0.6, line: false }); }
  if (o.rip !== undefined && t > o.rip) { const rq = t - o.rip; for (let i = 0; i < 4; i++) { const rk = clamp(rq * 0.85 - i * 0.16); if (rk <= 0 || rk >= 1) continue; ell(40, -H - 28, 30 + rk * 190, 7 + rk * 38, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3.4 * (1 - rk) + 0.8, col: '#fff0c0', a: 0.75 * (1 - rk) }); } }
  if (o.cut) {                                                              // воздушные поры: мелкие, редкие крупные, ниточки белка
    for (let i = 0; i < 70; i++) { const r = rng(key + 30 + i), px = -HW + 14 + r() * (2 * HW - 28), py = -H + 12 + r() * (H - 22), rr = 2.4 + r() * 5 + (i % 14 === 0 ? 8 : 0);
      ell(px, py, rr, rr * 0.8, { wash: i % 3 ? CK.spL : '#ffffff', washA: 0.85, w: 1.1, col: CK.spD, a: 0.7 }); }
    for (let i = 0; i < 6; i++) pencil(spline([[-HW + 20, -H + 20 + i * 22], [-60, -H + 30 + i * 22 + (i % 2) * 8], [60, -H + 14 + i * 22], [HW - 20, -H + 28 + i * 22]], false, 8), { w: 1.6, col: CK.spD, a: 0.35, pass2: false });
  } else { for (let i = 0; i < 90; i++) { const r = rng(key + 30 + i), px = -HW + 10 + r() * (2 * HW - 20), py = -H + 26 + r() * (H - 36), rr = 1.4 + r() * 2.8; ell(px, py, rr, rr * 0.7, { wash: CK.spD, washA: 0.5, line: false }); ell(px - rr * 0.3, py - rr * 0.3, rr * 0.4, rr * 0.3, { wash: '#ffffff', washA: 0.55, line: false }); }
    for (let i = 0; i < 5; i++) pencil([[-HW + 40 + i * 62, -H + 24], [-HW + 36 + i * 62, -6]], { w: 2, col: CK.spD, a: 0.18, pass2: false }); }
  if (!o.crumb) { const pp = poly([[-HW - 6, -34], [HW + 6, -34], [HW + 10, 0], [-HW - 10, 0]], { wash: CK.paper, washA: 1, w: 2.4, col: CK.paperD, key: key + 3 }); for (let i = 0; i < 17; i++) pencil([[-HW + i * 21, -34], [-HW - 4 + i * 21.5, 0]], { w: 1.4, col: CK.paperD, a: 0.7, pass2: false }); shadeG(pp.path, 0, -34, 0, 0, CK.paperD, 0.35); }
  pop(); pop();
}
function foam36(x, y, w, h, t, key = 36200, o = {}) {                       // пена из взбитых белков: много полупрозрачных пузырей с бликами; o.n — число, o.col, o.speed — подъём
  push(x, y, 1); const n = o.n || 90, col = o.col || '#ffffff';
  for (let i = 0; i < n; i++) { const r = rng(key + i), bx = r() * w, by0 = r() * h, sp = (o.speed ?? 0.12) * (0.4 + r()), by = (by0 - ((t * sp * h) % h) + h) % h, rr = 7 + r() * 26, wob = Math.sin(t * 2 + i) * 4;
    ell(bx + wob, by, rr, rr, { wash: i % 4 ? col : '#fff6dc', washA: 0.34, w: 1.4, col: CK.spD, a: 0.55 }); ell(bx + wob - rr * 0.34, by - rr * 0.34, rr * 0.28, rr * 0.2, { wash: '#ffffff', washA: 0.8, line: false }); }
  pop();
}
function beaterWhip(x, y, s, t, spin = 1) {                                  // венчик (ручка + проволочные петли), вращается
  push(x, y, s); rect(-9, -190, 18, 120, { wash: '#8a5a2a', washA: 1, w: 2.4, col: '#2a1408', key: 36300 }); ell(0, -70, 12, 6, { wash: '#b8b8c0', washA: 1, w: 1.6 });
  for (let i = 0; i < 7; i++) { const a = (i / 7 - 0.5) * 2, ph = Math.sin(t * 16 * spin + i) * 0.1; pencil(spline([[0, -70], [a * 44 + ph * 20, -10], [a * 30, 70], [0, 100]], false, 10), { w: 3, col: CK.steel, pass2: false }); pencil(spline([[0, -70], [a * 44 + ph * 20, -10], [a * 30, 70], [0, 100]], false, 10), { w: 1, col: '#ffffff', a: 0.6, pass2: false }); }
  pop();
}
/* иконки шкалы «СОСТАВ»: квадрат ±30 */
const INGR_C36 = {
  rice(s, t) { ell(0, 16, 24, 8, { wash: '#ffffff', washA: 0.4, line: false }); blob([[-26, 20], [-22, -2], [-8, -16], [12, -16], [24, -2], [28, 20]], { wash: CK.rice, washA: 1, w: 2, col: CK.riceD }); for (let i = 0; i < 12; i++) { const r = rng(36400 + i); pencil([[-18 + r() * 36, -8 + r() * 24], [-14 + r() * 36, -4 + r() * 24]], { w: 2.4, col: '#ffffff', a: 0.9, pass2: false }); } rect(-30, 18, 60, 6, { wash: '#5a8aa8', washA: 1, w: 1.4, col: '#1a2a3a' }); },
  quark(s, t) { blob([[-26, 20], [-22, -4], [-4, -18], [18, -12], [28, 8], [20, 22]], { wash: '#fdfaf0', washA: 1, w: 2, col: '#8a8068' }); for (let i = 0; i < 9; i++) { const r = rng(36410 + i); ell(-14 + r() * 28, -4 + r() * 22, 3.2, 2.4, { wash: '#ece4cc', washA: 1, line: false }); } ell(-6, 6, 10, 5, { wash: '#ffffff', washA: 0.7, line: false }); },
  cream(s, t) { const b = poly([[-26, -10], [22, -10], [30, 22], [-20, 22]], { wash: '#dde4ea', washA: 1, w: 2, col: '#4a5a6a' }); poly([[-26, -10], [22, -10], [14, -22], [-18, -22]], { wash: '#f4f6f8', washA: 1, w: 2, col: '#4a5a6a' }); pencil([[-18, 2], [20, 2]], { w: 5, col: '#2a6ab8', pass2: false }); pencil([[-14, 12], [14, 12]], { w: 3, col: '#c82a3a', pass2: false }); },
  foam(s, t) { for (const [bx, by, r] of [[-12, 8, 15], [10, 10, 14], [0, -8, 15], [-16, -6, 9], [18, -4, 9]]) { ell(bx, by, r, r, { wash: '#ffffff', washA: 0.92, w: 1.8, col: '#a89870' }); ell(bx - r * 0.35, by - r * 0.35, r * 0.28, r * 0.2, { wash: '#ffffff', washA: 1, line: false }); } },
  water(s, t) { rect(-28, -4, 56, 28, { wash: '#8ac8e8', washA: 1, w: 2, col: '#2a5a7a' }); for (let i = 0; i < 3; i++) pencil(spline([[-22 + i * 22, 6], [-16 + i * 22, 0], [-10 + i * 22, 6]], false, 4), { w: 1.8, col: '#ffffff', a: 0.9, pass2: false }); for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; ell(-14 + i * 14 + Math.sin(q * 6 + i) * 3, -6 - q * 20, 4 + q * 3, 3 + q * 3, { wash: '#ffffff', washA: 0.6 * (1 - q), line: false }); } }
};
/* карта мира для рецепта: lon −130…150, lat 5…65 → x ±720, y ±400 (при s=1). США, Европа/Германия, Япония — упрощённые контуры */
const WM = (lo, la) => [(lo + 130) / 280 * 1440 - 720, (65 - la) / 60 * 800 - 400];
const WM_LAND = [
  [[-125, 49], [-95, 49], [-83, 46], [-76, 44], [-67, 45], [-70, 41.5], [-76, 38], [-80, 32], [-81, 25.5], [-83, 29], [-90, 29], [-97, 27], [-97, 25.5], [-104, 29.5], [-110, 31.3], [-117, 32.5], [-121, 35], [-124, 40], [-124.5, 46]],      // США
  [[-9, 43], [-1.8, 43.4], [2, 51], [8, 54], [14, 54], [24, 55], [28, 60], [23, 65], [10, 65], [5, 60], [-5, 50], [-9, 43]],                                                                                                                   // Европа
  [[30, 65], [60, 65], [100, 65], [140, 62], [150, 58], [140, 50], [132, 43], [122, 40], [120, 30], [108, 20], [100, 12], [90, 22], [78, 8], [70, 20], [58, 25], [45, 28], [36, 36], [30, 45]],                                              // Азия
  [[130, 33], [133, 34.4], [140, 35.2], [141, 40], [142, 43], [145, 43.5], [141.5, 45], [139, 38], [136, 36.5], [131, 34.4]]                                                                                                                      // Япония
];
function world36Map(x, y, s, t, o = {}) {                                   // o.pins [{lo,la,col,label,t0,left,dy}], o.arcs [{a,b,t0,t1,col,ic}]
  push(x, y, s); const key = o.key || 36500;
  const fr = rect(-740, -420, 1480, 840, { wash: CK.sea, washA: 1, w: 5, col: '#10202e', key }); shadeG(fr.path, 0, -420, 0, 420, '#10202e', 0.4);
  for (let i = 0; i < 12; i++) pencil([[-740, -400 + i * 70], [740, -400 + i * 70]], { w: 1, col: CK.seaL, a: 0.22, pass2: false });
  for (let i = 0; i < 12; i++) pencil([[-700 + i * 128, -420], [-700 + i * 128, 420]], { w: 1, col: CK.seaL, a: 0.18, pass2: false });
  for (let k = 0; k < WM_LAND.length; k++) { const P = poly(WM_LAND[k].map(([lo, la]) => WM(lo, la)), { wash: CK.land, washA: 1, w: 3, col: CK.landD, key: key + 1 + k }); shadeG(P.path, 0, -400, 0, 400, CK.landD, 0.3); hatch(P.path, P.bb, { gap: 14, a: 0.1, col: CK.landD, ang: 0.6, key: key + 6 + k, w: 1 }); }
  for (const a of (o.arcs || [])) { const k = clamp((t - a.t0) / Math.max(0.1, a.t1 - a.t0)); if (k <= 0) continue; const [ax, ay] = WM(a.a[0], a.a[1]), [bx, by] = WM(a.b[0], a.b[1]), mx = (ax + bx) / 2, my = (ay + by) / 2 - 150 - Math.abs(bx - ax) * 0.1, n = Math.floor(30 * sm(k)), pts = [];
    for (let i = 0; i <= n; i++) { const u = i / 30; pts.push([(1 - u) * (1 - u) * ax + 2 * u * (1 - u) * mx + u * u * bx, (1 - u) * (1 - u) * ay + 2 * u * (1 - u) * my + u * u * by]); }
    if (pts.length > 1) pencil(pts, { w: 8, col: a.col || '#ffe08a', a: 0.95, pass2: false }); const e = pts[pts.length - 1];
    if (a.ic && k < 1) { push(e[0], e[1] - 10, 1.6); ell(0, 0, 36, 36, { wash: '#fff4e0', washA: 0.92, w: 2.4, col: '#2a1a0a' }); INGR_C36[a.ic](1, t); pop(); } else ell(e[0], e[1], 12, 12, { wash: a.col || '#ffe08a', washA: 1, line: false }); }
  for (const p of (o.pins || [])) { const pk = popK(t, p.t0, 0.4); if (pk <= 0) continue; const [px, py] = WM(p.lo, p.la); push(px, py, pk * (o.pinS || 1.7));
    ell(0, 4, 18, 6, { wash: '#000000', washA: 0.3, line: false }); pencil([[0, 0], [0, -44]], { w: 4, col: '#2a2a2a', pass2: false }); ell(0, -52, 22, 22, { wash: p.col || '#e83a3a', washA: 1, w: 2.4, col: '#2a0a0a' }); ell(-6, -58, 6, 5, { wash: '#ffffff', washA: 0.6, line: false });
    if (p.label) { const lw = p.label.length * 15 + 26, lx = p.left ? -lw - 14 : 14; rect(lx, -92 + (p.dy || 0), lw, 34, { wash: '#fff4e0', washA: 0.95, w: 2, col: '#2a1a0a' }); txt(p.label, lx + 13, -66 + (p.dy || 0), 24, { font: 'Osw', col: '#2a1a0a', align: 'left' }); } pop(); }
  pop();
}
function magazine36(x, y, s, rot, o = {}) {                                 // журнал с чизкейком на обложке; o.col — цвет шапки, o.key
  push(x, y, s, rot); const k = o.key || 36600;
  rect(-60, -80, 120, 160, { wash: o.col || '#e8638a', washA: 1, w: 2.6, col: '#3a1020', key: k }); rect(-60, -80, 120, 30, { wash: '#fff4e0', washA: 0.95, w: 1.6, col: '#3a1020' }); txt(o.title || 'MORE', 0, -57, 24, { font: 'Osw', col: '#c8243a', align: 'center' });
  push(0, 10, 0.26); cakeSlab(0, 60, 1, 0, { key: k + 4, wob: 0 }); pop(); pencil([[-46, 62], [30, 62]], { w: 3, col: '#fff4e0', a: 0.8, pass2: false }); pencil([[-46, 70], [10, 70]], { w: 3, col: '#fff4e0', a: 0.6, pass2: false }); pop();
}
