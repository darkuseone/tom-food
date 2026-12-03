/* 031 — `coney`: «1867-й, Кони-Айленд. Немец Фельтман продаёт сосиски в булке прямо с тележки.»
   Пляж Кони-Айленда 1867: дюны, море, купальные кабинки на колёсах, деревянный пирс, дамы с зонтиками, мальчишка с воздушным змеем, лодка.
   Чарльз Фельтман (усы, фартук, котелок) у тележки-печки с котлом сосисок; Том — немецкий эмигрант (emigA) помогает. По словам: «1867-й» —
   волна, чайки; «Кони-Айленд» — деревянная табличка CONEY ISLAND; «Фельтман» — звонит в колокольчик; «сосиски» — щипцы достают сосиску из
   котла, пар; «булке» — сосиска ложится в булку и летит к даме; «тележки» — тележка катится, колёса крутятся. Главный свет — полуденное солнце
   (блики на воде, резкие тени), второй — огонь печки. Переход В сцену: огромное спицевое колесо тележки прокатывается через кадр, открывая новую сцену. */
(() => {
  EV.cn_year = wtw('s2', '1867-й,');
  EV.cn_coney = wtw('s2', 'Кони-Айленд.');
  EV.cn_felt = wtw('s2', 'Фельтман');
  EV.cn_saus = wtw('s2', 'сосиски');
  EV.cn_bun = wtw('s2', 'булке');
  EV.cn_cart = wtw('s2', 'тележки.');
  SHAKES.push([EV.cn_cart + 0.05, 0.12, 4]);
  KEYW.push('Фельтман', 'булке');
  const roll = t => t > EV.cn_cart ? sm(clamp((t - EV.cn_cart) / 1.2)) * 120 : 0;

  function seaSky(t) {                                                    // дальний план: небо, солнце, море с бликами, парусник, лодка, маяк вдали
    vgrad(-700, 700, ['#6aa8d8', '#a8d0ec', '#e8f0f0']); ell(900, -440, 80, 80, { wash: '#fff8d8', washA: 1, w: 1.4 }); glow(900, -440, 220, 'rgba(255,250,210,1)', 0.35);
    for (let i = 0; i < 4; i++) { const x = ((i * 600 + t * 12) % 2600) - 700; blob([[x, -380 + i * 30], [x + 160, -420 + i * 30], [x + 340, -400 + i * 30], [x + 400, -370 + i * 30], [x + 80, -360 + i * 30]], { wash: '#ffffff', washA: 0.8, line: false }); }
    const sea = rect(-700, 200, 2600, 520, { wash: '#2a6a9a', washA: 1, line: false, key: 31401 }); shadeG(sea.path, 0, 200, 0, 720, '#1a4a7a', 0.5);
    for (let i = 0; i < 14; i++) { const y = 230 + i * 34, w = 400 - i * 10; pencil([[900 - w / 2 + Math.sin(t + i) * 20, y], [900 + w / 2 + Math.sin(t + i) * 20, y + 2]], { w: 4, col: '#f8f4d8', a: 0.5 - i * 0.03, pass2: false }); }
    const bx = ((t * 30) % 2400) - 500; push(bx, 250, 0.9); blob([[-120, 0], [120, 0], [90, 40], [-90, 40]], { wash: '#5a3a1a', washA: 1, w: 2 }); pencil([[0, 0], [0, -260]], { w: 5, col: '#3a2a1a', pass2: false }); poly([[4, -250], [140, -40], [4, -40]], { wash: '#f4f0e4', washA: 1, w: 2 }); poly([[-4, -230], [-110, -50], [-4, -50]], { wash: '#f0ece0', washA: 1, w: 2 }); pop();
    push(-260, 220, 0.6); rect(-30, -260, 60, 260, { wash: '#f8f4ec', washA: 1, w: 2 }); for (let i = 0; i < 3; i++) rect(-30, -230 + i * 70, 60, 26, { wash: '#2a2a2a', washA: 1, w: 1 }); ell(0, -280, 30, 24, { wash: '#ffe070', washA: 1, w: 2 }); pop();
    for (let i = 0; i < 5; i++) { const x = ((t * 70 + i * 260) % 1800) - 300, y = -200 + i * 40 + Math.sin(t * 3 + i) * 10; pencil(spline([[x - 20, y], [x - 8, y - 10], [x, y], [x + 8, y - 10], [x + 20, y]], false, 5), { w: 3, col: '#2a2a3a', pass2: false }); }
    if (t > EV.cn_year && t < EV.cn_year + 1.4) { const q = (t - EV.cn_year) / 1.4; pencil(spline([[-500, 700 - q * 30], [0, 660 - Math.sin(q * 3) * 40], [600, 690], [1600, 670]], false, 18), { w: 14, col: '#ffffff', a: 0.7 * (1 - q), pass2: false }); }
  }
  function beach(t) {                                                     // средний план: дюны, купальные кабинки, пирс, дамы с зонтиками, мальчик со змеем
    const sand = rect(-700, 700, 2600, 900, { wash: '#e8d4a0', washA: 1, w: 2, col: '#a8946a', key: 31410 }); shadeG(sand.path, 0, 700, 0, 1500, '#b8a070', 0.4); const r = rng(31411); for (let i = 0; i < 60; i++) ell(-600 + r() * 2400, 720 + r() * 700, 3, 2, { wash: '#b8a070', washA: 0.6, line: false });
    for (let i = 0; i < 5; i++) { const x = -360 + i * 180; push(x, 780, 0.8); rect(-60, -200, 120, 180, { wash: ['#c8342a', '#2a5aa8', '#f4ecd8'][i % 3], washA: 1, w: 2.4 }); for (let j = 0; j < 3; j++) pencil([[-60 + j * 40 + 20, -200], [-60 + j * 40 + 20, -20]], { w: 6, col: '#f8f4ec', a: 0.6, pass2: false }); poly([[-70, -200], [0, -250], [70, -200]], { wash: '#5a3a1a', washA: 1, w: 2 }); ell(-40, 0, 24, 24, { wash: '#5a3a1a', washA: 1, w: 2 }); ell(40, 0, 24, 24, { wash: '#5a3a1a', washA: 1, w: 2 }); pop(); }
    push(1060, 760, 1); rect(-200, -60, 600, 30, { wash: '#8a6a40', washA: 1, w: 2 }); for (let i = 0; i < 7; i++) pencil([[-180 + i * 90, -30], [-180 + i * 90, 80]], { w: 8, col: '#6a4a24', pass2: false }); pop();
    human(-60, 1000, 0.85, t, { body: '#f4e6e8', legs: '#f4e6e8', long: 1, hair: '#6a3a1a', face: t > EV.cn_bun ? 'grin' : 'smile', armL: 'up', armR: t > EV.cn_bun + 0.3 ? 'hold' : 'down', seed: 31412, hat: 'merchant', hatCol: '#f4ecd8' }); push(-60, 640, 0.85); pencil([[0, 0], [0, 120]], { w: 3, col: '#3a3a3a', pass2: false }); blob([[-110, 0], [0, -60], [110, 0]], { wash: '#e8a0b8', washA: 1, w: 2 }); pop();
    human(1100, 1000, 0.85, t, { body: '#3a3a5a', legs: '#2a2a2a', hair: '#2a1a0a', face: 'smile', armL: 'hold', armR: 'up', seed: 31413, beard: 1, hat: 'merchant', hatCol: '#2a2a2a', flip: -1 });
    human(920, 980, 0.6, t, { body: '#c8342a', legs: '#2a3a6a', hair: '#e8c050', face: 'grin', armL: 'up', armR: 'up', seed: 31414 }); pencil(spline([[920, 720], [980, 500], [1060, 300]], false, 10), { w: 1.4, col: '#3a3a3a', pass2: false }); push(1060 + Math.sin(t * 2) * 20, 290, 1, Math.sin(t * 3) * 0.2); poly([[0, -60], [40, 0], [0, 70], [-40, 0]], { wash: '#f0c020', washA: 1, w: 2 }); pop();
    if (t > EV.cn_coney && t < EV.cn_saus - 0.15) { const k = popK(t, EV.cn_coney, 0.35); push(620, 780, k * 0.9, -0.05); pencil([[0, 60], [0, 260]], { w: 10, col: '#6a4a24', pass2: false }); rect(-170, -40, 340, 100, { wash: '#e8d0a0', washA: 1, w: 3, col: '#5a3418' }); txt('CONEY ISLAND', 0, 26, 42, { font: 'Osw', col: '#5a3418' }); hudBox('табличка CONEY ISLAND', -170, -40, 170, 60); pop(); }
  }
  function cart(t) {                                                      // тележка Фельтмана, сам Фельтман, щипцы, сосиска в булке летит к даме
    const x = 360 + roll(t); feltmanCart(x, 1300, 0.9, t, { fire: true, sign: 'FELTMAN', roll: roll(t) / 50, key: 31420 });
    const bell = t > EV.cn_felt && t < EV.cn_felt + 0.8;
    human(x - 260, 1320, 1.05, t, { body: '#f4f0e4', legs: '#3a3a3a', hair: '#3a2a1a', face: t > EV.cn_felt ? 'grin' : 'smile', armL: bell ? 'up' : 'hold', armR: 'point', seed: 31421, beard: 1, hat: 'merchant', hatCol: '#2a2a2a' });
    if (bell) { push(x - 300, 870 + Math.sin(t * 30) * 6, 1, Math.sin(t * 30) * 0.4); poly([[-20, 0], [20, 0], [14, -40], [-14, -40]], { wash: '#d8a830', washA: 1, w: 2 }); pop(); for (let i = 0; i < 3; i++) pencil([[x - 340 - i * 16, 840 - i * 8], [x - 360 - i * 16, 830 - i * 8]], { w: 3, col: '#2a2a2a', pass2: false }); }
    if (t > EV.cn_saus && t < EV.cn_bun) { const q = clamp((t - EV.cn_saus) / 0.5); push(x - 110, 960 - q * 120, 1, -0.3); pencil([[0, 0], [60, -80]], { w: 4, col: '#7a7e84', pass2: false }); sausage(70, -90, 0.5, t, { rot: 0.4, len: 180, key: 31422 }); pop(); for (let i = 0; i < 3; i++) { const qq = (t * 0.8 + i / 3) % 1; ell(x - 80 + i * 30, 900 - qq * 140, 20 + qq * 30, 14 + qq * 20, { wash: '#ffffff', washA: 0.4 * (1 - qq), line: false }); } }
    if (t > EV.cn_bun) { const q = clamp((t - EV.cn_bun) / 0.9), a = sm(q); hotDog(lerp(x - 110, -10, a), lerp(880, 820, a) - Math.sin(q * Math.PI) * 160, 0.5, t, { steam: true, key: 31423, rot: q * 6.28 * (1 - a) }); }
    if (t > EV.cn_cart) for (let i = 0; i < 4; i++) ell(x - 240 - i * 40, 1310 + (i % 2) * 6, 24 - i * 4, 8, { wash: '#d8c08a', washA: 0.6 - i * 0.12, line: false });
  }
  function front(t) {                                                     // песок у Тома: ведёрко, ракушки, корзина с булками, вывеска цены
    for (let i = 0; i < 6; i++) { const x = -100 + i * 230; push(x, 1560 + (i % 2) * 30, 1); blob([[-20, 0], [-14, -16], [0, -22], [14, -16], [20, 0]], { wash: '#f4e0d8', washA: 1, w: 1.4 }); pop(); }
    push(1000, 1500, 1); blob([[-120, 0], [-100, -110], [100, -110], [120, 0]], { wash: '#c8a060', washA: 1, w: 2.4, col: '#6a4a20' }); for (let i = 0; i < 5; i++) pencil([[-110 + i * 50, -110], [-100 + i * 50, 0]], { w: 3, col: '#8a6a30', pass2: false }); for (let i = 0; i < 4; i++) hotBun(-70 + i * 46, -120 - (i % 2) * 20, 0.3, t, { len: 220, key: 31430 + i }); pop();
    push(140, 1560, 1); blob([[-50, 0], [-60, -80], [60, -80], [50, 0]], { wash: '#2a6aa8', washA: 1, w: 2 }); pencil(spline([[-56, -80], [0, -130], [56, -80]], false, 6), { w: 3, col: '#3a3a3a', pass2: false }); pop();
  }
  WORLD.coney = (t, u, cat) => {
    lay(20, () => { seaSky(t); haze('#f0f4f0', 0.06); });
    lay(4, () => { beach(t); });
    lay(2, () => { cart(t); lightPool(300, 1120, 300, 60, 'rgba(255,170,80,1)', 0.25); });
    lay(1, () => { lightPool(560, 1470, 760, 140, 'rgba(255,245,210,1)', 0.3); front(t); cat(); castShadow(760, 1450, 300, 160, 0.9, 0.3); });
    lay(0.65, () => { push(-160, 1940, 1.5); for (let i = 0; i < 7; i++) pencil(spline([[i * 20 - 60, 0], [i * 26 - 70, -180], [i * 34 - 90 + Math.sin(t * 2 + i) * 10, -300]], false, 6), { w: 5, col: '#8a9a4a', pass2: false }); pop();
      push(1260, 1960, 1.5); blob([[-120, 0], [-80, -160], [80, -160], [120, 0]], { wash: '#c8342a', washA: 1, w: 3 }); for (let i = 0; i < 3; i++) pencil([[-100 + i * 80, 0], [-60 + i * 60, -160]], { w: 10, col: '#f8f4ec', a: 0.8, pass2: false }); pop();
      motes(12, [0, 400, 1100, 1400], '#ffffff', t, 31440, { sp: 3, sz: 3, a: 0.3, wob: 5 }); moodDark(560, 1000, 560, 1500, '#2a1a08', 0.3); });
  };
  DIR.coney = {
    outfit: 'emigA', light: { side: 1, rim: '#fff8d8' }, grade: ['#ffe0a0', 0.05],
    act: () => [[S0.coney, 'awe'], [EV.cn_coney, 'grin'], [EV.cn_felt, 'proud'], [EV.cn_saus, 'awe'], [EV.cn_bun, 'laugh'], [EV.cn_cart, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1620, s: 1.15, flip: true, look: t > EV.cn_felt && t < EV.cn_cart ? [-0.9, -0.3] : [-0.3, 0.2], hand: t > EV.cn_bun ? [230, -360] : [170, -260], handF: [-90, -230], prop: 'hotdogP', propAng: 0 }),
    cam: () => [[S0.coney, 560, 1060, 0.22], [EV.cn_felt, 560, 1080, 0.24], [EV.cn_bun, 580, 1060, 0.25], [S1.coney, 600, 1120, 0.27]],
    hud: t => infoPlate(t, EV.cn_saus - 0.1, S1.coney - 0.15, { kind: 'num', title: 'КОНИ-АЙЛЕНД', big: '1867', sub: 'сосиска в булке с тележки', y: 740 })
  };
  // переход: огромное спицевое колесо катится слева направо; за ним (круг колеса и всё левее) — новая сцена
  TRANS_IN.coney = { a: 0.3, b: 0.5, runA: 0.5, fx(k, t, A, B) {
    const e = sm(k), cx = -500 + e * 2100, R = 520; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(-10, 0, cx + 10, 1920); ctx.arc(cx, 1200, R, -1.57, 1.57); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.save(); ctx.translate(cx, 1200); ctx.rotate(e * 9); ctx.strokeStyle = '#3a1a08'; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.283); ctx.stroke(); ctx.strokeStyle = '#7a4a20'; ctx.lineWidth = 20; ctx.stroke();
      ctx.lineWidth = 16; for (let i = 0; i < 10; i++) { const a = i * 0.628; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R); ctx.stroke(); } ctx.fillStyle = '#3a1a08'; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 6.283); ctx.fill(); ctx.restore(); });
  } };
})();
