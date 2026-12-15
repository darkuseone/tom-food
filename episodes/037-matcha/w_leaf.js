/* 037 — `leaf` (ТОМ-МАЛЫШ): «В темноте лист паникует и копит хлорофилл — вот откуда кислотный зелёный!»
   Внутри чайного листа под матом: столбчатые клетки-колонны (полупрозрачные стенки), в них плывут хлоропласты-«огурцы» со стопками гран, ядро, вакуоли,
   ток цитоплазмы. Сверху сквозь мат едва пробиваются тонкие лучи. Том-малыш (сафари-костюм) идёт по мембране-мостику между клетками.
   «темноте» — свет гаснет ещё сильнее; «паникует» — хлоропласты дрожат, над ними капельки пота; «копит» — Том-малыш хлопает по ближнему хлоропласту, тот раздувается;
   «хлорофилл» — все наливаются тёмно-зелёным; «кислотный» — начинают светиться; «зелёный!» ★ — неоновая вспышка: лист вспыхивает кислотно-зелёным, удар, Том подпрыгивает.
   Плашка «ЛИСТ: на солнце → в тени» (оливковый → неоновый). Главный свет — тонкие лучи сверху сквозь мат, потом свечение самих хлоропластов. Переход В сцену: нырок в жилку листа. */
(() => {
  EV.lf_dark = wtw('s9', 'темноте');
  EV.lf_panic = wtw('s9', 'паникует');
  EV.lf_store = wtw('s9', 'копит');
  EV.lf_chl = wtw('s9', 'хлорофилл');
  EV.lf_acid = wtw('s9', 'кислотный');
  EV.lf_green = wtw('s9', 'зелёный!');
  SHAKES.push([EV.lf_green + 0.05, 0.22, 9], [EV.lf_store + 0.3, 0.08, 3]);
  KEYW.push('паникует', 'хлорофилл', 'зелёный!');
  const darkK = t => sm(clamp((t - EV.lf_dark) / 0.6)) * (1 - sm(clamp((t - EV.lf_acid) / 0.8))), panicK = t => clamp((t - EV.lf_panic) / 0.3) * (1 - clamp((t - EV.lf_chl) / 0.5)),
    swellK = t => sm(clamp((t - EV.lf_store - 0.1) / 0.7)), fillK = t => sm(clamp((t - EV.lf_chl) / 0.7)), glowK = t => sm(clamp((t - EV.lf_acid) / 1.0)), boom = t => t > EV.lf_green ? Math.exp(-(t - EV.lf_green) * 2.2) : 0;
  const CH = (t, x, y, s, key, extra = 0) => { const pk = panicK(t), j = pk * 6; chloro(x + Math.sin(t * 40 + key) * j, y + Math.cos(t * 37 + key) * j, s, t, { key, swell: Math.min(1, fillK(t) * 0.6 + extra), glow: Math.min(1, glowK(t) + boom(t)), rot: Math.sin(t * 0.7 + key) * 0.2 });
    if (pk > 0.3) for (let d = 0; d < 2; d++) { const q = (t * 2 + d * 0.5 + key * 0.1) % 1; ell(x + s * (60 + d * 30), y - s * (70 - q * 40), 5 * s + 2, 8 * s + 3, { wash: '#a8e0ff', washA: 0.8 * (1 - q), w: 1, col: '#2a6a8a' }); } };

  function back(t) {                                                // глубина листа: тёмная зелень, дальние клетки-колонны, ядро, ток цитоплазмы
    const g = glowK(t), b = boom(t);
    vgrad(-600, 2200, [lerpC('#0e2a14', '#3a8a1a', g), lerpC('#16381a', '#5ab020', g), lerpC('#0a2010', '#2a6a10', g)]);
    for (let c = 0; c < 9; c++) { const cx = -300 + c * 220, cw = 190; const cell = rect(cx - cw / 2, -400, cw, 2400, { wash: lerpC('#1e4a22', '#6ac828', g), washA: 0.55, w: 3, col: lerpC('#0a2a10', '#2a6a0a', g), key: 38300 + c }); shadeG(cell.path, cx - cw / 2, 0, cx + cw / 2, 0, '#051a08', 0.35); hatch(cell.path, cell.bb, { gap: 11, a: 0.08, col: '#051a08', ang: 1.4, key: 38301 + c, w: 1 });
      for (let k = 0; k < 5; k++) { const r = rng(38310 + c * 5 + k), yy = ((r() * 2200 + t * 30 * (0.5 + r())) % 2200) - 300; ell(cx - 50 + r() * 100, yy, 26, 14, { wash: lerpC('#2a6a20', '#9af040', g), washA: 0.5, line: false }); } }
    push(820, 520, 1); const nu = ell(0, 0, 120, 110, { wash: lerpC('#3a2a5a', '#6a4a8a', g), washA: 0.8, w: 3, col: '#1a0a2a', key: 38330 }); shadeG(nu.path, -120, -110, 120, 110, '#0a0418', 0.45); ell(-20, -10, 40, 36, { wash: '#8a6aaa', washA: 0.6, w: 1.6, col: '#2a1a4a' }); for (let i = 0; i < 12; i++) { const a = i * 0.52; ell(Math.cos(a) * 80, Math.sin(a) * 72, 5, 5, { wash: '#c8a8e8', washA: 0.6, line: false }); } pop();
    for (let i = 0; i < 26; i++) { const r = rng(38340 + i), a = t * 0.4 + r() * 6.28, x = 200 + r() * 800 + Math.cos(a) * 40, y = 400 + r() * 1100 + Math.sin(a) * 40; ell(x, y, 3 + r() * 3, 3 + r() * 3, { wash: '#c8f0a0', washA: 0.35 + g * 0.4, line: false }); }
    for (let i = 0; i < 5; i++) { const x = 120 + i * 210; shaft(x, -200, 40, 1600, 0.06, 'rgba(230,255,200,1)', 0.12 * (1 - darkK(t))); }
    if (b > 0) glow(560, 1100, 1200, 'rgba(170,255,60,1)', 0.6 * b);
  }
  function mid(t) {                                                 // средний план: хлоропласты вдоль стенок клеток, вакуоль-пузырь, мостики-мембраны
    const g = glowK(t);
    for (const [x, y, s, k] of [[80, 380, 0.55, 1], [300, 260, 0.5, 2], [560, 330, 0.6, 3], [980, 300, 0.5, 4], [200, 760, 0.58, 5], [470, 640, 0.52, 6], [1010, 820, 0.55, 7], [690, 900, 0.5, 8], [140, 1150, 0.6, 9], [930, 1220, 0.56, 10]]) CH(t, x, y, s, 38350 + k);
    const vc = ell(360, 1020, 120, 90, { wash: lerpC('#3a6a8a', '#8ae0e0', g), washA: 0.35, w: 2.4, col: '#1a4a5a', key: 38365 }); ell(320, 990, 40, 18, { wash: '#ffffff', washA: 0.25, line: false });
    for (const [y0, y1] of [[1390, 1370], [1080, 1100]]) { const mb = blob([[-300, y0], [400, y1 - 20], [1400, y0], [1400, y0 + 40], [400, y1 + 20], [-300, y0 + 40]], { wash: lerpC('#2a5a1a', '#7ad030', g), washA: 0.7, w: 2.4, col: '#0a2a08', key: 38366 + y0 }); hatch(mb.path, mb.bb, { gap: 6, a: 0.16, col: '#0a2a08', ang: 0.2, key: 38367 + y0, w: 1 }); }
  }
  function stage(t) {                                               // ближний план: мембрана-пол, по которой идёт Том-малыш, и большой хлоропласт рядом с ним
    const g = glowK(t);
    const fl = blob([[-400, 1560], [300, 1530], [900, 1550], [1500, 1520], [1500, 2100], [-400, 2100]], { wash: lerpC('#2a5a1a', '#6ac02a', g), washA: 1, w: 3, col: '#0a2a08', key: 38370 }); shadeG(fl.path, 0, 1530, 0, 1900, '#051a04', 0.45); hatch(fl.path, fl.bb, { gap: 7, a: 0.14, col: '#051a04', ang: 0.15, key: 38371, w: 1.1 });
    for (let i = 0; i < 14; i++) { const x = -300 + i * 130; ell(x, 1548 + Math.sin(i) * 6, 22, 8, { wash: lerpC('#4a8a2a', '#b8f060', g), washA: 0.7, line: false }); }
    CH(t, 470, 1320, 1.0, 38375, swellK(t) * 0.8);
    if (t > EV.lf_store && t < EV.lf_store + 0.5) { const q = (t - EV.lf_store) / 0.5; for (let r2 = 0; r2 < 6; r2++) { const a = r2 * 1.05; pencil([[560 + Math.cos(a) * (40 + q * 60), 1330 + Math.sin(a) * (30 + q * 40)], [560 + Math.cos(a) * (60 + q * 80), 1330 + Math.sin(a) * (44 + q * 54)]], { w: 3, col: '#e8ffc0', a: 1 - q, pass2: false }); } }
  }
  function front(t) {                                               // передний план: размытые хлоропласты по углам, край клеточной стенки
    const g = glowK(t); push(-80, 160, 1.6, 0.4); chloro(0, 0, 1.0, t, { key: 38380, glow: g, swell: fillK(t) * 0.4 }); pop(); push(1180, 1820, 1.6, -0.3); chloro(0, 0, 1.0, t, { key: 38381, glow: g, swell: fillK(t) * 0.4 }); pop();
    const wl = rect(1130, -300, 90, 2400, { wash: lerpC('#1a3a14', '#4a9a18', g), washA: 0.9, w: 3, col: '#051a04', key: 38382 }); hatch(wl.path, wl.bb, { gap: 6, a: 0.2, col: '#051a04', ang: 1.5, key: 38383, w: 1 });
  }
  WORLD.leaf = (t, u, cat) => {
    lay(14, () => { back(t); });
    lay(4, () => { mid(t); motes(24, [0, 200, 1100, 1500], '#d8ffb0', t, 38390, { sp: 6, sz: 3, a: 0.5 + glowK(t) * 0.3, wob: 30 }); haze('#0a2010', 0.12 * darkK(t)); });
    lay(1, () => { stage(t); lightPool(680, 1580, 420, 90, 'rgba(210,255,170,1)', 0.3 + 0.3 * glowK(t)); cat(); castShadow(690, 1600, 140, 80, 0.3, 0.24); });
    lay(0.7, () => { front(t); moodDark(560, 1000, 520, 1300, '#020a02', 0.35 + 0.35 * darkK(t)); if (boom(t) > 0.02) { haze('#b8ff40', 0.2 * boom(t)); rays(560, 1000, 0, 6.28, 1500, 'rgba(200,255,90,1)', 0.2 * boom(t), 24, t); } });
  };
  DIR.leaf = {
    outfit: 'safariA', light: { side: -1, rim: '#c8ff90' }, grade: ['#b8ff80', 0.05],
    act: () => [[S0.leaf, 'awe'], [EV.lf_dark, 'scared'], [EV.lf_panic, 'shock'], [EV.lf_store, 'grin'], [EV.lf_chl, 'awe'], [EV.lf_green, 'laugh']],
    pose: (t, u, b) => { const walk = t < EV.lf_store - 0.3 ? t * 9 : undefined, pat = t > EV.lf_store - 0.2 && t < EV.lf_store + 0.5, jump = t > EV.lf_green ? Math.max(0, Math.sin((t - EV.lf_green) * 7)) * 60 * Math.exp(-(t - EV.lf_green) * 1.4) : 0;
      const x = lerp(860, 690, clamp((t - S0.leaf) / (EV.lf_store - S0.leaf - 0.3)));
      return Object.assign(b, { x, y: 1556 - jump, s: 0.66, flip: true, walk, look: pat ? [-0.9, 0.2] : t > EV.lf_green ? [0, -0.3] : [-0.6, -0.2], hand: pat ? [175, -250 + Math.sin(t * 30) * 12] : t > EV.lf_green ? [130, -380] : [140, -260], handF: t > EV.lf_green ? [-110, -330] : [-120, -205], tailUp: t > EV.lf_store, rot: Math.sin(t * 40) * 0.04 * panicK(t) }); },
    hud: t => { infoPlate(t, EV.lf_chl - 0.1, S1.leaf - 0.05, { kind: 'swap', title: 'ЧАЙНЫЙ ЛИСТ', a: 'НА СОЛНЦЕ', b: 'В ТЕНИ', ia: (s, tt) => teaLeaf(0, 6, 0.36, 0.5, { col: '#9a9a3a' }), ib: (s, tt) => { glow(0, 0, 50, 'rgba(160,255,60,1)', 0.6); teaLeaf(0, 6, 0.36, 0.5, { col: '#4ae014' }); }, tb: EV.lf_green }); },
    cam: () => [[S0.leaf, 640, 1180, 0.3], [EV.lf_panic, 630, 1200, 0.32], [EV.lf_store, 610, 1220, 0.34], [EV.lf_green - 0.2, 600, 1180, 0.3]]
  };
  TRANS_IN.leaf = { a: 0.1, b: 0.7, runA: 1, fx(k, t, A, B) {       // нырок в жилку: кадр приближается к жилке листа, она раскрывается листовидным окном внутрь клеток
    const e = sm(k), zA = 1 + e * 2.2; drawBuf(A, zA, 540, 960, 1);
    const w = lerp(20, 1400, e * e), h = lerp(60, 2300, e * e); const p = new Path2D(); p.moveTo(540, 960 - h / 2); p.quadraticCurveTo(540 + w, 960, 540, 960 + h / 2); p.quadraticCurveTo(540 - w, 960, 540, 960 - h / 2); p.closePath();
    inPath(p, () => drawBuf(B, 1.4 - e * 0.4, 540, 960));
    scr(() => { ctx.save(); ctx.lineWidth = 10 + 30 * (1 - e); ctx.strokeStyle = 'rgba(40,110,20,' + (1 - e * 0.8) + ')'; ctx.stroke(p); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(200,255,140,' + (0.8 - e * 0.6) + ')'; ctx.stroke(p); ctx.restore();
      for (let i = 0; i < 8; i++) { const yy = 960 - h / 2 + (i + 0.5) * h / 8, wx = w * 0.9 * Math.sin((i + 0.5) / 8 * 3.14); pencil([[540, yy], [540 + wx, yy - 60]], { w: 3, col: '#3a8a1a', a: 0.6 * (1 - e), pass2: false }); pencil([[540, yy], [540 - wx, yy - 60]], { w: 3, col: '#3a8a1a', a: 0.6 * (1 - e), pass2: false }); } });
  } };
})();
