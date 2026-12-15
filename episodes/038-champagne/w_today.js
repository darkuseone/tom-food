/* 038 — `today` (+ `button`): «Сегодня — 266 миллионов бутылок в год. / Вердикт Тома: монах пузыри гонял, вдова муть убрала, а придумали — англичане! /
   Сколько пузырьков в бокале? Пиши число! Подпишись — откроем ещё!»
   Эперне ночью: проспект шампанского — особняки с горящими окнами, кованые фонари, гирлянды, звёздное небо («пью звёзды» — рифма к рекламе).
   Гости в вечернем с бокалами, официант. Хиро-шот: пирамида из 10 купе на столе. На «Сегодня» Том во фраке наливает из бутылки в верхний бокал —
   золотой каскад стекает по ярусам, бокалы наполняются, пена, искры. Плашка «266 млн бутылок в год». «Вердикт Тома» — список трёх подозреваемых.
   «англичане!» — тост, звон бокалов гостей. Кнопка: Том с бокалом, пузыри в бокале складываются в «?», поле ответа «твоё число: ___».
   Переход В сцену: пробка вылетает из бутылки во весь кадр, пена переливается через край и смывает Лондон. */
(() => {
  EV.td_now = wtw('t1', 'Сегодня');
  EV.td_num = wtw('t1', '266');
  EV.td_year = wtw('t1', 'год.');
  EV.td_verd = wtw('t2', 'Вердикт');
  EV.td_monk = wtw('t2', 'монах');
  EV.td_widow = wtw('t2', 'вдова');
  EV.td_eng = wtw('t2', 'англичане!');
  EV.td_q = wtw('x1', 'Сколько');
  EV.td_write = wtw('x1', 'Пиши');
  EV.td_sub = wtw('x1', 'Подпишись');
  SHAKES.push([EV.td_eng + 0.05, 0.12, 4]);
  KEYW.push('266', 'англичане!');
  const pourK = t => clamp((t - EV.td_now + 0.05) / 2.6), fillRow = (t, row) => sm(clamp((pourK(t) * 2.6 - 0.2 - row * 0.5) / 0.5));
  const CX = 520, CY = 1440, SP = 74, CS = 0.55, ROWS = [1, 2, 3, 4];

  function night(t) {                                                     // дальний план: звёздное небо, особняки Эперне, фонари, гирлянды
    vgrad(-200, 1500, ['#0a0e2a', '#1e1a4a', '#4a2a5a']);
    for (let i = 0; i < 70; i++) { const r = rng(39900 + i), sx = -400 + r() * 1900, sy = -100 + r() * 800, tw = 0.5 + 0.5 * Math.sin(t * 3 + i); ell(sx, sy, 2 + r() * 2 * tw, 2 + r() * 2 * tw, { wash: '#fff8d8', washA: 0.5 + 0.5 * tw, line: false }); }
    for (let i = 0; i < 5; i++) { const hx = -500 + i * 420, hw = 360, hh = 520 + (i % 2) * 80, hy = 1300; const hs = rect(hx, hy - hh, hw, hh, { wash: ['#4a3a4a', '#3a3a52', '#4a3e40', '#3e3a4a', '#4a3a48'][i], washA: 1, w: 2.4, col: '#0a0810', key: 39940 + i });
      shadeG(hs.path, hx, 0, hx + hw, 0, '#0a0810', 0.45); poly([[hx - 20, hy - hh], [hx + hw / 2, hy - hh - 120], [hx + hw + 20, hy - hh]], { wash: '#2a2a3a', washA: 1, w: 2.4, col: '#0a0810' });   // мансарды
      for (let r2 = 0; r2 < 3; r2++) for (let c = 0; c < 3; c++) { const on = (i + r2 + c) % 3 !== 0, wx = hx + 40 + c * 110, wy = hy - hh + 60 + r2 * 150; rect(wx, wy, 70, 100, { wash: on ? '#ffd890' : '#1a1a2a', washA: 1, w: 2, col: '#0a0810' }); if (on) pencil([[wx + 35, wy], [wx + 35, wy + 100]], { w: 2, col: '#8a6a3a', pass2: false }); }
      if (i === 2) { rect(hx + 60, hy - hh - 60, 240, 50, { wash: '#2a1a0a', washA: 1, w: 2, col: '#c8a050' }); txt('MAISON', hx + 180, hy - hh - 26, 30, { font: 'Osw', col: '#e8c860', align: 'center' }); hudBox('вывеска MAISON', hx + 60, hy - hh - 60, hx + 300, hy - hh - 10); } }
    for (let k = 0; k < 2; k++) { const pts = []; for (let i = 0; i <= 20; i++) { const x = -400 + i * 95, y = 760 + k * 120 + Math.sin(i / 20 * Math.PI) * 60; pts.push([x, y]); } pencil(pts, { w: 2, col: '#2a2a2a', pass2: false });   // гирлянды
      for (let i = 0; i < 20; i++) { const tw = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.7 + k); ell(pts[i][0], pts[i][1] + 10, 8, 10, { wash: i % 3 ? '#ffe8a0' : '#ffb870', washA: tw, w: 1, col: '#8a6a3a' }); } }
    for (const lx of [-260, 1340]) { rect(lx - 8, 900, 16, 420, { wash: '#1a1a1a', washA: 1, w: 2 }); push(lx, 880, 1); poly([[-36, 0], [36, 0], [26, -70], [-26, -70]], { wash: '#ffe0a0', washA: 0.9, w: 3, col: '#1a1a1a' }); glow(0, -36, 160, 'rgba(255,220,150,1)', 0.45); pop(); }   // фонари
  }
  function guests(t) {                                                    // средний план: гости с бокалами, официант
    const toast = t > EV.td_eng - 0.1 && t < EV.td_eng + 1.4;
    [[230, '#2a2a3a', '#d8c8b8', 'smile'], [370, '#8a1a3a', '#5a3a1a', 'grin'], [1010, '#1a3a4a', '#2a1a0a', 'smile']].forEach(([gx, bc, hc, fc], i) => { human(gx, 1390, 0.92, t, { body: bc, legs: i === 1 ? bc : '#1a1a20', hair: hc, face: toast ? 'grin' : fc, armL: 'down', armR: toast ? 'up' : 'hold', seed: 39960 + i, flip: i === 2 ? -1 : 1, long: i === 1 ? 1 : 0 });
      const hy = toast ? 1390 - 330 * 0.92 - 30 : 1390 - 180 * 0.92; flute(gx + (i === 2 ? -64 : 64), hy, 0.24, t, { key: 39965 + i }); });
    if (t > EV.td_eng && t < EV.td_eng + 0.6) { const q = (t - EV.td_eng) / 0.6; for (let i = 0; i < 8; i++) { const an = i / 8 * 6.28; pencil([[300 + Math.cos(an) * 30 * (1 + q * 2), 1060 + Math.sin(an) * 30 * (1 + q * 2)], [300 + Math.cos(an) * 50 * (1 + q * 2), 1060 + Math.sin(an) * 50 * (1 + q * 2)]], { w: 3, col: '#fff4c8', a: 1 - q, pass2: false }); } }   // звон
  }
  function tower(t) {                                                     // стол и пирамида купе с каскадом
    push(CX, CY, 1); ell(0, 14, 300, 26, { wash: '#000000', washA: 0.35, line: false }); const tp = rect(-300, -20, 600, 34, { wash: '#f4f0e8', washA: 1, w: 2.6, col: '#5a5a5a', key: 39970 }); shadeG(tp.path, 0, -20, 0, 14, '#a8a8a0', 0.3); rect(-300, 14, 600, 200, { wash: '#e8e4dc', washA: 1, w: 2, col: '#5a5a5a' });
    for (let i = 0; i < 12; i++) pencil(spline([[-300 + i * 50, 14], [-288 + i * 50, 40], [-276 + i * 50, 14]], false, 4), { w: 2, col: '#c8c4b8', pass2: false });
    pop();
    const pk = pourK(t); ROWS.forEach((n, ri) => { const row = 3 - ri, y = CY - 20 - 63 * row; for (let i = 0; i < n; i++) { const x = CX - (n - 1) * SP / 2 + i * SP, f = fillRow(t, ri); coupe(x, y - 63 + 63, CS, t, { key: 39975 + ri * 5 + i, empty: f < 0.5 });
      if (f > 0 && f < 1 && ri > 0) for (const sd of [-1, 1]) pencil([[x + sd * 30, y - 70], [x + sd * 36, y - 20]], { w: 4, col: CHM.gold, a: 0.85, pass2: false }); } });   // струйки с яруса на ярус
    const stack = 3 * 63; if (pk > 0) for (let i = 0; i < 16; i++) { const r = rng(39990 + i), q = (t * 0.8 + r()) % 1; ell(CX - 150 + r() * 300, CY - 30 - q * (stack + 80), 3, 3, { wash: '#fff8d0', washA: 0.9 * (1 - q), line: false }); }   // искры-пузырьки над пирамидой
    for (let i = 0; i < 5; i++) { const sx = CX - 120 + i * 60, tw = Math.max(0, Math.sin(t * 5 + i * 2)); if (pk > 0.3) poly([[sx, CY - 120 - i * 18 - 10 * tw], [sx + 4, CY - 120 - i * 18], [sx, CY - 120 - i * 18 + 10 * tw], [sx - 4, CY - 120 - i * 18]], { wash: '#ffffff', washA: tw, line: false }); }   // блики
  }
  function front(t) {                                                     // передний план: ведёрко со льдом и бутылкой, лепестки-конфетти
    push(1180, 1760, 1.15); const bk = blob([[-90, 0], [-104, -170], [104, -170], [90, 0]], { wash: '#c8c8d0', washA: 1, w: 3, col: '#3a3a42', key: 40000 }); shadeG(bk.path, -104, 0, 104, 0, '#4a4a52', 0.5); ell(0, -170, 104, 18, { wash: '#e8f4f8', washA: 1, w: 2, col: '#5a5a62' });
    champBottle(-10, -60, 0.5, t, { key: 40001, rot: -0.3, label: 'CHAMPAGNE' }); pop();
    for (let i = 0; i < 12; i++) { const r = rng(40010 + i), ph = (t * 0.2 + r()) % 1; push(-100 + r() * 300, -100 + ph * 2200, 1.2, t * 2 + i); rect(-8, -4, 16, 8, { wash: ['#e8c860', '#ffffff', '#f0b8c8'][i % 3], washA: 0.9, line: false }); pop(); }
  }
  function answer(t) {                                                    // кнопка: «?» из пузырьков и поле ответа — экранные координаты
    const k = popK(t, EV.td_write - 0.1, 0.35); if (k <= 0) return; push(740, 430, k); rect(-230, -60, 460, 120, { wash: '#ffffff', washA: 0.96, w: 3, col: '#2b2622' });
    txt('твоё число:', -120, 14, 32, { font: 'Hand', col: '#5a4a3a', align: 'center' }); txt('_ _ _ _ _ _', 90, 16, 36, { font: 'Osw', col: '#2b2622', align: 'center' }); if (Math.sin(t * 8) > 0) pencil([[200, -26], [200, 26]], { w: 3, col: '#2b2622', pass2: false });
    pop(); hudBox('поле ответа', 510, 370, 970, 490);
  }
  PROPS.pourBottleP = t => { champBottle(0, 40, 0.3, t || 0, { key: 40020, label: 'CHAMPAGNE' }); };
  WORLD.today = (t, u, cat) => {
    lay(16, () => { night(t); haze('#1a1430', 0.06); });
    lay(3, () => { guests(t); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#3a3044', washA: 1, w: 2, col: '#0e0a14', key: 40030 }); for (let i = 0; i < 16; i++) pencil([[-800, 1520 + i * 32], [1900, 1520 + i * 32]], { w: 2, col: '#2a2234', a: 0.5, pass2: false });
      lightPool(560, 1560, 620, 140, 'rgba(255,226,160,1)', 0.42); tower(t); cat(); castShadow(820, 1660, 240, 120, 0.4, 0.26);
      if (t > EV.td_now - 0.1 && t < EV.td_now + 2.6) { const P0 = [790 - 255, 1650 - 500], P1 = [CX, CY - 20 - 189 - 40]; pencil(spline([P0, [lerp(P0[0], P1[0], 0.5) - 6, lerp(P0[1], P1[1], 0.5)], P1], false, 8), { w: 7, col: CHM.gold, a: 0.9, pass2: false });   // струя из бутылки
        for (let i = 0; i < 6; i++) { const ph = (t * 3 + i / 6) % 1; ell(lerp(P0[0], P1[0], ph), lerp(P0[1], P1[1], ph), 4, 4, { wash: '#fff8d0', washA: 0.9, line: false }); } } });
    lay(0.7, () => { front(t); moodDark(620, 1050, 620, 1450, '#06040c', 0.24); });
  };
  DIR.today = {
    outfit: 'tuxA', light: { side: -1, rim: '#ffe6a8' }, grade: ['#ffe0b8', 0.04],
    act: () => [[S0.today, 'grin'], [EV.td_num, 'proud'], [EV.td_verd, 'smug'], [EV.td_monk, 'sideeye'], [EV.td_widow, 'talk'], [EV.td_eng, 'proud']],
    pose: (t, u, b) => { const pour = t > EV.td_now - 0.2 && t < EV.td_now + 2.6, toast = t > EV.td_eng - 0.1;
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: pour ? [-0.7, 0.2] : t > EV.td_verd ? [-0.1, -0.1] : [-0.3, 0], hand: pour ? [160, -360] : toast ? [100, -395] : [140, -290],
        handF: pour ? [-60, -330] : [-120, -205], prop: pour ? 'pourBottleP' : 'fluteP', propAng: pour ? -2.0 : 0, tailUp: toast }); },
    hud: t => { infoPlate(t, EV.td_num - 0.05, EV.td_verd - 0.15, { kind: 'num', title: 'ШАМПАНСКОГО В ГОД', big: '266 млн', sub: 'бутылок, 2025', y: 540 });
      infoPlate(t, EV.td_verd, S0.button + 0.2, { kind: 'list', title: 'ВЕРДИКТ ТОМА', rows: [['Монах', 'гонял пузыри', '#5a4a3a'], ['Вдова', 'убрала муть', '#2a4aa8'], ['★ Англичане', 'придумали!', '#d8a830']], y: 520 }); },
    cam: () => [[S0.today, 610, 1180, 0.29], [EV.td_now, 600, 1200, 0.3], [EV.td_verd, 620, 1190, 0.3], [S1.today, 630, 1180, 0.31]]
  };
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_write, 'smug'], [EV.td_sub, 'wink']],
    pose: (t, u, b) => Object.assign(DIR.today.pose(t, u, b), { look: [0, 0.1], hand: [115, -390], prop: 'fluteP', propAng: 0, tailUp: true }),
    afterCat: (t, u, P) => { const k = clamp((t - EV.td_q) / 1.2); if (k <= 0) return; const qp = [[-14, -26], [-6, -34], [6, -34], [14, -26], [14, -14], [4, -6], [0, 2], [0, 12], [0, 26]];   // пузырьки складываются в «?»
      qp.forEach(([qx, qy], i) => { const kk = clamp(k * 1.6 - i * 0.07); ell(P.x - 130 * P.s + qx * 2.4 * P.s * kk, P.y - 520 * P.s + qy * 2.4 * P.s - (1 - kk) * 40, 6 * P.s * kk + 1, 6 * P.s * kk + 1, { wash: '#fffbe8', washA: 0.9 * kk, w: 1.2, col: '#c8a840', a: kk }); }); },
    hud: t => { answer(t); },
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 20, L[3] + 0.03]]; } });
  TRANS_IN.today = { a: 0.2, b: 0.6, runA: 1, fx(k, t, A, B) {            // пробка вылетает вверх, за ней поднимается полоса пены: над пеной ещё Лондон, под ней — уже ночной Эперне (кадр не закрыт целиком)
    const BH = 620, top = lerp(2060, -BH - 120, sm(k)), bot = top + BH, wv = (x, y0, ph) => y0 + Math.sin(x * 0.026 + t * 6 + ph) * 34;
    drawBuf(A, 1 + k * 0.05, 540, 960);
    const pb = new Path2D(); pb.moveTo(-60, 2100); for (let x = -60; x <= 1140; x += 40) pb.lineTo(x, wv(x, bot, 2)); pb.lineTo(1140, 2100); pb.closePath(); inPath(pb, () => drawBuf(B, 1.05 - k * 0.05, 540, 960));
    scr(() => { const q = sm(clamp(k / 0.5)); corkTop(540, lerp(2100, -500, q), 4.2, q * 3, { key: 40040 });
      const fm = new Path2D(); fm.moveTo(-60, wv(-60, bot, 2)); for (let x = -60; x <= 1140; x += 40) fm.lineTo(x, wv(x, top, 0)); for (let x = 1140; x >= -60; x -= 40) fm.lineTo(x, wv(x, bot, 2)); fm.closePath();
      ctx.fillStyle = 'rgba(255,246,214,0.92)'; ctx.fill(fm); ctx.save(); ctx.clip(fm); shadeG(fm, 0, top, 0, bot, '#e8d49a', 0.35);
      for (let i = 0; i < 60; i++) { const r = rng(40060 + i), rr = 16 + r() * 60; ell(r() * 1080, top + r() * BH, rr, rr, { wash: '#fffdf4', washA: 0.5, w: 2.4, col: '#e8d8a8', a: 0.8 }); ell(r() * 1080, top + r() * BH, 6, 6, { wash: '#ffffff', washA: 0.9, line: false }); } ctx.restore();   // фактура пены
      for (let i = 0; i < 40; i++) { const r = rng(40050 + i), bx = r() * 1080, by = wv(bx, top, 0) + r() * 40 - 20; ell(bx, by, 12 + r() * 24, 12 + r() * 24, { wash: '#fffbea', washA: 0.95, w: 1.4, col: '#e8d8a8' }); }
      for (let i = 0; i < 26; i++) { const r = rng(40090 + i), bx = r() * 1080, by = wv(bx, bot, 2) + r() * 30 - 10; ell(bx, by, 8 + r() * 16, 8 + r() * 16, { wash: '#fffbea', washA: 0.8, w: 1.2, col: '#e8d8a8' }); } });
  } };
})();
