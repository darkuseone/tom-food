/* 034 — еда выпуска «Пончик»: пончик-кольцо (глазурь, посыпка, укус, разрез), голландский шарик «оликук» (разрез: сырая середина, орех),
   грецкий орех, жестяная перечница, корабельный штурвал (с пончиками на рукоятках), котёл с маслом, автомат Левитта, иконки INGR_C34, реквизит Тома. */
const PD = { dough: '#e8b46a', doughL: '#f8d898', doughD: '#a8682a', crust: '#c47a30', crustD: '#7a4210', raw: '#f4e6c4', rawD: '#d8c49a',
  pink: '#f08ab0', pinkD: '#b04a78', choc: '#5a2e1a', chocL: '#8a5236', sugar: '#fffaf2', oil: '#e8b030', oilD: '#9a6a10',
  nut: '#a8703a', nutD: '#5a3410', tin: '#a8b0b8', tinD: '#4a525a', wood: '#8a5a2a', woodD: '#4a2a0a', brass: '#d8a838' };
const SPR = ['#e83a3a', '#3a8ae8', '#f8d040', '#40c070', '#ffffff', '#b060e0'];
function donut(x, y, s, t, o = {}) {                                         // пончик 3/4: тор-эллипс, дырка, глазурь с подтёками, посыпка; o.glaze цвет|null, o.spr, o.hole (0 — без дырки), o.bite, o.rot
  push(x, y, s, o.rot || 0); const key = o.key || 34000, R = 100, r = 70, hole = o.hole ?? 1;
  ell(0, 16, R + 6, r * 0.5 + 10, { wash: '#000000', washA: 0.18, line: false });
  const body = ell(0, 0, R, r, { wash: PD.dough, washA: 1, w: 2.6, col: PD.crustD, key }); shadeG(body.path, 0, -r, 0, r, PD.crust, 0.55); hatch(body.path, bbOf([[-R, -r], [R, r]]), { gap: 8, a: 0.1, col: PD.crustD, ang: 0.8, key: key + 1, w: 1 });
  pencil([[-R + 6, 4], [-R * 0.6, r * 0.62], [0, r * 0.74], [R * 0.6, r * 0.62], [R - 6, 4]], { w: 6, col: PD.doughL, a: 0.6, pass2: false });
  if (o.glaze !== null) { const gc = o.glaze || PD.pink, gd = o.glazeD || PD.pinkD, dr = [];
    for (let i = 0; i <= 16; i++) { const a = Math.PI + i / 16 * Math.PI * 2, wob = (i % 3 === 1 ? 14 : 0) * (Math.sin(a) > 0 ? 1 : 0.2); dr.push([Math.cos(a) * (R - 12), Math.sin(a) * (r - 16) + wob]); }
    const g = blob(dr, { wash: gc, washA: 1, w: 2, col: gd, key: key + 2 }); shadeG(g.path, 0, -r, 0, r, gd, 0.3); pencil([[-R * 0.55, -r * 0.45], [-R * 0.2, -r * 0.62]], { w: 6, col: '#ffffff', a: 0.55, pass2: false });
    if (o.spr ?? 1) { const q = rng(key + 3); for (let i = 0; i < 22; i++) { const a = q() * 6.28, d = 0.45 + q() * 0.45, sx = Math.cos(a) * (R - 14) * d, sy = Math.sin(a) * (r - 18) * d; if (hole && Math.hypot(sx / 30, sy / 18) < 1.3) continue; push(sx, sy, 1, q() * 3); rect(-6, -2, 12, 4, { wash: SPR[i % SPR.length], washA: 1, line: false }); pop(); } } }
  if (hole) { const h = ell(0, -4, 30, 17, { wash: PD.crustD, washA: 1, w: 2, col: PD.crustD }); shadeG(h.path, 0, -17, 0, 17, '#2a1404', 0.6); ell(0, 2, 24, 9, { wash: o.holeCol || '#3a2010', washA: 0.9, line: false }); }
  if (o.bite) { blob([[R - 40, -r], [R + 10, -r * 0.6], [R + 14, -10], [R - 10, 0], [R - 30, -20], [R - 46, -40]], { wash: o.bg || '#000000', washA: o.bg ? 1 : 0, line: false }); for (let i = 0; i < 4; i++) ell(R - 36 + i * 10, -r * 0.7 + i * 16, 8, 6, { wash: PD.raw, washA: 1, w: 1.2, col: PD.rawD }); }
  pop();
}
function olykoek(x, y, s, t, o = {}) {                                       // голландский «оликук»: шар теста в масле, блестит; o.cut — разрез (корка, сырой центр); o.nut — орех внутри; o.sugar — пудра
  push(x, y, s, o.rot || 0); const key = o.key || 34020;
  ell(0, 70, 90, 20, { wash: '#000000', washA: 0.18, line: false });
  if (!o.cut) { const b = blob([[-90, 0], [-70, -66], [0, -92], [72, -64], [92, 4], [64, 66], [0, 82], [-66, 62]], { wash: PD.crust, washA: 1, w: 2.6, col: PD.crustD, key }); shadeG(b.path, -40, -60, 50, 70, PD.crustD, 0.55); hatch(b.path, bbOf([[-92, -92], [92, 82]]), { gap: 9, a: 0.12, col: PD.crustD, ang: 0.6, key: key + 1, w: 1 });
    ell(-34, -44, 22, 12, { wash: '#fff4d0', washA: 0.55, line: false }); ell(-44, -50, 6, 4, { wash: '#ffffff', washA: 0.9, line: false });
    if (o.sugar) { const q = rng(key + 2); for (let i = 0; i < 30; i++) ell(-70 + q() * 140, -80 + q() * 70, 2.5, 2.5, { wash: '#ffffff', washA: 0.9, line: false }); } }
  else { const c = o.cut; ell(0, 0, 92, 84, { wash: PD.crust, washA: 1, w: 2.6, col: PD.crustD, key }); ell(0, 0, 74, 66, { wash: PD.dough, washA: 1, w: 1.6, col: PD.doughD });
    const raw = ell(0, 0, 44 * c, 38 * c, { wash: PD.raw, washA: 1, w: 1.4, col: PD.rawD }); hatch(raw.path, bbOf([[-44, -38], [44, 38]]), { gap: 6, a: 0.25, col: PD.rawD, ang: 0.3, key: key + 3, w: 1 });
    for (let i = 0; i < 9; i++) { const q = rng(key + 4 + i); ell(-50 + q() * 100, -40 + q() * 80, 3 + q() * 4, 3 + q() * 3, { wash: PD.doughD, washA: 0.5, line: false }); }
    if (o.nut) walnut(0, 0, 0.5 * o.nut, 0.3, key + 20); }
  pop();
}
function walnut(x, y, s, rot = 0, key = 34040) {                             // грецкий орех: две бугристые половинки-полушария, извилины
  push(x, y, s, rot); for (const sd of [-1, 1]) { const h = blob([[0, -60], [sd * 46, -44], [sd * 60, 0], [sd * 46, 46], [0, 60]], { wash: PD.nut, washA: 1, w: 2.4, col: PD.nutD, key: key + (sd > 0 ? 1 : 0) }); shadeG(h.path, 0, 0, sd * 60, 0, PD.nutD, 0.45);
    for (let i = 0; i < 4; i++) pencil(spline([[sd * 8, -46 + i * 28], [sd * 30, -40 + i * 28], [sd * 22, -24 + i * 28]], false, 6), { w: 2, col: PD.nutD, a: 0.7, pass2: false }); }
  pencil([[0, -62], [0, 62]], { w: 4, col: PD.nutD, pass2: false }); pop();
}
function pepperBox(x, y, s, rot = 0, o = {}) {                               // жестяная перечница корабля: цилиндр, крышка с дырочками; o.lid — крышка снята (смещение) / o.cutter — крышкой режут
  push(x, y, s, rot); const key = o.key || 34050;
  const c = rect(-40, -100, 80, 110, { wash: PD.tin, washA: 1, w: 2.4, col: PD.tinD, key }); shadeG(c.path, -40, 0, 40, 0, PD.tinD, 0.5); pencil([[-26, -90], [-26, 0]], { w: 5, col: '#ffffff', a: 0.5, pass2: false });
  ell(0, 10, 40, 10, { wash: PD.tin, washA: 1, w: 2, col: PD.tinD }); const lx = o.lid ? o.lid[0] : 0, ly = o.lid ? o.lid[1] : 0;
  push(lx, -100 + ly, 1, o.lid ? o.lid[2] || 0 : 0); ell(0, 0, 44, 12, { wash: '#c8d0d8', washA: 1, w: 2.4, col: PD.tinD }); rect(-44, -16, 88, 16, { wash: '#b8c0c8', washA: 1, w: 2, col: PD.tinD }); ell(0, -16, 44, 12, { wash: '#d8e0e8', washA: 1, w: 2, col: PD.tinD });
  for (let i = 0; i < 7; i++) ell(-24 + (i % 4) * 16 + (i > 3 ? 8 : 0), -18 + (i > 3 ? 6 : -2), 2.5, 2, { wash: '#2a2a2a', washA: 1, line: false }); pop();
  pop();
}
function shipWheel(x, y, s, rot = 0, o = {}) {                               // корабельный штурвал: обод, 8 спиц с рукоятками, ступица; o.donuts — пончики на рукоятках (байка)
  push(x, y, s, rot); const key = o.key || 34060;
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; pencil([[Math.cos(a) * 30, Math.sin(a) * 30], [Math.cos(a) * 190, Math.sin(a) * 190]], { w: 14, col: PD.wood, pass2: false }); pencil([[Math.cos(a) * 30, Math.sin(a) * 30], [Math.cos(a) * 190, Math.sin(a) * 190]], { w: 3, col: PD.woodD, a: 0.6, pass2: false });
    const hx = Math.cos(a) * 205, hy = Math.sin(a) * 205; ell(hx, hy, 16, 16, { wash: PD.wood, washA: 1, w: 2, col: PD.woodD });
    if (o.donuts && i < o.donuts) { push(hx, hy, 0.32, a + Math.PI / 2); donut(0, 0, 1, 0, { glaze: null, key: key + 10 + i }); pop(); } }
  ell(0, 0, 150, 150, { wash: 'rgba(0,0,0,0)', washA: 0, w: 20, col: PD.wood }); ell(0, 0, 150, 150, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: PD.woodD }); ell(0, 0, 160, 160, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: PD.woodD });
  ell(0, 0, 36, 36, { wash: PD.brass, washA: 1, w: 3, col: '#5a3a08' }); ell(-8, -10, 10, 6, { wash: '#fff0b0', washA: 0.7, line: false }); pop();
}
function fryPot(x, y, s, t, o = {}) {                                        // котёл с кипящим маслом: чугунный, пузыри, пончики плавают; o.n — сколько, o.fire — огонь снизу
  push(x, y, s); const key = o.key || 34080;
  if (o.fire) for (let i = 0; i < 5; i++) blob([[-80 + i * 40, 60], [-90 + i * 40, 30], [-76 + i * 40, -4 + Math.sin(t * 9 + i) * 8], [-64 + i * 40, 30]], { wash: ['#e8401a', '#f8a020', '#ffd040'][i % 3], washA: 0.9, line: false });
  const p = blob([[-150, -60], [150, -60], [130, 30], [80, 60], [-80, 60], [-130, 30]], { wash: '#2a2a2e', washA: 1, w: 3, col: '#0a0a0a', key }); shadeG(p.path, -150, 0, 150, 0, '#000000', 0.4);
  ell(0, -60, 150, 30, { wash: PD.oil, washA: 1, w: 3, col: '#1a1a1a' }); for (let i = 0; i < 8; i++) { const q = (t * 2 + i / 8) % 1; ell(-110 + ((i * 53) % 220), -60 + Math.sin(i) * 12, 4 + q * 5, 3 + q * 3, { wash: '#fff0b0', washA: 0.8 * (1 - q), line: false }); }
  for (let i = 0; i < (o.n || 3); i++) { push(-80 + i * 80, -64 + Math.sin(t * 3 + i) * 3, 0.36); donut(0, 0, 1, t, { glaze: null, key: key + 10 + i }); pop(); }
  pencil([[-150, -60], [-180, -90]], { w: 8, col: '#1a1a1a', pass2: false }); pencil([[150, -60], [180, -90]], { w: 8, col: '#1a1a1a', pass2: false }); pop();
}
function berliner(x, y, s, t, o = {}) {                                      // пончик с начинкой (берлинер): без дырки, сахарная пудра, бок надкушен — вытекает малиновое варенье
  push(x, y, s, o.rot || 0); const key = o.key || 34120;
  const b = blob([[-150, 20], [-140, -60], [-80, -110], [0, -124], [80, -110], [140, -60], [150, 20], [100, 60], [0, 72], [-100, 60]], { wash: PD.crust, washA: 1, w: 3, col: PD.crustD, key }); shadeG(b.path, 0, -124, 0, 72, PD.crustD, 0.45);
  pencil(spline([[-150, 0], [-60, 16], [60, 16], [150, 0]], false, 8), { w: 10, col: '#f8e8c8', a: 0.9, pass2: false });
  for (let i = 0; i < 26; i++) { const r = rng(key + i); ell(-120 + r() * 240, -110 + r() * 90, 4, 3, { wash: '#ffffff', washA: 0.85, line: false }); }
  if (o.bite !== 0) { blob([[100, -60], [150, -40], [154, 10], [120, 30], [96, 0]], { wash: '#c8203a', washA: 1, w: 2, col: '#7a0a1a' }); const d = Math.sin((t || 0) * 2) * 6; blob([[124, 20], [134, 40 + d], [124, 60 + d], [114, 40 + d]], { wash: '#d8304a', washA: 1, w: 1.6, col: '#7a0a1a' }); ell(130, -30, 8, 5, { wash: '#ff90a0', washA: 0.8, line: false }); }
  pop();
}
function levittMachine(x, y, s, t, o = {}) {                                  // автомат Левитта 1920: бункер с тестом, поршень роняет кольца в масло, конвейер, переворачиватель, лоток; o.run 0..1
  push(x, y, s); const key = o.key || 34100, run = o.run ?? 1;
  const tr = rect(-320, -80, 640, 90, { wash: '#6a6a70', washA: 1, w: 3, col: '#1a1a1e', key }); shadeG(tr.path, 0, -80, 0, 10, '#1a1a1e', 0.4); rect(-310, -84, 620, 20, { wash: PD.oil, washA: 1, w: 2, col: PD.oilD });
  for (const lx of [-280, 280]) rect(lx - 12, 10, 24, 140, { wash: '#4a4a50', washA: 1, w: 2 });
  const hp = poly([[-300, -400], [-160, -400], [-200, -260], [-260, -260]], { wash: '#a8b0b8', washA: 1, w: 3, col: '#3a4048', key: key + 1 }); shadeG(hp.path, -300, 0, -160, 0, '#3a4048', 0.4); ell(-230, -400, 70, 16, { wash: PD.raw, washA: 1, w: 2, col: PD.rawD });
  const pl = Math.abs(Math.sin(t * 3 * run)); rect(-240, -260 + pl * 40, 20, 80, { wash: '#8a9098', washA: 1, w: 2 }); rect(-252, -170 + pl * 40, 44, 14, { wash: '#5a6068', washA: 1, w: 2 });
  for (let i = 0; i < 7; i++) { const q = ((t * 0.25 * run) + i / 7) % 1, dx = -230 + q * 520, c = q < 0.45 ? lerpC(PD.raw, PD.dough, q / 0.45) : PD.crust; push(dx, -88 - (q > 0.45 && q < 0.55 ? Math.sin((q - 0.45) * 31) * 40 : 0), 0.3, q > 0.45 && q < 0.55 ? (q - 0.45) * 31 : 0); donut(0, 0, 1, t, { glaze: null, key: key + 10 + i }); ell(0, 0, 100, 70, { wash: c, washA: 0.5, line: false }); pop(); }
  for (let i = 0; i < 6; i++) { const q = (t * 2 + i / 6) % 1; ell(-200 + ((i * 97) % 440), -84 - q * 30, 3 + q * 4, 3 + q * 4, { wash: '#fff8e0', washA: 0.6 * (1 - q), line: false }); }
  push(40, -150, 1, Math.sin(t * 4 * run) * 0.6); rect(-8, -40, 16, 60, { wash: '#8a9098', washA: 1, w: 2 }); rect(-40, 14, 80, 12, { wash: '#5a6068', washA: 1, w: 2 }); pop();
  for (let i = 0; i < 4; i++) { const a = t * 3 * run + i * 1.57; ell(200, -170, 44, 44, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#4a4a50' }); pencil([[200, -170], [200 + Math.cos(a) * 40, -170 + Math.sin(a) * 40]], { w: 4, col: '#4a4a50', pass2: false }); }
  poly([[300, -80], [420, -20], [420, 0], [300, -50]], { wash: '#a8b0b8', washA: 1, w: 2, col: '#3a4048' }); pop();
}
const INGR_C34 = {                                                          // иконки шкалы 034 (квадрат ±30)
  dough(s, t) { olykoek(0, 0, 0.3, t, { key: 34200 }); },
  oil(s, t) { rect(-12, -26, 24, 50, { wash: PD.oil, washA: 1, w: 1.6, col: PD.oilD }); rect(-6, -34, 12, 10, { wash: '#4a3a20', washA: 1, w: 1 }); pencil([[-6, -16], [-6, 12]], { w: 3, col: '#fff0b0', a: 0.6, pass2: false }); },
  nut(s, t) { walnut(0, 0, 0.42, 0.3, 34210); },
  hole(s, t) { donut(0, 4, 0.28, t, { glaze: null, key: 34220 }); },
  pepper(s, t) { pepperBox(0, 18, 0.4, 0, { key: 34230 }); },
  sugar(s, t) { donut(0, 4, 0.28, t, { glaze: '#fff4e8', glazeD: '#c8b8a0', spr: 0, key: 34240 }); },
  gear(s, t) { for (let i = 0; i < 8; i++) { const a = i * 0.785 + t; rect(Math.cos(a) * 20 - 5, Math.sin(a) * 20 - 5, 10, 10, { wash: '#7a8088', washA: 1, line: false }); } ell(0, 0, 20, 20, { wash: '#9aa0a8', washA: 1, w: 1.6, col: '#3a4048' }); ell(0, 0, 7, 7, { wash: '#3a4048', washA: 1, line: false }); },
  pink(s, t) { donut(0, 4, 0.28, t, { key: 34250 }); },
  filled(s, t) { berliner(0, 6, 0.3, t, { key: 34260 }); },
};
Object.assign(PROPS, {
  donutP() { donut(0, -10, 0.55, 0, { key: 34300 }); },                            // розовый пончик с посыпкой
  plainP() { donut(0, -10, 0.55, 0, { glaze: null, key: 34302 }); },               // простой пончик без глазури
  ballP() { olykoek(0, -30, 0.55, 0, { key: 34304 }); },                           // голландский шарик
  ballCutP() { olykoek(0, -30, 0.6, 0, { cut: 1, nut: 1, key: 34306 }); },          // разрезанный шарик с орехом
  pepperP() { pepperBox(0, 30, 0.7, 0, { key: 34308 }); },                         // перечница
  sugarP() { donut(0, -10, 0.55, 0, { glaze: '#fff4e8', glazeD: '#c8b8a0', spr: 0, key: 34310 }); },
});
