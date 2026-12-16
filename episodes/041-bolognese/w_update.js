/* 041 — `update`: «А в 2023-м: молоко — по желанию, а мука — под запретом!»
   Современная студия-кухня Академии итальянской кухни, 2023: белая плитка «кабанчик», открытые полки с банками (паста, PASSATA,
   вино), LED-экран со слайдом RAGÙ 2023, за столом комиссии трое академиков с табличками и микрофонами; девушка снимает
   на телефон с кольцевой лампой — лампа главный свет (тёплый круг, блики на стали). Том — шеф Академии у стальной стойки
   мешает рагу; на «молоко» поднимает бутылку над сковородой, на «по желанию» пожимает плечами — на бутылке ярлык FACOLTATIVO;
   на «мука» показывает на мешок, на «под запретом» на мешок падает знак VIETATO, облако муки, академик стучит молотком.
   Переход В сцену: кадр 1982-го сжимается в экран смартфона, лапа свайпает вверх — следующий «ролик» 2023 разворачивается. */
(() => {
  EV.up_y = wtw('t1', '2023-м:');
  EV.up_milk = wtw('t1', 'молоко');
  EV.up_opt = wtw('t1', 'желанию,');
  EV.up_flour = wtw('t1', 'мука');
  EV.up_ban = wtw('t1', 'запретом!');
  SHAKES.push([EV.up_ban + 0.08, 0.16, 7]);
  KEYW.push('желанию,', 'запретом!');

  const ring = t => 0.94 + 0.04 * Math.sin(t * 1.7);
  function studio(t) {                                              // стена: плитка, полки с банками, вытяжка, LED-экран со слайдом, окно на башни
    vgrad(-600, 1800, ['#22262c', '#2e333a', '#24282e']);
    const wl = rect(-600, 80, 2300, 1500, { wash: '#343940', washA: 1, w: 2, col: '#0a0c10', key: 46000 }); shadeG(wl.path, 300, 300, 300, 1500, '#16181c', 0.4);
    for (let r = 0; r < 30; r++) { const y = 80 + r * 46; pencil([[-600, y], [1700, y]], { w: 1.6, col: '#5a6068', a: 0.8, pass2: false }); for (let c = 0; c < 24; c++) { const x = -600 + c * 100 + (r % 2) * 50; pencil([[x, y], [x, y + 46]], { w: 1.6, col: '#5a6068', a: 0.8, pass2: false }); } }   // плитка «кабанчик»
    hatch(wl.path, wl.bb, { gap: 22, a: 0.06, col: '#6a7078', ang: 0.8, key: 46001, w: 1 });
    rect(-600, -100, 2300, 180, { wash: '#3a3a40', washA: 1, w: 2, col: '#0a0a0e' }); for (let i = 0; i < 5; i++) { rect(-300 + i * 380, 40, 240, 22, { wash: '#fbfbff', washA: 1, w: 1.4, col: '#6a6a72' }); }   // потолок, LED-панели
    for (const [sx, sy] of [[-80, 640], [-80, 860]]) { rect(sx - 220, sy, 560, 16, { wash: '#8a6a4a', washA: 1, w: 1.6, col: '#2a1a0a' }); const r = rng(46010 + sy); let x = sx - 200;
      while (x < sx + 320) { const k = Math.floor(r() * 4), w = 40 + r() * 20, h = 70 + r() * 50;
        if (k === 0) { rect(x, sy - h, w, h, { wash: 'rgba(230,240,245,0.6)', washA: 0.6, w: 1.4, col: '#6a7a82' }); for (let j = 0; j < 6; j++) pencil([[x + 6 + j * (w - 12) / 5, sy - 4], [x + 8 + j * (w - 12) / 5, sy - h + 14]], { w: 2.4, col: CBO.pasta, pass2: false }); }   // банка спагетти
        else if (k === 1) { rect(x, sy - h * 0.8, w, h * 0.8, { wash: '#c8241e', washA: 1, w: 1.4, col: '#5a0a0a' }); rect(x + 4, sy - h * 0.6, w - 8, 18, { wash: '#f4ecd8', washA: 1, line: false }); }   // банка passata
        else if (k === 2) { blob([[x + w * 0.3, sy], [x + w * 0.3, sy - h], [x + w * 0.42, sy - h - 40], [x + w * 0.58, sy - h - 40], [x + w * 0.7, sy - h], [x + w * 0.7, sy]], { wash: '#2a4a2a', washA: 1, w: 1.4, col: '#0a1a0a' }); }   // вино
        else { ell(x + w / 2, sy - 20, w / 2, 20, { wash: '#e8dcc0', washA: 1, w: 1.4, col: '#6a5a3a' }); }   // миска
        x += w + 8; } }
    const sc = rect(560, 330, 420, 210, { wash: '#16161c', washA: 1, w: 4, col: '#0a0a0e', key: 46020 }); rect(574, 344, 392, 182, { wash: '#2a3a5a', washA: 1, line: false }); glow(770, 435, 240, 'rgba(120,170,255,1)', 0.18);   // LED-экран
    rect(574, 344, 392, 10, { wash: '#b8241e', washA: 1, line: false }); for (let k = 0; k < 9; k++) pencil([[592 + k * 42, 500], [620 + k * 42, 500]], { w: 3, col: '#7aa0d8', a: 0.5, pass2: false });   // полоса бренда и бегущая строка
    txt('RAGÙ ALLA BOLOGNESE', 770, 386, fitSize('RAGÙ ALLA BOLOGNESE', 34, 'Osw', 360), { font: 'Osw', col: '#ffe8a0', align: 'center' }); txt('20 · 04 · 2023', 770, 420, 22, { font: 'Osw', col: '#ffffff', align: 'center' }); hudBox('up_scr', 574, 352, 966, 424);
    for (let i = 0; i < 3; i++) { ell(730 + i * 40, 462, 8, 8, { wash: ['#3aa83a', '#f4f4f4', '#d8241e'][i], washA: 1, line: false }); }   // триколор на слайде
    pencil([[470, 600], [1040, 600]], { w: 8, col: '#9aa0a8', pass2: false }); for (const x of [480, 1030]) pencil([[x, 560], [x, 604]], { w: 6, col: '#6a7078', pass2: false });   // рейлинг с утварью
    for (let i = 0; i < 9; i++) { const x = 510 + i * 60, sw = Math.sin(t * 1.1 + i) * 0.03, kind = i % 3; push(x, 604, 1, sw); pencil([[0, 0], [0, 16]], { w: 2, col: '#8a9098', pass2: false });
      if (kind === 0) { pencil([[0, 16], [0, 120]], { w: 5, col: '#c8ccd2', pass2: false }); const b = ell(0, 136, 22, 16, { wash: '#b8bcc4', washA: 1, w: 1.6, col: '#4a4e56' }); metalG(b.path, -6, 130, 22, '#f4f6fa', '#b8bcc4', '#4a4e56', 0.5); }   // половник
      else if (kind === 1) { pencil([[0, 16], [0, 60]], { w: 5, col: '#2a2a2e', pass2: false }); for (let k = -2; k <= 2; k++) pencil(spline([[0, 60], [k * 8, 100], [0, 150]], false, 6), { w: 1.6, col: '#c8ccd2', pass2: false }); }   // венчик
      else { const p = ell(0, 70, 40, 40, { wash: '#c8743a', washA: 1, w: 2, col: '#4a2008', key: 46030 + i }); metalG(p.path, -10, 60, 40, '#ffd0a0', '#b8743a', '#5a2a08', 0.6); } pop(); }   // медный сотейник
    const hd = poly([[1000, 80], [1300, 80], [1260, 360], [1040, 360]], { wash: '#c8ccd2', washA: 1, w: 2, col: '#4a4e56', key: 46025 }); metalG(hd.path, 1100, 200, 200, '#f4f6fa', '#b8bcc4', '#5a5e66', 0.6);   // вытяжка
  }
  function panel(t) {                                               // стол комиссии: трое академиков, таблички, микрофоны, молоток; ролл-ап
    const rp = rect(800, 700, 160, 640, { wash: '#f4f0e8', washA: 1, w: 2, col: '#5a5650', key: 46030 }); rect(800, 700, 160, 90, { wash: '#b8241e', washA: 1, line: false }); txt('ACCADEMIA', 880, 760, fitSize('ACCADEMIA', 30, 'Osw', 144), { font: 'Osw', col: '#ffffff', align: 'center' }); hudBox('up_roll', 800, 700, 960, 790);
    for (let i = 0; i < 3; i++) rect(816 + i * 43, 830, 37, 8, { wash: ['#3aa83a', '#f4f4f4', '#d8241e'][i], washA: 1, line: false });
    const bang = t > EV.up_ban - 0.25 && t < EV.up_ban + 0.4, gv = t > EV.up_ban - 0.05 && t < EV.up_ban + 0.4;
    const A = [[430, '#2a2a3a', '#6a6a6a', 46040, t > EV.up_ban ? 'grin' : 'calm', 'hold'], [600, '#6a2a3a', '#3a2010', 46045, t > EV.up_opt && t < EV.up_flour ? 'smile' : t > EV.up_ban ? 'shock' : 'calm', t < EV.up_milk ? 'up' : bang ? (gv ? 'hold' : 'up') : 'hold'], [770, '#3a3a2a', '#c8c8c8', 46050, t > EV.up_ban ? 'angry' : 'calm', 'hold']];
    for (const [x, b, h, sd, f, ar] of A) human(x, 1240, 1.1, t, { body: b, legs: '#1a1a22', hair: h, face: f, armL: 'hold', armR: ar, seed: sd });
    if (t < EV.up_milk) { push(600 + 82 * 1.1, 1240 - 320 * 1.1, 1, 0.1); rect(-34, -46, 68, 92, { wash: '#fbf8f0', washA: 1, w: 1.6, col: '#6a6050' }); txt('2023', 0, -16, 22, { font: 'Osw', col: '#b8241e', align: 'center' }); for (let k = 0; k < 3; k++) pencil([[-24, 6 + k * 12], [24, 6 + k * 12]], { w: 1.2, col: '#3a3a3a', a: 0.5, pass2: false }); pop(); }   // документ 2023
    const tb = rect(330, 1200, 560, 40, { wash: '#f8f6f0', washA: 1, w: 2, col: '#6a665e', key: 46055 }); rect(340, 1240, 540, 160, { wash: '#eeeae2', washA: 1, w: 1.6, col: '#8a867e' }); for (let i = 0; i < 7; i++) pencil([[350 + i * 80, 1244], [346 + i * 80, 1396]], { w: 1.4, col: '#c8c4bc', a: 0.7, pass2: false });   // скатерть
    for (let i = 0; i < 3; i++) { const x = A[i][0]; push(x, 1200, 1); poly([[-46, 0], [46, 0], [40, -34], [-40, -34]], { wash: '#fbfbf6', washA: 1, w: 1.4, col: '#5a5650' }); txt(['ACCADEMICO', 'PRESIDENTE', 'ACCADEMICO'][i], 0, -12, fitSize(['ACCADEMICO', 'PRESIDENTE', 'ACCADEMICO'][i], 13, 'Osw', 80), { font: 'Osw', col: '#2a2a2a', align: 'center' }); hudBox('up_nm' + i, x - 46, 1166, x + 46, 1200); pop();
      pencil([[x + 50, 1200], [x + 34, 1130]], { w: 3, col: '#2a2a2a', pass2: false }); ell(x + 34, 1124, 7, 10, { wash: '#3a3a3a', washA: 1, w: 1, col: '#0a0a0a' });   // микрофон
      push(x - 56, 1200, 1); poly([[-10, 0], [10, 0], [14, -44], [-14, -44]], { wash: 'rgba(210,230,245,0.45)', washA: 0.45, w: 1.4, col: '#6a8a9a' }); rect(-11, -26, 22, 24, { wash: 'rgba(170,210,240,0.35)', washA: 0.35, line: false }); pop(); }   // стаканы воды
    const gy = gv ? 0 : bang ? -60 : 0; push(600 + 30 * 1.1 + 10, 1240 - 132 * 1.1 + gy * (bang && !gv ? 1 : 0), 1, gv ? 0.4 : -0.3); pencil([[0, 0], [0, -60]], { w: 6, col: '#6a3a1a', pass2: false }); rect(-26, -78, 52, 22, { wash: '#7a4a24', washA: 1, w: 1.6, col: '#2a1408' }); pop(); ell(660, 1200, 26, 7, { wash: '#5a3418', washA: 1, w: 1.2, col: '#1a0a04' });   // молоток и подставка
  }
  function filmer(t) {                                              // девушка снимает на телефон, кольцевая лампа — главный свет
    const R = ring(t); push(300, 1040, 1); pencil([[0, 0], [0, 480]], { w: 6, col: '#2a2a2e', pass2: false }); for (const sg of [-1, 0, 1]) pencil([[0, 440], [sg * 70, 520]], { w: 5, col: '#2a2a2e', pass2: false });
    glow(0, -10, 200, 'rgba(255,244,214,1)', 0.5 * R); ell(0, -10, 110, 110, { wash: 'rgba(0,0,0,0)', washA: 0, w: 30, col: '#fffaf0' }); ell(0, -10, 110, 110, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#c8b890' }); rect(-22, -50, 44, 80, { wash: '#16161a', washA: 1, w: 2, col: '#0a0a0a' }); rect(-18, -44, 36, 66, { wash: '#4a6a9a', washA: 0.9, line: false }); pop();
    glow(300, 1030, 420, 'rgba(255,240,200,1)', 0.35 * R);
    human(110, 1500, 1.25, t, { body: '#e8a8b8', legs: '#3a4a6a', hair: '#c8803a', face: t > EV.up_ban ? 'grin' : 'smile', armL: 'hold', armR: 'up', seed: 46060 });   // блогер
    push(110 + 82 * 1.25, 1500 - 320 * 1.25, 1, 0.15); rect(-16, -30, 32, 60, { wash: '#16161a', washA: 1, w: 1.6, col: '#0a0a0a' }); ell(0, -20, 4, 4, { wash: '#6a8aaa', washA: 1, line: false }); ell(10, -24, 3, 3, { wash: '#ff3a2a', washA: Math.sin(t * 5) > 0 ? 1 : 0.3, line: false }); pop();   // телефон с огоньком записи
  }
  function counter(t) {                                             // стальная стойка: сковорода рагу, соффритто, панчетта, вино, весы, мешок муки — VIETATO
    const top = poly([[60, 1330], [860, 1330], [890, 1376], [30, 1376]], { wash: '#c8ccd2', washA: 1, w: 2.4, col: '#3a3e46', key: 46070 }); metalG(top.path, 400, 1340, 500, '#f4f6fa', '#b8bcc4', '#5a5e66', 0.55);
    const fr = rect(30, 1376, 860, 240, { wash: '#a8acb4', washA: 1, w: 2.4, col: '#3a3e46', key: 46071 }); metalG(fr.path, 400, 1450, 500, '#d8dce2', '#9a9ea6', '#4a4e56', 0.5); for (let k = 0; k < 3; k++) { rect(60 + k * 270, 1400, 240, 190, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#5a5e66' }); pencil([[120 + k * 270, 1420], [240 + k * 270, 1420]], { w: 8, col: '#5a5e66', pass2: false }); }
    lightPool(360, 1350, 320, 44, 'rgba(255,240,200,1)', 0.45);
    ragoutPan(560, 1322, 0.48, t, { key: 46080 });
    push(120, 1330, 1); const bw = ell(0, -20, 56, 24, { wash: '#f4f0e8', washA: 1, w: 1.8, col: '#6a665e', key: 46085 }); for (let i = 0; i < 12; i++) { const r = rng(46086 + i); rect(-36 + r() * 66, -40 + r() * 16, 9, 9, { wash: ['#e8862a', '#7ab83a', '#f0e8c8'][i % 3], washA: 1, w: 0.8, col: '#4a3a2a' }); } pop();   // соффритто: морковь, сельдерей, лук
    push(200, 1334, 1); rect(-50, -10, 100, 12, { wash: '#a8743a', washA: 1, w: 1.4, col: '#4a2a10' }); const pc = rect(-36, -30, 72, 22, { wash: '#e8a0a0', washA: 1, w: 1.4, col: '#6a2a2a' }); for (let k = 0; k < 3; k++) pencil([[-30, -22 + k * 6], [30, -22 + k * 6]], { w: 2, col: '#fbe8e0', pass2: false }); pop();   // панчетта на доске
    push(40, 1334, 1); blob([[-14, 0], [-14, -90], [-6, -130], [6, -130], [14, -90], [14, 0]], { wash: '#c8d888', washA: 0.85, w: 1.6, col: '#4a5a2a' }); rect(-12, -70, 24, 30, { wash: '#f4ecd8', washA: 1, w: 1, col: '#4a5a2a' }); pop();   // белое вино
    const fs = 395, ban = popK(t, EV.up_ban, 0.25), fl = clamp((t - EV.up_flour) / 0.3);
    flourSack(fs, 1336, 0.6, { key: 46090 }); if (t < EV.up_ban - 0.02) { push(fs, 1336 - 58, 1); hudBox('up_far', -36, -16, 36, 6); pop(); }
    if (fl > 0 && t < EV.up_ban) { const p = 0.5 + 0.5 * Math.sin(t * 10); ell(fs, 1290, 70 + 10 * p, 70 + 10 * p, { wash: 'rgba(255,207,58,0.12)', washA: 0.12 * fl, w: 4 * fl + 0.5, col: '#ffcf3a' }); }   // подсветка на «мука»
    if (t > EV.up_ban - 0.02) { const s0 = 1.9 - 0.7 * ban; push(fs, 1262, s0, -0.08); ell(0, 0, 66, 66, { wash: 'rgba(255,255,255,0.5)', washA: 0.5, w: 12, col: '#d81e1e' }); pencil([[-46, 46], [46, -46]], { w: 12, col: '#d81e1e', pass2: false });
      rect(-58, 74, 116, 30, { wash: '#d81e1e', washA: 1, w: 1.4, col: '#5a0a0a' }); txt('VIETATO', 0, 96, fitSize('VIETATO', 20, 'Osw', 104), { font: 'Osw', col: '#ffffff', align: 'center' }); if (ban > 0.95) hudBox('up_viet', -66, -66, 66, 104); pop();   // знак «под запретом»
      const q = clamp((t - EV.up_ban) / 0.9); if (q < 1) for (let i = 0; i < 10; i++) { const a = -3.1 + i * 0.35, r = 30 + q * 120; ell(fs + Math.cos(a) * r, 1300 + Math.sin(a) * r * 0.5, 16 + q * 26, 12 + q * 18, { wash: '#f8f4ec', washA: 0.6 * (1 - q), line: false }); } }   // облако муки
    push(820, 1334, 1); rect(-40, -10, 80, 10, { wash: '#2a2a2e', washA: 1, w: 1.4, col: '#0a0a0a' }); rect(-30, -34, 60, 24, { wash: '#3a3a40', washA: 1, w: 1.4, col: '#0a0a0a' }); rect(-20, -30, 40, 14, { wash: '#7ab8ff', washA: 0.9, line: false }); txt('250 g', 0, -19, 11, { font: 'Osw', col: '#0a1a2a', align: 'center' }); pop();   // весы
  }
  function front(t) {                                               // передний план: горшок базилика, мельница перца, четверть головы пармезана
    push(250, 1760, 1); const pt = poly([[-60, 0], [60, 0], [48, -80], [-48, -80]], { wash: '#c86a3a', washA: 1, w: 2, col: '#4a1a08', key: 46100 }); shadeG(pt.path, 60, 0, -60, 0, '#6a2a10', 0.4);
    for (let i = 0; i < 9; i++) { const a = -2.8 + i * 0.25 + Math.sin(t * 1.3 + i) * 0.04; basil(Math.cos(a) * 46, -90 + Math.sin(a) * 50, 1.1, a + 1.57, 46101 + i * 3); } pop();
    push(430, 1690, 1); const pm = poly([[-110, 0], [70, 0], [70, -70]], { wash: CBO.parm, washA: 1, w: 2, col: '#8a7a4a', key: 46130 }); hatch(pm.path, pm.bb, { gap: 6, a: 0.2, col: '#b8a878', ang: 0.6, key: 46131, w: 1 }); const rd = rect(70, -70, 26, 70, { wash: '#c8a050', washA: 1, w: 1.6, col: '#6a5a2a' }); shadeG(rd.path, 96, 0, 70, 0, '#8a6a2a', 0.4);   // клин: срез и корка
    for (let i = 0; i < 7; i++) { const r = rng(46132 + i); ell(-60 + r() * 120, -8 - r() * 30 * (r() < 0.5 ? 0.6 : 1), 2.5, 2, { wash: '#b8a070', washA: 0.8, line: false }); } for (let i = 0; i < 5; i++) ell(83, -60 + i * 13, 2.4, 2.4, { wash: '#6a4a1a', washA: 0.8, line: false }); pop();   // кристаллы и точечная надпись на корке
    push(80, 1760, 1); const ml = blob([[-20, 0], [-24, -120], [-14, -150], [14, -150], [24, -120], [20, 0]], { wash: '#5a3418', washA: 1, w: 1.8, col: '#1a0a04', key: 46135 }); shadeG(ml.path, 24, 0, -20, 0, '#2a1408', 0.4); ell(0, -156, 10, 8, { wash: '#b8bcc4', washA: 1, w: 1, col: '#3a3e46' }); pop();
  }
  WORLD.update = (t, u, cat) => {
    lay(14, () => { studio(t); haze('#2a2e34', 0.08); });
    lay(4, () => { panel(t); });
    lay(2.2, () => { const fl = rect(-700, 1480, 2500, 1200, { wash: '#8a8e96', washA: 1, w: 2, col: '#2a2e36', key: 46140 }); shadeG(fl.path, 0, 1480, 0, 2200, '#3a3e46', 0.55); for (let c = 0; c < 20; c++) pencil([[-700 + c * 140, 1480], [-760 + c * 150, 2400]], { w: 1.4, col: '#5a5e66', a: 0.5, pass2: false }); filmer(t); });
    lay(1.4, () => { counter(t); });
    lay(1, () => { lightPool(700, 1670, 360, 90, 'rgba(255,240,200,1)', 0.22); cat(); castShadow(820, 1690, 220, 150, 0.7, 0.24); });
    lay(0.72, () => { front(t); });
    motes(14, [150, 400, 950, 1500], '#ffffff', t, 46150, { sp: 0.3, sz: 2, a: 0.35, wob: 18 });
    moodDark(560, 1080, 480, 1250, '#0a0c10', 0.5);
  };
  DIR.update = {
    outfit: 'chefT', light: { side: -1, rim: '#fff2d8' }, grade: ['#ffe0b0', 0.05],
    act: () => [[S0.update, 'talk'], [EV.up_milk, 'grin'], [EV.up_opt, 'wink'], [EV.up_flour, 'suspicious'], [EV.up_ban, 'annoyed'], [EV.up_ban + 0.5, 'smug']],
    pose: (t, u, b) => { const mk = t > EV.up_milk - 0.15 && t < EV.up_flour - 0.1, shrug = t > EV.up_opt - 0.1 && t < EV.up_flour - 0.1, pt = t > EV.up_flour - 0.1;
      return Object.assign(b, { x: 780, y: 1650, s: 1.15, flip: true, look: pt ? [-0.8, 0.4] : shrug ? [0, 0] : mk ? [-0.3, -0.5] : [-0.5, 0.6],
        hand: pt ? [170, -300] : shrug ? [130, -280] : mk ? [140, -360] : [150, -250 + Math.sin(t * 6) * 10], handF: t > EV.up_ban ? [-120, -360] : shrug ? [-160, -300] : [-100, -170],
        prop: mk ? 'milkP' : pt ? null : 'ladleRaguP', propAng: mk && !shrug ? 0.2 : shrug ? -0.3 : 0.5 + Math.sin(t * 6) * 0.15, tilt: shrug ? 0.08 : 0, tailUp: t > EV.up_ban && t < EV.up_ban + 0.5 }); },
    afterCat: (t, u, P) => {
      if (t > EV.up_opt - 0.05 && t < EV.up_flour - 0.1) { const k = popK(t, EV.up_opt - 0.05, 0.3), hx = P.x - 130 * P.s, hy = P.y - 280 * P.s - 70, sw = Math.sin(t * 7) * 0.12;
        pencil([[hx, hy], [hx - 40, hy + 50]], { w: 2, col: '#6a5a3a', pass2: false }); push(hx - 40, hy + 50, k, 0.2 + sw); rect(-70, 0, 140, 40, { wash: '#fff6d8', washA: 1, w: 2, col: '#6a5a3a' }); ell(-58, 20, 5, 5, { wash: '#6a5a3a', washA: 1, line: false }); txt('FACOLTATIVO', 6, 27, fitSize('FACOLTATIVO', 20, 'Osw', 116), { font: 'Osw', col: '#2a6a2a', align: 'center' }); if (k > 0.95) hudBox('up_fac', -70, 0, 70, 40); pop(); }   // ярлык «по желанию»
      if (t > EV.up_ban) { const hx = P.x + 120 * P.s, hy = P.y - 360 * P.s - 40, w = Math.sin(t * 16) * 14; pencil([[hx + w - 8, hy - 30], [hx + w + 8, hy - 30]], { w: 3, col: '#5a4a3a', a: 0.6, pass2: false }); }   // грозит пальцем
    },
    hud: t => { infoPlate(t, EV.up_milk - 0.05, EV.up_flour - 0.15, { kind: 'swap', title: 'МОЛОКО: 1982 → 2023', a: 'ОБЯЗАТЕЛЬНО', b: 'ПО ЖЕЛАНИЮ', ia: INGR_C41.milk, ib: INGR_C41.milk, tb: EV.up_opt - 0.05 }); },
    cam: () => [[S0.update, 560, 1110, 0.22], [EV.up_milk, 570, 1120, 0.28], [EV.up_flour, 590, 1140, 0.3], [EV.up_ban, 600, 1150, 0.33], [S1.update, 600, 1150, 0.34]]
  };
  TRANS_IN.update = { a: 0.15, b: 0.75, runA: 1, fx(k, t, A, B) {   // смартфон: кадр 1982 сжимается в экран, лапа свайпает вверх — 2023 въезжает снизу, телефон разворачивается на весь кадр
    const z = k < 0.3 ? 1 - 0.42 * sm(k / 0.3) : k > 0.7 ? 0.58 + 0.42 * sm((k - 0.7) / 0.3) : 0.58, sw = sm(clamp((k - 0.32) / 0.34)), W = 1080 * z, H = 1920 * z, x0 = 540 - W / 2, y0 = 960 - H / 2;
    drawBuf(sw < 0.5 ? A : B, 1, 540, 960); scr(() => { ctx.fillStyle = 'rgba(18,14,22,' + (0.78 * (1 - z) / 0.42) + ')'; ctx.fillRect(0, 0, 1080, 1920);
      ctx.save(); ctx.fillStyle = '#0c0c10'; ctx.beginPath(); ctx.roundRect(x0 - 26, y0 - 44, W + 52, H + 88, 60 * z + 20); ctx.fill(); ctx.strokeStyle = '#4a4a52'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); });
    const sp = new Path2D(); sp.roundRect(x0, y0, W, H, 40 * z);
    inPath(sp, () => { drawBuf(A, z, 540, 960, 1, null, 0, -H * sw); drawBuf(B, z, 540, 960, 1, null, 0, H * (1 - sw)); });
    scr(() => { ctx.save(); ctx.fillStyle = '#0c0c10'; ctx.beginPath(); ctx.roundRect(540 - 70 * z, y0 + 18 * z, 140 * z, 34 * z, 17 * z); ctx.fill(); ctx.restore();   // «островок» камеры
      for (let i = 0; i < 2; i++) { ctx.fillStyle = 'rgba(255,255,255,' + (i === 0 ? 0.9 : 0.35) + ')'; ctx.fillRect(x0 + 30 + i * (W - 60) / 2, y0 + 70 * z, (W - 80) / 2, 5); }   // полоски «историй»
      if (k > 0.26 && k < 0.72) { const py = lerp(y0 + H * 0.82, y0 + H * 0.3, sw), pa = clamp((k - 0.26) / 0.06) * clamp((0.72 - k) / 0.06);   // лапа Тома свайпает
        ctx.save(); ctx.globalAlpha = pa; const pw = ell(700, py + 120, 70, 110, { wash: '#a8927a', washA: 1, w: 3, col: '#3a2a1a', key: 46200 }); ell(700, py + 40, 40, 30, { wash: '#e8a8a8', washA: 1, w: 2, col: '#6a3a3a' }); for (let j = 0; j < 4; j++) ell(652 + j * 32, py - 6 - (j === 1 || j === 2 ? 14 : 0), 15, 17, { wash: '#e8a8a8', washA: 1, w: 2, col: '#6a3a3a' }); ctx.restore(); } });
  } };
})();
