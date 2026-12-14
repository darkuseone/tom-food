/* 035 — `kunafa`: «Под ней — кадаиф из кунафы. Рецепт записали в Багдаде восемьсот лет назад.»
   Слой 2 (золотые нити): Том-повар (багдадский халат, тюрбан) в кухне-дворике Багдада XIII века: арки, плитка с бирюзовым узором, решётка-машрабия на окне с минаретом
   и полумесяцем, медные лампы, печь с огнём, мешки орехов, банки мёда, ковёр. «кадаиф» — Том льёт жидкое тесто сквозь дырчатую медную банку на горячий противень: золотые
   нити тянутся и хрустят; «кунафы» — рядом круглый противень готовой кунафы, сироп льётся; «Рецепт записали» — писец за пюпитром выводит строки на свитке (письмо дописывается),
   книга «Китаб ат-Табих» раскрыта; «в Багдаде» — над аркой плашка города, минарет светится; «восемьсот лет» — плашка-число. Главный свет — печь/огонь (тёплый),
   второй — лунный свет в окне (синий). Переход В сцену: золотые нити кадаифа сверху вниз «открывают» новую сцену колоннами. */
(() => {
  EV.kn_under = wtw('s2', 'Под');
  EV.kn_kad = wtw('s2', 'кадаиф');
  EV.kn_kun = wtw('s2', 'кунафы.');
  EV.kn_wrote = wtw('s2', 'записали');
  EV.kn_bag = wtw('s2', 'Багдаде');
  EV.kn_800 = wtw('s2', 'восемьсот');
  SHAKES.push([EV.kn_kad + 0.1, 0.1, 3]);
  KEYW.push('кадаиф', 'Багдаде');
  const pourK = t => clamp((t - EV.kn_kad) / 0.35) * (1 - clamp((t - EV.kn_kun - 0.3) / 0.4));
  const kad = t => clamp((t - EV.kn_kad - 0.15) / 1.0);

  function back(t) {                                                      // дальний план: ночное небо, минарет, полумесяц, купола, арки двора
    vgrad(-700, 1600, ['#101a3a', '#2a3a6a', '#6a5a7a']);
    for (let i = 0; i < 50; i++) { const q = rng(35400 + i); ell(-300 + q() * 1700, -500 + q() * 800, 1.6, 1.6, { wash: '#fff4d0', washA: 0.4 + 0.5 * Math.sin(t * 2 + i), line: false }); }
    push(820, -140, 1); ell(0, 0, 70, 70, { wash: '#fff4d0', washA: 1, line: false }); ell(24, -10, 62, 62, { wash: '#1a2448', washA: 1, line: false }); glow(0, 0, 220, 'rgba(255,240,200,1)', 0.28); pop();
    for (const [mx, mh, mw] of [[420, 760, 70], [1020, 620, 60]]) { rect(mx - mw / 2, 900 - mh, mw, mh, { wash: '#8a7a9a', washA: 1, w: 2.4, col: '#1a1a3a', key: 35410 + mx }); rect(mx - mw / 2 - 16, 900 - mh + 120, mw + 32, 22, { wash: '#6a5a7a', washA: 1, w: 2, col: '#1a1a3a' }); poly([[mx - mw / 2, 900 - mh], [mx, 900 - mh - 120], [mx + mw / 2, 900 - mh]], { wash: '#7a6a8a', washA: 1, w: 2.4, col: '#1a1a3a', key: 35412 + mx }); glow(mx, 900 - mh + 40, 40, 'rgba(255,220,140,1)', 0.5); }
    for (let i = 0; i < 6; i++) { const dx = -200 + i * 280, dr = 80 + (i % 3) * 30; ell(dx, 900, dr, dr, { wash: '#7a6a8a', washA: 1, w: 2.2, col: '#1a1a3a', key: 35420 + i }); rect(dx - dr, 900, dr * 2, 200, { wash: '#6a5a7a', washA: 1, line: false }); }
    haze('#5a4a6a', 0.08);
  }
  function arches(t) {                                                    // средний план: арочная галерея с бирюзовой плиткой, машрабия, лампы, полки с банками и мешками
    rect(-300, 360, 1800, 1100, { wash: '#d8c49a', washA: 1, w: 3, col: '#5a4a2a', key: 35430 });
    for (let r = 0; r < 9; r++) for (let c = 0; c < 18; c++) { const x = -300 + c * 100, y = 700 + r * 100; rect(x, y, 96, 96, { wash: (r + c) % 2 ? '#2aa8a8' : '#1a6a8a', washA: 0.85, w: 1.4, col: '#0a3a4a', a: 0.6 }); pencil([[x + 48, y + 14], [x + 82, y + 48], [x + 48, y + 82], [x + 14, y + 48], [x + 48, y + 14]], { w: 1.4, col: '#f4f0d8', a: 0.7, pass2: false }); }
    for (const ax of [60, 560, 1060]) { push(ax, 700, 1); const ar = blob([[-150, 760], [-150, 100], [-120, -60], [0, -150], [120, -60], [150, 100], [150, 760]], { wash: '#2a1a14', washA: 1, w: 5, col: '#4a3418', key: 35440 + ax }); shadeG(ar.path, 0, -150, 0, 700, '#000000', 0.5); pop(); rect(ax - 190, 380, 40, 1080, { wash: '#e8dcb8', washA: 1, w: 2.6, col: '#5a4a2a' }); }
    push(560, 760, 1); ctx.save(); ctx.beginPath(); ctx.rect(-140, -140, 280, 560); ctx.clip(); vgrad(-140, 420, ['#1a2448', '#3a4a7a']); ctx.restore();
    for (let i = 0; i < 9; i++) for (let j = 0; j < 14; j++) { if ((i + j) % 2) pencil([[-140 + i * 31, -140 + j * 40], [-140 + (i + 1) * 31, -140 + (j + 1) * 40]], { w: 3, col: '#6a3a14', pass2: false }); else pencil([[-140 + (i + 1) * 31, -140 + j * 40], [-140 + i * 31, -140 + (j + 1) * 40]], { w: 3, col: '#6a3a14', pass2: false }); } rect(-140, -140, 280, 560, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#4a2a0a' }); pop();
    for (const lx of [290, 810]) { push(lx, 520, 1); pencil([[0, -160], [0, 0]], { w: 3, col: '#3a2a10', pass2: false }); poly([[-30, 0], [30, 0], [24, 60], [-24, 60]], { wash: '#d8a838', washA: 1, w: 2.4, col: '#5a3a08', key: 35450 + lx }); rect(-18, 8, 36, 40, { wash: '#ffd890', washA: 0.9, line: false }); glow(0, 30, 120, 'rgba(255,190,90,1)', 0.38 + 0.06 * Math.sin(t * 8 + lx)); pop(); }
    for (let r = 0; r < 2; r++) { rect(-250, 920 + r * 190, 380, 14, { wash: '#6a4a2a', washA: 1, w: 2, col: '#1a0a04' }); for (let i = 0; i < 6; i++) { push(-220 + i * 62, 910 + r * 190, 1); const j = rect(-22, -70, 44, 70, { wash: ['#e8b840', '#c8783a', '#e8dcc0'][(i + r) % 3], washA: 1, w: 2, col: '#3a2a0a', key: 35460 + i + r * 7 }); shadeG(j.path, 22, -70, -22, 0, '#3a2a0a', 0.4); ell(0, -70, 22, 6, { wash: '#4a3a1a', washA: 1, w: 1.6 }); pop(); } }
  }
  function oven(t) {                                                      // печь с огнём слева-внизу и пёстрый ковёр
    push(1100, 1300, 1); const ov = blob([[-150, 160], [-170, -40], [-90, -200], [90, -200], [170, -40], [150, 160]], { wash: '#b89a68', washA: 1, w: 3.4, col: '#4a3418', key: 35470 }); shadeG(ov.path, 150, -200, -150, 160, '#4a3418', 0.5);
    ell(0, 20, 90, 70, { wash: '#1a0a04', washA: 1, w: 3, col: '#3a2a10' }); for (let i = 0; i < 4; i++) { const fx = -50 + i * 34, fl = 0.8 + 0.2 * Math.sin(t * 13 + i * 2); poly([[fx - 16, 80], [fx, 80 - 90 * fl], [fx + 16, 80]], { wash: '#ff8a20', washA: 1, line: false }); poly([[fx - 8, 80], [fx, 80 - 50 * fl], [fx + 8, 80]], { wash: '#ffe070', washA: 1, line: false }); } glow(0, 20, 260, 'rgba(255,140,40,1)', 0.35); pop();
  }
  function griddle(t) {                                                   // главный план: противень-сажь с горящим огнём, нити кадаифа растут, рядом противень с готовой кунафой и сиропом, книга на пюпитре
    const kk = kad(t); push(520, 1450, 1.25); ell(0, 40, 260, 32, { wash: '#000000', washA: 0.3, line: false });
    rect(-210, -10, 420, 50, { wash: '#4a3a2a', washA: 1, w: 3, col: '#1a0a04', key: 35480 }); for (let i = 0; i < 5; i++) { const fx = -150 + i * 75, fl = 0.8 + 0.2 * Math.sin(t * 12 + i); poly([[fx - 18, 30], [fx, 30 - 34 * fl], [fx + 18, 30]], { wash: '#ff8a20', washA: 1, line: false }); }
    const sg = ell(0, -30, 200, 40, { wash: '#2a2a2e', washA: 1, w: 3.4, col: '#0a0a0e', key: 35481 }); shadeG(sg.path, 0, -70, 0, 10, '#6a6a72', 0.4);
    if (kk > 0) { for (let i = 0; i < 30; i++) { const q = rng(35482 + i), a = q() * 6.28, r = q() * 170 * sm(kk), len = 40 + q() * 60; pencil(spline([[Math.cos(a) * r - len / 2, -34 + Math.sin(a) * r * 0.16], [Math.cos(a) * r, -40 + Math.sin(a) * r * 0.16 - q() * 8], [Math.cos(a) * r + len / 2, -34 + Math.sin(a) * r * 0.16 + (q() - 0.5) * 6]], false, 6), { w: 3.6, col: i % 3 ? DC.kat : DC.katL, pass2: false }); } for (let i = 0; i < 5; i++) { const q = (t * 1.1 + i / 5) % 1; ell(-80 + i * 40, -50 - q * 80, 7 + q * 8, 5 + q * 6, { wash: '#ffffff', washA: 0.4 * (1 - q), line: false }); } }
    pop();
    push(150, 1580, 1.1); ell(0, 14, 210, 26, { wash: '#000000', washA: 0.28, line: false }); const tr = ell(0, -20, 200, 44, { wash: '#c8743a', washA: 1, w: 3.2, col: '#4a1e08', key: 35490 }); const ku = ell(0, -26, 180, 36, { wash: DC.kat, washA: 1, w: 2, col: DC.katD, key: 35491 }); shadeG(ku.path, 0, -62, 0, 10, DC.katD, 0.4);
    for (let i = 0; i < 24; i++) { const q = rng(35492 + i), a = q() * 6.28, r = q() * 150; pencil([[Math.cos(a) * r - 18, -26 + Math.sin(a) * r * 0.18], [Math.cos(a) * r + 18, -26 + Math.sin(a) * r * 0.18 + (q() - 0.5) * 6]], { w: 3, col: i % 2 ? DC.katL : DC.katD, pass2: false }); }
    for (let i = 0; i < 12; i++) { const q = rng(35520 + i), a = q() * 6.28, r = 40 + q() * 110; ell(Math.cos(a) * r, -30 + Math.sin(a) * r * 0.16, 8, 4, { wash: DC.pistL, washA: 1, w: 1, col: DC.pistD }); }
    if (t > EV.kn_kun) { const sy = clamp((t - EV.kn_kun) / 0.7); pencil([[60, -300], [60, -200 * (1 - sy) - 60]], { w: 7, col: '#e8a020', a: 0.95, pass2: false }); ell(30, -34, 80 * sm(sy), 16 * sm(sy), { wash: '#e8a020', washA: 0.5, line: false }); glow(30, -34, 100, 'rgba(255,190,60,1)', 0.15 * sy); } pop();
    push(740, 1300, 1); rect(-8, -20, 16, 260, { wash: '#5a3a1a', washA: 1, w: 2.4 }); poly([[-110, -20], [110, -20], [80, -80], [-80, -80]], { wash: '#8a5a2a', washA: 1, w: 2.6, col: '#2a1a0a', key: 35540 });
    const bk = poly([[-90, -80], [0, -96], [90, -80], [84, -20], [0, -30], [-84, -20]], { wash: '#f4ecd0', washA: 1, w: 2.4, col: '#5a4018', key: 35541 }); pencil([[0, -94], [0, -28]], { w: 2.4, col: '#5a4018', pass2: false });
    for (let i = 0; i < 6; i++) { pencil([[-76, -70 + i * 8], [-12, -74 + i * 8]], { w: 2, col: '#6a4a20', a: 0.7, pass2: false }); pencil([[12, -74 + i * 8], [76, -70 + i * 8]], { w: 2, col: '#6a4a20', a: 0.7, pass2: false }); } txt('كتاب الطبيخ', 0, -104, 22, { font: 'Hand', col: '#5a2a10', align: 'center' }); pop();
  }
  function scribe(t) {                                                    // писец: на «записали» выводит строки на свитке
    const k = clamp((t - EV.kn_wrote) / 1.2); push(740, 1260, 1);
    human(-210, 120, 1.0, t, { body: '#8a4a2a', bodyD: '#3a1a0a', legs: '#2a2a30', hair: '#1a1a1a', beard: 'long', face: k > 0 && k < 1 ? 'calm' : 'smile', armL: 'down', armR: 'hold', seed: 35550, hat: 'scarf', hatCol: '#f0e8d0', look: 0.4 });
    rect(-290, -4, 150, 14, { wash: '#6a4a2a', washA: 1, w: 2 }); rect(-286, -46, 142, 44, { wash: '#f4ecd0', washA: 1, w: 2.2, col: '#5a4018' }); for (let i = 0; i < 4; i++) pencil([[-278, -34 + i * 9], [-278 + 124 * clamp(k * 4 - i)]].map((p, j) => j ? [p[0], -34 + i * 9] : p), { w: 2, col: '#3a2410', a: 0.8, pass2: false });
    pencil([[-196, -36], [-170 - Math.sin(t * 14) * 10, -62]], { w: 3, col: '#2a1a0a', pass2: false }); pop();
  }
  function front(t) {                                                     // передний план: ковёр, кувшин с мёдом, мешки орехов, пар
    push(900, 1900, 1.4); const rg = rect(-420, -60, 840, 120, { wash: '#a82a2a', washA: 1, w: 3, col: '#3a0a0a', key: 35560 }); for (let i = 0; i < 9; i++) { poly([[-390 + i * 90, 0], [-345 + i * 90, -40], [-300 + i * 90, 0], [-345 + i * 90, 40]], { wash: i % 2 ? '#e8c878' : '#2a5a6a', washA: 1, w: 1.6, col: '#3a0a0a' }); } pop();
    push(-40, 1760, 1.2); const jar = blob([[-50, 0], [-70, -90], [-40, -150], [40, -150], [70, -90], [50, 0]], { wash: '#c88a2a', washA: 1, w: 3, col: '#4a2a08', key: 35570 }); shadeG(jar.path, 70, -100, -50, 0, '#4a2a08', 0.5); ell(0, -150, 40, 10, { wash: '#4a3a1a', washA: 1, w: 2 }); pencil([[-40, -120], [-30, -30]], { w: 6, col: '#fff0b0', a: 0.5, pass2: false }); pop();
    for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; ell(520 + i * 80, 1560 - q * 300, 30 + q * 40, 20 + q * 30, { wash: '#ffffff', washA: 0.18 * (1 - q), line: false }); }
  }
  WORLD.kunafa = (t, u, cat) => {
    lay(18, () => { back(t); });
    lay(4, () => { arches(t); oven(t); });
    lay(1.5, () => { rect(-300, 1540, 1900, 700, { wash: '#8a6a4a', washA: 1, w: 3, col: '#1a0a04', key: 35580 }); for (let i = 0; i < 9; i++) pencil([[-300 + i * 220, 1540], [-340 + i * 230, 2200]], { w: 2, col: '#4a2a10', a: 0.4, pass2: false }); lightPool(560, 1560, 560, 110, 'rgba(255,170,70,1)', 0.32); scribe(t); griddle(t); });
    lay(1, () => { cat(); castShadow(820, 1670, 250, 110, 0.45, 0.24); });
    lay(0.65, () => { front(t); motes(14, [0, 200, 1100, 1500], '#ffe0a0', t, 35590, { sp: 2, sz: 3, a: 0.32, wob: 8 }); moodDark(560, 1000, 560, 1500, '#08040a', 0.42); });
  };
  DIR.kunafa = {
    outfit: 'bagdadA', light: { side: -1, rim: '#ffa850' }, grade: ['#ffa860', 0.06],
    act: () => [[S0.kunafa, 'awe'], [EV.kn_kad, 'grin'], [EV.kn_kun, 'smug'], [EV.kn_wrote, 'talk'], [EV.kn_bag, 'proud'], [EV.kn_800, 'shock']],
    pose: (t, u, b) => { const pr = pourK(t) > 0; return Object.assign(b, { x: 830, y: 1670, s: 1.16, flip: true, look: [-0.5, 0.4], hand: [160, pr ? -300 : -250], handF: [-100, -230], tailUp: t > EV.kn_800 }); },
    afterCat: (t, u, P) => { const hx = P.x - 160 * P.s, hy = P.y - 300 * P.s, pr = pourK(t); push(hx, hy - 20, P.s, pr > 0 ? -0.15 : 0); poly([[-44, -60], [44, -60], [36, 40], [-36, 40]], { wash: '#d8a838', washA: 1, w: 2.8, col: '#5a3a08', key: 35600 }); ell(0, -60, 44, 10, { wash: '#5a3a08', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) ell(-20 + i * 10, 38, 2.4, 2.4, { wash: '#2a1a04', washA: 1, line: false }); pencil([[-30, -40], [-26, 20]], { w: 6, col: '#fff0a0', a: 0.5, pass2: false }); pop();
      if (pr > 0) for (let i = 0; i < 5; i++) { const xx = hx - 20 * P.s + i * 10 * P.s, ph = (t * 3 + i * 0.3) % 1; pencil([[xx, hy + 36 * P.s], [xx - 70 + i * 4 - (1 - pr) * 20, hy + 36 * P.s + 70 + ph * 20]], { w: 3, col: DC.kat, a: 0.9 * pr, pass2: false }); } },
    hud: t => { const a = infoPlate(t, EV.kn_800 - 0.1, S1.kunafa - 0.05, { kind: 'num', title: 'КНИГА РЕЦЕПТОВ', big: '≈ 800 ЛЕТ', sub: 'багдадская «Китаб ат-Табих», XIII в.', y: 560 }); },
    cam: () => [[S0.kunafa, 640, 1120, 0.22], [EV.kn_kad, 600, 1130, 0.25], [EV.kn_wrote, 650, 1090, 0.26], [EV.kn_800, 640, 1100, 0.28], [S1.kunafa, 650, 1100, 0.29]]
  };
  // переход: золотые нити кадаифа падают сверху колоннами; за каждой нитью открывается новая сцена
  TRANS_IN.kunafa = { a: 0.2, b: 0.6, runA: 0.4, fx(k, t, A, B) {
    drawBuf(A, 1, 540, 960); const N = 36, cw = 1080 / N + 1;
    scr(() => { ctx.save(); ctx.beginPath(); for (let i = 0; i < N; i++) { const q = rng(35610 + i), d = 0.05 + q() * 0.35, e = sm(clamp((k - d) / 0.55)), y = -40 + e * 2000; ctx.rect(i * (1080 / N), -50, cw, y + 50); } ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      for (let i = 0; i < N; i++) { const q = rng(35610 + i), d = 0.05 + q() * 0.35, e = sm(clamp((k - d) / 0.55)), y = -40 + e * 2000, x = i * (1080 / N) + cw / 2; if (e <= 0 || e >= 1) continue; ctx.strokeStyle = i % 3 ? DC.kat : DC.katL; ctx.lineWidth = 8 + q() * 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y - 160 - q() * 120); ctx.bezierCurveTo(x + 14, y - 90, x - 14, y - 40, x, y); ctx.stroke(); ctx.strokeStyle = DC.katD; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 2, y - 150); ctx.lineTo(x + 2, y); ctx.stroke(); } });
  } };
})();
