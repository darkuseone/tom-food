/* 037 — `song`: «Через триста лет порошок уже взбивают венчиком — и устраивают битвы пены. / Но побеждала белая пена, а не зелёная! Чаши для этого — чёрные.»
   Сунский павильон днём: за ним туманные горы в духе сунского свитка, водопад, слива в цвету, ручей с камнями. «Битва чая» (доуча): два соперника взбивают чай в чёрных чашах,
   судья на помосте с кистью и гонгом, слуга с длинноносым кувшином у жаровни. Том — сунский мастер (сине-бирюзовый халат, футоу): на «порошок» сыплет порошок в чашу, на «взбивают»
   взбивает — пена светлеет до белой; «битвы» — удар гонга, соперники взбивают быстрее; «белая» — у Тома и соперника слева пена белая, судья поднимает белый флажок;
   «зелёная» — у соперника справа пена зеленоватая, он роняет венчик; «чёрные» — Том поднимает чёрную чашу с «заячьей шерстью» на глазури — белое на чёрном.
   Главный свет — дневной, слева сверху (луч сквозь навес), всё от него. Переход В сцену: вихрь венчика — старый кадр закручивается в воронку, новый раскручивается. */
(() => {
  EV.sg_powder = wtw('s2', 'порошок');
  EV.sg_whisk = wtw('s2', 'взбивают');
  EV.sg_battle = wtw('s2', 'битвы');
  EV.sg_white = wtw('s3', 'белая');
  EV.sg_green = wtw('s3', 'зелёная!');
  EV.sg_black = wtw('s3', 'чёрные.');
  SHAKES.push([EV.sg_battle + 0.05, 0.16, 6], [EV.sg_green + 0.2, 0.1, 3]);
  KEYW.push('битвы', 'белая', 'чёрные.');
  const whiteK = t => sm(clamp((t - EV.sg_whisk - 0.4) / (EV.sg_white - EV.sg_whisk - 0.4)));   // пена Тома светлеет по мере взбивания

  function back(t) {                                                // сине-зелёный пейзаж-свиток (цинлюй): малахитовые горы с лазурными вершинами, водопад, птицы, сад со сливами, ручей
    vgrad(-600, 1500, ['#e8d8b0', '#f4e6c4', '#f0dcb0']); glow(180, 180, 380, 'rgba(255,240,200,1)', 0.35);
    const peaks = [[-200, 860, 520, '#5a9a7a', '#3a7aa0'], [180, 900, 760, '#3a8070', '#2a5a8a'], [520, 880, 600, '#4a9078', '#3a6a9a'], [900, 900, 820, '#2a6a62', '#24507a'], [1260, 880, 560, '#5a9a7a', '#3a7aa0']];
    for (const [px, py, ph, pc, pt] of peaks) { const m = blob([[px - 260, py + 200], [px - 140, py - ph * 0.5], [px - 60, py - ph * 0.8], [px, py - ph], [px + 70, py - ph * 0.75], [px + 160, py - ph * 0.45], [px + 280, py + 200]], { wash: pc, washA: 0.92, w: 2.2, col: '#1a3a38', key: 37600 + px });
      shadeG(m.path, 0, py - ph, 0, py - ph * 0.3, pt, 0.7); shadeG(m.path, px - 200, 0, px + 200, 0, '#0a2a28', 0.35); hatch(m.path, m.bb, { gap: 9, a: 0.16, col: '#0a2a28', ang: 1.3, key: 37601 + px, w: 1.2 });
      pencil(spline([[px - 60, py - ph * 0.8], [px, py - ph], [px + 70, py - ph * 0.75]], false, 6), { w: 3, col: '#c8a040', a: 0.7, pass2: false });
      for (let k = 0; k < 5; k++) { const tx = px - 100 + k * 50, ty = py - ph * (0.25 + k * 0.09); pencil([[tx, ty], [tx, ty - 30]], { w: 2, col: '#1a2a1a', pass2: false }); ell(tx, ty - 34, 14, 8, { wash: '#1a4a2a', washA: 0.85, line: false }); } }
    for (let i = 0; i < 4; i++) { const fy = ((t * 260 + i * 140) % 560); pencil([[905 + i * 6, 260 + fy * 0.2], [908 + i * 6, 820]], { w: 4, col: '#ffffff', a: 0.6, pass2: false }); } ell(910, 830, 70, 16, { wash: '#ffffff', washA: 0.55, line: false });
    for (let i = 0; i < 5; i++) { const by = 420 - i * 40, bx = 200 + ((t * 30 + i * 160) % 900); pencil([[bx - 10, by], [bx, by + 5 + Math.sin(t * 9 + i) * 3], [bx + 10, by]], { w: 2, col: '#2a2a2a', pass2: false }); }
    for (let i = 0; i < 2; i++) { const my = 760 + i * 110; blob([[-300, my], [200, my - 40], [700, my + 10], [1300, my - 30], [1300, my + 50], [-300, my + 50]], { wash: '#fff8e8', washA: 0.22, line: false }); }
    const gr = rect(-400, 1000, 2000, 700, { wash: '#7a9a58', washA: 1, w: 0, line: false, key: 37615 }); shadeG(gr.path, 0, 1000, 0, 1500, '#3a5a2a', 0.4); hatch(gr.path, gr.bb, { gap: 11, a: 0.16, col: '#2a4a1a', ang: 0.15, key: 37616, w: 1.2 });
    const st = blob([[-300, 1080], [300, 1020], [700, 1060], [1300, 1000], [1300, 1120], [-300, 1140]], { wash: '#5aa0b4', washA: 0.95, w: 2, col: '#1a4a5a', key: 37620 }); shadeG(st.path, 0, 1000, 0, 1140, '#2a6a80', 0.4); for (let i = 0; i < 8; i++) pencil([[-200 + i * 180 + ((t * 40) % 180), 1060 + (i % 2) * 20], [-140 + i * 180 + ((t * 40) % 180), 1060 + (i % 2) * 20]], { w: 2, col: '#ffffff', a: 0.65, pass2: false });
    for (const [rx, ry, rr] of [[40, 1100, 60], [640, 1090, 44], [1020, 1110, 70]]) { const r = blob([[rx - rr, ry + 20], [rx - rr * 0.6, ry - rr * 0.6], [rx + rr * 0.4, ry - rr * 0.7], [rx + rr, ry + 20]], { wash: '#8a8478', washA: 1, w: 2, col: '#2a2a24', key: 37630 + rx }); shadeG(r.path, rx - rr, 0, rx + rr, 0, '#2a2a24', 0.45); }
    for (const [bx, by] of [[150, 1160], [460, 1180], [820, 1170]]) for (let k = 0; k < 7; k++) { const r = rng(37635 + bx + k); ell(bx + (r() - 0.5) * 90, by - r() * 40, 26, 18, { wash: k % 2 ? '#3a6a2a' : '#4a7a34', washA: 1, w: 1.4, col: '#1a3a10' }); }
  }
  function pavilion(t) {                                            // навес павильона, колонны, слива в цвету, судья на помосте с гонгом
    const ter = poly([[-400, 1030], [1500, 1030], [1700, 1800], [-600, 1800]], { wash: '#b8a888', washA: 1, w: 2, col: '#3a3020', key: 37638 }); shadeG(ter.path, 0, 1030, 0, 1800, '#5a4a30', 0.35); for (let i = 0; i < 9; i++) pencil([[-400 + i * 240, 1030], [-600 + i * 290, 1800]], { w: 1.6, col: '#6a5a40', a: 0.5, pass2: false }); for (let j = 0; j < 4; j++) pencil([[-500, 1090 + j * 150], [1600, 1090 + j * 150]], { w: 1.6, col: '#6a5a40', a: 0.5, pass2: false });
    rect(-400, 980, 1900, 14, { wash: '#a8381e', washA: 1, w: 2, col: '#2a0804' }); rect(-400, 1026, 1900, 10, { wash: '#a8381e', washA: 1, w: 1.6, col: '#2a0804' }); for (let i = 0; i < 24; i++) { const bx = -380 + i * 80; rect(bx, 980, 12, 50, { wash: '#8a2a14', washA: 1, w: 1.2, col: '#2a0804' }); if (i % 2) poly([[bx + 30, 1000], [bx + 46, 1012], [bx + 30, 1024], [bx + 14, 1012]], { wash: '#2a6a5a', washA: 1, w: 1, col: '#0a2a1a' }); }
    for (const cx of [60, 1020]) { const c = rect(cx - 36, -300, 72, 1500, { wash: '#7a3a24', washA: 1, w: 2.6, col: '#2a0e04', key: 37640 + cx }); shadeG(c.path, cx - 36, 0, cx + 36, 0, '#2a0e04', 0.5); }
    const roof = poly([[-500, 120], [1600, 120], [1400, -60], [-300, -60]], { wash: '#3a3a40', washA: 1, w: 3, col: '#0a0a10', key: 37650 }); shadeG(roof.path, 0, -60, 0, 120, '#000000', 0.4); for (let i = 0; i < 30; i++) pencil([[-460 + i * 70, 118], [-280 + i * 60, -58]], { w: 2, col: '#5a5a62', a: 0.6, pass2: false });
    rect(-500, 110, 2100, 30, { wash: '#a8482a', washA: 1, w: 2, col: '#2a0e04' }); for (let i = 0; i < 20; i++) rect(-480 + i * 110, 140, 40, 24, { wash: '#2a6a5a', washA: 1, w: 1.2, col: '#0a2a1a' });
    for (const lx of [200, 860]) { pencil([[lx, 164], [lx, 200]], { w: 2, col: '#3a2a1a', pass2: false }); const lb = ell(lx, 236, 30, 38, { wash: '#e8c060', washA: 1, w: 2, col: '#6a3a08', key: 37645 + lx }); shadeG(lb.path, lx - 30, 0, lx + 30, 0, '#a05a10', 0.4); for (let k = -1; k <= 1; k++) pencil([[lx + k * 14, 202], [lx + k * 16, 270]], { w: 1.2, col: '#a05a10', a: 0.6, pass2: false }); pencil([[lx, 274], [lx, 300]], { w: 3, col: '#c8201a', pass2: false }); }
    push(1060, 380, 1); for (let b = 0; b < 5; b++) { const a = 2.3 + b * 0.35; pencil(spline([[0, 0], [Math.cos(a) * 160, Math.sin(a) * 110], [Math.cos(a) * 320, Math.sin(a) * 200 + 30]], false, 6), { w: 12 - b * 1.5, col: '#3a2418', pass2: false });
      for (let k = 0; k < 6; k++) { const r = rng(37660 + b * 6 + k), fx = Math.cos(a) * (100 + k * 40) + r() * 20, fy = Math.sin(a) * (70 + k * 26) + r() * 20; for (let p = 0; p < 5; p++) ell(fx + Math.cos(p * 1.26) * 9, fy + Math.sin(p * 1.26) * 9, 8, 8, { wash: k % 2 ? '#f8e0e8' : '#ffffff', washA: 0.95, w: 1, col: '#c87a8a' }); ell(fx, fy, 4, 4, { wash: '#e8b040', washA: 1, line: false }); } } pop();
    for (let i = 0; i < 10; i++) { const r = rng(37670 + i), px = (r() * 1300 + t * 40) % 1300 - 100, py = (r() * 900 + t * 60 * (0.5 + r())) % 1000 + 200; ell(px, py, 6, 4, { wash: '#f8d8e0', washA: 0.85, w: 1, col: '#c87a8a' }); }
    push(330, 1090, 1); const dais = rect(-170, 0, 340, 60, { wash: '#6a3a24', washA: 1, w: 2.4, col: '#1a0a04', key: 37680 }); shadeG(dais.path, -170, 0, 170, 0, '#000000', 0.35); rect(-120, -30, 240, 30, { wash: '#8a5a34', washA: 1, w: 2, col: '#1a0a04' });
    human(-30, 0, 0.9, t, { body: '#4a2a5a', bodyD: '#24122e', legs: '#24122e', hair: '#1a1410', face: t > EV.sg_green ? 'smile' : t > EV.sg_battle ? 'grin' : 'calm', armL: t > EV.sg_white && t < EV.sg_green + 1 ? 'up' : 'hold', armR: 'hold', seed: 37681, beard: 1 }); cnHat(-30, 0, 0.9, 'futou');
    if (t > EV.sg_white) { const k = popK(t, EV.sg_white, 0.4); push(-110, -300, k); pencil([[0, 0], [0, -90]], { w: 4, col: '#3a2418', pass2: false }); poly([[0, -90], [70, -76 + Math.sin(t * 8) * 6], [0, -56]], { wash: '#ffffff', washA: 1, w: 2, col: '#5a5a5a' }); pop(); }
    push(120, -80, 1); pencil([[-60, -200], [-60, 40]], { w: 6, col: '#3a2418', pass2: false }); pencil([[60, -200], [60, 40]], { w: 6, col: '#3a2418', pass2: false }); pencil([[-70, -200], [70, -200]], { w: 8, col: '#3a2418', pass2: false });
    const gs = t > EV.sg_battle ? Math.sin((t - EV.sg_battle) * 30) * 0.12 * Math.exp(-(t - EV.sg_battle) * 3) : 0; push(0, -110, 1, gs); const g = ell(0, 0, 50, 50, { wash: '#c8a04a', washA: 1, w: 3, col: '#4a3008', key: 37685 }); shadeG(g.path, -50, -50, 50, 50, '#6a4a08', 0.45); ell(0, 0, 18, 18, { wash: '#e8c870', washA: 1, w: 1.6 }); if (t > EV.sg_battle && t < EV.sg_battle + 1) glow(0, 0, 120, 'rgba(255,220,120,1)', 0.5 * (1 - (t - EV.sg_battle))); pop(); pop();
    pop();
  }
  function contest(t) {                                             // соперники за столом: чёрные чаши, венчики; правый проигрывает (зеленоватая пена), слуга с кувшином у жаровни
    const fast = t > EV.sg_battle ? 2 : 1, lose = t > EV.sg_green;
    human(290, 1204, 0.86, t, { body: '#e8e0c8', bodyD: '#a89878', legs: '#3a3a3a', hair: '#1a1410', face: t > EV.sg_white ? 'grin' : 'calm', armL: 'hold', armR: 'hold', seed: 37720 }); cnHat(290, 1204, 0.86, 'futou');
    human(490, 1204, 0.86, t, { body: '#5a7a4a', bodyD: '#2a3a20', legs: '#2a2a24', hair: '#1a1410', face: lose ? 'shock' : t > EV.sg_battle ? 'angry' : 'calm', armL: 'hold', armR: lose ? 'down' : 'hold', seed: 37721, flip: -1 }); cnHat(490, 1204, 0.86, 'futou', -1);
    push(390, 1204, 1); const tb = rect(-200, -150, 400, 22, { wash: '#4a2414', washA: 1, w: 2.4, col: '#140604', key: 37700 }); shadeG(tb.path, 0, -150, 0, -128, '#000000', 0.4); for (const lx of [-180, 170]) rect(lx, -128, 14, 128, { wash: '#3a1a0a', washA: 1, w: 1.4 });
    for (const [bx, wh, key] of [[-100, 1, 37701], [100, lose ? 0 : 0.5, 37702]]) { matchaBowl(bx, -205, 0.5, t, { key, white: wh > 0.7, zig: 1 }); if (!(bx > 0 && lose)) chasen(bx + Math.sin(t * 14 * fast + bx) * 12, -250, 0.42, 0.2 * Math.sin(t * 14 * fast + bx), { key: key + 10 }); }
    if (lose) { const q = clamp((t - EV.sg_green) / 0.5); chasen(150 + q * 40, -130 - Math.sin(q * 3) * 30, 0.36, 1.4 * q, { key: 37715 }); }
    pop();
    push(130, 1220, 0.8); for (const lx of [-50, 0, 50]) pencil([[lx * 0.6, -80], [lx, 0]], { w: 8, col: '#3a2a1a', pass2: false }); const br = blob([[-70, -110], [-60, -70], [60, -70], [70, -110]], { wash: '#5a4a3a', washA: 1, w: 2, col: '#0a0604', key: 37730 }); glow(0, -110, 90, 'rgba(255,140,50,1)', 0.4);
    const ew = blob([[-34, -110], [-40, -170], [-24, -210], [24, -210], [40, -170], [34, -110]], { wash: '#d8d8c8', washA: 1, w: 2, col: '#3a3a2a', key: 37731 }); shadeG(ew.path, -40, 0, 40, 0, '#6a6a5a', 0.4); pencil(spline([[34, -170], [80, -200], [100, -240]], false, 5), { w: 6, col: '#d8d8c8', pass2: false }); pencil(spline([[-36, -190], [-70, -170], [-50, -130]], false, 5), { w: 4, col: '#3a3a2a', pass2: false });
    for (let s = 0; s < 2; s++) { const q = (t * 0.6 + s / 2) % 1; pencil([[100, -246 - q * 80], [104 + Math.sin(t * 3) * 8, -300 - q * 80]], { w: 4, col: '#ffffff', a: 0.4 * (1 - q), pass2: false }); } pop();
  }
  function table(t) {                                               // стол Тома: чёрная чаша (пена зелёная → белая), лакированная коробочка с порошком, ложечка, полотенце
    const k = whiteK(t), lifted = t > EV.sg_black - 0.3;
    push(560, 1500, 1); ell(0, 8, 260, 30, { wash: '#000000', washA: 0.3, line: false }); const tb = rect(-260, -16, 520, 28, { wash: '#4a2414', washA: 1, w: 2.6, col: '#140604', key: 37740 }); shadeG(tb.path, 0, -16, 0, 12, '#000000', 0.4); hatch(tb.path, tb.bb, { gap: 9, a: 0.2, col: '#1a0804', ang: 0.02, key: 37741, w: 1.2 }); for (const lx of [-240, 220]) rect(lx, 12, 20, 200, { wash: '#3a1a0a', washA: 1, w: 1.6 });
    if (!lifted) { matchaBowl(0, -60, 0.5, t, { key: 37745, white: k > 0.55, zig: t > EV.sg_whisk ? 1 : 0 }); if (k > 0.1 && k <= 0.55) ell(0, -62, 64, 12, { wash: '#f6f2e4', washA: k * 1.6, line: false }); }
    const cad = rect(-230, -70, 70, 56, { wash: '#1a1012', washA: 1, w: 2, col: '#000000', key: 37746 }); shadeG(cad.path, -230, 0, -160, 0, '#000000', 0.3); ell(-195, -70, 35, 9, { wash: '#2a1a1e', washA: 1, w: 1.6 }); pencil(spline([[-220, -44], [-200, -50], [-180, -40]], false, 4), { w: 2, col: '#c8a050', pass2: false });
    pencil([[150, -26], [240, -40]], { w: 5, col: MT.bamboo, pass2: false }); rect(120, -22, 110, 12, { wash: '#f4f0e4', washA: 1, w: 1.2, col: '#8a8a7a' });
    if (t > EV.sg_powder && t < EV.sg_powder + 1.1) { const q = t - EV.sg_powder; for (let i = 0; i < 20; i++) { const r = rng(37750 + i); ell(-40 + r() * 80 + q * 30 * (r() - 0.5), -110 - q * 120 * r(), 4 + q * 10 * r(), 4 + q * 10 * r(), { wash: MT.g, washA: 0.5 * (1 - q), line: false }); } }
    pop();
  }
  function front(t) {                                               // передний план: ветка сливы сверху, стопка чёрных чаш и подставка с венчиком внизу, падающие лепестки
    push(-40, 120, 1.5, 0.2); pencil(spline([[0, 0], [160, 80], [320, 60], [420, 140]], false, 8), { w: 16, col: '#2a1a10', pass2: false }); for (let k = 0; k < 7; k++) { const fx = 60 + k * 55, fy = 40 + Math.sin(k * 1.7) * 40; for (let p = 0; p < 5; p++) ell(fx + Math.cos(p * 1.26) * 12, fy + Math.sin(p * 1.26) * 12, 11, 11, { wash: '#ffffff', washA: 0.95, w: 1.2, col: '#c87a8a' }); ell(fx, fy, 5, 5, { wash: '#e8b040', washA: 1, line: false }); } pop();
    push(1210, 1830, 1.3); for (let i = 0; i < 3; i++) matchaBowl(0, -i * 46, 0.42, t, { key: 37760 + i, white: 1 }); pop();
    push(-40, 1880, 1.3); const tr = rect(-120, -40, 300, 30, { wash: '#8a1a1a', washA: 1, w: 2.4, col: '#2a0404', key: 37770 }); shadeG(tr.path, -120, 0, 180, 0, '#000000', 0.3); chasen(60, -50, 0.5, 0, { key: 37771 }); pop();
  }
  WORLD.song = (t, u, cat) => {
    lay(14, () => { back(t); }); lay(5, () => { pavilion(t); });
    lay(3, () => { contest(t); motes(16, [-100, 300, 1200, 1300], '#fff8e8', t, 37780, { sp: 8, sz: 3, a: 0.5, wob: 20 }); });
    lay(1, () => { const fl = rect(-800, 1520, 2700, 700, { wash: '#8a6a4a', washA: 1, w: 2, col: '#2a1a0a', key: 37790 }); for (let i = 0; i < 12; i++) pencil([[-800, 1540 + i * 60], [1900, 1540 + i * 60]], { w: 2, col: '#5a3a1a', a: 0.4, pass2: false });
      shaft(200, 300, 420, 1600, -0.35, 'rgba(255,248,220,1)', 0.16); lightPool(560, 1520, 560, 120, 'rgba(255,240,210,1)', 0.35); table(t); cat(); castShadow(830, 1660, 240, 110, 0.6, 0.24); });
    lay(0.7, () => { front(t); moodDark(540, 1000, 600, 1500, '#20180c', 0.3); });
  };
  DIR.song = {
    outfit: 'songA', light: { side: -1, rim: '#fff4d8' }, grade: ['#fff0d0', 0.05],
    act: () => [[S0.song, 'talk'], [EV.sg_powder, 'proud'], [EV.sg_battle, 'grin'], [EV.sg_white, 'proud'], [EV.sg_green, 'sideeye'], [EV.sg_black, 'smug']],
    pose: (t, u, b) => { const lifted = t > EV.sg_black - 0.3, wsk = t > EV.sg_whisk - 0.1 && !lifted, pw = t > EV.sg_powder - 0.2 && t < EV.sg_whisk - 0.1;
      const hx = lifted ? 150 : wsk ? 185 + Math.sin(t * 16) * 14 : pw ? 175 : 130, hy = lifted ? -290 : wsk ? -175 : pw ? -230 : -240;
      return Object.assign(b, { x: 775, y: 1650, s: 1.15, flip: true, look: lifted ? [-0.2, 0.1] : [-0.55, 0.45], hand: [hx, hy], handF: [-120, -205], prop: lifted ? 'bowlW' : wsk ? 'chasenP' : undefined, tailUp: t > EV.sg_white }); },
    afterCat: (t, u, P) => { if (t > EV.sg_powder - 0.2 && t < EV.sg_whisk - 0.1) { push(P.x - 175 * P.s, P.y - 230 * P.s, P.s * 0.8, -0.6); rect(-30, -24, 60, 48, { wash: '#1a1012', washA: 1, w: 2, col: '#000000' }); pop(); }
      if (t > EV.sg_black) { const k = popK(t, EV.sg_black, 0.4); for (let i = 0; i < 5; i++) { const a = i * 1.26 + t; glow(P.x - 150 * P.s + Math.cos(a) * 60, P.y - 300 * P.s + Math.sin(a) * 24, 18, 'rgba(255,255,240,1)', 0.5 * k); } } },
    hud: t => { infoPlate(t, EV.sg_powder - 0.2, EV.sg_battle + 0.2, { kind: 'swap', title: 'ЧАЙ ГОТОВЯТ', a: 'ВАРЯТ', b: 'ВЗБИВАЮТ', ia: (s, tt) => INGR_C37.cake(s, tt), ib: (s, tt) => INGR_C37.whisk(s, tt), tb: EV.sg_whisk + 0.1 }); },
    cam: () => [[S0.song, 560, 1140, 0.22], [EV.sg_battle, 580, 1170, 0.26], [EV.sg_white, 610, 1200, 0.3], [EV.sg_black, 640, 1230, 0.34]]
  };
  TRANS_IN.song = { a: 0.15, b: 0.6, runA: 1, fx(k, t, A, B) {      // вихрь венчика: прошлый кадр закручивается в воронку, новый раскручивается из неё
    const e = sm(k); drawBuf(B, 0.7 + 0.3 * e, 540, 960, 1, null, 0, 0, (1 - e) * -2.2);
    if (e < 1) drawBuf(A, 1 - 0.75 * e, 540, 960, 1 - e, null, 0, 0, e * 2.6);
    scr(() => { for (let i = 0; i < 60; i++) { const r = rng(37800 + i), a = r() * 6.283 + t * 6 + e * 6, d = (1 - e) * 700 * r() + 40; ell(540 + Math.cos(a) * d, 960 + Math.sin(a) * d * 0.9, 4 + r() * 8, 4 + r() * 8, { wash: i % 2 ? '#e4f6a8' : '#ffffff', washA: 0.8 * Math.sin(e * 3.14), line: false }); } });
  } };
})();
