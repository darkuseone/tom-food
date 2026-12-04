/* 033 — `peru`: «А попкорн древний: в Перу нашли такие початки — им шесть тысяч семьсот лет!»
   Побережье Перу 6700 лет назад, закат: Тихий океан с волнами, лодки из тростника (кабальитос), курган Уака-Прьета, сушилки с рыбой, хижины из
   тростника; у костра — рыбак с сетью, женщина с корзиной, мальчик. Том (caveman) держит древний кривой початок над костром — зёрна лопаются.
   Внизу — разрез земли (передний план): слои песка, ракушки, и кисточка археолога расчищает такой же початок. По словам: «древний» — костёр
   вспыхивает; «Перу» — над горизонтом проступают горы Анд; «нашли» — кисточка смахивает песок, початок проступает в слое; «початки» — у
   Тома початок хлопает зёрнами; «шесть тысяч семьсот лет» — плашка 6700 ЛЕТ. Главный свет — костёр (тёплый), второй — закатное солнце.
   Переход В сцену: на кинозал сверху сыплется песок — струи песка заливают кадр, и под ним проступает побережье. */
(() => {
  EV.pr_old = wtw('s1', 'древний:');
  EV.pr_peru = wtw('s1', 'Перу');
  EV.pr_found = wtw('s1', 'нашли');
  EV.pr_cobs = wtw('s1', 'початки');
  EV.pr_6700 = wtw('s1', 'шесть');
  SHAKES.push([EV.pr_cobs + 0.1, 0.1, 3]);
  KEYW.push('Перу', 'шесть');
  const FX = 430, FY = 1420;                                               // костёр

  function sky(t) {                                                       // дальний план: закатное небо, солнце, Анды, океан с волнами, лодки
    vgrad(-700, 1100, ['#3a1a4a', '#c8504a', '#f8a050', '#f8d890']);
    ell(900, 620, 120, 120, { wash: '#ffe4a0', washA: 1, line: false }); glow(900, 620, 300, 'rgba(255,190,110,1)', 0.45);
    const and = t > EV.pr_peru ? sm(clamp((t - EV.pr_peru) / 0.6)) : 0.25;
    poly([[-700, 760], [-500, 520], [-380, 600], [-200, 440], [0, 580], [200, 470], [380, 610], [560, 500], [760, 640], [1000, 560], [1300, 700], [1900, 760]], { wash: lerpC('#e8a080', '#6a3a5a', and), washA: 0.9, w: 1.6, col: '#4a2a4a' });
    for (const [px, py] of [[-200, 440], [200, 470], [560, 500]]) poly([[px - 50, py + 40], [px, py], [px + 50, py + 40]], { wash: '#f8f0f0', washA: and, line: false });
    const sea = rect(-700, 760, 2600, 300, { wash: '#2a5a8a', washA: 1, line: false, key: 33601 }); shadeG(sea.path, 0, 760, 0, 1060, '#1a3a5a', 0.4);
    for (let i = 0; i < 14; i++) { const wx = -600 + ((i * 197 + t * 40) % 2400), wy = 790 + (i % 5) * 50; pencil(spline([[wx, wy], [wx + 30, wy - 6], [wx + 60, wy]], false, 5), { w: 3, col: '#f8d8a8', a: 0.6, pass2: false }); }
    pencil([[200, 770], [1600, 770]], { w: 6, col: '#ffd890', a: 0.5, pass2: false });
    for (let i = 0; i < 3; i++) { const bx = 100 + i * 340 + Math.sin(t * 0.8 + i) * 20, by = 860 + i * 40 + Math.sin(t * 2 + i) * 4; push(bx, by, 0.7 + i * 0.1, Math.sin(t * 2 + i) * 0.05);
      const b = blob([[-90, 0], [-40, 12], [60, 8], [100, -20], [70, 4], [-60, -6]], { wash: '#c8a050', washA: 1, w: 2, col: '#5a3a10' }); for (let k = 0; k < 5; k++) pencil([[-70 + k * 30, -4], [-60 + k * 30, 8]], { w: 2, col: '#7a5a20', pass2: false });
      human(0, -10, 0.6, t, { body: '#8a6a4a', legs: '#6a4a2a', hair: '#1a1008', face: 'calm', armL: 'oar', armR: 'oar', seed: 33602 + i }); pop(); }
    for (let i = 0; i < 6; i++) { const bx = (i * 173 + t * 60) % 1800 - 300, by = 300 + (i % 3) * 60 + Math.sin(t * 3 + i) * 10; pencil(spline([[bx - 16, by], [bx - 6, by - 8], [bx, by], [bx + 6, by - 8], [bx + 16, by]], false, 5), { w: 3, col: '#2a1a2a', pass2: false }); }
  }
  function village(t) {                                                   // средний план: курган, хижины из тростника, сушилки с рыбой, люди
    const m = blob([[-600, 1100], [-420, 860], [-120, 820], [120, 900], [200, 1100]], { wash: '#a8784a', washA: 1, w: 3, col: '#4a2a10', key: 33610 }); shadeG(m.path, -600, 0, 200, 0, '#5a3a1a', 0.4);
    hatch(m.path, bbOf([[-600, 820], [200, 1100]]), { gap: 14, a: 0.2, col: '#5a3a1a', ang: 0.2, key: 33611, w: 1.2 }); for (let i = 0; i < 4; i++) pencil([[-520 + i * 80, 1060 - i * 50], [-120 + i * 20, 1060 - i * 50]], { w: 2, col: '#6a4a20', a: 0.5, pass2: false });
    for (const [hx, hs] of [[880, 1], [1180, 0.85]]) { push(hx, 1100, hs); const h = poly([[-140, 0], [-130, -180], [0, -260], [130, -180], [140, 0]], { wash: '#c8a868', washA: 1, w: 3, col: '#5a4018', key: 33612 + hx });
      hatch(h.path, bbOf([[-140, -260], [140, 0]]), { gap: 8, a: 0.4, col: '#7a5a28', ang: 1.57, key: 33614 + hx, w: 1.4 }); rect(-36, -110, 72, 110, { wash: '#2a1a0a', washA: 1, w: 2 }); pop(); }
    push(560, 1100, 1); pencil([[-140, 0], [-140, -200]], { w: 8, col: '#5a3a14', pass2: false }); pencil([[140, 0], [140, -200]], { w: 8, col: '#5a3a14', pass2: false }); pencil([[-160, -190], [160, -190]], { w: 6, col: '#5a3a14', pass2: false });
    for (let i = 0; i < 7; i++) { const fx = -120 + i * 40, sw = Math.sin(t * 1.5 + i) * 4; pencil([[fx, -190], [fx + sw, -150]], { w: 1.5, col: '#3a2a10', pass2: false }); blob([[fx + sw - 8, -150], [fx + sw, -156], [fx + sw + 8, -150], [fx + sw + 4, -100], [fx + sw, -90], [fx + sw - 4, -100]], { wash: '#a8b0b8', washA: 1, w: 1.2, col: '#4a5058' }); } pop();
    human(-260, 1240, 1.25, t, { body: '#8a6a3a', legs: '#6a4a2a', hair: '#1a1008', face: t > EV.pr_cobs ? 'grin' : 'calm', armL: 'hold', armR: 'down', seed: 33620, long: 1 });
    blob([[-200, 1240], [-180, 1180], [-110, 1180], [-90, 1240]], { wash: '#c8a050', washA: 1, w: 2, col: '#5a3a10' }); for (let i = 0; i < 3; i++) ancientCob(-170 + i * 30, 1180, 0.4, -0.3 + i * 0.3, { key: 33621 + i });
    human(1080, 1250, 1.3, t, { body: '#6a4a2a', legs: '#5a3a1a', hair: '#1a1008', face: t > EV.pr_old ? 'smile' : 'calm', armL: 'hold', armR: 'hold', seed: 33625, beard: 1 });
    pencil(spline([[1000, 1080], [1060, 1140], [1130, 1100], [1180, 1160]], false, 6), { w: 3, col: '#4a3a20', pass2: false }); for (let i = 0; i < 6; i++) pencil([[1000 + i * 30, 1100 + (i % 2) * 20], [1020 + i * 30, 1150]], { w: 1.4, col: '#4a3a20', a: 0.7, pass2: false });
    const kid = t > EV.pr_cobs ? Math.abs(Math.sin((t - EV.pr_cobs) * 6)) * 30 : 0; human(220, 1300 - kid, 0.9, t, { body: '#a8784a', legs: '#7a5a2a', hair: '#1a1008', face: t > EV.pr_cobs ? 'grin' : 'smile', armL: t > EV.pr_cobs ? 'up' : 'down', armR: t > EV.pr_cobs ? 'up' : 'down', seed: 33628 });
  }
  function fire(t) {                                                      // ближний план: костёр с камнями, глиняный горшок, лопающиеся зёрна
    const k = t > EV.pr_old ? 1 + 0.3 * Math.max(0, 1 - (t - EV.pr_old) * 2) : 1;
    for (let i = 0; i < 8; i++) { const a = i * 0.785; ell(FX + Math.cos(a) * 90, FY + 20 + Math.sin(a) * 26, 26, 18, { wash: '#7a6a5a', washA: 1, w: 2, col: '#2a2018' }); }
    for (let i = 0; i < 4; i++) pencil([[FX - 70 + i * 40, FY + 20], [FX - 30 + i * 30, FY - 20]], { w: 12, col: '#4a2a10', pass2: false });
    for (let i = 0; i < 5; i++) { const h = (90 + Math.sin(t * 9 + i * 2) * 20) * k; blob([[FX - 50 + i * 25, FY + 10], [FX - 60 + i * 25, FY - h * 0.4], [FX - 40 + i * 25 + Math.sin(t * 7 + i) * 10, FY - h], [FX - 30 + i * 25, FY - h * 0.4], [FX - 20 + i * 25, FY + 10]], { wash: ['#e8401a', '#f8a020', '#f86a1a', '#ffd040', '#e85a1a'][i], washA: 0.95, line: false }); }
    glow(FX, FY - 40, 180, 'rgba(255,150,60,1)', 0.55 * k);
    for (let i = 0; i < 10; i++) { const q = (t * 0.8 + i / 10) % 1; ell(FX + Math.sin(i * 3 + t) * 40, FY - 80 - q * 300, 3, 3, { wash: '#ffc060', washA: 1 - q, line: false }); }
    push(FX + 170, FY + 10, 1); const p = blob([[-60, 0], [-70, -60], [-40, -100], [40, -100], [70, -60], [60, 0]], { wash: '#a85a2a', washA: 1, w: 2.4, col: '#4a1a08', key: 33640 }); shadeG(p.path, -70, 0, 70, 0, '#4a1a08', 0.5);
    for (let i = 0; i < 4; i++) pencil([[-50 + i * 30, -70], [-40 + i * 30, -50]], { w: 3, col: '#e8c890', a: 0.6, pass2: false }); popPile(0, -96, 0.45, t, 8, 33641); pop();
    if (t > EV.pr_cobs - 0.1) for (let i = 0; i < 7; i++) { const q = clamp((t - EV.pr_cobs + 0.1 - i * 0.12) / 0.8); if (q <= 0 || q >= 1) continue; popFlake(FX + 80 + i * 26 * q, FY - 300 - Math.sin(q * 3.14) * 200 + q * 260, 0.6, q * 9 + i, 33650 + i); }
  }
  function dig(t) {                                                       // передний план: разрез земли со слоями, ракушки, кисточка археолога и найденный початок
    const g = rect(-700, 1640, 2600, 400, { wash: '#c8a070', washA: 1, w: 3, col: '#5a3a1a', key: 33660 }); for (let i = 0; i < 4; i++) { const ly = 1680 + i * 60; pencil(spline([[-700, ly], [0, ly + Math.sin(i) * 10], [700, ly - 6], [1900, ly]], false, 8), { w: 3, col: ['#8a6a40', '#a8845a', '#6a4a2a', '#9a7a50'][i], a: 0.8, pass2: false }); }
    hatch(g.path, bbOf([[-700, 1640], [1900, 2040]]), { gap: 10, a: 0.15, col: '#5a3a1a', ang: 0.3, key: 33661, w: 1 });
    const r = rng(33662); for (let i = 0; i < 14; i++) { const sx = -600 + r() * 2300, sy = 1680 + r() * 300; blob([[sx - 12, sy], [sx, sy - 10], [sx + 12, sy], [sx, sy + 6]], { wash: '#f0e4d0', washA: 1, w: 1, col: '#8a7a60' }); }
    const f = t > EV.pr_found ? sm(clamp((t - EV.pr_found) / 0.7)) : 0; ancientCob(-60, 1760, 0.9, 1.4, { key: 33663 });
    if (f < 1) blob([[-180, 1700], [-60, 1690 + f * 40], [60, 1700], [60, 1820], [-180, 1820]], { wash: '#b8905a', washA: 1 - f, line: false });
    push(70 + (t > EV.pr_found ? Math.sin(t * 14) * 30 * (1 - f * 0.5) : 0), 1700, 1, -0.6); pencil([[0, 0], [0, -180]], { w: 10, col: '#8a5a2a', pass2: false }); rect(-14, 0, 28, 40, { wash: '#3a2a1a', washA: 1, w: 1.6 }); for (let i = 0; i < 6; i++) pencil([[-12 + i * 5, 40], [-14 + i * 6, 70]], { w: 2, col: '#e8d8b0', pass2: false }); pop();
    if (f > 0) for (let i = 0; i < 6; i++) { const q = (t * 2 + i / 6) % 1; ell(30 + q * 120, 1700 - Math.sin(q * 3.14) * 60, 3, 3, { wash: '#c8a070', washA: (1 - q) * f, line: false }); }
  }
  WORLD.peru = (t, u, cat) => {
    lay(14, () => { sky(t); haze('#f8b080', 0.08); });
    lay(3, () => { village(t); });
    lay(1, () => { const sand = rect(-800, 1340, 2700, 400, { wash: '#d8b080', washA: 1, w: 2, col: '#7a5a30', key: 33670 }); shadeG(sand.path, 0, 1340, 0, 1740, '#a8804a', 0.4); lightPool(FX, FY + 20, 520, 120, 'rgba(255,160,80,1)', 0.35); fire(t); cat(); castShadow(790, 1630, 260, 120, -0.8, 0.28); });
    lay(0.65, () => { dig(t); motes(12, [0, 400, 1100, 1400], '#ffd0a0', t, 33680, { sp: -4, sz: 3, a: 0.3, wob: 6 }); moodDark(560, 1000, 560, 1500, '#1a0a10', 0.3); });
  };
  DIR.peru = {
    outfit: 'caveman', light: { side: -1, rim: '#ffb070' }, grade: ['#ff9060', 0.06],
    act: () => [[S0.peru, 'talk'], [EV.pr_old, 'smug'], [EV.pr_found, 'awe'], [EV.pr_cobs, 'laugh'], [EV.pr_6700, 'shock']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: t > EV.pr_found && t < EV.pr_cobs ? [-0.6, 0.8] : [-0.7, 0.1], hand: t > EV.pr_old && t < EV.pr_6700 ? [300, -300] : [150, -260], handF: [-90, -230], prop: 'cobP', propAng: t > EV.pr_old && t < EV.pr_6700 ? -1.2 : 0, tailUp: t > EV.pr_cobs }),
    cam: () => [[S0.peru, 620, 1080, 0.22], [EV.pr_peru, 600, 1020, 0.22], [EV.pr_found, 600, 1200, 0.24], [EV.pr_cobs, 640, 1120, 0.25], [S1.peru, 660, 1100, 0.26]],
    hud: t => infoPlate(t, EV.pr_6700, S1.peru - 0.1, { kind: 'num', title: 'ДРЕВНИЙ ПОПКОРН', big: '6700 ЛЕТ', sub: 'початки из Перу', y: 560 })
  };
  // переход: сверху сыплется песок — неровная кромка песка ползёт вниз, за ней побережье; струйки и песчинки на кромке
  TRANS_IN.peru = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), y0 = -150 + e * 2250, E = []; for (let i = 0; i <= 27; i++) { const x = i * 40; E.push([x, y0 + Math.sin(x * 0.02 + e * 5) * 40 + Math.sin(x * 0.07) * 18]); }
    drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1080, 0); for (let i = E.length - 1; i >= 0; i--) ctx.lineTo(E[i][0], E[i][1]); ctx.closePath(); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.save(); ctx.strokeStyle = '#d8b080'; ctx.lineWidth = 26; ctx.lineJoin = 'round'; ctx.beginPath(); E.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
      ctx.fillStyle = '#c8a070'; for (let i = 0; i < 60; i++) { const r = rng(33690 + i), x = r() * 1080, y = y0 + 20 + r() * 160; ctx.globalAlpha = 0.8; ctx.fillRect(x, y, 4, 4); } ctx.restore(); });
  } };
})();
