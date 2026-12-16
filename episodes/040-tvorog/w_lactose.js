/* 040 — `lactose`: «Зачем? Взрослые тогда плохо переваривали молоко — а в твороге лактозы меньше.»
   Ночь внутри длинного дома: очаг — главный свет, ткацкий станок с глиняными грузилами, лежанка со шкурами, старик спит, собака у огня.
   «Зачем?» — Том чешет затылок; «Взрослые» — сосед-охотник пьёт молоко из кружки; «переваривали» — у него в животе (рентген-кружок) бурлят
   пузыри, он хватается за живот; рядом миска сыворотки — в ней плавают сахарные кубики-лактоза; «а в твороге» — Том протягивает комок творога,
   «лактозы меньше» — сосед жуёт и расплывается в улыбке, пузыри стихают. Плашка «было → стало»: МОЛОКО ✗ → ТВОРОГ.
   Переход В сцену: капля сыворотки падает на экран — круг-волна расходится, внутри неё ночь у очага. */
(() => {
  EV.lc_why = wtw('s3', 'Зачем?');
  EV.lc_adult = wtw('s3', 'Взрослые');
  EV.lc_dig = wtw('s3', 'переваривали');
  EV.lc_curd = wtw('s3', 'твороге');
  EV.lc_less = wtw('s3', 'лактозы');
  SHAKES.push([EV.lc_dig + 0.2, 0.12, 4]);
  KEYW.push('лактозы');
  const sick = t => sm(clamp((t - EV.lc_dig) / 0.4)) * (1 - sm(clamp((t - EV.lc_less - 0.3) / 0.6)));
  const give = t => sm(clamp((t - EV.lc_curd + 0.1) / 0.45));

  function interior(t) {                                                  // дальняя стена длинного дома: плетень, балки, горшки, травы, лежанка, станок
    const wl = rect(-800, 200, 2700, 1400, { wash: '#5a3a22', washA: 1, w: 2, col: '#1a0a04', key: 41700 }); shadeG(wl.path, 540, 0, -800, 0, '#1a0a04', 0.6); hatch(wl.path, wl.bb, { gap: 12, a: 0.14, col: '#1a0a04', ang: 0.1, key: 41701 });
    for (let r2 = 0; r2 < 14; r2++) pencil(spline([[-800, 260 + r2 * 90], [0, 250 + r2 * 90 + (r2 % 2) * 12], [800, 262 + r2 * 90], [1900, 252 + r2 * 90]], false, 12), { w: 3, col: '#3a2410', a: 0.45, pass2: false });   // прутья
    for (const px of [-500, 0, 1080, 1560]) { const pp = rect(px - 26, 120, 52, 1500, { wash: '#3a2410', washA: 1, w: 2.4, col: '#0a0402', key: 41710 + px }); shadeG(pp.path, px - 26, 0, px + 26, 0, '#0a0402', 0.5); }
    for (let i = 0; i < 4; i++) { const bm = rect(-800, 140 + i * 70, 2700, 26, { wash: '#4a2e18', washA: 1, w: 2, col: '#0a0402', key: 41720 + i }); shadeG(bm.path, 0, 140 + i * 70, 0, 166 + i * 70, '#0a0402', 0.4); }   // балки
    for (let i = 0; i < 8; i++) { const r = rng(41730 + i), hx = -300 + i * 190, sw = Math.sin(t * 0.8 + i) * 4; pencil([[hx, 400], [hx + sw, 470]], { w: 2, col: '#1a0a04', pass2: false });   // подвешенные горшки и травы
      if (i % 2) { const pt = blob([[hx + sw - 34, 470], [hx + sw - 40, 520], [hx + sw - 20, 550], [hx + sw + 20, 550], [hx + sw + 40, 520], [hx + sw + 34, 470]], { wash: CTV.clay, washA: 1, w: 2, col: CTV.clayD, key: 41740 + i }); shadeG(pt.path, hx - 40, 0, hx + 40, 0, CTV.clayD, 0.5); }
      else for (let k = 0; k < 5; k++) pencil([[hx + sw, 470], [hx + sw - 16 + k * 8, 560 + r() * 30]], { w: 3, col: ['#5a6a2a', '#7a6a3a'][k % 2], pass2: false }); }
    push(-380, 1100, 1); const bd = rect(-300, -60, 560, 160, { wash: '#4a2e18', washA: 1, w: 2.4, col: '#0a0402', key: 41750 }); shadeG(bd.path, 0, -60, 0, 100, '#0a0402', 0.5);   // лежанка со шкурами
    for (let i = 0; i < 4; i++) { const r = rng(41752 + i); const fr = blob([[-280 + i * 130, -60], [-260 + i * 130, -110 - r() * 20], [-160 + i * 130, -120], [-140 + i * 130, -60]], { wash: ['#8a6a4a', '#5a4030', '#a8885a', '#6a5040'][i], washA: 1, w: 1.8, col: '#1a0a04', key: 41756 + i }); hatch(fr.path, fr.bb, { gap: 5, a: 0.3, col: '#2a1a0a', ang: 1.2, key: 41760 + i }); }
    human(-200, 20, 0.6, t, { body: '#6a5a4a', legs: '#3a2a1a', hair: '#c8c8c8', face: 'calm', armL: 'down', armR: 'down', seed: 41764, beard: true }); pop();
    push(980, 900, 1); for (const sx of [-140, 140]) pencil([[sx, -380], [sx * 1.1, 420]], { w: 12, col: '#5a3a1a', pass2: false }); pencil([[-160, -360], [160, -360]], { w: 12, col: '#5a3a1a', pass2: false });   // ткацкий станок с грузилами
    for (let i = 0; i < 16; i++) { const wx = -120 + i * 16, sw = Math.sin(t * 1.2 + i * 0.3) * 3; pencil([[wx, -360], [wx + sw, 260]], { w: 1.6, col: '#e8d8b0', a: 0.8, pass2: false }); if (i % 2 === 0) ell(wx + 8 + sw, 290, 16, 22, { wash: CTV.clay, washA: 1, w: 1.6, col: CTV.clayD }); }
    for (let k = 0; k < 10; k++) pencil([[-124, -340 + k * 18], [124, -340 + k * 18]], { w: 3, col: ['#a8542a', '#e8c070', '#5a7a3a'][k % 3], pass2: false }); pop();   // соткано
  }
  function folk(t) {                                                      // ткачиха у станка оборачивается, ребёнок играет с щенком
    human(820, 1380, 0.78, t, { body: '#8a5a3a', legs: '#4a2a1a', hair: '#5a2a0a', face: t > EV.lc_dig && t < EV.lc_less ? 'shock' : 'smile', armL: 'up', armR: 'hold', seed: 41770, flip: -1 });
    human(-60, 1390, 0.52, t, { body: '#a8844a', legs: '#5a3a1a', hair: '#8a5a2a', face: 'grin', armL: 'point', armR: 'down', seed: 41772 });
    push(60 + Math.sin(t * 2) * 14, 1380, 0.5); const dg = blob([[-80, -20], [-60, -70], [40, -74], [70, -40], [60, 0], [-70, 0]], { wash: '#8a6a4a', washA: 1, w: 2, col: '#2a1a0a', key: 41774 }); void dg;
    blob([[50, -70], [100, -96], [120, -60], [90, -40]], { wash: '#8a6a4a', washA: 1, w: 1.8, col: '#2a1a0a' }); ell(106, -76, 4, 4, { wash: '#0a0a0a', washA: 1, line: false }); pencil(spline([[-80, -40], [-110, -70 + Math.sin(t * 9) * 16], [-120, -90]], false, 8), { w: 6, col: '#8a6a4a', pass2: false }); pop();
  }
  function hearth(t) {                                                    // очаг: каменное кольцо, огонь, горшок на треноге, угли, искры — главный свет
    const fl = 0.85 + 0.15 * Math.sin(t * 11) + 0.05 * Math.sin(t * 23);
    push(540, 1470, 1); ell(0, 0, 240, 60, { wash: '#2a1a10', washA: 1, w: 2, col: '#0a0402' });
    for (let i = 0; i < 14; i++) { const an = i / 14 * 6.283, r = rng(41780 + i); const st = ell(Math.cos(an) * 220, Math.sin(an) * 52, 34 + r() * 10, 22 + r() * 6, { wash: ['#7a7468', '#8a8478', '#6a645a'][i % 3], washA: 1, w: 1.8, col: '#1a1814', key: 41782 + i }); shadeG(st.path, 0, -30, 0, 30, '#1a1814', 0.4); }
    for (let i = 0; i < 10; i++) { const r = rng(41800 + i); ell(-140 + r() * 280, -10 + r() * 30, 14, 8, { wash: Math.sin(t * 5 + i) > 0 ? '#ff6a20' : '#c83a10', washA: 1, line: false }); }   // угли
    for (let i = 0; i < 4; i++) pencil([[-110 + i * 70, 10], [-40 + i * 40, -40]], { w: 16, col: '#3a2410', pass2: false });   // поленья
    for (let i = 0; i < 7; i++) { const ph = (t * 2.2 + i / 7) % 1, fx = -90 + i * 30, fh = (130 + (i % 3) * 40) * fl; poly([[fx - 26, 0], [fx + Math.sin(t * 9 + i) * 14, -fh * (1 - ph * 0.3)], [fx + 26, 0]], { wash: i % 2 ? '#ffb030' : '#ff6a1a', washA: 0.95, line: false }); }
    for (let i = 0; i < 4; i++) poly([[-50 + i * 32, 0], [-36 + i * 32 + Math.sin(t * 12 + i) * 8, -80 * fl], [-22 + i * 32, 0]], { wash: '#fff0a0', washA: 0.9, line: false });
    glow(0, -60, 340, 'rgba(255,150,60,1)', 0.5 * fl);
    for (const [ax, bx2] of [[-170, -20], [170, 20], [0, 0]]) pencil([[ax, 40], [bx2, -280]], { w: 7, col: '#2a1608', pass2: false });   // тренога
    pencil([[0, -280], [0, -220]], { w: 3, col: '#1a0a04', pass2: false }); const pot = blob([[-80, -220], [-90, -150], [-60, -110], [60, -110], [90, -150], [80, -220]], { wash: CTV.clay, washA: 1, w: 2.4, col: CTV.clayD, key: 41810 }); shadeG(pot.path, -90, 0, 90, 0, '#2a0a02', 0.55);
    for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; ell(Math.sin(t + i) * 20, -240 - ph * 220, 30 + ph * 40, 20 + ph * 30, { wash: '#d8c8b8', washA: 0.25 * (1 - ph), line: false }); }   // пар
    for (let i = 0; i < 12; i++) { const r = rng(41820 + i), ph = (t * 0.7 + r()) % 1; ell(-60 + r() * 120 + Math.sin(t * 3 + i) * 30, -100 - ph * 600, 3, 3, { wash: '#ffd060', washA: 1 - ph, line: false }); }   // искры
    pop();
  }
  function neighbour(t) {                                                 // сосед-охотник: пьёт молоко → живот бурлит (рентген-кружок) → жуёт творог и улыбается
    const k = sick(t), drink = t > EV.lc_adult - 0.1 && t < EV.lc_dig + 0.2, eat = t > EV.lc_less - 0.1, bx = 380, by = 1600, S = 1.05;
    human(bx, by, S, t, { body: '#7a5a3a', legs: '#4a3020', hair: '#2a1a0a', beard: true, face: eat ? 'grin' : k > 0.3 ? 'angry' : 'calm', armL: k > 0.3 && !eat ? 'hold' : 'down', armR: drink ? 'up' : eat ? 'up' : 'hold', seed: 41830, trim: '#c8a040', belt: '#3a2410' });
    if (drink) { push(bx + 82 * S, by - 320 * S, 1, -0.5); const cp = blob([[-26, 0], [-30, -50], [30, -50], [26, 0]], { wash: CTV.clay, washA: 1, w: 2, col: CTV.clayD, key: 41832 }); void cp; ell(0, -50, 28, 7, { wash: CTV.milk, washA: 1, line: false }); pop(); }
    if (eat) { const ch = Math.abs(Math.sin(t * 10)); curdPile(bx + 82 * S, by - 316 * S, 44, 30 * (1 - clamp((t - EV.lc_less) / 1.2) * 0.6), t, { key: 41834, n: 4 }); void ch; }
    if (k > 0.02) { const cx = bx + 4, cy = by - 170 * S, R = 64 * popK(t, EV.lc_dig, 0.4) * (0.4 + 0.6 * k);   // рентген живота: пузыри, кубики лактозы
      ctx.save(); const C = new Path2D(); C.ellipse(cx, cy, R, R, 0, 0, 6.283); ctx.save(); ctx.clip(C); ctx.fillStyle = '#1a3a2a'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      pencil(spline([[cx - R, cy - 10], [cx - 20, cy + 20], [cx + 10, cy - 20], [cx + R, cy + 10]], false, 12), { w: 20, col: '#e8a8a0', a: 0.8, pass2: false });
      for (let i = 0; i < 10; i++) { const r = rng(41840 + i), ph = (t * 1.6 + r()) % 1; ell(cx - R * 0.6 + r() * R * 1.2, cy + R * 0.6 - ph * R * 1.3, 6 + r() * 8, 6 + r() * 8, { wash: '#a8f0a0', washA: 0.8 * (1 - ph), w: 1.2, col: '#ffffff' }); }
      for (let i = 0; i < 4; i++) { const r = rng(41860 + i); rect(cx - R * 0.5 + r() * R, cy - R * 0.2 + r() * R * 0.5, 12, 12, { wash: '#ffffff', washA: 0.9, w: 1, col: '#8a8a8a', rot: r() }); }
      ctx.restore(); ell(cx, cy, R, R, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#a8f0a0', a: 0.9 }); ctx.restore();
      for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; pencil(spline([[cx + R + 6 + ph * 20, cy - 10 - i * 14], [cx + R + 16 + ph * 30, cy - 18 - i * 14], [cx + R + 26 + ph * 40, cy - 10 - i * 14]], false, 6), { w: 3, col: '#a8f0a0', a: (1 - ph) * k, pass2: false }); } }   // волны «урчания»
  }
  function wheyLactose(t) {                                              // миска сыворотки на полу: в ней плавают сахарные кубики — лактоза ушла сюда
    const x = 545, y = 1560, on = clamp((t - EV.lc_curd) / 0.4);
    wheyBowl(x, y, 0.95, t, { key: 41870, bowl: '#7a4a28' });
    for (let i = 0; i < 9; i++) { const r = rng(41880 + i), bob = Math.sin(t * 3 + i) * 3; rect(x - 84 + r() * 156, y - 60 + bob - r() * 6, 14, 14, { wash: '#ffffff', washA: 0.5 + 0.5 * on, w: 1.2, col: '#8a9aa8', rot: r() * 0.8 }); }
    if (on > 0) for (let i = 0; i < 4; i++) { const r = rng(41890 + i), ph = (t * 1.5 + r()) % 1; poly([[x - 60 + i * 40, y - 96 - ph * 30], [x - 56 + i * 40, y - 88 - ph * 30], [x - 48 + i * 40, y - 86 - ph * 30], [x - 56 + i * 40, y - 82 - ph * 30], [x - 60 + i * 40, y - 74 - ph * 30], [x - 64 + i * 40, y - 82 - ph * 30], [x - 72 + i * 40, y - 86 - ph * 30], [x - 64 + i * 40, y - 88 - ph * 30]], { wash: '#ffffff', washA: on * (1 - ph), line: false }); }
  }
  function front(t) {                                                     // передний план: груда шкур, вязанка хвороста, дым по полу
    push(-80, 2010, 1.4, 0.04); for (let i = 0; i < 3; i++) { const fr = blob([[-200 + i * 60, 0], [-180 + i * 60, -120 + i * 20], [40 + i * 60, -140 + i * 16], [120 + i * 60, 0]], { wash: ['#6a5040', '#8a6a4a', '#4a3a2a'][i], washA: 1, w: 2.4, col: '#0a0402', key: 41900 + i }); hatch(fr.path, fr.bb, { gap: 6, a: 0.35, col: '#1a0a04', ang: 1.1, key: 41904 + i }); } pop();
    push(1120, 2010, 1.3, -0.08); for (let i = 0; i < 7; i++) { const lg = rect(-180, -30 - i * 26, 360, 26, { wash: ['#6a4424', '#5a3a1a'][i % 2], washA: 1, w: 2, col: '#1a0a04', key: 41910 + i }); void lg; ell(180, -17 - i * 26, 12, 13, { wash: '#c8a070', washA: 1, w: 1.4, col: '#3a2410' }); } pencil([[-40, -200], [-40, 10]], { w: 5, col: '#8a6a3a', pass2: false }); pop();
    for (let i = 0; i < 4; i++) { const r = rng(41920 + i), ph = (t * 0.15 + r()) % 1; ell(-200 + ph * 1500, 1880 - r() * 60, 300, 50, { wash: '#a89080', washA: 0.08, line: false }); }
  }
  WORLD.lactose = (t, u, cat) => {
    lay(16, () => { interior(t); haze('#3a2010', 0.12); });
    lay(5, () => { folk(t); });
    lay(2.4, () => { hearth(t); motes(26, [100, 600, 1000, 1500], '#ffc060', t, 41930, { sp: 4, sz: 2.4, a: 0.5, wob: 16 }); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#3a2614', washA: 1, w: 2, col: '#0a0402', key: 41940 }); hatch(fl.path, fl.bb, { gap: 10, a: 0.22, col: '#1a0a04', ang: 1.4, key: 41941 });
      lightPool(560, 1620, 640, 160, 'rgba(255,160,70,1)', 0.38); neighbour(t); wheyLactose(t); cat(); castShadow(780, 1660, 260, 180, -0.5, 0.3); });
    lay(0.7, () => { front(t); moodDark(540, 1250, 520, 1300, '#0a0402', 0.5); });
  };
  DIR.lactose = {
    outfit: 'neoT', light: { side: -1, rim: '#ffa060' }, grade: ['#ff7a30', 0.08],
    act: () => [[S0.lactose, 'suspicious'], [EV.lc_adult, 'talk'], [EV.lc_dig, 'annoyed'], [EV.lc_curd, 'smug'], [EV.lc_less, 'grin']],
    pose: (t, u, b) => { const why = t < EV.lc_adult, g = give(t);
      return Object.assign(b, { x: 770, y: 1650, s: 1.15, flip: true, look: why ? [0, -0.3] : g > 0.3 ? [-0.9, 0.2] : [-0.8, 0],
        hand: why ? [60, -330] : g > 0 ? [lerp(110, 170, g), lerp(-240, -300, g)] : [100, -220], handF: why ? [-110, -230] : [-96, -210],
        prop: g > 0 && t < EV.lc_less - 0.05 ? 'curdP' : null, tilt: why ? -0.05 : 0, squint: why }); },
    hud: t => { infoPlate(t, EV.lc_curd - 0.05, S1.lactose - 0.15, { kind: 'swap', title: 'ВЗРОСЛЫМ НЕОЛИТА', a: 'МОЛОКО', b: 'ТВОРОГ', ia: (s, tt) => INGR_C40.milk(s, tt), ib: (s, tt) => INGR_C40.curd(s, tt), tb: EV.lc_less, y: 520 }); },
    cam: () => [[S0.lactose, 560, 1180, 0.26], [EV.lc_dig, 520, 1220, 0.32], [S1.lactose, 540, 1200, 0.34]]
  };
  TRANS_IN.lactose = { a: 0.05, b: 0.6, runA: 1, fx(k, t, A, B) {      // капля сыворотки падает на кадр — круговая волна, внутри неё ночь у очага
    drawBuf(A, 1, 540, 960); const fall = clamp(k / 0.3), dy = lerp(-200, 900, fall * fall), R = Math.pow(clamp((k - 0.28) / 0.72), 1.3) * 1500;
    if (k < 0.32) scr(() => { const g = ctx.createRadialGradient(510, dy - 40, 6, 540, dy, 160); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.5, 'rgba(191,224,228,0.9)'); g.addColorStop(1, 'rgba(74,138,154,0.85)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(540, dy - 220); ctx.quadraticCurveTo(680, dy, 540, dy + 120); ctx.quadraticCurveTo(400, dy, 540, dy - 220); ctx.fill(); });
    if (R > 0) { const C = new Path2D(); C.ellipse(540, 900, R, R * 0.96, 0, 0, 6.283); inPath(C, () => drawBuf(B, 1.12 - 0.12 * k, 540, 960));
      scr(() => { for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(191,224,228,' + (0.7 - i * 0.2) * (1 - k) + ')'; ctx.lineWidth = 16 - i * 4; ctx.beginPath(); ctx.ellipse(540, 900, R + i * 40, (R + i * 40) * 0.96, 0, 0, 6.283); ctx.stroke(); } }); } } };
})();
