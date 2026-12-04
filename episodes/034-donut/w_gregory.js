/* 034 — `gregory`: «В 1847-м юнга Хэнсон Грегори вырезал середину — крышкой от перечницы!»
   Камбуз шхуны 1847: низкий дощатый потолок с балками, качающийся фонарь, гамаки, бочки, связки сетей и канатов, иллюминатор с морем и чайками,
   печь с котлом масла. Юнга Хэнсон Грегори (юноша в полосатой рубахе) за столом раскатывает тесто; на «вырезал» берёт перечницу, снимает
   крышку и вдавливает её в лепёшку — кружок теста выскакивает, в лепёшке дырка; на «перечницы» облачко перца — Том чихает. Кок ворчит у печи.
   Том (sailor) с простым пончиком. Всё качается в такт волнам. Главный свет — фонарь (тёплый), второй — иллюминатор (холодный).
   Переход В сцену: морская волна с пеной прокатывается справа налево и смывает прошлый кадр. */
(() => {
  EV.gr_year = wtw('s3', '1847-м');
  EV.gr_boy = wtw('s3', 'юнга');
  EV.gr_name = wtw('s3', 'Хэнсон');
  EV.gr_cut = wtw('s3', 'вырезал');
  EV.gr_mid = wtw('s3', 'середину');
  EV.gr_lid = wtw('s3', 'крышкой');
  EV.gr_pep = wtw('s3', 'перечницы!');
  SHAKES.push([EV.gr_cut + 0.4, 0.1, 3], [EV.gr_pep + 0.5, 0.1, 4]);
  KEYW.push('вырезал', 'перечницы!');
  const roll = t => Math.sin(t * 1.3) * 0.025, press = t => t > EV.gr_mid ? sm(clamp((t - EV.gr_mid) / 0.35)) : 0;

  function cabin(t) {                                                     // дальний план: доски, балки, иллюминатор с морем, гамаки, сети, фонарь
    vgrad(-700, 1500, ['#1a0e08', '#2e1c10', '#3e2614']);
    for (let i = 0; i < 16; i++) { const y = -300 + i * 110; pencil([[-800, y], [1900, y + 8]], { w: 3, col: '#1a0a04', a: 0.6, pass2: false }); for (let k = 0; k < 4; k++) ell(-700 + ((i * 337 + k * 541) % 2500), y + 50, 5, 5, { wash: '#1a0a04', washA: 0.6, line: false }); }
    for (let i = 0; i < 5; i++) { const x = -500 + i * 500; rect(x - 40, -400, 80, 1900, { wash: '#4a2e18', washA: 1, w: 3, col: '#1a0a04' }); }
    rect(-800, -60, 2700, 90, { wash: '#4a2e18', washA: 1, w: 3, col: '#1a0a04' });
    push(640, 420, 1); ell(0, 0, 150, 150, { wash: '#c8a040', washA: 1, w: 6, col: '#5a3a08', key: 34701 }); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 124, 0, 6.283); ctx.clip();
    const hz = Math.sin(t * 1.3) * 40; vgrad(-130, 130, ['#6a8ab0', '#a8c0d8', '#2a4a6a']); poly([[-140, 20 + hz], [140, -20 + hz], [140, 140], [-140, 140]], { wash: '#2a4a6a', washA: 1, line: false });
    for (let i = 0; i < 4; i++) pencil(spline([[-130, 40 + hz + i * 24], [0, 26 + hz + i * 24 + Math.sin(t * 2 + i) * 8], [130, 10 + hz + i * 24]], false, 8), { w: 3, col: '#c8d8e8', a: 0.6, pass2: false });
    for (let i = 0; i < 2; i++) { const gx = -80 + ((t * 40 + i * 120) % 260); pencil([[gx - 14, -50 - i * 20], [gx, -56 - i * 20], [gx + 14, -50 - i * 20]], { w: 3, col: '#ffffff', pass2: false }); }
    ctx.restore(); for (let i = 0; i < 8; i++) { const a = i * 0.785; ell(Math.cos(a) * 138, Math.sin(a) * 138, 8, 8, { wash: '#8a6a20', washA: 1, w: 1.4 }); } pop(); shaft(640, 420, 220, 1300, 0.9, 'rgba(190,215,255,1)', 0.1);
    for (let i = 0; i < 2; i++) { const hx = -300 + i * 1500, sw = Math.sin(t * 1.3 + i) * 20; pencil(spline([[hx - 260, 60], [hx, 260 + sw], [hx + 260, 60]], false, 12), { w: 30, col: '#c8b088', pass2: false }); pencil(spline([[hx - 260, 60], [hx, 260 + sw], [hx + 260, 60]], false, 12), { w: 3, col: '#6a5030', a: 0.6, pass2: false }); for (let k = 0; k < 6; k++) pencil([[hx - 200 + k * 80, 120 + sw * 0.5], [hx - 200 + k * 80, 60]], { w: 2, col: '#6a5030', a: 0.5, pass2: false }); }
    for (let i = 0; i < 3; i++) { const nx = 1250 + i * 60; pencil(spline([[nx, 0], [nx + 30, 300], [nx - 20, 600]], false, 8), { w: 3, col: '#8a7a5a', pass2: false }); } for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) pencil([[1240 + c * 60, 80 + r * 90], [1270 + c * 60, 130 + r * 90]], { w: 1.6, col: '#8a7a5a', a: 0.6, pass2: false });
  }
  function galley(t) {                                                    // средний план: печь с котлом, кок, бочки, полка с посудой, фонарь на крюке
    push(-200, 1250, 1); rect(-260, -420, 520, 420, { wash: '#2a2a2a', washA: 1, w: 4, col: '#0a0a0a', key: 34710 }); rect(-200, -200, 400, 160, { wash: '#1a0a04', washA: 1, w: 2 });
    for (let i = 0; i < 5; i++) blob([[-140 + i * 70, -40], [-160 + i * 70, -100], [-130 + i * 70, -170 - Math.sin(t * 8 + i) * 20], [-100 + i * 70, -100]], { wash: ['#e8401a', '#f8a020', '#ffd040'][i % 3], washA: 0.9, line: false }); glow(0, -120, 200, 'rgba(255,140,50,1)', 0.4);
    fryPot(0, -440, 0.9, t, { n: 2, key: 34711 }); rect(-40, -900, 80, 380, { wash: '#2a2a2a', washA: 1, w: 3 }); pop();
    human(-540, 1280, 1.25, t, { body: '#e8e0d0', legs: '#3a3a4a', hair: '#5a4a3a', face: 'angry', armL: 'hold', armR: t > EV.gr_pep ? 'up' : 'hold', seed: 34712, beard: 1, hat: 'cap', hatCol: '#e8e0d0' });
    for (let i = 0; i < 3; i++) { push(420 + i * 150, 1280 - (i === 1 ? 180 : 0), 1); const b = blob([[-70, 0], [-80, -90], [-70, -180], [70, -180], [80, -90], [70, 0]], { wash: '#7a4a24', washA: 1, w: 2.4, col: '#2a1408', key: 34713 + i }); shadeG(b.path, -80, 0, 80, 0, '#2a1408', 0.4); for (const y of [-30, -150]) pencil([[-76, y], [76, y]], { w: 6, col: '#3a3a3a', pass2: false }); pop(); }
    rect(-700, 760, 400, 16, { wash: '#5a3a1a', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) { push(-670 + i * 80, 730, 1); if (i % 2) ell(0, 0, 30, 30, { wash: '#a8a8a8', washA: 1, w: 2, col: '#3a3a3a' }); else rect(-16, -30, 32, 50, { wash: '#c8a070', washA: 1, w: 2, col: '#3a2a1a' }); pop(); }
    push(260, 260, 1, Math.sin(t * 1.3) * 0.15); pencil([[0, -200], [0, 0]], { w: 3, col: '#1a1a1a', pass2: false }); rect(-40, 0, 80, 110, { wash: '#ffe8a0', washA: 0.9, w: 3, col: '#3a2a10' }); for (const x of [-40, 40]) pencil([[x, 0], [x, 110]], { w: 4, col: '#3a2a10', pass2: false }); ell(0, 55, 16, 26, { wash: '#fff8d0', washA: 1, line: false }); glow(0, 55, 160, 'rgba(255,210,130,1)', 0.5); pop();
  }
  function table(t) {                                                     // главный план: стол, юнга Грегори, лепёшка теста, перечница, крышка, кружок теста выскакивает
    const p = press(t); push(300, 1430, 1); const tb = rect(-340, -30, 680, 46, { wash: '#7a4a24', washA: 1, w: 3, col: '#2a1408', key: 34720 }); shadeG(tb.path, 0, -30, 0, 16, '#2a1408', 0.4); for (const lx of [-310, 310]) rect(lx - 12, 16, 24, 210, { wash: '#4a2a10', washA: 1, line: false });
    human(-160, -30, 1.15, t, { body: '#e8e8f0', legs: '#2a3a5a', hair: '#c88a40', face: t > EV.gr_pep ? 'shock' : t > EV.gr_cut ? 'grin' : 'smile', armL: t > EV.gr_cut ? 'point' : 'hold', armR: 'hold', seed: 34721, trim: '#2a4a8a', hat: 'cap', hatCol: '#2a3a5a' });
    for (let i = 0; i < 5; i++) pencil([[-205, -260 + i * 30], [-115, -260 + i * 30]], { w: 5, col: '#2a4a8a', a: 0.8, pass2: false });
    const fl = ell(60, -50, 120, 34, { wash: PD.raw, washA: 1, w: 2.4, col: PD.rawD, key: 34722 }); hatch(fl.path, bbOf([[-60, -84], [180, -16]]), { gap: 7, a: 0.15, col: PD.rawD, ang: 0.2, key: 34723, w: 1 });
    if (p > 0.6) { ell(60, -52, 36, 12, { wash: '#4a2a10', washA: 1, w: 2, col: PD.rawD }); } if (t > EV.gr_mid + 0.3) { const q = clamp((t - EV.gr_mid - 0.3) / 0.7); ell(60 - q * 160, -60 - Math.sin(q * 3.14) * 160 + q * 20, 36, 12, { wash: PD.raw, washA: 1, w: 2, col: PD.rawD }); }
    const lidOn = t < EV.gr_cut; pepperBox(250, -30, 0.9, 0, { lid: lidOn ? null : [-20, -20, 0.4], key: 34724 });
    if (!lidOn) { const ly = -260 + 200 * p; push(60, ly, 1.1); ell(0, 0, 40, 11, { wash: '#c8d0d8', washA: 1, w: 2.4, col: PD.tinD }); rect(-40, -14, 80, 14, { wash: '#b8c0c8', washA: 1, w: 2, col: PD.tinD }); pencil([[0, -14], [0, -60]], { w: 6, col: '#c88a60', pass2: false }); pop(); }
    if (t > EV.gr_pep) { const q = clamp((t - EV.gr_pep) / 1.2); for (let i = 0; i < 14; i++) { const r = rng(34725 + i); ell(250 + (r() - 0.3) * 300 * q, -160 - r() * 200 * q, 6 + q * 14, 6 + q * 14, { wash: '#6a5a4a', washA: 0.5 * (1 - q), line: false }); } }
    for (let i = 0; i < 3; i++) olykoek(-280 + i * 50, -60, 0.18, t, { key: 34730 + i }); pop();
  }
  function front(t) {                                                     // передний план: бухта каната, ведро, якорная цепь
    push(-160, 1960, 1.4); for (let i = 0; i < 5; i++) ell(0, -40 - i * 18, 140 - i * 14, 34 - i * 3, { wash: '#c8a870', washA: 1, w: 3, col: '#6a4a20' }); pop();
    push(1280, 1960, 1.4); poly([[-80, 0], [80, 0], [100, -180], [-100, -180]], { wash: '#6a4a2a', washA: 1, w: 3, col: '#1a0a04' }); for (const y of [-40, -140]) pencil([[-96, y], [96, y]], { w: 5, col: '#3a3a3a', pass2: false }); ell(0, -180, 100, 20, { wash: '#2a4a6a', washA: 1, w: 2 }); pop();
    for (let i = 0; i < 9; i++) ell(200 + i * 46, 1880 + Math.sin(i) * 10, 22, 14, { wash: 'rgba(0,0,0,0)', washA: 0, w: 7, col: '#3a3a3a' });
  }
  WORLD.gregory = (t, u, cat) => {
    const r = roll(t); ctx.save(); ctx.translate(540, 960); ctx.rotate(r); ctx.translate(-540, -960);
    lay(12, () => { cabin(t); haze('#3a2614', 0.1); });
    lay(3, () => { galley(t); });
    lay(1, () => { const fl = rect(-800, 1420, 2700, 700, { wash: '#5a3a1e', washA: 1, w: 2, col: '#1a0a04', key: 34740 }); for (let i = 0; i < 14; i++) pencil([[-800 + i * 200, 1420], [-700 + i * 220, 2120]], { w: 3, col: '#2a1408', a: 0.5, pass2: false }); hatch(fl.path, bbOf([[-800, 1420], [1900, 2120]]), { gap: 12, a: 0.12, col: '#2a1408', ang: 1.3, key: 34741, w: 1 });
      lightPool(300, 1450, 560, 130, 'rgba(255,200,120,1)', 0.35); table(t); cat(); castShadow(780, 1640, 260, 110, 0.5, 0.26); });
    lay(0.65, () => { front(t); motes(12, [0, 200, 1100, 1300], '#ffe0b0', t, 34750, { sp: 2, sz: 3, a: 0.3, wob: 8 }); moodDark(400, 1000, 600, 1500, '#060302', 0.42); });
    ctx.restore();
  };
  DIR.gregory = {
    outfit: 'sailor', light: { side: -1, rim: '#ffcf8a' }, grade: ['#ffc080', 0.06],
    act: () => [[S0.gregory, 'talk'], [EV.gr_boy, 'smug'], [EV.gr_cut, 'awe'], [EV.gr_mid, 'shock'], [EV.gr_lid, 'grin'], [EV.gr_pep + 0.4, 'scared'], [EV.gr_pep + 0.9, 'laugh']],
    pose: (t, u, b) => { const sneeze = t > EV.gr_pep + 0.4 && t < EV.gr_pep + 1.0, sq = sneeze ? Math.sin((t - EV.gr_pep - 0.4) / 0.6 * 3.14) : 0;
      return Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, rot: -sq * 0.12, nod: sq, squint: sneeze, look: t > EV.gr_cut && t < EV.gr_pep ? [-0.8, 0.5] : [-0.2, 0.1], hand: [140, -250], handF: sneeze ? [40, -380] : [-90, -230], prop: 'plainP', tailUp: t > EV.gr_lid }); },
    cam: () => [[S0.gregory, 640, 1080, 0.22], [EV.gr_name, 600, 1100, 0.23], [EV.gr_cut, 560, 1180, 0.24], [EV.gr_pep, 620, 1140, 0.24], [S1.gregory, 660, 1120, 0.25]],
    hud: t => infoPlate(t, EV.gr_name - 0.1, EV.gr_cut - 0.1, { kind: 'num', title: 'ХЭНСОН ГРЕГОРИ', big: '15–16 ЛЕТ', sub: 'юнга на шхуне, Мэн', y: 560 })
  };
  // переход: морская волна с пеной катится справа налево и смывает прошлый кадр
  TRANS_IN.gregory = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), X = 1300 - e * 1800, W = x => X + Math.sin(x * 0.006 + t * 3) * 80 + Math.sin(x * 0.017) * 40;
    drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(1200, -20); for (let y = -20; y <= 1960; y += 40) ctx.lineTo(W(y), y); ctx.lineTo(1200, 1960); ctx.closePath(); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.fillStyle = 'rgba(40,90,140,0.85)'; ctx.beginPath(); for (let y = -20; y <= 1960; y += 40) ctx.lineTo(W(y) - 60, y); for (let y = 1960; y >= -20; y -= 40) ctx.lineTo(W(y) + 120, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.9)'; for (let y = -20; y <= 1960; y += 34) { const r = 14 + Math.abs(Math.sin(y * 0.05 + t * 9)) * 22; ctx.beginPath(); ctx.arc(W(y) - 60, y, r, 0, 6.283); ctx.fill(); } });
  } };
})();
