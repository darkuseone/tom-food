/* 034 — `dutch`: «Сначала дырки не было: голландцы жарили в масле шарики — «оликук».»
   Кухня Нового Амстердама, XVII в.: большой очаг с огнём и котлом масла на цепи, стена в дельфтской сине-белой плитке, медные сковороды,
   полка с кувшинами и головками сыра, окно со ступенчатыми фронтонами, мельницей и мачтами; хозяйка в белом чепце роняет ложкой шарики теста
   в масло (брызги), девочка несёт миску, кот на скамье. На «дырки не было» пончик на столе «затягивает» дырку и становится шариком;
   на «жарили» шарики шипят и подпрыгивают в масле; на «шарики» хозяйка выкладывает горку на блюдо; на «оликук» плашка с голландским словом.
   Том (dutch) держит шарик. Главный свет — очаг (оранжевый), второй — окно (холодный). Переход В сцену: розовая глазурь стекает сверху
   неровными подтёками и уходит вниз, открывая кухню. */
(() => {
  EV.dt_hole = wtw('s1', 'дырки');
  EV.dt_none = wtw('s1', 'было:');
  EV.dt_dutch = wtw('s1', 'голландцы');
  EV.dt_fry = wtw('s1', 'жарили');
  EV.dt_oil = wtw('s1', 'масле');
  EV.dt_balls = wtw('s1', 'шарики');
  EV.dt_oly = wtw('s1', 'оликук');
  SHAKES.push([EV.dt_fry + 0.2, 0.08, 2]);
  KEYW.push('дырки', 'оликук».');

  function wall(t) {                                                      // дальний план: дельфтская плитка, окно с фронтонами и мельницей, полки, медь
    vgrad(-700, 1500, ['#2a1a12', '#4a2e1e', '#5a3a26']);
    for (let r = 0; r < 12; r++) for (let c = 0; c < 18; c++) { const x = -800 + c * 150, y = 640 + r * 70, q = rng(34500 + r * 30 + c); rect(x, y, 146, 66, { wash: '#eef2f6', washA: 1, w: 1.2, col: '#6a7a8a', line: (r + c) % 2 === 0 });
      if (q() > 0.4) { ell(x + 73, y + 33, 18, 14, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#2a5aa8' }); pencil([[x + 60, y + 33], [x + 86, y + 33]], { w: 2, col: '#2a5aa8', pass2: false }); } }
    push(200, 300, 1); rect(-230, -260, 460, 460, { wash: '#a8c0d8', washA: 1, w: 10, col: '#3a2410', key: 34501 }); ctx.save(); ctx.beginPath(); ctx.rect(-225, -255, 450, 450); ctx.clip();
    vgrad(-260, 200, ['#8ab0d0', '#c8dce8', '#e8e0d0']); for (let i = 0; i < 4; i++) { const hx = -200 + i * 120; poly([[hx, 200], [hx, 0], [hx + 20, 0], [hx + 20, -20], [hx + 40, -20], [hx + 40, -40], [hx + 60, -40], [hx + 60, -20], [hx + 80, -20], [hx + 80, 0], [hx + 100, 0], [hx + 100, 200]], { wash: ['#8a3a2a', '#6a4a3a', '#9a5a3a', '#5a3a2a'][i], washA: 1, w: 1.6, col: '#2a1a10' }); for (let k = 0; k < 2; k++) rect(hx + 20 + k * 40, 40, 20, 30, { wash: '#ffe8b0', washA: 0.8, line: false }); }
    push(160, -60, 1); poly([[-20, 60], [20, 60], [12, -40], [-12, -40]], { wash: '#7a5a3a', washA: 1, w: 1.6 }); for (let i = 0; i < 4; i++) { const a = t * 0.9 + i * 1.571; poly([[0, -40], [Math.cos(a) * 90 - Math.sin(a) * 10, -40 + Math.sin(a) * 90 + Math.cos(a) * 10], [Math.cos(a) * 90 + Math.sin(a) * 10, -40 + Math.sin(a) * 90 - Math.cos(a) * 10]], { wash: '#e8dcc8', washA: 1, w: 1.4, col: '#3a2a1a' }); } pop();
    for (let i = 0; i < 3; i++) pencil([[-180 + i * 30, 200], [-180 + i * 30, -120 - i * 30]], { w: 3, col: '#3a2a1a', pass2: false });
    ctx.restore(); pencil([[0, -255], [0, 195]], { w: 8, col: '#3a2410', pass2: false }); pencil([[-225, -30], [225, -30]], { w: 8, col: '#3a2410', pass2: false }); pop(); shaft(200, 300, 300, 1400, 0.5, 'rgba(210,225,255,1)', 0.08);
    rect(560, 360, 760, 20, { wash: '#6a4020', washA: 1, w: 2, col: '#2a1408' }); for (let i = 0; i < 6; i++) { push(600 + i * 120, 320, 1); if (i % 2) { ell(0, 0, 44, 28, { wash: '#e8c048', washA: 1, w: 2, col: '#7a5a10' }); ell(0, -6, 44, 14, { wash: '#f0d068', washA: 1, w: 1.4 }); } else { poly([[-26, 40], [-30, -20], [-14, -50], [14, -50], [30, -20], [26, 40]], { wash: ['#2a5aa8', '#c86a3a', '#e8e0d0'][i % 3], washA: 1, w: 2, col: '#1a1a2a' }); } pop(); }
    for (let i = 0; i < 4; i++) { push(620 + i * 150, 500, 1, Math.sin(t + i) * 0.03); pencil([[0, -40], [0, 0]], { w: 2, col: '#3a2a1a', pass2: false }); ell(0, 40, 50, 50, { wash: '#c8743a', washA: 1, w: 2.4, col: '#5a2a0a' }); ell(-14, 26, 14, 10, { wash: '#ffc890', washA: 0.6, line: false }); pencil([[50, 40], [110, 40]], { w: 8, col: '#3a2a1a', pass2: false }); pop(); }
  }
  function hearth(t) {                                                    // средний план: очаг, котёл с маслом на цепи, хозяйка с ложкой, девочка с миской, кот на скамье
    push(-150, 1260, 1); rect(-380, -620, 760, 620, { wash: '#7a5a48', washA: 1, w: 4, col: '#2a1a10', key: 34510 }); rect(-300, -480, 600, 480, { wash: '#1a0a04', washA: 1, w: 3 }); rect(-420, -680, 840, 70, { wash: '#5a3a24', washA: 1, w: 3, col: '#1a0a04' });
    for (let i = 0; i < 6; i++) blob([[-180 + i * 70, 0], [-210 + i * 70, -80], [-170 + i * 70, -170 - Math.sin(t * 7 + i) * 40], [-140 + i * 70, -80]], { wash: ['#e8401a', '#f8a020', '#ffd040'][i % 3], washA: 0.9, line: false }); glow(0, -100, 320, 'rgba(255,140,50,1)', 0.5);
    pencil([[0, -480], [0, -300]], { w: 6, col: '#2a2a2a', pass2: false }); fryPot(0, -200, 1.05, t, { n: t > EV.dt_balls ? 5 : 3, key: 34511 }); const pq = rng(34512); if (t > EV.dt_fry) for (let i = 0; i < 6; i++) { const q = ((t - EV.dt_fry) * 1.6 + pq()) % 1; ell(-120 + pq() * 240, -270 - q * 90, 4, 4, { wash: '#fff0b0', washA: 1 - q, line: false }); }
    for (let i = 0; i < 4; i++) { const q = (t * 0.4 + i / 4) % 1; ell(-30 + Math.sin(t + i) * 40, -320 - q * 300, 40 + q * 60, 30 + q * 40, { wash: '#d8d0c8', washA: 0.25 * (1 - q), line: false }); } pop();
    const sp = t > EV.dt_dutch ? Math.max(0, Math.sin((t - EV.dt_dutch) * 4)) : 0; human(260, 1270, 1.35, t, { body: '#2a3a5a', legs: '#2a2a2a', hair: '#e8c890', face: t > EV.dt_balls ? 'grin' : 'smile', armL: 'hold', armR: sp > 0.5 ? 'point' : 'hold', seed: 34515, long: 1, hat: 'hood', hatCol: '#f4f0e8', trim: '#f4f0e8' });
    push(150, 1000 + sp * 30, 1); pencil([[0, 0], [-60, 40]], { w: 6, col: '#8a6a3a', pass2: false }); ell(-70, 44, 20, 10, { wash: '#a8a8a8', washA: 1, w: 1.6 }); if (sp > 0.3) olykoek(-70, 34, 0.12, t, { key: 34516 }); pop();
    human(560, 1300, 0.85, t, { body: '#8a2a2a', legs: '#2a2a2a', hair: '#e8b060', face: 'grin', armL: 'hold', armR: 'hold', seed: 34517, long: 1, hat: 'hood', hatCol: '#f4f0e8' }); ell(560, 1070, 60, 20, { wash: '#c8a070', washA: 1, w: 2, col: '#5a3a1a' }); for (let i = 0; i < 4; i++) olykoek(530 + i * 20, 1060 - (i % 2) * 10, 0.1, t, { key: 34518 + i });
    push(-560, 1320, 1); rect(-160, -60, 320, 40, { wash: '#6a4020', washA: 1, w: 2, col: '#2a1408' }); for (const lx of [-140, 140]) rect(lx - 8, -20, 16, 80, { wash: '#4a2a10', washA: 1, line: false });
    blob([[-60, -60], [-50, -110], [-20, -120], [30, -110], [60, -60]], { wash: '#5a4a3a', washA: 1, w: 2, col: '#1a1a1a' }); ell(-40, -126, 26, 22, { wash: '#5a4a3a', washA: 1, w: 2, col: '#1a1a1a' }); poly([[-58, -140], [-52, -164], [-40, -144]], { wash: '#5a4a3a', washA: 1, w: 1.4 }); poly([[-34, -146], [-20, -164], [-18, -140]], { wash: '#5a4a3a', washA: 1, w: 1.4 });
    pencil(spline([[60, -70], [100, -90 + Math.sin(t * 2) * 20], [130, -130]], false, 8), { w: 8, col: '#5a4a3a', pass2: false }); ell(-48, -128, 4, 3 * (Math.sin(t * 0.7) > 0.9 ? 0.2 : 1), { wash: '#e8d040', washA: 1, line: false }); ell(-32, -128, 4, 3 * (Math.sin(t * 0.7) > 0.9 ? 0.2 : 1), { wash: '#e8d040', washA: 1, line: false }); pop();
  }
  function table(t) {                                                     // главный план: стол с пончиком, у которого «затягивается» дырка, миска теста, мука, ложка
    push(330, 1450, 1); const tb = rect(-330, -30, 660, 50, { wash: '#7a4a24', washA: 1, w: 3, col: '#2a1408', key: 34520 }); shadeG(tb.path, 0, -30, 0, 20, '#2a1408', 0.4); for (const lx of [-300, 300]) rect(lx - 14, 20, 28, 200, { wash: '#4a2a10', washA: 1, line: false });
    const close = t > EV.dt_hole ? sm(clamp((t - EV.dt_hole) / 0.9)) : 0; if (close < 1) donut(-170, -60, 0.6, t, { glaze: null, hole: 1 - close, key: 34521 }); if (close > 0) olykoek(-170, -80, 0.42 * close, t, { key: 34522 });
    if (close > 0 && close < 1) { glow(-170, -70, 80, 'rgba(255,230,180,1)', 0.4 * Math.sin(close * 3.14)); for (let i = 0; i < 6; i++) { const a = i * 1.05; ell(-170 + Math.cos(a) * 70 * close, -70 + Math.sin(a) * 40 * close, 4, 4, { wash: '#ffffff', washA: 1 - close, line: false }); } }
    ell(70, -60, 90, 30, { wash: '#c8b088', washA: 1, w: 2.4, col: '#5a4020' }); ell(70, -66, 76, 20, { wash: PD.raw, washA: 1, w: 1.4, col: PD.rawD }); pencil([[110, -80], [180, -160]], { w: 7, col: '#8a6a3a', pass2: false });
    if (t > EV.dt_balls) { const k = sm(clamp((t - EV.dt_balls) / 0.6)); ell(220, -50, 90, 22, { wash: '#2a5aa8', washA: 1, w: 2, col: '#1a2a5a' }); ell(220, -54, 70, 14, { wash: '#eef2f6', washA: 1, line: false }); for (let i = 0; i < 6; i++) { const row = i < 3 ? 0 : i < 5 ? 1 : 2, xi = i < 3 ? i : i < 5 ? i - 3 : 0; olykoek(180 + xi * 40 + row * 20, -76 - row * 30 - (1 - k) * 60, 0.2 * k, t, { sugar: 1, key: 34523 + i }); } }
    for (let i = 0; i < 12; i++) { const q = rng(34530 + i); ell(-300 + q() * 260, -34 - q() * 6, 3 + q() * 4, 2, { wash: '#fffaf0', washA: 0.8, line: false }); } pop();
  }
  function front(t) {                                                     // передний план: бочонок, мешок муки, глиняный кувшин, связка лука
    push(-180, 1960, 1.4); const b = blob([[-110, 0], [-124, -150], [-110, -300], [110, -300], [124, -150], [110, 0]], { wash: '#7a4a24', washA: 1, w: 3, col: '#2a1408', key: 34540 }); shadeG(b.path, -124, 0, 124, 0, '#2a1408', 0.45); for (const y of [-60, -240]) pencil([[-120, y], [120, y]], { w: 8, col: '#3a3a3a', pass2: false }); pop();
    push(1280, 1960, 1.4); blob([[-120, 0], [-130, -180], [-80, -260], [0, -270], [80, -250], [120, -170], [110, 0]], { wash: '#e8dcc0', washA: 1, w: 3, col: '#6a5a3a', key: 34541 }); pencil([[-80, -250], [0, -230], [80, -250]], { w: 4, col: '#8a6a3a', pass2: false }); for (let i = 0; i < 8; i++) ell(-60 + i * 16, -276 - (i % 3) * 6, 6, 4, { wash: '#ffffff', washA: 0.9, line: false }); pop();
  }
  WORLD.dutch = (t, u, cat) => {
    lay(12, () => { wall(t); haze('#5a3a2a', 0.1); });
    lay(3, () => { hearth(t); });
    lay(1, () => { const fl = rect(-800, 1420, 2700, 700, { wash: '#5a3a24', washA: 1, w: 2, col: '#1a0a04', key: 34550 }); for (let i = 0; i < 12; i++) pencil([[-800, 1440 + i * 50], [1900, 1440 + i * 50]], { w: 2, col: '#3a2210', a: 0.5, pass2: false }); hatch(fl.path, bbOf([[-800, 1420], [1900, 2120]]), { gap: 14, a: 0.12, col: '#2a1408', ang: 0.2, key: 34551, w: 1 });
      lightPool(-150, 1450, 600, 140, 'rgba(255,150,70,1)', 0.4); table(t); cat(); castShadow(780, 1640, 260, 110, 0.5, 0.26); });
    lay(0.65, () => { front(t); motes(16, [-200, 400, 1200, 1300], '#ffc080', t, 34560, { sp: -3, sz: 3, a: 0.35, wob: 10 }); moodDark(380, 1000, 600, 1500, '#0a0402', 0.4); });
  };
  DIR.dutch = {
    outfit: 'dutch', light: { side: -1, rim: '#ffb070' }, grade: ['#ffb070', 0.07],
    act: () => [[S0.dutch, 'talk'], [EV.dt_hole, 'suspicious'], [EV.dt_dutch, 'smug'], [EV.dt_fry, 'awe'], [EV.dt_balls, 'grin'], [EV.dt_oly, 'proud']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: t > EV.dt_hole && t < EV.dt_dutch ? [-0.8, 0.5] : t > EV.dt_fry && t < EV.dt_balls ? [-0.9, -0.1] : [-0.2, 0.1], hand: t > EV.dt_oly ? [140, -330] : [140, -250], handF: [-90, -230], prop: 'ballP', tailUp: t > EV.dt_balls }),
    cam: () => [[S0.dutch, 620, 1080, 0.22], [EV.dt_hole, 600, 1140, 0.23], [EV.dt_fry, 580, 1060, 0.22], [EV.dt_balls, 640, 1120, 0.24], [S1.dutch, 660, 1120, 0.25]],
    hud: t => infoPlate(t, EV.dt_oly - 0.1, S1.dutch - 0.05, { kind: 'num', title: 'OLIEKOEK', big: '«МАСЛЯНЫЙ ПИРОГ»', sub: 'так звали шарик голландцы', y: 560 })
  };
  // переход: розовая глазурь стекает сверху неровными подтёками и уходит вниз, за ней — кухня
  TRANS_IN.dutch = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), top = -300 + e * 2600, F = x => top + Math.sin(x * 0.026) * 110 + Math.sin(x * 0.057) * 50; drawBuf(B, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(-20, 2000); ctx.lineTo(1100, 2000); for (let x = 1100; x >= -20; x -= 30) ctx.lineTo(x, F(x)); ctx.closePath(); ctx.clip(); drawBuf(A, 1, 540, 960); ctx.restore();
      ctx.fillStyle = PD.pink; ctx.strokeStyle = PD.pinkD; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-20, top - 320); ctx.lineTo(1100, top - 320); for (let x = 1100; x >= -20; x -= 30) ctx.lineTo(x, F(x)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 6; i++) ctx.fillRect(120 + i * 160, top - 260, 26, 110); const q = rng(34570); for (let i = 0; i < 30; i++) { ctx.fillStyle = SPR[i % 6]; ctx.fillRect(q() * 1080, top - 300 + q() * 220, 14, 5); } });
  } };
})();
