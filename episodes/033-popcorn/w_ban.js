/* 033 — `ban`: «Но кинотеатры его гнали: хрустит, мусорит, портит бархатные ковры!»
   Кинодворец 1920-х: мраморное фойе, колонны с позолотой, хрустальная люстра, парадная лестница с красной бархатной дорожкой, афиши в рамах,
   касса с решёткой; дамы в шляпках-клош, джентльмены. Швейцар в ливрее с галунами преграждает путь Тому (котелок, бабочка — architect) с
   кульком попкорна; на стойке — табличка с перечёркнутым кульком. По словам: «гнали» — швейцар указывает на дверь; «хрустит» — Том хрустит,
   все оборачиваются; «мусорит» — хлопья сыплются на ковёр; «портит» — дама ахает; «бархатные ковры» — ворс ковра блестит, швейцар чистит
   щёткой. Главный свет — люстра (тёплый), второй — дневной свет из высоких окон. Переход В сцену: красные бархатные кулисы сходятся
   от краёв к центру — за ними уже фойе, а кромка — складки бархата с золотой бахромой. */
(() => {
  EV.bn_cin = wtw('s4', 'кинотеатры');
  EV.bn_chase = wtw('s4', 'гнали:');
  EV.bn_crunch = wtw('s4', 'хрустит,');
  EV.bn_litter = wtw('s4', 'мусорит,');
  EV.bn_ruin = wtw('s4', 'портит');
  EV.bn_carpet = wtw('s4', 'бархатные');
  SHAKES.push([EV.bn_crunch + 0.05, 0.1, 3]);
  KEYW.push('гнали:', 'ковры!');

  function lobby(t) {                                                     // дальний план: мраморные стены, колонны, высокие окна, лестница, люстра
    vgrad(-700, 1300, ['#3a2a1a', '#6a4a2a', '#8a6a44']);
    const w = rect(-800, -600, 2700, 1800, { wash: '#d8c8a8', washA: 1, line: false, key: 33901 }); hatch(w.path, bbOf([[-800, -600], [1900, 1200]]), { gap: 24, a: 0.1, col: '#8a7a5a', ang: 0.9, key: 33902, w: 1.2 });
    for (let i = 0; i < 6; i++) pencil(spline([[-700 + i * 450, -500], [-600 + i * 450, 200], [-680 + i * 450, 900]], false, 6), { w: 2, col: '#a89878', a: 0.5, pass2: false });
    for (const wx of [-300, 1400]) { push(wx, 300, 1); rect(-120, -500, 240, 700, { wash: '#c8e0f0', washA: 1, w: 5, col: '#5a4a2a' }); poly([[-120, -500], [0, -600], [120, -500]], { wash: '#c8e0f0', washA: 1, w: 5, col: '#5a4a2a' }); for (let i = 1; i < 4; i++) pencil([[-120, -500 + i * 175], [120, -500 + i * 175]], { w: 4, col: '#5a4a2a', pass2: false }); pencil([[0, -580], [0, 200]], { w: 4, col: '#5a4a2a', pass2: false }); pop(); shaft(wx, 0, 220, 1300, 0.35, 'rgba(255,248,220,1)', 0.1); }
    for (const cx of [140, 980]) { const c = rect(cx - 60, -500, 120, 1600, { wash: '#efe6d4', washA: 1, w: 3, col: '#7a6a4a', key: 33903 + cx }); shadeG(c.path, cx - 60, 0, cx + 60, 0, '#a8987a', 0.45); for (let i = 0; i < 5; i++) pencil([[cx - 40 + i * 20, -480], [cx - 40 + i * 20, 1080]], { w: 2, col: '#b8a888', a: 0.6, pass2: false }); rect(cx - 80, -520, 160, 50, { wash: '#d8a838', washA: 1, w: 3, col: '#6a4a10' }); rect(cx - 80, 1060, 160, 50, { wash: '#d8a838', washA: 1, w: 3, col: '#6a4a10' }); }
    push(560, 760, 1); for (let i = 0; i < 7; i++) { const sy = -i * 70, sw = 520 - i * 40; rect(-sw / 2, sy, sw, 70, { wash: '#efe6d4', washA: 1, w: 2, col: '#8a7a5a' }); rect(-sw / 4, sy, sw / 2, 70, { wash: '#a81a22', washA: 1, w: 1.6, col: '#5a0a10' }); } pop();
    for (const px of [-120, 1260]) { push(px, 560, 1); rect(-110, -160, 220, 300, { wash: '#d8a838', washA: 1, w: 4, col: '#6a4a10' }); rect(-90, -140, 180, 260, { wash: '#2a2a3a', washA: 1, w: 2 }); vgrad(-140, 120, ['#3a3a5a', '#8a6a8a'], 0.0);
      human(0, 100, 0.8, t, { body: px < 0 ? '#2a2a2a' : '#a8202a', legs: '#1a1a1a', hair: px < 0 ? '#1a1008' : '#d8a050', face: px < 0 ? 'calm' : 'smile', armL: 'down', armR: px < 0 ? 'hold' : 'wave', seed: 33905 + (px > 0 ? 1 : 0), hat: px < 0 ? 'merchant' : undefined, long: px > 0 ? 1 : 0 }); pop(); }
  }
  function chandelier(t) {                                                // люстра: ярусы с хрусталём, свечи-лампочки, лёгкое покачивание
    push(560, 120, 1, Math.sin(t * 0.8) * 0.02); pencil([[0, -700], [0, 0]], { w: 6, col: '#6a4a10', pass2: false });
    for (let k = 0; k < 3; k++) { const R = 260 - k * 70, y = 40 + k * 70; ell(0, y, R, 26, { wash: '#d8a838', washA: 1, w: 3, col: '#6a4a10' });
      for (let i = 0; i < 9 - k * 2; i++) { const x = -R + i * (2 * R) / (8 - k * 2); pencil([[x, y + 10], [x, y + 60 + Math.sin(t * 2 + i) * 2]], { w: 2, col: '#e8f0f8', a: 0.7, pass2: false }); blob([[x - 6, y + 60], [x, y + 50], [x + 6, y + 60], [x, y + 80]], { wash: '#f0f8ff', washA: 0.9, w: 1, col: '#8aa0b8' }); ell(x, y - 20, 7, 12, { wash: '#fff0c0', washA: 1, line: false }); } }
    glow(0, 80, 260, 'rgba(255,220,150,1)', 0.5); pop();
  }
  function people(t) {                                                    // средний план: швейцар, касса, дамы и джентльмены, табличка-пиктограмма
    push(1060, 1020, 1); rect(-150, -320, 300, 320, { wash: '#6a2a1a', washA: 1, w: 3, col: '#1a0a04' }); rect(-110, -280, 220, 160, { wash: '#f0d890', washA: 0.7, w: 2 }); for (let i = 0; i < 7; i++) pencil([[-110 + i * 36, -280], [-110 + i * 36, -120]], { w: 3, col: '#c8a040', pass2: false });
    human(0, -20, 0.9, t, { body: '#2a2a4a', legs: '#1a1a2a', hair: '#d8b070', face: t > EV.bn_crunch ? 'shock' : 'calm', armL: 'down', armR: 'down', seed: 33910, long: 1 }); rect(-160, -340, 320, 30, { wash: '#d8a838', washA: 1, w: 2 }); pop();
    const turn = t > EV.bn_crunch; human(-60, 1240, 1.2, t, { body: '#4a6a8a', legs: '#2a2a2a', hair: '#3a2010', face: t > EV.bn_ruin ? 'shock' : turn ? 'angry' : 'smile', armL: 'down', armR: t > EV.bn_ruin ? 'point' : 'hold', seed: 33912, long: 1, hat: 'cap', hatCol: '#c8341a' });
    human(150, 1260, 1.25, t, { body: '#2a2a2a', legs: '#1a1a1a', hair: '#1a1008', face: turn ? 'angry' : 'calm', armL: 'hold', armR: 'down', seed: 33913, hat: 'merchant', hatCol: '#1a1a1a', beard: 1 });
    push(470, 1260, 1); pencil([[0, 0], [0, -200]], { w: 8, col: '#d8a838', pass2: false }); rect(-70, -320, 140, 120, { wash: '#efe4cc', washA: 1, w: 3, col: '#6a4a10' }); paperBag(0, -224, 0.42, t, { key: 33914 }); pencil([[-54, -306], [54, -214]], { w: 10, col: '#a81a10', pass2: false }); pencil([[54, -306], [-54, -214]], { w: 10, col: '#a81a10', pass2: false }); pop();
  }
  function usher(t) {                                                     // ближний план: ковёр-дорожка, швейцар в ливрее со щёткой, хлопья на ковре
    const c = poly([[300, 1360], [820, 1360], [1400, 2000], [-300, 2000]], { wash: '#a81a22', washA: 1, w: 3, col: '#5a0a10', key: 33920 }); hatch(c.path, bbOf([[-300, 1360], [1400, 2000]]), { gap: 7, a: 0.2, col: '#5a0a10', ang: 1.4, key: 33921, w: 1 });
    pencil([[300, 1360], [-300, 2000]], { w: 10, col: '#d8a838', pass2: false }); pencil([[820, 1360], [1400, 2000]], { w: 10, col: '#d8a838', pass2: false });
    if (t > EV.bn_carpet) { const k = clamp((t - EV.bn_carpet) / 0.5); for (let i = 0; i < 8; i++) { const q = (t * 0.7 + i / 8) % 1; pencil([[300 + i * 90, 1500 + q * 300], [320 + i * 90, 1490 + q * 300]], { w: 3, col: '#ff8a8a', a: k * (1 - q), pass2: false }); } }
    const lit = t > EV.bn_litter ? clamp((t - EV.bn_litter) / 0.6) : 0; for (let i = 0; i < 9; i++) { const r = rng(33922 + i), fy = 1480 + r() * 120, q = clamp(lit * 1.4 - r() * 0.4); if (q <= 0) continue; popFlake(560 + (r() - 0.5) * 360, 1300 + (fy - 1300) * q, 0.5, r() * 6, 33930 + i); }
    const sweep = t > EV.bn_ruin ? Math.sin((t - EV.bn_ruin) * 9) * 40 : 0, point = t > EV.bn_chase && t < EV.bn_ruin;
    human(380, 1460, 1.4, t, { body: '#2a3a6a', legs: '#1a1a2a', hair: '#2a1a10', face: t > EV.bn_chase ? 'angry' : 'calm', armL: point ? 'point' : 'down', armR: t > EV.bn_ruin ? 'hold' : 'down', seed: 33940, hat: 'cap', hatCol: '#2a3a6a', trim: '#d8a838', beard: 1, flip: true });
    for (let i = 0; i < 4; i++) ell(340 + i * 0, 1180 + i * 40, 7, 7, { wash: '#d8a838', washA: 1, w: 1, col: '#6a4a10' });
    if (t > EV.bn_ruin) { push(300 + sweep, 1440, 1, -0.4); pencil([[0, 0], [0, 120]], { w: 8, col: '#6a4a2a', pass2: false }); rect(-40, 120, 80, 30, { wash: '#4a2a14', washA: 1, w: 2 }); for (let i = 0; i < 8; i++) pencil([[-36 + i * 10, 150], [-38 + i * 10, 180]], { w: 2, col: '#2a1a10', pass2: false }); pop(); }
    if (point) { const q = clamp((t - EV.bn_chase) / 0.3); push(150, 1040, q); poly([[0, 0], [60, -40], [60, -16], [120, -16], [120, 16], [60, 16], [60, 40]], { wash: '#2a8a4a', washA: 1, w: 2.4, col: '#0a3a1a' }); pop(); }
  }
  function front(t) {                                                     // передний план: латунные стойки с бархатным канатом, пальма в кадке
    for (const px of [-160, 360]) { push(px, 1960, 1.4); rect(-18, -300, 36, 300, { wash: '#d8a838', washA: 1, w: 2.4, col: '#6a4a10' }); ell(0, -310, 30, 30, { wash: '#d8a838', washA: 1, w: 2.4, col: '#6a4a10' }); ell(0, 0, 60, 16, { wash: '#b8902a', washA: 1, w: 2 }); pop(); }
    pencil(spline([[-160, 1540], [100, 1640], [360, 1540]], false, 8), { w: 26, col: '#8a1018', pass2: false }); pencil(spline([[-160, 1532], [100, 1630], [360, 1532]], false, 8), { w: 6, col: '#d84a4a', a: 0.6, pass2: false });
    push(1280, 1960, 1.4); poly([[-90, 0], [-110, -160], [110, -160], [90, 0]], { wash: '#8a5a2a', washA: 1, w: 3, col: '#3a1a08' }); for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.35 + Math.sin(t + i) * 0.03; pencil(spline([[0, -160], [Math.cos(a) * 120, -160 + Math.sin(a) * 220], [Math.cos(a) * 220, -100 + Math.sin(a) * 300]], false, 6), { w: 14, col: '#3a7a3a', pass2: false }); } pop();
  }
  WORLD.ban = (t, u, cat) => {
    lay(12, () => { lobby(t); haze('#f8e8c0', 0.06); });
    lay(4, () => { chandelier(t); });
    lay(2.6, () => { people(t); });
    lay(1, () => { const fl = rect(-800, 1330, 2700, 700, { wash: '#e8dcc4', washA: 1, w: 2, col: '#8a7a5a', key: 33950 }); for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) rect(-700 + i * 200, 1340 + j * 160, 200, 160, { wash: '#4a3a2a', washA: 0.5, line: false });
      lightPool(560, 1480, 700, 120, 'rgba(255,220,150,1)', 0.3); usher(t); cat(); castShadow(800, 1630, 260, 120, 0.6, 0.28); });
    lay(0.65, () => { front(t); motes(14, [0, 200, 1100, 1300], '#fff0c8', t, 33960, { sp: -2, sz: 3, a: 0.3, wob: 5 }); moodDark(560, 1000, 560, 1500, '#1a0a04', 0.3); });
  };
  DIR.ban = {
    outfit: 'architect', light: { side: -1, rim: '#ffe0b0' }, grade: ['#ffc890', 0.05],
    act: () => [[S0.ban, 'talk'], [EV.bn_chase, 'annoyed'], [EV.bn_crunch, 'laugh'], [EV.bn_litter, 'sideeye'], [EV.bn_ruin, 'scared'], [EV.bn_carpet, 'smug']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: t > EV.bn_chase && t < EV.bn_crunch ? [-0.9, 0.1] : t > EV.bn_litter && t < EV.bn_carpet ? [-0.5, 0.8] : [-0.4, 0.1], hand: t > EV.bn_crunch && t < EV.bn_litter ? [70, -340] : [150, -280], handF: [-90, -230], prop: 'bagP', propAng: t > EV.bn_litter && t < EV.bn_ruin ? -0.7 : 0, squint: t > EV.bn_crunch && t < EV.bn_litter }),
    cam: () => [[S0.ban, 620, 1080, 0.22], [EV.bn_chase, 600, 1100, 0.23], [EV.bn_litter, 640, 1160, 0.24], [S1.ban, 660, 1140, 0.25]],
    hud: t => infoPlate(t, EV.bn_crunch, S1.ban - 0.1, { kind: 'list', title: 'ПОЧЕМУ ГНАЛИ', rows: [['хрустит', 'шум', '#c8341a'], ['мусорит', 'крошки', '#c8341a'], ['ковры', 'бархат', '#c8341a']], y: 560 })
  };
  // переход: красные бархатные кулисы сходятся от краёв к центру — снаружи уже фойе; кромка — складки и золотая бахрома
  TRANS_IN.ban = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), w = e * 560; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, 1920); ctx.rect(1080 - w, 0, w, 1920); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      if (e < 0.98) for (const sx of [w, 1080 - w]) { ctx.save(); ctx.fillStyle = '#8a1018'; ctx.fillRect(sx - 40, 0, 80, 1920); ctx.strokeStyle = '#5a0a10'; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(sx - 30 + i * 20, 0); ctx.lineTo(sx - 30 + i * 20, 1920); ctx.stroke(); }
        ctx.strokeStyle = '#d8a838'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(sx - 40, 0); ctx.lineTo(sx - 40, 1920); ctx.moveTo(sx + 40, 0); ctx.lineTo(sx + 40, 1920); ctx.stroke(); ctx.restore(); } });
  } };
})();
