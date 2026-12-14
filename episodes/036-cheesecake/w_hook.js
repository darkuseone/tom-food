/* 036 — `hook`: «Я ткнул ложкой в японский чизкейк — дрожит, как желе, а желатина нет! / Откусим историю!»
   ВАУ-КАДР (приём «один признак + вы ошибались»): макро-кадр — гигантский корж чизкейка на весь экран; ложка ударяет по корочке, по всему коржу бежит волна-дрожь (маятник), на корочке расходятся
   кольца ряби, крошки подпрыгивают. «дрожит, как желе» — макро всё ещё дрожит, камера отъезжает: токийская кондитерская в сумерках — окно с Токийской башней, неоновая вывеска, витрина с рядами
   мини-чизкейков, Том (итамаэ с хатимаки) держит ложку и поднимает дрожащую порцию. «желатина» — коробка ЖЕЛАТИН на стойке соскальзывает и падает (Том сбивает её хвостом), на ней вырастает красный крест, плашка
   «ЖЕЛАТИН: 0 г». «нет!» — Том пожимает плечами. «Откусим» — Том зачерпывает и откусывает, крошки. Главный свет — витрина (тёплая), второй — сумеречное окно (синее). */
(() => {
  EV.hk_poke = 0.42;                                                                   // удар ложкой по макро-коржу
  EV.hk_shake = wtw('h1', 'дрожит,');
  EV.hk_gel = wtw('h1', 'желе,');
  EV.hk_none = wtw('h1', 'желатина');
  EV.hk_net = wtw('h1', 'нет!');
  EV.hk_out = Math.min(EV.hk_gel + 0.15, EV.hk_none - 0.1);                           // отъезд из макро к Тому
  EV.hk_bite = EV.h2;
  SHAKES.push([EV.hk_poke, 0.16, 9], [EV.hk_none + 0.25, 0.12, 4]);
  KEYW.push('дрожит,', 'желе,');

  function sky(t) {                                                       // дальний план: окно с сумеречным Токио — башня, небоскрёбы, огни, самолёт
    vgrad(-700, 1500, ['#1a2448', '#6a4a7a', '#f0a070']);
    for (let i = 0; i < 40; i++) { const q = rng(36001 + i); ell(-200 + q() * 1600, -400 + q() * 700, 1.6, 1.6, { wash: '#fff4d0', washA: 0.5 + 0.4 * Math.sin(t * 2 + i), line: false }); }
    const bld = [[-300, 900, 120, 640], [-160, 940, 150, 520], [10, 900, 130, 760], [150, 880, 160, 600], [770, 900, 150, 700], [930, 900, 130, 540], [1080, 900, 170, 680], [1260, 900, 120, 600], [1400, 900, 150, 780]];
    for (const [bx, by, bw, bh] of bld) { const p = rect(bx, by - bh, bw, bh, { wash: '#2a3050', washA: 1, w: 2.4, col: '#0a1020', key: 36010 + bx }); shadeG(p.path, bx, by - bh, bx + bw, by, '#0a1020', 0.5); windows(bx + 8, by - bh + 12, bw - 16, bh - 24, 5, Math.floor(bh / 34), bx, 0.45); }
    push(540, 900, 1); poly([[-70, 0], [70, 0], [30, -330], [-30, -330]], { wash: '#e8663a', washA: 1, w: 2.4, col: '#4a1408', key: 36030 });       // Токийская башня
    poly([[-30, -330], [30, -330], [12, -560], [-12, -560]], { wash: '#f4f0e8', washA: 1, w: 2.2, col: '#4a1408', key: 36031 }); pencil([[0, -560], [0, -680]], { w: 4, col: '#e8663a', pass2: false });
    for (let i = 0; i < 6; i++) { pencil([[-62 + i * 4, -i * 54], [62 - i * 4, -i * 54 - 20]], { w: 2, col: '#fff0e0', a: 0.8, pass2: false }); pencil([[62 - i * 4, -i * 54], [-62 + i * 4, -i * 54 - 20]], { w: 2, col: '#fff0e0', a: 0.8, pass2: false }); }
    glow(0, -690, 44, 'rgba(255,90,90,1)', 0.55 * (0.6 + 0.4 * Math.sin(t * 4))); pop();
    const px = ((t * 46) % 1900) - 300; push(px, -250, 0.6); poly([[-30, 0], [30, 0], [40, -6], [-30, -6]], { wash: '#e8e8e8', washA: 1, w: 1.6 }); glow(0, 0, 14, 'rgba(255,60,60,1)', 0.7 * (Math.sin(t * 8) > 0 ? 1 : 0.2)); pop();
    haze('#c88a78', 0.1);
  }
  function shop(t) {                                                      // средний план: мятная стена, неон CHEESECAKE, полки с коробками, бумажные фонари, окно-рама
    rect(-400, 900, 1900, 40, { wash: '#2a1a14', washA: 1, w: 2, col: '#0a0404' });
    for (const cx of [-60, 1060]) { const p = rect(cx, -500, 90, 1440, { wash: '#bfe3d4', washA: 1, w: 3, col: '#3a6a58', key: 36040 + cx }); shadeG(p.path, cx, 0, cx + 90, 0, '#3a6a58', 0.5); for (let i = 0; i < 9; i++) pencil([[cx + 10, -300 + i * 150], [cx + 80, -300 + i * 150]], { w: 1.4, col: '#6a9a88', a: 0.6, pass2: false }); }
    const nf = 0.85 + Math.sin(t * 15) * 0.06; push(640, 470, 0.8); rect(-250, -50, 500, 100, { wash: '#1a0a14', washA: 1, w: 5, col: '#e86a9a', key: 36045 }); txt('CHEESECAKE', 0, 26, 66, { font: 'Osw', col: lerpC('#6a1a3a', '#ff9acb', nf), align: 'center' }); glow(0, 0, 300, 'rgba(255,120,190,1)', 0.2 * nf); pop();
    for (let r = 0; r < 3; r++) { rect(120, 520 + r * 120, 260, 12, { wash: '#8a6a3a', washA: 1, w: 2, col: '#2a1a08' }); for (let i = 0; i < 6; i++) { const bx = 130 + i * 40; rect(bx, 440 + r * 120 + (i % 2) * 6, 34, 76 - (i % 2) * 6, { wash: ['#fff0c0', '#f2c070', '#ffffff', '#e8a0b0'][(i + r) % 4], washA: 1, w: 1.6, col: '#2a1a0a' }); pencil([[bx + 6, 460 + r * 120], [bx + 28, 460 + r * 120]], { w: 2, col: '#ffffff', a: 0.6, pass2: false }); } }
    for (const lx of [210, 860]) { const sw = Math.sin(t * 1.6 + lx) * 0.05; push(lx, 90, 1, sw); pencil([[0, -200], [0, 60]], { w: 2.4, col: '#3a2a1a', pass2: false }); const lan = blob([[-52, 60], [-62, 150], [-40, 230], [40, 230], [62, 150], [52, 60]], { wash: '#e8402a', washA: 1, w: 2.8, col: '#4a0a08', key: 36050 + lx }); shadeG(lan.path, 60, 150, -60, 150, '#4a0a08', 0.45); for (let i = 0; i < 4; i++) pencil([[-48 + i * 3, 90 + i * 34], [48 - i * 3, 90 + i * 34]], { w: 1.6, col: '#4a0a08', a: 0.6, pass2: false }); glow(0, 150, 180, 'rgba(255,150,80,1)', 0.3); pop(); }
  }
  function counter(t) {                                                   // стойка с витриной: полки со стеклом, ряды мини-чизкейков, кассир-кондитер
    push(520, 1330, 1);
    const cs = rect(-640, -300, 1280, 330, { wash: '#f4e6cc', washA: 1, w: 3, col: '#5a4a3a', key: 36060 }); shadeG(cs.path, 0, -300, 0, 30, '#8a7a68', 0.4);
    for (let i = 0; i < 7; i++) pencil(spline([[-600 + i * 190, -290], [-560 + i * 190, -150], [-620 + i * 190, 20]], false, 8), { w: 1.6, col: '#9a8a7a', a: 0.4, pass2: false });
    rect(-640, -322, 1280, 26, { wash: '#fff8ec', washA: 1, w: 2.4, col: '#5a4a3a' });
    push(-330, -322, 1); rect(-250, -240, 500, 240, { wash: '#cfe8f4', washA: 0.2, w: 3.4, col: '#8ab0c8', key: 36065 }); for (let r = 0; r < 3; r++) { rect(-244, -80 - r * 76, 488, 6, { wash: '#a8c0d0', washA: 0.9, w: 1.4 }); for (let i = 0; i < 5; i++) { push(-190 + i * 92, -84 - r * 76, 0.2); cakeSlab(0, 0, 1, t, { key: 36070 + r * 7 + i, crumb: 0 }); pop(); } }
    pencil([[-210, -230], [-130, -90]], { w: 8, col: '#ffffff', a: 0.28, pass2: false }); pop();
    human(320, -330, 1.15, t, { body: '#fff8ec', legs: '#2a2a30', hair: '#1a1210', face: t > EV.hk_bite ? 'grin' : 'smile', armL: 'swing', armR: 'hold', seed: 36090, hat: 'cap', hatCol: '#fff8ec' });
    pop();
  }
  function front(t) {                                                     // передний план: край столика, чашка с паром, бонсай-ветка, бликующий абажур
    push(-50, 1760, 1.3); rect(-220, -20, 440, 30, { wash: '#8a6a4a', washA: 1, w: 3, col: '#1a0a04' }); pencil([[0, 10], [0, 300]], { w: 14, col: '#2a1a10', pass2: false });
    rect(-140, -90, 70, 70, { wash: '#fff8ec', washA: 1, w: 2.2, col: '#4a3a2a' }); ell(-105, -90, 35, 9, { wash: '#6a3a1a', washA: 1, w: 1.6 }); ell(-62, -56, 14, 18, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#fff8ec' });
    for (let k = 0; k < 3; k++) { const q = (t * 0.7 + k / 3) % 1; pencil(spline([[-110 + k * 10, -100 - q * 80], [-100 + Math.sin(t * 2 + k) * 14, -130 - q * 80], [-110 + k * 10, -160 - q * 80]], false, 6), { w: 3, col: '#ffffff', a: 0.4 * (1 - q), pass2: false }); } pop();
    push(1290, 1900, 1.5); rect(-30, -260, 20, 260, { wash: '#3a2a1a', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) ell(-20 + Math.sin(i * 2) * 50, -260 - i * 30, 32, 14, { wash: '#5a9a4a', washA: 1, w: 1.6, col: '#1a3a1a' }); pop();
  }
  function gelBox(t) {                                                    // коробка «ЖЕЛАТИН»: стоит на стойке, на «желатина» опрокидывается и падает, на ней красный крест
    const q = Math.max(0, t - EV.hk_none - 0.1), fall = q * q * 900, x0 = 880, y0 = 1330;
    if (y0 + fall > 2100) return; push(x0 + q * 120, y0 + fall, 1, q * 2.4);
    rect(-52, -96, 104, 96, { wash: '#e8e2d0', washA: 1, w: 2.6, col: '#3a2a1a', key: 36100 }); rect(-52, -96, 104, 26, { wash: '#2a6ab8', washA: 1, w: 1.6, col: '#12305a' }); txt('GELATIN', 0, -76, 20, { font: 'Osw', col: '#ffffff', align: 'center' });
    for (let i = 0; i < 4; i++) rect(-34 + i * 16, -54, 12, 22, { wash: '#f4d890', washA: 0.9, w: 1, col: '#8a6a30' });
    const xa = popK(t, EV.hk_none + 0.05, 0.3); if (xa > 0 && q < 0.5) { pencil([[-60 * xa, -110 * xa], [60 * xa, 10]], { w: 12, col: '#e02a2a', pass2: false }); pencil([[60 * xa, -110 * xa], [-60 * xa, 10]], { w: 12, col: '#e02a2a', pass2: false }); } pop();
  }
  function macro(t) {                                                     // ВАУ: гигантский корж на весь экран; ложка бьёт — корж дрожит, кольца ряби, крошки
    const fo = sm(clamp((t - EV.hk_out) / 0.45)); if (fo >= 1) return; const a = 1 - fo, q = t - EV.hk_poke;
    const spy = q < 0 ? lerp(-120, 640, sm(clamp(t / EV.hk_poke))) : 640 - 1000 * sm(clamp((q - 0.12) / 0.5));
    const shx = q > 0 ? Math.sin(t * 70) * 9 * Math.exp(-q * 3.4) : 0, shy = q > 0 ? Math.cos(t * 61) * 8 * Math.exp(-q * 3.4) : 0, sc = 3.15 + 0.08 * Math.exp(-Math.max(0, q) * 5) - 0.25 * fo;
    scr(() => { ctx.globalAlpha = a; const g = ctx.createRadialGradient(540, 1000, 80, 540, 1000, 1300); g.addColorStop(0, '#8a4a22'); g.addColorStop(0.55, '#3a1a0a'); g.addColorStop(1, '#0a0503'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1300, 2200);
      for (let i = 0; i < 16; i++) { const r = rng(36200 + i), ang = r() * 6.283; pencil([[540 + Math.cos(ang) * (260 + r() * 100), 1000 + Math.sin(ang) * (260 + r() * 100)], [540 + Math.cos(ang) * (700 + r() * 300), 1000 + Math.sin(ang) * (700 + r() * 300)]], { w: 3, col: '#ffe8b0', a: 0.1, pass2: false }); }
      cakeSlab(540 + shx, 1330 + shy, sc, t, { key: 36210, wob: 1, ph: EV.hk_poke, cut: 0, dent: clamp(q / 0.2), rip: EV.hk_poke + 0.05 });
      spoon36(668 + shx, spy + shy, 2.1, 3.14 + 0.1, { key: 36220 });
      for (let i = 0; i < 26; i++) { const r = rng(36230 + i), tt = clamp(q / 1.2), ang = -r() * 3.14, d = tt * (80 + r() * 300); if (q <= 0) break; push(560 + Math.cos(ang) * d * 1.4, 1060 + Math.sin(ang) * d + tt * tt * 520, 1, r() * 6 + q * 3); rect(-5 - r() * 4, -3, 10 + r() * 8, 6, { wash: [CK.sp, CK.crust, CK.spL][i % 3], washA: (1 - tt) * a, line: false }); pop(); }
      ctx.globalAlpha = 1; });
  }
  WORLD.hook = (t, u, cat) => {
    lay(18, () => { sky(t); });
    lay(4, () => { shop(t); });
    lay(2, () => { counter(t); });
    lay(1, () => { rect(-800, 1480, 2700, 700, { wash: '#4a2a32', washA: 1, w: 2, col: '#0a0404', key: 36150 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) if ((r + c) % 2) rect(-800 + c * 230, 1480 + r * 140, 230, 140, { wash: '#fff0e0', washA: 0.2, line: false });
      lightPool(560, 1500, 560, 120, 'rgba(255,200,130,1)', 0.35); push(540, 1520, 1); ell(0, 8, 190, 26, { wash: '#000000', washA: 0.3, line: false }); rect(-150, -12, 300, 22, { wash: '#8a5a32', washA: 1, w: 2.6, col: '#2a1408', key: 36160 }); pencil([[0, 10], [0, 160]], { w: 18, col: '#5a3a22', pass2: false });
      cakeSlab(0, -12, 0.9, t, { key: 36170, wob: t > EV.hk_out ? 1 : 0, ph: EV.hk_out + 0.1, cut: 0 }); pop(); gelBox(t); cat(); castShadow(800, 1650, 260, 110, 0.5, 0.26); });
    lay(0.65, () => { front(t); motes(14, [0, 300, 1100, 1300], '#fff0c8', t, 36180, { sp: 2, sz: 3, a: 0.28, wob: 8 }); moodDark(560, 1000, 560, 1500, '#060410', 0.4); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'itaA', light: { side: -1, rim: '#ffb050' }, grade: ['#ffb868', 0.05],
    act: () => [[0, 'shock'], [EV.hk_out, 'suspicious'], [EV.hk_none, 'sideeye'], [EV.hk_net, 'smug'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const bite = t > EV.hk_bite && t < EV.hk_bite + 0.7, lift = sm(clamp((t - EV.hk_out - 0.2) / 0.5)) * (1 - sm(clamp((t - EV.hk_bite + 0.3) / 0.3))), shr = t > EV.hk_net && t < EV.hk_bite;
      const hx = bite ? 80 : lerp(190, 150, lift), hy = bite ? -340 : lerp(-250, -330, lift) + Math.sin(t * 14) * 4 * lift;
      return Object.assign(b, { x: 760, y: 1640, s: 1.16, flip: true, look: [-0.4, 0.2], hand: [hx, hy], handF: shr ? [-60, -330] : [-110, -240], squint: bite, tailUp: t > EV.hk_none }); },
    afterCat: (t, u, P) => { const bite = t > EV.hk_bite && t < EV.hk_bite + 0.7, lift = sm(clamp((t - EV.hk_out - 0.2) / 0.5)), hx = P.x - (bite ? 80 : lerp(190, 150, lift)) * P.s, hy = P.y + (bite ? -340 : lerp(-250, -330, lift)) * P.s;
      push(hx, hy, P.s * 0.9, 3.14 - 0.35); spoon36(0, -110, 1, 0, { cream: t > EV.hk_out + 0.5 && !(t > EV.hk_bite + 0.5), key: 36240 }); pop();
      if (t > EV.hk_bite && t < EV.hk_bite + 1) { const q = t - EV.hk_bite; for (let i = 0; i < 8; i++) { const r = rng(36250 + i); push(P.x - (70 + r() * 80) * P.s, P.y - (340 - q * 300 * r() - 400 * q * q) * P.s, P.s, q * 6 + i); rect(-6, -2, 12, 5, { wash: [CK.sp, CK.crust, CK.spL][i % 3], washA: 1 - clamp(q - 0.5), line: false }); pop(); } } },
    hud: t => { const k = popK(t, EV.hk_none + 0.15, 0.35) * (1 - sm(clamp((t - EV.hk_bite + 0.2) / 0.3))); if (k <= 0) return; hudBox('zero gelatin', 330, 1250, 790, 1330);
      push(560, 1290, k); rect(-230, -40, 460, 80, { wash: '#fff4e0', washA: 0.96, w: 3.4, col: '#2a1a0a', key: 36260 }); txt('ЖЕЛАТИН: 0 г', 0, 18, 56, { font: 'Osw', col: '#d9282b', align: 'center' }); pop(); },
    cam: () => [[0, 650, 1330, 0.5], [EV.hk_out, 650, 1330, 0.5], [EV.hk_out + 0.9, 650, 1230, 0.38], [EV.hk_bite, 640, 1130, 0.3], [S1.hook, 670, 1150, 0.32]]
  };
})();
