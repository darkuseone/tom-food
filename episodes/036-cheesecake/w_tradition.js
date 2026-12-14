/* 036 — `tradition`: «Первый японский рецепт — 1873 год: сыр с рисом. Дрожать там было нечему.»
   Слой 1873 (сыр + рис): Том (кимоно Мэйдзи, фартук) на кухне японского дома: открытая седзи с лунным видом на гору Фудзи и вишню, бумажные фонари, соломенные мешки риса (тавара), глиняные кувшины на полке,
   печь-камадо с котлом и паром, бабушка на татами пьёт чай. «Первый японский» — над окном загорается плашка эпохи; «сыр» — на столе в деревянной кадке оказывается бледный брусок сыра; «рисом» — из мешка в кадку
   сыплется рис, Том мешает лопаткой-сямодзи в густую белую массу; «Дрожать» — Том берёт палочки и тычет в комок, «нечему» — комок не шелохнулся: «тук», капля пота, плечи вниз.
   Главный свет — камадо (тёплый), второй — луна в окне (синий). Переход В сцену: «сёдзи» — кадр раздвигается створками (две половины предыдущей сцены разъезжаются по бокам). */
(() => {
  EV.tr_first = wtw('s1', 'Первый');
  EV.tr_year = wtw('s1', '1873');
  EV.tr_cheese = wtw('s1', 'сыр');
  EV.tr_rice = wtw('s1', 'рисом.');
  EV.tr_tremble = wtw('s1', 'Дрожать');
  EV.tr_none = wtw('s1', 'нечему.');
  SHAKES.push([EV.tr_none + 0.05, 0.12, 4]);
  KEYW.push('рисом.', 'нечему.');
  const mixK = t => clamp((t - EV.tr_rice) / 0.4) * (1 - clamp((t - EV.tr_tremble + 0.15) / 0.3));
  const pokeK = t => clamp((t - EV.tr_tremble - 0.2) / 0.5);

  function view(t) {                                                      // дальний план: ночное небо, луна, гора Фудзи со снежной шапкой, ветка сакуры, дымка
    vgrad(-700, 1600, ['#101a3a', '#34406a', '#c08a8a']);
    for (let i = 0; i < 46; i++) { const q = rng(36301 + i); ell(-300 + q() * 1700, -500 + q() * 800, 1.6, 1.6, { wash: '#fff4d0', washA: 0.4 + 0.5 * Math.sin(t * 2 + i), line: false }); }
    push(250, -120, 1); ell(0, 0, 78, 78, { wash: '#fff4d8', washA: 1, line: false }); glow(0, 0, 260, 'rgba(255,240,200,1)', 0.3); pop();
    const fj = poly([[-200, 900], [380, 900], [560, 420], [600, 330], [640, 300], [680, 330], [740, 420], [980, 900], [1500, 900]], { wash: '#4a5a8a', washA: 1, w: 2.8, col: '#1a2040', key: 36310 });
    shadeG(fj.path, 640, 300, 640, 900, '#1a2040', 0.55); poly([[560, 420], [600, 330], [640, 300], [680, 330], [740, 420], [700, 400], [660, 440], [620, 400]], { wash: '#f4f4fa', washA: 1, w: 2, col: '#2a3050', key: 36311 });
    haze('#c8a0a8', 0.12);
    push(960, 60, 1, -0.2); for (let i = 0; i < 6; i++) pencil(spline([[0, 0], [-60 - i * 20, 40 + i * 12], [-130 - i * 30, 70 + i * 26]], false, 8), { w: 8 - i, col: '#3a2418', pass2: false }); for (let i = 0; i < 22; i++) { const q = rng(36320 + i); ell(-30 - q() * 300, 20 + q() * 170, 11, 8, { wash: ['#f8c8d8', '#ffe0ea', '#f0a0b8'][i % 3], washA: 0.95, line: false }); } pop();
  }
  function house(t) {                                                     // средний план: деревянные колонны и перемычки, седзи (бумажные панели с решёткой), нурэн, полка с кувшинами, фонари
    rect(-300, 360, 1800, 1100, { wash: '#c8a470', washA: 1, w: 3, col: '#3a2410', key: 36330 });
    for (let c = 0; c < 4; c++) { const x = -60 + c * 400; rect(x, 360, 28, 1100, { wash: '#5a3a1e', washA: 1, w: 2.6, col: '#1a0a04', key: 36340 + c }); }
    rect(-300, 360, 1800, 40, { wash: '#4a2e18', washA: 1, w: 3, col: '#1a0a04' }); rect(-300, 980, 1800, 28, { wash: '#4a2e18', washA: 1, w: 3, col: '#1a0a04' });
    for (const [px, pw] of [[400, 360], [60, 320]]) { const pn = rect(px, 400, pw, 580, { wash: '#f8ecd0', washA: 0.96, w: 2.6, col: '#3a2410', key: 36350 + px }); shadeG(pn.path, px, 400, px + pw, 980, '#b8884a', 0.3);
      for (let i = 1; i < 4; i++) pencil([[px + i * pw / 4, 400], [px + i * pw / 4, 980]], { w: 3, col: '#3a2410', pass2: false }); for (let j = 1; j < 6; j++) pencil([[px, 400 + j * 97], [px + pw, 400 + j * 97]], { w: 3, col: '#3a2410', pass2: false }); }
    push(820, 540, 1); const op = rect(0, -140, 380, 440, { wash: '#101a3a', washA: 1, w: 5, col: '#2a1608', key: 36360 }); ctx.save(); ctx.beginPath(); ctx.rect(0, -140, 380, 440); ctx.clip(); ctx.translate(-780, -400); view(t); ctx.restore(); pop();
    rect(1000, 520, 420, 16, { wash: '#7a5028', washA: 1, w: 2.4, col: '#2a1408' }); for (let i = 0; i < 5; i++) { push(1040 + i * 76, 520, 1); const jar = blob([[-22, 0], [-30, -50], [-16, -90], [16, -90], [30, -50], [22, 0]], { wash: ['#5a6a8a', '#8a5a3a', '#e0d8c0'][i % 3], washA: 1, w: 2.4, col: '#1a1008', key: 36370 + i }); shadeG(jar.path, 30, -60, -22, 0, '#1a1008', 0.45); ell(0, -90, 16, 5, { wash: '#2a1a0a', washA: 1, w: 1.4 }); pop(); }
    for (const lx of [220, 960]) { const sw = Math.sin(t * 1.4 + lx) * 0.05; push(lx, 400, 1, sw); pencil([[0, 0], [0, 80]], { w: 2.4, col: '#2a1a0a', pass2: false }); const la = blob([[-46, 80], [-56, 160], [-36, 230], [36, 230], [56, 160], [46, 80]], { wash: '#f2d8a0', washA: 1, w: 2.6, col: '#5a2a0a', key: 36380 + lx }); for (let i = 0; i < 4; i++) pencil([[-42 + i * 3, 110 + i * 30], [42 - i * 3, 110 + i * 30]], { w: 1.6, col: '#8a4a1a', a: 0.7, pass2: false }); glow(0, 160, 160, 'rgba(255,190,100,1)', 0.35); pop(); }
    push(430, 405, 1); for (const cx of [-80, 0, 80]) { poly([[cx - 36, 0], [cx + 36, 0], [cx + 30, 220], [cx - 30, 220]], { wash: '#2a3a6a', washA: 0.95, w: 2.2, col: '#0a1030', key: 36390 + cx }); pencil([[cx, 20], [cx, 200]], { w: 1.4, col: '#f0e8d0', a: 0.4, pass2: false }); } pop();
  }
  function stove(t) {                                                     // камадо: глиняная печь с котлом и паром, огонь, дрова
    push(1130, 1380, 1); const kb = blob([[-170, 200], [-180, 0], [-110, -150], [110, -150], [180, 0], [170, 200]], { wash: '#a88a60', washA: 1, w: 3.4, col: '#3a2410', key: 36400 }); shadeG(kb.path, 170, -100, -170, 200, '#3a2410', 0.5); hatch(kb.path, kb.bb, { gap: 14, a: 0.1, col: '#3a2410', ang: 0.5, key: 36401, w: 1 });
    ell(0, 40, 90, 70, { wash: '#1a0a04', washA: 1, w: 3, col: '#3a2a10' }); for (let i = 0; i < 4; i++) { const fx = -52 + i * 34, fl = 0.8 + 0.2 * Math.sin(t * 13 + i * 2); poly([[fx - 16, 100], [fx, 100 - 96 * fl], [fx + 16, 100]], { wash: '#ff8a20', washA: 1, line: false }); poly([[fx - 8, 100], [fx, 100 - 52 * fl], [fx + 8, 100]], { wash: '#ffe070', washA: 1, line: false }); }
    const pot = blob([[-110, -150], [-130, -230], [-80, -290], [80, -290], [130, -230], [110, -150]], { wash: '#2a2a30', washA: 1, w: 3.2, col: '#0a0a10', key: 36402 }); shadeG(pot.path, -130, -230, 130, -230, '#6a6a74', 0.4); ell(0, -290, 80, 14, { wash: '#f4f0e0', washA: 1, w: 2 });
    for (let i = 0; i < 4; i++) { const q = (t * 0.55 + i / 4) % 1; ell(-30 + i * 20 + Math.sin(q * 6 + i) * 12, -300 - q * 220, 22 + q * 34, 14 + q * 22, { wash: '#ffffff', washA: 0.34 * (1 - q), line: false }); }
    glow(0, 40, 280, 'rgba(255,140,40,1)', 0.38); pop();
  }
  function tub(t) {                                                       // главный план: деревянная кадка, брусок сыра, рис, лопатка; мешок риса; комок и «тук»
    push(520, 1540, 1.12); ell(0, 14, 250, 30, { wash: '#000000', washA: 0.28, line: false });
    const tb = poly([[-190, -110], [190, -110], [170, 10], [-170, 10]], { wash: '#a8743a', washA: 1, w: 3.2, col: '#2a1408', key: 36420 }); shadeG(tb.path, -190, 0, 190, 0, '#3a2008', 0.5); for (let i = 1; i < 6; i++) pencil([[-190 + i * 63, -110], [-176 + i * 58, 10]], { w: 1.8, col: '#3a2008', a: 0.7, pass2: false }); for (const hy of [-70, -10]) pencil([[-184, hy], [184, hy]], { w: 5, col: '#2a2a30', pass2: false });
    ell(0, -110, 190, 34, { wash: '#7a5028', washA: 1, w: 3, col: '#2a1408' });
    const ck = clamp((t - EV.tr_cheese) / 0.3), rk = clamp((t - EV.tr_rice) / 0.4), mk = clamp(mixK(t));
    if (ck > 0 && rk < 0.6) { push(-60, -110 - (1 - sm(ck)) * 160, 1); poly([[-60, -26], [60, -26], [74, 0], [-46, 0]], { wash: '#f4ecc0', washA: 1, w: 2.4, col: '#7a6a30', key: 36430 }); poly([[-60, -26], [60, -26], [48, -44], [-70, -44]], { wash: '#fffadc', washA: 1, w: 2.2, col: '#7a6a30', key: 36431 }); for (let i = 0; i < 5; i++) ell(-36 + i * 22, -14, 4, 3, { wash: '#d8cc88', washA: 0.8, line: false }); pop(); }
    if (rk > 0) { const lump = blob([[-140, -108], [-110, -150], [-40, -168], [50, -166], [120, -146], [150, -108], [100, -92], [-90, -92]], { wash: rk < 1 ? CK.rice : '#f2eede', washA: 1, w: 2.6, col: CK.riceD, key: 36440 }); shadeG(lump.path, 0, -168, 0, -92, CK.riceD, 0.4);
      for (let i = 0; i < 40; i++) { const q = rng(36450 + i); pencil([[-120 + q() * 240, -150 + q() * 50], [-116 + q() * 240, -146 + q() * 50]], { w: 3.2, col: '#ffffff', a: 0.85, pass2: false }); } }
    pop();
    push(180, 1580, 1.1); const sk = blob([[-80, 0], [-100, -80], [-70, -160], [70, -160], [100, -80], [80, 0]], { wash: '#c8a860', washA: 1, w: 3, col: '#4a3010', key: 36470 }); shadeG(sk.path, 100, -80, -80, 0, '#4a3010', 0.45); for (let i = 0; i < 9; i++) pencil([[-70 + i * 17, -150], [-76 + i * 19, -4]], { w: 2, col: '#6a4a18', a: 0.7, pass2: false }); pencil([[-60, -100], [60, -100]], { w: 6, col: '#8a5a20', pass2: false }); txt('米', 0, -60, 56, { font: 'Osw', col: '#5a3a10', align: 'center' });
    if (rk > 0 && rk < 1) for (let i = 0; i < 18; i++) { const q = rng(36480 + i), f = (rk * 1.4 - q() * 0.4); if (f <= 0 || f >= 1) continue; ell(80 + f * 270 + q() * 30, -140 + f * f * 260 + q() * 30, 4, 2.6, { wash: '#ffffff', washA: 1 - f, line: false }); } pop();
    if (t > EV.tr_none) { const q = t - EV.tr_none, pk = popK(t, EV.tr_none, 0.3); push(450, 1290, pk); txt('тук', 0, 0, 62, { font: 'Hand', col: '#fff4e0', align: 'center', a: 1 - clamp(q - 0.7) }); pop(); }
  }
  function granny(t) {                                                    // бабушка на татами пьёт чай, рядом чайник
    push(250, 1330, 1); rect(-210, 150, 420, 24, { wash: '#8a6a3a', washA: 1, w: 2.4, col: '#2a1a08', key: 36500 });
    for (let i = 0; i < 10; i++) pencil([[-200 + i * 42, 150], [-206 + i * 42, 174]], { w: 1.6, col: '#4a3010', a: 0.6, pass2: false });
    human(-60, 150, 0.9, t, { body: '#7a3a5a', legs: '#4a2a3a', hair: '#cfcfd8', face: t > EV.tr_none ? 'shock' : 'smile', armL: 'hold', armR: 'down', seed: 36510, long: true }); ell(40, 100, 20, 14, { wash: '#fff8ec', washA: 1, w: 1.6, col: '#4a3a2a' });
    const kt = blob([[100, 140], [90, 90], [120, 66], [160, 70], [176, 100], [166, 140]], { wash: '#3a3a4a', washA: 1, w: 2.4, col: '#0a0a14', key: 36520 }); shadeG(kt.path, 176, 70, 90, 140, '#0a0a14', 0.4);
    for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; ell(138 + Math.sin(q * 6 + i) * 8, 60 - q * 70, 8 + q * 10, 6 + q * 8, { wash: '#ffffff', washA: 0.4 * (1 - q), line: false }); } pop();
  }
  function front(t) {                                                     // передний план: бамбук, фонарь-торо, шорох рисовых зёрен и огоньки
    for (const bx of [-30, 1120]) { push(bx, 1920, 1.2); for (let i = 0; i < 3; i++) { rect(-14 + i * 22, -700, 14, 700, { wash: '#2a4a2a', washA: 0.95, w: 2.2, col: '#0a1a0a', key: 36540 + i }); for (let j = 0; j < 5; j++) pencil([[-14 + i * 22, -600 + j * 130], [0 + i * 22, -600 + j * 130]], { w: 3, col: '#0a1a0a', pass2: false }); } pop(); }
    push(900, 1930, 1.3); rect(-70, -40, 140, 40, { wash: '#8a8a94', washA: 1, w: 2.4, col: '#2a2a34', key: 36550 }); rect(-14, -120, 28, 80, { wash: '#8a8a94', washA: 1, w: 2.4, col: '#2a2a34' }); rect(-46, -176, 92, 56, { wash: '#6a6a74', washA: 1, w: 2.4, col: '#2a2a34' }); rect(-30, -164, 60, 32, { wash: '#ffd890', washA: 0.95, line: false }); glow(0, -148, 90, 'rgba(255,190,100,1)', 0.35); poly([[-62, -176], [62, -176], [0, -214]], { wash: '#5a5a64', washA: 1, w: 2.4, col: '#2a2a34' }); pop();
    for (let i = 0; i < 10; i++) { const q = (t * 0.22 + i / 10) % 1; ell(60 + ((i * 197) % 1000), 260 + q * 1300, 2.6, 2.6, { wash: '#ffe0a0', washA: 0.5, line: false }); }
  }
  WORLD.tradition = (t, u, cat) => {
    lay(18, () => { view(t); });
    lay(4, () => { house(t); stove(t); });
    lay(1.5, () => { rect(-300, 1540, 1900, 700, { wash: '#a8844e', washA: 1, w: 3, col: '#1a0a04', key: 36560 }); for (let i = 0; i < 9; i++) pencil([[-300 + i * 220, 1540], [-340 + i * 230, 2200]], { w: 2, col: '#4a2a10', a: 0.4, pass2: false }); lightPool(560, 1560, 560, 110, 'rgba(255,170,70,1)', 0.32); granny(t); tub(t); });
    lay(1, () => { cat(); castShadow(790, 1670, 250, 110, 0.45, 0.24); });
    lay(0.65, () => { front(t); motes(14, [0, 200, 1100, 1500], '#ffe0a0', t, 36570, { sp: 2, sz: 3, a: 0.3, wob: 8 }); moodDark(560, 1000, 560, 1500, '#08040a', 0.42); });
  };
  DIR.tradition = {
    outfit: 'kimA', light: { side: -1, rim: '#ffa850' }, grade: ['#ffa860', 0.06],
    act: () => [[S0.tradition, 'talk'], [EV.tr_cheese, 'smug'], [EV.tr_rice, 'grin'], [EV.tr_tremble, 'suspicious'], [EV.tr_none, 'sideeye']],
    pose: (t, u, b) => { const mx = mixK(t), pk = pokeK(t), sw = Math.sin(t * 9) * 24 * mx;
      return Object.assign(b, { x: 790, y: 1670, s: 1.16, flip: true, look: [-0.5, 0.5], hand: pk > 0 ? [185 + 12 * Math.sin(pk * 3.14), -230 - 30 * (1 - pk)] : [165 + sw * 0.6, -250 + Math.abs(sw) * 0.8], handF: [-100, -230], tailUp: t > EV.tr_none }); },
    afterCat: (t, u, P) => { const mx = mixK(t), pk = pokeK(t), hx = P.x - (pk > 0 ? 185 : 165 + Math.sin(t * 9) * 14 * mx) * P.s, hy = P.y + (pk > 0 ? -250 : -240) * P.s;
      if (pk > 0) { push(hx, hy, P.s, 1.9 - pk * 0.3); pencil([[-8, -80], [-8, 70]], { w: 4, col: '#5a3a18', pass2: false }); pencil([[8, -80], [8, 70]], { w: 4, col: '#7a5a2a', pass2: false }); pop(); }
      else if (t > EV.tr_cheese) { push(hx, hy, P.s, 1.2 + Math.sin(t * 9) * 0.25); pencil([[0, 0], [0, 140]], { w: 9, col: '#7a4a1e', pass2: false }); poly([[-18, 140], [18, 140], [22, 200], [-22, 200]], { wash: '#d8a860', washA: 1, w: 2.2, col: '#3a2008', key: 36580 }); pop(); }
      if (t > EV.tr_none) { const q = t - EV.tr_none; ell(P.x + 30 * P.s, P.y - 380 * P.s + q * 60, 7, 11, { wash: '#9ad0f0', washA: 0.95 - clamp(q - 0.6), w: 1.2, col: '#2a5a7a' }); } },
    hud: t => infoPlate(t, EV.tr_year - 0.1, S1.tradition - 0.05, { kind: 'num', title: 'ПЕРВЫЙ РЕЦЕПТ', big: 'СЫР + РИС', sub: 'Япония, 1873 год', y: 560 }),
    cam: () => [[S0.tradition, 640, 1130, 0.25], [EV.tr_rice, 590, 1170, 0.27], [EV.tr_none - 0.3, 610, 1140, 0.29], [S1.tradition, 620, 1130, 0.3]]
  };
  // переход «сёдзи»: кадр предыдущей сцены раздвигается двумя створками, за ними — новая сцена
  TRANS_IN.tradition = { a: 0.15, b: 0.55, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), off = e * 600; drawBuf(B, 1.05 - e * 0.05, 540, 960);
    scr(() => { for (const sd of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.rect(sd < 0 ? -100 - off : 540 + off, -100, 640, 2200); ctx.clip(); drawBuf(A, 1, 540 + sd * off, 960); ctx.restore();
      const fx = sd < 0 ? 540 - off - 26 : 540 + off; ctx.fillStyle = '#4a2e18'; ctx.fillRect(fx, -100, 26, 2200); ctx.strokeStyle = '#1a0a04'; ctx.lineWidth = 4; ctx.strokeRect(fx, -100, 26, 2200);
      for (let i = 0; i < 12; i++) { const bx = fx + (sd < 0 ? -34 : 26); ctx.fillStyle = 'rgba(244,236,208,0.92)'; ctx.fillRect(bx, 80 + i * 170, 34, 150); ctx.strokeStyle = '#4a2e18'; ctx.lineWidth = 3; ctx.strokeRect(bx, 80 + i * 170, 34, 150); } } });
  } };
})();
