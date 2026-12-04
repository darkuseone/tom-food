/* 032 — `convent`: «Испанцы увезли какао и вместо перца бросили сахар с корицей.»
   Кухня испанского монастыря, XVI век: сводчатая арка, стены в изразцах-азулехос, очаг с огнём, медная шоколатера с мешалкой-молинильо,
   в арочном окне — гавань Севильи, галеон с крестами на парусах, колокольня. Монахиня мешает шоколад; мешки CACAO с гербом, сахарная голова, корица.
   Том — монах (monkG). По словам: «Испанцы» — флаг галеона в окне взвивается; «увезли» — мешок CACAO падает на пол, бобы рассыпаются; «перца» —
   Том выщёлкивает чили из котла в окно; «сахар» — откалывает сахар с головы, куски летят в шоколатеру, искры; «корицей» — палочки корицы в котёл,
   золотой ароматный завиток, монахиня блаженно улыбается. Главный свет — очаг (оранжевый), второй — дневной свет из окна.
   Переход В сцену: кадр хижины сворачивается снизу вверх, как пергаментный свиток. */
(() => {
  EV.cv_sp = wtw('s4', 'Испанцы');
  EV.cv_took = wtw('s4', 'увезли');
  EV.cv_pepper = wtw('s4', 'перца');
  EV.cv_sugar = wtw('s4', 'сахар');
  EV.cv_cin = wtw('s4', 'корицей.');
  SHAKES.push([EV.cv_took + 0.25, 0.12, 4]);
  KEYW.push('сахар', 'корицей.');
  const HX = 300, HY = 1180;                                              // очаг

  function hall(t) {                                                      // дальний план: своды, изразцы, арочное окно с гаванью и галеоном, колокольня, распятие, полки
    vgrad(-700, 1400, ['#3a2a20', '#5a4030', '#6a4a34']);
    const w = rect(-700, -300, 2600, 1700, { wash: '#d8c8a8', washA: 1, line: false, key: 32801 }); shadeG(w.path, 0, -300, 0, 1400, '#8a7a5a', 0.4); hatch(w.path, bbOf([[-700, -300], [1900, 1400]]), { gap: 14, a: 0.1, col: '#5a4a2a', ang: 1.3, key: 32802, w: 1.2 });
    for (let i = 0; i < 3; i++) { const ax = -200 + i * 700; pencil(spline([[ax - 340, 200], [ax - 300, -120], [ax, -260], [ax + 300, -120], [ax + 340, 200]], false, 12), { w: 22, col: '#a8987a', pass2: false }); }
    for (let i = 0; i < 26; i++) for (let j = 0; j < 5; j++) { const x = -660 + i * 100, y = 700 + j * 100; rect(x, y, 96, 96, { wash: '#f4eee0', washA: 1, w: 1, col: '#8a7a5a' }); ell(x + 48, y + 48, 26, 26, { wash: (i + j) % 2 ? '#2a5ab8' : '#e8a020', washA: 0.85, line: false }); pencil([[x + 8, y + 48], [x + 88, y + 48]], { w: 2, col: '#2a5ab8', a: 0.5, pass2: false }); pencil([[x + 48, y + 8], [x + 48, y + 88]], { w: 2, col: '#2a5ab8', a: 0.5, pass2: false }); }
    push(980, 260, 1); ctx.save(); ctx.beginPath(); ctx.moveTo(-200, 300); ctx.lineTo(-200, -80); ctx.arc(0, -80, 200, Math.PI, 0); ctx.lineTo(200, 300); ctx.closePath(); ctx.clip();
    vgrad(-300, 300, ['#7ab8e8', '#b8d8f0', '#e8e8d8']); rect(-220, 120, 440, 200, { wash: '#3a7aa8', washA: 1, line: false }); for (let i = 0; i < 5; i++) pencil([[-200, 140 + i * 30], [200, 142 + i * 30]], { w: 2, col: '#e8f4ff', a: 0.5, pass2: false });
    push(-150, 40, 0.7); rect(-30, -260, 60, 260, { wash: '#e8d8b8', washA: 1, w: 2 }); poly([[-36, -260], [0, -330], [36, -260]], { wash: '#c8a060', washA: 1, w: 2 }); pop();
    push(60 + Math.sin(t * 0.8) * 6, 150, 0.9, Math.sin(t * 1.2) * 0.03); blob([[-120, 0], [130, 0], [100, 40], [-100, 40]], { wash: '#5a3418', washA: 1, w: 2 }); poly([[-110, 0], [-130, -40], [-80, -30]], { wash: '#5a3418', washA: 1, w: 1.6 });
    for (const mx of [-50, 40]) { pencil([[mx, 0], [mx, -200]], { w: 5, col: '#3a2010', pass2: false }); const sl = blob([[mx - 50, -180], [mx + 50, -180], [mx + 56, -70], [mx - 56, -70]], { wash: '#f4ecd8', washA: 1, w: 1.6 }); pencil([[mx, -170], [mx, -80]], { w: 6, col: '#c8241a', pass2: false }); pencil([[mx - 40, -125], [mx + 40, -125]], { w: 6, col: '#c8241a', pass2: false }); }
    const up = t > EV.cv_sp ? sm(clamp((t - EV.cv_sp) / 0.6)) : 0.3; pencil([[40, -200], [40, -240]], { w: 3, col: '#3a2010', pass2: false }); blob([[40, -240], [40 + 80 * up + Math.sin(t * 6) * 8, -232], [40 + 70 * up, -214], [40, -220]], { wash: '#e8c020', washA: 1, w: 1.2 }); pop();
    for (let i = 0; i < 3; i++) { const x = ((t * 40 + i * 140) % 460) - 230; pencil(spline([[x - 12, -150 + i * 20], [x - 4, -158 + i * 20], [x, -150 + i * 20], [x + 4, -158 + i * 20], [x + 12, -150 + i * 20]], false, 5), { w: 2.4, col: '#2a2a3a', pass2: false }); }
    ctx.restore(); pencil(spline([[-200, 300], [-200, -80], [-140, -220], [0, -280], [140, -220], [200, -80], [200, 300]], false, 12), { w: 18, col: '#8a7a5a', pass2: false }); rect(-230, 300, 460, 30, { wash: '#a8987a', washA: 1, w: 2 }); pop();
    shaft(980, 200, 300, 1300, 0.42, 'rgba(255,250,220,1)', 0.14);
    push(560, 80, 1); pencil([[0, -120], [0, 120]], { w: 12, col: '#5a3a1a', pass2: false }); pencil([[-70, -60], [70, -60]], { w: 12, col: '#5a3a1a', pass2: false }); pop();
    push(-200, 250, 1); rect(-200, 0, 400, 20, { wash: '#6a4a2a', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) { const px = -160 + i * 80; ell(px, -40, 30, 40, { wash: ['#f4f0e6', '#2a5ab8', '#c86a3a', '#f4f0e6', '#c8a040'][i], washA: 1, w: 1.6 }); rect(px - 16, -90, 32, 14, { wash: '#8a6a3a', washA: 1, w: 1 }); } pop();
  }
  function hearth(t) {                                                    // средний план: очаг с огнём, шоколатера на треноге, монахиня с молинильо, мешки CACAO, косы лука
    push(HX, HY, 1); const h = rect(-260, -420, 520, 420, { wash: '#8a6a4a', washA: 1, w: 3, col: '#2a1808', key: 32810 }); hatch(h.path, bbOf([[-260, -420], [260, 0]]), { gap: 10, a: 0.25, col: '#2a1808', ang: 0.4, key: 32811, w: 1.2 });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) rect(-250 + i * 84 + (j % 2) * 40, -410 + j * 40, 80, 36, { wash: '#a8784a', washA: 0.6, w: 1, col: '#4a2a10' });
    rect(-200, -260, 400, 260, { wash: '#1a0a04', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) { const fy = -((t * 90 + i * 30) % 160); const fx = -100 + i * 50; blob([[fx - 30, 0], [fx, -60 + fy * 0.6], [fx + 30, 0]], { wash: i % 2 ? '#ffb030' : '#ff7020', washA: 0.9, line: false }); }
    glow(0, -60, 260, 'rgba(255,140,40,1)', 0.7); for (let i = 0; i < 4; i++) rect(-140 + i * 70, -20, 60, 18, { wash: '#4a2a14', washA: 1, w: 1.4 });
    pencil([[-120, -10], [0, -200], [120, -10]], { w: 6, col: '#2a2a2a', pass2: false }); pop();
    const sp = t > EV.cv_sugar - 0.2; chocolatera(HX, HY - 210, 0.8, t, { spin: true, key: 32812 });
    if (t > EV.cv_cin) { const q = clamp((t - EV.cv_cin) / 1.2); pencil(spline([[HX, HY - 400], [HX + 60, HY - 520 - q * 60], [HX - 40, HY - 620 - q * 80], [HX + 80, HY - 720 - q * 100]], false, 12).slice(0, Math.max(2, Math.round(q * 40))), { w: 8, col: '#f0c060', a: 0.8, pass2: false }); glow(HX + 40, HY - 600, 120, 'rgba(255,210,120,1)', 0.25 * q); }
    human(HX - 280, HY + 60, 0.95, t, { body: '#2a2a32', legs: '#2a2a32', long: 1, hair: '#2a2a32', face: t > EV.cv_cin ? 'grin' : 'smile', armL: 'hold', armR: 'up', seed: 32820, hat: 'cap', hatCol: '#f4f0e8' });
    push(HX - 260, HY - 220, 1, Math.sin(t * 10) * 0.2); pencil([[0, 0], [60, 140]], { w: 6, col: '#8a5a2a', pass2: false }); pop();
    for (let i = 0; i < 3; i++) { push(-160 + i * 120, 1280, 1); const s = blob([[-60, 0], [-70, -130], [-40, -160], [40, -160], [70, -130], [60, 0]], { wash: '#c8a868', washA: 1, w: 2.4, col: '#4a3010', key: 32830 + i }); shadeG(s.path, -70, 0, 70, 0, '#6a4a1a', 0.4); txt('CACAO', 0, -70, 28, { font: 'Osw', col: '#5a2a10' }); ell(0, -110, 16, 16, { wash: '#c8241a', washA: 0.8, w: 1.4 }); pop(); }
    for (let i = 0; i < 2; i++) { push(720 + i * 80, 600, 1, Math.sin(t * 0.7 + i) * 0.04); pencil([[0, 0], [0, 40]], { w: 2, col: '#8a6a3a', pass2: false }); for (let j = 0; j < 5; j++) ell(Math.sin(j) * 12, 70 + j * 40, 22, 20, { wash: '#e8c8a0', washA: 1, w: 1.4, col: '#8a5a2a' }); pop(); }
  }
  function table(t) {                                                     // ближний план: стол: сахарная голова, корица, ступка, чили, мешок падает, сахар летит, чили вылетает в окно
    const tb = rect(-200, 1330, 1000, 50, { wash: '#7a5434', washA: 1, w: 3, col: '#1a0a04', key: 32840 }); shadeG(tb.path, 0, 1330, 0, 1380, '#1a0a04', 0.5);
    const chip = t > EV.cv_sugar ? clamp((t - EV.cv_sugar) / 0.5) : 0; sugarLoaf(560, 1330, 0.9 - chip * 0.08, { key: 32841 });
    cinnamonSticks(400, 1290, 0.6, { rot: 1.4, key: 32842 }); push(150, 1330, 1); blob([[-50, 0], [-60, -60], [60, -60], [50, 0]], { wash: '#b8a888', washA: 1, w: 2 }); pencil([[0, -50], [40, -120]], { w: 10, col: '#8a7a5a', pass2: false }); pop();
    if (t > EV.cv_sugar) for (let i = 0; i < 6; i++) { const q = clamp((t - EV.cv_sugar - i * 0.06) / 0.6); if (q <= 0 || q >= 1) continue; poly([[lerp(560, HX, q), lerp(1150, HY - 330, q) - Math.sin(q * 3.14) * 160], [lerp(560, HX, q) + 16, lerp(1150, HY - 330, q) - Math.sin(q * 3.14) * 160 - 8], [lerp(560, HX, q) + 10, lerp(1150, HY - 330, q) - Math.sin(q * 3.14) * 160 + 10]], { wash: '#ffffff', washA: 1, w: 1, col: '#a8a49a' });
      if (i < 3) glow(lerp(560, HX, q), lerp(1150, HY - 330, q) - Math.sin(q * 3.14) * 160, 30, 'rgba(255,255,230,1)', 0.5); }
    if (t > EV.cv_cin - 0.1 && t < EV.cv_cin + 0.8) { const q = clamp((t - EV.cv_cin + 0.1) / 0.6); cinnamonSticks(lerp(500, HX, q), lerp(1100, HY - 330, q) - Math.sin(q * 3.14) * 140, 0.5, { rot: q * 6, key: 32843 }); }
    if (t > EV.cv_pepper && t < EV.cv_pepper + 1.0) { const q = clamp((t - EV.cv_pepper) / 0.9); chili(lerp(HX + 40, 1000, q), lerp(HY - 330, 300, q) - Math.sin(q * 3.14) * 200, 0.9, q * 12); }
    if (t > EV.cv_took) { const q = clamp((t - EV.cv_took) / 0.35); push(760, lerp(700, 1300, sm(q)), 1, (1 - q) * 0.4); const s = blob([[-80, 0], [-90, -170], [-50, -200], [50, -200], [90, -170], [80, 0]], { wash: '#c8a868', washA: 1, w: 2.4, col: '#4a3010', key: 32844 }); shadeG(s.path, -90, 0, 90, 0, '#6a4a1a', 0.4); txt('CACAO', 0, -90, 34, { font: 'Osw', col: '#5a2a10' }); pop();
      if (q >= 1) for (let i = 0; i < 8; i++) { const r = rng(32845 + i), qq = clamp((t - EV.cv_took - 0.35) / 0.5); cacaoBean(760 + (r() - 0.5) * 300 * qq, 1310 - Math.sin(qq * 3.14) * 60 * r(), 0.4, r() * 6 + qq * 4, { key: 32845 + i }); } }
  }
  function front(t) {                                                     // передний: каменный пол-плитка, корзина с бобами, кувшин, кошка монастыря, свечи
    const fl = rect(-500, 1440, 2200, 520, { wash: '#b8865a', washA: 1, w: 3, col: '#4a2a10', key: 32860 }); shadeG(fl.path, 0, 1440, 0, 1960, '#5a3418', 0.45); for (let i = 0; i < 14; i++) pencil([[-500 + i * 170, 1440], [-560 + i * 190, 1960]], { w: 2, col: '#6a4020', a: 0.6, pass2: false }); for (let j = 0; j < 4; j++) pencil([[-500, 1500 + j * 110], [1700, 1500 + j * 110]], { w: 2, col: '#6a4020', a: 0.5, pass2: false });
    push(160, 1540, 1); blob([[-80, 0], [-90, -90], [90, -90], [80, 0]], { wash: '#a8743a', washA: 1, w: 2 }); for (let i = 0; i < 12; i++) { const r = rng(32861 + i); cacaoBean(-60 + r() * 120, -96 - r() * 24, 0.4, r() * 3, { key: 32861 + i }); } pop();
    push(1140, 1560, 1); const j = shape(spline([[-40, 0], [-60, -80], [-30, -150], [30, -150], [60, -80], [40, 0]], false, 6), { wash: '#2a5ab8', washA: 1, w: 2.4, col: '#0a1a4a' }); shadeG(j.path, -60, 0, 60, 0, '#0a1a4a', 0.5); pencil([[-50, -90], [50, -90]], { w: 6, col: '#f4f0e6', pass2: false }); pop();
    for (let i = 0; i < 2; i++) { push(1260 + i * 60, 1560, 1); rect(-10, -100, 20, 100, { wash: '#f4f0e0', washA: 1, w: 1.4 }); const fl2 = Math.sin(t * 8 + i) * 3; blob([[-6, -100], [0, -130 + fl2], [6, -100]], { wash: '#ffd060', washA: 1, line: false }); glow(0, -112, 40, 'rgba(255,200,100,1)', 0.5); pop(); }
  }
  WORLD.convent = (t, u, cat) => {
    lay(10, () => { hall(t); haze('#3a2414', 0.05); });
    lay(2.6, () => { hearth(t); });
    lay(1.6, () => { lightPool(HX, 1340, 500, 90, 'rgba(255,150,60,1)', 0.35); table(t); });
    lay(1, () => { lightPool(600, 1470, 700, 130, 'rgba(255,170,90,1)', 0.3); cat(); front(t); castShadow(820, 1450, 300, 180, 0.8, 0.35); });
    lay(0.65, () => { push(-170, 1960, 1.5); rect(-100, -360, 200, 360, { wash: '#8a7a5a', washA: 1, w: 3 }); hatch(rect(-100, -360, 200, 360, { line: false }).path, bbOf([[-100, -360], [100, 0]]), { gap: 10, a: 0.3, col: '#3a2a1a', ang: 0.5, key: 32870, w: 1.4 }); pop();
      push(1270, 1960, 1.5); ell(0, -60, 110, 70, { wash: '#c86a3a', washA: 1, w: 3 }); pop();
      motes(14, [100, 500, 1000, 1400], '#ffd8a0', t, 32871, { sp: 2, sz: 3, a: 0.35, wob: 4 }); moodDark(500, 1050, 520, 1500, '#100604', 0.45); });
  };
  DIR.convent = {
    outfit: 'monkG', light: { side: -1, rim: '#ffa050' }, grade: ['#ffa050', 0.05],
    act: () => [[S0.convent, 'talk'], [EV.cv_took, 'shock'], [EV.cv_pepper, 'smug'], [EV.cv_sugar, 'grin'], [EV.cv_cin, 'awe']],
    pose: (t, u, b) => Object.assign(b, { x: 800, y: 1620, s: 1.14, flip: true, look: t > EV.cv_pepper && t < EV.cv_sugar ? [0.6, -0.6] : [-0.8, 0.1], hand: t > EV.cv_pepper && t < EV.cv_sugar ? [300, -420] : t > EV.cv_sugar ? [260, -330] : [180, -260], handF: [-90, -230], prop: 'molinilloP', propAng: 0, squint: t > EV.cv_cin + 0.3, tailUp: t > EV.cv_cin }),
    cam: () => [[S0.convent, 620, 1060, 0.24], [EV.cv_pepper, 600, 1060, 0.25], [S1.convent, 580, 1080, 0.27]],
    hud: t => infoPlate(t, EV.cv_pepper, S1.convent - 0.1, { kind: 'swap', title: 'ВКУС', a: 'ЧИЛИ', b: 'САХАР', ia: INGR_C32.chili, ib: INGR_C32.sugar, tb: EV.cv_sugar, y: 560 })
  };
  // переход: кадр хижины сворачивается снизу вверх, как пергаментный свиток; под ним — монастырская кухня
  TRANS_IN.convent = { a: 0.25, b: 0.5, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), y = 1980 - e * 2140, R = 46 + e * 30; drawBuf(B, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, Math.max(0, y)); ctx.clip(); drawBuf(A, 1, 540, 960); ctx.restore();
      if (y > -R) { const g = ctx.createLinearGradient(0, y - R, 0, y + R); g.addColorStop(0, '#8a6a3a'); g.addColorStop(0.45, '#f4e6c0'); g.addColorStop(1, '#6a4a20'); ctx.fillStyle = g; ctx.fillRect(0, y - R, 1080, R * 2);
        ctx.strokeStyle = '#4a2a10'; ctx.lineWidth = 3; ctx.strokeRect(-4, y - R, 1088, R * 2); } });
  } };
})();
