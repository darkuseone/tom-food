/* 037 — `tang`: «Восьмой век, Китай: чай прессуют в лепёшки, толкут — и варят с солью!»
   Ночная чайная мастерская эпохи Тан: круглое лунное окно (бамбук, луна, пагода в горах), красные колонны, с балок свисают связки чайных лепёшек на бечёвках
   (у танских лепёшек дырка посередине), каллиграфия «茶», полки с кувшинами. Слева мастер давит лепёшку в деревянной форме рычагом («прессуют»),
   в центре слуга катит колесо по лодке-ступке («толкут»), справа на треножной жаровне котёл. Том — танский чиновник (красный халат, футоу): на «лепёшки» показывает лепёшку,
   на «варят» котёл вскипает, на «солью» Том сыплет щепоть соли — искры-кристаллы, шипение. Главный свет — огонь жаровни (тёплый), второй — луна из окна (холодный контровой).
   Переход В сцену: порошок сыплется сквозь сито сверху — край осыпи «прокрашивает» новый кадр. */
(() => {
  EV.tg_press = wtw('s1', 'прессуют');
  EV.tg_cake = wtw('s1', 'лепёшки,');
  EV.tg_grind = wtw('s1', 'толкут');
  EV.tg_boil = wtw('s1', 'варят');
  EV.tg_salt = wtw('s1', 'солью!');
  SHAKES.push([EV.tg_press + 0.12, 0.14, 6], [EV.tg_salt + 0.2, 0.12, 4]);
  KEYW.push('прессуют', 'солью!');

  function back(t) {                                                // дальний план: стена, лунное окно с бамбуком, луной и пагодой, колонны, каллиграфия, полки
    vgrad(-600, 1600, ['#140c10', '#2a1816', '#3a2218']);
    const wall = rect(-500, -400, 2100, 1700, { wash: '#4a2c1e', washA: 1, w: 2, col: '#140804', key: 37300 }); hatch(wall.path, wall.bb, { gap: 11, a: 0.12, col: '#1a0a04', ang: 0.8, key: 37301, w: 1.4 });
    push(560, 520, 1); const mw = new Path2D(); mw.arc(0, 0, 300, 0, 6.3);
    ctx.save(); ctx.clip(mw); vgrad(-300, 300, ['#0e1a34', '#2a3a5a', '#4a4a5a']); ell(120, -120, 70, 70, { wash: '#f4ecc8', washA: 1, w: 2, col: '#a8a080' }); glow(120, -120, 220, 'rgba(220,230,255,1)', 0.35);
    for (const [mx, mh, mc] of [[-260, 120, '#1e2a40'], [-40, 170, '#243250'], [200, 110, '#1e2a40']]) blob([[mx - 220, 300], [mx - 80, 300 - mh], [mx, 300 - mh - 40], [mx + 90, 300 - mh], [mx + 240, 300]], { wash: mc, washA: 1, line: false });
    push(-120, 150, 0.36); for (let f = 0; f < 7; f++) { const y = -f * 70, w = 90 - f * 9; poly([[-w - 10, y], [w + 10, y], [w * 0.6, y - 24], [-w * 0.6, y - 24]], { wash: '#0c1424', washA: 1, w: 1, col: '#000000' }); rect(-w * 0.55, y - 70 + 24, w * 1.1, 22, { wash: '#121c30', washA: 1, line: false }); ell(0, y - 44, 8, 6, { wash: '#ffd890', washA: f % 2 ? 0.8 : 0.2, line: false }); } pop();
    for (let i = 0; i < 6; i++) { const bx = -260 + i * 30 + (i > 2 ? 380 : 0), sw = Math.sin(t * 0.9 + i) * 8; pencil([[bx, 300], [bx + sw, -300]], { w: 10, col: '#0a1408', pass2: false }); for (let k = 0; k < 5; k++) { const ly = 200 - k * 110; pencil([[bx + sw * (1 - ly / 300) * 0.5, ly], [bx + 60 + sw, ly - 30]], { w: 7, col: '#0e1a0c', pass2: false }); } }
    ctx.restore(); const fr = ell(0, 0, 300, 300, { wash: 'rgba(0,0,0,0)', washA: 0, w: 26, col: '#6a3a20', key: 37310 }); ell(0, 0, 316, 316, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#1a0804' });
    for (let i = 0; i < 8; i++) { const a = i * 0.785; pencil([[Math.cos(a) * 300, Math.sin(a) * 300], [Math.cos(a) * 330, Math.sin(a) * 330]], { w: 6, col: '#d8a850', pass2: false }); } pop();
    for (const cx of [60, 1060]) { const c = rect(cx - 50, -400, 100, 1600, { wash: '#a8241c', washA: 1, w: 3, col: '#3a0804', key: 37320 + cx }); shadeG(c.path, cx - 50, 0, cx + 50, 0, '#3a0804', 0.55); for (let k = 0; k < 3; k++) rect(cx - 56, -300 + k * 560, 112, 24, { wash: '#d8a850', washA: 1, w: 1.6, col: '#5a3a08' }); }
    push(880, 380, 1); const sc = rect(-80, -240, 160, 420, { wash: '#efe2c0', washA: 1, w: 2.4, col: '#4a3418', key: 37330 }); shadeG(sc.path, -80, 0, 80, 0, '#8a6a3a', 0.3); rect(-90, -256, 180, 20, { wash: '#5a3418', washA: 1, w: 1.6 }); rect(-90, 180, 180, 20, { wash: '#5a3418', washA: 1, w: 1.6 });
    txt('茶', 0, 40, 170, { font: 'serif', col: '#1a1008', align: 'center' }); rect(30, 110, 34, 34, { wash: '#c8282a', washA: 0.85, w: 1, col: '#6a0a0a' }); pop();
    for (let r = 0; r < 2; r++) { rect(140, 860 + r * 150, 260, 12, { wash: '#6a3a1a', washA: 1, w: 1.6, col: '#1a0804' }); for (let i = 0; i < 4; i++) { const jx = 160 + i * 62, jh = 70 + (i % 2) * 20; const j = blob([[jx, 860 + r * 150], [jx - 6, 860 + r * 150 - jh * 0.6], [jx + 8, 860 + r * 150 - jh], [jx + 38, 860 + r * 150 - jh], [jx + 52, 860 + r * 150 - jh * 0.6], [jx + 46, 860 + r * 150]], { wash: ['#6a7a5a', '#a8682a', '#d8c8a0', '#3a3a4a'][(i + r) % 4], washA: 1, w: 1.6, col: '#1a0804', key: 37340 + r * 4 + i }); shadeG(j.path, jx, 0, jx + 50, 0, '#000000', 0.4); } }
    shaft(700, 260, 260, 1100, 0.32, 'rgba(170,190,255,1)', 0.12);
    haze('#3a1a10', 0.1);
  }
  function rafters(t) {                                             // балки и связки лепёшек на бечёвках, фонари
    for (const by of [-40, 60]) { const b = rect(-400, by, 1900, 50, { wash: '#3a2010', washA: 1, w: 2.4, col: '#0a0402', key: 37350 + by }); shadeG(b.path, 0, by, 0, by + 50, '#000000', 0.4); }
    for (let s = 0; s < 6; s++) { const sx = -80 + s * 190, sw = Math.sin(t * 1.1 + s) * 0.04; push(sx, 110, 1, sw); pencil([[0, 0], [0, 260 + (s % 3) * 40]], { w: 2, col: '#c8a070', pass2: false }); for (let k = 0; k < 4 + (s % 3); k++) teaCake(0, 50 + k * 60, 0.26, { key: 37360 + s * 8 + k, roast: 0.2 + (k % 3) * 0.2 }); pop(); }
    for (const lx of [300, 820]) { const sw = Math.sin(t * 1.4 + lx) * 0.05; push(lx, 110, 1, sw); pencil([[0, 0], [0, 80]], { w: 2.4, col: '#2a1a0a', pass2: false }); const ln = blob([[-46, 80], [-58, 150], [-40, 220], [40, 220], [58, 150], [46, 80]], { wash: '#e8b050', washA: 1, w: 2.4, col: '#4a1a08', key: 37380 + lx }); shadeG(ln.path, 58, 150, -58, 150, '#6a2a08', 0.45); for (let i = 0; i < 3; i++) pencil([[-44, 110 + i * 36], [44, 110 + i * 36]], { w: 1.4, col: '#6a2a08', a: 0.6, pass2: false }); rect(-30, 220, 60, 14, { wash: '#2a1a0a', washA: 1, w: 1 }); pencil([[0, 234], [0, 280]], { w: 3, col: '#c8282a', pass2: false }); glow(0, 150, 200, 'rgba(255,180,90,1)', 0.35); pop(); }
  }
  function mid(t) {                                                 // мастер с прессом (слева), слуга с колесом в лодке-ступке (центр), сито и корзина угля
    const pk = clamp((t - EV.tg_press + 0.25) / 0.25), down = t < EV.tg_press ? sm(pk) : 1 - sm(clamp((t - EV.tg_press - 0.4) / 0.6));
    push(330, 1206, 0.85); const tb = rect(-150, -150, 300, 26, { wash: '#7a4a24', washA: 1, w: 2.4, col: '#1a0a04', key: 37400 }); for (const lx of [-130, 120]) rect(lx, -124, 14, 124, { wash: '#5a3418', washA: 1, w: 1.6 });
    const mold = ell(0, -160, 74, 20, { wash: '#8a5a2a', washA: 1, w: 2, col: '#1a0a04' }); pencil([[-74, -160], [-74, -190]], { w: 2, col: '#1a0a04', pass2: false }); pencil([[74, -160], [74, -190]], { w: 2, col: '#1a0a04', pass2: false }); ell(0, -190, 74, 20, { wash: '#a06a34', washA: 1, w: 2, col: '#1a0a04' });
    const la = lerp(-0.45, 0.05, down); push(-140, -260, 1, la); rect(0, -10, 300, 20, { wash: '#6a4020', washA: 1, w: 2, col: '#1a0a04' }); rect(130, 10, 30, 60 + down * 20, { wash: '#5a3418', washA: 1, w: 1.6 }); pop(); rect(-150, -280, 18, 130, { wash: '#5a3418', washA: 1, w: 1.6 });
    if (t > EV.tg_cake - 0.1) { const kk = popK(t, EV.tg_cake - 0.1, 0.4); teaCake(170, -176 - kk * 30, 0.36 * kk, { key: 37405, roast: 0.1 }); }
    if (t > EV.tg_press && t < EV.tg_press + 0.8) { const q = t - EV.tg_press; for (let i = 0; i < 8; i++) { const r = rng(37410 + i); ell((r() - 0.5) * 160, -190 - q * 120 * r(), 3, 3, { wash: '#8a9a4a', washA: 1 - q, line: false }); } }
    pop();
    human(220, 1206, 0.92, t, { body: '#5a6a8a', bodyD: '#2a3450', legs: '#2a2a3a', hair: '#1a1410', face: t > EV.tg_press && t < EV.tg_press + 1 ? 'grin' : 'calm', armL: 'hold', armR: down > 0.5 ? 'down' : 'up', seed: 37420, belt: '#c8a050' }); cnHat(220, 1206, 0.92, 'bun');
    const roll = t > EV.tg_grind - 0.3 ? Math.sin((t - EV.tg_grind) * 7) * 60 : 0;
    push(500, 1212, 0.8); const bt = poly([[-170, -30], [170, -30], [130, 20], [-130, 20]], { wash: '#5a4a3a', washA: 1, w: 2.6, col: '#1a0a04', key: 37430 }); shadeG(bt.path, 0, -30, 0, 20, '#000000', 0.4); hatch(bt.path, bt.bb, { gap: 7, a: 0.2, col: '#2a1a0a', ang: 0.3, key: 37431, w: 1.2 });
    ell(0, -30, 150, 12, { wash: '#2a2014', washA: 1, w: 1.4 }); for (let i = 0; i < 12; i++) ell(-120 + i * 22, -32, 5, 2.5, { wash: '#6a8a3a', washA: 0.9, line: false });
    push(roll, -60, 1, roll * 0.03); const wh = ell(0, 0, 54, 54, { wash: '#7a6a5a', washA: 1, w: 3, col: '#1a0a04', key: 37432 }); shadeG(wh.path, -54, 0, 54, 0, '#000000', 0.45); for (let i = 0; i < 4; i++) pencil([[0, 0], [Math.cos(i * 1.57) * 50, Math.sin(i * 1.57) * 50]], { w: 3, col: '#3a2a1a', pass2: false }); ell(0, 0, 10, 10, { wash: '#2a1a0a', washA: 1, line: false }); pencil([[-90, 0], [90, 0]], { w: 8, col: '#6a4020', pass2: false }); pop(); pop();
    human(430 + roll * 0.4, 1206, 0.9, t, { body: '#8a6a4a', bodyD: '#4a3420', legs: '#3a2a1a', hair: '#1a1410', face: t > EV.tg_grind ? 'smile' : 'calm', armL: 'hold', armR: 'hold', seed: 37440, flip: 1 }); cnHat(430 + roll * 0.4, 1206, 0.9, 'bun');
    push(140, 1250, 0.7); const bk = blob([[-50, 0], [-60, -70], [60, -70], [50, 0]], { wash: '#8a6a3a', washA: 1, w: 2, col: '#2a1a0a', key: 37450 }); hatch(bk.path, bk.bb, { gap: 6, a: 0.3, col: '#3a2a10', ang: 0.8, key: 37451, w: 1 }); for (let i = 0; i < 6; i++) ell(-36 + i * 14, -74, 10, 8, { wash: '#1a1a1a', washA: 1, w: 1 }); glow(0, -74, 60, 'rgba(255,90,30,1)', 0.25); pop();
  }
  function stove(t) {                                               // треножная жаровня с огнём и котёл: кипит на «варят», шипит на «солью»
    const boil = sm(clamp((t - EV.tg_boil + 0.2) / 0.4)), fl = 0.8 + 0.2 * Math.sin(t * 13) + 0.1 * Math.sin(t * 29);
    push(480, 1640, 0.75); ell(0, 6, 190, 30, { wash: '#000000', washA: 0.35, line: false });
    for (const lx of [-110, 0, 110]) pencil([[lx * 0.7, -180], [lx, 0]], { w: 14, col: '#3a2a1a', pass2: false });
    const br = blob([[-140, -230], [-120, -150], [120, -150], [140, -230]], { wash: '#5a4a3a', washA: 1, w: 3, col: '#0a0604', key: 37460 }); shadeG(br.path, -140, 0, 140, 0, '#000000', 0.45);
    for (let i = 0; i < 4; i++) rect(-110 + i * 60, -210, 34, 40, { wash: '#1a0a04', washA: 1, w: 1 });
    for (let i = 0; i < 7; i++) { const r = rng(37462 + i), fx = -90 + i * 30, fh = 50 + r() * 40 * fl; blob([[fx - 20, -230], [fx - 8, -230 - fh * 0.6], [fx + Math.sin(t * 9 + i) * 8, -230 - fh], [fx + 8, -230 - fh * 0.6], [fx + 20, -230]], { wash: ['#ff9a2a', '#ffcf4a', '#e8541a'][i % 3], washA: 0.9, line: false }); }
    glow(0, -260, 260, 'rgba(255,140,40,1)', 0.45 * fl);
    const ca = blob([[-150, -260], [-140, -340], [-100, -380], [100, -380], [140, -340], [150, -260], [110, -236], [-110, -236]], { wash: '#2a2a2e', washA: 1, w: 3.4, col: '#000000', key: 37470 }); shadeG(ca.path, -150, -300, 150, -300, '#000000', 0.5); hatch(ca.path, ca.bb, { gap: 6, a: 0.15, col: '#000000', ang: 1.2, key: 37471, w: 1.2 });
    for (const sd of [-1, 1]) ell(sd * 156, -330, 16, 22, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#2a2a2e' });
    ell(0, -380, 100, 18, { wash: '#1a1a1e', washA: 1, w: 2.4, col: '#000000' }); ell(0, -378, 90, 13, { wash: lerpC('#5a4a1a', '#7a6a2a', boil), washA: 1, line: false });
    for (let i = 0; i < 10; i++) { const r = rng(37472 + i), life = (t * (1.2 + r()) + r()) % 1; if (boil <= 0) break; ell(-70 + r() * 140, -380 - life * 6, (3 + r() * 6) * boil * (1 - life * 0.5), 3 * boil, { wash: '#c8c090', washA: 0.8 * (1 - life), w: 1, col: '#5a4a1a' }); }
    for (let s = 0; s < 4; s++) { const q = (t * 0.55 + s / 4) % 1; pencil(spline([[-40 + s * 26, -400 - q * 200], [-30 + s * 26 + Math.sin(t * 2 + s) * 22, -470 - q * 200], [-40 + s * 26, -540 - q * 200]], false, 6), { w: 7, col: '#f4ecd8', a: (0.2 + 0.25 * boil) * (1 - q), pass2: false }); }
    if (t > EV.tg_salt + 0.3 && t < EV.tg_salt + 1.3) { const q = t - EV.tg_salt - 0.3; for (let i = 0; i < 12; i++) { const a = i * 0.52; ell(Math.cos(a) * q * 160, -390 - Math.abs(Math.sin(a)) * q * 120, 5 * (1 - q), 5 * (1 - q), { wash: '#ffffff', washA: 1 - q, line: false }); } glow(0, -390, 120, 'rgba(255,255,255,1)', 0.4 * (1 - q)); }
    pop();
  }
  function front(t) {                                               // передний план: низкий столик с чашками и щипцами, бамбуковая штора у края, связка лепёшек, пар
    push(150, 1820, 1.25); const tb = rect(-200, -60, 420, 30, { wash: '#5a2a14', washA: 1, w: 2.6, col: '#140604', key: 37490 }); shadeG(tb.path, 0, -60, 0, -30, '#000000', 0.4);
    for (let i = 0; i < 3; i++) { const cx = -140 + i * 80; blob([[cx - 26, -60], [cx - 30, -96], [cx + 30, -96], [cx + 26, -60]], { wash: '#d8d0b0', washA: 1, w: 1.8, col: '#3a3a2a', key: 37491 + i }); ell(cx, -96, 30, 7, { wash: '#6a5a2a', washA: 1, w: 1.2 }); }
    pencil([[120, -70], [200, -110]], { w: 5, col: '#3a2a1a', pass2: false }); pencil([[126, -64], [206, -96]], { w: 5, col: '#3a2a1a', pass2: false }); pop();
    push(1180, 300, 1.4, Math.sin(t * 0.8) * 0.03); pencil([[0, -400], [0, 300]], { w: 3, col: '#c8a070', pass2: false }); for (let k = 0; k < 5; k++) teaCake(0, -200 + k * 100, 0.4, { key: 37495 + k, roast: 0.3 }); pop();
    push(-60, 0, 1.3); for (let i = 0; i < 14; i++) rect(0, -400 + i * 70, 140, 60, { wash: '#a8844a', washA: 0.95, w: 1.6, col: '#3a2410' }); pencil([[70, -400], [70, 600]], { w: 3, col: '#6a2a1a', pass2: false }); pop();
  }
  WORLD.tang = (t, u, cat) => {
    lay(12, () => { back(t); }); lay(5, () => { rafters(t); });
    lay(3, () => { mid(t); motes(22, [-100, 300, 1200, 1400], '#ffcf8a', t, 37500, { sp: -40, sz: 3, a: 0.6, wob: 14, add: 1 }); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#3a2214', washA: 1, w: 2, col: '#0a0402', key: 37510 }); hatch(fl.path, fl.bb, { gap: 26, a: 0.2, col: '#1a0a04', ang: 0.04, key: 37511, w: 2 });
      for (let i = 0; i < 9; i++) pencil([[-800 + i * 300, 1500], [-1100 + i * 380, 2200]], { w: 2, col: '#1a0a04', a: 0.4, pass2: false });
      lightPool(480, 1640, 600, 150, 'rgba(255,150,60,1)', 0.5); stove(t); cat(); castShadow(800, 1660, 240, 110, -0.6, 0.3); });
    lay(0.7, () => { front(t); moodDark(520, 1150, 520, 1300, '#06020a', 0.55); });
  };
  DIR.tang = {
    outfit: 'tangA', light: { side: -1, rim: '#ffb060' }, grade: ['#ff9a50', 0.08],
    act: () => [[S0.tang, 'talk'], [EV.tg_press, 'awe'], [EV.tg_cake, 'proud'], [EV.tg_boil, 'grin'], [EV.tg_salt, 'smug']],
    pose: (t, u, b) => { const salt = t > EV.tg_salt - 0.25, cake = t > EV.tg_cake - 0.15 && !salt;
      return Object.assign(b, { x: 770, y: 1660, s: 1.15, flip: true, look: salt ? [-0.6, 0.4] : [-0.4, 0.05], hand: salt ? [170, -300 + Math.sin(t * 22) * 5] : cake ? [150, -275] : [120, -240], handF: [-120, -205], prop: salt ? 'saltP' : cake ? 'cakeP' : undefined, tailUp: t > EV.tg_salt }); },
    afterCat: (t, u, P) => { if (t < EV.tg_salt) return; const q = t - EV.tg_salt; const px = P.x - 170 * P.s, py = P.y - 300 * P.s;          // щепоть соли сыплется в котёл
      for (let i = 0; i < 16; i++) { const r = rng(37520 + i), d = ((q * 1.6 + r()) % 1); if (q > 1.4) break; ell(px - 10 + r() * 20 - d * 50, py + 10 + d * 70, 3, 3, { wash: '#ffffff', washA: 0.95 * (1 - d), line: false }); } },
    cam: () => [[S0.tang, 600, 1200, 0.26], [EV.tg_press, 590, 1180, 0.28], [EV.tg_boil - 0.2, 620, 1200, 0.3], [S1.tang, 640, 1220, 0.32]]
  };
  TRANS_IN.tang = { a: 0.1, b: 0.6, runA: 1, fx(k, t, A, B) {       // сито с порошком: зелёная осыпь сверху «прокрашивает» новый кадр
    drawBuf(A, 1, 540, 960); const E = sm(k) * 2200 - 120;
    const p = new Path2D(); p.moveTo(-10, -10); p.lineTo(1090, -10); for (let x = 1090; x >= -10; x -= 30) p.lineTo(x, E + Math.sin(x * 0.03 + t * 8) * 26 + Math.sin(x * 0.11) * 14); p.closePath();
    inPath(p, () => drawBuf(B, 1, 540, 960));
    scr(() => { for (let i = 0; i < 180; i++) { const r = rng(37530 + i), x = r() * 1080, y = E - 260 * r() + ((t * 900 * (0.5 + r())) % 160); ell(x, y, 2 + r() * 5, 2 + r() * 5, { wash: ['#6fae35', '#a6d65a', '#4f8f22'][i % 3], washA: 0.85, line: false }); }
      if (k < 0.75) { const sx = 540 + Math.sin(t * 40) * 18, sy = 150; ctx.globalAlpha = 1 - sm(clamp((k - 0.55) / 0.2)); const sv = ell(sx, sy, 330, 60, { wash: '#c8a46a', washA: 1, w: 5, col: '#3a2410' }); ell(sx, sy + 8, 300, 46, { wash: '#4f8f22', washA: 1, w: 1, col: '#2a2410' });
        for (let i = -9; i < 10; i++) pencil([[sx + i * 30, sy - 40 + Math.abs(i) * 1], [sx + i * 30, sy + 52 - Math.abs(i) * 1]], { w: 1.4, col: '#2a2a1a', a: 0.6, pass2: false }); ctx.globalAlpha = 1; } });
  } };
})();
