/* 041 — `today` (+ `button`): «Мэр прав наполовину: рагу — болонское, а свадьбу сыграли за океаном.» →
   «Спагетти или тальятелле? Отправь тому, кто спорит с мэром. Пиши — накрутим ещё!»
   Палуба трансатлантического лайнера на закате: солнце садится в океан слева (главный свет, контровой), вдали статуя Свободы
   с горящим факелом и силуэт небоскрёбов, красная труба с дымом, гирлянда лампочек, цветочная арка. Под аркой капитан
   венчает «молодых»: невеста — гнездо спагетти в фате, жених — горшок рагу в цилиндре и бабочке; нонна плачет в платочек.
   Том — официант лайнера: на «наполовину» рвёт записку FAKE? пополам; на «болонское» над рагу всплывает флажок Болоньи;
   на «свадьбу» молодые склоняются друг к другу — сердечки; на «океаном» летит рис и гудит гудок. Вердикт Тома — плашка.
   Кнопка: тот же кадр без склейки — А/Б «СПАГЕТТИ / ТАЛЬЯТЕЛЛЕ», на «Отправь» бумажный самолётик улетает,
   на «накрутим» Том накручивает спагетти на вилку — петля к хуку; ПОДПИШИСЬ всплывает поверх.
   Переход В сцену: океанская волна с пенным гребнем прокатывается справа налево — за ней уже палуба. */
(() => {
  EV.td_half = wtw('s10', 'наполовину:');
  EV.td_ragu = wtw('s10', 'рагу');
  EV.td_bol = wtw('s10', 'болонское,');
  EV.td_wed = wtw('s10', 'свадьбу');
  EV.td_ocean = wtw('s10', 'океаном.');
  EV.td_ab = wtw('x1', 'Спагетти');
  EV.td_send = wtw('x1', 'Отправь');
  EV.td_mayor = wtw('x1', 'мэром.');
  EV.td_x = wtw('x1', 'Пиши');
  EV.td_twirl = wtw('x1', 'накрутим');
  SHAKES.push([EV.td_half + 0.05, 0.12, 4], [EV.td_ocean + 0.1, 0.25, 5]);
  KEYW.push('наполовину:', 'океаном.', 'накрутим');

  const sun = t => 0.92 + 0.05 * Math.sin(t * 0.8);
  const lean = t => sm(clamp((t - EV.td_wed + 0.1) / 0.5));
  function sky(t) {                                                 // закат, океан с дорожкой, статуя Свободы, небоскрёбы, чайки, дым
    vgrad(-600, 1050, ['#3a2a5a', '#8a4a7a', '#e87a5a', '#ffc070']); const S = sun(t);
    for (let i = 0; i < 5; i++) { const r = rng(48000 + i); blob(ellPts(-200 + i * 330 + r() * 80, 300 + r() * 380, 180 + r() * 80, 26 + r() * 14, 0, 0, 10), { wash: i % 2 ? '#f0a07a' : '#c86a7a', washA: 0.6, line: false, key: 48001 + i }); }   // перистые облака
    glow(697, 829, 560, 'rgba(255,210,130,1)', 0.75 * S); ell(697, 829, 96, 96, { wash: '#ffb850', washA: 1, line: false }); ell(697, 829, 78, 78, { wash: '#ffe9a0', washA: 1, line: false }); ell(697, 829, 56, 56, { wash: '#fffbe8', washA: 1, line: false });   // солнце садится в океан — главный свет
    for (let i = 0; i < 9; i++) { const r = rng(48010 + i), bh = 30 + r() * 90, bx = 740 + i * 40; rect(bx, 853 - bh, 34, bh, { wash: '#6a4a6a', washA: 0.6, line: false }); for (let k = 0; k < 4; k++) if (r() > 0.5) rect(bx + 6 + (k % 2) * 14, 853 - bh + 10 + k * 16, 6, 6, { wash: '#ffd890', washA: 0.7, line: false }); }   // небоскрёбы вдали, окна загораются
    push(648, 853, 0.75); poly([[-40, 0], [40, 0], [30, -60], [-30, -60]], { wash: '#4a4a6a', washA: 0.9, line: false }); poly([[-16, -60], [16, -60], [12, -190], [-12, -190]], { wash: '#4a5a6a', washA: 0.95, line: false }); ell(0, -204, 14, 16, { wash: '#4a5a6a', washA: 0.95, line: false });
    for (let k = 0; k < 7; k++) { const a = -2.6 + k * 0.2; pencil([[0, -214], [Math.cos(a) * 26, -214 + Math.sin(a) * 26]], { w: 3, col: '#4a5a6a', pass2: false }); } pencil([[10, -180], [30, -250]], { w: 7, col: '#4a5a6a', pass2: false }); ell(32, -262, 8, 10, { wash: '#ffd86a', washA: 1, line: false }); pop(); glow(672, 657, 46, 'rgba(255,220,120,1)', 0.8);   // статуя Свободы с факелом — силуэт на фоне солнца
    const sea = rect(-600, 853, 2300, 900, { wash: '#4a3a6a', washA: 1, line: false, key: 48020 }); shadeG(sea.path, 0, 853, 0, 1400, '#1a1a3a', 0.6); hatch(sea.path, sea.bb, { gap: 14, a: 0.12, col: '#8a6aa0', ang: 0.05, key: 48019, w: 1.4 }); pencil([[-600, 855], [1700, 855]], { w: 3, col: '#ffc890', a: 0.6, pass2: false });
    for (let i = 0; i < 26; i++) { const r = rng(48021 + i), y = 862 + r() * 360, w = 24 + r() * 70 * (1 - (y - 853) / 500), x = 697 + (r() - 0.5) * (y - 846) * 0.9 + Math.sin(t * 2 + i) * 8; pencil([[x - w / 2, y], [x + w / 2, y]], { w: 3, col: '#ffe0a0', a: 0.7 * S, pass2: false }); }   // солнечная дорожка
    for (let i = 0; i < 14; i++) { const r = rng(48050 + i), y = 870 + r() * 400, x = -100 + ((r() * 1300 + t * 20) % 1300); pencil(spline([[x, y], [x + 20, y - 6], [x + 40, y]], false, 4), { w: 2, col: '#8a7aaa', a: 0.6, pass2: false }); }   // рябь
    for (let i = 0; i < 4; i++) { const x = ((t * 60 + i * 300) % 1400) - 200, y = 300 + i * 60 + Math.sin(t * 2 + i) * 20, f = Math.sin(t * 9 + i) * 14; pencil([[x - 26, y - f], [x, y], [x + 26, y - f]], { w: 4, col: '#2a1a2a', pass2: false }); }   // чайки
  }
  function ship(t) {                                                // труба с дымом, мачта, гирлянда лампочек, шлюпка
    for (let i = 0; i < 10; i++) { const q = ((t * 0.25 + i / 10) % 1); ell(860 - q * 700, 300 - q * 120 + Math.sin(q * 6 + i) * 20, 60 + q * 120, 40 + q * 60, { wash: '#5a4a5a', washA: 0.35 * (1 - q), line: false }); }   // дым
    const fn = rect(780, 300, 180, 600, { wash: '#c8241e', washA: 1, w: 3, col: '#3a0a0a', key: 48060 }); shadeG(fn.path, 780, 0, 960, 0, '#5a0a0a', 0.5); rect(780, 300, 180, 90, { wash: '#1a1a1e', washA: 1, w: 3, col: '#0a0a0a' }); pencil([[780, 400], [960, 400]], { w: 6, col: '#f4f0e8', pass2: false });
    pencil([[100, 200], [100, 1100]], { w: 14, col: '#e8e0d0', pass2: false }); pencil([[100, 380], [220, 380]], { w: 8, col: '#e8e0d0', pass2: false });
    for (let i = 0; i < 6; i++) { const y = 230 + i * 26, sw = Math.sin(t * 5 + i) * 10; poly([[100, y], [160 + sw, y + 8], [100, y + 20]], { wash: ['#c8241e', '#f4f0e8', '#2a5ab0', '#e8b840', '#3a8a3a', '#c8241e'][i], washA: 1, w: 1, col: '#2a1a1a' }); }   // сигнальные флажки
    const L = []; for (let i = 0; i <= 16; i++) { const q = i / 16; L.push([100 + q * 680, 330 + Math.sin(q * 3.14) * 80]); } pencil(spline(L, false, 6), { w: 2, col: '#2a1a1a', pass2: false });
    for (let i = 1; i < 16; i++) { const q = i / 16, x = 100 + q * 680, y = 340 + Math.sin(q * 3.14) * 80, on = 0.7 + 0.3 * Math.sin(t * 3 + i); ell(x, y, 8, 10, { wash: '#ffe8a0', washA: on, w: 1, col: '#6a4a1a' }); }   // гирлянда лампочек
    push(880, 790, 1); ell(0, 0, 62, 62, { wash: 'rgba(0,0,0,0)', washA: 0, w: 24, col: '#f4f0e8' }); for (let k = 0; k < 4; k++) { const a = k * 1.571 + 0.4; pencil([[Math.cos(a) * 62, Math.sin(a) * 62], [Math.cos(a + 0.45) * 62, Math.sin(a + 0.45) * 62]], { w: 24, col: '#c8241e', pass2: false }); } pencil(spline([[-60, -10], [-40, 40], [40, 46], [60, -6]], false, 6), { w: 3, col: '#c8b48a', pass2: false }); pop();   // спасательный круг на трубе
  }
  function wedding(t) {                                             // цветочная арка, капитан-«венчающий», нонна с платочком
    const fl = rect(-700, 1300, 2500, 1200, { wash: '#a8743a', washA: 1, w: 2, col: '#3a2010', key: 48080 }); shadeG(fl.path, 0, 1300, 0, 1900, '#4a2a10', 0.5); for (let i = 0; i < 24; i++) pencil([[-700 + i * 110, 1300], [-800 + i * 124, 2400]], { w: 2, col: '#6a4420', a: 0.6, pass2: false });   // тиковая палуба
    for (const sg of [-1, 1]) pencil([[460 + sg * 135, 1300], [460 + sg * 135, 700]], { w: 10, col: '#e8e0d0', pass2: false }); pencil(spline([[325, 700], [380, 590], [460, 556], [540, 590], [595, 700]], false, 8), { w: 10, col: '#e8e0d0', pass2: false });
    for (let i = 0; i < 26; i++) { const q = i / 25, a = Math.PI * (1 - q), x = 460 + Math.cos(a) * 135, y = 700 - Math.sin(a) * 144; const r = rng(48090 + i); basil(x + (r() - 0.5) * 20, y + (r() - 0.5) * 16, 0.9, r() * 6, 48100 + i); ell(x + (r() - 0.5) * 24, y + (r() - 0.5) * 20, 9, 9, { wash: i % 3 ? '#f4b8c8' : '#ffffff', washA: 1, w: 1, col: '#8a4a5a' }); }   // цветы по арке
    for (const sg of [-1, 1]) for (let i = 0; i < 9; i++) { const r = rng(48130 + i + sg * 10); ell(460 + sg * 135 + (r() - 0.5) * 20, 740 + i * 60, 8, 8, { wash: i % 2 ? '#f4b8c8' : '#ffffff', washA: 1, w: 1, col: '#8a4a5a' }); basil(460 + sg * 135 + (r() - 0.5) * 24, 760 + i * 60, 0.8, r() * 6, 48140 + i + sg * 10); }
    human(460, 1290, 1.2, t, { body: '#f4f4f0', legs: '#f0f0ea', hair: '#8a8a8a', face: t > EV.td_wed ? 'smile' : 'calm', armL: 'hold', armR: t > EV.td_wed - 0.2 && t < EV.td_ocean ? 'up' : 'hold', seed: 48150, beard: 1 });   // капитан
    push(460, 1290 - 284 * 1.2, 1.2); rect(-34, -56, 68, 22, { wash: '#f8f8f4', washA: 1, w: 1.6, col: '#2a2a3a' }); rect(-36, -36, 72, 10, { wash: '#1a1a2a', washA: 1, w: 1, col: '#0a0a0a' }); ell(0, -46, 7, 6, { wash: '#e8b840', washA: 1, line: false }); pop();   // фуражка
    push(460, 1290, 1.2); for (const sg of [-1, 1]) for (let k = 0; k < 3; k++) rect(sg * 30 - 5, -250 + k * 12, 10, 4, { wash: '#e8b840', washA: 1, line: false }); pop();   // эполеты
    const cry = t > EV.td_wed; human(250, 1300, 1.1, t, { body: '#3a2a3a', legs: '#1a1a22', hair: '#d8d8d8', face: cry ? 'smile' : 'calm', armL: 'hold', armR: cry ? 'up' : 'hold', seed: 48160, hat: 'scarf' });   // нонна
    if (cry) { push(250 + 82 * 1.1, 1300 - 300 * 1.1, 1, Math.sin(t * 8) * 0.2); blob([[-14, -10], [14, -12], [18, 14], [-10, 16]], { wash: '#ffffff', washA: 1, w: 1.2, col: '#8a8a9a' }); pop(); for (let i = 0; i < 2; i++) { const q = ((t * 1.5 + i * 0.5) % 1); ell(250 - 12 + i * 24, 1300 - 284 * 1.1 + 10 + q * 40, 4, 6, { wash: '#a8d8ff', washA: 0.9 * (1 - q), line: false }); } }   // платочек и слёзы
  }
  function bride(t, ln) {                                           // невеста: платье-колокол из спагетти, голова-клубок, фата, диадема, букет из базилика
    for (let i = 0; i < 14; i++) { const q = i / 13, bx = -84 + q * 168, sw = Math.sin(t * 2 + i) * 3; spagStr([[bx * 0.25, -150], [bx * 0.55 + sw, -90], [bx * 0.85, -40], [bx, 0]], 6, { key: 48180 + i * 2 }); }
    const dr = poly([[-22, -150], [22, -150], [86, 0], [-86, 0]], { wash: CBO.pasta, washA: 0.35, line: false, key: 48208 }); shadeG(dr.path, 86, 0, -86, 0, CBO.pastaD, 0.35);
    for (let k = 0; k < 3; k++) spagStr(ellPts(0, -40 + k * -36, 70 - k * 16, 12, 0, 0, 14).map(([x, y], i) => [x, y + Math.sin(i) * 3]), 5, { key: 48210 + k * 3 });   // оборки
    for (let k = 0; k < 3; k++) spagStr(ellPts(0, -184, 40 - k * 3, 36 - k * 3, k * 0.6, 0, 16), 6, { key: 48220 + k * 2 });   // клубок-причёска
    ell(0, -180, 30, 28, { wash: CBO.pastaL, washA: 1, w: 1.6, col: CBO.pastaD });   // лицо
    for (const sg of [-1, 1]) ell(sg * 11, -184, 5.5, 7, { wash: '#1a1a1a', washA: 1, line: false }); for (const sg of [-1, 1]) ell(sg * 11 + 2, -187, 2, 2.2, { wash: '#ffffff', washA: 1, line: false }); for (const sg of [-1, 1]) pencil([[sg * 8, -194], [sg * 18, -198]], { w: 1.6, col: '#1a1a1a', pass2: false });
    pencil(spline([[-7, -168], [0, -164], [7, -168]], false, 4), { w: 2, col: '#5a1a0a', pass2: false }); for (const sg of [-1, 1]) ell(sg * 20, -172, 6, 4, { wash: '#ff9a9a', washA: 0.7, line: false });
    const vl = blob([[-30, -214], [34, -214], [62, -150], [80, -40], [96, 0], [40, 0], [30, -120], [-10, -180]], { wash: '#ffffff', washA: 0.55, w: 1.6, col: '#b8b8cc', key: 48230 }); hatch(vl.path, vl.bb, { gap: 7, a: 0.22, col: '#ffffff', ang: 0.8, key: 48231, w: 1 });   // фата
    for (let k = 0; k < 5; k++) poly([[-24 + k * 12 - 5, -214], [-24 + k * 12, -228 - (k === 2 ? 8 : 0)], [-24 + k * 12 + 5, -214]], { wash: '#e8b840', washA: 1, w: 0.8, col: '#6a4a10' });   // диадема
    push(-56, -86, 1, -0.4 + ln * 0.3); for (let k = 0; k < 5; k++) basil(Math.cos(k * 1.25) * 14, -10 + Math.sin(k * 1.25) * 10, 1.1, k * 1.25, 48235 + k); for (let k = 0; k < 3; k++) ell(-8 + k * 8, -14 + (k % 2) * 8, 6, 6, { wash: '#ffffff', washA: 1, w: 1, col: '#8a8a8a' }); pencil([[0, 0], [6, 40]], { w: 3, col: '#3a6a2a', pass2: false }); pop();   // букетик
  }
  function groom(t) {                                               // жених: терракотовый горшок рагу в цилиндре, с бабочкой и усами
    const pt = poly([[-70, 0], [70, 0], [84, -96], [-84, -96]], { wash: CBO.terra, washA: 1, w: 2.4, col: CBO.terraD, key: 48240 }); shadeG(pt.path, 84, 0, -70, 0, CBO.terraD, 0.45); hatch(pt.path, pt.bb, { gap: 8, a: 0.14, col: CBO.terraD, ang: 1.2, key: 48241, w: 1 });
    rect(-88, -104, 176, 14, { wash: '#d8703a', washA: 1, w: 2, col: CBO.terraD }); for (const sg of [-1, 1]) ell(sg * 92, -70, 12, 18, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: CBO.terraD });   // ручки
    raguTop(0, -108, 82, 22, t, 48245); for (let i = 0; i < 3; i++) { const q = ((t * 0.8 + i / 3) % 1); ell(-30 + i * 30, -120 - q * 30, 4 + q * 3, 4 + q * 3, { wash: '#f0683c', washA: 0.7 * (1 - q), line: false }); }   // пузыри рагу
    const hat = rect(-38, -206, 76, 86, { wash: '#16161a', washA: 1, w: 2, col: '#0a0a0a', key: 48250 }); shadeG(hat.path, -38, 0, 38, 0, '#3a3a4a', 0.4); ell(0, -122, 62, 12, { wash: '#16161a', washA: 1, w: 2, col: '#0a0a0a' }); rect(-38, -146, 76, 14, { wash: '#b8241e', washA: 1, line: false });   // цилиндр
    for (const sg of [-1, 1]) ell(sg * 20, -56, 6, 7, { wash: '#1a1a1a', washA: 1, line: false }); for (const sg of [-1, 1]) ell(sg * 20 + 2, -58, 2, 2, { wash: '#ffffff', washA: 1, line: false });
    pencil(spline([[-26, -36], [-12, -42], [0, -36], [12, -42], [26, -36]], false, 6), { w: 4, col: '#2a0a04', pass2: false }); pencil(spline([[-10, -26], [0, -22], [10, -26]], false, 4), { w: 2, col: '#3a0a04', pass2: false });   // усы, улыбка
    poly([[0, -8], [-26, -22], [-26, 6]], { wash: '#1a1a1e', washA: 1, w: 1, col: '#0a0a0a' }); poly([[0, -8], [26, -22], [26, 6]], { wash: '#1a1a1e', washA: 1, w: 1, col: '#0a0a0a' }); ell(0, -8, 6, 6, { wash: '#2a2a2e', washA: 1, line: false });   // бабочка
  }
  function couple(t) {                                              // стол с кружевом, на нём «молодые»; флажок Болоньи; сердечки
    const tb = poly([[150, 1330], [660, 1330], [680, 1370], [130, 1370]], { wash: '#fbf8f0', washA: 1, w: 2, col: '#6a6050', key: 48170 }); rect(130, 1370, 550, 110, { wash: '#f4efe4', washA: 1, w: 2, col: '#6a6050' }); shadeG(tb.path, 0, 1330, 0, 1370, '#d8d0c0', 0.4); for (let i = 0; i < 13; i++) ell(150 + i * 42, 1480, 20, 12, { wash: '#fbf8f0', washA: 1, w: 1.2, col: '#8a8070' });   // кружево
    for (let i = 0; i < 6; i++) { const r = rng(48172 + i); ell(170 + i * 90 + r() * 30, 1350, 8, 4, { wash: i % 2 ? '#f4b8c8' : '#ffffff', washA: 1, w: 1, col: '#8a4a5a' }); basil(186 + i * 90, 1346, 0.8, r() * 6, 48174 + i); }   // лепестки на скатерти
    const ln = lean(t), hop = t > EV.td_wed && t < EV.td_wed + 0.6 ? Math.abs(Math.sin((t - EV.td_wed) * 12)) * 12 : 0;
    push(300, 1336 - hop, 1.35, 0.12 * ln); bride(t, ln); pop();
    push(500, 1336 - hop * 0.8, 1.3, -0.12 * ln); groom(t);
    if (t > EV.td_bol - 0.05) { const k = popK(t, EV.td_bol - 0.05, 0.3), sw = Math.sin(t * 6) * 0.08; push(56, -112, k, 0.15 + sw); pencil([[0, 0], [0, -110]], { w: 3, col: '#6a4a2a', pass2: false }); poly([[0, -110], [70, -106], [70, -62], [0, -66]], { wash: '#f8f2e4', washA: 1, w: 2.4, col: '#2a1a0a' }); pencil([[35, -107], [35, -64]], { w: 8, col: '#c8241e', pass2: false }); pencil([[2, -86], [68, -84]], { w: 8, col: '#c8241e', pass2: false }); pop(); }   // флажок Болоньи воткнут в рагу
    pop();
    if (t > EV.td_wed + 0.1) for (let i = 0; i < 6; i++) { const q = ((t - EV.td_wed) * 0.6 + i / 6) % 1; push(400 + Math.sin(q * 6 + i) * 40, 1080 - q * 300, 0.6 + q * 0.6); const hp = [[0, 14], [-16, -2], [-14, -14], [-5, -16], [0, -9], [5, -16], [14, -14], [16, -2]]; blob(hp, { wash: '#e83a4a', washA: 0.9 * (1 - q), line: false }); pop(); }   // сердечки над парой
  }
  function rice(t) {                                                // рис и конфетти на «океаном»
    if (t < EV.td_ocean - 0.05 || t > EV.td_ocean + 2.4) return; const q0 = t - EV.td_ocean + 0.05;
    for (let i = 0; i < 46; i++) { const r = rng(48220 + i), x = 200 + r() * 700, y = 300 + q0 * (260 + r() * 300) + r() * 300, a = 1 - clamp((q0 - 1.6) / 0.8); if (y > 1600) continue; ell(x + Math.sin(t * 3 + i) * 20, y, i % 3 ? 4 : 6, i % 3 ? 2.4 : 4, { wash: i % 3 ? '#fbfbf6' : ['#e83a4a', '#3a8ae8', '#e8b840'][i % 3 === 0 ? (i / 3) % 3 | 0 : 0], washA: a, line: false, rot: t * 4 + i }); }
  }
  function front(t) {                                               // передний план: дорожный сундук с наклейками, бухта каната, спасательный круг
    push(330, 1700, 1, -0.03); const tr = rect(-150, -150, 300, 150, { wash: '#6a4a2a', washA: 1, w: 2.4, col: '#1a0a04', key: 48250 }); hatch(tr.path, tr.bb, { gap: 9, a: 0.18, col: '#2a1408', ang: 1.5, key: 48251, w: 1 }); for (const sx of [-110, 110]) rect(sx - 8, -150, 16, 150, { wash: '#c8a040', washA: 1, w: 1, col: '#5a3a08' });
    push(-60, -105, 1, -0.1); rect(-50, -28, 100, 56, { wash: '#f8f2e4', washA: 1, w: 1.4, col: '#3a2a1a' }); pencil([[0, -26], [0, 26]], { w: 8, col: '#c8241e', pass2: false }); pencil([[-48, 0], [48, 0]], { w: 8, col: '#c8241e', pass2: false }); for (const dx of [-30, 30]) rect(dx - 5, -20, 10, 34, { wash: '#a85a3a', washA: 1, w: 1, col: '#3a1a0a' }); pop();   // наклейка Болоньи: крест и две башни
    push(42, -76, 1, 0.08); ell(0, 0, 46, 28, { wash: '#2a5ab0', washA: 1, w: 1.4, col: '#0a1a3a' }); const st = []; for (let k = 0; k < 10; k++) { const a = -1.571 + k * 0.628, rr = k % 2 ? 8 : 18; st.push([Math.cos(a) * rr, Math.sin(a) * rr]); } poly(st, { wash: '#f4f0e8', washA: 1, w: 1, col: '#2a2a2a' }); pop();   // наклейка со звездой — за океан
    push(-20, -30, 1, -0.05); rect(-30, -14, 60, 28, { wash: '#e8c860', washA: 1, w: 1.2, col: '#5a3a08' }); poly([[-20, 6], [0, -8], [20, 6]], { wash: '#2a7a3a', washA: 1, line: false }); pop(); pop();   // наклейка-ярлык
    push(560, 1760, 1); for (let i = 0; i < 4; i++) { const rx = 110 - i * 14, ry = 30 - i * 3; ell(0, -i * 16, rx, ry, { wash: '#c8a870', washA: 1, w: 2, col: '#5a4020', key: 48260 + i }); for (let k = 0; k < 18; k++) { const a = k * 0.349; pencil([[Math.cos(a) * rx * 0.86, -i * 16 + Math.sin(a) * ry * 0.7 - 4], [Math.cos(a + 0.2) * rx, -i * 16 + Math.sin(a + 0.2) * ry + 3]], { w: 1.6, col: '#7a5a30', pass2: false }); } } pop();   // бухта каната с витками
  }
  WORLD.today = (t, u, cat) => {
    lay(14, () => { sky(t); haze('#5a3a5a', 0.08); });
    lay(5, () => { ship(t); });
    lay(2.6, () => { wedding(t); });
    lay(1.5, () => { const rl = []; for (let x = -200; x <= 1300; x += 90) rl.push(x); pencil([[-200, 1180], [1300, 1180]], { w: 12, col: '#f4f0e8', pass2: false }); pencil([[-200, 1250], [1300, 1250]], { w: 6, col: '#e8e0d0', pass2: false }); for (const x of rl) pencil([[x, 1180], [x, 1330]], { w: 8, col: '#e8e0d0', pass2: false });   // леер
      push(120, 1250, 1); ell(0, 0, 60, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 26, col: '#f4f0e8' }); for (let k = 0; k < 4; k++) { const a = k * 1.571 + 0.4; pencil([[Math.cos(a) * 48, Math.sin(a) * 48], [Math.cos(a + 0.4) * 48, Math.sin(a + 0.4) * 48]], { w: 26, col: '#c8241e', pass2: false }); } pop();   // спасательный круг
      couple(t); });
    lay(1, () => { lightPool(700, 1670, 380, 90, 'rgba(255,200,140,1)', 0.25); cat(); castShadow(800, 1690, 240, 170, 0.75, 0.26); });
    lay(0.72, () => { front(t); });
    rice(t);
    scr(() => { shaft(300, 980, 700, 1300, -1.0, 'rgba(255,210,140,1)', 0.1 * sun(t)); }); motes(12, [150, 500, 950, 1400], '#ffe0b0', t, 48270, { sp: 0.3, sz: 2, a: 0.4, wob: 18 });
    moodDark(560, 1100, 520, 1250, '#140a14', 0.42);
  };
  DIR.today = {
    outfit: 'linerT', light: { side: -1, rim: '#ffc890' }, grade: ['#ff9a70', 0.07],
    act: () => [[S0.today, 'sideeye'], [EV.td_half, 'smug'], [EV.td_ragu, 'proud'], [EV.td_wed, 'grin'], [EV.td_ocean, 'laugh'], [S1.today - 0.1, 'talk']],
    pose: (t, u, b) => { const note = t < EV.td_half + 0.05, tray = t > EV.td_ab - 0.2 && t < EV.td_send - 0.1, send = t > EV.td_send - 0.1 && t < EV.td_x - 0.1, tw = t > EV.td_x - 0.1, tear = t > EV.td_half - 0.2 && t < EV.td_half + 0.2;
      return Object.assign(b, { x: 740, y: 1650, s: 1.15, flip: true, look: tw ? [-0.2, 0.1] : send ? [0.4, -0.5] : tray ? [-0.2, 0.1] : t > EV.td_ragu - 0.1 && t < EV.td_ab - 0.2 ? [-0.8, 0.2] : [-0.4, 0],
        hand: tw ? [120, -340] : tray ? [150, -300] : send ? [100, -230] : note ? [140, tear ? -300 : -320] : t < EV.td_wed ? [150, -285] : [110, -260], handF: send ? [140, -380] : tear ? [-130, -300] : [-80, -210],
        prop: note ? 'noteBoP' : tray ? 'trayWedP' : tw ? 'forkBoloP' : null, propAng: tw ? -0.3 + Math.sin(t * 9) * 0.25 : 0.1, tailUp: t > EV.td_ocean && t < EV.td_ocean + 0.8 }); },
    afterCat: (t, u, P) => {
      if (t > EV.td_half + 0.05 && t < EV.td_half + 1.2) { const q = clamp((t - EV.td_half - 0.05) / 1.15), hx = P.x - 140 * P.s, hy = P.y - 320 * P.s - 60;   // записка FAKE? рвётся пополам
        for (const sg of [-1, 1]) { push(hx + sg * 20 - q * (sg < 0 ? 220 : 50), hy + q * 120 * (sg < 0 ? -1 : 0.5) + q * q * 560, 1, sg * q * 2.4); poly(sg < 0 ? [[-46, -60], [0, -60], [-6, -20], [4, 10], [-4, 52], [-46, 52]] : [[0, -60], [46, -60], [46, 52], [-4, 52], [4, 10], [-6, -20]], { wash: '#f8f2e0', washA: 1 - q * 0.5, w: 1.6, col: '#5a4a3a' }); txt(sg < 0 ? 'FA' : 'KE?', sg * 22, -10, 22, { font: 'Hand', col: '#c8241e', align: 'center' }); pop(); } }
      if (t > EV.td_send && t < EV.td_send + 1.6) { const q = clamp((t - EV.td_send) / 1.6), sx = P.x - 140 * P.s, sy = P.y - 380 * P.s, x = sx - q * 520, y = sy - q * 520 + Math.sin(q * 9) * 40;   // бумажный самолётик «отправь» летит к зрителю
        push(x, y, 1.1 + q * 1.4, Math.PI + 0.5 + Math.sin(q * 9) * 0.2); poly([[-40, 0], [40, -10], [-20, 14]], { wash: '#f8f2e0', washA: 1, w: 1.6, col: '#5a4a3a' }); poly([[-40, 0], [40, -10], [-14, -14]], { wash: '#e8e0cc', washA: 1, w: 1.6, col: '#5a4a3a' }); pop();
        for (let i = 1; i < 6; i++) { const qq = Math.max(0, q - i * 0.04); ell(sx - qq * 520, sy - qq * 520 + Math.sin(qq * 9) * 40, 3, 3, { wash: '#ffffff', washA: 0.5 - i * 0.08, line: false }); } }
    },
    hud: t => { infoPlate(t, EV.td_ragu - 0.1, EV.td_ocean + 0.45, { kind: 'list', title: 'ВЕРДИКТ ТОМА', rows: [['рагу', 'из Болоньи ✓', '#3a8a3a'], ['+ спагетти', 'свадьба в США', '#2a5ab0']] });
      const ab = popK(t, EV.td_ab - 0.05, 0.35); if (ab > 0) { for (const [i, lb2, col] of [[0, 'А  СПАГЕТТИ', '#d9482b'], [1, 'Б  ТАЛЬЯТЕЛЛЕ', '#2a7a3a']]) { push(700, 560 + i * 130, ab * (1 + 0.04 * Math.sin(t * 6 + i))); hudBox('кнопка ' + i, -190, -50, 190, 50); rect(-190, -50, 380, 100, { wash: col, washA: 1, w: 4, col: '#2a1a0a', key: 48300 + i }); txt(lb2, 0, 22, fitSize(lb2, 50, 'Osw', 340), { font: 'Osw', col: '#fff8ec', align: 'center' }); pop(); } } },
    cam: () => [[S0.today, 560, 1080, 0.2], [EV.td_ragu, 550, 1100, 0.24], [EV.td_wed, 530, 1110, 0.27], [EV.td_ocean, 545, 1100, 0.26], [S1.today, 555, 1090, 0.24]]
  };
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_send, 'wink'], [EV.td_mayor, 'smug'], [EV.td_x, 'laugh']],
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 20, L[3] + 0.03]]; } });
  TRANS_IN.today = { a: 0.15, b: 0.7, runA: 1, fx(k, t, A, B) {   // океанская волна с пенным гребнем катится справа налево — за ней палуба лайнера
    const F = lerp(1250, -620, sm(k)), W = 300, xf = y => F + (1920 - y) * 0.18 + 46 * Math.sin(y / 170 + t * 5);
    drawBuf(A, 1, 540, 960); const bp = new Path2D(); bp.moveTo(1200, -20); for (let y = -20; y <= 1940; y += 40) bp.lineTo(xf(y) + W * 0.55, y); bp.lineTo(1200, 1940); bp.closePath(); inPath(bp, () => drawBuf(B, 1, 540, 960));
    scr(() => { const wp = new Path2D(); wp.moveTo(xf(-20), -20); for (let y = -20; y <= 1940; y += 40) wp.lineTo(xf(y), y); for (let y = 1940; y >= -20; y -= 40) wp.lineTo(xf(y) + W, y); wp.closePath();
      const g = ctx.createLinearGradient(F, 0, F + W + 300, 0); g.addColorStop(0, 'rgba(30,70,120,1)'); g.addColorStop(0.35, 'rgba(40,110,150,0.95)'); g.addColorStop(0.75, 'rgba(70,150,170,0.5)'); g.addColorStop(1, 'rgba(120,190,200,0)'); ctx.fillStyle = g; ctx.fill(wp);
      ctx.save(); ctx.clip(wp); ctx.strokeStyle = 'rgba(200,235,245,0.4)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); for (let y = -20; y <= 1940; y += 40) { const x = xf(y) + 40 + i * 28 + 10 * Math.sin(y / 90 + i); y === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore();
      for (let y = -20; y <= 1940; y += 34) { const r = rng(48400 + Math.floor(y)); const x = xf(y); ell(x + r() * 10, y, 22 + r() * 16, 18 + r() * 10, { wash: '#f4fbff', washA: 0.95, line: false }); }   // пенный гребень
      for (let i = 0; i < 40; i++) { const r = rng(48500 + i), y = r() * 1920, x = xf(y) - 30 - r() * 140; ell(x, y + Math.sin(t * 7 + i) * 10, 4 + r() * 6, 4 + r() * 6, { wash: '#e8f6ff', washA: 0.8, line: false }); } });   // брызги
  } };
})();
