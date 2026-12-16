/* 041 — `book` ★: «А спагетти? Впервые их сводит с рагу американская книга, 1917-й!»
   Кухня маленького городка Среднего Запада, 1917 (книга Кунибенти издана в Джейнсвилле, Висконсин): выцветшие обои, окно
   на снежную Мейн-стрит (фордик, фонарь, шпиль), чугунная плита — нонна мешает рагу, полка с консервами, плакат военного
   времени «FOOD WILL WIN THE WAR». Над столом лампа-абажур — главный свет конусом. Том — домашний повар: трясёт пачку
   спагетти («А спагетти?»), на «Впервые» свет сжимается в конус, на «сводит» спагетти ложатся гнездом и на них шлёпается
   рагу — пар сердечком; на «американская» над окном раскрывается гирлянда-флажок 48 звёзд; на «книга» сверху падает книга
   и раскрывается; на «1917-й!» строка «macaroni or spaghetti» подсвечивается, книга сияет, Том поднимает вилку — ★.
   Переход В сцену: уголок страницы отгибается — из-под кадра 2023 открывается кухня 1917. */
(() => {
  EV.bk_sp = wtw('s9', 'спагетти?');
  EV.bk_first = wtw('s9', 'Впервые');
  EV.bk_meet = wtw('s9', 'сводит');
  EV.bk_am = wtw('s9', 'американская');
  EV.bk_book = wtw('s9', 'книга,');
  EV.bk_y = wtw('s9', '1917-й!');
  SHAKES.push([EV.bk_book + 0.3, 0.16, 6], [EV.bk_y + 0.05, 0.2, 5]);
  KEYW.push('Впервые', '1917-й!');

  const lamp = t => 0.92 + 0.05 * Math.sin(t * 3.1) + 0.03 * Math.sin(t * 11);
  const dim = t => sm(clamp((t - EV.bk_first + 0.1) / 0.6)) * (1 - 0.6 * sm(clamp((t - EV.bk_y) / 0.5)));
  const drop = t => clamp((t - EV.bk_book + 0.15) / 0.35);
  function kitchen(t) {                                             // стена: обои, окно на снежную улицу, полка, плакат, часы, лампа
    vgrad(-600, 1800, ['#2a2418', '#4a4030', '#3a3024']);
    const wp = rect(-600, 80, 2300, 1500, { wash: '#7a8a6a', washA: 1, w: 2, col: '#2a3020', key: 47000 }); shadeG(wp.path, 540, 400, 540, 1500, '#3a4030', 0.35);
    for (let c = 0; c < 18; c++) { pencil([[-580 + c * 130, 80], [-580 + c * 130, 1580]], { w: 3, col: '#6a7a5a', a: 0.6, pass2: false }); for (let r = 0; r < 12; r++) { const x = -515 + c * 130, y = 140 + r * 120 + (c % 2) * 60; ell(x, y, 12, 9, { wash: '#b87a6a', washA: 0.45, line: false }); ell(x - 10, y + 10, 7, 4, { wash: '#5a7a4a', washA: 0.45, line: false, rot: 0.6 }); } }   // обои в розочку
    rect(-600, 1180, 2300, 30, { wash: '#5a3a1c', washA: 1, w: 2, col: '#1a0a04' }); const wc = rect(-600, 1210, 2300, 400, { wash: '#6a4a2a', washA: 1, w: 2, col: '#1a0a04', key: 47005 }); for (let i = 0; i < 22; i++) pencil([[-600 + i * 110, 1214], [-600 + i * 110, 1600]], { w: 2, col: '#3a2410', a: 0.7, pass2: false });   // вагонка
    const W = new Path2D(); W.rect(560, 520, 300, 460); ctx.save(); ctx.clip(W); vgrad(520, 980, ['#1a2a4a', '#3a4a6a', '#6a6a7a']);   // окно: вечерняя Мейн-стрит, снег
    for (let i = 0; i < 6; i++) { const r = rng(47010 + i), bx = 540 + i * 60, bh = 120 + r() * 160; rect(bx, 900 - bh, 56, bh, { wash: '#2a2a3a', washA: 1, w: 1, col: '#0a0a1a' }); for (let k = 0; k < 4; k++) if (r() < 0.6) rect(bx + 10 + (k % 2) * 22, 920 - bh + Math.floor(k / 2) * 40, 12, 16, { wash: '#ffd88a', washA: 0.85, line: false }); }
    push(800, 760, 1); poly([[-14, -300], [0, -360], [14, -300]], { wash: '#3a3a4a', washA: 1, w: 1, col: '#0a0a1a' }); rect(-14, -300, 28, 200, { wash: '#3a3a4a', washA: 1, w: 1, col: '#0a0a1a' }); pop();   // шпиль
    rect(540, 900, 340, 90, { wash: '#e8eef4', washA: 1, line: false }); pencil([[650, 900], [650, 820]], { w: 4, col: '#1a1a1a', pass2: false }); ell(650, 812, 12, 12, { wash: '#ffe8a0', washA: 1, line: false }); glow(650, 812, 50, 'rgba(255,230,150,1)', 0.5);   // снег на земле, фонарь
    const cx = 560 + ((t * 40) % 420); push(cx, 900, 1); const car = poly([[-60, 0], [-60, -30], [-30, -34], [-20, -62], [30, -62], [40, -34], [60, -30], [60, 0]], { wash: '#16161a', washA: 1, w: 1.4, col: '#0a0a0a', key: 47020 }); for (const sg of [-1, 1]) ell(sg * 38, 2, 14, 14, { wash: '#2a2a2a', washA: 1, w: 2, col: '#0a0a0a' }); ell(62, -22, 5, 4, { wash: '#ffeaa0', washA: 1, line: false }); pop();   // фордик едет
    motes(22, [560, 520, 860, 980], '#ffffff', t, 47025, { sp: 0.6, sz: 3, a: 0.8, wob: 14 }); ctx.restore();   // снег
    rect(550, 510, 320, 480, { wash: 'rgba(0,0,0,0)', washA: 0, w: 14, col: '#e8e0d0' }); pencil([[710, 520], [710, 980]], { w: 8, col: '#e8e0d0', pass2: false }); pencil([[560, 750], [860, 750]], { w: 8, col: '#e8e0d0', pass2: false }); rect(536, 990, 348, 24, { wash: '#efe8d8', washA: 1, w: 2, col: '#5a4a30' });
    for (const sg of [-1, 1]) { const cu = poly([[710 + sg * 160, 490], [710 + sg * 200, 490], [710 + sg * 210, 1000], [710 + sg * 150, 1000], [710 + sg * 130, 760]], { wash: '#d8c8a0', washA: 1, w: 1.6, col: '#6a5a3a', key: 47030 + sg }); hatch(cu.path, cu.bb, { gap: 10, a: 0.18, col: '#8a7a5a', ang: 1.5, key: 47033 + sg, w: 1 }); }   // занавески
    const am = sm(clamp((t - EV.bk_am) / 0.5)); if (am > 0) { pencil(spline([[520, 470], [610, 470 + 50 * am], [710, 480 + 60 * am], [810, 470 + 50 * am], [900, 470]], false, 10), { w: 3, col: '#6a5a3a', pass2: false });
      for (let i = 0; i < 4; i++) { const x = 545 + i * 100, y = 490 + 50 * am * Math.sin((i + 0.5) / 4 * 3.14); push(x, y, am); poly([[-40, -14], [40, -14], [0, 46]], { wash: ['#c8241e', '#f4f0e8', '#2a4a8a', '#c8241e'][i], washA: 1, w: 1.4, col: '#2a1a10' }); if (i === 2) for (let k = 0; k < 3; k++) txt('★', -16 + k * 16, 6, 12, { font: 'Osw', col: '#ffffff', align: 'center' }); pop(); } }   // флажки-гирлянда на «американская»
    rect(-200, 640, 640, 16, { wash: '#5a3a1c', washA: 1, w: 1.6, col: '#1a0a04' }); { const r = rng(47040); let x = -180; while (x < 420) { const w = 40 + r() * 16, h = 56 + r() * 30, k = Math.floor(r() * 3); rect(x, 640 - h, w, h, { wash: ['#b8241e', '#c8a040', '#6a8a4a'][k], washA: 1, w: 1.2, col: '#2a1a0a' }); rect(x + 4, 640 - h * 0.7, w - 8, h * 0.35, { wash: '#f0e8d0', washA: 1, line: false }); x += w + 8; } }   // полка с консервами
    push(880, 388, 0.78, 0.03); const ps = rect(-90, -130, 180, 260, { wash: '#efe4c8', washA: 1, w: 2, col: '#4a3a20', key: 47050 }); shadeG(ps.path, 90, 0, -90, 0, '#c8b890', 0.35); rect(-80, -120, 160, 60, { wash: '#2a4a8a', washA: 1, line: false });
    txt('FOOD', 0, -78, fitSize('FOOD', 34, 'Osw', 140), { font: 'Osw', col: '#ffffff', align: 'center' }); txt('WILL WIN', 0, -20, fitSize('WILL WIN', 30, 'Osw', 150), { font: 'Osw', col: '#b8241e', align: 'center' }); txt('THE WAR', 0, 18, fitSize('THE WAR', 30, 'Osw', 150), { font: 'Osw', col: '#b8241e', align: 'center' }); hudBox('bk_post', -90, -130, 90, 130);
    for (let i = 0; i < 5; i++) ell(-60 + i * 30, 80, 10, 14, { wash: '#c8a040', washA: 1, w: 1, col: '#5a3a08' }); pop();   // плакат 1917 (колоски)
    push(380, 330, 1); pencil([[0, -260], [0, 0]], { w: 3, col: '#2a2a2a', pass2: false }); const sh = poly([[-90, 60], [90, 60], [40, 0], [-40, 0]], { wash: '#2a6a4a', washA: 1, w: 2, col: '#0a2a1a', key: 47060 }); shadeG(sh.path, 0, 0, 0, 60, '#6aaa7a', 0.4); for (let k = 0; k < 6; k++) ell(-75 + k * 30, 66, 6, 8, { wash: '#c8a040', washA: 1, w: 1, col: '#5a3a08' });   // лампа-абажур
    ell(0, 66, 26, 12, { wash: '#fff8e0', washA: 1, line: false }); glow(0, 80, 260, 'rgba(255,226,160,1)', 0.55 * lamp(t)); pop();
  }
  function stove(t) {                                               // чугунная плита с трубой, кастрюля рагу; нонна мешает
    pencil([[230, 280], [230, 1000]], { w: 34, col: '#1a1a1e', pass2: false }); for (let k = 0; k < 3; k++) pencil([[212, 420 + k * 200], [248, 420 + k * 200]], { w: 6, col: '#3a3a40', pass2: false });
    const st = rect(100, 1000, 300, 280, { wash: '#1e1e22', washA: 1, w: 3, col: '#0a0a0a', key: 47070 }); metalG(st.path, 200, 1050, 260, '#5a5a62', '#1e1e22', '#0a0a0a', 0.5); rect(90, 990, 320, 20, { wash: '#2a2a30', washA: 1, w: 2, col: '#0a0a0a' });
    const fd = rect(140, 1110, 100, 70, { wash: '#2a1a10', washA: 1, w: 2, col: '#0a0a0a' }); ell(190, 1146, 34, 20, { wash: '#ff7a2a', washA: 0.6 + 0.25 * Math.sin(t * 9), line: false }); glow(190, 1146, 70, 'rgba(255,140,60,1)', 0.35);   // огонь в топке
    push(300, 990, 1); const pt = poly([[-70, 0], [70, 0], [64, -90], [-64, -90]], { wash: '#5a5a62', washA: 1, w: 2, col: '#1a1a1e', key: 47075 }); metalG(pt.path, -20, -50, 80, '#a8a8b0', '#5a5a62', '#1a1a1e', 0.55); ell(0, -90, 64, 14, { wash: CBO.sauceD, washA: 1, w: 2, col: '#1a1a1e' }); ell(0, -90, 52, 9, { wash: CBO.sauce, washA: 1, line: false }); pop(); steamW(300, 880, 260, t, 3, 47076, 0.3);
    human(380, 1000 + 140, 1.15, t, { body: '#3a2a3a', legs: '#1a1a22', hair: '#d8d8d8', face: t > EV.bk_y ? 'grin' : t > EV.bk_meet ? 'smile' : 'calm', armL: 'hold', armR: 'hold', seed: 47080, hat: 'scarf', flip: -1 });   // нонна
    push(380, 1140, 1.15); poly([[-34, -180], [34, -180], [44, -40], [-44, -40]], { wash: '#e8e0c8', washA: 0.95, w: 1.4, col: '#8a8070' }); pop();   // фартук нонны
    const sp = Math.sin(t * 4); pencil([[380 - 34 * 1.15 + sp * 6, 1140 - 140 * 1.15], [300 + sp * 20, 905]], { w: 6, col: '#8a5a2a', pass2: false });   // ложка мешает
  }
  function table(t) {                                               // стол с клеёнкой в синюю клетку: книга падает и раскрывается, хлеб, солонки
    const top = poly([[80, 1290], [900, 1290], [940, 1350], [40, 1350]], { wash: '#f4f0e6', washA: 1, w: 2.4, col: '#3a3a4a', key: 47090 });
    ctx.save(); ctx.clip(top.path); ctx.globalAlpha = 0.4; ctx.fillStyle = '#2a5ab0'; for (let i = 0; i < 24; i++) { ctx.fillRect(40 + i * 40, 1290, 20, 60); } for (let i = 0; i < 4; i++) ctx.fillRect(40, 1290 + i * 16, 900, 8); ctx.restore();
    const fr = rect(40, 1350, 900, 70, { wash: '#f4f0e6', washA: 1, w: 2, col: '#3a3a4a', key: 47091 }); ctx.save(); ctx.clip(fr.path); ctx.globalAlpha = 0.4; ctx.fillStyle = '#2a5ab0'; for (let i = 0; i < 24; i++) ctx.fillRect(40 + i * 40, 1350, 20, 70); for (let i = 0; i < 5; i++) ctx.fillRect(40, 1350 + i * 16, 900, 8); ctx.restore();
    for (const lx of [120, 860]) { const lg = rect(lx - 16, 1420, 32, 300, { wash: '#5a3a1c', washA: 1, w: 2, col: '#1a0a04' }); shadeG(lg.path, lx + 16, 0, lx - 16, 0, '#2a1408', 0.4); }
    push(170, 1296, 1); const br = ell(0, -26, 66, 30, { wash: '#c8883a', washA: 1, w: 2, col: '#5a3010', key: 47095 }); shadeG(br.path, 0, -56, 0, 4, '#7a4a1a', 0.4); for (let i = 0; i < 4; i++) pencil([[-44 + i * 28, -46], [-32 + i * 28, -14]], { w: 2.4, col: '#7a4a1a', pass2: false }); pop();   // каравай
    for (const [x, c] of [[250, '#f4f4f0'], [282, '#3a3a3a']]) { push(x, 1296, 1); rect(-10, -36, 20, 36, { wash: c, washA: 1, w: 1.4, col: '#2a2a2a' }); ell(0, -38, 10, 5, { wash: '#b8bcc4', washA: 1, w: 1, col: '#3a3e46' }); pop(); }   // соль и перец
    const d = drop(t); if (d > 0) { const op = clamp((t - EV.bk_book - 0.25) / 0.4), y = lerp(200, 1150, d * d), hl = clamp((t - EV.bk_y + 0.05) / 0.55), gl = sm(clamp((t - EV.bk_y) / 0.3));
      if (gl > 0) { rays(434, 1150, -1.57, 1.6, 760, 'rgba(255,236,170,1)', 0.3 * gl, 12, t); glow(434, 1150, 380, 'rgba(255,230,160,1)', 0.6 * gl); }
      const op2 = op > 0 ? 0.5 + op * 0.5 : 0; bookCun(434, y, 0.85, t, { open: op2, hl, key: 47100 }); if (op2 >= 0.5 && op >= 0.9) { push(434, y, 0.85); hudBox('bk_t1', -200, -140, -20, -104); hudBox('bk_hl', 20, 14, 216, 102); pop(); } else if (op2 < 0.5 && d >= 0.999) { push(434, y, 0.85); hudBox('bk_cv', -110, -150, 110, 150); pop(); }
      if (t > EV.bk_book + 0.2 && t < EV.bk_book + 0.7) { const q = clamp((t - EV.bk_book - 0.2) / 0.5); for (let i = 0; i < 8; i++) { const a = -3.1 + i * 0.44; ell(434 + Math.cos(a) * (200 + 90 * q), 1290 + Math.sin(a) * 30 * q, 10 * (1 - q), 6 * (1 - q), { wash: '#e8dcc0', washA: 0.7, line: false }); } } }   // пыль от удара книги
  }
  function dish(t) {                                                // тарелка: спагетти гнездом + рагу, пар сердечком на «сводит», вилка
    plateBo(560, 1440, 0.9, { key: 47120 });
    const nk = clamp((t - EV.bk_first) / 0.9); if (nk > 0) spagNest(560, 1430, 0.55 + 0.35 * nk, t, { key: 47125, noSauce: 1, noSteam: 1 });
    const rk = clamp((t - EV.bk_meet) / 0.25); if (rk > 0) { const y = lerp(1100, 1404, rk * rk); raguTop(560, y, 96 * (0.7 + 0.3 * rk), 32, t, 47140); raguTop(556, y - 18, 58 * (0.7 + 0.3 * rk), 22, t, 47145); if (rk >= 1) { parmSnow(506, 1360, 110, 30, 14, 47150, t); basil(584, 1378, 1.2, 0.4, 47160); } }
    if (t > EV.bk_meet + 0.2) { const q = clamp((t - EV.bk_meet - 0.2) / 1.6); if (q < 1) { push(560, 1340 - q * 140, 0.6 + q * 0.8); const hp = [[0, 30], [-40, -6], [-34, -34], [-12, -38], [0, -22], [12, -38], [34, -34], [40, -6]]; pencil(spline(hp.concat([hp[0]]), false, 8), { w: 6, col: '#ffffff', a: 0.55 * (1 - q), pass2: false }); pop(); } else steamW(560, 1360, 220, t, 3, 47165, 0.3); }   // пар сердечком
  }
  function front(t) {                                               // передний план: спинка венского стула, кошачья миска, метла
    push(290, 1980, 1); for (const sg of [-1, 1]) pencil([[sg * 80, 0], [sg * 86, -260]], { w: 16, col: '#3a2010', pass2: false }); pencil(spline([[-86, -260], [-60, -330], [0, -350], [60, -330], [86, -260]], false, 8), { w: 16, col: '#3a2010', pass2: false }); pencil(spline([[-70, -120], [0, -170], [70, -120]], false, 8), { w: 12, col: '#4a2a14', pass2: false }); ell(0, -230, 40, 50, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#4a2a14' }); pop();   // венский стул
    push(500, 1720, 1); const bw = ell(0, 0, 50, 16, { wash: '#c8d0d8', washA: 1, w: 2, col: '#4a5a6a', key: 47170 }); ell(0, -4, 36, 8, { wash: '#f8f8f4', washA: 0.9, line: false }); txt('TOM', 0, 12, 12, { font: 'Osw', col: '#2a4a8a', align: 'center' }); pop();   // миска с молоком «TOM»
  }
  WORLD.book = (t, u, cat) => {
    lay(14, () => { kitchen(t); haze('#2a2418', 0.1); });
    lay(4, () => { stove(t); });
    lay(2.4, () => { const fl = rect(-700, 1440, 2500, 1200, { wash: '#7a5a3a', washA: 1, w: 2, col: '#2a1408', key: 47180 }); shadeG(fl.path, 0, 1440, 0, 2100, '#2a1408', 0.5); for (let i = 0; i < 26; i++) pencil([[-700 + i * 100, 1440], [-760 + i * 108, 2500]], { w: 2, col: '#4a2a14', a: 0.6, pass2: false }); });
    lay(1.5, () => { table(t); });
    lay(1.2, () => { dish(t); castShadow(560, 1470, 160, 60, -0.4, 0.25); });
    lay(1, () => { lightPool(620, 1670, 380, 90, 'rgba(255,226,160,1)', 0.25); cat(); castShadow(800, 1690, 220, 150, 0.5, 0.26); });
    lay(0.72, () => { front(t); });
    scr(() => { const L = lamp(t), D = dim(t); shaft(392, 400, 420, 1300, 0.08, 'rgba(255,228,160,1)', (0.12 + 0.12 * D) * L); });
    motes(14, [250, 420, 900, 1400], '#fff0c8', t, 47190, { sp: 0.4, sz: 2.2, a: 0.45, wob: 20 });
    moodDark(470, 1150, 360, 1200, '#0a0804', 0.45 + 0.25 * dim(t));
  };
  DIR.book = {
    outfit: 'nyT', light: { side: -1, rim: '#ffe0a0' }, grade: ['#ffb868', 0.07],
    act: () => [[S0.book, 'suspicious'], [EV.bk_first, 'talk'], [EV.bk_meet, 'grin'], [EV.bk_book, 'shock'], [EV.bk_y, 'awe'], [EV.bk_y + 0.45, 'proud']],
    pose: (t, u, b) => { const box = t < EV.bk_meet - 0.1, pt = t > EV.bk_book - 0.1 && t < EV.bk_y, star = t > EV.bk_y - 0.05, sh = box && t < EV.bk_first ? Math.sin(t * 22) * 0.12 : 0, tip = box && t > EV.bk_first - 0.1;
      return Object.assign(b, { x: 780, y: 1650, s: 1.15, flip: true, look: star ? [-0.2, -0.4] : pt ? [-0.8, 0.2] : tip ? [-0.5, 0.6] : [-0.2, -0.2],
        hand: star ? [120, -370] : pt ? [180, -300] : tip ? [160, -300] : [110, -300], handF: star ? [-140, -330] : [-100, -170],
        prop: box ? 'spagBoxP' : star ? 'forkBoloP' : null, propAng: tip ? 1.9 : sh + 0.1, squash: t > EV.bk_book + 0.3 && t < EV.bk_book + 0.5 ? 0.05 : 0, tailUp: star }); },
    afterCat: (t, u, P) => {
      if (t > EV.bk_first - 0.05 && t < EV.bk_meet - 0.1) { const hx = P.x - 160 * P.s - 70, hy = P.y - 300 * P.s + 40; for (let i = 0; i < 6; i++) { const q = ((t * 1.6 + i / 6) % 1); spagStr([[hx + i * 4, hy + q * 30], [hx - 20 + i * 6, hy + 40 + q * 60], [hx - 40 + i * 8, hy + 90 + q * 60]], 4, { key: 47200 + i, a: 1 - q * 0.6 }); } }   // спагетти сыплются из пачки
      if (t > EV.bk_y) { const k = popK(t, EV.bk_y, 0.4); for (let i = 0; i < 8; i++) { const a = i * 0.785 + t * 0.6, r = 90 + 30 * Math.sin(t * 5 + i); txt('★', P.x - 120 * P.s + Math.cos(a) * r * k, P.y - 370 * P.s - 60 + Math.sin(a) * r * k, 26, { font: 'Osw', col: '#ffd84a', align: 'center' }); } }   // искры-звёзды вокруг вилки
    },
    hud: t => { infoPlate(t, EV.bk_y - 0.05, S1.book - 0.15, { kind: 'num', title: '★ ПЕРВАЯ ВСТРЕЧА', big: '1917', sub: 'рагу + спагетти вместе', y: 572, icon: INGR_C41.spag }); },
    cam: () => [[S0.book, 560, 1110, 0.22], [EV.bk_first, 540, 1130, 0.28], [EV.bk_book, 520, 1110, 0.3], [EV.bk_y, 520, 1100, 0.33], [S1.book, 540, 1120, 0.34]]
  };
  TRANS_IN.book = { a: 0.1, b: 0.8, runA: 1, fx(k, t, A, B) {   // уголок страницы: линия сгиба идёт из правого нижнего угла, загнутый лист — изнанка бумаги, под ним 1917
    const ux = 0.49, uy = 0.87, p = sm(k) * 2350, f = (x, y) => (1080 - x) * ux + (1920 - y) * uy - p;
    const R = [[0, 0], [1080, 0], [1080, 1920], [0, 1920]], L = [];   // отсечение экрана полуплоскостью f < 0 (поднятая часть)
    for (let i = 0; i < 4; i++) { const a = R[i], b = R[(i + 1) % 4], fa = f(a[0], a[1]), fb = f(b[0], b[1]); if (fa < 0) L.push(a); if ((fa < 0) !== (fb < 0)) { const q = fa / (fa - fb); L.push([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]); } }
    drawBuf(A, 1, 540, 960); if (L.length < 3) return;
    const lp = new Path2D(); L.forEach((q, i) => i ? lp.lineTo(q[0], q[1]) : lp.moveTo(q[0], q[1])); lp.closePath(); inPath(lp, () => drawBuf(B, 1, 540, 960));
    const Fl = L.map(([x, y]) => { const d = f(x, y); return [x + 2 * d * ux, y + 2 * d * uy]; });   // загнутый лоскут — отражение через линию сгиба
    scr(() => { const fp = new Path2D(); Fl.forEach((q, i) => i ? fp.lineTo(q[0], q[1]) : fp.moveTo(q[0], q[1])); fp.closePath();
      ctx.save(); ctx.shadowColor = 'rgba(20,10,0,0.45)'; ctx.shadowBlur = 40; ctx.shadowOffsetX = -14; ctx.shadowOffsetY = -14; ctx.fillStyle = '#efe4c8'; ctx.fill(fp); ctx.restore();
      const cxp = 1080 - p * ux, cyp = 1920 - p * uy, g = ctx.createLinearGradient(cxp, cyp, cxp - 300 * ux, cyp - 300 * uy); g.addColorStop(0, 'rgba(120,90,50,0.45)'); g.addColorStop(1, 'rgba(255,250,235,0)');
      ctx.save(); ctx.clip(fp); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); ctx.strokeStyle = 'rgba(90,70,40,0.25)'; ctx.lineWidth = 3; for (let i = -40; i < 40; i++) { ctx.beginPath(); ctx.moveTo(0, i * 60 + 1920 * 0.5); ctx.lineTo(1080, i * 60 + 1920 * 0.5 - 1080 * 0.25); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 3; ctx.stroke(fp); ctx.restore(); });
  } };
})();
