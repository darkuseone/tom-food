/* 041 — `hook`: «Я ем спагетти болоньезе. А мэр Болоньи говорит: это фейк! Кто врёт? / Откусим историю!»
   ВАУ-кадр: макро — вилка во весь экран накручивает спагетти в чугунной сковороде рагу: соус булькает, падает снег пармезана, пар;
   на «болоньезе» вилка поднимает блестящее гнездо прямо в камеру — пролёт сквозь него в ночную Болонью: красные портики, фонарь
   над столиком (главный свет), вдали две башни. Том-турист (фартук) с вилкой; за соседним столиком синьор читает газету «LA VOCE DEI PORTICI»;
   на «мэр Болоньи» он опускает газету — на первой полосе мэр и тарелка спагетти; на «фейк!» на тарелку в газете бьёт красный штамп FAKE,
   у Тома макаронина свисает с вилки; «Кто врёт?» — Том щурится в камеру; «Откусим историю!» — втягивает макаронину, брызги соуса. */
(() => {
  EV.hk_lift = wtw('h1', 'болоньезе.') - 0.1;
  EV.hk_out = wtw('h1', 'мэр') - 0.2;
  EV.hk_paper = wtw('h1', 'Болоньи');
  EV.hk_fake = wtw('h1', 'фейк!');
  EV.hk_who = wtw('h1', 'Кто');
  EV.hk_bite = EV.h2;
  SHAKES.push([EV.hk_lift + 0.05, 0.12, 5], [EV.hk_fake + 0.08, 0.14, 6], [EV.hk_bite + 0.15, 0.1, 4]);
  KEYW.push('фейк!', 'болоньезе.');
  const outK = t => clamp((t - EV.hk_out) / 0.5), paperK = t => sm(clamp((t - EV.hk_paper + 0.1) / 0.45)), slurp = t => clamp((t - EV.hk_bite - 0.05) / 0.5);

  function macro(t) {                                                     // ВАУ: сковорода рагу во весь кадр, вилка крутит спагетти, подъём в камеру
    const fo = outK(t); if (fo >= 1) return; const a = 1 - sm(clamp(fo * 1.6 - 0.5)), sc = 1 + 2.6 * fo * fo, CX = 560, CY = 900;
    scr(() => { ctx.globalAlpha = a; ctx.save(); ctx.translate(CX, CY); ctx.scale(sc, sc); ctx.translate(-CX, -CY);
      const g0 = ctx.createRadialGradient(540, 980, 60, 540, 980, 1200); g0.addColorStop(0, '#3a1408'); g0.addColorStop(1, '#0a0402'); ctx.fillStyle = g0; ctx.fillRect(-300, -300, 1700, 2600);
      push(540, 1180, 1); const pn = ell(0, 0, 700, 560, { wash: '#1e1e24', washA: 1, w: 4, col: '#050508', key: 41700 }); metalG(pn.path, -200, -200, 760, '#5a5a64', '#22222a', '#060608', 0.7);
      ell(0, -10, 650, 510, { wash: '#4a1408', washA: 1, line: false }); pop();
      const rot = t * 4.2, lift = sm(clamp((t - EV.hk_lift) / 0.6)), fx = 560, fy = 1080 - lift * 420, fs = 1 + lift * 0.8;
      ctx.save(); const cl = new Path2D(); cl.ellipse(540, 1170, 650, 510, 0, 0, 6.283); ctx.clip(cl);
      const bed = (n, k0, w) => { for (let i = 0; i < n; i++) { const r = rng(k0 + i), a0 = r() * 6.283, cx0 = 540 + (r() - 0.5) * 1000, cy0 = 1170 + (r() - 0.5) * 820, rr = 90 + r() * 170, pts = [];   // кольца-петли спагетти, как в настоящей сковороде
        for (let k = 0; k < 6; k++) { const a = a0 + k * 0.55; pts.push([cx0 + Math.cos(a) * rr, cy0 + Math.sin(a) * rr * 0.7]); }
        const pull = lift * clamp(1 - Math.hypot(cx0 - fx, cy0 - fy) / 760) * 0.55; for (const p of pts) { p[0] = lerp(p[0], fx, pull); p[1] = lerp(p[1], fy + 60, pull); }
        spagStr(pts, w, { key: k0 + 100 + i * 2 }); } };
      bed(56, 41710, 13);
      for (const [x, y, rx, ry, k] of [[560, 1250, 270, 160, 41830], [360, 1030, 150, 90, 41840], [750, 1380, 170, 100, 41850], [300, 1420, 120, 70, 41860]]) raguTop(x, y, rx, ry, t, k);
      bed(14, 41760, 12); ctx.restore();
      for (let i = 0; i < 6; i++) { const bp = (t * 1.3 + i * 0.19) % 1, r = rng(41880 + i), bx = 200 + r() * 700, by = 950 + r() * 560; ell(bx, by - bp * 8, 10 + bp * 30, 5 + bp * 14, { wash: CBO.sauceL, washA: 0.45 * (1 - bp), w: 2, col: CBO.sauceD }); }
      push(fx, fy, fs); for (let i = 0; i < 16; i++) { const ph = rot + i * 0.42, rr = 64 + i * 8; const pts = []; for (let k = 0; k < 7; k++) { const an = ph + k * 0.5; pts.push([Math.cos(an) * rr, Math.sin(an) * rr * 0.36 + i * 4]); }
        spagStr(pts, 14, { key: 41890 + i * 2 }); }
      raguTop(0, -34, 130, 48, t, 41930); basil(24, -74, 1.7, -0.4, 41935); parmSnow(-90, -80, 180, 40, 16, 41936);
      const fk = rect(-14, -700, 28, 640, { wash: '#c8ccd2', washA: 1, w: 2, col: '#3a3e48', key: 41938 }); metalG(fk.path, -4, -360, 320, '#ffffff', '#c8ccd2', '#5a5e68', 0.6); for (let i = 0; i < 4; i++) rect(-40 + i * 22, -70, 12, 70, { wash: '#dde0e6', washA: 1, w: 1.4, col: '#3a3e48' }); pop();
      parmSnow(160, 200, 760, 1500, 46, 41780, t, 1); steamW(560, 760, 600, t, 4, 41790, 0.32);
      glow(380, 640, 160, 'rgba(255,210,150,1)', 0.18); ctx.restore(); });
  }
  function sky(t) {                                                       // ночное небо, звёзды, две башни Болоньи
    vgrad(-500, 1300, ['#0a0e24', '#1a2244', '#3a3050']); for (let i = 0; i < 60; i++) { const r = rng(41800 + i); ell(-300 + r() * 1700, -400 + r() * 1000, 1.6, 1.6, { wash: '#ffffff', washA: 0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i)), line: false }); }
    ell(880, 380, 44, 44, { wash: '#f8f0d8', washA: 0.9, line: false }); glow(880, 380, 140, 'rgba(255,240,210,1)', 0.25);
    for (const [x, w, h, lean] of [[600, 74, 700, 0], [720, 60, 430, 0.07]]) { push(x, 1100, 1, lean); const tw = rect(-w / 2, -h, w, h, { wash: '#4a2a22', washA: 1, w: 2, col: '#1a0a08', key: 41820 + x }); shadeG(tw.path, w / 2, 0, -w / 2, 0, '#1a0a08', 0.5);
      hatch(tw.path, tw.bb, { gap: 10, a: 0.15, col: '#1a0a08', ang: 1.4, key: 41822 + x, w: 1 }); rect(-w / 2 - 8, -h - 20, w + 16, 22, { wash: '#5a3a2a', washA: 1, w: 1.6, col: '#1a0a08' });
      for (let k = 0; k < 5; k++) rect(-6, -h + 80 + k * 160, 12, 26, { wash: '#ffcf7a', washA: 0.85, line: false }); pop(); }
    glow(600, 400, 120, 'rgba(255,200,140,1)', 0.16); for (let i = 0; i < 6; i++) { const r = rng(41845 + i); ell(-200 + r() * 1500, 1090 + r() * 60, 40 + r() * 30, 18, { wash: '#ffcf7a', washA: 0.22, line: false }); }
    for (let i = 0; i < 9; i++) { const r = rng(41840 + i), bx = -400 + i * 230, bh = 260 + r() * 200; const bd = rect(bx, 1160 - bh, 210, bh + 400, { wash: '#2a1a1e', washA: 1, w: 1.6, col: '#0a0406', key: 41850 + i }); windows(bx + 20, 1200 - bh, 170, bh - 80, 3, 3, 41860 + i, 0.5, '#ffcf7a', '#ffb060', 0.8); }
  }
  function portico(t) {                                                   // красные портики: арки, колонны, фонари, люди
    const holes = new Path2D(); holes.rect(-900, 160, 2900, 1500); for (let i = 0; i < 6; i++) { const ax = -560 + i * 400; holes.moveTo(ax - 150, 1660); holes.lineTo(ax - 150, 560); holes.arc(ax, 560, 150, Math.PI, 0, false); holes.lineTo(ax + 150, 1660); holes.closePath(); }
    ctx.save(); ctx.clip(holes, 'evenodd'); const wl = rect(-900, 160, 2900, 1500, { wash: CBO.terra, washA: 1, w: 2, col: CBO.terraD, key: 41900 }); shadeG(wl.path, 540, 160, 540, 1400, '#3a1408', 0.5); hatch(wl.path, wl.bb, { gap: 14, a: 0.08, col: CBO.terraD, ang: 0.3, key: 41901, w: 1 });
    for (let i = 0; i < 14; i++) { const r = rng(41902 + i); pencil([[-800 + r() * 2700, 180 + r() * 300], [-780 + r() * 2700, 220 + r() * 300]], { w: 1.4, col: '#5a2010', a: 0.5, pass2: false }); }
    ctx.restore();
    for (let i = 0; i < 6; i++) { const ax = -560 + i * 400; ctx.save(); const arc = new Path2D(); arc.moveTo(ax - 150, 1600); arc.lineTo(ax - 150, 560); arc.arc(ax, 560, 150, Math.PI, 0); arc.lineTo(ax + 150, 1600); arc.closePath();
      const ag = ctx.createLinearGradient(0, 560, 0, 1600); ag.addColorStop(0, 'rgba(20,8,16,0.55)'); ag.addColorStop(1, 'rgba(20,8,16,0.1)'); ctx.fillStyle = ag; ctx.fill(arc); ctx.restore(); pencil(spline([[ax - 150, 560], [ax - 106, 454], [ax, 410], [ax + 106, 454], [ax + 150, 560]], false, 10), { w: 6, col: '#e8a060', a: 0.8, pass2: false });
      const col = rect(ax + 150, 520, 100, 1100, { wash: '#d8784a', washA: 1, w: 2.4, col: CBO.terraD, key: 41910 + i }); shadeG(col.path, ax + 250, 0, ax + 150, 0, '#5a2010', 0.55); rect(ax + 136, 500, 128, 30, { wash: '#e89060', washA: 1, w: 2, col: CBO.terraD });
      push(ax, 520, 0.9); pencil([[0, -120], [0, -40]], { w: 3, col: '#2a1a0a', pass2: false }); poly([[-24, -40], [24, -40], [16, 10], [-16, 10]], { wash: '#ffd890', washA: 1, w: 2, col: '#3a2a10' }); glow(0, -10, 70, 'rgba(255,210,130,1)', 0.45); pop(); }
    windows(-440, 190, 240, 170, 3, 1, 41930, 0.8, '#ffcf7a', '#ffe0a0', 0.6); windows(330, 190, 240, 170, 3, 1, 41932, 0.7, '#ffcf7a', '#ffe0a0', 0.6);
    for (let i = 0; i < 4; i++) { const r = rng(41940 + i); txt(['OSTERIA', 'BOTTEGA', 'TABACCHI', 'FORNO'][i], -500 + i * 420, 700, 34, { font: 'Osw', col: '#ffe0a8', align: 'center', a: 0.75 }); }
    human(-260, 1520, 0.9, t, { body: '#f4f0e8', legs: '#1a1a1a', hair: '#2a1a0a', face: 'smile', armL: 'hold', armR: 'up', seed: 41950 });   // официант с подносом
    push(-260 + 74, 1520 - 0.9 * 330, 0.9); ell(0, 0, 70, 14, { wash: '#d8dce0', washA: 1, w: 2, col: '#3a3e44' }); spagNest(0, -6, 0.3, t, { key: 41955, noSteam: 1 }); pop();
    human(1180, 1540, 0.85, t, { body: '#3a2a4a', legs: '#2a2a2a', hair: '#6a4a2a', face: 'grin', armL: 'swing', armR: 'swing', seed: 41960, beard: 'short' });   // аккордеонист
    push(1180, 1540 - 0.85 * 160, 0.85); const ac = rect(-60, -40, 120, 80, { wash: '#b82a2a', washA: 1, w: 2, col: '#3a0a0a' }); for (let k = 0; k < 7; k++) pencil([[-50 + k * 16 + Math.sin(t * 6) * 4, -36], [-50 + k * 16 + Math.sin(t * 6) * 4, 36]], { w: 2, col: '#5a0a0a', pass2: false }); pop();
  }
  function farTables(t) {                                                 // дальние столики со свечами и парочкой
    for (let i = 0; i < 3; i++) { const x = -200 + i * 600; ell(x, 1360, 150, 30, { wash: '#f4ece0', washA: 1, w: 2, col: '#5a4a3a' }); rect(x - 140, 1360, 280, 90, { wash: '#e8dcc8', washA: 1, w: 1.6, col: '#5a4a3a' });
      for (let k = 0; k < 6; k++) rect(x - 140 + k * 48, 1364, 24, 84, { wash: '#c8382a', washA: 0.55, line: false }); candle(x, 1340, 0.6, t, 41970 + i); glow(x, 1300, 80, 'rgba(255,190,110,1)', 0.3); }
    human(-60, 1500, 0.7, t, { body: '#8a2a3a', legs: '#2a2a2a', hair: '#3a2010', face: 'smile', armL: 'hold', armR: 'hold', seed: 41980, long: true });
    human(140, 1500, 0.7, t, { body: '#2a3a5a', legs: '#2a2a2a', hair: '#1a1a1a', face: 'grin', armL: 'hold', armR: 'point', seed: 41982, flip: -1 });
  }
  function neighbor(t) {                                                  // синьор с газетой: на «мэр Болоньи» опускает её, на «фейк» — штамп FAKE
    const pk = paperK(t), up = 1 - pk; human(394, 1400, 1.0, t, { body: '#4a5a6a', legs: '#2a2a2a', hair: '#cfcfcf', face: t > EV.hk_fake ? 'shock' : 'calm', armL: 'hold', armR: 'hold', seed: 41990, beard: 'short' });
    push(394, 1400 - 214 - up * 96, 1.05, -0.04 + pk * 0.06); const pp = rect(-190, -130, 380, 260, { wash: '#efe8d6', washA: 1, w: 2.2, col: '#3a3a3a', key: 41995 }); shadeG(pp.path, 190, 0, -190, 0, '#b8b0a0', 0.35);
    txt('LA VOCE DEI PORTICI', 20, -98, fitSize('LA VOCE DEI PORTICI', 26, 'Osw', 290), { font: 'Osw', col: '#1a1a1a', align: 'center' }); pencil([[-176, -84], [176, -84]], { w: 2, col: '#1a1a1a', pass2: false });
    txt('SPAGHETTI BOLOGNESE?', 20, -52, fitSize('SPAGHETTI BOLOGNESE?', 30, 'Osw', 290), { font: 'Osw', col: '#b8241e', align: 'center' }); if (t > 0.35) hudBox('hk_head', -127, -76, 167, -38);
    rect(-170, -30, 150, 140, { wash: '#c8c0b0', washA: 1, w: 1.4, col: '#3a3a3a' }); human(-95, 104, 0.34, t, { body: '#1a1a2a', legs: '#1a1a1a', hair: '#5a5a5a', face: 'angry', armL: 'down', armR: 'point', seed: 41997, trim: '#2a8a3a' });   // фото мэра с лентой
    plateBo(85, 40, 0.34, { key: 41998 }); spagNest(85, 32, 0.3, t, { key: 41999, noSteam: 1 }); for (let i = 0; i < 6; i++) pencil([[0, -24 + i * 16], [-20 + (i % 3) * 60, -24 + i * 16]], { w: 1.2, col: '#5a5a5a', a: 0.5, pass2: false });
    const sk = popK(t, EV.hk_fake, 0.3); if (t > EV.hk_fake) { push(-24, 34, 1.75 - 0.6 * sk, -0.2); rect(-82, -30, 164, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#e02020' }); txt('FAKE', 0, 18, fitSize('FAKE', 46, 'Osw', 150), { font: 'Osw', col: '#e02020', align: 'center' }); hudBox('hk_fake', -82, -30, 82, 30); pop(); }
    pop();
  }
  function table(t) {                                                     // столик Тома: клетчатая скатерть, тарелка, хлеб, сыр, тёрка, графин
    const tc = rect(-200, 1440, 1500, 520, { wash: '#f6f0e4', washA: 1, w: 2.4, col: '#4a3a2a', key: 42010 }); shadeG(tc.path, 540, 1440, 540, 1960, '#b8a890', 0.4);
    for (let i = 0; i < 16; i++) rect(-200 + i * 96, 1440, 48, 520, { wash: '#c8382a', washA: 0.5, line: false }); for (let k = 0; k < 6; k++) rect(-200, 1440 + k * 96, 1500, 48, { wash: '#c8382a', washA: 0.35, line: false });
    lightPool(560, 1480, 520, 120, 'rgba(255,210,140,1)', 0.35);
    plateBo(470, 1470, 0.66, { key: 42020 }); const sl = slurp(t); spagNest(470, 1462, 0.62 * (1 - 0.1 * sl), t, { key: 42030 });
    push(240, 1450, 0.8); const bb = blob([[-70, 0], [-80, -30], [80, -30], [70, 0]], { wash: '#a87a3a', washA: 1, w: 2, col: '#4a2a0a' }); for (let i = 0; i < 6; i++) { push(-50 + i * 20, -30, 1, -0.3 + i * 0.12); rect(-5, -110, 10, 110, { wash: '#e8c070', washA: 1, w: 1.4, col: '#8a5a1a' }); pop(); } pop();   // гриссини
    push(820, 1470, 0.8); const ch = poly([[-60, 0], [60, 0], [40, -50], [-40, -50]], { wash: CBO.parm, washA: 1, w: 2, col: '#8a7a4a' }); hatch(ch.path, ch.bb, { gap: 5, a: 0.2, col: '#b8a060', ang: 0.8, key: 42040, w: 1 }); rect(-60, -10, 120, 10, { wash: '#c8a050', washA: 1, line: false }); pop();
    push(650, 1380, 0.8); const gl = blob([[-30, 60], [-34, -40], [-20, -70], [20, -70], [34, -40], [30, 60]], { wash: '#dfeef0', washA: 0.4, w: 2, col: '#5a6a7a' }); rect(-30, -10, 60, 70, { wash: '#bfe0f0', washA: 0.35, line: false }); pencil([[-20, -50], [-22, 40]], { w: 3, col: '#ffffff', a: 0.8, pass2: false }); pop();
    castShadow(470, 1490, 160, 60, 0.4, 0.2);
  }
  function front(t) {                                                     // передний план: герань в горшке, плющ, мотыльки у фонаря
    push(-40, 1720, 1.2); const pt = poly([[-80, 0], [80, 0], [60, 150], [-60, 150]], { wash: CBO.terra, washA: 1, w: 2.4, col: CBO.terraD, key: 42060 }); shadeG(pt.path, 80, 0, -60, 0, '#5a2010', 0.45);
    for (let i = 0; i < 9; i++) { const r = rng(42062 + i); blob([[-70 + i * 18, 0], [-60 + i * 18, -60 - r() * 40], [-50 + i * 18, 0]], { wash: '#2a6a2a', washA: 1, w: 1.4, col: '#0a3a0a' }); ell(-66 + i * 18, -70 - r() * 50, 12, 12, { wash: '#e8283a', washA: 1, w: 1.2, col: '#6a0a10' }); } pop();
    for (let i = 0; i < 7; i++) { const r = rng(42080 + i), x = 1080 + r() * 60, y = -100 + i * 120; blob([[x, y], [x - 30, y + 20], [x - 10, y + 40], [x + 10, y + 20]], { wash: '#2a5a2a', washA: 0.95, w: 1.2, col: '#0a2a0a' }); pencil([[x, y], [x + 20, y + 120]], { w: 3, col: '#3a2a1a', pass2: false }); }
    motes(14, [300, 300, 900, 900], '#ffe8c0', t, 42090, { sp: 1.4, sz: 2.4, a: 0.5, wob: 30 });
  }
  WORLD.hook = (t, u, cat) => {
    lay(22, () => { sky(t); haze('#3a2a40', 0.12); });
    lay(6, () => { portico(t); haze('#4a2418', 0.1); });
    lay(3.2, () => { farTables(t); });
    lay(1.7, () => { neighbor(t); });
    lay(1, () => { table(t); cat(); castShadow(660, 1660, 240, 150, 0.5, 0.22); });
    lay(0.7, () => { front(t); });
    lay(2, () => { push(600, 640, 1); pencil([[0, -400], [0, -40]], { w: 3, col: '#1a0a04', pass2: false }); const lp = poly([[-46, -40], [46, -40], [30, 40], [-30, 40]], { wash: '#ffe0a0', washA: 1, w: 2.4, col: '#3a2a10', key: 42100 });
      glow(0, 20, 200, 'rgba(255,214,140,1)', 0.5); shaft(0, 40, 340, 900, 0, 'rgba(255,220,160,1)', 0.12); pop(); });
    moodDark(600, 1100, 500, 1300, '#0a0408', 0.5);
    macro(t);
  };
  DIR.hook = {
    outfit: 'dinT', light: { side: -1, rim: '#ffd8a0' }, grade: ['#ff9a5a', 0.06],
    act: () => [[0, 'grin'], [EV.hk_out, 'proud'], [EV.hk_paper, 'talk'], [EV.hk_fake, 'shock'], [EV.hk_who, 'suspicious'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const shock = t > EV.hk_fake - 0.05 && t < EV.hk_who, who = t > EV.hk_who - 0.05 && t < EV.hk_bite - 0.15, bite = t > EV.hk_bite - 0.15 && t < EV.hk_bite + 0.7;
      return Object.assign(b, { x: 660, y: 1650, s: 1.15, flip: true, look: shock ? [-0.9, 0.2] : who ? [0, 0] : t > EV.hk_paper - 0.1 && t < EV.hk_fake ? [-0.9, 0.1] : [-0.4, 0.3],
        hand: bite ? [80, -350] : shock ? [150, -280] : who ? [110, -330] : [130, -290], handF: who ? [-150, -300] : shock ? [-140, -320] : [-100, -210],
        prop: t < EV.hk_bite + 0.35 ? 'forkBoloP' : 'forkBoloEP', propAng: bite ? -0.7 : shock ? 0.5 : who ? -0.1 : -0.25,
        squint: who, tailUp: shock, tilt: who ? 0.06 : 0, squash: bite && t > EV.hk_bite ? 0.04 : 0 }); },
    afterCat: (t, u, P) => {
      if (t > EV.hk_fake && t < EV.hk_bite) { const hx = P.x - 150 * P.s, hy = P.y - 280 * P.s, sw = Math.sin((t - EV.hk_fake) * 8) * 10 * Math.exp(-(t - EV.hk_fake) * 1.5);   // макаронина уныло свисает
        spagStr([[hx - 8, hy - 30], [hx - 14 + sw, hy + 40], [hx - 6 + sw * 1.4, hy + 110]], 6, { key: 42110 }); }
      const sl = slurp(t); if (sl > 0 && sl < 1) { const mx = P.x - 64 * P.s, my = P.y - 392 * P.s, len = (1 - sl) * 260;   // втягивает макаронину: хвост укорачивается и хлещет
        spagStr([[mx, my], [mx - len * 0.35, my + len * 0.2 + Math.sin(t * 30) * 14 * (1 - sl)], [mx - len * 0.7, my + len * 0.55], [mx - len, my + len * 0.6]], 7, { key: 42120 });
        for (let i = 0; i < 7; i++) { const r = rng(42130 + i), an = -2.6 + r() * 2.0, q = sl; ell(mx + Math.cos(an) * q * (80 + r() * 120), my + Math.sin(an) * q * (80 + r() * 120) + q * q * 120, 5 + r() * 4, 4 + r() * 3, { wash: CBO.sauce, washA: 1 - q, line: false }); } } },
    cam: () => [[0, 600, 1160, 0.42], [EV.hk_out, 600, 1160, 0.42], [EV.hk_out + 1.0, 580, 1150, 0.33], [EV.hk_fake, 560, 1150, 0.34], [EV.hk_who, 600, 1150, 0.35], [S1.hook, 620, 1150, 0.34]]
  };
})();
