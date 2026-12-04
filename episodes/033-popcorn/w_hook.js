/* 033 — `hook`: «Я хрущу попкорном в кино. А сто лет назад с ним сюда не пускали! / Откусим историю!»
   ВАУ-КАДР: макро — одно зерно во весь экран на чёрном, раскаляется, трескается и ВЗРЫВАЕТСЯ белыми хлопьями прямо в камеру → отъезд: тёмный
   современный кинозал, луч проектора с пылью, экран светит голубым, ряды красных кресел, головы зрителей, Том в красном худи (hoodP) с ведром.
   По словам: «хрущу» — горсть в рот, крошки; «кино» — на экране вспыхивает фильм; «сто лет назад» — экран выцветает в сепию, идёт
   царапанная немая плёнка: швейцар в ливрее и табличка с перечёркнутым ведром; «не пускали!» — в проходе появляется билетёрша с фонариком,
   луч бьёт в Тома, соседка шикает. «Откусим» — Том подбрасывает хлопья и ловит ртом. Главный свет — экран (холодный), второй — луч проектора. */
(() => {
  EV.hk_crunch = wtw('h1', 'хрущу');
  EV.hk_kino = wtw('h1', 'кино.');
  EV.hk_100 = wtw('h1', 'сто');
  EV.hk_ago = wtw('h1', 'назад');
  EV.hk_no = wtw('h1', 'пускали!');
  EV.hk_bite = EV.h2;
  SHAKES.push([EV.hk_no + 0.05, 0.15, 5]);
  KEYW.push('хрущу', 'пускали!');
  const pk = t => clamp(t / 1.35), sep = t => t > EV.hk_100 ? sm(clamp((t - EV.hk_100) / 0.6)) : 0;

  function hall(t) {                                                      // дальний план: экран, занавес, стены с бра, балкон, луч проектора сзади
    vgrad(-700, 1700, ['#0a0612', '#160a18', '#1a0a14']);
    const s = sep(t), fl = 0.85 + Math.sin(t * 23) * 0.05 + Math.sin(t * 7) * 0.05;
    for (const sx of [-1, 1]) { const c = poly([[540 + sx * 560, -400], [540 + sx * 760, -400], [540 + sx * 760, 1000], [540 + sx * 520, 1000]], { wash: '#7a1018', washA: 1, w: 3, col: '#2a0408', key: 33401 + (sx > 0 ? 1 : 0) });
      for (let i = 0; i < 6; i++) pencil(spline([[540 + sx * (540 + i * 40), -400], [540 + sx * (530 + i * 40 + Math.sin(t + i) * 4), 300], [540 + sx * (520 + i * 40), 1000]], false, 6), { w: 4, col: '#3a0408', a: 0.6, pass2: false }); shadeG(c.path, 540 + sx * 520, 0, 540 + sx * 760, 0, '#2a0408', 0.5); }
    push(540, 260, 1); const sc = rect(-520, -300, 1040, 560, { wash: lerpC('#6ab0e8', '#d8c8a0', s), washA: 1, w: 6, col: '#0a0a0a', key: 33403 }); ctx.save(); ctx.clip(sc.path);
    if (s < 1) { ctx.globalAlpha = 1 - s; vgrad(-300, 260, ['#3a6ab0', '#8ac8f0', '#e8f4f8']); for (let i = 0; i < 4; i++) { const hx = -400 + i * 260; poly([[hx, 260], [hx + 120, -60 - i * 30], [hx + 240, 260]], { wash: '#2a4a7a', washA: 1, line: false }); }
      ell(300, -180, 60, 60, { wash: '#fff8d8', washA: 1, line: false }); push(-60 + Math.sin(t * 2) * 80, 120, 1); blob([[-60, 0], [-40, -60], [40, -60], [60, 0]], { wash: '#e8402a', washA: 1, w: 2 }); ell(-30, 6, 18, 18, { wash: '#1a1a1a', washA: 1, line: false }); ell(30, 6, 18, 18, { wash: '#1a1a1a', washA: 1, line: false }); pop(); ctx.globalAlpha = 1; }
    if (s > 0) { ctx.globalAlpha = s; vgrad(-300, 260, ['#5a4a32', '#a89070', '#d8c8a0']);                  // сепия: немое кино — швейцар в ливрее показывает табличку с перечёркнутым ведром
      human(-160, 230, 1.6, t, { body: '#3a2a1a', legs: '#2a1a10', hair: '#1a1008', face: 'angry', armL: 'down', armR: 'point', seed: 33404, hat: 'cap', hatCol: '#2a1a10', trim: '#c8a040' });
      push(170, -40, 1, Math.sin(t * 3) * 0.04); rect(-150, -110, 300, 220, { wash: '#efe4cc', washA: 1, w: 4, col: '#2a1a10' }); popBucket(0, 80, 0.55, t, { key: 33405 }); pencil([[-110, -90], [110, 90]], { w: 16, col: '#7a1a10', pass2: false }); pencil([[110, -90], [-110, 90]], { w: 16, col: '#7a1a10', pass2: false }); pop();
      const r = rng(Math.floor(t * 12)); for (let i = 0; i < 5; i++) pencil([[-520 + r() * 1040, -300], [-520 + r() * 1040 + 10, 260]], { w: 1.5, col: '#2a1a10', a: 0.5, pass2: false }); for (let i = 0; i < 9; i++) ell(-500 + r() * 1000, -280 + r() * 520, 2 + r() * 3, 2 + r() * 3, { wash: '#1a1008', washA: 0.6, line: false });
      ctx.globalAlpha = 1; }
    ctx.restore(); pop();
    glow(540, 260, 600, s > 0.5 ? 'rgba(230,200,150,1)' : 'rgba(140,200,255,1)', 0.22 * fl);
    for (const bx of [-120, 1200]) for (let i = 0; i < 2; i++) { const by = 500 + i * 300; poly([[bx - 30, by], [bx + 30, by], [bx + 20, by + 40], [bx - 20, by + 40]], { wash: '#c8a040', washA: 1, w: 2, col: '#5a3a10' }); glow(bx, by + 10, 60, 'rgba(255,200,130,1)', 0.35); }
    rect(-700, 620, 2500, 80, { wash: '#2a0a10', washA: 1, w: 3, col: '#0a0004' }); for (let i = 0; i < 20; i++) ell(-640 + i * 130, 660, 20, 10, { wash: '#c8a040', washA: 0.6, line: false });
  }
  function rows(t) {                                                      // средний план: ряды кресел, затылки зрителей, отблески экрана на головах
    for (let row = 0; row < 4; row++) { const ry = 880 + row * 170, sc = 0.7 + row * 0.16;
      for (let i = 0; i < 9; i++) { const sx = -400 + i * 190 + row * 60, r = rng(33410 + row * 20 + i);
        const seat = blob([[sx - 70 * sc, ry + 60], [sx - 74 * sc, ry - 40 * sc], [sx, ry - 70 * sc], [sx + 74 * sc, ry - 40 * sc], [sx + 70 * sc, ry + 60]], { wash: '#8a1a22', washA: 1, w: 2, col: '#2a0408', key: 33420 + row * 20 + i });
        shadeG(seat.path, sx, ry - 70 * sc, sx, ry + 60, '#3a0408', 0.5);
        if (r() > 0.3) { const hx = sx + (r() - 0.5) * 20, hy = ry - 90 * sc + Math.sin(t * 1.5 + i) * 2; ell(hx, hy, 34 * sc, 40 * sc, { wash: ['#1a1010', '#3a2010', '#6a4020', '#1a1418'][Math.floor(r() * 4)], washA: 1, w: 1.4, col: '#0a0404' });
          pencil([[hx - 20 * sc, hy - 30 * sc], [hx + 10 * sc, hy - 38 * sc]], { w: 4, col: sep(t) > 0.5 ? '#d8b888' : '#8ac8f0', a: 0.5, pass2: false });
          if (r() > 0.7) { const q = Math.max(0, Math.sin(t * 3 + i)); pencil([[hx + 30 * sc, hy + 20 * sc], [hx + 40 * sc, hy - 10 * sc * q]], { w: 8 * sc, col: '#2a1a1a', pass2: false }); popFlake(hx + 40 * sc, hy - 16 * sc * q, 0.4 * sc, i, 33440 + i); } } } }
    if (t > EV.hk_no - 0.2) { const k = sm(clamp((t - EV.hk_no + 0.2) / 0.5));            // билетёрша с фонариком в проходе, луч на Тома
      human(80, 1180 - k * 20, 1.5, t, { body: '#5a1a2a', legs: '#1a1a2a', hair: '#3a1a10', face: 'angry', armL: 'down', armR: 'point', seed: 33450, hat: 'cap', hatCol: '#5a1a2a', trim: '#c8a040' });
      shaft(150, 990, 120, 900, -1.2 + Math.sin(t * 2) * 0.03, 'rgba(255,240,190,1)', 0.25 * k); ell(150, 990, 14, 10, { wash: '#fff8d8', washA: k, line: false }); glow(150, 990, 50, 'rgba(255,240,200,1)', 0.5 * k); }
  }
  function front(t) {                                                     // передний план: спинки кресел перед Томом, стаканчик с колой, рассыпанные хлопья
    for (let i = 0; i < 3; i++) { const sx = 300 + i * 420; const b = blob([[sx - 200, 1960], [sx - 210, 1600], [sx, 1530], [sx + 210, 1600], [sx + 200, 1960]], { wash: '#9a1e26', washA: 1, w: 3, col: '#2a0408', key: 33460 + i });
      shadeG(b.path, sx, 1530, sx, 1960, '#3a0408', 0.55); hatch(b.path, bbOf([[sx - 210, 1530], [sx + 210, 1960]]), { gap: 8, a: 0.15, col: '#2a0408', ang: 1.5, key: 33470 + i, w: 1 }); pencil([[sx - 180, 1580], [sx + 180, 1580]], { w: 4, col: '#d84a4a', a: 0.4, pass2: false }); }
    push(-40, 1560, 1); poly([[-40, 0], [40, 0], [30, 140], [-30, 140]], { wash: '#e8302a', washA: 1, w: 2.4, col: '#6a0a08' }); rect(-44, -10, 88, 14, { wash: '#f4f0e6', washA: 1, w: 2 }); pencil([[10, -10], [30, -90]], { w: 6, col: '#f4f0e6', pass2: false }); pop();
    for (let i = 0; i < 6; i++) popFlake(-200 + i * 70, 1560 + (i % 2) * 14, 0.55, i, 33480 + i);
  }
  function macro(t) {                                                     // ВАУ: зерно во весь экран — раскаляется, трещит, взрывается хлопьями в камеру
    const k = pk(t); if (k >= 1) return; const a = 1 - sm(clamp((k - 0.72) / 0.28)), heat = clamp(t / 0.5), p = clamp((t - 0.5) / 0.35);
    scr(() => { ctx.save(); ctx.globalAlpha = a; vgrad(0, 1920, ['#0a0406', '#1a0a08', '#0a0406']); glow(540, 980, 600, 'rgba(255,140,60,1)', 0.22 * heat);
      kernel(540 + Math.sin(t * 60) * 4 * heat * (1 - p), 960, 7 - k * 3, -0.2, { pop: p, glow: heat, key: 33490 });
      if (p > 0) for (let i = 0; i < 16; i++) { const r = rng(33491 + i), q = clamp(p * 1.4 - r() * 0.3); if (q <= 0) continue; popFlake(540 + (r() - 0.5) * 1700 * q, 960 + (r() - 0.55) * 2200 * q, (1.5 + r() * 3) * (0.4 + q), r() * 6 + q * 4, 33500 + i); }
      for (let i = 0; i < 5; i++) { const q = (t * 1.5 + i / 5) % 1; ell(400 + i * 70, 760 - q * 300, 8, 8, { wash: '#fff0e0', washA: 0.5 * (1 - q) * heat, line: false }); }
      ctx.restore(); });
  }
  WORLD.hook = (t, u, cat) => {
    lay(16, () => { hall(t); haze('#1a1024', 0.06); });
    lay(3.2, () => { rows(t); shaft(540, -300, 340, 2000, 0.06, 'rgba(200,220,255,1)', 0.1); });
    lay(1, () => { const fl = rect(-800, 1420, 2700, 700, { wash: '#2a0a14', washA: 1, w: 2, col: '#0a0004', key: 33530 }); hatch(fl.path, bbOf([[-800, 1420], [1900, 2120]]), { gap: 12, a: 0.18, col: '#5a1a2a', ang: 0.3, key: 33531, w: 1.2 }); for (let i = 0; i < 12; i++) ell(-600 + i * 220, 1460, 6, 3, { wash: '#ffc860', washA: 0.7, line: false }); lightPool(700, 1640, 600, 90, 'rgba(150,200,255,1)', 0.25); cat(); castShadow(760, 1650, 260, 100, 0.4, 0.25); });
    lay(0.65, () => { front(t); motes(18, [100, 200, 1000, 1400], '#d8e8ff', t, 33510, { sp: -3, sz: 3, a: 0.3, wob: 6 }); moodDark(560, 1100, 560, 1500, '#05030a', 0.45); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'hoodP', light: { side: -1, rim: '#a8d0ff' }, grade: ['#8aa0e0', 0.05],
    act: () => [[0, 'grin'], [EV.hk_crunch, 'laugh'], [EV.hk_kino, 'smug'], [EV.hk_100, 'suspicious'], [EV.hk_no, 'shock'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const eat = (t > EV.hk_crunch && t < EV.hk_kino + 0.3) || (t > EV.hk_bite && t < EV.hk_bite + 0.7);
      return Object.assign(b, { x: 790, y: 1620, s: 1.16, flip: true, look: t > EV.hk_no && t < EV.hk_bite ? [-0.9, 0.2] : t > EV.hk_100 && t < EV.hk_no ? [-0.4, -0.6] : [-0.2, 0.2], hand: eat ? [70, -340] : [160, -250], handF: [-90, -230],
        prop: 'bucketP', propAng: 0, squint: eat, tailUp: t > EV.hk_kino }); },
    afterCat: (t, u, P) => { if (t > EV.hk_bite - 0.3 && t < EV.hk_bite + 0.5) { const q = clamp((t - EV.hk_bite + 0.3) / 0.7); popFlake(P.x - 60 * P.s, P.y - (420 + Math.sin(q * 3.14) * 260) * P.s, P.s * 0.9, q * 8, 33520); }
      if (t > EV.hk_crunch && t < EV.hk_crunch + 0.8) { const q = (t - EV.hk_crunch) / 0.8; for (let i = 0; i < 5; i++) ell(P.x - (60 + i * 18) * P.s, P.y - (330 - q * 200 - i * 10) * P.s, 5 * P.s, 4 * P.s, { wash: PC.flake, washA: 1 - q, line: false }); } },
    cam: () => [[0, 560, 1080, 0.24], [EV.hk_kino, 560, 1000, 0.23], [EV.hk_100, 540, 980, 0.24], [EV.hk_no, 600, 1080, 0.26], [EV.hk_bite, 640, 1140, 0.3], [S1.hook, 650, 1150, 0.32]]
  };
})();
