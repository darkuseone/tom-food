/* 031 — `today`: «Отправь тому, кто ест хот-дог в два укуса. С горчицей или с кетчупом?» + кнопка «Пиши блюдо — завернём следующее!»
   Наши дни, дощатый променад у моря: колесо обозрения, пляж с зонтами, чайки, современный киоск хот-догов с меню-табло, очередь. Друг рядом
   с Томом ест хот-дог в два укуса. Том — пляжный (beachA). По словам: «Отправь» — телефон друга с «отправить»; «два укуса» — ам! ам! — хот-дога
   нет, крошки; «горчицей» — жёлтая бутылка подпрыгивает; «кетчупом» — красная; «завернём» — Том заворачивает хот-дог в бумагу и подмигивает.
   Главный свет — тёплое вечернее солнце сбоку, второй — неон киоска. Переход В сцену: прошлая сцена загибается уголком, как бумажная
   обёртка хот-дога, и сворачивается по диагонали. */
(() => {
  EV.td_send = wtw('t1', 'Отправь');
  EV.td_two = wtw('t1', 'два');
  EV.td_bites = wtw('t1', 'укуса.');
  EV.td_must = wtw('t1', 'горчицей');
  EV.td_ketch = wtw('t1', 'кетчупом?');
  EV.td_write = wtw('x1', 'Пиши');
  EV.td_wrap = wtw('x1', 'завернём');
  SHAKES.push([EV.td_bites + 0.05, 0.12, 4]);
  KEYW.push('укуса.');
  const bites = t => t < EV.td_two ? 0 : t < EV.td_bites + 0.2 ? 1 : 2;

  function shore(t) {                                                     // дальний план: вечернее небо, море, колесо обозрения, пляж с зонтами, чайки
    vgrad(-700, 700, ['#4a6aa8', '#c88aa0', '#f8c890']); ell(1100, -200, 90, 90, { wash: '#ffe0a0', washA: 1, w: 1.4 }); glow(1100, -200, 260, 'rgba(255,210,140,1)', 0.3);
    const sea = rect(-700, 180, 2600, 380, { wash: '#3a5a8a', washA: 1, line: false, key: 32001 }); for (let i = 0; i < 10; i++) pencil([[1000 - 200 + i * 10, 200 + i * 30], [1200 - i * 10, 202 + i * 30 + Math.sin(t * 3 + i) * 3]], { w: 5, col: '#ffd8a0', a: 0.6 - i * 0.05, pass2: false });
    push(-60, 520, 1); const R = 380, sp = t * 0.2; pencil(ellPts(0, -R, R, R, 0, 0, 48), { w: 7, col: '#e8e0e8', pass2: false }); pencil(ellPts(0, -R, R * 0.7, R * 0.7, 0, 0, 40), { w: 3, col: '#e8e0e8', pass2: false }); for (let i = 0; i < 16; i++) { const a = sp + i * 0.393, x = Math.cos(a) * R, y = -R + Math.sin(a) * R; pencil([[0, -R], [x, y]], { w: 2, col: '#e8e0e8', pass2: false }); rect(x - 22, y, 44, 36, { wash: ['#e84a8a', '#f0c030', '#3ab0e8', '#e8502a'][i % 4], washA: 1, w: 1.4 }); ell(x, y, 5, 5, { wash: '#fff0b0', washA: 1, line: false }); } pencil([[-160, 0], [0, -R]], { w: 9, col: '#c8c0c8', pass2: false }); pencil([[160, 0], [0, -R]], { w: 9, col: '#c8c0c8', pass2: false }); txt('WONDER', 0, -R - 10, 34, { font: 'Osw', col: '#e84a8a' }); pop();
    const sand = rect(-700, 520, 2600, 300, { wash: '#e8cc98', washA: 1, w: 2, key: 32002 }); for (let i = 0; i < 6; i++) { const x = 300 + i * 220; pencil([[x, 640], [x, 520]], { w: 4, col: '#5a4a3a', pass2: false }); blob([[x - 90, 530], [x, 480], [x + 90, 530]], { wash: ['#e8402a', '#2a8ae8', '#f0c030'][i % 3], washA: 1, w: 2 }); }
    for (let i = 0; i < 4; i++) { const x = ((t * 80 + i * 300) % 1800) - 300, y = -100 + i * 40 + Math.sin(t * 3 + i) * 10; pencil(spline([[x - 20, y], [x - 8, y - 10], [x, y], [x + 8, y - 10], [x + 20, y]], false, 5), { w: 3, col: '#2a2a3a', pass2: false }); }
  }
  function boardwalk(t) {                                                 // средний план: перила променада, киоск с меню-табло, очередь, друг с хот-догом и телефоном
    const bw = rect(-700, 820, 2600, 700, { wash: '#a8845a', washA: 1, w: 2, col: '#5a3a1a', key: 32010 }); shadeG(bw.path, 0, 820, 0, 1500, '#5a3a1a', 0.4); for (let i = 0; i < 18; i++) pencil([[-700, 840 + i * 40], [1900, 842 + i * 40]], { w: 2, col: '#7a5a34', a: 0.7, pass2: false });
    pencil([[-700, 780], [1900, 780]], { w: 10, col: '#e8e0d0', pass2: false }); for (let i = 0; i < 20; i++) pencil([[-660 + i * 130, 780], [-660 + i * 130, 840]], { w: 6, col: '#e8e0d0', pass2: false });
    push(748, 1000, 0.8); const k = rect(-280, -480, 560, 480, { wash: '#2a8a5a', washA: 1, w: 3, col: '#0a3a1a', key: 32011 }); shadeG(k.path, 0, 0, 0, -480, '#0a3a1a', 0.3); rect(-235, -540, 470, 70, { wash: '#f8f4ec', washA: 1, w: 3 }); txt('HOT DOGS', 0, -488, 46, { font: 'Osw', col: '#c8201a' }); hudBox('вывеска HOT DOGS', -235, -540, 235, -470);
      rect(-250, -440, 500, 160, { wash: '#1a1a22', washA: 1, w: 2 }); for (let i = 0; i < 3; i++) { txt(['CLASSIC', 'CHILI', 'KRAUT'][i], -100, -400 + i * 46, 26, { font: 'Osw', col: '#ffd040' }); txt('$' + (5 + i), 160, -400 + i * 46, 26, { font: 'Osw', col: '#ffffff' }); } glow(0, -360, 200, 'rgba(255,210,90,1)', 0.18);
      rect(-250, -260, 500, 100, { wash: '#b8bcc4', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) sausage(-180 + i * 90, -230, 0.36, t, { rot: 1.57, len: 180, key: 32012 + i }); pop();
    for (let i = 0; i < 3; i++) human(560 + i * 110, 1120, 0.78, t, { body: ['#e8402a', '#3a6aa8', '#f0c030'][i], legs: '#2a2a3a', hair: ['#2a1a0a', '#c8a060', '#1a1a1a'][i], face: 'smile', armL: 'hold', armR: 'hold', seed: 32020 + i, hat: i === 1 ? 'cap' : undefined, hatCol: '#2a2a2a', flip: -1 });
  }
  function friend(t) {                                                    // друг слева крупно: хот-дог исчезает за два укуса, телефон на «Отправь»
    const b = bites(t), chew = t > EV.td_two && t < EV.td_must + 0.3;
    human(260, 1420, 1.05, t, { body: '#e8508a', legs: '#2a3a6a', hair: '#3a2410', face: chew ? 'grin' : t > EV.td_must ? 'smile' : 'calm', armL: 'hold', armR: 'up', seed: 32030 });
    const hx = 330, hy = 1420 - 300 * 1.05 + (chew ? Math.sin(t * 12) * 6 : 0); if (b < 2) { push(hx, hy, 1); hotDog(0, 0, 0.55, t, { must: true, ketch: true, len: b ? 150 : 260, bite: b, key: 32031 }); pop(); } else if (t < EV.td_must + 0.6) crumbs(hx, hy + 40, t, 0, 10, 32032);
    if (t > EV.td_two && t < EV.td_must) { const k = popK(t, b ? EV.td_bites : EV.td_two, 0.25); push(420, 980, k); blob([[-80, -36], [80, -36], [86, 26], [10, 30], [-14, 60], [-14, 30], [-80, 26]], { wash: '#f8f4ec', washA: 1, w: 2.4 }); txt(b ? 'АМ! АМ!' : 'АМ!', 0, 10, 34, { font: 'Osw', col: '#a8201a' }); hudBox('реплика АМ', -86, -36, 86, 60); pop(); }
    if (t > EV.td_send && t < EV.td_two - 0.1) { const k = popK(t, EV.td_send, 0.3); push(420, 900, k); rect(-56, -96, 112, 192, { wash: '#1a1a22', washA: 1, w: 3, col: '#0a0a0a' }); rect(-46, -84, 92, 166, { wash: '#2a7ae8', washA: 1, line: false }); pencil([[-22, 10], [22, -10], [-6, -30]], { w: 6, col: '#ffffff', pass2: false }); pencil([[22, -10], [0, 26]], { w: 6, col: '#ffffff', pass2: false }); hudBox('телефон', -56, -96, 56, 96); pop(); }
  }
  function table(t) {                                                     // стойка: бутылки горчицы и кетчупа прыгают на свои слова, салфетки, лимонад, бумага для обёртки
    const c = rect(-300, 1450, 1700, 600, { wash: '#e8e0d0', washA: 1, w: 3, col: '#5a5040', key: 32040 }); shadeG(c.path, 0, 1450, 0, 1800, '#8a7a60', 0.4); for (let i = 0; i < 16; i++) rect(-300 + i * 110, 1450, 55, 30, { wash: '#c8201a', washA: 0.7, line: false });
    for (const [x, col, e, key] of [[480, HD.must, EV.td_must, 32041], [600, HD.ketch, EV.td_ketch, 32042]]) { const j = t > e && t < e + 0.45 ? Math.sin((t - e) / 0.45 * Math.PI) * 50 : 0; mustardBottle(x, 1460 - j, 0.62, t, { col, key }); if (t > e) glow(x, 1360, 110, col === HD.must ? 'rgba(255,220,60,1)' : 'rgba(255,80,60,1)', 0.18 * popK(t, e, 0.3)); }
    push(1010, 1470, 1); rect(-40, -120, 80, 120, { wash: '#f8e870', washA: 0.85, w: 2 }); pencil([[10, -120], [30, -190]], { w: 6, col: '#e8402a', pass2: false }); ell(0, -60, 20, 10, { wash: '#ffffff', washA: 0.5, line: false }); pop();
    push(90, 1480, 1); rect(-70, -30, 140, 40, { wash: '#f8f8f4', washA: 1, w: 1.6 }); rect(-64, -50, 128, 22, { wash: '#f0f0ec', washA: 1, w: 1.2 }); pop();
  }
  WORLD.today = (t, u, cat) => {
    lay(18, () => { shore(t); haze('#f8c890', 0.06); });
    lay(3.4, () => { boardwalk(t); });
    lay(2, () => { friend(t); });
    lay(1, () => { lightPool(600, 1470, 720, 130, 'rgba(255,210,150,1)', 0.3); table(t); cat(); castShadow(780, 1460, 300, 140, -0.7, 0.28); });
    lay(0.65, () => { push(-170, 1940, 1.5); for (let i = 0; i < 7; i++) pencil(spline([[i * 20 - 60, 0], [i * 26 - 70, -180], [i * 34 - 90 + Math.sin(t * 2 + i) * 10, -300]], false, 6), { w: 5, col: '#8a9a4a', pass2: false }); pop();
      push(1260, 1960, 1.5); blob([[-140, 0], [-100, -60], [0, -80], [100, -60], [140, 0]], { wash: '#e8402a', washA: 1, w: 3 }); for (let i = 0; i < 4; i++) pencil([[-120 + i * 70, 0], [-90 + i * 60, -70]], { w: 10, col: '#f8f4ec', a: 0.8, pass2: false }); pop();
      motes(14, [0, 300, 1100, 1300], '#ffe0b0', t, 32050, { sp: 3, sz: 3, a: 0.35, wob: 5 }); moodDark(560, 1000, 560, 1500, '#1a0a10', 0.34); });
  };
  DIR.today = {
    outfit: 'beachA', light: { side: 1, rim: '#ffd0a0' }, grade: ['#ffa070', 0.05],
    act: () => [[S0.today, 'grin'], [EV.td_two, 'awe'], [EV.td_bites, 'laugh'], [EV.td_must, 'suspicious'], [EV.td_ketch, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 790, y: 1640, s: 1.15, flip: true, look: t > EV.td_two && t < EV.td_must ? [-0.9, -0.2] : t > EV.td_must ? [-0.5, 0.4] : [0.3, 0.2], hand: t > EV.td_must ? [150, -330] : [110, -260], handF: [-100, -230], prop: 'hotdogP' }),
    cam: () => [[S0.today, 600, 1100, 0.2], [EV.td_two, 540, 1100, 0.22], [EV.td_must, 620, 1120, 0.24], [S1.today, 650, 1140, 0.27]],
    hud: t => infoPlate(t, EV.td_must - 0.1, S1.today - 0.1, { kind: 'swap', title: 'ТВОЙ ВЫБОР?', a: 'ГОРЧИЦА', b: 'КЕТЧУП', ia: (s, tt) => INGR_C31.must(s, tt), ib: (s, tt) => INGR_C31.ketch(s, tt), tb: EV.td_ketch, y: 760 })
  };
  // переход: прошлая сцена загибается правым нижним уголком, как обёртка, и сворачивается по диагонали к левому верхнему краю
  TRANS_IN.today = { a: 0.3, b: 0.5, runA: 0.45, fx(k, t, A, B) {
    drawBuf(B, 1, 540, 960); const e = sm(k), c = 3000 * (1 - e), w = 200 * (1 - e) + 40;
    if (c > 0) scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(-10, -10); ctx.lineTo(c - w, -10); ctx.lineTo(-10, c - w); ctx.closePath(); ctx.clip(); drawBuf(A, 1, 540, 960); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.moveTo(c - w, -10); ctx.lineTo(c, -10); ctx.lineTo(-10, c); ctx.lineTo(-10, c - w); ctx.closePath(); ctx.fillStyle = '#f4ecd8'; ctx.fill(); ctx.strokeStyle = '#a89870'; ctx.lineWidth = 4; ctx.stroke();
      ctx.clip(); ctx.strokeStyle = 'rgba(200,32,26,0.55)'; ctx.lineWidth = 10; for (let i = 0; i < 4; i++) { const o = c - w * (i + 0.5) / 4; ctx.beginPath(); ctx.moveTo(o, -10); ctx.lineTo(-10, o); ctx.stroke(); } ctx.restore(); });
  } };
})();

(() => {                                                          // кнопка: тот же мир, Том заворачивает хот-дог в бумагу и подмигивает на «завернём»
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_wrap, 'wink']], hud: null, pose: (t, u, b) => Object.assign(DIR.today.pose(t, u, b), { look: [0.2, 0.1], hand: t > EV.td_wrap ? [180, -380] : [150, -330] }),
    afterCat: (t, u, P) => { if (t > EV.td_wrap) { const q = clamp((t - EV.td_wrap) / 0.5); push(P.x - 180 * P.s, P.y - 400 * P.s, P.s); poly([[-90 * q, -50], [90 * q, -50], [70 * q, 50], [-70 * q, 50]], { wash: '#f4ecd8', washA: 1, w: 2, col: '#a89870' }); for (let i = 0; i < 3; i++) pencil([[-60 * q, -30 + i * 30], [60 * q, -30 + i * 30]], { w: 5, col: '#c8201a', a: 0.6, pass2: false }); pop(); } },
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 30, L[3] + 0.04]]; } });   // продолжение кадра today без склейки; ПОДПИШИСЬ всплывает поверх
})();
