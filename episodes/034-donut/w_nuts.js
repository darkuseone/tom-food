/* 034 — `nuts` (ТОМ-МАЛЫШ): «Но середина оставалась сырой — туда клали орехи. Отсюда, по версии, и «доунат»!»
   Том-малыш (водолаз с фартуком, diverK) внутри разрезанного гигантского шарика: сверху аркой — золотая хрустящая корка, стены — пористый
   мякиш с пузырями-пещерами, в которых светится масло; в центре — бледное сырое тесто, блестящее болото с тянущимися нитями. Том-малыш идёт
   по золотому уступу; на «сырой» шагает в сырое тесто и вязнет по колено (нити тянутся с ботинок); на «орехи» сверху падает огромный грецкий
   орех, плюхается в центр, тесто волной; Том-малыш забирается на орех и садится сверху; на «доунат» над ним — плашка «DOUGH + NUT».
   Главный свет — раскалённая корка (оранжевый сверху), второй — масло в порах. Переход В сцену: круг-разрез теста растёт из центра,
   по краю — золотая корка, внутри — мякиш (новый кадр). */
(() => {
  EV.nt_mid = wtw('s2', 'середина');
  EV.nt_raw = wtw('s2', 'сырой');
  EV.nt_there = wtw('s2', 'туда');
  EV.nt_nuts = wtw('s2', 'орехи.');
  EV.nt_ver = wtw('s2', 'версии,');
  EV.nt_name = wtw('s2', 'доунат');
  SHAKES.push([EV.nt_nuts + 0.35, 0.14, 6]);
  KEYW.push('сырой', 'орехи.');
  const nutY = t => { if (t < EV.nt_nuts - 0.2) return -900; const q = clamp((t - EV.nt_nuts + 0.2) / 0.55); return q < 1 ? -600 + q * q * 1910 : 1310 + Math.sin((t - EV.nt_nuts - 0.35) * 14) * 30 * Math.exp(-(t - EV.nt_nuts - 0.35) * 4); };
  const sink = t => t > EV.nt_raw ? sm(clamp((t - EV.nt_raw) / 0.6)) : 0;

  function crust(t) {                                                     // дальний план: арка золотой корки, раскалённые края, поры-пещеры со светящимся маслом
    vgrad(-700, 1800, ['#5a2a0a', '#a8601a', '#e8a850']);
    const c = blob([[-800, 1800], [-800, 200], [-400, -300], [540, -480], [1480, -300], [1880, 200], [1880, 1800], [1500, 1800], [1440, 400], [1100, 60], [540, -60], [-20, 60], [-360, 400], [-420, 1800]], { wash: PD.crust, washA: 1, w: 4, col: PD.crustD, key: 34600 });
    shadeG(c.path, 540, -480, 540, 400, '#5a2a08', 0.5); hatch(c.path, bbOf([[-800, -480], [1880, 1800]]), { gap: 10, a: 0.18, col: PD.crustD, ang: 0.7, key: 34601, w: 1.2 });
    for (let i = 0; i < 26; i++) { const q = rng(34602 + i), a = -2.9 + q() * 2.8, d = 700 + q() * 200; const x = 540 + Math.cos(a) * d * 1.3, y = 900 + Math.sin(a) * d * 1.3; ell(x, y, 16 + q() * 30, 10 + q() * 20, { wash: '#4a1a04', washA: 0.8, w: 1.4, col: '#2a0a00' }); ell(x - 4, y - 4, 6 + q() * 8, 4 + q() * 5, { wash: '#ffd060', washA: 0.4 + 0.3 * Math.sin(t * 3 + i), line: false }); }
    glow(540, -200, 700, 'rgba(255,150,40,1)', 0.35); for (let i = 0; i < 8; i++) { const q = (t * 0.35 + i / 8) % 1; ell(-200 + i * 190, -100 + q * 500, 5, 5, { wash: '#fff0a0', washA: 0.8 * (1 - q), line: false }); }
  }
  function crumb(t) {                                                     // средний план: пористый мякиш — пещеры, нити, капли масла, золотые уступы
    const m = blob([[-500, 1600], [-460, 700], [-200, 380], [200, 260], [540, 230], [880, 260], [1280, 380], [1540, 700], [1580, 1600]], { wash: PD.dough, washA: 1, w: 3, col: PD.doughD, key: 34620 });
    shadeG(m.path, 540, 230, 540, 1600, PD.doughD, 0.35); hatch(m.path, bbOf([[-500, 230], [1580, 1600]]), { gap: 9, a: 0.12, col: PD.doughD, ang: 2.2, key: 34621, w: 1 });
    for (let i = 0; i < 34; i++) { const q = rng(34622 + i), x = -380 + q() * 1840, y = 420 + q() * 900, w = 20 + q() * 70; if (Math.hypot((x - 540) / 520, (y - 1250) / 300) < 1) continue; const p = ell(x, y, w, w * (0.5 + q() * 0.4), { wash: '#c88a40', washA: 1, w: 1.6, col: PD.doughD, key: 34660 + i }); shadeG(p.path, x, y - w, x, y + w, '#6a3a10', 0.6); if (q() > 0.6) ell(x, y + w * 0.3, w * 0.4, w * 0.15, { wash: PD.oil, washA: 0.7, line: false }); }
    for (let i = 0; i < 6; i++) { const q = (t * 0.4 + i / 6) % 1, x = -200 + i * 250; pencil([[x, 300], [x + 4, 300 + q * 120]], { w: 4, col: PD.oil, a: 1 - q, pass2: false }); ell(x + 4, 304 + q * 120, 5, 7, { wash: PD.oil, washA: 1 - q, line: false }); }
    const raw = blob([[100, 1250], [220, 1060], [540, 980], [860, 1060], [980, 1250], [860, 1440], [540, 1520], [220, 1440]], { wash: PD.raw, washA: 1, w: 2.4, col: PD.rawD, key: 34640 });
    hatch(raw.path, bbOf([[100, 980], [980, 1520]]), { gap: 7, a: 0.22, col: PD.rawD, ang: 0.3, key: 34641, w: 1 }); for (let i = 0; i < 7; i++) { const a = i * 0.9 + Math.sin(t + i) * 0.1; pencil(spline([[540 + Math.cos(a) * 200, 1250 + Math.sin(a) * 120], [540 + Math.cos(a + 0.3) * 260, 1250 + Math.sin(a + 0.3) * 160], [540 + Math.cos(a + 0.5) * 330, 1250 + Math.sin(a + 0.5) * 200]], false, 6), { w: 3, col: '#fffaf0', a: 0.5, pass2: false }); }
    for (let i = 0; i < 5; i++) { const q = (t * 0.5 + i / 5) % 1; ell(300 + i * 110, 1240 + Math.sin(i * 2) * 60, 10 + q * 14, 8 + q * 10, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#e8d8b0', a: 1 - q }); }
    pencil([[380, 1080], [520, 1020]], { w: 8, col: '#ffffff', a: 0.5, pass2: false });
    for (const [x0, x1, y] of [[-300, 220, 1180], [860, 1380, 1180]]) { const l = poly([[x0, y], [x1, y + 10], [x1 - 20, y + 60], [x0 + 20, y + 60]], { wash: '#e8a040', washA: 1, w: 2.4, col: PD.crustD }); shadeG(l.path, 0, y, 0, y + 60, PD.crustD, 0.4); }
  }
  function nut(t) {                                                       // главный план: падающий орех, волна теста, нити, брызги
    const y = nutY(t); if (y < -800) return; const sp = t > EV.nt_nuts + 0.35 ? clamp((t - EV.nt_nuts - 0.35) / 0.8) : 0;
    if (sp > 0) for (let i = 0; i < 10; i++) { const a = -3 + i * 0.33, d = sp * 360; ell(540 + Math.cos(a) * d, 1260 + Math.sin(a) * d * 0.7 + sp * sp * 300, 16 * (1 - sp) + 4, 12 * (1 - sp) + 3, { wash: PD.raw, washA: 1 - sp, w: 1, col: PD.rawD }); }
    if (sp > 0) { ell(540, 1300, 260 * Math.min(1, sp * 2), 60 * Math.min(1, sp * 2), { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#fffaf0', a: 1 - sp }); }
    walnut(540, y, 2.6, Math.sin(t * 2) * 0.05 + (y < 1300 ? (t - EV.nt_nuts) * 3 : 0), 34650); if (sp > 0) for (let i = 0; i < 4; i++) pencil(spline([[440 + i * 70, 1360], [450 + i * 70, 1300 - sp * 40], [470 + i * 70, 1250]], false, 6), { w: 5, col: PD.raw, a: 0.8, pass2: false });
  }
  function front(t) {                                                     // передний план: края разреза — крупные крошки, капли масла, сахарная пудра
    for (let i = 0; i < 5; i++) { const q = rng(34680 + i), x = -150 + i * 340, y = 1880 + q() * 60; const c = blob([[x - 90, y + 80], [x - 80, y - 40], [x, y - 80 - q() * 40], [x + 90, y - 30], [x + 100, y + 80]], { wash: i % 2 ? PD.crust : PD.dough, washA: 1, w: 3, col: PD.crustD, key: 34685 + i }); shadeG(c.path, x, y - 80, x, y + 80, PD.crustD, 0.5); }
    for (let i = 0; i < 12; i++) { const q = (t * 0.25 + i / 12) % 1; ell(-100 + ((i * 113) % 1300), 200 + q * 1500, 3, 3, { wash: '#ffffff', washA: 0.5, line: false }); }
  }
  WORLD.nuts = (t, u, cat) => {
    lay(10, () => { crust(t); rays(540, -300, 1.57, 0.6, 1600, 'rgba(255,190,90,1)', 0.12, 7, t); haze('#c87a30', 0.08); });
    lay(2.6, () => { crumb(t); });
    lay(1, () => { lightPool(540, 1300, 520, 140, 'rgba(255,200,120,1)', 0.3); nut(t); cat(); castShadow(540, 1440, 120, 40, 0.4, 0.2); });
    lay(0.65, () => { front(t); motes(14, [0, 300, 1100, 1300], '#ffe0a0', t, 34690, { sp: -2, sz: 3, a: 0.35, wob: 10 }); moodDark(540, 1100, 600, 1500, '#2a0e00', 0.3); });
  };
  DIR.nuts = {
    outfit: 'diverK', light: { side: -1, rim: '#ffb050' }, grade: ['#ffa050', 0.05],
    act: () => [[S0.nuts, 'awe'], [EV.nt_raw, 'annoyed'], [EV.nt_there, 'suspicious'], [EV.nt_nuts, 'shock'], [EV.nt_ver, 'grin'], [EV.nt_name, 'proud']],
    pose: (t, u, b) => { const w0 = S0.nuts, wq = clamp((t - w0) / Math.max(0.5, EV.nt_raw - w0)), k = sink(t); let x = 160 + 220 * sm(wq), y = 1180 + k * 90, walk = wq < 1 ? t * 9 : (k > 0 && t < EV.nt_nuts ? t * 4 : undefined), rot = 0;
      if (t > EV.nt_nuts + 0.6) { const q = sm(clamp((t - EV.nt_nuts - 0.6) / 0.8)); x = 380 + q * 150; y = 1270 - q * 300 - Math.sin(q * 3.14) * 120; walk = q < 1 ? t * 10 : undefined; rot = 0; }
      return Object.assign(b, { x, y, s: 0.66, flip: false, walk, rot, look: t > EV.nt_nuts - 0.3 && t < EV.nt_nuts + 0.6 ? [0.5, -0.9] : [0.8, 0], hand: t > EV.nt_name ? [140, -460] : [150, -280], handF: k > 0 && t < EV.nt_nuts ? [-140, -200] : [-100, -240], tailUp: true }); },
    afterCat: (t, u, P) => { const k = sink(t); if (k > 0 && t < EV.nt_nuts + 0.6) { const yy = 1270; for (let i = 0; i < 4; i++) pencil(spline([[P.x - 50 * P.s + i * 30 * P.s, yy], [P.x - 40 * P.s + i * 30 * P.s, yy - 30 - Math.sin(t * 5 + i) * 10], [P.x - 46 * P.s + i * 30 * P.s, yy - 70 * k]], false, 6), { w: 4, col: PD.raw, a: 0.9, pass2: false });
      ell(P.x, yy + 6, 90 * P.s, 18, { wash: PD.raw, washA: 1, w: 1.6, col: PD.rawD }); } },
    cam: () => [[S0.nuts, 560, 1140, 0.21], [EV.nt_raw, 520, 1180, 0.22], [EV.nt_nuts, 540, 1100, 0.2], [EV.nt_ver, 560, 1100, 0.21], [S1.nuts, 580, 1080, 0.22]],
    hud: t => infoPlate(t, EV.nt_name - 0.15, S1.nuts - 0.05, { kind: 'num', title: 'ИМЯ ПО ВЕРСИИ', big: 'DOUGH + NUT', sub: 'тесто + орех', y: 560 })
  };
  // переход: круг-разрез теста растёт из центра, край — золотая корка с крошкой
  TRANS_IN.nuts = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), R = 20 + e * 1300; drawBuf(A, 1 + e * 0.15, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, r = R * (1 + Math.sin(a * 5 + 1) * 0.04 + Math.sin(a * 9) * 0.02); i ? ctx.lineTo(540 + Math.cos(a) * r, 960 + Math.sin(a) * r) : ctx.moveTo(540 + Math.cos(a) * r, 960 + Math.sin(a) * r); } ctx.closePath(); ctx.clip(); drawBuf(B, 1.15 - e * 0.15, 540, 960); ctx.restore();
      ctx.strokeStyle = PD.crust; ctx.lineWidth = 46 * (1 - e * 0.5); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, r = R * (1 + Math.sin(a * 5 + 1) * 0.04 + Math.sin(a * 9) * 0.02); i ? ctx.lineTo(540 + Math.cos(a) * r, 960 + Math.sin(a) * r) : ctx.moveTo(540 + Math.cos(a) * r, 960 + Math.sin(a) * r); } ctx.closePath(); ctx.stroke();
      ctx.strokeStyle = PD.crustD; ctx.lineWidth = 6; ctx.stroke(); });
  } };
})();
