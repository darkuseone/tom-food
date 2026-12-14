/* 036 — `fukuoka`: «В 1990-м в Фукуоке открылся «Дядя Тэцу», а в 2015-м — в Торонто.»
   Слой 1990 → 2015 (бренд едет по миру): Том (итамаэ-кондитер) у входа в лавку «Дядя Тэцу» на ночной улице Хаката (Фукуока): бумажные фонари, нурэн, вывеска с круглым логотипом толстого усатого дяди-повара,
   окно в пекарню с печью и лотками тортов, очередь у двери. «1990-м» — табличка года; «в Фукуоке» — над дверью загорается вывеска; «открылся» — Том большими ножницами перерезает красную ленточку, створки раздвигаются, свет и пар
   изнутри; «2015-м» — полоса переезда стирает Фукуоку справа налево, за ней — тот же магазин, но ночь в Торонто: снег, телебашня CN, кленовый флаг, вывеска меняет подпись; «Торонто» — Том ставит коробку на прилавок, у двери
   вырастает очередь. Главный свет — витрина/печь (тёплый), второй — фонари и неон (красный/холодный). Переход В сцену: «табло вылета» — плитки переворачиваются волной, как на вокзальном табло. */
(() => {
  EV.fk_year = wtw('s6', '1990-м');
  EV.fk_fuk = wtw('s6', 'Фукуоке');
  EV.fk_open = wtw('s6', 'открылся');
  EV.fk_uncle = wtw('s6', '«Дядя');
  EV.fk_2015 = wtw('s6', '2015-м');
  EV.fk_tor = wtw('s6', 'Торонто.');
  SHAKES.push([EV.fk_open + 0.2, 0.1, 3], [EV.fk_2015 + 0.1, 0.12, 5]);
  KEYW.push('Фукуоке', 'Торонто.');
  const cutK = t => clamp((t - EV.fk_open) / 0.5);
  const panK = t => sm(clamp((t - EV.fk_2015 + 0.1) / 0.55));                      // 0 — Фукуока, 1 — Торонто
  const queueK = (t, t0) => clamp((t - t0) / 1.2);

  function skyF(t) {                                                      // дальний план Фукуоки: ночное небо, огни Хакаты, мост, вывески
    vgrad(-700, 1600, ['#0a1230', '#2a2a5a', '#6a3a5a']);
    for (let i = 0; i < 40; i++) { const q = rng(37501 + i); ell(-300 + q() * 1700, -500 + q() * 700, 1.5, 1.5, { wash: '#fff4d0', washA: 0.4 + 0.4 * Math.sin(t * 2 + i), line: false }); }
    for (const [bx, bw, bh] of [[-100, 200, 520], [130, 180, 400], [340, 240, 600], [830, 200, 480], [1060, 250, 640], [1320, 180, 420]]) { const p = rect(bx, 900 - bh, bw, bh, { wash: '#2a2a50', washA: 1, w: 2.4, col: '#0a0a20', key: 37510 + bx }); windows(bx + 8, 900 - bh + 14, bw - 16, bh - 28, 5, Math.floor(bh / 38), bx, 0.5, '#ffe0a0', '#ff9ac8', 0.85); }
    for (const [sx, sy, c, tx] of [[200, 640, '#e8402a', 'ラーメン'], [920, 560, '#2a8ad8', 'HAKATA']]) { rect(sx - 76, sy - 32, 152, 64, { wash: c, washA: 1, w: 2.4, col: '#0a0a20' }); txt(tx, sx, sy + 12, 32, { font: 'Osw', col: '#ffffff', align: 'center' }); glow(sx, sy, 160, c === '#e8402a' ? 'rgba(255,80,60,1)' : 'rgba(80,160,255,1)', 0.3); }
    haze('#6a3a6a', 0.1);
  }
  function skyT(t) {                                                      // дальний план Торонто: снежная ночь, телебашня CN с капсулой и иглой, небоскрёбы, вертолёт
    vgrad(-700, 1600, ['#101a30', '#2a3a5a', '#7a8aa8']);
    for (let i = 0; i < 30; i++) { const q = rng(37521 + i); ell(-300 + q() * 1700, -500 + q() * 600, 1.5, 1.5, { wash: '#eef4ff', washA: 0.4 + 0.4 * Math.sin(t * 2 + i), line: false }); }
    for (const [bx, bw, bh] of [[-100, 220, 460], [150, 180, 380], [800, 220, 440], [1040, 240, 560], [1300, 200, 400]]) { const p = rect(bx, 900 - bh, bw, bh, { wash: '#3a4a68', washA: 1, w: 2.4, col: '#0a1228', key: 37530 + bx }); windows(bx + 8, 900 - bh + 14, bw - 16, bh - 28, 5, Math.floor(bh / 38), bx, 0.5, '#fff0c0', '#b8d8ff', 0.8); }
    push(560, 900, 1); poly([[-30, 0], [30, 0], [10, -520], [-10, -520]], { wash: '#9aa8bc', washA: 1, w: 2.4, col: '#0a1228', key: 37540 }); ell(0, -540, 66, 24, { wash: '#b8c4d4', washA: 1, w: 2.8, col: '#0a1228', key: 37541 }); poly([[-16, -560], [16, -560], [4, -840], [-4, -840]], { wash: '#9aa8bc', washA: 1, w: 2.2, col: '#0a1228', key: 37542 }); glow(0, -540, 120, 'rgba(255,230,180,1)', 0.35); glow(0, -840, 30, 'rgba(255,60,60,1)', 0.6 * (0.6 + 0.4 * Math.sin(t * 4))); pop();
    haze('#8a9ab8', 0.1);
  }
  function street(t) {                                                    // средний план: стена лавки, нурэн, вывеска-логотип, окно в пекарню с печью, фонари
    rect(-300, 360, 1800, 1100, { wash: '#e8d8b8', washA: 1, w: 3, col: '#4a3a20', key: 37550 }); for (let i = 0; i < 8; i++) pencil([[-300 + i * 230, 360], [-300 + i * 230, 1460]], { w: 2, col: '#8a7a58', a: 0.4, pass2: false });
    rect(-300, 980, 1800, 480, { wash: '#6a2a2a', washA: 1, w: 3, col: '#2a0a0a', key: 37551 });
    push(700, 520, 1); rect(-300, -90, 600, 180, { wash: '#2a0a14', washA: 1, w: 6, col: '#e8c860', key: 37552 }); const open = sm(cutK(t)), pn = panK(t);
    txt('UNCLE TETSU', 0, 18, 84, { font: 'Osw', col: lerpC('#6a5a30', '#ffe68a', 0.4 + 0.6 * open), align: 'center' }); txt(pn < 0.5 ? 'FUKUOKA · 1990' : 'TORONTO · 2015', 0, 70, 30, { font: 'Osw', col: '#f4d8a0', align: 'center' }); glow(0, 0, 340, 'rgba(255,210,110,1)', 0.18 + 0.2 * open); pop();
    push(260, 640, 1); ell(0, 0, 120, 120, { wash: '#fff4d8', washA: 1, w: 6, col: '#c8243a', key: 37553 });                                 // круглый логотип дяди
    ell(0, 14, 62, 56, { wash: '#f0c8a0', washA: 1, w: 2.4, col: '#4a2a10' }); ell(-22, 4, 8, 8, { wash: '#1a1210', washA: 1, line: false }); ell(22, 4, 8, 8, { wash: '#1a1210', washA: 1, line: false }); pencil(spline([[-36, 26], [-14, 18], [0, 26], [14, 18], [36, 26]], false, 8), { w: 8, col: '#2a1a10', pass2: false }); pencil([[-24, 42], [24, 42]], { w: 3, col: '#a84a3a', pass2: false });
    rect(-52, -66, 104, 30, { wash: '#ffffff', washA: 1, w: 2.4, col: '#4a2a10' }); ell(0, -74, 54, 32, { wash: '#ffffff', washA: 1, w: 2.6, col: '#4a2a10' }); pop();
    push(1000, 700, 1); const win = rect(-170, -120, 340, 340, { wash: '#2a1008', washA: 1, w: 6, col: '#e8c860', key: 37560 }); glow(0, 40, 280, 'rgba(255,150,60,1)', 0.3); const ov = rect(-140, -40, 280, 200, { wash: '#8a5a38', washA: 1, w: 3, col: '#2a1408', key: 37561 }); ell(0, 60, 80, 56, { wash: '#1a0a04', washA: 1, line: false }); for (let i = 0; i < 3; i++) { const fl = 0.8 + 0.2 * Math.sin(t * 13 + i); poly([[-30 + i * 30, 100], [-30 + i * 30 + 12, 100 - 56 * fl], [-30 + i * 30 + 24, 100]], { wash: '#ff8a20', washA: 1, line: false }); }
    for (let r = 0; r < 2; r++) { rect(-150, -100 + r * 36, 300, 8, { wash: '#a8a8b0', washA: 1, w: 1.6 }); for (let i = 0; i < 5; i++) { push(-110 + i * 56, -102 + r * 36, 0.17); cakeSlab(0, 0, 1, 0, { key: 37562 + i + r * 6, crumb: 0 }); pop(); } } pop();
    for (const lx of [440, 880]) for (let j = 0; j < 2; j++) { const sw = Math.sin(t * 1.5 + lx + j) * 0.05; push(lx - 70 + j * 140, 360, 1, sw); pencil([[0, -100], [0, 40]], { w: 2.4, col: '#1a0a04', pass2: false }); const la = blob([[-30, 40], [-38, 90], [-22, 140], [22, 140], [38, 90], [30, 40]], { wash: '#d9282b', washA: 1, w: 2.6, col: '#4a0808', key: 37570 + lx + j }); shadeG(la.path, 38, 90, -30, 90, '#4a0808', 0.45); glow(0, 90, 130, 'rgba(255,100,60,1)', 0.38); pop(); }
  }
  function door(t) {                                                      // дверь лавки: красная ленточка, створки раздвигаются на «открылся», свет и пар изнутри
    const ck = cutK(t), x0 = 560, y0 = 1420; push(x0, y0, 1); rect(-170, -380, 340, 380, { wash: '#2a0a14', washA: 1, w: 5, col: '#e8c860', key: 37580 }); const lit = ck;
    ctx.save(); ctx.beginPath(); ctx.rect(-160, -370, 320, 370); ctx.clip(); const g = ctx.createLinearGradient(0, -370, 0, 0); g.addColorStop(0, lerpC('#2a0a14', '#ffd890', lit)); g.addColorStop(1, lerpC('#2a0a14', '#ffb860', lit)); ctx.fillStyle = g; ctx.fillRect(-160, -370, 320, 370); for (let i = 0; i < 4; i++) { const q = (t * 0.5 + i / 4) % 1; ell(-60 + i * 40, -40 - q * 280, 24 + q * 30, 16 + q * 22, { wash: '#ffffff', washA: 0.34 * lit * (1 - q), line: false }); } ctx.restore();
    for (const sd of [-1, 1]) { const w = 160 * (1 - 0.85 * sm(ck)); rect(sd < 0 ? -160 : 160 - w, -370, w, 370, { wash: '#7a4a2a', washA: 1, w: 3, col: '#2a1408', key: 37581 + sd }); }
    if (ck < 1) { const kk = sm(clamp((t - EV.fk_open) / 0.3)); pencil([[-180, -190 - 6], [-8 * kk, -190 + 8 * kk * 0]], { w: 12, col: '#d9282b', pass2: false }); pencil([[180, -190], [8 * kk + (1 - kk) * 180 - 8, -190 + 70 * kk]], { w: 12, col: '#d9282b', pass2: false }); }
    pop();
  }
  function queue(t) {                                                     // очередь у двери: в Фукуоке — трое, в Торонто — четверо в шапках, у каждого коробка
    const pn = panK(t), n = pn < 0.5 ? 3 : 4, q0 = pn < 0.5 ? EV.fk_open : EV.fk_2015 + 0.4, cols = pn < 0.5 ? ['#c84a6a', '#4a8a7a', '#d8a030', '#8a4aa8'] : ['#2a5a9a', '#c8402a', '#5a8a3a', '#a85aa8'];
    for (let i = 0; i < n; i++) { const a = clamp(queueK(t, q0) * 4 - i * 0.7); if (a <= 0) continue; const x = 960 - i * 130 + (1 - sm(a)) * 260; human(x, 1440 + (i % 2) * 14, 0.78, t, { body: cols[i], legs: '#2a2a3a', hair: ['#1a1210', '#4a2a14', '#1a1a2a', '#6a3a1a'][i], face: 'smile', armL: 'hold', armR: 'down', seed: 37590 + i, flip: -1, hat: pn > 0.5 ? 'beanie' : undefined, hatCol: ['#c8242a', '#2a5a9a', '#f4f0e8'][i % 3] }); }
  }
  function front(t) {                                                     // передний план: стопка коробок с лентой, фонарь, снег (Торонто) или лепестки (Фукуока)
    push(120, 1900, 1.25); for (let i = 0; i < 3; i++) { const bw = 150 - i * 14; rect(-bw / 2, -50 - i * 52, bw, 50, { wash: i % 2 ? '#fff0d0' : '#f4d890', washA: 1, w: 2.6, col: '#5a3a10', key: 37600 + i }); pencil([[0, -50 - i * 52], [0, -i * 52]], { w: 8, col: '#d9282b', pass2: false }); } pop();
    push(1000, 1930, 1.3); rect(-12, -190, 24, 190, { wash: '#3a2a1a', washA: 1, w: 2 }); ell(0, -210, 52, 40, { wash: '#d9282b', washA: 1, w: 2.6, col: '#4a0808', key: 37610 }); glow(0, -210, 140, 'rgba(255,90,60,1)', 0.4); pop();
    const pn = panK(t); for (let i = 0; i < 40; i++) { const q = rng(37620 + i), k = (t * (0.18 + q() * 0.14) + q()) % 1, x = ((q() * 1200 + k * (pn > 0.5 ? 60 : -200)) % 1200), y = 200 + k * 1500; if (pn > 0.5) ell(x, y, 4, 4, { wash: '#ffffff', washA: 0.8, line: false }); else ell(x, y, 5, 3, { wash: '#f8c8d8', washA: 0.8, line: false, rot: k * 6 }); }
  }
  WORLD.fukuoka = (t, u, cat) => {
    lay(18, () => { const pn = panK(t); skyF(t); if (pn > 0) { const wx = 1080 * (1 - pn); ctx.save(); ctx.beginPath(); ctx.rect(-300 + (wx > 0 ? 1500 - 1500 * pn : 0), -700, 1900, 2400); ctx.clip(); skyT(t); ctx.restore(); } });
    lay(4, () => { street(t); });
    lay(2, () => { queue(t); });
    lay(1.5, () => { rect(-300, 1540, 1900, 700, { wash: '#3a2a30', washA: 1, w: 3, col: '#0a0408', key: 37630 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) if ((r + c) % 2) rect(-300 + c * 220, 1540 + r * 140, 220, 140, { wash: '#fff0e0', washA: 0.1, line: false }); lightPool(560, 1560, 560, 110, 'rgba(255,170,80,1)', 0.34); door(t); });
    lay(1, () => { cat(); castShadow(820, 1670, 250, 110, 0.45, 0.24); });
    lay(0.65, () => { front(t); motes(12, [0, 200, 1100, 1500], '#ffd8a0', t, 37640, { sp: 2, sz: 3, a: 0.28, wob: 8 }); moodDark(560, 1000, 560, 1500, '#08040a', 0.4); });
  };
  DIR.fukuoka = {
    outfit: 'itaB', light: { side: -1, rim: '#ff9a60' }, grade: ['#ff9a68', 0.05],
    act: () => [[S0.fukuoka, 'talk'], [EV.fk_fuk, 'proud'], [EV.fk_open, 'grin'], [EV.fk_2015, 'awe'], [EV.fk_tor, 'smug']],
    pose: (t, u, b) => { const ck = cutK(t), cs = t > EV.fk_open && t < EV.fk_open + 0.6; const pn = panK(t); const bx = pn > 0.5 ? [150, -230] : [150, -250];
      return Object.assign(b, { x: 820, y: 1670, s: 1.16, flip: true, look: [-0.5, 0.2], hand: cs ? [188, -240 + Math.sin(t * 40) * 6] : t > EV.fk_open ? bx : [155, -270], handF: [-100, -235], tailUp: t > EV.fk_tor }); },
    afterCat: (t, u, P) => { const cs = t > EV.fk_open - 0.1 && t < EV.fk_open + 0.7, hx = P.x - (cs ? 188 : 155) * P.s, hy = P.y - 245 * P.s; if (cs) { const o = 0.5 + 0.5 * Math.sin(t * 40); push(hx, hy, P.s, 1.5); for (const sd of [-1, 1]) { pencil([[0, 0], [sd * 8 - o * sd * 24, 60]], { w: 5, col: CK.steel, pass2: false }); ell(sd * 18, -14, 10, 10, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#d9282b' }); } pop(); }
      else if (t > EV.fk_open + 0.7) { push(hx + 10, hy - 30, P.s, 0.1); rect(-64, -34, 128, 68, { wash: '#fff0d0', washA: 1, w: 2.8, col: '#5a3a10', key: 37650 }); pencil([[0, -34], [0, 34]], { w: 9, col: '#d9282b', pass2: false }); pencil([[-64, 0], [64, 0]], { w: 9, col: '#d9282b', pass2: false }); pop(); } },
    hud: t => infoPlate(t, EV.fk_year - 0.1, S1.fukuoka - 0.05, { kind: 'swap', title: 'ПУТЬ ТОРТА', a: 'ФУКУОКА', b: 'ТОРОНТО', ia: (s, tt) => { rect(-26, -22, 52, 8, { wash: '#d9282b', washA: 1, w: 1.6, col: '#4a0808' }); rect(-30, -34, 60, 8, { wash: '#d9282b', washA: 1, w: 1.6, col: '#4a0808' }); rect(-20, -14, 8, 38, { wash: '#d9282b', washA: 1, w: 1.6, col: '#4a0808' }); rect(12, -14, 8, 38, { wash: '#d9282b', washA: 1, w: 1.6, col: '#4a0808' }); }, ib: (s, tt) => { poly([[0, 28], [0, 8], [-24, 12], [-14, -4], [-26, -14], [-10, -14], [-8, -26], [0, -14], [8, -26], [10, -14], [26, -14], [14, -4], [24, 12], [0, 8]], { wash: '#e8242a', washA: 1, w: 1.6, col: '#4a0808' }); }, tb: EV.fk_2015, y: 560 }),
    cam: () => [[S0.fukuoka, 660, 1130, 0.25], [EV.fk_open, 610, 1150, 0.27], [EV.fk_2015 - 0.2, 640, 1130, 0.28], [S1.fukuoka, 650, 1130, 0.3]]
  };
  // переход «табло вылета»: плитки переворачиваются волной слева направо и сверху вниз, как на вокзальном табло
  TRANS_IN.fukuoka = { a: 0.15, b: 0.6, runA: 0.4, fx(k, t, A, B) {
    const C = 6, R = 10, tw = 1080 / C, th = 2000 / R;
    scr(() => { for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const p = clamp((k * 1.7 - (c * 0.05 + r * 0.035)) / 0.4), ang = p * 3.14159, sy = Math.max(0.03, Math.abs(Math.cos(ang))), x0 = c * tw, y0 = -20 + r * th, cy = y0 + th / 2, src = p < 0.5 ? A : B;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, tw + 1, th + 1); ctx.clip(); ctx.translate(0, cy); ctx.scale(1, sy); ctx.translate(0, -cy); drawBuf(src, 1, 540, 960); ctx.restore();
      ctx.strokeStyle = 'rgba(10,6,12,0.85)'; ctx.lineWidth = 3; ctx.strokeRect(x0, cy - th / 2 * sy, tw, th * sy); if (p > 0.02 && p < 0.98) { ctx.fillStyle = 'rgba(10,6,12,' + (0.4 * Math.sin(ang)) + ')'; ctx.fillRect(x0, cy - th / 2 * sy, tw, th * sy); } } });
  } };
})();
