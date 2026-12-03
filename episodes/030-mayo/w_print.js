/* 030 — `print`: «Но в книгах соус появляется лишь через полвека — и пишут его кто как!»
   Парижская книжная лавка-типография начала XIX в.: печатный станок с винтом, стеллажи книг до потолка с лестницей, наборщик у кассы со шрифтами,
   продавщица с кулинарной книгой, покупатель с тростью, окно на мокрую улицу с фонарём. Том — сыщик (sleuth) с лупой над огромной раскрытой поваренной книгой.
   По словам: «Но» — Том поднимает палец; «книгах» — книга-герой распахивается; «появляется» — на странице проступает «sauce …»; «полвека» — отрывной
   календарь листает 1756 → 1806, плашка «+ 50 лет»; «пишут» — листы вылетают из станка; «кто как!» — на летящих листах разные написания, наборщик
   чешет затылок. Пауза-гэг: Том чешет лоб лупой. Главный свет — масляная лампа над книгой; второй — холодное окно. Переход В сцену: жёлтая клякса
   желтка растекается по кадру и открывает лавку. */
(() => {
  EV.pr_no = wtw('s3', 'Но');
  EV.pr_book = wtw('s3', 'книгах');
  EV.pr_app = wtw('s3', 'появляется');
  EV.pr_50 = wtw('s3', 'полвека');
  EV.pr_write = wtw('s3', 'пишут');
  EV.pr_who = wtw('s3', 'кто');
  EV.pr_gag = LE('s3') + 0.05;
  KEYW.push('полвека');
  const SP = ['mahonnaise', 'magnonnaise', 'bayonnaise', 'mayonnaise', 'mahonesa'];

  function shop(t) {                                                      // стены-стеллажи с книгами, лестница, окно с дождём и фонарём, часы
    vgrad(-600, 1500, ['#2a1e16', '#3a2a1e', '#4a3424']); const r = rng(30501);
    for (let sh = 0; sh < 7; sh++) { const y = -420 + sh * 170; rect(-560, y + 150, 2300, 18, { wash: '#5a3a20', washA: 1, w: 1.6, col: '#2a1408' });
      let x = -540; while (x < 1700) { const w = 18 + r() * 22, h = 90 + r() * 50, c = ['#7a2a2a', '#2a4a3a', '#3a3a6a', '#8a6a2a', '#5a3a2a', '#2a2a2a'][Math.floor(r() * 6)]; if (x > 220 && x < 600 && sh > 1 && sh < 5) { x += w + 2; continue; } rect(x, y + 150 - h, w, h, { wash: c, washA: 1, w: 1, col: '#1a0e06' }); if (r() > 0.6) pencil([[x + 3, y + 150 - h + 14], [x + w - 3, y + 150 - h + 14]], { w: 2, col: '#d8a830', pass2: false }); x += w + 2; } }
    push(410, 300, 1); const w = rect(-180, -260, 360, 440, { wash: '#1a2a3a', washA: 1, w: 7, col: '#3a2410', key: 30502 }); ctx.save(); ctx.clip(w.path); vgrad(-260, 180, ['#1a2438', '#2a3a50']);
    for (let i = 0; i < 4; i++) rect(-170 + i * 90, -160 + (i % 2) * 40, 80, 340, { wash: '#2a3448', washA: 1, w: 1 }); windows(-160, -120, 320, 220, 4, 4, 30503, 0.5, '#ffd890', '#ffc070', 0.6);
    pencil([[100, 180], [100, -40]], { w: 5, col: '#1a1a1a', pass2: false }); ell(100, -50, 16, 20, { wash: '#ffd070', washA: 1, w: 1.4 }); glow(100, -50, 70, 'rgba(255,210,120,1)', 0.3);
    const rr = rng(hsh(FRAME, 30504)); for (let i = 0; i < 30; i++) { const x = -180 + rr() * 360, y = -260 + rr() * 440; pencil([[x, y], [x - 6, y + 22]], { w: 1.4, col: '#a8c0e0', a: 0.5, pass2: false }); } ctx.restore();
    pencil([[0, -260], [0, 180]], { w: 6, col: '#3a2410', pass2: false }); pencil([[-180, -40], [180, -40]], { w: 6, col: '#3a2410', pass2: false }); pop();
    push(-150, 700, 1, 0.12); pencil([[-60, -900], [-60, 600]], { w: 10, col: '#6a4424', pass2: false }); pencil([[60, -900], [60, 600]], { w: 10, col: '#6a4424', pass2: false }); for (let i = 0; i < 12; i++) pencil([[-60, -860 + i * 120], [60, -860 + i * 120]], { w: 8, col: '#6a4424', pass2: false }); pop();
  }
  function press(t) {                                                     // печатный станок: рама, винт, плита, стопка листов; листы вылетают на «пишут»
    push(1020, 1180, 1); const fr = rect(-150, -520, 30, 520, { wash: '#5a3a20', washA: 1, w: 2.6, col: '#1a0e06' }); rect(120, -520, 30, 520, { wash: '#5a3a20', washA: 1, w: 2.6, col: '#1a0e06' }); rect(-160, -560, 320, 50, { wash: '#6a4424', washA: 1, w: 2.6, col: '#1a0e06' });
    const turn = t > EV.pr_write ? Math.sin((t - EV.pr_write) * 6) : 0; rect(-14, -510, 28, 160, { wash: '#4a4a52', washA: 1, w: 2 }); push(0, -440, 1, turn * 0.6); pencil([[-140, 0], [140, 0]], { w: 10, col: '#3a3a40', pass2: false }); ell(-140, 0, 14, 14, { wash: '#6a4424', washA: 1, w: 1.4 }); ell(140, 0, 14, 14, { wash: '#6a4424', washA: 1, w: 1.4 }); pop();
    rect(-120, -350 + Math.abs(turn) * 30, 240, 40, { wash: '#6a6a72', washA: 1, w: 2 }); rect(-160, -250, 320, 60, { wash: '#6a4424', washA: 1, w: 2.4 }); for (let i = 0; i < 6; i++) rect(-110, -260 - i * 5, 220, 5, { wash: '#f4ecd8', washA: 1, w: 0.8, col: '#a89a80' }); pop();
    human(860, 1230, 1.05, t, { body: '#4a4a5a', legs: '#2a2a2a', hair: '#3a2010', face: t > EV.pr_who ? 'shock' : 'calm', armL: 'hold', armR: t > EV.pr_who ? 'up' : 'hold', seed: 30510, flip: -1, belt: '#2a2a2a' });
  }
  function folk(t) {                                                      // продавщица с книгой, покупатель с тростью, мальчишка-посыльный
    human(-40, 1220, 1.05, t, { body: '#6a2a4a', legs: '#6a2a4a', long: 1, hair: '#8a4a20', face: t > EV.pr_50 ? 'shock' : 'smile', armL: 'hold', armR: 'hold', seed: 30511, look: 0.4 });
    push(10, 1000, 1); rect(-40, -30, 80, 60, { wash: '#7a2a2a', washA: 1, w: 2 }); txt('CUISINE', 0, 6, 14, { font: 'Osw', col: '#d8a830' }); pop();
    human(200, 1240, 1.0, t, { body: '#2a3a2a', legs: '#c8b898', hair: '#d8d8d8', face: t > EV.pr_write ? 'grin' : 'calm', armL: 'hold', armR: 'down', seed: 30512, prop: 'stick', hat: 'merchant', hatCol: '#1a1a1a' });
  }
  function book(t) {                                                      // огромная поваренная книга-герой: распахивается, рецепт проступает, клякса, закладка
    const op = sm(clamp((t - EV.pr_book) / 0.5)); push(420, 1470, 1);
    const L = poly([[-340 * op, -20], [-330 * op, -240], [0, -220], [0, 0]], { wash: '#f4ead0', washA: 1, w: 2.4, col: '#6a5a3a', key: 30520 }); const R = poly([[0, 0], [0, -220], [330, -240], [340, -20]], { wash: '#f8f0dc', washA: 1, w: 2.4, col: '#6a5a3a', key: 30521 });
    shadeG(R.path, 0, 0, 120, 0, '#c8b898', 0.35); rect(-350, -20, 700, 30, { wash: '#6a2a1a', washA: 1, w: 2 });
    if (op > 0.5) { txt('LE CUISINIER', -170 * op, -200, 22, { font: 'Osw', col: '#4a2a10' }); for (let i = 0; i < 8; i++) pencil([[-300 * op, -170 + i * 20], [-40, -170 + i * 20]], { w: 2, col: '#8a7a64', a: 0.6, pass2: false });
      const ap = clamp((t - EV.pr_app) / 0.6); txt('Sauce à la', 170, -180, 26, { font: 'Hand', col: '#2a1a0a', a: ap }); const sp = t > EV.pr_who ? SP[Math.floor(t * 4) % 4] : 'magnonnaise'; txt(sp, 170, -140, fitSize(sp, 34, 'Hand', 280), { font: 'Hand', col: '#8a1a1a', a: ap });
      for (let i = 0; i < 5; i++) pencil([[40, -100 + i * 18], [300, -100 + i * 18]], { w: 2, col: '#8a7a64', a: 0.5, pass2: false }); blob([[250, -50], [270, -66], [290, -50], [276, -36]], { wash: MY.yolk, washA: 0.7, line: false }); }
    pencil([[60, -230], [70, 30]], { w: 8, col: '#c8201a', pass2: false }); pop();
    push(170, 1430, 1); ell(0, 0, 40, 14, { wash: '#2a2a2a', washA: 1, w: 1.6 }); pencil([[0, -10], [30, -110]], { w: 3, col: '#3a2a1a', pass2: false }); blob([[30, -120], [46, -70], [36, -40], [24, -80]], { wash: '#f8f4ec', washA: 1, w: 1.2 }); pop();
  }
  function calendar(t) {                                                  // отрывной календарь: 1756 → 1806 на «полвека», листки падают; плашка «+50 лет»
    if (t < EV.pr_book || t > EV.pr_write) return; const q = clamp((t - EV.pr_50) / 0.9), yr = Math.round(lerp(1756, 1806, sm(q)));
    push(700, 860, popK(t, EV.pr_book, 0.35), 0.03); rect(-110, -100, 220, 200, { wash: '#f8f4ec', washA: 1, w: 3, col: '#2b2622' }); rect(-110, -100, 220, 50, { wash: '#a8201a', washA: 1, w: 2 }); txt('ANNÉE', 0, -64, 26, { font: 'Osw', col: '#ffffff' }); txt(String(yr), 0, 50, 70, { font: 'Osw', col: '#2b2622' }); hudBox('календарь', -110, -100, 110, 100); pop();
    if (q > 0 && q < 1) { const r = rng(hsh(FRAME, 30530)); for (let i = 0; i < 4; i++) { push(700 + (r() - 0.5) * 300, 960 + r() * 300, 0.5, r() * 3); rect(-110, -100, 220, 200, { wash: '#f8f4ec', washA: 0.9, w: 2 }); pop(); } }
  }
  function sheets(t) {                                                    // на «пишут» из станка летят листы с разными написаниями
    if (t < EV.pr_write) return; for (let i = 0; i < 5; i++) { const q = clamp((t - EV.pr_write - i * 0.22) / 1.6); if (q <= 0) continue;
      const x = lerp(980, 150 + i * 160, q), y = lerp(950, 300 + (i % 2) * 120, q) + Math.sin(q * 6 + i) * 30; push(x, y, 0.9, Math.sin(q * 5 + i) * 0.4); rect(-90, -60, 180, 120, { wash: '#f8f0dc', washA: 1, w: 2, col: '#6a5a3a' }); txt(SP[i], 0, 10, fitSize(SP[i], 30, 'Hand', 160), { font: 'Hand', col: i === 3 ? '#1a4a1a' : '#8a1a1a' }); pop(); }
  }
  function lamp(t) {                                                      // масляная лампа над книгой — главный свет
    push(400, 420, 1); pencil([[0, -400], [0, 0]], { w: 3, col: '#2a2a2a', pass2: false }); blob([[-60, 60], [-40, 0], [40, 0], [60, 60]], { wash: '#2a4a3a', washA: 1, w: 2 }); blob([[-24, 60], [-30, 120], [30, 120], [24, 60]], { wash: '#f8e8b0', washA: 0.8, w: 1.6 }); ell(0, 100, 8, 14, { wash: '#ffd070', washA: 1, line: false }); glow(0, 100, 150, 'rgba(255,200,110,1)', 0.32); pop();
  }
  WORLD.print = (t, u, cat) => {
    lay(12, () => { shop(t); haze('#5a4030', 0.05); });
    lay(3.6, () => { folk(t); press(t); });
    lay(1.8, () => { lamp(t); });
    lay(1, () => { lightPool(420, 1460, 620, 110, 'rgba(255,200,120,1)', 0.32); book(t); cat(); castShadow(740, 1450, 240, 140, 0.5, 0.24); calendar(t); });
    lay(0.8, () => { sheets(t); });
    lay(0.62, () => { push(1230, 1900, 1.4); for (let i = 0; i < 5; i++) rect(-90, -i * 44, 180 - i * 8, 40, { wash: ['#7a2a2a', '#2a4a3a', '#3a3a6a', '#8a6a2a', '#5a3a2a'][i], washA: 1, w: 2, col: '#1a0e06' }); pop(); push(-150, 1880, 1.3); rect(-100, -200, 200, 200, { wash: '#6a4424', washA: 1, w: 3, col: '#1a0e06' }); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) rect(-90 + i * 46, -190 + j * 46, 40, 40, { wash: '#4a2a14', washA: 1, w: 1 }); pop();
      motes(18, [0, 300, 1100, 1300], '#ffe8b0', t, 30540, { sp: 2, sz: 3, a: 0.45, wob: 3 }); moodDark(500, 1000, 560, 1500, '#0a0604', 0.45); });
  };
  DIR.print = {
    outfit: 'sleuth', light: { side: -1, rim: '#ffd8a0' }, grade: ['#d0a070', 0.07],
    act: () => [[S0.print, 'suspicious'], [EV.pr_book, 'awe'], [EV.pr_50, 'shock'], [EV.pr_write, 'sideeye'], [EV.pr_who, 'annoyed'], [EV.pr_gag, 'suspicious']],
    pose: (t, u, b) => { const no = t > EV.pr_no && t < EV.pr_book, gag = t > EV.pr_gag; return Object.assign(b, { x: 780, y: 1640, s: 1.14, flip: true, look: t > EV.pr_write && t < EV.pr_gag ? [-0.4, -0.8] : [-0.7, 0.5], hand: gag ? [60, -400 + Math.sin(t * 14) * 10] : no ? [120, -430] : [250, -300], handF: [-90, -240], point: no ? 1 : undefined, prop: 'magnGP', propAng: gag ? -1.4 : -0.6, sweat: t > EV.pr_who }); },
    hud: t => infoPlate(t, EV.pr_write - 0.1, S1.print - 0.15, { kind: 'list', title: 'КАК ПИСАЛИ', rows: [['mahonnaise', 'от Маона', '#2a4aa8'], ['bayonnaise', 'от Байонны?', '#a82a2a'], ['mayonnaise', 'прижилось', '#3a7a3a']], x: 690, y: 700 }),
    cam: () => [[S0.print, 560, 1120, 0.22], [EV.pr_book, 580, 1180, 0.26], [EV.pr_50, 620, 1060, 0.26], [EV.pr_write, 600, 980, 0.24], [S1.print, 620, 1120, 0.28]]
  };
  // переход: клякса желтка растекается из центра книги неровной кляксой и открывает лавку
  TRANS_IN.print = { a: 0.2, b: 0.5, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), R = e * 1400; drawBuf(A, 1, 540, 960);
    scr(() => { const pts = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, w = 1 + 0.25 * Math.sin(i * 2.7) + 0.15 * Math.sin(i * 5.1); pts.push([540 + Math.cos(a) * R * w, 1100 + Math.sin(a) * R * w]); }
      const P = pathOf(spline(pts, true, 4)); ctx.save(); ctx.clip(P); drawBuf(B, 1, 540, 960); ctx.restore(); pencil(spline(pts, true, 4), { w: 30 * (1 - e) + 4, col: MY.yolk, a: 0.9 * (1 - e * 0.6), pass2: false }); });
  } };
})();
