/* 035 — `hook`: «Я разломал «дубайский» шоколад — четыре слоя, и ни один не родом из Дубая! / Откусим историю!»
   ВАУ-КАДР (канон v2 — РАЗРЕЗ + ASMR): макро излома плитки во весь кадр — две половины расходятся с хрустом, на изломе четыре слоя (корка, золотые нити
   кадаифа, тахини, фисташки); камера отъезжает — кафе в Дубае в сумерки: окно с небоскрёбами и шпилем, мраморная стойка, пирамиды золотых коробок, неон
   «CHOCOLATE». Том (шоколадное худи) держит половинку плитки; «четыре слоя» — рядом открывается рентген-панель с разрезом, слои выезжают по одному;
   «Дубая!» — над силуэтом небоскрёбов красный крест. «Откусим» — Том откусывает, крошки. Главный свет — витрина (тёплая), второй — сумеречное окно (синее). */
(() => {
  EV.hk_snap = 0.34;
  EV.hk_n1 = 2.42; EV.hk_n2 = 2.62; EV.hk_n3 = 2.82; EV.hk_n4 = 3.02;                 // цифры 1–4 в трещине — на «четыре слоя»
  EV.hk_out = 3.1;                                                                     // отъезд из макро к Тому
  EV.hk_broke = wtw('h1', 'разломал');
  EV.hk_four = wtw('h1', 'четыре');
  EV.hk_none = wtw('h1', 'ни');
  EV.hk_dub = wtw('h1', 'Дубая!');
  EV.hk_bite = EV.h2;
  SHAKES.push([EV.hk_snap, 0.14, 8], [EV.hk_dub + 0.05, 0.12, 4]);
  KEYW.push('слоя,', 'Дубая!');
  
  function sky(t) {                                                       // дальний план: сумеречное окно, небоскрёбы, шпиль-башня, парус-отель, огни, самолёт
    vgrad(-700, 1500, ['#1a2448', '#4a3a68', '#d88a58']);
    for (let i = 0; i < 40; i++) { const q = rng(35001 + i); ell(-200 + q() * 1600, -400 + q() * 700, 1.6, 1.6, { wash: '#fff4d0', washA: 0.5 + 0.4 * Math.sin(t * 2 + i), line: false }); }
    const bld = [[-300, 900, 120, 700], [-160, 940, 150, 560], [10, 900, 130, 820], [150, 880, 160, 640], [330, 900, 120, 900], [770, 900, 150, 760], [930, 900, 130, 560], [1080, 900, 170, 700], [1260, 900, 120, 620], [1400, 900, 150, 820]];
    for (const [bx, by, bw, bh] of bld) { const p = rect(bx, by - bh, bw, bh, { wash: '#2a3050', washA: 1, w: 2.4, col: '#0a1020', key: 35010 + bx }); shadeG(p.path, bx, by - bh, bx + bw, by, '#0a1020', 0.5); windows(bx + 8, by - bh + 12, bw - 16, bh - 24, 5, Math.floor(bh / 34), bx, 0.45); }
    poly([[560, 900], [590, 900], [578, 100], [575, 20], [572, 100]], { wash: '#3a4268', washA: 1, w: 2.4, col: '#0a1020', key: 35030 });                       // башня-шпиль
    poly([[540, 900], [620, 900], [600, 640], [560, 640]], { wash: '#4a5278', washA: 1, w: 2.4, col: '#0a1020', key: 35031 }); pencil([[575, 20], [575, -60]], { w: 3, col: '#ff8a8a', pass2: false }); glow(575, -60, 40, 'rgba(255,100,100,1)', 0.5 * (0.6 + 0.4 * Math.sin(t * 4)));
    poly([[720, 900], [720, 560], [800, 480], [800, 900]], { wash: '#c8c0b0', washA: 1, w: 2.4, col: '#0a1020', key: 35032 });                       // парус-отель
    for (let i = 0; i < 7; i++) pencil([[724 + i * 11, 900], [724 + i * 11, 560 - i * 12]], { w: 1.6, col: '#8a8070', a: 0.7, pass2: false });
    const px = ((t * 40) % 1900) - 300; push(px, -250, 0.6); poly([[-30, 0], [30, 0], [40, -6], [-30, -6]], { wash: '#e8e8e8', washA: 1, w: 1.6 }); glow(0, 0, 14, 'rgba(255,60,60,1)', 0.7 * (Math.sin(t * 8) > 0 ? 1 : 0.2)); pop();
    haze('#b88a68', 0.1);
  }
  function cafe(t) {                                                      // средний план: колонны, неон «CHOCOLATE», полки с коробками, люди с телефонами, пирамиды золотых коробок
    rect(-400, 900, 1900, 40, { wash: '#2a1a14', washA: 1, w: 2, col: '#0a0404' });
    for (const cx of [-60, 1060]) { const p = rect(cx, -500, 90, 1440, { wash: '#e8dcc8', washA: 1, w: 3, col: '#5a4a38', key: 35040 + cx }); shadeG(p.path, cx, 0, cx + 90, 0, '#5a4a38', 0.5); for (let i = 0; i < 9; i++) pencil([[cx + 10, -300 + i * 150], [cx + 80, -300 + i * 150]], { w: 1.4, col: '#8a7a68', a: 0.6, pass2: false }); }
    const nf = 0.85 + Math.sin(t * 15) * 0.06; push(640, 470, 0.8); rect(-250, -50, 500, 100, { wash: '#1a0a06', washA: 1, w: 5, col: '#6a4a20', key: 35045 }); txt('CHOCOLATE', 0, 26, 74, { font: 'Osw', col: lerpC('#6a4a10', '#ffd870', nf), align: 'center' }); glow(0, 0, 300, 'rgba(255,200,100,1)', 0.2 * nf); pop();
    for (let r = 0; r < 3; r++) { rect(120, 520 + r * 120, 260, 12, { wash: '#8a6a3a', washA: 1, w: 2, col: '#2a1a08' }); for (let i = 0; i < 6; i++) { const bx = 130 + i * 40; rect(bx, 440 + r * 120 + (i % 2) * 6, 34, 76 - (i % 2) * 6, { wash: [DC.foil, '#7a2a2a', '#2a5a4a', '#e8dcc0'][(i + r) % 4], washA: 1, w: 1.6, col: '#2a1a0a' }); pencil([[bx + 6, 460 + r * 120], [bx + 28, 460 + r * 120]], { w: 2, col: '#fff4c0', a: 0.5, pass2: false }); } }
    for (const [tx, ty, who] of [[-120, 760, 0], [260, 780, 1]]) { push(tx, ty, 1); rect(-70, -10, 140, 14, { wash: '#6a4a2a', washA: 1, w: 2 }); pencil([[0, 4], [0, 150]], { w: 10, col: '#2a1a10', pass2: false });
      human(-20, -10, 1.0, t, { body: who ? '#5a3a6a' : '#3a5a7a', legs: '#2a2a30', hair: who ? '#1a1a1a' : '#6a3a1a', face: Math.sin(t * 2 + who) > 0 ? 'smile' : 'calm', armL: 'hold', armR: 'up', seed: 35050 + who, prop: 'phone' }); pop(); }
  }
  function counter(t) {                                                   // мраморная стойка с витриной, стеклянный колпак, золотые коробки пирамидой, бариста-шоколатье
    push(520, 1330, 1);
    const cs = rect(-640, -300, 1280, 330, { wash: '#e8e0d4', washA: 1, w: 3, col: '#5a4a3a', key: 35060 }); shadeG(cs.path, 0, -300, 0, 30, '#8a7a68', 0.4);
    for (let i = 0; i < 7; i++) pencil(spline([[-600 + i * 190, -290], [-560 + i * 190, -150], [-620 + i * 190, 20]], false, 8), { w: 1.6, col: '#9a8a7a', a: 0.4, pass2: false });
    rect(-640, -322, 1280, 26, { wash: '#f4efe6', washA: 1, w: 2.4, col: '#5a4a3a' });
    for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) { rect(-520 + i * 96 + r * 48, -420 - r * 62, 86, 56, { wash: DC.foil, washA: 1, w: 2, col: DC.foilD, key: 35070 + r * 5 + i }); pencil([[-512 + i * 96 + r * 48, -400 - r * 62], [-442 + i * 96 + r * 48, -400 - r * 62]], { w: 3, col: '#fff4c0', a: 0.55, pass2: false }); }
    push(300, -322, 1); const gl = rect(-110, -150, 220, 150, { wash: '#cfe8f4', washA: 0.18, w: 3, col: '#8ab0c8' }); for (let i = 0; i < 3; i++) barPiece(-50 + i * 20, -40 - i * 8, 0.28, 0, { key: 35080 + i }); pencil([[-90, -140], [-40, -40]], { w: 6, col: '#ffffff', a: 0.3, pass2: false }); pop();
    human(-380, -330, 1.15, t, { body: '#f4f0e6', legs: '#2a2a30', hair: '#2a1a10', face: t > EV.hk_bite ? 'grin' : 'smile', armL: 'swing', armR: 'hold', seed: 35090, hat: 'cap', hatCol: '#f4f0e6' });
    pop();
  }
  function front(t) {                                                     // передний план: край столика с чашкой и золотой коробкой, цветок в вазе, пар
    push(-50, 1740, 1.3); rect(-220, -20, 440, 30, { wash: '#8a6a4a', washA: 1, w: 3, col: '#1a0a04' }); pencil([[0, 10], [0, 300]], { w: 14, col: '#2a1a10', pass2: false });
    rect(-150, -80, 90, 60, { wash: DC.foil, washA: 1, w: 2.4, col: DC.foilD }); pencil([[-140, -64], [-70, -64]], { w: 3, col: '#fff4c0', a: 0.6, pass2: false });
    rect(40, -110, 80, 90, { wash: '#f4f0e8', washA: 1, w: 2, col: '#5a4a3a' }); ell(80, -110, 40, 10, { wash: '#4a2a1a', washA: 1, w: 1.6 });
    for (let k = 0; k < 3; k++) { const q = (t * 0.7 + k / 3) % 1; pencil(spline([[70 + k * 10, -120 - q * 80], [80 + Math.sin(t * 2 + k) * 14, -150 - q * 80], [70 + k * 10, -180 - q * 80]], false, 6), { w: 3, col: '#ffffff', a: 0.4 * (1 - q), pass2: false }); } pop();
    push(1280, 1900, 1.5); rect(-30, -260, 20, 260, { wash: '#3a2a1a', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) ell(-20 + Math.sin(i * 2) * 50, -260 - i * 30, 30, 14, { wash: '#4a8a4a', washA: 1, w: 1.6, col: '#1a3a1a' }); pop();
  }
  function xray(t) {                                                      // рентген-панель: разрез плитки открывается слоями на «четыре слоя»; крест на силуэте Дубая на «Дубая!»
    const k = clamp((t - EV.hk_out - 0.2) / 0.7), a = sm(clamp((t - EV.hk_out - 0.1) / 0.3)) * (1 - sm(clamp((t - EV.hk_bite) / 0.4)));
    if (a <= 0) return; push(480, 1090, 0.9); ctx.globalAlpha = a;
    rect(-210, -190, 420, 380, { wash: '#14100c', washA: 0.86, w: 4, col: DC.foil, key: 35100 }); barCut(0, 10, 300, 260, t, { reveal: k, key: 35101 }); txt('РАЗРЕЗ', -190, -160, 28, { font: 'Osw', col: DC.foil, align: 'left' });
    for (let i = 0; i < 4; i++) { push(-175, -80 + i * 62, 1); ell(0, 0, 18, 18, { wash: ['#8a4a26', '#f0be4c', '#e4c68e', '#9ac048'][i], washA: 1, w: 2, col: '#000000' }); txt(String(i + 1), 0, 8, 22, { font: 'Osw', col: '#ffffff', align: 'center' }); pop(); }
    if (t > EV.hk_dub - 0.3) { const pk = popK(t, EV.hk_dub - 0.3, 0.3); push(120, 120, pk); for (const [bx, bh] of [[-40, 40], [-24, 70], [-8, 30], [8, 56], [24, 36]]) rect(bx - 6, 30 - bh, 12, bh, { wash: '#d8c8a0', washA: 1, w: 1.6, col: '#3a2a1a' }); pencil([[-24, 30 - 70], [-24, -50]], { w: 2, col: '#3a2a1a', pass2: false });
      pencil([[-60, -40], [60, 70]], { w: 12, col: '#e02a2a', pass2: false }); pencil([[60, -40], [-60, 70]], { w: 12, col: '#e02a2a', pass2: false }); pop(); }
    ctx.globalAlpha = 1; hudBox('rentgen', 130, 880, 610, 1260); pop();
  }
  function macro(t) {                                                     // ВАУ: излом плитки во весь кадр → нырок в трещину (слои 1–4 в щели) → отъезд к Тому
    const fo = sm(clamp((t - EV.hk_out) / 0.4)); if (fo >= 1) return; const a = 1 - fo;
    const q = t - EV.hk_snap, pre = t < EV.hk_snap, snapK = sm(clamp(q / 0.22)), gap = 3 + 26 * snapK + 9 * sm(clamp((t - 1.0) / 1.6));
    const dive = sm(clamp((t - 0.5) / 2.5));                                                     // нырок в щель: масштаб растёт, камера «падает» в трещину
    const punch = Math.exp(-Math.max(0, q) * 7) * (q > 0 ? 1 : 0);                                // удар: масштаб подпрыгивает на изломе
    const back = sm(clamp((t - EV.hk_out) / 0.4));                                              // отъезд (масштаб вниз под fade)
    const sc = (6.3 + 0.9 * dive + 0.7 * punch) * (1 - 0.3 * back), CY = 1040;
    const shx = pre ? Math.sin(t * 90) * 4 * (t / EV.hk_snap) : Math.sin(t * 70) * 10 * punch;
    const shy = pre ? Math.cos(t * 83) * 3 * (t / EV.hk_snap) : Math.cos(t * 61) * 8 * punch;
    const hs = [0.2, 0.3, 0.14, 0.26, 0.1], H = 128, BW = 56;
    scr(() => { ctx.globalAlpha = a; const g = ctx.createRadialGradient(540, 960, 80, 540, 960, 1300); g.addColorStop(0, '#6a4426'); g.addColorStop(0.5, '#2a160a'); g.addColorStop(1, '#0a0503'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 1300, 2200);
      // щель между половинами — тёмная и глубокая, золото по краям
      const gw = gap * sc * 0.95; ctx.fillStyle = 'rgba(8,3,1,' + (0.92 * snapK) + ')'; ctx.fillRect(540 + shx - gw / 2, CY + shy - H * sc / 2, gw, H * sc);
      // лучи скорости из точки излома (штрихи, не заливка)
      if (q > 0 && q < 0.9) for (let i = 0; i < 22; i++) { const r = rng(35200 + i), ang = r() * 6.283, d0 = 120 + r() * 160 + q * 900, d1 = d0 + 80 + r() * 160; pencil([[540 + Math.cos(ang) * d0, 960 + Math.sin(ang) * d0 * 1.3], [540 + Math.cos(ang) * d1, 960 + Math.sin(ang) * d1 * 1.3]], { w: 3 + r() * 3, col: '#ffe8b0', a: 0.7 * (1 - q / 0.9), pass2: false }); }
      push(540 + shx, CY + shy, sc); barSnap(0, 0, BW, H, gap, 35120); glow(0, 0, 120, 'rgba(255,214,130,1)', 0.1 + 0.16 * punch); pop();
      // подсветка слоёв по очереди + цифры 1–4 в щели
      let yy = -H / 2; for (let L = 0; L < 4; L++) { const hh = H * hs[L], yc = yy + hh / 2, t0 = EV['hk_n' + (L + 1)]; yy += hh; const pk = popK(t, t0, 0.3); if (pk <= 0) continue;
        const pulse = Math.max(0, 1 - (t - t0) / 0.5), cy = CY + shy + yc * sc; ctx.globalAlpha = a * 0.34 * pulse; ctx.fillStyle = '#ffe9a8'; ctx.fillRect(540 + shx - (BW + gap / 2) * sc, cy - hh * sc / 2, (2 * BW + gap) * sc, hh * sc); ctx.globalAlpha = a;
        push(540 + shx, cy, pk); ell(0, 0, 46, 46, { wash: ['#8a4a26', '#f0be4c', '#e4c68e', '#9ac048'][L], washA: 1, w: 4, col: '#1a0a04' }); txt(String(L + 1), 0, 22, 62, { font: 'Osw', col: L === 1 || L === 2 ? '#2a1204' : '#ffffff', align: 'center' }); pop(); }
      // крошки: взрыв из излома и падение
      for (let i = 0; i < 44; i++) { const r = rng(35130 + i), tt = clamp(q / 1.4), ang = r() * 6.28, d = tt * (140 + r() * 520); if (q <= 0) break;
        push(540 + Math.cos(ang) * d * 1.3, CY + Math.sin(ang) * d + tt * tt * 360, 1, r() * 6 + q * 3); rect(-6 - r() * 5, -4, 12 + r() * 10, 8, { wash: [DC.milk, DC.kat, DC.pist][i % 3], washA: (1 - tt) * a, line: false }); pop(); }
      ctx.globalAlpha = 1; });
  }
  WORLD.hook = (t, u, cat) => {
    lay(18, () => { sky(t); });
    lay(4, () => { cafe(t); });
    lay(2, () => { counter(t); });
    lay(1, () => { rect(-800, 1480, 2700, 700, { wash: '#3a2a22', washA: 1, w: 2, col: '#0a0404', key: 35150 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) if ((r + c) % 2) rect(-800 + c * 230, 1480 + r * 140, 230, 140, { wash: '#f0e6d4', washA: 0.2, line: false });
      lightPool(560, 1500, 560, 120, 'rgba(255,200,130,1)', 0.35); cat(); castShadow(800, 1650, 260, 110, 0.5, 0.26); xray(t); });
    lay(0.65, () => { front(t); motes(14, [0, 300, 1100, 1300], '#ffe8c0', t, 35160, { sp: 2, sz: 3, a: 0.28, wob: 8 }); moodDark(560, 1000, 560, 1500, '#060410', 0.4); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'hoodDub', light: { side: -1, rim: '#ffb050' }, grade: ['#ffb868', 0.05],
    act: () => [[0, 'shock'], [EV.hk_out, 'proud'], [EV.hk_none, 'sideeye'], [EV.hk_dub, 'shock'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const bite = t > EV.hk_bite && t < EV.hk_bite + 0.7, brk = t > EV.hk_out && t < EV.hk_none;
      return Object.assign(b, { x: 800, y: 1640, s: 1.16, flip: true, look: [-0.3, 0.1], hand: bite ? [70, -340] : [150, -250 + (brk ? Math.sin(t * 20) * 10 : 0)], handF: [-110, -240], prop: 'halfBarP', squint: bite, tailUp: t > EV.hk_dub }); },
    afterCat: (t, u, P) => { const bx = P.x + 110 * P.s, by = P.y - 250 * P.s; push(bx, by, P.s * 1.1); barPiece(0, 0, 0.5, 0.2, { key: 35170, cut: 1 }); pop();
      if (t > EV.hk_bite && t < EV.hk_bite + 1) { const q = t - EV.hk_bite; for (let i = 0; i < 8; i++) { const r = rng(35180 + i); push(P.x - (70 + r() * 80) * P.s, P.y - (340 - q * 300 * r() - 400 * q * q) * P.s, P.s, q * 6 + i); rect(-6, -2, 12, 5, { wash: [DC.milk, DC.kat, DC.pist][i % 3], washA: 1 - clamp(q - 0.5), line: false }); pop(); } } },
    cam: () => [[0, 930, 1340, 0.5], [EV.hk_out, 930, 1340, 0.5], [EV.hk_out + 0.8, 820, 1230, 0.4], [EV.hk_dub, 630, 1100, 0.27], [EV.hk_bite, 670, 1140, 0.3], [S1.hook, 690, 1160, 0.32]]
  };
})();
