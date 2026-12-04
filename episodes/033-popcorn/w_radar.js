/* 033 — `radar`: «В 1945-м Спенсер поднёс зёрна к радару — первый попкорн из микроволновки!»
   Лаборатория радаров 1945: кирпичная стена с затемнёнными окнами, плакаты-схемы, верстаки с осциллографами и лампами, кабели под потолком,
   лаборанты у пультов. Слева — шкаф-магнетрон с рупором; Спенсер в халате подносит к рупору кулёк зёрен («поднёс»), из нагрудного кармана
   течёт растаявшая шоколадка (по версии, с неё всё началось). На «радару» включаются волны, на «первый» зёрна взрываются фонтаном попкорна,
   хлопья летят по всей лаборатории, на «микроволновки!» Том ловит хлопья, лаборанты прикрываются планшетами. Главный свет — лампа над верстаком
   и свечение магнетрона. Переход В сцену: развёртка радара — зелёный луч обходит экран по кругу и оставляет за собой новый кадр. */
(() => {
  EV.rd_year = wtw('s7', '1945');
  EV.rd_spen = wtw('s7', 'Спенсер');
  EV.rd_bring = wtw('s7', 'поднёс');
  EV.rd_radar = wtw('s7', 'радару');
  EV.rd_first = wtw('s7', 'первый');
  EV.rd_pop = wtw('s7', 'попкорн');
  EV.rd_micro = wtw('s7', 'микроволновки!');
  SHAKES.push([EV.rd_first + 0.1, 0.14, 5]);
  KEYW.push('Спенсер', 'первый');
  const on = t => t > EV.rd_radar ? 1 : 0, burst = t => t > EV.rd_first ? t - EV.rd_first : -1;

  function lab(t) {                                                       // дальний план: кирпичная стена, затемнённые окна, схемы, кабели, лампы
    vgrad(-700, 1400, ['#2a2a2a', '#3a3430', '#4a4038']);
    for (let r = 0; r < 28; r++) for (let c = 0; c < 14; c++) rect(-600 + c * 170 + (r % 2) * 85, -600 + r * 64, 160, 56, { wash: lerpC('#6a3a2a', '#5a2e22', ((r * 7 + c * 3) % 5) / 5), washA: 1, w: 1, col: '#2a1610', a: 0.6, line: (r + c) % 3 === 0 });
    for (const wx of [-260, 1240]) { rect(wx - 140, 100, 280, 420, { wash: '#1a2030', washA: 1, w: 4, col: '#2a2a2a' }); pencil([[wx, 100], [wx, 520]], { w: 6, col: '#2a2a2a', pass2: false }); pencil([[wx - 140, 310], [wx + 140, 310]], { w: 6, col: '#2a2a2a', pass2: false }); for (let k = 0; k < 4; k++) pencil([[wx - 130, 130 + k * 100], [wx + 130, 160 + k * 100]], { w: 3, col: '#c8c0a8', a: 0.4, pass2: false }); }
    for (const [px, py] of [[380, 300], [760, 260]]) { push(px, py, 1); rect(-120, -90, 240, 180, { wash: '#e8e4d0', washA: 1, w: 2, col: '#3a3a3a' }); for (let k = 0; k < 4; k++) { ell(-60 + k * 40, -10, 14, 14, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#2a4a7a' }); pencil([[-46 + k * 40, -10], [-34 + k * 40, -10]], { w: 2, col: '#2a4a7a', pass2: false }); } pencil(spline([[-100, 50], [-50, 20], [0, 60], [50, 20], [100, 50]], false, 8), { w: 2, col: '#a82a1a', pass2: false }); pop(); }
    for (let i = 0; i < 4; i++) pencil(spline([[-600, -40 + i * 26], [300, 40 + i * 30], [1800, -20 + i * 26]], false, 10), { w: 7 - i, col: ['#1a1a1a', '#3a2a1a', '#2a3a2a', '#4a1a1a'][i], pass2: false });
    for (const lx of [200, 900]) { pencil([[lx, -40], [lx, 120]], { w: 3, col: '#1a1a1a', pass2: false }); poly([[lx - 60, 160], [lx - 30, 120], [lx + 30, 120], [lx + 60, 160]], { wash: '#3a4a3a', washA: 1, w: 2 }); ell(lx, 162, 22, 10, { wash: '#ffe8b0', washA: 1, line: false }); }
  }
  function benches(t) {                                                   // средний план: верстаки, осциллографы, лампы, лаборанты
    const b = burst(t); push(700, 1180, 1);
    rect(-560, -20, 1200, 40, { wash: '#5a4030', washA: 1, w: 3, col: '#1a0a04', key: 33701 }); for (const lx of [-520, 0, 600]) rect(lx, 20, 30, 220, { wash: '#3a2a1a', washA: 1, w: 2 });
    for (let i = 0; i < 3; i++) { push(-420 + i * 200, -20, 1); rect(-70, -130, 140, 130, { wash: '#4a5a4a', washA: 1, w: 2, col: '#1a2a1a' }); rect(-50, -110, 80, 70, { wash: '#0a2a14', washA: 1, w: 2 }); pencil(Array.from({ length: 12 }, (_, k) => [-46 + k * 6.6, -75 + Math.sin(t * 6 + k * 0.9 + i) * 18]), { w: 2, col: '#6aff8a', pass2: false }); glow(-10, -75, 50, 'rgba(100,255,140,1)', 0.25); for (let k = 0; k < 3; k++) ell(50, -100 + k * 30, 7, 7, { wash: '#c8c0a0', washA: 1, w: 1.4 }); pop(); }
    for (let i = 0; i < 4; i++) { push(320 + i * 50, -20, 1); ell(0, -40, 14, 30, { wash: '#d8e8f0', washA: 0.6, w: 1.6, col: '#5a6a7a' }); ell(0, -40, 5, 10, { wash: '#ff9a40', washA: 0.5 + Math.sin(t * 7 + i) * 0.3, line: false }); rect(-12, -12, 24, 12, { wash: '#2a2a2a', washA: 1, line: false }); pop(); }
    pop();
    for (let i = 0; i < 2; i++) { const cov = b > 0 && b < 2.2; human(780 + i * 260, 1170, 0.9, t, { body: '#e8e8e0', legs: '#3a3a3a', hair: ['#3a2a1a', '#8a5a2a'][i], face: b > 0 ? 'shock' : 'calm', armL: cov ? 'up' : 'down', armR: cov ? 'up' : 'hold', seed: 33710 + i, long: 1 }); if (cov) rect(760 + i * 260, 860, 90, 70, { wash: '#c8b088', washA: 1, w: 2, col: '#5a4020' }); }
  }
  function spencer(t) {                                                   // главный план: магнетрон слева, Спенсер в халате с кульком, шоколадка в кармане, взрыв попкорна
    magnetron(150, 1440, 1.05, t, { on: on(t), key: 33720 });
    rect(-50, 1000, 120, 60, { wash: '#f0e8d0', washA: 1, w: 2, col: '#3a3a3a' }); txt('RAYTHEON', 10, 1040, 24, { font: 'Osw', col: '#1a2a4a' }); hudBox('табличка RAYTHEON', -50, 1000, 70, 1060);
    const br = t > EV.rd_bring ? sm(clamp((t - EV.rd_bring) / 0.6)) : 0, sx = 620 - br * 50;
    human(sx, 1460, 1.25, t, { body: '#f2f0e8', legs: '#4a4a4a', hair: '#8a8a8a', face: burst(t) > 0 ? 'shock' : t > EV.rd_spen ? 'smile' : 'calm', armL: br > 0 ? 'point' : 'down', armR: 'down', seed: 33721, long: 1, flip: -1 });
    push(sx + 22, 1170, 1); rect(-20, 0, 40, 34, { wash: '#e0ddd0', washA: 1, w: 1.6, col: '#5a5a5a' }); rect(-14, -16, 28, 22, { wash: '#4a2a1a', washA: 1, w: 1.4, col: '#2a1008' }); for (let k = 0; k < 3; k++) { const d = ((t * 0.5 + k * 0.33) % 1); blob([[-10 + k * 10, 34], [-6 + k * 10, 34 + 20 + d * 40], [-2 + k * 10, 34]], { wash: '#5a2e1a', washA: 1, line: false }); } pop();
    const bx = sx - 190 - br * 40, by = 1190; paperBag(bx, by, 0.55, t, { label: '', rot: -0.3 * br, key: 33722 });
    if (on(t) && burst(t) < 0) for (let i = 0; i < 6; i++) { const j = Math.sin(t * 40 + i * 2) * 3; kernel(bx - 20 + (i % 3) * 18 + j, by - 70 - Math.floor(i / 3) * 14, 0.3, t * 3 + i, { glow: 0.5 + 0.5 * Math.sin(t * 9 + i), key: 33725 + i }); }
    if (on(t)) for (let i = 0; i < 6; i++) { const q = (t * 2 + i / 6) % 1; ell(150 + Math.sin(i * 3) * 60, 960 - q * 120, 3, 3, { wash: '#ffd080', washA: 1 - q, line: false }); } glow(150, 1000, 120, 'rgba(255,170,90,1)', on(t) * 0.3);
    const b = burst(t); if (b > 0) { glow(bx, by - 60, 160, 'rgba(255,250,220,1)', 0.6 * Math.max(0, 1 - b * 2));
      for (let i = 0; i < 26; i++) { const r = rng(33730 + i), a = -1.57 + (r() - 0.5) * 2.6, v = 500 + r() * 700, g = 900, tt = Math.min(b, 2.4); const x = bx + Math.cos(a) * v * tt, y = by - 60 + Math.sin(a) * v * tt + g * tt * tt * 0.5; if (y < 1640) popFlake(x, y, 0.5 + r() * 0.3, t * 4 + i, 33760 + i); else popFlake(x, 1640, 0.5, i, 33760 + i); } }
  }
  function front(t) {                                                     // передний план: тележка с катушками кабеля, ящик с лампами, инструменты
    push(-140, 1960, 1.4); rect(-120, -150, 240, 150, { wash: '#5a4a3a', washA: 1, w: 3, col: '#1a0a04' }); for (let i = 0; i < 4; i++) { ell(-80 + i * 54, -170, 20, 40, { wash: '#d8e8f0', washA: 0.6, w: 1.6, col: '#5a6a7a' }); } pop();
    push(1240, 1960, 1.4); ell(0, -110, 110, 110, { wash: '#4a3a2a', washA: 1, w: 4, col: '#1a0a04' }); ell(0, -110, 40, 40, { wash: '#2a1a10', washA: 1, w: 2 }); for (let k = 0; k < 5; k++) ell(0, -110, 60 + k * 9, 60 + k * 9, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#a8582a' }); pop();
  }
  WORLD.radar = (t, u, cat) => {
    lay(12, () => { lab(t); rays(-260, 310, 0.75, 0.35, 1500, 'rgba(255,230,190,1)', 0.12, 6, t); rays(1240, 310, 2.4, 0.35, 1500, 'rgba(255,230,190,1)', 0.08, 5, t); haze('#3a3a30', 0.1); });
    lay(3, () => { benches(t); });
    lay(1, () => { rect(-800, 1360, 2700, 700, { wash: '#5a5a54', washA: 1, w: 2, col: '#2a2a24', key: 33780 }); for (let i = 0; i < 12; i++) pencil([[-700 + i * 230, 1360], [-800 + i * 260, 2060]], { w: 2, col: '#3a3a34', a: 0.4, pass2: false });
      lightPool(380, 1450, 560, 120, 'rgba(255,200,130,1)', 0.3); spencer(t); cat(); castShadow(820, 1640, 260, 110, 0.5, 0.26); });
    lay(0.65, () => { front(t); motes(16, [0, 300, 1100, 1300], '#ffffff', t, 33790, { sp: 2, sz: 2.5, a: 0.25, wob: 8 }); moodDark(500, 1000, 560, 1500, '#0a0a08', 0.38); });
  };
  DIR.radar = {
    outfit: 'soviet', light: { side: -1, rim: '#ffd8a0' }, grade: ['#c8b8a0', 0.06],
    act: () => [[S0.radar, 'talk'], [EV.rd_spen, 'suspicious'], [EV.rd_radar, 'awe'], [EV.rd_first, 'shock'], [EV.rd_micro, 'laugh']],
    pose: (t, u, b) => { const c = t > EV.rd_pop; return Object.assign(b, { x: 780, y: 1640, s: 1.12, flip: true, look: t < EV.rd_first ? [-0.9, 0] : [-0.4, -0.7], hand: c ? [140, -360] : [120, -230], handF: c ? [-40, -380] : [-90, -230], prop: c ? 'flakeP' : null, tailUp: c }); },
    cam: () => [[S0.radar, 660, 1080, 0.22], [EV.rd_bring, 580, 1100, 0.24], [EV.rd_first, 620, 1060, 0.23], [S1.radar, 720, 1120, 0.25]],
    hud: t => infoPlate(t, EV.rd_micro - 0.3, S1.radar - 0.1, { kind: 'num', title: 'ПЕРВАЯ СВЧ · 1947', big: '340 КГ', sub: 'ростом с холодильник', y: 560 })
  };
  // переход: развёртка радара — зелёный луч обходит экран по кругу из центра, за ним остаётся новый кадр, по краю луча — шлейф
  TRANS_IN.radar = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), ang = -Math.PI / 2 + e * Math.PI * 2; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(540, 960); ctx.arc(540, 960, 2400, -Math.PI / 2, ang); ctx.closePath(); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      if (e < 0.99) { for (let i = 0; i < 10; i++) { const a2 = ang - i * 0.04; ctx.strokeStyle = 'rgba(110,255,150,' + (0.5 * (1 - i / 10)) + ')'; ctx.lineWidth = 10 - i * 0.8; ctx.beginPath(); ctx.moveTo(540, 960); ctx.lineTo(540 + Math.cos(a2) * 2400, 960 + Math.sin(a2) * 2400); ctx.stroke(); } } });
  } };
})();
