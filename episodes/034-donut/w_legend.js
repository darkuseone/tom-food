/* 034 — `legend`: «А байка про штурвал в шторм — красивая выдумка.»
   Ночной шторм: палуба шхуны кренится, огромные волны с пеной, косой дождь, молния высвечивает паруса и такелаж. Капитан в зюйдвестке у штурвала,
   на рукоятки штурвала насажены пончики — так, по байке, и появилась дырка. На «штурвал» камера смотрит на штурвал, пончики крутятся вместе
   с ним; на «шторм» удар молнии и волна через борт; на «красивая» всё замирает и выцветает в сепию, как старинная гравюра; на «выдумка» сверху
   падает красный штамп «БАЙКА» (экранный). Том (рыбак в жёлтой клеёнке, fiskA) мокнет и смеётся. Главный свет — молния (холодный), второй —
   кормовой фонарь (тёплый). Переход В сцену: штурвал — новый кадр открывается секторами-спицами, как поворот колеса. */
(() => {
  EV.lg_tale = wtw('s4', 'байка');
  EV.lg_wheel = wtw('s4', 'штурвал');
  EV.lg_storm = wtw('s4', 'шторм');
  EV.lg_pretty = wtw('s4', 'красивая');
  EV.lg_fake = wtw('s4', 'выдумка.');
  SHAKES.push([EV.lg_storm + 0.05, 0.25, 9], [EV.lg_fake + 0.15, 0.1, 4]);
  KEYW.push('штурвал', 'выдумка.');
  const heel = t => Math.sin(t * 1.6) * 0.06 * (1 - frz(t)), frz = t => t > EV.lg_pretty ? sm(clamp((t - EV.lg_pretty) / 0.5)) : 0, T = t => t > EV.lg_pretty ? EV.lg_pretty + (t - EV.lg_pretty) * 0.05 : t;
  const flash = t => { const a = t - EV.lg_storm; return a > 0 && a < 0.5 ? (a < 0.08 ? 1 : a < 0.16 ? 0.3 : a < 0.24 ? 0.9 : Math.max(0, 1 - (a - 0.24) * 4)) : Math.max(0, Math.sin(t * 0.9 + 1) > 0.995 ? 0.6 : 0); };

  function sky(t0) {                                                      // дальний план: грозовое небо, тучи, молния, огромные волны на горизонте
    const t = T(t0), f = flash(t0); vgrad(-700, 1400, [lerpC('#0a1020', '#a8b8d8', f), lerpC('#1a2638', '#c8d0e0', f * 0.7), lerpC('#2a3a4a', '#8a98a8', f * 0.5)]);
    for (let i = 0; i < 8; i++) { const cx = -500 + i * 330 + Math.sin(t * 0.3 + i) * 40; ell(cx, 100 + (i % 3) * 60, 260, 110, { wash: lerpC('#1a2230', '#6a7a90', f), washA: 0.9, line: false }); ell(cx + 80, 60 + (i % 2) * 50, 180, 90, { wash: lerpC('#2a3240', '#8a9ab0', f), washA: 0.8, line: false }); }
    if (f > 0.2) { const r = rng(34800 + Math.floor(EV.lg_storm * 10)); let x = 980, y = -200; const pts = [[x, y]]; for (let i = 0; i < 9; i++) { x += (r() - 0.5) * 160; y += 110; pts.push([x, y]); } pencil(pts, { w: 10 * f, col: '#ffffff', pass2: false }); pencil(pts, { w: 3, col: '#d8e8ff', pass2: false }); glow(x, 300, 600, 'rgba(200,220,255,1)', 0.5 * f); }
    for (let i = 0; i < 5; i++) { const wx = -700 + i * 560, h = 300 + Math.sin(t * 1.1 + i) * 120; const w = poly([[wx - 400, 1100], [wx - 120, 1100 - h * 0.6], [wx, 1100 - h], [wx + 160, 1100 - h * 0.7], [wx + 420, 1100]], { wash: lerpC('#1a3048', '#5a7898', f), washA: 1, w: 2, col: '#0a1424', key: 34801 + i });
      shadeG(w.path, wx, 1100 - h, wx, 1100, '#0a1424', 0.5); for (let k = 0; k < 6; k++) ell(wx - 30 + k * 26, 1100 - h + 10 + (k % 2) * 8, 20, 10, { wash: '#e8f0f8', washA: 0.85, line: false }); }
  }
  function ship(t0) {                                                     // средний план: мачта, паруса, такелаж, кормовой фонарь, капитан у штурвала с пончиками
    const t = T(t0), f = flash(t0); push(300, 1240, 1);
    pencil([[-100, -1300], [-100, -200]], { w: 24, col: '#3a2410', pass2: false }); pencil([[-500, -1000], [300, -1060]], { w: 12, col: '#3a2410', pass2: false });
    const sl = blob([[-480, -990], [280, -1050], [240 + Math.sin(t * 2) * 40, -560], [-460 + Math.sin(t * 2.3) * 30, -540]], { wash: lerpC('#8a8070', '#e8e0d0', f), washA: 1, w: 3, col: '#2a2010', key: 34810 }); shadeG(sl.path, -480, -1000, 280, -560, '#3a3020', 0.4); for (let i = 0; i < 4; i++) pencil([[-460 + i * 10, -900 + i * 100], [260 - i * 10, -950 + i * 100]], { w: 2, col: '#5a5040', a: 0.5, pass2: false });
    for (const [a, b] of [[[-100, -1300], [-640, -200]], [[-100, -1300], [500, -200]], [[-100, -1100], [-500, -200]], [[-100, -1100], [420, -200]]]) pencil([a, b], { w: 3, col: '#1a1008', pass2: false });
    push(380, -560, 1, Math.sin(t * 1.6) * 0.2); pencil([[0, -60], [0, 0]], { w: 3, col: '#1a1a1a', pass2: false }); rect(-30, 0, 60, 80, { wash: '#ffd890', washA: 0.95, w: 3, col: '#3a2a10' }); glow(0, 40, 160, 'rgba(255,200,120,1)', 0.5); pop();
    rect(-650, -200, 1300, 60, { wash: '#4a2e18', washA: 1, w: 3, col: '#1a0a04' }); for (let i = 0; i < 12; i++) rect(-640 + i * 110, -260, 16, 60, { wash: '#3a2410', washA: 1, line: false });
    const wa = t * (t < EV.lg_wheel ? 0.6 : 1.8); push(-320, -420, 1); pencil([[0, 0], [0, 260]], { w: 26, col: '#3a2410', pass2: false }); shipWheel(0, 0, 0.9, wa, { donuts: t > EV.lg_wheel - 0.2 ? 8 : 0, key: 34811 }); pop();
    human(-420, -170, 1.2, t, { body: '#2a3a5a', legs: '#1a1a2a', hair: '#5a5a5a', face: 'angry', armL: 'up', armR: 'up', seed: 34812, beard: 1, hat: 'cap', hatCol: '#e8c030' });
    pop();
  }
  function rain(t0) {                                                     // косой дождь и брызги — замирают на «красивая»
    const t = T(t0), z = frz(t0); for (let i = 0; i < 70; i++) { const q = (t * 2.2 + i / 70) % 1, x = -300 + ((i * 137) % 1700) - q * 300; pencil([[x, -200 + q * 2300], [x - 30, -140 + q * 2300]], { w: 2, col: '#c8d8f0', a: 0.5 - z * 0.2, pass2: false }); }
    const a = t0 - EV.lg_storm; if (a > 0 && a < 1.4) { const q = a / 1.4; for (let i = 0; i < 18; i++) { const r = rng(34820 + i); ell(-300 + r() * 1200 + q * 300, 900 - Math.sin(q * 3.14) * (300 + r() * 400) + q * 400, 20 + r() * 30, 14 + r() * 20, { wash: '#e8f4ff', washA: 0.8 * (1 - q), line: false }); } }
  }
  function front(t0) {                                                    // передний план: мокрый фальшборт, бухта каната, бочонок, вода на палубе
    const t = T(t0); push(-120, 1960, 1.4); rect(-300, -260, 600, 60, { wash: '#4a2e18', washA: 1, w: 3, col: '#1a0a04' }); for (let i = 0; i < 5; i++) ell(-150, -40 - i * 16, 120 - i * 12, 30, { wash: '#a89068', washA: 1, w: 2.4, col: '#4a3a20' }); pop();
    push(1300, 1960, 1.4); const b = blob([[-90, 0], [-100, -120], [-90, -240], [90, -240], [100, -120], [90, 0]], { wash: '#6a4020', washA: 1, w: 3, col: '#1a0a04', key: 34830 }); shadeG(b.path, -100, 0, 100, 0, '#1a0a04', 0.4); pop();
    for (let i = 0; i < 6; i++) ell(100 + i * 200, 1900 + Math.sin(t * 2 + i) * 6, 90, 10, { wash: '#a8c0d8', washA: 0.3, line: false });
  }
  WORLD.legend = (t, u, cat) => {
    const h = heel(t), z = frz(t); ctx.save(); ctx.translate(540, 1200); ctx.rotate(h); ctx.translate(-540, -1200);
    lay(12, () => { sky(t); haze('#2a3a4a', 0.12); });
    lay(3, () => { ship(t); });
    lay(1, () => { const d = rect(-800, 1380, 2700, 740, { wash: '#4a3018', washA: 1, w: 2, col: '#1a0a04', key: 34840 }); for (let i = 0; i < 16; i++) pencil([[-800, 1400 + i * 46], [1900, 1400 + i * 46]], { w: 2, col: '#2a1a0a', a: 0.6, pass2: false }); hatch(d.path, bbOf([[-800, 1380], [1900, 2120]]), { gap: 12, a: 0.12, col: '#1a0a04', ang: 0.1, key: 34841, w: 1 });
      lightPool(560, 1450, 560, 120, 'rgba(255,200,130,1)', 0.2); cat(); castShadow(780, 1640, 260, 110, 0.5, 0.26); rain(t); });
    lay(0.65, () => { front(t); moodDark(560, 1000, 600, 1500, '#02040a', 0.45); });
    ctx.restore();
    if (z > 0) scr(() => { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(170,130,80,' + (0.85 * z) + ')'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); ctx.fillStyle = 'rgba(240,220,180,' + (0.12 * z) + ')'; ctx.fillRect(0, 0, 1080, 1920);
      ctx.strokeStyle = 'rgba(60,40,20,' + (0.8 * z) + ')'; ctx.lineWidth = 24; ctx.strokeRect(40, 40, 1000, 1840); ctx.lineWidth = 4; ctx.strokeRect(70, 70, 940, 1780); });
  };
  function stamp(t) {                                                     // экранный штамп «БАЙКА» падает сверху на «выдумка»
    if (t < EV.lg_fake) return; const q = clamp((t - EV.lg_fake) / 0.25), s = 2.2 - 1.2 * sm(q);
    scr(() => { push(560, 830, s, -0.18); ctx.globalAlpha = Math.min(1, q * 2); rect(-200, -64, 400, 128, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#c81a1a' }); rect(-182, -48, 364, 96, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#c81a1a' }); txt('БАЙКА', 0, 26, 76, { font: 'Osw', col: '#c81a1a' }); ctx.globalAlpha = 1; pop(); if (q >= 1) hudBox('штамп БАЙКА', 360, 740, 760, 920); });
  }
  DIR.legend = {
    outfit: 'fiskA', light: { side: 1, rim: '#c8d8ff' }, grade: ['#8aa0c8', 0.08],
    act: () => [[S0.legend, 'sideeye'], [EV.lg_wheel, 'awe'], [EV.lg_storm, 'scared'], [EV.lg_pretty, 'smug'], [EV.lg_fake, 'laugh']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, chatter: t > EV.lg_storm && t < EV.lg_pretty, look: t > EV.lg_wheel && t < EV.lg_pretty ? [-0.9, -0.2] : [-0.2, 0.1], hand: t > EV.lg_fake ? [150, -320] : [140, -250], handF: t > EV.lg_storm && t < EV.lg_pretty ? [-40, -400] : [-90, -230], prop: 'plainP', tailUp: t > EV.lg_fake }),
    cam: () => [[S0.legend, 640, 1080, 0.22], [EV.lg_wheel, 520, 960, 0.23], [EV.lg_storm, 560, 1020, 0.22], [EV.lg_pretty, 620, 1100, 0.23], [S1.legend, 640, 1120, 0.24]],
    hud: t => stamp(t)
  };
  // переход: штурвал — новый кадр открывается секторами-спицами, которые расширяются, вращаясь
  TRANS_IN.legend = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), rot = e * 1.6; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); for (let i = 0; i < 8; i++) { const a0 = rot + i * Math.PI / 4, w = e * Math.PI / 4; ctx.moveTo(540, 960); ctx.arc(540, 960, 2400, a0, a0 + w); ctx.closePath(); } ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.strokeStyle = PD.wood; ctx.lineWidth = 18 * (1 - e); for (let i = 0; i < 8; i++) { const a0 = rot + i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(540, 960); ctx.lineTo(540 + Math.cos(a0) * 2400, 960 + Math.sin(a0) * 2400); ctx.stroke(); }
      ctx.fillStyle = PD.brass; ctx.beginPath(); ctx.arc(540, 960, 70 * (1 - e), 0, 6.283); ctx.fill(); });
  } };
})();
