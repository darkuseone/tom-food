/* ВЫПУСК 039 — `glass`: «Хруст — сахар на 150 градусах: на холоде он сразу стекленеет.»
   Кухня лавки ночью (за окном Сеул под дождём). Том-кондитер (белый китель, колпак). По словам: «Хруст» — ломает в лапах пластину сахарного стекла,
   осколки летят; «сахар на 150» — берётся за ручку сотейника, стрелка термометра ползёт до 150 и краснеет; «градусах» — макает шпажку в кипящий сироп;
   «на холоде» — окунает в миску со льдом: пар, лёд звякает; «стекленеет» — поднимает шпажку к лицу, по ягодам пробегает стеклянный блик.
   Свет: один — лампа вытяжки над плитой (лучи вниз, лужа света на столе, тень Тома). Переход В сцену: сироп стекает сверху занавесом с каплями.
   Раскладка: сотейник и миска — на столе перед Томом (рисуются после него, ягоды «тонут»); термометр-циферблат левее, выше субтитров. */
(() => {
  EV.gl_crunch = wtw('s7', 'Хруст');
  EV.gl_sugar = wtw('s7', 'сахар');
  EV.gl_150 = wtw('s7', '150');
  EV.gl_deg = wtw('s7', 'градусах:');
  EV.gl_cold = wtw('s7', 'холоде');
  EV.gl_glass = wtw('s7', 'стекленеет.');
  EV.gl_snap = Math.max(EV.gl_crunch + 0.1, S0.glass + 0.38);
  SHAKES.push([EV.gl_snap, 0.12, 4], [EV.gl_cold + 0.1, 0.1, 3]);
  KEYW.push('150', 'стекленеет.');

  const TX = 740, TY = 1650, TS = 1.15, POT = [470, 1528, 0.66], BOWL = [690, 1540];
  const tempK = t => 0.55 + 0.45 * sm(clamp((t - EV.gl_sugar) / (EV.gl_150 + 0.35 - EV.gl_sugar)));
  const phase = t => t < EV.gl_150 - 0.2 ? 0 : t < EV.gl_deg - 0.15 ? 1 : t < EV.gl_cold - 0.1 ? 2 : t < EV.gl_glass - 0.2 ? 3 : 4;
  const wetK = t => t < EV.gl_deg ? 0 : 1 - sm(clamp((t - EV.gl_cold - 0.1) / 0.5)), glassK = t => sm(clamp((t - EV.gl_glass + 0.05) / 0.6));

  function back(t) {                                                      // дальняя стена: плитка-кабанчик, окно на ночной Сеул под дождём, меню
    vgrad(-700, 2300, ['#2a2a30', '#4a4a50', '#5a5654']);
    rect(-400, -200, 1900, 2300, { wash: '#e8e4dc', washA: 1, w: 2, col: '#5a5650', key: 39700 });
    for (let r = 0; r < 34; r++) { const y = -180 + r * 64; pencil([[-400, y], [1500, y]], { w: 1.2, col: '#a8a49c', a: 0.55, pass2: false }); for (let c = 0; c < 16; c++) { const x = -400 + c * 128 + (r % 2) * 64; pencil([[x, y], [x, y + 64]], { w: 1, col: '#a8a49c', a: 0.45, pass2: false }); } }
    rect(80, 260, 520, 380, { wash: '#0e1222', washA: 1, w: 4, col: '#2a2a2a', key: 39702 });   // окно
    const r = rng(39703); for (let i = 0; i < 9; i++) { const x = 100 + r() * 480, y = 300 + r() * 300, c = ['#ff4a9a', '#40d8ff', '#ffb040'][i % 3]; rect(x, y, 30 + r() * 60, 12 + r() * 20, { wash: c, washA: 0.7, line: false }); glow(x + 20, y + 8, 40, c, 0.25); }
    windows(120, 470, 200, 150, 4, 3, 39704, 0.6, '#ffd890', '#3a2a1a', 0.8);
    for (let i = 0; i < 26; i++) { const x = 90 + ((i * 47 + t * 260) % 500), y = 270 + ((i * 83 + t * 900) % 360); pencil([[x, y], [x - 6, y + 22]], { w: 1.2, col: '#b8d8ff', a: 0.45, pass2: false }); }   // дождь за стеклом
    pencil([[340, 260], [340, 640]], { w: 5, col: '#2a2a2a', pass2: false }); pencil([[80, 450], [600, 450]], { w: 5, col: '#2a2a2a', pass2: false });
    push(860, 430, 1); rect(-150, -150, 300, 300, { wash: '#2a2a2a', washA: 1, w: 3, col: '#0a0a0a', key: 39706 });   // меню с фото танхулу
    for (let i = 0; i < 3; i++) rect(-130 + i * 90, -130, 80, 26, { wash: ['#ff4a9a', '#ffd34a', '#40d8ff'][i], washA: 0.9, line: false }); for (let i = 0; i < 3; i++) { tangSkewer(-90 + i * 90, 110, 0.55, t, { kind: ['haw', 'straw', 'grape'][i], n: 3, key: 39708 + i * 9 }); }
    pop();
    for (let i = 0; i < 4; i++) { const x = 180 + i * 110; rect(x, 900, 100, 14, { wash: '#8a8a90', washA: 1, w: 1.4, col: '#3a3a40' }); }   // полка над банками
    const jars = [['#d8242a', 'straw'], ['#6a2a7a', 'grape'], ['#f08a20', 'tang'], ['#2a3a8a', 'blue']];
    for (let i = 0; i < 4; i++) { const x = 230 + i * 110, j = rect(x - 40, 790, 80, 110, { wash: 'rgba(220,235,240,0.5)', washA: 1, w: 1.6, col: '#5a6a70', key: 39720 + i }); const rr = rng(39725 + i); for (let k = 0; k < 9; k++) ell(x - 26 + rr() * 52, 830 + rr() * 60, 11, 10, { wash: jars[i][0], washA: 1, w: 1, col: '#2a0a0a' }); rect(x - 42, 780, 84, 14, { wash: '#c8c8cc', washA: 1, w: 1.2, col: '#3a3a40' }); }
  }
  function staff(t) {                                                     // за спиной: девушка нанизывает клубнику, парень с подносом
    const ok = t > EV.gl_glass;
    human(450, 1126, 0.92, t, { body: '#f4f4f0', legs: '#2a2a3a', hair: '#1a1a1a', face: 'calm', armL: 'hold', armR: 'swing', seed: 39740, hat: 'cap', hatCol: '#b8243a', look: 0.3 });
    rect(330, 1040, 220, 18, { wash: '#c8c8cc', washA: 1, w: 1.4, col: '#3a3a40' }); for (let i = 0; i < 7; i++) strawB(350 + i * 28, 1028, 12, t, { key: 39742 + i });
    human(960, 1126, 0.9, t, { body: '#3a3a40', legs: '#1a1a22', hair: '#2a1a0a', face: ok ? 'grin' : 'calm', armL: 'hold', armR: ok ? 'up' : 'hold', seed: 39750, hat: 'cap', hatCol: '#1a1a1a', look: -0.4, flip: -1 });
    rect(850, 900, 180, 16, { wash: '#b8b8c0', washA: 1, w: 1.4, col: '#3a3a40' }); for (let i = 0; i < 5; i++) tangSkewer(870 + i * 34, 898, 0.42, t, { kind: i % 2 ? 'straw' : 'grape', n: 3, rot: -1.45, key: 39752 + i * 5 });
  }
  function rack(t) {                                                      // задний стол: сушилка-пенопласт с готовыми шпажками, мешки сахара, таймер
    rect(-300, 1250, 1700, 700, { wash: '#8a8a92', washA: 1, w: 2.2, col: '#2a2a32', key: 39760 }); pencil([[-300, 1260], [1400, 1260]], { w: 3, col: '#e8e8f0', a: 0.6, pass2: false });
    rect(220, 1180, 260, 70, { wash: '#f4f4ee', washA: 1, w: 1.6, col: '#8a8a80', key: 39762 });
    for (let i = 0; i < 8; i++) tangSkewer(240 + i * 31, 1190, 0.5, t, { kind: ['haw', 'straw', 'grape', 'mix'][i % 4], n: 3, rot: (i - 3.5) * 0.04, key: 39764 + i * 5 });
    push(640, 1250, 1); const sk = blob([[-70, 0], [-80, -110], [-50, -140], [50, -140], [80, -110], [70, 0]], { wash: '#e8dcc0', washA: 1, w: 2, col: '#6a5a3a', key: 39780 }); hatch(sk.path, sk.bb, { gap: 9, a: 0.12, col: '#6a5a3a', ang: 0.4, key: 39781, w: 1 });
    txt('САХАР', 0, -62, 28, { font: 'Osw', col: '#b8241e', align: 'center' }); hudBox('gl_sack', -70, -140, 70, 0); pop();
    push(560, 1240, 1); ell(0, -30, 34, 34, { wash: '#f8f8f0', washA: 1, w: 2, col: '#3a3a40' }); pencil([[0, -30], [Math.cos(t * 2) * 22, -30 + Math.sin(t * 2) * 22]], { w: 2, col: '#c8241e', pass2: false }); pop();   // таймер
  }
  function hood(t) {                                                      // вытяжка с лампой — главный свет
    const h = poly([[260, 900], [800, 900], [760, 1010], [300, 1010]], { wash: '#b8bcc4', washA: 1, w: 2.4, col: '#3a3e46', key: 39790 }); shadeG(h.path, 260, 900, 800, 900, '#3a3e46', 0.35);
    rect(440, 640, 180, 260, { wash: '#a8acb4', washA: 1, w: 2, col: '#3a3e46', key: 39792 }); for (let i = 0; i < 5; i++) pencil([[320 + i * 90, 970], [320 + i * 90 + 30, 970]], { w: 3, col: '#5a5e66', pass2: false });
    rect(330, 1004, 400, 10, { wash: '#fff6d8', washA: 1, line: false }); glow(530, 1010, 200, 'rgba(255,240,200,1)', 0.35);
    for (let i = 0; i < 3; i++) { const x = 110 + i * 60, sw = Math.sin(t * 1.4 + i) * 0.06; push(x, 960, 1, sw); pencil([[0, 0], [0, 80]], { w: 3, col: '#5a5a60', pass2: false }); if (i === 0) ell(0, 100, 22, 16, { wash: '#a8a8b0', washA: 1, w: 1.6, col: '#3a3a40' }); if (i === 1) { for (let k = -2; k <= 2; k++) pencil(spline([[0, 80], [k * 9, 110], [0, 140]], false, 8), { w: 1.4, col: '#5a5a60', pass2: false }); } if (i === 2) ell(0, 104, 26, 26, { wash: 'rgba(200,200,210,0.4)', washA: 1, w: 1.6, col: '#3a3a40' }); pop(); }   // половник, венчик, сито
  }
  function counter(t) {                                                   // стол из нержавейки: доска с клубникой, нож, сахар, связка шпажек; под столешницей — открытые полки
    const c = rect(-300, 1530, 1700, 700, { wash: '#8a8e98', washA: 1, w: 2.6, col: '#2a2e36', key: 39800 }); shadeG(c.path, -300, 1530, -300, 2100, '#1a1e26', 0.5);
    rect(-300, 1512, 1700, 30, { wash: '#c8ccd4', washA: 1, w: 2, col: '#2a2e36', key: 39801 }); pencil([[-300, 1514], [1400, 1514]], { w: 4, col: '#f0f4f8', a: 0.8, pass2: false });
    for (const y of [1700, 1880]) { rect(-300, y, 1700, 16, { wash: '#b8bcc4', washA: 1, w: 1.6, col: '#2a2e36' }); pencil([[-300, y + 2], [1400, y + 2]], { w: 2, col: '#ffffff', a: 0.4, pass2: false }); }
    for (const x of [-20, 420, 1000]) rect(x, 1542, 22, 460, { wash: '#7a7e88', washA: 1, w: 1.4, col: '#2a2e36' });
    for (let i = 0; i < 4; i++) ell(120, 1690 - i * 14, 90 - i * 6, 18, { wash: '#d8dce4', washA: 1, w: 1.6, col: '#3a3e46' });   // стопка мисок
    push(300, 1700, 1); const sb = blob([[-60, 0], [-66, -120], [-30, -140], [40, -136], [66, -110], [60, 0]], { wash: '#e8dcc0', washA: 1, w: 2, col: '#6a5a3a', key: 39803 }); hatch(sb.path, sb.bb, { gap: 9, a: 0.12, col: '#6a5a3a', ang: 0.4, key: 39804, w: 1 }); pencil([[-30, -60], [30, -60]], { w: 6, col: '#b8241e', pass2: false }); pop();   // мешок сахара
    push(560, 1700, 1); rect(-70, -120, 140, 120, { wash: '#3a7ab8', washA: 1, w: 2, col: '#1a2a4a', key: 39805 }); for (let i = 0; i < 10; i++) strawB(-56 + (i % 5) * 28, -128 - Math.floor(i / 5) * 14, 13, t, { key: 39806 + i }); pop();   // ящик клубники
    push(760, 1700, 1); rect(-50, -150, 100, 150, { wash: '#d8d0c0', washA: 1, w: 2, col: '#5a5040', key: 39818 }); for (let i = 0; i < 16; i++) pencil([[-40 + i * 5, -150], [-44 + i * 5.6, -230]], { w: 2, col: i % 2 ? CTH.stick : CTH.stickD, pass2: false }); pop();   // ведро шпажек
    push(920, 1700, 1); rect(-40, -100, 80, 100, { wash: '#f4f4f0', washA: 1, w: 1.6, col: '#5a5a5a' }); ell(0, -100, 40, 10, { wash: '#e0e0dc', washA: 1, w: 1.4, col: '#5a5a5a' }); pop();   // рулон полотенец
    for (let i = 0; i < 5; i++) { push(-160 + i * 260, 1880, 1); rect(-60, -110, 120, 110, { wash: ['#c8c8cc', '#e8a040', '#d8d8dc', '#3a7ab8', '#c8c8cc'][i], washA: 1, w: 1.8, col: '#2a2e36', key: 39830 + i }); pencil([[-40, -80], [40, -80]], { w: 2, col: '#ffffff', a: 0.4, pass2: false }); pop(); }   // ящики внизу
    rect(60, 1500, 190, 26, { wash: '#c89a5a', washA: 1, w: 1.6, col: '#5a3a14', key: 39802 }); for (let i = 0; i < 5; i++) { ell(84 + i * 30, 1496, 12, 9, { wash: CTH.straw, washA: 1, w: 1.2, col: CTH.strawD }); ell(84 + i * 30, 1494, 7, 4, { wash: '#f8d0c0', washA: 0.9, line: false }); }
    pencil([[90, 1524], [250, 1514]], { w: 4, col: '#d8dce4', pass2: false }); rect(250, 1508, 44, 12, { wash: '#2a2a2a', washA: 1, line: false });   // нож
    const r = rng(39836); for (let i = 0; i < 40; i++) ell(820 + r() * 160, 1514 + r() * 12, 2, 1.5, { wash: '#ffffff', washA: 0.9, line: false });   // рассыпанный сахар
    pencil([[1040, 1546], [1040, 1640], [1080, 1640]], { w: 3, col: '#5a5a5a', pass2: false }); blob([[1000, 1546], [1060, 1546], [1066, 1660], [996, 1650]], { wash: '#e8e0d0', washA: 1, w: 1.6, col: '#6a6050', key: 39838 }); for (let i = 0; i < 4; i++) pencil([[1000, 1570 + i * 22], [1062, 1572 + i * 22]], { w: 2, col: '#b8241e', a: 0.6, pass2: false });   // полотенце
  }
  function pot(t) { syrupPot(POT[0], POT[1], POT[2], t, { key: 39810, temp: tempK(t), box: 1 });
    const tp = tempK(t); if (tp > 0.97) { const dial = [POT[0] - 110 * POT[2], POT[1] - 340 * POT[2]], f = 0.5 + 0.5 * Math.sin(t * 14); ell(dial[0], dial[1], 58 * POT[2], 58 * POT[2], { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: `rgba(220,40,30,${0.5 + 0.5 * f})` }); }
    const rr = rng(39815); for (let i = 0; i < 8; i++) { const ph = (t * (0.4 + tempK(t) * 0.5) + rr()) % 1; ell(POT[0] - 90 + rr() * 180 + Math.sin(t + i) * 20, POT[1] - 150 * POT[2] - ph * 330, 26 + ph * 50, 18 + ph * 30, { wash: '#ffffff', washA: 0.22 * (1 - ph), line: false }); }   // пар
  }
  function bowl(t) {                                                      // миска с ледяной водой: кубики, иней, пар на «холоде»
    const [x, y] = BOWL; push(x, y, 1); const bb = blob([[-104, -70], [-86, 0], [86, 0], [104, -70]], { wash: '#c8ccd4', washA: 1, w: 2.4, col: '#2a2e36', key: 39821 }); shadeG(bb.path, -104, 0, 104, 0, '#2a2e36', 0.35);
    ell(0, -70, 104, 18, { wash: '#a8d8f0', washA: 1, w: 2, col: '#2a2e36' }); const sp = t > EV.gl_cold ? Math.exp(-(t - EV.gl_cold) * 3) : 0;
    for (let i = 0; i < 6; i++) { const bx = -70 + i * 28, by = -74 + Math.sin(t * 3 + i) * 2 - sp * Math.sin(t * 20 + i) * 6; rect(bx - 12, by - 10, 24, 20, { wash: 'rgba(240,250,255,0.85)', washA: 1, w: 1.2, col: '#6a8aa0', key: 39822 + i }); }
    if (sp > 0.05) for (let i = 0; i < 6; i++) { const a = -Math.PI * (0.15 + i * 0.14), R = 40 + (1 - sp) * 90; ell(Math.cos(a) * R, -76 + Math.sin(a) * R * 0.7, 5, 5, { wash: '#d8f0ff', washA: sp, line: false }); }   // брызги
    pop();
    const st = t > EV.gl_cold ? clamp(1 - (t - EV.gl_cold) / 1.8) : 0; if (st > 0) for (let i = 0; i < 7; i++) { const ph = ((t - EV.gl_cold) * 0.8 + i / 7) % 1; ell(x - 40 + i * 14 + Math.sin(t * 2 + i) * 16, y - 90 - ph * 280, 24 + ph * 50, 16 + ph * 30, { wash: '#ffffff', washA: 0.4 * st * (1 - ph), line: false }); }   // пар от холодного
  }
  function shards(t) {                                                    // осколки пластины после «Хруст»
    if (t < EV.gl_snap) return; const u = t - EV.gl_snap; if (u > 1.4) return; const r = rng(39830);
    for (let i = 0; i < 12; i++) { const vx = (r() - 0.5) * 520, vy = -240 - r() * 260, x = 676 + vx * u, y = 1390 + vy * u + 900 * u * u, rot = u * (r() - 0.5) * 12, sz = 8 + r() * 12;
      if (y > 1515) continue; push(x, y, 1, rot); poly([[-sz, -sz * 0.4], [sz * 0.7, -sz * 0.7], [sz, sz * 0.5], [-sz * 0.4, sz * 0.6]], { wash: 'rgba(240,180,80,0.75)', washA: 1, w: 1.2, col: '#ffffff' }); pop(); }
  }
  function light(t) {
    rays(530, 1012, Math.PI / 2, 0.42, 600, 'rgba(255,244,214,1)', 0.15, 6, t);
    lightPool(520, 1520, 380, 60, 'rgba(255,236,200,1)', 0.35); castShadow(TX + 30, 1516, 160, 200, 0.5, 0.26);
    moodDark(540, 1100, 560, 1350, '#0a0a12', 0.5);
    motes(18, [260, 1020, 800, 1500], 'rgba(255,250,235,1)', t, 39840, { sp: 10, sz: 2.4, a: 0.55, wob: 12 });
  }
  function front(t) {                                                     // передний план: большая банка сахара размыто слева, край полки справа, пар
    ctx.globalAlpha = 0.9; const j = rect(-160, 1600, 230, 420, { wash: 'rgba(220,235,240,0.55)', washA: 1, w: 2.4, col: '#4a5a60', key: 39850 }); const rr = rng(39851); for (let i = 0; i < 50; i++) ell(-150 + rr() * 210, 1700 + rr() * 300, 4, 3, { wash: '#ffffff', washA: 0.9, line: false });
    rect(-170, 1580, 250, 30, { wash: '#b8241e', washA: 1, w: 2, col: '#4a0a0a' });
    rect(1010, 1300, 200, 30, { wash: '#7a7a84', washA: 1, w: 2, col: '#2a2a32' }); pencil([[1020, 1330], [1020, 2000]], { w: 6, col: '#5a5a64', pass2: false });
    for (let i = 0; i < 4; i++) { const ph = (t * 0.2 + i / 4) % 1; ell(300 + i * 160, 1900 - ph * 600, 120 + ph * 80, 60 + ph * 40, { wash: '#ffffff', washA: 0.08 * (1 - ph), line: false }); }
    ctx.globalAlpha = 1;
  }

  WORLD.glass = (t, u, cat) => {
    lay(14, () => back(t));
    lay(4.2, () => { staff(t); haze('#d8d4cc', 0.1); });
    lay(2.2, () => rack(t));
    lay(1.25, () => hood(t));
    lay(1, () => { light(t); cat(); counter(t); pot(t); bowl(t); shards(t); });
    lay(0.7, () => front(t));
  };
  DIR.glass = {
    outfit: 'glassCk', light: { side: -1, rim: '#fff0d0' }, grade: ['#ffe0b0', 0.05],
    act: () => [[S0.glass, 'talk'], [EV.gl_snap, 'grin'], [EV.gl_sugar, 'talk'], [EV.gl_150, 'proud'], [EV.gl_deg, 'talk'], [EV.gl_cold, 'shock'], [EV.gl_glass, 'awe']],
    pose: (t, u, b) => { const ph = phase(t), sn = t > EV.gl_snap, dip = ph === 2 ? Math.max(0, Math.sin((t - EV.gl_deg) * 9)) * 26 : 0, plunge = ph === 3 ? sm(clamp((t - EV.gl_cold + 0.1) / 0.25)) * 60 : 0;
      const pawW = ph === 0 ? (sn ? [560, 1380] : [602, 1397]) : ph === 1 ? [640, 1444] : ph === 2 ? [560, 1320 + dip] : ph === 3 ? [712, 1330 + plunge] : [600, 1262 - glassK(t) * 10];
      const hand = [(TX - pawW[0]) / TS, (pawW[1] - TY) / TS];
      return Object.assign(b, { x: TX, y: TY, s: TS, flip: true, look: ph === 0 ? [-0.2, 0.4] : ph === 1 ? [-0.7, 0.1] : ph === 4 ? [-0.5, -0.3] : [-0.5, 0.5],
        hand, handF: ph === 0 ? (sn ? [-115, -235] : [-10, -225]) : ph === 4 ? [-40, -300] : [-112, -212], tilt: ph === 4 ? -0.06 : 0 }); },
    afterCat: (t, u, P) => { const ph = phase(t), hx = P.x - P.hand[0] * P.s, hy = P.y + P.hand[1] * P.s;
      if (ph === 0) { const fx = P.x - P.handF[0] * P.s, fy = P.y + P.handF[1] * P.s, sn = t > EV.gl_snap, u = sn ? t - EV.gl_snap : 0, fall = sn ? clamp((t - EV.gl_sugar + 0.1) / 0.4) : 0;   // пластина сахарного стекла
        if (fall >= 1) return; ctx.globalAlpha = 1 - fall;
        if (!sn) { const pp = poly([[hx - 6, hy - 60], [fx + 6, hy - 64], [fx + 10, fy + 30], [hx - 10, hy + 34]], { wash: 'rgba(240,170,60,0.78)', washA: 1, w: 2, col: '#ffffff', key: 39860 }); pencil([[hx + 20, hy - 50], [hx + 50, hy - 30]], { w: 3, col: '#ffffff', a: 0.9, pass2: false }); void pp; }
        else { const w = fx - hx;
          push(hx, hy + fall * 80, 1, 0.3 + u * 0.3); poly([[-6, -60], [w / 2, -62], [w / 2 - 14, 30], [-10, 34]], { wash: 'rgba(240,170,60,0.78)', washA: 1, w: 2, col: '#ffffff', key: 39862 }); pencil([[w / 2, -62], [w / 2 - 8, -20], [w / 2 - 14, 30]], { w: 2, col: '#ffffff', pass2: false }); pop();
          push(fx, fy + fall * 80, 1, -0.3 - u * 0.3); poly([[-w / 2 + 6, -62], [6, -60], [10, 30], [-w / 2 - 6, 32]], { wash: 'rgba(240,170,60,0.78)', washA: 1, w: 2, col: '#ffffff', key: 39863 }); pop(); }
        ctx.globalAlpha = 1; return; }
      if (ph === 1) return;
      const rot = ph === 2 ? Math.PI + 0.685 : ph === 3 ? Math.PI + 0.128 : -0.2;   // шпажка: макаем вниз ягодами → лёд → вверх
      tangSkewer(hx, hy + (ph === 4 ? 6 : -6), 0.9, t, { kind: 'straw', n: 3, rot, key: 39870 });
      const wk = wetK(t); if (wk > 0 && ph >= 2) { const dir = [Math.sin(rot), -Math.cos(rot)]; for (let i = 0; i < 3; i++) { const d = 60 + 30 + i * 57, bx = hx + dir[0] * d * 0.9, by = hy + dir[1] * d * 0.9, ph2 = (t * 0.9 + i * 0.3) % 1; ell(bx, by + 24 + ph2 * 30, 4, 6 + ph2 * 4, { wash: CTH.syrup, washA: 0.9 * wk, w: 1, col: CTH.syrupD }); } }
      const gk = glassK(t); if (ph === 4 && gk > 0 && gk < 1) { const sweep = gk; for (let i = 0; i < 3; i++) { const d = (60 + 30 + i * 57) * 0.9, bx = hx + Math.sin(-0.2) * d, by = hy - Math.cos(-0.2) * d; const a = Math.sin(clamp(sweep * 1.6 - i * 0.25) * Math.PI); if (a > 0) { pencil([[bx - 22, by - 6], [bx + 22, by - 14]], { w: 5, col: '#ffffff', a: a * 0.9, pass2: false }); pencil([[bx + 26, by - 30], [bx + 26, by - 14]], { w: 2, col: '#ffffff', a, pass2: false }); pencil([[bx + 18, by - 22], [bx + 34, by - 22]], { w: 2, col: '#ffffff', a, pass2: false }); } } } },
    hud: t => { infoPlate(t, EV.gl_sugar - 0.05, S1.glass - 0.25, { kind: 'list', title: 'СИРОП: ГРАДУСЫ', rows: [['110°', 'нитка', '#f0d890'], ['120°', 'мягкий шарик', '#f0c060'], ['130°', 'твёрдый шарик', '#e8a040'], ['150°', 'СТЕКЛО — хруст', '#c8241e']], y: 530 }); },
    cam: () => [[S0.glass, 590, 1240, 0.24], [EV.gl_150, 585, 1235, 0.26], [EV.gl_cold, 598, 1248, 0.28], [S1.glass, 602, 1252, 0.29]]
  };
  TRANS_IN.glass = { a: 0.1, b: 0.6, runA: 1, fx(k, t, A, B) {          // сироп стекает сверху занавесом с потёками: под ним — кухня
    drawBuf(A, 1, 540, 960); const base = -120 + sm(k) * 2260, r = rng(39880), pts = [[0, -10], [1080, -10]];
    for (let i = 24; i >= 0; i--) { const x = i * 45, d = r() < 0.4 ? 60 + r() * 220 * (0.5 + k) : r() * 30; pts.push([x + 22, base + d * 0.6], [x, base + d]); }
    const path = new Path2D(); path.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) path.lineTo(p[0], p[1]); path.closePath();
    inPath(path, () => drawBuf(B, 1, 540, 960));
    scr(() => { ctx.save(); ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(240,170,60,0.85)'; ctx.lineJoin = 'round'; ctx.beginPath(); for (const p of pts.slice(2)) ctx.lineTo(p[0], p[1]); ctx.stroke();
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); for (const p of pts.slice(2)) ctx.lineTo(p[0] - 4, p[1] - 8); ctx.stroke(); ctx.restore(); });
  } };
})();
