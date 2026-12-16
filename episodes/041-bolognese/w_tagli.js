/* 041 — `tagli` · ТОМ-МАЛЫШ внутри тарелки тальятелле с рагу: «Здесь рагу едят с тальятелле: золотой эталон — 8 мм. 12 тысяч таких ленточек в ряд — башня Азинелли!»
   Том-малыш шагает по ленте-плоту над озером рагу (пар, пузыри, крошки мяса, снег пармезана); на «золотой» лента вспыхивает золотом;
   на «эталон» достаёт штангенциркуль — «8 мм»; на «12 тысяч» под ним растёт стопка ленточек и поднимает его вверх (камера едет с ним),
   на «башня Азинелли!» он на уровне зубцов башни — машет, с башни взлетает голубь. Задник — гигантская траттория в боке, край тарелки — горизонт.
   Переход В сцену: скалка прокатывается сверху вниз — за ней раскатанное тесто-кадр. Свет: лампа над столом сверху (луч вниз). */
(() => {
  EV.tg_ragu = wtw('s2', 'рагу');
  EV.tg_gold = wtw('s2', 'золотой');
  EV.tg_etal = wtw('s2', 'эталон');
  EV.tg_mm = wtw('s2', 'мм.');
  EV.tg_12 = wtw('s3', '12');
  EV.tg_tow = wtw('s3', 'башня');
  SHAKES.push([EV.tg_tow + 0.05, 0.18, 6]);
  KEYW.push('эталон', 'башня');

  const H = 1250, L0 = EV.tg_12 + 0.1, L1 = EV.tg_tow + 0.15;
  const lift = t => { const q = clamp((t - L0) / (L1 - L0)); return q * q * (3 - 2 * q); };
  const goldK = t => sm(clamp((t - EV.tg_gold) / 0.5));
  const walkX = t => lerp(470, 600, sm(clamp((t - S0.tagli - 0.1) / (EV.tg_gold - S0.tagli - 0.2))));
  function far(t) {                                                 // гигантская траттория в дымке: балки, лампа, бутылки, окна — всё размыто
    vgrad(-900, 1500, ['#3a2416', '#7a4a2a', '#c8884a']);
    for (let i = 0; i < 7; i++) rect(-500 + i * 320, -900, 60, 900, { wash: '#2a160c', washA: 0.6, line: false });   // балки потолка
    for (let i = 0; i < 18; i++) { const r = rng(43010 + i); ell(-300 + r() * 1700, 200 + r() * 600, 30 + r() * 50, 30 + r() * 50, { wash: ['#ffcf7a', '#ff9a5a', '#fff0c0'][i % 3], washA: 0.16 + r() * 0.14, line: false }); }   // боке огней
    for (let i = 0; i < 9; i++) { const r = rng(43030 + i), x = -200 + i * 170; rect(x, 520 + r() * 40, 46, 170, { wash: ['#2a4a2a', '#5a1a1a', '#3a3020'][i % 3], washA: 0.5, line: false }); rect(x + 14, 480 + r() * 40, 18, 50, { wash: '#2a2a1a', washA: 0.45, line: false }); }   // бутылки на полке
    rect(-400, 700, 1900, 24, { wash: '#2a160c', washA: 0.55, line: false });
    push(560, 300, 1); pencil([[0, -900], [0, 0]], { w: 6, col: '#1a0a04', pass2: false }); const sh = poly([[-160, 0], [160, 0], [100, -90], [-100, -90]], { wash: '#c8783a', washA: 1, w: 3, col: '#3a1a08', key: 43050 }); shadeG(sh.path, -160, 0, 160, 0, '#5a2a10', 0.5);
    ell(0, 6, 120, 20, { wash: '#fff4d0', washA: 1, line: false }); glow(0, 40, 340, 'rgba(255,226,160,1)', 0.55); pop();   // главная лампа (источник света)
  }
  function rim(t) {                                                 // край гигантской тарелки — горизонт: фарфор, терракотовый кант, блик
    const p = poly([[-700, 900], [1800, 900], [1800, 1500], [-700, 1500]], { wash: '#f6f0e4', washA: 1, w: 2, col: '#8a7a6a', key: 43060 }); shadeG(p.path, 540, 900, 540, 1300, '#c8b8a0', 0.6);
    pencil(spline([[-700, 860], [-200, 840], [540, 830], [1300, 840], [1800, 860]], false, 10), { w: 26, col: '#faf6ee', pass2: false }); pencil(spline([[-700, 880], [540, 852], [1800, 880]], false, 10), { w: 10, col: CBO.terra, pass2: false });
    pencil(spline([[-200, 846], [300, 836], [700, 838]], false, 8), { w: 6, col: '#ffffff', a: 0.8, pass2: false });   // блик на кромке
    for (let i = 0; i < 5; i++) { const r = rng(43065 + i); blob([[r() * 1400 - 200, 900 + r() * 60], [r() * 1400 - 160, 910 + r() * 60], [r() * 1400 - 180, 930 + r() * 60]], { wash: CBO.sauce, washA: 0.5, w: 1, col: CBO.sauceD }); }   // брызги соуса на фарфоре
  }
  function hills(t) {                                               // холмы из тальятелле в соусе, крутящийся пар
    for (let i = 0; i < 6; i++) { const r = rng(43070 + i), cx = -300 + i * 300, cy = 1180 + r() * 80; push(cx, cy, 1.4 + r() * 0.5); for (let k = 0; k < 5; k++) { const a0 = r() * 6.283, rr = 60 + r() * 60, pts = []; for (let j = 0; j < 6; j++) { const a = a0 + j * 0.8; pts.push([Math.cos(a) * rr, -40 + Math.sin(a) * rr * 0.4]); }
        const c = spline(pts, false, 6); pencil(c, { w: 22, col: CBO.pastaD, pass2: false }); pencil(c, { w: 18, col: CBO.pasta, pass2: false }); pencil(c.slice(0, 8), { w: 5, col: CBO.pastaL, a: 0.7, pass2: false }); }
      raguTop(0, -70, 80, 30, t, 43080 + i * 5); pop(); }
    steamW(150, 1100, 700, t, 3, 43110, 0.28); steamW(900, 1060, 760, t, 3, 43115, 0.28);
  }
  function tower(t) {                                               // башня Азинелли: кирпич, бойницы, зубцы, голубь
    const x = 838, top = 937; push(x, top, 1);
    const tw = poly([[-46, 0], [46, 0], [52, 1700], [-52, 1700]], { wash: '#a8603a', washA: 1, w: 2.4, col: '#3a1a08', key: 43120 }); shadeG(tw.path, 46, 0, -46, 0, '#4a1a08', 0.55); hatch(tw.path, tw.bb, { gap: 9, a: 0.22, col: '#5a2a10', ang: 0, key: 43121, w: 1 });
    for (let k = 0; k < 9; k++) rect(-8, 110 + k * 170, 16, 34, { wash: '#2a1008', washA: 1, w: 1, col: '#1a0804' });   // бойницы
    rect(-62, -34, 124, 40, { wash: '#b86a40', washA: 1, w: 2, col: '#3a1a08' }); for (let k = 0; k < 5; k++) rect(-60 + k * 26, -62, 16, 30, { wash: '#b86a40', washA: 1, w: 1.6, col: '#3a1a08' });   // зубцы
    poly([[-30, -62], [0, -110], [30, -62]], { wash: '#6a3a24', washA: 1, w: 1.6, col: '#2a1008' }); pencil([[0, -110], [0, -150]], { w: 3, col: '#2a1008', pass2: false });
    const pg = clamp((t - EV.tg_tow - 0.1) / 1.2); push(10 + pg * 260, -64 - pg * 180 - Math.sin(pg * 9) * 14, 1, 0); ell(0, 0, 16, 10, { wash: '#8a8a96', washA: 1, w: 1.4, col: '#2a2a32' }); ell(12, -8, 7, 7, { wash: '#7a7a86', washA: 1, w: 1.2, col: '#2a2a32' });
    const wf = pg > 0 ? Math.sin(t * 30) * 14 : 0; poly([[-4, -2], [-26, -14 - wf], [-6, -10]], { wash: '#9a9aa6', washA: 1, w: 1, col: '#2a2a32' }); pop();   // голубь взлетает
    pop();
  }
  function lake(t) {                                                // озеро рагу: глянец, крошки мяса, морковь, пузыри, пармезан
    const lk = rect(-700, 1480, 2500, 1400, { wash: CBO.sauce, washA: 1, w: 2, col: CBO.sauceD, key: 43140 }); shadeG(lk.path, 540, 1480, 540, 2200, CBO.sauceD, 0.6); hatch(lk.path, lk.bb, { gap: 11, a: 0.14, col: CBO.sauceD, ang: 0.15, key: 43141, w: 1.2 });
    for (let i = 0; i < 34; i++) { const r = rng(43150 + i); ell(-500 + r() * 2100, 1500 + r() * 900, 8 + r() * 16, 6 + r() * 10, { wash: i % 6 === 0 ? '#e8803a' : CBO.meat, washA: 1, w: 1, col: '#2a0a04', rot: r() * 3 }); }
    for (let i = 0; i < 9; i++) { const r = rng(43190 + i), bp = (t * 0.9 + r()) % 1; ell(-300 + r() * 1700, 1520 + r() * 600 - bp * 10, 8 + bp * 34, 4 + bp * 14, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: CBO.sauceL, a: 1 - bp }); }   // пузыри «плюх»
    for (let i = 0; i < 10; i++) { const r = rng(43200 + i); pencil([[-500 + r() * 2100, 1510 + r() * 700], [-470 + r() * 2100, 1506 + r() * 700]], { w: 3, col: '#ffd8c0', a: 0.55, pass2: false }); }   // блики жира
    for (let i = 0; i < 4; i++) basil(-200 + i * 480, 1560 + (i % 2) * 140, 2.2, i * 0.8, 43210 + i);
  }
  function band(x0, x1, y, h, t, gold, key) {                       // лента тальятелле сверху-сбоку: волнистые края, рифлёная середина, блики
    const r = rng(key), top = [], bot = []; for (let i = 0; i <= 10; i++) { const x = lerp(x0, x1, i / 10); top.push([x, y - h / 2 + Math.sin(i * 1.3 + key) * 7]); bot.push([x, y + h / 2 + Math.sin(i * 1.1 + key + 1) * 7]); }
    const P = spline(top, false, 4).concat(spline(bot, false, 4).reverse()), c = gold ? ['#ffd24a', '#b8860b', '#fff4b0'] : [CBO.pasta, CBO.pastaD, CBO.pastaL];
    const b = poly(P, { wash: c[0], washA: 1, w: 2.4, col: c[1], key }); shadeG(b.path, 0, y - h / 2, 0, y + h / 2, c[1], 0.45); hatch(b.path, b.bb, { gap: 9, a: 0.18, col: c[1], ang: 1.45, key: key + 1, w: 1 });
    pencil(spline(top.map(([px, py]) => [px, py + h * 0.22]), false, 4), { w: 4, col: c[2], a: 0.75, pass2: false });
    if (gold) for (let i = 0; i < 4; i++) { const sx = x0 + ((t * 120 + i * 140) % (x1 - x0)); pencil([[sx - 14, y - h * 0.2], [sx + 14, y - h * 0.2]], { w: 3, col: '#ffffff', a: 0.8, pass2: false }); }
  }
  function raft(t) {                                                // стопка ленточек под Томом: верхняя — золотая (на «золотой»)
    const l = lift(t), top = 1652 - H * l, gk = goldK(t), n = Math.min(70, Math.ceil(H * l / 15) + 1);
    if (l > 0) { const col = rect(460, top + 20, 280, 1652 - top + 40, { wash: CBO.pastaD, washA: 1, w: 2, col: '#6a4a10', key: 43220 });
      for (let i = 0; i < n; i++) { const r = rng(43400 + i), y = top + 30 + i * 15, e0 = (r() - 0.5) * 50, e1 = (r() - 0.5) * 50;   // каждая ленточка: свой край, торчит вбок
        const lp = poly([[446 + e0 * 0.6, y - 7], [600, y - 9 + Math.sin(i) * 3], [754 + e1 * 0.6, y - 7], [756 + e1 * 0.6, y + 7], [600, y + 6], [444 + e0 * 0.6, y + 7]], { wash: i % 2 ? CBO.pasta : '#f2c860', washA: 1, w: 1.2, col: CBO.pastaD });
        if (i % 3 === 0) pencil([[466 + e0 * 0.6, y - 3], [734 + e1 * 0.6, y - 3]], { w: 2, col: CBO.pastaL, a: 0.6, pass2: false }); } }
    if (gk < 0.98) { ctx.save(); ctx.globalAlpha *= 1 - gk; band(436, 760, top, 70, t, false, 43230); ctx.restore(); } if (gk > 0.02) { ctx.save(); ctx.globalAlpha *= gk; band(436, 760, top, 70, t, true, 43230); ctx.restore(); }
    if (gk > 0 && gk < 1) for (let i = 0; i < 12; i++) { const r = rng(43240 + i), a = r() * 6.28, d = gk * (60 + r() * 180); ell(600 + Math.cos(a) * d, top + Math.sin(a) * d * 0.5, 5, 5, { wash: '#fff6c0', washA: 1 - gk, line: false }); }   // искры золота
    if (l <= 0) for (let i = 0; i < 3; i++) { const r = rng(43255 + i), ph = (t * 0.7 + i * 0.33) % 1; ell(420 + r() * 360, 1700 + ph * 8, 40 + ph * 90, 8 + ph * 14, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2.4, col: CBO.sauceL, a: 0.6 * (1 - ph) }); }   // круги от плота
    castShadow(600, top - 10, 100, 70, 0.4, 0.3);
  }
  function arch(t) {                                                // гигантская лента-арка слева, с неё капает рагу; валуны мяса в озере
    const pts = [[130, 1750], [220, 1250], [330, 1080], [440, 1250], [480, 1650]], c = spline(pts, false, 12);
    pencil(c, { w: 128, col: CBO.pastaD, pass2: false }); pencil(c, { w: 116, col: CBO.pasta, pass2: false, key: 43310 }); pencil(c.map(([x, y]) => [x - 20, y - 18]), { w: 22, col: CBO.pastaL, a: 0.7, pass2: false });
    for (let i = 0; i < 5; i++) pencil(c.map(([x, y]) => [x + (i - 2) * 22, y + (i - 2) * 6]), { w: 2, col: CBO.pastaD, a: 0.35, pass2: false });   // рифление
    raguTop(330, 1060, 120, 34, t, 43320); for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i * 0.33) % 1, x = 290 + i * 40; ell(x, 1090 + q * 420, 8 - q * 3, 12 + q * 6, { wash: CBO.sauce, washA: 1 - q * 0.6, w: 1, col: CBO.sauceD }); }   // капли рагу
  }
  function boulders(t) {                                            // крошки мяса размером с валун, кубик моркови, хлопья пармезана
    for (const [x, y, r0, k] of [[210, 1600, 90, 0], [960, 1560, 70, 1], [1010, 1820, 110, 2], [120, 1900, 80, 3], [760, 1980, 60, 4]]) { const r = rng(43330 + k * 5), P = []; for (let i = 0; i < 9; i++) { const a = i * 0.698; P.push([x + Math.cos(a) * r0 * (0.75 + r() * 0.4), y + Math.sin(a) * r0 * 0.6 * (0.75 + r() * 0.4)]); }
      const b = blob(P, { wash: CBO.meat, washA: 1, w: 2.4, col: '#2a0a04', key: 43340 + k }); shadeG(b.path, x - r0, y - r0, x + r0, y + r0, '#2a0a04', 0.5); hatch(b.path, b.bb, { gap: 6, a: 0.25, col: '#1a0602', ang: 0.9, key: 43345 + k, w: 1 }); ell(x - r0 * 0.3, y - r0 * 0.25, r0 * 0.25, r0 * 0.1, { wash: '#ffd8c0', washA: 0.5, line: false }); }
    const cr = poly([[860, 1700], [930, 1680], [950, 1740], [880, 1760]], { wash: '#e8803a', washA: 1, w: 2, col: '#6a2a08', key: 43350 }); shadeG(cr.path, 860, 1680, 950, 1760, '#8a3a08', 0.4);
  }
  function flakes(t) {                                              // хлопья пармезана с ладонь Тома — падают медленно, кувыркаются
    for (let i = 0; i < 9; i++) { const r = rng(43360 + i), q = (t * 0.16 + r()) % 1, x = r() * 1080 + Math.sin(t + i) * 30, y = -200 + q * 2400; push(x, y, 1, t * (r() - 0.5) * 3); const f = poly([[-22, -10], [18, -16], [26, 8], [-14, 14]], { wash: CBO.parm, washA: 0.95, w: 1.4, col: '#a89868' }); hatch(f.path, f.bb, { gap: 5, a: 0.2, col: '#8a7a48', ang: 0.4, w: 1 }); pop(); }
  }
  function front(t) {                                               // передний план: гигантский лист базилика и тёплый пар у объектива
    push(-40, 1900, 3.2, -0.5); basil(0, 0, 1, 0, 43260); pop(); push(1120, 2000, 2.6, 2.6); basil(0, 0, 1, 0, 43262); pop();
    steamW(140, 1820, 900, t, 2, 43265, 0.2); steamW(980, 1860, 900, t, 2, 43268, 0.18);
  }
  WORLD.tagli = (t, u, cat) => {
    lay(14, () => { far(t); haze('#c8884a', 0.18); });
    lay(5, () => { rim(t); haze('#d8a070', 0.08); });
    lay(2.5, () => { hills(t); parmSnow(-200, -200, 1500, 1700, 40, 43270, t, 1); });
    lay(2.08, () => { tower(t); });
    lay(1.5, () => { lake(t); boulders(t); });
    lay(1.3, () => { arch(t); });
    lay(1, () => { raft(t); cat(); });
    lay(0.9, () => { flakes(t); });
    lay(0.75, () => { front(t); });
    scr(() => { shaft(560, -60, 460, 1900, 0, 'rgba(255,228,170,1)', 0.13); }); lightPool(600, 1660, 420, 120, 'rgba(255,224,160,1)', 0.22);
    motes(18, [100, 300, 980, 1500], '#fff0c8', t, 43280, { sp: 0.5, sz: 2.6, a: 0.45, wob: 30 });
    moodDark(560, 960, 560, 1250, '#1a0804', 0.5);
  };
  DIR.tagli = {
    outfit: 'kidB', light: { side: 0, rim: '#ffe0a0' }, grade: ['#ffb060', 0.06],
    act: () => [[S0.tagli, 'grin'], [EV.tg_gold, 'awe'], [EV.tg_etal, 'proud'], [EV.tg_12, 'shock'], [EV.tg_12 + 0.8, 'excited'], [EV.tg_tow, 'laugh']],
    pose: (t, u, b) => { const l = lift(t), wk = t < EV.tg_gold - 0.1 ? (t - S0.tagli) * 9 : undefined, meas = t > EV.tg_etal - 0.2 && t < EV.tg_12, bal = l > 0 && l < 1, wave = t > EV.tg_tow - 0.1;
      return Object.assign(b, { x: walkX(t), y: 1640 - H * l, s: 0.62, flip: false, walk: wk, look: t > EV.tg_gold - 0.1 && t < EV.tg_etal ? [0, 0.9] : meas ? [0.5, 0.6] : bal ? [0.3, -0.6] : wave ? [0.8, -0.2] : [0.4, 0],
        hand: meas ? [150, -220] : wave ? [110, -380 + Math.sin(t * 14) * 30] : bal ? [180, -300 + Math.sin(t * 9) * 26] : [90, -170], handF: bal ? [-180, -300 - Math.sin(t * 9) * 26] : wave ? [-80, -150] : [-90, -150],
        prop: meas ? 'caliperBigP' : null, propAng: meas ? -0.2 : 0, tailUp: bal || wave, squash: t > EV.tg_tow && t < EV.tg_tow + 0.25 ? 0.05 : 0 }); },
    hud: t => { infoPlate(t, EV.tg_etal + 0.05, EV.tg_12 - 0.1, { kind: 'num', big: '8 мм', sub: 'золотая тальятелле, 1972', icon: 'tagl' });
      const c = Math.round(12270 * lift(t)), cs = String(c).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      infoPlate(t, EV.tg_12 + 0.05, S1.tagli - 0.15, { kind: 'num', big: cs, sub: t > EV.tg_tow - 0.1 ? '× 8 мм ≈ 97 метров!' : 'ленточек по 8 мм', icon: 'tagl' }); },
    cam: () => [[S0.tagli, 560, 1310, 0.3], [EV.tg_gold, 570, 1330, 0.34], [EV.tg_etal, 580, 1330, 0.36], [L0, 570, 1330, 0.34],
      ...[0.25, 0.5, 0.75, 1].map(q => [lerp(L0, L1, q), 570, 1330 - H * (q * q * (3 - 2 * q)), 0.34]), [S1.tagli, 575, 1330 - H, 0.33]]
  };
  TRANS_IN.tagli = { a: 0.05, b: 0.55, runA: 1, fx(k, t, A, B) {    // скалка катится сверху вниз: над ней раскатанное тесто = новый кадр
    drawBuf(A, 1, 540, 960); const Y = sm(k) * 2140 - 110; const C = new Path2D(); C.rect(0, -10, 1080, Math.max(0, Y - 50) + 10); inPath(C, () => drawBuf(B, 1, 540, 960));
    scr(() => { const g = ctx.createLinearGradient(0, Y - 90, 0, Y); g.addColorStop(0, 'rgba(246,226,170,0)'); g.addColorStop(1, 'rgba(246,226,170,0.95)'); ctx.fillStyle = g; ctx.fillRect(0, Y - 90, 1080, 90);   // край теста
      const pn = rect(-30, Y - 6, 1140, 110, { wash: '#d8a46a', washA: 1, w: 3, col: '#3a1c08', key: 43290 }); shadeG(pn.path, 0, Y + 20, 0, Y + 104, '#4a200a', 0.75); ctx.fillStyle = 'rgba(30,10,0,0.35)'; ctx.fillRect(0, Y + 104, 1080, 26);
      for (let i = 0; i < 6; i++) pencil([[-30, Y + 14 + i * 15], [1110, Y + 12 + i * 15 + Math.sin(i + k * 20) * 3]], { w: 1.6, col: '#7a4a20', a: 0.55, pass2: false });   // волокна дерева
      pencil([[-30, Y + 18], [1110, Y + 18]], { w: 6, col: '#f0c890', a: 0.6, pass2: false });
      for (let i = 0; i < 16; i++) { const r = rng(43300 + i), q = (k * 2.5 + r()) % 1; ell(r() * 1080, Y + 110 + q * 120, 10 + q * 30, 6 + q * 14, { wash: '#fbf6ea', washA: 0.6 * (1 - q), line: false }); } });   // мука пылит
  } };
})();
