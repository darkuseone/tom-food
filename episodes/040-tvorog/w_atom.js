/* 040 — `atom` (+ `button`): «Творог ни при чём. Зато в ложке творога кварков больше, чем звёзд во Вселенной!» / «А у тебя дома — твОрог или творОг? Пиши — и подпишись, процедим ещё!»
   Космос: Млечный Путь, туманности, спиральная галактика справа вверху (главный свет), созвездие-корова, окольцованная планета, спутник, комета.
   Том-космонавт стоит на творожном астероиде; рядом — ведёрко QUARK-корабль на опорах. На «ни при чём» Том разводит лапами; на «ложке» поднимает ложку —
   лупа: зерно → атом → протон из трёх кварков; на «больше» из ложки сыплется облако цветных кварков, плашка-сравнение; на «Вселенной!» облако
   закручивается в свою галактику вокруг ложки. Кнопка: тот же кадр, плашка «твОрог / творОг», на «процедим» ложка звякает о стекло шлема — творог шлёпается на стекло.
   Переход В сцену: зерно творога в центре разрастается, его поверхность становится прозрачной — за ней звёзды. */
(() => {
  PROPS.spoonBigP = t => spoonC(0, -96, 1.05, 0, { key: 43960 });           // большая ложка с горкой творога (космос, кнопка)
  PROPS.spoonBigEP = t => spoonC(0, -96, 1.05, 0, { key: 43964, empty: 1 });
  EV.at_nope = wtw('s8', 'ни');
  EV.at_spoon = wtw('s8', 'ложке');
  EV.at_q = wtw('s8', 'кварков');
  EV.at_more = wtw('s8', 'больше,');
  EV.at_stars = wtw('s8', 'звёзд');
  EV.at_uni = wtw('s8', 'Вселенной!');
  SHAKES.push([EV.at_uni + 0.05, 0.1, 4]);
  KEYW.push('кварков', 'Вселенной!');
  const GAL = [860, 640];
  const lupK = t => sm(clamp((t - EV.at_spoon + 0.1) / 0.5)) * (1 - sm(clamp((t - EV.at_uni) / 0.5)));
  const swirl = t => sm(clamp((t - EV.at_uni + 0.1) / 0.9));

  function space(t) {                                                       // глубокий космос: звёзды мерцают, Млечный Путь, туманности, созвездие-корова
    vgrad(-400, 2300, ['#04050c', '#0c1030', '#1a1440', '#0a0a1e']);
    for (let i = 0; i < 4; i++) { const r = rng(43500 + i); const nb = blob([[r() * 1000 - 200, 700 + r() * 900], [r() * 1000, 600 + r() * 900], [r() * 1000 + 300, 800 + r() * 900], [r() * 1000, 1000 + r() * 800]], { wash: ['#6a2a8a', '#1a6a8a', '#8a2a5a', '#2a4a9a'][i], washA: 0.22, line: false, key: 43510 + i }); void nb; }
    for (let i = 0; i < 260; i++) { const r = rng(43520 + i), b = 0.4 + 0.6 * Math.abs(Math.sin(t * (1 + r() * 2) + i)) * (t > EV.at_stars ? 1.25 : 1); ell(-300 + r() * 1700, -200 + r() * 2300, 1 + r() * 2.4, 1 + r() * 2.4, { wash: r() > 0.85 ? '#ffd8a8' : r() > 0.7 ? '#a8c8ff' : '#ffffff', washA: clamp(b), line: false }); }
    for (let i = 0; i < 150; i++) { const r = rng(43790 + i), u = r(), x = -300 + u * 1700, y = 1700 - u * 1500 + (r() - 0.5) * 220 * (1 - Math.abs(r() - 0.5)); ell(x, y, 1.2, 1.2, { wash: '#e8e0ff', washA: 0.5 * r(), line: false }); }   // Млечный Путь
    haze('#8a7aff', 0.06);
    const C = [[640, 290], [700, 270], [780, 280], [840, 300], [860, 350], [830, 380], [700, 380], [660, 360], [640, 290], [610, 270], [590, 300], [640, 290]];   // созвездие-корова: туловище, голова, ноги, вымя
    pencil(C, { w: 1.6, col: '#a8c0ff', a: 0.45, pass2: false }); for (const [lx, ly] of [[700, 380], [720, 430], [820, 380], [830, 430]]) pencil([[lx, ly - (lx % 2 ? 0 : 50)], [lx, ly]], { w: 1.6, col: '#a8c0ff', a: 0.45, pass2: false });
    C.forEach(([x, y], i) => ell(x, y, 4, 4, { wash: '#ffffff', washA: 0.6 + 0.4 * Math.sin(t * 3 + i), line: false }));
  }
  function galaxy(t) {                                                      // спиральная галактика — главный свет; комета; спутник
    glow(GAL[0], GAL[1], 340, 'rgba(255,220,180,1)', 0.55); ell(GAL[0], GAL[1], 40, 26, { wash: '#fff4dc', washA: 1, line: false, rot: -0.3 });
    for (let arm = 0; arm < 2; arm++) for (let i = 0; i < 70; i++) { const u = i / 70, a = arm * Math.PI + u * 5.2 + t * 0.05, rr = 30 + u * 260, r = rng(43600 + arm * 70 + i);
      const x = GAL[0] + Math.cos(a) * rr + (r() - 0.5) * 30, y = GAL[1] + Math.sin(a) * rr * 0.45 + (r() - 0.5) * 16; ell(x, y, 2 + (1 - u) * 3, 2 + (1 - u) * 2, { wash: r() > 0.5 ? '#ffe8c8' : '#c8d8ff', washA: 0.85 * (1 - u * 0.6), line: false }); }
    rays(GAL[0], GAL[1], Math.PI * 0.8, 1.4, 700, 'rgba(255,230,200,1)', 0.08, 7, t);
    const cx = ((t * 40) % 1800) - 400; pencil(spline([[cx, 820], [cx + 140, 790], [cx + 300, 770]], false, 10), { w: 14, col: '#c8e8ff', a: 0.25, pass2: false }); ell(cx, 820, 8, 8, { wash: '#ffffff', washA: 1, line: false });   // комета
  }
  function planet(t) {                                                      // окольцованная планета справа внизу и спутник
    push(1020, 1120, 1); const pl = ell(0, 0, 170, 170, { wash: '#c88a5a', washA: 1, w: 2, col: '#3a1a0a', key: 43700 }); shadeG(pl.path, 170, -170, -170, 170, '#1a0a1a', 0.75); for (let i = 0; i < 4; i++) pencil(spline([[-166, -60 + i * 40], [0, -50 + i * 40 + 10], [166, -60 + i * 40]], false, 10), { w: 6, col: '#e8b080', a: 0.4, pass2: false });
    pencil(ellPts(0, 10, 300, 52, -0.25, 0, 60), { w: 10, col: '#e8d0a0', a: 0.7, pass2: false }); pencil(ellPts(0, 10, 260, 42, -0.25, 0, 60), { w: 4, col: '#a8906a', a: 0.6, pass2: false }); pop();
    const sx = 200 + ((t * 18) % 900); push(sx, 860, 0.7, 0.2); rect(-20, -14, 40, 28, { wash: '#c8c8d0', washA: 1, w: 1.6, col: '#3a3a4a' }); for (const sd of [-1, 1]) { rect(sd > 0 ? 24 : -94, -10, 70, 20, { wash: '#2a4a8a', washA: 1, w: 1.4, col: '#0a1a3a' }); for (let k = 0; k < 3; k++) pencil([[sd > 0 ? 24 + k * 23 : -94 + k * 23, -10], [sd > 0 ? 24 + k * 23 : -94 + k * 23, 10]], { w: 1, col: '#8aa8e0', pass2: false }); }
    if (Math.sin(t * 4) > 0.3) ell(0, -18, 4, 4, { wash: '#ff4a4a', washA: 1, line: false }); pop();
  }
  function asteroid(t) {                                                    // творожный астероид: бугристая поверхность из зёрен, кратеры, корабль-ведёрко, флаг с ложкой
    const ab = blob([[-500, 1500], [-200, 1450], [200, 1470], [600, 1440], [1000, 1460], [1500, 1500], [1500, 2200], [-500, 2200]], { wash: CTV.curd, washA: 1, w: 3, col: CTV.curdD, key: 43720 }); shadeG(ab.path, 1500, 1440, -500, 1440, '#5a5a8a', 0.5); hatch(ab.path, -500, 1440, 2000, 400, 0.6, '#8a8aaa', 0.2, 43721);
    for (let i = 0; i < 40; i++) { const r = rng(43730 + i); curdGrain(-400 + r() * 1800, 1470 + r() * 120, 10 + r() * 16, { key: 43740 + i, w: 1.2 }); }
    for (let i = 0; i < 5; i++) { const r = rng(43800 + i), cx = -200 + i * 360 + r() * 80; ell(cx, 1540 + r() * 40, 50 + r() * 30, 12, { wash: '#c8c0b0', washA: 0.8, w: 1.6, col: CTV.curdD }); ell(cx + 6, 1536 + r() * 40, 36, 6, { wash: '#8a8aa0', washA: 0.5, line: false }); }
    push(346, 1488, 1); for (const sd of [-1, 1]) { pencil([[sd * 50, -40], [sd * 100, 10]], { w: 6, col: '#8a8a9a', pass2: false }); ell(sd * 100, 12, 20, 6, { wash: '#6a6a7a', washA: 1, w: 1.2, col: '#2a2a3a' }); }   // корабль-ведёрко на опорах
    quarkTub(0, -30, 0.55, t, { key: 43810, label: 'QUARK', hb: 'at_ship' }); for (let k = 0; k < 3; k++) { const ph = (t * 1.5 + k / 3) % 1; ell(-20 + k * 20, -10 + ph * 30, 8 + ph * 10, 6, { wash: '#a8c8ff', washA: 0.5 * (1 - ph), line: false }); } ell(0, -130, 30, 14, { wash: '#a8e8ff', washA: 0.6, w: 1.4, col: '#2a4a6a' }); pop();   // иллюминатор, пар из сопел
  }
  function loupe(t) {                                                       // лупа: зерно → атом → протон из трёх кварков
    const k = lupK(t); if (k <= 0.01) return; const X = 446, Y = 1100, Rr = 150 * k, st = t < EV.at_q - 0.05 ? 0 : t < EV.at_q + 0.75 ? 1 : 2, zk = st === 0 ? clamp((t - EV.at_spoon) / 1.2) : st === 1 ? clamp((t - EV.at_q + 0.05) / 0.8) : clamp((t - EV.at_q - 0.75) / 0.8);
    const sp = sp0(t); pencil([[sp[0], sp[1]], [X + Rr * 0.7, Y + Rr * 0.7]], { w: 2, col: '#a8c8ff', a: 0.5 * k, pass2: false }); pencil([[sp[0], sp[1]], [X + Rr, Y - Rr * 0.1]], { w: 2, col: '#a8c8ff', a: 0.5 * k, pass2: false });
    ctx.save(); const P = new Path2D(); P.arc(X, Y, Math.max(1, Rr), 0, 6.283); ctx.clip(P); ctx.fillStyle = '#0a0e24'; ctx.fillRect(X - Rr, Y - Rr, Rr * 2, Rr * 2);
    push(X, Y, 1 + zk * 0.35);
    if (st === 0) { for (let i = 0; i < 16; i++) { const r = rng(43830 + i); curdGrain(-130 + r() * 260, -130 + r() * 260, 30 + r() * 26, { key: 43840 + i, w: 1.6 }); } for (let i = 0; i < 40; i++) { const r = rng(43860 + i); ell(-140 + r() * 280, -140 + r() * 280, 5, 5, { wash: '#a8c8ff', washA: 0.7 * zk, line: false }); } }   // зерно: белковые комки, проступают атомы
    if (st === 1) { for (let i = 0; i < 9; i++) { const r = rng(43900 + i), a = i * 2.4; ell(Math.cos(a) * 16 * Math.sqrt(i), Math.sin(a) * 16 * Math.sqrt(i), 13, 13, { wash: i % 2 ? '#e84a4a' : '#a8a8b8', washA: 1, w: 1.4, col: '#2a0a0a' }); }   // атом: ядро и орбиты
      for (let o = 0; o < 3; o++) { pencil(ellPts(0, 0, 120, 40, o * 1.05, 0, 48), { w: 2, col: '#a8c8ff', a: 0.7, pass2: false }); const a = t * 4 + o * 2, ex = Math.cos(a) * 120, ey = Math.sin(a) * 40, c = Math.cos(o * 1.05), s2 = Math.sin(o * 1.05); ell(ex * c - ey * s2, ex * s2 + ey * c, 7, 7, { wash: '#6ae0ff', washA: 1, w: 1, col: '#0a2a4a' }); } }
    if (st === 2) { ell(0, 0, 112, 112, { wash: '#e84a4a', washA: 0.22, w: 2, col: '#ff8a8a' }); quark3(0, 0, 62, t, { key: 43920 }); }   // протон: три кварка на пружинках
    pop(); ctx.restore();
    pencil(ellPts(X, Y, Rr, Rr, 0, 0, 60), { w: 10, col: '#c8ccd8', pass2: false }); pencil(ellPts(X, Y, Rr + 6, Rr + 6, 0, 0, 60), { w: 3, col: '#3a3e4a', pass2: false }); pencil([[X - Rr * 0.5, Y - Rr * 0.6], [X - Rr * 0.2, Y - Rr * 0.8]], { w: 8, col: '#ffffff', a: 0.4, pass2: false });
    if (k > 0.9) { const L = ['ЗЕРНО ТВОРОГА', 'АТОМ', 'ПРОТОН = 3 КВАРКА'][st]; push(X, Y + Rr + 40, 1); rect(-130, -24, 260, 48, { wash: '#1a1e3a', washA: 0.9, w: 2, col: '#a8c8ff' }); txt(L, 0, 4, fitSize(L, 30, 'Osw', 240), { font: 'Osw', col: '#ffffff', align: 'center' }); hudBox('at_lupe', -130, -24, 130, 24); pop(); }
  }
  function sp0(t) { const raise = t > EV.at_spoon - 0.15; return raise ? [720 - 120 * 1.15 + 20, 1650 - 380 * 1.15 - 100] : [720 - 150 * 1.15, 1650 - 250 * 1.15 - 100]; }   // где черпак ложки (лапа + реквизит)
  function quarks(t) {                                                      // облако кварков сыплется из ложки и закручивается в свою галактику
    if (t < EV.at_more - 0.1) return; const [sx, sy] = sp0(t), sw = swirl(t), n = 90;
    if (sw > 0.2) glow(sx, sy, 170 * sw, 'rgba(255,240,220,1)', 0.35 * sw);
    for (let i = 0; i < n; i++) { const r = rng(43940 + i), ph = clamp((t - EV.at_more - r() * 0.8) / 1.4); if (ph <= 0) continue;
      const fx = sx + (r() - 0.5) * 60 + (r() - 0.6) * 520 * ph, fy = sy - 40 - r() * 420 * ph + Math.sin(t * 2 + i) * 14;
      const arm = i % 2, u = (i / n), a = arm * Math.PI + u * 6 + t * 0.9, rr = 30 + u * 230, gx = sx + Math.cos(a) * rr, gy = sy - 120 + Math.sin(a) * rr * 0.42;
      ell(lerp(fx, gx, sw), lerp(fy, gy, sw), 4, 4, { wash: ['#ff4a4a', '#4ad86a', '#4a8aff'][i % 3], washA: 0.9, line: false }); }
  }
  function front(t) {                                                       // передний план: плывущие зёрна творога и космическая пыль
    for (let i = 0; i < 7; i++) { const r = rng(43990 + i), x = ((r() * 1400 + t * (14 + r() * 10)) % 1600) - 300, y = i % 2 ? 1900 + r() * 160 : 300 + r() * 200; curdGrain(x, y, 22 + r() * 20, { key: 44000 + i, w: 1.8 }); }
    motes(16, [-200, 200, 1300, 2000], '#c8d8ff', t, 44010, { sp: 0.6, sz: 2.2, a: 0.4, wob: 24 });
  }
  WORLD.atom = (t, u, cat) => {
    lay(30, () => { space(t); }); lay(12, () => { galaxy(t); }); lay(6, () => { planet(t); });
    lay(1.3, () => { asteroid(t); }); lay(1.15, () => { loupe(t); });
    lay(1, () => { castShadow(730, 1660, 250, 150, 0.5, 0.22); cat(); quarks(t); });
    lay(0.7, () => { front(t); });
  };
  DIR.atom = {
    outfit: 'spaceT', light: { side: 1, rim: '#b8c8ff' }, grade: ['#6a7aff', 0.06],
    act: () => [[S0.atom, 'smug'], [EV.at_spoon, 'proud'], [EV.at_q, 'awe'], [EV.at_more, 'grin'], [EV.at_uni, 'awe']],
    pose: (t, u, b) => { const nope = t < EV.at_spoon - 0.15, raise = !nope; const bob = Math.sin(t * 1.3) * 6;
      return Object.assign(b, { x: 720, y: 1650 + bob, s: 1.15, flip: true, look: raise ? [-0.5, -0.4] : [0, 0],
        hand: nope ? [150, -250] : [120, -380], handF: nope ? [-150, -250] : t > EV.at_uni ? [-150, -330] : [-96, -210], prop: 'spoonBigP', propAng: raise ? -0.2 : 0.3, tailUp: t > EV.at_uni }); },
    hud: t => { infoPlate(t, EV.at_more, S1.atom - 0.15, { kind: 'list', title: 'ОДНА ЛОЖКА ТВОРОГА (15 г)', rows: [['кварков ≈ 3·10²⁵', '', '#d83a3a'], ['звёзд — до 10²⁴', '', '#2a5aa8']], y: 520 }); },
    cam: () => [[S0.atom, 560, 1170, 0.26], [EV.at_spoon, 560, 1160, 0.3], [EV.at_uni, 570, 1150, 0.31], [S1.atom, 570, 1150, 0.31]]
  };
  TRANS_IN.atom = { a: 0.05, b: 0.62, runA: 1, fx(k, t, A, B) {           // зерно творога в центре разрастается, поверхность становится прозрачной — за ней звёзды
    drawBuf(A, 1 + 0.06 * k, 540, 960); const g = sm(clamp(k)), R = lerp(20, 1500, g * g), q = rng(44030), pts = []; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + g, rr = R * (0.82 + q() * 0.3); pts.push([540 + Math.cos(a) * rr, 960 + Math.sin(a) * rr * 0.9]); }
    const C = new Path2D(); const sp = spline(pts, true, 6); C.moveTo(sp[0][0], sp[0][1]); for (const p of sp) C.lineTo(p[0], p[1]); C.closePath();
    scr(() => { ctx.save(); ctx.fillStyle = CTV.curd; ctx.fill(C); ctx.restore(); }); inPath(C, () => drawBuf(B, lerp(0.5, 1, g), 540, 960, clamp((g - 0.15) / 0.5)));
    scr(() => { pencil(sp, { w: 6 + 20 * (1 - g), col: CTV.curdD, a: 1 - g * 0.6, pass2: false }); }); } };
})();

(() => {                                                                    // кнопка: тот же кадр; плашка «твОрог / творОг»; ложка звякает о шлем, творог шлёпается на стекло; ПОДПИШИСЬ — поверх
  EV.bt_home = wtw('x1', 'дома');
  EV.bt_q = wtw('x1', 'твОрог');
  EV.bt_write = wtw('x1', 'Пиши');
  EV.bt_sub = wtw('x1', 'подпишись,');
  EV.bt_clink = wtw('x1', 'процедим') + 0.25;
  KEYW.push('твОрог');
  WORLD.button = (t, u, cat) => WORLD.atom(t, u, cat);
  DIR.button = Object.assign({}, DIR.atom, {
    act: () => [[S0.button, 'grin'], [EV.bt_q, 'sideeye'], [EV.bt_write, 'talk'], [EV.bt_sub, 'wink'], [EV.bt_clink, 'shock'], [EV.bt_clink + 0.4, 'laugh']],
    pose: (t, u, b) => { const eat = t > EV.bt_clink - 0.35 && t < EV.bt_clink + 0.3, pt = t > EV.bt_write - 0.1 && t < EV.bt_clink - 0.4; const bob = Math.sin(t * 1.3) * 6;
      return Object.assign(b, { x: 720, y: 1650 + bob, s: 1.15, flip: true, look: [0, 0], prop: t > EV.bt_clink ? 'spoonBigEP' : 'spoonBigP', propAng: eat ? -1.1 : -0.2,
        hand: eat ? [50, -390] : [140, -320], handF: pt ? [-140, -370] : [-110, -240] }); },
    afterCat: (t, u, P) => { if (t < EV.bt_clink) return; const k = popK(t, EV.bt_clink, 0.3), hx = P.x - 40 * P.s, hy = P.y - 400 * P.s;   // творог на стекле шлема + звёздочки звона
      push(hx, hy, k); for (let i = 0; i < 7; i++) { const r = rng(44050 + i); curdGrain((r() - 0.5) * 70, (r() - 0.5) * 50 + clamp(t - EV.bt_clink) * 20, 12 + r() * 8, { key: 44060 + i, w: 1.4 }); } pop();
      const s2 = clamp((t - EV.bt_clink) / 0.5); if (s2 < 1) for (let i = 0; i < 5; i++) { const a = i * 1.26; pencil([[hx + Math.cos(a) * (40 + s2 * 40), hy + Math.sin(a) * (40 + s2 * 40)], [hx + Math.cos(a) * (60 + s2 * 60), hy + Math.sin(a) * (60 + s2 * 60)]], { w: 4, col: '#ffffff', a: 1 - s2, pass2: false }); } },
    hud: t => { infoPlate(t, EV.bt_q - 0.1, DUR - 2.35, { kind: 'list', title: 'А КАК У ТЕБЯ ДОМА?', rows: [['твОрог', 'ударение на О', '#2a5aa8'], ['творОг', 'ударение на второе О', '#d83a3a']], y: 520 }); },
    cam: () => { const L = DIR.atom.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 20, L[3] + 0.03]]; } });
})();
