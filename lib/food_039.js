/* 039 — еда выпуска «Танхулу»: ягода боярышника в сахарном стекле (блики, подтёки, трещины), клубника/виноград/райское яблочко в стекле,
   шпажка танхулу (боярышник / клубника / микс 1900), соломенный сноп-шпажечник торговца, тыква-горлянка, повестка, медный сотейник с сиропом и термометром.
   Иконки шкалы INGR_C39 (квадрат ±30), реквизит Тома — PROPS (tangP, tangBiteP, strawSkP, mixSkP, inkBrushP, gourdP, summonsP, dipSkP). */
const CTH = { haw: '#c8241e', hawL: '#ff5a40', hawD: '#6a0a0a', straw: '#e02a2a', strawD: '#7a0a10', seed: '#f8e070', leaf: '#3a8a3a', leafD: '#1a4a1a',
  grape: '#6a2a7a', grapeL: '#b06ad0', grapeG: '#8ac04a', apple: '#e8a040', appleR: '#d84a2a', stick: '#e8cc8a', stickD: '#8a6a2a',
  glassL: 'rgba(255,255,255,0.9)', syrup: '#f0b040', syrupD: '#a8641a', copper: '#c8743a', copperD: '#6a3014', gourd: '#d8b860', gourdD: '#8a6a20', paper: '#f4ecd8' };

function glassShell(x, y, r, t, o = {}) {                                   // сахарное стекло поверх ягоды: тонкий контур, два блика, подтёк вниз, искры
  const k = o.key || 39000, rr = rng(k);
  ell(x, y, r * 1.06, r * 1.04, { wash: 'rgba(255,240,220,0.14)', washA: 1, w: 1.4, col: 'rgba(255,255,255,0.55)', a: 0.8 });
  ell(x - r * 0.38, y - r * 0.42, r * 0.34, r * 0.18, { wash: '#ffffff', washA: 0.85, line: false, rot: -0.6 });
  ell(x + r * 0.42, y + r * 0.2, r * 0.1, r * 0.22, { wash: '#ffffff', washA: 0.45, line: false, rot: 0.3 });
  if (o.drip !== false) { const dx = x + (rr() - 0.5) * r * 0.6; blob([[dx - r * 0.16, y + r * 0.9], [dx, y + r * 1.32 + Math.sin(t * 2 + k) * 2], [dx + r * 0.16, y + r * 0.9]], { wash: 'rgba(255,236,200,0.55)', washA: 1, w: 1, col: 'rgba(255,255,255,0.6)' }); }
  if (o.sparkle !== false) { const ph = (t * 1.3 + rr()) % 1; if (ph < 0.25) { const a = Math.sin(ph / 0.25 * Math.PI), sx = x - r * 0.5, sy = y - r * 0.55; pencil([[sx - 9 * a, sy], [sx + 9 * a, sy]], { w: 2, col: '#ffffff', a, pass2: false }); pencil([[sx, sy - 9 * a], [sx, sy + 9 * a]], { w: 2, col: '#ffffff', a, pass2: false }); } }
  if (o.crack) { const c = clamp(o.crack); for (let i = 0; i < 5; i++) { const a = rr() * 6.28, l = r * (0.4 + rr() * 0.6) * c; pencil([[x, y], [x + Math.cos(a) * l * 0.5 + (rr() - 0.5) * 6, y + Math.sin(a) * l * 0.5], [x + Math.cos(a) * l, y + Math.sin(a) * l]], { w: 1.6, col: '#ffffff', a: 0.85, pass2: false }); } }
}
function haw(x, y, r, t, o = {}) {                                          // ягода боярышника: красная, с тёмной «чашечкой» и крапинками, в стекле
  const k = o.key || 39010, rr = rng(k);
  const b = ell(x, y, r, r * 0.96, { wash: o.col || CTH.haw, washA: 1, w: 2, col: CTH.hawD, key: k });
  shadeG(b.path, x - r, y - r, x + r, y + r, CTH.hawD, 0.55); hatch(b.path, b.bb, { gap: 7, a: 0.12, col: CTH.hawD, ang: 0.8, key: k + 1, w: 1 });
  ell(x - r * 0.3, y - r * 0.3, r * 0.45, r * 0.35, { wash: CTH.hawL, washA: 0.35, line: false });
  for (let i = 0; i < 6; i++) ell(x + (rr() - 0.5) * r * 1.3, y + (rr() - 0.5) * r * 1.3, 1.6, 1.6, { wash: '#ffd0a0', washA: 0.6, line: false });
  if (o.calyx !== false) { const cy = y - r * 0.92; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.45; pencil([[x, cy + 2], [x + Math.cos(a) * r * 0.2, cy + Math.sin(a) * r * 0.16 + 2]], { w: 2, col: '#3a1a0a', pass2: false }); } }
  if (o.bite) { const bt = blob([[x + r * 0.2, y - r], [x + r * 1.1, y - r * 0.5], [x + r * 1.1, y + r * 0.3], [x + r * 0.5, y], [x + r * 0.55, y - r * 0.45]], { wash: '#f8d8a0', washA: 1, w: 1.6, col: CTH.hawD }); ell(x + r * 0.7, y - r * 0.3, r * 0.12, r * 0.08, { wash: '#6a3a1a', washA: 1, line: false }); }
  if (o.shell !== false) glassShell(x, y, r, t, { key: k + 2, crack: o.crack, drip: o.drip, sparkle: o.sparkle });
}
function strawB(x, y, r, t, o = {}) {                                       // клубника в стекле: сердечко, семечки, зелёный хвостик
  const k = o.key || 39030, s = r / 30;
  const b = blob([[x - 28 * s, y - 18 * s], [x - 30 * s, y + 4 * s], [x - 14 * s, y + 26 * s], [x, y + 34 * s], [x + 14 * s, y + 26 * s], [x + 30 * s, y + 4 * s], [x + 28 * s, y - 18 * s], [x, y - 24 * s]], { wash: CTH.straw, washA: 1, w: 2, col: CTH.strawD, key: k });
  shadeG(b.path, x - 30 * s, y, x + 30 * s, y, CTH.strawD, 0.45);
  for (let i = 0; i < 12; i++) { const a = (i % 4) - 1.5, row = Math.floor(i / 4); ell(x + a * 13 * s, y - 8 * s + row * 13 * s, 1.8 * s, 2.6 * s, { wash: CTH.seed, washA: 1, line: false }); }
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.55; blob([[x, y - 22 * s], [x + Math.cos(a - 0.2) * 22 * s, y - 22 * s + Math.sin(a - 0.2) * 12 * s], [x + Math.cos(a) * 26 * s, y - 24 * s + Math.sin(a) * 14 * s]], { wash: CTH.leaf, washA: 1, w: 1.2, col: CTH.leafD }); }
  if (o.shell !== false) glassShell(x, y + 4 * s, r * 1.05, t, { key: k + 2, crack: o.crack });
}
function grapeB(x, y, r, t, o = {}) {                                       // виноградина в стекле (o.green — зелёная)
  const k = o.key || 39040; const b = ell(x, y, r * 0.86, r, { wash: o.green ? CTH.grapeG : CTH.grape, washA: 1, w: 2, col: o.green ? '#3a5a1a' : '#2a0a3a', key: k });
  shadeG(b.path, x - r, y, x + r, y, o.green ? '#3a5a1a' : '#2a0a3a', 0.45); ell(x - r * 0.25, y - r * 0.3, r * 0.3, r * 0.4, { wash: o.green ? '#d8f0a0' : CTH.grapeL, washA: 0.4, line: false });
  if (o.shell !== false) glassShell(x, y, r, t, { key: k + 2, drip: false, crack: o.crack });
}
function crabB(x, y, r, t, o = {}) {                                        // райское яблочко-хайтан: жёлто-красное, с хвостиком
  const k = o.key || 39050; const b = ell(x, y, r, r * 0.92, { wash: CTH.apple, washA: 1, w: 2, col: '#6a2a0a', key: k });
  shadeG(b.path, x + r, y, x - r, y, CTH.appleR, 0.75); pencil([[x, y - r * 0.9], [x + 4, y - r * 1.35]], { w: 2.4, col: '#4a2a0a', pass2: false });
  if (o.shell !== false) glassShell(x, y, r, t, { key: k + 2, crack: o.crack });
}
function tangSkewer(x, y, s, t, o = {}) {                                   // шпажка танхулу: y — низ палочки; o.kind 'haw'|'straw'|'mix'|'grape', o.n ягод, o.bite — верхняя откушена, o.rot
  push(x, y, s, o.rot || 0); const key = o.key || 39100, n = o.n || 5, kind = o.kind || 'haw', R = 30;
  const st = rect(-5, -n * R * 1.9 - 70, 10, n * R * 1.9 + 70, { wash: CTH.stick, washA: 1, w: 1.6, col: CTH.stickD, key: key }); shadeG(st.path, -5, 0, 5, 0, CTH.stickD, 0.35);
  for (let i = 0; i < n; i++) { const by = -60 - R - i * R * 1.9, bk = key + 10 + i * 7, top = i === n - 1;
    const kk = kind === 'mix' ? ['haw', 'grape', 'crab', 'haw', 'grape', 'crab'][i % 6] : kind;
    if (kk === 'straw') strawB(0, by, R * 1.08, t, { key: bk, crack: top && o.crack });
    else if (kk === 'grape') grapeB(0, by, R * 0.86, t, { key: bk, green: o.green || i % 2 === 1, crack: top && o.crack });
    else if (kk === 'crab') crabB(0, by, R * 0.9, t, { key: bk, crack: top && o.crack });
    else haw(0, by, R, t, { key: bk, bite: top && o.bite, crack: top && o.crack }); }
  pop();
}
function strawBundle(x, y, s, t, o = {}) {                                  // соломенный сноп на шесте: в него воткнуты шпажки веером (пекинский торговец)
  push(x, y, s, o.rot || 0); const key = o.key || 39160, n = o.n || 14, rr = rng(key);
  const pole = rect(-8, -620, 16, 620, { wash: '#7a5226', washA: 1, w: 2, col: '#2a1408', key }); shadeG(pole.path, -8, 0, 8, 0, '#2a1408', 0.4);
  const bd = blob([[-70, -520], [-84, -600], [-60, -700], [0, -730], [60, -700], [84, -600], [70, -520], [0, -500]], { wash: '#d8b860', washA: 1, w: 2.4, col: '#6a4a10', key: key + 1 });
  shadeG(bd.path, -84, 0, 84, 0, '#6a4a10', 0.45); hatch(bd.path, bd.bb, { gap: 5, a: 0.35, col: '#8a6a20', ang: 1.45, key: key + 2, w: 1 });
  pencil([[-74, -560], [74, -560]], { w: 5, col: '#a8241e', pass2: false }); pencil([[-80, -660], [80, -660]], { w: 5, col: '#a8241e', pass2: false });   // красная перевязь
  for (let i = 0; i < n; i++) { const a = -Math.PI + (i + 0.5) / n * Math.PI, bx = Math.cos(a) * 70, by = -615 + Math.sin(a) * 90;
    if (o.taken && i === (o.taken | 0) % n && (o.takenK || 0) > 0.5) continue;
    tangSkewer(bx, by, 0.42, t, { key: key + 10 + i * 31, n: 4, rot: a + Math.PI / 2, kind: o.mix ? 'mix' : 'haw' }); }
  pop();
}
function gourd(x, y, s, o = {}) {                                           // тыква-горлянка: два шара с перехватом и хвостик
  push(x, y, s, o.rot || 0); const key = o.key || 39200;
  const g = blob([[-34, 0], [-44, -34], [-30, -66], [-14, -76], [-20, -100], [-14, -126], [0, -134], [14, -126], [20, -100], [14, -76], [30, -66], [44, -34], [34, 0], [0, 10]], { wash: o.col || CTH.gourd, washA: 1, w: 2.2, col: CTH.gourdD, key });
  shadeG(g.path, -44, 0, 44, 0, CTH.gourdD, 0.5); hatch(g.path, g.bb, { gap: 9, a: 0.1, col: CTH.gourdD, ang: 1.2, key: key + 1, w: 1 });
  pencil([[-16, -78], [16, -78]], { w: 4, col: o.band || '#a8241e', pass2: false }); pencil([[0, -134], [4, -150]], { w: 3, col: '#4a3a0a', pass2: false });
  ell(-14, -40, 9, 14, { wash: '#fff4c8', washA: 0.4, line: false }); pop();
}
function summons(x, y, s, t, o = {}) {                                      // повестка: лист, красная шапка, текст, печать (o.box — регистрировать табличку)
  push(x, y, s, o.rot || 0); const key = o.key || 39220;
  const p = rect(-120, -160, 240, 320, { wash: CTH.paper, washA: 1, w: 2.4, col: '#5a4a3a', key }); shadeG(p.path, -120, -160, 120, 160, '#c8b890', 0.25);
  rect(-120, -160, 240, 56, { wash: '#a8241e', washA: 1, w: 2, col: '#5a0a0a' });
  txt('ПОВЕСТКА', 0, -122, fitSize('ПОВЕСТКА', 34, 'Osw', 210), { font: 'Osw', col: '#fff4e0', align: 'center' });
  txt('ТАНХУЛУ', 0, -52, fitSize('ТАНХУЛУ', 40, 'Osw', 210), { font: 'Osw', col: '#2a1a0a', align: 'center' });
  txt('явиться в парламент', 0, -10, fitSize('явиться в парламент', 24, 'Hand', 210), { font: 'Hand', col: '#3a2a1a', align: 'center' });
  for (let i = 0; i < 4; i++) pencil([[-90, 30 + i * 22], [90 - i * 16, 30 + i * 22]], { w: 2, col: '#8a7a6a', a: 0.5, pass2: false });
  if ((o.stamp || 0) > 0) { const k = clamp(o.stamp); push(54, 116, 1 + (1 - k) * 0.6, -0.2); ctx.globalAlpha *= k; ell(0, 0, 46, 46, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#c8241e' }); txt('2023', 0, 8, 22, { font: 'Osw', col: '#c8241e', align: 'center' }); ctx.globalAlpha /= k; pop(); }
  if (o.box) hudBox(o.box, -120, -160, 120, 160); pop();
}
function syrupPot(x, y, s, t, o = {}) {                                     // медный сотейник с кипящим сиропом и стрелочным термометром (o.temp 0..1 → 0..150 °C)
  push(x, y, s); const key = o.key || 39240, tp = clamp(o.temp === undefined ? 1 : o.temp);
  ell(0, 8, 190, 24, { wash: '#000000', washA: 0.3, line: false });
  const body = blob([[-160, -150], [-150, -20], [-120, 0], [120, 0], [150, -20], [160, -150]], { wash: CTH.copper, washA: 1, w: 2.6, col: CTH.copperD, key }); shadeG(body.path, -160, 0, 160, 0, CTH.copperD, 0.55);
  for (let i = 0; i < 3; i++) pencil([[-150, -40 - i * 40], [150, -40 - i * 40]], { w: 1.4, col: '#ffd0a0', a: 0.25, pass2: false });
  rect(160, -140, 150, 18, { wash: '#3a2a1a', washA: 1, w: 2, col: '#1a0a04' });   // ручка
  ell(0, -150, 160, 26, { wash: lerpC('#f8e0a0', CTH.syrup, tp), washA: 1, w: 2.2, col: CTH.copperD });
  const rr = rng(key + 1); for (let i = 0; i < 12; i++) { const ph = (t * (0.8 + tp) + rr()) % 1, bx = (rr() - 0.5) * 260, br = 5 + rr() * 9; if (tp > 0.15) ell(bx, -150 + (rr() - 0.5) * 20, br * (0.4 + ph), br * (0.3 + ph * 0.6), { wash: '#fff0c0', washA: 0.5 * (1 - ph), w: 1, col: CTH.syrupD, a: 0.6 * (1 - ph) }); }
  push(-110, -300, 1); const th = rect(-8, 0, 16, 160, { wash: '#d8d8dc', washA: 1, w: 1.6, col: '#3a3a40' }); shadeG(th.path, -8, 0, 8, 0, '#3a3a40', 0.3);   // термометр
  const dial = ell(0, -40, 52, 52, { wash: '#f8f4ec', washA: 1, w: 3, col: '#3a3a40', key: key + 3 });
  for (let i = 0; i <= 6; i++) { const a = Math.PI * 0.75 + i / 6 * Math.PI * 1.5; pencil([[Math.cos(a) * 40, -40 + Math.sin(a) * 40], [Math.cos(a) * 48, -40 + Math.sin(a) * 48]], { w: i === 6 ? 4 : 2, col: i === 6 ? '#c8241e' : '#3a3a40', pass2: false }); }
  const na = Math.PI * 0.75 + tp * Math.PI * 1.5; pencil([[0, -40], [Math.cos(na) * 40, -40 + Math.sin(na) * 40]], { w: 4, col: '#c8241e', pass2: false }); ell(0, -40, 6, 6, { wash: '#3a3a40', washA: 1, line: false });
  if (o.box) { txt('°C', 0, -8, 18, { font: 'Osw', col: '#3a3a40', align: 'center' }); }
  pop(); pop();
}
const INGR_C39 = {                                                          // иконки шкалы 039
  haw(s, t) { haw(0, 2, 20, t || 0, { key: 39300, drip: false, sparkle: false }); },
  sugar(s, t) { for (let i = 0; i < 3; i++) { const r = rng(39310 + i); poly([[-16 + i * 14, 14], [-22 + i * 14 + r() * 4, -6], [-12 + i * 14, -18 - r() * 6], [-2 + i * 14, -4], [-6 + i * 14, 14]], { wash: '#f8fbff', washA: 1, w: 1.4, col: '#7a8a9a' }); } },
  stick(s, t) { push(0, 0, 1, 0.6); rect(-3, -28, 6, 56, { wash: CTH.stick, washA: 1, w: 1.4, col: CTH.stickD }); pop(); },
  grape(s, t) { grapeB(-8, 2, 13, t || 0, { key: 39320, shell: false }); grapeB(10, -4, 12, t || 0, { key: 39322, green: 1, shell: false }); },
  apple(s, t) { crabB(0, 4, 18, t || 0, { key: 39330, shell: false }); },
  straw(s, t) { strawB(0, 2, 20, t || 0, { key: 39340, shell: false }); },
  glass(s, t) { ell(0, 0, 22, 22, { wash: 'rgba(220,240,255,0.5)', washA: 1, w: 2, col: '#6a9ab0' }); ell(-8, -8, 7, 4, { wash: '#ffffff', washA: 0.9, line: false, rot: -0.6 }); pencil([[-4, 4], [6, -2], [12, 8]], { w: 1.4, col: '#ffffff', pass2: false }); },
};
Object.assign(PROPS, {
  tangP(t) { tangSkewer(0, 40, 0.5, t || 0, { key: 39400, n: 5 }); },                                  // шпажка боярышника в лапе
  tangBigP(t) { tangSkewer(0, 40, 0.85, t || 0, { key: 39410, n: 5 }); },                               // обложка: крупная блестящая шпажка
  tangBiteP(t) { tangSkewer(0, 40, 0.5, t || 0, { key: 39402, n: 5, bite: 1, crack: 1 }); },             // верхняя ягода откушена, стекло треснуло
  strawSkP(t) { tangSkewer(0, 40, 0.5, t || 0, { key: 39404, n: 4, kind: 'straw' }); },                 // клубничная шпажка
  mixSkP(t) { tangSkewer(0, 40, 0.5, t || 0, { key: 39406, n: 5, kind: 'mix' }); },                     // пекинская шпажка 1900: виноград, яблочки, боярышник
  dipSkP(t) { tangSkewer(0, 40, 0.5, t || 0, { key: 39408, n: 4, kind: 'straw' }); ell(0, -80, 8, 14, { wash: 'rgba(255,220,150,0.8)', washA: 1, line: false }); },   // только что из сиропа — капля
  inkBrushP() { pencil([[0, 0], [0, -150]], { w: 7, col: '#5a3a1a', pass2: false }); blob([[-7, -150], [-6, -180], [0, -200], [6, -180], [7, -150]], { wash: '#1a1a1a', washA: 1, w: 1.4, col: '#000' }); },   // кисть для письма
  gourdP() { gourd(0, 30, 0.9, { key: 39410 }); },
  silkFanP() { pencil([[0, 24], [0, -60]], { w: 7, col: '#6a3a14', pass2: false }); const f = ell(0, -118, 58, 58, { wash: '#f4e8c8', washA: 1, w: 2.4, col: '#6a3a14' }); shadeG(f.path, -58, -176, 58, -60, '#c8a060', 0.3);   // круглый шёлковый веер
    pencil(spline([[-40, -100], [-10, -150], [14, -120], [40, -160]], false, 8), { w: 3, col: '#5a6a6a', a: 0.7, pass2: false }); for (let i = 0; i < 3; i++) ell(-20 + i * 18, -96 - i * 6, 5, 5, { wash: '#e86a8a', washA: 1, line: false }); pencil([[0, 24], [0, 60]], { w: 3, col: '#c8241e', pass2: false }); },
  summonsP(t) { push(0, 0, 1, 0, -1); summons(0, -170, 0.5, t || 0, { key: 39412, stamp: 1 }); pop(); },   // Том отзеркален — лист разворачиваем обратно
});
