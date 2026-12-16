/* ВЫПУСК 039 — `name` (ТОМ-МАЛЫШ): «Танхулу — «сахарная тыква-горлянка», а «хулу» созвучно «удаче».»
   Том-малыш внутри блюда: съезжает по палочке гигантской шпажки, топает по стеклянному боку ягоды, на «тыква-горлянка» две верхние ягоды
   обводятся золотом — это и есть горлянка (рядом выскакивает настоящая), на «хулу» поскальзывается на сахарном стекле и катится,
   на «удаче» из горлышка «тыквы» сыплются золотые монетки с квадратной дыркой — ловит одну.
   Свет: один — неоновый фонарь рынка справа сверху (лучи, лужа света на ягоде, тень малыша). Переход В сцену: «нырок в ягоду» — кадр Пекина
   разгоняется в клубнику в лапе, из неё раскрывается круг с ягодной кожицей и стеклянным бликом по краю (без заливки на весь кадр).
   Раскладка: всё большое — в lay 1 вместе с Томом (ноги стоят точно на ягоде); палочка — ось u = (0.262, 0.965). */
(() => {
  EV.nm_tang = wtw('s6', 'Танхулу');
  EV.nm_sugar = wtw('s6', 'сахарная');
  EV.nm_gourd = wtw('s6', 'тыква-горлянка');
  EV.nm_hulu = wtw('s6', 'хулу');
  EV.nm_luck = wtw('s6', 'удаче');
  EV.nm_land = S0.name + 0.55;
  SHAKES.push([EV.nm_land, 0.12, 4], [EV.nm_hulu + 0.45, 0.14, 5], [EV.nm_luck + 0.05, 0.1, 3]);
  KEYW.push('тыква-горлянка»,', '«удаче».');

  const U = [0.262, 0.965], C = [403, 1060, 112], B = [470, 1307, 172], A = [627, 1886, 330];   // ягоды на одной палочке (верхние две — «горлянка»)
  const surfY = x => A[1] - Math.sqrt(Math.max(0, A[2] * A[2] - (x - A[0]) * (x - A[0])));       // верх ягоды A — по ней ходит малыш
  const gK = t => sm(clamp((t - EV.nm_gourd + 0.05) / 0.7)), luckK = t => clamp((t - EV.nm_luck + 0.05) / 1.6);
  const slipK = t => sm(clamp((t - EV.nm_hulu - 0.05) / 0.55));
  function kidPos(t) {                                                    // где малыш: съезд по палочке → шаги → стоит → скольжение
    if (t < EV.nm_land) { const k = sm(clamp((t - S0.name + 0.2) / (EV.nm_land - S0.name + 0.2))), y = lerp(1300, surfY(582), k * k); return [476 + (y - 1300) * 0.2715 + 44, y, 0]; }
    if (t < EV.nm_gourd - 0.25) { const x = lerp(582, 700, sm(clamp((t - EV.nm_land - 0.1) / (EV.nm_gourd - 0.35 - EV.nm_land)))); return [x, surfY(x), 1]; }
    const x = lerp(700, 772, slipK(t)); return [x, surfY(x) + slipK(t) * 6, 2];
  }

  function bokeh(t) {                                                     // ночной рынок вне фокуса: огромные пятна неона и фонарей
    vgrad(-800, 2400, ['#12061a', '#2a0c22', '#3a1424', '#1a0810']);
    const r = rng(39500); for (let i = 0; i < 16; i++) { const x = -300 + r() * 1700, y = -300 + r() * 2000, R = 60 + r() * 150, c = ['255,80,150', '255,170,60', '80,220,255', '255,220,120', '180,90,255'][i % 5], pul = 0.75 + 0.25 * Math.sin(t * 1.3 + i);
      ell(x + Math.sin(t * 0.2 + i) * 14, y, R, R, { wash: `rgba(${c},1)`, washA: 0.12 * pul, line: false }); ell(x + Math.sin(t * 0.2 + i) * 14, y, R, R, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: `rgba(${c},${0.25 * pul})` }); }
    for (let i = 0; i < 5; i++) { const x = 100 + i * 260, y = 120 + (i % 2) * 90; pencil([[x - 120, y], [x + 120, y]], { w: 6, col: ['#ff4a9a', '#ffb040', '#40d8ff', '#ff4a9a', '#c060ff'][i], a: 0.18, pass2: false }); }   // размытые неоновые трубки
  }
  function farSkewers(t) {                                                 // витрина вдали: гигантские шпажки, чуть в дымке
    const kinds = ['straw', 'haw', 'grape', 'mix', 'haw'];
    for (let i = 0; i < 5; i++) { const x = -120 + i * 330, y = 2100 + (i % 2) * 120; tangSkewer(x, y, 2.4 + (i % 3) * 0.3, t, { kind: kinds[i], n: 5, rot: (i - 2) * 0.06, key: 39520 + i * 7 }); }
    haze('#2a0c22', 0.32);
    rect(-400, 1700, 1900, 600, { wash: '#2a1410', washA: 0.85, w: 2, col: '#0a0404', key: 39540 });   // край прилавка
    for (let i = 0; i < 12; i++) pencil([[-380 + i * 160, 1704], [-380 + i * 160, 2280]], { w: 1.4, col: '#140806', a: 0.5, pass2: false });
  }
  function midSkewers(t) {                                                 // две соседние шпажки ближе — клубника и виноград, на них блики фонаря
    tangSkewer(-40, 2300, 3.6, t, { kind: 'straw', n: 4, rot: 0.12, key: 39560 });
    tangSkewer(1150, 2300, 3.4, t, { kind: 'grape', n: 5, rot: -0.14, key: 39570 });
    motes(26, [-200, 200, 1300, 1900], 'rgba(255,236,190,1)', t, 39580, { sp: 14, sz: 3, a: 0.5, wob: 18, tw: 1 });   // сахарная пыль
    haze('#3a1424', 0.18);
  }
  function stick() {                                                       // бамбуковая палочка: сужается к дальнему концу, волокна и узелок
    const p0 = [C[0] - U[0] * 240, C[1] - U[1] * 240], p1 = [A[0] + U[0] * 420, A[1] + U[1] * 420], n = [-U[1], U[0]], w0 = 13, w1 = 34;
    const q = [[p0[0] + n[0] * w0, p0[1] + n[1] * w0], [p1[0] + n[0] * w1, p1[1] + n[1] * w1], [p1[0] - n[0] * w1, p1[1] - n[1] * w1], [p0[0] - n[0] * w0, p0[1] - n[1] * w0]];
    const s = poly(q, { wash: '#d8b878', washA: 1, w: 2.2, col: '#5a3a14', key: 39590 }); shadeG(s.path, q[0][0], q[0][1], q[3][0], q[3][1], '#6a4a1a', 0.45);
    for (let i = 1; i < 4; i++) { const f = i / 4 - 0.5; pencil([[p0[0] + n[0] * w0 * f * 1.6, p0[1] + n[1] * w0 * f * 1.6], [p1[0] + n[0] * w1 * f * 1.6, p1[1] + n[1] * w1 * f * 1.6]], { w: 1.2, col: '#8a6a34', a: 0.6, pass2: false }); }
    const kn = [p0[0] + U[0] * 110, p0[1] + U[1] * 110]; pencil([[kn[0] - n[0] * 15, kn[1] - n[1] * 15], [kn[0] + n[0] * 15, kn[1] + n[1] * 15]], { w: 3, col: '#6a4a1a', pass2: false });
    ell(p0[0], p0[1], w0, 6, { wash: '#f0d8a0', washA: 1, w: 1.6, col: '#5a3a14', rot: Math.atan2(U[1], U[0]) + Math.PI / 2 });   // срез палочки
  }
  function berries(t) {                                                    // три гигантские ягоды в стекле; на A — кунжут, трещинки, отражение
    for (const [b, key] of [[C, 39600], [B, 39610], [A, 39620]]) { haw(b[0], b[1], b[2], t, { key, calyx: b !== A }); glassShell(b[0], b[1], b[2], t, { key: key + 3, drip: b !== A }); }
    const rr = rng(39630); for (let i = 0; i < 14; i++) { const an = -Math.PI * (0.15 + rr() * 0.7), rad = A[2] * (0.55 + rr() * 0.4), x = A[0] + Math.cos(an) * rad, y = A[1] + Math.sin(an) * rad;   // кунжут на глазури
      ell(x, y, 6, 3, { wash: '#f8ecc8', washA: 1, w: 1, col: '#8a6a3a', rot: rr() * 3 }); }
    for (let i = 0; i < 4; i++) { const x0 = A[0] - 200 + i * 120, y0 = surfY(x0) + 16; pencil([[x0, y0], [x0 + 18, y0 + 26], [x0 + 8, y0 + 50]], { w: 1.4, col: '#ffffff', a: 0.55, pass2: false }); }   // трещинки в сахаре
    for (let i = 0; i < 3; i++) { const sx = B[0] + 90 + i * 30, sy = B[1] + 120 + i * 10; pencil(spline([[sx, sy], [sx + 40, sy + 60 + i * 10], [sx + 70, sy + 160 + i * 20]], false, 10), { w: 1.2, col: 'rgba(255,240,210,0.8)', a: 0.7, pass2: false }); }   // сахарные нити между ягодами
    const ph = (t * 0.25) % 1; ell(C[0] + 30, C[1] + C[2] * 0.95 + ph * 70, 8, 12 + ph * 6, { wash: 'rgba(255,236,200,0.8)', washA: 1, w: 1, col: 'rgba(255,255,255,0.7)' });   // капля сиропа ползёт вниз
  }
  function gourdLine(t) {                                                  // «горлянка»: золотая обводка двух верхних ягод + хвостик, листик, красный шнурок на «шейке»
    const k = gK(t); if (k <= 0) return; const fade = 1 - sm(clamp((t - EV.nm_luck - 0.9) / 0.6)); if (fade <= 0) return;
    const inB = (x, y) => Math.hypot(x - B[0], y - B[1]) < B[2] * 1.12, inC = (x, y) => Math.hypot(x - C[0], y - C[1]) < C[2] * 1.14;
    const aC = Math.atan2(U[1], U[0]), aB = aC + Math.PI, pts = [], ptsB = [];       // дуги: начинаем внутри перекрытия, чтобы снаружи шёл один кусок
    for (let i = 0; i <= 72; i++) { const a = aC + i / 72 * Math.PI * 2, x = C[0] + Math.cos(a) * C[2] * 1.14, y = C[1] + Math.sin(a) * C[2] * 1.14; if (!inB(x, y)) pts.push([x, y]); }
    for (let i = 0; i <= 96; i++) { const a = aB + i / 96 * Math.PI * 2, x = B[0] + Math.cos(a) * B[2] * 1.12, y = B[1] + Math.sin(a) * B[2] * 1.12; if (!inC(x, y)) ptsB.push([x, y]); }
    const nC = Math.max(2, Math.floor(pts.length * k)), nB = Math.max(2, Math.floor(ptsB.length * k)), all = pts.slice(0, nC).concat(ptsB.slice(0, nB));
    ctx.globalAlpha = fade; for (const arc of [pts.slice(0, nC), ptsB.slice(0, nB)]) { pencil(arc, { w: 7, col: '#ffd34a', a: 0.95, pass2: false }); pencil(arc, { w: 2.4, col: '#fff6c8', a: 0.9, pass2: false }); }
    const nn = all.length;
    if (k > 0.6) { const kk = clamp((k - 0.6) / 0.4), top = [C[0] - U[0] * C[2] * 1.1, C[1] - U[1] * C[2] * 1.1];   // хвостик и листик горлянки
      pencil(spline([[top[0], top[1]], [top[0] - 10, top[1] - 40 * kk], [top[0] + 16, top[1] - 70 * kk]], false, 8), { w: 6, col: '#5a4a1a', pass2: false });
      blob([[top[0] + 4, top[1] - 40 * kk], [top[0] + 50 * kk, top[1] - 70 * kk], [top[0] + 70 * kk, top[1] - 40 * kk], [top[0] + 30 * kk, top[1] - 26 * kk]], { wash: CTH.leaf, washA: 1, w: 1.6, col: CTH.leafD, key: 39640 });
      const nk = [432, 1158]; for (let i = -1; i <= 1; i += 2) pencil(spline([[nk[0], nk[1]], [nk[0] + i * 30 * kk, nk[1] + 14], [nk[0] + i * 44 * kk, nk[1] + 46 * kk]], false, 8), { w: 5, col: '#c8201a', pass2: false });   // шнурок
      ell(nk[0], nk[1], 12, 7, { wash: '#c8201a', washA: 1, w: 1.6, col: '#5a0a0a' }); }
    ctx.globalAlpha = 1;
  }
  function realGourd(t) {                                                  // настоящая горлянка выскакивает справа для сравнения, с подписью-стрелкой
    if (t < EV.nm_gourd + 0.25) return; const k = popK(t, EV.nm_gourd + 0.25, 0.45), fade = 1 - sm(clamp((t - EV.nm_luck - 0.9) / 0.6)); if (fade <= 0) return;
    ctx.globalAlpha = fade; push(760, 1215 - k * 20, 0.3 + 0.8 * k, Math.sin(t * 3) * 0.06); gourd(0, 0, 1, { key: 39650 }); pop();
    pencil(spline([[700, 1120], [670, 1096], [636, 1104]], false, 8), { w: 3, col: '#ffd34a', a: 0.9 * k, pass2: false }); pencil([[636, 1104], [652, 1092]], { w: 3, col: '#ffd34a', a: 0.9 * k, pass2: false }); pencil([[636, 1104], [654, 1114]], { w: 3, col: '#ffd34a', a: 0.9 * k, pass2: false });
    ctx.globalAlpha = 1;
  }
  function coins(t) {                                                      // «удача»: монетки с квадратной дыркой сыплются из горлышка горлянки
    const k = luckK(t); if (k <= 0 || k >= 1) return; const r = rng(39660), top = [C[0] - U[0] * C[2] * 1.25, C[1] - U[1] * C[2] * 1.25];
    for (let i = 0; i < 22; i++) { const d = r() * 0.4, kk = clamp((k - d) / 0.6); const x0 = 470 + r() * 440, vx = (r() - 0.5) * 120; if (kk <= 0 || kk >= 1) continue;   // монетный дождь сверху на малыша, отскок от ягоды
      const fall = 900 * kk * kk * 1.6, yy = 820 + fall, ys = surfY(Math.min(A[0] + A[2] - 5, Math.max(A[0] - A[2] + 5, x0 + vx * kk))) - 20, y = yy < ys ? yy : ys - Math.abs(Math.sin((yy - ys) / 90)) * 60 * (1 - kk), x = x0 + vx * kk, sp = t * 7 + i, cw = Math.abs(Math.cos(sp));
      ell(x, y, 28 * cw + 3, 28, { wash: '#ffc83a', washA: 1, w: 1.8, col: '#7a4a08' }); rect(x - 8 * cw, y - 8, 16 * cw, 16, { wash: '#7a4a08', washA: 1, line: false }); if (cw > 0.8) pencil([[x - 14, y - 10], [x - 6, y - 16]], { w: 2, col: '#fff6c8', a: 0.9, pass2: false }); }
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, R = 40 + k * 260, x = top[0] + Math.cos(a) * R, y = top[1] + Math.sin(a) * R * 0.8, s = 14 * (1 - k); pencil([[x - s, y], [x + s, y]], { w: 2.4, col: '#fff2a8', a: 1 - k, pass2: false }); pencil([[x, y - s], [x, y + s]], { w: 2.4, col: '#fff2a8', a: 1 - k, pass2: false }); }
  }
  function skid(t) {                                                       // следы скольжения на стекле
    const sl = slipK(t); if (sl <= 0) return; const a = 1 - sm(clamp((t - EV.nm_luck - 0.6) / 0.6)); if (a <= 0) return;
    for (let j = 0; j < 2; j++) { const pts = []; for (let i = 0; i <= 10; i++) { const x = lerp(700, 700 + 72 * sl, i / 10) - 12 + j * 22; pts.push([x, surfY(x) + 4]); } pencil(pts, { w: 3, col: '#ffffff', a: 0.75 * a, pass2: false }); }
  }
  function light(t) {                                                      // главный свет — фонарь рынка справа сверху
    rays(1180, 260, 2.3, 0.3, 1700, 'rgba(255,190,140,1)', 0.13, 6, t);
    const [kx, ky] = kidPos(t); lightPool(kx, ky + 4, 190, 40, 'rgba(255,214,170,1)', 0.35); castShadow(kx + 10, ky + 2, 70, 150, -0.9, 0.3, '#2a0408');
    moodDark(560, 1100, 640, 1500, '#08020a', 0.42);
  }
  function front(t) {                                                      // передний план: размытые осколки сахарного стекла и край огромной ягоды
    ctx.globalAlpha = 0.85; const s1 = blob([[-120, 1700], [-20, 1560], [140, 1640], [90, 2000], [-160, 2000]], { wash: 'rgba(255,236,200,0.35)', washA: 1, w: 2, col: 'rgba(255,255,255,0.6)', key: 39670 });
    pencil([[-40, 1620], [60, 1700]], { w: 3, col: '#ffffff', a: 0.7, pass2: false });
    const s2 = blob([[1000, 1760], [1150, 1640], [1260, 1900], [1100, 2050], [980, 2000]], { wash: 'rgba(255,236,200,0.3)', washA: 1, w: 2, col: 'rgba(255,255,255,0.55)', key: 39675 });
    ell(1250, 900, 210, 240, { wash: CTH.hawD, washA: 0.9, w: 2, col: '#2a0404', key: 39678 }); ell(1150, 820, 30, 60, { wash: '#ffffff', washA: 0.3, line: false, rot: 0.3 });   // край соседней ягоды у правого края
    motes(14, [-100, 300, 1200, 2000], 'rgba(255,250,230,1)', t, 39680, { sp: 22, sz: 6, a: 0.35, wob: 30 });
    ctx.globalAlpha = 1;
  }

  WORLD.name = (t, u, cat) => {
    lay(24, () => bokeh(t));
    lay(9, () => farSkewers(t));
    lay(3.4, () => midSkewers(t));
    lay(1, () => { stick(); berries(t); gourdLine(t); skid(t); light(t); realGourd(t); cat(); coins(t); });
    lay(0.7, () => front(t));
  };
  DIR.name = {
    outfit: 'kidT', light: { side: 1, rim: '#ffc8a0' }, grade: ['#ff7060', 0.06],
    act: () => [[S0.name, 'awe'], [EV.nm_land, 'grin'], [EV.nm_sugar, 'talk'], [EV.nm_gourd, 'awe'], [EV.nm_hulu + 0.1, 'shock'], [EV.nm_luck + 0.2, 'laugh']],
    pose: (t, u, b) => { const [x, y, ph] = kidPos(t), sl = slipK(t), wob = sl > 0 && sl < 1 ? Math.sin(t * 30) : 0, pt = t > EV.nm_gourd - 0.1 && t < EV.nm_hulu, got = t > EV.nm_luck + 0.4;
      return Object.assign(b, { x, y, s: 0.66, flip: true, walk: ph === 1 ? t * 9 : undefined, rot: ph === 0 ? 0.08 : -sl * 0.3 * (1 - 0.5 * clamp((t - EV.nm_luck) / 0.4)) + wob * 0.03,
        look: pt ? [-0.7, -0.8] : ph === 0 ? [0.2, 0.6] : got ? [-0.2, -0.5] : [-0.4, -0.1], tailUp: sl > 0.1,
        hand: ph === 0 ? [50, -370] : got ? [96, -352] : sl > 0 ? [150, -326 + wob * 10] : pt ? [108, -388] : [140, -255], handF: ph === 0 ? [-20, -388] : sl > 0 && !got ? [-148, -318 - wob * 10] : [-118, -206] }); },
    afterCat: (t, u, P) => { if (t < EV.nm_luck + 0.4) return; const h = P.hand || [96, -352], x = P.x - h[0] * P.s, y = P.y + h[1] * P.s - 14, sp = Math.abs(Math.cos(t * 3));   // поймал монетку
      ell(x, y, 16 * sp + 3, 16, { wash: '#ffc83a', washA: 1, w: 1.8, col: '#7a4a08' }); rect(x - 4 * sp, y - 4, 8 * sp, 8, { wash: '#7a4a08', washA: 1, line: false }); },
    hud: t => { infoPlate(t, EV.nm_sugar - 0.1, S1.name - 0.2, { kind: 'list', title: 'ИМЯ: ТАН-ХУЛУ', rows: [['тан', '= сахар', '#e8e0d0'], ['хулу', '= тыква-горлянка', '#c8a040'], ['хулу ≈ фулу', '= «удача»', '#ffc83a']], y: 520 }); },
    cam: () => [[S0.name, 515, 1070, 0.21], [EV.nm_gourd, 530, 1090, 0.25], [EV.nm_hulu, 560, 1145, 0.27], [S1.name, 585, 1185, 0.3]]
  };
  TRANS_IN.name = { a: 0.12, b: 0.55, runA: 1, fx(k, t, A, B) {          // нырок в ягоду: Пекин разгоняется в клубнику, изнутри раскрывается круг с кожицей и бликом по краю
    const P = [600, 900], z = sm(clamp(k / 0.8)), s = 1 + 3.2 * z * z;
    drawBuf(A, s, P[0] - (P[0] - 540) * s, P[1] - (P[1] - 960) * s);
    const R = Math.pow(sm(clamp((k - 0.05) / 0.9)), 1.6) * 1500, rim = 26 + 90 * (1 - k);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.arc(P[0], P[1], R + rim, 0, Math.PI * 2); ctx.fillStyle = CTH.haw; ctx.fill();
      for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2 + k; ctx.fillStyle = 'rgba(255,224,150,0.8)'; ctx.beginPath(); ctx.ellipse(P[0] + Math.cos(a) * (R + rim * 0.5), P[1] + Math.sin(a) * (R + rim * 0.5), 3, 5, a, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore(); });
    if (R > 1) inCircle(P[0], P[1], R, () => drawBuf(B, 1, 540, 960));
    scr(() => { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(P[0], P[1], R + rim * 0.6, -2.6, -1.4); ctx.stroke(); ctx.restore(); });
  } };
})();
