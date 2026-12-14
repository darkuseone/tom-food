/* 036 — `dairy`: «Творог — на сливочный сыр. Его в 1872-м получили, пытаясь повторить французский!»
   Слой 1872 (сливочный сыр, США): Том (фермер-сыровар XIX века, викторианский жилет) на молочной ферме в штате Нью-Йорк на рассвете: красный амбар с белым крестом на воротах, холмы и ветряк, коровы у забора,
   бидоны, деревянный пресс для сыра с винтом, марля, ведро с сывороткой, полки с брусками в фольге, фермер-молочник держит круг сыра. «Творог» — Том крошит творог из миски (белые крошки);
   «сливочный сыр» — миска зачёркивается красным крестом, Том опускает в пресс мягкую сливочную массу, из-под пресса выдавливается гладкий брусок, который он заворачивает в фольгу; «1872» — страничка календаря;
   «получили» — молочник заглядывает в форму и удивляется («?»); «пытаясь повторить французский» — над стулом выскакивает пузырь мыслей: французский сердечком-сыр с триколором, перечёркнут ≠.
   Главный свет — низкое утреннее солнце (золотой, из амбарных ворот лучи), второй — прохладное небо. Переход В сцену: волна молока поднимается снизу вверх, под волной — новая сцена. */
(() => {
  EV.da_quark = wtw('s3', 'Творог');
  EV.da_cream = wtw('s3', 'сливочный');
  EV.da_year = wtw('s3', '1872-м');
  EV.da_got = wtw('s3', 'получили,');
  EV.da_try = wtw('s3', 'пытаясь');
  EV.da_french = wtw('s3', 'французский!');
  SHAKES.push([EV.da_cream + 0.2, 0.1, 3], [EV.da_french + 0.05, 0.12, 4]);
  KEYW.push('сливочный', 'французский!');
  const crumbK = t => clamp((t - EV.da_quark) / 0.3) * (1 - clamp((t - EV.da_cream + 0.1) / 0.3));
  const pressK = t => clamp((t - EV.da_cream) / 0.8) * (1 - clamp((t - EV.da_got) / 0.4));

  function hills(t) {                                                     // дальний план: рассветное небо, облака, холмы, ветряк, ферма вдали
    vgrad(-700, 1600, ['#6aa0d8', '#f0c8a0', '#f8e0a8']);
    push(900, 420, 1); ell(0, 0, 90, 90, { wash: '#fff0b8', washA: 1, line: false }); glow(0, 0, 400, 'rgba(255,230,160,1)', 0.4); rays(0, 0, 2.2, 1.4, 1700, 'rgba(255,240,190,1)', 0.08, 8, t); pop();
    for (let i = 0; i < 5; i++) { const q = rng(36901 + i), cx = ((q() * 1900 + t * (6 + q() * 6)) % 2100) - 300; push(cx, -200 + q() * 300, 1); for (const [dx, dy, r] of [[0, 0, 60], [60, -14, 80], [130, 0, 62], [60, 20, 70]]) ell(dx, dy, r, r * 0.6, { wash: '#ffffff', washA: 0.8, line: false }); pop(); }
    for (const [hy, col, key] of [[760, '#8ab868', 36910], [840, '#6a9a4a', 36911]]) { const h = poly([[-300, hy + 200], [-300, hy - 30], [100, hy - 90], [500, hy - 40], [900, hy - 100], [1400, hy - 30], [1500, hy + 200]], { wash: col, washA: 1, w: 2.8, col: '#2a4a1a', key }); shadeG(h.path, 0, hy - 100, 0, hy + 200, '#2a4a1a', 0.35); }
    push(200, 830, 1); rect(-14, -170, 28, 170, { wash: '#e8e0d0', washA: 1, w: 2.4, col: '#4a3a2a', key: 36920 }); poly([[-24, -170], [24, -170], [0, -210]], { wash: '#9a4a3a', washA: 1, w: 2.2, col: '#3a1a14' }); const wa = t * 1.2; for (let i = 0; i < 4; i++) { const a = wa + i * 1.5708; poly([[0, -170], [Math.cos(a) * 80 - Math.sin(a) * 8, -170 + Math.sin(a) * 80 + Math.cos(a) * 8], [Math.cos(a) * 80 + Math.sin(a) * 8, -170 + Math.sin(a) * 80 - Math.cos(a) * 8]], { wash: '#f4ecd8', washA: 0.95, w: 1.8, col: '#4a3a2a' }); } pop();
    haze('#f0d8a8', 0.12);
  }
  function barn(t) {                                                      // средний план: красный амбар с белым крестом и сеновалом, забор, стог, коровы, деревья
    push(640, 1000, 1); const bw = rect(-330, -420, 660, 420, { wash: '#b0322a', washA: 1, w: 4, col: '#3a0a08', key: 36930 }); shadeG(bw.path, 330, -420, -330, 0, '#3a0a08', 0.45); for (let i = 1; i < 11; i++) pencil([[-330 + i * 60, -420], [-330 + i * 60, 0]], { w: 1.8, col: '#5a1410', a: 0.55, pass2: false });
    poly([[-350, -420], [350, -420], [250, -560], [-250, -560]], { wash: '#7a2218', washA: 1, w: 3.4, col: '#2a0806', key: 36931 }); poly([[-350, -420], [350, -420], [0, -640]], { wash: '#8a2a1e', washA: 1, w: 3.4, col: '#2a0806', key: 36932 });
    rect(-90, -420, 180, 420, { wash: '#2a1008', washA: 1, w: 3.4, col: '#f4ecd8', key: 36933 }); pencil([[-90, -420], [90, 0]], { w: 8, col: '#f4ecd8', pass2: false }); pencil([[90, -420], [-90, 0]], { w: 8, col: '#f4ecd8', pass2: false }); rect(-44, -520, 88, 76, { wash: '#2a1408', washA: 1, w: 3, col: '#f4ecd8' }); for (let i = 0; i < 6; i++) pencil([[-40 + i * 8, -516], [-36 + i * 8, -448]], { w: 3, col: '#e8c040', a: 0.9, pass2: false }); pop();
    push(170, 1040, 1); for (let i = 0; i < 20; i++) { const q = rng(36940 + i); pencil([[-120 + q() * 240, 0], [-100 + q() * 200, -150 - q() * 30]], { w: 4, col: i % 2 ? '#d8b048' : '#e8c868', pass2: false }); } blob([[-140, 0], [-110, -110], [0, -170], [110, -110], [140, 0]], { wash: '#d8b048', washA: 0.5, w: 2.8, col: '#7a5a14', key: 36960 }); pop();
    for (let i = 0; i < 12; i++) { rect(-300 + i * 150, 1010, 14, 120, { wash: '#e8e0d0', washA: 1, w: 2, col: '#4a3a2a' }); } rect(-300, 1040, 1800, 12, { wash: '#e8e0d0', washA: 1, w: 2, col: '#4a3a2a' }); rect(-300, 1090, 1800, 12, { wash: '#e8e0d0', washA: 1, w: 2, col: '#4a3a2a' });
    for (const [cx, cy, fl] of [[460, 1130, 1], [980, 1140, -1]]) { push(cx, cy, 0.8, 0, fl); const ch = Math.sin(t * 3 + cx) * 4; ell(0, 6, 120, 16, { wash: '#000000', washA: 0.2, line: false }); for (const lx of [-70, -40, 40, 70]) rect(lx - 6, -34, 12, 38, { wash: '#f4f0e8', washA: 1, w: 2, col: '#2a1a14' });
      const bd = blob([[-100, -50], [-96, -120], [-40, -150], [60, -150], [100, -120], [104, -50], [40, -34], [-60, -34]], { wash: '#f8f4ec', washA: 1, w: 2.8, col: '#2a1a14', key: 36950 + cx }); shadeG(bd.path, 100, -140, -100, -40, '#8a8478', 0.35); for (const [px, py, pr] of [[-40, -110, 26], [30, -90, 20], [60, -130, 14]]) ell(px, py, pr, pr * 0.75, { wash: '#2a1a14', washA: 1, line: false });
      const hd = blob([[88, -130], [130, -126 + ch], [158, -100 + ch], [150, -76 + ch], [112, -72 + ch], [96, -96]], { wash: '#f4f0e8', washA: 1, w: 2.4, col: '#2a1a14', key: 36955 + cx }); ell(142, -88 + ch, 10, 7, { wash: '#e8a0a0', washA: 1, line: false }); ell(124, -112 + ch, 3, 3, { wash: '#1a1010', washA: 1, line: false }); poly([[104, -132], [96, -160], [116, -140]], { wash: '#f4f0e8', washA: 1, w: 1.6, col: '#2a1a14' }); pencil([[-100, -90], [-120, -50 + Math.sin(t * 2) * 6]], { w: 5, col: '#2a1a14', pass2: false }); pop(); }
  }
  function press(t) {                                                     // главный план: деревянный пресс с винтом и маховиком, творог в миске, брусок в фольге, ведро сыворотки, марля
    const pk = pressK(t); push(520, 1580, 1.12); ell(0, 14, 250, 28, { wash: '#000000', washA: 0.28, line: false });
    rect(-150, -36, 300, 36, { wash: '#a8743a', washA: 1, w: 3, col: '#2a1408', key: 36970 }); for (const sx of [-130, 118]) rect(sx, -300, 24, 270, { wash: '#8a5a2a', washA: 1, w: 3, col: '#2a1408', key: 36971 + sx }); rect(-134, -318, 280, 28, { wash: '#8a5a2a', washA: 1, w: 3, col: '#2a1408', key: 36973 });
    const sy = -290 + pk * 80; rect(-10, -330, 20, 40 + pk * 80, { wash: '#9a9aa4', washA: 1, w: 2.4, col: '#2a2a34' }); for (let i = 0; i < 6; i++) pencil([[-10, -310 + i * 16 + (t * 30 * (pk > 0 && pk < 1 ? 1 : 0)) % 16], [10, -304 + i * 16 + (t * 30 * (pk > 0 && pk < 1 ? 1 : 0)) % 16]], { w: 2, col: '#4a4a54', a: 0.7, pass2: false });
    pencil([[-70, -334], [70, -334]], { w: 12, col: '#6a4a24', pass2: false }); ell(-70, -334, 12, 12, { wash: '#6a4a24', washA: 1, w: 2 }); ell(70, -334, 12, 12, { wash: '#6a4a24', washA: 1, w: 2 });
    rect(-90, sy + 30, 180, 12, { wash: '#c8a060', washA: 1, w: 2.4, col: '#4a2a10' }); const mold = rect(-80, -36 - 70, 160, 70, { wash: '#d8b878', washA: 1, w: 2.6, col: '#4a2a10', key: 36975 }); for (let i = 1; i < 5; i++) pencil([[-80 + i * 32, -106], [-80 + i * 32, -36]], { w: 1.6, col: '#6a4a20', a: 0.6, pass2: false });
    const whey = clamp((t - EV.da_cream) / 1.5); for (let i = 0; i < 4; i++) { const q = (t * 1.4 + i / 4) % 1; ell(-60 + i * 36, -36 + q * 90, 4, 6, { wash: '#e8eed8', washA: whey * (1 - q), line: false }); }
    if (pk > 0.9 || t > EV.da_got) { push(230, -20, 1); poly([[-60, 0], [50, 0], [64, -36], [-46, -36]], { wash: '#e8ecf0', washA: 1, w: 2.4, col: '#4a5a6a', key: 36980 }); poly([[-60, 0], [50, 0], [64, -36], [-46, -36]], { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: '#fff', a: 0.0 }); pencil([[-40, -8], [44, -8]], { w: 7, col: '#2a6ab8', pass2: false }); pencil([[-34, -24], [48, -24]], { w: 4, col: '#c82a3a', pass2: false }); pencil([[-50, -2], [-30, -30]], { w: 3, col: '#ffffff', a: 0.7, pass2: false }); pop(); }
    pop();
    push(190, 1590, 1.1); const bo = blob([[-90, 0], [-100, -60], [-70, -90], [70, -90], [100, -60], [90, 0]], { wash: '#f0e4d0', washA: 1, w: 3, col: '#5a4a3a', key: 36990 }); shadeG(bo.path, 100, -60, -90, 0, '#5a4a3a', 0.4); ell(0, -90, 70, 10, { wash: '#3a2a1a', washA: 1, w: 1.6 });
    const ck = crumbK(t), qk = t < EV.da_cream - 0.05 ? 1 : 0; if (qk) for (let i = 0; i < 18; i++) { const r = rng(37000 + i); ell(-56 + r() * 112, -96 - r() * 24, 7 + r() * 5, 5 + r() * 3, { wash: '#fffdf4', washA: 1, w: 1.2, col: '#a89878' }); }
    if (t >= EV.da_cream - 0.05) { const xk = clamp((t - EV.da_cream) / 0.3); pencil([[-70, -130], [-70 + 140 * xk, -20 * xk - 100]], { w: 9, col: '#d9282b', pass2: false }); pencil([[70, -130], [70 - 140 * xk, -20 * xk - 100]], { w: 9, col: '#d9282b', pass2: false }); } pop();
    push(940, 1560, 1.1); rect(-56, -140, 112, 140, { wash: '#a8b0b8', washA: 1, w: 3, col: '#2a3038', key: 37010 }); pencil([[-56, -100], [56, -100]], { w: 4, col: '#6a727a', pass2: false }); ell(0, -140, 56, 12, { wash: '#e8ecf0', washA: 1, w: 2.4, col: '#2a3038' }); pencil([[-40, -120], [-40, -20]], { w: 8, col: '#ffffff', a: 0.4, pass2: false }); pop();
  }
  function milker(t) {                                                    // молочник слева: заглядывает в форму, удивляется на «получили»; календарь 1872
    const sp = t > EV.da_got ? 1 : 0; push(190, 1480, 1);
    human(0, 120, 0.95, t, { body: '#3a5a7a', legs: '#4a3a2a', hair: '#7a4a1a', face: sp ? 'shock' : 'smile', armL: 'hold', armR: sp ? 'up' : 'down', seed: 37020, hat: 'cap', hatCol: '#8a6a3a', beard: 'short' });
    if (sp) { const k = popK(t, EV.da_got, 0.3); push(0, -240, k); txt('?', 0, 0, 90, { font: 'Osw', col: '#e8402a', align: 'center' }); pop(); } pop();
    if (t > EV.da_year - 0.05) { const k = popK(t, EV.da_year - 0.05, 0.35); push(1060, 560, k, 0.06); rect(-80, -90, 160, 180, { wash: '#fffaf0', washA: 1, w: 3, col: '#2a1a0a', key: 37030 }); rect(-80, -90, 160, 50, { wash: '#c8243a', washA: 1, w: 2, col: '#2a1a0a' }); txt('1872', 0, 36, 70, { font: 'Osw', col: '#2a1a0a', align: 'center' }); txt('CHESTER, NY', 0, -50, 24, { font: 'Osw', col: '#fffaf0', align: 'center' }); pop(); }
  }
  function thought(t) {                                                   // пузырь мыслей над Томом: французский сыр-сердечко с триколором, перечёркнут ≠
    const k = popK(t, EV.da_try, 0.4) * (1 - sm(clamp((t - S1.dairy + 0.4) / 0.3))); if (k <= 0) return; push(690, 1060, k * 0.65);
    for (const [cx, cy, r] of [[0, 0, 110], [-70, -26, 80], [70, -22, 84], [0, -50, 90]]) ell(cx, cy, r, r * 0.7, { wash: '#fff8ec', washA: 0.97, w: 2.6, col: '#3a2a1a' }); ell(40, 100, 12, 12, { wash: '#fff8ec', washA: 1, w: 2, col: '#3a2a1a' }); ell(66, 132, 7, 7, { wash: '#fff8ec', washA: 1, w: 2, col: '#3a2a1a' });
    const hs = blob([[0, 40], [-60, -10], [-56, -50], [-20, -66], [0, -46], [20, -66], [56, -50], [60, -10]], { wash: '#fbf6e6', washA: 1, w: 2.6, col: '#8a7a5a', key: 37040 }); shadeG(hs.path, 60, -60, -50, 40, '#8a7a5a', 0.4);
    pencil([[-86, -80], [-86, -20]], { w: 4, col: '#4a3a2a', pass2: false }); poly([[-86, -80], [-46, -70], [-86, -58]], { wash: '#2a52b8', washA: 1, w: 1.4, col: '#1a1a3a' }); poly([[-86, -66], [-46, -60], [-86, -48]], { wash: '#ffffff', washA: 1, w: 1.4, col: '#1a1a3a' }); poly([[-86, -56], [-60, -52], [-86, -44]], { wash: '#d8242a', washA: 1, w: 1.4, col: '#1a1a3a' });
    if (t > EV.da_french - 0.1) { const e = sm(clamp((t - EV.da_french + 0.1) / 0.3)); pencil([[-70, -80], [-70 + 140 * e, 50 * e - 80]], { w: 11, col: '#d9282b', pass2: false }); pencil([[70, -80], [70 - 140 * e, 50 * e - 80]], { w: 11, col: '#d9282b', pass2: false }); }
    hudBox('french', -200, -150, 200, 150); pop();
  }
  function front(t) {                                                     // передний план: бидоны, деревянный ящик с брусками в фольге, трава, бабочка, пыль в лучах
    push(60, 1900, 1.3); for (let i = 0; i < 2; i++) { const bx = i * 120; const ch = blob([[bx - 40, 0], [bx - 44, -110], [bx - 30, -150], [bx + 30, -150], [bx + 44, -110], [bx + 40, 0]], { wash: '#b8c0c8', washA: 1, w: 3, col: '#2a3038', key: 37050 + i }); shadeG(ch.path, bx + 44, -110, bx - 40, 0, '#2a3038', 0.45); ell(bx, -150, 30, 8, { wash: '#8a929a', washA: 1, w: 2 }); pencil([[bx - 28, -130], [bx - 22, -30]], { w: 8, col: '#ffffff', a: 0.35, pass2: false }); } pop();
    push(1000, 1930, 1.3); rect(-120, -80, 240, 80, { wash: '#a8743a', washA: 1, w: 3, col: '#2a1408', key: 37060 }); for (let i = 0; i < 3; i++) { rect(-100 + i * 70, -120, 60, 40, { wash: '#e8ecf0', washA: 1, w: 2, col: '#4a5a6a' }); pencil([[-96 + i * 70, -104], [-46 + i * 70, -104]], { w: 4, col: '#2a6ab8', pass2: false }); } pop();
    for (let i = 0; i < 16; i++) { const q = rng(37070 + i); push(-40 + i * 75, 1930 + q() * 20, 1, 0); for (let j = 0; j < 4; j++) pencil([[j * 5 - 8, 0], [j * 7 - 12 + Math.sin(t * 2 + i + j) * 4, -50 - q() * 40]], { w: 3, col: '#4a8a3a', pass2: false }); pop(); }
    const bx = 700 + Math.sin(t * 1.3) * 220, by = 420 + Math.sin(t * 2.1) * 60, fl = Math.sin(t * 24); push(bx, by, 1); poly([[0, 0], [-22, -14 * fl - 6], [-14, 12]], { wash: '#f8c840', washA: 1, line: false }); poly([[0, 0], [22, -14 * fl - 6], [14, 12]], { wash: '#f8c840', washA: 1, line: false }); pop();
  }
  WORLD.dairy = (t, u, cat) => {
    lay(18, () => { hills(t); });
    lay(4, () => { barn(t); shaft(300, 200, 260, 1100, -0.45, 'rgba(255,230,160,1)', 0.12); });
    lay(1.5, () => { rect(-300, 1540, 1900, 700, { wash: '#6a8a3a', washA: 1, w: 3, col: '#1a2a08', key: 37080 }); for (let i = 0; i < 14; i++) pencil([[-300 + i * 150, 1540], [-340 + i * 160, 2200]], { w: 2, col: '#3a5a1a', a: 0.4, pass2: false }); lightPool(560, 1560, 560, 110, 'rgba(255,230,150,1)', 0.34); milker(t); press(t); });
    lay(1, () => { cat(); castShadow(800, 1670, 250, 110, 0.45, 0.24); thought(t); });
    lay(0.65, () => { front(t); motes(14, [0, 200, 1100, 1500], '#fff4c0', t, 37090, { sp: 2, sz: 3, a: 0.34, wob: 8 }); moodDark(560, 1000, 560, 1500, '#08100a', 0.3); });
  };
  DIR.dairy = {
    outfit: 'victorianA', light: { side: -1, rim: '#ffd890' }, grade: ['#ffd890', 0.06],
    act: () => [[S0.dairy, 'talk'], [EV.da_quark, 'neutral'], [EV.da_cream, 'grin'], [EV.da_got, 'shock'], [EV.da_try, 'suspicious'], [EV.da_french, 'smug']],
    pose: (t, u, b) => { const pk = pressK(t), ck = crumbK(t), sw = Math.sin(t * 8) * 22 * (pk > 0 && pk < 1 ? 1 : 0), cr = Math.sin(t * 12) * 10 * ck;
      return Object.assign(b, { x: 800, y: 1670, s: 1.16, flip: true, look: [-0.5, 0.4], hand: [165 + sw + cr, -265 + Math.abs(sw) * 0.6], handF: [-100, -235], tailUp: t > EV.da_french }); },
    afterCat: (t, u, P) => { const pk = pressK(t); if (pk > 0 && pk < 1) { push(P.x - 190 * P.s, P.y - 290 * P.s, P.s, t * 8); pencil([[-40, 0], [40, 0]], { w: 8, col: '#6a4a24', pass2: false }); ell(-40, 0, 9, 9, { wash: '#6a4a24', washA: 1, w: 2 }); ell(40, 0, 9, 9, { wash: '#6a4a24', washA: 1, w: 2 }); pop(); } },
    hud: t => infoPlate(t, EV.da_quark - 0.1, S1.dairy - 0.05, { kind: 'swap', title: 'ЧТО ПОМЕНЯЛ', a: 'ТВОРОГ', b: 'СЛИВОЧНЫЙ СЫР', ia: (s, tt) => INGR_C36.quark(s, tt), ib: (s, tt) => INGR_C36.cream(s, tt), tb: EV.da_cream, y: 560 }),
    cam: () => [[S0.dairy, 590, 1120, 0.25], [EV.da_cream, 560, 1160, 0.27], [EV.da_try - 0.2, 590, 1110, 0.28], [S1.dairy, 600, 1110, 0.3]]
  };
  // переход «молоко»: волна с пенными шапками поднимается снизу вверх, под волной — новая сцена
  TRANS_IN.dairy = { a: 0.15, b: 0.6, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), wy = 2100 - e * 2250; drawBuf(A, 1, 540, 960);
    scr(() => { const wave = x => wy + Math.sin(x * 0.012 + t * 9) * 34 + Math.sin(x * 0.031 + t * 5) * 14; ctx.save(); ctx.beginPath(); ctx.moveTo(-10, 2200); for (let x = -10; x <= 1090; x += 10) ctx.lineTo(x, wave(x)); ctx.lineTo(1090, 2200); ctx.closePath(); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.strokeStyle = '#fffdf4'; ctx.lineWidth = 30; ctx.lineJoin = 'round'; ctx.beginPath(); for (let x = -10; x <= 1090; x += 10) x < 0 ? ctx.moveTo(x, wave(x)) : ctx.lineTo(x, wave(x)); ctx.stroke(); ctx.strokeStyle = 'rgba(214,206,186,0.8)'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = -10; x <= 1090; x += 10) x < 0 ? ctx.moveTo(x, wave(x) + 18) : ctx.lineTo(x, wave(x) + 18); ctx.stroke();
      if (k > 0.02 && k < 0.98) for (let i = 0; i < 26; i++) { const q = rng(37100 + i), x = q() * 1080, lift = ((t * 1.6 + q()) % 1), r = 6 + q() * 12; ctx.fillStyle = 'rgba(255,253,244,' + (0.9 - lift * 0.8) + ')'; ctx.beginPath(); ctx.arc(x, wave(x) - 20 - lift * 170, r * (1 - lift * 0.5), 0, 6.3); ctx.fill(); } });
  } };
})();
