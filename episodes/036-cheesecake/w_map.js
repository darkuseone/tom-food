/* 036 — `map` (карта блюда, канон v2): «Итог: сыр — американский, пена — немецкая, а чизкейк — почему-то японский.»
   Том (синее худи «ТОМ») в штабе рецептов: тёмно-бирюзовая стена, большая карта мира на пробковой доске в рамке, настольная лампа, чайник, стопка рецептов, окно с ночным городом.
   «сыр» — на США втыкается красная кнопка-пин «СЫР · США», от неё дуга к Японии с иконкой сливочного сыра; «пена» — пин «ПЕНА · ГЕРМАНИЯ» и дуга с иконкой пены; «а чизкейк» — оба маршрута сходятся на Японии,
   в точку падает кусок чизкейка (дрожит, кольца ряби); «почему-то» — над Японией вспыхивает «?», Том разводит лапами; «японский» — «?» сменяется штампом «ЯПОНСКИЙ», пин пульсирует.
   Том указкой тычет в пины по очереди. Главный свет — настольная лампа (тёплая), второй — лампа окна (холодная). Переход В сцену: «радар-ирис» — кадр открывается растущим кругом, по краю летит бумажный самолётик по пунктирной дуге. */
(() => {
  EV.mp_total = wtw('s4', 'Итог:');
  EV.mp_cheese = wtw('s4', 'сыр');
  EV.mp_us = wtw('s4', 'американский,');
  EV.mp_foam = wtw('s4', 'пена');
  EV.mp_de = wtw('s4', 'немецкая,');
  EV.mp_cake = wtw('s4', 'чизкейк');
  EV.mp_why = wtw('s4', 'почему-то');
  EV.mp_jp = wtw('s4', 'японский.');
  SHAKES.push([EV.mp_cake + 0.35, 0.1, 4], [EV.mp_jp + 0.05, 0.12, 4]);
  KEYW.push('американский,', 'немецкая,', 'японский.');
  const MS = 0.44, MX = 642, MY = 984;
  const PINS = [{ lo: -98, la: 40, col: '#2a6ab8', label: 'СЫР · США', t0: EV.mp_cheese, left: false, dy: 0 }, { lo: 10, la: 51, col: '#e8b020', label: 'ПЕНА · ГЕРМАНИЯ', t0: EV.mp_foam, left: false, dy: -20 }, { lo: 138, la: 36, col: '#d9282b', label: 'ЧИЗКЕЙК · ЯПОНИЯ', t0: EV.mp_cake, left: true, dy: 20 }];
  const land = t => clamp((t - EV.mp_cake) / 0.5);

  function window_(t) {                                                   // дальний план: окно штаба — ночной город, лампы, луна, дымка
    vgrad(-700, 1600, ['#0a1a2a', '#1a3a4a', '#3a5a6a']);
    for (let i = 0; i < 40; i++) { const q = rng(37201 + i); ell(-300 + q() * 1700, -500 + q() * 700, 1.5, 1.5, { wash: '#e8f4ff', washA: 0.4 + 0.4 * Math.sin(t * 2 + i), line: false }); }
    push(1000, -80, 1); ell(0, 0, 60, 60, { wash: '#f4f4e0', washA: 1, line: false }); glow(0, 0, 220, 'rgba(220,240,255,1)', 0.25); pop();
    for (const [bx, bw, bh] of [[-120, 220, 460], [140, 180, 380], [380, 240, 520], [880, 220, 440], [1120, 260, 560]]) { const p = rect(bx, 900 - bh, bw, bh, { wash: '#1a2a3a', washA: 1, w: 2.4, col: '#050a12', key: 37210 + bx }); windows(bx + 8, 900 - bh + 14, bw - 16, bh - 28, 5, Math.floor(bh / 38), bx, 0.5); }
    haze('#3a5a6a', 0.1);
  }
  function wall(t) {                                                      // средний план: тёмно-бирюзовая стена с рейкой, окно в раме, пробковая доска с картой, нитки, записки
    rect(-300, 360, 1800, 1100, { wash: '#1f5a5e', washA: 1, w: 3, col: '#08201e', key: 37230 });
    for (let i = 0; i < 17; i++) pencil([[-300 + i * 106, 380], [-300 + i * 106, 1450]], { w: 1.6, col: '#0a3a3c', a: 0.5, pass2: false });
    rect(-300, 980, 1800, 28, { wash: '#8a5a2a', washA: 1, w: 3, col: '#2a1408', key: 37231 });
    push(1000, 560, 1); const win = rect(-110, -150, 220, 400, { wash: '#0a1a2a', washA: 1, w: 6, col: '#3a2010', key: 37232 }); ctx.save(); ctx.beginPath(); ctx.rect(-110, -150, 220, 400); ctx.clip(); ctx.translate(-1000, -560); window_(t); ctx.restore(); pencil([[0, -150], [0, 250]], { w: 6, col: '#3a2010', pass2: false }); pencil([[-110, 50], [110, 50]], { w: 6, col: '#3a2010', pass2: false }); pop();
    for (const [lx, ly] of [[200, 560], [880, 440]]) { rect(lx - 40, ly, 80, 100, { wash: '#f4ecd0', washA: 1, w: 2.4, col: '#3a2410', key: 37233 + lx }); for (let i = 0; i < 4; i++) pencil([[lx - 30, ly + 16 + i * 20], [lx + 30, ly + 16 + i * 20]], { w: 2, col: '#6a5a40', a: 0.7, pass2: false }); ell(lx, ly + 4, 6, 6, { wash: '#d9282b', washA: 1, w: 1.4, col: '#4a0a0a' }); }
  }
  function board(t) {                                                     // пробковая доска с картой мира, пины, дуги, подпись
    push(MX, MY, 1); rect(-690 * MS - 34, -430 * MS - 30, 1480 * MS + 68, 860 * MS + 60, { wash: '#b88a52', washA: 1, w: 4, col: '#4a2a10', key: 37240 }); for (let i = 0; i < 60; i++) { const q = rng(37241 + i); ell(-690 * MS + q() * 1480 * MS, -430 * MS + q() * 860 * MS, 2, 1.4, { wash: '#8a5a2a', washA: 0.5, line: false }); } pop();
    const arcs = [{ a: [-98, 40], b: [138, 36], t0: EV.mp_cheese + 0.3, t1: EV.mp_cake, col: '#5aa0f0', ic: 'cream' }, { a: [10, 51], b: [138, 36], t0: EV.mp_foam + 0.3, t1: EV.mp_cake + 0.2, col: '#e8b020', ic: 'foam' }];
    world36Map(MX, MY, MS, t, { pins: PINS, arcs, pinS: 2.0, key: 37250 });
    for (const [cx, cy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { push(MX + cx * 730 * MS, MY + cy * 452 * MS, 1, cx * cy * 0.6); rect(-26, -10, 52, 20, { wash: '#f8f0c8', washA: 0.8, w: 1.4, col: '#a89a68' }); pop(); }
    const ld = land(t); if (ld > 0) { const [dx, dy] = WM(138, 36); push(MX + dx * MS, MY + dy * MS - 30, ld * 1.1); ell(0, 40, 54, 12, { wash: '#000000', washA: 0.3, line: false }); cakeSlab(0, 0, 0.3, t, { key: 37260, wob: 1, ph: EV.mp_cake + 0.35, crumb: 0 }); pop();
      for (let k = 0; k < 3; k++) { const q = ((t - EV.mp_cake - 0.4) * 1.2 + k / 3) % 1; if (t > EV.mp_cake + 0.4) ell(MX + dx * MS, MY + dy * MS, 20 + q * 90, 8 + q * 34, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#ffe08a', a: 1 - q }); } }
    if (t > EV.mp_why) { const [dx, dy] = WM(138, 36), k = popK(t, EV.mp_why, 0.35) * (1 - sm(clamp((t - EV.mp_jp + 0.05) / 0.2))); if (k > 0) { push(MX + dx * MS - 30, MY + dy * MS - 150, k); txt('?', 0, 0, 120, { font: 'Osw', col: '#fff4e0', align: 'center' }); pop(); } }
    if (t > EV.mp_jp) { const [dx, dy] = WM(138, 36), k = popK(t, EV.mp_jp, 0.35); push(MX + dx * MS - 140, MY + dy * MS - 200, k, -0.12); rect(-120, -34, 240, 68, { wash: 'rgba(255,248,236,0.96)', washA: 1, w: 5, col: '#d9282b', key: 37270 }); txt('ЯПОНСКИЙ', 0, 18, 52, { font: 'Osw', col: '#d9282b', align: 'center' }); pop(); }
  }
  function desk(t) {                                                      // стол: лампа, чайник с паром, стопка рецептов, глобус
    push(190, 1610, 1.15); rect(-170, -22, 340, 26, { wash: '#7a4a22', washA: 1, w: 3, col: '#2a1408', key: 37280 });
    pencil([[0, -22], [20, -140]], { w: 7, col: '#2a2a30', pass2: false }); pencil([[20, -140], [90, -200]], { w: 7, col: '#2a2a30', pass2: false }); const sh = poly([[56, -230], [130, -186], [110, -150], [40, -190]], { wash: '#2a7a5a', washA: 1, w: 2.6, col: '#0a2a1a', key: 37281 }); shadeG(sh.path, 130, -186, 40, -190, '#0a2a1a', 0.4);
    glow(96, -150, 260, 'rgba(255,220,130,1)', 0.38); shaft(96, -160, 120, 420, 0.5, 'rgba(255,224,150,1)', 0.12);
    for (let i = 0; i < 4; i++) rect(-150 + (i % 2) * 6, -48 - i * 14, 100, 14, { wash: ['#f4ecd0', '#e8dcc0', '#fff8ec', '#f0e4c8'][i], washA: 1, w: 1.6, col: '#4a3a20' });
    const kt = blob([[-40, -22], [-50, -60], [-30, -92], [30, -92], [50, -60], [40, -22]], { wash: '#c84a3a', washA: 1, w: 2.6, col: '#3a0a08', key: 37282 }); shadeG(kt.path, 50, -60, -40, -22, '#3a0a08', 0.4); pencil([[40, -60], [74, -76]], { w: 6, col: '#c84a3a', pass2: false });
    for (let k = 0; k < 3; k++) { const q = (t * 0.6 + k / 3) % 1; pencil(spline([[76, -80 - q * 80], [84 + Math.sin(t * 2 + k) * 8, -110 - q * 80], [76, -140 - q * 80]], false, 6), { w: 3, col: '#ffffff', a: 0.4 * (1 - q), pass2: false }); } pop();
  }
  function front(t) {                                                     // передний план: край стола с канцелярией, силуэт фикуса, пылинки в луче
    push(1090, 1910, 1.3); rect(-30, -280, 20, 280, { wash: '#2a1a0a', washA: 1, w: 2 }); for (let i = 0; i < 6; i++) ell(-20 + Math.sin(i * 2.1) * 60, -280 - i * 34, 36, 15, { wash: '#2a6a3a', washA: 1, w: 1.6, col: '#0a2a14', rot: Math.sin(i) * 0.5 }); pop();
    for (let i = 0; i < 12; i++) { const q = (t * 0.2 + i / 12) % 1; ell(-100 + ((i * 131) % 1300), 300 + q * 1400, 2.6, 2.6, { wash: '#ffe8b0', washA: 0.5, line: false }); }
  }
  WORLD.map = (t, u, cat) => {
    lay(16, () => { rect(-300, 360, 1900, 1100, { wash: '#1f5a5e', washA: 1, line: false }); });
    lay(4, () => { wall(t); });
    lay(1.3, () => { lightPool(MX, 1200, 700, 220, 'rgba(255,214,120,1)', 0.28); board(t); });
    lay(1.15, () => { desk(t); });
    lay(1, () => { cat(); castShadow(810, 1790, 140, 40, 0.35, 0.2); });
    lay(0.7, () => { front(t); motes(12, [0, 1000, 700, 1500], '#ffe8b0', t, 37290, { sp: -1.2, sz: 3, a: 0.35, wob: 10 }); moodDark(540, 1100, 620, 1500, '#031414', 0.3); });
  };
  DIR.map = {
    outfit: 'hoodS', light: { side: -1, rim: '#ffd0a0' }, grade: ['#60a8a0', 0.05],
    act: () => [[S0.map, 'talk'], [EV.mp_cheese, 'smug'], [EV.mp_foam, 'proud'], [EV.mp_cake, 'shock'], [EV.mp_why, 'suspicious'], [EV.mp_jp, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 830, y: 1790, s: 1.1, flip: true, look: [-0.7, -0.3], hand: [140, -250], handF: [-90, -210], tailUp: t > EV.mp_jp }),
    afterCat: (t, u, P) => { if (t < EV.mp_cheese - 0.1) return; const tg = t < EV.mp_foam ? WM(-98, 40) : t < EV.mp_cake ? WM(10, 51) : WM(138, 36), tx = MX + tg[0] * MS, ty = MY + tg[1] * MS, px = P.x - 140 * P.s, py = P.y - 250 * P.s, e = sm(clamp((t - EV.mp_cheese + 0.1) / 0.4));
      const ex = px + (tx - px) * e, ey = py + (ty - py) * e; pencil([[px, py], [ex, ey]], { w: 8, col: '#e8d8a0', pass2: false }); pencil([[px, py], [ex, ey]], { w: 3, col: '#6a4a20', pass2: false }); ell(ex, ey, 9, 9, { wash: '#e83a3a', washA: 1, w: 1.6, col: '#4a0a0a' }); },
    cam: () => [[S0.map, 560, 1110, 0.22], [EV.mp_foam, 580, 1130, 0.24], [EV.mp_cake, 620, 1150, 0.27], [S1.map, 640, 1160, 0.29]]
  };
  // переход «радар-ирис»: кадр открывается растущим кругом, по его краю по пунктирной дуге летит бумажный самолётик
  TRANS_IN.map = { a: 0.15, b: 0.6, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), R = e * 1600; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.arc(540, 960, Math.max(1, R), 0, 6.2832); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      if (k > 0.02 && k < 0.98) { ctx.strokeStyle = '#fff4d8'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 960, R, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = '#2a1a0a'; ctx.lineWidth = 3; ctx.setLineDash([22, 18]); ctx.beginPath(); ctx.arc(540, 960, R + 20, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
        const a = -1.57 + e * 9, px = 540 + Math.cos(a) * (R + 20), py = 960 + Math.sin(a) * (R + 20); ctx.save(); ctx.translate(px, py); ctx.rotate(a + 1.57); ctx.fillStyle = '#fffaf0'; ctx.strokeStyle = '#2a1a0a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(24, 26); ctx.lineTo(0, 12); ctx.lineTo(-24, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } });
  } };
})();
