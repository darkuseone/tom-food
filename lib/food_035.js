/* 035 — еда выпуска «Дубайский шоколад»: разрез плитки по слоям (корка/кадаиф/тахини/фисташки), кадаиф-нити, фисташка, кунжут, кусок плитки, карта региона foodMap (материки, булавки, дуги маршрута), телефон с видео, иконки INGR_C35, реквизит Тома. */
const DC = { milk: '#8a4a26', milkD: '#3c1c0c', milkL: '#c88450', kat: '#f0be4c', katD: '#a8741c', katL: '#ffe08a', tah: '#e4c68e', tahD: '#8a6a34', tahL: '#f6e4b8',
  pist: '#9ac048', pistD: '#486a1c', pistL: '#d4ec7c', shell: '#d8c8a0', shellD: '#8a7650', foil: '#e8b830', foilD: '#8a6410', sea: '#2a4a68', seaL: '#4a7a98', land: '#c8a870', landD: '#7a5a30' };
function kadayif(x, y, s, t, o = {}) {                                      // нити кадаифа: золотой клубок хрустящей вермишели; o.n — число нитей, o.w — ширина, o.key
  push(x, y, s); const n = o.n || 40, W = o.w || 160, q = rng(o.key || 35100);
  for (let i = 0; i < n; i++) { const a = q() * 6.28, r = q() * W, cx = Math.cos(a) * r, cy = Math.sin(a) * r * 0.45, L = 50 + q() * 90, ang = q() * 6.28, wob = Math.sin(t * 1.5 + i) * 3;
    const p = spline([[cx - Math.cos(ang) * L, cy - Math.sin(ang) * L * 0.5], [cx + wob, cy - 14 + q() * 28], [cx + Math.cos(ang) * L, cy + Math.sin(ang) * L * 0.5]], false, 8);
    pencil(p, { w: 3.4, col: i % 3 ? DC.kat : DC.katL, pass2: false }); if (i % 4 === 0) pencil(p, { w: 1.2, col: DC.katD, a: 0.7, pass2: false }); }
  pop();
}
function pistaNut(x, y, s, rot = 0, o = {}) {                               // фисташка: бежевая скорлупа-«лодочка» с острым носом, раскрытый рот и зелёное ядро; o.open 0..1 — степень раскрытия
  push(x, y, s, rot); const op = o.open ?? 0.4, key = o.key || 35200, up = 6 + op * 16, lo = 6 + op * 12;
  ell(0, 34, 70, 10, { wash: '#000000', washA: 0.18, line: false });
  const sh = blob([[-54, 2], [-44, -28], [-6, -40], [40, -30], [66, -4], [44, 30], [0, 40], [-40, 30]], { wash: DC.shell, washA: 1, w: 2.8, col: DC.shellD, key });
  shadeG(sh.path, 0, -40, 0, 40, DC.shellD, 0.5); hatch(sh.path, sh.bb, { gap: 7, a: 0.12, col: DC.shellD, ang: 1.3, key: key + 1, w: 1 });
  const mouth = poly([[-46, 0], [-20, -up], [20, -up - 2], [56, -4], [22, lo], [-18, lo + 2]], { wash: '#2a3a0a', washA: 1, w: 2, col: DC.shellD, key: key + 2 });
  const kn = blob([[-40, 0], [-18, -up * 0.9], [20, -up * 0.95 - 2], [50, -4], [20, lo * 0.9], [-16, lo * 0.9]], { wash: DC.pist, washA: 1, w: 1.8, col: DC.pistD, key: key + 3 });
  shadeG(kn.path, 0, -up, 0, lo, DC.pistD, 0.5); pencil([[-26, -up * 0.5], [10, -up * 0.6]], { w: 3 + op * 3, col: DC.pistL, a: 0.85, pass2: false }); ell(-22, 2, 5, 3, { wash: '#8a3a60', washA: 0.5, line: false });
  pencil([[-14, 32], [-4, 4], [-8, -30]], { w: 2, col: DC.shellD, a: 0.6, pass2: false }); pop();
}
function sesamePod(x, y, s, rot = 0, o = {}) {                              // стручок кунжута: зелёно-бурый, рёбра, высыпающиеся семена
  push(x, y, s, rot); const key = o.key || 35300;
  const p = blob([[-14, 70], [-18, 0], [-10, -70], [0, -86], [10, -70], [18, 0], [14, 70], [0, 80]], { wash: '#8a9a3c', washA: 1, w: 2.4, col: '#4a5a14', key });
  shadeG(p.path, 18, 0, -18, 0, '#4a5a14', 0.5); for (let i = 0; i < 3; i++) pencil([[-6 + i * 6, 60], [-6 + i * 6, -60]], { w: 2, col: '#4a5a14', a: 0.6, pass2: false });
  for (let i = 0; i < 7; i++) { const q = rng(key + i), sx = -24 + q() * 48, sy = 90 + q() * 24; ell(sx, sy, 6, 3.4, { wash: '#f4ecd0', washA: 1, w: 1, col: '#8a7a50', key: key + 10 + i }); } pop();
}
function barPiece(x, y, s, rot = 0, o = {}) {                               // кусок плитки 3/4: тёмный молочный шоколад, квадраты, золотой край фольги; o.cut — срез слоями
  push(x, y, s, rot); const key = o.key || 35400, W = 150, H = 54;
  ell(0, 46, W + 10, 14, { wash: '#000000', washA: 0.2, line: false });
  const b = poly([[-W, -H], [W, -H], [W + 22, 0], [W + 22, 44], [-W + 22, 44], [-W, 0]], { wash: DC.milk, washA: 1, w: 2.6, col: DC.milkD, key });
  shadeG(b.path, -W, -H, W, 44, DC.milkD, 0.45);
  poly([[-W, -H], [W, -H], [W + 22, 0], [-W + 22, 0]], { wash: DC.milkL, washA: 0.55, w: 1.4, col: DC.milkD, key: key + 1 });
  for (let i = 1; i < 5; i++) pencil([[-W + i * 60, -H], [-W + i * 60 + 22, 0]], { w: 2, col: DC.milkD, a: 0.7, pass2: false });
  pencil([[-W + 22, 0], [W + 22, 0]], { w: 2, col: DC.milkD, a: 0.7, pass2: false });
  if (o.cut) { poly([[W + 22, 0], [W + 22, 44], [W + 6, 44], [W + 6, 0]], { wash: DC.kat, washA: 1, w: 1.4, col: DC.katD }); pencil([[W + 12, 8], [W + 12, 40]], { w: 5, col: DC.pist, pass2: false }); }
  pencil([[-W + 18, -H + 8], [-W + 60, -H + 6]], { w: 5, col: '#ffffff', a: 0.4, pass2: false }); pop();
}
function barCut(x, y, w, h, t, o = {}) {                                    // РАЗРЕЗ плитки слоями (сверху вниз): корка / кадаиф / тахини / фисташки / днище; o.labels — подписи справа; o.reveal 0..1 — слои открываются сверху вниз
  const rv = o.reveal ?? 1, key = o.key || 35500, hs = [0.2, 0.3, 0.14, 0.26, 0.1], nm = ['milk', 'kat', 'tah', 'pist', 'milk'];
  push(x, y, 1); let yy = -h / 2;
  const edge = (y0) => { const a = []; for (let i = 0; i <= 18; i++) a.push([-w / 2 + (w * i) / 18, y0 + Math.sin(i * 2.3 + key) * 5 + (i % 2) * 4]); return a; };
  for (let L = 0; L < 5; L++) { const hh = h * hs[L], a = clamp(rv * 5 - L), y0 = yy, y1 = yy + hh * a; yy += hh; if (a <= 0) continue;
    const col = DC[nm[L]], colD = DC[nm[L] + 'D'], P = poly([[-w / 2, y0], [w / 2, y0], [w / 2 + 6, y1], [-w / 2 - 6, y1]], { wash: col, washA: 1, w: 2.4, col: DC.milkD, key: key + L });
    shadeG(P.path, 0, y0, 0, y1, colD, 0.4);
    if (L === 1) for (let i = 0; i < 36; i++) { const q = rng(key + 50 + i), px = -w / 2 + 10 + q() * (w - 20), py = y0 + 8 + q() * (y1 - y0 - 12); pencil(spline([[px - 24, py], [px, py + (q() - 0.5) * 12], [px + 26, py + (q() - 0.5) * 10]], false, 6), { w: 2.6, col: i % 3 ? DC.katL : DC.katD, pass2: false }); }
    if (L === 2) { pencil(spline([[-w / 2 + 14, (y0 + y1) / 2], [-w / 4, y0 + 8], [0, y1 - 8], [w / 4, y0 + 10], [w / 2 - 14, (y0 + y1) / 2]], false, 8), { w: 6, col: DC.tahL, a: 0.8, pass2: false }); }
    if (L === 3) for (let i = 0; i < 9; i++) { const q = rng(key + 90 + i); ell(-w / 2 + 30 + q() * (w - 60), y0 + 14 + q() * (y1 - y0 - 28), 12 + q() * 10, 8 + q() * 6, { wash: i % 2 ? DC.pistL : DC.pist, washA: 1, w: 1.4, col: DC.pistD }); }
    if (L === 0 || L === 4) hatch(P.path, P.bb, { gap: 8, a: 0.12, col: DC.milkD, ang: 0.9, key: key + 20 + L, w: 1 });
    if (o.labels && a >= 1 && o.labels[L]) { const lb = o.labels[L]; txt(lb[0], w / 2 + 28, (y0 + y1) / 2 + 8, 30, { font: 'Osw', col: lb[1] || '#fff4e0', align: 'left' }); } }
  pop();
}
function barSnap(x, y, w, h, gap, key = 35600) {                            // две половины плитки, разломанные: зубчатый излом, слои на изломе; gap — зазор между половинами
  for (const sd of [-1, 1]) { push(x + sd * gap / 2, y, 1, sd * gap * 0.0012); const x0 = sd < 0 ? -w : 0, x1 = sd < 0 ? 0 : w, hs = [0.2, 0.3, 0.14, 0.26, 0.1], nm = ['milk', 'kat', 'tah', 'pist', 'milk']; let yy = -h / 2;
    for (let L = 0; L < 5; L++) { const hh = h * hs[L], col = DC[nm[L]], jag = [[x0, yy], [x1, yy]]; const bx = sd < 0 ? x1 : x0; const P = poly([[x0, yy], [x1, yy], [bx + (L % 2 ? 6 : -6) * sd, yy + hh * 0.5], [x1, yy + hh], [x0, yy + hh]].map(([a, b], i) => i === 2 ? [a, b] : [a, b]), { wash: col, washA: 1, w: 2.4, col: DC.milkD, key: key + L + (sd > 0 ? 10 : 0) }); shadeG(P.path, x0, yy, x1, yy + hh, DC[nm[L] + 'D'], 0.4);
      if (L === 1) for (let i = 0; i < 14; i++) { const q = rng(key + 40 + i + (sd > 0 ? 20 : 0)), px = x0 + 20 + q() * (w - 40), py = yy + 6 + q() * (hh - 12); pencil([[px - 16, py], [px + 16, py + (q() - 0.5) * 8]], { w: 3, col: i % 2 ? DC.katL : DC.katD, pass2: false }); }
      if (L === 3) for (let i = 0; i < 4; i++) { const q = rng(key + 70 + i + (sd > 0 ? 20 : 0)); ell(x0 + 30 + q() * (w - 60), yy + hh * 0.5, 14, 9, { wash: DC.pistL, washA: 1, w: 1.4, col: DC.pistD }); }
      yy += hh; } pop(); }
}
/* карта региона: lon −15…75, lat 5…60 → x ±720, y ±440 (при s=1). o.pins [{lo,la,col,label,t0,ic}], o.arcs [{a:[lo,la],b:[lo,la],t0,t1,col}], o.hl [lo,la] подсветка Дубая */
const FM = (lo, la) => [(lo + 15) * 16 - 720, (60 - la) * 16 - 440];
const FM_LAND = [[[-15, 60], [-10, 43], [-9, 37], [-5, 36], [0, 38.5], [3, 42], [6, 43], [9, 44.3], [12.5, 41.5], [14, 40.8], [16, 38], [18.5, 40.2], [16, 41.8], [13.5, 43.8], [12.3, 45.3], [14, 45.2], [19, 42], [20, 40], [22, 37], [24, 38], [23, 40.5], [26, 40.5], [27, 40.5], [26.3, 39.5], [27, 37.5], [28.5, 36.7], [32, 36.2], [36, 36.5], [35.8, 35], [35, 33], [34.2, 31.3], [35, 29.5], [38, 24], [39, 21], [42, 16], [43.5, 12.7], [45, 12.8], [52, 16], [55, 17.5], [58, 20.3], [59.8, 22.5], [58, 23.8], [56.3, 26.3], [55.3, 25.3], [53, 24.2], [51.6, 24.5], [51.2, 26], [50.3, 26.2], [50, 27], [48.6, 28.5], [48, 30], [50, 30.2], [51, 28], [53, 26.5], [56.4, 27], [57.5, 25.7], [61.5, 25.2], [66.5, 25.4], [68, 23.5], [70.5, 21], [72.8, 19], [74, 15], [75, 8], [75, 60]],
  [[-10, 36], [-6, 35.8], [-2, 35.2], [3, 36.8], [10, 37.2], [11, 33], [15, 32.2], [20, 32.2], [23, 32.7], [29, 31.2], [32.3, 31.2], [32.5, 29.9], [34.2, 27.8], [36, 23], [37.2, 19.5], [39, 15.5], [43.1, 12.7], [51, 11.8], [48, 5], [-15, 5], [-17, 15], [-17, 21], [-13, 27], [-9.5, 30], [-9.7, 32.5]]];
const FM_SEA = [[[28, 41.5], [28.5, 43.5], [30, 46], [33, 46], [35, 45], [37, 45.2], [41.5, 41.5], [41, 41], [36, 41.3], [32, 41.8], [29, 41.1]], [[47, 45], [50, 46], [53, 45], [53.5, 41], [54, 37], [51, 36.7], [49, 38], [49, 40.5], [47.5, 42.5]]];
function foodMap(x, y, s, t, o = {}) {
  push(x, y, s); const key = o.key || 35700;
  const fr = rect(-740, -460, 1480, 920, { wash: DC.sea, washA: 1, w: 5, col: '#10202e', key }); shadeG(fr.path, 0, -460, 0, 460, '#10202e', 0.4);
  for (let i = 0; i < 14; i++) pencil([[-740, -440 + i * 66], [740, -440 + i * 66]], { w: 1, col: DC.seaL, a: 0.25, pass2: false });
  for (let i = 0; i < 12; i++) pencil([[-700 + i * 128, -460], [-700 + i * 128, 460]], { w: 1, col: DC.seaL, a: 0.2, pass2: false });
  for (let k = 0; k < FM_LAND.length; k++) { const P = poly(FM_LAND[k].map(([lo, la]) => FM(lo, la)), { wash: DC.land, washA: 1, w: 3, col: DC.landD, key: key + 1 + k }); shadeG(P.path, 0, -440, 0, 440, DC.landD, 0.3); hatch(P.path, P.bb, { gap: 14, a: 0.1, col: DC.landD, ang: 0.6, key: key + 5 + k, w: 1 }); }
  for (let k = 0; k < FM_SEA.length; k++) poly(FM_SEA[k].map(([lo, la]) => FM(lo, la)), { wash: DC.sea, washA: 1, w: 2.4, col: DC.landD, key: key + 8 + k });
  if (o.hl) { const [hx, hy] = FM(o.hl[0], o.hl[1]), p = 0.5 + 0.5 * Math.sin(t * 5); ell(hx, hy, 40 + p * 14, 40 + p * 14, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#fff4c0', a: 0.9 }); }
  for (const a of (o.arcs || [])) { const k = clamp((t - a.t0) / Math.max(0.1, a.t1 - a.t0)); if (k <= 0) continue; const [ax, ay] = FM(a.a[0], a.a[1]), [bx, by] = FM(a.b[0], a.b[1]), mx = (ax + bx) / 2, my = (ay + by) / 2 - 130 - Math.abs(bx - ax) * 0.1, n = Math.floor(30 * sm(k)), pts = [];
    for (let i = 0; i <= n; i++) { const u = i / 30; pts.push([(1 - u) * (1 - u) * ax + 2 * u * (1 - u) * mx + u * u * bx, (1 - u) * (1 - u) * ay + 2 * u * (1 - u) * my + u * u * by]); }
    if (pts.length > 1) pencil(pts, { w: 7, col: a.col || '#ffe08a', a: 0.95, pass2: false }); const e = pts[pts.length - 1];
    if (a.ic && INGR_C35[a.ic] && k < 1) { push(e[0], e[1] - 10, 1.7); ell(0, 0, 36, 36, { wash: '#fff4e0', washA: 0.92, w: 2.4, col: '#2a1a0a' }); INGR_C35[a.ic](1, t); pop(); } else ell(e[0], e[1], 11, 11, { wash: a.col || '#ffe08a', washA: 1, line: false }); }
  const ps = o.pinS || 1.7;
  for (const p of (o.pins || [])) { const pk = popK(t, p.t0, 0.4); if (pk <= 0) continue; const [px, py] = FM(p.lo, p.la); push(px, py, pk * ps);
    ell(0, 4, 18, 6, { wash: '#000000', washA: 0.3, line: false }); pencil([[0, 0], [0, -44]], { w: 4, col: '#2a2a2a', pass2: false }); ell(0, -52, 22, 22, { wash: p.col || '#e83a3a', washA: 1, w: 2.4, col: '#2a0a0a' }); ell(-6, -58, 6, 5, { wash: '#ffffff', washA: 0.6, line: false });
    if (p.label) { const lw = p.label.length * 15 + 26, lx = p.left ? -lw - 14 : 14; rect(lx, -92 + (p.dy || 0), lw, 34, { wash: '#fff4e0', washA: 0.95, w: 2, col: '#2a1a0a' }); txt(p.label, lx + 13, -66 + (p.dy || 0), 24, { font: 'Osw', col: '#2a1a0a', align: 'left' }); } pop(); }
  pop();
}
function phone35(x, y, s, t, o = {}) {                                      // телефон с видео «хруст»: рука не нужна; o.views — счётчик; o.snap 0..1 — плитка ломается на экране
  push(x, y, s, o.rot || 0); const key = o.key || 35800;
  rect(-110, -200, 220, 400, { wash: '#16161c', washA: 1, w: 4, col: '#000000', key }); const sc = rect(-96, -178, 192, 356, { wash: '#2a1a14', washA: 1, w: 1.4, col: '#000000', key: key + 1 });
  shadeG(sc.path, 0, -178, 0, 178, '#7a4a26', 0.5);
  barSnap(0, -40, 86, 140, 6 + (o.snap ?? 0) * 46, key + 10); glow(0, -40, 150, 'rgba(255,200,120,1)', 0.12 + 0.3 * (o.snap ?? 0));
  if (o.views !== undefined) { rect(-92, 96, 184, 66, { wash: '#000000', washA: 0.55, line: false }); txt(o.views, 0, 134, 28, { font: 'Osw', col: '#ffffff', align: 'center' }); txt('просмотров', 0, 154, 15, { font: 'Hand', col: '#e8e0d0', align: 'center' }); }
  ell(80, 40, 11, 11, { wash: '#e83a5a', washA: 1, line: false }); ell(80, 80, 11, 11, { wash: '#ffffff', washA: 0.8, line: false });
  pop();
}
const INGR_C35 = {                                                          // иконки шкалы 035 (квадрат ±30)
  milk(s, t) { barPiece(0, -6, 0.17, 0, { key: 35910 }); },
  kat(s, t) { kadayif(0, 0, 0.28, t, { n: 16, w: 70, key: 35920 }); },
  tahini(s, t) { rect(-14, -22, 28, 44, { wash: DC.tah, washA: 1, w: 1.6, col: DC.tahD }); rect(-16, -28, 32, 10, { wash: '#6a4a24', washA: 1, w: 1.4, col: DC.tahD }); pencil([[-6, -10], [-6, 14]], { w: 3, col: DC.tahL, a: 0.7, pass2: false }); },
  pista(s, t) { pistaNut(0, 0, 0.36, 0.3, { key: 35930, open: 0.5 }); },
  dubai(s, t) { for (const [bx, bh] of [[-16, 36], [-4, 54], [8, 30], [18, 40]]) rect(bx - 5, 26 - bh, 10, bh, { wash: '#d8c8a0', washA: 1, w: 1.4, col: '#3a2a1a' }); pencil([[-4, -28], [-4, -40]], { w: 2, col: '#3a2a1a', pass2: false }); },
};
Object.assign(PROPS, {
  halfBarP() { barPiece(0, -20, 0.55, 0, { key: 35960, cut: 1 }); },                 // половинка плитки в лапе (срез слоями)
  pistaP() { pistaNut(0, -20, 0.8, 0.3, { key: 35962, open: 0.5 }); },              // фисташка
  tabletP() { rect(-34, -50, 68, 90, { wash: '#b8845a', washA: 1, w: 2.6, col: '#4a2a14' }); for (let i = 0; i < 5; i++) pencil([[-24, -34 + i * 16], [-8 + (i % 2) * 20, -34 + i * 16 + 4]], { w: 3, col: '#4a2a14', pass2: false }); },
});
