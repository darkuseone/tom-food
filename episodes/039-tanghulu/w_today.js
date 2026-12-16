/* ВЫПУСК 039 — `today` (+ `button`): «Через полгода мода сдулась: закрытий больше, чем открытий.» /
   «Команда боярышника или клубники? Пиши — и подпишись, хрустнем ещё!»
   Сеул в сумерках, та же лавка Тома, что в хуке (петля), — снаружи. По словам: «полгода» — зажигается фонарь, ветер гонит стаканчики;
   «сдулась» — надувная шпажка на крыше лавки с шипением оседает и складывается; «закрытий» — через дорогу одна за другой опускаются ставни,
   вешаются таблички «ЗАКРЫТО» (на «открытий» одна ставня всё же поднимается). Кнопка: Том с двумя шпажками — боярышник в одной лапе, клубника в другой,
   поднимает по очереди на «боярышника» / «клубники», подмигивает на «подпишись», хрустит на «хрустнем» (петля в первый кадр).
   Свет: один — уличный фонарь справа сверху (лучи, лужа света, тень Тома влево). Переход В сцену: кадр рассыпается на горизонтальные планки-ставни,
   каждая переворачивается и открывает сумерки (сверху вниз). Плашки: «к маю 2024: закрылось 118 / открылось 71» → «КОМАНДА?» (не пересекаются по времени). */
(() => {
  EV.td_half = wtw('s10', 'полгода');
  EV.td_pop = wtw('s10', 'сдулась:');
  EV.td_close = wtw('s10', 'закрытий');
  EV.td_more = wtw('s10', 'больше,');
  EV.td_open = wtw('s10', 'открытий.');
  EV.bt_team = wtw('x1', 'Команда');
  EV.bt_haw = wtw('x1', 'боярышника');
  EV.bt_str = wtw('x1', 'клубники?');
  EV.bt_write = wtw('x1', 'Пиши');
  EV.bt_sub = wtw('x1', 'подпишись,');
  EV.bt_crunch = wtw('x1', 'хрустнем');
  SHAKES.push([EV.td_pop + 0.6, 0.1, 3], [EV.bt_crunch + 0.15, 0.1, 3]);
  KEYW.push('сдулась:', 'больше,');

  const deflK = t => sm(clamp((t - EV.td_pop + 0.05) / 0.9)), lampK = t => sm(clamp((t - EV.td_half) / 0.5));
  const SH = [[151, 0.2], [264, 0], [377, 9], [490, 0.35], [603, 0.6], [716, 0.8]];   // ставни через дорогу: [x, задержка]; № 2 (x 377) — открывается на «открытий»
  const shutK = (i, t) => { const [, dl] = SH[i]; if (i === 2) return 1 - sm(clamp((t - EV.td_open) / 0.6)); return sm(clamp((t - EV.td_close - dl * 0.7) / 0.5)); };
  function sky(t) {                                                       // сумеречное небо: оранжевое → фиолетовое, силуэты высоток, первые окна
    vgrad(-800, 2000, ['#2a1a4a', '#6a2a5a', '#d8604a', '#f0a050']);
    ell(240, 980, 120, 120, { wash: '#ffd890', washA: 0.6, line: false }); glow(240, 980, 260, 'rgba(255,180,100,1)', 0.3);
    const r = rng(40200); for (let i = 0; i < 14; i++) { const x = -300 + i * 120, h = 300 + r() * 420; rect(x, 1180 - h, 104, h + 300, { wash: lerpC('#2a1a3a', '#4a2a4a', r()), washA: 1, w: 1.4, col: '#120a1a', key: 40202 + i }); windows(x + 8, 1190 - h, 88, h - 40, 4, Math.floor(h / 46), 40220 + i, 0.3, '#ffd890', '#2a1a3a', 0.7); }
    for (let i = 0; i < 5; i++) { const x = ((i * 300 + t * 20) % 1600) - 200; ell(x, 380 + i * 40, 160, 26, { wash: '#f0a0a0', washA: 0.25, line: false }); }   // облака
  }
  function across(t) {                                                    // через дорогу: ряд лавок, ставни опускаются, таблички «ЗАКРЫТО»
    for (let i = 0; i < SH.length; i++) { const [x] = SH[i], w = 108, h = 380, k = shutK(i, t), c = ['#ff4a9a', '#40d8ff', '#ffb040', '#c060ff', '#7aff9a', '#ff7a40'][i];
      rect(x - w / 2, 1500 - h, w, h, { wash: ['#e8d8c8', '#d8e0e8', '#e8dcd0'][i % 3], washA: 1, w: 2, col: '#1a1a24', key: 40240 + i * 5 });
      rect(x - w / 2 - 6, 1500 - h - 26, w + 12, 40, { wash: c, washA: 0.9 * (1 - k * 0.6), w: 1.6, col: '#1a1a24' });
      for (let b = 0; b < 2; b++) ell(x - 26 + b * 52, 1500 - h - 6, 9, 9, { wash: '#ffffff', washA: 0.7 * (1 - k), line: false });
      rect(x - w / 2 + 14, 1500 - h + 40, w - 28, h - 60, { wash: '#ffe0a0', washA: 1, w: 1.6, col: '#1a1a24' });   // витрина (свет внутри)
      for (let j = 0; j < 2; j++) tangSkewer(x - 22 + j * 44, 1500 - 70, 0.5, t, { kind: ['haw', 'straw', 'grape', 'mix'][(i + j) % 4], n: 3, key: 40250 + i * 9 + j });
      const sh = (h - 30) * k; if (sh > 2) { rect(x - w / 2 + 8, 1500 - h + 30, w - 16, sh, { wash: '#8a8e96', washA: 1, w: 2, col: '#2a2e36', key: 40270 + i }); for (let s = 0; s < sh / 16; s++) pencil([[x - w / 2 + 10, 1500 - h + 30 + s * 16], [x + w / 2 - 10, 1500 - h + 30 + s * 16]], { w: 1.6, col: '#5a5e66', pass2: false }); }
      if (k > 0.95 && (i === 1 || i === 3)) { const sw = Math.sin(t * 2 + i) * 0.05; push(x + (i === 1 ? 16 : 0), 1500 - h + 240, 1, sw); pencil([[-34, -44], [0, -70], [34, -44]], { w: 2, col: '#2a2a2a', pass2: false }); rect(-50, -44, 100, 44, { wash: '#f4f0e8', washA: 1, w: 2, col: '#2a2a2a' }); txt('ЗАКРЫТО', 0, -15, fitSize('ЗАКРЫТО', 26, 'Osw', 88), { font: 'Osw', col: '#c8241e', align: 'center' }); hudBox('td_closed' + i, -50, -44, 50, 0); pop(); } }
    rect(-400, 1500, 2000, 40, { wash: '#4a4a56', washA: 1, w: 1.6, col: '#1a1a24' });
    for (let i = 0; i < 4; i++) { const ph = (t * 0.3 + i / 4) % 1, x = -300 + ph * 1800; pencil([[x, 1560], [x + 90, 1560]], { w: 10, col: '#3a3a4a', pass2: false }); ell(x + 10, 1572, 10, 10, { wash: '#1a1a1a', washA: 1, line: false }); }   // машины по дороге
  }
  function myShop(t) {                                                    // лавка Тома за его спиной: светлая витрина, маркиза, надувная шпажка на крыше сдувается
    const k = deflK(t);
    rect(610, 1080, 700, 560, { wash: '#f4e6d8', washA: 1, w: 2.4, col: '#1a1a24', key: 40300 });
    for (let s = 0; s < 8; s++) poly([[590 + s * 88, 1080], [678 + s * 88, 1080], [678 + s * 88, 1140], [590 + s * 88, 1140]], { wash: s % 2 ? '#b8243a' : '#ffffff', washA: 1, w: 1.2, col: '#1a1a24' });
    rect(640, 1170, 380, 300, { wash: '#ffe6b0', washA: 1, w: 2, col: '#1a1a24', key: 40302 }); for (let r = 0; r < 2; r++) for (let j = 0; j < 6; j++) tangSkewer(672 + j * 58, 1300 + r * 140, 0.6, t, { kind: ['haw', 'straw', 'grape', 'mix'][(j + r) % 4], n: 3, key: 40310 + j + r * 9 });
    rect(1060, 1180, 160, 300, { wash: '#6a3a2a', washA: 1, w: 2, col: '#1a0a04' }); ell(1200, 1340, 6, 6, { wash: '#e8c860', washA: 1, line: false });   // дверь
    push(760, 1080, 1); const bend = k * 1.25, sq = 1 - k * 0.55;   // надувная шпажка: сдувается — ягоды сплющиваются, палочка ломается вбок
    rect(-60, -24, 120, 24, { wash: '#5a5a66', washA: 1, w: 1.6, col: '#1a1a24' });
    let px = 0, py = -24; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + bend * (i / 4) * (i / 4), L = 80 * (1 - k * 0.2), nx = px + Math.cos(a) * L, ny = py + Math.sin(a) * L; pencil([[px, py], [nx, ny]], { w: 14 * sq + 4, col: CTH.stick, pass2: false });
      ell(nx, ny, 54 * (1 - k * 0.3), 50 * sq, { wash: CTH.haw, washA: 1, w: 2.4, col: CTH.hawD, rot: a + Math.PI / 2, key: 40330 + i }); if (k < 0.7) ell(nx - 16, ny - 18 * sq, 16, 10 * sq, { wash: '#ffffff', washA: 0.6 * (1 - k), line: false }); if (k > 0.3) pencil([[nx - 30, ny - 4], [nx + 30, ny + 6]], { w: 2, col: CTH.hawD, a: k, pass2: false });   // складки
      px = nx; py = ny; }
    if (k > 0 && k < 1) for (let i = 0; i < 6; i++) { const ph = ((t - EV.td_pop) * 1.5 + i / 6) % 1; pencil([[-30 + ph * 60 - 80, -60 - ph * 30], [-46 + ph * 60 - 80, -66 - ph * 30]], { w: 3, col: '#ffffff', a: 0.7 * (1 - ph), pass2: false }); }   // «пшшш»
    pop();
  }
  function walk(t) {                                                      // тротуар, урна с выброшенными палочками, штендер, летящие стаканчики
    rect(-400, 1640, 2000, 600, { wash: '#5a5a66', washA: 1, w: 2, col: '#1a1a24', key: 40350 }); for (let i = 0; i < 16; i++) pencil([[-400 + i * 130, 1640], [-480 + i * 160, 2200]], { w: 1.2, col: '#3a3a46', a: 0.7, pass2: false });
    push(150, 1660, 1); const b = rect(-50, -150, 100, 150, { wash: '#3a5a4a', washA: 1, w: 2, col: '#0a1a10', key: 40352 }); shadeG(b.path, -50, 0, 50, 0, '#0a1a10', 0.4); ell(0, -150, 52, 12, { wash: '#2a3a2a', washA: 1, w: 1.6, col: '#0a1a10' });
    for (let i = 0; i < 14; i++) pencil([[-34 + i * 5, -150], [-40 + i * 6, -210 - (i % 3) * 14]], { w: 2.4, col: i % 2 ? CTH.stick : CTH.stickD, pass2: false }); ell(20, -200, 14, 10, { wash: '#e8e8e0', washA: 1, w: 1.4, col: '#5a5a5a' }); pop();   // урна с палочками
    for (let i = 0; i < 3; i++) { const u = ((t - S0.today) * 0.35 + i * 0.37) % 1, x = -100 + u * 1300, y = 1700 + Math.sin(u * 9 + i) * 40 - Math.abs(Math.sin(u * 14)) * 50; push(x, y, 1, u * 9); blob([[-14, -18], [14, -18], [10, 18], [-10, 18]], { wash: '#f4f0e8', washA: 1, w: 1.4, col: '#5a5a5a', key: 40360 + i }); pencil([[-12, -6], [12, -6]], { w: 3, col: '#b8243a', pass2: false }); pop(); }   // стаканчики по ветру
  }
  function light(t) {
    const lk = lampK(t) * (0.85 + 0.15 * (Math.sin(t * 23) > 0.6 ? 0.4 : 1));
    push(1000, 1640, 1); pencil([[0, 0], [0, -900], [-90, -940]], { w: 10, col: '#2a2a32', pass2: false }); ell(-100, -930, 34, 16, { wash: lerpC('#5a5a5a', '#fff6c8', lk), washA: 1, w: 2, col: '#1a1a1a' }); pop();
    glow(900, 716, 120, 'rgba(255,240,190,1)', 0.45 * lk); rays(900, 720, Math.PI / 2 + 0.5, 0.34, 1100, 'rgba(255,236,190,1)', 0.14 * lk, 5, t);
    lightPool(820, 1670, 380, 70, 'rgba(255,230,180,1)', 0.32 * lk + 0.08); castShadow(700, 1660, 220, 260, -0.7, 0.3);
    moodDark(540, 1100, 560, 1450, '#0a0614', 0.5);
  }
  function front(t) {                                                     // передний план: размытый край штендера слева и листья/флаеры
    ctx.globalAlpha = 0.92; push(-20, 2000, 1.4, 0.05); poly([[-100, 0], [-40, -420], [60, -420], [120, 0]], { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); rect(-30, -380, 80, 120, { wash: '#f4e6c8', washA: 1, line: false }); tangSkewer(10, -270, 0.36, t, { kind: 'haw', n: 3, key: 40370 }); pop();
    for (let i = 0; i < 5; i++) { const u = ((t * 0.25 + i * 0.21) % 1), x = 1200 - u * 1400, y = 1500 + i * 90 + Math.sin(u * 12 + i) * 60; push(x, y, 1.4, u * 10 + i); ell(0, 0, 18, 9, { wash: ['#d8a040', '#c86a2a', '#e8c060'][i % 3], washA: 0.85, w: 1.2, col: '#5a3a14' }); pop(); }
    ctx.globalAlpha = 1;
  }

  WORLD.today = (t, u, cat) => {
    lay(20, () => sky(t));
    lay(5, () => { across(t); haze('#d8805a', 0.1); });
    lay(2.4, () => myShop(t));
    lay(1, () => { walk(t); light(t); cat(); });
    lay(0.7, () => front(t));
  };
  DIR.today = {
    outfit: 'shopT', light: { side: 1, rim: '#ffe0a0' }, grade: ['#ff8060', 0.07],
    act: () => [[S0.today, 'talk'], [EV.td_pop, 'sideeye'], [EV.td_close, 'annoyed'], [EV.td_open, 'smug']],
    pose: (t, u, b) => { const up = t > EV.td_pop - 0.2 && t < EV.td_close, shrug = t > EV.td_more - 0.1;
      return Object.assign(b, { x: 770, y: 1660, s: 1.15, flip: true, prop: 'tangP', propAng: -0.2, look: up ? [-0.4, -0.9] : shrug ? [-0.1, 0.1] : [0.6, -0.1],
        hand: shrug ? [150, -270] : [130, -300], handF: shrug ? [-150, -262] : up ? [-40, -330] : [-112, -212], tilt: shrug ? 0.05 : 0 }); },
    hud: t => { infoPlate(t, EV.td_close - 0.1, S1.today - 0.35, { kind: 'list', title: 'К МАЮ 2024 В КОРЕЕ', rows: [['закрылось', '118 лавок', '#c8241e'], ['открылось', '71', '#4a9a4a']], y: 520 }); },
    cam: () => [[S0.today, 600, 1205, 0.26], [EV.td_close, 605, 1210, 0.27], [S1.today, 610, 1215, 0.28]]
  };
  TRANS_IN.today = { a: 0.1, b: 0.65, runA: 1, fx(k, t, A, B) {          // планки-ставни: каждая полоса переворачивается (A → ребро → B), сверху вниз
    const N = 12, H = 1920 / N;
    for (let i = 0; i < N; i++) { const kk = clamp(k * 1.6 - i / N * 0.6), sc = Math.abs(Math.cos(kk * Math.PI)), src = kk < 0.5 ? A : B, y0 = i * H;
      scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(0, y0, 1080, H); ctx.clip(); ctx.translate(0, y0 + H / 2); ctx.scale(1, Math.max(0.02, sc)); ctx.translate(0, -(y0 + H / 2)); ctx.drawImage(src, 0, 0); ctx.restore();
        if (sc < 0.98) { ctx.save(); ctx.fillStyle = `rgba(40,40,52,${0.6 * (1 - sc)})`; ctx.fillRect(0, y0 + H / 2 - H * sc / 2, 1080, H * sc); ctx.restore(); } }); }
  } };
})();

(() => {                                                          // кнопка: тот же кадр, Том в камеру с двумя шпажками; ПОДПИШИСЬ всплывает поверх последнего вопроса
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, {
    act: () => [[S0.button, 'grin'], [EV.bt_haw, 'proud'], [EV.bt_str, 'grin'], [EV.bt_write, 'talk'], [EV.bt_sub, 'wink'], [EV.bt_crunch + 0.2, 'laugh']],
    pose: (t, u, b) => { const hu = t > EV.bt_haw - 0.15 && t < EV.bt_str - 0.1, su = t > EV.bt_str - 0.15 && t < EV.bt_write, bite = t > EV.bt_crunch - 0.1 && t < EV.bt_crunch + 0.6;
      return Object.assign(b, { x: 770, y: 1660, s: 1.15, flip: true, prop: t > EV.bt_crunch + 0.05 ? 'tangBiteP' : 'tangP', propAng: bite ? -0.5 : -0.15, look: [0, 0],
        hand: bite ? [40, -330] : hu ? [118, -392] : [130, -300], handF: su ? [-118, -392] : [-128, -300] }); },
    afterCat: (t, u, P) => { const fx = P.x - P.handF[0] * P.s, fy = P.y + P.handF[1] * P.s; tangSkewer(fx, fy + 10, 0.55, t, { kind: 'straw', n: 4, rot: 0.15, key: 40390 }); },   // клубника во второй лапе
    hud: t => { infoPlate(t, EV.bt_team, DUR - 2.5, { kind: 'list', title: 'ТВОЯ КОМАНДА?', rows: [['боярышник', 'пиши «Б»', CTH.haw], ['клубника', 'пиши «К»', CTH.straw]], y: 520 }); },
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 20, L[3] + 0.03]]; } });
})();
