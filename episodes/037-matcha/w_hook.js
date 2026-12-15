/* 037 — `hook`: «Мне пишут: „Матча зелёная, как фломастер, — значит, подкрашивают!“ Я проверил. / Откусим историю!»
   ВАУ-КАДР (приём «чужой вопрос»): макро сверху — чёрная чаша раку на весь экран, бамбуковый венчик бешено взбивает изумрудную пену зигзагом, следы-волны, микропузыри,
   пыльца порошка в луче. Сразу всплывает карточка-комментарий. «фломастер» — в кадр въезжает зелёный фломастер и чиркает по краю чаши тем же цветом. «значит» — камера отъезжает:
   утреннее кафе в Киото — окно с пагодой Ясака и клёном, полки с банками матчи, бариста за стойкой взбивает чай, лампы-абажуры. Том (графитовое худи) держит чашу.
   «подкрашивают» — Том поднимает чашу к окну и щурится; «проверил» — нюхает. «Откусим» — отпивает: зелёные пенные усы. Главный свет — окно слева (утро), второй — тёплые лампы. */
(() => {
  EV.hk_card = 0.25;                                                                   // комментарий всплывает
  EV.hk_marker = wtw('h1', 'фломастер,');
  EV.hk_out = wtw('h1', 'значит,') + 0.05;                                            // отъезд из макро к Тому
  EV.hk_dye = wtw('h1', 'подкрашивают!»');
  EV.hk_check = wtw('h1', 'проверил.');
  EV.hk_bite = EV.h2;
  SHAKES.push([EV.hk_marker + 0.1, 0.12, 5], [EV.hk_bite + 0.25, 0.12, 4]);
  KEYW.push('фломастер,', 'подкрашивают!»');

  function sky(t) {                                                       // окно: утренний Киото — небо, черепичные крыши, пагода Ясака, клён, птицы
    vgrad(-600, 1300, ['#9cc4dc', '#e8dcc0', '#f4c890']);
    for (let i = 0; i < 5; i++) { const q = rng(37001 + i); blob([[q() * 1400 - 300, 80 + i * 60], [q() * 1400 - 140, 40 + i * 60], [q() * 1400, 90 + i * 60]], { wash: '#ffffff', washA: 0.4, line: false }); }
    for (const [hx, hy, hc] of [[-260, 880, '#7a8a9a'], [360, 900, '#8a9aaa'], [900, 880, '#7a8a9a']]) { const h = blob([[hx - 400, hy + 200], [hx - 200, hy - 80], [hx, hy - 140], [hx + 220, hy - 70], [hx + 420, hy + 200]], { wash: hc, washA: 0.8, line: false }); }
    push(500, 940, 0.8); for (let f = 0; f < 5; f++) { const y = -f * 120, w = 150 - f * 18, bw = w * 0.62;      // пагода Ясака: ярусы — стены + крыши с загнутыми углами
      const wl = rect(-bw, y - 96, bw * 2, 70, { wash: '#e8dcc4', washA: 1, w: 1.8, col: '#3a2a1a', key: 37020 + f }); shadeG(wl.path, -bw, 0, bw, 0, '#6a5a3a', 0.4); for (let k = 0; k < 4; k++) rect(-bw + 10 + k * bw * 0.5, y - 86, bw * 0.3, 46, { wash: '#8a2a1a', washA: 0.8, w: 1, col: '#3a1008' });
      poly([[-w - 20, y - 4], [w + 20, y - 4], [w * 0.62, y - 40], [-w * 0.62, y - 40]], { wash: '#3a3236', washA: 1, w: 2.2, col: '#120808', key: 37010 + f }); pencil(spline([[-w - 20, y - 4], [-w - 34, y - 22]], false, 3), { w: 4, col: '#120808', pass2: false }); pencil(spline([[w + 20, y - 4], [w + 34, y - 22]], false, 3), { w: 4, col: '#120808', pass2: false }); }
    pencil([[0, -600], [0, -760]], { w: 5, col: '#3a2a2a', pass2: false }); for (let i = 0; i < 7; i++) ell(0, -620 - i * 18, 14 - i, 4, { wash: '#8a7a5a', washA: 1, w: 1 }); glow(0, -300, 380, 'rgba(255,220,160,1)', 0.12); pop();
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = -300 + i * 190 + r * 60, y = 1000 + r * 70; poly([[x, y], [x + 170, y], [x + 140, y - 46], [x + 30, y - 46]], { wash: '#4a4a52', washA: 1, w: 1.6, col: '#1a1a22', key: 37030 + r * 10 + i }); for (let k = 0; k < 6; k++) pencil([[x + 36 + k * 20, y - 44], [x + 28 + k * 24, y - 2]], { w: 1, col: '#7a7a84', a: 0.5, pass2: false }); }
    for (let i = 0; i < 3; i++) { const bx = ((t * 40 + i * 300) % 1400) - 200, by = 300 + i * 50 + Math.sin(t * 3 + i) * 10; pencil([[bx - 12, by], [bx, by + 6 + Math.sin(t * 12 + i) * 4], [bx + 12, by]], { w: 2.4, col: '#2a2a2a', pass2: false }); }
    haze('#f4e0c0', 0.12);
  }
  function cafe(t) {                                                      // средний план: рама окна, клён в окне, полки с банками матчи, лампы-абажуры, кашпо, меню-доска
    const wall = new Path2D(); wall.rect(-600, -600, 2400, 1700); wall.rect(140, 40, 640, 900);                       // стена с проёмом окна (evenodd)
    ctx.save(); ctx.fillStyle = '#e4d2b0'; ctx.fill(wall, 'evenodd'); ctx.clip(wall, 'evenodd'); hatch(new Path2D('M-600 -600 h2400 v1700 h-2400 z'), [-600, -600, 1800, 1100], { gap: 9, a: 0.08, col: '#8a6a40', ang: 0.9, key: 37049, w: 1.2 }); shadeG(new Path2D('M-600 -600 h2400 v1700 h-2400 z'), 1800, 0, 600, 0, '#6a4a24', 0.35); ctx.restore();
    for (const [x0, y0, x1, y1] of [[140, 40, 780, 40], [140, 940, 780, 940], [140, 40, 140, 940], [780, 40, 780, 940], [460, 40, 460, 940], [140, 490, 780, 490]]) pencil([[x0, y0], [x1, y1]], { w: x0 === x1 && x0 === 460 ? 12 : 22, col: '#7a5434', pass2: false });
    for (let i = 1; i < 6; i++) pencil([[140, 40 + i * 150], [780, 40 + i * 150]], { w: 3, col: '#9a744a', a: 0.6, pass2: false });
    rect(120, 940, 680, 34, { wash: '#a8845a', washA: 1, w: 2.6, col: '#3a2410' }); for (let i = 0; i < 3; i++) { const px = 200 + i * 90; const pt = blob([[px - 26, 940], [px - 30, 900], [px + 30, 900], [px + 26, 940]], { wash: ['#c86a3a', '#e8e0d0', '#3a6a5a'][i], washA: 1, w: 1.6, col: '#2a1a0a', key: 37055 + i }); shadeG(pt.path, px - 30, 0, px + 30, 0, '#000000', 0.3); for (let k = 0; k < 4; k++) pencil(spline([[px, 900], [px - 20 + k * 14, 860 - k * 6], [px - 30 + k * 20, 820 - (k % 2) * 20]], false, 4), { w: 4, col: '#3a7a2a', pass2: false }); }
    for (let r = 0; r < 3; r++) { const sy = 330 + r * 190; rect(840, sy, 320, 14, { wash: '#8a6440', washA: 1, w: 2, col: '#2a1808' }); for (const bx0 of [850, 1110]) pencil([[bx0, sy + 14], [bx0 + 14, sy + 40]], { w: 4, col: '#5a3a1a', pass2: false });
      for (let i = 0; i < 4; i++) { const bx = 852 + i * 74, h = 92 + (i % 2) * 14; const c = rect(bx, sy - h, 56, h, { wash: ['#3a7a3a', '#1e1e22', '#c8a050', '#5a9a4a', '#e8e0d0'][(i + r) % 5], washA: 1, w: 1.8, col: '#14140a', key: 37080 + r * 5 + i }); shadeG(c.path, bx, 0, bx + 56, 0, '#000000', 0.35); rect(bx + 6, sy - h + 30, 44, 26, { wash: '#f4ecd8', washA: 0.9, w: 1, col: '#3a3a2a' }); ell(bx + 28, sy - h + 43, 7, 7, { wash: '#5f9e2e', washA: 0.9, line: false }); pencil([[bx + 10, sy - h + 8], [bx + 10, sy - 10]], { w: 3, col: '#ffffff', a: 0.3, pass2: false }); } }
    for (let i = 0; i < 6; i++) { const lx = 400 + i * 4 + Math.sin(t * 0.8) * 6, ly = 60 + i * 40; pencil(spline([[1150, ly], [900 - i * 30, ly + 30], [lx + 200 - i * 60, ly + 90]], false, 6), { w: 6 - i * 0.6, col: '#5a3a24', pass2: false }); for (let k = 0; k < 4; k++) { const r = rng(37060 + i * 4 + k), mx = 1000 - i * 60 - k * 70 + r() * 30, my = ly + 40 + r() * 80; push(mx, my, 0.55 + r() * 0.3, r() * 6 + Math.sin(t * 1.3 + k) * 0.08); for (let p = 0; p < 5; p++) poly([[0, 0], [Math.cos(p * 1.26) * 40, Math.sin(p * 1.26) * 40], [Math.cos(p * 1.26 + 0.3) * 24, Math.sin(p * 1.26 + 0.3) * 24]], { wash: ['#d8482a', '#e8742a', '#c83a1e'][(p + k) % 3], washA: 0.95, w: 1, col: '#5a1a08' }); pop(); } }
    for (let r = 0; r < 3; r++) { rect(1260, 240 + r * 190, 360, 14, { wash: '#8a6440', washA: 1, w: 2, col: '#2a1808' }); for (let i = 0; i < 5; i++) { const bx = 1276 + i * 68, h = 90 + (i % 2) * 14; const c = rect(bx, 240 + r * 190 - h, 52, h, { wash: ['#3a7a3a', '#1e1e22', '#c8a050', '#5a9a4a', '#e8e0d0'][(i + r) % 5], washA: 1, w: 1.8, col: '#14140a', key: 37080 + r * 5 + i }); shadeG(c.path, bx, 0, bx + 52, 0, '#000000', 0.35); rect(bx + 6, 240 + r * 190 - h + 30, 40, 24, { wash: '#f4ecd8', washA: 0.9, w: 1, col: '#3a3a2a' }); pencil([[bx + 10, 240 + r * 190 - h + 8], [bx + 10, 240 + r * 190 - 10]], { w: 3, col: '#ffffff', a: 0.3, pass2: false }); } }
    for (const lx of [300, 760]) { const sw = Math.sin(t * 1.2 + lx) * 0.03; push(lx, -40, 1, sw); pencil([[0, 0], [0, 300]], { w: 2.4, col: '#2a2a2a', pass2: false }); const sh = blob([[-80, 300], [-60, 360], [60, 360], [80, 300], [30, 270], [-30, 270]], { wash: '#e8d8b8', washA: 1, w: 2.4, col: '#4a3a24', key: 37100 + lx }); shadeG(sh.path, 0, 270, 0, 360, '#8a6a3a', 0.4); glow(0, 370, 220, 'rgba(255,200,120,1)', 0.32); pop(); }
    push(1000, 1230, 0.8); const bd = rect(-150, -260, 260, 340, { wash: '#2a3028', washA: 1, w: 6, col: '#8a6440', key: 37110 }); shadeG(bd.path, -150, -260, 110, 80, '#000000', 0.3);
    txt('MATCHA', -20, -200, 40, { font: 'Osw', col: '#d8f0b0', align: 'center' }); for (let i = 0; i < 4; i++) { pencil([[-120, -150 + i * 50], [40, -150 + i * 50]], { w: 2, col: '#e8e8e0', a: 0.5, pass2: false }); ell(80, -150 + i * 50, 10, 10, { wash: '#a6d65a', washA: 0.7, line: false }); } pop();
  }
  function counter(t) {                                                   // стойка: бариста взбивает чай, чайник с паром, банки, кассовая плитка
    push(560, 1330, 1);
    const cs = rect(-700, -280, 1400, 320, { wash: '#b88a5a', washA: 1, w: 3, col: '#3a2410', key: 37130 }); shadeG(cs.path, 0, -280, 0, 40, '#4a2a10', 0.45); hatch(cs.path, cs.bb, { gap: 12, a: 0.12, col: '#5a3a1a', ang: 0.05, key: 37131, w: 1.4 });
    for (let i = 0; i < 28; i++) pencil([[-690 + i * 50, -270], [-690 + i * 50, 30]], { w: i % 4 ? 1.4 : 3, col: '#6a4a24', a: 0.55, pass2: false });
    for (let i = 0; i < 3; i++) { const nx = 380 + i * 110, sw = Math.sin(t * 1.4 + i) * 4; const nr = poly([[nx, -270], [nx + 110, -270], [nx + 110 + sw, -110], [nx + sw, -110]], { wash: '#2a4a6a', washA: 1, w: 1.8, col: '#0a1a2a', key: 37135 + i }); shadeG(nr.path, nx, -270, nx, -110, '#0a1a2a', 0.35); }
    ell(490, -210, 34, 34, { wash: '#f4f0e4', washA: 1, w: 1.6, col: '#0a1a2a' }); teaLeaf(490, -210, 0.24, -0.6, { key: 37139 });
    rect(-700, -300, 1400, 24, { wash: '#e8d0a8', washA: 1, w: 2.4, col: '#3a2410' });
    human(-170, -300, 1.1, t, { body: '#e8e0d0', legs: '#2a2a2a', hair: '#1a1210', face: t > EV.hk_bite ? 'grin' : 'calm', armL: 'hold', armR: 'hold', seed: 37140, hat: 'cap', hatCol: '#3a5a2a' });
    matchaBowl(-110, -318, 0.32, t, { key: 37145, zig: 1, steam: 0.6 }); chasen(-100 + Math.sin(t * 16) * 10, -366, 0.32, 0.3, { key: 37146 });
    push(-420, -330, 0.8); const k = blob([[-50, 0], [-60, -60], [-30, -100], [30, -100], [60, -60], [50, 0]], { wash: '#2a2a2e', washA: 1, w: 2.4, col: '#0a0a0e', key: 37150 }); shadeG(k.path, -60, 0, 60, 0, '#000000', 0.4); pencil(spline([[60, -60], [110, -80], [130, -110]], false, 5), { w: 8, col: '#2a2a2e', pass2: false }); rect(-10, -120, 20, 20, { wash: '#2a2a2e', washA: 1, w: 1.6 });
    for (let s = 0; s < 3; s++) { const q = (t * 0.5 + s / 3) % 1; pencil(spline([[130, -120 - q * 90], [140 + Math.sin(t * 2 + s) * 14, -160 - q * 90], [130, -200 - q * 90]], false, 6), { w: 4, col: '#ffffff', a: 0.4 * (1 - q), pass2: false }); } pop();
    for (let i = 0; i < 4; i++) { const tx = 120 + i * 70; const c = rect(tx, -390, 54, 90, { wash: i % 2 ? '#3a7a3a' : '#1e1e22', washA: 1, w: 1.8, col: '#0a0a0a', key: 37160 + i }); shadeG(c.path, tx, 0, tx + 54, 0, '#000000', 0.35); ell(tx + 27, -390, 27, 7, { wash: '#c8a050', washA: 1, w: 1.4 }); rect(tx + 8, -360, 38, 26, { wash: '#f4ecd8', washA: 0.95, w: 1, col: '#3a3a2a' }); }
    pop();
  }
  function front(t) {                                                     // передний план: лист монстеры у края, подставка для венчика, ложечка-тясяку, сито
    push(-60, 1700, 1.4, 0.3 + Math.sin(t * 0.9) * 0.03); for (let i = 0; i < 5; i++) { const a = -1.2 + i * 0.5; pencil(spline([[0, 0], [Math.cos(a) * 120, Math.sin(a) * 120 - 60], [Math.cos(a) * 240, Math.sin(a) * 200 - 60]], false, 6), { w: 30 - i * 3, col: ['#2a5a2a', '#3a6a2a', '#1e4a1e'][i % 3], pass2: false }); } pop();
    push(1240, 1760, 1.3); ell(0, 0, 90, 22, { wash: '#000000', washA: 0.3, line: false }); const st = blob([[-40, 0], [-50, -90], [-20, -140], [20, -140], [50, -90], [40, 0]], { wash: '#f4f0e4', washA: 1, w: 2.4, col: '#4a4a3a', key: 37170 }); shadeG(st.path, -50, 0, 50, 0, '#8a8a7a', 0.4); chasen(0, -150, 0.55, Math.PI, { key: 37171 }); pop();
  }
  function macro(t) {                                                     // ВАУ: вид сверху в чашу — венчик зигзагом, пена, следы, пузыри, пыльца в луче, фломастер чиркает по краю
    const fo = sm(clamp((t - EV.hk_out) / 0.45)); if (fo >= 1) return; const a = 1 - fo, sc = 1 - 0.22 * fo;
    scr(() => { ctx.globalAlpha = a; ctx.save(); ctx.translate(540, 1000); ctx.scale(sc, sc); ctx.translate(-540, -1000);
      const g = ctx.createRadialGradient(540, 1000, 200, 540, 1000, 1200); g.addColorStop(0, '#5a4636'); g.addColorStop(1, '#140e0a'); ctx.fillStyle = g; ctx.fillRect(-200, -200, 1500, 2400);
      for (let i = 0; i < 9; i++) pencil([[-100, 300 + i * 220], [1200, 260 + i * 220]], { w: 3, col: '#7a5a3a', a: 0.25, pass2: false });
      const rim = ell(540, 1000, 600, 600, { wash: MT.raku, washA: 1, w: 6, col: '#000000', key: 37200 }); shadeG(rim.path, 0, 400, 1080, 1600, '#000000', 0.4);
      for (let i = 0; i < 24; i++) { const an = i * 0.262 + 0.1, r0 = 520, r1 = 600; pencil([[540 + Math.cos(an) * r0, 1000 + Math.sin(an) * r0], [540 + Math.cos(an + 0.05) * r1, 1000 + Math.sin(an + 0.05) * r1]], { w: 8, col: MT.glaze, a: 0.5, pass2: false }); }
      const sf = ell(540, 1000, 515, 515, { wash: '#4f8f22', washA: 1, w: 3, col: '#1e3a0c', key: 37201 }); const gr = ctx.createRadialGradient(440, 880, 30, 540, 1000, 540); gr.addColorStop(0, '#c4ea7a'); gr.addColorStop(0.35, '#86c040'); gr.addColorStop(0.8, '#5c9e2a'); gr.addColorStop(1, '#2e5a14'); ctx.save(); ctx.clip(sf.path); ctx.fillStyle = gr; ctx.fillRect(0, 400, 1080, 1200);
      const wx = 540 + Math.sin(t * 15) * 150, wy = 1010 + Math.sin(t * 3.1) * 80;
      for (let k = 0; k < 14; k++) { const yy = 620 + k * 56, ph = t * 2 + k * 0.7; pencil(spline([[60, yy + Math.sin(ph) * 10], [300, yy - 24 + Math.sin(ph + 1) * 12], [540, yy + 18], [780, yy - 20 + Math.sin(ph + 2) * 12], [1020, yy + 6]], false, 8), { w: 6, col: k % 2 ? '#a8d860' : '#3e7a1c', a: 0.16, pass2: false }); }   // зигзаг-следы венчика
      for (let i = 0; i < 90; i++) { const r = rng(37210 + i), an = r() * 6.283, d = Math.sqrt(r()) * 500, life = (t * (0.6 + r()) + r()) % 1, rr = 2 + r() * 8 * (1 - life); ell(540 + Math.cos(an) * d, 1000 + Math.sin(an) * d, rr, rr, { wash: '#e8f8c0', washA: 0.25, w: 1.2, col: '#f4ffd8', a: 0.7 * (1 - life) }); }
      glow(420, 860, 300, 'rgba(255,255,230,1)', 0.22); ctx.restore();
      ctx.save(); ctx.clip(sf.path); for (let i = 0; i < 26; i++) { const an = i * 0.2417 + t * 0.4, rr = 200 + (i % 3) * 16; pencil(spline([[wx + Math.cos(an) * 26, wy + Math.sin(an) * 18], [wx + Math.cos(an) * rr * 0.7, wy + Math.sin(an) * rr * 0.5 + 20], [wx + Math.cos(an) * rr, wy + Math.sin(an) * rr * 0.62 + 10]], false, 5), { w: 7, col: i % 2 ? '#f2dca0' : '#b8944a', a: 0.95, pass2: false }); } ctx.restore();   // зубцы венчика в пене
      for (let i = 0; i < 18; i++) { const an = i * 0.349 + t * 0.4, r = rng(37215 + i); ell(wx + Math.cos(an) * 170, wy + Math.sin(an) * 104 + 14, 14 + r() * 10, 8, { wash: '#d8f4a0', washA: 0.8, w: 1.2, col: '#6aa83a' }); }   // пена вздымается вокруг венчика
      push(wx, wy, 1); const hd = poly([[-48, -10], [48, -10], [180, -900], [80, -900]], { wash: MT.bamboo, washA: 1, w: 3.4, col: MT.bambooD, key: 37205 }); shadeG(hd.path, -48, 0, 48, 0, MT.bambooD, 0.45); hatch(hd.path, hd.bb, { gap: 8, a: 0.15, col: MT.bambooD, ang: -1.45, key: 37206, w: 1.2 });
      pencil([[-24, -330], [70, -330]], { w: 5, col: MT.bambooD, pass2: false }); pencil([[20, -40], [130, -880]], { w: 8, col: '#fff4d8', a: 0.35, pass2: false }); ell(0, -10, 50, 22, { wash: '#2a2a2a', washA: 1, w: 2 }); pop();
      rays(120, 200, 1.0, 0.5, 1400, 'rgba(255,240,200,0.9)', 0.16, 6, t); motes(40, [100, 300, 1000, 1700], '#d8f0a0', t, 37220, { sp: 14, sz: 3, a: 0.6, wob: 30 });
      const mk = sm(clamp((t - EV.hk_marker + 0.35) / 0.35)); if (mk > 0) { const dr = clamp((t - EV.hk_marker) / 0.45), mx = lerp(1260, 880, mk) - dr * 380, my = lerp(1700, 1420, mk) - dr * 60;
        if (dr > 0) pencil([[750, 1453], [lerp(750, 370, dr * 0.5), 1453 - dr * 30], [mx - 130, my + 33]], { w: 34, col: MT.gL, a: 0.95, pass2: false });
        push(mx, my, 1.6, -0.25); const mb = rect(0, -26, 300, 52, { wash: '#4a9a2a', washA: 1, w: 3, col: '#14300a', key: 37230 }); shadeG(mb.path, 0, -26, 0, 26, '#14300a', 0.4); poly([[0, -26], [-60, -8], [-60, 8], [0, 26]], { wash: '#e8e0d0', washA: 1, w: 2.4, col: '#2a2a2a' }); poly([[-60, -8], [-84, 0], [-60, 8]], { wash: MT.gL, washA: 1, w: 2 }); txt('MARKER', 150, 10, 26, { font: 'Osw', col: '#e8f8d0', align: 'center' }); pop(); }
      ctx.restore(); ctx.globalAlpha = 1; });
  }
  WORLD.hook = (t, u, cat) => {
    lay(18, () => { sky(t); });
    lay(4, () => { cafe(t); rays(-100, 100, 0.55, 0.4, 1800, 'rgba(255,236,190,1)', 0.12, 6, t); });
    lay(2, () => { counter(t); motes(20, [-100, 400, 1300, 1300], '#fff4d8', t, 37240, { sp: 6, sz: 3, a: 0.4, wob: 20 }); });
    lay(1, () => { const fl = rect(-800, 1480, 2700, 700, { wash: '#6a4a30', washA: 1, w: 2, col: '#1a0a04', key: 37250 }); hatch(fl.path, fl.bb, { gap: 22, a: 0.18, col: '#3a2410', ang: 0.02, key: 37251, w: 2 });
      lightPool(560, 1520, 600, 130, 'rgba(255,220,160,1)', 0.35); push(560, 1520, 1); ell(0, 8, 210, 28, { wash: '#000000', washA: 0.3, line: false }); rect(-180, -14, 360, 24, { wash: '#c8a070', washA: 1, w: 2.6, col: '#3a2410', key: 37260 }); pencil([[0, 10], [0, 170]], { w: 18, col: '#5a3a22', pass2: false });
      rect(-150, -40, 130, 26, { wash: '#2a6a4a', washA: 1, w: 1.6, col: '#0a2a1a' }); pop(); cat(); castShadow(820, 1650, 260, 110, 0.5, 0.26); });
    lay(0.7, () => { front(t); motes(10, [0, 300, 1100, 1400], '#fff0c8', t, 37270, { sp: 3, sz: 4, a: 0.3, wob: 10 }); moodDark(600, 1000, 560, 1500, '#100808', 0.35); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'hoodMt', light: { side: -1, rim: '#ffe0a8' }, grade: ['#ffcf90', 0.04],
    act: () => [[0, 'suspicious'], [EV.hk_out, 'sideeye'], [EV.hk_dye, 'suspicious'], [EV.hk_check, 'smug'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const bite = t > EV.hk_bite && t < EV.hk_bite + 0.8, up = sm(clamp((t - EV.hk_dye) / 0.4)) * (1 - sm(clamp((t - EV.hk_check) / 0.35))), sniff = t > EV.hk_check && t < EV.hk_bite;
      const hx = bite ? 70 : sniff ? 95 : lerp(165, 140, up), hy = bite ? -335 : sniff ? -318 : lerp(-260, -368, up);
      return Object.assign(b, { x: 780, y: 1640, s: 1.16, flip: true, look: up > 0.5 ? [-0.5, -0.5] : [-0.35, 0.15], hand: [hx, hy], handF: [-100, -235], prop: 'bowlP', squint: bite || up > 0.5, tailUp: t > EV.hk_check, nod: sniff ? Math.sin(t * 9) * 0.04 : 0 }); },
    afterCat: (t, u, P) => { if (t > EV.hk_bite + 0.45) { const k = popK(t, EV.hk_bite + 0.45, 0.3), mx = P.x - 34 * P.s, my = P.y - 318 * P.s;          // зелёные пенные усы
        push(mx, my, P.s * k); blob([[-56, 0], [-40, -12], [-10, -8], [0, -14], [10, -8], [40, -12], [56, 0], [30, 10], [0, 4], [-30, 10]], { wash: MT.foam, washA: 0.95, w: 1.6, col: MT.gD }); for (let i = 0; i < 6; i++) ell(-40 + i * 16, -2, 4, 3, { wash: MT.foamL, washA: 0.9, line: false }); pop(); }
      if (t > EV.hk_bite && t < EV.hk_bite + 0.9) { const q = t - EV.hk_bite; for (let i = 0; i < 6; i++) { const r = rng(37280 + i); ell(P.x - (60 + r() * 60) * P.s, P.y - (330 + q * 160 * r()) * P.s, 4, 4, { wash: MT.foamL, washA: 1 - q, line: false }); } } },
    hud: t => { const k = popK(t, EV.hk_card, 0.4) * (1 - sm(clamp((t - EV.hk_bite + 0.25) / 0.3))); if (k <= 0) return; const lift = sm(clamp((t - EV.hk_out) / 0.6));
      const y = lerp(820, 610, lift); hudBox('комментарий', 540 - 310, y - 95, 540 + 310, y + 95); commentCard(540, y, 0.96, k);
      if (t > EV.hk_marker && t < EV.hk_out + 0.2) { const kk = popK(t, EV.hk_marker, 0.3); push(800, y + 120, kk); rect(-60, -24, 120, 48, { wash: MT.gL, washA: 1, w: 2.4, col: MT.gD }); txt('= ?', 0, 14, 36, { font: 'Osw', col: '#14300a', align: 'center' }); pop(); hudBox('= ?', 740, y + 96, 860, y + 144); } },
    cam: () => [[0, 650, 1300, 0.5], [EV.hk_out, 650, 1300, 0.5], [EV.hk_out + 1.0, 660, 1230, 0.37], [EV.hk_bite, 650, 1160, 0.31], [S1.hook, 660, 1150, 0.32]]
  };
})();
