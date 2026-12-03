/* 031 — `frank`: «Сначала была сосиска: франкфуртер — из Франкфурта, «винер» — из Вены.»
   XIX век, мясная лавка на развилке: слева — фахверковые дома Франкфурта (собор с башней, красные черепицы), справа — венская улица (шпиль
   собора с ромбической крышей, кофейня, вальсирующая пара). В центре — прилавок мясника: связки сосисок, весы, колода с тесаком, свиной окорок.
   Том — баварский мясник (bavarian) с вилкой и сосиской. По словам: «сосиска» — с крюка падает связка, качается; «франкфуртер» — на левой
   стороне загорается вывеска FRANKFURT, длинная красная сосиска выезжает влево; «Франкфурта» — дым из труб; «винер» — правая сторона: вывеска
   WIEN, пара кружится, бледная тонкая «винер» выезжает вправо; «Вены» — дорожный указатель вертится. Главный свет — утреннее солнце слева
   (лучи через переулок), второй — тёплая лампа в лавке. Переход В сцену: булка хот-дога закрывается сверху и снизу, как створки, и раскрывается. */
(() => {
  EV.fr_saus = wtw('s1', 'сосиска:');
  EV.fr_frank = wtw('s1', 'франкфуртер');
  EV.fr_ffm = wtw('s1', 'Франкфурта,');
  EV.fr_wien = wtw('s1', '«винер»');
  EV.fr_vienna = wtw('s1', 'Вены.');
  SHAKES.push([EV.fr_saus + 0.1, 0.12, 4]);
  KEYW.push('франкфуртер', '«винер»');

  function towns(t) {                                                     // дальний план: Франкфурт (фахверк, собор) слева и Вена (шпиль, кофейня) справа
    vgrad(-700, 1000, ['#8ab8e0', '#c8dcec', '#f4e8c8']); const r = rng(31301);
    for (let i = 0; i < 4; i++) { const x = ((i * 520 + t * 10) % 2400) - 600; blob([[x, -500], [x + 140, -540], [x + 320, -520], [x + 380, -480], [x + 60, -470]], { wash: '#ffffff', washA: 0.7, line: false }); }
    push(-60, 700, 1); rect(-50, -900, 100, 900, { wash: '#b8684a', washA: 1, w: 2.4, col: '#4a2010' }); poly([[-60, -900], [0, -1100], [60, -900]], { wash: '#3a5a4a', washA: 1, w: 2 }); for (let i = 0; i < 6; i++) rect(-24, -820 + i * 120, 48, 70, { wash: '#2a1a10', washA: 1, w: 1.4 }); pop();
    for (let i = 0; i < 4; i++) { const x = -420 + i * 150, h = 380 + (i % 2) * 70; push(x, 720, 1); rect(-70, -h, 140, h, { wash: '#f4ead4', washA: 1, w: 2.4, col: '#4a2a14', key: 31310 + i }); poly([[-80, -h], [0, -h - 130], [80, -h]], { wash: '#a8402a', washA: 1, w: 2 });
      for (let j = 0; j < 4; j++) { pencil([[-70, -h + j * 90 + 40], [70, -h + j * 90 + 40]], { w: 5, col: '#5a3418', pass2: false }); pencil([[-70, -h + j * 90 + 40], [70, -h + j * 90 + 130]], { w: 4, col: '#5a3418', pass2: false }); rect(-40, -h + j * 90 + 54, 30, 40, { wash: '#6a8aa8', washA: 1, w: 1 }); rect(10, -h + j * 90 + 54, 30, 40, { wash: '#6a8aa8', washA: 1, w: 1 }); } pop(); }
    if (t > EV.fr_ffm) for (let i = 0; i < 3; i++) { const q = (t * 0.4 + i / 3) % 1; ell(-360 + i * 150 + q * 30, 200 - q * 260, 20 + q * 40, 16 + q * 30, { wash: '#e8e4dc', washA: 0.5 * (1 - q), line: false }); }
    push(1240, 700, 1); rect(-60, -760, 120, 760, { wash: '#d8c8a8', washA: 1, w: 2.4, col: '#5a4a30' }); poly([[-70, -760], [0, -1160], [70, -760]], { wash: '#c8a040', washA: 1, w: 2 }); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) poly([[-40 + j * 40, -800 - i * 60], [-20 + j * 40, -820 - i * 60], [j * 40, -800 - i * 60], [-20 + j * 40, -780 - i * 60]], { wash: i % 2 ? '#2a6a4a' : '#e8c040', washA: 1, line: false }); pop();
    for (let i = 0; i < 3; i++) { const x = 880 + i * 200; push(x, 720, 1); rect(-90, -440, 180, 440, { wash: ['#f0e0b0', '#e8d0c0', '#f4ecd8'][i], washA: 1, w: 2.4, col: '#6a5a40', key: 31320 + i }); for (let j = 0; j < 3; j++) for (let k = 0; k < 2; k++) { rect(-60 + k * 70, -400 + j * 120, 50, 70, { wash: '#4a6a88', washA: 1, w: 1.4 }); pencil([[-64 + k * 70, -404 + j * 120], [-6 + k * 70, -404 + j * 120]], { w: 4, col: '#8a7a5a', pass2: false }); } pop(); }
    shaft(-200, -300, 360, 1400, -0.5, 'rgba(255,240,200,1)', 0.12);
  }
  function lanes(t) {                                                     // средний план: вывески городов, вальсирующая пара (Вена), подмастерье с тележкой (Франкфурт)
    const L = t > EV.fr_frank, R = t > EV.fr_wien;
    push(300, 600, L ? popK(t, EV.fr_frank, 0.35) : 0.001); rect(-150, -40, 300, 80, { wash: '#2a2a2a', washA: 1, w: 3, col: '#f0c040' }); txt('FRANKFURT', 0, 18, 44, { font: 'Osw', col: '#f0c040' }); hudBox('вывеска FRANKFURT', -150, -40, 150, 40); pop();
    push(800, 600, R ? popK(t, EV.fr_wien, 0.35) : 0.001); rect(-110, -40, 220, 80, { wash: '#f4ecd8', washA: 1, w: 3, col: '#c8201a' }); txt('WIEN', 0, 18, 50, { font: 'Osw', col: '#c8201a' }); hudBox('вывеска WIEN', -110, -40, 110, 40); pop();
    human(-140, 1060, 0.9, t, { body: '#5a3a2a', legs: '#3a2a1a', hair: '#c8a060', face: L ? 'grin' : 'calm', armL: 'hold', armR: L ? 'wave' : 'hold', seed: 31330, hat: 'cap', hatCol: '#3a3a3a' }); push(40, 1060, 0.8); rect(-80, -90, 160, 70, { wash: '#8a5a30', washA: 1, w: 2 }); ell(-50, -10, 26, 26, { wash: '#5a3a1a', washA: 1, w: 2 }); ell(50, -10, 26, 26, { wash: '#5a3a1a', washA: 1, w: 2 }); sausageLink(0, -150, 0.5, t, { n: 4, key: 31331 }); pop();
    const sp = R ? (t - EV.fr_wien) * 3 : 0; push(1080, 1060, 0.9); for (const [d, c, l] of [[-1, '#2a2a3a', 0], [1, '#e8a0b8', 1]]) human(Math.cos(sp) * 50 * d, 0, 1, t, { body: c, legs: c, long: l, hair: l ? '#e8c050' : '#2a1a0a', face: 'smile', armL: 'up', armR: 'hold', seed: 31332 + l, flip: Math.cos(sp) * d > 0 ? -1 : 1 }); pop();
    if (R) for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; txt('♪', 1020 + i * 50, 700 - q * 120, 40, { col: '#4a3a6a', a: 1 - q }); }
  }
  function shop(t) {                                                      // лавка: навес, крюки со связками, весы, колода с тесаком, окорок, прилавок; указатель FRANKFURT ← → WIEN
    push(560, 250, 1); for (let i = 0; i < 11; i++) poly([[-520 + i * 95, 0], [-520 + i * 95 + 95, 0], [-520 + i * 95 + 80, 70], [-520 + i * 95 + 15, 70]], { wash: i % 2 ? '#f4ecd8' : '#2a6a3a', washA: 1, w: 1.6 }); rect(-520, -30, 1045, 34, { wash: '#5a3418', washA: 1, w: 2 }); pop();
    pencil([[60, 380], [1060, 380]], { w: 6, col: '#4a4a4a', pass2: false }); for (let i = 0; i < 5; i++) { const fall = i === 2 && t > EV.fr_saus ? 0 : 0; if (i === 2 && t < EV.fr_saus) continue; sausageLink(160 + i * 200, 500 + fall, 1.0, t, { n: 4 + (i % 2), ph: i, kind: i % 2 ? 'wiener' : undefined, key: 31340 + i * 10 }); }
    push(240, 1180, 1); pencil([[0, 0], [0, -180]], { w: 6, col: '#6a6a6a', pass2: false }); pencil([[-110, -180], [110, -180]], { w: 6, col: '#6a6a6a', pass2: false }); for (const sx of [-110, 110]) { pencil([[sx, -180], [sx - 40, -100]], { w: 2, col: '#6a6a6a', pass2: false }); pencil([[sx, -180], [sx + 40, -100]], { w: 2, col: '#6a6a6a', pass2: false }); ell(sx, -100, 50, 12, { wash: '#c8a040', washA: 1, w: 2 }); } sausage(-110, -116, 0.4, t, { len: 180, key: 31360 }); pop();
    push(880, 1200, 1); ell(0, 0, 120, 40, { wash: '#8a5a30', washA: 1, w: 2.4 }); rect(-120, 0, 240, 120, { wash: '#7a4a24', washA: 1, w: 2.4 }); for (let i = 0; i < 5; i++) pencil(ellPts(0, 0, 20 + i * 20, 6 + i * 6, 0, 0, 20), { w: 1.4, col: '#5a3418', pass2: false }); push(30, -40, 1, -0.4); rect(-10, -100, 20, 80, { wash: '#4a2a10', washA: 1, w: 1.6 }); rect(-60, -170, 120, 80, { wash: '#c8ccd2', washA: 1, w: 2 }); pop(); pop();
    push(560, 1240, 1); const sg = Math.sin((t - EV.fr_vienna) * 10) * (t > EV.fr_vienna && t < EV.fr_vienna + 0.8 ? 0.5 : 0); pencil([[0, 0], [0, -280]], { w: 10, col: '#6a4a24', pass2: false }); push(0, -250, 1, sg); poly([[-170, -24], [-200, 0], [-170, 24], [0, 24], [0, -24]], { wash: '#f4e6c8', washA: 1, w: 2.4 }); txt('FRANKFURT', -90, 10, 26, { font: 'Osw', col: '#2a2a2a' }); pop(); push(0, -190, 1, -sg); poly([[170, -24], [200, 0], [170, 24], [0, 24], [0, -24]], { wash: '#f4e6c8', washA: 1, w: 2.4 }); txt('WIEN', 90, 10, 28, { font: 'Osw', col: '#c8201a' }); pop(); hudBox('указатель', -200, -280, 200, -166); pop();
  }
  function counter(t) {                                                   // прилавок: сосиски выезжают на «франкфуртер» (влево) и «винер» (вправо), горчица в горшке, хлеб
    const c = rect(-300, 1440, 1700, 600, { wash: '#7a5030', washA: 1, w: 3, col: '#2a1408', key: 31370 }); shadeG(c.path, 0, 1440, 0, 1800, '#2a1408', 0.4); for (let i = 0; i < 6; i++) pencil([[-300, 1470 + i * 50], [1400, 1472 + i * 50]], { w: 2, col: '#4a2a10', a: 0.6, pass2: false });
    const fq = t > EV.fr_frank ? sm(clamp((t - EV.fr_frank) / 0.5)) : 0, wq = t > EV.fr_wien ? sm(clamp((t - EV.fr_wien) / 0.5)) : 0;
    sausage(560 - fq * 300, 1430, 1, t, { len: 300, key: 31371 }); sausage(560 + wq * 200, 1470, 0.9, t, { len: 260, kind: 'wiener', key: 31372 });
    push(60, 1460, 1); ell(0, 0, 60, 18, { wash: '#8a6a4a', washA: 1, w: 2 }); blob([[-56, 0], [-50, -90], [50, -90], [56, 0]], { wash: '#c8a878', washA: 1, w: 2 }); ell(0, -90, 50, 14, { wash: HD.must, washA: 1, w: 1.6 }); pencil([[10, -90], [40, -150]], { w: 5, col: '#8a6a3a', pass2: false }); pop();
    push(1000, 1490, 1); blob([[-110, 0], [-100, -60], [0, -80], [100, -60], [110, 0]], { wash: '#c8883a', washA: 1, w: 2.4, col: '#5a3010' }); for (let i = 0; i < 4; i++) pencil([[-70 + i * 46, -60], [-50 + i * 46, -20]], { w: 3, col: '#8a5a20', pass2: false }); pop();
  }
  WORLD.frank = (t, u, cat) => {
    lay(18, () => { towns(t); haze('#f4e8c8', 0.06); });
    lay(4, () => { lanes(t); });
    lay(2, () => { shop(t); glow(880, 900, 160, 'rgba(255,220,150,1)', 0.15); hatch(pathOf([[-300, 380], [1400, 380], [1400, 1440], [-300, 1440]]), bbOf([[-300, 380], [1400, 1440]]), { gap: 28, a: 0.05, col: '#5a3418', ang: 0.8, key: 31390 }); });
    lay(1, () => { lightPool(560, 1460, 720, 130, 'rgba(255,220,150,1)', 0.3); cat(); counter(t); castShadow(760, 1450, 260, 120, 0.5, 0.25); });
    lay(0.65, () => { push(-170, 1900, 1.4); sausageLink(0, -360, 1, t, { n: 5, key: 31380 }); pop(); push(1260, 1940, 1.5); ell(0, -60, 110, 70, { wash: '#d88a6a', washA: 1, w: 3, col: '#5a2a1a' }); ell(30, -80, 30, 20, { wash: '#f4d8c8', washA: 1, w: 1.4 }); pop();
      motes(14, [0, 300, 1100, 1300], '#fff0c8', t, 31381, { sp: 3, sz: 3, a: 0.35, wob: 4 }); moodDark(560, 1000, 560, 1500, '#140a04', 0.36); });
  };
  DIR.frank = {
    outfit: 'bavarian', light: { side: -1, rim: '#fff0c8' }, grade: ['#ffd090', 0.05],
    act: () => [[S0.frank, 'talk'], [EV.fr_saus, 'awe'], [EV.fr_frank, 'proud'], [EV.fr_wien, 'grin'], [EV.fr_vienna, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: 760, y: 1610, s: 1.15, flip: true, look: t > EV.fr_frank && t < EV.fr_wien ? [-0.9, -0.2] : t > EV.fr_wien ? [0.7, -0.2] : [-0.3, 0.3], hand: t > EV.fr_frank && t < EV.fr_wien ? [260, -320] : [170, -260], handF: t > EV.fr_wien ? [-200, -330] : [-90, -230], prop: 'sausForkP', propAng: 0 }),
    cam: () => [[S0.frank, 560, 1080, 0.22], [EV.fr_frank, 480, 1060, 0.24], [EV.fr_wien, 640, 1060, 0.24], [S1.frank, 620, 1120, 0.27]],
    hud: t => infoPlate(t, EV.fr_frank - 0.1, S1.frank - 0.15, { kind: 'swap', title: 'ДВЕ СОСИСКИ', a: 'ФРАНКФУРТ', b: 'ВЕНА', ia: (s, tt) => INGR_C31.saus(s, tt), ib: (s, tt) => INGR_C31.wiener(s, tt), tb: EV.fr_wien, y: 760 })
  };
  // переход: две половинки булки съезжаются сверху и снизу (кадр зажат, как сосиска), затем расходятся — уже новая сцена
  TRANS_IN.frank = { a: 0.3, b: 0.45, runA: 0.45, fx(k, t, A, B) {
    const c = k < 0.5 ? sm(k * 2) : sm((1 - k) * 2); drawBuf(k < 0.5 ? A : B, 1, 540, 960); const h = c * 980;
    scr(() => { for (const [y0, dir] of [[0, 1], [1920, -1]]) { ctx.save(); const top = dir > 0 ? y0 - 200 + h : y0 + 200 - h; ctx.translate(540, top); ctx.scale(1, dir); const g = ctx.createLinearGradient(0, -260, 0, 40); g.addColorStop(0, '#b87a34'); g.addColorStop(0.7, '#e8b468'); g.addColorStop(1, '#f8e0a8'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-700, -1400); ctx.lineTo(700, -1400); ctx.lineTo(700, -60); ctx.quadraticCurveTo(0, 60, -700, -60); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#7a4a1a'; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = '#f8f0d8'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.ellipse(-600 + i * 70, -140 - (i % 3) * 40, 6, 3, 0.3, 0, 6.283); ctx.fill(); } ctx.restore(); } });
  } };
})();
