/* 035 — `fix`: «Сара Хамуда, беременная, не нашла кунафу — и слепила плитку сама!»
   Ночная кухня в Дубае: бирюзовая плитка, окно с огнями небоскрёбов, часы 23:40, холодильник с магнитами, полка с банками, пустая картонная коробка «КУНАФА», подвесная лампа.
   Сара (стилизованный человек, живот) у столешницы. «Сара» — входит и открывает шкаф; «беременная» — живот пульсирует, над головой облачко-тяга с нитями кадаифа; «не нашла кунафу» — полка пуста,
   облачко перечёркивается красным крестом, Сара разводит руками; «слепила» — ладони давят шоколад в форму на столе, ложка льёт зелёный крем с кадаифом; «сама!» — плитка вынута, блик, искры, Том хлопает.
   Главный свет — подвесная лампа над столом (тёплый пул), второй — холодный синий из окна. Том-кондитер (hoodDub) справа. Переход В сцену: жалюзи — 8 горизонтальных створок по очереди
   переворачиваются ребром, старая сцена на лицевой стороне, новая — на обороте. */
(() => {
  EV.fx_sara = wtw('s6', 'Сара');
  EV.fx_preg = wtw('s6', 'беременная,');
  EV.fx_not = wtw('s6', 'не');
  EV.fx_made = wtw('s6', 'слепила');
  EV.fx_self = wtw('s6', 'сама!');
  SHAKES.push([EV.fx_not + 0.5, 0.14, 5], [EV.fx_self + 0.1, 0.14, 4]);
  KEYW.push('беременная,', 'сама!');
  const belly = t => 1 + 0.12 * Math.sin(clamp((t - EV.fx_preg) / 0.8) * 12.56) * (1 - clamp((t - EV.fx_preg) / 0.8));
  const cloud = t => sm(clamp((t - EV.fx_preg - 0.1) / 0.4));
  const cross = t => sm(clamp((t - EV.fx_not - 0.55) / 0.3));
  const press = t => clamp((t - EV.fx_made) / 0.7);
  const done = t => sm(clamp((t - EV.fx_self) / 0.4));

  function back(t) {                                                       // дальний план: бирюзовая плитка, окно с ночным городом, часы, холодильник, полка с банками
    vgrad(-700, 1700, ['#1a3a3a', '#2a5a5a', '#4a7a70']);
    for (let r = 0; r < 14; r++) for (let c = 0; c < 12; c++) rect(-200 + c * 130 + (r % 2) * 65, -200 + r * 110, 124, 104, { wash: (r + c) % 3 ? '#3a7a74' : '#2e665e', washA: 0.55, w: 1.4, col: '#143a34' });
    push(700, 330, 1); rect(-230, -230, 460, 460, { wash: '#2a1a10', washA: 1, w: 10, col: '#1a0a04', key: 35600 }); ctx.save(); ctx.beginPath(); ctx.rect(-218, -218, 436, 436); ctx.clip(); vgrad(-220, 220, ['#0e1a3a', '#3a2a5a', '#7a4a6a']);
    for (let i = 0; i < 9; i++) { const q = rng(35610 + i), bw = 40 + q() * 40, bh = 100 + q() * 220; rect(-220 + i * 52, 220 - bh, bw, bh, { wash: '#16163a', washA: 1, w: 1.4, col: '#0a0a1a' }); for (let k = 0; k < Math.floor(bh / 30); k++) if (q() < 0.6) rect(-214 + i * 52 + (k % 2) * 14, 230 - bh + k * 30, 10, 14, { wash: '#ffd870', washA: 0.5 + 0.4 * Math.sin(t * 1.5 + k + i), line: false }); }
    ctx.restore(); pencil([[0, -230], [0, 230]], { w: 8, col: '#1a0a04', pass2: false }); pencil([[-230, 0], [230, 0]], { w: 8, col: '#1a0a04', pass2: false }); glow(0, 0, 330, 'rgba(120,150,255,1)', 0.14); pop();
    push(180, 260, 1); ell(0, 0, 80, 80, { wash: '#f4ecd8', washA: 1, w: 6, col: '#3a2a1a', key: 35620 }); for (let i = 0; i < 12; i++) { const a = i * 0.5236; pencil([[Math.cos(a) * 64, Math.sin(a) * 64], [Math.cos(a) * 72, Math.sin(a) * 72]], { w: 3, col: '#3a2a1a', pass2: false }); }
    pencil([[0, 0], [Math.cos(-2.2) * 40, Math.sin(-2.2) * 40]], { w: 7, col: '#1a1a1a', pass2: false }); pencil([[0, 0], [Math.cos(0.9 + t * 0.02) * 56, Math.sin(0.9 + t * 0.02) * 56]], { w: 4, col: '#1a1a1a', pass2: false }); ell(0, 0, 7, 7, { wash: '#c8341a', washA: 1, line: false }); pop();
    push(930, 1040, 1); rect(-150, -420, 300, 620, { wash: '#d8dce0', washA: 1, w: 3.4, col: '#3a3e46', key: 35630 }); pencil([[-150, -140], [150, -140]], { w: 4, col: '#3a3e46', pass2: false }); rect(120, -380, 14, 120, { wash: '#8a8e96', washA: 1, w: 1.6 }); rect(120, -90, 14, 120, { wash: '#8a8e96', washA: 1, w: 1.6 });
    for (const [mx, my, mc] of [[-90, -330, '#e83a3a'], [-30, -290, '#3a8ae8'], [30, -340, '#e8c83a'], [-60, -230, '#5ac84a']]) { rect(mx - 18, my - 14, 36, 28, { wash: mc, washA: 1, w: 1.6, col: '#2a1a0a' }); } pop();
    rect(-100, 640, 760, 16, { wash: '#6a4a2a', washA: 1, w: 2, col: '#1a0a04' }); for (let i = 0; i < 6; i++) { push(-60 + i * 120, 640, 1); rect(-26, -90, 52, 90, { wash: ['#e8c890', '#d8885a', '#9ac078', '#e8d8a8', '#b8a0c8', '#e8b878'][i], washA: 0.85, w: 2, col: '#3a2a1a', key: 35640 + i }); rect(-30, -104, 60, 16, { wash: '#8a5a2a', washA: 1, w: 1.6 }); pop(); }
    rect(-100, 900, 760, 16, { wash: '#6a4a2a', washA: 1, w: 2, col: '#1a0a04' });
    push(220, 900, 1, -0.04); rect(-70, -96, 140, 96, { wash: '#b89868', washA: 1, w: 2.4, col: '#3a2410', key: 35650 }); txt('КУНАФА', 0, -40, 28, { font: 'Osw', col: '#6a2a10', align: 'center' }); pencil([[-70, -60], [70, -60]], { w: 1.6, col: '#6a4a20', pass2: false }); pop();
    haze('#3a7a74', 0.06);
  }
  function mid(t) {                                                        // Сара: волосы за спиной, живот, ладони; реакция по словам
    const sx = 440, sy = 1560, ss = 1.5, sd = EV.fx_not + 0.4 > t ? 0 : 1;
    push(sx, sy, ss); blob([[-44, -300], [-60, -180], [-52, -90], [-28, -120], [30, -120], [52, -90], [60, -180], [44, -300]], { wash: '#1e100a', washA: 1, w: 2, col: '#0a0604' }); pop();
    const f = t < EV.fx_not ? (t < EV.fx_preg ? 'smile' : 'calm') : (t < EV.fx_made ? 'shock' : (t < EV.fx_self ? 'smile' : 'grin'));
    const aL = t < EV.fx_not ? 'hold' : (t < EV.fx_made ? 'up' : 'hold'), aR = t < EV.fx_made ? (t < EV.fx_not ? 'point' : 'up') : 'hold';
    human(sx, sy, ss, t, { body: '#e8c8d0', bodyD: '#9a6a78', legs: '#3a3a4a', hair: '#1e100a', face: f, armL: aL, armR: aR, seed: 35660, look: t < EV.fx_not ? 0.4 : 0 });
    push(sx + 26 * ss, sy - 150 * ss, belly(t) * ss); ell(0, 0, 54, 50, { wash: '#e8c8d0', washA: 1, w: 2.4, col: '#1c120a', key: 35661 }); pencil([[-30, -22], [-10, -34]], { w: 4, col: '#fff4f4', a: 0.5, pass2: false }); pop();
    const cl = cloud(t); if (cl > 0) { push(sx + 190, sy - 600 - (1 - cl) * 40, cl);
      ell(-50, 40, 10, 10, { wash: '#ffffff', washA: 0.9, w: 1.6, col: '#3a2a1a' }); ell(-24, 14, 16, 16, { wash: '#ffffff', washA: 0.9, w: 1.6, col: '#3a2a1a' });
      blob([[-120, -30], [-90, -90], [0, -110], [100, -90], [130, -20], [90, 40], [0, 56], [-90, 36]], { wash: '#fffaf0', washA: 0.97, w: 3, col: '#3a2a1a', key: 35662 });
      kadayif(0, -26, 0.5, t, { n: 14, w: 120, key: 35663 }); ell(-46, -40, 8, 6, { wash: '#8ab030', washA: 1, line: false });
      const cr = cross(t); if (cr > 0) { pencil([[-80, -80], [-80 + 160 * cr, -80 + 130 * cr]], { w: 16, col: '#d81a1a', pass2: false }); if (cr > 0.5) pencil([[80, -80], [80 - 160 * (cr - 0.5) * 2, -80 + 130 * (cr - 0.5) * 2]], { w: 16, col: '#d81a1a', pass2: false }); } pop(); }
  }
  function counter(t) {                                                    // столешница: форма для плитки, миска с кремом, шоколад, ложка, готовая плитка
    const pr = press(t), dn = done(t);
    rect(-300, 1430, 1900, 700, { wash: '#8a6a48', washA: 1, w: 3, col: '#1a0a04', key: 35670 }); rect(-300, 1430, 1900, 26, { wash: '#d8c8a8', washA: 1, w: 2.4, col: '#3a2a1a' });
    for (let i = 0; i < 9; i++) pencil([[-300, 1480 + i * 52], [1600, 1476 + i * 52 + (i % 3) * 6]], { w: 1.6, col: '#4a3018', a: 0.35, pass2: false });
    push(620, 1520, 1); rect(-170, -30, 340, 80, { wash: '#2a2a32', washA: 1, w: 3, col: '#0a0a10', key: 35680 }); for (let i = 0; i < 3; i++) rect(-150 + i * 100, -20, 90, 54, { wash: pr > 0.2 + i * 0.2 ? '#4a2a16' : '#1a1a22', washA: 1, w: 1.6, col: '#0a0a10' });
    if (pr > 0.4) { kadayif(0, -30, 0.5, t, { n: 10, w: 100, key: 35681 }); }
    for (let i = 0; i < 3; i++) if (pr > 0.3 + i * 0.2) ell(-100 + i * 100, -12, 10, 6, { wash: '#8ab030', washA: 0.9, line: false });
    pop();
    push(1000, 1480, 1); blob([[-70, 0], [-60, -60], [0, -70], [60, -60], [70, 0], [0, 16]], { wash: '#e8e0c8', washA: 1, w: 2.6, col: '#3a2a1a', key: 35690 }); ell(0, -62, 56, 12, { wash: '#8ab030', washA: 1, w: 1.8, col: '#4a6a10' }); pop();
    for (let i = 0; i < 4; i++) { push(180 + i * 70, 1540 + (i % 2) * 14, 1, 0.3 * i); rect(-24, -14, 48, 28, { wash: '#4a2a16', washA: 1, w: 1.8, col: '#1a0a04', key: 35700 + i }); pop(); }
    if (dn > 0) { push(560, 1400 - (1 - dn) * 60, 1.25 * dn); ell(0, 56, 110, 14, { wash: '#000000', washA: 0.3, line: false }); barPiece(0, 0, 0.95, 0, { key: 35710, cut: 1 }); glow(0, 0, 220, 'rgba(255,214,120,1)', 0.4 * dn); pop(); for (let i = 0; i < 12; i++) { const a = i * 0.52 + t, q = (t - EV.fx_self) * 1.2; ell(620 + Math.cos(a) * (90 + q * 80), 1420 + Math.sin(a) * (60 + q * 50), 3.4, 3.4, { wash: '#fff4c0', washA: Math.max(0, 0.9 - q * 0.6), line: false }); } }
  }
  function lamp(t) {                                                       // подвесная лампа над столом: главный источник
    push(620, 0, 1); pencil([[0, -400], [0, 840]], { w: 3, col: '#1a1a1a', pass2: false }); poly([[-90, 940], [90, 940], [56, 840], [-56, 840]], { wash: '#d8a030', washA: 1, w: 3, col: '#4a2a08', key: 35720 }); ell(0, 946, 54, 16, { wash: '#fff0a0', washA: 1, line: false }); glow(0, 960, 360, 'rgba(255,220,130,1)', 0.38 + 0.03 * Math.sin(t * 4)); pop();
  }
  function front(t) {                                                      // передний план: край шкафа, пар от плиты, крошки, бликующие капли
    rect(1010, 300, 200, 1500, { wash: '#4a2e18', washA: 1, w: 3, col: '#1a0a04', key: 35730 }); rect(1010, 300, 14, 1500, { wash: '#8a5a30', washA: 1, line: false });
    for (let i = 0; i < 5; i++) { const q = (t * 0.4 + i / 5) % 1; ell(160 + i * 160 + Math.sin(q * 6 + i) * 24, 1880 - q * 260, 22 + q * 28, 14 + q * 18, { wash: '#ffffff', washA: 0.14 * (1 - q), line: false }); }
    for (let i = 0; i < 10; i++) { const q = rng(35740 + i); push(-30 + i * 120, 1900 + q() * 30, 1, q() * 6); poly([[-16, 0], [-6, -18], [14, -14], [20, 4]], { wash: '#4a2a16', washA: 1, w: 1.6, col: '#1a0a04', key: 35750 + i }); pop(); }
  }
  WORLD.fix = (t, u, cat) => {
    lay(14, () => { back(t); }); lay(3.4, () => { lamp(t); });
    lay(1.3, () => { lightPool(620, 1470, 640, 150, 'rgba(255,214,120,1)', 0.34); mid(t); counter(t); });
    lay(1, () => { cat(); castShadow(900, 1850, 140, 40, 0.35, 0.2); });
    lay(0.7, () => { front(t); motes(10, [0, 1000, 900, 1500], '#ffe8b0', t, 35760, { sp: -1, sz: 3, a: 0.3, wob: 8 }); moodDark(540, 1100, 620, 1500, '#05100e', 0.3); });
  };
  DIR.fix = {
    outfit: 'hoodDub', light: { side: -1, rim: '#ffd0a0' }, grade: ['#ffa060', 0.06],
    act: () => [[S0.fix, 'neutral'], [EV.fx_preg, 'awe'], [EV.fx_not, 'sideeye'], [EV.fx_made, 'proud'], [EV.fx_self, 'laugh']],
    pose: (t, u, b) => Object.assign(b, { x: 790, y: 1830, s: 1.1, flip: true, look: [-0.8, 0.1], hand: [110, -250], handF: [-90, -200], walk: t < S0.fix + 0.6 ? t * 9 : undefined }),
    hud: t => infoPlate(t, EV.fx_not + 0.4, S1.fix - 0.1, { kind: 'num', title: 'ТЯГА БЕРЕМЕННОЙ', big: '= РЕЦЕПТ', sub: '', y: 520 }),
    cam: () => [[S0.fix, 560, 1160, 0.2], [EV.fx_preg, 520, 1140, 0.24], [EV.fx_made, 560, 1190, 0.26], [S1.fix, 600, 1180, 0.25]]
  };
  TRANS_IN.fix = { a: 0.15, b: 0.5, runA: 0.4, fx(k, t, A, B) {
    const N = 8, h = 1920 / N;
    scr(() => { for (let i = 0; i < N; i++) { const q = clamp(k * 1.75 - i * 0.11), yc = i * h + h / 2, face = q < 0.5, sc = Math.abs(Math.cos(q * Math.PI)); ctx.save(); ctx.beginPath(); ctx.rect(0, i * h, 1080, h); ctx.clip(); ctx.translate(0, yc); ctx.scale(1, Math.max(0.02, sc)); ctx.translate(0, -yc); drawBuf(face ? A : B, 1, 540, 960);
      ctx.fillStyle = `rgba(20,10,0,${0.5 * (1 - sc)})`; ctx.fillRect(0, i * h, 1080, h); ctx.restore(); ctx.strokeStyle = 'rgba(30,18,6,0.8)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, i * h + h / 2 - h / 2 * sc); ctx.lineTo(1080, i * h + h / 2 - h / 2 * sc); ctx.stroke(); } });
  } };
})();
