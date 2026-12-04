/* 032 — еда выпуска «Шоколад»: стручок и боб какао (в т. ч. фальшивый — пустая шкурка с глиной), дерево какао с плодами на стволе, плитка (тёмная/молочная, глянец, укус, фольга),
   ацтекский кувшин для пены и струя с высоты, метате, индейка, тамаль в листе кукурузы, весы, испанская шоколатера с мешалкой-молинильо, сахарная голова, корица,
   банка сгущёнки, конш Линдта (гранитное корыто с катками), чашка горячего шоколада. Реквизит Тома — PROPS, иконки шкалы — INGR_C32. */
const CH = { dark: '#4a2414', darkD: '#200a04', darkL: '#8a4a28', milk: '#8a5430', milkD: '#4a2410', milkL: '#c08458', pod: '#e8a028', podD: '#a8541a', podR: '#b8361a', pulp: '#f6efe2',
  bean: '#6a3a22', beanD: '#2e140a', beanL: '#a0623a', clay: '#b8825a', clayD: '#7a4a2a', sugar: '#fbf8f0', cin: '#9a4a1e', cinD: '#5a2408', foil: '#d8dce4', foilD: '#8a909c', wrap: '#c8241a', jade: '#2aa88a', copper: '#c86a3a', copperD: '#6a2a10', granite: '#8a8890', graniteD: '#4a4850' };
function cacaoBean(x, y, s, rot = 0, o = {}) {                                // боб какао: миндалевидный, бороздка, блик; o.fake — пустая шкурка, набитая глиной (разлом); o.open — показать разлом
  push(x, y, s, rot); const key = o.key || 32000;
  const p = blob([[-36, 0], [-24, -20], [0, -26], [26, -18], [38, 0], [24, 20], [0, 26], [-26, 18]], { wash: CH.bean, washA: 1, w: 2, col: CH.beanD, key });
  shadeG(p.path, 0, 26, 0, -26, CH.beanD, 0.55); pencil(spline([[-28, 2], [0, -4], [28, 2]], false, 5), { w: 2, col: CH.beanD, a: 0.8, pass2: false }); pencil([[-16, -14], [10, -18]], { w: 4, col: CH.beanL, a: 0.7, pass2: false });
  if (o.fake) { const k = o.open == null ? 1 : o.open; const c = blob([[-10, -18 - k * 6], [16, -16 - k * 8], [22, 6], [-4, 10]], { wash: CH.clay, washA: 1, w: 1.6, col: CH.clayD, key: key + 1 });
    hatch(c.path, bbOf([[-10, -26], [22, 10]]), { gap: 4, a: 0.35, col: CH.clayD, ang: 0.7, key: key + 2, w: 1 }); for (let i = 0; i < 4; i++) ell(-2 + i * 6, -8 + (i % 2) * 6, 2, 2, { wash: '#e8c8a0', washA: 0.8, line: false }); }
  pop();
}
function cacaoPod(x, y, s, t, o = {}) {                                         // стручок какао: рёбра, жёлто-оранжевый (o.col), o.open — разрезан: белая мякоть и бобы; o.rot
  push(x, y, s, o.rot || 0); const key = o.key || 32010, c = o.col || CH.pod;
  if (o.open) {
    const sh = blob([[-30, -110], [-70, -60], [-78, 30], [-44, 110], [0, 124], [10, 60], [6, -60]], { wash: c, washA: 1, w: 2.4, col: CH.podD, key }); shadeG(sh.path, -78, 0, 10, 0, CH.podD, 0.5);
    const pu = blob([[-14, -90], [-52, -50], [-58, 30], [-32, 96], [-4, 100], [-4, -60]], { wash: CH.pulp, washA: 1, w: 1.6, col: '#b8ae98', key: key + 1 });
    for (let i = 0; i < 6; i++) cacaoBean(-28, -56 + i * 28, 0.42, 0.2, { key: key + 2 + i });
  } else {
    const p = blob([[0, -130], [-50, -90], [-66, 0], [-50, 90], [0, 130], [50, 90], [66, 0], [50, -90]], { wash: c, washA: 1, w: 2.6, col: CH.podD, key });
    shadeG(p.path, -66, 0, 66, 0, CH.podD, 0.55); for (let i = -3; i <= 3; i++) pencil(spline([[i * 6, -124], [i * 18, 0], [i * 6, 124]], false, 6), { w: 2, col: CH.podD, a: 0.55, pass2: false });
    pencil(spline([[-36, -80], [-46, -10], [-34, 60]], false, 5), { w: 6, col: '#fff0b0', a: 0.5, pass2: false }); pencil([[0, -130], [4, -150]], { w: 8, col: '#5a3a1a', pass2: false });
  }
  pop();
}
function cacaoTree(x, y, s, t, o = {}) {                                        // дерево какао: тонкий ствол, плоды растут прямо на стволе, большие глянцевые листья
  push(x, y, s); const key = o.key || 32030, r = rng(key);
  const tr = poly([[-22, 0], [-16, -300], [-60, -420], [-40, -430], [0, -330], [40, -440], [60, -430], [18, -300], [22, 0]], { wash: '#6a4a30', washA: 1, w: 2.4, col: '#2a1a0a', key }); shadeG(tr.path, -22, 0, 22, 0, '#2a1a0a', 0.5);
  hatch(tr.path, bbOf([[-60, -440], [60, 0]]), { gap: 7, a: 0.25, col: '#2a1a0a', ang: 1.5, key: key + 1, w: 1 });
  for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = 90 + r() * 120, lx = Math.cos(a) * d * 1.3, ly = -470 + Math.sin(a) * d * 0.6, rr = r() * 6.28 + Math.sin(t + i) * 0.04;
    push(lx, ly, 1, rr); const l = blob([[-70, 0], [-20, -22], [60, -6], [74, 0], [60, 8], [-20, 22]], { wash: i % 3 ? '#3a7a2a' : '#5a9a3a', washA: 1, w: 1.6, col: '#143a0a', key: key + 2 + i }); shadeG(l.path, 0, 22, 0, -22, '#143a0a', 0.4); pencil([[-60, 0], [62, 0]], { w: 1.2, col: '#a8d878', a: 0.6, pass2: false }); pop(); }
  const P = o.pods || [[-24, -120, CH.pod], [26, -190, CH.podR], [-20, -250, '#d8c030'], [24, -80, CH.pod]];
  P.forEach(([px, py, c], i) => cacaoPod(px, py, 0.42, t, { col: c, rot: px < 0 ? 0.3 : -0.3, key: key + 20 + i }));
  pop();
}
function chocBar(x, y, s, t, o = {}) {                                          // плитка: o.cols×o.rows долек, глянец, o.milk — молочная, o.bite — откушен угол, o.wrap 0..1 — обёртка+фольга снизу, o.rough — грубая (Фрай), o.rot
  push(x, y, s, o.rot || 0); const key = o.key || 32050, C = o.cols || 4, R = o.rows || 6, cw = 52, rh = 46, W = C * cw, H = R * rh, base = o.milk ? CH.milk : CH.dark, d = o.milk ? CH.milkD : CH.darkD, l = o.milk ? CH.milkL : CH.darkL;
  ctx.save(); if (o.bite) { ctx.beginPath(); ctx.rect(-W / 2 - 4, -H / 2 - 4, W + 8, H + 8); for (let i = 0; i < 7; i++) ctx.arc(W / 2 - 10 - i * 12, -H / 2 + 10 + Math.sin(i) * 6, 18, 0, 6.28); ctx.clip('evenodd'); }
  const b = rect(-W / 2, -H / 2, W, H, { wash: base, washA: 1, w: 2.4, col: d, key }); shadeG(b.path, -W / 2, -H / 2, W / 2, H / 2, d, 0.45);
  for (let i = 0; i < C; i++) for (let j = 0; j < R; j++) { const x0 = -W / 2 + i * cw + 5, y0 = -H / 2 + j * rh + 5; rect(x0, y0, cw - 10, rh - 10, { wash: base, washA: 1, w: 1.4, col: d });
    pencil([[x0 + 2, y0 + 2], [x0 + cw - 12, y0 + 2]], { w: 2, col: l, a: 0.8, pass2: false }); pencil([[x0 + cw - 12, y0 + 2], [x0 + cw - 12, y0 + rh - 12]], { w: 2, col: d, a: 0.6, pass2: false }); }
  if (o.rough) { const r = rng(key + 3); for (let i = 0; i < 40; i++) ell(-W / 2 + r() * W, -H / 2 + r() * H, 2 + r() * 2, 2, { wash: i % 2 ? '#7a5a3a' : '#2a1206', washA: 0.8, line: false }); }
  pencil([[-W / 2 + 10, -H / 2 + 14], [-W / 2 + 18, H / 2 - 20]], { w: 6, col: '#ffffff', a: o.rough ? 0.12 : 0.35, pass2: false });
  ctx.restore();
  if (o.wrap) { const wh = H * 0.55 * o.wrap; rect(-W / 2 - 6, H / 2 - wh - 10, W + 12, 16, { wash: CH.foil, washA: 1, w: 1.4, col: CH.foilD }); const w = rect(-W / 2 - 8, H / 2 - wh, W + 16, wh + 8, { wash: o.wrapCol || CH.wrap, washA: 1, w: 2, col: '#4a0806', key: key + 5 });
    shadeG(w.path, -W / 2, 0, W / 2, 0, '#4a0806', 0.4); if (o.label && wh > 60) { ctx.save(); if (o.mirror) ctx.scale(-1, 1); txt(o.label, 0, H / 2 - wh / 2 + 14, 34, { font: 'Osw', col: '#fff4e0' }); ctx.restore(); } }
  pop();
}
function frothJug(x, y, s, t, o = {}) {                                          // ацтекский расписной кувшин (o.tilt — наклон для струи), пена сверху (o.froth)
  push(x, y, s, o.tilt || 0); const key = o.key || 32070;
  const j = shape(spline([[-40, -120], [-48, -100], [-80, -40], [-70, 40], [-40, 70], [40, 70], [70, 40], [80, -40], [48, -100], [40, -120]], false, 8), { wash: '#c8683a', washA: 1, w: 2.6, col: '#3a1408', key });
  shadeG(j.path, -80, 0, 60, 0, '#5a1a08', 0.5); rect(-76, -30, 152, 16, { wash: '#1a1a1a', washA: 1, line: false }); for (let i = 0; i < 7; i++) pencil([[-66 + i * 20, -8], [-58 + i * 20, 14], [-50 + i * 20, -8]], { w: 3, col: '#f2e6c8', pass2: false });
  ell(0, -120, 40, 10, { wash: CH.darkD, washA: 1, w: 2, col: '#3a1408' });
  if (o.froth) { for (let i = 0; i < 7; i++) ell(-30 + i * 10, -128 - Math.abs(i - 3) * -2 - Math.sin(t * 3 + i) * 2, 12, 9, { wash: '#c8a07a', washA: 1, w: 1, col: '#7a4a2a' }); }
  pop();
}
function pourStream(x0, y0, x1, y1, t, o = {}) {                                 // струя шоколада сверху вниз, колышется; o.w — толщина, o.col
  const P = []; for (let i = 0; i <= 10; i++) { const k = i / 10; P.push([x0 + (x1 - x0) * k + Math.sin(t * 9 + k * 6) * 3 * k, y0 + (y1 - y0) * k]); }
  pencil(P, { w: o.w || 14, col: o.col || CH.dark, pass2: false }); pencil(P.map(([a, b]) => [a - 3, b]), { w: 3, col: '#c88a5a', a: 0.6, pass2: false });
  for (let i = 0; i < 4; i++) { const ph = (t * 1.7 + i * 0.25) % 1; ell(x1 + Math.cos(i * 2) * 30 * ph, y1 - 10 * Math.sin(ph * 3.14), 4, 4, { wash: o.col || CH.dark, washA: 1 - ph, line: false }); }
}
function metate(x, y, s, t, o = {}) {                                           // каменная зернотёрка на трёх ножках + курант, на ней тёртое какао
  push(x, y, s); const key = o.key || 32080;
  const m = poly([[-130, -30], [130, -50], [140, -20], [-140, 0]], { wash: '#6a6670', washA: 1, w: 2.4, col: '#1a1820', key }); shadeG(m.path, 0, -50, 0, 0, '#1a1820', 0.5);
  for (const lx of [-100, 0, 100]) poly([[lx - 14, -6], [lx + 14, -10], [lx + 10, 40], [lx - 10, 40]], { wash: '#5a5660', washA: 1, w: 2, col: '#1a1820' });
  blob([[-60, -42], [40, -48], [50, -40], [-50, -32]], { wash: CH.dark, washA: 1, w: 1.4, col: CH.darkD });
  const mx = Math.sin(t * 3) * 30; push(mx, -60, 1, -0.05); const r = rect(-80, -14, 160, 28, { wash: '#7a7680', washA: 1, w: 2, col: '#1a1820', key: key + 1 }); shadeG(r.path, 0, -14, 0, 14, '#1a1820', 0.5); pop();
  pop();
}
function turkey(x, y, s, t, o = {}) {                                           // индейка: веер хвоста с полосами, бурое тело, голова сине-красная, серёжка; o.flip, o.gobble — разинут клюв, o.price — бирка «100»
  push(x, y, s); if (o.flip) ctx.scale(-1, 1); const key = o.key || 32090, sh = o.gobble ? Math.sin(t * 20) * 4 : 0;
  for (let i = 0; i < 9; i++) { const a = -1.9 + i * 0.22; push(30, -70, 1, a); const f = blob([[0, 0], [-18, -60], [0, -130], [18, -60]], { wash: i % 2 ? '#6a3a1a' : '#8a5428', washA: 1, w: 1.6, col: '#2a1206', key: key + i });
    pencil([[-12, -100], [12, -100]], { w: 5, col: '#e8d8b0', pass2: false }); pencil([[-8, -116], [8, -116]], { w: 3, col: '#2a1206', pass2: false }); pop(); }
  const b = blob([[-70, -60], [-20, -96], [50, -80], [80, -30], [50, 20], [-40, 20], [-80, -10]], { wash: '#4a2a14', washA: 1, w: 2.4, col: '#1a0a04', key: key + 10 });
  shadeG(b.path, 0, -96, 0, 20, '#1a0a04', 0.5); hatch(b.path, bbOf([[-80, -96], [80, 20]]), { gap: 7, a: 0.3, col: '#c89a5a', ang: 2.2, key: key + 11, w: 1 });
  pencil(spline([[-60, -60], [-90, -110], [-96, -150]], false, 6), { w: 14, col: '#8aa8d8', pass2: false });
  push(-96, -160 + sh, 1); ell(0, 0, 22, 20, { wash: '#8ab0e0', washA: 1, w: 2, col: '#1a2a4a' }); ell(-6, -4, 4, 4, { wash: '#000000', washA: 1, line: false });
  poly([[-20, 0], [-38, o.gobble ? -6 : 2], [-20, 8]], { wash: '#e8c070', washA: 1, w: 1.4 }); if (o.gobble) poly([[-20, 8], [-36, 16], [-20, 12]], { wash: '#e8c070', washA: 1, w: 1.4 });
  blob([[-18, 6], [-24, 40], [-12, 48], [-8, 14]], { wash: '#d8201a', washA: 1, w: 1.4, col: '#6a0404' }); blob([[-4, -18], [0, -34], [6, -18]], { wash: '#d8201a', washA: 1, w: 1.2 }); pop();
  for (const lx of [-20, 20]) pencil([[lx, 18], [lx - 4, 70], [lx - 20, 80]], { w: 5, col: '#c88a3a', pass2: false });
  if (o.price) { push(60, -10, 1, 0.2); rect(-34, -20, 68, 40, { wash: '#f4ead0', washA: 1, w: 1.6 }); txt(o.price, 0, 10, 26, { font: 'Osw', col: '#5a2a10' }); pop(); }
  pop();
}
function tamale(x, y, s, rot = 0, o = {}) {                                    // тамаль в листе кукурузы, завязан, из середины желтеет масса
  push(x, y, s, rot); const key = o.key || 32100;
  const h = blob([[-70, 0], [-30, -30], [40, -30], [80, -6], [40, 30], [-30, 30]], { wash: '#e8d8a0', washA: 1, w: 2, col: '#8a7a3a', key }); shadeG(h.path, 0, -30, 0, 30, '#8a7a3a', 0.4);
  for (let i = 0; i < 5; i++) pencil([[-60 + i * 30, -24], [-50 + i * 30, 24]], { w: 1.2, col: '#a8984a', a: 0.6, pass2: false });
  ell(4, 0, 30, 14, { wash: '#f0c040', washA: 1, w: 1.2, col: '#a87a10' }); pencil([[-40, -26], [-40, 26]], { w: 4, col: '#8a7a3a', pass2: false }); pencil([[50, -24], [50, 24]], { w: 4, col: '#8a7a3a', pass2: false });
  pop();
}
function balanceScale(x, y, s, t, o = {}) {                                     // рычажные весы: o.tip (−1..1) — перевес, o.L / o.R — функции (cx, cy) рисуют груз на чашах
  push(x, y, s); const key = o.key || 32110, a = (o.tip || 0) * 0.18 + Math.sin(t * 2) * 0.01;
  poly([[-20, 0], [20, 0], [10, -300], [-10, -300]], { wash: '#a87a3a', washA: 1, w: 2.2, col: '#3a2408', key }); rect(-70, -10, 140, 20, { wash: '#7a5428', washA: 1, w: 2 });
  push(0, -300, 1, a); rect(-220, -8, 440, 16, { wash: '#c89a4a', washA: 1, w: 2, col: '#3a2408' }); pop(); ell(0, -300, 14, 14, { wash: '#e8c860', washA: 1, w: 2 });
  for (const sd of [-1, 1]) { const px = sd * 210 * Math.cos(a), py = -300 + sd * 210 * Math.sin(a);
    pencil([[px, py], [px - 70, py + 120]], { w: 1.6, col: '#3a2408', pass2: false }); pencil([[px, py], [px + 70, py + 120]], { w: 1.6, col: '#3a2408', pass2: false });
    const p = blob([[px - 90, py + 120], [px + 90, py + 120], [px + 60, py + 150], [px - 60, py + 150]], { wash: '#d8a848', washA: 1, w: 2, col: '#5a3a08', key: key + (sd + 2) }); shadeG(p.path, px, py + 120, px, py + 150, '#5a3a08', 0.5);
    const f = sd < 0 ? o.L : o.R; if (f) f(px, py + 120); }
  pop();
}
function chocolatera(x, y, s, t, o = {}) {                                      // испанская медная шоколатера с ручкой-стержнем и мешалкой-молинильо (o.spin — крутят), пена, пар
  push(x, y, s); const key = o.key || 32120;
  const p = shape(spline([[-50, -150], [-60, -110], [-90, -30], [-80, 40], [-50, 60], [50, 60], [80, 40], [90, -30], [60, -110], [50, -150]], false, 8), { wash: CH.copper, washA: 1, w: 2.6, col: CH.copperD, key });
  shadeG(p.path, -90, 0, 60, 0, CH.copperD, 0.55); pencil(spline([[-60, -80], [-70, -10], [-56, 40]], false, 5), { w: 8, col: '#ffc8a0', a: 0.55, pass2: false });
  pencil([[80, -40], [180, -70]], { w: 14, col: '#3a2010', pass2: false }); ell(0, -150, 50, 12, { wash: '#c8a07a', washA: 1, w: 2, col: CH.copperD });
  const sp = o.spin ? t * 14 : 0; push(0, -150, 1, Math.sin(sp) * 0.08); pencil([[0, 0], [0, -170]], { w: 8, col: '#8a5a2a', pass2: false });
  for (let i = 0; i < 3; i++) ell(0, -10 - i * 16, 26 - i * 4, 7, { wash: '#a87040', washA: 1, w: 1.4, col: '#4a2a10' }); ell(0, -176, 10, 10, { wash: '#a87040', washA: 1, w: 1.4 }); pop();
  if (o.steam !== false) steamWisps(0, -170, 0.8, t, 3, key + 5, 0.4);
  pop();
}
function sugarLoaf(x, y, s, o = {}) {                                           // сахарная голова: белый конус, синяя бумага снизу, бечёвка; o.key
  push(x, y, s); const key = o.key || 32130;
  const c = poly([[-60, 0], [-8, -200], [8, -200], [60, 0]], { wash: CH.sugar, washA: 1, w: 2.2, col: '#a8a49a', key }); shadeG(c.path, -60, 0, 60, 0, '#c8c4ba', 0.5);
  poly([[-62, 0], [-48, -60], [48, -60], [62, 0]], { wash: '#2a4aa8', washA: 1, w: 2, col: '#0a1a4a' }); pencil([[-50, -40], [50, -40]], { w: 2, col: '#e8c860', pass2: false });
  for (let i = 0; i < 6; i++) ell(-20 + i * 8, -90 - i * 14, 2, 2, { wash: '#ffffff', washA: 1, line: false }); pop();
}
function cinnamonSticks(x, y, s, o = {}) {                                     // пучок палочек корицы со скрутками, перевязан
  push(x, y, s, o.rot || 0); for (let i = 0; i < 4; i++) { const dx = -24 + i * 16; const r = rect(dx - 7, -90, 14, 180, { wash: i % 2 ? CH.cin : '#a85a2a', washA: 1, w: 1.6, col: CH.cinD, key: (o.key || 32140) + i });
    shadeG(r.path, dx - 7, 0, dx + 7, 0, CH.cinD, 0.5); pencil(spline([[dx - 6, -90], [dx, -84], [dx + 6, -90]], false, 4), { w: 2, col: CH.cinD, pass2: false }); }
  pencil([[-34, 0], [34, 0]], { w: 4, col: '#c8a868', pass2: false }); pop();
}
function milkCan(x, y, s, t, o = {}) {                                          // жестяная банка сгущёнки 1870-х: бумажная этикетка (o.label), o.drip — течёт белая струйка
  push(x, y, s, o.rot || 0); const key = o.key || 32150;
  const c = rect(-60, -140, 120, 140, { wash: '#c8ccd2', washA: 1, w: 2.4, col: '#4a4e56', key }); shadeG(c.path, -60, 0, 60, 0, '#4a4e56', 0.5);
  ell(0, -140, 60, 14, { wash: '#e8ecf0', washA: 1, w: 2, col: '#4a4e56' }); rect(-60, -116, 120, 84, { wash: '#2a6ac8', washA: 1, w: 1.6, col: '#0a2a5a' });
  ell(0, -74, 30, 26, { wash: '#f4f0e6', washA: 1, w: 1.4 }); ctx.save(); if (o.mirror) ctx.scale(-1, 1); txt(o.label || 'MILK', 0, -66, 22, { font: 'Osw', col: '#0a2a5a' }); ctx.restore();
  if (o.drip) { pencil([[50, -140], [70, -150], [74, -140 + 120 * o.drip]], { w: 8, col: '#fbf6ea', pass2: false }); ell(74, -140 + 120 * o.drip, 6, 8, { wash: '#fbf6ea', washA: 1, line: false }); }
  pop();
}
function conche(x, y, s, t, o = {}) {                                           // конш Линдта: гранитное корыто на станине, катки ходят вперёд-назад по шоколаду, приводной ремень и колесо
  push(x, y, s); const key = o.key || 32160, ph = Math.sin(t * (o.speed || 2.2));
  for (const lx of [-260, 260]) poly([[lx - 30, 0], [lx + 30, 0], [lx + 20, -160], [lx - 20, -160]], { wash: '#3a3a42', washA: 1, w: 2, col: '#0a0a10' });
  const tr = poly([[-300, -160], [300, -160], [270, -300], [-270, -300]], { wash: CH.granite, washA: 1, w: 3, col: '#1a1a20', key }); shadeG(tr.path, 0, -300, 0, -160, CH.graniteD, 0.5);
  hatch(tr.path, bbOf([[-300, -300], [300, -160]]), { gap: 8, a: 0.25, col: '#2a2a30', ang: 0.6, key: key + 1, w: 1 }); const r = rng(key + 2); for (let i = 0; i < 30; i++) ell(-260 + r() * 520, -290 + r() * 120, 2, 2, { wash: i % 2 ? '#c8c8d0' : '#2a2a30', washA: 1, line: false });
  const sur = []; for (let i = 0; i <= 20; i++) sur.push([-266 + i * 26.6, -292 + Math.sin(i * 0.9 + t * 4) * 6]); sur.push([266, -260], [-266, -260]);
  const ch = shape(sur, { wash: CH.dark, washA: 1, w: 2, col: CH.darkD, key: key + 3 }); pencil(sur.slice(0, 21).map(([a, b]) => [a, b + 4]), { w: 3, col: CH.darkL, a: 0.7, pass2: false });
  const rx = ph * 160; push(rx, -300, 1); const rl = ell(0, 0, 70, 70, { wash: '#a8a8b0', washA: 1, w: 3, col: '#1a1a20', key: key + 4 }); shadeG(rl.path, -70, 0, 70, 0, '#3a3a44', 0.5);
  ctx.save(); ctx.rotate(rx / 70); for (let i = 0; i < 6; i++) { ctx.rotate(1.047); pencil([[0, 0], [0, -60]], { w: 3, col: '#5a5a64', pass2: false }); } ctx.restore(); ell(0, 0, 12, 12, { wash: '#2a2a30', washA: 1, w: 2 });
  pencil([[0, 0], [0, -200]], { w: 12, col: '#4a4a54', pass2: false }); pop();
  rect(-320, -520, 640, 20, { wash: '#5a4a3a', washA: 1, w: 2, col: '#1a1008' });
  push(300, -560, 1, t * 2); ell(0, 0, 70, 70, { wash: '#7a5a3a', washA: 1, w: 3, col: '#1a1008' }); for (let i = 0; i < 8; i++) { ctx.rotate(0.785); pencil([[0, 0], [0, -66]], { w: 4, col: '#3a2a18', pass2: false }); } pop();
  pop();
}
function hotCocoaCup(x, y, s, t, o = {}) {                                     // фарфоровая чашка горячего шоколада на блюдце, пена, пар; o.col — роспись
  push(x, y, s); const key = o.key || 32180;
  ell(0, 10, 110, 22, { wash: '#f4f0e6', washA: 1, w: 2, col: '#8a8478' }); const c = shape(spline([[-80, -100], [-76, -20], [-40, 10], [40, 10], [76, -20], [80, -100]], false, 8), { wash: '#f8f4ea', washA: 1, w: 2.4, col: '#8a8478', key });
  shadeG(c.path, -80, 0, 80, 0, '#c8c0b0', 0.5); pencil(spline([[80, -80], [120, -70], [110, -30], [74, -30]], false, 5), { w: 8, col: '#f8f4ea', pass2: false }); pencil([[-74, -60], [74, -60]], { w: 4, col: o.col || '#2a4ab8', pass2: false });
  ell(0, -100, 80, 16, { wash: CH.milk, washA: 1, w: 2, col: CH.milkD }); for (let i = 0; i < 5; i++) ell(-30 + i * 15, -102, 10, 5, { wash: '#c8a07a', washA: 0.9, line: false });
  steamWisps(0, -120, 0.9, t, 3, key + 3, 0.45); pop();
}
Object.assign(PROPS, {
  barP() { chocBar(0, -20, 0.42, 0, { wrap: 0.6, label: 'TOM', mirror: 1, key: 32200 }); },                       // плитка в обёртке в лапе
  barBiteP() { chocBar(0, -20, 0.42, 0, { wrap: 0.6, label: 'TOM', mirror: 1, bite: 1, key: 32202 }); },
  beanP32() { cacaoBean(0, -20, 0.9, 0.3, { key: 32204 }); },
  fakeBeanP() { cacaoBean(0, -20, 1.1, 0.3, { fake: true, key: 32206 }); },
  podP() { cacaoPod(0, -60, 0.6, 0, { key: 32208 }); },
  jugP() { frothJug(0, 10, 0.55, 0, { froth: true, key: 32210 }); },
  molinilloP() { push(0, -40, 1, 0.3); pencil([[0, 80], [0, -100]], { w: 7, col: '#8a5a2a' }); for (let i = 0; i < 3; i++) ell(0, -100 - i * 16, 22 - i * 4, 7, { wash: '#a87040', washA: 1, w: 1.4, col: '#4a2a10' }); pop(); },
  canP() { milkCan(0, 40, 0.55, 0, { label: 'NESTLÉ', mirror: 1, key: 32212 }); },
  cupP32() { hotCocoaCup(0, 10, 0.45, 0, { key: 32214 }); },
  quillP() { push(0, -40, 1, -0.4); pencil(spline([[0, 70], [4, -40], [0, -120]], false, 5), { w: 3, col: '#3a2a1a' }); blob([[0, -120], [-18, -60], [0, 0], [10, -60]], { wash: '#f4f0e6', washA: 1, w: 1.4 }); pop(); },
});
const INGR_C32 = {                                                           // иконки шкалы 032 (квадрат ±30)
  bean(s, t) { cacaoBean(0, 2, 0.72, 0.3, { key: 32250 }); },
  chili(s, t) { chili(0, 2, 0.4, 0.6); },
  clay(s, t) { cacaoBean(0, 2, 0.72, 0.3, { fake: true, key: 32251 }); },
  sugar(s, t) { sugarLoaf(0, 26, 0.26, { key: 32252 }); },
  cin(s, t) { cinnamonSticks(0, 0, 0.3, { rot: 0.5, key: 32253 }); },
  bar(s, t) { chocBar(0, 2, 0.2, t, { cols: 3, rows: 4, rough: true, key: 32254 }); },
  milk(s, t) { milkCan(0, 26, 0.36, t, { label: '', key: 32255 }); },
  conche(s, t) { chocBar(0, 2, 0.2, t, { cols: 3, rows: 4, milk: true, key: 32256 }); },
};
