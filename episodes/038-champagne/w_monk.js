/* 038 — `monk`: «Монаху Периньону дали погреб аббатства и задание: избавиться от пузырей!»
   Овилле, 1668: готический погреб аббатства — нервюрные своды, витраж с гроздью (главный свет: цветной луч сквозь пыль), стеллажи с бочками,
   свечи в нишах, распятие-силуэт не рисуем (без религиозных символов крупно) — вместо него герб аббатства с гроздью.
   Слева Дом Периньон (чёрная ряса, тонзура) пробует вино из серебряной чаши-тастевена; аббат с посохом вручает Тому огромный ключ от погреба.
   На «задание» разворачивается свиток «УБРАТЬ ПУЗЫРИ» (на пюпитре), на «избавиться» Том-бенедиктинец черпает пузыри ситом из чана, на «пузырей!» лопает
   пузырь лапой — брызги. Плашка «ПУЗЫРИ: ЧУДО → БРАК». Переход В сцену: две дубовые створки с коваными петлями закрываются и распахиваются. */
(() => {
  EV.mk_name = wtw('s3', 'Периньону');
  EV.mk_cellar = wtw('s3', 'погреб');
  EV.mk_task = wtw('s3', 'задание:');
  EV.mk_rid = wtw('s3', 'избавиться');
  EV.mk_bub = wtw('s3', 'пузырей!');
  SHAKES.push([EV.mk_bub + 0.1, 0.1, 4]);
  KEYW.push('задание:', 'пузырей!');
  const scrollK = t => sm(clamp((t - EV.mk_task + 0.05) / 0.45)), skimK = t => t > EV.mk_rid - 0.1 && t < EV.mk_bub - 0.05 ? Math.sin((t - EV.mk_rid) * 7) : 0;

  function vaults(t) {                                                    // дальний план: нервюрные своды, витраж, герб
    const bg = rect(-700, 150, 2600, 1500, { wash: '#4a3e34', washA: 1, line: false, key: 38900 }); shadeG(bg.path, 0, 150, 0, 1500, '#1a120c', 0.55);
    for (let r = 0; r < 26; r++) for (let c = 0; c < 22; c++) { const bx = -600 + c * 110 + (r % 2) * 55, by = 160 + r * 56; rect(bx, by, 106, 52, { wash: lerpC('#6a5a4a', '#5a4a3a', ((r * 7 + c * 3) % 5) / 5), washA: 0.55, w: 1.2, col: '#2a2018', a: 0.6 }); }   // кладка
    for (const ax of [-200, 540, 1280]) { pencil(spline([[ax - 380, 1300], [ax - 380, 700], [ax - 200, 380], [ax, 260]], false, 14), { w: 22, col: '#7a6a58', pass2: false }); pencil(spline([[ax + 380, 1300], [ax + 380, 700], [ax + 200, 380], [ax, 260]], false, 14), { w: 22, col: '#7a6a58', pass2: false });   // нервюры
      pencil(spline([[ax - 380, 700], [ax, 520], [ax + 380, 700]], false, 10), { w: 12, col: '#6a5a48', a: 0.8, pass2: false }); ell(ax, 262, 26, 20, { wash: '#8a7a64', washA: 1, w: 2, col: '#2a2018' }); }
    push(540, 640, 1); const wnd = blob(spline([[-140, 260], [-140, -100], [0, -260], [140, -100], [140, 260]], false, 14), { wash: '#2a3a5a', washA: 1, w: 8, col: '#2a2018', key: 38905 });   // витраж с гроздью
    const cols = ['#c8384a', '#3a6ac8', '#e8c040', '#5a9a4a', '#8a4ab0']; for (let i = 0; i < 18; i++) { const r = rng(38906 + i); const px = -110 + (i % 4) * 74, py = -140 + Math.floor(i / 4) * 86; poly([[px, py], [px + 70, py + 10], [px + 60, py + 80], [px - 6, py + 70]], { wash: cols[i % 5], washA: 0.85, w: 3, col: '#1a1410' }); }
    for (let i = 0; i < 9; i++) { const r = Math.floor(i / 3), c = i % 3; ell(-30 + c * 30 + r * 14, -20 + r * 28, 15, 15, { wash: '#8a3ab0', washA: 1, w: 2, col: '#1a0a24' }); } glow(0, 0, 200, 'rgba(255,230,190,1)', 0.35); pop();
    push(1000, 560, 1); const sh = blob([[-70, -80], [70, -80], [70, 20], [0, 90], [-70, 20]], { wash: '#8a2a2a', washA: 1, w: 3, col: '#2a0a0a', key: 38910 }); shadeG(sh.path, -70, 0, 70, 0, '#3a0a0a', 0.4);   // герб аббатства
    for (let i = 0; i < 6; i++) ell(-16 + (i % 3) * 16 + Math.floor(i / 3) * 8, -30 + Math.floor(i / 3) * 18, 9, 9, { wash: '#e8c040', washA: 1, w: 1.2, col: '#5a3a08' }); pop();
  }
  function racks(t) {                                                     // средний план: стеллажи с бочками, свечи в нишах, Периньон и аббат
    for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) { const bx = -260 + i * 190 + row * 95, by = 1120 - row * 200; if (bx > 420 && bx < 980 && row === 0) continue;
      push(bx, by, 0.6); const b = ell(0, 0, 110, 90, { wash: '#6a4424', washA: 1, w: 2.6, col: '#1e0e04', key: 38920 + row * 10 + i }); shadeG(b.path, 0, -90, 0, 90, '#1e0e04', 0.5); for (const r2 of [40, 75]) ell(0, 0, r2, r2 * 0.82, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#3a3a42' });
      ell(0, 0, 14, 12, { wash: '#2a1408', washA: 1, w: 1.4 }); txt(String(1660 + row * 3 + i), 0, -44, 16, { font: 'Hand', col: '#e8d8b8', align: 'center' }); pop(); }
    rect(-500, 1180, 1500, 26, { wash: '#4a3020', washA: 1, w: 2, col: '#1a0e06' }); rect(-500, 980, 1500, 22, { wash: '#4a3020', washA: 1, w: 2, col: '#1a0e06' });
    for (const [cx, cy] of [[-80, 880], [960, 880]]) { rect(cx - 8, cy, 16, 70, { wash: '#f0e6c8', washA: 1, w: 1.4, col: '#6a5a3a' }); ell(cx, cy - 8, 9, 18, { wash: '#ffcf6a', washA: 1, line: false }); glow(cx, cy - 12, 120, 'rgba(255,200,120,1)', 0.45); }
    const per = t > EV.mk_name - 0.1 && t < EV.mk_cellar; human(330, 1400, 0.95, t, { body: '#1e1a18', bodyD: '#0a0806', legs: '#1e1a18', hair: '#5a4a3a', face: per ? 'smile' : 'calm', armL: 'down', armR: 'hold', hat: 'hood', hatCol: '#1e1a18', seed: 38930, long: 1 });   // Дом Периньон
    push(420, 1060, 1.1); ell(0, 0, 34, 10, { wash: '#d8d8e0', washA: 1, w: 2, col: '#4a4a52' }); ell(0, -2, 28, 6, { wash: CHM.pink, washA: 1, line: false }); pencil([[34, 0], [52, -8]], { w: 4, col: '#c8c8d0', pass2: false }); pop();   // серебряная чаша-тастевен
    if (per) { txt('Дом Периньон', 362, 1040, 30, { font: 'Hand', col: '#fff0d0', align: 'center' }); hudBox('подпись Периньон', 252, 1012, 472, 1050); }
    human(520, 1400, 0.95, t, { body: '#3a2a4a', bodyD: '#1a1024', legs: '#3a2a4a', hair: '#cfcfcf', beard: 'long', face: t > EV.mk_cellar ? 'grin' : 'calm', armL: 'down', armR: t > EV.mk_cellar - 0.1 && t < EV.mk_task + 0.3 ? 'point' : 'hold', prop: 'stick', hat: 'hood2', hatCol: '#3a2a4a', seed: 38931, flip: -1, long: 1 });   // аббат с посохом
  }
  function vat(t) {                                                       // чан с вином, пюпитр со свитком-заданием, ключ
    push(300, 1560, 0.75); ell(0, 20, 220, 30, { wash: '#000000', washA: 0.3, line: false }); const v = blob([[-200, 0], [-210, -200], [210, -200], [200, 0]], { wash: '#7a4a24', washA: 1, w: 3, col: '#1e0e04', key: 38940 }); shadeG(v.path, -210, 0, 210, 0, '#1e0e04', 0.5); hatch(v.path, v.bb, { gap: 18, a: 0.25, col: '#2a1408', ang: 1.57, key: 38941, w: 1.6 });
    for (const y of [-40, -160]) pencil([[-206, y], [206, y]], { w: 8, col: '#3a3a42', pass2: false }); ell(0, -200, 210, 30, { wash: CHM.pink, washA: 1, w: 3, col: '#5a2a1a' });
    const skim = t > EV.mk_rid - 0.1; for (let i = 0; i < 22; i++) { const r = rng(38942 + i), ph = (t * (0.5 + r() * 0.6) + r()) % 1, gone = skim ? clamp((t - EV.mk_rid - r() * 0.8) / 0.3) : 0; if (gone >= 1) continue;
      ell(-180 + r() * 360, -200 - ph * 40, 10 + r() * 10, 9 + r() * 9, { wash: '#ffffff', washA: 0.5 * (1 - gone), w: 1.6, col: '#fff0f0', a: 1 - gone }); }
    pop();
    push(530, 1500, 0.8); pencil([[0, 0], [0, -300]], { w: 12, col: '#4a2e18', pass2: false }); poly([[-120, -290], [120, -330], [120, -270], [-120, -230]], { wash: '#5a3a20', washA: 1, w: 2.4, col: '#1a0e06' });   // пюпитр
    const sk = scrollK(t); if (sk > 0) { push(0, -300, 1, -0.1); const h = 30 + 200 * sk; rect(-110, -h, 220, h, { wash: '#efe0b8', washA: 1, w: 2.2, col: '#6a5030' }); for (const yy of [-h, 0]) ell(0, yy, 120, 12, { wash: '#c8a870', washA: 1, w: 2, col: '#4a3010' });
      if (sk > 0.6) { txt('ЗАДАНИЕ', 0, -h + 50, fitSize('ЗАДАНИЕ', 32, 'Osw', 190), { font: 'Osw', col: '#5a2a10', align: 'center' }); txt('убрать', 0, -h + 96, 30, { font: 'Hand', col: '#3a2010', align: 'center' }); txt('пузыри!', 0, -h + 136, fitSize('пузыри!', 36, 'Hand', 190), { font: 'Hand', col: '#c82a1a', align: 'center' }); hudBox('свиток задание', -110, -h, 110, 0); }
      pop(); } pop();
  }
  function front(t) {                                                     // передний план: край бочки, связка ключей на гвозде, свеча
    const bb = blob(spline([[-200, 2000], [-170, 1620], [-60, 1540], [100, 1560], [190, 1680], [210, 2000]], false, 10), { wash: '#4a2c14', washA: 1, w: 3, col: '#100602', key: 38960 }); shadeG(bb.path, -200, 0, 210, 0, '#100602', 0.55); hatch(bb.path, bb.bb, { gap: 22, a: 0.25, col: '#1a0a04', ang: 0.1, key: 38961, w: 2 });
    for (const y of [1640, 1790]) pencil(spline([[-180, y + 40], [0, y - 10], [200, y + 30]], false, 6), { w: 12, col: '#4a4a52', pass2: false });
    push(1180, 1700, 1); rect(-14, -140, 28, 140, { wash: '#f0e6c8', washA: 1, w: 2, col: '#6a5a3a' }); ell(0, -150, 12, 24, { wash: '#ffcf6a', washA: 1, line: false }); glow(0, -150, 160, 'rgba(255,200,120,1)', 0.4); pop();
  }
  PROPS.bigKeyP = () => { ell(0, -150, 34, 34, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#8a7a4a' }); pencil([[0, -116], [0, 20]], { w: 12, col: '#8a7a4a', pass2: false }); rect(0, -10, 34, 12, { wash: '#8a7a4a', washA: 1, w: 1.6, col: '#3a2a08' }); rect(0, 10, 24, 12, { wash: '#8a7a4a', washA: 1, w: 1.6, col: '#3a2a08' }); };   // ключ от погреба
  WORLD.monk = (t, u, cat) => {
    lay(18, () => { vaults(t); shaft(540, 700, 300, 1400, 0.3, 'rgba(255,220,180,1)', 0.22); motes(28, [200, 600, 900, 1500], '#ffe8c8', t, 38970, { sp: 3, sz: 2.6, a: 0.5, wob: 14 }); });
    lay(3, () => { racks(t); haze('#2a1e14', 0.07); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#6a5a48', washA: 1, w: 2, col: '#2a2014', key: 38975 }); for (let i = 0; i < 12; i++) pencil([[-800 + i * 240, 1500], [-900 + i * 260, 2000]], { w: 2, col: '#3a3024', a: 0.5, pass2: false });
      lightPool(560, 1560, 620, 130, 'rgba(255,222,180,1)', 0.38); vat(t); cat(); castShadow(800, 1660, 240, 120, 0.55, 0.26); });
    lay(0.7, () => { front(t); moodDark(600, 1050, 600, 1450, '#0c0806', 0.34); });
  };
  DIR.monk = {
    outfit: 'benA', light: { side: -1, rim: '#ffd8a0' }, grade: ['#ffd8b0', 0.05],
    act: () => [[S0.monk, 'talk'], [EV.mk_cellar, 'smug'], [EV.mk_task, 'surprised'], [EV.mk_rid, 'determined'], [EV.mk_bub, 'grin']],
    pose: (t, u, b) => { const key = t > EV.mk_cellar - 0.1 && t < EV.mk_task + 0.2, skim = t > EV.mk_rid - 0.15 && t < EV.mk_bub - 0.05, pop2 = t > EV.mk_bub - 0.05, sk = skimK(t);
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: key ? [-0.5, -0.3] : skim ? [-0.7, 0.6] : pop2 ? [-0.6, 0.4] : [-0.4, 0],
        hand: key ? [150, -320] : skim ? [190 + sk * 20, -200 + Math.abs(sk) * 20] : pop2 ? [190, -230] : [140, -260], handF: pop2 ? [-120, -300] : [-120, -205],
        prop: key ? 'bigKeyP' : skim ? 'sieveP' : undefined, propAng: skim ? 0.7 + sk * 0.2 : 0, tailUp: t > EV.mk_bub }); },
    afterCat: (t, u, P) => { if (t > EV.mk_bub && t < EV.mk_bub + 0.9) { const q = (t - EV.mk_bub) / 0.9; for (let i = 0; i < 12; i++) { const an = i / 12 * 6.28; ell(P.x - 230 * P.s + Math.cos(an) * q * 90, P.y - 230 * P.s + Math.sin(an) * q * 90, 7 * (1 - q), 7 * (1 - q), { wash: '#fff4f0', washA: 0.9, line: false }); } } },
    hud: t => { infoPlate(t, EV.mk_rid - 0.1, S1.monk - 0.05, { kind: 'swap', title: 'ПУЗЫРИ В 1668-м', a: 'ЧУДО', b: 'БРАК', ia: (s, tt) => { for (let i = 0; i < 5; i++) ell(-20 + i * 10, 10 - i * 8, 8, 8, { wash: '#fffbe8', washA: 0.6, w: 1.6, col: '#c8a840' }); }, ib: (s, tt) => { for (let i = 0; i < 5; i++) ell(-20 + i * 10, 10 - i * 8, 8, 8, { wash: '#fffbe8', washA: 0.6, w: 1.6, col: '#c8a840' }); pencil([[-30, -30], [30, 30]], { w: 6, col: '#c82a1a', pass2: false }); pencil([[30, -30], [-30, 30]], { w: 6, col: '#c82a1a', pass2: false }); }, tb: EV.mk_bub }); },
    cam: () => [[S0.monk, 600, 1190, 0.29], [EV.mk_task, 590, 1200, 0.3], [EV.mk_rid, 620, 1210, 0.31], [S1.monk, 630, 1200, 0.31]]
  };
  TRANS_IN.monk = { a: 0.2, b: 0.6, runA: 1, fx(k, t, A, B) {             // дубовые створки с коваными петлями захлопываются над прошлым и распахиваются в погреб аббатства
    const cl = k < 0.5 ? sm(k / 0.5) : 1 - sm((k - 0.5) / 0.5); drawBuf(k < 0.5 ? A : B, 1, 540, 960);
    scr(() => { for (const sd of [-1, 1]) { const w = 560 * cl, x0 = sd < 0 ? 0 : 1080 - w; if (w < 2) continue; const d = rect(x0, 0, w, 1920, { wash: '#5a3a1e', washA: 1, w: 4, col: '#1a0e04', key: 38990 + sd }); shadeG(d.path, x0, 0, x0 + w, 0, '#1a0e04', 0.4);
      for (let i = 1; i < 5; i++) pencil([[x0 + w * i / 5, 0], [x0 + w * i / 5, 1920]], { w: 3, col: '#2a1608', a: 0.7, pass2: false });
      for (const y of [300, 960, 1620]) { pencil([[x0, y], [x0 + w, y]], { w: 26, col: '#2a2a30', pass2: false }); for (let j = 0; j < 5; j++) ell(x0 + w * (j + 0.5) / 5, y, 7, 7, { wash: '#5a5a62', washA: 1, w: 1.4, col: '#0a0a0e' }); }
      if (w > 200) { const rx = sd < 0 ? x0 + w - 60 : x0 + 60; ell(rx, 960, 40, 40, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#3a3a42' }); } } });
  } };
})();
