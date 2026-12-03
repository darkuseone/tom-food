/* 030 — `today`: «Отправь тому, кто ест майонез ложкой. С горчицей или с чесноком?» + кнопка «Пиши блюдо — взобьём следующее!»
   Наши дни, вечеринка на кухне-гостиной: гирлянда, окно с ночным городом, холодильник с магнитами, полки, друзья с тарелками. Перед Томом — стол:
   салатники, бутерброды, картошка фри, банка майонеза со снятой крышкой, две соусницы — жёлтая ГОРЧИЦА и белая с чесноком. По словам: «отправь» — над
   плечом друга вспыхивает телефон с стрелкой «отправить»; «ложкой» — друг слева зачерпывает майонез ложкой из банки (крупно, капля); «горчицей» — левая
   соусница подпрыгивает, жёлтая плашка; «чесноком» — правая, белая плашка; Том держит ложку майонеза. Главный свет — тёплый абажур над столом, второй —
   холодильник/окно (холодный). Переход В сцену: соус из бутылки-дозатора рисует жирную зигзаг-линию через кадр — новая сцена проступает внутри линии. */
(() => {
  EV.td_send = wtw('t1', 'Отправь');
  EV.td_spoon = wtw('t1', 'ложкой.');
  EV.td_must = wtw('t1', 'горчицей');
  EV.td_garl = wtw('t1', 'чесноком?');
  EV.td_write = wtw('x1', 'Пиши');
  EV.td_whip = wtw('x1', 'взобьём');
  SHAKES.push([EV.td_spoon + 0.05, 0.15, 5]);
  KEYW.push('ложкой.');

  function room(t) {                                                      // дальний план: стена-кирпич, окно с ночным городом, холодильник, полки
    vgrad(-700, 1200, ['#2a1e1a', '#4a3428', '#6a4a36']);
    for (let r = 0; r < 14; r++) for (let c = 0; c < 10; c++) { const x = -500 + c * 210 + (r % 2) * 105, y = -560 + r * 76; rect(x, y, 200, 68, { wash: (r + c) % 3 ? '#6a3a2a' : '#7a4430', washA: 0.85, w: 1, col: '#3a2018' }); }
    push(980, -60, 1); rect(-260, -340, 520, 520, { wash: '#0e1a2e', washA: 1, w: 6, col: '#2a2a2a' }); for (let i = 0; i < 9; i++) { const x = -240 + i * 56, h = 160 + (i * 73 % 200); rect(x, 180 - h, 46, h, { wash: '#1a2640', washA: 1, line: false }); for (let j = 0; j < 5; j++) if (hsh(i * 7 + j) > 0.4) rect(x + 8 + (j % 2) * 18, 190 - h + 20 + Math.floor(j / 2) * 30, 10, 14, { wash: '#ffd070', washA: 0.9, line: false }); }
      ell(160, -240, 30, 30, { wash: '#f8f0d0', washA: 1, w: 1 }); glow(160, -240, 90, 'rgba(240,240,210,1)', 0.18); pencil([[0, -340], [0, 180]], { w: 8, col: '#2a2a2a', pass2: false }); pencil([[-260, -80], [260, -80]], { w: 8, col: '#2a2a2a', pass2: false }); pop();
    push(80, 380, 1); rect(-170, -720, 340, 720, { wash: '#d8dce0', washA: 1, w: 3, col: '#5a5e62' }); pencil([[-170, -440], [170, -440]], { w: 3, col: '#5a5e62', pass2: false }); rect(120, -640, 14, 120, { wash: '#9aa0a8', washA: 1, w: 1 }); rect(120, -400, 14, 160, { wash: '#9aa0a8', washA: 1, w: 1 });
      ['#e8402a', '#2a8ae8', '#f0c030', '#3ab06a', '#e86ab0'].forEach((c, i) => { ell(-120 + i * 52, -580 + (i % 2) * 50, 18, 18, { wash: c, washA: 1, w: 1.2 }); }); rect(-90, -330, 110, 140, { wash: '#f8f4ec', washA: 1, w: 1.4 }); txt('МАЙО!', -35, -250, 26, { font: 'Osw', col: '#c8243a' }); pop();
    push(420, -200, 1); for (let s = 0; s < 2; s++) { rect(-200, s * 200, 400, 16, { wash: '#8a6040', washA: 1, w: 2 }); for (let i = 0; i < 6; i++) { const x = -180 + i * 64, h = 60 + (i * 31 % 70); if (i % 3 === 0) { rect(x, s * 200 - h, 44, h, { wash: ['#c8243a', '#f0c030', '#3a7a4a'][s + i % 2], washA: 1, w: 1.6 }); } else { ell(x + 22, s * 200 - 34, 22, 34, { wash: ['#f4ecd0', '#a8c8a8', '#e8c890'][i % 3], washA: 1, w: 1.6 }); } } } pop();
    pencil(spline([[-500, -440], [0, -380], [540, -420], [1100, -370], [1600, -440]], false, 14), { w: 2, col: '#1a1a1a', pass2: false }); for (let i = 0; i < 18; i++) { const x = -420 + i * 110, y = -410 + Math.sin(i * 0.9) * 26; const c = ['#ffd070', '#ff8a6a', '#8ae0ff', '#c8ff8a'][i % 4]; ell(x, y + 16, 10, 14, { wash: c, washA: 1, w: 1 }); glow(x, y + 16, 34, 'rgba(255,220,150,1)', 0.16 + 0.08 * Math.sin(t * 3 + i)); }
  }
  function guests(t) {                                                    // друзья: один с тарелкой, пара смеётся, девушка с телефоном
    human(190, 1040, 1, t, { body: '#3a6a9a', legs: '#2a2a3a', hair: '#2a1a0a', face: t > EV.td_send ? 'grin' : 'smile', armL: 'hold', armR: t > EV.td_send && t < EV.td_spoon ? 'up' : 'hold', prop: 'phone', seed: 30940 });
    human(680, 1010, 0.92, t, { body: '#c8603a', legs: '#3a3a4a', long: 1, hair: '#6a3010', face: t > EV.td_spoon ? 'shock' : 'smile', armL: 'hips', armR: 'hold', seed: 30941, flip: -1 });
    human(860, 1020, 0.92, t, { body: '#4a8a5a', legs: '#2a2a2a', hair: '#1a1a1a', face: t > EV.td_must ? 'laugh' : 'grin', armL: 'wave', armR: 'hold', seed: 30942, beard: 1, flip: -1 });
    if (t > EV.td_send && t < EV.td_must - 0.2) { const k = popK(t, EV.td_send, 0.35); push(560, 760, k); rect(-60, -100, 120, 200, { wash: '#1a1a22', washA: 1, w: 3, col: '#0a0a0a' }); rect(-50, -86, 100, 170, { wash: '#2a7ae8', washA: 1, line: false }); pencil([[-24, 10], [24, -10], [-6, -30]], { w: 6, col: '#ffffff', pass2: false }); pencil([[24, -10], [0, 26]], { w: 6, col: '#ffffff', pass2: false }); hudBox('телефон отправить', -60, -100, 60, 100); pop(); glow(560, 760, 160, 'rgba(120,180,255,1)', 0.2 * k); }
  }
  function spoonEater(t) {                                                // друг ест майонез ложкой из банки — крупно, слева
    const s = t > EV.td_spoon ? clamp((t - EV.td_spoon) / 0.5) : 0, yy = 1200 - Math.sin(s * Math.PI) * 140;
    human(330, 1400, 1.05, t, { body: '#e8c040', legs: '#2a2a3a', hair: '#3a2410', face: s > 0.3 && s < 0.95 ? 'grin' : 'smile', armL: 'hold', armR: 'up', seed: 30945 });
    push(390, yy - 40, 1, -0.4 + s * 0.8); rect(-6, 0, 12, 150, { wash: '#c8ccd2', washA: 1, w: 1.4 }); ell(0, 0, 26, 18, { wash: '#c8ccd2', washA: 1, w: 1.4 }); ell(0, -6, 26, 16, { wash: '#fbf3d6', washA: 1, w: 1.2, col: '#d8c890' }); ell(-8, -12, 8, 4, { wash: '#ffffff', washA: 0.9, line: false }); pop();
    if (s > 0 && s < 0.8) { const dy = s * 120; ell(390, yy - 20 + dy, 6, 9, { wash: '#fbf3d6', washA: 1 - s, w: 0.8 }); }
  }
  function table(t) {                                                     // стол: скатерть, тарелки, бутерброды, фри, банка майонеза, две соусницы
    const tb = rect(-300, 1360, 1700, 700, { wash: '#8a5a36', washA: 1, w: 3, col: '#2a1408', key: 30950 }); shadeG(tb.path, 0, 1360, 0, 1900, '#2a1408', 0.4);
    rect(-300, 1360, 1700, 70, { wash: '#f4ecd8', washA: 1, w: 2, col: '#a89870' }); for (let i = 0; i < 18; i++) rect(-300 + i * 100, 1360, 50, 70, { wash: '#c8343a', washA: 0.6, line: false });
    ell(560, 1470, 150, 40, { wash: '#f8f6f0', washA: 1, w: 2, col: '#9a9a90' }); for (let i = 0; i < 9; i++) { const a = i * 0.7; push(500 + Math.cos(a) * 60, 1450 + Math.sin(a) * 12, 1, a); rect(-6, -50, 12, 60, { wash: '#f0b84a', washA: 1, w: 1.2, col: '#8a5a18' }); pop(); }
    for (let i = 0; i < 3; i++) { push(-60 + i * 130, 1500, 1); ell(0, 10, 70, 18, { wash: '#f8f6f0', washA: 1, w: 1.6 }); rect(-50, -20, 100, 24, { wash: '#e8c890', washA: 1, w: 1.6, col: '#8a6a3a' }); blob([[-46, -20], [-30, -36], [30, -38], [46, -20]], { wash: '#d84a3a', washA: 1, w: 1 }); ell(0, -40, 40, 8, { wash: '#fbf3d6', washA: 1, line: false }); pop(); }
    push(420, 1420, 1); mayoJar(0, 0, 0.62, t, { key: 30951, lid: 'off', label: 'MAYO', level: 0.7 }); pop();
    [[700, '#e8b818', 'ГОРЧИЦА', EV.td_must], [960, '#f6f2e6', 'ЧЕСНОК', EV.td_garl]].forEach(([x, c, n, e], i) => {
      const k = t > e ? popK(t, e, 0.35) : 0, jump = t > e && t < e + 0.4 ? Math.sin((t - e) / 0.4 * Math.PI) * 30 : 0;
      push(x, 1440 - jump, 1); ell(0, 0, 70, 22, { wash: '#f8f6f0', washA: 1, w: 2 }); blob([[-66, 0], [-60, 50], [60, 50], [66, 0]], { wash: '#f8f6f0', washA: 1, w: 2 }); ell(0, 0, 58, 16, { wash: c, washA: 1, line: false }); ell(-16, -4, 14, 5, { wash: '#ffffff', washA: 0.8, line: false });
        if (i) for (let j = 0; j < 4; j++) ell(-30 + j * 18, 2, 4, 3, { wash: '#8aa850', washA: 0.8, line: false }); else for (let j = 0; j < 3; j++) ell(-20 + j * 20, 2, 3, 3, { wash: '#8a6a18', washA: 0.8, line: false }); pop();
      if (k > 0) glow(x, 1440, 120, i ? 'rgba(255,255,240,1)' : 'rgba(255,220,80,1)', 0.25 * k);
    });
    i0(t);
  }
  function i0(t) { for (let i = 0; i < 4; i++) { push(-180 + i * 30, 1640 - i * 6, 1); ell(0, 0, 50, 14, { wash: '#2a7a4a', washA: 0.85, w: 1 }); pop(); } ell(1180, 1600, 60, 60, { wash: '#c8243a', washA: 1, w: 2 }); ell(1160, 1580, 16, 10, { wash: '#ffffff', washA: 0.5, line: false }); }
  WORLD.today = (t, u, cat) => {
    lay(20, () => { room(t); haze('#ffb070', 0.05); });
    lay(4, () => { guests(t); });
    lay(2.2, () => { spoonEater(t); });
    lay(1.3, () => { table(t); lightPool(620, 1440, 760, 150, 'rgba(255,200,130,1)', 0.34); });
    lay(1, () => { cat(); castShadow(790, 1640, 220, 18, 0.5, 0.22); });
    lay(0.65, () => { push(560, -380, 1.2); pencil([[0, -400], [0, 0]], { w: 4, col: '#1a1a1a', pass2: false }); blob([[-150, 120], [-60, 0], [60, 0], [150, 120]], { wash: '#2a4a3a', washA: 1, w: 3 }); ell(0, 124, 60, 16, { wash: '#ffe8a8', washA: 1, w: 1 }); glow(0, 150, 260, 'rgba(255,210,140,1)', 0.3); shaft(0, 140, 440, 1300, 0, 'rgba(255,210,140,1)', 0.08); pop();
      push(-200, 1940, 1.4); for (let i = 0; i < 3; i++) { rect(i * 90 - 60, -240, 70, 240, { wash: ['#3a8a4a', '#c8243a', '#e8c040'][i], washA: 0.9, w: 2 }); ell(i * 90 - 25, -244, 35, 10, { wash: '#f8f4ec', washA: 1, w: 1 }); } pop();
      motes(14, [0, 200, 1080, 1500], '#ffe0a0', t, 30960, { sp: 4, sz: 3, a: 0.35, wob: 6 }); moodDark(560, 1100, 560, 1500, '#100804', 0.36); });
  };
  DIR.today = {
    outfit: 'homeA', light: { side: -1, rim: '#ffd0a0' }, grade: ['#ffa060', 0.06],
    act: () => [[S0.today, 'grin'], [EV.td_spoon, 'laugh'], [EV.td_must, 'suspicious'], [EV.td_garl, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 790, y: 1640, s: 1.15, flip: true, look: t > EV.td_spoon && t < EV.td_must ? [-0.9, 0] : [0.3, 0.2], hand: t > EV.td_must ? [150, -330] : [110, -260], handF: [-100, -230], prop: 'spoonMayoP' }),
    cam: () => [[S0.today, 600, 1100, 0.2], [EV.td_spoon, 560, 1100, 0.22], [EV.td_must, 620, 1120, 0.24], [S1.today, 650, 1140, 0.27]],
    hud: t => infoPlate(t, EV.td_must - 0.1, S1.today - 0.1, { kind: 'swap', title: 'ТВОЙ ВЫБОР?', a: 'ГОРЧИЦА', b: 'ЧЕСНОК', ia: (s, tt) => INGR_C30.mustard(s, tt), ib: (s, tt) => INGR_C30.garlic(s, tt), tb: EV.td_garl, y: 760 })
  };
  // переход: бутылка-дозатор рисует жирную зигзаг-линию соуса через кадр — новая сцена проступает внутри линии, линия расплывается
  TRANS_IN.today = { a: 0.3, b: 0.5, runA: 0.45, fx(k, t, A, B) {
    drawBuf(A, 1, 540, 960); const e = sm(k), P = [[-80, 300], [1160, 520], [-80, 820], [1160, 1120], [-80, 1420], [1160, 1720]], n = Math.min(P.length, Math.floor(e * P.length * 1.3) + 1), w = 120 + e * e * 2200;
    scr(() => { ctx.save(); ctx.beginPath(); for (let i = 0; i < n - 1; i++) { const a = P[i], b = P[i + 1], d = i === n - 2 ? clamp(e * P.length * 1.3 - (n - 2)) : 1; const bx = a[0] + (b[0] - a[0]) * d, by = a[1] + (b[1] - a[1]) * d; ctx.moveTo(a[0], a[1] - w / 2); ctx.lineTo(bx, by - w / 2); ctx.lineTo(bx, by + w / 2); ctx.lineTo(a[0], a[1] + w / 2); ctx.closePath(); } ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      if (e < 0.85) { const i = Math.min(n - 1, P.length - 1), a = P[Math.max(0, i - 1)], b = P[i], d = clamp(e * P.length * 1.3 - (n - 2)), bx = a[0] + (b[0] - a[0]) * d, by = a[1] + (b[1] - a[1]) * d; ctx.save(); ctx.translate(bx, by - 160); ctx.rotate(0.3); ctx.fillStyle = '#f4ecd0'; ctx.strokeStyle = '#2b2622'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-50, -200, 100, 200, 26); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c8243a'; ctx.fillRect(-50, -130, 100, 50); ctx.fillStyle = '#f4ecd0'; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(0, 70); ctx.lineTo(20, 0); ctx.fill(); ctx.stroke(); ctx.restore(); } });
  } };
})();

(() => {                                                          // кнопка: тот же мир, Том в камеру, подмигивает на «взобьём»
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_whip, 'wink']], hud: null, pose: (t, u, b) => Object.assign(DIR.today.pose(t, u, b), { look: [0.2, 0.1], hand: t > EV.td_whip ? [180, -380] : [150, -330] }), cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 30, L[3] + 0.04]]; } });   // продолжение кадра today без склейки; ПОДПИШИСЬ всплывает поверх
})();
