/* 040 — `cottage`: «Только американский — «коттедж»: зёрнышки творога в сливках.» — ТОМ-МАЛЫШ ВНУТРИ БЛЮДА.
   Мы внутри миски коттедж-чиза в американской закусочной: зёрна творога — валуны размером с Тома, между ними течёт река сливок.
   Том-малыш (поварёнок дайнера) плывёт на плоту-зерне и гребёт ложкой, как веслом; на «зёрнышки» хлопает лапой по валуну — тот пружинит;
   на «в сливках» сверху опускается гигантская ложка посетителя — по сливкам идёт волна, плот подбрасывает, малыш хохочет.
   Над краем миски — потолок дайнера: неоновая вывеска-чашка, лампа-тарелка (главный свет), вентилятор. Переход В сцену: с краёв кадра
   набегают две волны сливок, смыкаются и тают — внутри миска. */
(() => {
  EV.ct_us = wtw('s6', 'американский');
  EV.ct_name = wtw('s6', '«коттедж»:');
  EV.ct_grain = wtw('s6', 'зёрнышки');
  EV.ct_cream = wtw('s6', 'сливках.');
  SHAKES.push([EV.ct_cream + 0.25, 0.14, 5]);
  KEYW.push('зёрнышки', 'сливках.');
  const wave = t => clamp((t - EV.ct_cream - 0.15) / 1.2);
  const kidX = t => lerp(330, 690, sm(clamp((t - S0.cottage) / (S1.cottage - S0.cottage))));
  const kidY = t => { const w = wave(t); return 1520 + Math.sin(t * 2.2) * 8 - (w > 0 && w < 1 ? Math.sin(w * Math.PI) * 110 : 0); };

  function diner(t) {                                                     // над краем миски: потолок закусочной — лампа, вентилятор, неон, клетчатая стена
    vgrad(-400, 900, ['#2a1a2a', '#5a3a4a', '#a86a5a']);
    for (let r2 = 0; r2 < 6; r2++) for (let c = 0; c < 16; c++) rect(-600 + c * 140, -200 + r2 * 120, 140, 120, { wash: (r2 + c) % 2 ? '#e8e0d4' : '#2a2a30', washA: 0.5, line: false });   // клетчатая плитка вдали
    push(200, 120, 1); pencil(ellPts(0, 0, 120, 70, 0, 0, 30), { w: 12, col: '#ff3a7a', pass2: false }); pencil(ellPts(0, 0, 120, 70, 0, 0, 30), { w: 4, col: '#ffe0ee', pass2: false }); pencil(spline([[120, -20], [180, 0], [120, 40]], false, 10), { w: 10, col: '#ff3a7a', pass2: false });   // неоновая чашка
    for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; pencil(spline([[-40 + i * 40, -90 - ph * 60], [-30 + i * 40, -120 - ph * 60], [-40 + i * 40, -150 - ph * 60]], false, 8), { w: 6, col: '#7ae8ff', a: 1 - ph, pass2: false }); } pop();
    glow(200, 120, 200, 'rgba(255,80,140,1)', 0.25);
    push(860, -40, 1); for (let i = 0; i < 4; i++) { const an = t * 9 + i * 1.57; push(0, 0, 1, an); ctx.globalAlpha = 0.7; ell(90, 0, 90, 18, { wash: '#4a4a50', washA: 1, w: 1.6, col: '#1a1a1a' }); ctx.globalAlpha = 1; pop(); } ell(0, 0, 20, 20, { wash: '#8a8a90', washA: 1, w: 2, col: '#1a1a1a' }); pop();   // вентилятор
    push(560, -60, 1); pencil([[0, -300], [0, 120]], { w: 4, col: '#1a1a1a', pass2: false }); const sh = blob([[-160, 220], [-100, 120], [100, 120], [160, 220]], { wash: '#d8382a', washA: 1, w: 3, col: '#3a0a04', key: 42500 }); shadeG(sh.path, -160, 0, 160, 0, '#5a0a04', 0.4);
    ell(0, 222, 150, 20, { wash: '#fff6d8', washA: 1, line: false }); glow(0, 240, 260, 'rgba(255,240,200,1)', 0.45); pop();   // лампа-тарелка
    shaft(560, 180, 260, 1500, 0, 'rgba(255,240,200,0.6)', 0.16);
  }
  function rim(t) {                                                       // край миски: толстая керамика с синей полосой, блик, капли сливок по стенке
    const r = blob([[-900, 720], [-400, 600], [540, 560], [1480, 600], [2000, 720], [2000, 900], [-900, 900]], { wash: '#f4f4f0', washA: 1, w: 3, col: '#5a6a80', key: 42510 }); shadeG(r.path, 0, 560, 0, 900, '#a8b8c8', 0.5);
    pencil(spline([[-900, 760], [-400, 650], [540, 612], [1480, 650], [2000, 760]], false, 20), { w: 22, col: '#2a5aa8', pass2: false }); pencil(spline([[-700, 690], [0, 610], [400, 592]], false, 14), { w: 8, col: '#ffffff', a: 0.7, pass2: false });
    const iw = rect(-900, 880, 2900, 500, { wash: '#e8ecf0', washA: 1, line: false, key: 42512 }); shadeG(iw.path, 0, 880, 0, 1380, '#8a98a8', 0.55); hatch(iw.path, iw.bb, { gap: 14, a: 0.06, col: '#6a7a8a', ang: 0.3, key: 42513 });   // внутренняя стенка
    for (let i = 0; i < 7; i++) { const r2 = rng(42520 + i), dx = -500 + i * 330, ln = 60 + r2() * 120 + Math.sin(t + i) * 10; blob([[dx - 16, 880], [dx - 12, 880 + ln], [dx, 900 + ln], [dx + 12, 880 + ln], [dx + 16, 880]], { wash: CTV.cream, washA: 1, w: 1.4, col: CTV.creamD }); }   // потёки сливок
  }
  function farBank(t) {                                                   // дальний «берег»: гора зёрен творога до середины кадра, блестит сливками, туман
    const q = rng(42540); for (let row = 0; row < 7; row++) { const yb = 1340 - row * 62, half = 1300 - row * 150, n = Math.round(half / 55);
      for (let i = 0; i < n; i++) { const gx = 540 - half + (i + q() * 0.6) * (2 * half / n), gy = yb - q() * 24, r = 46 + q() * 34 - row * 2;
        ell(gx + 6, gy + r * 0.5, r * 0.9, r * 0.3, { wash: CTV.creamD, washA: 0.35, line: false }); curdGrain(gx, gy, r, { key: 42560 + row * 40 + i, w: 1.6, col: row % 2 ? CTV.curd : '#fffaf0' }); } }
    for (let i = 0; i < 10; i++) { const r = rng(42595 + i); blob([[-300 + i * 220, 1000 + r() * 200], [-260 + i * 220, 980 + r() * 200], [-200 + i * 220, 1010 + r() * 200]], { wash: '#fffaf0', washA: 0.8, line: false }); }   // плёнка сливок
    const cr = rect(-800, 1340, 2700, 200, { wash: CTV.cream, washA: 1, line: false, key: 42590 }); shadeG(cr.path, 0, 1340, 0, 1540, CTV.creamD, 0.3);
  }
  function midBank(t) {                                                   // средний план: валуны-зёрна обрамляют реку; на «зёрнышки» ближний к Тому пружинит
    const G = [[-160, 1300, 190], [130, 1350, 140], [880, 1330, 170], [1180, 1290, 200], [380, 1380, 90]];
    G.forEach(([x, y, r], i) => { const bounce = i === 2 && t > EV.ct_grain ? Math.sin((t - EV.ct_grain) * 18) * 12 * Math.exp(-(t - EV.ct_grain) * 3) : 0;
      ell(x + 10, y + r * 0.7, r * 1.1, r * 0.25, { wash: CTV.creamD, washA: 0.5, line: false }); const gb = curdGrain(x, y - bounce, r, { key: 42600 + i * 3, w: 2.6 }); hatch(gb.path, gb.bb, { gap: 9, a: 0.12, col: '#8a7a5a', ang: 0.6, key: 42610 + i });
      blob([[x - r * 0.7, y - r * 0.3], [x - r * 0.4, y - r * 0.72], [x + r * 0.3, y - r * 0.8], [x + r * 0.2, y - r * 0.5], [x - r * 0.3, y - r * 0.35]], { wash: '#fffaf0', washA: 0.75, line: false });   // плёнка сливок сверху
      for (let k = 0; k < 2; k++) blob([[x - r * 0.2 + k * r * 0.5, y - r * 0.3], [x - r * 0.24 + k * r * 0.5, y + r * 0.2 + Math.sin(t * 2 + i + k) * 6], [x - r * 0.1 + k * r * 0.5, y + r * 0.28 + Math.sin(t * 2 + i + k) * 6], [x - r * 0.06 + k * r * 0.5, y - r * 0.3]], { wash: CTV.cream, washA: 0.9, line: false });   // потёки
      ell(x - r * 0.35, y - r * 0.5 - bounce, r * 0.16, r * 0.1, { wash: '#ffffff', washA: 0.9, line: false, rot: -0.5 }); });
  }
  function river(t) {                                                     // река сливок: течёт слева направо, рябь, пузырьки, волна от ложки
    const w = wave(t), R = blob([[-800, 1450], [200, 1420], [1000, 1440], [1900, 1420], [1900, 2100], [-800, 2100]], { wash: CTV.cream, washA: 1, w: 2, col: CTV.creamD, key: 42620 }); shadeG(R.path, 0, 1420, 0, 1900, CTV.creamD, 0.35);
    for (let i = 0; i < 14; i++) { const ph = (t * 0.35 + i / 14) % 1, rx = -600 + ph * 2200, ry = 1480 + (i % 4) * 70; pencil(spline([[rx - 70, ry], [rx, ry - 6], [rx + 70, ry]], false, 8), { w: 3, col: '#ffffff', a: 0.7, pass2: false }); }
    for (let i = 0; i < 8; i++) { const r = rng(42630 + i), ph = (t * 0.6 + r()) % 1; ell(-200 + r() * 1400, 1500 + r() * 200, 6 + ph * 6, 5 + ph * 5, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.6, col: '#ffffff', a: 1 - ph }); }
    if (w > 0 && w < 1) { const wx = lerp(1000, 100, w); pencil(spline([[wx - 300, 1480], [wx - 100, 1440 - 80 * Math.sin(w * Math.PI)], [wx, 1400 - 120 * Math.sin(w * Math.PI)], [wx + 140, 1470]], false, 14), { w: 30, col: '#ffffff', a: 0.8, pass2: false });
      for (let i = 0; i < 8; i++) { const r = rng(42640 + i); ell(wx + (r() - 0.5) * 200, 1360 - r() * 120 * Math.sin(w * Math.PI), 10, 12, { wash: CTV.cream, washA: 0.9, w: 1, col: CTV.creamD }); } }   // волна
    for (let i = 0; i < 5; i++) { const r = rng(42650 + i), ph = (t * 0.25 + r()) % 1; push(-300 + ph * 1800, 1560 + i * 50, 1, Math.sin(t + i) * 0.2); curdGrain(0, 0, 16 + r() * 10, { key: 42655 + i, w: 1.2 }); pop(); }   // плывущие крошки
  }
  function raft(t) {                                                      // плот-зерно под Томом-малышом
    const x = kidX(t), y = kidY(t); ell(x, y + 30, 190, 30, { wash: CTV.creamD, washA: 0.5, line: false });
    curdGrain(x, y + 4, 95, { key: 42670, w: 2.2 }); ell(x, y - 30, 120, 24, { wash: '#fffaf0', washA: 0.8, line: false });
    for (let i = 0; i < 3; i++) { const ph = (t * 1.5 + i / 3) % 1; pencil(spline([[x - 160 - ph * 80, y + 30], [x - 200 - ph * 100, y + 26], [x - 240 - ph * 120, y + 34]], false, 6), { w: 3, col: '#ffffff', a: 1 - ph, pass2: false }); }   // кильватер
  }
  function spoonDive(t) {                                                 // гигантская ложка посетителя опускается в миску на «сливках»
    if (t < EV.ct_cream - 0.6) return; const d = sm(clamp((t - EV.ct_cream + 0.6) / 0.75)), up = sm(clamp((t - EV.ct_cream - 0.9) / 0.6)), y = lerp(-200, 1240, d) - up * 500;
    push(1020, y, 2.4, 0.35); pencil([[0, -40], [0, -600]], { w: 34, col: '#6a6e78', pass2: false }); pencil([[-8, -40], [-8, -600]], { w: 14, col: '#e8ecf4', pass2: false });
    const s2 = ell(0, 40, 110, 76, { wash: '#c8ccd6', washA: 1, w: 3, col: '#3a3e48', key: 42680 }); shadeG(s2.path, -110, 0, 110, 0, '#5a5e6a', 0.5); ell(-36, 18, 30, 14, { wash: '#ffffff', washA: 0.7, line: false, rot: -0.4 }); pop();
  }
  function front(t) {                                                     // передний план: огромное размытое зерно у края, капли сливок летят
    ctx.globalAlpha = 0.9; curdGrain(-90, 1980, 230, { key: 42690, w: 3 }); curdGrain(1200, 2020, 260, { key: 42692, w: 3 }); ctx.globalAlpha = 1;
    for (let i = 0; i < 8; i++) { const r = rng(42700 + i), ph = (t * 0.4 + r()) % 1; ell(-100 + r() * 1300, 300 + ph * 1600, 8 + r() * 10, 12 + r() * 12, { wash: CTV.cream, washA: 0.4, line: false }); }
  }
  WORLD.cottage = (t, u, cat) => {
    lay(14, () => { diner(t); });
    lay(6, () => { rim(t); farBank(t); haze('#fff4e0', 0.12); });
    lay(2.6, () => { midBank(t); spoonDive(t); motes(18, [-200, 700, 1300, 1500], '#ffffff', t, 42710, { sp: 2, sz: 3, a: 0.45, wob: 16 }); });
    lay(1, () => { river(t); lightPool(kidX(t), kidY(t) + 20, 320, 60, 'rgba(255,240,200,1)', 0.35); raft(t); cat(); castShadow(kidX(t) + 10, kidY(t) + 26, 80, 120, 0.2, 0.22); });
    lay(0.7, () => { front(t); moodDark(540, 1200, 560, 1300, '#5a4a30', 0.2); });
  };
  DIR.cottage = {
    outfit: 'kidC', light: { side: 1, rim: '#fff0c8' }, grade: ['#ffe0b0', 0.05],
    act: () => [[S0.cottage, 'grin'], [EV.ct_name, 'talk'], [EV.ct_grain, 'proud'], [EV.ct_cream, 'shock'], [EV.ct_cream + 0.6, 'laugh']],
    pose: (t, u, b) => { const row = Math.sin(t * 4.5), pat = t > EV.ct_grain - 0.05 && t < EV.ct_grain + 0.6, w = wave(t), ride = w > 0 && w < 1;
      return Object.assign(b, { x: kidX(t), y: kidY(t), s: 0.66, flip: false, look: pat ? [0.8, 0.2] : ride ? [0, -0.6] : [0.3, 0.1], rot: ride ? Math.sin(w * Math.PI * 2) * 0.12 : Math.sin(t * 2.2) * 0.03,
        hand: pat ? [150, -300] : [150 + row * 30, -290 - row * 35], handF: ride ? [-140, -330] : [-100, -230], prop: pat ? null : 'spoonEmptyP', propAng: pat ? 0 : 2.4 + row * 0.35, tailUp: ride }); },
    hud: t => { infoPlate(t, EV.ct_grain - 0.05, S1.cottage - 0.12, { kind: 'list', title: 'КОТТЕДЖ-ЧИЗ', rows: [['зёрна творога', 'не перетёртые', '#e8dcc0'], ['+ сливки', 'заливка сверху', '#e2c88e']], y: 520 }); },
    cam: () => [[S0.cottage, 470, 1210, 0.3], [EV.ct_cream, 550, 1220, 0.33], [S1.cottage, 610, 1220, 0.34]]
  };
  TRANS_IN.cottage = { a: 0.05, b: 0.6, runA: 1, fx(k, t, A, B) {       // с краёв набегают две волны сливок, смыкаются — и тают, внутри миска
    const inK = sm(clamp(k / 0.45)), outK = sm(clamp((k - 0.45) / 0.55)); if (k < 0.45) drawBuf(A, 1 + 0.04 * inK, 540, 960); else drawBuf(B, 1.08 - 0.08 * outK, 540, 960);
    scr(() => { ctx.save(); ctx.globalAlpha = 1 - outK; const front = inK * 560;
      for (const sd of [-1, 1]) { ctx.beginPath(); const x0 = sd < 0 ? 0 : 1080; ctx.moveTo(x0, 0); for (let y = 0; y <= 1920; y += 40) ctx.lineTo(x0 - sd * (front + Math.sin(y * 0.012 + t * 5 + sd) * 50), y); ctx.lineTo(x0, 1920); ctx.closePath();
        const g = ctx.createLinearGradient(x0, 0, x0 - sd * front, 0); g.addColorStop(0, '#fff2d2'); g.addColorStop(0.85, '#fffaf0'); g.addColorStop(1, '#e2c88e'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(200,170,110,0.6)'; ctx.lineWidth = 5; ctx.stroke(); }
      ctx.restore(); }); } };
})();
