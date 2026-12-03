/* 030 — `drop`: «Рецепт простой: желток, масло по капле, лимон. Поспешишь — соус свернётся!»  ТОМ-МАЛЫШ ВНУТРИ МИСКИ.
   Микромир: Том-малыш (повар chefB) внутри огромной фаянсовой миски — стенки с синей каймой уходят вверх, над краем — гигантская кухня (окно, лампа,
   глаз-великан повара заглядывает), проволочные дуги венчика вращаются как карусель. Внизу — озеро желтка с глянцевыми берегами майонеза.
   По словам: «Рецепт» — Том-малыш выходит на край; «желток» — прыгает на желтковый остров, остров пружинит; «масло по капле» — сверху из горлышка
   бутыли падают огромные золотые капли, Том ловит одну и катится на ней по кругу, за ней тянется белая глянцевая дорожка; «лимон» — сверху падает
   ломтик лимона, брызги-фонтан; «Поспешишь» — из горлышка обрушивается масляный водопад; «свернётся!» — гладь трескается на комки, Том-малыш
   скользит и плюхается в масляную лужу. Пауза-гэг: выныривает с комком майонеза на голове, отряхивается. Главный свет — окно гигантской кухни
   (холодно-белый пучок сверху), второй — тёплый блик лампы на масле. Переход В сцену: камера падает внутрь золотой капли — линза-капля растёт. */
(() => {
  EV.dp_rec = wtw('s5', 'Рецепт');
  EV.dp_yolk = wtw('s5', 'желток,');
  EV.dp_drop = wtw('s5', 'капле,');
  EV.dp_lemon = wtw('s5', 'лимон.');
  EV.dp_rush = wtw('s5', 'Поспешишь');
  EV.dp_curd = wtw('s5', 'свернётся!');
  EV.dp_gag = LE('s5') + 0.05;
  SHAKES.push([EV.dp_rush + 0.2, 0.25, 7], [EV.dp_curd + 0.3, 0.15, 5]);
  KEYW.push('свернётся!');
  const curd = t => sm(clamp((t - EV.dp_curd) / 0.6));

  function giant(t) {                                                     // гигантская кухня над краем миски: окно с переплётом, лампа, полки, глаз повара-великана
    vgrad(-900, 700, ['#c8d8e0', '#e8e0d0', '#f0e4c8']); push(300, -380, 1); rect(-300, -300, 600, 500, { wash: '#e8f4ff', washA: 1, w: 12, col: '#6a5a4a' }); pencil([[0, -300], [0, 200]], { w: 12, col: '#6a5a4a', pass2: false }); pencil([[-300, -50], [300, -50]], { w: 12, col: '#6a5a4a', pass2: false }); glow(0, -50, 360, 'rgba(255,255,240,1)', 0.25); pop();
    for (let i = 0; i < 5; i++) { const x = 800 + i * 110; blob([[x, 0], [x + 10, -140], [x + 70, -140], [x + 80, 0]], { wash: ['#c86a3a', '#4a7aa8', '#e8c040', '#6a9a4a', '#a83a3a'][i], washA: 0.7, w: 2 }); }
    rect(700, 10, 700, 24, { wash: '#8a6a4a', washA: 0.8, w: 2 });
    const look = t > EV.dp_rush - 0.2 && t < EV.dp_gag + 0.6; if (look) { const k = sm(clamp((t - EV.dp_rush + 0.2) / 0.5)); push(-150, 200 - k * 200, 1.6); ell(0, 0, 120, 70, { wash: '#f8f4ec', washA: 1, w: 4, col: '#4a3a2a' }); ell(t > EV.dp_curd ? 10 : 30, 4, 46, 46, { wash: '#5a8a4a', washA: 1, w: 2 }); ell(t > EV.dp_curd ? 10 : 30, 4, 22, 22, { wash: '#1a1a1a', washA: 1, line: false }); ell(16, -8, 8, 8, { wash: '#ffffff', washA: 1, line: false }); pencil([[-130, -50], [0, -90], [130, -60]], { w: 10, col: '#4a3020', pass2: false }); pop(); }
  }
  function wallBowl(t) {                                                  // внутренняя стенка миски: глазурь, синяя кайма, трещинки-кракелюр, блики
    const w = blob([[-700, 300], [-500, 1250], [540, 1380], [1580, 1250], [1780, 300], [1780, 1700], [-700, 1700]], { wash: '#f4eee2', washA: 1, w: 4, col: '#6a5a4a', key: 30701 }); shadeG(w.path, 540, 300, 540, 1300, '#c8bca8', 0.4);
    for (let k = 0; k < 2; k++) pencil(spline([[-640, 420 + k * 40], [0, 560 + k * 40], [540, 590 + k * 40], [1080, 560 + k * 40], [1720, 420 + k * 40]], false, 12), { w: 22 - k * 12, col: '#2a5aa8', a: 0.85, pass2: false });
    for (let i = 0; i < 10; i++) { const x = -400 + i * 220, y = 640 + Math.abs(i - 4.5) * -20; poly([[x, y - 26], [x + 26, y], [x, y + 26], [x - 26, y]], { wash: '#2a5aa8', washA: 0.8, w: 1 }); }
    const r = rng(30702); for (let i = 0; i < 18; i++) { const x = -500 + r() * 2100, y = 700 + r() * 300; pencil([[x, y], [x + 20, y + 14], [x + 10, y + 30]], { w: 1.2, col: '#a89a80', a: 0.5, pass2: false }); }
    pencil(spline([[-300, 420], [-200, 900], [-100, 1150]], false, 8), { w: 18, col: '#ffffff', a: 0.55, pass2: false });
  }
  function whiskArcs(t) {                                                 // проволочные дуги гигантского венчика вращаются над озером, как карусель
    const sp = t > EV.dp_rush ? t * 3.2 : t * 1.1; for (let i = 0; i < 6; i++) { const a = sp + i * 0.52, rx = Math.cos(a) * 620; pencil(spline([[540, -300], [540 + rx * 0.8, 400], [540 + rx, 900], [540 + rx * 0.4, 1160]], false, 12), { w: 14, col: '#b8bcc4', a: 0.5 + 0.4 * Math.abs(Math.sin(a)), pass2: false }); pencil(spline([[544, -300], [544 + rx * 0.8, 400], [544 + rx, 900]], false, 12), { w: 4, col: '#ffffff', a: 0.5, pass2: false }); }
  }
  function lake(t) {                                                      // озеро: глянцевый майонез по краям, желтковый остров в центре, масляные капли, дорожка, комки на «свернётся»
    const cr = curd(t); const L = ell(540, 1360, 1100, 240, { wash: lerpC(MY.mayo, '#f0dc98', cr), washA: 1, w: 3, col: MY.mayoS, key: 30710 }); ctx.save(); ctx.clip(L.path);
    mayoGloss(540, 1360, 1100, 240, t, { key: 30711, spin: t * 0.6 }); const ys = t > EV.dp_yolk && t < EV.dp_yolk + 0.5 ? 1 + Math.sin((t - EV.dp_yolk) * 30) * 0.06 : 1;
    push(560, 1330, ys); const isl = ell(0, 0, 260, 60, { wash: MY.yolk, washA: 1, w: 3, col: MY.yolkD, key: 30712 }); shadeG(isl.path, 0, 60, 0, -60, '#d8900a', 0.5); ell(-80, -20, 60, 14, { wash: '#fff0a0', washA: 0.8, line: false }); pop();
    if (t > EV.dp_drop) { const q = clamp((t - EV.dp_drop) / 1.6); const pts = []; for (let i = 0; i <= 20; i++) { const a = 3.6 + i / 20 * 4 * q; pts.push([540 + Math.cos(a) * 420, 1360 + Math.sin(a) * 110]); } pencil(pts, { w: 30, col: '#fffaf0', pass2: false }); pencil(pts.map(([x, y]) => [x - 6, y - 6]), { w: 8, col: '#ffffff', pass2: false }); }
    if (cr > 0) { const r = rng(30713); for (let i = 0; i < 26; i++) { const x = -400 + r() * 1900, y = 1180 + r() * 360; blob(ellPts(x, y, 30 * cr + 8, 16 * cr + 4, 0, 0, 8), { wash: '#f4e6b0', washA: 1, w: 1.6, col: MY.mayoS }); }
      for (let i = 0; i < 12; i++) { const x = -300 + r() * 1700, y = 1220 + r() * 300; ell(x, y, 50 * cr, 18 * cr, { wash: MY.oil, washA: 0.9, w: 1.6, col: MY.oilD }); ell(x - 14, y - 4, 12 * cr, 4 * cr, { wash: '#ffffff', washA: 0.8, line: false }); }
      for (let i = 0; i < 8; i++) { const x = -300 + i * 240; pencil([[x, 1200], [x + 40, 1300], [x + 10, 1400]], { w: 4 * cr, col: '#b89a50', pass2: false }); } }
    ctx.restore();
  }
  function rain(t) {                                                      // горлышко бутыли сверху: капли по одной → водопад на «Поспешишь»; ломтик лимона и брызги
    push(860, -80, 1.6, 2.8); oilBottle(0, 0, 1.4, {}); pop();
    if (t > EV.dp_drop - 0.3 && t < EV.dp_rush) for (let i = 0; i < 3; i++) { const q = ((t - EV.dp_drop + 0.3) * 0.9 + i / 3) % 1; oilDrop(820 - q * 60, -40 + q * 1340, 36, t, { key: 30720 + i, stretch: 0.3 }); }
    if (t > EV.dp_rush && t < EV.dp_curd + 0.6) { const fall = blob([[780, -40], [840, -40], [900, 600], [880, 1320], [700, 1320], [720, 600]], { wash: MY.oil, washA: 0.85, w: 2, col: MY.oilD, key: 30721 }); for (let i = 0; i < 6; i++) { const y = ((t * 900 + i * 220) % 1400) - 40; pencil([[760 + i * 18, y], [770 + i * 18, y + 120]], { w: 4, col: '#fff8c0', a: 0.8, pass2: false }); }
      const r = rng(hsh(FRAME, 30722)); for (let i = 0; i < 16; i++) ell(790 + (r() - 0.5) * 400, 1300 - r() * 200, 10, 10, { wash: MY.oil, washA: 0.9, w: 1, col: MY.oilD }); }
    if (t > EV.dp_lemon - 0.4) { const q = clamp((t - EV.dp_lemon + 0.4) / 0.5); push(300, lerp(-300, 1260, q), 3.4, q * 4); lemonSlice(0, 0, 50, 0, {}); pop();
      if (t > EV.dp_lemon + 0.1 && t < EV.dp_lemon + 1.2) { const k = (t - EV.dp_lemon - 0.1) / 1.1, r = rng(30723); for (let i = 0; i < 20; i++) { const a = -3.1 + r() * 3.1, d = k * (200 + r() * 300); ell(300 + Math.cos(a) * d, 1240 + Math.sin(a) * d + k * k * 300, 9, 13, { wash: '#f8f4a0', washA: 0.8 * (1 - k), w: 1, col: '#c8c060' }); } } }
  }
  function babyRide(t) {                                                  // капля под Томом-малышом: он катится на ней по кругу
    if (t < EV.dp_drop || t > EV.dp_rush) return; const q = clamp((t - EV.dp_drop) / (EV.dp_rush - EV.dp_drop)), a = 3.6 + q * 4; oilDrop(540 + Math.cos(a) * 420, 1330 + Math.sin(a) * 110, 70, t, { key: 30730 });
  }
  function gag(t) {                                                       // пауза-гэг: «ПЛЮХ!» и комок майонеза на голове
    if (t > EV.dp_curd + 0.2 && t < EV.dp_curd + 1.2) { push(400, 900, popK(t, EV.dp_curd + 0.2, 0.3), -0.06); txt('ПЛЮХ!', 0, 0, 90, { font: 'Osw', col: '#ffe070' }); pop(); }
  }
  WORLD.drop = (t, u, cat) => {
    lay(9, () => { giant(t); });
    lay(3, () => { wallBowl(t); haze('#fff8e8', 0.05); });
    lay(2, () => { whiskArcs(t); });
    lay(1.2, () => { rain(t); });
    lay(1, () => { lake(t); lightPool(540, 1340, 600, 100, 'rgba(255,240,200,1)', 0.25); shaft(300, -380, 100, 1300, 1600, 'rgba(255,255,240,1)', 0.1); babyRide(t); cat(); castShadow(540, 1340, 160, 40, 0.4, 0.2); gag(t); });
    lay(0.7, () => { pencil(spline([[-200, 1900], [100, 1500], [200, 900], [150, 200]], false, 10), { w: 40, col: '#b8bcc4', a: 0.7, pass2: false }); pencil(spline([[-190, 1900], [110, 1500], [210, 900]], false, 10), { w: 10, col: '#ffffff', a: 0.6, pass2: false });
      motes(14, [-100, 200, 1200, 1500], '#fff4c0', t, 30740, { sp: -5, sz: 5, a: 0.35, wob: 5 }); moodDark(540, 1100, 620, 1500, '#2a1a08', 0.3); });
  };
  DIR.drop = {
    outfit: 'chefB', light: { side: 1, rim: '#fff8e0' }, grade: ['#ffd070', 0.05],
    act: () => [[S0.drop, 'grin'], [EV.dp_yolk, 'laugh'], [EV.dp_drop, 'awe'], [EV.dp_drop + 0.4, 'grin'], [EV.dp_lemon, 'shock'], [EV.dp_rush, 'scared'], [EV.dp_curd, 'shock'], [EV.dp_gag, 'annoyed'], [EV.dp_gag + 0.5, 'laugh']],
    pose: (t, u, b) => { let x = 300, y = 1340, walk, squash = 0;
      if (t < EV.dp_yolk) { x = lerp(150, 440, clamp((t - S0.drop) / (EV.dp_yolk - S0.drop))); walk = t * 9; y = 1320; }
      else if (t < EV.dp_drop) { const q = clamp((t - EV.dp_yolk) / 0.5); x = lerp(440, 560, q); y = 1300 - Math.sin(q * 3.14) * 160 - (q >= 1 ? Math.abs(Math.sin(t * 10)) * 30 : 0); }
      else if (t < EV.dp_rush) { const q = clamp((t - EV.dp_drop) / (EV.dp_rush - EV.dp_drop)), a = 3.6 + q * 4; x = 540 + Math.cos(a) * 420; y = 1330 + Math.sin(a) * 110 - 120; }
      else if (t < EV.dp_curd + 0.3) { x = 600 + Math.sin(t * 20) * 10; y = 1300; }
      else if (t < EV.dp_gag) { const q = clamp((t - EV.dp_curd - 0.3) / 0.4); x = lerp(600, 680, q); y = 1300 + q * 120; squash = 0.15 * q; }
      else { const q = clamp((t - EV.dp_gag) / 0.4); x = 680; y = lerp(1420, 1310, q); }
      return Object.assign(b, { x, y, s: 0.66, flip: false, walk, look: t > EV.dp_rush && t < EV.dp_curd ? [0.4, -0.9] : [0.4, -0.2], hand: t > EV.dp_drop && t < EV.dp_rush ? [140, -380] : [140, -260], handF: [-120, -300], squash: b.squash + squash, sweat: t > EV.dp_rush, tailUp: t < EV.dp_rush }); },
    afterCat: (t, u, P) => { if (t > EV.dp_gag) { push(P.x, P.y - 400 * P.s, P.s); blob([[-60, 0], [-40, -50], [0, -70], [40, -50], [60, 0]], { wash: '#f4e6b0', washA: 1, w: 2, col: MY.mayoS }); ell(-10, -40, 14, 6, { wash: '#ffffff', washA: 0.8, line: false }); pop(); } },
    cam: () => [[S0.drop, 520, 1080, 0.2], [EV.dp_drop, 540, 1060, 0.22], [EV.dp_rush, 560, 1000, 0.21], [EV.dp_curd, 600, 1120, 0.25], [S1.drop, 640, 1160, 0.28]]
  };
  // переход: камера падает внутрь золотой капли масла — линза-капля растёт и открывает микромир
  TRANS_IN.drop = { a: 0.25, b: 0.5, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), R = lerp(40, 1500, e), cy = lerp(500, 980, e); drawBuf(A, 1, 540, 960);
    scr(() => { const pts = [[540, cy - R * 1.5], [540 + R * 0.9, cy - R * 0.2], [540 + R, cy + R * 0.4], [540, cy + R], [540 - R, cy + R * 0.4], [540 - R * 0.9, cy - R * 0.2]], sp = spline(pts, true, 6);
      ctx.save(); ctx.clip(pathOf(sp)); drawBuf(B, 1 + 0.3 * (1 - e), 540, 960); ctx.restore(); pencil(sp, { w: 20 * (1 - e) + 4, col: MY.oil, a: 0.9, pass2: false }); ell(540 - R * 0.35, cy, R * 0.15, R * 0.25, { wash: '#ffffff', washA: 0.5 * (1 - e), line: false }); });
  } };
})();
