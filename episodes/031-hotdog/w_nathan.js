/* 031 — `nathan` (ТОМ-МАЛЫШ): «1916-й: его работник Натан продаёт хот-дог за пять центов — вдвое дешевле!»
   Том-малыш (повар, chefB) внутри гигантского хот-дога: идёт по сосиске-хребту между стенами булки, перешагивает реку горчицы-зигзаг, по
   краям — валуны лука; над краем булки виден Кони-Айленд 1916 (вывеска NATHAN'S, толпа). В сосиску воткнуты флажки-зубочистки с ценами.
   По словам: «1916-й» — флажок с годом; «работник» — флажок FELTMAN 10¢ слева; «Натан» — флажок NATHAN'S справа, вывеска загорается;
   «пять центов» — с неба падают огромные монеты 5¢, отскакивают, Том ловит одну (с него ростом); «вдвое дешевле» — гигантский нож режет
   флажок 10¢ пополам → 5¢, Том съезжает по сосиске, как с горки. Главный свет — греющая лампа сверху (тёплый конус), второй — небо в просвете.
   Переход В сцену: кадр сворачивается в трубку-сосиску (сжимается по вертикали в полосу) и разворачивается внутри булки. */
(() => {
  EV.nt_year = wtw('s5', '1916-й:');
  EV.nt_work = wtw('s5', 'работник');
  EV.nt_nat = wtw('s5', 'Натан');
  EV.nt_five = wtw('s5', 'пять');
  EV.nt_cent = wtw('s5', 'центов');
  EV.nt_half = wtw('s5', 'вдвое');
  EV.nt_cheap = wtw('s5', 'дешевле!');
  SHAKES.push([EV.nt_five + 0.25, 0.12, 4], [EV.nt_half + 0.1, 0.15, 5]);
  KEYW.push('пять', 'вдвое');
  const SY = 1250;                                                        // верх сосиски-хребта

  function beyond(t) {                                                    // за краем булки: Кони-Айленд 1916, вывеска NATHAN'S, толпа, флажки, небо
    vgrad(-700, 700, ['#7ab0e0', '#b8d8ee', '#f4ecd0']); for (let i = 0; i < 3; i++) { const x = ((i * 700 + t * 14) % 2400) - 600; blob([[x, -480], [x + 200, -520], [x + 380, -500], [x + 440, -470], [x + 80, -460]], { wash: '#ffffff', washA: 0.8, line: false }); }
    push(700, 200, 1); const st = rect(-320, -260, 640, 260, { wash: '#f4ecd8', washA: 1, w: 3, col: '#5a3a1a', key: 31701 }); rect(-340, -330, 680, 80, { wash: '#2a6a3a', washA: 1, w: 3 }); const on = t > EV.nt_nat; txt("NATHAN'S", 0, -270, 62, { font: 'Osw', col: on ? '#f8e070' : '#c8c0a0' }); if (on) glow(0, -290, 300, 'rgba(255,230,120,1)', 0.25);
      for (let i = 0; i < 6; i++) rect(-300 + i * 100, -230, 90, 150, { wash: '#ffd890', washA: 0.9, w: 1.4 }); txt('5¢', 220, -40, 50, { font: 'Osw', col: '#c8201a' }); pop();
    const r = rng(31702); for (let i = 0; i < 26; i++) { const x = -400 + i * 80 + r() * 30, y = 260 + (i % 3) * 20, b = Math.abs(Math.sin(t * 4 + i)) * (t > EV.nt_five ? 10 : 2); ell(x, y - 40 - b, 14, 16, { wash: '#e8c8a0', washA: 1, w: 1 }); rect(x - 16, y - 26 - b, 32, 50, { wash: ['#3a3a5a', '#8a3a2a', '#4a6a3a', '#e8e0d0'][i % 4], washA: 1, w: 1 }); rect(x - 16, y - 62 - b, 32, 10, { wash: '#2a2a2a', washA: 1, line: false }); }
    pencil(spline([[-500, -100], [0, -60], [500, -90], [1000, -50], [1600, -100]], false, 14), { w: 2, col: '#3a3a3a', pass2: false }); for (let i = 0; i < 16; i++) poly([[-420 + i * 130, -84], [-380 + i * 130, -84], [-400 + i * 130, -40]], { wash: ['#c8201a', '#f4ecd8', '#2a4aa8'][i % 3], washA: 1, w: 1 });
  }
  function bunBack(t) {                                                   // задняя стена булки — пологий тёплый склон с порами и крошками, пар
    const b = blob([[-600, 1200], [-500, 700], [-200, 480], [300, 430], [800, 440], [1300, 500], [1700, 720], [1800, 1200]], { wash: HD.bun, washA: 1, w: 4, col: HD.bunD, key: 31710 }); shadeG(b.path, 540, 1200, 540, 430, HD.bunD, 0.5); hatch(b.path, bbOf([[-600, 430], [1800, 1200]]), { gap: 22, a: 0.08, col: HD.bunD, ang: 0.4, key: 31711 });
    pencil(spline([[-500, 700], [-200, 500], [300, 450], [800, 460], [1300, 520], [1700, 730]], false, 20), { w: 14, col: HD.bunL, a: 0.7, pass2: false }); const r = rng(31712); for (let i = 0; i < 40; i++) ell(-400 + r() * 2000, 560 + r() * 560, 6 + r() * 12, 4 + r() * 8, { wash: '#a87030', washA: 0.4, line: false });
    for (let i = 0; i < 4; i++) { const q = (t * 0.4 + i / 4) % 1; pencil(spline([[100 + i * 260, 1100 - q * 400], [130 + i * 260 + Math.sin(t * 2 + i) * 30, 1000 - q * 420], [100 + i * 260, 900 - q * 440]], false, 8), { w: 14, col: '#ffffff', a: 0.25 * (1 - q), pass2: false }); }
  }
  function ridge(t) {                                                     // сосиска-хребет, река горчицы, флажки-зубочистки, монеты, нож
    const s = blob([[-600, SY + 40], [-560, SY - 10], [1700, SY - 10], [1760, SY + 40], [1700, SY + 230], [-560, SY + 230]], { wash: HD.saus, washA: 1, w: 4, col: HD.sausD, key: 31720 }); shadeG(s.path, 0, SY + 230, 0, SY - 10, HD.sausD, 0.55);
    pencil([[-560, SY + 20], [1700, SY + 18]], { w: 16, col: HD.sausL, a: 0.6, pass2: false }); pencil([[-500, SY + 6], [1600, SY + 4]], { w: 6, col: '#ffffff', a: 0.4, pass2: false }); for (let i = 0; i < 18; i++) pencil([[-500 + i * 130, SY + 90], [-490 + i * 130, SY + 150]], { w: 3, col: HD.sausD, a: 0.5, pass2: false });
    const Z = []; for (let i = 0; i <= 14; i++) Z.push([-400 + i * 140, SY + 20 + (i % 2 ? -26 : 26)]); pencil(Z, { w: 40, col: HD.must, pass2: false }); pencil(Z.map(([x, y]) => [x - 4, y - 8]), { w: 10, col: '#fff2a0', a: 0.7, pass2: false });
    const flag = (x, txtA, col, e, cut, e1) => { if (t < e || (e1 && t > e1)) return; const k = popK(t, e, 0.35); push(x, SY + 10, 1); pencil([[0, 0], [0, -420 * k]], { w: 10, col: '#e8d0a0', pass2: false }); if (k > 0.5) { push(0, -410, k); if (!cut) { rect(0, 0, 230, 120, { wash: '#f8f4ec', washA: 1, w: 3, col: col }); txt(txtA, 115, 76, 54, { font: 'Osw', col }); hudBox('флажок ' + txtA, 0, 0, 230, 120); } else { const q = clamp((t - EV.nt_half) / 0.5); rect(0, 0, 115, 120, { wash: '#f8f4ec', washA: 1, w: 3, col }); txt('5¢', 58, 76, 54, { font: 'Osw', col: '#2a8a3a' }); push(115, 0 + q * 300, 1, q * 1.2); rect(0, 0, 115, 120, { wash: '#f8f4ec', washA: 1 - q * 0.6, w: 3, col }); pop(); hudBox('флажок 5¢', 0, 0, 115, 120); } pop(); } pop(); };
    flag(300, '1916', '#2a4aa8', EV.nt_year, false, EV.nt_work - 0.05); flag(330, '10¢', '#c8201a', EV.nt_work, t > EV.nt_half); if (t > EV.nt_nat) { const k = popK(t, EV.nt_nat, 0.35); push(660, SY + 10, 1); pencil([[0, 0], [0, -440 * k]], { w: 10, col: '#e8d0a0', pass2: false }); push(-40, -430, k * 0.8); poly([[0, 0], [300, 20], [300, 90], [0, 110]], { wash: '#2a6a3a', washA: 1, w: 3 }); txt("NATHAN'S", 150, 72, 42, { font: 'Osw', col: '#f8f0c8' }); hudBox('флажок NATHAN', 0, 0, 300, 110); pop(); pop(); }
    if (t > EV.nt_five) for (let i = 0; i < 4; i++) { const t0 = EV.nt_five + i * 0.15, q = t - t0; if (q < 0) continue; const x = [80, 380, 620, 1000][i], fall = Math.min(1, q / 0.45), y = lerp(-200, SY - 70, fall * fall) - (q > 0.45 ? Math.abs(Math.sin((q - 0.45) * 7)) * 60 * Math.exp(-(q - 0.45) * 3) : 0); if (i === 1 && t > EV.nt_cent + 0.2) continue; nickel(x, y, 1.3, t, { spin: q < 0.45, key: 31730 + i }); }
    if (t > EV.nt_half - 0.1 && t < EV.nt_half + 0.7) { const q = clamp((t - EV.nt_half + 0.1) / 0.4); push(395, lerp(-200, SY - 400, q), 1.2, 0.2); rect(-30, -340, 60, 340, { wash: '#d8dce4', washA: 1, w: 3, col: '#5a5e64' }); pencil([[-20, -320], [-20, -20]], { w: 6, col: '#ffffff', a: 0.6, pass2: false }); rect(-40, -480, 80, 140, { wash: '#3a2a1a', washA: 1, w: 3 }); pop(); }
  }
  function bunFront(t) {                                                  // передний край булки, валуны лука, крошки
    const f = blob([[-600, 2000], [-600, 1520], [-200, 1470], [400, 1460], [1000, 1470], [1700, 1530], [1700, 2000]], { wash: HD.bun, washA: 1, w: 4, col: HD.bunD, key: 31740 }); shadeG(f.path, 540, 1460, 540, 1900, HD.bunD, 0.5); pencil(spline([[-500, 1500], [0, 1470], [600, 1466], [1200, 1480], [1650, 1530]], false, 18), { w: 12, col: HD.bunL, a: 0.7, pass2: false });
    const r = rng(31741); for (let i = 0; i < 6; i++) { const x = -60 + i * 230 + r() * 40; push(x, 1470, 1, r()); rect(-40, -50, 80, 70, { wash: HD.onion, washA: 1, w: 2, col: '#a89a70' }); pencil([[-30, -30], [30, -34]], { w: 2, col: '#c8c0a0', pass2: false }); pop(); }
  }
  WORLD.nathan = (t, u, cat) => {
    lay(18, () => { beyond(t); haze('#f4ecd0', 0.05); });
    lay(4, () => { bunBack(t); });
    lay(1.3, () => { ridge(t); lightPool(400, SY + 10, 700, 110, 'rgba(255,220,140,1)', 0.3); shaft(400, -300, 520, 1700, 0, 'rgba(255,220,150,1)', 0.12); castShadow(300, SY + 10, 120, 60, 0.4, 0.22); });
    lay(1, () => { cat(); });
    lay(0.65, () => { bunFront(t); motes(16, [0, 300, 1100, 1300], '#fff4d0', t, 31750, { sp: 3, sz: 3, a: 0.4, wob: 5 }); moodDark(540, 1000, 560, 1500, '#2a1004', 0.36); });
  };
  DIR.nathan = {
    outfit: 'chefB', light: { side: 1, rim: '#fff0c8' }, grade: ['#ffc070', 0.05],
    act: () => [[S0.nathan, 'grin'], [EV.nt_work, 'suspicious'], [EV.nt_nat, 'proud'], [EV.nt_five, 'awe'], [EV.nt_cent, 'laugh'], [EV.nt_half, 'shock'], [EV.nt_cheap, 'laugh']],
    pose: (t, u, b) => { let x = 200, y = SY + 10, walk, rot = 0;
      if (t < EV.nt_five) { const q = clamp((t - S0.nathan) / (EV.nt_five - S0.nathan)); x = lerp(120, 380, q); walk = t * 9; y = SY + 10 - Math.abs(Math.sin(q * 9)) * 30; }
      else if (t < EV.nt_half) { x = 380; y = SY + 10 - (t > EV.nt_cent && t < EV.nt_cent + 0.4 ? Math.sin((t - EV.nt_cent) / 0.4 * 3.14) * 80 : 0); }
      else { const q = sm(clamp((t - EV.nt_half - 0.2) / 1.0)); x = lerp(380, 700, q); y = SY + 10 + Math.sin(q * 3.14) * -40 + q * 10; rot = -0.1 * Math.sin(q * 3.14); }
      return Object.assign(b, { x, y, s: 0.66, flip: false, walk, rot, look: t > EV.nt_five && t < EV.nt_cent ? [0.2, -0.9] : [0.4, -0.2], hand: t > EV.nt_cent ? [120, -420] : [140, -260], handF: t > EV.nt_cent ? [-130, -420] : [-120, -300], tailUp: true }); },
    afterCat: (t, u, P) => { if (t > EV.nt_cent + 0.2) nickel(P.x, P.y - 520 * P.s, P.s * 1.3, t, { key: 31760 }); },
    cam: () => [[S0.nathan, 460, 1080, 0.2], [EV.nt_nat, 520, 1040, 0.21], [EV.nt_five, 480, 1000, 0.21], [EV.nt_half, 560, 1040, 0.23], [S1.nathan, 640, 1100, 0.25]],
    hud: t => infoPlate(t, EV.nt_half - 0.1, S1.nathan - 0.1, { kind: 'swap', title: 'ЦЕНА ХОТ-ДОГА', a: 'ФЕЛЬТМАН 10¢', b: 'НАТАН 5¢', ia: (s, tt) => INGR_C31.nickel(s, tt), ib: (s, tt) => INGR_C31.nickel(s, tt), tb: EV.nt_cheap, y: 570 })
  };
  // переход: прошлая сцена сжимается по вертикали в розовую полосу-сосиску, полоса «надувается» — внутри новая сцена
  TRANS_IN.nathan = { a: 0.3, b: 0.45, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), sq = 1 - e; drawBuf(B, 1, 540, 960);
    if (sq > 0.01) scr(() => { ctx.save(); const H = 1920 * sq; ctx.beginPath(); ctx.roundRect(0, 960 - H / 2, 1080, H, Math.min(H / 2, 300)); ctx.clip(); ctx.translate(0, 960); ctx.scale(1, sq); ctx.translate(0, -960); ctx.drawImage(A, 0, 0); ctx.restore();
      ctx.strokeStyle = HD.sausD; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(0, 960 - 960 * sq, 1080, 1920 * sq, Math.min(960 * sq, 300)); ctx.stroke(); if (sq < 0.5) { ctx.globalAlpha = 1 - sq * 2; ctx.fillStyle = HD.saus; ctx.beginPath(); ctx.roundRect(0, 960 - 960 * sq, 1080, 1920 * sq, Math.min(960 * sq, 300)); ctx.fill(); ctx.globalAlpha = 1; } });
  } };
})();
