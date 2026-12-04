/* 033 — `depr`: «А потом Великая депрессия: денег нет, а кулёк попкорна — пять центов.»
   Улица у кинотеатра, 1930: серое небо, голые деревья, кирпичная стена с ободранными афишами, козырёк кинотеатра с лампочками-бегунками,
   очередь безработных в пальто и кепках, мальчишка-газетчик, мужчина выворачивает пустые карманы. Том (кепка, director) — уличный торговец
   с медным котлом на тачке; на котле табличка 5¢. По словам: «депрессия» — картинка тускнеет, лампочки мигают; «денег нет» — из кошелька
   прохожего вылетает моль; «кулёк» — Том подбрасывает и ловит кулёк; «пять центов» — монета кружится и падает Тому в ладонь, к тачке
   тянутся руки. Главный свет — котёл с углями и лампы козырька (тёплые), второй — серый пасмурный день. Переход В сцену: кружащаяся
   газета вылетает из глубины, растёт и ложится на экран — на её полосе уже улица 1930-го. */
(() => {
  EV.dp_dep = wtw('s5', 'депрессия:');
  EV.dp_money = wtw('s5', 'денег');
  EV.dp_none = wtw('s5', 'нет,');
  EV.dp_bag = wtw('s5', 'кулёк');
  EV.dp_five = wtw('s5', 'пять');
  EV.dp_cents = wtw('s5', 'центов.');
  SHAKES.push([EV.dp_five + 0.3, 0.1, 3]);
  KEYW.push('депрессия:', 'пять');
  const dull = t => t > EV.dp_dep ? 0.6 * sm(clamp((t - EV.dp_dep) / 0.6)) : 0;

  function city(t) {                                                      // дальний план: пасмурное небо, силуэты небоскрёбов, водонапорные баки, дым из труб
    const d = dull(t); vgrad(-700, 1200, [lerpC('#8a96a8', '#6a6e78', d), lerpC('#b8bcc0', '#8a8a8a', d), lerpC('#d8d0c0', '#a8a49a', d)]);
    for (let i = 0; i < 8; i++) { const bx = -500 + i * 290, bh = 500 + ((i * 37) % 5) * 90; rect(bx, 1000 - bh, 220, bh, { wash: lerpC('#7a7e8a', '#5a5a60', d), washA: 1, line: false }); for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) rect(bx + 30 + c * 60, 1040 - bh + r * 70, 26, 36, { wash: '#4a4e58', washA: 0.8, line: false }); }
    for (const tx of [300, 1100]) { push(tx, 560, 1); for (const lx of [-50, 50]) pencil([[lx, 0], [lx * 0.7, 120]], { w: 5, col: '#3a3030', pass2: false }); rect(-60, -110, 120, 110, { wash: '#6a4a3a', washA: 1, w: 2, col: '#2a1a10' }); poly([[-66, -110], [0, -160], [66, -110]], { wash: '#4a3a2a', washA: 1, w: 2 }); pop(); }
    for (let i = 0; i < 3; i++) { const sx = -200 + i * 600; pencil([[sx, 600], [sx, 420]], { w: 30, col: '#5a4a44', pass2: false }); for (let k = 0; k < 5; k++) { const q = (t * 0.25 + k / 5 + i * 0.3) % 1; ell(sx + q * 160, 400 - q * 300, 40 + q * 80, 30 + q * 50, { wash: '#6a6a6a', washA: 0.4 * (1 - q), line: false }); } }
    for (let i = 0; i < 9; i++) { const q = (t * 0.2 + i / 9) % 1; push(-300 + ((i * 230 + t * 80) % 1800), 200 + q * 900, 1, t * 3 + i); blob([[-10, 0], [0, -6], [10, 0], [0, 6]], { wash: ['#a8602a', '#c8842a', '#8a4a1a'][i % 3], washA: 0.9, line: false }); pop(); }
  }
  function theater(t) {                                                   // средний план: фасад кинотеатра, козырёк с лампочками, афиши, очередь, газетчик, человек с пустыми карманами
    const d = dull(t); push(755, 1080, 1); const f = rect(-420, -700, 840, 700, { wash: lerpC('#8a4a3a', '#6a4a40', d), washA: 1, w: 3, col: '#2a1008', key: 34001 }); hatch(f.path, bbOf([[-420, -700], [420, 0]]), { gap: 18, a: 0.2, col: '#3a1408', ang: 0, key: 34002, w: 1.2 });
    rect(-460, -520, 920, 130, { wash: '#2a1a14', washA: 1, w: 3, col: '#0a0404' }); for (let i = 0; i < 23; i++) { const on = (Math.floor(t * 8) + i) % 3 !== 0 && !(t > EV.dp_dep && t < EV.dp_dep + 0.6 && i % 2); ell(-440 + i * 40, -508, 8, 8, { wash: on ? '#ffe090' : '#5a4a30', washA: 1, line: false }); ell(-440 + i * 40, -402, 8, 8, { wash: on ? '#ffe090' : '#5a4a30', washA: 1, line: false }); }
    rect(-200, -490, 400, 70, { wash: '#f4ecd8', washA: 1, w: 2, col: '#3a2a1a' }); txt('PICTURES', 0, -440, 46, { font: 'Osw', col: '#2a1a10' }); hudBox('козырёк PICTURES', -200, -490, 200, -420); glow(0, -460, 300, 'rgba(255,220,140,1)', 0.25);
    for (const px of [-300, 300]) { rect(px - 90, -360, 180, 260, { wash: '#d8c8a0', washA: 1, w: 3, col: '#3a2a1a' }); human(px, -110, 0.7, t, { body: px < 0 ? '#2a2a2a' : '#8a1a22', legs: '#1a1a1a', hair: '#1a1008', face: px < 0 ? 'grin' : 'smile', armL: 'down', armR: 'wave', seed: 34003 + (px > 0 ? 1 : 0), hat: px < 0 ? 'merchant' : undefined, long: px > 0 ? 1 : 0 }); pencil([[px - 80, -200], [px - 30, -150]], { w: 3, col: '#a89878', a: 0.6, pass2: false }); }
    rect(-120, -360, 240, 360, { wash: '#2a1a10', washA: 1, w: 3 }); rect(-100, -340, 90, 320, { wash: '#4a3a2a', washA: 1, w: 2 }); rect(10, -340, 90, 320, { wash: '#4a3a2a', washA: 1, w: 2 }); pop();
    for (let i = 0; i < 5; i++) { const qx = 900 + i * 110, r = rng(34010 + i); human(qx, 1180 + (i % 2) * 10, 1.0, t, { body: ['#4a4a4a', '#3a3a44', '#5a4a3a', '#4a4440', '#3a3a3a'][i], legs: '#2a2a2a', hair: '#2a1a10', face: 'calm', armL: 'down', armR: 'down', seed: 34011 + i, hat: i % 2 ? 'cap' : 'merchant', hatCol: '#2a2a2a', long: 1, flip: -1 }); }
    const pk = t > EV.dp_money ? clamp((t - EV.dp_money) / 0.4) : 0; human(-140, 1250, 1.3, t, { body: '#5a5a5a', legs: '#3a3a3a', hair: '#3a2a1a', face: t > EV.dp_none ? 'shock' : 'calm', armL: pk > 0 ? 'hold' : 'down', armR: pk > 0 ? 'hold' : 'down', seed: 34020, hat: 'merchant', hatCol: '#3a3a3a', beard: 1 });
    if (pk > 0) { for (const sx of [-1, 1]) { push(-140 + sx * 70, 1040, 1); blob([[-24, 0], [24, 0], [18, 40], [-18, 40]], { wash: '#e8e0d0', washA: 1, w: 2, col: '#6a6050' }); pop(); }
      if (t > EV.dp_none) { const q = clamp((t - EV.dp_none) / 1.4); push(-140 + Math.sin(q * 12) * 40, 1020 - q * 300, 1); blob([[-30, 0], [0, -20 - Math.abs(Math.sin(t * 30)) * 14], [30, 0], [0, 10]], { wash: '#d8ccb0', washA: 1, w: 1.6, col: '#5a5040' }); ell(0, 0, 6, 14, { wash: '#5a5040', washA: 1, line: false }); pop(); } }
    human(-380, 1270, 0.95, t, { body: '#6a5a4a', legs: '#3a3a3a', hair: '#c89a5a', face: 'grin', armL: 'hold', armR: 'up', seed: 34025, hat: 'cap', hatCol: '#5a4a3a' }); push(-330, 1080, 1, -0.2); rect(-50, -30, 100, 70, { wash: '#f0e8d8', washA: 1, w: 2, col: '#5a5040' }); for (let i = 0; i < 4; i++) pencil([[-40, -18 + i * 14], [40, -18 + i * 14]], { w: 2, col: '#5a5040', a: 0.6, pass2: false }); pop();
  }
  function cart(t) {                                                      // ближний план: тачка с медным котлом на углях, табличка 5¢, монета, кульки
    push(560, 1440, 1); for (const wx of [-120, 120]) { ell(wx, 70, 50, 50, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#2a1a10' }); for (let i = 0; i < 6; i++) { const a = i * 1.047 + t; pencil([[wx, 70], [wx + Math.cos(a) * 46, 70 + Math.sin(a) * 46]], { w: 3, col: '#5a3a1a', pass2: false }); } }
    const b = rect(-200, -120, 400, 160, { wash: '#4a6a4a', washA: 1, w: 3, col: '#1a2a1a', key: 34030 }); shadeG(b.path, -200, 0, 200, 0, '#1a2a1a', 0.4); for (let i = 0; i < 4; i++) paperBag(-140 + i * 90, -110, 0.38, t, { key: 34031 + i });
    rect(-60, -230, 120, 110, { wash: '#2a2a2a', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) ell(-40 + i * 20, -150, 8, 6, { wash: '#ff6a20', washA: 0.6 + Math.sin(t * 9 + i) * 0.3, line: false }); glow(0, -160, 90, 'rgba(255,140,60,1)', 0.4);
    const k = ell(0, -280, 110, 60, { wash: '#c87a3a', washA: 1, w: 3, col: '#5a2a0a', key: 34036 }); shadeG(k.path, -110, 0, 110, 0, '#6a2a0a', 0.5); popPile(0, -320, 0.7, t, 10, 34037); pencil([[-60, -300], [-20, -320]], { w: 5, col: '#ffd8a0', a: 0.6, pass2: false });
    pencil([[0, -330], [0, -440]], { w: 5, col: '#3a2a1a', pass2: false }); rect(-60, -540, 120, 100, { wash: '#f4ecd8', washA: 1, w: 3, col: '#5a3a1a' }); txt('5¢', 0, -468, 64, { font: 'Osw', col: '#a81a10' }); hudBox('табличка 5¢', -60, -540, 60, -440);
    pencil([[200, -40], [330, 40]], { w: 10, col: '#5a3a1a', pass2: false }); pop();
    if (t > EV.dp_five - 0.2) { const q = clamp((t - EV.dp_five + 0.2) / 0.8); push(560 + q * 140, 1000 + Math.sin(q * 3.14) * -220 + q * 260, 1); ctx.scale(Math.cos(t * 14), 1); ell(0, 0, 34, 34, { wash: '#b8b8b0', washA: 1, w: 3, col: '#4a4a44' }); ell(0, 0, 24, 24, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#6a6a64' }); pop(); }
    const reach = t > EV.dp_cents ? sm(clamp((t - EV.dp_cents) / 0.4)) : 0; if (reach > 0) for (let i = 0; i < 3; i++) { pencil([[-60 + i * 60, 1300], [140 + i * 60 + reach * 60, 1220 - i * 20]], { w: 16, col: ['#4a4a4a', '#5a4a3a', '#3a3a44'][i], pass2: false }); ell(140 + i * 60 + reach * 60, 1218 - i * 20, 14, 12, { wash: '#e8c8a0', washA: 1, w: 1.6, col: '#5a3a20' }); }
  }
  function front(t) {                                                     // передний план: тротуар, урна, разбросанные газеты, фонарный столб
    push(-180, 1960, 1.4); rect(-70, -200, 140, 200, { wash: '#4a4a4a', washA: 1, w: 3, col: '#1a1a1a' }); for (let i = 0; i < 4; i++) pencil([[-70, -180 + i * 50], [70, -180 + i * 50]], { w: 3, col: '#2a2a2a', pass2: false }); blob([[-50, -200], [-30, -250], [20, -240], [50, -200]], { wash: '#e8e0d0', washA: 1, w: 2 }); pop();
    for (let i = 0; i < 3; i++) { const q = (t * 0.3 + i / 3) % 1; push(200 + i * 400 + q * 100, 1800 + Math.sin(t * 2 + i) * 10, 1, Math.sin(t + i) * 0.2); rect(-60, -40, 120, 80, { wash: '#efe8d8', washA: 1, w: 2, col: '#6a6050' }); for (let k = 0; k < 4; k++) pencil([[-50, -26 + k * 16], [50, -26 + k * 16]], { w: 2, col: '#6a6050', a: 0.5, pass2: false }); pop(); }
    push(1270, 1960, 1.4); pencil([[0, 0], [0, -900]], { w: 26, col: '#2a2a2a', pass2: false }); ell(0, -10, 50, 18, { wash: '#2a2a2a', washA: 1, w: 2 }); pop();
  }
  WORLD.depr = (t, u, cat) => {
    lay(14, () => { city(t); haze('#b8b8b8', 0.1); });
    lay(3, () => { theater(t); });
    lay(1, () => { const sw = rect(-800, 1360, 2700, 700, { wash: '#8a8680', washA: 1, w: 2, col: '#3a3630', key: 34040 }); for (let i = 0; i < 14; i++) pencil([[-700 + i * 200, 1360], [-760 + i * 220, 2060]], { w: 2, col: '#5a5650', a: 0.5, pass2: false });
      lightPool(560, 1460, 480, 110, 'rgba(255,170,90,1)', 0.35); cart(t); cat(); castShadow(800, 1630, 260, 110, 0.5, 0.26); });
    lay(0.65, () => { front(t); motes(10, [0, 300, 1100, 1300], '#e8e8e0', t, 34050, { sp: 2, sz: 3, a: 0.25, wob: 8 }); moodDark(560, 1000, 560, 1500, '#0a0a10', 0.35 + dull(t) * 0.2); });
  };
  DIR.depr = {
    outfit: 'director', light: { side: -1, rim: '#ffc890' }, grade: ['#a8a8b0', 0.08],
    act: () => [[S0.depr, 'talk'], [EV.dp_dep, 'cold'], [EV.dp_none, 'annoyed'], [EV.dp_bag, 'grin'], [EV.dp_five, 'proud'], [EV.dp_cents, 'wink']],
    pose: (t, u, b) => { const toss = t > EV.dp_bag && t < EV.dp_bag + 0.6 ? Math.sin((t - EV.dp_bag) / 0.6 * 3.14) : 0;
      return Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: t > EV.dp_money && t < EV.dp_bag ? [-0.9, -0.2] : t > EV.dp_five && t < EV.dp_cents + 0.3 ? [-0.6, -0.6] : [-0.3, 0.1], hand: [150, -280 - toss * 160], handF: t > EV.dp_five ? [-160, -300] : [-90, -230], prop: 'bagP', propAng: toss * 2, tailUp: t > EV.dp_five }); },
    cam: () => [[S0.depr, 640, 1080, 0.22], [EV.dp_money, 580, 1060, 0.23], [EV.dp_bag, 680, 1120, 0.24], [S1.depr, 700, 1120, 0.26]],
    hud: t => infoPlate(t, EV.dp_five, S1.depr - 0.1, { kind: 'num', title: 'КУЛЁК ПОПКОРНА', big: '5–10 ¢', sub: 'по карману всем', y: 790 })
  };
  // переход: газета кружится из глубины, растёт и ложится на экран — на ней уже улица 1930-го; поля газеты — колонки текста-штрихов
  TRANS_IN.depr = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), s = Math.max(0.02, e), rot = (1 - e) * 7; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.translate(540, 960); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#efe8d8'; ctx.fillRect(-600, -1020, 1200, 2040); ctx.strokeStyle = 'rgba(90,80,64,0.6)'; ctx.lineWidth = 6;
      for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.moveTo(-560, -980 + i * 66); ctx.lineTo(-420, -980 + i * 66); ctx.moveTo(420, -980 + i * 66); ctx.lineTo(560, -980 + i * 66); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.translate(540, 960); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.rect(-540, -960, 1080, 1920); ctx.clip(); ctx.scale(1 / s, 1 / s); ctx.rotate(-rot); ctx.translate(-540, -960); drawBuf(B, s, 540, 960, 1, null, 0, 0, rot); ctx.restore(); });
  } };
})();
