/* 031 — `debunk`: «Но картинку так и не нашли. А Дорган приехал в Нью-Йорк лишь в 1903-м!»
   Газетный архив: стеллажи подшивок до потолка, картотека, пробковая доска с картой Америки, нитками и фото, настольная лампа, пыль в луче из
   окна. Архивариус (очки, нарукавники) катит лестницу; Том — клерк (clerkA) с лупой и подшивкой. По словам: «Но» — подшивка захлопывается,
   пыль; «картинку» — на доске пустая рамка с «?»; «не нашли» — ящики картотеки выезжают пустыми, штамп NOT FOUND; «Дорган» — фото на доске;
   «приехал» — красная нитка тянется по карте от Сан-Франциско к Нью-Йорку, поезд бежит по ней; «1903-м» — календарь-штамп 1903, легенда
   «1901» на доске перечёркнута. Главный свет — настольная лампа (жёлтая), второй — холодный луч из окна. Переход В сцену: газетный лист
   рвётся пополам по рваной линии — половины разъезжаются, за ними архив. */
(() => {
  EV.db_no = wtw('s4', 'Но');
  EV.db_pic = wtw('s4', 'картинку');
  EV.db_nf = wtw('s4', 'нашли.');
  EV.db_dorg = wtw('s4', 'Дорган');
  EV.db_came = wtw('s4', 'приехал');
  EV.db_ny = wtw('s4', 'Нью-Йорк');
  EV.db_1903 = wtw('s4', '1903-м!');
  SHAKES.push([EV.db_nf + 0.05, 0.15, 5], [EV.db_1903 + 0.05, 0.12, 4]);
  KEYW.push('нашли.', '1903-м!');

  function archive(t) {                                                   // дальний план: стеллажи с подшивками, окно с лучом, лестница-стремянка, архивариус
    vgrad(-700, 1100, ['#1a1610', '#2a2218', '#3a2e20']); const r = rng(31601);
    for (let c = 0; c < 6; c++) { const x = -500 + c * 330; const sh = rect(x, -700, 300, 1500, { wash: '#4a3420', washA: 1, w: 2.4, col: '#1a0e04', key: 31602 + c }); shadeG(sh.path, x, 0, x + 300, 0, '#1a0e04', 0.4);
      for (let s = 0; s < 9; s++) { const y = -660 + s * 160; rect(x, y + 130, 300, 14, { wash: '#6a4a2a', washA: 1, w: 1 }); for (let i = 0; i < 10; i++) { const h = 90 + r() * 36; rect(x + 8 + i * 29, y + 130 - h, 26, h, { wash: ['#c8b890', '#a89870', '#e8dcc0', '#8a7a5a'][(i + s + c) % 4], washA: 1, w: 1, col: '#3a2a10' }); } } }
    push(980, -300, 1); const win = rect(-160, -220, 320, 420, { wash: '#a8c0d8', washA: 1, w: 8, col: '#3a2a1a', key: 31610 }); pencil([[0, -220], [0, 200]], { w: 6, col: '#3a2a1a', pass2: false }); pencil([[-160, -10], [160, -10]], { w: 6, col: '#3a2a1a', pass2: false }); pop();
    shaft(900, -100, 300, 1500, 0.35, 'rgba(210,225,250,1)', 0.14); motes(26, [400, -100, 1100, 1200], '#e8f0ff', t, 31611, { sp: 1, sz: 3, a: 0.45, wob: 3 });
    const lx = -120 + Math.sin(t * 0.8) * 20; push(lx, 900, 1); pencil([[-60, 0], [-20, -760]], { w: 8, col: '#6a4a24', pass2: false }); pencil([[60, 0], [20, -760]], { w: 8, col: '#6a4a24', pass2: false }); for (let i = 0; i < 9; i++) pencil([[-56 + i * 4, -i * 84], [56 - i * 4, -i * 84]], { w: 5, col: '#6a4a24', pass2: false }); pop();
    human(lx, 420, 0.8, t, { body: '#5a5a6a', legs: '#2a2a3a', hair: '#e8e8e8', face: t > EV.db_nf ? 'shock' : 'calm', armL: 'up', armR: 'hold', seed: 31612, beard: 1 });
  }
  function board(t) {                                                     // пробковая доска: карта Америки, пустая рамка «?», фото Доргана, нитка SF→NY, поезд, листок «1901» зачёркнут
    push(640, 640, 0.72); const b = rect(-440, -300, 880, 600, { wash: '#b8885a', washA: 1, w: 6, col: '#4a2a10', key: 31620 }); const r = rng(31621); for (let i = 0; i < 80; i++) ell(-420 + r() * 840, -280 + r() * 560, 3, 2, { wash: '#8a5a30', washA: 0.6, line: false });
    const m = blob([[-400, -120], [-330, -230], [-120, -250], [100, -240], [300, -260], [400, -200], [380, -60], [300, 40], [160, 60], [40, 120], [-80, 60], [-240, 40], [-380, -20]], { wash: '#e8dcb8', washA: 1, w: 2.4, col: '#6a5a3a' });
    ell(-370, -90, 10, 10, { wash: '#c8201a', washA: 1, w: 1.4 }); txt('S.F.', -350, -120, 22, { font: 'Osw', col: '#3a2a10' }); ell(340, -150, 10, 10, { wash: '#c8201a', washA: 1, w: 1.4 }); txt('N.Y.', 320, -180, 22, { font: 'Osw', col: '#3a2a10' });
    if (t > EV.db_came) { const q = clamp((t - EV.db_came) / 0.9), P = spline([[-370, -90], [-150, -200], [100, -120], [340, -150]], false, 20), n = Math.max(2, Math.floor(P.length * q)); pencil(P.slice(0, n), { w: 4, col: '#c8201a', pass2: false }); const [tx, ty] = P[n - 1]; push(tx, ty - 14, 0.5); rect(-30, -20, 60, 30, { wash: '#2a2a2a', washA: 1, w: 1.4 }); rect(10, -40, 16, 22, { wash: '#2a2a2a', washA: 1, w: 1 }); ell(-16, 14, 8, 8, { wash: '#5a5a5a', washA: 1, w: 1 }); ell(16, 14, 8, 8, { wash: '#5a5a5a', washA: 1, w: 1 }); pop(); }
    if (t > EV.db_pic) { const k = popK(t, EV.db_pic, 0.35); push(-250, 180, k, -0.04); rect(-110, -80, 220, 160, { wash: '#f8f4ec', washA: 1, w: 4, col: '#2b2622' }); txt('?', 0, 40, 110, { font: 'Osw', col: '#a8201a' }); hudBox('рамка ?', -110, -80, 110, 80); pop(); }
    if (t > EV.db_dorg) { const k = popK(t, EV.db_dorg, 0.35); push(60, 190, k, 0.05); rect(-80, -90, 160, 180, { wash: '#e8e0d0', washA: 1, w: 3, col: '#4a3a2a' }); ell(0, -20, 40, 48, { wash: '#c8a888', washA: 1, w: 2 }); blob([[-40, -50], [-30, -80], [30, -80], [40, -50]], { wash: '#2a2a2a', washA: 1, w: 1.4 }); rect(-60, 30, 120, 60, { wash: '#3a3a4a', washA: 1, w: 1.4 }); txt('DORGAN', 0, 80, 20, { font: 'Osw', col: '#f4ecd8' }); ell(0, -86, 8, 8, { wash: '#c8201a', washA: 1, w: 1 }); pop(); }
    push(290, 180, 1, 0.06); rect(-90, -60, 180, 120, { wash: '#f8f0c8', washA: 1, w: 2.4, col: '#6a5a2a' }); txt('1901', 0, 0, 44, { font: 'Osw', col: '#3a2a10' }); txt('легенда', 0, 40, 22, { col: '#6a5a3a' }); if (t > EV.db_1903) { const q = clamp((t - EV.db_1903) / 0.3); pencil([[-80, -40], [-80 + 160 * q, 40]], { w: 8, col: '#c8201a', pass2: false }); pencil([[80, -40], [80 - 160 * q, 40]], { w: 8, col: '#c8201a', pass2: false }); } pop();
    pop();
  }
  function cabinets(t) {                                                  // картотека: ящики выезжают пустыми на «не нашли», штамп NOT FOUND
    for (let c = 0; c < 2; c++) { const x = c ? 1060 : 60; push(x, 1260, 1); const cab = rect(-130, -560, 260, 560, { wash: '#6a6a5a', washA: 1, w: 3, col: '#2a2a1a', key: 31630 + c }); shadeG(cab.path, 130, 0, -130, 0, '#2a2a1a', 0.35);
      for (let i = 0; i < 4; i++) { const out = t > EV.db_nf + i * 0.08 + c * 0.1 ? sm(clamp((t - EV.db_nf - i * 0.08 - c * 0.1) / 0.25)) * 60 : 0; push(0, -500 + i * 130, 1); rect(-110 - (c ? out : -out) * 0, -10 + out * 0.2, 220, 100, { wash: '#7a7a6a', washA: 1, w: 2 }); rect(-30, 30 + out * 0.2, 60, 16, { wash: '#c8b060', washA: 1, w: 1 }); rect(-40, 4 + out * 0.2, 80, 20, { wash: '#f4ecd8', washA: 1, w: 1 }); pop(); } pop(); }
    if (t > EV.db_nf && t < EV.db_dorg - 0.1) { const k = popK(t, EV.db_nf, 0.3); push(620, 1000, k * 0.9, -0.12); rect(-170, -50, 340, 100, { wash: '#000000', washA: 0, w: 6, col: '#c8201a' }); txt('NOT FOUND', 0, 18, 56, { font: 'Osw', col: '#c8201a' }); hudBox('штамп NOT FOUND', -170, -50, 170, 50); pop(); }
  }
  function desk(t) {                                                      // стол Тома: лампа, подшивки, чашка, штамп-календарь 1903
    const c = rect(-300, 1440, 1700, 600, { wash: '#5a3a20', washA: 1, w: 3, col: '#1a0a04', key: 31640 }); shadeG(c.path, 0, 1440, 0, 1800, '#1a0a04', 0.45);
    push(200, 1440, 1); rect(-120, -60, 240, 60, { wash: '#e8dcc0', washA: 1, w: 2 }); rect(-110, -100, 220, 40, { wash: '#c8b890', washA: 1, w: 2 }); rect(-100, -130, 200, 30, { wash: '#a89870', washA: 1, w: 2 }); const cl = t > EV.db_no && t < EV.db_no + 0.3; if (cl) for (let i = 0; i < 6; i++) ell(-80 + i * 34, -150 - i % 2 * 20, 20, 14, { wash: '#d8ccb0', washA: 0.6, line: false }); pop();
    push(520, 1440, 1); pencil([[0, 0], [-40, -200]], { w: 8, col: '#2a4a3a', pass2: false }); pencil([[-40, -200], [60, -280]], { w: 8, col: '#2a4a3a', pass2: false }); blob([[20, -320], [120, -260], [90, -220], [10, -280]], { wash: '#2a6a4a', washA: 1, w: 2 }); ell(0, 0, 50, 12, { wash: '#2a4a3a', washA: 1, w: 2 }); pop(); glow(600, 1180, 150, 'rgba(255,220,130,1)', 0.35);
    push(1000, 1450, 1); rect(-40, -60, 80, 60, { wash: '#f4ecd8', washA: 1, w: 2 }); ell(0, -60, 40, 10, { wash: '#5a3a1a', washA: 1, w: 1.4 }); pencil(spline([[40, -50], [64, -40], [40, -16]], false, 6), { w: 4, col: '#f4ecd8', pass2: false }); pop();
    if (t > EV.db_1903) { const k = popK(t, EV.db_1903, 0.3); push(640, 1060, k * 0.95, 0.05); rect(-110, -100, 220, 200, { wash: '#f8f4ec', washA: 1, w: 3, col: '#2b2622' }); rect(-110, -100, 220, 50, { wash: '#a8201a', washA: 1, w: 2 }); txt('NEW YORK', 0, -64, 26, { font: 'Osw', col: '#f4ecd8' }); txt('1903', 0, 50, 76, { font: 'Osw', col: '#2b2622' }); hudBox('календарь 1903', -110, -100, 110, 100); pop(); }
  }
  WORLD.debunk = (t, u, cat) => {
    lay(14, () => { archive(t); haze('#4a3a28', 0.06); });
    lay(3.2, () => { board(t); });
    lay(2, () => { cabinets(t); });
    lay(1, () => { lightPool(600, 1450, 620, 120, 'rgba(255,220,130,1)', 0.36); desk(t); cat(); castShadow(780, 1450, 260, 140, -0.6, 0.3); });
    lay(0.65, () => { push(-170, 1920, 1.5); for (let i = 0; i < 4; i++) rect(-100, -60 - i * 50, 200, 46, { wash: ['#c8b890', '#a89870', '#e8dcc0', '#8a7a5a'][i], washA: 1, w: 2 }); pop(); push(1260, 1960, 1.5); ell(0, -60, 100, 40, { wash: '#3a2a1a', washA: 1, w: 3 }); pencil([[-60, -80], [60, -120]], { w: 6, col: '#c8a060', pass2: false }); pop();
      moodDark(600, 1100, 480, 1400, '#060402', 0.5); });
  };
  DIR.debunk = {
    outfit: 'clerkA', light: { side: -1, rim: '#ffd890' }, grade: ['#d0a060', 0.07],
    act: () => [[S0.debunk, 'suspicious'], [EV.db_pic, 'sideeye'], [EV.db_nf, 'shock'], [EV.db_dorg, 'suspicious'], [EV.db_came, 'awe'], [EV.db_1903, 'smug']],
    pose: (t, u, b) => Object.assign(b, { x: 790, y: 1620, s: 1.15, flip: true, look: t > EV.db_dorg && t < EV.db_1903 ? [-0.5, -0.9] : t > EV.db_nf && t < EV.db_dorg ? [-0.9, 0] : [-0.4, 0.2], hand: t > EV.db_came && t < EV.db_1903 ? [120, -470] : [170, -260], handF: [-90, -230], point: t > EV.db_came && t < EV.db_1903 ? 1 : undefined, prop: 'magnGP', propAng: 0 }),
    cam: () => [[S0.debunk, 560, 1060, 0.22], [EV.db_pic, 560, 960, 0.24], [EV.db_nf, 540, 1060, 0.24], [EV.db_came, 580, 900, 0.25], [S1.debunk, 600, 1100, 0.27]]
  };
  // переход: газетный лист рвётся пополам по рваной линии сверху вниз — половины разъезжаются в стороны, за ними новая сцена
  TRANS_IN.debunk = { a: 0.3, b: 0.45, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), d = e * 700, rip = []; for (let i = 0; i <= 24; i++) rip.push([540 + ((i * 37) % 7 - 3) * 14, i * 80]); drawBuf(B, 1, 540, 960);
    scr(() => { for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * d, 0); ctx.beginPath(); if (s < 0) { ctx.moveTo(-10, 0); rip.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(-10, 1920); } else { ctx.moveTo(1090, 0); rip.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(1090, 1920); } ctx.closePath();
      ctx.clip(); drawBuf(A, 1, 540, 960, 1, null, s * d, 0, 0); ctx.restore(); }
      for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * d, 0); ctx.strokeStyle = '#f4ecd8'; ctx.lineWidth = 10; ctx.beginPath(); rip.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); } });
  } };
})();
