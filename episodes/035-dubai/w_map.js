/* 035 — `map`: «Четыре эпохи лежали порознь — а сошлись в Дубае!»
   Ночной Дубай за окном-аркой (башни с мерцающими окнами, шпиль, луна, дымка), тёплая кондитерская: стол, на нём большая карта (foodMap) с булавками-эпохами:
   Веве 1875, Багдад XIII в., Двуречье, Иран. «Четыре» — булавки втыкаются по очереди с щелчком; «порознь» — подписи висят врозь, на карте пунктир-расстояния; «сошлись» —
   из каждой булавки летит значок слоя (молоко, кадаиф, тахини, фисташка) дугой к Дубаю; «Дубае» — кольцо-пульс, на месте Дубая вырастает плитка. Том-кондитер (hoodDub) стоит
   справа внизу с указкой, указка наводится на Дубай. Главный свет — лампа над картой, второй — синий ночной из окна. Переход В сцену: рулон пергамента — вертикальный цилиндр
   с завитком катится справа налево и за собой открывает новую сцену; старая сцена остаётся справа от рулона. */
(() => {
  EV.mp_four = wtw('s5', 'Четыре');
  EV.mp_apart = wtw('s5', 'порознь');
  EV.mp_met = wtw('s5', 'сошлись');
  EV.mp_dubai = wtw('s5', 'Дубае!');
  SHAKES.push([EV.mp_met + 0.8, 0.16, 5]);
  KEYW.push('порознь', 'Дубае!');
  const MS = 0.52, MX = 540, MY = 1090;                                     // масштаб и центр карты в мире
  const pinT = [EV.mp_four + 0.05, EV.mp_four + 0.35, EV.mp_four + 0.65, EV.mp_four + 0.95];
  const PINS = [
    { lo: 6.9, la: 46.5, col: '#c86a3a', label: '1875', t0: pinT[0], left: false },
    { lo: 44.4, la: 33.3, col: '#d8a030', label: 'XIII в.', t0: pinT[1], left: true, dy: -52 },
    { lo: 46.2, la: 30.2, col: '#b8845a', label: '4000 л.', t0: pinT[2], left: true, dy: 58 },
    { lo: 59, la: 36, col: '#5aa83a', label: 'ИРАН', t0: pinT[3], left: false },
  ];
  const FLY = [['milk', 6.9, 46.5], ['kat', 44.4, 33.3], ['tahini', 46.2, 30.2], ['pista', 59, 36]];
  const arcs = FLY.map(([ic, lo, la], i) => ({ a: [lo, la], b: [55.3, 25.3], t0: EV.mp_met + i * 0.12, t1: EV.mp_met + 0.62 + i * 0.12, col: ['#e8a860', '#ffd860', '#e8c890', '#9ad858'][i], ic }));
  const land = t => sm(clamp((t - EV.mp_dubai) / 0.45));

  function window_(t) {                                                    // дальний план: ночной Дубай в арке окна, башни, шпиль, луна, огни
    vgrad(-700, 1700, ['#0e1a3a', '#2a2a5a', '#6a4a6a']);
    for (let i = 0; i < 40; i++) { const q = rng(35400 + i), tw = 0.5 + 0.5 * Math.sin(t * 2 + i); ell(-100 + q() * 1400, -300 + q() * 700, 2.4, 2.4, { wash: '#fff4d0', washA: 0.4 + 0.5 * tw, line: false }); }
    ell(880, 80, 70, 70, { wash: '#f8f0d0', washA: 1, line: false }); ell(910, 66, 60, 60, { wash: '#2a2a5a', washA: 0.9, line: false }); glow(880, 80, 260, 'rgba(255,240,200,1)', 0.18);
    const towers = [[-80, 220, 150], [60, 330, 170], [220, 260, 150], [380, 420, 170], [560, 700, 200], [760, 360, 170], [920, 300, 160], [1080, 250, 150], [1220, 190, 150]];
    towers.forEach(([x, h, w], i) => { const y0 = 740 - h; rect(x - w / 2, y0, w, h + 400, { wash: i % 2 ? '#1a1a3a' : '#22224a', washA: 1, w: 2, col: '#0a0a1a', key: 35440 + i });
      if (i === 4) { poly([[x - 40, y0], [x, y0 - 260], [x + 40, y0]], { wash: '#2a2a50', washA: 1, w: 2, col: '#0a0a1a', key: 35450 }); pencil([[x, y0 - 260], [x, y0 - 330]], { w: 3, col: '#c8c8e0', pass2: false }); ell(x, y0 - 336, 5, 5, { wash: '#ff4040', washA: 0.5 + 0.5 * Math.sin(t * 3), line: false }); }
      for (let r = 0; r < Math.floor(h / 34); r++) for (let c = 0; c < Math.floor(w / 34); c++) { const q = rng(35460 + i * 99 + r * 9 + c); if (q() < 0.55) rect(x - w / 2 + 10 + c * 34, y0 + 14 + r * 34, 16, 20, { wash: q() < 0.5 ? '#ffd870' : '#f8f0c0', washA: 0.6 + 0.4 * Math.sin(t * 1.3 + r + c * 2) * 0.5, line: false }); } });
    rect(-300, 740, 1800, 800, { wash: '#14142e', washA: 1, w: 3, col: '#0a0a1a' });
    for (let i = 0; i < 18; i++) { const x = -100 + i * 90; ell(x, 760 + (i % 3) * 14, 36, 5, { wash: '#ffd870', washA: 0.12, line: false }); }
    for (let i = 0; i < 3; i++) { const cx = ((t * 12 + i * 380) % 1500) - 200; ell(cx, 200 + i * 110, 170, 22, { wash: '#6a5a8a', washA: 0.22, line: false }); }
    haze('#5a4a7a', 0.08);
  }
  function arch(t) {                                                        // арка окна и стены кондитерской вокруг: плитка, колонны, лампы
    rect(-300, -200, 360, 2000, { wash: '#6a4a30', washA: 1, w: 3, col: '#2a1408', key: 35500 }); rect(1020, -200, 360, 2000, { wash: '#6a4a30', washA: 1, w: 3, col: '#2a1408', key: 35501 });
    for (let r = 0; r < 14; r++) for (let c = 0; c < 2; c++) { rect(-290 + c * 160, -180 + r * 120, 150, 110, { wash: (r + c) % 2 ? '#7a5a3a' : '#5a3a20', washA: 0.7, w: 1.4, col: '#2a1408' }); rect(1030 + c * 160, -180 + r * 120, 150, 110, { wash: (r + c) % 2 ? '#7a5a3a' : '#5a3a20', washA: 0.7, w: 1.4, col: '#2a1408' }); }
    for (const [lx, ly] of [[120, 200], [960, 240]]) { push(lx, ly, 1); pencil([[0, -400], [0, 0]], { w: 3, col: '#1a1a1a', pass2: false }); poly([[-34, 0], [34, 0], [24, 60], [-24, 60]], { wash: '#d8a030', washA: 1, w: 2.4, col: '#4a2a08', key: 35502 + lx }); ell(0, 70, 20, 14, { wash: '#fff0a0', washA: 1, line: false }); glow(0, 70, 150, 'rgba(255,220,130,1)', 0.35 + 0.05 * Math.sin(t * 3)); pop(); }
    rect(60, 540, 960, 40, { wash: '#4a2e18', washA: 1, w: 3, col: '#1a0a04', key: 35504 });
  }
  function board(t) {                                                       // стол и карта: дерево, ринг от кружки, скотч по углам, булавки и дуги
    const tb = rect(-300, 1280, 1800, 900, { wash: '#6a4226', washA: 1, w: 3, col: '#1a0a04', key: 35510 }); shadeG(tb.path, 0, 1280, 0, 1900, '#1a0a04', 0.5);
    for (let i = 0; i < 12; i++) pencil([[-300, 1300 + i * 60], [1380, 1296 + i * 60 + (i % 3) * 6]], { w: 1.6, col: '#3a2010', a: 0.4, pass2: false });
    ell(120, 1360, 54, 26, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#3a2010', a: 0.4 });
    push(MX, MY, 1.0); rect(-690 * MS - 24, -460 * MS - 22, 1480 * MS + 48, 920 * MS + 44, { wash: '#f0dcb0', washA: 1, w: 3, col: '#4a2a10', key: 35511 }); pop();
    foodMap(MX, MY, MS, t, { pins: PINS, arcs, hl: t > EV.mp_dubai - 0.1 ? [55.3, 25.3] : null, pinS: 2.0 });
    for (const [cx, cy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { push(MX + cx * 730 * MS, MY + cy * 452 * MS, 1, cx * cy * 0.6); rect(-26, -10, 52, 20, { wash: '#f8f0c8', washA: 0.8, w: 1.4, col: '#a89a68' }); pop(); }
    const ld = land(t); if (ld > 0) { const [dx, dy] = FM(55.3, 25.3); push(MX + dx * MS, MY + dy * MS - 30, ld * 1.1); ell(0, 40, 54, 12, { wash: '#000000', washA: 0.3, line: false }); barPiece(0, 0, 0.8, 0, { key: 35520, cut: 1 }); glow(0, 0, 110, 'rgba(255,214,120,1)', 0.35 * ld); pop();
      for (let k = 0; k < 3; k++) { const q = ((t - EV.mp_dubai) * 1.2 + k / 3) % 1; ell(MX + dx * MS, MY + dy * MS, 20 + q * 90, 8 + q * 34, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#ffe08a', a: 1 - q }); } }
  }
  function props(t) {                                                       // стол: кружка кофе с паром, чаша фиников, фисташки, коробки с булавками, линейка
    push(150, 1380, 1); rect(-40, -60, 80, 70, { wash: '#f0e8d8', washA: 1, w: 2.4, col: '#3a2a1a', key: 35530 }); ell(0, -60, 40, 10, { wash: '#3a1a08', washA: 1, w: 2 }); ell(44, -30, 16, 20, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#f0e8d8' });
    for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; ell(-10 + i * 10 + Math.sin(q * 6 + i) * 8, -70 - q * 90, 10 + q * 12, 6 + q * 8, { wash: '#ffffff', washA: 0.4 * (1 - q), line: false }); } pop();
    push(950, 1400, 1); blob([[-70, 0], [-60, -50], [0, -60], [60, -50], [70, 0], [0, 12]], { wash: '#b8845a', washA: 1, w: 2.6, col: '#3a2010', key: 35540 }); for (let i = 0; i < 5; i++) ell(-36 + i * 18, -56 - (i % 2) * 6, 10, 14, { wash: '#4a2a14', washA: 1, w: 1.4, col: '#1a0a04' }); pop();
    for (let i = 0; i < 5; i++) pistaNut(80 + i * 46, 1500 + (i % 2) * 20, 0.5, 0.4 * i, { key: 35550 + i * 6, open: 0.3 });
    rect(120, 1620, 520, 34, { wash: '#d8b878', washA: 1, w: 2.2, col: '#4a2a10', key: 35560 }); for (let i = 0; i < 20; i++) pencil([[130 + i * 25, 1620], [130 + i * 25, 1630 + (i % 5 === 0 ? 10 : 0)]], { w: 1.6, col: '#3a2010', pass2: false });
  }
  function front(t) {                                                       // передний план: край лампового абажура с бликом, крошки шоколада, силуэт ветки финиковой пальмы
    for (let i = 0; i < 10; i++) { const q = rng(35570 + i); push(-40 + i * 125, 1900 + q() * 30, 1, q() * 6); poly([[-18, 0], [-8, -20], [16, -16], [22, 4]], { wash: '#4a2a16', washA: 1, w: 1.6, col: '#1a0a04', key: 35580 + i }); pop(); }
    push(1060, 120, 1, 0.2); for (let i = 0; i < 7; i++) pencil(spline([[0, 0], [-40 - i * 8, 60 + i * 20], [-80 - i * 18, 180 + i * 34]], false, 8), { w: 9 - i * 0.6, col: '#0a1a0a', a: 0.9, pass2: false }); pop();
    for (let i = 0; i < 12; i++) { const q = (t * 0.2 + i / 12) % 1; ell(-100 + ((i * 131) % 1300), 300 + q * 1400, 2.6, 2.6, { wash: '#ffe0a0', washA: 0.5, line: false }); }
  }
  WORLD.map = (t, u, cat) => {
    lay(16, () => { window_(t); }); lay(4, () => { arch(t); });
    lay(1.3, () => { lightPool(MX, 1200, 700, 220, 'rgba(255,214,120,1)', 0.3); board(t); });
    lay(1.15, () => { props(t); });
    lay(1, () => { cat(); castShadow(780, 1800, 140, 40, 0.35, 0.2); });
    lay(0.7, () => { front(t); motes(12, [0, 1000, 700, 1500], '#ffe8b0', t, 35600, { sp: -1.2, sz: 3, a: 0.35, wob: 10 }); moodDark(540, 1100, 620, 1500, '#05061a', 0.3); });
  };
  DIR.map = {
    outfit: 'hoodDub', light: { side: -1, rim: '#ffd0a0' }, grade: ['#8a6aff', 0.06],
    act: () => [[S0.map, 'awe'], [EV.mp_apart, 'suspicious'], [EV.mp_met, 'shock'], [EV.mp_dubai, 'proud']],
    pose: (t, u, b) => Object.assign(b, { x: 830, y: 1840, s: 1.1, flip: true, look: [-0.7, -0.4], hand: [110, -250], handF: [-90, -200] }),
    afterCat: (t, u, P) => { if (t < EV.mp_met - 0.2) return; const [dx, dy] = FM(55.3, 25.3), tx = MX + dx * MS, ty = MY + dy * MS, px = P.x - 110 * P.s, py = P.y - 250 * P.s, e = sm(clamp((t - EV.mp_met + 0.2) / 0.5));
      pencil([[px, py], [px + (tx - px) * e, py + (ty - py) * e]], { w: 8, col: '#e8d8a0', pass2: false }); pencil([[px, py], [px + (tx - px) * e, py + (ty - py) * e]], { w: 3, col: '#6a4a20', pass2: false }); ell(px + (tx - px) * e, py + (ty - py) * e, 9, 9, { wash: '#e83a3a', washA: 1, w: 1.6, col: '#4a0a0a' }); },
    hud: t => { if (t > EV.mp_apart && t < EV.mp_met) { const k = popK(t, EV.mp_apart, 0.3) * (1 - sm(clamp((t - EV.mp_met + 0.25) / 0.25))); if (k > 0) { hudBox('porozn', 330, 1280, 750, 1340); push(540, 1310, k); rect(-210, -30, 420, 60, { wash: '#fff4e0', washA: 0.95, w: 3, col: '#2a1a0a', key: 35590 }); txt('4 ЭПОХИ — 4 МЕСТА', 0, 12, 40, { font: 'Osw', col: '#2a1a0a', align: 'center' }); pop(); } } },
    cam: () => [[S0.map, 560, 1110, 0.22], [EV.mp_met, 580, 1130, 0.24], [EV.mp_dubai, 640, 1180, 0.28], [S1.map, 650, 1190, 0.29]]
  };
  TRANS_IN.map = { a: 0.2, b: 0.5, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), rx = 1260 - 1440 * e;
    drawBuf(B, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(rx + 60, -100, 1300, 2200); ctx.clip(); drawBuf(A, 1, 540, 960); ctx.restore();
      const rw = 120, g = ctx.createLinearGradient(rx, 0, rx + rw, 0); g.addColorStop(0, '#9a7a48'); g.addColorStop(0.25, '#f0dcb0'); g.addColorStop(0.55, '#d8bc84'); g.addColorStop(1, '#6a4a20');
      ctx.fillStyle = g; ctx.fillRect(rx, -100, rw, 2200); ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 5; ctx.strokeRect(rx, -100, rw, 2200);
      for (let i = 0; i < 20; i++) { ctx.strokeStyle = 'rgba(58,36,16,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx + 8, 20 + i * 100); ctx.lineTo(rx + rw - 8, 20 + i * 100 + (i % 2 ? 6 : -6)); ctx.stroke(); }
      const sh = ctx.createLinearGradient(rx + rw, 0, rx + rw + 90, 0); sh.addColorStop(0, 'rgba(0,0,0,0.38)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sh; ctx.fillRect(rx + rw, -100, 90, 2200); });
  } };
})();
