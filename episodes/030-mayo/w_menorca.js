/* 030 — `menorca`: «А менорканцы уверяют: „сальса маонеса“ была у них ещё до французов.»
   Полдень, гавань Маона: белые дома с зелёными ставнями лестницей по склону, колокольня, ветряная мельница на холме, лодки-льяуты с красной полосой,
   рыбаки чинят сети, старики за столиком с картами, кошка на бочке. Бабушка-менорканка у двери толчёт соус в глиняной ступке-морте, вывеска-изразец
   «SALSA MAHONESA». Том — моряк (sailor) у ступки. По словам: «менорканцы» — соседи машут из окон; «уверяют» — бабушка стучит пестиком;
   «сальса маонеса» — изразец-вывеска с надписью выскакивает; «была у них» — бабушка раскрывает старую тетрадь; «до французов» — Том пробует соус
   с ложки, жмурится; французский корабль на горизонте перечёркнут. Главный свет — полуденное солнце (тёплый), второй — голубые блики моря.
   Переход В сцену: морская волна прокатывается по кадру слева направо и смывает лавку. */
(() => {
  EV.mn_men = wtw('s4', 'менорканцы');
  EV.mn_claim = wtw('s4', 'уверяют:');
  EV.mn_salsa = wtw('s4', '«сальса');
  EV.mn_had = wtw('s4', 'была');
  EV.mn_fr = wtw('s4', 'французов.');
  KEYW.push('маонеса»');

  function sky(t) {                                                       // небо, облака, холм с мельницей и колокольней
    vgrad(-700, 900, ['#4a90d0', '#8ac0e8', '#d8ecf4']); glow(-100, -400, 300, 'rgba(255,250,220,1)', 0.3);
    for (let i = 0; i < 6; i++) { const x = ((i * 380 + t * 10) % 2400) - 600, y = -520 + (i % 3) * 90; blob([[x, y], [x + 60, y - 50], [x + 160, y - 60], [x + 260, y - 20], [x + 200, y + 20], [x + 40, y + 20]], { wash: '#ffffff', washA: 0.85, w: 1, col: '#c8d8e8' }); }
    const hill = blob([[-600, 300], [-200, 120], [200, 160], [600, 80], [1000, 140], [1700, 200], [1700, 500], [-600, 500]], { wash: '#a8a060', washA: 1, w: 2, col: '#5a5a2a', key: 30601 }); shadeG(hill.path, 0, 500, 0, 100, '#6a6a3a', 0.4);
    for (let i = 0; i < 12; i++) { const x = -500 + i * 180; ell(x, 200 + Math.sin(i) * 30, 30, 24, { wash: '#5a7a3a', washA: 1, w: 1.2 }); }
    push(1100, 140, 0.8); poly([[-40, 0], [-30, -160], [30, -160], [40, 0]], { wash: '#f4f0e4', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) { push(0, -160, 1, t * 0.8 + i * 1.57); poly([[0, 0], [8, -120], [30, -120], [10, 0]], { wash: '#e8dcc0', washA: 1, w: 1.4 }); pop(); } pop();
    push(-120, 200, 0.9); rect(-40, -240, 80, 240, { wash: '#efe6d0', washA: 1, w: 2 }); poly([[-50, -240], [0, -320], [50, -240]], { wash: '#c86a3a', washA: 1, w: 2 }); ell(0, -190, 16, 22, { wash: '#2a2a2a', washA: 1, w: 1 }); ell(0, -186, 10, 10, { wash: '#c8a040', washA: 1, line: false }); pop();
  }
  function town(t) {                                                      // белые дома лестницей: ставни, балконы с геранью, бельё, вывески; соседи в окнах машут на «менорканцы»
    const r = rng(30610); const wave = t > EV.mn_men && t < EV.mn_salsa + 0.5;
    for (let row = 0; row < 3; row++) for (let i = 0; i < 7; i++) { const x = -500 + i * 290 + row * 90, y = 520 + row * 170, w = 240, h = 220 + row * 20;
      const hs = rect(x, y - h, w, h, { wash: row === 2 && i === 2 ? '#f8e8c8' : '#f8f6ee', washA: 1, w: 2, col: '#8a8070', key: 30611 + row * 10 + i }); shadeG(hs.path, x + w, y, x, y, '#c8c0b0', 0.35); poly([[x - 10, y - h], [x + w / 2, y - h - 50], [x + w + 10, y - h]], { wash: '#c86a3a', washA: 1, w: 1.6 });
      for (let k = 0; k < 2; k++) { const wx = x + 40 + k * 110, wy = y - h + 60; rect(wx, wy, 50, 70, { wash: '#1a2a3a', washA: 1, w: 1.4 }); rect(wx - 22, wy, 20, 70, { wash: '#2a7a4a', washA: 1, w: 1.2 }); rect(wx + 52, wy, 20, 70, { wash: '#2a7a4a', washA: 1, w: 1.2 });
        if (r() > 0.5) { rect(wx - 6, wy + 70, 62, 12, { wash: '#8a5a3a', washA: 1, w: 1 }); for (let f = 0; f < 4; f++) ell(wx + f * 16, wy + 66, 7, 7, { wash: '#e83a4a', washA: 1, line: false }); }
        if (row === 1 && (i + k) % 4 === 1) { ell(wx + 25, wy + 30, 14, 16, { wash: '#e2b48e', washA: 1, w: 1.2 }); pencil([[wx + 25, wy + 50], [wx + 40 + (wave ? Math.sin(t * 12 + i) * 12 : 0), wy + 20]], { w: 6, col: '#e2b48e', pass2: false }); } } }
    for (let i = 0; i < 6; i++) { const x = -300 + i * 70; pencil([[-320, 600], [120, 610]], { w: 1.4, col: '#6a6a6a', pass2: false }); rect(x, 604 + Math.sin(i) * 4, 40, 50, { wash: ['#e8402a', '#3a7ac8', '#f8f0e0', '#f0c040'][i % 4], washA: 1, w: 1 }); }
  }
  function harbor(t) {                                                    // набережная и вода: лодки-льяуты, рыбаки с сетями, бочки, кошка, далёкий французский корабль
    const sea = rect(-600, 1020, 2400, 160, { wash: '#2a8ab8', washA: 1, line: false }); for (let i = 0; i < 6; i++) pencil([[-600, 1030 + i * 24], [1800, 1034 + i * 24 + Math.sin(t * 2 + i) * 4]], { w: 3, col: '#a8e0f8', a: 0.5, pass2: false });
    for (const [x, c, ph] of [[-200, '#c8302a', 0], [140, '#2a6aa8', 1], [980, '#e8a020', 2]]) { push(x, 1090 + Math.sin(t * 1.6 + ph) * 5, 0.9); blob([[-120, -30], [-100, 20], [100, 20], [130, -40]], { wash: '#f4f0e8', washA: 1, w: 2, col: '#3a3a3a' }); pencil([[-110, -10], [120, -18]], { w: 8, col: c, pass2: false }); pencil([[0, -30], [0, -160]], { w: 4, col: '#6a4a2a', pass2: false }); pop(); }
    if (t > EV.mn_fr - 0.5) { push(720, 1000, 0.18); shipXVIII(0, 0, 1, t, { key: 30620, flag: 'fr' }); pop(); if (t > EV.mn_fr) { const k = clamp((t - EV.mn_fr) / 0.3); pencil([[680, 900], [680 + 80 * k, 1000 * 1 - 100 + 100 * k]], { w: 7, col: '#d8201a', pass2: false }); pencil([[760, 900], [760 - 80 * k, 900 + 100 * k]], { w: 7, col: '#d8201a', pass2: false }); } }
    const q = rect(-600, 1170, 2400, 60, { wash: '#d8c8a0', washA: 1, w: 2, col: '#6a5a3a', key: 30621 }); for (let i = 0; i < 26; i++) pencil([[-600 + i * 92, 1170], [-600 + i * 92, 1230]], { w: 1.4, col: '#8a7a54', pass2: false });
    human(-300, 1250, 1.0, t, { body: '#3a5a8a', legs: '#c8b898', hair: '#2a1a0a', face: 'smile', armL: 'hold', armR: 'swing', seed: 30622, beard: 'short' }); push(-260, 1120, 1); for (let i = 0; i < 8; i++) pencil([[-60 + i * 16, 0], [-50 + i * 16, 80]], { w: 1.2, col: '#6a5a3a', pass2: false }); for (let j = 0; j < 4; j++) pencil([[-60, j * 20], [70, j * 20]], { w: 1.2, col: '#6a5a3a', pass2: false }); pop();
    rect(60, 1180, 120, 60, { wash: '#8a5a30', washA: 1, w: 2 }); human(30, 1250, 0.95, t, { body: '#f0ece0', legs: '#4a4a4a', hair: '#d8d8d8', face: t > EV.mn_fr ? 'grin' : 'calm', armL: 'hold', armR: 'hold', seed: 30623, hat: 'cap', hatCol: '#2a2a2a' }); human(200, 1250, 0.95, t, { body: '#6a3a2a', legs: '#4a4a4a', hair: '#a8a8a8', face: t > EV.mn_salsa ? 'grin' : 'calm', armL: 'hold', armR: 'hold', seed: 30624, flip: -1 });
    for (let i = 0; i < 4; i++) rect(80 + i * 20, 1172, 16, 22, { wash: '#f8f4ec', washA: 1, w: 1 });
    push(380, 1200, 1); ell(0, 0, 40, 50, { wash: '#8a5a2a', washA: 1, w: 2 }); for (let i = 0; i < 3; i++) pencil([[-40, -30 + i * 30], [40, -30 + i * 30]], { w: 3, col: '#4a2a10', pass2: false }); ell(0, -60, 22, 16, { wash: '#4a4a4a', washA: 1, w: 1.4 }); poly([[-16, -72], [-10, -90], [-4, -72]], { wash: '#4a4a4a', washA: 1, w: 1 }); poly([[4, -72], [10, -90], [16, -72]], { wash: '#4a4a4a', washA: 1, w: 1 }); pencil(spline([[20, -50], [50, -40], [60, -70]], false, 5), { w: 4, col: '#4a4a4a', pass2: false }); pop();
  }
  function granny(t) {                                                    // бабушка с ступкой-морте у двери, изразец-вывеска, тетрадь рецептов
    push(330, 1230, 1); rect(-110, -300, 220, 300, { wash: '#2a7a4a', washA: 1, w: 3, col: '#0a2a1a' }); for (let i = 0; i < 3; i++) rect(-96 + i * 66, -284, 60, 120, { wash: '#3a8a5a', washA: 1, w: 1.4 }); pop();
    human(330, 1330, 1.12, t, { body: '#2a2a2a', legs: '#2a2a2a', long: 1, hair: '#e8e8e8', face: t > EV.mn_had ? 'grin' : 'smile', armL: 'hold', armR: t > EV.mn_claim && t < EV.mn_salsa ? 'swing' : 'hold', seed: 30630, hat: 'scarf', hatCol: '#3a3a4a' });
    mortero(380, 1360, 0.8, t, { key: 30631 });
    if (t > EV.mn_salsa) { const k = popK(t, EV.mn_salsa, 0.35); push(640, 890, k * 0.9, -0.03); const tl = rect(-200, -70, 400, 140, { wash: '#f4f0e4', washA: 1, w: 4, col: '#1e4aa0' }); for (let i = 0; i < 4; i++) pencil([[-200 + i * 100, -70], [-200 + i * 100, 70]], { w: 1.4, col: '#7a9ad0', pass2: false });
      for (const cx of [-180, 180]) { push(cx, 0, 1); for (let a = 0; a < 4; a++) poly([[0, 0], [Math.cos(a * 1.57) * 14, Math.sin(a * 1.57) * 14], [Math.cos(a * 1.57 + 0.5) * 6, Math.sin(a * 1.57 + 0.5) * 6]], { wash: '#1e4aa0', washA: 1, line: false }); pop(); }
      txt('SALSA', 0, -14, 40, { font: 'Osw', col: '#1e4aa0' }); txt('MAHONESA', 0, 42, 46, { font: 'Osw', col: '#1e4aa0' }); hudBox('изразец SALSA MAHONESA', -200, -70, 200, 70); pop(); }
    if (t > EV.mn_had) { const k = sm(clamp((t - EV.mn_had) / 0.4)); push(230, 1060, 0.8); poly([[-90 * k, 0], [-90 * k, -110], [0, -100], [0, 10]], { wash: '#efe0b8', washA: 1, w: 2 }); poly([[0, 10], [0, -100], [90, -110], [90, 0]], { wash: '#f4e8c8', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) { pencil([[-80 * k, -84 + i * 20], [-10, -80 + i * 20]], { w: 1.6, col: '#6a5a3a', pass2: false }); pencil([[10, -80 + i * 20], [80, -84 + i * 20]], { w: 1.6, col: '#6a5a3a', pass2: false }); } pop(); }
  }
  function front(t) {                                                     // передний план: каменная тумба, кувшин с маслом, чеснок, лимоны, кадка с геранью, канат
    push(1240, 1900, 1.4); blob([[-120, 0], [-110, -140], [-60, -200], [60, -200], [110, -140], [120, 0]], { wash: '#c86a3a', washA: 1, w: 3, col: '#5a2a10' }); for (let i = 0; i < 6; i++) ell(-60 + i * 24, -220 - (i % 2) * 20, 22, 18, { wash: '#2a7a3a', washA: 1, w: 1.4 }); for (let i = 0; i < 5; i++) ell(-50 + i * 26, -250 - (i % 2) * 16, 10, 10, { wash: '#e83a4a', washA: 1, line: false }); pop();
    push(-160, 1860, 1.3); oilBottle(0, 0, 1.3, {}); pop(); garlicBulb(80, 1700, 0.9); lemonSlice(170, 1720, 36, 0.2, {});
    pencil(spline([[-200, 1600], [100, 1660], [400, 1640], [600, 1700]], false, 10), { w: 14, col: '#c8a868', pass2: false }); for (let i = 0; i < 12; i++) pencil([[-180 + i * 64, 1610 + Math.sin(i) * 20], [-170 + i * 64, 1630 + Math.sin(i) * 20]], { w: 2, col: '#8a6a38', pass2: false });
  }
  WORLD.menorca = (t, u, cat) => {
    lay(24, () => { sky(t); });
    lay(6, () => { town(t); haze('#d8ecf4', 0.06); });
    lay(2.6, () => { harbor(t); });
    lay(1.4, () => { granny(t); });
    lay(1, () => { const pv = rect(-500, 1440, 2200, 600, { wash: '#e8dcc0', washA: 1, w: 2, col: '#8a7a54', key: 30640 }); for (let i = 0; i < 20; i++) for (let j = 0; j < 4; j++) rect(-500 + i * 120 + (j % 2) * 60, 1440 + j * 70, 116, 66, { wash: '#d8c8a0', washA: 0.6, w: 1, col: '#a89a74' }); shadeG(pv.path, 0, 1440, 0, 1700, '#a89a74', 0.3);
      lightPool(620, 1470, 700, 120, 'rgba(255,240,200,1)', 0.25); shaft(-100, -400, 200, 1500, 1500, 'rgba(255,250,220,1)', 0.08); cat(); castShadow(760, 1460, 260, 40, 0.5, 0.25); });
    lay(0.65, () => { front(t); motes(10, [0, 600, 1100, 1300], '#ffffff', t, 30650, { sp: 4, sz: 3, a: 0.3, wob: 5 }); moodDark(600, 1000, 600, 1500, '#0a2040', 0.3); });
  };
  DIR.menorca = {
    outfit: 'sailor', light: { side: -1, rim: '#fff4d0' }, grade: ['#ffe0a0', 0.05],
    act: () => [[S0.menorca, 'talk'], [EV.mn_men, 'grin'], [EV.mn_salsa, 'awe'], [EV.mn_had, 'suspicious'], [EV.mn_fr, 'smug'], [EV.mn_fr + 0.4, 'grin']],
    pose: (t, u, b) => { const taste = t > EV.mn_fr - 0.2; return Object.assign(b, { x: 760, y: 1640, s: 1.14, flip: true, look: t > EV.mn_salsa && t < EV.mn_had ? [-0.4, -0.8] : [-0.7, 0.3], hand: taste ? [60, -330] : [260, -280], handF: [-90, -240], prop: 'spoonMayoP', propAng: taste ? 0 : -0.6, squint: taste && t < EV.mn_fr + 0.7, tailUp: taste }); },
    cam: () => [[S0.menorca, 600, 1060, 0.22], [EV.mn_salsa, 600, 1020, 0.24], [EV.mn_had, 620, 1120, 0.27], [S1.menorca, 640, 1140, 0.29]]
  };
  // переход: морская волна прокатывается слева направо — гребень с пеной, за ним Менорка
  TRANS_IN.menorca = { a: 0.2, b: 0.5, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), X = lerp(-300, 1500, e); drawBuf(A, 1, 540, 960);
    scr(() => { const pts = [[-100, -100]]; for (let i = 0; i <= 24; i++) { const y = -100 + i * 90; pts.push([X + Math.sin(i * 0.9 + t * 6) * 60, y]); } pts.push([-100, 2100]);
      ctx.save(); ctx.clip(pathOf(pts)); drawBuf(B, 1, 540, 960); ctx.restore(); const crest = pts.slice(1, -1); pencil(crest, { w: 60, col: '#2a8ab8', a: 0.85 * (1 - e * 0.5), pass2: false }); pencil(crest.map(([x, y]) => [x + 24, y]), { w: 18, col: '#ffffff', a: 0.9 * (1 - e * 0.5), pass2: false });
      const r = rng(30660); for (let i = 0; i < 30; i++) ell(X + 30 + r() * 80, r() * 1920, 6 + r() * 8, 6 + r() * 8, { wash: '#ffffff', washA: 0.8 * (1 - e), line: false }); });
  } };
})();
