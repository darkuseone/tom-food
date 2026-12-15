/* 038 — `sweet`: «Но пили его сладким: 140 граммов сахара на литр! Сухое выпросили британцы.»
   Салон XIX века: штоф-обои с узором, позолоченное зеркало, портреты, окно с портьерами, люстра со свечами (главный свет — тёплый сверху),
   в глубине пары танцуют вальс, лакей с подносом купе. Том-денди (бордовый сюртук) кидает кусочки сахара в бокал-купе.
   На «140 граммов» на столе рядом с литровым графином вырастает башня из 28 кусочков (по 5 г) — счётчик; на «сахара на литр!» башня дрожит.
   На «британцы» слева встаёт британский джентльмен (цилиндр, монокль, усы) и поднимает ладонь: облачко «DRY, PLEASE!»; Том отодвигает сахар.
   Плашки: «САХАР НА ЛИТР 140 г» → «СЛАДКОЕ → БРЮТ ≤ 12 г». Переход В сцену: лавина сахарных кубиков сыплется сверху и уносит кадр. */
(() => {
  EV.sw_sweet = wtw('s6', 'сладким:');
  EV.sw_g = wtw('s6', '140');
  EV.sw_sugar = wtw('s6', 'сахара');
  EV.sw_dry = wtw('s6', 'Сухое');
  EV.sw_brit = wtw('s6', 'британцы.');
  SHAKES.push([EV.sw_sugar + 0.1, 0.12, 4]);
  KEYW.push('сладким:', 'британцы.');
  const cubesN = t => Math.floor(28 * clamp((t - EV.sw_g + 0.1) / (EV.sw_sugar + 0.5 - EV.sw_g))), gentK = t => sm(clamp((t - EV.sw_dry + 0.2) / 0.6)), pushK = t => sm(clamp((t - EV.sw_brit) / 0.5));

  function salon(t) {                                                     // дальний план: штоф, зеркало, портреты, окно, люстра
    const wl = rect(-700, 150, 2600, 1500, { wash: '#7a3a3a', washA: 1, line: false, key: 39400 }); shadeG(wl.path, 0, 150, 0, 1500, '#2a0e0e', 0.45);
    for (let r = 0; r < 12; r++) for (let c = 0; c < 16; c++) { const px = -600 + c * 140 + (r % 2) * 70, py = 220 + r * 120; push(px, py, 0.8); blob([[0, -40], [18, -10], [40, 0], [18, 10], [0, 40], [-18, 10], [-40, 0], [-18, -10]], { wash: '#a85a4a', washA: 0.35, w: 1, col: '#5a1e1a', a: 0.5 }); pop(); }   // узор штофа
    rect(-700, 1180, 2600, 30, { wash: '#c8a050', washA: 1, w: 2, col: '#5a3a08' }); rect(-700, 1210, 2600, 300, { wash: '#5a2a24', washA: 1, w: 2, col: '#2a0e0a' });   // панель-ламбри
    for (let i = 0; i < 10; i++) rect(-640 + i * 260, 1240, 200, 230, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#c8a050', a: 0.6 });
    push(560, 640, 1); const mf = rect(-200, -300, 400, 560, { wash: '#c8a050', washA: 1, w: 4, col: '#5a3a08', key: 39410 }); shadeG(mf.path, -200, -300, 200, 260, '#8a6a20', 0.4);   // зеркало: в нём люстра и танцующие
    const mr = rect(-170, -270, 340, 500, { wash: '#a8b8c0', washA: 1, w: 2, col: '#5a3a08', key: 39411 }); shadeG(mr.path, -170, -270, 170, 230, '#5a6a72', 0.45); pencil([[-140, -240], [-60, 200]], { w: 22, col: '#ffffff', a: 0.18, pass2: false });
    for (let i = 0; i < 6; i++) { ell(-90 + i * 36, -180 + Math.sin(i) * 10, 6, 10, { wash: '#ffe8a0', washA: 0.9, line: false }); } for (const sd of [-1, 1]) blob([[sd * 200, -300], [sd * 240, -340], [sd * 180, -330]], { wash: '#c8a050', washA: 1, w: 2, col: '#5a3a08' }); pop();
    for (const [px, py, col] of [[120, 560, '#3a4a5a'], [1000, 560, '#4a3a2a']]) { push(px, py, 1); rect(-110, -140, 220, 280, { wash: '#c8a050', washA: 1, w: 3, col: '#5a3a08' }); const pt = rect(-90, -120, 180, 240, { wash: col, washA: 1, w: 1.6, col: '#2a1a0a' });
      ell(0, -30, 40, 50, { wash: '#e8c8a0', washA: 1, w: 1.6, col: '#4a2a10' }); blob([[-70, 120], [-60, 30], [0, 10], [60, 30], [70, 120]], { wash: '#2a2a3a', washA: 1, w: 1.6 }); ell(0, -80, 46, 26, { wash: '#e8e8e8', washA: 1, w: 1.4 }); pop(); }   // портреты
  }
  function waltz(t) {                                                     // средний план: пары вальсируют, лакей с подносом купе, люстра
    for (let i = 0; i < 2; i++) { const ph = t * 1.4 + i * 3, cx = 260 + i * 300 + Math.sin(ph) * 30; human(cx - 26, 1300, 0.72, t, { body: i ? '#e8c0d0' : '#c8d8f0', legs: i ? '#e8c0d0' : '#c8d8f0', hair: '#5a3a1a', face: 'smile', armL: 'up', armR: 'hold', seed: 39420 + i, long: 1 });
      human(cx + 26, 1300, 0.74, t, { body: '#1a1a24', legs: '#1a1a24', hair: '#2a1a0a', face: 'smile', armL: 'hold', armR: 'up', seed: 39425 + i, flip: -1 }); }
    human(1000, 1310, 0.74, t, { body: '#f0e8d8', legs: '#2a2a2a', hair: '#cfcfcf', face: 'calm', armL: 'down', armR: 'up', seed: 39430, flip: -1 });
    push(940, 1040, 0.7); ell(0, 0, 90, 14, { wash: '#d8d8e0', washA: 1, w: 2, col: '#4a4a52' }); for (let i = 0; i < 3; i++) coupe(-50 + i * 50, -64, 0.5, t, { key: 39431 + i }); pop();
    push(560, 260, 1); pencil([[0, -200], [0, 0]], { w: 5, col: '#8a6a20', pass2: false }); ell(0, 40, 200, 50, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#c8a050' }); ell(0, 0, 110, 30, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#c8a050' });   // люстра
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, cx = Math.cos(a) * 200, cy = 40 + Math.sin(a) * 50; rect(cx - 5, cy - 30, 10, 30, { wash: '#f4ecd8', washA: 1, w: 1, col: '#8a7a5a' }); ell(cx, cy - 38, 6, 11, { wash: '#ffd88a', washA: 1, line: false }); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; pencil([[Math.cos(a) * 180, 50 + Math.sin(a) * 44], [Math.cos(a) * 180, 90 + Math.sin(a) * 44]], { w: 2, col: '#e8f4ff', a: 0.8, pass2: false }); ell(Math.cos(a) * 180, 96 + Math.sin(a) * 44, 5, 8, { wash: '#f0f8ff', washA: 0.9, w: 1, col: '#9ab0c0' }); }   // хрустальные подвески
    glow(0, 30, 280, 'rgba(255,226,160,1)', 0.45); pop();
  }
  function gent(t) {                                                      // британский джентльмен: цилиндр, монокль, усы, ладонь «стоп»
    const g = gentK(t); if (g <= 0) return; push(lerp(-120, 400, g), 1400, 1); human(0, 0, 0.98, t, { body: '#2a3a2a', bodyD: '#0e180e', legs: '#d8c8a8', hair: '#c8a060', face: t > EV.sw_brit ? 'grin' : 'calm', armL: 'down', armR: 'up', hat: 'cap', hatCol: '#1a1a1a', seed: 39440, flip: -1 });
    rect(-40, -380, 80, 70, { wash: '#1a1a1a', washA: 1, w: 2, col: '#000000' }); rect(-56, -314, 112, 10, { wash: '#1a1a1a', washA: 1, w: 2, col: '#000000' }); rect(-40, -330, 80, 10, { wash: '#8a2a2a', washA: 1, line: false });   // цилиндр
    ell(-14, -268, 12, 12, { wash: 'rgba(255,255,255,0.3)', washA: 0.3, w: 2.4, col: '#c8a050' }); pencil([[-2, -262], [10, -230]], { w: 1.4, col: '#c8a050', pass2: false }); pencil(spline([[-30, -238], [-14, -232], [0, -238], [14, -232], [30, -238]], false, 6), { w: 6, col: '#c8a060', pass2: false });   // монокль, усы
    if (t > EV.sw_dry + 0.45) { const bk = popK(t, EV.sw_dry + 0.45, 0.3); push(5, -535, bk); const bb = blob([[-110, -50], [110, -50], [120, 30], [-30, 34], [-70, 78], [-60, 34], [-110, 30]], { wash: '#ffffff', washA: 1, w: 2.4, col: '#2a2a2a' });
      txt('DRY, PLEASE!', 0, -2, fitSize('DRY, PLEASE!', 30, 'Osw', 210), { font: 'Osw', col: '#1a3a7a', align: 'center' }); hudBox('облачко DRY', -110, -50, 120, 34); pop(); }
    pop();
  }
  function table(t) {                                                     // стол: графин 1 л, башня из 28 кусочков сахара, сахарная голова, десерты
    push(530, 1450, 1); ell(0, 14, 300, 26, { wash: '#000000', washA: 0.3, line: false }); const tp = rect(-290, -20, 580, 34, { wash: '#f4ecdc', washA: 1, w: 2.6, col: '#5a4a3a', key: 39450 }); shadeG(tp.path, 0, -20, 0, 14, '#a89a80', 0.3);
    for (let i = 0; i < 10; i++) pencil(spline([[-290 + i * 58, 14], [-276 + i * 58, 50], [-262 + i * 58, 14]], false, 4), { w: 2, col: '#c8b8a0', pass2: false }); rect(-290, 14, 580, 200, { wash: '#e8dcc8', washA: 1, w: 2, col: '#5a4a3a' });   // скатерть
    push(-90, -24, 1); const cr = blob([[-40, 0], [-56, -60], [-50, -120], [-22, -150], [-18, -200], [18, -200], [22, -150], [50, -120], [56, -60], [40, 0]], { wash: CHM.gold, washA: 0.55, w: 2.4, col: '#6a6a62', key: 39452 }); shadeG(cr.path, -56, 0, 56, 0, CHM.goldD, 0.4); ell(0, -200, 26, 10, { wash: '#c8a050', washA: 1, w: 1.6 });
    txt('1 л', 0, -80, 30, { font: 'Osw', col: '#5a3a08', align: 'center' }); hudBox('графин 1 л', -40, -110, 40, -55); pop();
    const n = cubesN(t), wob = t > EV.sw_sugar && t < EV.sw_dry ? Math.sin(t * 30) * 0.02 : 0, pk = pushK(t); push(100 + pk * 30, -24, 1, wob * (1 - pk));   // башня из кусочков сахара
    for (let i = 0; i < n; i++) { const r = Math.floor(i / 4), c = i % 4; sugarCube(-70 + c * 46 + (r % 2) * 6, -24 - r * 40, 0.78, 0, { key: 39460 + i }); }
    if (n > 0) { txt(n * 5 + ' г', 20, -24 - Math.ceil(n / 4) * 40 - 40, 34, { font: 'Osw', col: '#fff8e0', align: 'center' }); hudBox('счётчик граммов', -40, -24 - Math.ceil(n / 4) * 40 - 70, 80, -24 - Math.ceil(n / 4) * 40 - 30); }
    pop();
    push(250, -24, 1); const sl = blob([[-40, 0], [0, -130], [40, 0]], { wash: '#f4f4f8', washA: 1, w: 2.2, col: '#8a8a9a', key: 39500 }); shadeG(sl.path, -40, 0, 40, 0, '#9a9aaa', 0.4); rect(-44, -10, 88, 12, { wash: '#2a4a8a', washA: 1, w: 1.4 }); pop();   // сахарная голова в синей бумаге
    pop();
  }
  function front(t) {                                                     // передний план: портьера, кисти, край кресла
    const dr = blob(spline([[-200, -100], [80, -100], [140, 500], [60, 1200], [120, 2000], [-200, 2000]], false, 12), { wash: '#6a1a24', washA: 1, w: 3, col: '#1a0408', key: 39510 }); shadeG(dr.path, -200, 0, 140, 0, '#1a0408', 0.5);
    for (let i = 0; i < 4; i++) pencil(spline([[-160 + i * 50, -100], [-130 + i * 50, 800], [-150 + i * 50, 2000]], false, 8), { w: 3, col: '#3a0810', a: 0.6, pass2: false });
    push(90, 900, 1); pencil([[0, 0], [0, 60]], { w: 4, col: '#c8a050', pass2: false }); blob([[-16, 60], [16, 60], [24, 150], [-24, 150]], { wash: '#c8a050', washA: 1, w: 2, col: '#5a3a08' }); pop();   // кисть
    const ch = blob(spline([[1160, 2000], [1150, 1700], [1220, 1600], [1400, 1620], [1460, 2000]], false, 10), { wash: '#8a2a3a', washA: 1, w: 3, col: '#2a0810', key: 39515 }); shadeG(ch.path, 1150, 0, 1460, 0, '#2a0810', 0.5); for (let i = 0; i < 4; i++) ell(1200 + i * 60, 1700, 6, 6, { wash: '#c8a050', washA: 1, w: 1 });
  }
  PROPS.coupeP = t => { coupe(0, -150, 0.6, t || 0, { key: 39520 }); };
  WORLD.sweet = (t, u, cat) => {
    lay(14, () => { salon(t); });
    lay(4, () => { waltz(t); motes(24, [0, 300, 1100, 1300], '#fff0c8', t, 39530, { sp: 3, sz: 2.4, a: 0.45, wob: 14 }); haze('#3a1a14', 0.05); });
    lay(3, () => { gent(t); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#6a4428', washA: 1, w: 2, col: '#1e1008', key: 39535 }); for (let i = 0; i < 16; i++) pencil([[-800 + i * 180, 1500], [-860 + i * 200, 2000]], { w: 2, col: '#3a2010', a: 0.5, pass2: false });
      lightPool(520, 1560, 620, 130, 'rgba(255,226,170,1)', 0.38); rays(560, 300, 1.57, 0.5, 1300, 'rgba(255,230,170,1)', 0.1, 7, t); table(t); cat(); castShadow(820, 1660, 240, 120, 0.5, 0.25); });
    lay(0.7, () => { front(t); moodDark(600, 1000, 600, 1450, '#100406', 0.28); });
  };
  DIR.sweet = {
    outfit: 'vicA', light: { side: -1, rim: '#ffe0a8' }, grade: ['#ffd8b8', 0.05],
    act: () => [[S0.sweet, 'grin'], [EV.sw_g, 'surprised'], [EV.sw_sugar, 'shock'], [EV.sw_dry, 'sideeye'], [EV.sw_brit, 'smug']],
    pose: (t, u, b) => { const drop = t < EV.sw_g - 0.05, dk = drop ? Math.max(0, Math.sin((t - S0.sweet) * 8)) : 0, push2 = t > EV.sw_brit - 0.1;
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: drop ? [-0.3, -0.2] : push2 ? [-0.9, 0.3] : t > EV.sw_dry ? [-0.9, -0.1] : [-0.7, 0.4],
        hand: [130, -330], handF: drop ? [-40, -380 + dk * 30] : push2 ? [-200, -230] : [-120, -205], prop: 'coupeP', tailUp: t > EV.sw_brit }); },
    afterCat: (t, u, P) => { if (t < EV.sw_g - 0.05) { const ph = ((t - S0.sweet) * 8 / 6.28) % 1; sugarCube(P.x - 60 * P.s, P.y - (400 - ph * 160) * P.s, 0.5 * P.s, ph * 3, { key: 39540 }); } },
    hud: t => { infoPlate(t, EV.sw_g, EV.sw_dry - 0.15, { kind: 'num', title: 'САХАР НА ЛИТР', big: '140 г', sub: '≈ 28 кусочков', y: 540 });
      infoPlate(t, EV.sw_dry, S1.sweet - 0.05, { kind: 'swap', title: 'ШАМПАНСКОЕ', a: 'СЛАДКОЕ', b: 'БРЮТ ≤ 12 г', ia: (s, tt) => sugarCube(0, -6, 0.9, 0.1, { key: 39545 }), ib: (s, tt) => { sugarCube(0, -6, 0.5, 0.1, { key: 39546 }); }, tb: EV.sw_brit }); },
    cam: () => [[S0.sweet, 620, 1190, 0.29], [EV.sw_g, 600, 1200, 0.3], [EV.sw_dry, 590, 1190, 0.3], [S1.sweet, 600, 1180, 0.3]]
  };
  TRANS_IN.sweet = { a: 0.15, b: 0.55, runA: 1, fx(k, t, A, B) {          // лавина сахарных кубиков сыплется сверху, заваливает кадр и осыпается вниз — под ней салон
    drawBuf(k < 0.5 ? A : B, 1, 540, 960);
    scr(() => { for (let i = 0; i < 90; i++) { const r = rng(39560 + i), d = r() * 0.35, q = clamp((k - d) / 0.65), y = -200 + q * q * 2600 + r() * 300 - 300, x = r() * 1080;
      if (q <= 0 || y > 2100) continue; sugarCube(x, y, 1.6 + r() * 1.4, r() * 6 + q * 4, { key: 39600 + i }); }
      const c = Math.sin(k * Math.PI); ctx.fillStyle = `rgba(250,248,240,${0.2 * c})`; ctx.fillRect(0, 0, 1080, 1920); });
  } };
})();
