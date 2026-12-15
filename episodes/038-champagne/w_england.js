/* 038 — `england` (★ развязка): «Так кто вставил пузыри? Учёный Меррет записал рецепт: добавь сахар — и заиграет! /
   А не лопались бутылки из угольного стекла. Это англичане — за шесть лет до монаха!»
   Лондон, 1662, Королевское общество: зал с деревянными панелями, на скамьях джентльмены в париках, свечи; доктор Меррет за кафедрой читает доклад.
   Справа арочное окно — через улицу конус стеклодувни: угольная печь пылает (главный свет — оранжевый от печи + свечи), стеклодув выдувает бутылку.
   s7: «Так кто» — Том-учёный хитро щурится; «рецепт» — Меррет поднимает лист; «добавь сахар» — Том бросает кусок сахара в бутылку; «заиграет!» — фонтан пены.
   s8: на столе две бутылки: тонкая французская (на «лопались» — трещины, лопается) и толстая английская (Том стучит — цела); «угольного» — печь вспыхивает;
   ★ «англичане» — на английскую бутылку падает золотая печать «1662», брызги-звёзды; «шесть лет» — плашка «6 ЛЕТ: 1662 → 1668».
   Переход В сцену: раскалённый стеклянный пузырь на трубке стеклодува раздувается на весь кадр и лопается. */
(() => {
  EV.en_who = wtw('s7', 'кто');
  EV.en_merret = wtw('s7', 'Меррет');
  EV.en_recipe = wtw('s7', 'рецепт:');
  EV.en_sugar = wtw('s7', 'сахар');
  EV.en_fizz = wtw('s7', 'заиграет!');
  EV.en_burst = wtw('s8', 'лопались');
  EV.en_coal = wtw('s8', 'угольного');
  EV.en_star = wtw('s8', 'англичане');
  EV.en_six = wtw('s8', 'шесть');
  EV.en_monk = wtw('s8', 'монаха!');
  SHAKES.push([EV.en_burst + 0.15, 0.12, 5], [EV.en_star + 0.05, 0.2, 9]);
  KEYW.push('заиграет!', 'стекла.', 'англичане');
  const fizzK = t => clamp((t - EV.en_fizz + 0.05) / 1.2), coalK = t => sm(clamp((t - EV.en_coal + 0.1) / 0.4)) * (1 - 0.5 * sm(clamp((t - EV.en_coal - 1.2) / 0.8))), crackK = t => clamp((t - EV.en_burst + 0.05) / 0.5);

  function hall(t) {                                                      // дальний план: панели, окно на стеклодувню, люстра-свечи
    const wl = rect(-700, 150, 2600, 1500, { wash: '#5a3a24', washA: 1, line: false, key: 39700 }); shadeG(wl.path, 0, 150, 0, 1500, '#1e1008', 0.5);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 12; c++) { const px = -640 + c * 220, py = 260 + r * 400; const pn = rect(px, py, 190, 360, { wash: '#6a4428', washA: 1, w: 2.4, col: '#1e1008', key: 39701 + r * 20 + c }); shadeG(pn.path, px, py, px + 190, py + 360, '#2a1408', 0.4); rect(px + 16, py + 16, 158, 328, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#8a5a34', a: 0.6 }); }
    push(880, 640, 1); const ck = coalK(t); const wn = blob(spline([[-230, 330], [-230, -130], [0, -330], [230, -130], [230, 330]], false, 14), { wash: lerpC('#2a2030', '#4a2a20', ck), washA: 1, w: 14, col: '#1a0e06', key: 39760 });   // окно на стеклодувню
    ctx.save(); ctx.clip(wn.path); vgrad(300, 980, ['#1a1a2a', '#3a2a3a', '#2a1a1a']);
    const cn = poly([[-150, 330], [-80, -180], [80, -180], [150, 330]], { wash: '#5a3a30', washA: 1, w: 3, col: '#1a0a06', key: 39761 }); shadeG(cn.path, -150, 0, 150, 0, '#1a0a06', 0.5); rect(-30, -290, 60, 110, { wash: '#3a2a24', washA: 1, w: 2, col: '#0a0604' });   // конус стеклодувни
    for (let i = 0; i < 5; i++) { const ph = (t * 0.4 + i * 0.2) % 1; ell(Math.sin(i * 2 + t) * 30, -300 - ph * 200, 30 + ph * 50, 24 + ph * 40, { wash: '#4a4048', washA: 0.5 * (1 - ph), line: false }); }   // дым угля
    const fy = 200; ell(0, fy, 70 + ck * 20, 54 + ck * 16, { wash: lerpC('#ff8a2a', '#ffe070', ck), washA: 1, w: 3, col: '#5a1a04' }); glow(0, fy, 160 + ck * 120, 'rgba(255,150,60,1)', 0.6 + ck * 0.3);   // жерло печи
    human(-110, 330, 0.5, t, { body: '#5a4a3a', legs: '#3a2a1a', hair: '#2a1a0a', face: 'calm', armL: 'hold', armR: 'hold', seed: 39762 }); pencil([[-80, 190], [-10, 170]], { w: 4, col: '#2a2a2a', pass2: false }); ell(0, 168, 14 + Math.sin(t * 2) * 3, 12, { wash: '#ffb040', washA: 1, line: false });   // стеклодув
    for (let i = 0; i < 6; i++) ell(100 + i * 14, 320 - (i % 3) * 10, 18, 10, { wash: '#1a1a1a', washA: 1, w: 1, col: '#000000' });   // куча угля
    ctx.restore(); for (let i = 1; i < 3; i++) pencil([[-230 + i * 153, -260], [-230 + i * 153, 330]], { w: 6, col: '#1a0e06', pass2: false }); pencil([[-230, 80], [230, 80]], { w: 6, col: '#1a0e06', pass2: false }); pop();
    push(300, 250, 1); pencil([[0, -100], [0, 0]], { w: 4, col: '#3a2a18', pass2: false }); ell(0, 20, 160, 36, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#3a2a18' });   // кованая люстра
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, cx = Math.cos(a) * 160, cy = 20 + Math.sin(a) * 36; rect(cx - 5, cy - 34, 10, 34, { wash: '#f0e6c8', washA: 1, w: 1, col: '#6a5a3a' }); ell(cx, cy - 42, 6, 11, { wash: '#ffd27a', washA: 1, line: false }); } glow(0, 0, 240, 'rgba(255,210,140,1)', 0.35); pop();
  }
  function society(t) {                                                   // средний план: скамьи с джентльменами в париках, Меррет за кафедрой
    for (let i = 0; i < 4; i++) { const hx = -40 + i * 170; human(hx, 1260, 0.62, t, { body: ['#3a2a4a', '#2a3a2a', '#4a2a24', '#2a2a3a'][i], legs: '#2a2a2a', hair: '#e8e4d8', face: t > EV.en_fizz && t < EV.en_burst ? 'shock' : t > EV.en_star ? 'grin' : 'calm', armL: 'down', armR: i === 2 && t > EV.en_star ? 'wave' : 'hold', seed: 39770 + i, flip: i % 2 ? -1 : 1 });
      ell(hx, 1260 - 300 * 0.62, 46, 40, { wash: '#efeae0', washA: 0.95, w: 1.4, col: '#8a8478' }); }   // пудреные парики
    rect(-200, 1250, 900, 30, { wash: '#4a2c18', washA: 1, w: 2, col: '#1a0a04' });
    const up = t > EV.en_recipe - 0.1 && t < EV.en_burst; human(340, 1410, 1.0, t, { body: '#1a1a1e', bodyD: '#08080a', legs: '#1a1a1e', hair: '#d8d4c8', face: t > EV.en_merret - 0.1 && t < EV.en_burst ? 'smile' : 'calm', armL: 'down', armR: up ? 'up' : 'hold', prop: 'scroll', seed: 39780, long: 1 });   // доктор Меррет
    ell(340, 1410 - 320, 52, 46, { wash: '#efeae0', washA: 0.95, w: 1.6, col: '#8a8478' }); rect(310, 1410 - 250, 60, 20, { wash: '#ffffff', washA: 1, w: 1.4, col: '#8a8a8a' });   // парик, брыжи
    if (t > EV.en_merret - 0.1 && t < EV.en_burst) { txt('д-р Меррет', 340, 1020, 30, { font: 'Hand', col: '#fff0d0', align: 'center' }); hudBox('подпись Меррет', 240, 994, 440, 1030); }
    push(440, 1410, 1); const lc = poly([[-60, 0], [-46, -200], [60, -230], [74, 0]], { wash: '#5a3a20', washA: 1, w: 2.4, col: '#1a0a04', key: 39781 }); shadeG(lc.path, -60, 0, 74, 0, '#1a0a04', 0.4); pop();   // кафедра
  }
  function table(t) {                                                     // стол: французская тонкая бутылка, английская толстая, сахарница, свеча
    push(470, 1450, 1); ell(0, 14, 260, 24, { wash: '#000000', washA: 0.3, line: false }); const tp = rect(-250, -20, 500, 34, { wash: '#7a5030', washA: 1, w: 2.6, col: '#1e1008', key: 39790 }); hatch(tp.path, tp.bb, { gap: 10, a: 0.2, col: '#2a1408', ang: 0.02, key: 39791, w: 1.2 });
    for (const lx of [-220, 220]) rect(lx - 12, 14, 24, 170, { wash: '#5a3a20', washA: 1, w: 2, col: '#1a0a04' });
    const show = t > EV.en_burst - 0.6, ck = crackK(t);
    if (show && ck < 1) champBottle(-140, -24, 0.42, t, { key: 39792, label: 'FRANCE', crack: ck * 1.2, cork: 1 });
    if (show && ck >= 1) { const q = clamp((t - EV.en_burst - 0.45) / 0.6); for (let i = 0; i < 12; i++) { const r = rng(39793 + i), an = -1.57 + (r() - 0.5) * 3, d = q * (60 + r() * 160); push(-140 + Math.cos(an) * d, -100 + Math.sin(an) * d + q * q * 120, 0.8, an + q * 5); poly([[0, -18], [14, 8], [-10, 12]], { wash: CHM.bottleL, washA: 0.8, w: 1.4, col: '#d8ffe0' }); pop(); }
      ell(-140, -20, 70 * (0.5 + q * 0.5), 10, { wash: CHM.pink, washA: 0.6, line: false }); }   // лужа
    if (show) champBottle(30, -24, 0.46, t, { key: 39800, label: 'ENGLAND', year: '1662', thick: 1, cork: 1 });
    if (t > EV.en_star - 0.05) { if (t < EV.en_star + 1.6) rays(30, -150, -1.57, 3.1, 420, 'rgba(255,230,140,1)', 0.25 * (1 - clamp((t - EV.en_star - 0.8) / 0.8)), 10, t); push(30, -330, 0.62); sealStamp(0, 0, 1, popK(t, EV.en_star - 0.05, 0.3), '★ 1662'); pop(); hudBox('печать 1662', -80, -380, 140, -280);
      for (let i = 0; i < 14; i++) { const r = rng(39805 + i), q = clamp((t - EV.en_star) / 1.2), an = r() * 6.28, d = q * (90 + r() * 160); push(30 + Math.cos(an) * d, -150 + Math.sin(an) * d, 0.5 + r() * 0.5, q * 4);
        if (q < 1) poly([[0, -14], [4, -4], [14, 0], [4, 4], [0, 14], [-4, 4], [-14, 0], [-4, -4]], { wash: '#ffe680', washA: 1 - q, w: 0.8, col: '#a8822a' }); pop(); } }
    push(190, -24, 1); const sb = blob([[-40, 0], [-44, -60], [44, -60], [40, 0]], { wash: '#d8d8e0', washA: 1, w: 2, col: '#4a4a52', key: 39820 }); shadeG(sb.path, -44, 0, 44, 0, '#5a5a62', 0.4); for (let i = 0; i < 4; i++) sugarCube(-24 + i * 16, -68, 0.42, i * 0.4, { key: 39821 + i }); pop();
    push(-220, -24, 1); rect(-10, -90, 20, 90, { wash: '#f0e6c8', washA: 1, w: 1.4, col: '#6a5a3a' }); ell(0, -100, 9, 18, { wash: '#ffd27a', washA: 1, line: false }); glow(0, -104, 120, 'rgba(255,200,120,1)', 0.45); pop();
    pop();
  }
  function front(t) {                                                     // передний план: глобус, стопка книг, перо в чернильнице
    push(-40, 1760, 1.1); const gb = ell(0, -150, 120, 120, { wash: '#c8a868', washA: 1, w: 3, col: '#3a2408', key: 39830 }); shadeG(gb.path, -120, -270, 120, -30, '#5a3a10', 0.5); for (let i = 0; i < 3; i++) blob([[-60 + i * 30, -200 + i * 30], [-20 + i * 30, -220 + i * 30], [10 + i * 20, -180 + i * 30], [-30 + i * 30, -160 + i * 30]], { wash: '#6a8a4a', washA: 0.7, line: false });
    ell(0, -150, 132, 132, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#8a6a2a' }); rect(-10, -20, 20, 60, { wash: '#5a3a1a', washA: 1, w: 2 }); pop();
    for (let i = 0; i < 4; i++) rect(1120 - i * 6, 1700 - i * 46, 300, 46, { wash: ['#6a1a1a', '#1a3a5a', '#3a4a1a', '#5a3a1a'][i], washA: 1, w: 2.4, col: '#0a0604' });
    push(1180, 1516, 1); ell(0, 0, 30, 14, { wash: '#1a1a1a', washA: 1, w: 2 }); pencil(spline([[0, 0], [30, -90], [70, -170]], false, 6), { w: 4, col: '#e8e4d8', pass2: false }); pop();
  }
  PROPS.thickBottleP = t => { champBottle(0, 40, 0.3, t || 0, { key: 39840, label: 'ENGLAND', year: '1662', thick: 1, cork: !(t > EV.en_fizz - 0.05 && t < EV.en_burst - 0.3) }); };
  WORLD.england = (t, u, cat) => {
    lay(12, () => { hall(t); motes(22, [100, 400, 1100, 1400], '#ffd8a8', t, 39850, { sp: 3, sz: 2.4, a: 0.45, wob: 14 }); });
    lay(3, () => { society(t); haze('#2a1608', 0.06); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#5a3e28', washA: 1, w: 2, col: '#1e1008', key: 39855 }); for (let i = 0; i < 18; i++) pencil([[-800 + i * 160, 1500], [-840 + i * 170, 2000]], { w: 2, col: '#2a1608', a: 0.5, pass2: false });
      lightPool(560, 1560, 620, 130, 'rgba(255,200,140,1)', 0.38 + coalK(t) * 0.1); shaft(880, 640, 300, 1300, -0.3, 'rgba(255,170,90,1)', 0.12 + coalK(t) * 0.12); table(t); cat(); castShadow(780, 1660, 240, 120, 0.45, 0.26); });
    lay(0.7, () => { front(t); moodDark(600, 1050, 600, 1450, '#0c0604', 0.3); });
  };
  DIR.england = {
    outfit: 'engA', light: { side: 1, rim: '#ffb070' }, grade: ['#ffcf9a', 0.05],
    act: () => [[S0.england, 'suspicious'], [EV.en_merret, 'talk'], [EV.en_sugar, 'smug'], [EV.en_fizz, 'surprised'], [EV.en_burst, 'sideeye'], [EV.en_coal, 'talk'], [EV.en_star, 'proud'], [EV.en_monk, 'grin']],
    pose: (t, u, b) => { const sug = t > EV.en_sugar - 0.15 && t < EV.en_fizz, fz = t > EV.en_fizz - 0.05 && t < EV.en_burst - 0.3, knock = t > EV.en_burst - 0.1 && t < EV.en_coal, coal = t > EV.en_coal - 0.1 && t < EV.en_star - 0.1, star = t > EV.en_star - 0.1;
      const kk = knock ? Math.max(0, Math.sin((t - EV.en_burst) * 16)) : 0;
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: sug ? [-0.3, -0.4] : fz ? [-0.3, -0.7] : knock ? [-0.8, 0.5] : coal ? [0.4, -0.7] : star ? [-0.6, 0.2] : t < EV.en_merret ? [-0.2, 0] : [-0.8, -0.2],
        squint: t < EV.en_merret, hand: star ? [110, -420] : knock ? [150, -300] : [130, -300], handF: sug ? [-30, -420] : knock ? [-150 - kk * 20, -240] : coal ? [-110, -380] : [-120, -205],
        prop: t > EV.en_merret ? 'thickBottleP' : undefined, propAng: fz ? -0.2 : 0, tailUp: t > EV.en_star }); },
    afterCat: (t, u, P) => { if (t > EV.en_sugar - 0.1 && t < EV.en_fizz) { const q = clamp((t - EV.en_sugar + 0.1) / 0.5); sugarCube(P.x - (60 + 40 * q) * P.s, P.y - (470 - 120 * q) * P.s, 0.6 * P.s, q * 3, { key: 39860 }); }
      const fk = fizzK(t); if (fk > 0 && fk < 1 && t < EV.en_burst) for (let i = 0; i < 18; i++) { const r = rng(39861 + i), ph = (fk * 2 + r()) % 1; ell(P.x - (130 + (r() - 0.5) * 80 * ph) * P.s, P.y - (470 + ph * 280) * P.s, (8 + r() * 12) * P.s, (8 + r() * 12) * P.s, { wash: '#fffbe8', washA: 0.85 * (1 - ph), w: 1.2, col: '#e8d8a0', a: 0.8 }); } },
    hud: t => { infoPlate(t, EV.en_recipe, EV.en_burst - 0.2, { kind: 'swap', title: 'РЕЦЕПТ МЕРРЕТА, 1662', a: 'ВИНО + САХАР', b: 'ИГРАЕТ!', ia: (s, tt) => sugarCube(0, -6, 0.9, 0.1, { key: 39870 }), ib: (s, tt) => bubbleField(-30, -30, 60, 60, tt, 10, 39871, { sz: 4, sp: 50 }), tb: EV.en_fizz });
      infoPlate(t, EV.en_six - 0.1, S1.england - 0.05, { kind: 'num', title: 'АНГЛИЯ РАНЬШЕ НА', big: '6 ЛЕТ', sub: '1662 → монах в 1668', y: 540 }); },
    cam: () => [[S0.england, 610, 1180, 0.29], [EV.en_recipe, 600, 1190, 0.3], [EV.en_burst - 0.3, 620, 1200, 0.3], [EV.en_coal, 640, 1170, 0.29], [EV.en_star, 630, 1200, 0.31], [S1.england, 625, 1195, 0.31]]
  };
  TRANS_IN.england = { a: 0.2, b: 0.6, runA: 1, fx(k, t, A, B) {          // раскалённый стеклянный пузырь на трубке стеклодува раздувается на весь кадр и лопается — за ним Лондон
    drawBuf(k < 0.55 ? A : B, 1, 540, 960);
    scr(() => { if (k < 0.55) { const q = sm(k / 0.55), R = 40 + q * 1300; pencil([[540, 1960], [540, 960 + R * 0.9]], { w: 26, col: '#2a2a30', pass2: false });
        const bb = ell(540, 960, R, R * 1.05, { wash: '#ff9a3a', washA: 0.35 + q * 0.25, w: 6, col: '#ffd890', key: 39880 }); shadeG(bb.path, 540 - R, 0, 540 + R, 0, '#c8401a', 0.4); pencil(spline([[540 - R * 0.6, 960 - R * 0.5], [540 - R * 0.2, 960 - R * 0.8]], false, 6), { w: 14, col: '#ffffff', a: 0.4, pass2: false }); }
      else { const q = (k - 0.55) / 0.45; for (let i = 0; i < 30; i++) { const r = rng(39890 + i), an = r() * 6.28, d = 300 + q * 900 + r() * 200; push(540 + Math.cos(an) * d, 960 + Math.sin(an) * d, 1 + r(), an + q * 3); poly([[0, -30], [24, 14], [-18, 20]], { wash: '#ffb060', washA: 0.7 * (1 - q), w: 2, col: '#ffe0a0', a: 1 - q }); pop(); } } });
  } };
})();
