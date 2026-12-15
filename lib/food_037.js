/* 037 — еда выпуска «Матча»: чаша матчи (MT), венчик-тясэн, танская лепёшка чая, чайный лист, хлоропласт, комментарий-карточка, мешочек семян, печать.
   Иконки шкалы INGR_C37 (квадрат ±30), реквизит Тома — PROPS (chasenP, bowlP, bowlW, pouchP, saltP, stampP, phoneMt). */
const MT = { g: '#5f9e2e', gL: '#a6d65a', gD: '#2c5414', foam: '#b8e070', foamL: '#e4f6a8', white: '#f6f2e4', whiteD: '#cfc8b0',
  raku: '#1c1818', rakuL: '#4a3a34', glaze: '#6a3a22', bamboo: '#e2c890', bambooD: '#8a6a34', cake: '#5a4a24', cakeL: '#8a7a40', salt: '#f4f2ec' };

function matchaBowl(x, y, s, t, o = {}) {                                   // чаша: тело (раку/селадон), край, поверхность — пена (зелёная/белая), микропузыри, блик
  push(x, y, s, o.rot || 0); const key = o.key || 37000, bw = o.bowl || MT.raku, foam = o.white ? MT.white : MT.foam, foamL = o.white ? '#ffffff' : MT.foamL, deep = o.white ? MT.whiteD : MT.g;
  ell(0, 96, 150, 22, { wash: '#000000', washA: 0.28, line: false });
  const body = blob([[-150, -8], [-146, 40], [-118, 84], [-60, 108], [60, 108], [118, 84], [146, 40], [150, -8]], { wash: bw, washA: 1, w: 3.2, col: '#0a0606', key });
  shadeG(body.path, -150, 0, 150, 0, '#000000', 0.45); hatch(body.path, body.bb, { gap: 7, a: 0.12, col: '#000000', ang: 1.1, key: key + 1, w: 1.2 });
  if (!o.celadon) for (let i = 0; i < 7; i++) { const r = rng(key + 10 + i), dx = -120 + i * 40 + r() * 10; pencil(spline([[dx, -6], [dx + 4, 20 + r() * 20], [dx - 2, 40 + r() * 30]], false, 5), { w: 6, col: MT.glaze, a: 0.6, pass2: false }); }
  pencil(spline([[-120, 20], [-90, 60], [-40, 80]], false, 6), { w: 5, col: '#ffffff', a: 0.22, pass2: false });   // блик глазури
  rect(-50, 104, 100, 16, { wash: o.celadon ? '#9ab8a0' : '#6a5a4a', washA: 1, w: 2, col: '#0a0606' });               // ножка
  ell(0, -8, 150, 34, { wash: bw, washA: 1, w: 3, col: '#0a0606' }); ell(0, -6, 138, 28, { wash: deep, washA: 1, line: false });
  const f = ell(0, -4, 132, 25, { wash: foam, washA: 1, w: 1.4, col: o.white ? '#9a9478' : MT.gD, key: key + 2 }); shadeG(f.path, -130, -4, 130, -4, o.white ? MT.whiteD : MT.g, 0.4);
  const zz = o.zig ?? 0; if (zz > 0) for (let i = 0; i < 5; i++) pencil(spline([[-100 + i * 8, -18 + i * 7], [-40, -4 + i * 6 + Math.sin(t * 9 + i) * 3], [40, -16 + i * 7], [100 - i * 8, -2 + i * 6]], false, 8), { w: 1.6, col: foamL, a: 0.55 * zz, pass2: false });
  for (let i = 0; i < 26; i++) { const r = rng(key + 30 + i), a = r() * 6.283, d = Math.sqrt(r()); ell(Math.cos(a) * d * 118, -4 + Math.sin(a) * d * 20, 2 + r() * 3, 1.4 + r() * 2, { wash: foamL, washA: 0.75, line: false }); }
  ell(-50, -12, 34, 6, { wash: '#ffffff', washA: 0.4, line: false });
  if (o.steam) for (let k = 0; k < 3; k++) { const q = (t * 0.6 + k / 3) % 1; pencil(spline([[-40 + k * 40, -30 - q * 120], [-30 + k * 40 + Math.sin(t * 2 + k) * 16, -80 - q * 120], [-40 + k * 40, -130 - q * 120]], false, 6), { w: 4, col: '#ffffff', a: 0.35 * (1 - q) * o.steam, pass2: false }); }
  pop();
}
function chasen(x, y, s, rot, o = {}) {                                     // бамбуковый венчик: ручка с узлом, веер тонких зубцов, внутренний «бутон»
  push(x, y, s, rot || 0); const key = o.key || 37040;
  const h = rect(-16, -150, 32, 120, { wash: MT.bamboo, washA: 1, w: 2.2, col: MT.bambooD, key }); shadeG(h.path, -16, 0, 16, 0, MT.bambooD, 0.4);
  pencil([[-16, -112], [16, -112]], { w: 2.4, col: MT.bambooD, pass2: false }); rect(-18, -36, 36, 10, { wash: '#2a2a2a', washA: 1, w: 1.4 });
  for (let i = 0; i < 22; i++) { const a = -0.55 + i * 0.052, len = 92; pencil(spline([[Math.sin(a) * 12, -26], [Math.sin(a) * 52, 20], [Math.sin(a) * 40, -26 + len]], false, 5), { w: 1.8, col: i % 2 ? MT.bamboo : MT.bambooD, pass2: false }); }
  blob([[-14, -26], [-20, 20], [0, 40], [20, 20], [14, -26]], { wash: MT.bamboo, washA: 0.9, w: 1.4, col: MT.bambooD }); if (o.wet) ell(0, 60, 40, 12, { wash: MT.g, washA: 0.8, line: false });
  pop();
}
function teaCake(x, y, s, o = {}) {                                         // танская лепёшка чая: прессованный диск с дыркой в центре, листочки, оттиск
  push(x, y, s, o.rot || 0); const key = o.key || 37060, roast = o.roast || 0;
  ell(0, 10, 104, 30, { wash: '#000000', washA: 0.25, line: false });
  const d = ell(0, 0, 100, 100, { wash: lerpC(MT.cakeL, '#4a2a10', roast), washA: 1, w: 3, col: '#2a1a08', key }); shadeG(d.path, -100, -100, 100, 100, '#2a1a08', 0.5);
  for (let i = 0; i < 30; i++) { const r = rng(key + 2 + i), a = r() * 6.283, rr = 24 + r() * 68; push(Math.cos(a) * rr, Math.sin(a) * rr, 1, r() * 6); ell(0, 0, 9, 3.5, { wash: lerpC('#6a7a2a', '#3a2a0a', roast), washA: 0.9, w: 0.8, col: '#2a1a08' }); pop(); }
  ell(0, 0, 18, 18, { wash: '#1a0e04', washA: 1, w: 2, col: '#0a0602' }); ell(0, 0, 42, 42, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#2a1a08', a: 0.5 });
  if (roast > 0.3) glow(0, 0, 120, 'rgba(255,140,60,1)', 0.18 * roast); pop();
}
function teaLeaf(x, y, s, rot, o = {}) {                                    // чайный лист: зубчатый край, средняя жилка, боковые жилки
  push(x, y, s, rot || 0); const key = o.key || 37080, c = o.col || '#4f8a2a';
  const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20, w = Math.sin(u * 3.14) * 46 * (1 - u * 0.25); pts.push([u * 200 - 100, -w + (i % 2 ? 3 : 0)]); } for (let i = 20; i >= 0; i--) { const u = i / 20, w = Math.sin(u * 3.14) * 46 * (1 - u * 0.25); pts.push([u * 200 - 100, w - (i % 2 ? 3 : 0)]); }
  const L = poly(pts, { wash: c, washA: 1, w: 2.2, col: '#1a3a0a', key }); shadeG(L.path, 0, -46, 0, 46, '#1a3a0a', 0.35);
  pencil([[-100, 0], [100, 0]], { w: 2.6, col: '#c8e090', a: 0.8, pass2: false }); for (let i = 0; i < 6; i++) { const vx = -70 + i * 28; pencil([[vx, 0], [vx + 22, -30 + i * 2]], { w: 1.4, col: '#c8e090', a: 0.6, pass2: false }); pencil([[vx, 0], [vx + 22, 30 - i * 2]], { w: 1.4, col: '#c8e090', a: 0.6, pass2: false }); }
  pop();
}
function chloro(x, y, s, t, o = {}) {                                       // хлоропласт: двойная мембрана, стопки гран, светится от «паники»
  const sw = 1 + (o.swell || 0) * 0.35 + Math.sin(t * 2 + x * 0.01) * 0.02; push(x, y, s * sw, o.rot || 0); const key = o.key || 37100, gl = o.glow || 0;
  if (gl > 0) glow(0, 0, 170, 'rgba(150,240,80,1)', 0.35 * gl);
  const m = ell(0, 0, 120, 64, { wash: lerpC('#4a8a2a', '#7ad03a', gl), washA: 1, w: 3, col: '#14300a', key }); shadeG(m.path, 0, -64, 0, 64, '#14300a', 0.45);
  ell(0, 0, 108, 54, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.6, col: '#a8e070', a: 0.6 });
  for (let g = 0; g < 5; g++) { const gx = -72 + g * 36, gy = Math.sin(g * 1.7) * 10; for (let k = 0; k < 4; k++) ell(gx, gy - 15 + k * 10, 14, 5, { wash: lerpC('#2a6a14', '#5ac020', gl), washA: 1, w: 1, col: '#0a2004' }); if (g < 4) pencil([[gx + 12, gy], [gx + 26, gy + 4]], { w: 1.4, col: '#1a4a0a', a: 0.7, pass2: false }); }
  ell(-50, -32, 30, 8, { wash: '#ffffff', washA: 0.25, line: false }); pop();
}
function commentCard(x, y, s, k, o = {}) {                                  // карточка комментария: аватар, ник, текст в 2 строки, сердечко (рисовать в hud)
  if (k <= 0) return; push(x, y, s * (0.6 + 0.4 * k), o.rot ?? -0.025); ctx.globalAlpha = Math.min(1, k * 1.5); const w = o.w || 640, h = 190;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 10; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.fill(); ctx.restore();
  ell(-w / 2 + 62, -h / 2 + 62, 36, 36, { wash: '#e8a0c0', washA: 1, w: 2, col: '#5a2a3a' }); ell(-w / 2 + 62, -h / 2 + 54, 13, 13, { wash: '#fff0f4', washA: 1, line: false }); blob([[-w / 2 + 40, -h / 2 + 90], [-w / 2 + 62, -h / 2 + 70], [-w / 2 + 84, -h / 2 + 90]], { wash: '#fff0f4', washA: 1, line: false });
  txt(o.nick || '@matcha_skeptic', -w / 2 + 116, -h / 2 + 48, 26, { font: 'Osw', col: '#6a6a72', align: 'left' });
  (o.lines || ['Матча зелёная, как фломастер —', 'значит, подкрашивают!']).forEach((l, i) => txt(l, -w / 2 + 116, -h / 2 + 96 + i * 44, fitSize(l, 40, 'Hand', w - 150), { font: 'Hand', col: '#14141a', align: 'left' }));
  const hx = w / 2 - 44, hy = h / 2 - 40; blob([[hx, hy + 14], [hx - 18, hy - 2], [hx - 10, hy - 14], [hx, hy - 6], [hx + 10, hy - 14], [hx + 18, hy - 2]], { wash: '#e83a5a', washA: 1, w: 1.4, col: '#6a0a1a' });
  txt(o.likes || '12,4 тыс.', hx - 28, hy + 8, 20, { font: 'Osw', col: '#6a6a72', align: 'right' });
  ctx.globalAlpha = 1; pop();
}
function seedPouch(x, y, s, o = {}) {                                       // холщовый мешочек с семенами чая, завязка
  push(x, y, s, o.rot || 0); const key = o.key || 37130;
  const b = blob([[-46, -40], [-56, 20], [-40, 56], [40, 56], [56, 20], [46, -40], [20, -50], [-20, -50]], { wash: '#d8c08a', washA: 1, w: 2.4, col: '#4a3414', key }); shadeG(b.path, -56, 0, 56, 0, '#6a4a1a', 0.45); hatch(b.path, b.bb, { gap: 6, a: 0.15, col: '#6a4a1a', ang: 0.8, key: key + 1, w: 1 });
  blob([[-24, -50], [-30, -72], [0, -66], [30, -72], [24, -50]], { wash: '#c8b07a', washA: 1, w: 2, col: '#4a3414' }); pencil([[-28, -50], [28, -50]], { w: 5, col: '#8a2a1a', pass2: false });
  if (o.open) for (let i = 0; i < 5; i++) ell(-16 + i * 8, -62 - (i % 2) * 6, 6, 5, { wash: '#5a3a1a', washA: 1, w: 1, col: '#2a1a08' }); pop();
}
function sealStamp(x, y, s, k, txtS) {                                      // красная печать-штамп с текстом (оттиск)
  if (k <= 0) return; push(x, y, s * (1.6 - 0.6 * k), -0.12); ctx.globalAlpha = Math.min(1, k * 1.4);
  const r = rect(-170, -64, 340, 128, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#d4282a' }); pencil([[-158, -52], [158, -52], [158, 52], [-158, 52], [-158, -52]], { w: 2.4, col: '#d4282a', a: 0.7, pass2: false });
  txt(txtS, 0, 20, fitSize(txtS, 58, 'Osw', 300), { font: 'Osw', col: '#d4282a', align: 'center' }); ctx.globalAlpha = 1; pop();
}
const INGR_C37 = {                                                          // иконки шкалы 037
  cake(s, t) { teaCake(0, 0, 0.26, { key: 37900 }); },
  salt(s, t) { blob([[-22, 18], [-14, -8], [0, -18], [14, -8], [22, 18]], { wash: MT.salt, washA: 1, w: 1.8, col: '#6a6a6a' }); for (let i = 0; i < 6; i++) ell(-12 + i * 5, 4 - (i % 3) * 6, 2, 2, { wash: '#b8b8c0', washA: 1, line: false }); },
  powder(s, t) { blob([[-26, 16], [-12, -10], [0, -16], [12, -10], [26, 16]], { wash: MT.g, washA: 1, w: 1.8, col: MT.gD }); ell(-4, -6, 8, 3, { wash: MT.gL, washA: 0.8, line: false }); },
  whisk(s, t) { chasen(0, 10, 0.3, 0, { key: 37910 }); },
  shade(s, t) { rect(-28, -20, 56, 8, { wash: '#2a2a20', washA: 1, w: 1.4 }); for (let i = 0; i < 6; i++) pencil([[-24 + i * 9, -12], [-24 + i * 9, 0]], { w: 1.4, col: '#2a2a20', a: 0.7, pass2: false }); blob([[-18, 22], [-14, 4], [0, -2], [14, 4], [18, 22]], { wash: '#3a7a1a', washA: 1, w: 1.4, col: '#14300a' }); },
};
Object.assign(PROPS, {
  chasenP() { chasen(0, -40, 0.62, 0.15, { key: 37950 }); },                                   // венчик в лапе
  bowlP() { matchaBowl(0, -30, 0.5, 0, { key: 37952 }); },                                      // чаша с зелёной матчей
  bowlW() { matchaBowl(0, -30, 0.5, 0, { key: 37954, white: 1 }); },                            // чёрная чаша с белой пеной (Сун)
  pouchP() { seedPouch(0, -30, 0.75, { key: 37956, open: 1 }); },                               // мешочек с семенами
  saltP() { blob([[-16, 0], [-12, -22], [0, -30], [12, -22], [16, 0]], { wash: MT.salt, washA: 1, w: 1.8, col: '#6a6a6a' }); },   // щепоть соли
  stampP() { rect(-22, -90, 44, 70, { wash: '#6a3a1a', washA: 1, w: 2.2, col: '#2a1408' }); rect(-34, -22, 68, 26, { wash: '#d4282a', washA: 1, w: 2, col: '#5a0a0a' }); },   // печать
  phoneMt() { rect(-40, -120, 80, 150, { wash: '#16161c', washA: 1, w: 3, col: '#000000' }); rect(-34, -112, 68, 132, { wash: '#f4f4f6', washA: 1, w: 1, col: '#000000' }); ell(-18, -92, 8, 8, { wash: '#e8a0c0', washA: 1, line: false }); for (let i = 0; i < 4; i++) rect(-28, -76 + i * 14, 50 - (i % 2) * 14, 5, { wash: '#9a9aa4', washA: 1, line: false }); rect(-30, -10, 60, 26, { wash: MT.g, washA: 1, line: false }); },
});
function cnHat(x, y, s, kind, fl = 1) {                                    // головной убор поверх human(): futou — чёрная шапка с хвостами, bun — пучок с заколкой, wusha — с «крыльями»
  push(x, y, s, 0, fl); const hy = -284;
  if (kind === 'futou' || kind === 'wusha') { blob([[-40, hy + 6], [-38, hy - 30], [-14, hy - 46], [14, hy - 46], [38, hy - 30], [40, hy + 6]], { wash: '#1c1a22', washA: 1, w: 1.6, col: '#08080a' }); blob([[-16, hy - 40], [-14, hy - 70], [14, hy - 70], [16, hy - 40]], { wash: '#24222a', washA: 1, w: 1.4, col: '#08080a' });
    if (kind === 'futou') for (const sd of [-1, 1]) pencil(spline([[sd * 20, hy - 20], [sd * 50, hy], [sd * 56, hy + 40]], false, 4), { w: 5, col: '#1c1a22', pass2: false });
    else for (const sd of [-1, 1]) { pencil([[sd * 36, hy - 26], [sd * 80, hy - 30]], { w: 2.4, col: '#1c1a22', pass2: false }); ell(sd * 92, hy - 30, 16, 7, { wash: '#1c1a22', washA: 0.9, w: 1, col: '#08080a' }); } }
  if (kind === 'bun') { ell(0, hy - 24, 22, 18, { wash: '#1a1410', washA: 1, w: 1.4 }); pencil([[-26, hy - 26], [26, hy - 20]], { w: 3, col: '#c8a050', pass2: false }); }
  pop();
}
Object.assign(PROPS, { cakeP() { teaCake(0, -40, 0.42, { key: 37958, roast: 0.4 }); } });
