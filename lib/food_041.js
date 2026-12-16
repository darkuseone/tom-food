/* 041 — еда выпуска «Спагетти болоньезе»: спагетти и тальятелле с рагу, золотая тальятелле-эталон, сковорода рагу, пармезан,
   томат, пустая корзина POMODORO, мука, корица, бутылка молока, книга 1917. Иконки шкалы INGR_C41 (квадрат ±30),
   реквизит Тома — PROPS (forkBoloP, forkBoloEP, caliperBigP, noteBoP, cinnP, creamJugP, stampBoP, milkP, flourP, spagBoxP, bookCunP, trayWedP, ladleRaguP). */
const CBO = { pasta: '#f0cc78', pastaD: '#a8702a', pastaL: '#fff2c4', sauce: '#b8321e', sauceD: '#5e1206', sauceL: '#f0683c', meat: '#6a2210', gold: '#e8b840', goldD: '#80520c', goldL: '#fff3b0', parm: '#f8eec8', basil: '#3a8a2a', terra: '#c0582a', terraD: '#6a2a10', porch: '#d88a4a' };
function spagStr(pts, w = 6, o = {}) {                                     // одна макаронина: тень + тело + блик; o.c/o.d — цвет, o.a — прозрачность
  const s = spline(pts, false, 6), a = o.a == null ? 1 : o.a;
  pencil(s, { w: w + 2.2, col: o.d || CBO.pastaD, a, pass2: false, key: o.key });
  pencil(s, { w, col: o.c || CBO.pasta, a, pass2: false, key: (o.key || 0) + 1 });
  pencil(s.slice(0, Math.max(2, Math.ceil(s.length * 0.55))), { w: Math.max(1.2, w * 0.3), col: CBO.pastaL, a: 0.7 * a, pass2: false });
}
function raguTop(x, y, rx, ry, t = 0, key = 41000) {                     // шапка рагу: глянцевый соус, крошки мяса, морковь, блики, пузыри
  const r = rng(key);
  const p = blob(ellPts(x, y, rx, ry, 0, 0, 12).map(([px, py], i) => [px + (r() - 0.5) * rx * 0.25, py + (r() - 0.5) * ry * 0.3]), { wash: CBO.sauce, washA: 1, w: 2, col: CBO.sauceD, key });
  shadeG(p.path, x - rx, y - ry, x + rx, y + ry, CBO.sauceD, 0.4); hatch(p.path, p.bb, { gap: 6, a: 0.12, col: CBO.sauceD, ang: 0.6, key: key + 1, w: 1 });
  for (let i = 0; i < 16; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.8; ell(x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d, 3 + r() * 5, 2.5 + r() * 3, { wash: i % 5 === 0 ? '#e8803a' : CBO.meat, washA: 1, w: 0.8, col: '#2a0a04', rot: r() * 3 }); }
  for (let i = 0; i < 5; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.7; ell(x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d - 2, 4 + r() * 4, 2, { wash: '#ffd8c0', washA: 0.75, line: false }); }
  const bp = (t * 0.8 + r()) % 1; if (bp < 0.5) { const bx = x + (r() - 0.5) * rx, by = y + (r() - 0.5) * ry * 0.6; ell(bx, by, 4 + bp * 14, 2 + bp * 6, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: CBO.sauceL }); }
  return p;
}
function parmSnow(x, y, w, h, n, key = 41020, t = 0, fall = 0) {          // снег пармезана (fall>0 — летит сверху)
  const r = rng(key); for (let i = 0; i < n; i++) { const yy = y + (fall ? ((r() * h + t * fall * 160) % h) : r() * h); rect(x + r() * w, yy, 3 + r() * 4, 2 + r() * 2, { wash: CBO.parm, washA: 0.95, w: 0.6, col: '#a89868' }); }
}
function basil(x, y, s = 1, rot = 0, key = 41030) {                     // листик базилика
  push(x, y, s, rot); const l = blob([[0, 0], [16, -10], [34, -4], [44, 6], [24, 12], [8, 8]], { wash: CBO.basil, washA: 1, w: 1.4, col: '#1a4a10', key }); shadeG(l.path, 0, 0, 40, 0, '#1a5a10', 0.4); pencil([[2, 2], [40, 4]], { w: 1.2, col: '#8ad070', a: 0.8, pass2: false }); pop();
}
function steamW(x, y, h, t, n = 3, key = 41040, a = 0.35) {             // пар: волнистые струйки
  for (let i = 0; i < n; i++) { const ph = (t * 0.5 + i / n) % 1, xx = x + (i - (n - 1) / 2) * 26; const pts = []; for (let k = 0; k < 6; k++) pts.push([xx + Math.sin(t * 2 + k * 1.1 + i) * 12, y - ph * h * 0.3 - k * h / 6]);
    pencil(spline(pts, false, 5), { w: 5, col: '#ffffff', a: a * Math.sin(ph * Math.PI), pass2: false, key: key + i }); }
}
function plateBo(x, y, s, o = {}) {                                      // тарелка: белая с терракотовым кантом
  push(x, y, s); ell(0, 14, 240, 70, { wash: '#000000', washA: 0.18, line: false }); const p = ell(0, 0, 230, 66, { wash: '#faf6ee', washA: 1, w: 2.4, col: '#6a5a4a', key: (o.key || 41050) });
  shadeG(p.path, 0, 66, 0, -66, '#d8ccb8', 0.45); ell(0, -2, 212, 58, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: o.rim || CBO.terra }); ell(0, 6, 150, 36, { wash: '#efe8dc', washA: 1, line: false });
  ell(-150, -30, 34, 6, { wash: '#ffffff', washA: 0.85, line: false }); pop();
}
function spagNest(x, y, s = 1, t = 0, o = {}) {                          // гнездо спагетти с рагу, пармезан, базилик, пар
  const key = o.key || 41060, r = rng(key); push(x, y, s);
  for (let i = 0; i < 16; i++) { const a0 = r() * 6.283, rr = 60 + r() * 80, pts = []; for (let k = 0; k < 7; k++) { const a = a0 + k * 0.7; pts.push([Math.cos(a) * rr * (0.8 + 0.2 * Math.sin(k)), -40 + Math.sin(a) * rr * 0.32]); }
    spagStr(pts, 6, { key: key + 10 + i * 2 }); }
  for (let i = 0; i < 4; i++) spagStr([[-150 + i * 90, -20], [-120 + i * 90, 6], [-70 + i * 90, 10]], 6, { key: key + 60 + i });
  if (!o.noSauce) raguTop(0, -66, 110, 40, t, key + 80);
  if (!o.noSauce) { parmSnow(-70, -96, 140, 40, 18, key + 90); basil(18, -112, 0.9, -0.3, key + 95); }
  if (!o.noSteam) steamW(0, -110, 220, t, 3, key + 97, 0.3);
  pop();
}
function forkBolo(x, y, s = 1, rot = 0, t = 0, o = {}) {                  // вилка с накрученными спагетти и рагу
  const key = o.key || 41100; push(x, y, s, rot);
  rect(-6, 0, 12, 150, { wash: '#c8ccd2', washA: 1, w: 1.4, col: '#4a4e58' }); for (let i = 0; i < 4; i++) rect(-18 + i * 11, -66, 6, 66, { wash: '#dde0e6', washA: 1, w: 1 });
  if (!o.empty) { for (let i = 0; i < 7; i++) spagStr([[-38, -40 + i * 8], [0, -52 + i * 8], [38, -40 + i * 8]], 6, { key: key + i * 3 });
    for (let i = 0; i < 3; i++) spagStr([[-10 + i * 10, -4], [-14 + i * 12, 40 + i * 12], [-6 + i * 6, 70 + i * 18]], 5, { key: key + 30 + i });   // свисающие хвостики
    raguTop(0, -54, 30, 14, t, key + 40); }
  pop();
}
function ragoutPan(x, y, s = 1, t = 0, o = {}) {                          // чугунная сковорода с рагу (вид сверху наискось), пузыри, пар
  const key = o.key || 41150; push(x, y, s);
  pencil([[200, -10], [380, -40]], { w: 22, col: '#1a1a1e', pass2: false }); pencil([[204, -16], [378, -46]], { w: 6, col: '#4a4a52', a: 0.8, pass2: false });
  const pn = ell(0, 0, 230, 84, { wash: '#22222a', washA: 1, w: 3, col: '#0a0a0e', key }); metalG(pn.path, -60, -30, 260, '#6a6a74', '#2a2a32', '#0a0a10', 0.7);
  ell(0, -6, 206, 70, { wash: '#16161a', washA: 1, line: false }); raguTop(0, -4, 190, 60, t, key + 5);
  for (let i = 0; i < 4; i++) { const bp = (t * 1.1 + i * 0.27) % 1, r = rng(key + 20 + i); const bx = -120 + r() * 240, by = -30 + r() * 50; ell(bx, by - bp * 4, 6 + bp * 12, 3 + bp * 5, { wash: CBO.sauceL, washA: 0.5 * (1 - bp), w: 1.2, col: CBO.sauceD }); }
  if (!o.noSteam) steamW(0, -40, 300, t, 4, key + 40, 0.28);
  pop();
}
function goldTag(pts, w, t = 0, o = {}) {                                // золотая тальятелле-лента по кривой: тело, края, блики, искры
  const c = spline(pts, false, 10), L = [], R = [];
  for (let i = 0; i < c.length; i++) { const p = c[i], q = c[Math.min(c.length - 1, i + 1)], pr = c[Math.max(0, i - 1)], dx = q[0] - pr[0], dy = q[1] - pr[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, tw = 0.65 + 0.35 * Math.cos(i * 0.5 + (o.twist || 0));
    L.push([p[0] + nx * w / 2 * tw, p[1] + ny * w / 2 * tw]); R.push([p[0] - nx * w / 2 * tw, p[1] - ny * w / 2 * tw]); }
  const P = poly(L.concat(R.reverse()), { wash: o.col || CBO.gold, washA: 1, w: 2.2, col: o.colD || CBO.goldD, key: o.key || 41200 });
  shadeG(P.path, c[0][0], c[0][1] - w, c[0][0], c[0][1] + w, o.colD || CBO.goldD, 0.35); hatch(P.path, P.bb, { gap: 8, a: 0.1, col: o.colD || CBO.goldD, ang: 0.4, key: (o.key || 41200) + 1, w: 1 });
  pencil(L.slice(1, -1), { w: 2, col: o.colL || CBO.goldL, a: 0.85, pass2: false });
  if (!o.noSpark) for (let i = 0; i < 4; i++) { const k = Math.floor(((t * 0.4 + i / 4) % 1) * (c.length - 1)), p = c[k], tw = Math.max(0, Math.sin(t * 5 + i * 2)); if (tw > 0.3) { pencil([[p[0] - 10 * tw, p[1]], [p[0] + 10 * tw, p[1]]], { w: 2, col: '#fffbe0', a: tw, pass2: false }); pencil([[p[0], p[1] - 10 * tw], [p[0], p[1] + 10 * tw]], { w: 2, col: '#fffbe0', a: tw, pass2: false }); } }
  return P;
}
function tagNest(x, y, s = 1, t = 0, o = {}) {                            // гнездо тальятелле с рагу (лапша жёлтая, не золотая)
  const key = o.key || 41250, r = rng(key); push(x, y, s);
  for (let i = 0; i < 9; i++) { const a0 = r() * 6.283, rr = 60 + r() * 70, pts = []; for (let k = 0; k < 6; k++) { const a = a0 + k * 0.8; pts.push([Math.cos(a) * rr, -40 + Math.sin(a) * rr * 0.3]); }
    goldTag(pts, 16, t, { col: CBO.pasta, colD: CBO.pastaD, colL: CBO.pastaL, noSpark: 1, key: key + i * 3, twist: i }); }
  raguTop(0, -62, 90, 32, t, key + 40); parmSnow(-50, -86, 100, 30, 12, key + 50); pop();
}
function tomatoF(x, y, r = 30, key = 41300, o = {}) {                     // томат
  const p = ell(x, y, r, r * 0.86, { wash: '#d8301e', washA: 1, w: 2, col: '#5a0a04', key }); shadeG(p.path, x + r, y + r, x - r, y - r, '#7a0a04', 0.4);
  ell(x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.15, { wash: '#ffc0a8', washA: 0.8, line: false, rot: -0.5 });
  for (let i = 0; i < 5; i++) { const a = -1.57 + (i - 2) * 0.6; pencil([[x, y - r * 0.8], [x + Math.cos(a) * r * 0.5, y - r * 0.8 + Math.sin(a) * r * 0.25 + 4]], { w: 3, col: '#3a7a2a', pass2: false }); }
  if (o.cross) { pencil([[x - r, y - r], [x + r, y + r]], { w: 6, col: '#e02020', pass2: false }); pencil([[x + r, y - r], [x - r, y + r]], { w: 6, col: '#e02020', pass2: false }); }
}
function basketBo(x, y, s = 1, o = {}) {                                 // плетёная корзина с ценником (o.label), o.full — с томатами
  const key = o.key || 41320; push(x, y, s); ell(0, 10, 130, 22, { wash: '#000000', washA: 0.2, line: false });
  const b = poly([[-120, -80], [120, -80], [96, 10], [-96, 10]], { wash: '#b88848', washA: 1, w: 2.4, col: '#4a2a0a', key }); shadeG(b.path, -120, 0, 120, 0, '#6a4214', 0.4);
  for (let i = 0; i < 6; i++) pencil([[-116 + i * 2, -66 + i * 14], [116 - i * 2, -66 + i * 14]], { w: 2, col: '#7a5220', a: 0.7, pass2: false });
  for (let i = 0; i < 9; i++) pencil([[-110 + i * 27, -80], [-90 + i * 23, 10]], { w: 1.6, col: '#6a4214', a: 0.6, pass2: false });
  ell(0, -80, 120, 16, { wash: o.full ? '#8a2a10' : '#3a2410', washA: 1, w: 2.2, col: '#4a2a0a' });
  if (o.full) for (let i = 0; i < 5; i++) tomatoF(-70 + i * 35, -92 - (i % 2) * 10, 24, key + 10 + i);
  pencil(spline([[-110, -80], [-60, -170], [60, -170], [110, -80]], false, 10), { w: 7, col: '#8a5a24', pass2: false });
  if (o.label) { push(70, -40, 1, 0.12); pencil([[-40, -24], [-58, -48]], { w: 1.4, col: '#3a2a1a', pass2: false }); const tg = rect(-44, -26, 104, 44, { wash: '#fff6d8', washA: 1, w: 1.8, col: '#6a4a1a' });
    txt(o.label, 8, 8, fitSize(o.label, 26, 'Osw', 92), { font: 'Osw', col: '#b8241e', align: 'center' }); if (o.hb) hudBox(o.hb, -44, -26, 60, 18); pop(); }
  pop();
}
function milkBottle(x, y, s = 1, key = 41350) {                          // стеклянная бутылка молока с крышкой из фольги
  push(x, y, s); const g = blob([[-26, 0], [-28, -90], [-16, -120], [-14, -150], [14, -150], [16, -120], [28, -90], [26, 0]], { wash: '#fbfbf6', washA: 1, w: 2, col: '#6a7a8a', key });
  shadeG(g.path, 28, 0, -10, 0, '#b8c4d0', 0.5); rect(-16, -164, 32, 16, { wash: '#4a8ad8', washA: 1, w: 1.6, col: '#1a3a6a' }); pencil([[-18, -130], [-20, -20]], { w: 4, col: '#ffffff', a: 0.9, pass2: false });
  rect(-22, -76, 44, 30, { wash: '#4a8ad8', washA: 0.9, w: 1.2, col: '#1a3a6a' }); txt('LATTE', 0, -55, 14, { font: 'Osw', col: '#ffffff', align: 'center' }); pop();
}
function flourSack(x, y, s = 1, o = {}) {                                // мешок муки FARINA
  push(x, y, s); const b = blob([[-70, 0], [-80, -110], [-60, -170], [-30, -186], [30, -186], [60, -170], [80, -110], [70, 0]], { wash: '#eee4cc', washA: 1, w: 2.4, col: '#6a5a3a', key: o.key || 41370 });
  shadeG(b.path, 80, 0, -30, 0, '#b8a880', 0.5); hatch(b.path, b.bb, { gap: 7, a: 0.12, col: '#8a7a5a', ang: 1.3, key: (o.key || 41370) + 1, w: 1 });
  pencil([[-40, -186], [-20, -200], [20, -200], [40, -186]], { w: 3, col: '#6a5a3a', pass2: false }); txt(o.label || 'FARINA', 0, -80, fitSize(o.label || 'FARINA', 30, 'Osw', 110), { font: 'Osw', col: '#5a3a14', align: 'center' });
  for (let i = 0; i < 6; i++) { const r = rng((o.key || 41370) + 9 + i); ell(-60 + r() * 120, -186 - r() * 10, 4, 2, { wash: '#ffffff', washA: 0.9, line: false }); }
  pop();
}
function cinnJar(x, y, s = 1, o = {}) {                                  // банка корицы CANNELLA с палочками
  push(x, y, s); for (let i = 0; i < 5; i++) { const xx = -20 + i * 10; rect(xx - 5, -150 - (i % 2) * 14, 10, 90, { wash: '#8a4a1a', washA: 1, w: 1.2, col: '#3a1a08' }); pencil([[xx - 2, -146 - (i % 2) * 14], [xx - 2, -70]], { w: 1.4, col: '#c07a3a', pass2: false }); }
  const j = rect(-40, -96, 80, 96, { wash: '#dfe8e4', washA: 0.55, w: 2, col: '#4a5a5a', key: o.key || 41390 }); shadeG(j.path, 40, 0, -20, 0, '#8aa0a0', 0.3); rect(-30, -70, 60, 30, { wash: '#f4ead0', washA: 1, w: 1.2, col: '#6a4a1a' });
  txt('CANNELLA', 0, -50, fitSize('CANNELLA', 15, 'Osw', 54), { font: 'Osw', col: '#6a2a0a', align: 'center' }); pencil([[-30, -90], [-30, -10]], { w: 3, col: '#ffffff', a: 0.6, pass2: false }); pop();
}
function bookCun(x, y, s = 1, t = 0, o = {}) {                           // книга 1917: «PRACTICAL ITALIAN RECIPES FOR AMERICAN KITCHENS»; o.open 0..1, o.hl — подсветка строки
  const op = o.open || 0; push(x, y, s);
  if (op < 0.5) { const c = rect(-110, -150, 220, 300, { wash: '#7a2a24', washA: 1, w: 2.4, col: '#2a0a08', key: o.key || 41410 }); shadeG(c.path, 110, 0, -60, 0, '#3a0a08', 0.4); rect(-94, -134, 188, 268, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#d8b060' });
    for (const [s0, yy, sz] of [['PRACTICAL', -80, 26], ['ITALIAN RECIPES', -46, 20], ['FOR AMERICAN', -16, 18], ['KITCHENS', 12, 22], ['1917', 90, 30]]) txt(s0, 0, yy, fitSize(s0, sz, 'Osw', 170), { font: 'Osw', col: '#f0d890', align: 'center' }); }
  else { for (const sd of [-1, 1]) { const pg = poly([[0, -150], [sd * 220, -140], [sd * 220, 150], [0, 160]], { wash: '#f6ecd0', washA: 1, w: 2, col: '#6a5a3a', key: (o.key || 41410) + (sd > 0 ? 3 : 4) }); shadeG(pg.path, 0, 0, sd * 220, 0, '#c8b890', 0.3);
      for (let i = 0; i < (sd > 0 ? 5 : 9); i++) pencil([[sd * 24, -116 + i * 28], [sd * 196, -112 + i * 28]], { w: 1.6, col: '#5a4a3a', a: 0.5, pass2: false }); }
    txt('BOLOGNESE SAUCE', -110, -122, fitSize('BOLOGNESE SAUCE', 18, 'Osw', 180), { font: 'Osw', col: '#5a1a0a', align: 'center' });
    const hl = o.hl || 0; if (hl > 0) { ctx.save(); ctx.globalAlpha = 0.6 * hl; ctx.fillStyle = '#ffe24a'; ctx.fillRect(20, 14, 196 * hl, 40); ctx.fillRect(20, 62, 196 * clamp(hl * 2 - 1), 40); ctx.restore(); }   // 041: строка крупно, в две строки
    txt('macaroni or', 118, 46, fitSize('macaroni or', 36, 'Hand', 186), { font: 'Hand', col: '#2a1a0a', align: 'center' }); txt('spaghetti', 118, 94, fitSize('spaghetti', 40, 'Hand', 186), { font: 'Hand', col: '#8a1a0a', align: 'center' }); pencil([[0, -150], [0, 160]], { w: 3, col: '#8a7a5a', pass2: false }); }
  pop();
}
function spagBox(x, y, s = 1, o = {}) {                                  // синяя бумажная пачка спагетти 1917
  push(x, y, s, o.rot || 0); const b = rect(-34, -200, 68, 200, { wash: '#2a4a8a', washA: 1, w: 2.2, col: '#0a1a3a', key: o.key || 41440 }); shadeG(b.path, 34, 0, -20, 0, '#0a1a4a', 0.4);
  rect(-28, -150, 56, 70, { wash: '#f4e8c8', washA: 1, w: 1.2, col: '#0a1a3a' }); txt('SPA-', 0, -124, 18, { font: 'Osw', col: '#b8241e', align: 'center' }); txt('GHETTI', 0, -98, fitSize('GHETTI', 18, 'Osw', 50), { font: 'Osw', col: '#b8241e', align: 'center' });
  for (let i = 0; i < 6; i++) pencil([[-24 + i * 9, -200], [-24 + i * 9, -236]], { w: 3, col: CBO.pasta, pass2: false }); pop();
}
const INGR_C41 = {                                                          // иконки шкалы 041 (квадрат ±30)
  flour(s, t) { flourSack(0, 26, 0.26, { key: 41500 }); },
  cinn(s, t) { for (let i = 0; i < 3; i++) { push(-12 + i * 12, 0, 1, 0.3); rect(-5, -24, 10, 48, { wash: '#8a4a1a', washA: 1, w: 1.4, col: '#3a1a08' }); pencil([[-1, -20], [-1, 20]], { w: 1.4, col: '#c07a3a', pass2: false }); pop(); } },
  butter(s, t) { const b = poly([[-26, 0], [-14, -14], [26, -14], [26, 10], [-26, 10]], { wash: '#f8e07a', washA: 1, w: 1.6, col: '#8a6a10' }); shadeG(b.path, 26, 0, -20, 0, '#c8a030', 0.4); pencil([[-24, 0], [24, 0]], { w: 1.2, col: '#c8a030', pass2: false }); },
  spag(s, t) { for (let i = 0; i < 5; i++) spagStr([[-24, -18 + i * 9], [0, -24 + i * 9], [24, -18 + i * 9]], 4, { key: 41520 + i }); raguTop(0, -20, 12, 6, t, 41530); },
  milk(s, t) { milkBottle(0, 28, 0.34, 41540); },
  cream(s, t) { const j = blob([[-18, 22], [-20, -6], [-14, -20], [14, -20], [20, -6], [18, 22]], { wash: '#fbf6ea', washA: 1, w: 1.6, col: '#7a6a5a' }); shadeG(j.path, 20, 0, -10, 0, '#c8bca8', 0.4); pencil(spline([[18, -8], [30, -2], [20, 10]], false, 5), { w: 3, col: '#7a6a5a', pass2: false }); ell(0, -20, 14, 4, { wash: '#fffdf8', washA: 1, w: 1 }); },
  wine(s, t) { const g = blob([[-14, 28], [14, 28], [4, 22], [4, 4], [18, -6], [20, -26], [-20, -26], [-18, -6], [-4, 4], [-4, 22]], { wash: '#f4f0f8', washA: 0.6, w: 1.6, col: '#5a4a6a' }); blob([[-18, -14], [18, -14], [16, -6], [4, 2], [-4, 2], [-16, -6]], { wash: '#8a1a2a', washA: 1, line: false }); },
  tagl(s, t) { goldTag([[-26, 10], [-8, -10], [10, 6], [26, -12]], 14, t, { noSpark: 1, key: 41560 }); }
};
Object.assign(PROPS, {
  forkBoloP(t) { forkBolo(0, 0, 0.7, -0.25, t || 0, { key: 41600 }); },
  forkBoloEP(t) { forkBolo(0, 0, 0.7, -0.25, t || 0, { key: 41600, empty: 1 }); },
  caliperBigP() { push(0, -10, 1.3); pencil([[0, 20], [0, -210]], { w: 12, col: '#b8bec4' }); for (const yy of [-210, -110]) { const j = poly([[0, yy], [84, yy], [84, yy + 16], [0, yy + 16]], { wash: '#d8dce0', washA: 1, w: 2, col: '#3a3e44' }); }
    for (let i = 0; i < 10; i++) pencil([[-6, -190 + i * 18], [6, -190 + i * 18]], { w: 1.4, col: '#2a2e34', pass2: false }); pop(); },
  noteBoP() { push(0, -60, 1, 0.12); const n = rect(-46, -60, 92, 112, { wash: '#f8f2e0', washA: 1, w: 1.6, col: '#5a4a3a' }); for (let i = 0; i < 5; i++) pencil([[-34, -34 + i * 18], [34, -34 + i * 18]], { w: 1.2, col: '#3a6ab0', a: 0.6, pass2: false });
    for (let i = 0; i < 6; i++) ell(-34 + i * 14, -62, 3, 5, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: '#2a2a2a' }); txt('FAKE?', 0, -10, 22, { font: 'Hand', col: '#c8241e', align: 'center' }); pop(); },
  cinnP() { push(0, 40, 0.7, 0.5); cinnJar(0, 0, 1, { key: 41620 }); pop(); },
  creamJugP(t) { push(0, -10, 0.8, 0.6); const j = blob([[-30, 0], [-34, -60], [-20, -90], [24, -90], [36, -64], [30, 0]], { wash: '#fbf6ea', washA: 1, w: 2, col: '#6a5a4a', key: 41630 }); shadeG(j.path, 30, 0, -10, 0, '#c8bca8', 0.4);
    pencil(spline([[30, -70], [56, -60], [34, -20]], false, 6), { w: 6, col: '#6a5a4a', pass2: false }); pencil(spline([[-22, -90], [-46, -104], [-60, -90]], false, 6), { w: 8, col: '#fffdf6', pass2: false }); pop(); },
  milkP() { push(0, 40, 0.75); milkBottle(0, 0, 1, 41640); pop(); },
  spagBoxP() { push(0, 60, 0.75); spagBox(0, 0, 1, { key: 41650 }); pop(); },
  ladleRaguP(t) { push(0, 0, 0.8); pencil([[0, 40], [0, -150]], { w: 9, col: '#8a5a2a' }); const b = ell(0, -170, 40, 26, { wash: '#a86a30', washA: 1, w: 2, col: '#3a1a08' }); raguTop(0, -176, 30, 12, t || 0, 41660); pop(); },
  stampBoP() { push(0, 10, 0.8); rect(-16, -110, 32, 90, { wash: '#5a3a1a', washA: 1, w: 2, col: '#1a0a04' }); ell(0, -116, 28, 18, { wash: '#7a4a24', washA: 1, w: 2 }); rect(-46, -24, 92, 26, { wash: '#b8241e', washA: 1, w: 2, col: '#4a0a04' }); pop(); },
  trayWedP(t) { push(0, -30, 0.62); ell(0, 0, 230, 46, { wash: '#d8dce0', washA: 1, w: 2.4, col: '#3a3e44' }); plateBo(0, -14, 0.8, { key: 41670 }); spagNest(0, -30, 0.7, t || 0, { key: 41680 }); pop(); }
});
