/* 041 — `mayor`: «Мэр Болоньи собрал фото «спагетти болоньезе» со всего мира — и назвал фейком».
   Зал ратуши (Палаццо д'Аккурсио): фрески, окно на площадь с недостроенным фасадом базилики, люстра; доска с фотографиями
   «болоньезе» со всего мира (появляются по одной на «фото», города — на «со всего мира»), мэр с трёхцветной лентой у стола —
   на «фейком» бьёт штампом FAKE по снимку, по доске бежит цепочка штампов, вспышки фотографов. Том — репортёр с блокнотом.
   Переход В сцену: макаронина-хлыст проносится по кадру слева направо — за ней зал ратуши. Свет: высокое окно справа (лучи). */
(() => {
  EV.my_photo = wtw('s1', 'фото');
  EV.my_world = wtw('s1', 'мира');
  EV.my_fake = wtw('s1', 'фейком.');
  SHAKES.push([EV.my_fake + 0.05, 0.25, 10]);
  KEYW.push('фейком.');

  const CITY = ['LONDON', 'NEW YORK', 'SYDNEY', 'BERLIN', 'TOKYO', 'RIO', 'PARIS', 'DUBAI', 'TORONTO'];
  const PH = [[510, 480], [665, 480], [812, 480], [510, 622], [796, 622], [240, 768], [410, 768], [580, 768], [750, 768]];   // фото на доске (мир, слой 4)
  const phK = (t, i) => sm(clamp((t - EV.my_photo + 0.15 - i * 0.11) / 0.28));
  const stK = (t, i) => popK(t, EV.my_fake + 0.12 + i * 0.05, 0.22);
  function photoDish(x, y, w, h, i, t) {                            // снимок «болоньезе»: тарелка, кольца пасты, рагу — у каждого города свой фон и подача
    const r = rng(42520 + i * 7), bg = ['#cfd8e0', '#e8d8b8', '#bfe0e8', '#d8d0c0', '#f0d8d0', '#c8e8c0', '#e0d0e8', '#f0e0b0', '#d0dce8', '#f0d0b8', '#d8e0e8', '#e8d0a0'][i];
    const fr = rect(x, y, w, h, { wash: '#fbf8f0', washA: 1, w: 1.6, col: '#3a3028', key: 42530 + i }); rect(x + 6, y + 6, w - 12, h - 34, { wash: bg, washA: 1, line: false });
    const cx = x + w / 2, cy = y + (h - 28) / 2 + 4; ell(cx, cy + 6, w * 0.36, h * 0.2, { wash: '#ffffff', washA: 1, w: 1.4, col: '#6a6a6a' });
    for (let k = 0; k < 6; k++) { const a0 = r() * 6.283, rr = w * (0.1 + r() * 0.12), pts = []; for (let j = 0; j < 5; j++) { const a = a0 + j * 0.8; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.45]); } pencil(spline(pts, false, 4), { w: 2.6, col: '#e8c060', pass2: false }); }
    ell(cx + (r() - 0.5) * 10, cy - 4, w * 0.13, h * 0.08, { wash: i % 4 === 1 ? '#c83a20' : '#a82a14', washA: 1, w: 1, col: '#4a0a04' });
    if (i % 3 === 0) ell(cx + 14, cy - 10, 5, 3, { wash: '#3a8a2a', washA: 1, line: false }); if (i % 3 === 1) for (let k = 0; k < 3; k++) ell(cx - 10 + k * 9, cy - 12, 3.5, 3.5, { wash: '#8a5a3a', washA: 1, w: 0.8, col: '#2a1a0a' });   // базилик / фрикадельки
    const lb = CITY[i], fz = fitSize(lb, 19, 'Osw', w - 14); txt(lb, cx, y + h - 9, fz, { font: 'Osw', col: '#2a2420', align: 'center' }); ctx.save(); ctx.font = `700 ${fz}px Osw`; const tw = ctx.measureText(lb).width; ctx.restore(); hudBox('my_ph' + i, cx - tw / 2 - 4, y + h - 28, cx + tw / 2 + 4, y + h - 2);
    const sk = stK(t, i); if (t > EV.my_fake + 0.12 + i * 0.05) { push(cx, cy, 1.5 - 0.5 * sk, -0.3 + (r() - 0.5) * 0.3); ctx.globalAlpha *= 0.9; rect(-52, -17, 104, 34, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#d81e1e' }); txt('FAKE', 0, 11, 28, { font: 'Osw', col: '#d81e1e', align: 'center' }); pop(); }
  }
  function back(t) {                                                // стена зала: фриз-фреска, кессоны, деревянные панели, портреты, окно на площадь
    vgrad(-600, 1700, ['#5a3a28', '#7a5034', '#4a2c1a']);
    const fz = rect(-500, -160, 2100, 300, { wash: '#c89a68', washA: 1, w: 2, col: '#4a2a14', key: 42540 }); hatch(fz.path, fz.bb, { gap: 12, a: 0.1, col: '#5a3a1a', ang: 0.5, key: 42541, w: 1 });
    for (let i = 0; i < 10; i++) { const x = -460 + i * 210; rect(x, -140, 180, 120, { wash: '#a8784a', washA: 1, w: 2, col: '#4a2a14' }); ell(x + 90, -80, 40, 34, { wash: ['#6a8aa8', '#a85a3a', '#8aa86a'][i % 3], washA: 0.7, w: 1.2, col: '#3a2a14' }); }   // кессоны с медальонами
    for (let i = 0; i < 6; i++) { const r = rng(42545 + i), x = -420 + i * 330; human(x + 60, 120, 0.42, 0, { body: ['#8a2a2a', '#2a4a8a', '#6a5a2a'][i % 3], legs: '#3a2a1a', hair: '#3a2a1a', face: 'calm', armL: 'down', armR: i % 2 ? 'point' : 'hips', seed: 42546 + i, hat: i % 2 ? 'crown' : 'hood' }); }   // фреска: процессия
    pencil([[-500, 150], [1600, 150]], { w: 6, col: '#e8c890', a: 0.8, pass2: false }); pencil([[-500, 1130], [1600, 1130]], { w: 5, col: '#2a1408', pass2: false });
    for (let i = 0; i < 9; i++) { const x = -460 + i * 240, pn = rect(x, 1140, 220, 420, { wash: '#6a3a1c', washA: 1, w: 2, col: '#2a1408', key: 42550 + i }); shadeG(pn.path, x, 1140, x + 220, 1560, '#2a1408', 0.4); rect(x + 24, 1170, 172, 360, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#3a1c0c' }); }
    for (const [x, y, c] of [[-300, 300, '#3a4a2a'], [-60, 330, '#4a2a2a']]) { const fr = rect(x, y, 190, 250, { wash: '#c8a050', washA: 1, w: 3, col: '#4a3010' }); rect(x + 16, y + 16, 158, 218, { wash: c, washA: 1, line: false }); human(x + 95, y + 230, 0.5, 0, { body: '#1a1a2a', legs: '#1a1a2a', hair: '#cfcfcf', face: 'calm', armL: 'hold', armR: 'down', seed: 42560 + x }); }   // портреты прежних мэров
    const W = rect(1080, 180, 360, 900, { wash: '#bcd8f0', washA: 1, w: 4, col: '#3a2010', key: 42565 });   // окно на площадь
    ctx.save(); ctx.clip(W.path); vgrad(180, 1080, ['#9cc8f0', '#d8ecf8', '#f0e8d8']); for (let i = 0; i < 4; i++) ell(1120 + i * 90, 260 + (i % 2) * 40, 60, 18, { wash: '#ffffff', washA: 0.6, line: false });
    push(1260, 980, 1); const bs = rect(-170, -420, 340, 420, { wash: '#c88a5a', washA: 1, w: 2, col: '#5a2a14', key: 42566 }); hatch(bs.path, bs.bb, { gap: 9, a: 0.2, col: '#7a3a1a', ang: 0, key: 42567, w: 1 });   // недостроенный фасад базилики: низ мрамор, верх голый кирпич
    rect(-170, -150, 340, 150, { wash: '#f0e8e0', washA: 1, w: 1.4, col: '#8a7a6a' }); for (let k = 0; k < 3; k++) rect(-120 + k * 90, -110, 60, 110, { wash: '#3a2a20', washA: 1, w: 1.2, col: '#1a0a04' }); poly([[-170, -420], [0, -500], [170, -420]], { wash: '#c88a5a', washA: 1, w: 2, col: '#5a2a14' }); pop(); ctx.restore();
    for (let k = 0; k < 3; k++) pencil([[1080 + k * 120, 180], [1080 + k * 120, 1080]], { w: 6, col: '#3a2010', pass2: false }); for (let k = 0; k < 5; k++) pencil([[1080, 180 + k * 180], [1440, 180 + k * 180]], { w: 5, col: '#3a2010', pass2: false });
    const cu = rect(1000, 120, 90, 1000, { wash: '#8a1a1a', washA: 1, w: 2, col: '#3a0a0a', key: 42568 }); shadeG(cu.path, 1000, 0, 1090, 0, '#3a0404', 0.5); for (let k = 0; k < 5; k++) pencil([[1012 + k * 18, 130], [1008 + k * 18, 1110]], { w: 2, col: '#5a0a0a', a: 0.6, pass2: false });   // штора
    for (const [x, c] of [[860, ['#2a8a3a', '#f4f0e8', '#c8241e']], [940, ['#f4f0e8', '#c8241e', '#f4f0e8']]]) { pencil([[x, 220], [x, 1120]], { w: 4, col: '#c8a050', pass2: false }); for (let k = 0; k < 3; k++) rect(x + 4, 240 + k * 56, 70, 56, { wash: c[k], washA: 1, w: 1, col: '#3a2a1a' }); }   // флаги: Италия, Болонья (крест)
  }
  function chandelier(t) {                                          // люстра: латунь и лампочки-свечи
    push(560, 120, 1, Math.sin(t * 0.8) * 0.02); pencil([[0, -400], [0, 0]], { w: 4, col: '#4a3a1a', pass2: false }); const b = ell(0, 20, 150, 34, { wash: '#c8a050', washA: 1, w: 2, col: '#4a3010', key: 42570 }); metalG(b.path, -40, 0, 160, '#fff0c0', '#c8a050', '#5a4010', 0.6);
    for (let k = 0; k < 8; k++) { const a = k * 0.785, x = Math.cos(a) * 140, y = 20 + Math.sin(a) * 30; rect(x - 5, y - 40, 10, 40, { wash: '#f8f0e0', washA: 1, w: 1, col: '#6a5a40' }); ell(x, y - 46, 6, 9, { wash: '#ffe8a0', washA: 1, line: false }); }
    glow(0, -10, 220, 'rgba(255,220,150,1)', 0.35); pop();
  }
  function board(t) {                                               // доска с фото «болоньезе» со всего мира + нитки к Болонье
    const bd = rect(220, 456, 750, 610, { wash: '#b8885a', washA: 1, w: 3, col: '#3a2010', key: 42580 }); hatch(bd.path, bd.bb, { gap: 7, a: 0.16, col: '#6a4020', ang: 0.8, key: 42581, w: 1 }); rect(206, 442, 778, 638, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#4a2a10' });
    for (let i = 0; i < 26; i++) { const r = rng(42582 + i); ell(240 + r() * 710, 470 + r() * 580, 2, 2, { wash: '#5a3a1a', washA: 0.5, line: false }); }   // поры пробки
    const pin = [765, 690]; blob([[742, 604], [770, 618], [790, 660], [820, 700], [846, 742], [826, 752], [800, 720], [770, 690], [748, 650]], { wash: '#8ab86a', washA: 1, w: 2, col: '#2a4a1a', key: 42583 }); ell(784, 700, 9, 9, { wash: '#c8241e', washA: 1, w: 1.4, col: '#4a0a0a' });   // сапог Италии
    ell(pin[0], pin[1] + 52, 58, 24, { wash: '#f4e8c8', washA: 1, w: 2, col: '#3a2a14' }); const pin2 = [pin[0], pin[1] + 52]; txt('BOLOGNA', pin2[0], pin2[1] + 8, fitSize('BOLOGNA', 22, 'Osw', 100), { font: 'Osw', col: '#b8241e', align: 'center' }); hudBox('my_bo', pin2[0] - 52, pin2[1] - 14, pin2[0] + 52, pin2[1] + 14);
    for (let i = 0; i < 3; i++) { const x = 250 + i * 70, y = 480 + i * 40; rect(x, y, 150, 110, { wash: '#efe6d0', washA: 0.95, w: 1, col: '#6a5a40' }); for (let k = 0; k < 5; k++) pencil([[x + 12, y + 18 + k * 18], [x + 130, y + 18 + k * 18]], { w: 1.4, col: '#8a8070', a: 0.6, pass2: false }); }   // старые вырезки (под карточкой)
    const wk = sm(clamp((t - EV.my_world + 0.1) / 0.6));
    for (let i = 0; i < PH.length; i++) { const k = phK(t, i); if (k <= 0) continue; const [x, y] = PH[i];
      if (wk > 0) { const sx = x + 75, sy = y + 6, ex = lerp(sx, 784, wk), ey = lerp(sy, 700, wk); pencil([[sx, sy], [(sx + ex) / 2, Math.max(sy, ey) + 24], [ex, ey]], { w: 2, col: '#c8241e', a: 0.85, pass2: false }); }
      push(x + 75, y + 60, 0.6 + 0.4 * k, (rng(42590 + i)() - 0.5) * 0.12 + (1 - k) * 0.5); ctx.globalAlpha *= k; photoDish(-75, -60, 150, 124, i, t); ell(0, -56, 7, 7, { wash: '#c8241e', washA: 1, w: 1.2, col: '#4a0a0a' }); pop(); }
  }
  function mayor(t) {                                               // мэр: тёмный костюм, трёхцветная лента через плечо; показывает на доску, на «фейком» — штамп
    const sl = clamp((t - EV.my_fake + 0.35) / 0.35), down = t > EV.my_fake ? 1 : sl, up = t < EV.my_fake - 0.35;
    human(366, 1422, 1.45, t, { body: '#1e2230', legs: '#1a1a22', hair: '#8a8a8a', face: t > EV.my_fake ? 'angry' : t > EV.my_photo ? 'calm' : 'smile', armL: 'hips', armR: t < EV.my_world ? 'point' : t < EV.my_fake - 0.12 ? 'up' : 'hold', seed: 42600, beard: 'short', flip: true });
    push(366, 1422, 1.45); for (const [k, c] of [[0, '#2a8a3a'], [1, '#f4f0e8'], [2, '#c8241e']]) poly([[-44 + k * 12, -250], [-32 + k * 12, -250], [40 + k * 12, -100], [28 + k * 12, -100]], { wash: c, washA: 1, w: 1, col: '#2a2a2a' });   // лента-триколор
    ell(-38, -176, 9, 9, { wash: '#c8a050', washA: 1, w: 1.2, col: '#4a3010' }); pop();
    if (t > EV.my_world - 0.05) { const sd = t < EV.my_fake - 0.12 ? 0 : 1, hx = 366 + lerp(82, 30, sd) * 1.45, hy = 1422 - lerp(320, 132, sd) * 1.45 + (sd ? 0 : -Math.sin(t * 5) * 8); push(hx, hy + 40, 1.25, sd ? 0 : 0.2); rect(-16, -110, 32, 90, { wash: '#5a3a1a', washA: 1, w: 2, col: '#1a0a04' }); ell(0, -116, 28, 18, { wash: '#7a4a24', washA: 1, w: 2, col: '#1a0a04' }); rect(-46, -24, 92, 26, { wash: '#b8241e', washA: 1, w: 2, col: '#4a0a0a' }); pop(); }
  }
  function photog(t) {                                              // фотографы: вспышки на «фейком»
    for (const [x, y, s, sd, dt] of [[930, 1430, 1.0, 42610, 0]]) { human(x, y, s, t, { body: sd === 42610 ? '#4a5a3a' : '#5a3a4a', legs: '#2a2a2a', hair: '#3a2a1a', face: t > EV.my_fake ? 'shock' : 'calm', armL: 'hold', armR: 'hold', seed: sd, flip: sd === 42610, hat: 'cap' });
      push(x + (sd === 42610 ? -10 : 10), y - 300 * s, s); const cb = rect(-40, -26, 80, 52, { wash: '#2a2a2e', washA: 1, w: 2, col: '#0a0a0a' }); ell(sd === 42610 ? -40 : 40, 0, 20, 20, { wash: '#4a4a52', washA: 1, w: 2, col: '#0a0a0a' }); rect(-12, -46, 24, 20, { wash: '#d8d8d8', washA: 1, w: 1.4, col: '#2a2a2a' });
      const fl = clamp(1 - Math.abs(t - EV.my_fake - 0.1 - dt) / 0.12); if (fl > 0) glow(0, -40, 260, 'rgba(255,255,240,1)', 0.75 * fl); pop(); }
    const f2 = clamp(1 - Math.abs(t - EV.my_fake - 0.24) / 0.1); if (f2 > 0) glow(60, 1000, 380, 'rgba(255,255,240,1)', 0.6 * f2);   // вспышка из-за кадра слева
  }
  function desk(t) {                                                // стол мэра: зелёное сукно, снимок под штамп, бумаги, глобус, табличка SINDACO
    push(0, -84, 1);
    const dk = rect(120, 1340, 620, 300, { wash: '#5a3018', washA: 1, w: 3, col: '#1a0a04', key: 42620 }); shadeG(dk.path, 120, 1340, 120, 1640, '#1a0a04', 0.5); hatch(dk.path, dk.bb, { gap: 10, a: 0.12, col: '#2a1408', ang: 1.5, key: 42621, w: 1 });
    poly([[100, 1340], [760, 1340], [740, 1300], [120, 1300]], { wash: '#2a5a3a', washA: 1, w: 2, col: '#0a2a14' }); for (let k = 0; k < 3; k++) rect(160 + k * 200, 1380, 160, 220, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#3a1c0c' });
    for (let i = 0; i < 5; i++) { const r = rng(42625 + i); poly([[150 + i * 26, 1312], [230 + i * 26, 1308], [236 + i * 26, 1300], [156 + i * 26, 1304]], { wash: '#f4efe0', washA: 1, w: 1, col: '#6a6050' }); }   // стопка бумаг
    const sk = popK(t, EV.my_fake, 0.25); push(400, 1306, 1, -0.04); rect(-80, -14, 160, 18, { wash: '#fbf8f0', washA: 1, w: 1.4, col: '#3a3028' }); ell(0, -6, 50, 7, { wash: '#e8c060', washA: 1, w: 1, col: '#8a6a20' });
    if (t > EV.my_fake) { push(0, -8, 1.3 - 0.3 * sk); rect(-40, -8, 80, 14, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#d81e1e' }); pop(); } pop();
    push(630, 1300, 1, t * 0.6); ell(0, -40, 38, 38, { wash: '#4a8ab8', washA: 1, w: 2, col: '#1a3a5a' }); for (let k = 0; k < 3; k++) blob([[-20 + k * 14, -60 + k * 12], [-8 + k * 14, -54 + k * 12], [-12 + k * 14, -42 + k * 12]], { wash: '#6a9a4a', washA: 1, w: 1, col: '#2a4a1a' }); pop();   // глобус крутится
    pencil([[630, 1300], [630, 1340]], { w: 4, col: '#c8a050', pass2: false }); ell(630, 1300, 44, 10, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#c8a050' });
    const np = rect(222, 1250, 150, 40, { wash: '#2a1a0a', washA: 1, w: 2, col: '#0a0404' }); txt('SINDACO', 297, 1278, fitSize('SINDACO', 22, 'Osw', 130), { font: 'Osw', col: '#e8c890', align: 'center' }); hudBox('my_sind', 226, 1254, 368, 1286);
    ell(520, 1300, 30, 10, { wash: '#2a1a4a', washA: 1, w: 1.4, col: '#0a0a1a' }); pencil([[520, 1300], [560, 1250]], { w: 3, col: '#c8a050', pass2: false });   // чернильница и перо
    castShadow(430, 1556, 420, 120, 0.7, 0.25);
    pop();
    if (t > EV.my_fake) for (let i = 0; i < 5; i++) { const r = rng(42640 + i), q = clamp((t - EV.my_fake) / 1.2), x = 260 + r() * 360 + q * (r() - 0.7) * 500, y = 1210 - q * (260 + r() * 300) + q * q * 520; push(x, y, 0.8, q * (r() - 0.5) * 6); rect(-40, -28, 80, 56, { wash: '#fbf8f0', washA: 1 - q * 0.6, w: 1.4, col: '#6a6050' }); pop(); }   // листы взлетают со стола
  }
  function front(t) {                                               // передний план: микрофоны на стойках, кабели, летящие листы
    for (const [x, y, a, c] of [[140, 1900, -0.5, '#3a3a40'], [300, 1960, -0.3, '#b82a2a'], [460, 1980, -0.15, '#2a5a8a']]) { push(x, y, 1, a); pencil([[0, 0], [0, -520]], { w: 8, col: '#1a1a1a', pass2: false }); const m = ell(0, -560, 34, 50, { wash: c, washA: 1, w: 2, col: '#0a0a0a' }); hatch(m.path, m.bb, { gap: 5, a: 0.25, col: '#0a0a0a', ang: 0.8, w: 1 }); pop(); }
  }
  WORLD.mayor = (t, u, cat) => {
    lay(18, () => { back(t); haze('#6a4a30', 0.08); });
    lay(6, () => { chandelier(t); });
    lay(4, () => { board(t); lightPool(700, 700, 360, 260, 'rgba(255,236,200,1)', 0.16); });
    lay(3, () => { photog(t); });
    lay(2.2, () => { mayor(t); });
    lay(1.8, () => { desk(t); });
    lay(1, () => { lightPool(760, 1660, 420, 90, 'rgba(255,230,190,1)', 0.25); cat(); castShadow(760, 1690, 230, 150, 0.7, 0.24); });
    lay(0.6, () => { front(t); });
    scr(() => { shaft(-120, 120, 380, 2100, -0.62, 'rgba(255,236,200,1)', 0.2); shaft(-160, 520, 200, 1700, -0.66, 'rgba(255,236,200,1)', 0.12); }); rays(-60, 200, 0.75, 0.3, 1600, 'rgba(255,240,210,1)', 0.06, 5, t); motes(22, [500, 300, 1000, 1400], '#fff0d0', t, 42650, { sp: 0.6, sz: 2.2, a: 0.5, wob: 24 });
    moodDark(640, 980, 520, 1250, '#140804', 0.45);
  };
  DIR.mayor = {
    outfit: 'pressT', light: { side: 1, rim: '#fff0d0' }, grade: ['#ffb070', 0.05],
    act: () => [[S0.mayor, 'talk'], [EV.my_photo, 'suspicious'], [EV.my_world, 'awe'], [EV.my_fake, 'shock'], [EV.my_fake + 0.7, 'smug']],
    pose: (t, u, b) => { const wr = t > EV.my_photo && t < EV.my_fake, sh = t > EV.my_fake && t < EV.my_fake + 0.6, wq = Math.sin(t * 22) * 8 * (wr ? 1 : 0);
      return Object.assign(b, { x: 760, y: 1650, s: 1.15, flip: true, look: sh ? [-0.8, 0.1] : t > EV.my_photo && t < EV.my_world + 0.3 ? [-0.6, -0.7] : [-0.8, 0.2],
        hand: [120, -270], handF: wr ? [-20 + wq, -200 + Math.abs(wq) * 0.5] : sh ? [-130, -330] : [-100, -170], prop: 'noteBoP', propAng: 0.15, tailUp: sh, earsBack: sh, squash: sh ? 0.05 : 0 }); },
    afterCat: (t, u, P) => {                                        // карандаш в другой лапе строчит; на «фейком» — подлетает
      const sh = t > EV.my_fake ? clamp((t - EV.my_fake) / 0.5) : 0, wr = t > EV.my_photo && t < EV.my_fake, wq = Math.sin(t * 22) * 8 * (wr ? 1 : 0);
      const hx = P.x + (sh ? 130 : wr ? 20 - wq : 100) * P.s, hy = P.y + (sh ? -330 : wr ? -200 + Math.abs(wq) * 0.5 : -170) * P.s, yy = sh > 0 && sh < 1 ? -Math.sin(sh * Math.PI) * 120 : 0;
      push(hx, hy + yy, P.s, -0.9 + sh * 4); rect(-5, -70, 10, 80, { wash: '#f0c030', washA: 1, w: 1.4, col: '#3a2a0a' }); poly([[-5, 10], [5, 10], [0, 26]], { wash: '#e8c8a0', washA: 1, w: 1, col: '#3a2a0a' }); pop(); },
    cam: () => [[S0.mayor, 640, 1120, 0.24], [EV.my_photo, 620, 1080, 0.28], [EV.my_world, 600, 1060, 0.3], [EV.my_fake, 580, 1100, 0.32], [S1.mayor, 590, 1110, 0.33]]
  };
  TRANS_IN.mayor = { a: 0.0, b: 0.5, runA: 1, fx(k, t, A, B) {      // макаронина-хлыст: пролетает слева направо — за ней зал ратуши
    drawBuf(A, 1, 540, 960); const e = sm(k), X = -260 + e * 1700, wv = y => X + Math.sin(y * 0.005 + k * 8) * 170 * (1 - e) - (y - 960) * 0.18;
    const C = new Path2D(); C.moveTo(-60, -60); for (let y = -60; y <= 1980; y += 40) C.lineTo(wv(y), y); C.lineTo(-60, 1980); C.closePath(); inPath(C, () => drawBuf(B, 1, 540, 960));
    scr(() => { const pts = []; for (let y = -60; y <= 1980; y += 80) pts.push([wv(y), y]); spagStr(pts, 46, { key: 42660 });
      for (let i = 0; i < 12; i++) { const r = rng(42670 + i), y = r() * 1900, q = (k * 3 + r()) % 1; ell(wv(y) + 30 + q * 160, y + q * q * 120, 9 - q * 5, 7 - q * 4, { wash: CBO.sauce, washA: 1 - q, line: false }); } });
  } };
})();
