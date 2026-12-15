/* 037 — `uji`: «А в Удзи придумали главное: кусты на три недели прячут от солнца.»
   Удзи, ясный полдень. Холмы с полосами круглых чайных кустов (террасы), река Удзи с деревянным мостом, за рекой — силуэт зала Феникса с двумя фениксами на крыше.
   В середине — бамбуковый каркас-навес над рядами кустов, сборщицы в конусных шляпах с корзинами за спиной. Том — сборщик (синяя куртка, конусная шляпа):
   на «кусты» показывает на ряды, на «прячут» тянет верёвку — соломенные маты едут по каркасу и закрывают кусты, под ними тень; «солнца.» — лучи упираются в маты.
   Плашка «3 НЕДЕЛИ — в тени до сбора». Главный свет — полуденное солнце сверху справа, всё от него. Переход В сцену: ряд чайных кустов-волн поднимается снизу и открывает новый кадр. */
(() => {
  EV.uj_uji = wtw('s8', 'Удзи');
  EV.uj_main = wtw('s8', 'главное:');
  EV.uj_bush = wtw('s8', 'кусты');
  EV.uj_three = wtw('s8', 'три');
  EV.uj_hide = wtw('s8', 'прячут');
  EV.uj_sun = wtw('s8', 'солнца.');
  SHAKES.push([EV.uj_hide + 0.75, 0.1, 4]);
  KEYW.push('главное:', 'прячут', 'солнца.');
  const matK = t => sm(clamp((t - EV.uj_hide + 0.1) / 0.85)), F0 = 140, F1 = 700, FY = 900;   // каркас: x 140–700, верх y 900

  function back(t) {                                                // небо, солнце, дальние холмы, зал Феникса, река с мостом, террасы-полосы кустов
    vgrad(-600, 1100, ['#5a9ad8', '#9ac8ec', '#e4f0e8']); glow(680, 300, 300, 'rgba(255,250,220,1)', 0.6); ell(680, 300, 60, 60, { wash: '#fffbe8', washA: 1, line: false }); rays(680, 300, 1.9, 2.4, 1100, 'rgba(255,248,210,1)', 0.08, 12, t);
    for (let i = 0; i < 3; i++) { const cx = (i * 420 + t * 8) % 1500 - 300, cy = 160 + i * 90; for (let k = 0; k < 4; k++) ell(cx + k * 50, cy - (k % 2) * 20, 60, 34, { wash: '#ffffff', washA: 0.85, line: false }); }
    for (const [hy, hc, amp, kk] of [[620, '#7a9ab0', 60, 0], [700, '#5a8a6a', 80, 1]]) { const pts = [[-500, 1100]]; for (let x = -500; x <= 1600; x += 100) pts.push([x, hy - Math.sin(x * 0.004 + kk) * amp - Math.sin(x * 0.011) * 20]); pts.push([1600, 1100]); const h = poly(pts, { wash: hc, washA: 1, w: 2, col: '#2a4a3a', key: 38200 + kk }); shadeG(h.path, 0, hy - 100, 0, hy + 200, '#1a3a2a', 0.35); }
    push(260, 760, 0.8); const hb = poly([[-150, 0], [-130, -40], [130, -40], [150, 0]], { wash: '#d8c8a0', washA: 1, w: 2, col: '#3a2a14' }); poly([[-180, -40], [0, -100], [180, -40]], { wash: '#4a5a4a', washA: 1, w: 2, col: '#1a2a1a' }); poly([[-60, -96], [0, -140], [60, -96]], { wash: '#4a5a4a', washA: 1, w: 2, col: '#1a2a1a' });
    for (const sd of [-1, 1]) { poly([[sd * 150, 0], [sd * 260, 0], [sd * 260, -30], [sd * 150, -30]], { wash: '#d8c8a0', washA: 1, w: 1.6, col: '#3a2a14' }); poly([[sd * 140, -30], [sd * 280, -30], [sd * 270, -56], [sd * 150, -56]], { wash: '#4a5a4a', washA: 1, w: 1.6, col: '#1a2a1a' }); pencil([[sd * 40, -100], [sd * 50, -126], [sd * 60, -112]], { w: 4, col: '#c8a040', pass2: false }); }
    for (let c = -3; c <= 3; c++) rect(c * 34 - 8, -36, 16, 36, { wash: '#a8281a', washA: 1, w: 1, col: '#3a0a04' }); pop();
    const rv = blob([[-500, 860], [200, 830], [600, 870], [1100, 820], [1600, 850], [1600, 940], [1100, 900], [600, 950], [200, 910], [-500, 940]], { wash: '#5a9ab8', washA: 1, w: 2, col: '#1a4a5a', key: 38205 }); shadeG(rv.path, 0, 820, 0, 950, '#2a6a8a', 0.4);
    for (let i = 0; i < 10; i++) { const x = ((i * 170 + t * 30) % 1900) - 400; pencil([[x, 880 + (i % 3) * 16], [x + 50, 880 + (i % 3) * 16]], { w: 2, col: '#e8f4f8', a: 0.7, pass2: false }); }
    push(820, 880, 1); pencil(spline([[-260, 0], [0, -40], [260, 0]], false, 8), { w: 16, col: '#6a4a2a', pass2: false }); pencil(spline([[-260, -24], [0, -64], [260, -24]], false, 8), { w: 4, col: '#4a2a14', pass2: false }); for (let k = -6; k <= 6; k++) { const yy = -Math.cos(k / 6 * 1.57) * 40; pencil([[k * 40, yy + 4], [k * 40, yy - 26]], { w: 3, col: '#4a2a14', pass2: false }); pencil([[k * 40, yy + 4], [k * 40, yy + 60]], { w: 6, col: '#3a2410', pass2: false }); } pop();
    const hill = poly([[-500, 1000], [1600, 940], [1600, 1600], [-500, 1600]], { wash: '#6a9a44', washA: 1, w: 2, col: '#2a4a14', key: 38208 }); shadeG(hill.path, 0, 940, 0, 1400, '#2a5a14', 0.35);
    for (let r = 0; r < 6; r++) { const ry = 990 + r * 70, rs = 0.5 + r * 0.15; for (let x = -500; x < 1600; x += 60 * rs) { const bx = x + (r % 2) * 30 * rs, by = ry - (x * 0.03); ell(bx, by, 36 * rs, 22 * rs, { wash: r % 2 ? '#3a7a2a' : '#4a8a34', washA: 1, w: 1.4, col: '#1a3a10' }); ell(bx - 8 * rs, by - 8 * rs, 14 * rs, 7 * rs, { wash: '#8ac85a', washA: 0.6, line: false }); } }
  }
  function field(t) {                                               // каркас-навес: бамбуковые стойки и перекладины, маты (едут), кусты под ним, сборщицы, верёвка к Тому
    const mk = matK(t), mx = lerp(F0, F1, mk);
    for (let r = 0; r < 3; r++) { const ry = 1080 + r * 70; for (let x = F0 - 60; x < F1 + 160; x += 64) { const sh = x < mx ? 1 : 0; const b = ell(x + (r % 2) * 30, ry, 44, 30, { wash: sh ? '#2a5a24' : '#4a8a30', washA: 1, w: 1.6, col: '#143010', key: 38210 + r * 40 + x }); hatch(b.path, b.bb, { gap: 5, a: 0.16, col: '#143010', ang: 0.8, key: 38211 + r * 40 + x, w: 1 }); if (!sh) ell(x + (r % 2) * 30 - 10, ry - 12, 16, 8, { wash: '#a8e06a', washA: 0.7, line: false }); } }
    if (mk > 0) { const p = new Path2D(); p.rect(F0 - 80, FY, mx - F0 + 80, 420); ctx.save(); ctx.clip(p); moodDark((F0 + mx) / 2, 1100, 60, 520, '#0a1a08', 0.62); ctx.restore(); }
    human(300, 1250, 0.82, t, { body: '#3a4a7a', bodyD: '#1a2240', legs: '#2a2a3a', hair: '#1a1410', face: 'calm', armL: 'hold', armR: 'hold', seed: 38220 }); jpHat(300, 1250, 0.82, 'conical'); human(470, 1270, 0.86, t, { body: '#6a3a4a', bodyD: '#3a1a24', legs: '#2a2a3a', hair: '#1a1410', face: mk > 0.5 ? 'smile' : 'calm', armL: 'point', armR: 'hold', seed: 38221, flip: -1 }); jpHat(470, 1270, 0.86, 'conical', null, -1);
    for (const [bx, by, s2] of [[300, 1250, 0.82], [470, 1270, 0.86]]) { push(bx, by - 200 * s2, s2); const bk = blob([[-40, 0], [-46, 70], [46, 70], [40, 0]], { wash: '#b8904a', washA: 1, w: 2, col: '#3a2408', key: 38222 + bx }); for (let j = 0; j < 4; j++) pencil([[-44, 14 + j * 14], [44, 14 + j * 14]], { w: 1.2, col: '#6a4a18', a: 0.6, pass2: false }); for (let i = 0; i < 6; i++) ell(-30 + i * 12, -4, 10, 6, { wash: '#5a9a34', washA: 1, w: 1, col: '#1a3a10' }); pop(); }
    for (const px of [F0, (F0 + F1) / 2, F1]) { pencil([[px, FY - 20], [px, 1290]], { w: 10, col: '#b8a060', pass2: false }); pencil([[px + 3, FY - 20], [px + 3, 1290]], { w: 2, col: '#e8d8a0', a: 0.6, pass2: false }); for (let k = 0; k < 6; k++) pencil([[px - 6, FY + k * 66], [px + 6, FY + k * 66]], { w: 3, col: '#7a6a30', pass2: false }); }
    for (const by of [FY - 10, FY + 10]) pencil([[F0 - 30, by], [F1 + 30, by]], { w: 8, col: '#a8904a', pass2: false });
    const band = (x0, x1, key) => { const m = poly([[x0, FY - 70], [x1, FY - 70], [x1 + 30, FY + 40], [x0 + 30, FY + 40]], { wash: '#c8a868', washA: 1, w: 2.6, col: '#4a3410', key }); shadeG(m.path, 0, FY - 70, 0, FY + 40, '#7a5a24', 0.35); hatch(m.path, m.bb, { gap: 5, a: 0.32, col: '#6a4a18', ang: 1.45, key: key + 1, w: 1.2 }); for (let x = x0 + 30; x < x1 + 30; x += 12) pencil([[x, FY + 40], [x + 3, FY + 62 + Math.sin(x) * 6]], { w: 2, col: '#a8884a', pass2: false }); for (let x = x0 + 60; x < x1; x += 120) pencil([[x, FY - 70], [x + 30, FY + 40]], { w: 3, col: '#5a3a14', a: 0.7, pass2: false }); };
    if (mk > 0.01) { band(F0 - 30, mx, 38230); const rl = ell(mx + 15, FY - 15, 30, 58, { wash: '#b8985a', washA: 1, w: 2.4, col: '#4a3410', key: 38233 }); for (let k = 0; k < 3; k++) ell(mx + 15, FY - 15, 8 + k * 7, 16 + k * 13, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: '#6a4a18' }); }
    else { const rl = ell(F0 - 15, FY - 15, 32, 60, { wash: '#c8a868', washA: 1, w: 2.4, col: '#4a3410', key: 38232 }); for (let k = 0; k < 3; k++) ell(F0 - 15, FY - 15, 9 + k * 7, 18 + k * 13, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: '#6a4a18' }); }
    if (t > EV.uj_sun - 0.2) { const q = clamp((t - EV.uj_sun + 0.2) / 0.5); for (let i = 0; i < 6; i++) { const x = F0 + 40 + i * 95; pencil([[x + 60, FY - 220], [x, FY - 34]], { w: 8, col: '#fff2b0', a: 0.5 * q, pass2: false }); ell(x, FY - 34, 18, 6, { wash: '#fff8d0', washA: 0.6 * q, line: false }); } }
  }
  function front(t) {                                               // передний план: макушка чайного куста с почкой и двумя листиками, корзина с листом, свёрнутый мат сверху
    push(-60, 1880, 1.4); for (let k = 0; k < 9; k++) { const r = rng(38240 + k), a = -2.8 + k * 0.32; teaLeaf(Math.cos(a) * 150, -60 + Math.sin(a) * 120, 0.5 + r() * 0.2, a + 1.57 + Math.sin(t * 1.3 + k) * 0.05, {}); }
    pencil([[60, -170], [60, -250]], { w: 5, col: '#5a8a2a', pass2: false }); teaLeaf(40, -230, 0.32, -0.6, {}); teaLeaf(80, -240, 0.32, 0.6, {}); ell(60, -268, 10, 20, { wash: '#a8e07a', washA: 1, w: 1.6, col: '#3a6a1a' }); pop();
    push(1170, 1880, 1.3); const bk = blob([[-110, 0], [-130, -150], [130, -150], [110, 0]], { wash: '#b8904a', washA: 1, w: 2.4, col: '#3a2408', key: 38245 }); shadeG(bk.path, -130, 0, 130, 0, '#5a3a14', 0.4); for (let j = 0; j < 7; j++) pencil([[-126, -20 - j * 20], [126, -20 - j * 20]], { w: 1.6, col: '#6a4a18', a: 0.6, pass2: false }); for (let i = 0; i < 12; i++) { const r = rng(38246 + i); teaLeaf(-100 + i * 18, -160 - r() * 20, 0.22, r() * 6, {}); } pop();
    push(-40, -20, 1.4, 0.05); const mt = rect(0, 0, 1300, 70, { wash: '#c8a868', washA: 1, w: 2.4, col: '#4a3410', key: 38248 }); hatch(mt.path, mt.bb, { gap: 6, a: 0.3, col: '#6a4a18', ang: 1.5, key: 38249, w: 1.2 }); for (let x = 0; x < 1300; x += 16) pencil([[x, 70], [x + 2, 92 + Math.sin(x) * 6]], { w: 2, col: '#a8884a', pass2: false }); pop();
  }
  WORLD.uji = (t, u, cat) => {
    lay(14, () => { back(t); haze('#e8f4ff', 0.06); });
    lay(3, () => { field(t); motes(16, [0, 700, 1100, 1300], '#fffbe0', t, 38250, { sp: 5, sz: 3, a: 0.5, wob: 16 }); shaft(700, 300, 420, 1300, 2.6, 'rgba(255,250,215,1)', 0.12); });
    lay(1, () => { lightPool(760, 1600, 560, 120, 'rgba(255,250,220,1)', 0.36);
      cat(); castShadow(780, 1660, 230, 120, 2.5, 0.26); });
    lay(0.7, () => { front(t); moodDark(560, 1000, 640, 1500, '#0a1a08', 0.22); });
  };
  DIR.uji = {
    outfit: 'yunA', light: { side: 1, rim: '#fffbe0' }, grade: ['#f8ffe8', 0.04],
    act: () => [[S0.uji, 'talk'], [EV.uj_main, 'proud'], [EV.uj_hide, 'grin'], [EV.uj_sun, 'smug']],
    pose: (t, u, b) => { const pt = t > EV.uj_bush - 0.15 && t < EV.uj_hide - 0.2, pull = t > EV.uj_hide - 0.2;
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: pt ? [-0.7, 0.3] : pull ? [-0.5, -0.1] : [-0.3, 0.3], hand: pt ? [168, -280] : pull ? [lerp(165, 150, matK(t)), lerp(-300, -230, matK(t))] : [135, -235], handF: [-120, -205], tailUp: pull }); },
    hud: t => { infoPlate(t, EV.uj_three - 0.1, S1.uji - 0.1, { kind: 'num', title: 'КУСТЫ В ТЕНИ', big: '3 НЕДЕЛИ', sub: 'до сбора листа', y: 540 }); },
    cam: () => [[S0.uji, 560, 1150, 0.22], [EV.uj_bush, 570, 1160, 0.25], [EV.uj_hide + 0.3, 575, 1150, 0.27]]
  };
  TRANS_IN.uji = { a: 0.1, b: 0.6, runA: 1, fx(k, t, A, B) {        // ряд чайных кустов-волн поднимается снизу: под ним новый кадр
    drawBuf(A, 1, 540, 960); const e = sm(k), Y = lerp(2100, -200, e);
    const p = new Path2D(); p.moveTo(-20, 2000); for (let x = -20; x <= 1100; x += 90) p.arc(x + 45, Y + Math.sin(x * 0.02) * 14, 52, 3.14, 0, false); p.lineTo(1100, 2000); p.closePath(); inPath(p, () => drawBuf(B, 1, 540, 960));
    scr(() => { for (let x = -20; x <= 1100; x += 90) { const by = Y + Math.sin(x * 0.02) * 14; ell(x + 45, by + 6, 60, 46, { wash: '#2f6a22', washA: 1, w: 2.4, col: '#0f2a0a' }); ell(x + 30, by - 12, 24, 12, { wash: '#a6d65a', washA: 0.8, line: false }); for (let l = 0; l < 3; l++) teaLeaf(x + 20 + l * 25, by - 30 + Math.sin(t * 6 + x + l) * 4, 0.12, l - 1, {}); } });
  } };
})();
