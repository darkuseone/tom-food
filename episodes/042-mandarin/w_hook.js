/* 042 — `hook`: «Апельсин — сын мандарина! Я видел тест ДНК. А кто же мать?» + «Откусим историю!»
   ВАУ-кадр: гигантский мандарин на весь экран трескается, брызги цедры, лепестки кожуры раскрываются цветком — внутри
   вместо долек младенец-апельсин в чепчике (на «сын»). Отъезд: это колыбель из кожуры в студии ток-шоу «ТЕСТ ДНК»: отец-мандарин
   вскакивает с кресла, на экране — четыре силуэта «КТО МАТЬ?», зал ахает. Том-ведущий машет конвертом («тест ДНК»), на «мать?»
   луч бежит по подозреваемым, на «Откусим» закидывает дольку в рот. Свет: софит сверху справа, холодный неон экрана — второй. */
(() => {
  EV.hk_son = wtw('h1', 'сын');
  EV.hk_out = wtw('h1', 'мандарина!') + 0.35;
  EV.hk_test = wtw('h1', 'видел');
  EV.hk_dna = wtw('h1', 'ДНК.');
  EV.hk_who = wtw('h1', 'мать?') - 0.1;
  EV.hk_bite = LS('h2') + 0.35;
  SHAKES.push([EV.hk_son, 0.25, 9], [EV.hk_who + 0.1, 0.2, 5]);
  KEYW.push('сын', 'ДНК.', 'мать?');

  const outK = t => sm(clamp((t - EV.hk_out) / 0.85)), openK = t => 0.025 + 0.02 * Math.sin(t * 40) * clamp(1 - t * 3) + 0.95 * sm(clamp((t - 0.3) / 0.8));
  const SUS = [['lemon', 'ЛИМОН'], ['grapefruit', 'ГРЕЙПФРУТ'], ['clementine', 'КЛЕМЕНТИН'], ['pomelo', '???']];
  function baby(r, t, k) {                                                  // младенец-апельсин: чепчик с рюшами, соска, румянец
    const pop0 = popK(t, EV.hk_son - 0.12, 0.4), s = 0.55 + 0.45 * pop0, cry = t > EV.hk_who; push(0, r * (0.12 - 0.2 * pop0), s, Math.sin(t * 3) * 0.06);
    citrus(0, 0, r * 0.62, t, { kind: 'orange', leaf: 0, stem: 0, face: cry ? 'cry' : t > EV.hk_out ? 'smile' : 'grin', look: [Math.sin(t * 1.4) * 0.5, -0.1], key: 42110 });
    const R = r * 0.62; const cp = blob([[-R * 0.98, -R * 0.28], [-R * 0.86, -R * 0.82], [0, -R * 1.2], [R * 0.86, -R * 0.82], [R * 0.98, -R * 0.28], [R * 0.5, -R * 0.62], [0, -R * 0.72], [-R * 0.5, -R * 0.62]], { wash: '#fffaf0', washA: 1, w: 2.4, col: '#6a5a78', key: 42112 }); shadeG(cp.path, R, 0, -R * 0.4, -R, '#b8b0d8', 0.5);
    for (let i = 0; i < 11; i++) { const a = 3.42 + i * 0.262; ell(Math.cos(a) * R * 0.99, Math.sin(a) * R * 0.72 - R * 0.06, R * 0.13, R * 0.12, { wash: i % 2 ? '#cfe8ff' : '#ffffff', washA: 1, w: 1.4, col: '#6a7a9a' }); } poly([[0, -R * 1.12], [-R * 0.26, -R * 1.34], [-R * 0.22, -R * 0.98]], { wash: '#4aa0e0', washA: 1, w: 1.6, col: '#1a4a7a' }); poly([[0, -R * 1.12], [R * 0.26, -R * 1.34], [R * 0.22, -R * 0.98]], { wash: '#4aa0e0', washA: 1, w: 1.6, col: '#1a4a7a' });
    if (!cry && t > EV.hk_out) { ell(0, R * 0.44, R * 0.2, R * 0.15, { wash: '#4aa0e0', washA: 1, w: 2, col: '#1a4a7a' }); ell(0, R * 0.44, R * 0.09, R * 0.09, { wash: '#ffffff', washA: 1, w: 2, col: '#1a4a7a' }); } pop();
  }
  function studio(t) {                                                      // дальний план: занавес, фермы с лампочками, прожекторы
    vgrad(-900, 1700, ['#0e0a2a', '#2a1650', '#5a2060', '#2a1238']); for (let i = 0; i < 22; i++) { const x = -700 + i * 120, w = 70 + (i % 3) * 14; const c = poly([[x, -900], [x + w, -900], [x + w + Math.sin(t * 0.6 + i) * 6, 1500], [x - 8, 1500]], { wash: i % 2 ? '#7a1e5a' : '#5a1650', washA: 0.85, line: false, key: 42120 + i }); shadeG(c.path, x + w, 0, x, 0, '#1a0828', 0.7); }   // складки занавеса
    for (const y of [180, 236]) pencil([[-700, y], [1800, y]], { w: 8, col: '#1a1a2a', pass2: false }); for (let i = 0; i < 26; i++) { pencil([[-700 + i * 96, 180], [-652 + i * 96, 236], [-604 + i * 96, 180]], { w: 4, col: '#2a2a3e', pass2: false }); const on = (Math.floor(t * 6) + i) % 3 === 0; ell(-690 + i * 96, 250, 9, 9, { wash: on ? '#fff2b0' : '#c87a2a', washA: 1, line: false }); }
    for (let i = 0; i < 4; i++) { push(60 + i * 330, 262, 1, Math.sin(t * 1.1 + i) * 0.2); rect(-24, 0, 48, 56, { wash: '#22222e', washA: 1, w: 2, col: '#08080e' }); ell(0, 58, 24, 8, { wash: ['#ffe0a0', '#8ae0ff', '#ffb0e0', '#ffe0a0'][i], washA: 1, line: false }); shaft(0, 58, 210, 1200, 0, ['rgba(255,220,150,1)', 'rgba(120,210,255,1)', 'rgba(255,150,220,1)', 'rgba(255,220,150,1)'][i], 0.09); pop(); }
  }
  function screen(t) {                                                      // экран: «КТО МАТЬ?», 4 силуэта; луч бежит, на «мать?» — все трясутся
    const run = t > EV.hk_who ? Math.floor((t - EV.hk_who) * 7) % 4 : Math.floor(t * 1.5) % 4; push(560, 700, 1, 0); const f = rect(-440, -210, 880, 430, { wash: '#14283e', washA: 1, w: 12, col: '#e8b53a', key: 42140 }); shadeG(f.path, 0, 220, 0, -210, '#2a78a0', 0.6); for (let i = 0; i < 15; i++) pencil([[-434, -200 + i * 29], [434, -200 + i * 29]], { w: 1.2, col: '#6ad0ff', a: 0.16, pass2: false });
    for (let i = 0; i < 30; i++) { const a = i / 30, x = a < 0.33 ? -440 + a / 0.33 * 880 : a < 0.5 ? 440 : a < 0.83 ? 440 - (a - 0.5) / 0.33 * 880 : -440, y = a < 0.33 ? -210 : a < 0.5 ? -210 + (a - 0.33) / 0.17 * 430 : a < 0.83 ? 220 : 220 - (a - 0.83) / 0.17 * 430; ell(x, y, 9, 9, { wash: (Math.floor(t * 8) + i) % 2 ? '#fff6c0' : '#e8783a', washA: 1, line: false }); }
    txt('КТО МАТЬ?', 0, -118, 88, { font: 'Osw', col: '#fff2c8', align: 'center' });
    SUS.forEach(([k, n], i) => { const x = -318 + i * 212, hot = i === run; rect(x - 92, -84, 184, 260, { wash: hot ? '#ffd86a' : '#1c3e5a', washA: 1, w: 3, col: '#0a1420', key: 42150 + i }); push(x, 34, 1, t > EV.hk_who ? Math.sin(t * 22 + i) * 0.05 : 0); const K = CITR[k]; const sl = k === 'lemon' ? [[-84, 0], [-56, -40], [0, -60], [56, -40], [84, 0], [56, 40], [0, 60], [-56, 40]] : ellPts(0, 0, 66 * K.rx, 66 * K.ry, 0, 0, 12); blob(sl, { wash: hot ? '#3a2408' : '#0a1828', washA: 1, w: 2, col: '#000000' }); txt('?', 0, 28, 84, { font: 'Osw', col: hot ? '#ffe89a' : '#5aa8d0', align: 'center' }); pop(); txt(n, x, 158, fitSize(n, 32, 'Osw', 160), { font: 'Osw', col: hot ? '#3a2408' : '#a8dcf4', align: 'center' }); }); pop();
  }
  function crowd(t) {                                                       // зал: ряды зрителей по бокам, реакции
    const g = t > EV.hk_who ? 'shock' : t > EV.hk_out ? 'grin' : 'smile'; const C = ['#4a6a9a', '#9a4a5a', '#5a8a5a', '#b88a3a', '#7a5a9a', '#3a7a8a'];
    for (let j = 0; j < 2; j++) for (let i = 0; i < 9; i++) { const x = -320 + i * 210 + j * 100, y = 1400 + j * 100; human(x, y, 0.95, t, { body: C[(i + j * 2) % 6], legs: '#22222e', hair: ['#2a1a10', '#6a4a2a', '#c8a060', '#1a1a1a', '#8a8a8a'][(i * 2 + j) % 5], face: (i + j) % 4 === 3 && g === 'shock' ? 'grin' : g, armL: t > EV.hk_who && i % 2 ? 'up' : 'down', armR: i % 3 === 0 && t > EV.hk_out ? 'wave' : 'hold', seed: 42160 + i + j * 10, flip: i > 4 ? -1 : 1 }); }
    for (let j = 0; j < 2; j++) rect(-700, 1360 + j * 110, 2500, 34, { wash: '#2a1440', washA: 1, w: 2, col: '#0a0414' });   // спинки рядов
  }
  function father(t) {                                                      // отец-мандарин в кресле: вскакивает на «сын», на «мать?» ищет глазами; микрофон-петличка, галстук
    const jump = t > EV.hk_out + 0.5 && t < EV.hk_out + 1.1 ? Math.abs(Math.sin((t - EV.hk_out - 0.5) * 10)) * 26 : 0; push(306, 1196, 1); const bk = blob([[-150, 160], [-160, -60], [-110, -170], [0, -196], [110, -170], [160, -60], [150, 160]], { wash: '#1e7a72', washA: 1, w: 3, col: '#062a28', key: 42200 }); shadeG(bk.path, 150, 100, -60, -100, '#083a38', 0.6);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) ell(-70 + i * 70, -120 + j * 70, 6, 6, { wash: '#e8b53a', washA: 1, w: 1, col: '#5a3a08' }); citrus(0, -10 - jump, 108, t, { face: t > EV.hk_who ? 'shock' : t > EV.hk_out ? 'proud' : 'smile', look: t > EV.hk_who ? [Math.sin(t * 7), -0.4] : [0.7, 0.4], leaf: 2, limbs: t > EV.hk_out + 0.4 && t < EV.hk_who ? 'wave' : 'hips', key: 42210,
      deco: r => { poly([[0, r * 0.72], [-r * 0.24, r * 0.6], [-r * 0.24, r * 0.86]], { wash: '#2a3a8a', washA: 1, w: 1.8, col: '#0a1030' }); poly([[0, r * 0.72], [r * 0.24, r * 0.6], [r * 0.24, r * 0.86]], { wash: '#2a3a8a', washA: 1, w: 1.8, col: '#0a1030' }); } });
    for (const k of [-1, 1]) { const a = rect(k * 150 - 34, 30, 68, 150, { wash: '#258c82', washA: 1, w: 2.6, col: '#062a28', key: 42204 + k }); shadeG(a.path, 0, 180, 0, 30, '#0a4440', 0.5); } const st = rect(-150, 118, 300, 70, { wash: '#1e7a72', washA: 1, w: 2.6, col: '#062a28' }); shadeG(st.path, 0, 188, 0, 118, '#062a28', 0.6); push(0, -196, 1); rect(-62, -20, 124, 42, { wash: '#fff2d0', washA: 1, w: 2, col: '#3a2408' }); if (t > 2.2) hudBox('hk_dad', -62, -20, 62, 22); txt('ОТЕЦ', 0, 13, 36, { font: 'Osw', col: '#c8241e', align: 'center' }); pop(); pop();
  }
  function stage(t) {                                                       // пол студии: глянец, звезда, круг софита, тумба
    const f = rect(-700, 1440, 2500, 800, { wash: '#3a1c4e', washA: 1, w: 3, col: '#12061c', key: 42220 }); shadeG(f.path, 0, 1440, 0, 2000, '#120618', 0.7); hatch(f.path, f.bb, { gap: 16, a: 0.12, col: '#b070d0', ang: 0.04, key: 42221, w: 1.4 }); lightPool(560, 1560, 520, 130, 'rgba(255,220,160,1)', 0.4);
    for (let i = 0; i < 12; i++) { const a = i * 0.5236; pencil([[560 + Math.cos(a) * 130, 1600 + Math.sin(a) * 34], [560 + Math.cos(a) * 460, 1600 + Math.sin(a) * 120]], { w: 3, col: '#e8b53a', a: 0.5, pass2: false }); }
    push(430, 1590, 1); const p = poly([[-112, 0], [112, 0], [92, -150], [-92, -150]], { wash: '#e8b53a', washA: 1, w: 3, col: '#4a2c04', key: 42224 }); shadeG(p.path, 112, 0, -60, 0, '#8a5a0a', 0.6); for (let i = 0; i < 5; i++) pencil([[-86 + i * 43, -146], [-104 + i * 52, -4]], { w: 2, col: '#8a5a0a', a: 0.7, pass2: false }); ell(0, -150, 98, 22, { wash: '#ffe08a', washA: 1, w: 3, col: '#4a2c04' }); pop();
  }
  function cradle(t) {                                                      // мандарин-герой: во весь экран → колыбель на тумбе
    const q = outK(t), k = openK(t), bg = 1 - sm(clamp(q * 1.5)); if (bg > 0) scr(() => { ctx.globalAlpha = bg; const g = ctx.createRadialGradient(540, 1000, 80, 540, 1000, 1250); g.addColorStop(0, '#d8661a'); g.addColorStop(0.45, '#7a2408'); g.addColorStop(1, '#1a0604'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); ctx.globalAlpha = 1; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + t * 0.12; ctx.save(); ctx.globalAlpha = bg * 0.12; ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.moveTo(540, 1040); ctx.lineTo(540 + Math.cos(a) * 1500, 1040 + Math.sin(a) * 1500); ctx.lineTo(540 + Math.cos(a + 0.2) * 1500, 1040 + Math.sin(a + 0.2) * 1500); ctx.fill(); ctx.restore(); } });
    const x = lerp(590, 430, q), y = lerp(1236, 1392, q), r = lerp(262, 92, q) * (1 + 0.02 * Math.sin(t * 5)); if (bg > 0.3) { citLeaf(x + 12, y - r * 0.98 - 60 * k, 3.2, -0.6, 42230); citLeaf(x - 8, y - r * 0.98 - 60 * k, 2.6, 3.6, 42231); }
    peelBloom(x, y, r, k, t, { key: 42240, inside: rr => { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; mandSeg(Math.cos(a) * rr * 0.56, Math.sin(a) * rr * 0.46, rr / 170, a + 1.571, { key: 42250 + i }); } baby(rr, t, k); } });
    sprayZest(x - r * 0.3, y - r * 0.6, t, -0.12, 0.8, { ang: -1.9, len: 420, n: 44 }); sprayZest(x + r * 0.5, y - r * 0.4, t, 0.3, 0.8, { ang: -0.9, len: 460, n: 44, key: 60 });
    if (t > EV.hk_out + 0.7) { push(430, 1492, 1); rect(-74, -22, 148, 46, { wash: '#fff2d0', washA: 1, w: 2, col: '#3a2408' }); hudBox('hk_kid', -74, -22, 74, 24); txt('АПЕЛЬСИН', 0, 13, fitSize('АПЕЛЬСИН', 36, 'Osw', 132), { font: 'Osw', col: '#1a5a9a', align: 'center' }); pop(); }
  }
  function front(t) {                                                       // передний план: телекамера, головы зала, конфетти
    push(20, 1690, 1.3); rect(-120, -110, 190, 130, { wash: '#22242e', washA: 1, w: 3, col: '#06060a', key: 42270 }); ell(76, -46, 40, 44, { wash: '#3a4050', washA: 1, w: 3, col: '#06060a' }); ell(82, -46, 24, 27, { wash: '#6ab0e0', washA: 1, w: 2, col: '#06060a' }); ell(-92, -128, 34, 34, { wash: '#2e303c', washA: 1, w: 3, col: '#06060a' }); ell(-10, -132, 40, 40, { wash: '#2e303c', washA: 1, w: 3, col: '#06060a' }); if (Math.floor(t * 2) % 2) ell(46, -96, 8, 8, { wash: '#ff3a2a', washA: 1, line: false }); pop();
    for (let i = 0; i < 4; i++) ell(840 + i * 130, 1800 + (i % 2) * 24, 70, 84, { wash: ['#1a0e26', '#241434', '#160a20', '#201030'][i], washA: 1, line: false });
  }
  WORLD.hook = (t, u, cat) => {
    lay(18, () => { studio(t); haze('#3a1a5a', 0.06); });
    lay(4.4, () => { screen(t); });
    lay(2.8, () => { crowd(t); haze('#2a1040', 0.08); });
    lay(1.35, () => { father(t); });
    lay(1, () => { stage(t); if (outK(t) > 0.5) { cat(); castShadow(710, 1665, 250, 170, 0.6, 0.32); } });
    lay(0.72, () => { front(t); });
    moodDark(560, 1080, 520, 1250, '#0c0420', 0.5); motes(16, [150, 500, 950, 1500], '#ffe0b0', t, 42290, { sp: 0.4, sz: 2.4, a: 0.45, wob: 20 });
    lay(1, () => { cradle(t); });
  };
  DIR.hook = {
    outfit: 'showM', light: { side: 1, rim: '#ffe0b0' }, grade: ['#ff9a60', 0.05],
    act: () => [[0, 'grin'], [EV.hk_test - 0.15, 'smug'], [EV.hk_dna, 'proud'], [EV.hk_who - 0.4, 'suspicious'], [EV.hk_who + 0.1, 'shock'], [LS('h2') - 0.05, 'grin']],
    pose: (t, u, b) => { const env = t < LS('h2') - 0.15, who = t > EV.hk_who - 0.5 && env, seg = !env && t < EV.hk_bite + 0.25;
      return Object.assign(b, { x: 712, y: 1650, s: 1.15, flip: true, look: who ? [0, 0] : env ? [-0.4, 0] : [-0.2, -0.3], hand: who ? [130, -300] : env ? [128, -262 + Math.sin(t * 9) * 8] : t < EV.hk_bite ? [110, -300] : [70, -330], handF: who ? [-140, -310] : [-105, -190],
        prop: env ? 'envP' : seg ? 'segP' : null, propAng: env ? Math.sin(t * 7) * 0.08 : 0.2, squash: t > EV.hk_bite && t < EV.hk_bite + 0.2 ? 0.05 : 0, tailUp: t > EV.hk_who }); },
    afterCat: (t, u, P) => { sprayZest(P.x - 60 * P.s, P.y - 340 * P.s, t, EV.hk_bite + 0.12, 0.6, { ang: 3.6, len: 220, n: 22, key: 120 }); },
    cam: () => [[0, 590, 1230, 0.36], [EV.hk_out, 590, 1210, 0.34], [EV.hk_out + 1.3, 575, 1165, 0.27], [EV.hk_who, 580, 1165, 0.29], [S1.hook, 600, 1170, 0.33]]
  };
})();
