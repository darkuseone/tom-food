/* 034 — `hole`: «Так зачем дырка? Жар заходит в центр — пончик прожаривается ровно, без сырой серёдки!»
   Ответ на хук (≈ 75 %). Современная пекарня-цех ночью перед открытием: стальной фритюр во всю ширину, вытяжка, крюки с половниками,
   стопки подносов, мешки муки, доска с графиком, окно с рассветом. Том (founder, кожаный фартук) опускает кольцо теста в масло на шумовке.
   По словам: «зачем дырка?» — Том поднимает кольцо на свет, смотрит сквозь дырку; «Жар» — масло вскипает; «заходит в центр» — на HUD-схеме
   оранжевые стрелки жара идут с двух сторон: у шарика застревают у края, у кольца проходят насквозь; «ровно» — кольцо равномерно золотое (✓);
   «сырой серёдки» — у шарика середина остаётся бледной (✗). Главный свет — лампа над фритюром (тёплый), рассвет в окне (холодный).
   Переход В сцену: зум сквозь дырку пончика — кольцо наплывает, его дырка раскрывается на весь экран, в ней новый кадр. */
(() => {
  EV.ho_why = wtw('s7', 'зачем');
  EV.ho_heat = wtw('s7', 'Жар');
  EV.ho_in = wtw('s7', 'центр');
  EV.ho_even = wtw('s7', 'ровно');
  EV.ho_raw = wtw('s7', 'сыр');
  SHAKES.push([EV.ho_heat + 0.05, 0.15, 3]);
  KEYW.push('Жар', 'ровно,');
  const heat = t => clamp((t - EV.ho_heat) / 0.6);

  function wall(t) {                                                      // дальний план: кафельная стена, окно с рассветом, вытяжка, доска
    vgrad(-600, 1400, ['#2a3038', '#3a4048', '#4a4a50']);
    const w = rect(-600, 200, 2600, 1200, { wash: '#d8dcd8', washA: 1, w: 2, col: '#5a6060', key: 34800 }); shadeG(w.path, 0, 200, 0, 1400, '#2a3030', 0.45);
    for (let r = 0; r < 12; r++) pencil([[-600, 200 + r * 100], [2000, 200 + r * 100]], { w: 1.4, col: '#8a9090', a: 0.6, pass2: false }); for (let c = 0; c < 27; c++) pencil([[-600 + c * 100, 200], [-600 + c * 100, 1400]], { w: 1.4, col: '#8a9090', a: 0.5, pass2: false });
    push(1400, 560, 1); rect(-220, -260, 440, 420, { wash: '#f8b080', washA: 1, w: 4, col: '#3a3a40', key: 34801 }); rect(-216, -256, 432, 140, { wash: '#3a4a7a', washA: 1, line: false }); rect(-216, -116, 432, 140, { wash: '#c87a6a', washA: 1, line: false }); rect(-216, 24, 432, 132, { wash: '#f8c080', washA: 1, line: false }); ell(60, 120, 90, 90, { wash: '#ffe8a0', washA: 0.9, line: false }); for (let i = 0; i < 5; i++) rect(-200 + i * 90, 40 - (i % 3) * 40, 70, 120 + (i % 3) * 40, { wash: '#2a2a3a', washA: 0.9, line: false }); pencil([[0, -260], [0, 160]], { w: 6, col: '#3a3a40', pass2: false }); pencil([[-220, -40], [220, -40]], { w: 6, col: '#3a3a40', pass2: false }); pop();
    rays(1400, 560, 3.6, 0.3, 900, '#ffd8a0', 0.12, 5, t);
    push(420, 260, 1); poly([[-420, 0], [420, 0], [300, 180], [-300, 180]], { wash: '#a8b0b8', washA: 1, w: 3, col: '#3a4048', key: 34802 }); for (let i = 0; i < 9; i++) pencil([[-260 + i * 65, 160], [-280 + i * 70, 20]], { w: 2, col: '#5a6068', a: 0.6, pass2: false }); rect(-80, -260, 160, 260, { wash: '#8a9098', washA: 1, w: 3, col: '#3a4048' }); pop();
    for (let i = 0; i < 6; i++) { const hx = -380 + i * 70; pencil([[hx, 540], [hx, 620]], { w: 3, col: '#5a5a5a', pass2: false }); ell(hx, 640 + (i % 2) * 20, 22, 14, { wash: '#a8b0b8', washA: 1, w: 2, col: '#3a4048' }); pencil([[hx, 640], [hx, 760 + (i % 2) * 20]], { w: 5, col: '#6a4a2a', pass2: false }); }
    push(-420, 900, 1); rect(-150, -170, 300, 300, { wash: '#2a3a2a', washA: 1, w: 4, col: '#6a4a2a', key: 34803 }); for (let i = 0; i < 6; i++) pencil([[-120, -130 + i * 44], [-120 + 60 + ((i * 37) % 160), -130 + i * 44]], { w: 3, col: '#e8e8d8', a: 0.7, pass2: false }); pop();
  }
  function shelves(t) {                                                   // средний план: стеллажи с подносами, мешки муки, тележка-шпилька
    for (let r = 0; r < 5; r++) { rect(1180, 760 + r * 120, 520, 12, { wash: '#8a9098', washA: 1, w: 2, col: '#3a4048' }); for (let i = 0; i < 6; i++) { push(1220 + i * 80, 752 + r * 120, 0.22); donut(0, 0, 1, t, { glaze: (i + r) % 3 === 0 ? null : ((i + r) % 3 === 1 ? '#fff4e8' : undefined), glazeD: '#c8b8a0', spr: (i + r) % 3 === 2 ? 1 : 0, key: 34810 + r * 10 + i }); pop(); } }
    pencil([[1170, 700], [1170, 1380]], { w: 8, col: '#5a6068', pass2: false }); pencil([[1710, 700], [1710, 1380]], { w: 8, col: '#5a6068', pass2: false });
    for (let i = 0; i < 3; i++) { push(-300 + i * 110, 1380, 1); const b = blob([[-56, 0], [-62, -130], [-34, -160], [34, -160], [62, -130], [56, 0]], { wash: '#ece4d0', washA: 1, w: 2, col: '#6a5a3a', key: 34860 + i }); shadeG(b.path, -56, 0, 56, 0, '#8a7a5a', 0.3); pop(); }
  }
  function fryer(t) {                                                     // главный план: стальной фритюр, кольца в масле, лампа
    const h = heat(t);
    const f = rect(-300, 1260, 1000, 180, { wash: '#a8b0b8', washA: 1, w: 3, col: '#2a3038', key: 34870 }); shadeG(f.path, 0, 1260, 0, 1440, '#2a3038', 0.45);
    rect(-280, 1240, 960, 40, { wash: PD.oil, washA: 1, w: 2, col: PD.oilD }); ell(200, 1260, 420, 30, { wash: '#ffe0a0', washA: 0.1 + h * 0.15, line: false });
    for (let i = 0; i < 14 + Math.floor(h * 20); i++) { const q = (t * (1.5 + h * 2) + i / 14) % 1; ell(-260 + ((i * 71) % 920), 1258 - q * 10, 3 + q * 5, 2 + q * 3, { wash: '#fff8d0', washA: 0.7 * (1 - q), line: false }); }
    for (let i = 0; i < 3; i++) { push(-140 + i * 170, 1244 + Math.sin(t * 3 + i) * 3, 0.42); donut(0, 0, 1, t, { glaze: null, key: 34871 + i }); pop(); }
    for (let i = 0; i < 4; i++) { const q = (t * 0.6 + i / 4) % 1; ell(-100 + i * 200 + Math.sin(t + i) * 30, 1180 - q * 300, 50 + q * 60, 30 + q * 40, { wash: '#e8e4dc', washA: (0.18 + h * 0.12) * (1 - q), line: false }); }
    for (let i = 0; i < 6; i++) { rect(-280 + i * 160, 1300, 50, 24, { wash: '#3a3a3e', washA: 1, w: 1.6 }); ell(-255 + i * 160, 1380, 10, 10, { wash: i === 2 ? '#e83a1a' : '#3a8a3a', washA: 1, w: 1.4 }); }
    push(200, 880, 1, Math.sin(t * 0.7) * 0.03); pencil([[0, -300], [0, 0]], { w: 3, col: '#1a1a1a', pass2: false }); poly([[-70, 0], [70, 0], [40, -50], [-40, -50]], { wash: '#2a2a2e', washA: 1, w: 2 }); ell(0, 4, 50, 12, { wash: '#fff4c0', washA: 1, line: false }); glow(0, 10, 360, 'rgba(255,220,150,1)', 0.45); pop();
  }
  function card(t) {                                                      // HUD-схема: шарик vs кольцо, стрелки жара
    const a = sm(clamp((t - EV.ho_heat + 0.1) / 0.4)) * (1 - sm(clamp((t - S1.hole + 0.35) / 0.3))); if (a <= 0) return;
    const p = sm(clamp((t - EV.ho_in) / 0.9)), y0 = 720, x0 = 345, x1 = 725;
    scr(() => { ctx.globalAlpha = a;
      rect(195, y0, 680, 300, { wash: '#fff8ec', washA: 0.95, w: 3, col: '#3a2410', key: 34880 }); hudBox('схема жара', 195, y0, 875, y0 + 300);
      push(x0, y0 + 130, 0.72); ell(0, 0, 100, 100, { wash: lerpC('#f4e6c4', PD.crust, 0.9), washA: 1, w: 3, col: PD.crustD }); ell(0, 0, 100 - 50 * p, 100 - 50 * p, { wash: PD.raw, washA: 1, line: false }); ell(0, 0, 50, 50, { wash: PD.raw, washA: 1, w: 2, col: PD.rawD, dash: 1 });
        for (let i = 0; i < 6; i++) { const ang = i * 1.047, r0 = 160, r1 = 160 - 100 * p; pencil([[Math.cos(ang) * r0, Math.sin(ang) * r0], [Math.cos(ang) * Math.max(r1, 70), Math.sin(ang) * Math.max(r1, 70)]], { w: 6, col: '#e8601a', pass2: false }); }
        if (t > EV.ho_raw) { const k = sm(clamp((t - EV.ho_raw) / 0.3)); pencil([[-40 * k, -40 * k], [40 * k, 40 * k]], { w: 10, col: '#c81a1a', pass2: false }); pencil([[40 * k, -40 * k], [-40 * k, 40 * k]], { w: 10, col: '#c81a1a', pass2: false }); } pop();
      push(x1, y0 + 130, 0.72); const g = lerpC(PD.raw, PD.crust, p); ell(0, 0, 110, 100, { wash: g, washA: 1, w: 3, col: PD.crustD }); ell(0, 0, 38, 34, { wash: '#fff8ec', washA: 1, w: 3, col: PD.crustD });
        for (let i = 0; i < 6; i++) { const ang = i * 1.047; pencil([[Math.cos(ang) * 170, Math.sin(ang) * 160], [Math.cos(ang) * (170 - 120 * p), Math.sin(ang) * (160 - 112 * p)]], { w: 6, col: '#e8601a', pass2: false }); }
        for (let i = 0; i < 4; i++) { const ang = i * 1.57 + 0.78, rr = 34 + 40 * p; pencil([[0, 0], [Math.cos(ang) * rr, Math.sin(ang) * rr]], { w: 5, col: '#e8601a', a: p, pass2: false }); }
        if (t > EV.ho_even) { const k = sm(clamp((t - EV.ho_even) / 0.3)); pencil([[-40, 0], [-12, 30 * k], [40 * k, -40 * k]], { w: 10, col: '#2a9a3a', pass2: false }); } pop();
      txt('ШАРИК', x0, y0 + 270, 30, { font: 'Osw', col: '#3a2410' }); txt('КОЛЬЦО', x1, y0 + 270, 30, { font: 'Osw', col: '#3a2410' }); txt('VS', 535, y0 + 140, 44, { font: 'Osw', col: '#e8601a' });
      ctx.globalAlpha = 1; });
  }
  WORLD.hole = (t, u, cat) => {
    lay(12, () => { wall(t); haze('#8a8a8a', 0.08); });
    lay(3, () => { shelves(t); });
    lay(1, () => { const fl = rect(-800, 1420, 2800, 700, { wash: '#6a6a6a', washA: 1, w: 2, col: '#2a2a2a', key: 34890 }); hatch(fl.path, bbOf([[-800, 1420], [2000, 2120]]), { gap: 12, a: 0.15, col: '#1a1a1a', ang: 0.3, key: 34891, w: 1 });
      lightPool(200, 1300, 560, 120, 'rgba(255,215,150,1)', 0.35); fryer(t); cat(); castShadow(780, 1640, 250, 100, 0.45, 0.24); });
    lay(0.62, () => { motes(14, [0, 600, 1100, 1300], '#fff0c0', t, 34895, { sp: -5, sz: 3, a: 0.35, wob: 12 }); { const cr = rect(-300, 1880, 1600, 200, { wash: '#2a2a2a', washA: 0.6, line: false, key: 34896 }); crayon(cr.path, bbOf([[-300, 1880], [1300, 2080]]), '#1a1a1a', { a: 0.3, key: 34897 }); } moodDark(560, 1000, 680, 1500, '#05050a', 0.3); });
  };
  DIR.hole = {
    outfit: 'founder', light: { side: -1, rim: '#ffe0b0' }, grade: ['#e0c8a0', 0.06],
    act: () => [[S0.hole, 'suspicious'], [EV.ho_why, 'smug'], [EV.ho_heat, 'talk'], [EV.ho_even, 'proud'], [EV.ho_raw, 'wink']],
    pose: (t, u, b) => { const lift = t < EV.ho_heat ? sm(clamp((t - S0.hole) / 0.6)) : 1 - sm(clamp((t - EV.ho_heat) / 0.5)); return Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: lift > 0.5 ? [-0.3, -0.7] : [-0.6, 0.3], hand: [120 + lift * 20, -250 - lift * 190], handF: [-90, -230], prop: 'plainP', squint: lift > 0.5, nod: t > EV.ho_even && t < EV.ho_even + 0.6 }); },
    cam: () => [[S0.hole, 660, 1100, 0.24], [EV.ho_heat, 640, 1080, 0.22], [S1.hole, 650, 1090, 0.225]],
    hud: t => { card(t); }
  };
  // переход: зум сквозь дырку пончика — кольцо наплывает, дырка раскрывается на весь экран, в ней новый кадр
  TRANS_IN.hole = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), R = 60 + e * e * 1500;
    drawBuf(A, 1 + e * 0.3, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.arc(540, 960, R * 3.2, 0, 6.283); ctx.arc(540, 960, R, 0, 6.283, true); ctx.fillStyle = '#c47a30'; ctx.globalAlpha = Math.min(1, 1.6 - e * 1.4); ctx.fill('evenodd'); ctx.globalAlpha = 1;
      ctx.lineWidth = 10; ctx.strokeStyle = '#7a4210'; ctx.beginPath(); ctx.arc(540, 960, R, 0, 6.283); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(540, 960, R, 0, 6.283); ctx.clip(); drawBuf(B, 1.4 - e * 0.4, 540, 960); ctx.restore(); });
  } };
})();
