/* 040 — `poster`: «А в США творог воевал: в 1918-м мяса мало — «Ешь больше творога!»»
   Улица американского городка 1918: кирпичные дома, водонапорная башня, дым заводов, «Форд Т», газетчик, солдат в каске-тарелке.
   На стене — огромный плакат: миска творога в солдатской каске отдаёт честь ложкой. Справа — мясная лавка: пустые крюки,
   на «мяса мало» мясник вешает табличку «МЯСА МАЛО». Том — почтальон с сумкой открыток-рецептов (их рассылали хозяйкам).
   На «Ешь больше творога!» плакат оживает: буквы вспыхивают, каска подпрыгивает, Том поднимает открытку, рецепты разлетаются.
   Главный свет — низкое солнце слева сквозь дым. Переход В сцену: сверху разворачивается рулон плаката — под ним 1918 год. */
(() => {
  EV.ps_usa = wtw('s5', 'США');
  EV.ps_war = wtw('s5', 'воевал:');
  EV.ps_meat = wtw('s5', 'мяса');
  EV.ps_eat = wtw('s5', 'Ешь');
  SHAKES.push([EV.ps_eat + 0.05, 0.12, 5]);
  KEYW.push('«Ешь', 'творога!»');
  const live = t => sm(clamp((t - EV.ps_eat) / 0.35));

  function city(t) {                                                      // дальний план: дымное небо, кирпичные дома, водонапорная башня, заводские трубы
    vgrad(-300, 1300, ['#8a9aa8', '#c8b8a0', '#e8c890']);
    for (let i = 0; i < 4; i++) { const cx = 300 + i * 340; rect(cx - 26, 500, 52, 600, { wash: '#6a4a3a', washA: 1, w: 2, col: '#2a1a14' }); for (let k = 0; k < 4; k++) { const ph = (t * 0.15 + k / 4 + i * 0.2) % 1; ell(cx + ph * 160, 480 - ph * 300, 50 + ph * 90, 36 + ph * 60, { wash: '#5a5050', washA: 0.35 * (1 - ph), line: false }); } }   // трубы и дым
    for (let i = 0; i < 7; i++) { const bx = -500 + i * 300, bh = 360 + (i % 3) * 120, r = rng(42300 + i);   // кирпичные дома
      const b = rect(bx, 1200 - bh, 280, bh, { wash: ['#9a5a40', '#a8684a', '#8a4a34'][i % 3], washA: 1, w: 2.2, col: '#2a1008', key: 42310 + i }); shadeG(b.path, bx, 0, bx + 280, 0, '#3a1408', 0.4); hatch(b.path, b.bb, { gap: 9, a: 0.12, col: '#3a1408', ang: 0, key: 42320 + i });
      rect(bx - 6, 1200 - bh - 20, 292, 22, { wash: '#5a3020', washA: 1, w: 1.6, col: '#1a0804' });
      for (let w = 0; w < 9; w++) { const wx = bx + 24 + (w % 3) * 86, wy = 1200 - bh + 50 + Math.floor(w / 3) * 110; if (wy > 1130) continue; rect(wx, wy, 56, 76, { wash: r() > 0.6 ? '#ffd890' : '#3a4048', washA: 1, w: 1.6, col: '#1a0804' }); pencil([[wx + 28, wy], [wx + 28, wy + 76]], { w: 2, col: '#e8e0d0', pass2: false }); } }
    push(830, 820, 1); for (const lx of [-60, 60]) pencil([[lx, 0], [lx * 1.4, 360]], { w: 8, col: '#3a3030', pass2: false }); pencil([[-80, 180], [80, 180]], { w: 5, col: '#3a3030', pass2: false });   // водонапорная башня
    const tk = blob([[-110, 0], [-110, -170], [-90, -200], [90, -200], [110, -170], [110, 0]], { wash: '#8a6a50', washA: 1, w: 2.4, col: '#2a1a10', key: 42330 }); shadeG(tk.path, -110, 0, 110, 0, '#2a1a10', 0.45); for (let k = 0; k < 4; k++) pencil([[-110, -40 - k * 40], [110, -40 - k * 40]], { w: 3, col: '#3a2a1a', pass2: false }); poly([[-120, -200], [0, -290], [120, -200]], { wash: '#5a4030', washA: 1, w: 2.4, col: '#1a0a04' }); pop();
  }
  function street(t) {                                                    // улица: «Форд Т» едет, газетчик кричит, солдат марширует, дама с корзиной, фонарь
    const cx = ((t - S0.poster) * 160) % 2200 - 600; push(cx, 1190, 0.62);   // «Форд Т»
    const bd = blob([[-200, -40], [-200, -120], [-60, -130], [-40, -240], [100, -240], [120, -130], [220, -110], [230, -40]], { wash: '#1a1a20', washA: 1, w: 2.4, col: '#000000', key: 42340 }); shadeG(bd.path, 0, -240, 0, -40, '#4a4a5a', 0.3);
    rect(-30, -226, 120, 80, { wash: '#a8c0d0', washA: 0.7, w: 2, col: '#000000' }); for (const wx of [-130, 150]) { const wl = ell(wx, -30, 50, 50, { wash: '#2a2a2a', washA: 1, w: 3, col: '#000000' }); void wl; for (let k = 0; k < 6; k++) { const an = k / 6 * 6.283 + (t - S0.poster) * 6; pencil([[wx, -30], [wx + Math.cos(an) * 44, -30 + Math.sin(an) * 44]], { w: 2, col: '#c8c0b0', pass2: false }); } }
    ell(220, -90, 14, 12, { wash: '#fff0b0', washA: 1, w: 1.4, col: '#3a3a3a' }); pop();
    human(1180, 1210, 0.66, t, { body: '#7a6a4a', legs: '#4a3a2a', hair: '#8a5a2a', face: 'grin', armL: 'hold', armR: 'wave', seed: 42350, hat: 'cap', hatCol: '#5a4a3a' });   // газетчик
    push(1160, 1100, 0.66); for (let i = 0; i < 4; i++) rect(-46 + i * 4, -20 - i * 8, 80, 50, { wash: '#f0ead8', washA: 1, w: 1.4, col: '#5a5040' }); pop();
    const sx = 1000 + Math.sin(t * 0.8) * 30, step = Math.sin(t * 6); human(sx, 1210, 0.68, t, { body: '#6a6a3a', legs: '#5a5a30', hair: '#5a3a1a', face: t > EV.ps_eat ? 'grin' : 'calm', armL: 'swing', armR: 'hold', seed: 42352, hat: 'helmet', hatCol: '#5a6040' });   // солдат 1918
    pencil([[sx + 26, 1120], [sx + 10, 940]], { w: 5, col: '#5a3a1a', pass2: false }); void step;
    human(760, 1210, 0.66, t, { body: '#5a6a8a', legs: '#3a3a4a', hair: '#3a2a1a', face: t > EV.ps_meat && t < EV.ps_eat ? 'shock' : 'smile', armL: 'hold', armR: 'down', seed: 42354, long: true, flip: -1, hat: 'merchant', hatCol: '#8a3a4a' });   // дама с корзиной
    push(720, 1130, 0.66); const bk = blob([[-40, 0], [-50, -50], [50, -50], [40, 0]], { wash: '#a8844a', washA: 1, w: 1.8, col: '#3a2410', key: 42356 }); hatch(bk.path, bk.bb, { gap: 7, a: 0.3, col: '#5a3a1a', ang: 0.8, key: 42357 }); pop();
  }
  function wall(t) {                                                      // кирпичная стена с плакатом + мясная лавка
    const wl = rect(-800, 300, 1440, 1300, { wash: '#a8604a', washA: 1, w: 2, col: '#2a1008', key: 42360 }); shadeG(wl.path, 640, 0, -800, 0, '#3a1408', 0.4);
    for (let r2 = 0; r2 < 26; r2++) for (let c = 0; c < 16; c++) { if ((r2 * 7 + c * 3) % 5) continue; const r = rng(42370 + r2 * 32 + c); rect(-800 + c * 86 + (r2 % 2) * 43, 300 + r2 * 46, 82, 42, { wash: r() > 0.5 ? '#b8705a' : '#984a38', washA: 0.6, w: 1, col: '#5a2a1a', a: 0.4 }); }   // кирпичи
    for (let r2 = 0; r2 < 26; r2++) pencil([[-800, 300 + r2 * 46], [636, 300 + r2 * 46]], { w: 1.4, col: '#d8b8a0', a: 0.35, pass2: false });   // швы
    for (let k = 0; k < 2; k++) pencil([[640 - k * 10, 300], [640 - k * 10, 1600]], { w: 14 - k * 6, col: k ? '#8a8a90' : '#4a4a50', pass2: false });   // водосточная труба на углу
    for (let k = 0; k < 6; k++) rect(626, 420 + k * 210, 28, 14, { wash: '#3a3a40', washA: 1, w: 1, col: '#0a0a10' });
    // мясник выходит с табличкой «МЯСА МАЛО»
    const up = t > EV.ps_meat - 0.25; human(520, 1400, 0.72, t, { body: '#f4f0e8', legs: '#3a3a3a', hair: '#2a1a0a', face: t > EV.ps_meat ? 'angry' : 'calm', armL: up ? 'up' : 'hips', armR: 'hold', seed: 42390, beard: true, belt: '#8a2a2a' });
    push(520 + 22, 1400 - 0.72 * 132, 0.72); pencil([[0, 0], [0, -40]], { w: 5, col: '#5a3a1a', pass2: false }); poly([[-6, -40], [40, -50], [40, -20], [-6, -24]], { wash: '#b8bcc4', washA: 1, w: 1.6, col: '#2a2a2a' }); pop();   // тесак
    const k = popK(t, EV.ps_meat - 0.1, 0.4); if (t > EV.ps_meat - 0.1) { push(466, 1182 + (1 - k) * 60, 1, Math.sin(t * 3) * 0.04); const pl = rect(-110, -40, 220, 80, { wash: '#1a1a1a', washA: 1, w: 3, col: '#8a6a3a', key: 42392 }); void pl;
      txt('МЯСА МАЛО', 0, 2, fitSize('МЯСА МАЛО', 40, 'Hand', 200), { font: 'Hand', col: '#f4f4ec', align: 'center' }); hudBox('ps_meat', -110, -40, 110, 40); pop(); }
    // ПЛАКАТ 1918: миска творога в каске отдаёт честь ложкой
    const L = live(t), bob = L * Math.abs(Math.sin((t - EV.ps_eat) * 7)) * 14 * (1 - clamp((t - EV.ps_eat - 1.2) / 0.6));
    push(470, 927, 0.95, -0.02); ctx.save(); ctx.shadowColor = 'rgba(30,10,4,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; const pf = rect(-180, -220, 360, 440, { wash: '#f0e4c4', washA: 1, w: 3, col: '#3a2a1a', key: 42400 }); ctx.restore(); shadeG(pf.path, -180, -220, 180, 220, '#c8b088', 0.3);
    rect(-166, -206, 332, 412, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#1e3a78' }); rect(-156, -196, 312, 392, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#b8241e' });
    ell(0, -40, 120, 120, { wash: '#f8d890', washA: 0.9, line: false });   // солнце-фон плаката
    for (let i = 0; i < 14; i++) { const an = i / 14 * 6.283 + L * t * 0.5; pencil([[Math.cos(an) * 126, -40 + Math.sin(an) * 126], [Math.cos(an) * 150, -40 + Math.sin(an) * 150]], { w: 6, col: '#e8a838', a: 0.8, pass2: false }); }
    const bw = blob([[-90, -20], [-80, 30], [-40, 56], [40, 56], [80, 30], [90, -20]], { wash: '#e8eef4', washA: 1, w: 3, col: '#1e3a78', key: 42410 }); shadeG(bw.path, -90, -20, 90, -20, '#8aa0c0', 0.35); pencil([[-84, 10], [84, 10]], { w: 5, col: '#1e3a78', pass2: false });   // миска
    curdPile(0, -18, 170, 54, t, { key: 42412, n: 9 });
    push(0, -80 - bob, 1, -0.08 + L * Math.sin(t * 5) * 0.05); const hm = blob([[-110, 10], [-60, -30], [0, -44], [60, -30], [110, 10], [0, 22]], { wash: '#6a7048', washA: 1, w: 3, col: '#1a1a0a', key: 42414 }); shadeG(hm.path, -110, -44, 110, 22, '#2a2a14', 0.4); ell(-30, -20, 22, 8, { wash: '#ffffff', washA: 0.35, line: false }); pop();   // каска-тарелка
    ell(-26, -50 + 0, 7, 9, { wash: '#1a1a1a', washA: 1, line: false }); ell(26, -50, 7, 9, { wash: '#1a1a1a', washA: 1, line: false }); pencil(spline([[-20, -26], [0, -16], [20, -26]], false, 8), { w: 3, col: '#1a1a1a', pass2: false });   // мордочка творога
    push(110, -10, 1, -0.9 - L * Math.sin(t * 6) * 0.15); pencil([[0, 0], [0, -100]], { w: 9, col: '#8a8e98', pass2: false }); ell(0, -112, 18, 26, { wash: '#c8ccd6', washA: 1, w: 2, col: '#3a3e48' }); pop();   // ложка «отдаёт честь»
    const fl = L * (0.6 + 0.4 * Math.sin(t * 9)); txt('ЕШЬ БОЛЬШЕ', 0, -170, fitSize('ЕШЬ БОЛЬШЕ', 48, 'Osw', 300), { font: 'Osw', col: lerpC('#1e3a78', '#d8241e', fl), align: 'center' });
    txt('ТВОРОГА!', 0, 120, fitSize('ТВОРОГА!', 66, 'Osw', 300) * (1 + L * 0.06 * Math.sin(t * 8)), { font: 'Osw', col: '#b8241e', align: 'center' }); txt('— тогда мяса нужно меньше —', 0, 170, 22, { font: 'Hand', col: '#3a2a1a', align: 'center' });
    hudBox('ps_poster', -180, -220, 180, 220);
    for (const [tx2, ty2] of [[-170, -210], [170, -210], [-170, 210], [170, 210]]) ell(tx2, ty2, 7, 7, { wash: '#c8c0b0', washA: 1, w: 1.4, col: '#5a5040' }); pop();
    for (let i = 0; i < 3; i++) { push(-300 + i * 110, 700 + i * 30, 1, -0.1 + i * 0.08); rect(-50, -70, 100, 140, { wash: ['#f0e4c4', '#e8d8b0', '#f4ecd8'][i], washA: 1, w: 2, col: '#5a4a3a' }); rect(-40, -56, 80, 40, { wash: ['#b8241e', '#1e3a78', '#5a7a3a'][i], washA: 0.8, line: false }); for (let k = 0; k < 4; k++) pencil([[-36, -2 + k * 16], [36, -2 + k * 16]], { w: 2, col: '#8a7a5a', a: 0.6, pass2: false }); pop(); }   // старые афиши без текста
  }
  function sidewalk(t) {                                                  // тротуар: почтовый ящик, ящик молочных бутылок, сумка почтальона с открытками
    push(330, 1450, 1); const mb = rect(-60, -200, 120, 200, { wash: '#2a4a8a', washA: 1, w: 2.4, col: '#0a1a3a', key: 42420 }); shadeG(mb.path, -60, 0, 60, 0, '#0a1a3a', 0.45); blob([[-60, -200], [-40, -250], [40, -250], [60, -200]], { wash: '#2a4a8a', washA: 1, w: 2.4, col: '#0a1a3a' }); rect(-40, -170, 80, 10, { wash: '#0a0a1a', washA: 1, line: false }); pencil([[-20, 0], [-20, 20]], { w: 10, col: '#1a1a2a', pass2: false }); pencil([[20, 0], [20, 20]], { w: 10, col: '#1a1a2a', pass2: false }); pop();   // почтовый ящик
    push(520, 1460, 1); const cr = rect(-90, -80, 180, 80, { wash: '#a8844a', washA: 1, w: 2.2, col: '#3a2410', key: 42422 }); hatch(cr.path, cr.bb, { gap: 10, a: 0.25, col: '#5a3a1a', ang: 0, key: 42423 }); for (let i = 0; i < 4; i++) { const bt = blob([[-70 + i * 46, -80], [-74 + i * 46, -140], [-62 + i * 46, -160], [-54 + i * 46, -160], [-42 + i * 46, -140], [-46 + i * 46, -80]], { wash: '#f6f4ee', washA: 0.95, w: 1.6, col: '#8a8a8a' }); void bt; ell(-58 + i * 46, -162, 9, 4, { wash: '#c8a040', washA: 1, line: false }); } pop();   // молочные бутылки
  }
  function cards(t) {                                                     // на «Ешь больше творога!» — открытки-рецепты разлетаются из сумки
    if (t < EV.ps_eat) return; for (let i = 0; i < 10; i++) { const r = rng(42430 + i), q = clamp((t - EV.ps_eat - r() * 0.4) / 1.6); if (q <= 0) continue; const x = 640 + (r() - 0.6) * 900 * q, y = 1350 - Math.sin(q * 3) * 500 * (0.6 + r() * 0.4) + q * 200;
      push(x, y, 0.8, r() * 6 + q * 6); rect(-40, -26, 80, 52, { wash: '#f4ecd8', washA: 1, w: 1.6, col: '#5a4a2a' }); rect(10, -20, 22, 24, { wash: '#b8241e', washA: 1, line: false }); for (let k = 0; k < 3; k++) pencil([[-32, -10 + k * 12], [4, -10 + k * 12]], { w: 1.4, col: '#8a7a5a', pass2: false }); pop(); }
  }
  function front(t) {                                                     // передний план: чугунный фонарь, газета летит, урна
    push(1100, 2000, 1.3); pencil([[0, 0], [0, -1300]], { w: 26, col: '#1a1a1a', pass2: false }); pencil([[8, 0], [8, -1300]], { w: 6, col: '#4a4a4a', pass2: false }); rect(-40, -60, 80, 60, { wash: '#1a1a1a', washA: 1, w: 2, col: '#000000' }); pop();
    const q = ((t - S0.poster) * 0.25) % 1; push(-100 + q * 1400, 1800 - Math.sin(q * 6) * 160, 1.1, q * 8); rect(-70, -50, 140, 100, { wash: '#f0ead8', washA: 1, w: 1.6, col: '#5a5040' }); for (let k = 0; k < 5; k++) pencil([[-60, -36 + k * 18], [60, -36 + k * 18]], { w: 1.4, col: '#6a6050', a: 0.6, pass2: false }); pop();
    push(-60, 2010, 1.3); const bn = blob([[-90, 0], [-100, -200], [100, -200], [90, 0]], { wash: '#3a4a3a', washA: 1, w: 2.4, col: '#0a140a', key: 42440 }); shadeG(bn.path, -100, 0, 100, 0, '#0a140a', 0.45); for (let k = 0; k < 4; k++) pencil([[-94, -40 - k * 44], [94, -40 - k * 44]], { w: 3, col: '#1a2a1a', pass2: false }); pop();
  }
  WORLD.poster = (t, u, cat) => {
    lay(18, () => { city(t); haze('#d8c0a0', 0.14); });
    lay(5, () => { street(t); });
    lay(1.6, () => { wall(t); rays(-500, 500, 0.5, 0.5, 1800, 'rgba(255,220,160,1)', 0.08, 6, t); });
    lay(1, () => { const sw = rect(-800, 1480, 2700, 700, { wash: '#9a948a', washA: 1, w: 2, col: '#2a2824', key: 42450 }); for (let i = 0; i < 14; i++) pencil([[-800 + i * 220, 1480], [-1100 + i * 260, 2200]], { w: 2, col: '#5a564e', a: 0.5, pass2: false }); pencil([[-800, 1480], [1900, 1480]], { w: 5, col: '#6a665e', pass2: false });
      lightPool(620, 1520, 600, 120, 'rgba(255,220,160,1)', 0.3); sidewalk(t); cat(); castShadow(800, 1665, 260, 180, 0.45, 0.28); cards(t); });
    lay(0.7, () => { front(t); motes(16, [-200, 400, 1300, 1600], '#f0e0c0', t, 42460, { sp: 1.5, sz: 2.6, a: 0.35, wob: 20 }); moodDark(560, 1000, 640, 1500, '#1a0a04', 0.22); });
  };
  DIR.poster = {
    outfit: 'mailT', light: { side: -1, rim: '#ffd8a0' }, grade: ['#e8a060', 0.06],
    act: () => [[S0.poster, 'talk'], [EV.ps_war, 'proud'], [EV.ps_meat, 'annoyed'], [EV.ps_eat, 'grin']],
    pose: (t, u, b) => { const eat = t > EV.ps_eat - 0.1, meat = t > EV.ps_meat && !eat;
      return Object.assign(b, { x: 790, y: 1660, s: 1.15, flip: true, look: eat ? [-0.3, -0.9] : meat ? [-0.9, -0.1] : [-0.5, -0.5],
        hand: eat ? [40, -390] : meat ? [150, -260] : [110, -250], handF: eat ? [-130, -300] : [-90, -210], prop: 'cardP', propAng: eat ? -0.3 + Math.sin(t * 8) * 0.15 : 0.1, tailUp: eat, squint: meat }); },
    cam: () => [[S0.poster, 600, 1020, 0.26], [EV.ps_meat, 560, 1060, 0.29], [S1.poster, 570, 1060, 0.3]]
  };
  TRANS_IN.poster = { a: 0.05, b: 0.6, runA: 1, fx(k, t, A, B) {        // сверху разворачивается рулон плаката — под ним 1918 год
    drawBuf(A, 1, 540, 960); const ry = sm(k) * 2100 - 60; const C = new Path2D(); C.rect(0, -10, 1080, Math.max(0, ry) + 10); inPath(C, () => drawBuf(B, 1, 540, 960));
    scr(() => { const g = ctx.createLinearGradient(0, ry - 70, 0, ry + 70); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.45, '#f0e4c4'); g.addColorStop(0.55, '#c8b088'); g.addColorStop(0.8, '#8a7050'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, ry - 70, 1080, 140);
      ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, ry + 40); ctx.lineTo(1080, ry + 40); ctx.stroke(); ctx.fillStyle = 'rgba(30,10,4,0.3)'; ctx.fillRect(0, ry + 44, 1080, 30); }); } };
})();
