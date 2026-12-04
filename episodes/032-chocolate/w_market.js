/* 032 — `market`: «А бобами платили. Рынок, 1545-й: тамаль — один боб, индейка — сто бобов.»
   Большой рынок в Тлашкале, 1545: ряды циновок под навесами, горы кукурузы, корзины чили, горшки, перья, ткани; загон с индейками, собачка;
   вдали гора Малинче и новая испанская колокольня; монах-писец за столиком записывает цены (тот самый список 1545 г.). Том — ацтек-покупатель
   (aztecB) с мешочком бобов. По словам: «бобами» — Том трясёт мешочком, бобы звенят; «Рынок» — толпа оживает, флажки; «1545-й» — монах пишет пером;
   «тамаль» — торговка протягивает тамаль; «один боб» — один боб летит в её миску, бирка «1»; «индейка» — торговец поднимает индейку, она кулдыкает;
   «сто бобов» — Том высыпает длинную струю бобов, бирка «100». Главный свет — полуденное солнце сквозь навесы (полосы света), второй — блики на меди.
   Переход В сцену: кадр храма переворачивается, как монета-боб на ребро, — сужается в полоску, за ним рынок. */
(() => {
  EV.mk_pay = wtw('s2', 'бобами');
  EV.mk_market = wtw('s2', 'Рынок,');
  EV.mk_year = wtw('s2', '1545-й:');
  EV.mk_tam = wtw('s2', 'тамаль');
  EV.mk_one = wtw('s2', 'один');
  EV.mk_turk = wtw('s2', 'индейка');
  EV.mk_100 = wtw('s2', 'сто');
  SHAKES.push([EV.mk_100 + 0.3, 0.1, 3]);
  KEYW.push('один', 'сто');
  Object.assign(PROPS, { pouchP() { push(0, -10, 1); const p = blob([[-40, 0], [-50, -50], [-20, -80], [20, -80], [50, -50], [40, 0], [0, 14]], { wash: '#c8a060', washA: 1, w: 2.2, col: '#4a3010' }); shadeG(p.path, -50, 0, 50, 0, '#6a4a1a', 0.45); pencil([[-24, -76], [24, -76]], { w: 4, col: '#7a3a1a', pass2: false }); for (let i = 0; i < 3; i++) cacaoBean(-14 + i * 14, -86, 0.3, i, { key: 32500 + i }); pop(); } });

  function far(t) {                                                       // дальний план: небо, гора Малинче, испанская колокольня, крыши города, дымки
    vgrad(-700, 900, ['#6ab0e0', '#b0d8f0', '#f0ecd8']); for (let i = 0; i < 4; i++) { const x = ((i * 640 + t * 9) % 2700) - 700; blob([[x, -420 + i * 30], [x + 200, -460 + i * 30], [x + 380, -440 + i * 30], [x + 430, -400 + i * 30], [x + 60, -400 + i * 30]], { wash: '#ffffff', washA: 0.85, line: false }); }
    const m = poly([[-700, 420], [-200, 60], [0, -120], [160, -40], [420, 100], [900, 420]], { wash: '#7a8aa0', washA: 1, w: 2, col: '#3a4a6a', key: 32510 }); shadeG(m.path, -700, 0, 900, 0, '#4a5a7a', 0.4);
    poly([[1000, 420], [1400, 160], [1800, 420]], { wash: '#8a9ab0', washA: 1, w: 2, col: '#3a4a6a' });
    push(1180, 440, 1); rect(-60, -420, 120, 420, { wash: '#f0e8d8', washA: 1, w: 2.4, col: '#6a5a4a' }); rect(-40, -380, 80, 90, { wash: '#2a2a2a', washA: 1, w: 1.6 }); ell(0, -330, 26, 30, { wash: '#c8a040', washA: 1, w: 1.6 });
    poly([[-70, -420], [0, -520], [70, -420]], { wash: '#c8442a', washA: 1, w: 2 }); pencil([[0, -520], [0, -580]], { w: 4, col: '#3a2a1a', pass2: false }); pencil([[-20, -560], [20, -560]], { w: 4, col: '#3a2a1a', pass2: false });
    const sw = Math.sin(t * 3) * 0.3; push(0, -330, 1, sw); pencil([[0, -30], [0, 30]], { w: 3, col: '#3a2a1a', pass2: false }); pop(); pop();
    for (let i = 0; i < 10; i++) { const hx = -500 + i * 220; if (hx > 1080 && hx < 1280) continue; push(hx, 470, 0.7); rect(-90, -110, 180, 110, { wash: i % 2 ? '#e8dcc0' : '#d8c8a8', washA: 1, w: 2, col: '#6a5a3a' }); rect(-100, -124, 200, 16, { wash: '#a8946a', washA: 1, w: 1.4 }); pop(); }
    for (let i = 0; i < 3; i++) { const q = (t * 0.2 + i / 3) % 1; ell(-300 + i * 500, 340 - q * 260, 30 + q * 60, 20 + q * 40, { wash: '#d8d0c8', washA: 0.5 * (1 - q), line: false }); }
  }
  function stalls(t) {                                                    // средний план: навесы, торговцы с товаром (горшки, ткани, перья, кукуруза), толпа, флажки, монах-писец
    const awn = [['#c8341a', -320], ['#e8c040', 60], ['#2a8a8a', 440], ['#d87a2a', 820], ['#8a3a8a', 1200]];
    awn.forEach(([c, x], i) => { push(x, 600, 1); pencil([[-160, 0], [-160, 260]], { w: 6, col: '#5a3a1a', pass2: false }); pencil([[160, 0], [160, 260]], { w: 6, col: '#5a3a1a', pass2: false });
      const a = poly([[-190, 0], [190, 0], [170, -70], [-170, -70]], { wash: c, washA: 1, w: 2.4, col: '#2a1008', key: 32520 + i }); shadeG(a.path, 0, -70, 0, 0, lerpC(c, '#000000', 0.4), 0.4);
      for (let j = 0; j < 8; j++) poly([[-190 + j * 47.5, 0], [-166 + j * 47.5, 22], [-142 + j * 47.5, 0]], { wash: c, washA: 1, w: 1.2 }); pop(); });
    for (let i = 0; i < 5; i++) { push(-460 + i * 70, 860, 0.8); const pp = shape(spline([[-30, 0], [-40, -50], [-24, -80], [24, -80], [40, -50], [30, 0]], false, 6), { wash: ['#b8683a', '#c87a4a', '#a85a2a', '#d8945a', '#b8683a'][i], washA: 1, w: 2, col: '#3a1408' }); rect(-36, -50, 72, 8, { wash: '#1a1a1a', washA: 0.8, line: false }); pop(); }
    push(60, 860, 0.8); for (let i = 0; i < 4; i++) { rect(-140 + i * 70, -120 + (i % 2) * 20, 64, 120, { wash: ['#c8341a', '#2a6ab8', '#e8c040', '#f2ead8'][i], washA: 1, w: 1.6 }); for (let j = 0; j < 4; j++) pencil([[-138 + i * 70, -100 + j * 26], [-78 + i * 70, -100 + j * 26]], { w: 3, col: '#1a1a1a', a: 0.5, pass2: false }); } pop();
    push(440, 860, 0.8); for (let i = 0; i < 18; i++) { const r = rng(32530 + i); ell(-120 + r() * 240, -20 - r() * 80 - (r() > 0.5 ? 0 : 20), 16, 30, { wash: ['#f0c040', '#e8a020', '#c8341a', '#f8e080'][i % 4], washA: 1, w: 1.2, col: '#6a4a10' }); } pop();
    push(820, 860, 0.8); for (let i = 0; i < 9; i++) { push(-100 + i * 25, -40, 1, -0.4 + i * 0.1); blob([[0, 0], [-12, -80], [0, -150], [12, -80]], { wash: ['#2ac08a', '#1a9a5a', '#c8341a', '#2a6ab8'][i % 4], washA: 1, w: 1.2 }); pop(); } pop();
    human(-180, 880, 0.62, t, { body: '#f2ead8', hair: '#1a1008', face: 'smile', armL: 'hold', armR: 'point', seed: 32541 }); human(260, 890, 0.6, t, { body: '#c8b898', hair: '#1a1008', face: 'grin', armL: 'wave', armR: 'down', seed: 32542, long: 1 });
    human(620, 880, 0.62, t, { body: '#e8c040', hair: '#1a1008', face: 'calm', armL: 'down', armR: 'hold', seed: 32543 }); human(1000, 890, 0.6, t, { body: '#f2ead8', hair: '#2a1a08', face: 'smile', armL: 'hold', armR: 'wave', seed: 32544, long: 1 });
    const wr = t > EV.mk_year - 0.1; push(1250, 940, 0.8); rect(-120, -10, 240, 20, { wash: '#7a5428', washA: 1, w: 2 }); pencil([[-100, 10], [-100, 100]], { w: 6, col: '#5a3a1a', pass2: false }); pencil([[100, 10], [100, 100]], { w: 6, col: '#5a3a1a', pass2: false });
    rect(-80, -30, 140, 24, { wash: '#f4ead0', washA: 1, w: 1.4 }); if (wr) { const n = Math.min(5, Math.floor((t - EV.mk_year) * 4)); for (let i = 0; i < n; i++) pencil([[-70, -24 + i * 4], [-10 + i * 8, -24 + i * 4]], { w: 1.4, col: '#2a1a10', pass2: false }); } pop();
    human(1250, 940, 0.66, t, { body: '#5a4a3a', legs: '#5a4a3a', long: 1, hair: '#8a7a6a', face: wr ? 'smile' : 'calm', armL: 'hold', armR: wr ? 'point' : 'hold', seed: 32545, hat: 'cap', hatCol: '#5a4a3a' });
    for (let i = 0; i < 4; i++) { const fx = -300 + i * 500; push(fx, 520, 0.8); pencil([[0, 0], [0, -120]], { w: 3, col: '#3a2a1a', pass2: false }); const fl = Math.sin(t * 3 + i) * 10 * (t > EV.mk_market ? 1.6 : 1); blob([[0, -120], [60 + fl, -110], [50 + fl, -80], [0, -90]], { wash: ['#c8341a', '#2ac08a', '#e8c040', '#2a6ab8'][i], washA: 1, w: 1.2 }); pop(); }
  }
  function sellers(t) {                                                   // ближний план: торговка тамалями, торговец индейкой, загон с индейками, собачка, корзины чили и кукурузы
    const tx = 300; push(tx, 1320, 1); rect(-150, -30, 300, 40, { wash: '#d8b870', washA: 1, w: 2, col: '#6a5a2a' }); for (let i = 0; i < 6; i++) tamale(-110 + (i % 3) * 80, -50 - Math.floor(i / 3) * 30, 0.5, 0.1, { key: 32550 + i });
    blob([[-140, -10], [-150, -60], [-80, -60], [-90, -10]], { wash: '#a8743a', washA: 1, w: 1.6 }); pop();
    human(tx - 40, 1300, 0.9, t, { body: '#f2ead8', legs: '#c8341a', long: 1, hair: '#1a1008', face: t > EV.mk_tam ? 'grin' : 'smile', armL: t > EV.mk_tam && t < EV.mk_turk ? 'up' : 'hold', armR: 'hold', seed: 32560, trim: '#2a6ab8' });
    if (t > EV.mk_tam && t < EV.mk_turk + 0.4) { const k = popK(t, EV.mk_tam, 0.3); tamale(tx + 60, 920, 0.9 * k, -0.2, { key: 32561 }); }
    push(tx + 120, 1290, 1); const bw = blob([[-46, -10], [46, -10], [36, 20], [-36, 20]], { wash: '#c8683a', washA: 1, w: 2 }); ell(0, -10, 46, 10, { wash: '#4a2a14', washA: 1, w: 1.4 }); pop();
    if (t > EV.mk_one) { const q = clamp((t - EV.mk_one) / 0.6); cacaoBean(lerp(700, tx + 120, q), lerp(1150, 1270, q) - Math.sin(q * 3.14) * 180, 0.7, q * 10, { key: 32562 });
      if (t < EV.mk_turk + 0.3) { const k = popK(t, EV.mk_one + 0.5, 0.3); push(tx + 120, 1170, k); ell(0, 0, 44, 40, { wash: '#f8f0dc', washA: 1, w: 2 }); txt('1', 0, 16, 46, { font: 'Osw', col: '#5a2a10' }); hudBox('бирка 1 боб', -44, -40, 44, 40); pop(); } }
    push(-40, 1250, 0.9); for (let i = 0; i < 7; i++) pencil([[-140 + i * 46, 0], [-140 + i * 46, -110]], { w: 5, col: '#8a6a3a', pass2: false }); pencil([[-140, -90], [136, -90]], { w: 4, col: '#8a6a3a', pass2: false }); pencil([[-140, -30], [136, -30]], { w: 4, col: '#8a6a3a', pass2: false });
    turkey(-60, -10, 0.45, t, { key: 32570, gobble: Math.sin(t * 1.3) > 0.8 }); turkey(60, 0, 0.4, t, { key: 32571, flip: true }); pop();
    const lift = t > EV.mk_turk - 0.1; human(590, 1280, 0.95, t, { body: '#e8d8b8', legs: '#a87a3a', hair: '#1a1008', face: lift ? 'grin' : 'calm', armL: lift ? 'up' : 'hold', armR: lift ? 'up' : 'down', seed: 32572, beard: 0 });
    if (lift) { const k = sm(clamp((t - EV.mk_turk + 0.1) / 0.4)); turkey(590, 1000 - k * 120, 0.55, t, { key: 32573, gobble: t > EV.mk_turk && t < EV.mk_turk + 0.9, flip: true, price: t > EV.mk_100 + 0.3 ? '100' : null }); }
    push(-380, 1360, 0.7); blob([[-40, 0], [-30, -40], [20, -50], [60, -30], [70, 0]], { wash: '#c8a070', washA: 1, w: 2 }); ell(60, -50, 24, 18, { wash: '#c8a070', washA: 1, w: 2 }); ell(70, -54, 3, 3, { wash: '#000', washA: 1, line: false }); pencil([[-40, -10], [-70, -40 + Math.sin(t * 12) * 10]], { w: 6, col: '#c8a070', pass2: false }); pop();
  }
  function front(t) {                                                     // у Тома: циновки, корзины, бобы рассыпаны, струя бобов в корзину торговца, счётчик 100
    const fl = rect(-500, 1440, 2200, 520, { wash: '#c8a878', washA: 1, w: 3, col: '#5a4a2a', key: 32580 }); shadeG(fl.path, 0, 1440, 0, 1960, '#6a5a3a', 0.45);
    for (let i = 0; i < 3; i++) { push(-60 + i * 420, 1520, 1); const mt = rect(-180, -30, 360, 70, { wash: '#d8b870', washA: 1, w: 2, col: '#6a5a2a', key: 32581 + i }); hatch(mt.path, bbOf([[-180, -30], [180, 40]]), { gap: 9, a: 0.4, col: '#8a6a2a', ang: 0.8 + i * 0.4, key: 32584 + i, w: 1.3 }); pop(); }
    push(100, 1500, 1); blob([[-70, 0], [-80, -80], [80, -80], [70, 0]], { wash: '#a8743a', washA: 1, w: 2 }); for (let i = 0; i < 12; i++) chili(-60 + (i % 6) * 24, -90 - Math.floor(i / 6) * 20, 0.4, 1.4 + i * 0.3, { green: i % 4 === 0 }); pop();
    push(1240, 1500, 1); blob([[-80, 0], [-90, -90], [90, -90], [80, 0]], { wash: '#a8743a', washA: 1, w: 2 }); for (let i = 0; i < 14; i++) { const r = rng(32590 + i); cacaoBean(-60 + r() * 120, -96 - r() * 30, 0.42, r() * 3, { key: 32590 + i }); } pop();
    const r = rng(32605); for (let i = 0; i < 10; i++) cacaoBean(300 + r() * 500, 1520 + r() * 80, 0.36, r() * 3, { key: 32605 + i });
    if (t > EV.mk_pay && t < EV.mk_market + 0.3) for (let i = 0; i < 4; i++) { const q = ((t - EV.mk_pay) * 2 + i / 4) % 1; pencil([[620 + i * 14, 1080 - q * 30], [630 + i * 14, 1060 - q * 40]], { w: 3, col: '#ffe0a0', a: 1 - q, pass2: false }); }
    if (t > EV.mk_100) { const q = clamp((t - EV.mk_100) / 1.4); for (let i = 0; i < 12; i++) { const qq = (q * 3 + i / 12) % 1; if (q > 0.98) break; cacaoBean(lerp(640, 600, qq), lerp(1150, 1300, qq), 0.4, qq * 9 + i, { key: 32620 + i }); }
      push(600, 1320, 1); blob([[-60, 0], [-70, -40], [70, -40], [60, 0]], { wash: '#c8683a', washA: 1, w: 2 }); const n = Math.min(14, Math.floor(q * 14)); for (let i = 0; i < n; i++) cacaoBean(-44 + (i % 7) * 14, -44 - Math.floor(i / 7) * 10, 0.3, i, { key: 32640 + i }); pop();
      const k = popK(t, EV.mk_100 + 0.1, 0.3); push(400, 1190, k); ell(0, 0, 64, 50, { wash: '#f8f0dc', washA: 1, w: 2.2 }); txt(String(Math.round(sm(q) * 100)), 0, 16, 46, { font: 'Osw', col: '#5a2a10' }); hudBox('бирка 100 бобов', -64, -50, 64, 50); pop(); }
  }
  WORLD.market = (t, u, cat) => {
    lay(18, () => { far(t); haze('#f8f0e0', 0.08); });
    lay(4, () => { stalls(t); haze('#fff4e0', 0.04); });
    lay(2, () => { sellers(t); for (let i = 0; i < 3; i++) shaft(-100 + i * 520, 500, 160, 1100, -0.25, 'rgba(255,240,200,1)', 0.12); lightPool(300, 1300, 420, 70, 'rgba(255,230,180,1)', 0.25); });
    lay(1, () => { lightPool(600, 1470, 760, 140, 'rgba(255,235,190,1)', 0.3); cat(); front(t); castShadow(760, 1450, 300, 150, 0.7, 0.3); });
    lay(0.65, () => { push(-160, 1960, 1.5); blob([[-120, 0], [-100, -200], [100, -200], [120, 0]], { wash: '#a8743a', washA: 1, w: 3 }); for (let i = 0; i < 10; i++) ell(-80 + (i % 5) * 40, -210 - Math.floor(i / 5) * 30, 18, 34, { wash: '#f0c040', washA: 1, w: 1.4 }); pop();
      push(1270, 1960, 1.5); for (let i = 0; i < 5; i++) { push(-60 + i * 30, 0, 1, -0.3 + i * 0.15); blob([[0, 0], [-16, -120], [0, -240], [16, -120]], { wash: ['#2ac08a', '#c8341a', '#2a6ab8'][i % 3], washA: 1, w: 1.6 }); pop(); } pop();
      motes(12, [0, 300, 1100, 1400], '#fff4d0', t, 32660, { sp: 2, sz: 3, a: 0.3, wob: 4 }); moodDark(600, 1000, 560, 1500, '#2a1808', 0.28); });
  };
  DIR.market = {
    outfit: 'aztecB', light: { side: -1, rim: '#fff0c8' }, grade: ['#ffd890', 0.05],
    act: () => [[S0.market, 'grin'], [EV.mk_market, 'awe'], [EV.mk_tam, 'talk'], [EV.mk_one, 'proud'], [EV.mk_turk, 'shock'], [EV.mk_100, 'laugh']],
    pose: (t, u, b) => Object.assign(b, { x: 790, y: 1620, s: 1.14, flip: true, look: t > EV.mk_turk && t < EV.mk_100 ? [-0.6, -0.3] : t > EV.mk_tam && t < EV.mk_turk ? [-0.9, 0] : [-0.4, 0.2], hand: t > EV.mk_100 ? [190, -330] : t > EV.mk_pay && t < EV.mk_market + 0.3 ? [150, -300 + Math.sin(t * 30) * 12] : [170, -260], handF: [-90, -230], prop: 'pouchP', propAng: t > EV.mk_100 ? 2.4 : 0, tailUp: t > EV.mk_100 }),
    cam: () => [[S0.market, 600, 1060, 0.22], [EV.mk_tam, 540, 1080, 0.24], [EV.mk_turk, 620, 1060, 0.25], [S1.market, 660, 1100, 0.26]],
    hud: t => infoPlate(t, EV.mk_tam + 0.3, S1.market - 0.15, { kind: 'list', title: 'ЦЕНЫ · 1545', rows: [['тамаль', '1 боб', '#4a5a14'], ['индейка', t > EV.mk_100 ? '100 бобов' : '…', '#a8201a']], y: 780 })
  };
  // переход: кадр храма поворачивается на ребро, как монета-боб; за ним — рынок; кромка «монеты» — коричневая
  TRANS_IN.market = { a: 0.25, b: 0.45, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), c = Math.cos(e * Math.PI / 2), w = Math.max(0.001, c); drawBuf(B, 1, 540, 960);
    const x0 = 540 - 540 * w, x1 = 540 + 540 * w;
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, 1920); ctx.clip(); drawBuf(A, 1, 540, 960); ctx.fillStyle = 'rgba(30,12,4,' + (e * 0.5) + ')'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); ctx.save(); ctx.fillStyle = '#5a2e14'; ctx.fillRect(x0 - 18, 0, 18, 1920); ctx.fillRect(x1, 0, 18, 1920); ctx.fillStyle = '#a0623a'; ctx.fillRect(x0 - 8, 0, 4, 1920); ctx.fillRect(x1 + 6, 0, 4, 1920); ctx.restore(); });
  } };
})();
