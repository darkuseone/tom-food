/* 035 — `shell`: «Корка — молочный шоколад: его в 1875-м придумал швейцарец Даниэль Пете́р.»
   Слой 1 (самый верхний): Том-кондитер (swissP) ныряет сквозь шоколадную корку — потолок кадра в застывших подтёках — в мастерскую Веве 1875:
   каменные стены с балками, окно на Альпы и озеро, медный чан с шоколадной массой и лопастью, мешки какао, молочные бидоны, жернова, медная утварь,
   подмастерье с лопатой бобов. «молочный» — бидон наклоняется, молоко льётся в чан, масса светлеет; «1875-м» — настенный календарь листается, плашка года;
   «придумал» — Том поднимает половник (лампочка-идея); «Даниэль Петер» — сам Петер входит, приподнимает шляпу, плашка имени. Главный свет — окно (холодное),
   второй — огонь под чаном (тёплый). Переход В сцену: шоколадная волна поднимается снизу с подтёком-кромкой, под ней — новая сцена. */
(() => {
  EV.sh_crust = wtw('s1', 'Корка');
  EV.sh_milk = wtw('s1', 'молочный');
  EV.sh_year = wtw('s1', '1875-м');
  EV.sh_idea = wtw('s1', 'придумал');
  EV.sh_name = wtw('s1', 'Даниэль');
  SHAKES.push([EV.sh_milk + 0.3, 0.12, 4]);
  KEYW.push('молочный', '1875-м');
  const pour = t => clamp((t - EV.sh_milk) / 0.5) * (1 - clamp((t - EV.sh_milk - 1.4) / 0.4));
  const light = t => clamp((t - EV.sh_milk - 0.4) / 1.4);

  function back(t) {                                                      // дальний план: каменная стена, балки, окно на Альпы и озеро, фонари
    vgrad(-700, 1700, ['#3a342e', '#5a4e42', '#7a6a58']);
    for (let r = 0; r < 18; r++) for (let c = 0; c < 14; c++) { const o = (r % 2) * 60; rect(-640 + c * 150 + o, -260 + r * 74, 140, 66, { wash: (r + c) % 3 ? '#8a7a68' : '#6a5a4a', washA: 0.5, w: 1.6, col: '#2a221a', a: 0.5, line: (r * 7 + c) % 3 === 0 }); }
    push(540, 560, 1); rect(-300, -380, 600, 560, { wash: '#2a1a10', washA: 1, w: 8, col: '#2a1a0a', key: 35210 }); ctx.save(); ctx.beginPath(); ctx.rect(-290, -370, 580, 540); ctx.clip();
    vgrad(-380, 180, ['#9ac8f0', '#d8ecf8']); for (let i = 0; i < 4; i++) { const px = -260 + i * 160; poly([[px - 120, 120], [px, -140 - (i % 2) * 90], [px + 120, 120]], { wash: i % 2 ? '#c8d4e4' : '#a8b8cc', washA: 1, w: 1.6, col: '#5a6a80', key: 35211 + i }); poly([[px - 30, -50 - (i % 2) * 90], [px, -140 - (i % 2) * 90], [px + 30, -50 - (i % 2) * 90], [px + 8, -70 - (i % 2) * 90]], { wash: '#ffffff', washA: 0.95, line: false }); }
    rect(-290, 80, 580, 100, { wash: '#3a78a8', washA: 1, w: 1.4, col: '#1a4a6a' }); for (let i = 0; i < 9; i++) pencil([[-260 + i * 64, 100 + (i % 3) * 24], [-220 + i * 64, 100 + (i % 3) * 24]], { w: 2, col: '#cfe8f8', a: 0.6, pass2: false });
    for (let i = 0; i < 3; i++) { const cx = ((t * 20 + i * 220) % 700) - 350; ell(cx, -240 + i * 60, 70, 18, { wash: '#ffffff', washA: 0.7, line: false }); }
    ctx.restore(); pencil([[0, -380], [0, 180]], { w: 9, col: '#2a1a0a', pass2: false }); pencil([[-300, -100], [300, -100]], { w: 9, col: '#2a1a0a', pass2: false }); glow(0, -100, 520, 'rgba(190,220,255,1)', 0.22); pop();
    for (const bx of [100, 1020]) { rect(bx, -300, 36, 1300, { wash: '#4a2e16', washA: 1, w: 2.4, col: '#1a0a04', key: 35220 + bx }); }
    rect(-300, 300, 1800, 36, { wash: '#4a2e16', washA: 1, w: 2.4, col: '#1a0a04' });
    for (const lx of [220, 860]) { push(lx, 280, 1); pencil([[0, -280], [0, 0]], { w: 3, col: '#1a1a1a', pass2: false }); rect(-22, 0, 44, 60, { wash: '#2a2a2a', washA: 1, w: 2 }); rect(-14, 10, 28, 40, { wash: '#ffd890', washA: 0.9, line: false }); glow(0, 30, 90, 'rgba(255,200,120,1)', 0.35 + 0.05 * Math.sin(t * 7 + lx)); pop(); }
    haze('#8a7a68', 0.07);
  }
  function mid(t) {                                                       // средний план: полки с мешками какао, медная утварь, молочные бидоны, жернова с ремнём, подмастерье
    push(-60, 1360, 1); for (let r = 0; r < 2; r++) { rect(-100, -560 + r * 190, 620, 16, { wash: '#6a4a2a', washA: 1, w: 2, col: '#1a0a04' });
      for (let i = 0; i < 4; i++) { push(-60 + i * 150, -580 + r * 190, 1); const sk = blob([[-50, 0], [-58, -70], [-30, -106], [30, -106], [58, -70], [50, 0]], { wash: '#b89a68', washA: 1, w: 2.2, col: '#4a3418', key: 35230 + i + r * 5 }); hatch(sk.path, sk.bb, { gap: 6, a: 0.16, col: '#6a4a20', ang: 0.8, key: 35240 + i, w: 1 }); rect(-30, -74, 60, 30, { wash: '#f0e6c8', washA: 0.95, w: 1.4, col: '#4a3418' }); txt('CACAO', 0, -52, 16, { font: 'Osw', col: '#5a2a10', align: 'center' }); pop(); } } pop();
    for (let i = 0; i < 5; i++) { push(660 + i * 70, 560 + (i % 2) * 40, 1); ell(0, 0, 28 + (i % 3) * 6, 28 + (i % 3) * 6, { wash: '#b87a3a', washA: 1, w: 2, col: '#4a2a0a', key: 35250 + i }); ell(0, 0, 18, 18, { wash: '#8a4a14', washA: 0.8, line: false }); pencil([[-18, -14], [-6, -22]], { w: 4, col: '#f0c88a', a: 0.7, pass2: false }); pop(); }
    push(930, 1280, 1); for (let i = 0; i < 3; i++) { push(i * 90, 0, 1); rect(-34, -150, 68, 150, { wash: '#b8bcc4', washA: 1, w: 2.4, col: '#3a3e46', key: 35260 + i }); ell(0, -150, 34, 10, { wash: '#4a4e56', washA: 1, w: 2 }); rect(-34, -110, 68, 22, { wash: '#2a5aa8', washA: 1, line: false }); pencil([[-30, -140], [-30, -10]], { w: 5, col: '#ffffff', a: 0.4, pass2: false }); pop(); } pop();
    const wh = t * 0.9; push(1150, 1000, 1); ell(0, 0, 120, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 14, col: '#6a4a2a' }); for (let i = 0; i < 6; i++) { const a = wh + i * 1.047; pencil([[0, 0], [Math.cos(a) * 116, Math.sin(a) * 116]], { w: 8, col: '#6a4a2a', pass2: false }); } ell(0, 0, 14, 14, { wash: '#3a3a3a', washA: 1, w: 2 }); pencil([[0, 120], [-420, 360]], { w: 6, col: '#2a1a0a', pass2: false }); pop();
    human(80, 1290, 1.05, t, { body: '#6a7a8a', bodyD: '#2a3a4a', legs: '#3a3028', hair: '#4a2a14', face: 'smile', armL: 'swing', armR: 'swing', seed: 35270, hat: 'cap', hatCol: '#8a8a8a' });
  }
  function vat(t) {                                                       // главный план: медный чан с шоколадной массой, лопасть, пар, огонь снизу, бидон с молоком над ним
    const lt = light(t), pr = pour(t); push(430, 1500, 1);
    ell(0, 30, 300, 40, { wash: '#000000', washA: 0.3, line: false });
    const body = blob([[-230, -150], [-250, -60], [-200, 40], [0, 70], [200, 40], [250, -60], [230, -150]], { wash: '#c8743a', washA: 1, w: 3.4, col: '#4a1e08', key: 35280 }); shadeG(body.path, 250, -100, -200, 60, '#4a1e08', 0.55);
    for (let i = 0; i < 5; i++) pencil(spline([[-220 + i * 110, -140], [-200 + i * 100, -60], [-170 + i * 90, 30]], false, 8), { w: 3, col: '#f0b070', a: 0.45, pass2: false });
    for (let i = 0; i < 6; i++) { const rx = -200 + i * 80; ell(rx, -80 + (i % 2) * 30, 6, 6, { wash: '#6a3a14', washA: 1, w: 1.2 }); }
    ell(0, -150, 236, 52, { wash: '#8a4a1c', washA: 1, w: 3.4, col: '#4a1e08', key: 35281 });
    const mc = lerpC('#3c1c0c', '#9a5a2c', lt); const top = ell(0, -150, 218, 44, { wash: mc, washA: 1, w: 2, col: '#2a1008', key: 35282 }); shadeG(top.path, 0, -190, 0, -110, '#1a0804', 0.35);
    for (let i = 0; i < 8; i++) { const a = t * 1.4 + i * 0.8, rr = 20 + i * 24; pencil(spline([[Math.cos(a) * rr, -150 + Math.sin(a) * rr * 0.2], [Math.cos(a + 0.5) * rr, -150 + Math.sin(a + 0.5) * rr * 0.2], [Math.cos(a + 1) * rr, -150 + Math.sin(a + 1) * rr * 0.2]], false, 6), { w: 4, col: lerpC('#6a3a18', '#f0d8b0', lt * 0.8), a: 0.5, pass2: false }); }
    ell(-60, -160, 60, 10, { wash: '#ffffff', washA: 0.18, line: false });
    push(Math.cos(t * 1.4) * 70, -150, 1); pencil([[0, 0], [0, -280]], { w: 9, col: '#4a2e16', pass2: false }); rect(-60, -40, 120, 14, { wash: '#6a4a2a', washA: 1, w: 2 }); pop();
    for (let k = 0; k < 4; k++) { const q = (t * 0.6 + k / 4) % 1; ell(-80 + k * 50 + Math.sin(t * 2 + k) * 14, -200 - q * 260, 22 + q * 40, 16 + q * 26, { wash: '#ffffff', washA: 0.3 * (1 - q), line: false }); }
    for (let i = 0; i < 4; i++) { const fx = -90 + i * 60; const fl = 0.8 + 0.2 * Math.sin(t * 12 + i * 2); poly([[fx - 22, 60], [fx, 60 - 44 * fl], [fx + 22, 60]], { wash: '#ff8a20', washA: 1, line: false }); poly([[fx - 10, 60], [fx, 60 - 24 * fl], [fx + 10, 60]], { wash: '#ffe070', washA: 1, line: false }); } glow(0, 40, 260, 'rgba(255,140,40,1)', 0.3);
    if (pr > 0) { push(-120, -480, 1, -0.3 - pr * 0.9); rect(-40, -80, 80, 160, { wash: '#b8bcc4', washA: 1, w: 2.4, col: '#3a3e46', key: 35285 }); ell(0, -80, 40, 12, { wash: '#4a4e56', washA: 1, w: 2 }); rect(-40, -20, 80, 24, { wash: '#2a5aa8', washA: 1, line: false }); pop();
      const sx = -190 + pr * 20; pencil([[sx, -500 + pr * 20], [sx + 40 * pr, -300], [sx + 60 * pr, -170]], { w: 16, col: '#fffaf0', a: 0.95, pass2: false }); for (let i = 0; i < 6; i++) ell(sx + 50 * pr + (i % 3) * 8 - 8, -170 + ((t * 5 + i) % 1) * 12, 14 - (i % 3) * 3, 6, { wash: '#fffaf0', washA: 0.9, line: false }); }
    pop();
  }
  function calendar(t) {                                                  // настенный календарь: страница листается на «1875-м»
    const k = clamp((t - EV.sh_year) / 0.45); push(360, 700, 1.1); rect(-70, -90, 140, 180, { wash: '#f4ecd8', washA: 1, w: 3, col: '#4a3418', key: 35290 }); rect(-70, -90, 140, 36, { wash: '#b82a2a', washA: 1, w: 2, col: '#4a1a1a' });
    txt(k < 0.5 ? '1874' : '1875', 0, 22, 62, { font: 'Osw', col: '#2a1a0a', align: 'center' }); if (k > 0 && k < 1) { push(0, -54, 1 - k, 0, 1); rect(-70, 0, 140, 140, { wash: '#f4ecd8', washA: 0.9, w: 2 }); pop(); }
    txt('ВЕВЕ', 0, 70, 26, { font: 'Hand', col: '#6a4a2a', align: 'center' }); pop();
  }
  function peter(t) {                                                     // Даниэль Петер: входит слева, приподнимает шляпу
    const k = clamp((t - EV.sh_name + 0.4) / 0.7); if (k <= 0) return; const x = -140 + 400 * sm(k);
    human(x, 1470, 1.2, t, { body: '#4a3a5a', bodyD: '#1a1a2a', legs: '#2a2a30', hair: '#3a2a1a', beard: 'short', face: 'grin', armL: 'down', armR: t > EV.sh_name + 0.2 ? 'wave' : 'down', seed: 35300, hat: 'merchant', hatCol: '#1a1a1a', trim: '#c8a040' });
  }
  function front(t) {                                                     // передний план: шоколадный «потолок» корки сверху с подтёками, бобы, свисающая лампа
    const c = blob([[-300, -300], [1400, -300], [1400, 120], [1200, 160], [1180, 220], [1100, 140], [860, 150], [820, 280], [740, 130], [520, 160], [480, 240], [430, 140], [200, 150], [160, 200], [100, 130], [-300, 120]], { wash: DC.milk, washA: 1, w: 4, col: DC.milkD, key: 35310 });
    shadeG(c.path, 540, -300, 540, 260, DC.milkD, 0.6); hatch(c.path, bbOf([[-300, -300], [1400, 280]]), { gap: 10, a: 0.14, col: DC.milkD, ang: 0.8, key: 35311, w: 1.2 }); pencil([[100, 40], [400, 60], [700, 36]], { w: 8, col: DC.milkL, a: 0.5, pass2: false });
    for (const dx of [160, 480, 820, 1180]) { const q = (t * 0.25 + dx / 500) % 1; ell(dx, 220 + q * 160, 7, 10, { wash: DC.milk, washA: 1 - q, line: false }); }
    for (let i = 0; i < 12; i++) { const q = rng(35320 + i); push(-100 + i * 110 + q() * 40, 1900 + q() * 30, 1, q() * 6); ell(0, 0, 24, 16, { wash: '#6a3a18', washA: 1, w: 1.6, col: '#2a1004', key: 35330 + i }); pencil([[-16, 0], [16, 0]], { w: 2, col: '#2a1004', a: 0.7, pass2: false }); pop(); }
  }
  WORLD.shell = (t, u, cat) => {
    lay(16, () => { back(t); rays(540, 560, 1.57, 0.5, 1700, 'rgba(190,220,255,1)', 0.1, 5, t); });
    lay(3.6, () => { mid(t); calendar(t); peter(t); });
    lay(1.4, () => { rect(-300, 1520, 1900, 700, { wash: '#7a5a3a', washA: 1, w: 3, col: '#1a0a04', key: 35340 }); for (let i = 0; i < 12; i++) pencil([[-300 + i * 170, 1520], [-340 + i * 180, 2200]], { w: 2, col: '#4a2a10', a: 0.5, pass2: false }); lightPool(560, 1540, 520, 100, 'rgba(255,150,60,1)', 0.3); vat(t); });
    lay(1, () => { cat(); castShadow(780, 1660, 240, 110, 0.45, 0.24); });
    lay(0.65, () => { front(t); motes(12, [0, 200, 1100, 1500], '#ffd8a0', t, 35350, { sp: 1.5, sz: 3, a: 0.3, wob: 8 }); moodDark(560, 1000, 560, 1500, '#0a0604', 0.42); });
  };
  DIR.shell = {
    outfit: 'swissP', light: { side: -1, rim: '#ffa860' }, grade: ['#ffb070', 0.06],
    act: () => [[S0.shell, 'awe'], [EV.sh_milk, 'talk'], [EV.sh_year, 'proud'], [EV.sh_idea, 'grin'], [EV.sh_name, 'smug']],
    pose: (t, u, b) => { const stir = t > EV.sh_milk; return Object.assign(b, { x: 820, y: 1660, s: 1.16, flip: true, look: [-0.5, 0.2], hand: [150, -260 + (stir ? Math.sin(t * 5) * 16 : 0)], handF: t > EV.sh_idea ? [-60, -420] : [-110, -230], prop: 'ladleP', tailUp: t > EV.sh_idea }); },
    afterCat: (t, u, P) => { if (t > EV.sh_idea && t < EV.sh_idea + 1.1) { const q = (t - EV.sh_idea) / 1.1, ax = P.x + 40 * P.s, ay = P.y - 620 * P.s - q * 40; ctx.globalAlpha = 1 - clamp((q - 0.6) / 0.4); push(ax, ay, P.s * (0.6 + 0.4 * popK(t, EV.sh_idea, 0.3))); ell(0, 0, 40, 46, { wash: '#fff0a0', washA: 1, w: 2.4, col: '#8a6a10' }); rect(-14, 40, 28, 22, { wash: '#8a8a8a', washA: 1, w: 2 }); for (let i = 0; i < 8; i++) { const a = i * 0.785; pencil([[Math.cos(a) * 60, Math.sin(a) * 66], [Math.cos(a) * 82, Math.sin(a) * 88]], { w: 4, col: '#ffe060', pass2: false }); } glow(0, 0, 100, 'rgba(255,230,120,1)', 0.4); pop(); ctx.globalAlpha = 1; } },
    hud: t => infoPlate(t, EV.sh_idea + 0.1, S1.shell - 0.05, { kind: 'num', title: 'ВЕВЕ, ШВЕЙЦАРИЯ', big: 'ПЕТЕР', sub: 'молочный шоколад, 1875', y: 560 }),
    cam: () => [[S0.shell, 600, 1100, 0.22], [EV.sh_milk, 570, 1120, 0.25], [EV.sh_year, 620, 1060, 0.26], [EV.sh_name, 640, 1100, 0.27], [S1.shell, 650, 1100, 0.28]]
  };
  // переход: шоколадная волна поднимается снизу с вязкой кромкой-подтёком; под кромкой — новая сцена, над ней — старая (без вспышек и заливки)
  TRANS_IN.shell = { a: 0.2, b: 0.6, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), fy = 2100 - 2300 * e; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(-50, 2100); for (let i = 0; i <= 24; i++) { const x = -50 + i * 50; ctx.lineTo(x, fy + Math.sin(i * 0.9 + t * 6) * 26 + (i % 3 === 0 ? 50 : 0)); } ctx.lineTo(1130, 2100); ctx.closePath(); ctx.clip(); drawBuf(B, 1.05 - e * 0.05, 540, 960); ctx.restore();
      ctx.strokeStyle = DC.milk; ctx.lineWidth = 64; ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const x = -50 + i * 50, y = fy + Math.sin(i * 0.9 + t * 6) * 26 + (i % 3 === 0 ? 50 : 0); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      ctx.strokeStyle = DC.milkL; ctx.lineWidth = 10; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const x = -50 + i * 50, y = fy - 18 + Math.sin(i * 0.9 + t * 6) * 26; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); });
  } };
})();
