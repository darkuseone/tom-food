/* 036 — `today` (+ `button`): «В 2026-м «японским чизкейком» зовут йогурт с печеньем. Вердикт Тома: без воздуха — не он!» → «Отправь тому, кто верит в желатин. Подпишись — взобьём ещё!»
   Один кадр — домашняя кухня-студия Тома вечером: за окном огни города, неоновая полоска над столешницей, полка с банками. Справа вверху — смартфон крупно: лента, на экране стаканчик «ЙОГУРТ + ПЕЧЕНЬЕ» и сердечки, что
   всплывают; на столешнице — настоящий дрожащий корж cakeSlab (вторая «звезда»), слева въезжает стаканчик-банка с йогуртом, на него падает печенье (крошки). Том (худи «ТОМ», хиро-дубль) — с ложкой в лапе.
   «В 2026-м» — смартфон выезжает сверху; «японским чизкейком» — на экране ролик, сердечки; «зовут» — стрелка-указатель на стаканчик; «йогурт» — банка заезжает слева; «с печеньем.» — печенье падает, крошки;
   «Вердикт Тома:» — Том тянется ложкой и тапает корж — тот дрожит (маятник, как в хуке); «без воздуха» — венчик-значок зачёркнут над банкой (пузыри-пустышки); «не он!» — красный крест на банке, штамп ВЕРДИКТ.
   Кнопка (x1): тот же кадр без склейки; «Отправь» — бумажный самолётик вылетает из лапы; «желатин.» — коробка желатина на столе грустит, второй тап ложкой — корж дрожит снова (петля в хук); «Подпишись» — плашка
   ПОДПИШИСЬ всплывает сверху (ENDCARD). Главный свет — тёплая лампа над столом, второй — холодный неон + огни города. Переход В сцену: диагональ тёплого пара — волна пара сметает прошлую сцену, на фронте искры. */
(() => {
  EV.td_year = wtw('t1', '2026-м');
  EV.td_name = wtw('t1', '«японским');
  EV.td_call = wtw('t1', 'зовут');
  EV.td_yog = wtw('t1', 'йогурт');
  EV.td_cook = wtw('t1', 'печеньем.');
  EV.td_verd = wtw('t1', 'Вердикт');
  EV.td_air = wtw('t1', 'воздуха');
  EV.td_not = wtw('t1', 'не');
  EV.td_send = wtw('x1', 'Отправь');
  EV.td_gel = wtw('x1', 'желатин.');
  EV.td_x = wtw('x1', 'Подпишись');
  SHAKES.push([EV.td_verd + 0.55, 0.12, 5], [EV.td_not + 0.2, 0.14, 6], [EV.td_gel + 0.55, 0.12, 5]);
  KEYW.push('2026-м', 'печеньем.', 'воздуха', 'он!', 'желатин.');
  const P2 = EV.td_not;
  const pk = (t, t0, d) => clamp((t - t0) / d);
  const tapA = t => Math.max(0, Math.sin(clamp((t - EV.td_verd - 0.35) / 0.5) * 3.14159)) + Math.max(0, Math.sin(clamp((t - EV.td_gel + 0.0) / 0.5) * 3.14159));   // фаза удара ложкой: 0..1..0 (два тапа)
  const jarX = t => 130 + 215 * sm(pk(t, EV.td_yog - 0.1, 0.6));

  function back(t) {                                                                                      // стена кухни, окно с огнями города, плитка, полка, неон
    vgrad(-600, 1700, ['#1a1a3a', '#2a2848', '#3a3050', '#5a3a40']);
    rect(-300, 240, 1800, 1500, { wash: '#2a3050', washA: 1, w: 3, col: '#0a0a20', key: 38100 });
    for (let r = 0; r < 12; r++) for (let c = 0; c < 20; c++) rect(-300 + c * 90, 960 + r * 60, 88, 58, { wash: (r + c) % 2 ? '#d8dde8' : '#e8ecf4', washA: 0.1, w: 1, col: '#8a90a8', a: 0.2 });
    rect(640, 300, 380, 400, { wash: '#14183a', washA: 1, w: 5, col: '#e8d8b0', key: 38110 });                                                      // окно
    for (let i = 0; i < 28; i++) { const q = rng(38120 + i); rect(650 + q() * 340, 540 + q() * 140, 10 + q() * 22, 20 + q() * 100, { wash: '#2a3a6a', washA: 1, line: false }); }
    for (let i = 0; i < 40; i++) { const q = rng(38160 + i); ell(655 + q() * 350, 320 + q() * 370, 1.6, 1.6, { wash: i % 3 ? '#ffe8a0' : '#ff9ad0', washA: 0.5 + 0.5 * Math.sin(t * 2 + i), line: false }); }
    pencil([[830, 300], [830, 700]], { w: 5, col: '#e8d8b0', pass2: false }); pencil([[640, 500], [1020, 500]], { w: 5, col: '#e8d8b0', pass2: false });
    rect(100, 360, 480, 16, { wash: '#6a4a30', washA: 1, w: 2.6, col: '#1a0a04', key: 38200 });                                                         // полка
    for (let i = 0; i < 6; i++) { const q = rng(38210 + i), jx = 130 + i * 76, jh = 54 + q() * 28; rect(jx, 360 - jh, 52, jh, { wash: ['#f0c870', '#c8e0a0', '#e8a8b8', '#a8c8e8', '#f4e8c8', '#d8a068'][i], washA: 0.9, w: 2.2, col: '#1a0a04', key: 38220 + i }); rect(jx + 4, 360 - jh - 10, 44, 10, { wash: '#a8a8b0', washA: 1, w: 2, col: '#2a2a30' }); }
    rect(-300, 910, 1800, 10, { wash: '#ff58b8', washA: 1, line: false }); glow(560, 915, 700, 'rgba(255,80,190,1)', 0.18); glow(900, 520, 380, 'rgba(120,160,255,1)', 0.14);                    // неон
    haze('#5a4a70', 0.08);
  }
  function phone(t) {                                                                                     // смартфон справа вверху, выезжает сверху на «2026-м»
    const k = sm(pk(t, EV.td_year - 0.15, 0.55)) * (1 - sm(pk(t, EV.td_not - 0.35, 0.45))); if (k <= 0) return; push(770, 700 + Math.sin(t * 1.4) * 4, 0.88 * k, 0.04); hudBox('phone', -125, -250, 125, 250);
    rect(-125, -250, 250, 500, { wash: '#16161e', washA: 1, w: 5, col: '#c8c8d4', key: 38300 }); rect(-110, -232, 220, 464, { wash: '#1c2238', washA: 1, w: 1.6, col: '#0a0a14' });
    const sc = pk(t, EV.td_name - 0.1, 0.4); rect(-110, -232, 220, 464, { wash: lerpC('#1c2238', '#f6eee0', sc), washA: 1, line: false });
    if (sc > 0) { ell(0, -20, 70, 60, { wash: '#ffffff', washA: sc, w: 3, col: '#8a8ab0' }); rect(-46, -70, 92, 90, { wash: '#f4f6f8', washA: sc, w: 3, col: '#6a7a90' });                         // стаканчик-йогурт
      poly([[-46, -70], [46, -70], [36, 20], [-36, 20]], { wash: '#fffaf0', washA: sc, w: 3, col: '#6a7a90' }); for (let i = 0; i < 10; i++) { const q = rng(38310 + i); ell(-34 + q() * 68, -64 + q() * 20, 5, 3.4, { wash: '#7a4a20', washA: sc, line: false }); }
      txt('ЯПОНСКИЙ ЧИЗКЕЙК', 0, 80, 24, { font: 'Osw', col: '#2a2a3a', align: 'center' }); txt('ЙОГУРТ + ПЕЧЕНЬЕ', 0, 112, 21, { font: 'Osw', col: '#b8402a', align: 'center' });
      for (let i = 0; i < 4; i++) { const q = (t * 0.55 + i / 4) % 1; poly([[0, 12], [-14, -4], [-8, -16], [0, -8], [8, -16], [14, -4]], { wash: '#ff3a58', washA: 0.9 * sc * (1 - q), line: false }); ell(52 + i * 10 - Math.sin(q * 6 + i) * 8, 150 - q * 220, 11, 10, { wash: '#ff3a58', washA: 0.9 * sc * (1 - q), line: false }); } }
    for (let i = 0; i < 3; i++) { rect(-96 + i * 70, 190, 52, 30, { wash: '#2a3050', washA: 1, w: 1.4, col: '#0a0a14' }); }
    glow(0, 0, 300, 'rgba(170,200,255,1)', 0.16 * k); pop();
  }
  function counter(t) {                                                                                   // столешница + корж + банка с йогуртом + печенье + коробка желатина + лампа
    rect(-300, 1630, 1800, 700, { wash: '#6a4a38', washA: 1, w: 3.4, col: '#1a0a06', key: 38400 }); for (let i = 0; i < 8; i++) pencil([[-300, 1660 + i * 70], [1500, 1656 + i * 70 + (i % 2) * 6]], { w: 2, col: '#3a2418', a: 0.4, pass2: false }); rect(-300, 1624, 1800, 12, { wash: '#a67856', washA: 1, w: 2, col: '#2a1408' });
    lightPool(540, 1650, 600, 120, 'rgba(255,200,110,1)', 0.4);
    const wk = (t > EV.td_verd + 0.35 ? 1 : 0), ph = t > EV.td_gel ? EV.td_gel + 0.0 : EV.td_verd + 0.35;
    cakeSlab(540, 1640, 0.72, t, { key: 38500, wob: t > EV.td_verd + 0.35 ? 1 : 0, ph, dent: tapA(t) * 0.9, crumb: false });
    const jx = jarX(t), nay = pk(t, P2 - 0.05, 0.3);                                                             // банка йогурта
    push(jx, 1640, 1); ell(0, 4, 70, 14, { wash: '#000000', washA: 0.24, line: false });
    const jb = poly([[-54, -140], [54, -140], [60, 0], [-60, 0]], { wash: '#e8f4ff', washA: 0.5, w: 3, col: '#6a8aa8', key: 38600 }); poly([[-52, -96], [52, -96], [58, -2], [-58, -2]], { wash: '#fffdf4', washA: 1, w: 2, col: '#b8b09a', key: 38601 });
    for (let i = 0; i < 12; i++) { const q = rng(38610 + i); ell(-44 + q() * 88, -90 + q() * 70, 5, 3.4, { wash: '#7a4a20', washA: 0.9, line: false }); }
    ell(0, -96, 52, 10, { wash: '#fffdf4', washA: 1, w: 1.6, col: '#b8b09a' }); ell(-34, -60, 7, 40, { wash: '#ffffff', washA: 0.4, line: false });
    rect(-56, -150, 112, 14, { wash: '#c8c8d0', washA: 1, w: 2, col: '#2a2a30' });
    const cd = pk(t, EV.td_cook - 0.35, 0.4); if (cd > 0 && cd < 1) { push(0, -150 - (1 - cd) * 360, 1, cd * 3); ell(0, 0, 26, 26, { wash: '#b87838', washA: 1, w: 2.4, col: '#4a2a10', key: 38620 }); for (let i = 0; i < 5; i++) ell(-10 + i * 5, -6 + (i % 2) * 10, 3, 3, { wash: '#4a2a10', washA: 1, line: false }); pop(); }
    if (cd >= 1) { const sp = clamp((t - EV.td_cook + 0.05) / 0.5); for (let i = 0; i < 8; i++) { const a = -3.14 + i * 0.4; ell(Math.cos(a) * sp * 70, -130 + Math.sin(a) * sp * 40 - sp * 20 + sp * sp * 50, 4 * (1 - sp) + 1.4, 3 * (1 - sp) + 1, { wash: '#b87838', washA: 1 - sp, line: false }); } }
    if (nay > 0) { push(0, -70, nay * 1.1); pencil([[-60, -70], [60, 70]], { w: 16, col: '#ffffff', a: 0.9, pass2: false }); pencil([[-60, 70], [60, -70]], { w: 16, col: '#ffffff', a: 0.9, pass2: false }); pencil([[-60, -70], [60, 70]], { w: 10, col: '#d9282b', pass2: false }); pencil([[-60, 70], [60, -70]], { w: 10, col: '#d9282b', pass2: false }); pop(); }
    const ak = pk(t, EV.td_air - 0.05, 0.4); if (ak > 0 && ak < 1.05) for (let i = 0; i < 5; i++) { const q = (ak * 0.9 + i * 0.12) % 1, yy = -170 - q * 150; ell(-30 + i * 16 + Math.sin(q * 8 + i) * 10, yy, 9 - q * 5, 9 - q * 5, { wash: '#ffffff', washA: 0.7 * (1 - q), w: 1.2, col: '#6a8aa8', a: 0.6 }); }                // «пустые» пузыри — воздух
    pop();
    push(250, 1640, 1); const sad = clamp(t - EV.td_gel + 0.2); rect(-34, -86, 68, 86, { wash: '#f0e0c0', washA: 1, w: 2.4, col: '#6a4a20', key: 38700 }); poly([[-34, -86], [34, -86], [26, -98], [-26, -98]], { wash: '#d8c090', washA: 1, w: 2, col: '#6a4a20' });                                   // коробка желатина (иконка — дрожащая «желейка»)
    const jw = Math.sin(t * 9) * 3 * (1 + sad); blob([[-22 + jw, -24], [-18, -56], [0, -66], [18, -56], [22 - jw, -24]], { wash: '#e8a838', washA: 1, w: 2, col: '#6a3a10', key: 38701 }); ell(-8, -48, 4, 6, { wash: '#ffffff', washA: 0.6, line: false });
    ell(-8, -34, 2.6, 2.6, { wash: '#2a1408', washA: 1, line: false }); ell(8, -34, 2.6, 2.6, { wash: '#2a1408', washA: 1, line: false }); pencil(spline([[-8, -26 + sad * 2], [0, -30 + sad * 5], [8, -26 + sad * 2]], false, 4), { w: 1.6, col: '#2a1408', pass2: false }); pop();
    for (let i = 0; i < 9; i++) { const q = rng(38800 + i); ell(300 + q() * 400, 1670 + q() * 40, 3 + q() * 4, 2 + q() * 2, { wash: '#b87838', washA: 0.8, line: false }); }
    push(570, 240, 1); rect(-3, 0, 6, 500, { wash: '#2a2a30', washA: 1, w: 2 }); poly([[-70, 560], [70, 560], [34, 500], [-34, 500]], { wash: '#d9482b', washA: 1, w: 3, col: '#4a1408', key: 38710 }); ell(0, 566, 52, 12, { wash: '#fff0b0', washA: 1, line: false }); glow(0, 580, 380, 'rgba(255,210,130,1)', 0.38); pop();
  }
  function plane(t) {                                                                                     // бумажный самолётик: вылетает из лапы на «Отправь»
    const k = pk(t, EV.td_send + 0.05, 1.5); if (k <= 0 || k >= 1) return; const x = 700 + k * 820, y = 1300 - k * 780 - Math.sin(k * 5) * 40;
    push(x, y, 1.4, -0.5 + Math.sin(k * 6) * 0.12); poly([[-44, 0], [44, -10], [-18, 18]], { wash: '#fffaf0', washA: 1, w: 2.6, col: '#6a7a90' }); poly([[-44, 0], [44, -10], [-4, -14]], { wash: '#e8eef6', washA: 1, w: 2.4, col: '#6a7a90' }); pencil([[-4, -14], [-18, 18]], { w: 2, col: '#8a9ab0', pass2: false }); pop();
    for (let i = 1; i < 8; i++) { const kk = Math.max(0, k - i * 0.03); ell(700 + kk * 820 - i * 8, 1300 - kk * 780 + Math.sin(kk * 5) * 0, 4, 4, { wash: '#ffffff', washA: 0.5 * (1 - i / 8), line: false }); }
  }
  WORLD.today = (t, u, cat) => {
    lay(18, () => { back(t); }); lay(5, () => { phone(t); });
    lay(1, () => { cat(); castShadow(700, 1704, 240, 84, 0.45, 0.22); });
    lay(0.8, () => { counter(t); });
    lay(0.7, () => { plane(t); motes(10, [0, 300, 1100, 1700], '#ffd8a0', t, 38900, { sp: -1, sz: 3, a: 0.26, wob: 8 }); moodDark(560, 1100, 660, 1700, '#05050f', 0.34); });
  };
  DIR.today = {
    outfit: 'hoodS', light: { side: 1, rim: '#ffb870' }, grade: ['#ff8a60', 0.05],
    act: () => [[S0.today, 'talk'], [EV.td_name, 'sideeye'], [EV.td_yog, 'annoyed'], [EV.td_verd, 'proud'], [EV.td_air, 'smug'], [P2, 'grin']],
    pose: (t, u, b) => { const tp = tapA(t), hold = t > EV.td_verd - 0.4;
      return Object.assign(b, { x: 700, y: 1700, s: 1.14, flip: true, look: t > P2 ? [-0.3, 0.1] : [-0.9, -0.1], hand: hold ? [140, -290 + tp * 40] : [120, -270], handF: [-96, -190], tailUp: t > P2 }); },
    afterCat: (t, u, P) => { if (t > EV.td_verd - 0.4 && t < EV.td_gel + 1.2) { const tp = tapA(t); push(P.x - 140 * P.s, P.y + (-290 + tp * 40) * P.s, P.s * 0.9, 3.14 - 0.2); spoon36(0, -110, 1, 0, { key: 38950 }); pop(); }
      const q = clamp((t - EV.td_verd - 0.35) / 0.5); if (q > 0 && q < 1) { const hx = 540, hy = 1497; for (let i = 0; i < 8; i++) { const a = -3.14 + i * 0.4; ell(hx + Math.cos(a) * q * 110, hy + Math.sin(a) * q * 40, 5 * (1 - q) + 1, 4 * (1 - q) + 1, { wash: '#fff0c0', washA: 1 - q, line: false }); } } },
    hud: t => {
      const qk = popK(t, EV.td_not + 0.1, 0.25) * (1 - sm(clamp((t - EV.td_send + 0.2) / 0.3))); if (qk > 0) { push(600, 800, qk, -0.08); hudBox('вердикт', -240, -80, 240, 80); rect(-240, -80, 480, 160, { wash: 'rgba(0,0,0,0)', washA: 0, w: 12, col: '#2ab04a' }); rect(-220, -62, 440, 124, { wash: '#fff8e8', washA: 0.96, w: 3, col: '#2ab04a' }); txt('ВЕРДИКТ ТОМА', 0, -12, 44, { font: 'Osw', col: '#1a6a2a', align: 'center' }); txt('без воздуха — не он', 0, 36, 32, { font: 'Osw', col: '#2a2a2a', align: 'center' }); pop(); }
    },
    cam: () => [[S0.today, 560, 1110, 0.22], [EV.td_name, 570, 1110, 0.23], [EV.td_verd, 580, 1130, 0.26], [P2 + 0.3, 570, 1110, 0.24], [S1.today, 560, 1110, 0.25]]
  };
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_x, 'laugh']], pose: (t, u, b) => Object.assign(DIR.today.pose(t, u, b), { look: [-0.3, 0.1] }),
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 20, L[3] + 0.03]]; } });
  // переход: диагональная волна тёплого пара сметает прошлую сцену, на фронте искры
  TRANS_IN.today = { a: 0.25, b: 0.55, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), D = 3000, front = -400 + e * D, ang = 0.62;
    drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.translate(540, 960); ctx.rotate(ang); ctx.beginPath(); ctx.rect(-D, -D, D + front - 300, 2 * D); ctx.clip(); ctx.rotate(-ang); ctx.translate(-540, -960); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.save(); ctx.translate(540, 960); ctx.rotate(ang); for (let i = 0; i < 26; i++) { const q = rng(39000 + i), yy = -1700 + i * 130 + q() * 40, xx = front - 300 + Math.sin(t * 4 + i) * 40, rw = 160 + q() * 140; const g = ctx.createRadialGradient(xx, yy, 10, xx, yy, rw); g.addColorStop(0, 'rgba(255,240,220,' + 0.75 * (1 - Math.abs(k - 0.5)) + ')'); g.addColorStop(1, 'rgba(255,240,220,0)'); ctx.fillStyle = g; ctx.fillRect(xx - rw, yy - rw, rw * 2, rw * 2); }
      for (let i = 0; i < 30; i++) { const q = rng(39100 + i); ctx.fillStyle = 'rgba(255,200,90,' + (0.9 * (1 - Math.abs(k - 0.5) * 1.6)) + ')'; ctx.beginPath(); ctx.arc(front - 260 + q() * 160 - (t * 200 % 80), -1500 + q() * 3000, 3 + q() * 4, 0, 6.2832); ctx.fill(); } ctx.restore(); });
  } };
})();
