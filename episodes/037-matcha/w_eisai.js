/* 037 — `eisai`: «В 1191-м монах Эйсай везёт такой чай в Японию — как лекарство. / И однажды лечит им сёгуна. От похмелья.»
   Камакура, закат. Зал на берегу: широкий проём веранды — море в золотой дорожке, джонка с реечными парусами, Фудзи, сосны на скале, чайки.
   В зале на возвышении сидит сёгун за низким столиком: похмелье — мокрое полотенце на лбу, спирали над головой, бутылочки токкури повалены; слуга машет веером.
   Том — дзен-монах Эйсай (серая ряса, кэса): на «везёт» поднимает холщовый мешочек с семенами чая, на «лекарство» из него сыплются листики;
   «лечит» — протягивает сёгуну чашу, «сёгуна.» — тот берёт и пьёт (пауза-гэг), «похмелья.» — сёгун оживает: полотенце слетает, руки вверх.
   Главный свет — закатное солнце за проёмом (контровой), всё от него. Переход В сцену: реечный парус джонки проходит через кадр. */
(() => {
  EV.es_monk = wtw('s4', 'монах');
  EV.es_carry = wtw('s4', 'везёт');
  EV.es_japan = wtw('s4', 'Японию');
  EV.es_med = wtw('s4', 'лекарство.');
  EV.es_once = wtw('s5', 'однажды');
  EV.es_cure = wtw('s5', 'лечит');
  EV.es_shogun = wtw('s5', 'сёгуна.');
  EV.es_hang = wtw('s5', 'похмелья.');
  SHAKES.push([EV.es_hang + 0.05, 0.14, 5]);
  KEYW.push('лекарство.', 'сёгуна.', 'похмелья.');
  const handed = t => t > EV.es_shogun - 0.05, drinkK = t => clamp((t - EV.es_shogun - 0.15) / 0.45) * (1 - clamp((t - EV.es_hang + 0.1) / 0.3)), cured = t => t > EV.es_hang;

  function back(t) {                                                // закатное море: небо, солнце, Фудзи, джонка, сосны на скале, чайки
    vgrad(-600, 900, ['#3a2a5a', '#a04a5a', '#f08850', '#ffd08a']); glow(700, 800, 420, 'rgba(255,190,110,1)', 0.55); ell(700, 800, 70, 70, { wash: '#fff2c8', washA: 1, line: false }); glow(700, 800, 140, 'rgba(255,240,200,1)', 0.7);
    rays(700, 800, -1.57, 3.2, 900, 'rgba(255,220,150,1)', 0.1, 14, t);
    for (let i = 0; i < 5; i++) { const cy = 360 + i * 70, cx = (i * 330 + t * 6) % 1600 - 300; blob([[cx - 160, cy], [cx - 60, cy - 26], [cx + 80, cy - 20], [cx + 180, cy + 4], [cx + 40, cy + 16]], { wash: i % 2 ? '#e07a6a' : '#c85a6a', washA: 0.55, line: false }); }
    const fj = poly([[40, 880], [250, 610], [300, 596], [350, 612], [560, 880]], { wash: '#5a3a6a', washA: 0.9, w: 2, col: '#2a1a3a', key: 37950 }); shadeG(fj.path, 40, 0, 560, 0, '#2a1a3a', 0.45);
    blob([[214, 656], [250, 610], [300, 596], [350, 612], [388, 660], [350, 646], [320, 670], [290, 648], [260, 672], [236, 650]], { wash: '#f8e8f0', washA: 0.95, w: 1.6, col: '#8a6a8a' });
    const sea = rect(-600, 870, 2400, 700, { wash: '#4a3a6a', washA: 1, w: 0, line: false, key: 37951 }); shadeG(sea.path, 0, 870, 0, 1300, '#c8686a', 0.45); hatch(sea.path, sea.bb, { gap: 10, a: 0.14, col: '#1a1030', ang: 0.02, key: 37952, w: 1.2 });
    for (let i = 0; i < 26; i++) { const r = rng(37953 + i), y = 880 + r() * 220, w = 30 + r() * 90 * (1 - (y - 880) / 300), x = 700 + (r() - 0.5) * (y - 860) * 1.4 + Math.sin(t * 2 + i) * 8; pencil([[x - w / 2, y], [x + w / 2, y]], { w: 3, col: '#ffe0a0', a: 0.75, pass2: false }); }
    push(900, 930, 0.9); const hull = blob([[-180, 0], [-150, 46], [150, 46], [200, -10], [120, 8], [-120, 8]], { wash: '#3a2018', washA: 1, w: 2.4, col: '#0a0404', key: 37955 }); shadeG(hull.path, 0, 0, 0, 46, '#000000', 0.4);
    for (const [mx, mh, sw] of [[-60, 300, 150], [70, 240, 120]]) { pencil([[mx, 8], [mx, -mh]], { w: 5, col: '#2a1810', pass2: false }); const sl = poly([[mx - 10, -mh + 10], [mx + sw, -mh + 30], [mx + sw + 20, -40], [mx - 10, -30]], { wash: '#a0482a', washA: 1, w: 2, col: '#2a0a04', key: 37956 + mx }); shadeG(sl.path, mx, 0, mx + sw, 0, '#4a1a0a', 0.35);
      for (let b = 0; b < 6; b++) { const by = -mh + 30 + b * (mh - 60) / 6; pencil([[mx - 10, by], [mx + sw + 10, by + 14]], { w: 2.4, col: '#3a1a0a', pass2: false }); } }
    ell(0, 52, 230, 10, { wash: '#ffd090', washA: 0.4, line: false }); pop();
    push(1180, 900, 1); const cl = blob([[-200, 0], [-120, -170], [-20, -230], [120, -200], [200, 0]], { wash: '#2a1a24', washA: 1, w: 2, col: '#0a0408', key: 37958 }); shadeG(cl.path, -200, 0, 200, 0, '#000000', 0.3);
    for (const [px, ph] of [[-60, 220], [60, 180]]) { pencil(spline([[px, -200], [px - 10, -200 - ph * 0.5], [px + 20, -200 - ph]], false, 6), { w: 8, col: '#1a0e10', pass2: false }); for (let k = 0; k < 3; k++) ell(px + 20 - k * 40, -200 - ph + k * 40, 70, 20, { wash: '#1a2418', washA: 1, w: 1.6, col: '#050805' }); } pop();
    for (let i = 0; i < 4; i++) { const bx = (t * 50 + i * 240) % 1300 - 100, by = 520 + i * 40 + Math.sin(t * 2 + i) * 20, fl = Math.sin(t * 8 + i) * 8; pencil([[bx - 16, by - fl], [bx, by], [bx + 16, by - fl]], { w: 2.4, col: '#2a1a2a', pass2: false }); }
  }
  function hall(t) {                                                // зал: столбы, свес крыши, свёрнутые бамбуковые шторы, веранда, бронзовый фонарь, ширма с волнами, татами
    const fl = poly([[-500, 1080], [1600, 1080], [1800, 1900], [-700, 1900]], { wash: '#c8b07a', washA: 1, w: 2, col: '#3a2a10', key: 37960 }); shadeG(fl.path, 0, 1080, 0, 1700, '#5a4020', 0.4); hatch(fl.path, fl.bb, { gap: 7, a: 0.13, col: '#5a4020', ang: 0.04, key: 37959, w: 1.1 });
    for (let i = 0; i < 6; i++) pencil([[-500, 1080 + i * 40 + i * i * 6], [1600, 1080 + i * 40 + i * i * 6]], { w: 1.4, col: '#7a5a30', a: 0.55, pass2: false });
    for (let i = 0; i < 4; i++) { const ty = 1300 + i * 150; pencil([[-600, ty], [1700, ty]], { w: 7, col: '#2a1a0a', a: 0.85, pass2: false }); } for (let i = 0; i < 6; i++) pencil([[-200 + i * 340, 1300], [-300 + i * 380, 1900]], { w: 6, col: '#2a1a0a', a: 0.8, pass2: false });
    for (const cx of [100, 1000]) { const c = rect(cx - 34, -300, 68, 1390, { wash: '#5a3a22', washA: 1, w: 2.6, col: '#140804', key: 37961 + cx }); shadeG(c.path, cx - 34, 0, cx + 34, 0, '#140804', 0.55); hatch(c.path, c.bb, { gap: 6, a: 0.2, col: '#140804', ang: 1.55, key: 37962 + cx, w: 1.2 }); }
    const ev = poly([[-500, 180], [1600, 180], [1600, 60], [-500, 60]], { wash: '#3a2414', washA: 1, w: 3, col: '#0a0402', key: 37963 }); shadeG(ev.path, 0, 60, 0, 180, '#000000', 0.4); for (let i = 0; i < 26; i++) rect(-480 + i * 80, 170, 30, 26, { wash: '#4a2e1a', washA: 1, w: 1.4, col: '#0a0402' });
    for (let i = 0; i < 2; i++) { const bx = 150 + i * 470; const bl = rect(bx, 200, 400, 90, { wash: '#b8944a', washA: 1, w: 2, col: '#3a2408', key: 37965 + i }); for (let k = 0; k < 14; k++) pencil([[bx, 206 + k * 6], [bx + 400, 206 + k * 6]], { w: 1, col: '#6a4a18', a: 0.6, pass2: false }); for (const px of [bx + 70, bx + 330]) pencil([[px, 196], [px, 300]], { w: 3, col: '#a02a1a', pass2: false }); }
    push(560, 196, 1); pencil([[0, 0], [0, 70]], { w: 3, col: '#2a2a2a', pass2: false }); const ln = poly([[-34, 70], [34, 70], [26, 140], [-26, 140]], { wash: '#5a6a4a', washA: 1, w: 2.4, col: '#1a2010', key: 37967 }); shadeG(ln.path, -34, 0, 34, 0, '#1a2010', 0.45); poly([[-46, 70], [0, 46], [46, 70]], { wash: '#3a4a2a', washA: 1, w: 2, col: '#0a1008' }); for (let k = 0; k < 3; k++) rect(-20 + k * 14, 90, 8, 30, { wash: '#ffd890', washA: 0.9, line: false }); glow(0, 105, 70, 'rgba(255,200,120,1)', 0.45); pop();
    const ver = rect(-500, 1040, 2100, 42, { wash: '#6a4a2a', washA: 1, w: 2.2, col: '#1a0a04', key: 37968 }); shadeG(ver.path, 0, 1040, 0, 1082, '#000000', 0.35); for (let i = 0; i < 30; i++) pencil([[-480 + i * 72, 1042], [-480 + i * 72, 1080]], { w: 1.4, col: '#2a1a0a', a: 0.6, pass2: false });
    push(-40, 1090, 1); for (let p = 0; p < 4; p++) { const pp = rect(p * 110, -330, 110, 330, { wash: '#e8d8a8', washA: 1, w: 2, col: '#3a2a10', key: 37970 + p }); shadeG(pp.path, p * 110, 0, p * 110 + 110, 0, '#8a6a30', 0.3);
      for (let w = 0; w < 3; w++) pencil(spline([[p * 110 + 6, -240 + w * 60], [p * 110 + 40, -262 + w * 60], [p * 110 + 70, -236 + w * 60], [p * 110 + 104, -258 + w * 60]], false, 6), { w: 3, col: '#2a5a8a', a: 0.8, pass2: false }); ell(p * 110 + 60, -300, 16, 16, { wash: '#c8a040', washA: 0.9, line: false }); } pop();
  }
  function court(t) {                                               // сёгун за столиком (похмелье → бодрость), слуга с веером, токкури и чарки, поднос
    const cu = cured(t), d = drinkK(t), fan = Math.sin(t * (cu ? 4 : 10)) * 0.4;
    human(480, 1290, 0.9, t, { body: '#6a5a3a', bodyD: '#3a2a18', legs: '#3a2a18', hair: '#1a1410', face: cu ? 'smile' : 'calm', armL: 'hold', armR: 'wave', seed: 37985, flip: -1 }); jpHat(480, 1290, 0.9, 'mage', null, -1);
    push(480 - (96 + Math.sin(t * 10 + 37985) * 14) * 0.9, 1290 - 308 * 0.9, 0.9, fan); pencil([[0, 0], [0, -30]], { w: 5, col: '#5a3a1a', pass2: false }); const fa = ell(0, -70, 50, 44, { wash: '#e8d0a0', washA: 1, w: 2, col: '#5a3a10', key: 37986 }); shadeG(fa.path, -50, 0, 50, 0, '#8a6a30', 0.3); ell(0, -70, 22, 22, { wash: '#c8201a', washA: 1, line: false }); for (let k = -3; k <= 3; k++) pencil([[0, -30], [k * 14, -108]], { w: 1, col: '#8a6a30', a: 0.6, pass2: false }); pop();
    push(345, 1180, 0.95); const dais = rect(-240, 0, 480, 60, { wash: '#7a5a2a', washA: 1, w: 2.4, col: '#1a0a04', key: 37975 }); shadeG(dais.path, -240, 0, 240, 0, '#000000', 0.35); rect(-250, -8, 500, 14, { wash: '#1a1a1a', washA: 1, w: 1.6 }); for (let k = 0; k < 8; k++) pencil([[-230 + k * 60, 0], [-230 + k * 60, 60]], { w: 1.2, col: '#3a2a10', a: 0.5, pass2: false }); pop();
    push(345, 1330, 1.1); const zb = blob([[-110, -10], [-100, -40], [100, -40], [110, -10], [90, 6], [-90, 6]], { wash: '#8a2a3a', washA: 1, w: 2.2, col: '#2a0a10', key: 37974 }); shadeG(zb.path, -110, 0, 110, 0, '#2a0a10', 0.4); for (const cx of [-90, 90]) ell(cx, -18, 8, 8, { wash: '#c8a040', washA: 1, w: 1 }); pop();
    human(345, 1330, 1.1, t, { body: '#2a3a6a', bodyD: '#121a3a', legs: '#121a3a', hair: '#1a1410', long: true, face: cu ? 'grin' : d > 0.2 ? 'calm' : 'angry', armL: cu ? 'up' : handed(t) ? 'hold' : 'hips', armR: cu ? 'up' : handed(t) ? 'hold' : 'down', seed: 37976, trim: '#c8a040' });
    push(345, 1330, 1.1); const hy = -284; const eb = poly([[-34, hy - 40], [-28, hy - 130], [10, hy - 150], [30, hy - 120], [34, hy - 40]], { wash: '#141418', washA: 1, w: 2.2, col: '#000000', key: 37977 }); shadeG(eb.path, -34, 0, 34, 0, '#3a3a44', 0.4); pencil([[-30, hy - 52], [32, hy - 52]], { w: 3, col: '#3a3a44', pass2: false });
    if (!cu) { const tw = rect(-50, hy - 46, 100, 30, { wash: '#f4f4ec', washA: 1, w: 2, col: '#5a5a5a' }); for (let k = 0; k < 4; k++) pencil([[-40 + k * 24, hy - 40], [-40 + k * 24, hy - 22]], { w: 1, col: '#9a9a9a', pass2: false }); for (let k = 0; k < 3; k++) { const dy = ((t * 60 + k * 20) % 60); ell(-30 + k * 30, hy - 18 + dy, 3, 4, { wash: '#a8d0f0', washA: 0.8 * (1 - dy / 60), line: false }); }
      if (d < 0.3) for (let k = 0; k < 3; k++) { const a = t * 3 + k * 2.1; pencil(spline([[Math.cos(a) * 30, hy - 90 + Math.sin(a) * 10], [Math.cos(a + 1) * 22, hy - 100 + Math.sin(a + 1) * 8], [Math.cos(a + 2) * 12, hy - 96], [0, hy - 94]], false, 6), { w: 2.4, col: '#6a8a3a', a: 0.8, pass2: false }); }
      glow(0, hy + 10, 50, 'rgba(160,200,120,1)', 0.25 * (1 - d)); }
    else { const q = clamp((t - EV.es_hang) / 0.6); push(80 + q * 120, hy - 40 + q * 180 - q * q * 60, 1, q * 4); rect(-44, -11, 88, 22, { wash: '#f4f4ec', washA: 1, w: 2, col: '#5a5a5a' }); pop(); for (let k = 0; k < 6; k++) { const a = k * 1.05 + t * 2; glow(Math.cos(a) * 80, hy - 20 + Math.sin(a) * 40, 14, 'rgba(255,240,180,1)', 0.6 * (1 - q * 0.5)); } }
    if (handed(t)) { const by = lerp(-150, hy + 40, d), bx = lerp(0, 0, d); matchaBowl(bx, by, 0.32, t, { key: 37978, white: 0, rot: -d * 0.6 }); if (d > 0.5) for (let s2 = 0; s2 < 2; s2++) { const qq = (t * 0.8 + s2 / 2) % 1; pencil([[bx - 10 + s2 * 20, by - 30 - qq * 50], [bx - 6 + s2 * 20, by - 60 - qq * 50]], { w: 3, col: '#ffffff', a: 0.4 * (1 - qq), pass2: false }); } }
    pop();
    push(345, 1330, 1.1); const lt = rect(-200, -120, 400, 26, { wash: '#2a0a0a', washA: 1, w: 2.4, col: '#000000', key: 37979 }); shadeG(lt.path, -200, 0, 200, 0, '#000000', 0.3); pencil([[-196, -116], [196, -116]], { w: 2, col: '#c8a040', a: 0.7, pass2: false }); for (const lx of [-180, 170]) rect(lx, -94, 16, 94, { wash: '#1a0606', washA: 1, w: 1.6 });
    for (const [tx, ang, k] of [[-150, 1.4, 0], [-110, 0, 1], [140, -1.3, 2]]) { push(tx, -130, 1.5, ang); const tk = blob([[-14, 0], [-20, -30], [-8, -56], [-8, -70], [8, -70], [8, -56], [20, -30], [14, 0]], { wash: '#e8e0cc', washA: 1, w: 2, col: '#4a4030', key: 37980 + k }); shadeG(tk.path, -20, 0, 20, 0, '#8a7a5a', 0.4); pencil([[-16, -34], [16, -34]], { w: 3, col: '#2a4a8a', pass2: false }); pop(); }
    for (const sx of [-40, 60]) { ell(sx, -128, 26, 8, { wash: '#a02a1a', washA: 1, w: 1.6, col: '#2a0a04' }); } pop();
  }
  function front(t) {                                               // передний план: край бамбуковой шторы сверху, сосновая ветка, курильница с дымом, коробочка для чая
    push(-120, -40, 1.4); const sb = rect(0, 0, 360, 240, { wash: '#a8844a', washA: 1, w: 2.4, col: '#2a1a08', key: 37990 }); for (let k = 0; k < 38; k++) pencil([[0, 4 + k * 6], [360, 4 + k * 6]], { w: 1.2, col: '#5a3a14', a: 0.6, pass2: false }); pencil([[0, 240], [360, 240]], { w: 8, col: '#3a2210', pass2: false }); for (const px of [80, 280]) pencil([[px, 240], [px + 4, 300]], { w: 3, col: '#a02a1a', pass2: false }); pop();
    push(1160, 60, 1.4, 0.3); pencil(spline([[0, 0], [-120, 60], [-260, 40], [-380, 100]], false, 8), { w: 18, col: '#1a0e08', pass2: false }); for (let k = 0; k < 6; k++) { const nx = -60 - k * 56, ny = 40 + Math.sin(k) * 30; for (let n = 0; n < 9; n++) { const a = -1.4 + n * 0.35; pencil([[nx, ny], [nx + Math.cos(a) * 40, ny + Math.sin(a) * 40]], { w: 2.4, col: '#1a2a14', pass2: false }); } } pop();
    push(-30, 1860, 1.3); const ib = blob([[-80, 0], [-90, -60], [-60, -90], [60, -90], [90, -60], [80, 0]], { wash: '#5a4a3a', washA: 1, w: 2.4, col: '#140a04', key: 37992 }); shadeG(ib.path, -90, 0, 90, 0, '#000000', 0.4); for (const lx of [-60, 0, 60]) pencil([[lx, 0], [lx, 24]], { w: 8, col: '#3a2a1a', pass2: false });
    for (let s2 = 0; s2 < 3; s2++) { const q = (t * 0.3 + s2 / 3) % 1; pencil(spline([[0, -90], [Math.sin(t + s2) * 30, -160 - q * 100], [Math.sin(t * 1.3 + s2) * 50, -240 - q * 160]], false, 6), { w: 6, col: '#e8e0e8', a: 0.3 * (1 - q), pass2: false }); } pop();
    push(1180, 1880, 1.3); const bx = rect(-90, -110, 180, 110, { wash: '#1a1010', washA: 1, w: 2.4, col: '#000000', key: 37994 }); shadeG(bx.path, -90, 0, 90, 0, '#000000', 0.3); pencil(spline([[-60, -60], [-20, -80], [20, -50], [60, -70]], false, 5), { w: 3, col: '#c8a040', pass2: false }); pop();
  }
  WORLD.eisai = (t, u, cat) => {
    lay(14, () => { back(t); haze('#ffb080', 0.08); });
    lay(5, () => { hall(t); shaft(700, 820, 520, 1400, 0.25, 'rgba(255,200,130,1)', 0.16); motes(22, [200, 700, 1000, 1300], '#ffe0a8', t, 37996, { sp: 6, sz: 3, a: 0.55, wob: 24 }); });
    lay(3, () => { court(t); });
    lay(1, () => { lightPool(640, 1560, 600, 130, 'rgba(255,190,120,1)', 0.38); cat(); castShadow(760, 1660, 240, 160, 1.9, 0.26); });
    lay(0.7, () => { front(t); moodDark(560, 1000, 620, 1500, '#1a0a14', 0.32); });
  };
  DIR.eisai = {
    outfit: 'zenA', light: { side: 1, rim: '#ffb070' }, grade: ['#ffb070', 0.06],
    act: () => [[S0.eisai, 'talk'], [EV.es_carry, 'proud'], [EV.es_med, 'smug'], [EV.es_cure, 'talk'], [EV.es_shogun, 'sideeye'], [EV.es_hang, 'wink']],
    pose: (t, u, b) => { const up = t > EV.es_carry - 0.15 && t < EV.es_cure - 0.2, give = t > EV.es_cure - 0.2 && !handed(t);
      return Object.assign(b, { x: 775, y: 1650, s: 1.15, flip: true, look: give || handed(t) ? [-0.8, 0.2] : [-0.3, 0.25], hand: up ? [165, -300] : give ? [175, -250] : handed(t) ? [130, -235] : [150, -215], handF: [-120, -205], prop: t < EV.es_cure - 0.2 ? 'pouchP' : give ? 'bowlP' : undefined, nod: t > EV.es_monk && t < EV.es_monk + 0.5, tailUp: cured(t) }); },
    afterCat: (t, u, P) => { if (t > EV.es_med - 0.1 && t < EV.es_cure) { const q = t - EV.es_med + 0.1; for (let i = 0; i < 9; i++) { const r = rng(37997 + i), x = P.x - 165 * P.s + (r() - 0.5) * 60 - q * 40 * r(), y = P.y - 300 * P.s + q * 160 * (0.5 + r()) + Math.sin(t * 4 + i) * 10; teaLeaf(x, y, 0.16, t * 2 + i, {}); } } },
    hud: t => { if (t > EV.es_once - 0.1) { const k = popK(t, EV.es_once - 0.1, 0.35); push(310, 760, k, -0.04); rect(-80, -32, 160, 64, { wash: '#f4ecd8', washA: 1, w: 2.4, col: '#3a2a1a' }); txt('1214', 0, 16, 44, { font: 'Osw', col: '#a02a1a', align: 'center' }); pop(); hudBox('1214', 230, 728, 390, 792); } },
    cam: () => [[S0.eisai, 600, 1180, 0.24], [EV.es_med, 580, 1190, 0.27], [EV.es_shogun, 540, 1180, 0.3], [EV.es_hang + 0.4, 560, 1170, 0.31]]
  };
  TRANS_IN.eisai = { a: 0.1, b: 0.65, runA: 1, fx(k, t, A, B) {     // реечный парус джонки проходит справа налево: за ним — новый кадр
    const e = sm(k), sx = lerp(1300, -760, e), sw = 560;
    drawBuf(A, 1, 540, 960); const top = x => lerp(170, -40, clamp((x - sx) / sw)), mx = sx + sw * 0.45;
    const p = new Path2D(); p.moveTo(mx, 1990); p.lineTo(mx, top(mx) + 30); p.lineTo(sx + sw, -30); p.lineTo(1500, -60); p.lineTo(1500, 1990); p.closePath(); inPath(p, () => drawBuf(B, 1, 540, 960));
    scr(() => { const bulge = 40 + Math.sin(t * 3) * 10; const sl = new Path2D(); sl.moveTo(sx, top(sx)); sl.quadraticCurveTo(sx - bulge, 1000, sx + 20, 1980); sl.lineTo(sx + sw, 1980); sl.quadraticCurveTo(sx + sw - bulge, 960, sx + sw - 10, top(sx + sw)); sl.closePath();
      ctx.save(); ctx.fillStyle = '#a0482a'; ctx.fill(sl); ctx.clip(sl); vgrad(-40, 1980, ['#b85a32', '#8a3a20', '#6a2a14']); for (let b = 0; b < 11; b++) { const by = 60 + b * 180; pencil(spline([[sx - 60, by], [sx + sw * 0.5 - bulge, by + 60], [sx + sw + 60, by + 30]], false, 8), { w: 10, col: '#3a1a0a', pass2: false }); pencil(spline([[sx - 60, by + 10], [sx + sw * 0.5 - bulge, by + 70], [sx + sw + 60, by + 40]], false, 8), { w: 2, col: '#d8885a', a: 0.6, pass2: false }); }
      for (let pt = 0; pt < 3; pt++) { const r = rng(37998 + pt); rect(sx + 60 + r() * (sw - 200), 200 + r() * 1400, 90 + r() * 60, 70 + r() * 50, { wash: '#7a3018', washA: 0.6, w: 1.2, col: '#3a1408' }); }
      for (let i = 0; i < 40; i++) { const r = rng(37999 + i); pencil([[sx + r() * sw, r() * 1960], [sx + r() * sw + 30, r() * 1960]], { w: 1.4, col: '#5a2210', a: 0.4, pass2: false }); } ctx.restore();
      pencil([[sx - 30, top(sx) + 10], [sx + sw + 40, top(sx + sw) - 8]], { w: 16, col: '#3a2414', pass2: false }); pencil([[sx + sw + 14, -40], [sx + sw + 14, 1980]], { w: 14, col: '#3a2414', pass2: false }); pencil([[sx + sw + 10, -40], [sx + sw + 10, 1980]], { w: 3, col: '#7a5a3a', pass2: false }); for (let b = 0; b < 11; b++) pencil([[sx - 60 + 30, 60 + b * 180 + 10], [sx + sw + 300, 400 + b * 120]], { w: 2, col: '#2a1a0a', a: 0.7, pass2: false }); });
  } };
})();
