/* 040 — `hook`: «Я ем кварк. Ложкой! Немцы так зовут творог — как физики свою частицу. Совпадение? / Откусим историю!»
   ВАУ-кадр: макро — творожные зёрна во весь экран светятся, как спиральная галактика на тёмно-синем; в «галактику» входит гигантская ложка,
   на «Ложкой!» зачерпывает и поднимает горку — зёрна осыпаются искрами. Камера пролетает сквозь ложку — ночная лаборатория физиков:
   доска с «p = uud», окно с настоящими звёздами, коллега с мелом. Том-физик (халат + фартук) ест из ведёрка «QUARK»;
   на «творог» на ведёрко шлёпается ценник «ТВОРОГ»; на «частицу» из творога вылетают три кварка на пружинках-глюонах и кружат над ложкой;
   «Совпадение?» — Том щурится в камеру; «Откусим историю!» — съедает ложку вместе с кварками. Главный свет — зелёная настольная лампа. */
(() => {
  EV.hk_lift = wtw('h1', 'Ложкой!');
  EV.hk_out = wtw('h1', 'Немцы') - 0.15;
  EV.hk_tag = wtw('h1', 'творог');
  EV.hk_phys = wtw('h1', 'физики');
  EV.hk_q = wtw('h1', 'частицу.');
  EV.hk_why = wtw('h1', 'Совпадение?');
  EV.hk_bite = EV.h2;
  SHAKES.push([EV.hk_lift + 0.05, 0.12, 5], [EV.hk_tag + 0.1, 0.1, 4], [EV.hk_bite + 0.12, 0.1, 4]);
  KEYW.push('кварк.', 'частицу.');
  const qK = t => sm(clamp((t - EV.hk_q) / 0.6)), eaten = t => clamp((t - EV.hk_bite - 0.05) / 0.35);

  function macro(t) {                                                     // ВАУ: творожная «галактика» во весь кадр, ложка зачерпывает, пролёт насквозь
    const fo = clamp((t - EV.hk_out) / 0.45); if (fo >= 1) return; const a = 1 - sm(clamp(fo * 1.5 - 0.4)), sc = 1 + 2.4 * fo * fo, CX = 600, CY = 820;
    scr(() => { ctx.globalAlpha = a; ctx.save(); ctx.translate(CX, CY); ctx.scale(sc, sc); ctx.translate(-CX, -CY);
      const g0 = ctx.createRadialGradient(540, 1060, 40, 540, 1060, 1100); g0.addColorStop(0, '#3a3a7a'); g0.addColorStop(0.45, '#161a44'); g0.addColorStop(1, '#05060f'); ctx.fillStyle = g0; ctx.fillRect(-300, -300, 1700, 2600);
      for (let i = 0; i < 90; i++) { const r = rng(40500 + i); ell(r() * 1080, r() * 1920, 1.6 + r() * 2.4, 1.6 + r() * 2.4, { wash: '#ffffff', washA: 0.4 + 0.5 * Math.abs(Math.sin(t * 3 + i)), line: false }); }   // далёкие звёзды
      for (let i = 0; i < 3; i++) { const r = rng(40600 + i); ell(200 + r() * 700, 300 + r() * 1300, 220, 120, { wash: ['#6a4aa8', '#3a7ab0', '#a84a8a'][i], washA: 0.12, line: false, rot: r() * 3 }); }   // туманности
      const rot = t * 0.18; for (let i = 0; i < 260; i++) { const r = rng(40620 + i), arm = i % 2, d = 20 + Math.pow(r(), 1.15) * 540, an = arm * Math.PI + d * 0.0085 + rot + (r() - 0.5) * 0.5;   // спираль из зёрен творога
        const gx = 540 + Math.cos(an) * d, gy = 1060 + Math.sin(an) * d * 0.55, rr = (30 - d * 0.034) * (0.55 + r() * 0.6);
        ell(gx, gy + rr * 0.3, rr * 1.2, rr * 0.7, { wash: '#8ab0ff', washA: 0.12, line: false }); curdGrain(gx, gy, rr, { key: 40700 + i, col: d < 200 ? '#fffdf4' : CTV.curd, line: '#7a8ab0', w: 1.2 }); }
      for (let i = 0; i < 120; i++) { const r = rng(41140 + i), an = r() * 6.283, d = Math.pow(r(), 0.6) * 560; ell(540 + Math.cos(an) * d, 1060 + Math.sin(an) * d * 0.55, 2, 2, { wash: '#dfe8ff', washA: 0.6, line: false }); }   // звёздная пыль диска
      glow(540, 1060, 300, 'rgba(255,246,220,1)', 0.55);   // ядро «галактики»
      const dig = sm(clamp(t / 0.8)), lift = sm(clamp((t - EV.hk_lift) / 0.5)), sx = lerp(820, 640, dig), sy = lerp(640, 1040, dig) - lift * 430;   // ложка входит и зачерпывает
      push(sx, sy, 2.4, lerp(-0.9, -0.55, dig)); pencil([[0, 20], [0, 420]], { w: 26, col: '#6a6e78', pass2: false }); pencil([[-4, 20], [-4, 420]], { w: 12, col: '#e8ecf4', pass2: false });
      const sp = ell(0, 0, 90, 58, { wash: '#c8ccd6', washA: 1, w: 3, col: '#3a3e48', key: 40760 }); shadeG(sp.path, -90, 0, 90, 0, '#5a5e6a', 0.5); ell(-28, -18, 26, 12, { wash: '#ffffff', washA: 0.7, line: false, rot: -0.4 });
      if (lift > 0) { blob([[-80, -8], [-58, -66], [0, -86], [56, -60], [80, -8]], { wash: CTV.curd, washA: 1, w: 2, col: '#8a8aa0', key: 40762 }); const q = rng(40764); for (let i = 0; i < 12; i++) curdGrain(-56 + q() * 112, -14 - q() * 60, 8 + q() * 6, { key: 40770 + i, w: 1 }); } pop();
      if (lift > 0) for (let i = 0; i < 16; i++) { const r = rng(40790 + i), fall = clamp((t - EV.hk_lift - r() * 0.3) / 0.9); if (fall <= 0) continue;   // зёрна осыпаются с ложки искрами
        const fx = sx - 120 + r() * 240, fy = sy - 60 + fall * fall * 700; curdGrain(fx, fy, 10 + r() * 8, { key: 40800 + i, w: 1 }); poly([[fx + 18, fy - 20], [fx + 22, fy - 12], [fx + 30, fy - 10], [fx + 22, fy - 6], [fx + 18, fy + 2], [fx + 14, fy - 6], [fx + 6, fy - 10], [fx + 14, fy - 12]], { wash: '#ffffff', washA: 0.9 * (1 - fall), line: false }); }
      const vg = ctx.createRadialGradient(540, 960, 400, 540, 960, 1200); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,10,0.7)'); ctx.fillStyle = vg; ctx.fillRect(-300, -300, 1700, 2600);
      ctx.restore(); });
  }
  function night(t) {                                                     // за окном: ночное небо — звёзды, Млечный путь, силуэт кампуса с купол-обсерваторией
    vgrad(-200, 1500, ['#05081a', '#101a3a', '#1e2a50']);
    for (let i = 0; i < 70; i++) { const r = rng(40820 + i); ell(-300 + r() * 1700, -100 + r() * 1100, 1.5 + r() * 2.5, 1.5 + r() * 2.5, { wash: '#fff8e8', washA: 0.5 + 0.4 * Math.sin(t * 2 + i), line: false }); }
    for (let i = 0; i < 20; i++) { const r = rng(40900 + i); ell(-200 + i * 80, 400 - i * 16 + r() * 40, 90, 30, { wash: '#8a9ad8', washA: 0.07, line: false, rot: -0.2 }); }   // Млечный путь
    const cm = poly([[-400, 1300], [-400, 1050], [-100, 1050], [-100, 980], [200, 980], [200, 1060], [500, 1060], [500, 1000], [900, 1000], [900, 1080], [1500, 1080], [1500, 1300]], { wash: '#0a0e20', washA: 1, w: 2, col: '#04060e', key: 40930 });
    hatch(cm.path, cm.bb, { gap: 12, a: 0.12, col: '#2a3460', ang: 0.6, key: 40931 }); windows(-360, 1080, 220, 120, 6, 3, 40932, 0.5, '#ffd88a', '#9fd8ff', 0.8); windows(560, 1030, 300, 120, 8, 3, 40933, 0.45, '#ffd88a', '#9fd8ff', 0.8);
    push(320, 1000, 1); const dm = blob([[-110, 0], [-100, -70], [-50, -120], [0, -130], [50, -120], [100, -70], [110, 0]], { wash: '#2a3050', washA: 1, w: 2, col: '#0a0e20', key: 40934 }); shadeG(dm.path, -110, 0, 110, 0, '#05060f', 0.5); rect(-14, -130, 28, 110, { wash: '#05060f', washA: 1, line: false }); pencil([[0, -100], [70, -220]], { w: 10, col: '#4a5070', pass2: false }); pop();   // обсерватория
  }
  function lab(t) {                                                       // стена лаборатории: большое окно, доска с формулами, полки, плакат, часы, провода
    ctx.save(); const hole = new Path2D(); hole.rect(-800, -400, 2700, 2300); hole.rect(-260, 260, 520, 760); ctx.clip(hole, 'evenodd');
    ctx.fillStyle = '#3a4a48'; ctx.fillRect(-800, -400, 2700, 2300); const wl = rect(-800, -400, 2700, 2300, { wash: '#2a3a3a', washA: 0.5, line: false }); shadeG(wl.path, -800, 0, 1900, 0, '#0a1414', 0.45); hatch(wl.path, wl.bb, { gap: 18, a: 0.08, col: '#0a1414', ang: 1.1, key: 40940 }); ctx.restore();
    rect(-260, 260, 520, 760, { wash: 'rgba(0,0,0,0)', washA: 0, w: 14, col: '#c8c0a8' }); pencil([[0, 260], [0, 1020]], { w: 9, col: '#c8c0a8', pass2: false }); pencil([[-260, 640], [260, 640]], { w: 9, col: '#c8c0a8', pass2: false });   // рама окна
    pencil([[-200, 300], [-60, 460]], { w: 10, col: '#ffffff', a: 0.12, pass2: false });
    push(720, 520, 1); const bd = rect(-300, -220, 600, 420, { wash: '#1e3a2e', washA: 1, w: 10, col: '#6a4a2a', key: 40945 }); hatch(bd.path, bd.bb, { gap: 9, a: 0.1, col: '#e8f0e0', ang: 0.2, key: 40946, w: 1 });   // доска
    const glowB = 0.5 + 0.5 * clamp((t - EV.hk_phys) / 0.4);
    txt('p = uud', -110, -120, 58, { font: 'Hand', col: '#f4f4e8', align: 'center' }); txt('n = udd', -110, -40, 50, { font: 'Hand', col: '#e8e8dc', align: 'center' }); hudBox('hk_board', -300, -220, 300, 200);
    for (let i = 0; i < 3; i++) { const qx = 120 + i * 60, qy = -110 + (i % 2) * 40; ell(qx, qy, 22, 22, { wash: ['#ff6a6a', '#6ae08a', '#6a9aff'][i], washA: glowB, w: 2, col: '#f4f4e8' }); }   // три мела-кварка
    pencil(spline([[120, -110], [150, -70], [180, -110], [210, -70], [240, -110]], false, 12), { w: 3, col: '#ffe08a', a: glowB, pass2: false });
    pencil([[-240, 40], [-120, 40], [-60, 100], [60, 100], [120, 40], [240, 40]], { w: 3, col: '#f0f0e0', a: 0.8, pass2: false }); for (let k = 0; k < 6; k++) pencil([[-60 + k * 20, 100], [-50 + k * 20, 88]], { w: 2, col: '#f0f0e0', a: 0.7, pass2: false });   // диаграмма
    pencil(spline([[-260, 150], [-160, 120], [-80, 160], [20, 130]], false, 10), { w: 2, col: '#e8e8d8', a: 0.5, pass2: false }); rect(-200, 200, 400, 18, { wash: '#8a6a3a', washA: 1, w: 2, col: '#3a2a14' }); for (let i = 0; i < 4; i++) rect(-150 + i * 60, 190, 30, 10, { wash: '#f4f4ec', washA: 1, w: 1, col: '#8a8a7a' });   // полочка с мелом
    pop();
    for (let s = 0; s < 3; s++) { const sy = 380 + s * 170; rect(-760, sy, 420, 16, { wash: '#6a4a2a', washA: 1, w: 2, col: '#2a1a0a' });   // полки: книги, колбы, модель атома
      for (let i = 0; i < 9; i++) { const r = rng(40950 + s * 10 + i), bh = 90 + r() * 50; const bk = rect(-750 + i * 40, sy - bh, 34, bh, { wash: ['#8a2a2a', '#2a4a7a', '#6a6a2a', '#3a6a4a', '#7a4a2a'][(i + s) % 5], washA: 1, w: 1.4, col: '#1a0a0a', key: 40960 + s * 10 + i }); shadeG(bk.path, -750 + i * 40, 0, -716 + i * 40, 0, '#000000', 0.3); } }
    push(-480, 360, 1); for (let i = 0; i < 3; i++) pencil(ellPts(0, -60, 70, 24, i * 1.05 + t * 0.4, 0, 36), { w: 2.4, col: '#c8b060', pass2: false }); ell(0, -60, 16, 16, { wash: '#d84a3a', washA: 1, w: 1.6, col: '#5a1a0a' }); pop();   // модель атома
    push(400, 300, 1); ell(0, 0, 62, 62, { wash: '#f4f0e4', washA: 1, w: 4, col: '#2a2a2a', key: 40980 }); for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283; pencil([[Math.cos(an) * 50, Math.sin(an) * 50], [Math.cos(an) * 58, Math.sin(an) * 58]], { w: 2, col: '#2a2a2a', pass2: false }); }
    pencil([[0, 0], [Math.cos(-1.2) * 36, Math.sin(-1.2) * 36]], { w: 5, col: '#1a1a1a', pass2: false }); pencil([[0, 0], [Math.cos(t * 1.5) * 48, Math.sin(t * 1.5) * 48]], { w: 2, col: '#c82a2a', pass2: false }); pop();   // часы: за полночь
    for (let i = 0; i < 3; i++) pencil(spline([[1080, 160 + i * 20], [1200, 400 + i * 40], [1120, 900], [1300, 1200]], false, 12), { w: 4, col: '#1a1a1a', a: 0.6, pass2: false });   // кабели
  }
  function colleague(t) {                                                 // коллега у доски пишет мелом и оборачивается на «частицу»; второй — с кружкой у прибора
    const turn = t > EV.hk_q - 0.1, ch = Math.sin(t * 9) * 6;
    human(980, 1360, 0.74, t, { body: '#f4f4f0', legs: '#2a2a3a', hair: '#8a8a8a', face: turn ? (t > EV.hk_why ? 'grin' : 'shock') : 'calm', armL: 'down', armR: turn ? 'point' : 'up', seed: 40990, flip: turn ? -1 : 1, beard: true, look: turn ? -1 : 1 });
    if (!turn) ell(1050 + ch, 820, 6, 4, { wash: '#ffffff', washA: 1, line: false });   // мел у доски
    human(40, 1380, 0.66, t, { body: '#5a7aa0', legs: '#1a1a24', hair: '#3a1a0a', face: t > EV.hk_q + 0.3 && t < EV.hk_bite ? 'shock' : 'smile', armL: 'hold', armR: 'down', seed: 40992 });
    push(-40, 1120, 0.9); const mg = rect(-24, -30, 48, 50, { wash: '#e8e0d0', washA: 1, w: 2, col: '#4a4a4a' }); shadeG(mg.path, -24, 0, 24, 0, '#6a6a6a', 0.3); pencil(spline([[24, -20], [40, -10], [24, 6]], false, 8), { w: 4, col: '#4a4a4a', pass2: false });
    for (let i = 0; i < 2; i++) { const ph = (t * 0.6 + i * 0.5) % 1; pencil([[-6 + i * 12, -36 - ph * 50], [-2 + i * 12 + Math.sin(t * 3 + i) * 6, -60 - ph * 60]], { w: 3, col: '#ffffff', a: 0.3 * (1 - ph), pass2: false }); } pop();
    push(220, 1300, 1); const ap = rect(-110, -150, 220, 150, { wash: '#8a9098', washA: 1, w: 2.4, col: '#2a2e34', key: 40994 }); shadeG(ap.path, -110, 0, 110, 0, '#2a2e34', 0.4);   // прибор с осциллографом
    rect(-90, -130, 110, 80, { wash: '#0a2a14', washA: 1, w: 2, col: '#1a1a1a' }); const wv = []; for (let i = 0; i <= 20; i++) wv.push([-86 + i * 5.1, -90 + Math.sin(i * 0.8 + t * 8) * 22 * (t > EV.hk_q ? 1.6 : 0.6)]); pencil(wv, { w: 2.4, col: '#6aff8a', pass2: false });
    for (let i = 0; i < 4; i++) { ell(50 + (i % 2) * 34, -116 + Math.floor(i / 2) * 50, 12, 12, { wash: '#3a3a3a', washA: 1, w: 1.4, col: '#0a0a0a' }); pencil([[50 + (i % 2) * 34, -116 + Math.floor(i / 2) * 50], [50 + (i % 2) * 34 + 8, -124 + Math.floor(i / 2) * 50]], { w: 2, col: '#e8e8e8', pass2: false }); }
    ell(-20, -20, 6, 6, { wash: Math.sin(t * 6) > 0 ? '#ff3a3a' : '#5a1a1a', washA: 1, line: false }); pop();
  }
  function desk(t) {                                                      // стол: зелёная лампа, ведёрко QUARK, бумаги, кружка с ложками, книги, колбы
    push(560, 1440, 1); ell(0, 14, 620, 30, { wash: '#000000', washA: 0.3, line: false });
    const tp = rect(-600, 0, 1200, 40, { wash: '#7a5232', washA: 1, w: 3, col: '#2a1608', key: 41000 }); shadeG(tp.path, 0, 0, 0, 40, '#2a1608', 0.4);
    const fr = rect(-580, 40, 1160, 300, { wash: '#5a3a22', washA: 1, w: 3, col: '#1a0a04', key: 41001 }); shadeG(fr.path, 0, 40, 0, 340, '#1a0a04', 0.5); hatch(fr.path, fr.bb, { gap: 10, a: 0.14, col: '#1a0a04', ang: 0.1, key: 41002 });
    for (let i = 0; i < 3; i++) { rect(-540 + i * 370, 70, 330, 110, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#2a1608' }); ell(-375 + i * 370, 125, 16, 6, { wash: '#c8a040', washA: 1, w: 1, col: '#5a4010' }); }   // ящики с ручками
    for (let i = 0; i < 6; i++) { const r = rng(41010 + i); push(-440 + i * 34, -2 - i * 4, 1, (r() - 0.5) * 0.12); rect(-110, -8, 220, 10, { wash: i % 2 ? '#f4efe0' : '#ece4d0', washA: 1, w: 1, col: '#8a8070' }); pop(); }   // стопка бумаг
    push(-470, -40, 1, -0.05); rect(-90, -16, 180, 18, { wash: '#f8f4e8', washA: 1, w: 1.4, col: '#8a8070' }); txt('E = mc²', 0, -18, 26, { font: 'Hand', col: '#2a2a4a', align: 'center' }); hudBox('hk_paper', -90, -44, 90, 2); pop();
    push(-250, 0, 1); const lp = rect(-60, -24, 120, 24, { wash: '#3a2a14', washA: 1, w: 2, col: '#1a0a04', key: 41020 }); pencil([[0, -24], [0, -200]], { w: 8, col: '#c8a040', pass2: false });   // зелёная лампа банкира
    const sh = blob([[-130, -190], [-110, -250], [110, -250], [130, -190]], { wash: '#2a7a4a', washA: 1, w: 3, col: '#0a2a14', key: 41022 }); shadeG(sh.path, -130, -250, 130, -190, '#0a3a1a', 0.4); pencil([[-100, -240], [100, -240]], { w: 3, col: '#8ad8a0', a: 0.6, pass2: false });
    ell(0, -186, 110, 10, { wash: '#fff4c8', washA: 1, line: false }); glow(0, -170, 160, 'rgba(255,240,190,1)', 0.4); void lp; pop();
    push(-60, 0, 1); for (let i = 0; i < 3; i++) { const b = rect(-60 + i * 4, -30 - i * 30, 130, 30, { wash: ['#6a2a2a', '#2a3a6a', '#3a5a3a'][i], washA: 1, w: 1.6, col: '#0a0a0a', key: 41024 + i }); shadeG(b.path, 0, -30 - i * 30, 0, -i * 30, '#000000', 0.3); } pop();
    push(470, 0, 1); for (let i = 0; i < 3; i++) { const fx = -60 + i * 60, fh = 90 + i * 20; const fl = blob([[fx - 14, 0], [fx - 26, -fh * 0.5], [fx - 8, -fh * 0.7], [fx - 8, -fh], [fx + 8, -fh], [fx + 8, -fh * 0.7], [fx + 26, -fh * 0.5], [fx + 14, 0]], { wash: 'rgba(220,240,255,0.35)', washA: 1, w: 2, col: '#6a8aa0', key: 41030 + i });
      blob([[fx - 14, 0], [fx - 22, -fh * 0.3], [fx + 22, -fh * 0.3], [fx + 14, 0]], { wash: ['#bfe0e4', '#f4b8c8', '#c8e8a8'][i], washA: 0.8, line: false }); void fl;
      const bp = (t * 0.9 + i * 0.3) % 1; ell(fx + Math.sin(t * 4 + i) * 4, -fh * 0.3 * (1 - bp), 4, 4, { wash: '#ffffff', washA: 0.6 * (1 - bp), line: false }); } pop();   // колбы с пузырями
    pop();
  }
  function tubDesk(t) {                                                   // главный предмет: ведёрко творога «QUARK» перед Томом; на «творог» шлёпается ценник «ТВОРОГ»; на «частицу» — кварки
    const tx = 545, ty = 1440, e = eaten(t);
    quarkTub(tx, ty, 1, t, { key: 41040, label: 'QUARK', hb: 'hk_tub', scoop: t > EV.hk_out });
    const k = popK(t, EV.hk_tag, 0.4); if (t > EV.hk_tag) { push(tx + 40, ty - 22, k, 0.18); const tg = rect(-74, -26, 148, 52, { wash: '#fff2a8', washA: 1, w: 2.4, col: '#8a6a10', key: 41050 }); shadeG(tg.path, -74, 0, 74, 0, '#c8a040', 0.25);
      txt('ТВОРОГ', 0, 12, fitSize('ТВОРОГ', 36, 'Osw', 132), { font: 'Osw', col: '#c8382a', align: 'center' }); hudBox('hk_tag', -74, -26, 74, 26); ell(-60, -14, 6, 6, { wash: '#8a6a10', washA: 1, line: false }); pop(); }
    const q = qK(t); if (q > 0 && e < 1) { const cx = lerp(tx, 560, q), cy = lerp(ty - 170, 1000, q) + Math.sin(t * 3) * 14, R = lerp(20, 64, q) * (1 - e);   // три кварка вылетают из творога
      if (R > 1) { quark3(cx, cy, R, t, { key: 41060 }); for (let i = 0; i < 8; i++) { const r = rng(41070 + i), an = t * 2 + i * 0.785, d = R * 1.8 + r() * 30; ell(cx + Math.cos(an) * d, cy + Math.sin(an) * d * 0.6, 3, 3, { wash: '#ffe08a', washA: 0.7, line: false }); } } }
  }
  function front(t) {                                                     // передний план: край колбы-реторты с паром, стопка журналов, мел-пыль
    push(1060, 1960, 1.4, -0.1); const rt = blob([[-160, 0], [-170, -120], [-100, -200], [0, -210], [90, -170], [120, -90], [80, 0]], { wash: 'rgba(200,230,250,0.25)', washA: 1, w: 4, col: '#8ab0c8', key: 41080 }); shadeG(rt.path, -170, 0, 120, 0, '#4a6a80', 0.2);
    blob([[-150, -10], [-160, -80], [100, -80], [70, -10]], { wash: '#bfe0e4', washA: 0.6, line: false }); pencil([[-120, -160], [-80, -60]], { w: 10, col: '#ffffff', a: 0.3, pass2: false });
    for (let i = 0; i < 3; i++) { const ph = (t * 0.4 + i / 3) % 1; ell(-30 + Math.sin(t + i) * 20, -230 - ph * 260, 30 + ph * 50, 20 + ph * 30, { wash: '#ffffff', washA: 0.14 * (1 - ph), line: false }); } pop();
    push(-60, 2000, 1.3, 0.06); for (let i = 0; i < 4; i++) { const jm = rect(-160 + i * 6, -40 - i * 36, 320, 36, { wash: ['#c8382a', '#e8e0c8', '#2a5aa8', '#e8b040'][i], washA: 1, w: 2, col: '#1a1a1a', key: 41090 + i }); shadeG(jm.path, 0, -40 - i * 36, 0, -4 - i * 36, '#000000', 0.3); } pop();
  }
  WORLD.hook = (t, u, cat) => {
    lay(18, () => { night(t); });
    lay(6, () => { lab(t); haze('#3a5a50', 0.08); });
    lay(3, () => { colleague(t); motes(22, [-300, 400, 1400, 1400], '#e8f0e0', t, 41100, { sp: 2, sz: 2.2, a: 0.35, wob: 18 }); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#4a4038', washA: 1, w: 2, col: '#1a140e', key: 41110 }); for (let i = 0; i < 14; i++) pencil([[-800 + i * 220, 1500], [-1200 + i * 280, 2200]], { w: 2, col: '#2a2018', a: 0.4, pass2: false });   // паркет
      lightPool(330, 1460, 520, 120, 'rgba(255,240,190,1)', 0.35); shaft(310, 1180, 220, 360, 0, 'rgba(255,240,190,0.5)', 0.18);
      desk(t); tubDesk(t); cat(); castShadow(760, 1660, 250, 120, 0.4, 0.26); });
    lay(0.7, () => { front(t); moodDark(500, 1000, 600, 1500, '#05080e', 0.32); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'physT', light: { side: -1, rim: '#bfe8c8' }, grade: ['#6a9a80', 0.06],
    act: () => [[0, 'grin'], [EV.hk_out, 'smug'], [EV.hk_tag, 'talk'], [EV.hk_q, 'awe'], [EV.hk_why, 'suspicious'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const awe = t > EV.hk_q && t < EV.hk_why, why = t > EV.hk_why - 0.05 && t < EV.hk_bite - 0.15, bite = t > EV.hk_bite - 0.15 && t < EV.hk_bite + 0.5;
      return Object.assign(b, { x: 760, y: 1650, s: 1.15, flip: true, look: awe ? [-0.5, -0.6] : why ? [0, 0] : t < EV.hk_tag + 0.6 && t > EV.hk_tag - 0.1 ? [-0.8, 0.5] : [-0.3, 0.1],
        hand: bite ? [70, -350] : awe ? [140, -340] : why ? [96, -320] : [120, -300], handF: why ? [-150, -300] : [-100, -200],
        prop: t < EV.hk_bite + 0.1 ? 'spoonP' : 'spoonEmptyP', propAng: bite ? -0.6 : awe ? 0.1 : -0.2,
        squint: why || (bite && t > EV.hk_bite), tailUp: awe, tilt: why ? 0.06 : 0 }); },
    afterCat: (t, u, P) => { if (t > EV.hk_bite + 0.1 && t < EV.hk_bite + 1.0) { const q = t - EV.hk_bite - 0.1; for (let i = 0; i < 9; i++) { const r = rng(41120 + i), an = -2.2 + r() * 1.4;   // крошки творога от укуса
        curdGrain(P.x - 70 * P.s + Math.cos(an) * q * (100 + r() * 140), P.y - 450 * P.s + Math.sin(an) * q * (100 + r() * 140) + q * q * 260, 7 + r() * 4, { key: 41130 + i, w: 1 }); } } },
    cam: () => [[0, 600, 1180, 0.44], [EV.hk_out, 600, 1180, 0.44], [EV.hk_out + 1.1, 600, 1160, 0.33], [EV.hk_why, 610, 1150, 0.35], [S1.hook, 620, 1150, 0.34]]
  };
})();
