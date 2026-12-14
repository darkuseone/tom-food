/* 036 — `air` ★ (ТОМ-МАЛЫШ): «А дрожит он от воздуха: белки взбиты в пену и запекаются на водяной бане!»
   Том-малыш (повар-кондитер chefB, s 0.66) ВНУТРИ коржа: мякиш в разрезе — тёплая пещера из пор-пузырей разного размера (стенки пор тонкие, сквозь них видны соседние), потолок — золотая корочка с тёмной каймой,
   пол — пористая губка поверх противня, а под ним — водяная баня (синяя вода, пар, пузырьки). «дрожит» — вся пещера колышется (стенки пор пляшут), Том-малыш качается; «воздуха:» — Том тычет в большой пузырь,
   он лопается (брызги плёнки, кольцо), плашка «ЖЕЛАТИН → ВОЗДУХ»; «белки» — сверху падает яйцо, трескается о край, белок стекает и сам вспухает в пену; «пену» — сверху входит гигантский венчик и взбивает
   (вихрь пузырей, поток подхватывает Тома-малыша: он держится за проволоку); «водяной бане» — уровень воды поднимается из-под пола, пар, Том-малыш топчется на противне и обмахивается. Главный свет — тёплое
   свечение духовки снизу (золотой пул), второй — холодный просвет сквозь корочку сверху. Переход В сцену: «пузыри» — снизу всплывают пузыри разного размера и в каждом (клип) — следующая сцена; растут и сливаются. */
(() => {
  EV.air_shake = wtw('s7', 'дрожит');
  EV.air_air = wtw('s7', 'воздуха:');
  EV.air_white = wtw('s7', 'белки');
  EV.air_foam = wtw('s7', 'пену');
  EV.air_water = wtw('s7', 'водяной');
  EV.air_bain = wtw('s7', 'бане!');
  SHAKES.push([EV.air_shake + 0.05, 0.3, 6], [EV.air_air + 0.35, 0.12, 5], [EV.air_white + 0.45, 0.1, 4], [EV.air_foam + 0.15, 0.3, 6], [EV.air_water + 0.1, 0.12, 4]);
  KEYW.push('дрожит', 'воздуха:', 'белки', 'пену', 'бане!');
  const SH = t => clamp((t - EV.air_shake) / 0.5) * (1 - clamp((t - EV.air_shake - 1.3) / 1.2)) * 1;      // амплитуда дрожи
  const popK = t => clamp((t - EV.air_air - 0.35) / 0.4);                                                  // пузырь лопнул
  const eggK = t => clamp((t - EV.air_white + 0.35) / 0.55);                                               // яйцо падает
  const whipK = t => sm(clamp((t - EV.air_foam + 0.3) / 0.5));                                               // венчик входит
  const waterK = t => sm(clamp((t - EV.air_water + 0.2) / 0.6));                                            // вода поднимается

  function pore(x, y, rx, ry, t, i, o = {}) {                                                              // пора: тонкая стенка-плёнка, внутри светлее, блик, дрожь
    const wb = 1 + Math.sin(t * 9 + i * 1.7) * 0.025 * (o.sh || 0), wx = Math.sin(t * 7 + i) * 4 * (o.sh || 0);
    ell(x + wx, y, rx * wb, ry / wb, { wash: o.col || '#fff3c8', washA: o.a ?? 0.55, w: 2.2, col: o.edge || '#b88a3a', a: 0.8 });
    ell(x + wx + rx * 0.08, y + ry * 0.12, rx * 0.8, ry * 0.76, { wash: '#ffe9a8', washA: 0.35, line: false });
    ell(x + wx - rx * 0.36, y - ry * 0.4, rx * 0.26, ry * 0.18, { wash: '#ffffff', washA: 0.85, line: false });
  }
  function back(t) {                                                                                      // дальний план: тёплая стена-мякиш, крупные поры, золотой потолок, свет духовки снизу
    vgrad(-700, 1700, ['#c8923a', '#f0cc72', '#ffe9a0', '#f4c860']);
    const sh = SH(t);
    for (let i = 0; i < 46; i++) { const q = rng(37700 + i); pore(-200 + q() * 1500, 120 + q() * 1500, 20 + q() * 70, 16 + q() * 54, t, i, { sh, a: 0.3 + q() * 0.3 }); }
    for (let i = 0; i < 6; i++) { const q = rng(37760 + i), x = -150 + q() * 1400; pencil([[x, 200], [x + 30 - q() * 60, 700], [x + 20 - q() * 40, 1300]], { w: 14, col: '#d9a548', a: 0.2, pass2: false }); }          // вертикальные «каналы» воздуха
    poly([[-300, -700], [1500, -700], [1500, 560], [1100, 610], [700, 580], [300, 620], [-300, 570]], { wash: '#c98a3a', washA: 1, w: 3.5, col: '#6a3a10', key: 37770 });                      // золотая корочка
    for (let i = 0; i < 18; i++) { const q = rng(37780 + i); ell(-280 + i * 100 + q() * 40, 560 + q() * 40, 40 + q() * 20, 14 + q() * 10, { wash: i % 2 ? '#e0a850' : '#a86a24', washA: 0.6, line: false }); }
    shaft(260, 580, 180, 900, 0.1, 'rgba(210,230,255,1)', 0.12); shaft(900, 580, 220, 900, -0.12, 'rgba(210,230,255,1)', 0.1);                                                           // холодный просвет сквозь корочку
    haze('#ffe098', 0.1);
  }
  function whisk(t) {                                                                                     // гигантский венчик сверху: вращается, вихрь пены
    const k = whipK(t); if (k <= 0) return; const y = -560 + k * 1180, sp = 1.2;
    push(870, y, 3.2); beaterWhip(0, 0, 1, t, sp); pop();
    for (let i = 0; i < 7; i++) { const aa = (i / 7 - 0.5) * 2, ph = Math.sin(t * 16 * sp + i) * 0.1, pts = [[0, -70], [aa * 44 + ph * 20, -10], [aa * 30, 70], [0, 100]].map(([px, py]) => [870 + px * 3.2, y + py * 3.2]); pencil(spline(pts, false, 10), { w: 9, col: '#4a5058', pass2: false }); pencil(spline(pts, false, 10), { w: 3, col: '#e8f0f8', a: 0.9, pass2: false }); }
    ell(870, y + 340, 220, 36, { wash: '#6a3a10', washA: 0.18, line: false });
    if (k > 0.6) for (let i = 0; i < 16; i++) { const a = t * 5 + i * 0.4, r = 120 + i * 9, q = i / 16; ell(870 + Math.cos(a) * r * 1.4, 1150 + Math.sin(a) * r * 0.32 + q * 40, 14 + q * 8, 11 + q * 6, { wash: '#ffffff', washA: 0.6 * (k - 0.6) / 0.4, w: 1.4, col: '#c9a244', a: 0.5 }); }
  }
  function bubbles(t) {                                                                                   // плавающие пузыри разного размера, один — тот, который лопается
    const sh = SH(t), pk = popK(t);
    for (let i = 0; i < 14; i++) { const q = rng(37800 + i), r = 38 + q() * 90; if (i === 3 && pk >= 1) continue; const bx = 70 + q() * 1000, by = 1500 - ((q() * 1300 + t * (30 + q() * 40)) % 1300), sq = i === 3 && pk > 0 ? 1 + pk * 0.4 : 1;
      pore(bx, by, r * sq, r * (2 - sq), t, i, { sh, a: 0.22, col: '#fffdf0', edge: '#c9a244' }); }
    if (pk > 0 && pk < 1) { const q = rng(37803), bx = 70 + q() * 1000; for (let j = 0; j < 12; j++) { const a = j / 12 * 6.28, d = pk * (80 + (j % 3) * 30); ell(bx + Math.cos(a) * d, 1120 + Math.sin(a) * d * 0.8, 9 * (1 - pk) + 2, 6 * (1 - pk) + 1, { wash: '#fff6d8', washA: 1 - pk, line: false }); } ell(bx, 1120, 120 * pk, 120 * pk, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4 * (1 - pk), col: '#ffffff', a: 1 - pk }); }
  }
  function floor(t) {                                                                                     // пол: пористая губка, противень, вода снизу, пар
    const wk = waterK(t), sh = SH(t), wl = 1760 - wk * 160;
    poly([[-300, 1540], [200, 1520 + Math.sin(t * 8) * 4 * sh], [560, 1560], [900, 1530], [1500, 1550], [1500, 2300], [-300, 2300]], { wash: '#e8b050', washA: 1, w: 3.4, col: '#6a3a10', key: 37820 });
    for (let i = 0; i < 26; i++) { const q = rng(37830 + i); pore(-200 + q() * 1500, 1580 + q() * 260, 16 + q() * 40, 10 + q() * 22, t, i + 40, { sh, a: 0.5 }); }
    rect(-300, 1950, 1800, 400, { wash: '#8a8a94', washA: 1, w: 3, col: '#2a2a32', key: 37840 }); pencil([[-300, 1950], [1500, 1950]], { w: 5, col: '#d8d8e0', pass2: false });                    // противень (край)
    ctx.save(); ctx.beginPath(); ctx.rect(-300, wl, 1800, 600); ctx.clip(); const g = ctx.createLinearGradient(0, wl, 0, wl + 300); g.addColorStop(0, 'rgba(120,200,240,0.92)'); g.addColorStop(1, 'rgba(30,90,140,0.96)'); ctx.fillStyle = g; ctx.fillRect(-300, wl, 1800, 600); ctx.restore();
    if (wk > 0) { for (let i = 0; i < 9; i++) pencil(spline([[-300 + i * 200, wl + 14], [-230 + i * 200, wl + 6 + Math.sin(t * 3 + i) * 5], [-160 + i * 200, wl + 14]], false, 6), { w: 3, col: '#ffffff', a: 0.8 * wk, pass2: false }); for (let i = 0; i < 14; i++) { const q = rng(37850 + i), k = (t * (0.5 + q() * 0.5) + q()) % 1; ell(-100 + q() * 1300, wl + 50 - k * 130, 5 + k * 9, 4 + k * 8, { wash: '#ffffff', washA: 0.6 * wk * (1 - k), line: false }); } }
    for (let i = 0; i < 12; i++) { const q = rng(37870 + i), k = (t * 0.28 + q()) % 1; ell(-150 + q() * 1300 + Math.sin(k * 7 + i) * 24, 1980 - k * 700, 30 + k * 40, 20 + k * 36, { wash: '#ffffff', washA: 0.28 * wk * (1 - k), line: false }); }                          // пар
  }
  function eggs(t) {                                                                                      // падающее яйцо: трескается о край корки, белок стекает и вспухает в пену
    const k = eggK(t); if (k <= 0) return; const y = -200 + k * 1500, hit = k >= 1, ex = 640;
    if (!hit) { ell(ex, y, 40, 52, { wash: '#f4e4cc', washA: 1, w: 2.6, col: '#8a6a40', key: 37880 }); ell(ex - 12, y - 18, 10, 14, { wash: '#ffffff', washA: 0.8, line: false }); }
    else { const q = clamp((t - EV.air_white - 0.2) / 1.2); blob([[ex - 60, 1500], [ex - 30, 1470 - q * 20], [ex + 20, 1465 - q * 26], [ex + 66, 1500]], { wash: '#fffdf6', washA: 0.95, w: 2.2, col: '#c9b890', key: 37881 }); foam36(ex - 80, 1380 - q * 20, 170, 120, t, 37890, { n: Math.floor(14 + q * 14), speed: 0.05 });
      for (const sd of [-1, 1]) poly([[ex + sd * 30, 1500], [ex + sd * 60, 1470], [ex + sd * 80, 1500]], { wash: '#f4e4cc', washA: 1, w: 2, col: '#8a6a40' }); }
  }
  function front(t) {                                                                                     // передний план: края крупных пузырей по бокам, капли у потолка
    const sh = SH(t); pore(-40, 1500, 150, 190, t, 90, { sh, a: 0.18, col: '#fffdf0' }); pore(1130, 1300, 130, 160, t, 91, { sh, a: 0.18, col: '#fffdf0' }); pore(1060, 1850, 110, 80, t, 92, { sh, a: 0.2, col: '#fffdf0' });
    for (let i = 0; i < 5; i++) { const q = rng(37900 + i), x = 60 + q() * 960, k = (t * 0.4 + q()) % 1; poly([[x - 10, 620], [x + 10, 620], [x + 2, 620 + 70 + k * 120]], { wash: '#fff4c8', washA: 0.8, w: 1.6, col: '#c9a244' }); ell(x + 2, 700 + k * 120, 6, 8, { wash: '#fff4c8', washA: 0.9, line: false }); }
  }
  WORLD.air = (t, u, cat) => {
    lay(20, () => { back(t); }); lay(6, () => { bubbles(t); whisk(t); });
    lay(2, () => { floor(t); });
    lay(1.4, () => { eggs(t); });
    lay(1, () => { lightPool(660, 1560, 640, 140, 'rgba(255,190,80,1)', 0.4 * (1 - 0.4 * waterK(t))); cat(); castShadow(660, 1560, 110, 34, 0.45, 0.2); });
    lay(0.7, () => { front(t); motes(14, [0, 300, 1100, 1700], '#fff2b0', t, 37910, { sp: -1.5, sz: 3, a: 0.32, wob: 10 }); moodDark(560, 1100, 620, 1700, '#2a1404', 0.3); });
  };
  DIR.air = {
    outfit: 'chefB', light: { side: -1, rim: '#ffd890' }, grade: ['#ffc860', 0.06],
    act: () => [[S0.air, 'awe'], [EV.air_shake, 'shock'], [EV.air_air, 'proud'], [EV.air_white, 'grin'], [EV.air_foam, 'shock'], [EV.air_water, 'awe'], [EV.air_bain, 'smug']],
    pose: (t, u, b) => { const sh = SH(t), wk = whipK(t), wr = waterK(t), pk = clamp((t - EV.air_air + 0.2) / 0.5) * (1 - clamp((t - EV.air_air - 0.7) / 0.4));
      const walk = t < EV.air_air - 0.3 ? t * 9 : (wk > 0 && wk < 1 ? t * 9 : undefined);
      let x = 600 + Math.min(1, (t - S0.air) / 1.2) * 100 + 40 * clamp((t - EV.air_white) / 1.3) - 60 * wk * (t > EV.air_foam ? 1 : 0), y = 1556 - wr * 14 + Math.sin(t * 20) * 5 * sh;
      const swirl = t > EV.air_foam && t < EV.air_water ? Math.sin((t - EV.air_foam) * 4) * 40 : 0;
      return Object.assign(b, { x: x + swirl, y, s: 0.66, flip: false, walk, rot: Math.sin(t * 13) * 0.05 * sh, look: [0.8, -0.1], hand: pk > 0 ? [170, -310 - pk * 20] : t > EV.air_bain ? [120, -380 + Math.sin(t * 12) * 10] : [150, -270], handF: [-100, -230], tailUp: true }); },
    afterCat: (t, u, P) => { const q = clamp((t - EV.air_air - 0.2) / 0.5); if (q > 0 && q < 1) { const hx = P.x + 170 * P.s, hy = P.y - 310 * P.s; for (let i = 0; i < 6; i++) { const a = -0.6 + i * 0.25; ell(hx + Math.cos(a) * q * 90, hy + Math.sin(a) * q * 50 - 20, 6 * (1 - q) + 2, 5 * (1 - q) + 1, { wash: '#fff6d8', washA: 1 - q, line: false }); } }
      if (t > EV.air_bain) { const k = clamp((t - EV.air_bain) / 0.6); for (let i = 0; i < 3; i++) { const yy = P.y - 340 * P.s - ((t * 60 + i * 30) % 90); ell(P.x - 40 + i * 40, yy, 7, 5, { wash: '#bfe4ff', washA: 0.8 * k, line: false }); } } },
    hud: t => infoPlate(t, EV.air_air - 0.1, S1.air - 0.05, { kind: 'swap', title: 'ЧТО ДРОЖИТ', a: 'ЖЕЛАТИН', b: 'ВОЗДУХ', ia: () => { rect(-24, -24, 48, 48, { wash: '#f4d8a8', washA: 1, w: 2, col: '#6a4a20' }); pencil([[-18, 18], [18, -18]], { w: 4, col: '#d9282b', pass2: false }); pencil([[-18, -18], [18, 18]], { w: 4, col: '#d9282b', pass2: false }); }, ib: (s, tt) => { for (const [bx, by, r] of [[-10, 6, 14], [10, 8, 12], [2, -12, 14]]) { ell(bx, by, r, r, { wash: '#e8f6ff', washA: 0.9, w: 1.8, col: '#4a8ab8' }); ell(bx - r * 0.35, by - r * 0.35, r * 0.28, r * 0.2, { wash: '#ffffff', washA: 1, line: false }); } }, tb: EV.air_air + 0.45, y: 560 }),
    cam: () => [[S0.air, 640, 1090, 0.27], [EV.air_air + 0.1, 620, 1110, 0.25], [EV.air_foam, 640, 1090, 0.25], [S1.air, 650, 1090, 0.27]]
  };
  // переход «пузыри»: снизу всплывают пузыри разных размеров, в каждом — следующая сцена; растут и сливаются в сплошной кадр
  TRANS_IN.air = { a: 0.1, b: 0.7, runA: 0.4, fx(k, t, A, B) {
    drawBuf(A, 1, 540, 960); const e = sm(k);
    scr(() => { ctx.save(); ctx.beginPath(); for (let i = 0; i < 18; i++) { const q = rng(38000 + i), r = (80 + q() * 160) * (0.5 + e * 5.5), bx = 60 + q() * 960, by = 2100 - e * (1000 + q() * 800) + q() * 300; ctx.moveTo(bx + r, by); ctx.arc(bx, by, r, 0, 6.2832); }
      ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      for (let i = 0; i < 18; i++) { const q = rng(38000 + i), r = (80 + q() * 160) * (0.5 + e * 5.5), bx = 60 + q() * 960, by = 2100 - e * (1000 + q() * 800) + q() * 300; if (r > 900) continue; ctx.strokeStyle = 'rgba(255,248,220,' + (0.85 * (1 - e)) + ')'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(bx, by, r, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,' + (0.9 * (1 - e)) + ')'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(bx, by, r * 0.84, 3.6, 4.3); ctx.stroke(); } });
  } };
})();
