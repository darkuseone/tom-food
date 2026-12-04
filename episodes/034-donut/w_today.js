/* 034 — `today` (+ `button`): «В честь тех девушек есть День пончика — первая пятница июня.» → «Отправь тому, кто оставляет тебе только дырку.
   С дыркой или с начинкой?» → «Пиши блюдо — продырявим следующее!»
   Июньская улица в День пончика: солнце, кирпич и витрины с маркизами, флажки над улицей, лотки с башнями пончиков, шарики, очередь,
   на тротуаре мел-рисунок пончика. Друг Тома (в кепке) рядом. По словам: «девушек» — на лотке старое фото девушек 1917 в рамке;
   «День» — конфетти и посыпка сыплются сверху; «пятница июня» — плашка-календарь; «только дырку» — друг выхватывает у Тома пончик,
   в лапе остаётся пунктирный контур «дырки»; «С дыркой / с начинкой» — Том показывает на кольцо, потом на берлинер (плашка-выбор).
   Кнопка: на «продырявим» Том толкает пончик в камеру — дырка наплывает (петля в хук: ролик начался с дырки).
   Свет — солнце сверху-справа (rays), тёплые отражения от витрин. Переход В сцену: буря посыпки — по диагонали несётся стена разноцветной посыпки. */
(() => {
  EV.td_girls = wtw('s8', 'девушек');
  EV.td_day = wtw('s8', 'День');
  EV.td_fri = wtw('s8', 'пятница');
  EV.td_send = wtw('t1', 'Отправь');
  EV.td_only = wtw('t1', 'только');
  EV.td_hole = wtw('t1', 'дырку.');
  EV.td_with = wtw('t1', 'дыркой');
  EV.td_fill = wtw('t1', 'начинкой?');
  EV.td_poke = wtw('x1', 'продырявим');
  SHAKES.push([EV.td_day + 0.05, 0.15, 3], [EV.td_only + 0.05, 0.12, 3]);
  KEYW.push('День', 'дырку.');
  const grab = t => sm(clamp((t - EV.td_only) / 0.35));

  function street(t) {                                                    // дальний план: небо, дома с маркизами, флажки
    vgrad(-700, 1200, ['#6ab0e8', '#a8d4f0', '#f0e8d0']);
    for (let i = 0; i < 3; i++) { const q = (t * 0.02 + i / 3) % 1; ell(-400 + q * 2600, 80 + i * 90, 160, 50, { wash: '#ffffff', washA: 0.7, line: false }); ell(-330 + q * 2600, 60 + i * 90, 100, 50, { wash: '#ffffff', washA: 0.7, line: false }); }
    rays(1600, -300, 2.2, 0.5, 1800, '#fff4c0', 0.16, 7, t);
    for (let i = 0; i < 6; i++) { const bx = -700 + i * 440, h = 760 + (i % 2) * 140; const b = rect(bx, 1160 - h, 420, h, { wash: ['#c86a4a', '#e8c890', '#8ab0a0', '#d89a6a'][i % 4], washA: 1, w: 3, col: '#3a2010', key: 34950 + i }); hatch(b.path, bbOf([[bx, 1160 - h], [bx + 420, 1160]]), { gap: 16, a: 0.12, col: '#3a2010', ang: 0, key: 34960 + i, w: 1 });
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) rect(bx + 40 + c * 125, 1160 - h + 60 + r * 160, 80, 110, { wash: '#4a6a8a', washA: 0.9, w: 2, col: '#2a1a10' });
      for (let s = 0; s < 6; s++) poly([[bx + s * 70, 900], [bx + s * 70 + 70, 900], [bx + s * 70 + 70, 970], [bx + s * 70 + 35, 990], [bx + s * 70, 970]], { wash: s % 2 ? '#ffffff' : ['#e83a5a', '#3a8ae8', '#40a060'][i % 3], washA: 1, w: 1.6, col: '#3a2010' });
      rect(bx + 30, 1000, 360, 160, { wash: '#f8e8b0', washA: 0.8, w: 2, col: '#3a2010' }); }
    for (let row = 0; row < 2; row++) { const y0 = 280 + row * 140; pencil(spline([[-800, y0], [400, y0 + 90], [1600, y0], [2600, y0 + 80]], false, 12), { w: 2, col: '#3a3a3a', pass2: false }); for (let i = 0; i < 26; i++) { const fx = -760 + i * 130, fy = y0 + 40 * Math.sin((i / 26) * 6.28) + 40 + Math.sin(t * 3 + i) * 4; poly([[fx, fy], [fx + 50, fy], [fx + 25, fy + 60]], { wash: SPR[i % SPR.length], washA: 1, w: 1.4, col: '#3a2a1a' }); } }
  }
  function stalls(t) {                                                    // средний план: лотки, башни пончиков, очередь, шарики
    for (let i = 0; i < 3; i++) { push(-200 + i * 620, 1300, 1); const st = rect(-220, -120, 440, 220, { wash: '#f8f0e0', washA: 1, w: 3, col: '#5a3a20', key: 34970 + i }); shadeG(st.path, 0, -120, 0, 100, '#8a6a4a', 0.3); for (let s = 0; s < 8; s++) poly([[-240 + s * 60, -380], [-180 + s * 60, -380], [-180 + s * 60, -330], [-210 + s * 60, -310], [-240 + s * 60, -330]], { wash: s % 2 ? '#ffffff' : '#e85a8a', washA: 1, w: 1.6, col: '#5a3a20' });
      pencil([[-220, -330], [-220, -120]], { w: 6, col: '#5a3a20', pass2: false }); pencil([[220, -330], [220, -120]], { w: 6, col: '#5a3a20', pass2: false });
      for (let r = 0; r < 4; r++) for (let c = 0; c <= 3 - r; c++) { push(-60 + c * 44 + r * 22 - 40, -140 - r * 34, 0.22); donut(0, 0, 1, t, { glaze: (r + c + i) % 3 === 0 ? '#5a3020' : undefined, glazeD: '#3a1a10', spr: (r + c) % 2, key: 34975 + i * 20 + r * 5 + c }); pop(); }
      if (i === 1) { push(110, -200, 1); rect(-50, -60, 100, 80, { wash: '#6a4a2a', washA: 1, w: 3, col: '#2a1408' }); rect(-40, -52, 80, 64, { wash: '#c8b898', washA: 1, w: 1.6 }); for (let k = 0; k < 3; k++) { ell(-24 + k * 24, -26, 8, 9, { wash: '#6a5a4a', washA: 1, line: false }); blob([[-34 + k * 24, -20], [-24 + k * 24, -30], [-14 + k * 24, -20], [-14 + k * 24, 8], [-34 + k * 24, 8]], { wash: '#7a6a58', washA: 1, line: false }); } if (t > EV.td_girls) glow(0, -20, 120, 'rgba(255,230,160,1)', 0.35 * clamp((t - EV.td_girls) / 0.4)); pop(); }
      pop(); }
    for (let i = 0; i < 5; i++) { const x = 180 + i * 150; human(x, 1440, 1.0, t, { body: ['#e85a5a', '#3a7ac8', '#f8c040', '#5aa05a', '#a05ac8'][i], legs: '#2a2a3a', hair: ['#2a1a10', '#c88a3a', '#1a1a1a', '#8a3a1a', '#3a2a1a'][i], face: t > EV.td_day ? 'grin' : 'smile', armL: t > EV.td_day && i % 2 ? 'up' : 'down', armR: i === 2 ? 'hold' : 'down', seed: 34990 + i, hat: i === 3 ? 'cap' : null, hatCol: '#e83a3a', flip: i % 2 ? -1 : 1, long: i === 1 || i === 4 ? 1 : 0 }); }
    for (let i = 0; i < 5; i++) { const bx = -300 + i * 500, by = 700 + Math.sin(t * 1.2 + i) * 20; pencil(spline([[bx, by + 60], [bx + 10, by + 200], [bx - 6, by + 380]], false, 6), { w: 2, col: '#5a5a5a', pass2: false }); const bl = ell(bx, by, 50, 60, { wash: SPR[(i + 2) % SPR.length], washA: 1, w: 2, col: '#3a2a1a', key: 34996 + i }); shadeG(bl.path, bx - 50, by - 60, bx + 50, by + 60, '#000000', 0.25); ell(bx - 18, by - 22, 10, 14, { wash: '#ffffff', washA: 0.6, line: false }); }
  }
  function table(t) {                                                     // главный план: тротуар, мел-рисунок, столик с выбором — кольцо и берлинер
    const pv = rect(-800, 1420, 2800, 700, { wash: '#c8c0b0', washA: 1, w: 2, col: '#5a5040', key: 35000 }); for (let r = 0; r < 6; r++) pencil([[-800, 1480 + r * 110], [2000, 1480 + r * 110]], { w: 2, col: '#8a8070', a: 0.6, pass2: false }); shadeG(pv.path, 0, 1420, 0, 2100, '#3a3020', 0.15);
    ell(380, 1520, 120, 50, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#e85a8a' }); ell(380, 1520, 40, 16, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#e85a8a' }); for (let i = 0; i < 8; i++) pencil([[300 + i * 20, 1490 + (i % 3) * 8], [308 + i * 20, 1486 + (i % 3) * 8]], { w: 4, col: SPR[i % SPR.length], pass2: false });
    push(380, 1440, 1); const tb = rect(-200, -120, 400, 30, { wash: '#f4f0e8', washA: 1, w: 3, col: '#5a4a3a', key: 35001 }); shadeG(tb.path, 0, -120, 0, -90, '#8a7a6a', 0.3); pencil([[-170, -90], [-170, 40]], { w: 8, col: '#5a4a3a', pass2: false }); pencil([[170, -90], [170, 40]], { w: 8, col: '#5a4a3a', pass2: false });
      const pa = t > EV.td_with && t < EV.td_fill ? 1.15 : 1, pb = t > EV.td_fill ? 1.15 : 1;
      ell(-90, -126, 80, 18, { wash: '#ffffff', washA: 1, w: 2, col: '#8a8a8a' }); push(-90, -150, 0.42 * pa); donut(0, 0, 1, t, { key: 35002 }); pop(); if (pa > 1) glow(-90, -150, 120, 'rgba(255,240,200,1)', 0.35);
      ell(90, -126, 80, 18, { wash: '#ffffff', washA: 1, w: 2, col: '#8a8a8a' }); push(90, -150, 0.46 * pb); berliner(0, 0, 1, t, { key: 35003 }); pop(); if (pb > 1) glow(90, -150, 120, 'rgba(255,240,200,1)', 0.35); pop();
    const g = grab(t); human(470, 1600, 1.12, t, { body: '#3a6ac8', legs: '#2a2a3a', hair: '#3a2a1a', face: g > 0 ? 'grin' : 'smile', armL: 'down', armR: g > 0 ? 'up' : 'down', seed: 35010, hat: 'cap', hatCol: '#f8c040' });
    if (g > 0) { push(470 + 60 - (1 - g) * 160, 1600 - 330 - (1 - g) * 60, 0.34); donut(0, 0, 1, t, { bite: t > EV.td_hole ? 1 : 0, key: 35011 }); pop(); }
  }
  WORLD.today = (t, u, cat) => {
    lay(12, () => { street(t); haze('#f0e8d8', 0.1); });
    lay(3.4, () => { stalls(t); });
    lay(1, () => { lightPool(560, 1460, 600, 120, 'rgba(255,240,190,1)', 0.25); table(t); cat(); castShadow(780, 1640, 250, 100, -0.5, 0.24); });
    lay(0.62, () => { if (t > EV.td_day) { const q = t - EV.td_day; for (let i = 0; i < 40; i++) { const r = rng(35020 + i), x = r() * 1600 - 200, y = -200 + ((q * (300 + r() * 300) + r() * 400) % 2400); push(x + Math.sin(t * 3 + i) * 30, y, 1, t * 4 + i); rect(-12, -4, 24, 8, { wash: SPR[i % SPR.length], washA: 1, line: false }); pop(); } }
      motes(14, [0, 300, 1100, 1400], '#fff8d0', t, 35060, { sp: -2, sz: 3, a: 0.4, wob: 14 }); moodDark(560, 1000, 760, 1600, '#1a1008', 0.18); });
  };
  DIR.today = {
    outfit: 'hoodD', light: { side: 1, rim: '#fff0c0' }, grade: ['#f0d8b0', 0.05],
    act: () => [[S0.today, 'proud'], [EV.td_girls, 'smile'], [EV.td_day, 'laugh'], [EV.td_send, 'sideeye'], [EV.td_only, 'shock'], [EV.td_hole, 'annoyed'], [EV.td_with, 'suspicious'], [EV.td_fill, 'wink']],
    pose: (t, u, b) => { const lost = t > EV.td_only + 0.15, pt = t > EV.td_with; return Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: t > EV.td_only && t < EV.td_with ? [-0.9, -0.2] : (pt ? [-0.7, 0.4] : [-0.2, 0.1]), hand: [140, -300], handF: pt ? [-160, -200] : [-90, -230], point: pt, prop: lost ? null : 'donutP' }); },
    afterCat: (t, u, P) => { if (t > EV.td_only + 0.15) { const a = clamp((t - EV.td_only - 0.15) / 0.3); scr(() => { ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([14, 10]); ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff'; const x = P.x - 140 * P.s, y = P.y - 330 * P.s; ctx.beginPath(); ctx.ellipse(x, y, 62 * P.s, 44 * P.s, 0, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y, 20 * P.s, 12 * P.s, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }); } },
    cam: () => [[S0.today, 650, 1100, 0.22], [EV.td_day, 630, 1080, 0.22], [EV.td_only, 660, 1110, 0.235], [EV.td_with, 670, 1120, 0.24], [S1.today, 680, 1120, 0.24]],
    hud: t => { infoPlate(t, EV.td_day - 0.1, EV.td_send - 0.15, { kind: 'num', title: 'ДЕНЬ ПОНЧИКА', big: 'ИЮНЬ', sub: '1-я пятница · с 1938', y: 560 });
      infoPlate(t, EV.td_with - 0.15, S1.today - 0.05, { kind: 'swap', title: 'ТВОЙ ВЫБОР?', a: 'С ДЫРКОЙ', b: 'С НАЧИНКОЙ', ia: (s, tt) => INGR_C34.pink(s, tt), ib: (s, tt) => INGR_C34.filled(s, tt), tb: EV.td_fill, y: 560 }); }
  };
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_poke, 'laugh']], hud: null,
    pose: (t, u, b) => Object.assign(DIR.today.pose(t, u, b), { look: [0.2, 0.1], hand: [150, -340], handF: [-90, -230], point: false, prop: t > EV.td_poke ? null : 'plainP' }),
    afterCat: (t, u, P) => { if (t > EV.td_poke) { const q = sm(clamp((t - EV.td_poke) / 0.9)), x = P.x - 150 * P.s + (540 - P.x + 150 * P.s) * q, y = P.y - 360 * P.s + (900 - P.y + 360 * P.s) * q; scr(() => { push(x, y, 0.55 + q * 1.6, Math.sin(t * 2) * 0.05); donut(0, 0, 1, t, { glaze: null, key: 35070 }); pop(); }); } },
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 30, L[3] + 0.04]]; } });   // продолжение кадра today без склейки; ПОДПИШИСЬ всплывает поверх
  // переход: буря посыпки — по диагонали несётся стена разноцветной посыпки, за ней новый кадр
  TRANS_IN.today = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), F = -400 + e * 3600;
    drawBuf(B, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(F, 0); ctx.lineTo(3200, 0); ctx.lineTo(3200, 1920); ctx.lineTo(F - 1200, 1920); ctx.closePath(); ctx.clip(); drawBuf(A, 1, 540, 960); ctx.restore();
      for (let i = 0; i < 220; i++) { const r = rng(35100 + i), d = (r() - 0.3) * 320, yy = r() * 1920, xx = F - yy * 0.625 + d; ctx.save(); ctx.translate(xx, yy); ctx.rotate(r() * 6.28 + t * 6); ctx.fillStyle = SPR[i % SPR.length]; ctx.fillRect(-14, -5, 28, 10); ctx.restore(); } });
  } };
})();
