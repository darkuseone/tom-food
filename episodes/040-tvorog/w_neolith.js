/* 040 — `neolith`: «7000 лет назад, Польша: глиняное сито — а в порах жир молока. / Кислое молоко цедили: сыворотка — вниз, творог — в сите.»
   Куявия, неолит, вечер: длинный дом линейно-ленточной культуры (стены-плетень с глиной, соломенная крыша, дым), коровы в загоне,
   женщина доит корову в горшок, мальчик гонит козу, мужчина несёт хворост; туман над рекой, лес. Том-сыродел (шкура + кожаный фартук)
   у колоды: глиняное сито с дырочками на миске. На «сито» — Том стучит по ситу, на «в порах» — лупа-кружок: поры, а в них жёлтые капельки жира;
   на «Кислое» Том льёт из кувшина густое кислое молоко в сито; на «сыворотка» — голубые струйки бегут вниз в миску; на «творог» — Том достаёт
   комок творога на ладони. Главный свет — закатное солнце слева + очаг у двери. Переход В сцену: экран хука закрывает глиняное сито — дырочки растут, сквозь них неолит. */
(() => {
  EV.ne_sieve = wtw('s1', 'сито');
  EV.ne_pore = wtw('s1', 'порах');
  EV.ne_fat = wtw('s1', 'жир');
  EV.ne_pour = wtw('s2', 'Кислое');
  EV.ne_whey = wtw('s2', 'сыворотка');
  EV.ne_curd = wtw('s2', 'творог');
  SHAKES.push([EV.ne_sieve + 0.08, 0.1, 4], [EV.ne_curd + 0.1, 0.08, 3]);
  KEYW.push('сито', 'сыворотка');
  const loupeK = t => sm(clamp((t - EV.ne_pore + 0.1) / 0.4)) * (1 - sm(clamp((t - EV.ne_pour + 0.2) / 0.4)));
  const pourK = t => sm(clamp((t - EV.ne_pour) / 0.5)) * (1 - sm(clamp((t - EV.ne_curd + 0.3) / 0.4)));
  const SX = 470, SY = 1392;

  function cow(x, y, s, t, o = {}) {                                      // корова неолита: пятнистая, рога, хвост машет
    push(x, y, s, 0, o.flip || 1); const key = o.key || 41200, tl = Math.sin(t * 2 + key) * 0.3;
    for (const lx of [-90, -60, 70, 100]) { pencil([[lx, -20], [lx + 4, 80]], { w: 18, col: o.col || '#8a5a32', pass2: false }); ell(lx + 4, 84, 12, 6, { wash: '#2a1a0a', washA: 1, line: false }); }
    const b = blob([[-140, -40], [-120, -110], [0, -130], [120, -110], [150, -50], [120, 20], [-120, 20]], { wash: o.col || '#8a5a32', washA: 1, w: 2.4, col: '#2a140a', key }); shadeG(b.path, -140, -130, -140, 20, '#2a140a', 0.45);
    for (let i = 0; i < 4; i++) { const r = rng(key + 1 + i); ell(-90 + r() * 180, -90 + r() * 70, 26 + r() * 20, 18 + r() * 10, { wash: '#f4ecdc', washA: 0.9, line: false, rot: r() * 3 }); }
    pencil(spline([[-140, -80], [-170, -30 + tl * 30], [-176, 30]], false, 8), { w: 5, col: '#2a140a', pass2: false }); ell(-176, 36, 8, 14, { wash: '#2a140a', washA: 1, line: false });
    const hd = blob([[130, -110], [190, -130], [230, -90], [220, -40], [180, -40], [140, -70]], { wash: o.col || '#8a5a32', washA: 1, w: 2.2, col: '#2a140a', key: key + 6 }); void hd; ell(214, -56, 18, 14, { wash: '#d8a890', washA: 1, w: 1.4, col: '#5a2a1a' });
    ell(190, -104, 5, 5, { wash: '#0a0a0a', washA: 1, line: false }); pencil(spline([[176, -128], [160, -170], [190, -186]], false, 8), { w: 6, col: '#f0e8d0', pass2: false }); pencil(spline([[200, -128], [220, -168], [250, -172]], false, 8), { w: 6, col: '#f0e8d0', pass2: false });
    ell(40, 22, 30, 16, { wash: '#e8b8a8', washA: 1, w: 1.4, col: '#6a3a2a' }); pop();   // вымя
  }
  function sky(t) {                                                       // закат над Вислой: лес, река в тумане, дальние длинные дома с дымом
    vgrad(-300, 1400, ['#3a2a4a', '#a8544a', '#f0a050', '#f8d890']);
    ell(1000, 960, 130, 130, { wash: '#fff0c0', washA: 1, line: false }); glow(1000, 960, 420, 'rgba(255,200,120,1)', 0.45);   // солнце
    for (let i = 0; i < 5; i++) { const r = rng(41210 + i); ell(-200 + i * 380, 300 + r() * 200, 220, 40, { wash: '#f8c8a0', washA: 0.35, line: false }); }   // облака
    for (let i = 0; i < 34; i++) { const r = rng(41220 + i), fx = -500 + i * 64, fh = 180 + r() * 160; poly([[fx - 40, 1120], [fx, 1120 - fh], [fx + 40, 1120]], { wash: i % 3 ? '#3a3a3a' : '#2a3030', washA: 1, w: 1.4, col: '#141818' }); }   // лес-ельник
    const rv = rect(-600, 1120, 2400, 140, { wash: '#e8b888', washA: 1, w: 1, col: '#8a6a4a', key: 41260 }); shadeG(rv.path, 0, 1120, 0, 1260, '#8a5a3a', 0.35);
    for (let i = 0; i < 8; i++) pencil([[-400 + i * 260, 1150 + (i % 3) * 30], [-300 + i * 260, 1150 + (i % 3) * 30]], { w: 3, col: '#fff0d0', a: 0.6, pass2: false });   // блики реки
    for (let i = 0; i < 3; i++) { const hx = 300 + i * 420; push(hx, 1180, 0.5); rect(-200, -90, 400, 90, { wash: '#8a6a4a', washA: 1, w: 2, col: '#2a1a0a' }); poly([[-230, -90], [0, -200], [230, -90]], { wash: '#a8884a', washA: 1, w: 2, col: '#3a2a0a' });
      for (let k = 0; k < 3; k++) { const ph = (t * 0.2 + k / 3 + i * 0.3) % 1; ell(Math.sin(t + k) * 20 + ph * 60, -220 - ph * 260, 30 + ph * 60, 24 + ph * 40, { wash: '#d8c8c0', washA: 0.3 * (1 - ph), line: false }); } pop(); }   // дальние дома с дымом
    haze('#f0c8a0', 0.14);
  }
  function longhouse(t) {                                                 // длинный дом: плетень с глиной, столбы, соломенная крыша, дверной проём с очагом, утварь у стены
    const wall = rect(-900, 760, 1200, 640, { wash: '#b8946a', washA: 1, w: 3, col: '#3a2410', key: 41270 }); shadeG(wall.path, 300, 0, -900, 0, '#5a3a1a', 0.4); hatch(wall.path, wall.bb, { gap: 11, a: 0.13, col: '#5a3a1a', ang: 0.15, key: 41271 });
    for (let r2 = 0; r2 < 9; r2++) pencil(spline([[-900, 800 + r2 * 64], [-500, 790 + r2 * 64 + (r2 % 2) * 10], [-100, 800 + r2 * 64], [300, 792 + r2 * 64]], false, 12), { w: 3, col: '#7a5430', a: 0.5, pass2: false });   // прутья плетня
    for (let i = 0; i < 6; i++) { const r = rng(41275 + i); ell(-860 + i * 220 + r() * 40, 900 + r() * 400, 60 + r() * 40, 30 + r() * 20, { wash: '#d8b890', washA: 0.5, line: false }); }   // заплаты глины
    for (const px of [-880, -620, -300, 0, 290]) { const pp = rect(px - 22, 700, 44, 720, { wash: '#6a4424', washA: 1, w: 2.4, col: '#2a1608', key: 41280 + px }); shadeG(pp.path, px - 22, 0, px + 22, 0, '#2a1608', 0.4); }   // столбы
    const rf = poly([[-1100, 790], [-700, 300], [180, 330], [420, 790]], { wash: '#c8a050', washA: 1, w: 3, col: '#4a3410', key: 41290 }); shadeG(rf.path, 0, 330, 0, 790, '#6a4a14', 0.4);
    for (let i = 0; i < 44; i++) { const r = rng(41300 + i), sx = -1080 + i * 34; pencil([[sx, 790 + r() * 18], [sx + 140 + r() * 30, 340 + r() * 40]], { w: 2, col: i % 3 ? '#8a6a2a' : '#e8c878', a: 0.55, pass2: false }); }   // солома
    for (let i = 0; i < 30; i++) { const r = rng(41370 + i); pencil([[-1080 + i * 50, 792], [-1084 + i * 50 + r() * 8, 820 + r() * 30]], { w: 2, col: '#8a6a2a', a: 0.7, pass2: false }); }   // свес соломы
    ctx.save(); const dr = rect(-600, 960, 220, 440, { wash: '#1a0e06', washA: 1, w: 3, col: '#2a1608', key: 41420 }); ctx.restore();   // дверной проём
    const fl = 0.8 + 0.2 * Math.sin(t * 12); for (let i = 0; i < 4; i++) { const ph = (t * 1.8 + i / 4) % 1; poly([[-520 + i * 22, 1380], [-510 + i * 22 + Math.sin(t * 9 + i) * 6, 1380 - 60 * fl * (1 - ph * 0.5)], [-500 + i * 22, 1380]], { wash: i % 2 ? '#ffb030' : '#ff6a20', washA: 0.9, line: false }); }   // очаг внутри
    glow(-490, 1350, 160, 'rgba(255,150,60,1)', 0.4 * fl); void dr;
    for (let i = 0; i < 3; i++) { const ph = (t * 0.3 + i / 3) % 1; ell(-490 + Math.sin(t + i) * 30, 940 - ph * 280, 40 + ph * 60, 30 + ph * 40, { wash: '#a89890', washA: 0.25 * (1 - ph), line: false }); }   // дым из двери
    for (let i = 0; i < 5; i++) { const r = rng(41430 + i); push(-320 + i * 70, 1000, 1); pencil([[0, -40], [0, 0]], { w: 2, col: '#3a2a14', pass2: false }); const hb = blob([[-16, 0], [-10, 70 + r() * 30], [10, 70 + r() * 30], [16, 0]], { wash: ['#6a8a3a', '#8a6a3a', '#a8a050'][i % 3], washA: 1, w: 1.4, col: '#2a2a0a' }); void hb; pop(); }   // пучки трав сушатся
    push(-200, 1100, 1); for (let i = 0; i < 3; i++) { const pt = blob([[-40 + i * 90, 0], [-50 + i * 90, -60], [-30 + i * 90, -84], [30 + i * 90, -84], [50 + i * 90, -60], [40 + i * 90, 0]], { wash: ['#b8693a', '#a85a2a', '#c87a4a'][i], washA: 1, w: 2, col: '#4a1a04', key: 41440 + i }); shadeG(pt.path, -50 + i * 90, 0, 50 + i * 90, 0, '#4a1a04', 0.4);
      for (let k = 0; k < 3; k++) pencil(spline([[-44 + i * 90, -60 + k * 14], [i * 90, -54 + k * 14], [44 + i * 90, -60 + k * 14]], false, 8), { w: 1.6, col: '#4a1a04', a: 0.5, pass2: false }); } pop();   // горшки с ленточным орнаментом
    rect(-260, 1100, 300, 14, { wash: '#6a4424', washA: 1, w: 2, col: '#2a1608' });
  }
  function pen(t) {                                                       // загон: коровы, женщина доит в горшок, мальчик с козой, мужчина с хворостом
    human(300, 1290, 0.66, t, { body: '#8a6a3a', legs: '#5a3a1a', hair: '#3a1a0a', face: 'smile', armL: 'hold', armR: 'hold', seed: 41480 });   // доярка
    push(330, 1280, 0.7); const mp = blob([[-30, 0], [-36, -40], [-24, -56], [24, -56], [36, -40], [30, 0]], { wash: CTV.clay, washA: 1, w: 2, col: CTV.clayD, key: 41482 }); void mp; ell(0, -56, 24, 6, { wash: CTV.milk, washA: 1, line: false });
    const sq = Math.abs(Math.sin(t * 6)); if (sq > 0.3) pencil([[-4, -120], [0, -60]], { w: 3, col: '#ffffff', a: sq, pass2: false }); pop();
    human(700, 1300, 0.6, t, { body: '#a8844a', legs: '#6a4a2a', hair: '#6a3a1a', face: t > EV.ne_whey && t < EV.ne_curd ? 'shock' : 'grin', armL: 'down', armR: 'point', seed: 41484, flip: -1 });   // мальчик
    push(610 + Math.sin(t * 1.5) * 20, 1300, 0.6); const gt = blob([[-60, -50], [-40, -90], [40, -90], [60, -50], [40, -20], [-40, -20]], { wash: '#e8e0d0', washA: 1, w: 2, col: '#4a4030', key: 41486 }); void gt;
    for (const lx of [-40, -20, 24, 44]) pencil([[lx, -24], [lx, 20]], { w: 6, col: '#c8c0b0', pass2: false }); blob([[50, -90], [90, -110], [100, -80], [70, -60]], { wash: '#e8e0d0', washA: 1, w: 1.6, col: '#4a4030' }); pencil(spline([[76, -106], [70, -140], [90, -150]], false, 8), { w: 4, col: '#6a5a40', pass2: false }); ell(88, -96, 3, 3, { wash: '#0a0a0a', washA: 1, line: false }); pop();   // коза
    human(120, 1300, 0.64, t, { body: '#6a5a3a', legs: '#3a2a1a', hair: '#2a1a0a', face: 'calm', armL: 'hold', armR: 'hold', seed: 41488, beard: true, flip: -1 });
    push(100, 1080, 0.8, 0.2); for (let i = 0; i < 6; i++) pencil([[-90, -10 + i * 6], [90, -14 + i * 6]], { w: 6, col: ['#5a3a1a', '#7a5a2a'][i % 2], pass2: false }); pop();   // хворост
  }
  function field(t) {                                                    // луг за домом: загон из жердей, три коровы пасутся, аист на столбе
    const md = rect(-200, 950, 1800, 400, { wash: '#8a8a3a', washA: 1, w: 1.4, col: '#3a3a14', key: 41640 }); hatch(md.path, md.bb, { gap: 10, a: 0.18, col: '#4a4a1a', ang: 1.3, key: 41641 });
    for (let i = 0; i < 10; i++) pencil([[260 + i * 120, 960], [260 + i * 120, 1060]], { w: 8, col: '#5a3a1a', pass2: false });
    for (let k = 0; k < 2; k++) pencil(spline([[240, 980 + k * 40], [800, 988 + k * 40], [1400, 980 + k * 40]], false, 10), { w: 6, col: '#7a5430', pass2: false });
    cow(420, 1010, 0.5, t, { key: 41460 }); cow(650, 1000, 0.46, t, { key: 41470, col: '#5a3a2a', flip: -1 }); cow(880, 990, 0.42, t, { key: 41475, col: '#c8b8a0' });
    push(1100, 960, 0.7); pencil([[0, 0], [0, -120]], { w: 8, col: '#5a3a1a', pass2: false }); ell(0, -150, 40, 18, { wash: '#f4f0e8', washA: 1, w: 1.6, col: '#2a2a2a' }); pencil([[30, -156], [70, -190]], { w: 5, col: '#f4f0e8', pass2: false }); pencil([[70, -190], [100, -186]], { w: 4, col: '#e85a2a', pass2: false }); ell(-30, -146, 20, 8, { wash: '#1a1a1a', washA: 1, line: false }); pop();
  }
  function birds(t) {                                                    // стая птиц летит к реке на закате
    for (let i = 0; i < 7; i++) { const ph = (t * 0.05 + i * 0.03) % 1, bx = 1300 - ph * 1500 + (i % 3) * 40, by = 500 + i * 26 + Math.sin(i) * 20, f = Math.sin(t * 6 + i) * 12; pencil([[bx - 22, by - f], [bx, by], [bx + 22, by - f]], { w: 3, col: '#3a1a2a', pass2: false }); }
  }
  function bench(t) {                                                     // колода-стол: сито на миске, кувшин, кремнёвый нож, зернотёрка, корзина, кожаный мешок
    push(560, 1440, 1); ell(0, 14, 620, 28, { wash: '#000000', washA: 0.3, line: false });
    const lg = rect(-600, 0, 1200, 60, { wash: '#8a6440', washA: 1, w: 3, col: '#2a1608', key: 41500 }); shadeG(lg.path, 0, 0, 0, 60, '#2a1608', 0.45); hatch(lg.path, lg.bb, { gap: 7, a: 0.2, col: '#3a2410', ang: 0.02, key: 41501 });
    for (let i = 0; i < 4; i++) ell(-480 + i * 300, 30, 30, 14, { wash: '#a8845a', washA: 1, w: 1.6, col: '#3a2410' });   // сучки
    const lgF = rect(-580, 60, 1160, 300, { wash: '#6a4a2c', washA: 1, w: 3, col: '#1a0a04', key: 41502 }); shadeG(lgF.path, 0, 60, 0, 360, '#1a0a04', 0.5);
    push(-420, 0, 1); const qn = ell(0, -20, 120, 30, { wash: '#9a9088', washA: 1, w: 2.4, col: '#3a3430', key: 41504 }); hatch(qn.path, qn.bb, { gap: 6, a: 0.2, col: '#3a3430', ang: 0.3, key: 41505 }); ell(10, -46, 50, 14, { wash: '#b0a8a0', washA: 1, w: 2, col: '#3a3430' }); for (let i = 0; i < 12; i++) { const r = rng(41506 + i); ell(-80 + r() * 160, -30 + r() * 10, 3, 2, { wash: '#e8d8a0', washA: 1, line: false }); } pop();   // зернотёрка с зерном
    push(-210, 0, 1); const bk = blob([[-70, 0], [-80, -90], [80, -90], [70, 0]], { wash: '#a8844a', washA: 1, w: 2, col: '#3a2410', key: 41520 }); hatch(bk.path, bk.bb, { gap: 8, a: 0.35, col: '#5a3a1a', ang: 0.8, key: 41521 }); hatch(bk.path, bk.bb, { gap: 8, a: 0.35, col: '#5a3a1a', ang: -0.8, key: 41522 });
    for (let i = 0; i < 5; i++) ell(-44 + i * 22, -96, 14, 12, { wash: ['#c82a2a', '#5a2a6a', '#c82a2a', '#2a1a3a', '#c82a2a'][i], washA: 1, w: 1.2, col: '#2a0a0a' }); pop();   // корзина ягод
    push(210, -6, 1, 0.3); poly([[-40, 0], [40, -6], [46, 4], [-40, 8]], { wash: '#3a3a40', washA: 1, w: 1.6, col: '#0a0a10' }); rect(-90, -4, 52, 14, { wash: '#6a4a2a', washA: 1, w: 1.4, col: '#2a1a0a' }); pop();   // кремнёвый нож
    push(330, 0, 1); const sk = blob([[-50, 0], [-60, -70], [-30, -110], [0, -120], [30, -100], [50, -40], [40, 0]], { wash: '#8a5a32', washA: 1, w: 2, col: '#2a1408', key: 41530 }); shadeG(sk.path, -60, 0, 50, 0, '#2a1408', 0.4); pencil(spline([[-20, -112], [0, -130], [20, -112]], false, 8), { w: 4, col: '#3a2410', pass2: false }); pop();   // кожаный мешок с молоком
    pop();
    wheyBowl(SX, SY + 48, 1.0, t, { key: 41540 });
    sievePot(SX, SY, 0.62, t, { key: 41550, fill: sm(clamp((t - EV.ne_pour - 0.4) / 1.2)) * 0.9, drip: t > EV.ne_whey - 0.1, dripLen: 90 });
    if (t > EV.ne_whey - 0.1) for (let i = 0; i < 5; i++) pencil([[SX - 50 + i * 25, SY - 10], [SX - 50 + i * 25 + Math.sin(t * 5 + i) * 2, SY + 20]], { w: 3, col: CTV.whey, a: 0.8, pass2: false });   // струйки сыворотки в миску
    if (t > EV.ne_sieve && t < EV.ne_sieve + 0.6) { const q = (t - EV.ne_sieve) / 0.6; for (let i = 0; i < 3; i++) pencil(ellPts(SX, SY - 70, 90 + q * 80 + i * 16, 60 + q * 50 + i * 10, 0, 0, 30), { w: 3, col: '#fff0c0', a: 0.6 * (1 - q), pass2: false }); }   // звон от стука
  }
  function loupe(t) {                                                     // лупа: поры глины крупно, в них жёлтые капли молочного жира (анализ остатков)
    const k = loupeK(t); if (k <= 0) return; const lx = 520, ly = 1090, R = 140 * popK(t, EV.ne_pore - 0.1, 0.45);
    pencil([[SX - 10, SY - 130], [lx - 20, ly + R * 0.9]], { w: 3, col: '#fff0c0', a: 0.5 * k, pass2: false });
    ctx.save(); ctx.globalAlpha = k; const L = new Path2D(); L.ellipse(lx, ly, R, R, 0, 0, 6.283); ctx.save(); ctx.clip(L);
    ctx.fillStyle = '#9a4a20'; ctx.fillRect(lx - R, ly - R, 2 * R, 2 * R); const lb = rect(lx - R, ly - R, 2 * R, 2 * R, { wash: '#b8693a', washA: 0.5, line: false }); hatch(lb.path, lb.bb, { gap: 7, a: 0.25, col: '#5a2406', ang: 0.4, key: 41560, w: 2 });
    for (let i = 0; i < 9; i++) { const r = rng(41562 + i), px = lx - R * 0.7 + r() * R * 1.4, py = ly - R * 0.7 + r() * R * 1.4, pr = 18 + r() * 22; ell(px, py, pr, pr * 0.8, { wash: '#3a1606', washA: 1, w: 2, col: '#2a0a02' });
      const fz = clamp((t - EV.ne_fat - i * 0.06) / 0.3); if (fz > 0) { ell(px, py, pr * 0.62 * fz, pr * 0.5 * fz, { wash: '#f8d860', washA: 1, w: 1.4, col: '#a8840a' }); ell(px - pr * 0.2, py - pr * 0.2, pr * 0.16, pr * 0.1, { wash: '#ffffff', washA: 0.8 * fz, line: false }); } }
    ctx.restore(); ell(lx, ly, R, R, { wash: 'rgba(0,0,0,0)', washA: 0, w: 14, col: '#5a4a3a' }); ell(lx, ly, R + 7, R + 7, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#e8d8b8' }); pencil([[lx - R * 0.5, ly - R * 0.6], [lx - R * 0.2, ly - R * 0.78]], { w: 8, col: '#ffffff', a: 0.4, pass2: false });
    ctx.restore();
  }
  function front(t) {                                                     // передний план: колосья дикой пшеницы, глиняный горшок с ручками, бабочка
    for (let i = 0; i < 9; i++) { const r = rng(41580 + i), bx = -120 + i * 34, sw = Math.sin(t * 1.4 + i) * 10; pencil(spline([[bx, 2040], [bx + sw * 0.5, 1820], [bx + sw, 1640 - r() * 80]], false, 10), { w: 4, col: '#c8a050', pass2: false });
      for (let k = 0; k < 5; k++) ell(bx + sw + 4 * (k % 2 ? 1 : -1), 1650 - r() * 80 + k * 18, 7, 12, { wash: '#e8c070', washA: 1, w: 1, col: '#8a6a20' }); }
    push(1110, 2000, 1.4, 0.05); const pt = blob([[-120, 0], [-150, -120], [-110, -220], [110, -220], [150, -120], [120, 0]], { wash: CTV.clay, washA: 1, w: 3, col: CTV.clayD, key: 41600 }); shadeG(pt.path, -150, 0, 150, 0, CTV.clayD, 0.5);
    for (let k = 0; k < 3; k++) pencil(spline([[-140, -150 + k * 26], [0, -140 + k * 26], [140, -150 + k * 26]], false, 10), { w: 3, col: CTV.clayD, a: 0.6, pass2: false }); pop();
    const bt = t * 0.8; push(820 + Math.sin(bt) * 80, 1200 + Math.cos(bt * 1.3) * 60, 1); const fw = Math.abs(Math.sin(t * 14)); for (const sd of [-1, 1]) ell(sd * 10 * fw, 0, 12 * fw + 2, 9, { wash: '#f8d060', washA: 1, w: 1, col: '#6a4a10' }); pop();   // бабочка
  }
  WORLD.neolith = (t, u, cat) => {
    lay(20, () => { sky(t); });
    lay(9, () => { field(t); birds(t); });
    lay(6.5, () => { longhouse(t); });
    lay(3.4, () => { pen(t); motes(20, [-500, 700, 1400, 1300], '#ffe0a0', t, 41610, { sp: 1.5, sz: 2.4, a: 0.4, wob: 20 }); rays(1300, 760, 2.7, 0.6, 1500, 'rgba(255,210,140,1)', 0.08, 6, t); });
    lay(1, () => { const gr = rect(-800, 1500, 2700, 700, { wash: '#6a6a32', washA: 1, w: 2, col: '#1a1a0a', key: 41620 }); hatch(gr.path, gr.bb, { gap: 9, a: 0.2, col: '#3a3a14', ang: 1.2, key: 41621 });
      lightPool(520, 1470, 560, 120, 'rgba(255,210,140,1)', 0.32); bench(t); cat(); castShadow(760, 1660, 260, 160, 0.3, 0.28); loupe(t); });
    lay(0.7, () => { front(t); moodDark(560, 1000, 640, 1500, '#1a0e08', 0.28); });
  };
  DIR.neolith = {
    outfit: 'neoT', light: { side: 1, rim: '#ffc890' }, grade: ['#ff9a50', 0.07],
    act: () => [[S0.neolith, 'talk'], [EV.ne_sieve, 'proud'], [EV.ne_fat, 'awe'], [EV.ne_pour, 'talk'], [EV.ne_whey, 'grin'], [EV.ne_curd, 'proud']],
    pose: (t, u, b) => { const pour = pourK(t) > 0.3, tap = t > EV.ne_sieve - 0.1 && t < EV.ne_sieve + 0.5, show = t > EV.ne_curd;
      return Object.assign(b, { x: 760, y: 1650, s: 1.15, flip: true, look: pour ? [-0.9, 0.6] : t > EV.ne_pore && t < EV.ne_pour ? [-0.9, -0.2] : show ? [0, 0] : [-0.4, 0.2],
        hand: pour ? [168, -300] : tap ? [170, -246] : show ? [140, -330] : [110, -230], handF: show ? [-120, -250] : [-90, -210],
        prop: pour ? 'jugP' : show ? 'curdP' : null, propAng: pour ? -1.3 + Math.sin(t * 3) * 0.05 : 0, tailUp: t > EV.ne_fat && t < EV.ne_fat + 1, walk: 0 }); },
    afterCat: (t, u, P) => { const k = pourK(t); if (k > 0.3) { const hx = P.x - 168 * P.s - 70, hy = P.y - 300 * P.s + 10;   // струя густого кислого молока в сито
      pencil(spline([[hx, hy], [hx - 40, hy + 60], [SX + 10, SY - 150]], false, 12), { w: 14 * k, col: CTV.milk, pass2: false }); pencil(spline([[hx - 4, hy + 4], [hx - 42, hy + 60], [SX + 6, SY - 150]], false, 12), { w: 4 * k, col: '#ffffff', a: 0.7, pass2: false });
      for (let i = 0; i < 4; i++) { const r = rng(41630 + i); ell(SX - 30 + r() * 60, SY - 150 + Math.sin(t * 8 + i) * 4, 10 + r() * 6, 5, { wash: CTV.milk, washA: 0.9, line: false }); } } },
    cam: () => [[S0.neolith, 560, 1100, 0.22], [EV.ne_sieve, 540, 1150, 0.3], [EV.ne_pour, 560, 1180, 0.34], [S1.neolith, 580, 1170, 0.36]]
  };
  TRANS_IN.neolith = { a: 0.05, b: 0.65, runA: 1, fx(k, t, A, B) {      // кадр хука закрывает глиняное сито: дырочки растут — сквозь них неолит
    drawBuf(B, 1.08 - 0.08 * k, 540, 960); const cover = sm(clamp(k / 0.25)), grow = sm(clamp((k - 0.2) / 0.75)), hole = new Path2D();
    const R = 46 + grow * 330; for (let j = -1; j < 12; j++) for (let i = -1; i < 7; i++) { const cx = i * 180 + (j % 2) * 90, cy = j * 170; hole.moveTo(cx + R, cy); hole.ellipse(cx, cy, R, R * 0.92, 0, 0, 6.283); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const disk = new Path2D(); disk.rect(0, 0, 1080, 1920); disk.addPath(hole); ctx.clip(disk, 'evenodd');
    ctx.globalAlpha = 1; drawBuf(A, 1 + 0.06 * k, 540, 960, 1 - cover); ctx.globalAlpha = cover; ctx.fillStyle = '#b8693a'; ctx.fillRect(0, 0, 1080, 1920);
    const g = ctx.createRadialGradient(540, 960, 200, 540, 960, 1200); g.addColorStop(0, 'rgba(255,200,140,0.2)'); g.addColorStop(1, 'rgba(60,20,4,0.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
    if (cover > 0.5) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = cover * (1 - grow * 0.8); ctx.strokeStyle = '#5e2e12'; ctx.lineWidth = 6; ctx.stroke(hole); ctx.restore(); } } };
})();
