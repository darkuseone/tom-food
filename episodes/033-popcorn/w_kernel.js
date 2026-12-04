/* 033 — `kernel` (ТОМ-МАЛЫШ): «Секрет — капля воды в зерне: на ста восьмидесяти градусах пар рвёт его — бах!»
   Том-малыш (шахтёр с фонарём, miner) внутри гигантского зерна: своды оболочки светятся оранжевым, стены — соты крахмала, посередине —
   огромная дрожащая капля воды. Том-малыш идёт к ней, тычет пальцем, капля колышется. На стене — термометр, ртуть ползёт до 180°. «пар» —
   капля закипает, пузыри и пар заполняют зерно, стены раздуваются, бегут трещины; «бах!» — оболочка лопается, всё выворачивается белой пеной
   хлопьев, Том-малыш вылетает вверх на хлопье. Главный свет — жар снаружи (оранжевый сквозь оболочку), второй — фонарь Тома.
   Переход В сцену: из центра растёт силуэт зерна-капли и раскрывает внутренности зерна. */
(() => {
  EV.kn_secret = wtw('s2', 'Секрет');
  EV.kn_drop = wtw('s2', 'капля');
  EV.kn_kern = wtw('s2', 'зерне:');
  EV.kn_180 = wtw('s2', 'ста');
  EV.kn_steam = wtw('s2', 'пар');
  EV.kn_tear = wtw('s2', 'рвёт');
  EV.kn_bah = wtw('s2', 'бах!');
  SHAKES.push([EV.kn_bah, 0.25, 10], [EV.kn_tear, 0.15, 4]);
  KEYW.push('капля', 'бах!');
  const DX = 600, DY = 1180;                                               // капля
  const heat = t => t < EV.kn_kern ? 0.15 : clamp((t - EV.kn_kern) / (EV.kn_steam - EV.kn_kern + 0.01)), boom = t => t < EV.kn_bah ? 0 : sm(clamp((t - EV.kn_bah) / 0.6));
  const swell = t => t < EV.kn_steam ? 0 : clamp((t - EV.kn_steam) / (EV.kn_bah - EV.kn_steam + 0.01));

  function shell(t) {                                                     // дальний план: своды оболочки, просвечивающие жаром снаружи, жилки
    const h = heat(t), sw = swell(t), b = boom(t);
    vgrad(-700, 2000, [lerpC('#5a2a0a', '#c84a10', h), lerpC('#8a4a14', '#f88a20', h), lerpC('#4a2008', '#a83a08', h)]);
    for (let i = 0; i < 9; i++) { const a = -1.4 + i * 0.35, R = 1300 + sw * 120 + Math.sin(t * 20) * sw * 10; pencil(spline([[560, 900], [560 + Math.cos(a) * R * 0.5, 900 + Math.sin(a) * R * 0.5], [560 + Math.cos(a) * R, 900 + Math.sin(a) * R]], false, 6), { w: 6, col: lerpC('#7a3a0a', '#ffb050', h), a: 0.6, pass2: false }); }
    glow(560, 400, 700, 'rgba(255,150,60,1)', 0.15 + h * 0.3);
    if (sw > 0.2) { const r = rng(33701); for (let i = 0; i < 6; i++) { const x0 = -200 + r() * 1500, y0 = 200 + r() * 600, L = []; let x = x0, y = y0; for (let k = 0; k < 6; k++) { L.push([x, y]); x += (r() - 0.5) * 120; y += 40 + r() * 60 * sw; } pencil(L, { w: 4 + sw * 4, col: '#2a0a02', a: sw, pass2: false }); } }
    if (b > 0) { ctx.save(); ctx.globalAlpha = b; vgrad(-700, 2000, ['#fff8e8', '#fbf0d8', '#f0dcb0']); ctx.restore(); }
  }
  function starch(t) {                                                    // средний план: соты крахмала по стенам, зёрнышки-гранулы, подпорки
    const sw = swell(t), b = boom(t), h = heat(t);
    for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++) { const cx = -300 + i * 190 + (row % 2) * 95, cy = 500 + row * 120; if (Math.abs(cx - DX) < 260 && Math.abs(cy - DY) < 260) continue;
      const pf = clamp(sw * 1.3 - ((cx + cy) % 7) * 0.05) + b, R = 80 + pf * 30;
      const c = poly([0, 1, 2, 3, 4, 5].map(k => [cx + Math.cos(k * 1.047) * R, cy + Math.sin(k * 1.047) * R * 0.7]), { wash: lerpC('#f4e0b0', '#fff8ec', pf), washA: 1, w: 2.4, col: lerpC('#a87a3a', '#d8c8a0', b), key: 33710 + row * 10 + i });
      shadeG(c.path, cx, cy - R, cx, cy + R, '#c8a060', 0.3 * (1 - b)); for (let k = 0; k < 3; k++) ell(cx - 20 + k * 20, cy + (k % 2) * 10, 10 + pf * 8, 8 + pf * 6, { wash: '#fffaf0', washA: 0.8, line: false }); }
    if (h > 0.3 && b < 1) for (let i = 0; i < 12; i++) { const q = (t * 0.7 + i / 12) % 1; ell(-200 + (i * 137) % 1500, 1500 - q * 900, 4 + q * 6, 4 + q * 6, { wash: '#ffffff', washA: (1 - q) * 0.4 * h, line: false }); }
    push(980, 880, 1); rect(-34, -380, 68, 460, { wash: '#f4f0e6', washA: 1, w: 3, col: '#3a2a1a' }); for (let i = 0; i < 10; i++) pencil([[-34, -340 + i * 40], [-14, -340 + i * 40]], { w: 2, col: '#3a2a1a', pass2: false });
    const tq = t < EV.kn_180 ? 0.2 : 0.2 + 0.8 * clamp((t - EV.kn_180) / 0.8); rect(-10, 40 - tq * 380, 20, tq * 380, { wash: '#d82a1a', washA: 1, line: false }); ell(0, 60, 26, 26, { wash: '#d82a1a', washA: 1, w: 2, col: '#5a0a08' });
    if (t > EV.kn_180) { const k = popK(t, EV.kn_180, 0.35); push(-260, 40, k); pencil([[90, 0], [230, 20]], { w: 3, col: '#f8c860', pass2: false }); rect(-90, -40, 180, 80, { wash: '#2a1a10', washA: 1, w: 3, col: '#f8c860' }); txt('180°', 0, 18, 52, { font: 'Osw', col: '#ffd070' }); hudBox('табличка 180°', -90, -40, 90, 40); pop(); }
    pop();
  }
  function drop(t) {                                                      // ближний план: капля воды дрожит, отражает фонарь, закипает → пар → взрыв в хлопья
    const h = heat(t), sw = swell(t), b = boom(t), poke = t > EV.kn_drop && t < EV.kn_drop + 1 ? Math.sin((t - EV.kn_drop) * 18) * 14 * (1 - (t - EV.kn_drop)) : 0;
    if (b < 0.6) { const R = 230 * (1 - sw * 0.6) * (1 - b), wob = Math.sin(t * 5) * 8 + poke;
      const d = blob([[DX - R - wob, DY + 20], [DX - R * 0.6, DY - R * 0.9], [DX, DY - R * 1.25 + wob], [DX + R * 0.6, DY - R * 0.9], [DX + R + wob, DY + 20], [DX + R * 0.5, DY + R * 0.85], [DX - R * 0.5, DY + R * 0.85]], { wash: '#6ab8f0', washA: 0.75, w: 3, col: '#1a5a9a', key: 33740 });
      shadeG(d.path, DX - R, DY, DX + R, DY, '#2a6ab0', 0.35); ell(DX - R * 0.4, DY - R * 0.5, R * 0.18, R * 0.3, { wash: '#ffffff', washA: 0.75, line: false }); ell(DX + R * 0.3, DY + R * 0.4, R * 0.1, R * 0.06, { wash: '#ffffff', washA: 0.5, line: false });
      if (h > 0.5) for (let i = 0; i < 10; i++) { const q = (t * (1.5 + h) + i / 10) % 1; ell(DX - R * 0.6 + (i * 53) % (R * 1.2), DY + R * 0.6 - q * R * 1.6, 6 + q * 10, 6 + q * 10, { wash: '#e8f6ff', washA: (1 - q) * 0.8, w: 1.4, col: '#4a8ac8' }); } }
    if (sw > 0) for (let i = 0; i < 9; i++) { const q = (t * 0.9 + i / 9) % 1, a = i * 0.7; pencil(spline([[DX + Math.cos(a) * 60, DY - 60], [DX + Math.cos(a) * (120 + q * 300), DY - 200 - q * 300], [DX + Math.cos(a) * (200 + q * 500), DY - 300 - q * 500]], false, 6), { w: 30 * (1 - q), col: '#f4f8fc', a: 0.5 * sw * (1 - q) * (1 - b), pass2: false }); }
    if (b > 0) for (let i = 0; i < 22; i++) { const r = rng(33750 + i), q = clamp(b * 1.3 - r() * 0.3); if (q <= 0) continue; popFlake(DX + (r() - 0.5) * 1800 * q, DY + (r() - 0.6) * 1600 * q, (1.2 + r() * 2.2) * q, r() * 6 + q * 3, 33760 + i); }
  }
  function front(t) {                                                     // передний план: края крахмальных сот у камеры, капельки конденсата
    const b = boom(t); for (const [x, y, s] of [[-200, 1800, 1.6], [1280, 1760, 1.5], [1200, 300, 1.4]]) { push(x, y, s); const c = poly([0, 1, 2, 3, 4, 5].map(k => [Math.cos(k * 1.047) * 120, Math.sin(k * 1.047) * 90]), { wash: lerpC('#e8c890', '#fff8ec', b), washA: 1, w: 3, col: '#8a5a20' }); shadeG(c.path, 0, -90, 0, 90, '#a87a3a', 0.4 * (1 - b)); pop(); }
    for (let i = 0; i < 6; i++) { const r = rng(33770 + i); ell(-100 + r() * 1300, 300 + r() * 1400, 6, 9, { wash: '#bfe4ff', washA: 0.5 * heat(t) * (1 - b), w: 1, col: '#4a8ac8' }); }
  }
  WORLD.kernel = (t, u, cat) => {
    lay(10, () => { shell(t); haze('#ff9040', 0.05); });
    lay(2.6, () => { starch(t); });
    lay(1, () => { drop(t); lightPool(560, 1460, 600, 90, 'rgba(255,170,90,1)', 0.25); cat(); castShadow(560, 1460, 160, 60, 0.2, 0.2); });
    lay(0.65, () => { front(t); motes(14, [0, 300, 1100, 1500], '#ffe0b0', t, 33780, { sp: -6, sz: 4, a: 0.35, wob: 6 }); moodDark(560, 1000, 520, 1500, '#1a0602', 0.35 * (1 - boom(t))); });
  };
  DIR.kernel = {
    outfit: 'miner', light: { side: 1, rim: '#ffb060' }, grade: ['#ff9050', 0.05],
    act: () => [[S0.kernel, 'awe'], [EV.kn_drop, 'grin'], [EV.kn_180, 'suspicious'], [EV.kn_steam, 'scared'], [EV.kn_bah, 'laugh']],
    pose: (t, u, b) => { const w0 = S0.kernel, wq = clamp((t - w0) / Math.max(0.5, EV.kn_drop - w0)); let x = 260 + 200 * sm(wq), y = 1450, walk = wq < 1 ? t * 9 : undefined, rot = 0;
      if (t > EV.kn_steam && t < EV.kn_bah) { x -= 40 * swell(t); walk = t * 14; }
      if (t > EV.kn_bah) { const q = clamp((t - EV.kn_bah) / 0.9); x += q * 120; y -= Math.sin(q * 1.6) * 640; rot = q * 0.5; walk = undefined; }
      return Object.assign(b, { x, y, s: 0.66, flip: false, walk, rot, look: t > EV.kn_180 && t < EV.kn_bah ? [0.6, -0.8] : [0.8, -0.2], hand: t > EV.kn_drop && t < EV.kn_kern ? [220, -320] : t > EV.kn_bah ? [140, -460] : [150, -280], handF: t > EV.kn_bah ? [-140, -460] : [-100, -240], tailUp: true }); },
    afterCat: (t, u, P) => { if (t > EV.kn_bah) popFlake(P.x, P.y + 60 * P.s, P.s * 2.2, 0.2, 33790); },
    cam: () => [[S0.kernel, 520, 1120, 0.2], [EV.kn_drop, 560, 1140, 0.21], [EV.kn_180, 600, 1100, 0.21], [EV.kn_bah, 600, 1060, 0.2], [S1.kernel, 620, 960, 0.21]],
    hud: t => infoPlate(t, EV.kn_steam, S1.kernel - 0.1, { kind: 'num', title: 'ВНУТРИ ЗЕРНА', big: '≈14 % ВОДЫ', sub: 'пар рвёт оболочку', y: 560 })
  };
  // переход: из центра растёт силуэт зерна (капля носиком вниз) и раскрывает внутренности; кромка — оранжевая оболочка
  TRANS_IN.kernel = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), S = Math.max(0.01, e * 34); drawBuf(A, 1, 540, 960);
    const path = () => { ctx.beginPath(); const P = [[0, -40], [24, -22], [26, 14], [0, 36], [-26, 14], [-24, -22]]; const sp = spline(P, true, 8); sp.forEach(([x, y], i) => i ? ctx.lineTo(540 + x * S, 960 + y * S) : ctx.moveTo(540 + x * S, 960 + y * S)); ctx.closePath(); };
    scr(() => { ctx.save(); path(); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore(); ctx.save(); path(); ctx.strokeStyle = '#e8a020'; ctx.lineWidth = 30; ctx.stroke(); ctx.strokeStyle = '#a8600a'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); });
  } };
})();
