/* 035 — `today` (+ `button`): «Фисташки за год подорожали на треть, а суд в Кёльне запретил «дубайский» шоколад из Турции.» → «Вердикт Тома: хрустит! Отправь тому, кто верит этикеткам.
   «Дубай» — рецепт или адрес?» → «Пиши блюдо — расколем следующее!»
   Один непрерывный кадр из трёх «станций», которые по словам сдвигаются влево, как панели: (1) базар — прилавок с горой фисташек, торговец, меловая доска с двумя столбиками «год назад / сейчас», арка-навес;
   (2) зал суда — скамья судьи, судья в мантии, молоток, окно с силуэтом Кёльнского собора, весы Фемиды, на столе плитка с биркой «сделано в Турции»; (3) студия Тома — стол, тарелка, неоновая подсветка, Том с половинкой плитки.
   «Фисташки» — гора вырастает; «подорожали» — столбик «сейчас» вырастает на треть, стрелка вверх; «суд в Кёльне» — собор подсвечивается; «запретил» — удар молотка, штамп ЗАПРЕТ, встряска; «из Турции» — бирка на плитке
   переворачивается; «Вердикт Тома» — Том поднимает половинку; «хрустит!» — укус: крошки, штамп ХРУСТИТ; «Отправь» — бумажный самолётик улетает; «этикеткам» — на плитке золотая бирка «ДУБАЙ» с вопросом;
   «рецепт или адрес?» — две кнопки А/Б. Кнопка: тот же кадр до конца без склейки, ПОДПИШИСЬ всплывает поверх (WORLD.button = today). Главный свет в каждой станции свой (лампа/окно/неон).
   Переход В сцену: диагональ дыма-пара — тёплая волна пара по диагонали сметает прошлую сцену, на фронте — искры. */
(() => {
  EV.td_pist = wtw('s8', 'Фисташки');
  EV.td_up = wtw('s8', 'подорожали');
  EV.td_court = wtw('s8', 'суд');
  EV.td_koln = wtw('s8', 'Кёльне');
  EV.td_ban = EV.td_koln + 0.5;
  EV.td_tr = wtw('s8', 'шоколад') + 0.1;
  EV.td_verdict = wtw('t1', 'Вердикт');
  EV.td_crunch = EV.td_verdict + 1.05;
  EV.td_send = wtw('t1', 'Отправь');
  EV.td_label = wtw('t1', 'этикеткам.') + 0.35;
  EV.td_dubai = wtw('t1', '«Дубай»');
  EV.td_ab = wtw('t1', 'адрес?');
  EV.td_x = wtw('x1', 'Пиши');
  SHAKES.push([EV.td_ban, 0.3, 11], [EV.td_crunch, 0.22, 8]);
  KEYW.push('треть,', 'запретил', 'хрустит!', 'адрес?');
  const P1 = 44.15, P2 = 47.35;
  const phase = t => sm(clamp((t - P1) / 0.55)) + sm(clamp((t - P2) / 0.55));
  const bite = t => t > EV.td_crunch;
  const upk = t => sm(clamp((t - EV.td_up) / 0.7));
  const ban = t => sm(clamp((t - EV.td_ban) / 0.25));

  function pvg(y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); ctx.save(); ctx.fillStyle = g; ctx.fillRect(-60, y0, 1200, y1 - y0); ctx.restore(); }
  function market(t) {                                                     // станция 1: базар
    pvg(-300, 1900, ['#e8a860', '#f0c888', '#c88a50']);
    for (let i = 0; i < 9; i++) { rect(-60 + i * 120, 640, 120, 200, { wash: i % 2 ? '#e8e0d0' : '#c8342a', washA: 1, w: 2.2, col: '#3a1a08', key: 35900 + i }); poly([[-60 + i * 120, 840], [60 + i * 120, 840], [30 + i * 120, 880], [-30 + i * 120, 880]], { wash: i % 2 ? '#e8e0d0' : '#c8342a', washA: 1, w: 1.6, col: '#3a1a08' }); }
    rect(-80, 600, 1240, 40, { wash: '#5a3a1c', washA: 1, w: 3, col: '#1a0a04', key: 35910 });
    for (let i = 0; i < 7; i++) { const q = rng(35920 + i); push(40 + i * 160, 1000 + (i % 2) * 30, 1); blob([[-46, 0], [-52, -70], [-26, -110], [26, -110], [52, -70], [46, 0]], { wash: ['#c8a468', '#b89458', '#d8b478'][i % 3], washA: 1, w: 2.2, col: '#3a2410', key: 35930 + i }); pencil([[-30, -90], [30, -90]], { w: 3, col: '#5a3a18', pass2: false }); txt(['ИЗЮМ', 'ОРЕХИ', 'ФИНИКИ', 'КЕШЬЮ', 'МИНДАЛЬ', 'ЧАЙ', 'ПЕРЕЦ'][i], 0, -50, 16, { font: 'Osw', col: '#3a2410', align: 'center' }); pop(); }
    for (let i = 0; i < 8; i++) { push(20 + i * 150, 580, 1); pencil([[0, 0], [0, 50 + (i % 3) * 20]], { w: 2, col: '#2a1a10', pass2: false }); ell(0, 70 + (i % 3) * 20, 14, 14, { wash: ['#ffd86a', '#ff8a5a', '#ffe8a0'][i % 3], washA: 1, w: 1.6, col: '#6a3a10' }); glow(0, 70 + (i % 3) * 20, 70, 'rgba(255,220,130,1)', 0.25); pop(); }
  }
  function marketMid(t) {                                                  // прилавок, гора фисташек, торговец, меловая доска
    const gr = sm(clamp((t - EV.td_pist) / 0.8)), up = upk(t);
    rect(-100, 1330, 1000, 70, { wash: '#7a4a22', washA: 1, w: 3, col: '#1a0a04', key: 35950 }); rect(-100, 1330, 1000, 14, { wash: '#b87a3a', washA: 1, line: false });
    human(420, 1330, 0.95, t, { body: '#e8dcc0', bodyD: '#8a7a58', legs: '#4a3a2a', hair: '#1a1a1a', beard: 'short', face: t > EV.td_up ? 'shock' : 'smile', armL: 'hold', armR: t > EV.td_up ? 'up' : 'point', hat: 'scarf', hatCol: '#a82a2a', seed: 35960 });
    const rows = 6; for (let r = 0; r < rows; r++) for (let c = 0; c < rows - r; c++) { if ((r + 1) / rows > gr + 0.0001 && r > 0) continue; const x = 90 + c * 62 + r * 31, y = 1320 - r * 36; pistaNut(x, y, 0.62, ((r * 7 + c * 3) % 9) * 0.35 - 1.4, { key: 36000 + r * 10 + c, open: ((r + c) % 3) * 0.25 }); }
    ell(560, 1326, 34, 8, { wash: '#000000', washA: 0.2, line: false }); push(180, 1330, 1); rect(-60, -50, 120, 50, { wash: '#b8bcc4', washA: 1, w: 2.4, col: '#3a3e46', key: 35970 }); ell(0, -50, 62, 10, { wash: '#8a8e96', washA: 1, w: 1.8 }); pop();
    push(780, 1010, 1, -0.03); rect(-190, -170, 380, 330, { wash: '#6a4a24', washA: 1, w: 3, col: '#1a0a04', key: 35980 }); const bd = rect(-174, -154, 348, 298, { wash: '#2a4a3a', washA: 1, w: 2, col: '#1a2a20', key: 35981 }); shadeG(bd.path, 0, -154, 0, 144, '#0a1a10', 0.4);
    pencil([[-150, 100], [150, 100]], { w: 3, col: '#e8e0d0', a: 0.7, pass2: false }); txt('ФИСТАШКИ', 0, -100, 40, { font: 'Hand', col: '#e8e0d0', align: 'center' }); rect(-110, 100 - 90, 70, 90, { wash: '#8ab030', washA: 1, w: 2, col: '#e8e0d0' }); txt('год назад', -75, 128, 20, { font: 'Hand', col: '#e8e0d0', align: 'center' });
    rect(40, 100 - 90 - 30 * up, 70, 90 + 30 * up, { wash: '#c8e050', washA: 1, w: 2, col: '#e8e0d0' }); txt('сейчас', 75, 128, 20, { font: 'Hand', col: '#e8e0d0', align: 'center' });
    if (up > 0.6) { pencil([[-40, 10], [140, 10]], { w: 2.4, col: '#ffd86a', a: 0.8, pass2: false }); pencil([[75, 20], [75, -28]], { w: 7, col: '#ff6a4a', pass2: false }); poly([[62, -26], [88, -26], [75, -50]], { wash: '#ff6a4a', washA: 1, line: false }); txt('+⅓', 75, -70, 38, { font: 'Osw', col: '#ffd86a', align: 'center' }); } pop();
  }
  function court(t) {                                                      // станция 2: зал суда
    pvg(-300, 1900, ['#3a2418', '#5a3a24', '#2a1a10']);
    for (let i = 0; i < 12; i++) rect(-40 + i * 100, 640, 92, 700, { wash: i % 2 ? '#6a4228' : '#5a3820', washA: 1, w: 1.6, col: '#1a0a04' });
    push(340, 880, 1); rect(-200, -210, 400, 420, { wash: '#1a0a04', washA: 1, w: 9, col: '#0a0402', key: 36100 }); ctx.save(); ctx.beginPath(); ctx.rect(-190, -200, 380, 400); ctx.clip(); vgrad(-200, 200, ['#2a3a6a', '#8a7aa0', '#e8b89a']); ell(100, -90, 38, 38, { wash: '#fff0c0', washA: 1, line: false });
    const gl = t > EV.td_koln ? sm(clamp((t - EV.td_koln) / 0.5)) : 0; glow(0, -40, 280, 'rgba(255,200,140,1)', 0.2 + 0.3 * gl);
    for (const [cx, cw] of [[-60, 54], [60, 54]]) { poly([[cx - cw / 2, 220], [cx - cw / 2, -40], [cx - 10, -80], [cx, -190], [cx + 10, -80], [cx + cw / 2, -40], [cx + cw / 2, 220]], { wash: '#2a2a3a', washA: 1, w: 2, col: '#0a0a14', key: 36101 + cx });
      for (let k = 0; k < 4; k++) pencil([[cx - 6, -20 + k * 36], [cx - 6, 4 + k * 36]], { w: 4, col: '#ffd890', a: 0.3 + 0.5 * gl, pass2: false }); for (const sx of [-18, 18]) poly([[cx + sx - 6, -30], [cx + sx, -100], [cx + sx + 6, -30]], { wash: '#2a2a3a', washA: 1, w: 1.6, col: '#0a0a14' }); }
    rect(-30, -20, 60, 240, { wash: '#2a2a3a', washA: 1, w: 2, col: '#0a0a14' }); ctx.restore(); pencil([[0, -210], [0, 210]], { w: 8, col: '#0a0402', pass2: false }); pencil([[-200, 0], [200, 0]], { w: 8, col: '#0a0402', pass2: false }); pop();
    push(830, 800, 1); pencil([[0, -120], [0, 90]], { w: 6, col: '#c89a30', pass2: false }); pencil([[-90, -80], [90, -80]], { w: 6, col: '#c89a30', pass2: false }); for (const sx of [-90, 90]) { pencil([[sx, -80], [sx - 30, -10], [sx + 30, -10], [sx, -80]], { w: 2, col: '#c89a30', pass2: false }); ell(sx, 0, 40, 10, { wash: '#e8c850', washA: 1, w: 2, col: '#6a4a08' }); } ell(0, -130, 16, 16, { wash: '#e8c850', washA: 1, w: 2, col: '#6a4a08' }); glow(0, -40, 150, 'rgba(255,220,130,1)', 0.12); pop();
  }
  function courtMid(t) {                                                   // скамья судьи, судья, молоток, плитка с биркой
    const bn = ban(t), tr = sm(clamp((t - EV.td_tr) / 0.4)), hit = t > EV.td_ban && t < EV.td_ban + 0.3 ? Math.sin((t - EV.td_ban) / 0.3 * 3.14) : 0;
    rect(-100, 1180, 1000, 300, { wash: '#6a4228', washA: 1, w: 3, col: '#1a0a04', key: 36120 }); rect(-100, 1180, 1000, 22, { wash: '#a8703a', washA: 1, line: false }); for (let i = 0; i < 6; i++) rect(-60 + i * 170, 1220, 140, 220, { wash: '#5a3820', washA: 1, w: 2, col: '#1a0a04' });
    human(590, 1180, 0.95, t, { body: '#1a1a22', bodyD: '#050508', legs: '#1a1a22', hair: '#9a9a9a', face: bn > 0.5 ? 'angry' : 'calm', armL: 'hold', armR: 'up', seed: 36130, look: 0 });
    push(700, 1176 - hit * 60, 1, -hit * 0.6); rect(-12, -34, 24, 34, { wash: '#a8703a', washA: 1, w: 2, col: '#1a0a04' }); rect(-34, -44, 68, 22, { wash: '#c8883a', washA: 1, w: 2, col: '#1a0a04' }); pop(); ell(700, 1190, 34, 8, { wash: '#6a4228', washA: 1, w: 2, col: '#1a0a04' });
    push(330, 1180, 1); ell(0, 4, 70, 10, { wash: '#000000', washA: 0.25, line: false }); barPiece(0, -30, 0.7, -0.06, { key: 36140, cut: 0 }); pop();
    push(330, 1040, 1, -0.05); rect(-96, -34, 192, 68, { wash: tr > 0.5 ? '#f8e8c8' : '#d8a030', washA: 1, w: 3, col: '#4a2a08', key: 36141 }); txt(tr > 0.5 ? 'СДЕЛАНО В ТУРЦИИ' : '«ДУБАЙ»', 0, 12, tr > 0.5 ? 20 : 34, { font: 'Osw', col: tr > 0.5 ? '#8a1a1a' : '#2a1a0a', align: 'center' }); pencil([[0, 34], [0, 70]], { w: 3, col: '#2a1a0a', pass2: false }); pop();
    if (bn > 0) { push(700, 1010, 0.6 + 0.4 * bn, -0.14); ctx.globalAlpha = Math.min(1, bn * 1.5); rect(-170, -64, 340, 128, { wash: 'rgba(0,0,0,0)', washA: 0, w: 12, col: '#c81a1a' }); rect(-150, -48, 300, 96, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#c81a1a' }); txt('ЗАПРЕТ', 0, 26, 86, { font: 'Osw', col: '#c81a1a', align: 'center' }); ctx.globalAlpha = 1; pop(); }
  }
  function studio(t) {                                                     // станция 3: студия Тома — тёплый занавес, неоновые ленты, стол
    pvg(-300, 1900, ['#2a1030', '#5a2048', '#8a3a4a']);
    for (let i = 0; i < 7; i++) { rect(-80 + i * 180, 560, 150, 760, { wash: i % 2 ? '#6a2a48' : '#7a3454', washA: 0.85, w: 2, col: '#2a0a1a' }); for (let k = 0; k < 6; k++) pencil([[-60 + i * 180 + k * 24, 580], [-56 + i * 180 + k * 24, 1300]], { w: 1.4, col: '#2a0a1a', a: 0.4, pass2: false }); }
    for (let i = 0; i < 14; i++) { const x = 20 + i * 90, y = 640 + 24 * Math.sin(i * 0.8); ell(x, y, 9, 9, { wash: ['#ffd86a', '#ff6aa8', '#6ad8ff'][i % 3], washA: 0.7 + 0.3 * Math.sin(t * 3 + i), line: false }); glow(x, y, 50, 'rgba(255,200,140,1)', 0.12); }
    pencil([[0, 640], [1100, 640]], { w: 2, col: '#2a0a1a', a: 0.8, pass2: false }); glow(540, 900, 640, 'rgba(255,140,110,1)', 0.14);
  }
  function studioMid(t) {                                                  // стол с тарелкой, плитка, крошки, самолётик, золотая бирка с вопросом
    rect(-100, 1330, 1000, 600, { wash: '#7a4a2a', washA: 1, w: 3, col: '#1a0a04', key: 36200 }); rect(-100, 1330, 1000, 22, { wash: '#c8884a', washA: 1, line: false });
    push(400, 1330, 1); ell(0, 6, 150, 22, { wash: '#f0e8d8', washA: 1, w: 3, col: '#3a2a1a', key: 36201 }); ell(0, 0, 112, 14, { wash: '#e0d4c0', washA: 1, w: 1.6, col: '#3a2a1a' }); barPiece(-40, -30, 0.55, 0, { key: 36202, cut: 1 }); barPiece(50, -22, 0.5, 0.3, { key: 36203, cut: 0 }); pop();
    const sn = t > EV.td_send ? (t - EV.td_send) : -1; if (sn >= 0 && sn < 1.6) { const q = sn / 1.6; push(120 + q * 700, 900 - q * 420 - Math.sin(q * 3) * 60, 1, -0.5 - q * 0.3); poly([[-40, 0], [40, -14], [-26, -4], [-20, 16]], { wash: '#ffffff', washA: 1, w: 2, col: '#3a2a1a' }); poly([[-26, -4], [40, -14], [-20, 16]], { wash: '#d8d0c0', washA: 1, w: 1.6, col: '#3a2a1a' }); pop(); }
    const lb = popK(t, EV.td_label, 0.4); if (lb > 0) { push(440, 1000, lb, -0.06); rect(-90, -44, 180, 88, { wash: '#d8a030', washA: 1, w: 4, col: '#4a2a08', key: 36210 }); rect(-80, -34, 160, 68, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.6, col: '#4a2a08' }); txt('«ДУБАЙ»', 0, 12, 44, { font: 'Osw', col: '#2a1a08', align: 'center' }); txt('?', 78, -50, 64, { font: 'Osw', col: '#ffd86a', align: 'center' }); pop(); }
    if (bite(t)) { const q = clamp((t - EV.td_crunch) / 0.9); for (let i = 0; i < 18; i++) { const a = -2.6 + i * 0.32, d = q * (160 + (i % 4) * 40); ell(560 + Math.cos(a) * d, 1180 + Math.sin(a) * d * 0.8 + q * q * 160, 7 * (1 - q * 0.6) + 2, 5 * (1 - q * 0.6) + 2, { wash: [DC.milk, DC.kat, DC.pist, DC.tah][i % 4], washA: 1 - q * 0.8, w: 1, col: '#2a1408' }); } }
  }
  function front(t) {                                                      // передний план: край занавеса, пар, мерцающие огни
    for (let i = 0; i < 10; i++) { const q = rng(36300 + i); push(-30 + i * 120, 1900 + q() * 30, 1, q() * 6); poly([[-16, 0], [-6, -18], [14, -14], [20, 4]], { wash: '#4a2a16', washA: 1, w: 1.6, col: '#1a0a04', key: 36310 + i }); pop(); }
    for (let i = 0; i < 12; i++) { const q = (t * 0.2 + i / 12) % 1; ell(-100 + ((i * 131) % 1300), 300 + q * 1500, 2.6, 2.6, { wash: '#ffe0a0', washA: 0.5, line: false }); }
    rect(1020, 300, 200, 1500, { wash: '#2a0a1a', washA: 0.85, w: 2, col: '#0a0004' });
  }
  const SET = [[market, marketMid], [court, courtMid], [studio, studioMid]];
  const lightOf = (t, i) => i === 0 ? () => lightPool(300, 1380, 560, 130, 'rgba(255,200,120,1)', 0.3) : i === 1 ? () => lightPool(300, 1250, 500, 120, 'rgba(255,200,150,1)', 0.28) : () => lightPool(300, 1380, 560, 130, 'rgba(255,150,130,1)', 0.3);
  WORLD.today = (t, u, cat) => {
    const p = phase(t);
    SET.forEach(([bg], i) => { const X = (i - p) * 1250; if (Math.abs(X) > 1400) return; lay(14, () => { push(X, 0, 1); bg(t); pop(); }); });
    SET.forEach(([, md], i) => { const X = (i - p) * 1250; if (Math.abs(X) > 1400) return; lay(1.3, () => { push(X, 0, 1); lightOf(t, i)(); md(t); pop(); }); });
    lay(1, () => { cat(); castShadow(800, 1730, 150, 40, 0.35, 0.2); });
    lay(0.7, () => { front(t); moodDark(540, 1100, 640, 1500, '#0a0408', 0.28); });
  };
  DIR.today = {
    outfit: 'hoodDub', light: { side: -1, rim: '#ffd0a0' }, grade: ['#ff9a60', 0.05],
    act: () => [[S0.today, 'shock'], [EV.td_up, 'awe'], [EV.td_court, 'sideeye'], [EV.td_ban, 'shock'], [EV.td_verdict, 'proud'], [EV.td_crunch, 'laugh'], [EV.td_send, 'smug'], [EV.td_dubai, 'suspicious'], [EV.td_ab, 'grin']],
    pose: (t, u, b) => { const prop = t > P2 + 0.2 ? 'halfBarP' : null, raise = prop ? sm(clamp((t - EV.td_verdict) / 0.4)) : 0, eat = bite(t) && t < EV.td_crunch + 0.5 ? Math.sin((t - EV.td_crunch) / 0.5 * 3.14) : 0;
      return Object.assign(b, { x: 800, y: 1700, s: 1.14, flip: true, look: t > P2 ? [-0.3, 0.1] : [-0.9, -0.1], hand: [120 + raise * 30 - eat * 40, -280 - raise * 110 + eat * 90], handF: [-90, -230], prop, tailUp: eat > 0 }); },
    afterCat: (t, u, P) => { if (t > EV.td_crunch && t < EV.td_crunch + 0.9) { const q = (t - EV.td_crunch) / 0.9; for (let i = 0; i < 8; i++) { const a = -2.4 + i * 0.35; ell(P.x - 120 * P.s + Math.cos(a) * q * 150, P.y - 330 * P.s + Math.sin(a) * q * 120 + q * q * 100, 6, 4, { wash: DC.kat, washA: 1 - q, line: false }); } } },
    hud: t => { infoPlate(t, EV.td_up + 0.35, EV.td_court + 0.15, { kind: 'num', title: 'ФИСТАШКИ ЗА ГОД', big: '+⅓', sub: 'к цене', y: 540 });
      infoPlate(t, EV.td_ban + 0.2, P2 + 0.1, { kind: 'num', title: 'СУД В КЁЛЬНЕ, 2025', big: 'ЗАПРЕТ', sub: '«дубайский» шоколад из Турции', y: 540 });
      const qk = popK(t, EV.td_crunch, 0.25) * (1 - sm(clamp((t - EV.td_send + 0.2) / 0.3))); if (qk > 0) { push(600, 800, qk, -0.08); hudBox('вердикт', -230, -70, 230, 70); rect(-230, -70, 460, 140, { wash: 'rgba(0,0,0,0)', washA: 0, w: 12, col: '#2ab04a' }); rect(-210, -52, 420, 104, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#2ab04a' }); txt('ХРУСТИТ!', 0, 28, 84, { font: 'Osw', col: '#2ab04a', align: 'center' }); pop(); }
      const ab = popK(t, EV.td_ab - 0.6, 0.35); if (ab > 0) { for (const [i, lb2, col] of [[0, 'А  РЕЦЕПТ', '#d9482b'], [1, 'Б  АДРЕС', '#2a7ab0']]) { push(700, 560 + i * 130, ab * (1 + 0.04 * Math.sin(t * 6 + i))); hudBox('кнопка ' + i, -190, -50, 190, 50); rect(-190, -50, 380, 100, { wash: col, washA: 1, w: 4, col: '#2a1a0a', key: 36400 + i }); txt(lb2, 0, 24, 54, { font: 'Osw', col: '#fff8ec', align: 'center' }); pop(); } } },
    cam: () => [[S0.today, 560, 1110, 0.21], [EV.td_up, 560, 1100, 0.24], [EV.td_ban, 570, 1110, 0.26], [P2 + 0.4, 560, 1110, 0.24], [EV.td_crunch, 560, 1120, 0.27], [EV.td_dubai, 560, 1110, 0.25], [S1.today, 560, 1110, 0.26]]
  };
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_x, 'laugh']], pose: (t, u, b) => Object.assign(DIR.today.pose(t, u, b), { look: [-0.3, 0.1] }),
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 20, L[3] + 0.03]]; } });
  // переход: диагональная волна тёплого пара сметает прошлую сцену, на фронте искры
  TRANS_IN.today = { a: 0.25, b: 0.55, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), F = -500 + e * 3400;
    drawBuf(B, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(F, 0); ctx.lineTo(3400, 0); ctx.lineTo(3400, 1920); ctx.lineTo(F - 1000, 1920); ctx.closePath(); ctx.clip(); drawBuf(A, 1, 540, 960); ctx.restore();
      for (let i = 0; i < 26; i++) { const r = rng(36500 + i), yy = r() * 1920, xx = F - yy * 0.52 + (r() - 0.5) * 260, rad = 90 + r() * 140; const g = ctx.createRadialGradient(xx, yy, 0, xx, yy, rad); g.addColorStop(0, 'rgba(255,240,220,0.5)'); g.addColorStop(1, 'rgba(255,240,220,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(xx, yy, rad, 0, 6.283); ctx.fill(); }
      for (let i = 0; i < 60; i++) { const r = rng(36600 + i), yy = r() * 1920, xx = F - yy * 0.52 + (r() - 0.5) * 200; ctx.fillStyle = `rgba(255,${180 + r() * 60 | 0},90,${0.4 + r() * 0.5})`; ctx.beginPath(); ctx.arc(xx, yy, 2 + r() * 4, 0, 6.283); ctx.fill(); } });
  } };
})();
