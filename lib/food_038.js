/* 038 — еда выпуска «Шампанское»: бокал-флюте с колоннами пузырей, купе, бутылка (пробка, мюзле, фольга, этикетка, трещины, осадок),
   пробка-грибок, поле пузырей, дрожжи-персонажи (спят в колпаках / зевают / пукают пузырями), пюпитр Клико, сахар.
   Иконки шкалы INGR_C38 (квадрат ±30), реквизит Тома — PROPS (fluteP, fluteFlat, bottleP, shovelP, sieveP, sugarP, leverP). */
const CHM = { gold: '#f0cf62', goldL: '#fff2b0', goldD: '#a8822a', pink: '#f2c0b0', pinkD: '#c87a6a', glass: '#e8f4ee', bottle: '#1c3a24', bottleL: '#3e6a46', bottleD: '#0a1a0e',
  foil: '#e0b23a', foilD: '#8a6214', cork: '#d2a466', corkD: '#7a5226', wire: '#c8c8cc', label: '#f6eed8', chalk: '#ece4d0', chalkD: '#b8ac90', sugar: '#fbf8f0' };

function bubbleField(x0, y0, w, h, t, n, key, o = {}) {                    // пузыри поднимаются колоннами: размер растёт к верху, блик
  const r = rng(key), sp = o.sp || 160, cols = o.cols || 0;
  for (let i = 0; i < n; i++) { const cx = cols ? x0 + (Math.floor(r() * cols) + 0.5) * w / cols + Math.sin(t * 3 + i) * 3 : x0 + r() * w, ph = r(), sz = (o.sz || 5) * (0.6 + r() * 0.8);
    const yy = y0 + h - ((t * sp * (0.7 + ph * 0.6) + ph * h) % h), k = 1 - (yy - y0) / h, rr = sz * (0.6 + k * 0.8);
    ell(cx, yy, rr, rr, { wash: o.col || '#ffffff', washA: o.a || 0.55, w: 1, col: o.line || 'rgba(255,255,255,0.9)', a: 0.8 }); if (rr > 3) ell(cx - rr * 0.35, yy - rr * 0.35, rr * 0.3, rr * 0.3, { wash: '#ffffff', washA: 0.9, line: false }); }
}
function flute(x, y, s, t, o = {}) {                                        // флюте: y — край бокала, ножка вниз; o.fill 0..1, o.flat — без пузырей, o.pink — тихое розовое вино
  push(x, y, s, o.rot || 0); const key = o.key || 38000, H = 300, fill = o.fill === undefined ? 0.8 : o.fill, wine = o.pink ? CHM.pink : CHM.gold;
  ell(0, H + 150, 70, 14, { wash: '#000000', washA: 0.2, line: false });
  const bowl = [[-50, 0], [-46, 120], [-34, 230], [-10, H], [10, H], [34, 230], [46, 120], [50, 0]];
  if (fill > 0) { const top = H - H * fill + 6; ctx.save(); const cp = new Path2D(); cp.moveTo(-48, top); bowl.slice(1, 7).forEach(p => cp.lineTo(p[0] * 0.94, p[1])); cp.lineTo(48, top); cp.closePath(); ctx.clip(cp);
    const lq = rect(-52, top, 104, H - top, { wash: wine, washA: 0.92, line: false }); shadeG(lq.path, -52, 0, 52, 0, o.pink ? CHM.pinkD : CHM.goldD, 0.5);
    if (!o.flat) { bubbleField(-30, top, 60, H - top, t, 26, key + 1, { cols: 4, sz: 3.6, sp: 120 }); ell(0, top, 46, 7, { wash: '#ffffff', washA: 0.7, line: false }); for (let i = 0; i < 9; i++) ell(-38 + i * 9.5, top - 2 - (i % 3) * 2, 4, 4, { wash: '#ffffff', washA: 0.8, line: false }); }
    else ell(0, top, 46, 5, { wash: '#ffffff', washA: 0.25, line: false }); ctx.restore(); }
  blob(bowl, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2.6, col: '#5a5a62', key: key + 2 });
  pencil(spline([[-36, 30], [-34, 140], [-24, 230]], false, 6), { w: 5, col: '#ffffff', a: 0.55, pass2: false }); pencil([[30, 40], [28, 110]], { w: 2.4, col: '#ffffff', a: 0.4, pass2: false });
  rect(-5, H, 10, 140, { wash: '#eef6f2', washA: 0.8, w: 1.8, col: '#6a6a72' }); ell(0, H + 142, 56, 12, { wash: '#eef6f2', washA: 0.8, w: 2, col: '#6a6a72' }); ell(-18, H + 138, 16, 3, { wash: '#ffffff', washA: 0.8, line: false });
  pop();
}
function coupe(x, y, s, t, o = {}) {                                        // бокал-купе для пирамиды: y — край
  push(x, y, s); const key = o.key || 38020;
  const c = blob([[-70, 0], [-60, 30], [-30, 52], [30, 52], [60, 30], [70, 0]], { wash: o.empty ? 'rgba(220,240,235,0.3)' : CHM.gold, washA: o.empty ? 0.3 : 0.9, w: 2.2, col: '#6a6a62', key });
  if (!o.empty) { shadeG(c.path, -70, 0, 70, 0, CHM.goldD, 0.4); ell(0, 2, 66, 8, { wash: '#fff8d0', washA: 0.85, line: false }); bubbleField(-40, 6, 80, 40, t, 6, key + 1, { sz: 2.4, sp: 40 }); }
  pencil([[-50, 14], [-30, 40]], { w: 3, col: '#ffffff', a: 0.5, pass2: false }); rect(-4, 52, 8, 60, { wash: '#eef6f2', washA: 0.8, w: 1.4, col: '#6a6a72' }); ell(0, 114, 40, 8, { wash: '#eef6f2', washA: 0.8, w: 1.6, col: '#6a6a72' });
  pop();
}
function corkTop(x, y, s, rot, o = {}) {                                    // пробка-грибок с мюзле и пластинкой: y — низ пробки
  push(x, y, s, rot || 0); const key = o.key || 38040;
  const ck = blob([[-26, 0], [-24, -40], [-36, -56], [-34, -84], [0, -96], [34, -84], [36, -56], [24, -40], [26, 0]], { wash: CHM.cork, washA: 1, w: 2.4, col: CHM.corkD, key });
  shadeG(ck.path, -36, 0, 36, 0, CHM.corkD, 0.45); hatch(ck.path, ck.bb, { gap: 5, a: 0.2, col: CHM.corkD, ang: 0.3, key: key + 1, w: 1 }); for (let i = 0; i < 8; i++) { const r = rng(key + 2 + i); ell(-24 + r() * 48, -80 + r() * 70, 2, 1.4, { wash: CHM.corkD, washA: 0.7, line: false }); }
  if (o.muselet !== false) { ell(0, -92, 20, 6, { wash: '#d8d8de', washA: 1, w: 1.6, col: '#5a5a62' }); txt('★', 0, -86, 12, { col: '#b8902a', align: 'center' });
    for (const sd of [-1, 1]) { pencil([[sd * 16, -92], [sd * 32, -60], [sd * 26, -20]], { w: 2.2, col: CHM.wire, pass2: false }); pencil([[sd * 8, -96], [sd * 22, -64], [sd * 14, -18]], { w: 2.2, col: CHM.wire, pass2: false }); }
    pencil([[-30, -18], [30, -18]], { w: 3, col: CHM.wire, pass2: false }); }
  pop();
}
function champBottle(x, y, s, t, o = {}) {                                  // бутылка: y — дно; o.cork, o.foil, o.label, o.crack 0..1, o.silt (осадок 0..1: 0 — на дне, 1 — в горлышке), o.thick, o.clear (прозрачная — видно вино)
  push(x, y, s, o.rot || 0); const key = o.key || 38060, gl = o.thick ? '#0e2614' : CHM.bottle;
  ell(0, 4, 74, 14, { wash: '#000000', washA: 0.25, line: false });
  const P = [[-70, 0], [-74, -40], [-74, -300], [-64, -350], [-36, -400], [-24, -440], [-22, -560], [22, -560], [24, -440], [36, -400], [64, -350], [74, -300], [74, -40], [70, 0]];
  const b = blob(P, { wash: gl, washA: o.clear ? 0.55 : 1, w: o.thick ? 5 : 3, col: CHM.bottleD, key });
  if (o.clear) { ctx.save(); ctx.clip(b.path); const lv = rect(-74, o.full === false ? -260 : -420, 148, 420, { wash: o.pink ? CHM.pink : CHM.gold, washA: 0.55, line: false }); shadeG(lv.path, -74, 0, 74, 0, CHM.goldD, 0.4); ctx.restore(); }
  shadeG(b.path, -74, 0, 74, 0, '#000000', 0.5); pencil(spline([[-50, -40], [-56, -200], [-50, -320], [-16, -420]], false, 6), { w: 7, col: '#ffffff', a: 0.28, pass2: false }); pencil([[44, -80], [46, -260]], { w: 3, col: CHM.bottleL, a: 0.6, pass2: false });
  if (o.silt !== undefined) { const sk = o.silt, sy = -20 - sk * 520, sw = 60 * (1 - sk * 0.75) + 14; blob([[-sw, sy], [-sw * 0.8, sy - 14 - sk * 6], [0, sy - 20], [sw * 0.8, sy - 14 - sk * 6], [sw, sy]], { wash: '#8a7a4a', washA: 0.9, w: 1.2, col: '#4a3a1a' }); for (let i = 0; i < 6; i++) ell(-sw * 0.7 + i * sw * 0.28, sy - 8, 3, 2, { wash: '#5a4a2a', washA: 0.8, line: false }); }
  if (o.label !== false) { const lb = rect(-66, -250, 132, 120, { wash: CHM.label, washA: 1, w: 2, col: '#6a5a3a', key: key + 1 }); shadeG(lb.path, -66, 0, 66, 0, '#8a7a5a', 0.35);
    pencil([[-56, -238], [56, -238]], { w: 2, col: CHM.foilD, pass2: false }); pencil([[-56, -142], [56, -142]], { w: 2, col: CHM.foilD, pass2: false });
    txt(o.label || 'CHAMPAGNE', 0, -186, fitSize(o.label || 'CHAMPAGNE', 22, 'Osw', 116), { font: 'Osw', col: '#2a1a0a', align: 'center' }); txt(o.year || '', 0, -158, 16, { font: 'Osw', col: CHM.goldD, align: 'center' }); }
  if (o.foil !== false) { const fl = blob([[-26, -440], [-24, -560], [24, -560], [26, -440], [10, -430], [-10, -434]], { wash: CHM.foil, washA: 1, w: 2, col: CHM.foilD, key: key + 2 }); shadeG(fl.path, -26, 0, 26, 0, CHM.foilD, 0.5); for (let i = 0; i < 4; i++) pencil([[-20 + i * 12, -548], [-22 + i * 12, -446]], { w: 1, col: CHM.foilD, a: 0.5, pass2: false }); }
  if (o.cork) corkTop(0, -556, 0.62, 0, { key: key + 3 });
  if (o.crack > 0) { const ck = o.crack, r = rng(key + 9); for (let i = 0; i < 5; i++) { const pts = [[-10 + r() * 20, -200 - r() * 100]]; for (let j = 0; j < 4; j++) { const L = pts[pts.length - 1]; pts.push([L[0] + (r() - 0.5) * 70, L[1] + (r() - 0.5) * 70]); } pencil(pts.slice(0, 1 + Math.ceil(ck * 4)), { w: 2.2, col: '#e8fff0', a: 0.9, pass2: false }); } }
  pop();
}
function yeastCell(x, y, s, t, o = {}) {                                    // дрожжевая клетка-персонаж: овал с почкой, o.sleep (колпак, Zzz), o.wake 0..1 (глаза открыты, зевок), o.burp (пузырь изо рта)
  push(x, y, s, Math.sin(t * 2 + (o.key || 0)) * 0.06); const key = o.key || 38100, wk = o.wake || 0;
  ell(0, 46, 44, 8, { wash: '#000000', washA: 0.18, line: false });
  const b = ell(0, 0, 46, 40 + Math.sin(t * 4 + key) * 2 * wk, { wash: '#efe2b8', washA: 1, w: 2.4, col: '#7a6a3a', key }); shadeG(b.path, -46, -40, 46, 40, '#b8a060', 0.4); ell(40, -26, 16, 14, { wash: '#efe2b8', washA: 1, w: 2, col: '#7a6a3a' });
  for (let i = 0; i < 5; i++) { const r = rng(key + i); ell(-30 + r() * 50, -20 + r() * 36, 3, 3, { wash: '#c8b070', washA: 0.7, line: false }); }
  if (wk < 0.5) { pencil([[-20, -6], [-8, -2]], { w: 2.4, col: '#2a2010', pass2: false }); pencil([[8, -2], [20, -6]], { w: 2.4, col: '#2a2010', pass2: false });
    if (o.sleep !== false) { blob([[-40, -26], [-10, -64], [30, -40], [44, -24]], { wash: '#5a7ac8', washA: 1, w: 2, col: '#1a2a5a' }); ell(-14, -66, 8, 8, { wash: '#ffffff', washA: 1, w: 1.4, col: '#6a6a8a' });
      for (let i = 0; i < 3; i++) { const zz = (t * 0.8 + i * 0.33) % 1; txt('z', 40 + zz * 30, -50 - zz * 50, 16 + zz * 10, { font: 'Osw', col: '#ffffff', align: 'center' }); } } }
  else { ell(-13, -6, 7, 8 * wk, { wash: '#ffffff', washA: 1, w: 1.6, col: '#2a2010' }); ell(13, -6, 7, 8 * wk, { wash: '#ffffff', washA: 1, w: 1.6, col: '#2a2010' }); ell(-12, -4, 3, 3, { wash: '#1a1008', washA: 1, line: false }); ell(14, -4, 3, 3, { wash: '#1a1008', washA: 1, line: false }); }
  const mo = o.yawn ? 10 : 3; ell(0, 16, 8, mo, { wash: '#6a2a1a', washA: 1, w: 1.4, col: '#2a1008' });
  if (o.burp) { const bk = (t * 1.6 + key * 0.13) % 1; ell(18 + bk * 20, 10 - bk * 120, 6 + bk * 12, 6 + bk * 12, { wash: '#ffffff', washA: 0.35, w: 1.4, col: '#ffffff', a: 0.9 }); }
  pop();
}
function riddleRack(x, y, s, t, o = {}) {                                   // пюпитр Клико: две доски «домиком», наклонные овальные дыры, бутылки горлом вниз (o.turn — поворот, o.n)
  push(x, y, s); const key = o.key || 38140;
  for (const sd of [-1, 1]) pencil([[sd * 30, -560], [sd * 200, 40]], { w: 14, col: '#4a3018', pass2: false });
  const bd = blob([[-190, -540], [190, -540], [200, 0], [-200, 0]], { wash: '#8a5a2e', washA: 1, w: 3, col: '#2a1808', key }); shadeG(bd.path, 0, -540, 0, 0, '#2a1808', 0.35); hatch(bd.path, bd.bb, { gap: 9, a: 0.18, col: '#3a2410', ang: 1.57, key: key + 1, w: 1.2 });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const hx = -140 + c * 94, hy = -470 + r * 100, i = r * 4 + c; ell(hx, hy, 30, 18, { wash: '#1a0e06', washA: 1, w: 2, col: '#0a0602' });
    if (i < (o.n || 20)) { push(hx, hy + 6, 0.34, Math.PI + 0.25 + (o.turn ? Math.sin(o.turn + i) * 0.1 : 0)); champBottle(0, 0, 1, t, { key: key + 10 + i, label: false, foil: false, silt: o.silt, crack: 0 }); pop(); ell(hx + 16, hy - 6, 6, 3, { wash: '#ffffff', washA: 0.25, line: false }); } }
  pop();
}
function sugarCube(x, y, s, rot, o = {}) {                                  // кусок сахара: кубик в изометрии, кристаллики
  push(x, y, s, rot || 0); const key = o.key || 38180;
  poly([[-30, -10], [0, -26], [30, -10], [0, 6]], { wash: '#ffffff', washA: 1, w: 1.8, col: '#a8a49a' }); poly([[-30, -10], [0, 6], [0, 40], [-30, 24]], { wash: '#eeeae0', washA: 1, w: 1.8, col: '#a8a49a' }); poly([[30, -10], [0, 6], [0, 40], [30, 24]], { wash: '#d8d4ca', washA: 1, w: 1.8, col: '#a8a49a' });
  for (let i = 0; i < 6; i++) { const r = rng(key + i); ell(-24 + r() * 48, -14 + r() * 40, 1.6, 1.6, { wash: '#b8b4aa', washA: 0.8, line: false }); }
  pop();
}
const INGR_C38 = {                                                          // иконки шкалы 038
  grape(s, t) { for (let i = 0; i < 9; i++) { const r = Math.floor(i / 3), c = i % 3; ell(-12 + c * 12 + (r % 2) * 6, -12 + r * 11, 7, 7, { wash: i % 2 ? '#9a5ab0' : '#7a3a90', washA: 1, w: 1.2, col: '#3a1a4a' }); } pencil([[0, -22], [4, -32]], { w: 2.4, col: '#5a3a1a', pass2: false }); blob([[4, -28], [20, -34], [14, -22]], { wash: '#5a9a3a', washA: 1, w: 1, col: '#2a4a1a' }); },
  yeast(s, t) { yeastCell(0, 0, 0.42, t, { key: 38900, wake: 1 }); },
  bubbles(s, t) { for (let i = 0; i < 7; i++) { const r = rng(38910 + i), rr = 4 + r() * 7; ell(-20 + r() * 40, -22 + r() * 44, rr, rr, { wash: '#e8f8ff', washA: 0.6, w: 1.4, col: '#6a9ab0' }); } },
  silt(s, t) { blob([[-26, 20], [-20, 6], [0, 0], [20, 6], [26, 20]], { wash: '#8a7a4a', washA: 1, w: 1.6, col: '#4a3a1a' }); for (let i = 0; i < 8; i++) ell(-18 + i * 5, 12 - (i % 3) * 4, 2.4, 2, { wash: '#5a4a2a', washA: 1, line: false }); },
  sugar(s, t) { sugarCube(-8, 0, 0.55, 0, { key: 38920 }); sugarCube(12, 8, 0.45, 0.2, { key: 38922 }); },
  glass(s, t) { champBottle(0, 26, 0.1, t, { key: 38930, thick: 1, label: false }); },
};
Object.assign(PROPS, {
  fluteP(t) { flute(0, -120, 0.42, t || 0, { key: 38950 }); },                                   // бокал шампанского в лапе
  fluteFlat(t) { flute(0, -120, 0.42, t || 0, { key: 38952, flat: 1, pink: 1, fill: 0.7 }); },   // тихое розоватое вино XVII в.
  champBottleP(t) { champBottle(0, 40, 0.32, t || 0, { key: 38954, cork: 1 }); },                   // бутылка с пробкой
  bottleOld(t) { champBottle(0, 40, 0.32, t || 0, { key: 38956, label: 'CLICQUOT', year: '1816', silt: 0.9, foil: false, cork: 1 }); },   // бутылка 1816 с осадком в горлышке
  shovelP() { pencil([[0, 0], [0, -150]], { w: 7, col: '#7a5226', pass2: false }); const b = blob([[-26, -150], [-22, -210], [0, -224], [22, -210], [26, -150]], { wash: '#a8acb4', washA: 1, w: 2.2, col: '#3a3e46' }); shadeG(b.path, -26, 0, 26, 0, '#3a3e46', 0.4); rect(-16, 10, 32, 12, { wash: '#2a1a0a', washA: 1, w: 1.4 }); },   // лопатка
  sieveP() { pencil([[0, 0], [0, -120]], { w: 6, col: '#7a5226', pass2: false }); ell(0, -160, 46, 40, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#5a4a3a' }); for (let i = -3; i <= 3; i++) { pencil([[i * 12, -196], [i * 12, -124]], { w: 1, col: '#5a4a3a', a: 0.6, pass2: false }); pencil([[-42, -160 + i * 11], [42, -160 + i * 11]], { w: 1, col: '#5a4a3a', a: 0.6, pass2: false }); } },   // сито-шумовка
  sugarCubeP() { sugarCube(0, -40, 1.1, 0.2, { key: 38960 }); },
  wineJugP() { const j = blob([[-30, 0], [-38, -56], [-22, -96], [-12, -112], [12, -112], [22, -96], [38, -56], [30, 0]], { wash: '#b8643a', washA: 1, w: 2.2, col: '#4a1e0a', key: 38962 }); shadeG(j.path, -38, 0, 38, 0, '#4a1e0a', 0.5);
    pencil(spline([[30, -90], [56, -70], [34, -34]], false, 6), { w: 6, col: '#b8643a', pass2: false }); pencil([[-12, -112], [-22, -124]], { w: 3, col: '#4a1e0a', pass2: false }); },   // глиняный кувшин с вином                                    // кусок сахара
});
