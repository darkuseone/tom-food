/* 035 — `pistachio` (ТОМ-МАЛЫШ): «На дне — фисташки: в Иране их ели за тысячи лет до нашей эры.»
   Том-малыш (путешественник-сафари с фартуком, s 0.66) на самом дне плитки: пещера из зелёного фисташкового крема, потолок — бежевый слой тахини с подтёками,
   в стенах вмурованы кусочки ядер, на полу гигантские фисташки (скорлупа с трещиной). «На дне» — Том-малыш падает на крем (рябь, брызги); «фисташки» — гигантская скорлупа
   раскрывается створками, внутри ядро; Том-малыш забирается на край; «в Иране» — в стене распахивается окно-портал на иранский склон с дикими фисташковыми деревьями и сборщиком
   с корзиной; «их ели» — Том-малыш откусывает от гигантского ядра (крошки); «тысячи лет до нашей эры» — плашка. Главный свет — золотой портал, второй — холодный
   сверху (сквозь тахини). Переход В сцену: скорлупа раскрывается — две створки с трещиной расходятся влево-вправо, за ними новая сцена. */
(() => {
  EV.ps_deep = wtw('s4', 'дне');
  EV.ps_nut = wtw('s4', 'фисташки:');
  EV.ps_iran = wtw('s4', 'Иране');
  EV.ps_ate = wtw('s4', 'ели');
  EV.ps_years = wtw('s4', 'тысячи');
  SHAKES.push([EV.ps_deep + 0.3, 0.14, 6], [EV.ps_nut + 0.4, 0.1, 4]);
  KEYW.push('фисташки:', 'Иране');
  const fall = t => clamp((t - S0.pistachio) / 0.9);
  const crack = t => sm(clamp((t - EV.ps_nut) / 0.6));
  const port = t => sm(clamp((t - EV.ps_iran + 0.2) / 0.5));
  const climb = t => sm(clamp((t - EV.ps_nut - 0.2) / 1.2));

  function wall(t) {                                                      // дальний план: фисташковая стена-пещера, вмурованные ядра, потолок тахини с подтёками
    vgrad(-700, 1700, ['#1f3a0a', '#4a7a1a', '#7aa832']);
    const c = blob([[-300, -400], [1400, -400], [1400, 300], [1200, 360], [1100, 280], [900, 380], [760, 300], [560, 420], [380, 300], [200, 380], [60, 280], [-300, 320]], { wash: DC.tah, washA: 1, w: 4, col: DC.tahD, key: 35900 });
    shadeG(c.path, 540, -400, 540, 420, DC.tahD, 0.55); hatch(c.path, bbOf([[-300, -400], [1400, 420]]), { gap: 10, a: 0.12, col: DC.tahD, ang: 0.6, key: 35901, w: 1.2 });
    for (let i = 0; i < 6; i++) { const q = (t * 0.2 + i / 6) % 1, dx = 60 + i * 200; ell(dx, 320 + q * 200, 8, 12, { wash: DC.tah, washA: 1 - q, line: false }); }
    for (let i = 0; i < 28; i++) { const q = rng(35902 + i), x = -200 + q() * 1600, y = 440 + q() * 1000, w = 24 + q() * 40; ell(x, y, w, w * 0.6, { wash: i % 2 ? DC.pistD : '#5a8a1a', washA: 0.7, w: 1.4, col: '#2a4a0a', key: 35910 + i }); pencil([[x - w * 0.5, y - w * 0.2], [x, y - w * 0.4]], { w: 3, col: DC.pistL, a: 0.5, pass2: false }); }
    haze('#8ab040', 0.08); glow(540, 100, 700, 'rgba(255,240,200,1)', 0.12);
  }
  function portal(t) {                                                    // окно-портал: иранский склон, дикие фисташковые деревья, сборщик с корзиной, ослик
    const p = port(t); if (p <= 0) return; push(640, 760, p); ell(0, 0, 250, 300, { wash: '#2a1a08', washA: 1, w: 10, col: '#c89a30', key: 35940 }); ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 238, 288, 0, 0, 6.283); ctx.clip();
    vgrad(-290, 290, ['#78b8e8', '#f8e0a8']); ell(110, -180, 36, 36, { wash: '#fff4c0', washA: 1, line: false });
    poly([[-260, 120], [-180, -60], [-100, 40], [0, -120], [120, 30], [260, -40], [260, 300], [-260, 300]], { wash: '#c8a46a', washA: 1, w: 2.4, col: '#6a4a24', key: 35941 }); poly([[-260, 200], [-120, 100], [20, 160], [160, 90], [260, 150], [260, 300], [-260, 300]], { wash: '#a8824a', washA: 1, w: 2.4, col: '#5a3a18', key: 35942 });
    for (const [tx, ty, ts] of [[-120, 150, 1.0], [40, 190, 1.2], [150, 130, 0.9]]) { push(tx, ty, ts); pencil(spline([[0, 0], [4, -50], [-2, -90]], false, 6), { w: 7, col: '#4a2a10', pass2: false }); ell(0, -110, 52, 40, { wash: '#6a9a2a', washA: 1, w: 2.2, col: '#2a4a0a', key: 35943 + tx }); for (let i = 0; i < 6; i++) ell(-30 + i * 12, -90 + (i % 2) * 16, 7, 9, { wash: i % 2 ? '#e8d8a0' : '#d86a5a', washA: 1, w: 1, col: '#4a3a1a' }); pop(); }
    human(-30, 250, 0.7, t, { body: '#e8dcc0', bodyD: '#8a7a58', legs: '#4a3a2a', hair: '#1a1a1a', beard: 'short', face: 'smile', armL: 'hold', armR: 'up', seed: 35950, hat: 'scarf', hatCol: '#a82a2a' });
    ctx.restore(); glow(0, 0, 340, 'rgba(255,210,110,1)', 0.35 * p); pop();
  }
  function nuts(t) {                                                      // главный план: пол из фисташкового крема, гигантские фисташки, раскрывающаяся скорлупа с ядром
    const cr = crack(t); push(540, 1500, 1); const fl = rect(-700, 0, 1900, 800, { wash: '#8ab030', washA: 1, w: 3, col: DC.pistD, key: 35960 }); shadeG(fl.path, 0, 0, 0, 800, '#1f3a0a', 0.55);
    for (let i = 0; i < 9; i++) { const q = rng(35961 + i), rx = -500 + i * 140; pencil(spline([[rx, 20 + q() * 80], [rx + 60, 10 + q() * 60], [rx + 120, 24 + q() * 80]], false, 6), { w: 3, col: DC.pistL, a: 0.5, pass2: false }); }
    const rp = Math.max(0, 1 - (t - S0.pistachio - 0.8) / 1.2); if (rp > 0 && fall(t) >= 1) for (let k = 0; k < 3; k++) ell(-200, 20, 40 + (1 - rp) * 200 * (k + 1) / 3, 12 + (1 - rp) * 40 * (k + 1) / 3, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: DC.pistL, a: rp });
    pop();
    pistaNut(260, 1440, 3.0, -0.18, { key: 35970, open: 0.1 });
    push(800, 1400, 3.6); ell(0, 46, 70, 10, { wash: '#000000', washA: 0.2, line: false });
    const half = (sd) => { push(sd * cr * 26, -cr * 8 * Math.abs(sd), 1, sd * cr * 0.5); const sh = blob([[sd * -52, 0], [sd * -40, -34], [0, -46], [sd * 6, 34], [sd * -40, 34]].map((q, i) => q), { wash: DC.shell, washA: 1, w: 2.6, col: DC.shellD, key: 35971 + (sd > 0 ? 3 : 0) }); shadeG(sh.path, 0, -46, 0, 44, DC.shellD, 0.45); pop(); };
    half(-1); half(1);
    const kn = blob([[-34, 0], [-26, -26 * (0.3 + cr)], [6, -32 * (0.3 + cr)], [34, -8], [34, 12], [4, 28 * (0.3 + cr)], [-26, 24 * (0.3 + cr)]], { wash: DC.pist, washA: 1, w: 2.4, col: DC.pistD, key: 35980 }); shadeG(kn.path, 0, -30, 0, 30, DC.pistD, 0.5); pencil([[-26, -8], [-4, -16]], { w: 5, col: DC.pistL, a: 0.8, pass2: false });
    if (t > EV.ps_ate) { const q = clamp((t - EV.ps_ate) / 0.5); ell(20, -4, 18 * q, 14 * q, { wash: '#9ac048', washA: 0.0, w: 0 }); for (let i = 0; i < 6; i++) { const a = -1 + i * 0.4; ell(10 + Math.cos(a) * 30 * q, -8 + Math.sin(a) * 30 * q - q * q * 14, 4 * (1 - q * 0.5), 3, { wash: DC.pistL, washA: 1 - q * 0.6, line: false }); } }
    pop(); pistaNut(620, 1150, 2.0, 0.3, { key: 35990, open: 0.2 });
    if (cr > 0 && cr < 1) for (let i = 0; i < 8; i++) { const a = -3 + i * 0.4; ell(800 + Math.cos(a) * cr * 260, 1400 + Math.sin(a) * cr * 160, 8 * (1 - cr) + 3, 6 * (1 - cr) + 2, { wash: DC.shell, washA: 1 - cr, line: false }); }
  }
  function front(t) {                                                     // передний план: капли крема, пятна пара, крошки скорлупы
    for (let i = 0; i < 6; i++) { const q = rng(36010 + i), x = -40 + i * 210; push(x, 1920 + q() * 40, 1, q() * 6); poly([[-40, 0], [-20, -34], [20, -30], [44, 0], [10, 14]], { wash: DC.shell, washA: 1, w: 2, col: DC.shellD, key: 36020 + i }); pop(); }
    for (let i = 0; i < 12; i++) { const q = (t * 0.25 + i / 12) % 1; ell(-100 + ((i * 113) % 1300), 200 + q * 1500, 3, 3, { wash: DC.pistL, washA: 0.6, line: false }); }
    ell(1000, 200, 60, 90, { wash: DC.tah, washA: 0.5, line: false });
  }
  WORLD.pistachio = (t, u, cat) => {
    lay(10, () => { wall(t); rays(540, -200, 1.57, 0.5, 1700, 'rgba(255,240,200,1)', 0.1, 6, t); });
    lay(2.8, () => { portal(t); });
    lay(1, () => { lightPool(660, 1520, 560, 130, 'rgba(255,215,110,1)', 0.35); nuts(t); cat(); castShadow(540, 1540, 120, 40, 0.4, 0.2); });
    lay(0.65, () => { front(t); motes(14, [0, 300, 1100, 1300], '#e8ffb0', t, 36030, { sp: -1.5, sz: 3, a: 0.35, wob: 10 }); moodDark(540, 1100, 600, 1500, '#0a1404', 0.34); });
  };
  DIR.pistachio = {
    outfit: 'safariA', light: { side: -1, rim: '#d8ff90' }, grade: ['#c8ff80', 0.05],
    act: () => [[S0.pistachio, 'shock'], [EV.ps_deep + 0.4, 'awe'], [EV.ps_nut, 'shock'], [EV.ps_iran, 'proud'], [EV.ps_ate, 'grin'], [EV.ps_years, 'smug']],
    pose: (t, u, b) => { const f = fall(t), cl = climb(t), w0 = S0.pistachio + 0.9, wk = clamp((t - w0) / Math.max(0.4, EV.ps_nut + 0.2 - w0)); let x = 290 + 160 * sm(wk), y = 1500 - (1 - sm(f)) * 700, walk = f >= 1 && wk < 1 ? t * 9 : undefined;
      if (cl > 0) { x = 450 + 260 * cl; y = 1500 - 160 * cl - Math.sin(cl * 3.14) * 60; walk = cl < 1 ? t * 10 : undefined; }
      return Object.assign(b, { x, y, s: 0.66, flip: false, walk, rot: f < 1 ? (1 - f) * 0.5 : 0, look: [0.8, -0.2], hand: t > EV.ps_ate && t < EV.ps_ate + 0.8 ? [170, -330] : [150, -280], handF: [-100, -240], tailUp: true }); },
    afterCat: (t, u, P) => { if (t > EV.ps_deep && t < EV.ps_deep + 0.8) { const q = (t - EV.ps_deep) / 0.8; for (let i = 0; i < 8; i++) { const a = -3.14 + i * 0.4; ell(P.x + Math.cos(a) * q * 120, P.y + 6 + Math.sin(a) * q * 40 - q * 20, 7 * (1 - q) + 2, 5 * (1 - q) + 1, { wash: DC.cream, washA: 1 - q, w: 1, col: DC.pistD }); } } },
    hud: t => infoPlate(t, EV.ps_years - 0.1, S1.pistachio - 0.05, { kind: 'num', title: 'ИРАН', big: 'ТЫСЯЧИ', sub: 'лет до нашей эры', y: 560 }),
    cam: () => [[S0.pistachio, 670, 1100, 0.27], [S0.pistachio + 0.55, 575, 1160, 0.22], [EV.ps_nut, 600, 1220, 0.24], [EV.ps_iran, 620, 1100, 0.22], [S1.pistachio, 640, 1120, 0.23]]
  };
  // переход: скорлупа фисташки раскрывается — две створки с неровной трещиной разъезжаются, за ними новая сцена
  TRANS_IN.pistachio = { a: 0.2, b: 0.55, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), off = e * 620; drawBuf(B, 1.04 - e * 0.04, 540, 960); const zig = []; for (let i = 0; i <= 16; i++) zig.push([540 + (i % 2 ? 26 : -26) + Math.sin(i * 1.7) * 14, -60 + i * 130]);
    scr(() => { for (const sd of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.moveTo(sd < 0 ? -100 - off : 1180 + off, -100); for (const [x, y] of zig) ctx.lineTo(x + sd * off, y); ctx.lineTo(sd < 0 ? -100 - off : 1180 + off, 2100); ctx.closePath(); ctx.clip(); drawBuf(A, 1, 540 + sd * off, 960); ctx.restore();
      ctx.strokeStyle = DC.shellD; ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.beginPath(); zig.forEach(([x, y], i) => i ? ctx.lineTo(x + sd * off, y) : ctx.moveTo(x + sd * off, y)); ctx.stroke(); ctx.strokeStyle = DC.shell; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = DC.pist; ctx.lineWidth = 10; ctx.beginPath(); zig.forEach(([x, y], i) => i ? ctx.lineTo(x + sd * (off + 14), y) : ctx.moveTo(x + sd * (off + 14), y)); ctx.stroke(); } });
  } };
})();
