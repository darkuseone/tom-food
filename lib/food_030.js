/* 030 — еда выпуска «Майонез»: глянцевый майонез (миска с вихрем, банка с синей лентой, ложка), створожившийся соус, кувшин сливок,
   крепость Маона на скале, парусник XVIII в., пушка, флаги (Британия, белый королевский Франции, Менорка), ступка-морте; иконки шкалы INGR_C30. */
const MY = { mayo: '#fbf3d6', mayoD: '#e6d49a', mayoS: '#c8b070', yolk: '#f6b81e', yolkD: '#b8780a', oil: '#e8c040', oilD: '#a8801a', glass: '#e4f0f2', lemon: '#f4e040', blue: '#1e4aa0' };
function mayoGloss(cx, cy, rx, ry, t, o = {}) {                               // глянцевая поверхность майонеза: вихрь-спираль от ложки, блики, тени гребней
  const e = ell(cx, cy, rx, ry, { wash: o.col || MY.mayo, washA: 1, w: o.w || 2, col: MY.mayoS, key: o.key || 30000 }); ctx.save(); ctx.clip(e.path);
  shadeG(e.path, cx + rx, cy + ry, cx - rx * 0.3, cy - ry * 0.3, MY.mayoD, 0.55);
  const tw = o.spin || 0; for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i < 40; i++) { const a = i * 0.32 + k * 2.09 + tw, r = (i / 40) * rx * 0.95; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * ry / rx]); }
    pencil(pts, { w: 5, col: MY.mayoS, a: 0.45, pass2: false }); pencil(pts.map(([x, y]) => [x - 4, y - 4]), { w: 3, col: '#ffffff', a: 0.8, pass2: false }); }
  const r = rng((o.key || 30000) + 3); for (let i = 0; i < 6; i++) { const a = r() * 6.28, d = r() * 0.7; ell(cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, 10 + r() * 14, 4 + r() * 4, { rot: a, wash: '#ffffff', washA: 0.85, line: false }); }
  ctx.restore();
}
function mayoBowl(x, y, s, t, o = {}) {                                        // фаянсовая миска с майонезом: o.curdle 0..1 — свернулся (масляные лужи, комки), o.whisk — венчик крутится, o.fill 0..1
  push(x, y, s); const key = o.key || 30010;
  const b = blob([[-170, -60], [-150, 30], [-90, 80], [90, 80], [150, 30], [170, -60]], { wash: o.bowl || '#f2ece0', washA: 1, w: 3, col: '#5a4a3a', key });
  shadeG(b.path, 170, 0, -60, 0, '#a89a80', 0.5); for (let i = 0; i < 9; i++) pencil([[-150 + i * 36, -20 + Math.abs(i - 4) * 4], [-148 + i * 36, 0 + Math.abs(i - 4) * 4]], { w: 3, col: o.band || '#2a5aa8', a: 0.8, pass2: false });
  pencil([[-160, 10], [160, 10]], { w: 4, col: o.band || '#2a5aa8', a: 0.7, pass2: false });
  const f = o.fill === undefined ? 1 : o.fill, cr = o.curdle || 0;
  if (f > 0) { mayoGloss(0, -60, 160, 34, t, { key: key + 1, spin: o.whisk ? t * 6 : 0, col: lerpC(MY.mayo, '#f0d890', cr) });
    if (cr > 0) { const r = rng(key + 7); for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = r() * 0.8; ell(Math.cos(a) * 140 * d, -60 + Math.sin(a) * 28 * d, 18 * cr + 4, 7 * cr + 2, { wash: MY.oil, washA: 0.85 * cr, w: 1, col: MY.oilD }); }
      for (let i = 0; i < 10; i++) { const a = r() * 6.28, d = r() * 0.8; blob(ellPts(Math.cos(a) * 140 * d, -64 + Math.sin(a) * 26 * d, 12 * cr + 3, 8 * cr + 2, 0, 0, 8), { wash: '#f4e6b0', washA: 1, w: 1.4, col: MY.mayoS }); } } }
  ell(0, -60, 172, 36, { wash: '#000000', washA: 0, w: 3, col: '#5a4a3a' }); pencil(ellPts(0, -62, 168, 33, 0, 3.4, 18), { w: 4, col: '#ffffff', a: 0.6, pass2: false });
  if (o.whisk) { push(30, -70, 1, 0.45 + Math.sin(t * 14) * 0.25); pencil([[0, 0], [0, -230]], { w: 10, col: '#7a5a3a', pass2: false }); rect(-9, -240, 18, 60, { wash: '#8a6a4a', washA: 1, w: 1.6 });
    for (let i = 0; i < 5; i++) pencil(spline([[0, -10], [-34 + i * 17, 60], [0, 104]], false, 6), { w: 3, col: '#b8bcc4', pass2: false }); pop(); }
  pop();
}
function mayoJar(x, y, s, t, o = {}) {                                         // стеклянная банка майонеза: o.lid 'on'|'off'|угол, o.label (надпись), o.ribbon — синяя лента 1913, o.level 0..1
  push(x, y, s); const key = o.key || 30030, lv = o.level === undefined ? 0.85 : o.level;
  const g = blob([[-80, 0], [-92, -20], [-92, -190], [-74, -214], [74, -214], [92, -190], [92, -20], [80, 0]], { wash: MY.glass, washA: 0.35, w: 2.6, col: '#6a8088', key }); ctx.save(); ctx.clip(g.path);
  rect(-100, -214 * lv, 200, 214 * lv, { wash: MY.mayo, washA: 1, line: false }); shadeG(g.path, 92, 0, -40, 0, MY.mayoD, 0.6); ctx.restore();
  pencil([[-70, -180], [-70, -30]], { w: 10, col: '#ffffff', a: 0.55, pass2: false }); pencil([[-54, -190], [-54, -150]], { w: 5, col: '#ffffff', a: 0.5, pass2: false });
  if (o.label !== false) { const L = rect(-88, -150, 176, 96, { wash: o.labelCol || '#f8f4e8', washA: 1, w: 1.8, col: '#4a4030' }); if (o.ribbon) { rect(-88, -118, 176, 30, { wash: MY.blue, washA: 1, w: 1.4 }); txt('BLUE RIBBON', 0, -96, 20, { font: 'Osw', col: '#ffffff' }); }
    txt(o.label || 'MAYONNAISE', 0, o.ribbon ? -128 : -96, fitSize(o.label || 'MAYONNAISE', 26, 'Osw', 160), { font: 'Osw', col: o.ribbon ? '#c8201a' : '#2a3a6a' }); txt(o.sub || '', 0, -64, 15, { font: 'Hand', col: '#4a4030' }); }
  const la = o.lid === 'off' ? null : (typeof o.lid === 'number' ? o.lid : 0);
  if (la !== null) { push(0, -214, 1, la); const l = rect(-82, -34, 164, 34, { wash: o.lidCol || '#2a4a9a', washA: 1, w: 2.4, col: '#0a1a3a' }); for (let i = 0; i < 14; i++) pencil([[-76 + i * 11.6, -30], [-76 + i * 11.6, -4]], { w: 2, col: '#0a1a3a', a: 0.5, pass2: false }); pencil([[-74, -28], [60, -28]], { w: 3, col: '#ffffff', a: 0.4, pass2: false }); pop(); }
  else { ell(0, -214, 74, 14, { wash: MY.mayo, washA: 1, w: 2, col: MY.mayoS }); blob([[-30, -216], [-10, -250], [12, -240], [30, -216]], { wash: MY.mayo, washA: 1, w: 1.6, col: MY.mayoS }); }
  pop();
}
function creamJug(x, y, s, t, o = {}) {                                        // кувшин сливок: o.empty — пуст, o.tip 0..1 — переворачивают, из горлышка одна капля
  push(x, y, s, -(o.tip || 0) * 2.2); const b = blob([[-50, 0], [-60, -70], [-40, -130], [-46, -150], [40, -150], [58, -130], [62, -60], [50, 0]], { wash: '#f8f4ec', washA: 1, w: 2.4, col: '#5a4a3a', key: o.key || 30050 });
  shadeG(b.path, 60, 0, -20, 0, '#b8a888', 0.5); pencil(spline([[56, -120], [100, -110], [96, -50], [58, -40]], false, 8), { w: 9, col: '#5a4a3a', pass2: false }); poly([[-46, -150], [-74, -164], [-40, -138]], { wash: '#f8f4ec', washA: 1, w: 2 });
  for (let i = 0; i < 6; i++) ell(-30 + i * 12, -80, 4, 4, { wash: '#4a7ac8', washA: 0.8, line: false });
  if (!o.empty) ell(0, -150, 42, 8, { wash: '#fffaf0', washA: 1, w: 1.4 }); pop();
  if (o.tip > 0.8) { const q = (t * 1.3) % 1; push(x - 80 * s, y - 40 * s + q * 120 * s, s); blob([[0, -16], [8, 0], [0, 8], [-8, 0]], { wash: '#fffaf0', washA: 1, w: 1.4, col: '#a89a80' }); pop(); }
}
function oilDrop(x, y, r, t, o = {}) {                                         // золотая капля масла: блик, тень, o.stretch — вытягивается
  const st = o.stretch || 0; blob([[x, y - r * (1.6 + st)], [x + r * 0.9, y - r * 0.2], [x + r, y + r * 0.4], [x, y + r], [x - r, y + r * 0.4], [x - r * 0.9, y - r * 0.2]], { wash: MY.oil, washA: o.a || 0.95, w: 2, col: MY.oilD, key: o.key || 30060 });
  ell(x - r * 0.35, y, r * 0.22, r * 0.35, { wash: '#ffffff', washA: 0.8, line: false }); ell(x + r * 0.3, y + r * 0.5, r * 0.3, r * 0.15, { wash: '#fff4a0', washA: 0.6, line: false });
}
function ukFlag(x, y, s, t) {                                                  // флаг Британии XVIII в. (без косого красного креста Патрика) — колышется
  push(x, y, s); pencil([[0, 0], [0, -260]], { w: 6, col: '#4a3a2a', pass2: false }); const wv = i => Math.sin(t * 5 - i * 0.6) * 8, P = [[0, -260], [150, -260 + wv(3)], [150, -170 + wv(3)], [0, -170]];
  const f = shape(P, { wash: '#1a2a6a', washA: 1, w: 2, col: '#0a0a2a' }); ctx.save(); ctx.clip(f.path); pencil([[0, -260], [150, -170]], { w: 16, col: '#ffffff', pass2: false }); pencil([[0, -170], [150, -260]], { w: 16, col: '#ffffff', pass2: false });
  pencil([[75, -262], [75, -168]], { w: 26, col: '#ffffff', pass2: false }); pencil([[0, -215], [150, -215]], { w: 26, col: '#ffffff', pass2: false }); pencil([[75, -262], [75, -168]], { w: 14, col: '#c8102a', pass2: false }); pencil([[0, -215], [150, -215]], { w: 14, col: '#c8102a', pass2: false }); ctx.restore(); pop();
}
function frFlag(x, y, s, t) {                                                  // белое знамя Бурбонов с золотыми лилиями — колышется
  push(x, y, s); pencil([[0, 0], [0, -260]], { w: 6, col: '#4a3a2a', pass2: false }); ell(0, -264, 7, 7, { wash: '#d8a830', washA: 1, w: 1.4 });
  const wv = i => Math.sin(t * 5 - i * 0.6) * 8; blob([[0, -260], [60, -258 + wv(1)], [150, -260 + wv(3)], [150, -170 + wv(3)], [60, -172 + wv(1)], [0, -170]], { wash: '#fbf8ee', washA: 1, w: 2, col: '#8a8070', key: 30070 });
  for (const [fx, fy] of [[40, -236], [100, -232], [70, -196], [124, -196]]) { push(fx, fy + wv(fx / 50), 0.5); blob([[0, -20], [8, -4], [0, 10], [-8, -4]], { wash: '#d8a830', washA: 1, w: 1.2, col: '#8a6a10' }); ell(-12, 0, 6, 8, { wash: '#d8a830', washA: 1, line: false }); ell(12, 0, 6, 8, { wash: '#d8a830', washA: 1, line: false }); pop(); } pop();
}
function fortMahon(x, y, s, t, o = {}) {                                       // крепость Сан-Фелипе у Маона: скала, звёздные бастионы, стены, башня, пушечные амбразуры; o.flag 'uk'|'fr'; o.fire — вспышки
  push(x, y, s); const key = o.key || 30080;
  const rock = blob([[-520, 120], [-460, -20], [-360, -60], [-200, -40], [0, -70], [200, -50], [380, -80], [520, 0], [560, 120]], { wash: '#b89a70', washA: 1, w: 3, col: '#4a3a24', key }); shadeG(rock.path, 400, 120, -200, -60, '#6a5034', 0.6); hatch(rock.path, rock.bb, { gap: 10, a: 0.18, col: '#5a4028', ang: 1.1, key: key + 1 });
  for (const bx of [-360, -60, 260]) { const bs = poly([[bx - 90, -60], [bx - 120, -170], [bx, -230], [bx + 120, -170], [bx + 90, -60]], { wash: '#d8c8a0', washA: 1, w: 2.6, col: '#5a4a30', key: key + bx }); shadeG(bs.path, bx + 120, 0, bx - 40, 0, '#9a8a64', 0.5);
    for (let i = 0; i < 5; i++) rect(bx - 80 + i * 36, -196 - Math.abs(i - 2) * 8, 18, 20, { wash: '#5a4a30', washA: 1, w: 1 }); for (let i = 0; i < 3; i++) ell(bx - 50 + i * 50, -120, 9, 7, { wash: '#2a2014', washA: 1, w: 1 }); }
  const wl = rect(-300, -200, 560, 140, { wash: '#e2d4ae', washA: 1, w: 2.4, col: '#5a4a30', key: key + 5 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) pencil([[-300 + c * 40 + (r % 2) * 20, -200 + r * 28], [-300 + c * 40 + (r % 2) * 20, -172 + r * 28]], { w: 1.2, col: '#8a7a54', a: 0.5, pass2: false });
  rect(-80, -330, 120, 130, { wash: '#d8c8a0', washA: 1, w: 2.4, col: '#5a4a30' }); for (let i = 0; i < 4; i++) rect(-76 + i * 30, -348, 18, 20, { wash: '#d8c8a0', washA: 1, w: 1.6 }); rect(-34, -300, 28, 44, { wash: '#2a2014', washA: 1, w: 1.4 });
  if (o.flag === 'fr') frFlag(-20, -340, 0.8, t); else if (o.flag !== 'none') ukFlag(-20, -340, 0.8, t);
  if (o.fire) { const r = rng(hsh(FRAME, key)); for (const bx of [-360, -60, 260]) if (r() > 0.55) { glow(bx - 50 + Math.floor(r() * 3) * 50, -120, 40, 'rgba(255,190,90,1)', 0.35); } }
  pop();
}
function shipXVIII(x, y, s, t, o = {}) {                                       // линейный корабль XVIII в.: корпус с пушечными портами, три мачты с парусами, флаг; качается
  push(x, y + Math.sin(t * 1.4 + (o.ph || 0)) * 6, s, Math.sin(t * 1.1 + (o.ph || 0)) * 0.03); const key = o.key || 30100;
  const h = blob([[-220, -40], [-200, 20], [-160, 40], [170, 40], [220, 10], [250, -60], [200, -50], [-180, -50]], { wash: o.hull || '#5a3a20', washA: 1, w: 2.6, col: '#1a0e06', key }); shadeG(h.path, 0, 40, 0, -40, '#2a1808', 0.5);
  pencil([[-190, -20], [210, -24]], { w: 8, col: '#d8a830', pass2: false }); for (let i = 0; i < 9; i++) rect(-170 + i * 40, -14, 14, 12, { wash: '#1a0e06', washA: 1, w: 1 });
  for (const [mx, mh] of [[-110, 300], [10, 360], [130, 280]]) { pencil([[mx, -50], [mx, -50 - mh]], { w: 6, col: '#3a2410', pass2: false });
    for (let k = 0; k < 3; k++) { const y0 = -80 - k * mh * 0.3, w0 = 90 - k * 18, bul = Math.sin(t * 2 + k + mx) * 6; blob([[mx - w0, y0 - mh * 0.24], [mx + w0, y0 - mh * 0.24], [mx + w0 + bul, y0 - mh * 0.12], [mx + w0, y0], [mx - w0, y0], [mx - w0 + bul, y0 - mh * 0.12]], { wash: o.sail || '#efe6cc', washA: 1, w: 1.8, col: '#6a5a3a', key: key + k + mx }); } }
  if (o.flag === 'fr') frFlag(10, -410, 0.45, t); else if (o.flag === 'uk') ukFlag(10, -410, 0.45, t);
  pop();
}
function cannon18(x, y, s, t, o = {}) {                                        // корабельная/крепостная пушка на лафете: o.fire — время выстрела (вспышка + дым)
  push(x, y, s, 0, o.flip || 1); rect(-70, -40, 150, 40, { wash: '#6a4424', washA: 1, w: 2.4, col: '#2a1408' }); for (const wx of [-50, 50]) { ell(wx, 4, 26, 26, { wash: '#5a3a1a', washA: 1, w: 2.4, col: '#2a1408' }); ell(wx, 4, 6, 6, { wash: '#2a2a2a', washA: 1, w: 1 }); }
  const b = blob([[-90, -70], [-90, -34], [130, -50], [150, -54], [150, -78], [130, -80]], { wash: '#3a3a3e', washA: 1, w: 2.4, col: '#0a0a0a' }); shadeG(b.path, 0, -34, 0, -80, '#7a7a84', 0.4);
  if (o.fire !== undefined && t > o.fire && t < o.fire + 1.4) { const q = (t - o.fire) / 1.4; if (q < 0.12) glow(170, -64, 120, 'rgba(255,200,100,1)', 0.35); for (let i = 0; i < 6; i++) ell(180 + q * (90 + i * 30), -64 - q * i * 20, 30 + q * 60, 22 + q * 40, { wash: '#e8e0d8', washA: 0.6 * (1 - q), line: false }); }
  pop();
}
function mortero(x, y, s, t, o = {}) {                                         // менорканская глиняная ступка-морте с пестиком, внутри соус
  push(x, y, s); const b = blob([[-90, -70], [-80, 0], [-50, 30], [50, 30], [80, 0], [90, -70]], { wash: '#c86a3a', washA: 1, w: 2.6, col: '#5a2a10', key: o.key || 30120 }); shadeG(b.path, 90, 0, -30, 0, '#8a3a18', 0.5);
  pencil([[-86, -40], [86, -40]], { w: 3, col: '#f4d8a0', a: 0.6, pass2: false }); ell(0, -70, 90, 18, { wash: MY.mayo, washA: 1, w: 2, col: '#5a2a10' });
  push(10, -80, 1, 0.5 + Math.sin(t * 8) * 0.2); rect(-12, -150, 24, 150, { wash: '#a8784a', washA: 1, w: 2, col: '#4a2a10' }); pop(); pop();
}
function garlicBulb(x, y, s) { push(x, y, s); blob([[0, -60], [30, -20], [44, 10], [20, 30], [-20, 30], [-44, 10], [-30, -20]], { wash: '#f4ece0', washA: 1, w: 2, col: '#8a7a6a' }); for (const dx of [-20, 0, 20]) pencil([[dx * 0.4, -50], [dx, 26]], { w: 1.4, col: '#b8a898', pass2: false }); pop(); }   // головка чеснока
function mustardJar(x, y, s) { push(x, y, s); blob([[-40, 0], [-44, -90], [44, -90], [40, 0]], { wash: '#d8a820', washA: 1, w: 2, col: '#6a4a08' }); rect(-46, -110, 92, 22, { wash: '#2a2a2a', washA: 1, w: 1.6 }); rect(-40, -70, 80, 40, { wash: '#f8f0d8', washA: 1, w: 1.2 }); txt('MOUTARDE', 0, -44, 12, { font: 'Osw', col: '#6a4a08' }); pop(); }   // баночка горчицы
Object.assign(PROPS, {
  spoonMayoP() { push(0, -10, 0.7, -0.3); pencil([[0, 0], [0, -120]], { w: 6, col: '#c8ccd4', pass2: false }); ell(0, 12, 20, 26, { wash: MY.mayo, washA: 1, w: 1.6, col: '#a8acb4' }); blob([[-12, 0], [0, -14], [12, 0]], { wash: MY.mayo, washA: 1, w: 1, col: MY.mayoS }); pop(); },   // ложка майонеза с завитком
  whiskMayoP() { push(0, -10, 0.75, 0.3); pencil([[0, 0], [0, -130]], { w: 8, col: '#7a5a3a', pass2: false }); for (let i = 0; i < 4; i++) pencil(spline([[0, 0], [-22 + i * 14, 44], [0, 76]], false, 5), { w: 2.4, col: '#b8bcc4', pass2: false }); blob([[-16, 50], [0, 30], [16, 50], [0, 80]], { wash: MY.mayo, washA: 0.9, w: 1, col: MY.mayoS }); pop(); },   // венчик в майонезе
  jarMayoP() { mayoJar(0, 30, 0.42, 0, { key: 30140, ribbon: 1, label: "HELLMANN'S" }); },          // банка 1913 с синей лентой
  bowlMayoP() { mayoBowl(0, 10, 0.36, 0, { key: 30141 }); },                                         // миска майонеза
  quillP() { push(0, -10, 0.8, 0.4); pencil([[0, 40], [0, -100]], { w: 3, col: '#3a2a1a', pass2: false }); blob([[0, -110], [16, -60], [6, 20], [0, 40], [-6, 0], [-10, -60]], { wash: '#f8f4ec', washA: 1, w: 1.4, col: '#8a8070' }); pop(); },   // гусиное перо
  telescopeP() { push(0, -10, 0.8, -0.2); rect(-8, -140, 16, 140, { wash: '#a87a3a', washA: 1, w: 1.6, col: '#4a2a08' }); rect(-11, -60, 22, 14, { wash: '#d8a830', washA: 1, w: 1.2 }); rect(-10, -150, 20, 14, { wash: '#d8a830', washA: 1, w: 1.2 }); pop(); },   // подзорная труба
});
const INGR_C30 = {                                                           // иконки шкалы 030 (квадрат ±30)
  cream(s, t) { creamJug(0, 26, 0.32, t, { key: 30150 }); },
  yolk(s, t) { egg(0, 2, 0.5, 0, { cracked: 1, key: 30151 }); },
  oil(s, t) { oilDrop(0, 6, 20, t, { key: 30152 }); },
  lemon(s, t) { lemonSlice(0, 2, 26, 0.3, {}); },
  jar(s, t) { mayoJar(0, 30, 0.27, t, { key: 30153, ribbon: 1, label: 'MAYO' }); },
  mustard(s, t) { mustardJar(0, 28, 0.5); },
  garlic(s, t) { garlicBulb(0, 14, 0.62); },
};
