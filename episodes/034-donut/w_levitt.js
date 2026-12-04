/* 034 — `levitt`: «А в 1920-м Левитт собрал автомат — пончики пошли конвейером.»
   Нью-Йорк, 1920: пекарня изнутри. За огромной витриной — улица: кирпичные дома, эстакада надземки, по ней проходит поезд, газовые фонари;
   к стеклу прилипла толпа (шляпы, кепки, ребёнок на плечах). Внутри — плиточный пол, полки с жестяными банками, весы, мешки муки,
   медная люстра. В центре — автомат Левитта: бункер роняет кольца теста в масло, переворачиватель, лоток. Левитт в жилете и нарукавниках
   крутит ручку; рядом корзина, в которую сыплются пончики. По словам: «1920-м» — по эстакаде грохочет поезд; «Левитт» — он кланяется;
   «собрал» — затягивает гаечным ключом болт; «автомат» — машина оживает (разгон); «пончики» — корзина наполняется, толпа ахает;
   «конвейером» — лента пончиков по переднему плану, кепки летят вверх. Свет — тёплая люстра + дневной свет из витрины.
   Переход В сцену: конвейерная лента — старый кадр уезжает влево на ленте, новый въезжает справа, внизу крутятся валы. */
(() => {
  EV.le_year = wtw('s6', '1920');
  EV.le_name = wtw('s6', 'Левитт');
  EV.le_build = wtw('s6', 'собрал');
  EV.le_auto = wtw('s6', 'автомат');
  EV.le_dn = wtw('s6', 'пончики');
  EV.le_conv = wtw('s6', 'конвейером.');
  SHAKES.push([EV.le_year + 0.1, 0.4, 3], [EV.le_auto + 0.05, 0.15, 4]);
  KEYW.push('автомат', 'конвейером.');
  const mt = t => { const d = Math.max(0, t - EV.le_auto); return 10 + (d < 0.6 ? d * d / 1.2 : d - 0.3); };   // время машины: стоит, потом плавный разгон
  const runK = t => clamp((t - EV.le_auto) / 0.6);

  function street(t) {                                                    // дальний план: улица 1920 за стеклом
    vgrad(-700, 1300, ['#9ab0c0', '#c8d0c8', '#e0d8c0']);
    for (let i = 0; i < 6; i++) { const bx = -700 + i * 420, h = 700 + (i % 3) * 160; const b = rect(bx, 1100 - h, 380, h, { wash: ['#9a5a40', '#8a4a34', '#a86a4a'][i % 3], washA: 1, w: 3, col: '#3a1a10', key: 34600 + i }); hatch(b.path, bbOf([[bx, 1100 - h], [bx + 380, 1100]]), { gap: 14, a: 0.15, col: '#3a1a10', ang: 0, key: 34610 + i, w: 1 });
      for (let r = 0; r < Math.floor(h / 150); r++) for (let c = 0; c < 3; c++) rect(bx + 40 + c * 115, 1100 - h + 50 + r * 150, 70, 96, { wash: (r + c + i) % 4 ? '#3a4a5a' : '#f8e0a0', washA: 0.9, w: 2, col: '#2a1a10' });
      rect(bx - 10, 1100 - h - 20, 400, 24, { wash: '#6a3a28', washA: 1, w: 2 }); }
    const ey = 520; rect(-900, ey, 3000, 60, { wash: '#3a3a3e', washA: 1, w: 3, col: '#0a0a0e', key: 34620 }); for (let i = 0; i < 14; i++) { const px = -880 + i * 220; pencil([[px, ey + 60], [px, 1100]], { w: 14, col: '#2a2a2e', pass2: false }); pencil([[px, ey + 60], [px + 110, ey + 200], [px + 220, ey + 60]], { w: 4, col: '#2a2a2e', pass2: false }); }
    const tx = -1500 + (t - EV.le_year + 0.3) * 1600; if (tx > -1500 && tx < 2400) { for (let c = 0; c < 3; c++) { const cx = tx + c * 430; rect(cx, ey - 160, 410, 160, { wash: '#2a5a3a', washA: 1, w: 3, col: '#0a1a10', key: 34630 + c }); for (let w = 0; w < 5; w++) rect(cx + 20 + w * 78, ey - 130, 56, 60, { wash: '#f8e8b0', washA: 0.85, w: 1.6 }); } for (let k = 0; k < 4; k++) { const q = (t * 2 + k / 4) % 1; ell(tx - 60 - q * 200, ey - 200 - q * 120, 50 + q * 60, 30 + q * 40, { wash: '#e8e8e8', washA: 0.4 * (1 - q), line: false }); } }
    for (let i = 0; i < 4; i++) { const lx = -400 + i * 600; pencil([[lx, 1100], [lx, 760]], { w: 8, col: '#1a1a1a', pass2: false }); rect(lx - 20, 720, 40, 46, { wash: '#f8f0c8', washA: 0.8, w: 2, col: '#1a1a1a' }); }
    rect(-900, 1100, 3000, 300, { wash: '#8a8a84', washA: 1, w: 2, col: '#3a3a34' }); rays(1400, -200, 2.3, 0.4, 1600, '#fff8e0', 0.14, 6, t);
  }
  function crowd(t) {                                                     // толпа прилипла к стеклу
    const cheer = t > EV.le_dn, toss = t > EV.le_conv;
    for (let i = 0; i < 8; i++) { const r = rng(34640 + i), x = -260 + i * 170 + r() * 40, s = 1.05 + r() * 0.15;
      human(x, 1460, s, t, { body: ['#3a3a4a', '#5a4a3a', '#2a3a2a', '#6a5a4a'][i % 4], legs: '#2a2a2a', hair: ['#2a1a10', '#8a5a2a', '#1a1a1a'][i % 3], face: cheer ? (i % 3 ? 'grin' : 'shock') : (t > EV.le_auto ? 'shock' : 'calm'), armL: cheer && i % 2 ? 'up' : 'down', armR: toss && i % 2 === 0 ? 'wave' : (cheer ? 'point' : 'down'), seed: 34650 + i, hat: i % 3 === 0 ? 'cap' : (i % 3 === 1 ? 'merchant' : null), hatCol: ['#3a3a3a', '#5a4a30', '#2a2a3a'][i % 3], flip: i % 2 ? -1 : 1, long: i === 5 ? 1 : 0, beard: i === 2 ? 1 : 0 });
      if (toss && i % 2 === 0) { const q = clamp((t - EV.le_conv - i * 0.04) / 0.8); push(x + 10, 1460 - 300 * s - Math.sin(q * 3.14) * 160, 1, q * 6); ell(0, 0, 40, 14, { wash: '#3a3a3a', washA: 1, w: 2, col: '#0a0a0a' }); pop(); } }
    for (let k = 0; k < 6; k++) ell(-200 + k * 260, 1080, 46, 22, { wash: '#ffffff', washA: 0.12, line: false });
  }
  function shop(t) {                                                      // витрина изнутри: рама, золотая надпись, полки, люстра
    rect(-760, 120, 360, 1300, { wash: '#5a3a24', washA: 1, w: 3, col: '#1a0a04', key: 34660 }); rect(1640, 120, 360, 1300, { wash: '#5a3a24', washA: 1, w: 3, col: '#1a0a04', key: 34661 });
    rect(-420, 120, 2080, 70, { wash: '#6a4a2a', washA: 1, w: 3, col: '#1a0a04' }); for (const x of [200, 1000]) rect(x, 190, 30, 1230, { wash: '#6a4a2a', washA: 1, w: 2, col: '#1a0a04' });
    push(780, 470, 1); txt('DOUGHNUTS', 0, 0, 54, { font: 'Osw', col: '#d8a830' }); hudBox('надпись DOUGHNUTS на витрине', -175, -40, 175, 40); pop();
    for (let i = 0; i < 4; i++) pencil([[-400 + i * 560, 260], [-140 + i * 560, 1300]], { w: 30, col: '#ffffff', a: 0.06, pass2: false });
    for (let r = 0; r < 4; r++) { rect(-750, 300 + r * 240, 340, 16, { wash: '#4a2a14', washA: 1, w: 2 }); for (let c = 0; c < 4; c++) { const cx = -730 + c * 82; rect(cx, 236 + r * 240, 60, 64, { wash: ['#c84030', '#3a6a9a', '#d8b040', '#4a8a4a'][(r + c) % 4], washA: 1, w: 2, col: '#2a1408' }); rect(cx + 10, 256 + r * 240, 40, 20, { wash: '#f8f0d8', washA: 0.9, line: false }); } }
    for (let i = 0; i < 3; i++) { push(1700 + i * 90, 1320, 1); blob([[-50, 0], [-56, -110], [-30, -140], [30, -140], [56, -110], [50, 0]], { wash: '#e8dcc0', washA: 1, w: 2, col: '#6a5a3a' }); txt('FLOUR', 0, -60, 20, { font: 'Osw', col: '#6a5a3a' }); pop(); }
    push(620, 60, 1, Math.sin(t * 0.8) * 0.03); pencil([[0, -200], [0, 120]], { w: 4, col: '#4a3010', pass2: false }); for (let k = -2; k <= 2; k++) { pencil([[0, 120], [k * 70, 170]], { w: 3, col: '#a87830', pass2: false }); ell(k * 70, 190, 16, 22, { wash: '#fff0b0', washA: 0.95, w: 1.6, col: '#a87830' }); } glow(0, 190, 260, 'rgba(255,215,140,1)', 0.45); pop();
  }
  function machine(t) {                                                   // главный план: автомат, Левитт, корзина
    const k = runK(t), mtt = mt(t);
    human(250, 1330, 1.15, t, { body: '#e8e0d0', legs: '#3a3a44', hair: '#2a1a10', face: t > EV.le_name && t < EV.le_build ? 'smile' : (t > EV.le_dn ? 'grin' : 'calm'), armL: t > EV.le_build && t < EV.le_auto ? 'hold' : 'down', armR: t > EV.le_auto ? 'swing' : (t > EV.le_name && t < EV.le_build ? 'wave' : 'hold'), seed: 34670, hat: 'cap', hatCol: '#f4f0e8', belt: 1, trim: '#3a3a44' });
    if (t > EV.le_build && t < EV.le_auto + 0.2) { push(360, 1080, 1, Math.sin((t - EV.le_build) * 14) * 0.5); rect(-6, -60, 12, 80, { wash: '#8a9098', washA: 1, w: 2 }); ell(0, -64, 16, 10, { wash: '#8a9098', washA: 1, w: 2 }); pop(); for (let i = 0; i < 3; i++) { const q = ((t - EV.le_build) * 3 + i / 3) % 1; ell(360 + Math.cos(i * 2) * q * 50, 1020 - q * 40, 4, 4, { wash: '#fff0a0', washA: 1 - q, line: false }); } }
    lightPool(420, 1400, 420, 90, 'rgba(255,200,120,1)', 0.35);
    levittMachine(400, 1400, 0.78, mtt, { run: 1, key: 34680 });
    if (k > 0) for (let i = 0; i < 3; i++) { const q = ((t * 0.9) + i / 3) % 1; ell(250 + i * 140, 1050 - q * 240, 40 + q * 40, 26 + q * 26, { wash: '#f4ece0', washA: 0.3 * k * (1 - q), line: false }); }
    push(800, 1440, 1); const bk = blob([[-110, -70], [110, -70], [90, 40], [-90, 40]], { wash: '#b08a50', washA: 1, w: 3, col: '#4a3010', key: 34690 }); hatch(bk.path, bbOf([[-110, -70], [110, 40]]), { gap: 10, a: 0.35, col: '#4a3010', ang: 0.7, key: 34691, w: 1.4 });
    const nfill = Math.floor(clamp((t - EV.le_dn + 0.3) / 1.4) * 9); for (let i = 0; i < nfill; i++) { push(-70 + (i % 4) * 46 + (Math.floor(i / 4) % 2) * 20, -76 - Math.floor(i / 4) * 22, 0.24, i * 0.7); donut(0, 0, 1, t, { glaze: i % 3 ? null : '#fff4e8', glazeD: '#c8b8a0', spr: 0, key: 34692 + i }); pop(); } pop();
  }
  function belt(t) {                                                      // передний план: конвейер с пончиками на «конвейером»
    const k = sm(clamp((t - EV.le_conv + 0.25) / 0.5));
    const y = 2000 - k * 140; const b = rect(-700, y, 2600, 60, { wash: '#4a4a50', washA: 1, w: 3, col: '#0a0a0e', key: 34700 }); shadeG(b.path, 0, y, 0, y + 60, '#0a0a0e', 0.4);
    for (let i = 0; i < 14; i++) { const rx = -680 + i * 190; ell(rx, y + 30, 26, 26, { wash: '#7a7a80', washA: 1, w: 2, col: '#1a1a1e' }); const a = t * 6 + i; pencil([[rx, y + 30], [rx + Math.cos(a) * 22, y + 30 + Math.sin(a) * 22]], { w: 3, col: '#2a2a2e', pass2: false }); }
    if (k > 0) for (let i = 0; i < 12; i++) { const x = -700 + ((i * 230 + (t - EV.le_conv) * 420) % 2700); push(x, y - 22, 0.34); donut(0, 0, 1, t, { glaze: i % 2 ? '#fff4e8' : null, glazeD: '#c8b8a0', spr: 0, key: 34710 + i }); pop(); }
  }
  WORLD.levitt = (t, u, cat) => {
    lay(12, () => { street(t); haze('#c8c0b0', 0.1); });
    lay(4.2, () => { crowd(t); });
    lay(2.6, () => { shop(t); });
    lay(1, () => { const f = rect(-800, 1400, 2800, 720, { wash: '#d8d0c0', washA: 1, w: 2, col: '#3a3a30', key: 34720 }); for (let r = 0; r < 8; r++) for (let c = 0; c < 22; c++) if ((r + c) % 2) rect(-800 + c * 128, 1400 + r * 90, 128, 90, { wash: '#2a2a2a', washA: 0.7, line: false }); shadeG(f.path, 0, 1400, 0, 2100, '#000000', 0.2);
      machine(t); cat(); castShadow(780, 1640, 250, 100, 0.45, 0.24); });
    lay(0.62, () => { belt(t); motes(16, [0, 300, 1100, 1400], '#fff4d0', t, 34730, { sp: -3, sz: 3, a: 0.35, wob: 10 }); moodDark(560, 1100, 700, 1500, '#0a0604', 0.25); });
  };
  DIR.levitt = {
    outfit: 'chefB', light: { side: -1, rim: '#ffe0a0' }, grade: ['#e8d0a0', 0.06],
    act: () => [[S0.levitt, 'talk'], [EV.le_year, 'smug'], [EV.le_auto, 'awe'], [EV.le_dn, 'laugh'], [EV.le_conv, 'proud']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: t > EV.le_auto && t < EV.le_conv ? [-0.9, 0.2] : [-0.2, 0.1], hand: t > EV.le_dn ? [140 + Math.sin(t * 8) * 10, -320] : [140, -250], handF: [-90, -230], prop: 'sugarP', tailUp: t > EV.le_dn }),
    cam: () => [[S0.levitt, 640, 1080, 0.22], [EV.le_auto, 610, 1120, 0.235], [EV.le_conv, 640, 1110, 0.23], [S1.levitt, 650, 1110, 0.235]],
    hud: t => infoPlate(t, EV.le_build, S1.levitt - 0.05, { kind: 'swap', title: 'ПОНЧИКИ ДЕЛАЮТ', a: 'РУКАМИ', b: 'АВТОМАТ', ia: (s, tt) => INGR_C34.dough(s, tt), ib: (s, tt) => INGR_C34.gear(s, tt), tb: EV.le_auto, y: 560 })
  };
  // переход: конвейерная лента — старый кадр уезжает влево, новый въезжает справа; внизу крутятся валы
  TRANS_IN.levitt = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), sh = e * 1080;
    drawBuf(A, 1, 540 - sh, 960); drawBuf(B, 1, 1620 - sh, 960);
    scr(() => { ctx.fillStyle = 'rgba(20,20,24,0.9)'; ctx.fillRect(1080 - sh - 10, 0, 20, 1920);
      ctx.fillStyle = 'rgba(50,50,56,0.95)'; ctx.fillRect(0, 1840, 1080, 80); ctx.strokeStyle = '#9aa0a8'; ctx.lineWidth = 4;
      for (let i = 0; i < 9; i++) { const x = ((i * 140 - sh * 1.2) % 1260 + 1260) % 1260 - 90; ctx.beginPath(); ctx.arc(x, 1880, 30, 0, 6.283); ctx.stroke(); const a = -sh / 30; ctx.beginPath(); ctx.moveTo(x, 1880); ctx.lineTo(x + Math.cos(a) * 26, 1880 + Math.sin(a) * 26); ctx.stroke(); } });
  } };
})();
