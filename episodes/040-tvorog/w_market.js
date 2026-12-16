/* 040 — `market`: «А имя славянское: немцы в XIV веке не выговорили «творог» — вышел «кварк».»
   Рынок пограничного городка XIV века, утро: фахверковые дома, шпиль кирхи, навесы, купец с весами, монах, гусятница.
   Лавка славянки-творожницы: кадки с творогом, сыр в холстине, масло в листьях, корзина яиц; над ней доска с надписью «ТВОРОГ».
   Том — немецкий покупатель (средневековый повар): на «не выговорили» морщится и пробует слово, язык заплетается (звёздочки);
   на «творог» доска встряхивается, на «кварк» буквы переворачиваются: Т→К, О→А, О→К, «Г» отваливается — «КВАРК».
   Главный свет — утреннее солнце справа вдоль улицы. Переход В сцену: на кадр опускается сырная марля, её сдёргивают вверх — под ней рынок. */
(() => {
  EV.mk_slav = wtw('s4', 'славянское:');
  EV.mk_de = wtw('s4', 'немцы');
  EV.mk_say = wtw('s4', 'выговорили');
  EV.mk_tv = wtw('s4', 'творог');
  EV.mk_kv = wtw('s4', 'вышел');
  SHAKES.push([EV.mk_tv + 0.05, 0.1, 3], [EV.mk_kv + 0.35, 0.12, 4]);
  KEYW.push('«кварк».');
  const SGX = 400, SGY = 975;

  function town(t) {                                                      // дальний план: утреннее небо, фахверк, шпиль кирхи, флюгер, голуби
    vgrad(-300, 1300, ['#7ab0d8', '#b8d8e8', '#f0e8d0']);
    for (let i = 0; i < 4; i++) { const r = rng(42000 + i), cx = ((i * 520 + t * 12) % 2400) - 600; ell(cx, 300 + r() * 200, 200, 50, { wash: '#ffffff', washA: 0.6, line: false }); ell(cx + 90, 280 + r() * 200, 120, 40, { wash: '#ffffff', washA: 0.5, line: false }); }
    push(820, 1100, 1); const tw = rect(-60, -700, 120, 700, { wash: '#c8b8a0', washA: 1, w: 2.4, col: '#3a3024', key: 42010 }); shadeG(tw.path, -60, 0, 60, 0, '#5a4a34', 0.45); hatch(tw.path, tw.bb, { gap: 14, a: 0.12, col: '#5a4a34', ang: 0, key: 42011 });
    poly([[-74, -700], [0, -1020], [74, -700]], { wash: '#4a6a6a', washA: 1, w: 2.4, col: '#1a2a2a' }); pencil([[0, -1020], [0, -1080]], { w: 4, col: '#2a2a2a', pass2: false }); push(0, -1080, 1, Math.sin(t * 0.7) * 0.4); poly([[0, -6], [34, 0], [0, 6]], { wash: '#c8a040', washA: 1, w: 1.4, col: '#5a4010' }); pop();
    for (let i = 0; i < 3; i++) { ell(0, -560 + i * 150, 18, 28, { wash: '#2a2a3a', washA: 1, w: 1.6, col: '#0a0a14' }); } ell(0, -380, 40, 40, { wash: '#f0e8d0', washA: 1, w: 2, col: '#3a3024' }); pencil([[0, -380], [0, -406]], { w: 3, col: '#1a1a1a', pass2: false }); pencil([[0, -380], [16, -374]], { w: 3, col: '#1a1a1a', pass2: false }); pop();   // кирха с часами
    for (let i = 0; i < 6; i++) { const hx = -500 + i * 330, hh = 380 + (i % 3) * 70, r = rng(42020 + i);   // фахверковые дома
      const hs = rect(hx, 1200 - hh, 300, hh, { wash: ['#f0e4c8', '#e8d8b8', '#f4ead4'][i % 3], washA: 1, w: 2.4, col: '#2a1a0a', key: 42030 + i }); shadeG(hs.path, hx, 0, hx + 300, 0, '#8a7050', 0.35);
      for (let k = 0; k < 4; k++) pencil([[hx + k * 100, 1200 - hh], [hx + k * 100, 1200]], { w: 9, col: '#4a2a14', pass2: false }); for (let k = 0; k < 3; k++) pencil([[hx, 1200 - hh + 20 + k * hh / 3], [hx + 300, 1200 - hh + 20 + k * hh / 3]], { w: 9, col: '#4a2a14', pass2: false });
      for (let k = 0; k < 3; k++) { pencil([[hx + k * 100, 1200 - hh + 20 + hh / 3], [hx + k * 100 + 100, 1200 - hh + 20]], { w: 7, col: '#4a2a14', pass2: false }); rect(hx + 30 + k * 100, 1200 - hh + 50 + hh / 3, 40, 50, { wash: r() > 0.5 ? '#3a4a5a' : '#ffd890', washA: 1, w: 1.6, col: '#1a1a1a' }); }
      poly([[hx - 20, 1200 - hh], [hx + 150, 1200 - hh - 220], [hx + 320, 1200 - hh]], { wash: ['#a84a2a', '#8a3a24', '#b85a34'][i % 3], washA: 1, w: 2.4, col: '#2a0a04' });
      for (let k = 0; k < 6; k++) pencil([[hx + 10 + k * 26, 1200 - hh - k * 30], [hx + 290 - k * 26, 1200 - hh - k * 30]], { w: 2, col: '#5a1a0a', a: 0.5, pass2: false }); }
    for (let i = 0; i < 5; i++) { const ph = (t * 0.12 + i * 0.2) % 1, bx = -300 + ph * 1700, by = 480 + Math.sin(ph * 9 + i) * 40, f = Math.sin(t * 7 + i) * 10; pencil([[bx - 16, by - f], [bx, by], [bx + 16, by - f]], { w: 3, col: '#4a4a5a', pass2: false }); }   // голуби
  }
  function square(t) {                                                    // рынок: навесы лавок, купец с весами, монах, гусятница с гусями, мальчишка
    for (let i = 0; i < 4; i++) { const sx = -400 + i * 420; push(sx, 1240, 1);   // соседние лавки
      for (const px of [-150, 150]) pencil([[px, 0], [px, -280]], { w: 8, col: '#5a3a1a', pass2: false });
      const aw = poly([[-180, -280], [180, -280], [200, -220], [-200, -220]], { wash: ['#c83a2a', '#2a6a8a', '#d8a030', '#5a8a3a'][i], washA: 1, w: 2, col: '#2a0a04', key: 42060 + i }); void aw; for (let k = 0; k < 6; k++) poly([[-200 + k * 67, -220], [-166 + k * 67, -190], [-133 + k * 67, -220]], { wash: ['#c83a2a', '#2a6a8a', '#d8a030', '#5a8a3a'][i], washA: 1, w: 1.4, col: '#2a0a04' });
      rect(-170, -60, 340, 60, { wash: '#8a6440', washA: 1, w: 2, col: '#2a1608' }); for (let k = 0; k < 5; k++) ell(-120 + k * 60, -70, 22, 14, { wash: ['#e8b040', '#c83a2a', '#7aa03a', '#e8d8b0', '#8a4a2a'][(k + i) % 5], washA: 1, w: 1.2, col: '#2a1a0a' }); pop(); }
    human(160, 1330, 0.7, t, { body: '#3a5a8a', legs: '#2a2a3a', hair: '#8a5a2a', face: 'smile', armL: 'hold', armR: 'hold', seed: 42070, hat: 'merchant', hatCol: '#c83a2a', belt: '#5a3a1a' });   // купец с весами
    push(160, 1120, 0.7); pencil([[0, 0], [0, -60]], { w: 4, col: '#5a4a2a', pass2: false }); const tilt = Math.sin(t * 1.5) * 0.15; pencil([[-60, -60 + tilt * 60], [60, -60 - tilt * 60]], { w: 4, col: '#5a4a2a', pass2: false });
    for (const sd of [-1, 1]) { const py = -60 - sd * tilt * 60; pencil([[sd * 60, py], [sd * 60 - 20, py + 50]], { w: 1.4, col: '#3a3a3a', pass2: false }); pencil([[sd * 60, py], [sd * 60 + 20, py + 50]], { w: 1.4, col: '#3a3a3a', pass2: false }); ell(sd * 60, py + 52, 26, 7, { wash: '#c8a040', washA: 1, w: 1.4, col: '#5a4010' }); } pop();
    human(560, 1330, 0.68, t, { body: '#5a4a3a', legs: '#3a2a1a', hair: '#3a2a1a', face: t > EV.mk_kv + 0.3 ? 'grin' : 'calm', armL: 'hold', armR: 'down', seed: 42072, long: true, hat: 'hood', hatCol: '#4a3a2a' });   // монах
    human(960, 1330, 0.66, t, { body: '#c86a3a', legs: '#5a3a1a', hair: '#e8c870', face: 'smile', armL: 'point', armR: 'hold', seed: 42074, flip: -1 });   // гусятница
    for (let i = 0; i < 3; i++) { const gx = 880 + i * 70 + Math.sin(t * 1.3 + i) * 16, gy = 1340; push(gx, gy, 0.5, 0, i % 2 ? -1 : 1); const gb = ell(0, -40, 50, 28, { wash: '#f4f4f0', washA: 1, w: 2, col: '#4a4a4a', key: 42080 + i }); void gb; pencil(spline([[34, -50], [50, -90], [60, -110]], false, 8), { w: 12, col: '#f4f4f0', pass2: false }); ell(62, -112, 12, 10, { wash: '#f4f4f0', washA: 1, w: 1.6, col: '#4a4a4a' }); poly([[72, -114], [92, -110], [72, -104]], { wash: '#e89030', washA: 1, line: false }); pencil([[-6, -12], [-6, 10]], { w: 4, col: '#e89030', pass2: false }); pencil([[10, -12], [10, 10]], { w: 4, col: '#e89030', pass2: false }); pop(); }
    for (let i = 0; i < 8; i++) { const r = rng(42090 + i); pencil([[-500 + i * 240, 1000], [-380 + i * 240, 1030]], { w: 2, col: '#3a2a1a', pass2: false }); poly([[-480 + i * 240, 1004], [-460 + i * 240, 1050], [-440 + i * 240, 1012]], { wash: ['#c83a2a', '#e8c040', '#2a6a8a'][i % 3], washA: 1, w: 1, col: '#2a1a0a' }); void r; }   // флажки-гирлянда
  }
  function stall(t) {                                                     // лавка творожницы: столбы, полосатый навес, доска-вывеска, сама торговка
    for (const px of [140, 640]) { const pp = rect(px - 14, 700, 28, 760, { wash: '#6a4424', washA: 1, w: 2.2, col: '#2a1608', key: 42100 + px }); shadeG(pp.path, px - 14, 0, px + 14, 0, '#2a1608', 0.4); }
    const aw = poly([[100, 720], [680, 720], [720, 820], [60, 820]], { wash: '#f0e8d4', washA: 1, w: 2.4, col: '#3a2a14', key: 42110 }); shadeG(aw.path, 0, 720, 0, 820, '#a89070', 0.35);
    for (let k = 0; k < 8; k++) poly([[100 + k * 72.5, 720], [136 + k * 72.5, 720], [140 + k * 82.5 - 4 * k, 820], [60 + k * 82.5, 820]], { wash: '#4a7a5a', washA: k % 2 ? 0 : 0.85, line: false });
    for (let k = 0; k < 9; k++) poly([[60 + k * 73, 820], [96 + k * 73, 860], [133 + k * 73, 820]], { wash: k % 2 ? '#4a7a5a' : '#f0e8d4', washA: 1, w: 1.4, col: '#3a2a14' });
    human(400, 1480, 0.9, t, { body: '#e8d8b8', legs: '#5a3a1a', hair: '#8a3a1a', face: t > EV.mk_say && t < EV.mk_kv ? 'suspicious' : t > EV.mk_kv + 0.2 ? 'shock' : 'smile', armL: 'hold', armR: t > EV.mk_tv - 0.1 && t < EV.mk_kv ? 'point' : 'hold', seed: 42120, trim: '#c83a2a', hat: 'scarf', hatCol: '#c83a2a' });   // славянка в платке
    pencil([[SGX - 120, 880], [SGX - 110, SGY - 60]], { w: 3, col: '#3a2a14', pass2: false }); pencil([[SGX + 120, 880], [SGX + 110, SGY - 60]], { w: 3, col: '#3a2a14', pass2: false });   // верёвки вывески
    const sh = t > EV.mk_tv && t < EV.mk_tv + 0.5 ? Math.sin((t - EV.mk_tv) * 40) * 0.04 * (1 - (t - EV.mk_tv) / 0.5) : 0;
    push(SGX, SGY, 1, sh + Math.sin(t * 1.4) * 0.012); const bd = rect(-150, -60, 300, 120, { wash: '#a87a4a', washA: 1, w: 3, col: '#2a1608', key: 42130 }); shadeG(bd.path, -150, -60, 150, 60, '#5a3a1a', 0.35); hatch(bd.path, bd.bb, { gap: 9, a: 0.18, col: '#5a3a1a', ang: 0.03, key: 42131 });
    for (const [cx, cy] of [[-136, -46], [136, -46], [-136, 46], [136, 46]]) ell(cx, cy, 5, 5, { wash: '#3a3a3a', washA: 1, line: false });
    const OLD = ['Т', 'В', 'О', 'Р', 'О', 'Г'], NEW = ['К', 'В', 'А', 'Р', 'К', ''], sp = 42;
    for (let i = 0; i < 6; i++) { const tf = EV.mk_kv + 0.08 + i * 0.06, f = clamp((t - tf) / 0.22), lx = -110 + i * sp + (t > EV.mk_kv ? (i >= 5 ? 0 : 21 * sm(clamp((t - EV.mk_kv - 0.7) / 0.3))) : 0);
      if (OLD[i] === NEW[i] || f <= 0) { if (i === 5 && f > 0) { const q = clamp((t - tf) / 0.8); push(lx + q * 40, 10 + q * q * 500, 1, q * 4); txt(OLD[i], 0, 0, 60, { font: 'Hand', col: '#2a1408' }); pop(); } else txt(OLD[i], lx, 10, 60, { font: 'Hand', col: '#2a1408' }); continue; }
      if (i === 5) { const q = clamp((t - tf) / 0.8); push(lx + q * 40, 10 + q * q * 500, 1, q * 4); txt(OLD[i], 0, 0, 60, { font: 'Hand', col: '#2a1408' }); pop(); continue; }
      const sy = Math.abs(Math.cos(f * Math.PI)); push(lx, 10, 1); ctx.scale(1, Math.max(0.05, sy)); txt(f < 0.5 ? OLD[i] : NEW[i], 0, 0, 60, { font: 'Hand', col: f < 0.5 ? '#2a1408' : '#c8241e' }); pop(); }
    hudBox('mk_sign', -150, -60, 150, 60); pop();
  }
  function counter(t) {                                                   // прилавок: кадки творога, сыр в холстине, масло в лопухах, яйца, кувшин сметаны, черпак
    push(380, 1440, 1); ell(0, 14, 420, 26, { wash: '#000000', washA: 0.3, line: false });
    const tp = rect(-400, 0, 800, 36, { wash: '#9a7048', washA: 1, w: 3, col: '#2a1608', key: 42140 }); shadeG(tp.path, 0, 0, 0, 36, '#2a1608', 0.4); hatch(tp.path, tp.bb, { gap: 7, a: 0.2, col: '#3a2410', ang: 0.02, key: 42141 });
    const fr = rect(-380, 36, 760, 300, { wash: '#7a5434', washA: 1, w: 3, col: '#1a0a04', key: 42142 }); shadeG(fr.path, 0, 36, 0, 336, '#1a0a04', 0.5); for (let i = 0; i < 8; i++) pencil([[-380 + i * 95, 36], [-380 + i * 95, 336]], { w: 2, col: '#3a2410', a: 0.6, pass2: false });
    for (let j = 0; j < 2; j++) { const kx = -260 + j * 200; const tb = blob([[kx - 80, 0], [kx - 90, -110], [kx + 90, -110], [kx + 80, 0]], { wash: '#8a6440', washA: 1, w: 2.4, col: '#2a1608', key: 42150 + j }); shadeG(tb.path, kx - 90, 0, kx + 90, 0, '#2a1608', 0.4);   // кадки
      for (let k = 0; k < 3; k++) pencil([[kx - 88 + k * 2, -24 - k * 34], [kx + 88 - k * 2, -24 - k * 34]], { w: 5, col: '#3a3a3a', pass2: false }); curdPile(kx, -108, 170, 60, t, { key: 42160 + j * 20, n: 10, wet: j }); }
    push(140, 0, 1); const ch = ell(0, -50, 70, 50, { wash: '#f4ead0', washA: 1, w: 2.2, col: '#6a5a3a', key: 42200 }); hatch(ch.path, ch.bb, { gap: 6, a: 0.25, col: '#8a7a5a', ang: 0.7, key: 42201 }); hatch(ch.path, ch.bb, { gap: 6, a: 0.25, col: '#8a7a5a', ang: -0.7, key: 42202 }); pencil([[-10, -100], [6, -120], [16, -100]], { w: 3, col: '#6a5a3a', pass2: false }); pop();   // сыр в холстине
    push(270, 0, 1); for (let i = 0; i < 2; i++) { blob([[-40 + i * 40, 0], [-50 + i * 40, -30], [-20 + i * 40, -50], [10 + i * 40, -30], [0 + i * 40, 0]], { wash: '#5a8a3a', washA: 1, w: 1.6, col: '#1a3a0a' }); ell(-22 + i * 40, -22, 22, 14, { wash: '#f8e080', washA: 1, w: 1.4, col: '#8a6a10' }); } pop();   // масло в лопухах
    push(-380, -2, 1); const bk = blob([[-50, 0], [-60, -60], [60, -60], [50, 0]], { wash: '#a8844a', washA: 1, w: 2, col: '#3a2410', key: 42210 }); hatch(bk.path, bk.bb, { gap: 8, a: 0.35, col: '#5a3a1a', ang: 0.8, key: 42211 }); for (let i = 0; i < 5; i++) ell(-36 + i * 18, -64 - (i % 2) * 8, 12, 15, { wash: '#f4ead8', washA: 1, w: 1.4, col: '#8a7a5a' }); pop();   // яйца
    push(-80, -4, 1, 0.5); pencil([[0, 0], [0, -90]], { w: 6, col: '#6a4424', pass2: false }); ell(0, 4, 26, 16, { wash: '#8a6440', washA: 1, w: 1.6, col: '#2a1608' }); pop();   // черпак
    pop();
    lightPool(380, 1450, 440, 70, 'rgba(255,240,200,1)', 0.25);
  }
  function front(t) {                                                     // передний план: бочка с кислым молоком, капустные кочаны, курица
    push(1120, 2000, 1.4); const br = blob([[-130, 0], [-150, -150], [-130, -300], [130, -300], [150, -150], [130, 0]], { wash: '#8a6440', washA: 1, w: 3, col: '#2a1608', key: 42220 }); shadeG(br.path, -150, 0, 150, 0, '#2a1608', 0.5);
    for (let k = 0; k < 3; k++) pencil(spline([[-140, -40 - k * 110], [0, -30 - k * 110], [140, -40 - k * 110]], false, 10), { w: 8, col: '#3a3a3a', pass2: false }); ell(0, -300, 130, 26, { wash: '#f6f4ee', washA: 1, w: 2.4, col: '#2a1608' }); pop();
    push(-70, 2010, 1.3); for (let i = 0; i < 3; i++) { const cb = ell(-90 + i * 90, -60 - (i % 2) * 30, 64, 56, { wash: '#8ab05a', washA: 1, w: 2.2, col: '#2a4a1a', key: 42230 + i }); shadeG(cb.path, -150 + i * 90, 0, -30 + i * 90, 0, '#2a4a1a', 0.4); for (let k = 0; k < 3; k++) pencil(spline([[-90 + i * 90, -100], [-70 + i * 90 - k * 16, -60], [-90 + i * 90, -14]], false, 8), { w: 2, col: '#4a7a2a', pass2: false }); } pop();
    const hx = 860 + Math.sin(t * 0.9) * 50; push(hx, 1960, 0.9, 0, Math.cos(t * 0.9) > 0 ? 1 : -1); ell(0, -50, 50, 36, { wash: '#c8743a', washA: 1, w: 2, col: '#3a1a0a', key: 42240 }); ell(40, -86, 20, 20, { wash: '#c8743a', washA: 1, w: 1.6, col: '#3a1a0a' }); poly([[40, -108], [46, -124], [52, -108]], { wash: '#d82a2a', washA: 1, line: false }); poly([[58, -88], [72, -84], [58, -80]], { wash: '#e8a030', washA: 1, line: false });
    const pk = Math.max(0, Math.sin(t * 4)); void pk; pencil([[-6, -16], [-6, 6]], { w: 4, col: '#e8a030', pass2: false }); pencil([[10, -16], [10, 6]], { w: 4, col: '#e8a030', pass2: false }); pop();   // курица
  }
  WORLD.market = (t, u, cat) => {
    lay(18, () => { town(t); haze('#f0e8d0', 0.1); });
    lay(5, () => { square(t); rays(1400, 400, 2.5, 0.5, 1600, 'rgba(255,240,200,1)', 0.1, 6, t); });
    lay(1.6, () => { stall(t); });
    lay(1, () => { const pv = rect(-800, 1500, 2700, 700, { wash: '#8a8070', washA: 1, w: 2, col: '#2a2418', key: 42250 }); for (let r2 = 0; r2 < 6; r2++) for (let c = 0; c < 14; c++) { const r = rng(42260 + r2 * 14 + c); ell(-700 + c * 190 + (r2 % 2) * 95, 1530 + r2 * 80, 80, 30, { wash: ['#a89a88', '#9a8c7a', '#b8aa98'][(r2 + c) % 3], washA: 1, w: 1.4, col: '#3a3024' }); void r; }   // брусчатка
      counter(t); cat(); castShadow(760, 1660, 260, 170, -0.35, 0.28); });
    lay(0.7, () => { front(t); motes(14, [-200, 600, 1300, 1600], '#fff0c0', t, 42270, { sp: 2, sz: 2.4, a: 0.4, wob: 18 }); moodDark(540, 1100, 640, 1500, '#2a1a0a', 0.2); });
  };
  DIR.market = {
    outfit: 'mktT', light: { side: 1, rim: '#fff0c0' }, grade: ['#ffd890', 0.05],
    act: () => [[S0.market, 'talk'], [EV.mk_de, 'proud'], [EV.mk_say, 'annoyed'], [EV.mk_tv, 'suspicious'], [EV.mk_kv, 'laugh']],
    pose: (t, u, b) => { const say = t > EV.mk_say && t < EV.mk_kv, kv = t > EV.mk_kv;
      return Object.assign(b, { x: 760, y: 1650, s: 1.15, flip: true, look: say ? [-0.8, -0.6] : kv ? [0, 0] : [-0.6, -0.2],
        hand: say ? [100, -330] : kv ? [160, -330] : [110, -220], handF: say ? [-70, -300] : kv ? [-150, -300] : [-96, -210], squint: say && t > EV.mk_tv, tilt: say ? 0.05 : 0, tailUp: kv }); },
    afterCat: (t, u, P) => { if (t > EV.mk_say && t < EV.mk_kv) { for (let i = 0; i < 4; i++) { const an = t * 5 + i * 1.57, cx = P.x - 40 * P.s + Math.cos(an) * 70, cy = P.y - 560 * P.s + Math.sin(an) * 26;   // язык заплетается: звёздочки над головой
        poly([[cx, cy - 12], [cx + 4, cy - 4], [cx + 12, cy], [cx + 4, cy + 4], [cx, cy + 12], [cx - 4, cy + 4], [cx - 12, cy], [cx - 4, cy - 4]], { wash: '#ffe060', washA: 0.9, w: 1, col: '#8a6a10' }); } } },
    cam: () => [[S0.market, 560, 1120, 0.24], [EV.mk_say, 520, 1130, 0.3], [EV.mk_kv, 500, 1120, 0.32], [S1.market, 520, 1130, 0.32]]
  };
  TRANS_IN.market = { a: 0.05, b: 0.62, runA: 1, fx(k, t, A, B) {      // на кадр опускается сырная марля, её сдёргивают вверх — под ней рынок
    const down = sm(clamp(k / 0.4)), up = sm(clamp((k - 0.45) / 0.55)); if (k < 0.45) drawBuf(A, 1, 540, 960); else drawBuf(B, 1.06 - 0.06 * up, 540, 960);
    const bot = k < 0.45 ? down * 1960 : 1960 - up * 2300; if (bot <= -40) return;
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(1080, -20); for (let x = 1080; x >= 0; x -= 40) ctx.lineTo(x, bot + Math.sin(x * 0.02 + t * 6) * 26); ctx.closePath(); ctx.clip();
      ctx.fillStyle = 'rgba(248,244,232,' + (k < 0.45 ? 0.55 + down * 0.35 : 0.9) + ')'; ctx.fillRect(0, 0, 1080, 1960);
      ctx.strokeStyle = 'rgba(200,190,160,0.7)'; ctx.lineWidth = 3; for (let x = -20; x < 1100; x += 14) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + Math.sin(x) * 4, 1960); ctx.stroke(); } for (let y = 0; y < 1960; y += 14) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y + Math.sin(y) * 4); ctx.stroke(); }
      const g = ctx.createLinearGradient(0, bot - 200, 0, bot); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(120,100,70,0.35)'); ctx.fillStyle = g; ctx.fillRect(0, bot - 200, 1080, 200); ctx.restore(); }); } };
})();
