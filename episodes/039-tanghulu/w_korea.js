/* ВЫПУСК 039 — `korea`: «2023-й, Корея: за год — больше 1300 новых лавок. Раньше — меньше сотни.»
   Ночной Сеул после дождя: мокрый асфальт отражает неон. По словам: «2023-й» — над улицей зажигается неоновая шпажка; «Корея» — у лавок очередь подростков,
   снимают на телефоны; «больше 1300 новых лавок» — витрины-раскладушки выскакивают одна за другой, как в книжке-панораме (счётчик на плашке бежит до 1300+);
   «Раньше — меньше сотни» — все, кроме одной, гаснут в серые силуэты с опущенными ставнями (плашка «было → стало»). Том в розовом худи со шпажкой клубники.
   Свет: один — розовый неон ближайшей лавки справа (лужа света на мокром асфальте, отражения). Переход В сцену: веер шпажек раскрывается по дуге и открывает улицу. */
(() => {
  EV.kr_year = wtw('s8', '2023-й,');
  EV.kr_korea = wtw('s8', 'Корея:');
  EV.kr_more = wtw('s8', 'больше');
  EV.kr_shops = wtw('s8', 'лавок.');
  EV.kr_before = wtw('s8', 'Раньше');
  EV.kr_less = wtw('s8', 'меньше');
  SHAKES.push([EV.kr_shops, 0.1, 3]);
  KEYW.push('1300', 'сотни.');

  const NSH = 9, popT = i => EV.kr_more - 0.25 + i * (EV.kr_shops + 0.25 - EV.kr_more) / NSH;
  const ghostK = t => sm(clamp((t - EV.kr_before + 0.05) / 0.45));
  const NEON = ['#ff4a9a', '#40d8ff', '#ffb040', '#c060ff', '#7aff9a'];
  function shopIcon(s, t, n) {                                            // иконка для плашки: 1 лавка или ряд лавок
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 20, w = n > 1 ? 18 : 40, h = n > 1 ? 34 : 44; rect(x - w / 2, 20 - h, w, h, { wash: '#f4e6c8', washA: 1, w: 1.6, col: '#2b2622' }); rect(x - w / 2 - 2, 20 - h - 6, w + 4, 10, { wash: NEON[i % 5], washA: 1, w: 1.2, col: '#2b2622' }); rect(x - w / 4, 20 - h * 0.55, w / 2, h * 0.3, { wash: '#ffd890', washA: 1, line: false }); }
  }
  function sky(t) {                                                       // ночное небо, холмы с башней, кварталы с окнами
    vgrad(-800, 2200, ['#060818', '#141a3a', '#2a1a40', '#3a1a3a']);
    const r = rng(39900); for (let i = 0; i < 40; i++) ell(r() * 1400 - 160, r() * 700 - 200, 1.4, 1.4, { wash: '#ffffff', washA: 0.4 + r() * 0.4, line: false });
    blob([[-300, 900], [-100, 700], [150, 620], [400, 680], [700, 560], [1000, 640], [1400, 780], [1400, 1100], [-300, 1100]], { wash: '#141830', washA: 1, w: 1.6, col: '#0a0c1a', key: 39902 });
    push(700, 560, 1); rect(-6, -180, 12, 180, { wash: '#2a2e4a', washA: 1, w: 1.4, col: '#0a0c1a' }); ell(0, -170, 26, 14, { wash: '#3a3e5a', washA: 1, w: 1.4, col: '#0a0c1a' }); pencil([[0, -184], [0, -260]], { w: 3, col: '#5a5e7a', pass2: false }); glow(0, -262, 30, 'rgba(255,80,80,1)', 0.5 + 0.3 * Math.sin(t * 3)); pop();   // башня на холме
    for (let i = 0; i < 12; i++) { const x = -250 + i * 130, h = 260 + r() * 300; rect(x, 1100 - h, 110, h + 200, { wash: '#1a1e36', washA: 1, w: 1.4, col: '#0a0c1a', key: 39904 + i }); windows(x + 10, 1110 - h, 90, h - 30, 4, Math.floor(h / 40), 39920 + i, 0.55, '#ffd890', '#2a2e4a', 0.7); }
  }
  function farStreet(t) {                                                 // дальняя улица: вывески-огни, светящиеся трамвайные провода, поток машин
    for (let i = 0; i < 14; i++) { const x = -300 + i * 120, y = 860 + (i % 3) * 60, c = NEON[i % 5]; rect(x, y, 70, 30 + (i % 2) * 40, { wash: c, washA: 0.75, w: 1, col: '#0a0a14' }); glow(x + 35, y + 20, 60, c, 0.18); }
    pencil(spline([[-300, 800], [540, 840], [1400, 790]], false, 16), { w: 2, col: '#2a2e4a', pass2: false });
    for (let i = 0; i < 8; i++) { const ph = (t * 0.22 + i / 8) % 1, x = -300 + ph * 1700, y = 1200 + (i % 2) * 18; pencil([[x - 60, y], [x, y]], { w: 4, col: i % 2 ? '#ff4a3a' : '#fff0c0', a: 0.75, pass2: false }); }
    rect(-400, 1210, 2000, 80, { wash: '#1a1a2a', washA: 1, line: false });
  }
  function citySigns(t) {                                                // по всему городу одна за другой загораются неоновые вывески-шпажки («1300 лавок»), на «Раньше» почти все гаснут
    const r = rng(39930), N = 40, g = ghostK(t);
    for (let i = 0; i < N; i++) { const x = 170 + r() * 830, y = 650 + r() * 260, sz = 0.9 + r() * 0.6, c = NEON[i % 5], t0 = EV.kr_more - 0.2 + (i / N) * (EV.kr_shops + 0.45 - EV.kr_more); if (t < t0) continue;
      const k = popK(t, t0, 0.35), gg = i % 13 === 0 ? 0 : g, a = (1 - gg * 0.85) * (0.75 + 0.25 * Math.sin(t * 6 + i));
      push(x, y, sz * k); rect(-24, -34, 48, 68, { wash: lerpC('#2a0a2a', '#14141c', gg), washA: 1, w: 3, col: lerpC(c, '#3a3a44', gg) });
      for (let b = 0; b < 3; b++) ell(0, -18 + b * 14, 7, 7, { wash: lerpC(c, '#2a2a30', gg), washA: a, line: false }); pencil([[0, -28], [0, 26]], { w: 2, col: c, a: a * 0.9, pass2: false }); pop();
      if (gg < 0.5) glow(x, y, 50 * sz, c, 0.22 * a); }
  }
  function shopFront(i, x, gy, t) {                                       // лавка-раскладушка: выскакивает снизу, с маркизой, витриной шпажек и неоновой шпажкой
    const k = popK(t, popT(i), 0.45); if (t < popT(i)) return; const g = i === 4 ? 0 : ghostK(t), c = NEON[i % 5], w = 200, h = 400 + (i % 3) * 30;
    push(x, gy, 1); ctx.save(); ctx.transform(1, 0, 0, Math.max(0.02, k), 0, 0);
    const f = rect(-w / 2, -h, w, h, { wash: lerpC(['#f4e6d8', '#e8f0f4', '#f8e8f0'][i % 3], '#3a3a48', g), washA: 1, w: 2, col: '#1a1a24', key: 39940 + i * 11 });
    for (let s = 0; s < 6; s++) poly([[-w / 2 - 8 + s * (w + 16) / 6, -h + 90], [-w / 2 - 8 + (s + 1) * (w + 16) / 6, -h + 90], [-w / 2 - 8 + (s + 1) * (w + 16) / 6, -h + 130], [-w / 2 - 8 + s * (w + 16) / 6, -h + 130]], { wash: s % 2 ? lerpC(c, '#4a4a54', g) : lerpC('#ffffff', '#5a5a64', g), washA: 1, w: 1, col: '#1a1a24' });   // маркиза
    rect(-w / 2 + 16, -h + 150, w - 32, 150, { wash: lerpC('#ffe8b0', '#22222a', g), washA: 1, w: 2, col: '#1a1a24', key: 39942 + i * 11 });   // витрина
    if (g < 0.95) { ctx.globalAlpha = 1 - g; for (let r2 = 0; r2 < 2; r2++) for (let j = 0; j < 5; j++) tangSkewer(-w / 2 + 40 + j * 30, -h + 230 + r2 * 66, 0.36, t, { kind: ['haw', 'straw', 'grape', 'mix', 'straw'][(j + i + r2) % 5], n: 3, key: 39950 + i * 20 + j + r2 * 7 }); ctx.globalAlpha = 1; }
    if (g > 0.05) { ctx.globalAlpha = g; for (let s = 0; s < 8; s++) pencil([[-w / 2 + 16, -h + 154 + s * 18], [w / 2 - 16, -h + 154 + s * 18]], { w: 2, col: '#5a5a66', pass2: false }); ctx.globalAlpha = 1; }   // опущенные ставни
    rect(-24, -96, 48, 96, { wash: lerpC('#3a2a2a', '#1a1a20', g), washA: 1, w: 1.6, col: '#0a0a10' });   // дверь
    const na = (1 - g) * (0.7 + 0.3 * Math.sin(t * 5 + i * 2)); for (let b = 0; b < 3; b++) ell(0, -h + 30 + b * 0 - b * 22 + 50, 12, 12, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: c, a: na }); pencil([[0, -h + 86], [0, -h + 4]], { w: 3, col: c, a: na, pass2: false });   // неоновая шпажка
    ctx.restore(); pop();
    if (g < 0.9 && k > 0.8) { glow(x, gy - h + 60, 90, c, 0.22 * (1 - g)); lightPool(x, gy + 10, 120, 24, c, 0.25 * (1 - g)); }
  }
  function shops(t) { for (let i = 0; i < NSH; i++) shopFront(i, -180 + i * 210, 1420, t); rect(-400, 1420, 2200, 300, { wash: '#2a2a36', washA: 1, w: 2, col: '#0a0a14', key: 39999 }); }
  function teens(t) {                                                     // очередь подростков: снимают на телефон, держат шпажки, ахают на «1300»
    const wow = t > EV.kr_shops - 0.3 && t < EV.kr_before, sad = t > EV.kr_before + 0.2;
    human(270, 1610, 1, t, { body: '#3a6ab8', legs: '#2a2a3a', hair: '#1a1a1a', face: wow ? 'shock' : 'smile', armL: 'down', armR: 'phone', prop: 'phone', seed: 39960, look: 0.3 });
    human(400, 1615, 0.97, t, { body: '#f0e8d8', legs: '#3a3a5a', hair: '#3a1a0a', face: wow ? 'grin' : sad ? 'calm' : 'smile', armL: 'hold', armR: wow ? 'up' : 'hold', seed: 39962, look: -0.2, hat: 'cap', hatCol: '#e04a7a' });
    tangSkewer(372, 1460, 0.45, t, { kind: 'straw', n: 4, rot: -0.2, key: 39964 });
    human(530, 1612, 0.95, t, { body: '#2a2a2a', legs: '#1a1a2a', hair: '#1a1a1a', face: wow ? 'shock' : 'grin', armL: 'phone', armR: 'wave', prop: 'phone', seed: 39966, look: -0.5, flip: -1 });
  }
  function street(t) {                                                    // мокрый тротуар: плитка, лужи с отражением неона, бордюр
    rect(-400, 1560, 2200, 700, { wash: '#1e1e2a', washA: 1, w: 2, col: '#0a0a12', key: 39970 });
    for (let i = 0; i < 18; i++) pencil([[-400 + i * 120, 1560], [-500 + i * 150, 2200]], { w: 1.2, col: '#3a3a4a', a: 0.6, pass2: false });
    for (let j = 0; j < 5; j++) pencil([[-400, 1600 + j * j * 26], [1800, 1600 + j * j * 26]], { w: 1.2, col: '#3a3a4a', a: 0.6, pass2: false });
    const pd = [[300, 1700, 220], [720, 1760, 260], [80, 1840, 160]];
    for (const [x, y, w] of pd) { ell(x, y, w, w * 0.16, { wash: '#2a2a40', washA: 1, w: 1.2, col: '#4a4a6a' }); for (let s = 0; s < 4; s++) { const c = NEON[(s + Math.floor(x / 100)) % 5], xx = x - w * 0.6 + s * w * 0.4, wob = Math.sin(t * 3 + s + x) * 4; pencil([[xx + wob, y - w * 0.1], [xx - wob, y + w * 0.12]], { w: 8, col: c, a: 0.4 * (1 - ghostK(t) * 0.7), pass2: false }); } }
    rect(-400, 1550, 2200, 16, { wash: '#5a5a6a', washA: 1, w: 1.4, col: '#1a1a24' });
  }
  function light(t) {
    rays(1180, 1050, 2.5, 0.25, 900, 'rgba(255,110,180,1)', 0.12 * (1 - ghostK(t) * 0.4), 5, t);
    lightPool(760, 1660, 420, 90, 'rgba(255,120,190,1)', 0.3); castShadow(800, 1660, 200, 240, -0.6, 0.3);
    moodDark(540, 1150, 600, 1500, '#04040c', 0.45);
  }
  function front(t) {                                                     // передний план: размытый скутер с фарой справа, капли мороси, неоновые боке
    ctx.globalAlpha = 0.9; pencil([[1040, 900], [1060, 2000]], { w: 14, col: '#1a1a24', pass2: false }); rect(1000, 940, 110, 70, { wash: '#2a7a4a', washA: 1, w: 2, col: '#0a1a0a' }); glow(1050, 975, 90, 'rgba(120,255,160,1)', 0.15);   // столб с указателем у правого края
    motes(30, [-100, 200, 1200, 1900], 'rgba(200,220,255,1)', t, 39985, { sp: 300, sz: 2, a: 0.45, stretch: 6, vx: -40 });
    const r = rng(39988); for (let i = 0; i < 6; i++) { const x = r() * 1200 - 60, y = 1700 + r() * 300, c = NEON[i % 5]; ell(x, y, 60, 60, { wash: c, washA: 0.12, line: false }); }
    ctx.globalAlpha = 1;
  }

  WORLD.korea = (t, u, cat) => {
    lay(22, () => sky(t));
    lay(9, () => { farStreet(t); citySigns(t); haze('#2a1a40', 0.12); });
    lay(4.5, () => shops(t));
    lay(2, () => teens(t));
    lay(1, () => { street(t); light(t); cat(); });
    lay(0.7, () => front(t));
  };
  DIR.korea = {
    outfit: 'hoodK', light: { side: 1, rim: '#ff9ad0' }, grade: ['#d060c0', 0.07],
    act: () => [[S0.korea, 'grin'], [EV.kr_korea, 'talk'], [EV.kr_more, 'awe'], [EV.kr_shops, 'laugh'], [EV.kr_before, 'sideeye'], [EV.kr_less, 'smug']],
    pose: (t, u, b) => { const up = t > EV.kr_year - 0.1 && t < EV.kr_korea + 0.3, wave = t > EV.kr_more && t < EV.kr_before, shrug = t > EV.kr_before - 0.05;
      return Object.assign(b, { x: 770, y: 1650, s: 1.15, flip: true, prop: 'strawSkP', propAng: up ? -0.1 : -0.25,
        look: wave ? [-0.8, -0.1] : shrug ? [-0.1, 0.1] : [-0.3, 0], hand: up ? [110, -380] : [130, -300], handF: wave ? [-130, -330 + Math.sin(t * 9) * 16] : shrug ? [-150, -260] : [-112, -212], tilt: shrug ? 0.06 : 0, tailUp: wave }); },
    hud: t => {
      const kc = clamp((t - EV.kr_more) / (EV.kr_shops + 0.3 - EV.kr_more)), n = Math.round(1300 * sm(kc));
      infoPlate(t, EV.kr_more - 0.05, EV.kr_before - 0.2, { kind: 'num', title: 'НОВЫХ ЛАВОК ЗА 2023-й', big: kc >= 1 ? '1300+' : String(n), sub: 'по всей Корее', y: 520 });
      infoPlate(t, EV.kr_before + 0.05, S1.korea - 0.2, { kind: 'swap', title: 'ЛАВОК ТАНХУЛУ', a: 'раньше < 100', b: '2023: 1300+', ia: (s, tt) => shopIcon(s, tt, 1), ib: (s, tt) => shopIcon(s, tt, 3), tb: EV.kr_less + 0.35, y: 520 }); },
    cam: () => [[S0.korea, 610, 1210, 0.26], [EV.kr_more, 600, 1195, 0.27], [EV.kr_before, 610, 1205, 0.29], [S1.korea, 615, 1210, 0.3]]
  };
  TRANS_IN.korea = { a: 0.12, b: 0.6, runA: 1, fx(k, t, A, B) {          // веер шпажек: из точки внизу по дуге раскрывается сектор новой сцены, по кромке — шпажки
    drawBuf(A, 1, 540, 960); const P = [540, 2050], a0 = Math.PI, a1 = Math.PI + sm(k) * Math.PI, R = 2600;
    const path = new Path2D(); path.moveTo(P[0], P[1]); path.arc(P[0], P[1], R, a0, a1); path.closePath(); inPath(path, () => drawBuf(B, 1, 540, 960));
    if (k < 0.98) { for (let i = 0; i < 4; i++) { const a = a1 - i * 0.07; if (a < a0) continue; const x = P[0] + Math.cos(a) * 1500, y = P[1] + Math.sin(a) * 1500; scr(() => { push(P[0] + Math.cos(a) * 600, P[1] + Math.sin(a) * 600, 1, a + Math.PI / 2); for (let j = 0; j < 1; j++) tangSkewer(0, 0, 3.2 - i * 0.2, t, { kind: ['straw', 'haw', 'grape', 'mix'][i], n: 5, key: 39990 + i * 3 }); pop(); }); void x; void y; } }
  } };
})();
