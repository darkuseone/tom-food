/* 031 — еда выпуска «Хот-дог»: сосиска (франкфуртер/винер, связка), булка, хот-дог с горчицей/кетчупом/луком, такса (в т. ч. в булке — карикатура),
   тележка Фельтмана с печкой, «собачий фургон» (lunch wagon) 1890-х, монета 5 центов, вымпел Йеля, бутылка горчицы, связка сосисок. Реквизит Тома — PROPS. */
const HD = { saus: '#c8583a', sausD: '#8a3020', sausL: '#e8885a', bun: '#e8b468', bunD: '#b87a34', bunL: '#f8d898', must: '#f0c418', mustD: '#b88a08', ketch: '#c81e1a', onion: '#f4efe0', kraut: '#e8dca0', chrome: '#c8ccd2' };
function sausage(x, y, s, t, o = {}) {                                         // сосиска: o.len, o.rot, o.kind 'frank' (длинная, красная) | 'wiener' (бледная, тоньше), o.bite — откушено
  push(x, y, s, o.rot || 0); const L = o.len || 200, R = o.kind === 'wiener' ? 20 : 26, key = o.key || 31000, c = o.kind === 'wiener' ? '#e8a080' : HD.saus;
  const p = blob([[-L / 2, 0], [-L / 2 + 6, -R], [L / 2 - 6, -R], [L / 2, 0], [L / 2 - 6, R], [-L / 2 + 6, R]], { wash: c, washA: 1, w: 2.4, col: HD.sausD, key });
  shadeG(p.path, 0, R, 0, -R, HD.sausD, 0.5); pencil([[-L / 2 + 20, -R * 0.5], [L / 2 - 30, -R * 0.55]], { w: 6, col: '#ffffff', a: 0.45, pass2: false });
  for (let i = 0; i < 3; i++) pencil([[-L / 2 + 40 + i * 50, R * 0.2], [-L / 2 + 48 + i * 50, R * 0.6]], { w: 2, col: HD.sausD, a: 0.5, pass2: false });
  if (o.bite) blob([[L / 2 - 4, -R], [L / 2 - 26, -R * 0.4], [L / 2 - 16, 0], [L / 2 - 28, R * 0.5], [L / 2 - 4, R]], { wash: '#f0a88a', washA: 1, w: 1.6, col: HD.sausD });
  pencil([[-L / 2, 0], [-L / 2 - 10, -4]], { w: 3, col: HD.sausD, pass2: false }); pencil([[L / 2, 0], [L / 2 + 10, -4]], { w: 3, col: HD.sausD, pass2: false });
  pop();
}
function sausageLink(x, y, s, t, o = {}) {                                     // связка сосисок свисает дугой (o.n штук), качается
  push(x, y, s, Math.sin(t * 2 + (o.ph || 0)) * 0.05); const n = o.n || 5; for (let i = 0; i < n; i++) { const a = -0.9 + i * (1.8 / (n - 1)), xx = Math.sin(a) * 140, yy = Math.cos(a) * 110; sausage(xx, yy, 0.55, t, { rot: a + 1.57, len: 150, kind: o.kind, key: (o.key || 31010) + i }); } pencil([[0, -20], [0, -120]], { w: 3, col: '#6a5a40', pass2: false }); pop();
}
function hotBun(x, y, s, t, o = {}) {                                          // булка для хот-дога (низ/верх); o.open — раскрыта
  push(x, y, s, o.rot || 0); const L = o.len || 240, key = o.key || 31020;
  const b = blob([[-L / 2, -10], [-L / 2 + 20, -46], [L / 2 - 20, -46], [L / 2, -10], [L / 2 - 10, 26], [-L / 2 + 10, 26]], { wash: HD.bun, washA: 1, w: 2.6, col: HD.bunD, key });
  shadeG(b.path, 0, 26, 0, -46, HD.bunD, 0.55); pencil([[-L / 2 + 30, -36], [L / 2 - 40, -38]], { w: 7, col: HD.bunL, a: 0.8, pass2: false });
  const r = rng(key + 1); for (let i = 0; i < 10; i++) ell(-L / 2 + 30 + r() * (L - 60), -30 + r() * 10, 2.4, 1.4, { wash: '#f8f0d8', washA: 0.9, line: false });
  pop();
}
function hotDog(x, y, s, t, o = {}) {                                          // хот-дог: булка + сосиска + o.must / o.ketch (зигзаг) + o.onion / o.kraut; o.steam — пар; o.bite
  push(x, y, s, o.rot || 0); const L = o.len || 260, key = o.key || 31030;
  hotBun(0, 16, 1, t, { len: L, key });
  sausage(0, -14, 1, t, { len: L + 30, key: key + 2, bite: o.bite });
  if (o.kraut) { const r = rng(key + 5); for (let i = 0; i < 14; i++) pencil([[-L / 2 + 20 + r() * (L - 40), -40 + r() * 10], [-L / 2 + 30 + r() * (L - 40), -36 + r() * 10]], { w: 3, col: HD.kraut, pass2: false }); }
  if (o.onion) { const r = rng(key + 6); for (let i = 0; i < 12; i++) rect(-L / 2 + 30 + r() * (L - 60), -46 + r() * 8, 8, 8, { wash: HD.onion, washA: 1, w: 0.8 }); }
  const zig = (c, dy, k) => { const P = []; for (let i = 0; i <= 12; i++) P.push([-L / 2 + 30 + i * (L - 60) / 12, -36 + dy + (i % 2 ? -10 : 10)]); pencil(P.slice(0, Math.max(2, Math.round(13 * k))), { w: 9, col: c, pass2: false }); pencil(P.slice(0, Math.max(2, Math.round(13 * k))).map(([a, b]) => [a - 2, b - 3]), { w: 3, col: '#ffffff', a: 0.5, pass2: false }); };
  if (o.must) zig(HD.must, 0, o.must === true ? 1 : o.must); if (o.ketch) zig(HD.ketch, 8, o.ketch === true ? 1 : o.ketch);
  hotBun(0, 34, 1, t, { len: L - 10, key: key + 3, rot: 0 });
  if (o.steam) for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; pencil(spline([[-40 + i * 40, -60 - q * 120], [-30 + i * 40 + Math.sin(t * 3 + i) * 14, -90 - q * 130], [-40 + i * 40, -120 - q * 140]], false, 6), { w: 6, col: '#ffffff', a: 0.4 * (1 - q), pass2: false }); }
  pop();
}
function dachshund(x, y, s, t, o = {}) {                                       // такса (карикатурная): длинное тело, уши, хвост виляет; o.bun — в булке (карикатура «хот-дог»), o.bark
  push(x, y, s); if (o.flip) ctx.scale(-1, 1); const key = o.key || 31040, wag = Math.sin(t * 12) * 0.4, c = o.col || '#8a4a22';
  if (o.bun) hotBun(0, 30, 1.1, t, { len: 300, key: key + 9 });
  const b = blob([[-150, -10], [-140, -50], [120, -54], [150, -20], [140, 10], [-140, 14]], { wash: c, washA: 1, w: 2.6, col: '#3a1a08', key }); shadeG(b.path, 0, 14, 0, -54, '#3a1a08', 0.45);
  if (!o.bun) for (const lx of [-110, -80, 90, 120]) rect(lx - 8, 6, 16, 34, { wash: c, washA: 1, w: 2, col: '#3a1a08' });
  push(-150, -30, 1, -0.6 + wag); pencil(spline([[0, 0], [-30, -20], [-50, -50]], false, 6), { w: 10, col: c, pass2: false }); pop();
  push(160, -60, 1); const h = blob([[-30, 0], [-20, -40], [20, -44], [70, -20], [76, 4], [20, 16]], { wash: c, washA: 1, w: 2.4, col: '#3a1a08' }); ell(76, -6, 9, 8, { wash: '#1a0a04', washA: 1, w: 1 }); ell(18, -22, 7, 8, { wash: '#ffffff', washA: 1, w: 1.4 }); ell(20, -21, 3.6, 4.6, { wash: '#1a0a04', washA: 1, line: false });
    blob([[-14, -36], [-40, -10], [-36, 40], [-16, 30], [-6, -20]], { wash: '#6a3214', washA: 1, w: 2, col: '#3a1a08' });
    if (o.bark) { pencil([[60, 10], [70, 22]], { w: 3, col: '#3a1a08', pass2: false }); ell(64, 14, 10, 6, { wash: '#a8302a', washA: 1, w: 1 }); }
    pop();
  if (o.bun) { push(0, 0, 1); hotBun(0, 48, 1.1, t, { len: 290, key: key + 10 }); if (o.must) { const P = []; for (let i = 0; i <= 10; i++) P.push([-120 + i * 24, -20 + (i % 2 ? -10 : 10)]); pencil(P, { w: 8, col: HD.must, pass2: false }); } pop(); }
  pop();
}
function feltmanCart(x, y, s, t, o = {}) {                                     // тележка-«пирожковая» Фельтмана: ящик на колёсах, печка с трубой, котёл с сосисками, вывеска
  push(x, y, s); const key = o.key || 31050;
  for (const wx of [-150, 150]) { ell(wx, 0, 56, 56, { wash: '#5a3a1a', washA: 1, w: 3, col: '#2a1408' }); for (let i = 0; i < 8; i++) { const a = i * 0.785 + (o.roll || 0); pencil([[wx, 0], [wx + Math.cos(a) * 50, Math.sin(a) * 50]], { w: 3, col: '#2a1408', pass2: false }); } ell(wx, 0, 10, 10, { wash: '#2a1408', washA: 1, line: false }); }
  const box = rect(-220, -260, 440, 220, { wash: o.col || '#b8402a', washA: 1, w: 3, col: '#3a1408', key }); shadeG(box.path, 0, -40, 0, -260, '#3a1408', 0.35);
  for (let i = 0; i < 4; i++) rect(-200 + i * 104, -240, 90, 180, { wash: '#000000', washA: 0, w: 1.6, col: '#f0c060' });
  txt(o.sign || 'HOT', 0, -130, 60, { font: 'Osw', col: '#f4e6c8' });
  rect(-180, -360, 200, 100, { wash: '#3a3a3a', washA: 1, w: 2.4, col: '#1a1a1a' }); ell(-80, -360, 100, 20, { wash: '#6a6a6a', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) sausage(-150 + i * 46, -370, 0.4, t, { rot: 1.4 + i * 0.1, len: 150, key: key + 3 + i });
  rect(80, -460, 40, 200, { wash: '#2a2a2a', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) { const q = (t * 0.5 + i / 4) % 1; ell(100 + Math.sin(t + i) * 20 + q * 40, -470 - q * 200, 20 + q * 40, 16 + q * 30, { wash: '#d8d4cc', washA: 0.5 * (1 - q), line: false }); }
  if (o.fire) { ell(-80, -280, 60, 14, { wash: '#ffb040', washA: 0.9, line: false }); glow(-80, -280, 140, 'rgba(255,170,60,1)', 0.3); }
  pencil([[220, -150], [320, -170]], { w: 8, col: '#5a3a1a', pass2: false }); pop();
}
function dogWagon(x, y, s, t, o = {}) {                                        // «собачий фургон» 1890-х (lunch wagon): конный фургон-кафе с окошком, лампа, надпись o.sign
  push(x, y, s); const key = o.key || 31060;
  for (const wx of [-230, 230]) { ell(wx, 0, 70, 70, { wash: '#6a2a1a', washA: 1, w: 3, col: '#2a0a04' }); for (let i = 0; i < 10; i++) { const a = i * 0.628; pencil([[wx, 0], [wx + Math.cos(a) * 64, Math.sin(a) * 64]], { w: 2.4, col: '#2a0a04', pass2: false }); } }
  const b = rect(-330, -420, 660, 380, { wash: o.col || '#e8dcc0', washA: 1, w: 3.4, col: '#3a2a1a', key }); shadeG(b.path, 0, -40, 0, -420, '#8a7a5a', 0.4);
  poly([[-350, -420], [-300, -480], [300, -480], [350, -420]], { wash: '#8a2a1a', washA: 1, w: 3 }); for (let i = 0; i < 12; i++) rect(-330 + i * 55, -430, 55, 18, { wash: i % 2 ? '#f4e6c8' : '#c8342a', washA: 1, w: 1 });
  rect(-260, -360, 300, 160, { wash: '#ffd890', washA: 1, w: 3, col: '#3a2a1a' }); glow(-110, -280, 200, 'rgba(255,210,130,1)', 0.25); windows(-250, -350, 280, 140, 3, 1, key + 2, 0.4, '#ffe0a0', '#f0c070', 0.5);
  txt(o.sign || 'LUNCH', 0, -160, 54, { font: 'Osw', col: '#8a2a1a' }); rect(120, -360, 160, 300, { wash: '#7a4a2a', washA: 1, w: 2.4 }); ell(250, -220, 8, 8, { wash: '#d8a040', washA: 1, w: 1 });
  push(-360, -330, 1); pencil([[0, 0], [-40, 0]], { w: 4, col: '#2a2a2a', pass2: false }); ell(-50, 20, 20, 30, { wash: '#ffe080', washA: 1, w: 2, col: '#3a3a3a' }); glow(-50, 20, 80, 'rgba(255,220,130,1)', 0.35); pop();
  pop();
}
function nickel(x, y, s, t, o = {}) {                                          // монета 5 центов, крутится (o.spin)
  const sp = o.spin ? Math.abs(Math.cos(t * 5)) : 1; push(x, y, s); ell(0, 0, 50 * sp + 2, 50, { wash: '#b8bcc0', washA: 1, w: 2.6, col: '#5a5e62', key: o.key || 31070 }); if (sp > 0.4) { txt('5¢', 0, 14, 40 * sp, { font: 'Osw', col: '#4a4e52' }); } pencil(ellPts(0, 0, 42 * sp, 42, 0, 0, 20), { w: 1.6, col: '#7a7e82', pass2: false }); pencil([[-26 * sp, -30], [-10 * sp, -40]], { w: 5, col: '#ffffff', a: 0.7, pass2: false }); pop();
}
function yalePennant(x, y, s, t, o = {}) {                                     // вымпел Йеля: синий треугольник с «Y», трепещет
  push(x, y, s, o.rot || 0); const f = Math.sin(t * 6 + (o.ph || 0)) * 10; pencil([[0, 0], [0, 260]], { w: 6, col: '#6a4a2a', pass2: false });
  poly([[0, 0], [260, 40 + f], [0, 100]], { wash: '#0f3a7a', washA: 1, w: 2.4, col: '#081a3a', key: o.key || 31080 }); txt('Y', 70, 70, 50, { font: 'Osw', col: '#f4f0e4' }); pop();
}
function mustardBottle(x, y, s, t, o = {}) {                                   // жёлтая бутылка-дозатор горчицы (o.col — красная для кетчупа)
  push(x, y, s, o.rot || 0); const c = o.col || HD.must; const b = blob([[-50, 0], [-56, -150], [-40, -200], [40, -200], [56, -150], [50, 0]], { wash: c, washA: 1, w: 2.6, col: '#3a2a08', key: o.key || 31090 }); shadeG(b.path, 56, 0, -20, 0, '#3a2a08', 0.35);
  rect(-26, -240, 52, 40, { wash: c, washA: 1, w: 2 }); poly([[-10, -240], [0, -290], [10, -240]], { wash: c, washA: 1, w: 2 }); pencil([[-36, -170], [-36, -30]], { w: 8, col: '#ffffff', a: 0.45, pass2: false }); pop();
}
Object.assign(PROPS, {
  hotdogP() { hotDog(0, -10, 0.5, 0, { must: true, ketch: false, key: 31100 }); },                    // хот-дог с горчицей в лапе
  hotdogBiteP() { hotDog(0, -10, 0.5, 0, { must: true, bite: 1, key: 31102 }); },
  sausForkP() { push(0, -40, 1, -0.3); pencil([[0, 80], [0, -60]], { w: 7, col: '#7a7e82' }); for (let i = -1; i <= 1; i++) pencil([[i * 8, -60], [i * 8, -90]], { w: 3, col: '#7a7e82' }); pop(); sausage(0, -150, 0.6, 0, { rot: 1.57, len: 160, key: 31104 }); },
  pennantP() { yalePennant(0, -200, 0.7, 0, { key: 31106 }); },
  nickelP() { nickel(0, -30, 0.7, 0, { key: 31108 }); },
  mustBottleP() { mustardBottle(0, 30, 0.5, 0, { key: 31110 }); },
  pencilP31() { push(0, -40, 1, -0.5); rect(-6, -90, 12, 150, { wash: '#f0c030', washA: 1, w: 1.6 }); poly([[-6, -90], [0, -114], [6, -90]], { wash: '#e8c89a', washA: 1, w: 1.4 }); pop(); },
});
const INGR_C31 = {                                                           // иконки шкалы 031 (квадрат ±30)
  saus(s, t) { sausage(0, 4, 0.22, t, { len: 220, key: 31150 }); },
  wiener(s, t) { sausage(0, 4, 0.22, t, { len: 220, kind: 'wiener', key: 31151 }); },
  bun(s, t) { hotBun(0, 8, 0.22, t, { len: 240, key: 31152 }); },
  must(s, t) { mustardBottle(0, 26, 0.2, t, { key: 31153 }); },
  ketch(s, t) { mustardBottle(0, 26, 0.2, t, { col: HD.ketch, key: 31154 }); },
  onion(s, t) { ell(0, 4, 22, 20, { wash: HD.onion, washA: 1, w: 1.6, col: '#a89a70' }); pencil([[0, -16], [0, 24]], { w: 1.4, col: '#a89a70', pass2: false }); pencil(spline([[-12, -14], [-16, 4], [-12, 22]], false, 5), { w: 1.4, col: '#a89a70', pass2: false }); },
  nickel(s, t) { nickel(0, 2, 0.5, t, { key: 31155 }); },
  dog(s, t) { dachshund(-6, 10, 0.16, t, { key: 31156 }); },
};
