/* 032 — `hook`: «Я съел индейку! В плитке — сотня бобов какао. У ацтеков столько стоила индейка! / Откусим историю!»
   ВАУ-КАДР: макро — плитка тёмного шоколада во весь экран ломается пополам, крошки и блик летят в камеру → отъезд: ночная кухня, лампа над столом,
   Том в домашнем свитере (homeB) с надкушенной плиткой, на столе старинные весы. По словам: «съел» — Том жуёт; «индейку!» — на правую чашу весов
   с хлопком садится индейка и кулдыкает; «плитке» — плитка ложится на левую чашу; «сотня бобов» — из плитки сыплются бобы, счётчик до 100;
   «ацтеков» — за окном вместо ночного города проступает пирамида ацтеков под луной; «стоила» — весы выравниваются: 100 бобов = индейка;
   «Откусим» — укус. Главный свет — тёплая лампа над столом (конус), второй — холодная луна в окне. */
(() => {
  EV.hk_ate = wtw('h1', 'съел');
  EV.hk_turkey = wtw('h1', 'индейку!');
  EV.hk_bar = wtw('h1', 'плитке');
  EV.hk_100 = wtw('h1', 'сотня');
  EV.hk_az = wtw('h1', 'ацтеков');
  EV.hk_cost = wtw('h1', 'стоила');
  EV.hk_bite = wtw('h2', 'Откусим');
  SHAKES.push([EV.hk_turkey + 0.1, 0.15, 6], [EV.hk_bite + 0.05, 0.12, 4]);
  KEYW.push('индейку!', 'сотня');
  const pk = t => sm(clamp((t - 0.45) / 0.95));
  const az = t => sm(clamp((t - EV.hk_az) / 0.8));
  const tip = t => t < EV.hk_turkey ? 0 : t < EV.hk_cost ? -lerp(0.9, 0.4, sm(clamp((t - EV.hk_100) / 1.2))) * sm(clamp((t - EV.hk_turkey) / 0.3)) : -lerp(0.4, 0, sm(clamp((t - EV.hk_cost) / 0.6))) + Math.sin(t * 6) * 0.02 * (1 - clamp(t - EV.hk_cost));

  function wall(t) {                                                      // дальний план: стена кухни, окно (город → пирамида), полки, часы, плитка-фартук
    vgrad(-700, 1200, ['#1a1420', '#2a2030', '#3a2a2a']); const r = rng(32301);
    const w = rect(-700, -300, 2600, 1500, { wash: '#3a2a26', washA: 1, line: false, key: 32302 }); hatch(w.path, bbOf([[-700, -300], [1900, 1200]]), { gap: 10, a: 0.12, col: '#120a08', ang: 1.4, key: 32303, w: 1.2 });
    push(560, 120, 1); rect(-330, -380, 660, 600, { wash: '#0a1028', washA: 1, w: 4, col: '#1a1008' }); const a = az(t);
    ctx.save(); ctx.beginPath(); ctx.rect(-320, -370, 640, 580); ctx.clip();
    vgrad(-370, 210, a < 1 ? ['#0a1230', '#1a2450', '#2a3060'] : ['#1a1040', '#3a2460', '#6a3a50']); ell(180, -250, 46, 46, { wash: '#f8f0d0', washA: 1, w: 1.4 }); glow(180, -250, 160, 'rgba(240,240,210,1)', 0.3);
    ctx.globalAlpha = 1 - a; for (let i = 0; i < 12; i++) { const bx = -320 + i * 56, bh = 120 + r() * 220; rect(bx, 210 - bh, 50, bh, { wash: '#141a34', washA: 1, w: 1, col: '#0a0e1a' }); for (let j = 0; j < 5; j++) if (r() > 0.45) rect(bx + 8 + (j % 2) * 20, 220 - bh + j * 30, 12, 14, { wash: '#ffd890', washA: 0.8, line: false }); }
    ctx.globalAlpha = a; push(-40, 210, 1); for (let i = 0; i < 6; i++) rect(-240 + i * 40, -60 - i * 40, 480 - i * 80, 44, { wash: i % 2 ? '#3a2a40' : '#4a3448', washA: 1, w: 1.6, col: '#140a18' });
    rect(-40, -330, 80, 60, { wash: '#4a3448', washA: 1, w: 1.6, col: '#140a18' }); for (let i = 0; i < 2; i++) { const fy = -350 - ((t * 40 + i * 30) % 60); ell(-10 + i * 20, fy, 8, 14, { wash: '#ff9a40', washA: 0.7, line: false }); } glow(0, -350, 90, 'rgba(255,150,60,1)', 0.35);
    pencil([[-300, 0], [300, 0]], { w: 2, col: '#6a5a8a', a: 0.6, pass2: false }); pop();
    ctx.globalAlpha = 1; ctx.restore();
    rect(-6, -380, 12, 600, { wash: '#2a1a10', washA: 1, line: false }); rect(-330, -90, 660, 12, { wash: '#2a1a10', washA: 1, line: false }); rect(-350, 220, 700, 30, { wash: '#5a4030', washA: 1, w: 2 });
    for (let i = 0; i < 3; i++) { push(-280 + i * 260, 216, 0.5); blob([[-40, 0], [-30, -60], [30, -60], [40, 0]], { wash: ['#b8442a', '#2a6a4a', '#c8a040'][i], washA: 1, w: 2 }); for (let j = 0; j < 5; j++) pencil(spline([[0, -60], [-30 + j * 15, -130], [-40 + j * 20, -150]], false, 5), { w: 4, col: '#3a7a2a', pass2: false }); pop(); }
    pop();
    for (const sx of [-260, 1380]) { push(sx, 40, 1); rect(-180, 0, 360, 18, { wash: '#6a4a30', washA: 1, w: 2 }); for (let i = 0; i < 6; i++) { const jx = -150 + i * 60, jh = 60 + (i % 3) * 20; rect(jx - 22, -jh, 44, jh, { wash: ['#c8a060', '#a8402a', '#e8d8b0', '#5a3418', '#d8b040', '#8a6a4a'][i], washA: 0.9, w: 1.6, col: '#2a1a10' }); rect(jx - 24, -jh - 10, 48, 12, { wash: '#8a6a4a', washA: 1, w: 1 }); } pop();
      push(sx, -160, 1); rect(-180, 0, 360, 18, { wash: '#6a4a30', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) ell(-120 + i * 80, -40, 34, 40, { wash: ['#e8e0d0', '#3a5a8a', '#c86a3a', '#e8e0d0'][i], washA: 1, w: 1.6 }); pop(); }
    push(1040, -250, 1); ell(0, 0, 70, 70, { wash: '#f4ecd8', washA: 1, w: 3, col: '#3a2a1a' }); for (let i = 0; i < 12; i++) { const a2 = i * 0.5236; pencil([[Math.cos(a2) * 56, Math.sin(a2) * 56], [Math.cos(a2) * 64, Math.sin(a2) * 64]], { w: 2, col: '#3a2a1a', pass2: false }); }
    pencil([[0, 0], [Math.cos(t * 0.1 - 1.5) * 40, Math.sin(t * 0.1 - 1.5) * 40]], { w: 4, col: '#2a1a10', pass2: false }); pencil([[0, 0], [Math.cos(t * 1.2) * 54, Math.sin(t * 1.2) * 54]], { w: 2, col: '#a8201a', pass2: false }); pop();
    for (let i = 0; i < 18; i++) for (let j = 0; j < 4; j++) rect(-600 + i * 130, 560 + j * 70, 124, 64, { wash: (i + j) % 2 ? '#d8c8a8' : '#c8b898', washA: 0.5, w: 1, col: '#5a4a3a' });
  }
  function kitchen(t) {                                                   // средний план: шкафы, холодильник с магнитами, плита с чайником, кастрюли висят
    push(-260, 980, 1); const f = rect(-170, -620, 340, 620, { wash: '#d8d4cc', washA: 1, w: 3, col: '#4a4640', key: 32320 }); shadeG(f.path, -170, 0, 170, 0, '#7a766e', 0.45); pencil([[-170, -400], [170, -400]], { w: 3, col: '#4a4640', pass2: false });
    rect(120, -560, 16, 120, { wash: '#8a8880', washA: 1, w: 1.4 }); rect(120, -360, 16, 160, { wash: '#8a8880', washA: 1, w: 1.4 });
    const mg = [['#d8341a', -100, -540], ['#2a8a4a', -40, -500], ['#e8c020', 40, -550], ['#3a5ad8', -80, -300], ['#d87a20', 20, -260]]; mg.forEach(([c, x, y], i) => { ell(x, y, 16, 16, { wash: c, washA: 1, w: 1.4 }); });
    rect(-120, -340, 110, 80, { wash: '#f8f4ec', washA: 1, w: 1.4 }); pencil([[-110, -320], [-30, -320]], { w: 2, col: '#3a3a3a', pass2: false }); pencil([[-110, -300], [-50, -300]], { w: 2, col: '#3a3a3a', pass2: false }); pop();
    push(1320, 980, 1); rect(-240, -300, 480, 300, { wash: '#5a4a3a', washA: 1, w: 3, col: '#1a1008' }); for (let i = 0; i < 2; i++) rect(-220 + i * 230, -280, 210, 260, { wash: '#6a5644', washA: 1, w: 2, col: '#2a1a10' }); rect(-260, -330, 520, 34, { wash: '#2a2a2e', washA: 1, w: 2 });
    for (const bx of [-140, 120]) { ell(bx, -330, 70, 14, { wash: '#1a1a1e', washA: 1, w: 1.6 }); } push(120, -344, 1); blob([[-70, 0], [-60, -110], [60, -110], [70, 0]], { wash: '#c8442a', washA: 1, w: 2.4, col: '#4a0a04' }); rect(-30, -130, 60, 22, { wash: '#2a2a2e', washA: 1, w: 1.6 }); pencil(spline([[60, -80], [110, -110], [130, -150]], false, 5), { w: 8, col: '#c8442a', pass2: false }); pop();
    steamWisps(250, -520, 1, t, 3, 32321, 0.35); for (let i = 0; i < 4; i++) { push(-150 + i * 90, -620, 1, Math.sin(t * 1.5 + i) * 0.05); pencil([[0, 0], [0, 40]], { w: 2, col: '#8a8a8a', pass2: false }); ell(0, 80, 34 + i * 4, 34 + i * 4, { wash: '#7a7e84', washA: 1, w: 2, col: '#2a2a2e' }); pencil([[0, 40], [0, 46]], { w: 6, col: '#2a2a2e', pass2: false }); pop(); }
    pop();
    for (let i = 0; i < 5; i++) { push(-60 + i * 70, 830, 1); rect(-24, -100, 48, 100, { wash: ['#e8e0d0', '#c8a060', '#8a4a2a', '#e8d8b0', '#3a5a3a'][i], washA: 0.95, w: 1.6, col: '#2a1a10' }); pop(); }
  }
  function table(t) {                                                     // стол: весы (плитка ↔ индейка), бобы сыплются, счётчик, кружка какао, фольга, крошки
    const T = tip(t);
    balanceScale(410, 1400, 0.85, t, { tip: T, key: 32330,
      R: (cx, cy) => { if (t > EV.hk_bar) { const k = popK(t, EV.hk_bar, 0.3); chocBar(cx, cy - 26 * k, 0.36 * k, t, { cols: 4, rows: 6, rot: 1.57, bite: 1, key: 32331 }); }
        if (t > EV.hk_100) { const n = Math.min(26, Math.floor((t - EV.hk_100) * 30)); for (let i = 0; i < n; i++) { const r = rng(32340 + i); cacaoBean(cx - 70 + r() * 140, cy - 40 - (i % 5) * 10 - r() * 14, 0.36, r() * 3, { key: 32340 + i }); } } },
      L: (cx, cy) => { if (t > EV.hk_turkey) { const k = popK(t, EV.hk_turkey, 0.35); turkey(cx + 10, cy - 10 - 60 * (1 - k), 1.05 * k, t, { gobble: (t > EV.hk_turkey && t < EV.hk_turkey + 0.8) || (t > EV.hk_cost && t < EV.hk_cost + 0.6), key: 32350, price: t > EV.hk_cost ? '100' : null }); } } });
    if (t > EV.hk_100 && t < EV.hk_az + 0.4) { for (let i = 0; i < 6; i++) { const q = (t * 2 + i / 6) % 1; cacaoBean(590 + Math.sin(i * 2) * 20, 880 + q * 330, 0.3, q * 8 + i, { key: 32360 + i }); } }
    if (t > EV.hk_100 && t < EV.hk_bite) { const n = Math.min(100, Math.round(sm(clamp((t - EV.hk_100) / 1.2)) * 100)), k = popK(t, EV.hk_100, 0.3);
      push(600, 860, k); ell(0, 0, 76, 60, { wash: '#f8f0dc', washA: 1, w: 2.4 }); poly([[20, 50], [44, 90], [40, 46]], { wash: '#f8f0dc', washA: 1, w: 2 }); txt(String(n), 0, 16, 52, { font: 'Osw', col: '#5a2a10' }); hudBox('счётчик бобов', -76, -60, 76, 60); pop(); }
    if (t > EV.hk_cost && t < EV.hk_bite) { const k = popK(t, EV.hk_cost, 0.3); push(410, 1010, k); txt('=', 0, 0, 90, { font: 'Osw', col: '#ffd890' }); pop(); }
    if (t > EV.hk_turkey && t < EV.hk_turkey + 0.6) { const q = (t - EV.hk_turkey) / 0.6; for (let i = 0; i < 8; i++) { const a = i * 0.785; pencil([[230 + Math.cos(a) * (40 + q * 90), 1150 + Math.sin(a) * (40 + q * 90)], [230 + Math.cos(a) * (60 + q * 120), 1150 + Math.sin(a) * (60 + q * 120)]], { w: 4, col: '#ffe0a0', a: 1 - q, pass2: false }); }
      for (let i = 0; i < 5; i++) { const r = rng(32370 + i); push(190 + r() * 120 + q * 60 * (r() - 0.5), 1080 + q * 200, 1, q * 4 + i); blob([[0, 0], [-6, -26], [0, -40], [6, -26]], { wash: '#8a5428', washA: 1 - q, w: 1 }); pop(); } }
  }
  function counter(t) {                                                   // столешница у Тома: деревянный стол, кружка какао, фольга, крошки, салфетка, бобы
    const tb = rect(-500, 1440, 2200, 520, { wash: '#7a4a2a', washA: 1, w: 3, col: '#2a1208', key: 32380 }); shadeG(tb.path, 0, 1440, 0, 1960, '#2a1208', 0.5); hatch(tb.path, bbOf([[-500, 1440], [1700, 1960]]), { gap: 14, a: 0.18, col: '#2a1208', ang: 0.05, key: 32381, w: 1.4 });
    pencil([[-500, 1446], [1700, 1446]], { w: 5, col: '#a8744a', a: 0.7, pass2: false });
    hotCocoaCup(1040, 1520, 0.8, t, { key: 32382 });
    push(140, 1500, 1, -0.1); const f = blob([[-90, 0], [-60, -30], [40, -26], [100, -6], [80, 24], [-70, 20]], { wash: CH.foil, washA: 1, w: 1.6, col: CH.foilD }); hatch(f.path, bbOf([[-90, -30], [100, 24]]), { gap: 6, a: 0.35, col: '#ffffff', ang: 0.8, key: 32383, w: 1 });
    blob([[-140, 10], [-90, -20], [-40, 0], [-60, 36], [-130, 40]], { wash: CH.wrap, washA: 1, w: 1.6, col: '#4a0806' }); pop();
    const r = rng(32384); for (let i = 0; i < 16; i++) { const x = 300 + r() * 600, y = 1470 + r() * 120; poly([[x, y], [x + 8 + r() * 6, y - 4], [x + 6, y + 8]], { wash: i % 3 ? CH.dark : CH.darkL, washA: 1, w: 0.8 }); }
    for (let i = 0; i < 4; i++) cacaoBean(1220 + i * 40, 1560 + (i % 2) * 16, 0.5, i, { key: 32385 + i });
    if (t > EV.hk_ate && t < EV.hk_turkey + 0.6) for (let i = 0; i < 6; i++) { const q = ((t - EV.hk_ate) * 1.4 + i / 6) % 1; poly([[870 + i * 10, 1060 + q * 380], [878 + i * 10, 1056 + q * 380], [874 + i * 10, 1068 + q * 380]], { wash: CH.dark, washA: 1 - q, w: 0.6 }); }
  }
  function macro(t) {                                                     // ВАУ: плитка во весь экран ломается пополам, крошки и блики летят, отъезд
    const k = pk(t); if (k >= 1) return; const a = 1 - sm(clamp((k - 0.7) / 0.3)), br = sm(clamp((t - 0.15) / 0.35));
    scr(() => { ctx.save(); ctx.globalAlpha = a; vgrad(0, 1920, ['#1a0a06', '#3a1a10', '#1a0a06']); const z = 3.6 - k * 2.6;
      glow(540, 900, 700, 'rgba(255,190,120,1)', 0.18);
      push(540 - br * 70, 960, z, -0.25 - br * 0.12); chocBar(0, 0, 1, t, { cols: 2, rows: 6, key: 32390 }); pop();
      push(540 + br * 70, 960, z, -0.25 + br * 0.12); chocBar(120, 0, 1, t, { cols: 2, rows: 6, key: 32391 }); pop();
      for (let i = 0; i < 14; i++) { const r = rng(32392 + i), q = clamp((t - 0.2) / 0.9); if (q <= 0) continue; const x = 540 + (r() - 0.5) * 900 * q, y = 960 + (r() - 0.6) * 1000 * q + q * q * 300;
        push(x, y, 0.6 + r() * 1.4, r() * 6 + q * 5); poly([[0, 0], [24, -10], [18, 20], [-6, 14]], { wash: i % 3 ? CH.dark : CH.darkL, washA: 1, w: 1, col: CH.darkD }); pop(); }
      for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; ell(420 + i * 120, 700 - q * 300, 6, 6, { wash: '#fff0d8', washA: 0.6 * (1 - q), line: false }); }
      ctx.restore(); });
  }
  WORLD.hook = (t, u, cat) => {
    lay(16, () => { wall(t); haze('#2a1a20', 0.06); });
    lay(3.4, () => { kitchen(t); });
    lay(2.2, () => { glow(560, 300, 120, 'rgba(255,200,130,1)', 0.5); push(560, -200, 1); pencil([[0, 0], [0, 430]], { w: 3, col: '#1a1008', pass2: false }); blob([[-90, 520], [-40, 430], [40, 430], [90, 520]], { wash: '#c8702a', washA: 1, w: 2.4, col: '#3a1a08' }); ell(0, 524, 34, 12, { wash: '#fff0c0', washA: 1, line: false }); pop();
      shaft(560, 330, 260, 1300, 0, 'rgba(255,200,130,1)', 0.16); table(t); motes(14, [150, 400, 1000, 1300], '#ffd8a0', t, 32395, { sp: 2, sz: 3, a: 0.35, wob: 3 }); });
    lay(1, () => { lightPool(560, 1470, 700, 130, 'rgba(255,190,120,1)', 0.3); cat(); counter(t); castShadow(760, 1450, 280, 130, 0.5, 0.28); });
    lay(0.65, () => { push(-170, 1960, 1.5); for (let i = 0; i < 4; i++) rect(-90 + i * 50, -420, 24, 420, { wash: '#4a2a14', washA: 1, w: 2.4 }); rect(-110, -440, 240, 40, { wash: '#5a3418', washA: 1, w: 2.4 }); pop();
      push(1270, 1960, 1.5); blob([[-140, 0], [-120, -120], [120, -120], [140, 0]], { wash: '#d8c8a0', washA: 1, w: 3 }); for (let i = 0; i < 4; i++) ell(-80 + i * 52, -150, 40, 38, { wash: ['#e8a020', '#c8341a', '#e8c040', '#5a8a2a'][i], washA: 1, w: 2 }); pop();
      motes(8, [100, 600, 1000, 1500], '#ffe8c0', t, 32396, { sp: -5, sz: 4, a: 0.2, wob: 5 }); moodDark(560, 1050, 520, 1500, '#0a0406', 0.45); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'homeB', light: { side: -1, rim: '#ffc890' }, grade: ['#ffa060', 0.05],
    act: () => [[0, 'grin'], [EV.hk_ate, 'laugh'], [EV.hk_turkey, 'shock'], [EV.hk_bar, 'suspicious'], [EV.hk_100, 'awe'], [EV.hk_az, 'smug'], [EV.hk_cost, 'proud'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const bite = t > EV.hk_bite, chew = t > EV.hk_ate && t < EV.hk_turkey;
      return Object.assign(b, { x: 810, y: 1610, s: 1.16, flip: true, look: t > EV.hk_turkey && t < EV.hk_bite ? [-0.8, 0.1] : [-0.3, 0.2], hand: bite || chew ? [80, -330] : [150, -310], handF: [-90, -230],
        prop: t > EV.hk_ate ? 'barBiteP' : 'barP', propAng: 0, squint: (bite && t < EV.hk_bite + 0.6) || chew, tailUp: t > EV.hk_cost }); },
    cam: () => [[0, 620, 1080, 0.24], [EV.hk_turkey, 600, 1060, 0.25], [EV.hk_100, 580, 1100, 0.27], [EV.hk_az, 600, 1000, 0.26], [EV.hk_bite, 680, 1160, 0.31], [S1.hook, 690, 1170, 0.33]]
  };
})();
