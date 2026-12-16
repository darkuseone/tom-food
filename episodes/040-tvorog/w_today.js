/* 040 — `today`: «А сегодня TikTok делает из творога мороженое и лепёшки. / Продажи в США — плюс 20 % за год: заводы не успевают!»
   Светлая кухня блогера: кольцевая лампа (главный свет), телефон на штативе с красной точкой «REC», мятная плитка, полки с банками,
   холодильник со стеклянной дверцей, полный ведёрок творога. Том-блогер (мятное худи) машет в камеру; на «мороженое» жмёт кнопку
   блендера — розовая масса крутится, рядом вырастает лоток с шариками мороженого; на «лепёшки» достаёт лопаткой золотую лепёшку;
   на «плюс 20 %» — плашка-цифра; на «заводы не успевают» ведёрки в холодильнике исчезают одно за другим, на дверце — «РАЗОБРАЛИ»,
   за окном завод дымит вовсю, грузовик уезжает. Переход В сцену: в центре вспыхивает экран телефона с новой сценой и разрастается до кадра. */
(() => {
  EV.td_tt = wtw('s9', 'TikTok');
  EV.td_ice = wtw('s9', 'мороженое');
  EV.td_flat = wtw('s9', 'лепёшки.');
  EV.td_sales = wtw('s10', 'Продажи');
  EV.td_20 = wtw('s10', 'плюс');
  EV.td_fact = wtw('s10', 'заводы');
  EV.td_late = wtw('s10', 'успевают!');
  SHAKES.push([EV.td_20 + 0.1, 0.12, 5], [EV.td_late, 0.1, 3]);
  KEYW.push('мороженое', '20 %');
  const spin = t => (t > EV.td_ice - 0.1 && t < EV.td_flat - 0.1) ? 1 : 0;
  const gone = (t, i) => t > EV.td_fact + i * 0.14;

  function outside(t) {                                                   // за окном: город днём, молочный завод с трубой, грузовик
    vgrad(-200, 1300, ['#6ab0e8', '#a8d4f0', '#e8f4f8']); rect(-800, 850, 2700, 600, { wash: '#b8c8a8', washA: 1, line: false });
    for (let i = 0; i < 3; i++) { const cx = ((t * 14 + i * 600) % 2000) - 400; ell(cx, 260 + i * 70, 160, 40, { wash: '#ffffff', washA: 0.8, line: false }); }
    for (let i = 0; i < 6; i++) { const bx = -300 + i * 220, bh = 200 + (i % 3) * 90; const b = rect(bx, 860 - bh, 180, bh, { wash: ['#c8d4e0', '#b0c0d0', '#d8e0e8'][i % 3], washA: 1, w: 1.6, col: '#5a6a7a', key: 42800 + i }); shadeG(b.path, bx, 0, bx + 180, 0, '#7a8a9a', 0.3); windows(bx + 14, 860 - bh + 20, 152, bh - 40, 4, Math.max(2, Math.round(bh / 80)), 42810 + i, 0.3, '#ffe8a0', '#8ab8e0', 0.8); }
    push(760, 850, 0.7); const fc = rect(-200, -260, 400, 260, { wash: '#e8e4dc', washA: 1, w: 2.2, col: '#4a4a4a', key: 42820 }); shadeG(fc.path, -200, 0, 200, 0, '#8a8a8a', 0.3); for (let k = 0; k < 4; k++) poly([[-200 + k * 100, -260], [-150 + k * 100, -320], [-100 + k * 100, -260]], { wash: '#c8c4bc', washA: 1, w: 1.6, col: '#4a4a4a' });   // завод с пилообразной крышей
    rect(-150, -180, 300, 60, { wash: '#2a5aa8', washA: 1, w: 1.6, col: '#0a1a3a' }); ell(-90, -150, 20, 20, { wash: '#ffffff', washA: 1, line: false }); rect(120, -560, 40, 300, { wash: '#c8c0b8', washA: 1, w: 2, col: '#4a4a4a' });
    const busy = t > EV.td_fact ? 1.8 : 1; for (let k = 0; k < 4; k++) { const ph = (t * 0.3 * busy + k / 4) % 1; ell(140 + ph * 100, -580 - ph * 300, 30 + ph * 60, 24 + ph * 44, { wash: '#ffffff', washA: 0.7 * (1 - ph), line: false }); } pop();
    const tx = t > EV.td_fact ? lerp(640, 1300, clamp((t - EV.td_fact) / 1.8)) : 640; push(tx, 856, 0.45); rect(-120, -120, 170, 110, { wash: '#f4f4f4', washA: 1, w: 2, col: '#3a3a3a' }); rect(50, -90, 70, 80, { wash: '#2a5aa8', washA: 1, w: 2, col: '#0a1a3a' }); for (const wx of [-80, 80]) ell(wx, 0, 20, 20, { wash: '#1a1a1a', washA: 1, w: 1.6, col: '#000000' }); pop();   // грузовик
  }
  function kitchen(t) {                                                   // стена кухни: мятная плитка, окно на завод, полки с банками, холодильник со стеклом (слева, виден под карточкой)
    ctx.save(); const hole = new Path2D(); hole.rect(-800, -400, 2700, 2300); hole.rect(540, 470, 420, 380); ctx.clip(hole, 'evenodd');
    ctx.fillStyle = '#cfeee4'; ctx.fillRect(-800, -400, 2700, 2300); for (let r2 = 0; r2 < 24; r2++) for (let c = 0; c < 22; c++) rect(-700 + c * 100 + (r2 % 2) * 50, 200 + r2 * 50, 96, 46, { wash: '#e4f8f0', washA: 0.5, w: 1, col: '#9ad0c0', a: 0.5 }); ctx.restore();
    const wl = rect(-800, 1380, 2700, 70, { wash: '#a8d8c8', washA: 1, w: 1.6, col: '#5a9a88' }); shadeG(wl.path, 0, 1380, 0, 1450, '#3a7a68', 0.3);   // плинтус-фартук
    rect(540, 470, 420, 380, { wash: 'rgba(0,0,0,0)', washA: 0, w: 12, col: '#ffffff' }); pencil([[750, 470], [750, 850]], { w: 8, col: '#ffffff', pass2: false }); pencil([[570, 500], [650, 620]], { w: 10, col: '#ffffff', a: 0.3, pass2: false });   // окно
    for (let i = 0; i < 3; i++) { const px = 600 + i * 140; blob([[px - 20, 880], [px - 26, 836], [px + 26, 836], [px + 20, 880]], { wash: '#e8a080', washA: 1, w: 1.6, col: '#6a3a2a', key: 42790 + i }); for (let k = 0; k < 5; k++) blob([[px, 836], [px - 22 + k * 11, 786 - (k % 2) * 18], [px - 12 + k * 11, 780 - (k % 2) * 18]], { wash: '#5aa04a', washA: 1, w: 1, col: '#1a4a1a' }); }   // травы
    rect(530, 868, 440, 18, { wash: '#ffffff', washA: 1, w: 1.6, col: '#8aa8a0' });
    for (let s2 = 0; s2 < 2; s2++) { const sy = 420 + s2 * 170; rect(-200, sy, 700, 16, { wash: '#d8b890', washA: 1, w: 2, col: '#6a4a2a' });   // полки с банками (видны над холодильником)
      for (let i = 0; i < 7; i++) { const r = rng(42830 + s2 * 7 + i), jx = -180 + i * 96, jh = 60 + r() * 40; rect(jx, sy - jh, 58, jh, { wash: 'rgba(230,245,250,0.6)', washA: 1, w: 1.6, col: '#6a8a9a', key: 42840 + s2 * 7 + i }); rect(jx, sy - jh * 0.6, 58, jh * 0.6, { wash: ['#e8c070', '#c8742a', '#f4f0e0', '#8a5a3a', '#e85a4a', '#f8e8c0', '#7aa04a'][i], washA: 0.9, line: false }); rect(jx - 4, sy - jh - 12, 66, 14, { wash: '#c8a060', washA: 1, w: 1.2, col: '#5a3a1a' }); } }
    push(320, 1380, 1); const fr = rect(-200, -760, 400, 760, { wash: '#e8eef2', washA: 1, w: 3, col: '#5a6a7a', key: 42860 }); shadeG(fr.path, -200, 0, 200, 0, '#8a98a8', 0.4);   // холодильник со стеклянной дверцей
    rect(-176, -736, 352, 560, { wash: '#eaf6ff', washA: 1, w: 3, col: '#8aa0b0' }); lightPool(0, -470, 170, 260, 'rgba(230,250,255,1)', 0.25);
    for (let s2 = 0; s2 < 3; s2++) { const sy = -560 + s2 * 180; pencil([[-176, sy], [176, sy]], { w: 4, col: '#b8c8d4', pass2: false });
      for (let i = 0; i < 4; i++) { const idx = s2 * 4 + i; if (gone(t, idx)) { ell(-120 + i * 82, sy - 4, 26, 5, { wash: '#c8d8e0', washA: 0.7, line: false }); continue; } quarkTub(-122 + i * 82, sy - 2, 0.3, t, { key: 42870 + idx, label: '' }); } }
    pencil([[-176, -736], [176, -176]], { w: 8, col: '#ffffff', a: 0.25, pass2: false }); pencil([[150, -560], [150, -380]], { w: 10, col: '#8a98a8', pass2: false });   // блик стекла, ручка
    rect(-176, -150, 352, 130, { wash: '#dfe6ea', washA: 1, w: 2, col: '#6a7a8a' }); rect(-60, -100, 120, 10, { wash: '#8a98a8', washA: 1, line: false });
    if (t > EV.td_late - 0.15) { const k = popK(t, EV.td_late - 0.15, 0.4); push(80, -420, k, -0.1); rect(-150, -40, 300, 80, { wash: '#e83a3a', washA: 1, w: 3, col: '#5a0a0a' }); txt('РАЗОБРАЛИ', 0, 4, fitSize('РАЗОБРАЛИ', 46, 'Osw', 270), { font: 'Osw', col: '#ffffff', align: 'center' }); hudBox('td_sold', -150, -40, 150, 40); pop(); }
    pop();
  }
  function ringLamp(t) {                                                  // кольцевая лампа на стойке с телефоном в центре — главный свет, «REC» мигает
    push(560, 1440, 1); pencil([[0, 0], [0, -470]], { w: 9, col: '#2a2a2a', pass2: false }); pencil([[0, 0], [-70, 10]], { w: 6, col: '#2a2a2a', pass2: false }); pencil([[0, 0], [70, 10]], { w: 6, col: '#2a2a2a', pass2: false });
    const rl = Math.sin(t * 0.7) * 0.02; glow(0, -600, 260, 'rgba(255,250,240,1)', 0.32); pencil(ellPts(0, -600, 130, 130, rl, 0, 48), { w: 24, col: '#ffffff', pass2: false }); pencil(ellPts(0, -600, 142, 142, 0, 0, 48), { w: 3, col: '#9aa0a8', pass2: false }); pencil(ellPts(0, -600, 118, 118, 0, 0, 48), { w: 3, col: '#9aa0a8', pass2: false });
    const ph = rect(-36, -662, 72, 124, { wash: '#16161c', washA: 1, w: 3, col: '#000000', key: 42960 }); void ph; ell(-14, -640, 10, 10, { wash: '#2a2a3a', washA: 1, w: 2, col: '#5a5a6a' }); ell(-14, -640, 4, 4, { wash: '#4a6aaa', washA: 1, line: false });
    if (Math.sin(t * 5) > 0) ell(18, -644, 7, 7, { wash: '#ff2a2a', washA: 1, line: false }); pencil([[-36, -560], [36, -560]], { w: 6, col: '#3a3a3a', pass2: false });
    pop();
  }
  function counter(t) {                                                   // мраморная столешница: блендер, лоток мороженого, плитка со сковородой и лепёшками, ведёрко творога
    push(560, 1440, 1); ell(0, 14, 700, 28, { wash: '#000000', washA: 0.25, line: false });
    const tp = rect(-700, 0, 1400, 40, { wash: '#f4f4f2', washA: 1, w: 3, col: '#5a5a5a', key: 42900 }); shadeG(tp.path, 0, 0, 0, 40, '#a8a8a8', 0.35); for (let i = 0; i < 7; i++) { const r = rng(42901 + i); pencil(spline([[-660 + i * 200, 6 + r() * 20], [-580 + i * 200, 20 + r() * 10], [-500 + i * 200, 8 + r() * 20]], false, 8), { w: 1.6, col: '#a8a8b0', a: 0.6, pass2: false }); }   // прожилки мрамора
    const cb = rect(-680, 40, 1360, 300, { wash: '#4a8a7a', washA: 1, w: 3, col: '#1a3a30', key: 42910 }); shadeG(cb.path, 0, 40, 0, 340, '#1a3a30', 0.45); for (let i = 0; i < 4; i++) { rect(-660 + i * 335, 60, 320, 260, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#1a3a30' }); rect(-520 + i * 335, 90, 40, 8, { wash: '#d8c8a0', washA: 1, w: 1, col: '#5a4a2a' }); }
    pop();
    blender40(480, 1440, 0.86, t, { key: 42920, spin: spin(t) });
    if (spin(t)) for (let i = 0; i < 5; i++) { const r = rng(42925 + i), ph = (t * 3 + r()) % 1; ell(480 + (r() - 0.5) * 90 + Math.sin(t * 9 + i) * 20, 1180 - ph * 90, 5, 5, { wash: '#f4b8c8', washA: 1 - ph, line: false }); }   // брызги из блендера
    push(345, 1440, 0.82); rect(-90, -16, 180, 16, { wash: '#2a2a2e', washA: 1, w: 2, col: '#0a0a0a' }); ell(0, -16, 70, 8, { wash: '#e85a2a', washA: 0.5 + 0.2 * Math.sin(t * 6), line: false });   // плитка со сковородой
    const pan = ell(0, -30, 96, 20, { wash: '#3a3a40', washA: 1, w: 2.4, col: '#0a0a0a', key: 42955 }); shadeG(pan.path, -96, 0, 96, 0, '#000000', 0.3); pencil([[96, -30], [190, -46]], { w: 12, col: '#1a1a1a', pass2: false });
    flatbread(-24, -34, 0.36, t, { key: 42957 }); if (t < EV.td_flat) flatbread(10, -40, 0.42, t, { key: 42956 });
    for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; pencil(spline([[-30 + i * 30, -50 - ph * 60], [-20 + i * 30 + Math.sin(t * 3 + i) * 14, -80 - ph * 80], [-30 + i * 30, -110 - ph * 100]], false, 8), { w: 4, col: '#ffffff', a: 0.45 * (1 - ph), pass2: false }); } pop();
    if (t > EV.td_ice + 0.5) { const k = popK(t, EV.td_ice + 0.5, 0.45); push(400, 1484, 0.6 * k); rect(-100, -60, 200, 60, { wash: '#f4f8fc', washA: 1, w: 2.2, col: '#5a6a7a', key: 42930 });   // лоток мороженого
      for (let i = 0; i < 4; i++) { ell(-66 + i * 44, -66 - (i % 2) * 10, 28, 24, { wash: ['#f4b8c8', '#fff0f4', '#f4b8c8', '#e8a8c0'][i], washA: 1, w: 1.6, col: '#a85a70' }); ell(-74 + i * 44, -76 - (i % 2) * 10, 8, 5, { wash: '#ffffff', washA: 0.8, line: false }); } ell(-56, -92, 7, 7, { wash: '#c82a4a', washA: 1, line: false }); ell(30, -100, 7, 7, { wash: '#c82a4a', washA: 1, line: false }); pop(); }
    lightPool(430, 1450, 420, 80, 'rgba(255,250,240,1)', 0.3);
  }
  function hearts(t) {                                                    // сердечки и лайки взлетают от телефона на лампе
    if (t < EV.td_tt) return; const boost = t > EV.td_ice ? 1.6 : 1; for (let i = 0; i < 10; i++) { const r = rng(42970 + i), ph = (t * 0.45 * boost + r()) % 1, x = 560 - 50 + r() * 100 + Math.sin(t * 2 + i) * 30, y = 820 - ph * 420;
      push(x, y, 0.6 + ph * 0.4); blob([[0, 14], [-18, -2], [-14, -16], [0, -8], [14, -16], [18, -2]], { wash: i % 3 ? '#ff3a6a' : '#ffffff', washA: 0.9 * (1 - ph), w: 1, col: '#a80a3a' }); pop(); }
  }
  function front(t) {                                                     // передний план: монстера слева внизу, кружка капучино с паром справа
    push(-60, 2060, 1.3); for (let i = 0; i < 4; i++) { const an = -1.9 + i * 0.32 + Math.sin(t + i) * 0.03; push(0, -200, 1, an); const lf = blob([[0, 0], [160, -70], [300, 0], [160, 70]], { wash: '#2a7a4a', washA: 1, w: 2, col: '#0a3a1a', key: 42980 + i }); shadeG(lf.path, 0, 0, 300, 0, '#0a3a1a', 0.35); for (let k = 0; k < 3; k++) ell(100 + k * 60, (k % 2 ? 1 : -1) * 22, 14, 6, { wash: '#cfeee4', washA: 1, line: false }); pop(); } pencil([[0, 0], [0, -200]], { w: 10, col: '#2a5a3a', pass2: false }); pop();
    push(1060, 2020, 1.2); const cp = blob([[-80, 0], [-90, -120], [90, -120], [80, 0]], { wash: '#f4f4f0', washA: 1, w: 2.4, col: '#5a5a5a', key: 42990 }); shadeG(cp.path, -90, 0, 90, 0, '#9a9a9a', 0.35); ell(0, -120, 90, 16, { wash: '#c8945a', washA: 1, w: 1.6, col: '#5a3a1a' }); pencil(spline([[-20, -124], [0, -132], [20, -124], [0, -116], [-20, -124]], false, 10), { w: 3, col: '#ffffff', pass2: false });
    for (let i = 0; i < 2; i++) { const ph = (t * 0.5 + i * 0.5) % 1; pencil(spline([[-10 + i * 20, -140 - ph * 60], [Math.sin(t * 2 + i) * 20, -170 - ph * 80], [-10 + i * 20, -200 - ph * 100]], false, 8), { w: 4, col: '#ffffff', a: 0.5 * (1 - ph), pass2: false }); } pop();
  }
  WORLD.today = (t, u, cat) => {
    lay(16, () => { outside(t); haze('#e8f4f8', 0.08); });
    lay(4, () => { kitchen(t); });
    lay(2, () => { ringLamp(t); hearts(t); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#d8c8b0', washA: 1, w: 2, col: '#5a4a3a', key: 43000 }); for (let i = 0; i < 12; i++) pencil([[-800 + i * 240, 1500], [-1100 + i * 300, 2200]], { w: 2, col: '#a89880', a: 0.5, pass2: false });
      counter(t); cat(); castShadow(730, 1660, 250, 150, 0.5, 0.22); });
    lay(0.7, () => { front(t); motes(10, [-200, 500, 1300, 1500], '#ffffff', t, 43010, { sp: 1, sz: 2, a: 0.3, wob: 14 }); });
  };
  DIR.today = {
    outfit: 'blogT', light: { side: -1, rim: '#ffffff' }, grade: ['#c8f0e0', 0.04],
    act: () => [[S0.today, 'grin'], [EV.td_ice, 'proud'], [EV.td_flat, 'smug'], [EV.td_sales, 'talk'], [EV.td_20, 'awe'], [EV.td_late, 'laugh']],
    pose: (t, u, b) => { const wave = t < EV.td_ice - 0.15, press = spin(t), flat = t > EV.td_flat - 0.15 && t < EV.td_sales, shrug = t > EV.td_late - 0.1, pt = t > EV.td_20 - 0.1 && t < EV.td_fact;
      return Object.assign(b, { x: 720, y: 1650, s: 1.15, flip: true, look: wave ? [-0.9, 0.1] : press ? [-0.7, 0.5] : pt ? [-0.3, -0.8] : [-0.2, 0],
        hand: wave ? [150, -330 + Math.sin(t * 12) * 20] : press ? [200, -215] : flat ? [140, -320] : pt ? [50, -390] : shrug ? [170, -300] : [110, -220],
        handF: shrug ? [-170, -300] : [-96, -210], prop: flat ? 'flatP' : null, propAng: flat ? -0.2 : 0, tailUp: shrug || pt }); },
    hud: t => { infoPlate(t, EV.td_20 - 0.05, S1.today - 0.15, { kind: 'num', title: 'ПРОДАЖИ ТВОРОГА В США', big: '+20 %', sub: 'за год (52 недели до июня 2025)', y: 520 }); },
    cam: () => [[S0.today, 540, 1150, 0.28], [EV.td_ice, 500, 1180, 0.32], [EV.td_20, 560, 1150, 0.3], [S1.today, 580, 1160, 0.31]]
  };
  TRANS_IN.today = { a: 0.05, b: 0.62, runA: 1, fx(k, t, A, B) {        // в центре загорается экран телефона с новой сценой и разрастается до кадра
    drawBuf(A, 1 + 0.08 * k, 540, 960); const g = sm(clamp(k / 0.95)), w = lerp(200, 1180, g * g), h = w * 2.0, x0 = 540 - w / 2, y0 = 960 - h / 2, R = lerp(34, 0, g);
    scr(() => { ctx.save(); ctx.fillStyle = '#0a0a0e'; ctx.beginPath(); ctx.roundRect(x0 - 14, y0 - 14, w + 28, h + 28, R + 12); ctx.fill(); ctx.restore(); });
    const C = new Path2D(); C.roundRect(x0, y0, w, h, R); inPath(C, () => drawBuf(B, lerp(0.3, 1, g), 540, 960));
    scr(() => { ctx.save(); ctx.globalAlpha = 1 - g; ctx.fillStyle = '#0a0a0e'; ctx.beginPath(); ctx.roundRect(540 - 40, y0 + 10, 80, 18, 9); ctx.fill(); ctx.fillStyle = 'rgba(255,40,80,0.9)'; ctx.beginPath(); ctx.arc(x0 + w - 30, y0 + 40, 10, 0, 6.283); ctx.fill(); ctx.restore(); }); } };
})();
