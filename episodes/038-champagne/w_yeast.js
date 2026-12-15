/* 038 — `yeast` (ТОМ-МАЛЫШ): «Но зимой дрожжи засыпали, весной просыпались — и бутылки взрывались. Вино дьявола!»
   Внутри бутылки в разрезе: изогнутые зелёные стенки стекла, бледное вино, на дне — осадок-«пляж», сверху горлышко с пробкой и бечёвкой.
   За стеклом — окно погреба: зима (иней, снег) → весна (солнце, яблоня в цвету). Дрожжи-клетки в ночных колпаках спят на дне (Zzz).
   Том-малыш (каска шахтёра с фонарём) идёт по осадку, на «засыпали» — «тсс» спящей клетке; на «просыпались» клетки зевают и отрыгивают пузыри,
   манометр на пробке ползёт в красное; на «взрывались» по стеклу бегут трещины, осколки, тряска; на «дьявола!» пена складывается в рогатую морду.
   Главный свет — окно за стеклом (холодный → тёплый). Переход В сцену: морозные кристаллы растут по кадру и тают. */
(() => {
  EV.ye_winter = wtw('s2', 'зимой');
  EV.ye_sleep = wtw('s2', 'засыпали,');
  EV.ye_spring = wtw('s2', 'весной');
  EV.ye_wake = wtw('s2', 'просыпались');
  EV.ye_boom = wtw('s2', 'взрывались.');
  EV.ye_devil = wtw('s2', 'дьявола!');
  SHAKES.push([EV.ye_boom + 0.05, 0.3, 10], [EV.ye_devil, 0.12, 4]);
  KEYW.push('взрывались.', 'дьявола!');
  const springK = t => sm(clamp((t - EV.ye_spring + 0.1) / 0.8)), wakeK = t => sm(clamp((t - EV.ye_wake) / 0.6)), boomK = t => clamp((t - EV.ye_boom) / 0.5);
  const press = t => clamp(0.1 + wakeK(t) * 0.5 + clamp((t - EV.ye_wake - 0.4) / (EV.ye_boom - EV.ye_wake - 0.4)) * 0.45);

  function outside(t) {                                                   // за стеклом: окно погреба, зима → весна
    const sp = springK(t); vgrad(200, 1700, [lerpC('#6a8ab0', '#8ac4f0', sp), lerpC('#c8d8e8', '#fff0c8', sp), lerpC('#e8eef4', '#f8e0a0', sp)]);
    push(540, 900, 1); const fr = rect(-420, -520, 840, 900, { wash: 'rgba(0,0,0,0)', washA: 0, w: 24, col: '#3a2a1a', key: 38700 }); pencil([[0, -520], [0, 380]], { w: 18, col: '#3a2a1a', pass2: false }); pencil([[-420, -80], [420, -80]], { w: 18, col: '#3a2a1a', pass2: false });
    ell(lerp(300, 200, sp), lerp(-300, -380, sp), 70, 70, { wash: lerpC('#e8eef8', '#ffe070', sp), washA: 1, line: false }); glow(lerp(300, 200, sp), lerp(-300, -380, sp), 220, sp > 0.5 ? 'rgba(255,230,140,1)' : 'rgba(220,235,255,1)', 0.45);
    const hl = blob([[-420, 200], [-200, 120], [100, 160], [420, 100], [420, 380], [-420, 380]], { wash: lerpC('#eef2f6', '#8ab05a', sp), washA: 1, w: 2, col: '#4a5a4a', key: 38702 }); shadeG(hl.path, 0, 100, 0, 380, '#3a4a3a', 0.25);
    push(-180, 220, 1); pencil(spline([[0, 0], [-6, -120], [10, -220]], false, 6), { w: 14, col: '#4a3020', pass2: false }); for (const [bx, by] of [[10, -220], [-60, -180], [70, -170]]) { pencil([[0, -120], [bx, by]], { w: 7, col: '#4a3020', pass2: false });
      for (let i = 0; i < 6; i++) { const r = rng(38703 + bx + i); ell(bx + (r() - 0.5) * 80, by + (r() - 0.5) * 50, 16, 13, { wash: sp > 0.5 ? (i % 2 ? '#ffd8e8' : '#ffffff') : '#ffffff', washA: sp > 0.5 ? 1 : 0.85, w: 1.2, col: sp > 0.5 ? '#c87a9a' : '#9aaac0' }); } } pop();
    for (let i = 0; i < 30; i++) { const r = rng(38720 + i), ph = (t * 0.3 + r()) % 1; if (sp < 0.6) ell(-400 + r() * 800, -500 + ph * 880, 4, 4, { wash: '#ffffff', washA: 0.9 * (1 - sp), line: false });   // снег → лепестки
      else { push(-400 + r() * 800 + Math.sin(t * 2 + i) * 20, -500 + ph * 880, 1, t * 2 + i); ell(0, 0, 6, 3, { wash: '#ffc8d8', washA: (sp - 0.6) * 2.5, line: false }); pop(); } }
    pop(); haze(lerpC('#c8d8f0', '#ffe8b0', sp), 0.15);
  }
  function bottleGlass(t) {                                               // стенки бутылки в разрезе, вино, осадок, горлышко, пробка, манометр, трещины
    const bk = boomK(t), sp = springK(t);
    for (const sd of [-1, 1]) { const x0 = 540 + sd * 640, gw = blob(spline([[x0, 2000], [x0 - sd * 40, 1200], [x0 - sd * 120, 700], [540 + sd * 220, 360], [540 + sd * 150, 100], [540 + sd * 150, -200], [540 + sd * 900, -200], [540 + sd * 900, 2000]], false, 14), { wash: CHM.bottle, washA: 0.82, w: 4, col: '#0a1a0e', key: 38740 + sd });
      shadeG(gw.path, x0 - sd * 200, 0, x0 + sd * 200, 0, '#04100a', 0.5); pencil(spline([[x0 - sd * 30, 1900], [x0 - sd * 66, 1200], [x0 - sd * 140, 720]], false, 10), { w: 10, col: '#c8f0d0', a: 0.35, pass2: false }); }   // блик
    const wn = blob(spline([[-200, 2000], [-140, 1200], [-60, 760], [1140, 760], [1220, 1200], [1280, 2000]], false, 12), { wash: CHM.pink, washA: 0.3, line: false, key: 38745 }); shadeG(wn.path, 0, 760, 0, 1900, '#c87a6a', 0.25);   // вино внутри
    pencil(spline([[-60, 760], [300, 754 + Math.sin(t * 3) * 4], [780, 766], [1140, 760]], false, 10), { w: 4, col: '#fff4e8', a: 0.6, pass2: false });
    push(540, 60, 1); const ck = rect(-150, -260, 300, 260, { wash: CHM.cork, washA: 1, w: 3, col: CHM.corkD, key: 38747 }); shadeG(ck.path, -150, 0, 150, 0, CHM.corkD, 0.45); hatch(ck.path, ck.bb, { gap: 10, a: 0.25, col: CHM.corkD, ang: 1.2, key: 38748, w: 1.4 });
    for (let i = 0; i < 8; i++) { const r = rng(38749 + i); ell(-120 + r() * 240, -230 + r() * 200, 6, 4, { wash: '#6a4a20', washA: 0.7, line: false }); } const lift = bk > 0 ? Math.min(1, bk * 1.4) * 700 : press(t) * 14;
    for (let i = 0; i < 4; i++) pencil([[-160, -40 - i * 60 - lift], [160, -60 - i * 60 - lift]], { w: 4, col: '#c8b088', pass2: false });   // бечёвка-«агрáф»
    pop();
    if (t > EV.ye_boom - 0.1) { const cq = clamp((t - EV.ye_boom + 0.1) / 0.35); for (let i = 0; i < 9; i++) { const r = rng(38760 + i), sx = i % 2 ? 1040 : 40, sy = 500 + r() * 1200, pts = [[sx, sy]];   // трещины по стеклу
      for (let k = 1; k < 6; k++) pts.push([sx + (i % 2 ? -1 : 1) * k * 60 * cq + (r() - 0.5) * 40, sy + (r() - 0.5) * 120 * k * cq]); pencil(pts, { w: 4, col: '#e8fff0', a: 0.9, pass2: false }); }
      for (let i = 0; i < 16; i++) { const r = rng(38780 + i), d = bk * (300 + r() * 600), an = r() * 6.28; push(540 + Math.cos(an) * d, 400 + Math.sin(an) * d * 0.6 + bk * bk * 300, 1, an + bk * 6);   // осколки
        poly([[0, -26], [20, 10], [-14, 18]], { wash: CHM.bottleL, washA: 0.8 * (1 - bk * 0.6), w: 2, col: '#d8ffe0' }); pop(); } }
  }
  function lees(t) {                                                      // дно: осадок-«пляж», спящие/просыпающиеся дрожжи, пузыри
    const wk = wakeK(t), bk = boomK(t);
    const sd = blob(spline([[-300, 2000], [-260, 1560], [100, 1530], [540, 1580], [980, 1530], [1340, 1560], [1380, 2000]], false, 12), { wash: '#d8c48a', washA: 1, w: 3, col: '#6a5a2a', key: 38800 }); shadeG(sd.path, 0, 1530, 0, 1900, '#7a6a3a', 0.45); hatch(sd.path, sd.bb, { gap: 12, a: 0.18, col: '#7a6a3a', ang: 0.1, key: 38801, w: 1.4 });
    for (let i = 0; i < 40; i++) { const r = rng(38802 + i); ell(-200 + r() * 1500, 1560 + r() * 300, 5 + r() * 6, 4, { wash: '#b8a060', washA: 0.8, line: false }); }
    const cells = [[160, 1500, 1.5], [360, 1440, 1.1], [80, 1180, 0.9], [420, 1080, 0.8], [250, 900, 0.7], [960, 1440, 1.2], [1000, 1120, 0.9]];
    cells.forEach(([cx, cy, cs], i) => { const ww = clamp(wk * 1.4 - i * 0.08), fly = bk * (80 + i * 30); yeastCell(cx + Math.sin(t + i) * 6 * ww, cy - fly - ww * 30 * Math.sin(t * 2 + i), cs * 1.6, t, { key: 38810 + i * 7, sleep: ww < 0.5, wake: ww, yawn: ww > 0.4 && ww < 0.95, burp: ww > 0.7 }); });
    const nb = 6 + Math.floor(press(t) * 50); for (let i = 0; i < nb; i++) { const r = rng(38830 + i), sp = 0.4 + r() * 0.6, ph = (t * sp * (0.5 + press(t)) + r()) % 1, bx = r() * 1080 + Math.sin(t * 3 + i) * 10, by = 1500 - ph * 760, rr = 6 + r() * 14 + ph * 8;   // пузыри растут
      ell(bx, by, rr, rr, { wash: '#ffffff', washA: 0.25, w: 2, col: '#fffaf0', a: 0.85 }); ell(bx - rr * 0.3, by - rr * 0.3, rr * 0.3, rr * 0.3, { wash: '#ffffff', washA: 0.95, line: false }); }
  }
  function gauge(t) {                                                     // латунный манометр на штыре в осадке — стрелка ползёт в красное
    push(470, 1290, 0.85); pencil([[0, 90], [0, 300]], { w: 14, col: '#6a5a3a', pass2: false }); ell(0, 300, 40, 10, { wash: '#000000', washA: 0.25, line: false }); ell(0, 0, 90, 90, { wash: '#c8a050', washA: 1, w: 4, col: '#3a2a08', key: 38751 }); ell(0, 0, 74, 74, { wash: '#fff8e8', washA: 1, w: 2, col: '#5a4a20' });   // манометр
    for (let i = 0; i <= 10; i++) { const a = -3.4 + i * 0.37; pencil([[Math.cos(a) * 60, Math.sin(a) * 60], [Math.cos(a) * 70, Math.sin(a) * 70]], { w: i > 7 ? 4 : 2.4, col: i > 7 ? '#c82a1a' : '#3a2a08', pass2: false }); }
    const pa = -3.4 + 3.7 * press(t) + (press(t) > 0.85 ? Math.sin(t * 50) * 0.06 : 0); pencil([[0, 0], [Math.cos(pa) * 58, Math.sin(pa) * 58]], { w: 5, col: '#2a1a08', pass2: false }); ell(0, 0, 9, 9, { wash: '#2a1a08', washA: 1, line: false });
    txt('АТМ', 0, 40, 20, { font: 'Osw', col: '#5a4a20', align: 'center' }); hudBox('манометр', -90, -90, 90, 90); pop();
  }
  function devil(t) {                                                     // «вино дьявола»: пена складывается в рогатую морду под горлышком
    const k = sm(clamp((t - EV.ye_devil + 0.1) / 0.5)); if (k <= 0) return;
    push(710, 1070, 0.55 + 0.2 * k); ctx.globalAlpha *= k;
    for (let i = 0; i < 44; i++) { const r = rng(38850 + i), an = r() * 6.28, rr = 150 + r() * 40; ell(Math.cos(an) * rr, Math.sin(an) * rr * 0.8, 26 + r() * 20, 26 + r() * 20, { wash: '#fffbf0', washA: 0.9, w: 1.6, col: '#e8d8c0' }); }
    ell(0, 0, 160, 128, { wash: '#fffbf0', washA: 0.95, line: false });
    for (const sd of [-1, 1]) { blob([[sd * 80, -100], [sd * 150, -230], [sd * 170, -300], [sd * 120, -220], [sd * 40, -110]], { wash: '#c82a1a', washA: 1, w: 3, col: '#4a0a04' });   // рожки
      blob([[sd * 30, -30], [sd * 90, -60], [sd * 100, -20], [sd * 50, 0]], { wash: '#2a0a04', washA: 1, w: 2, col: '#000000' }); ell(sd * 66, -30, 8, 8, { wash: '#ffd040', washA: 1, line: false }); }   // злые глаза
    pencil(spline([[-80, 50], [-40, 80], [0, 60], [40, 80], [80, 50]], false, 8), { w: 6, col: '#2a0a04', pass2: false }); poly([[-40, 72], [-30, 96], [-20, 74]], { wash: '#ffffff', washA: 1, w: 1.4, col: '#2a0a04' }); poly([[20, 74], [30, 96], [40, 72]], { wash: '#ffffff', washA: 1, w: 1.4, col: '#2a0a04' });
    pop();
  }
  WORLD.yeast = (t, u, cat) => {
    lay(20, () => { outside(t); });
    lay(4, () => { bottleGlass(t); });
    lay(1, () => { lightPool(700, 1560, 520, 110, springK(t) > 0.5 ? 'rgba(255,232,170,1)' : 'rgba(200,220,255,1)', 0.36); gauge(t); lees(t); cat(); castShadow(760, 1580, 140, 70, 0.5, 0.25);
      rays(260, 400, 1.1, 0.4, 1400, springK(t) > 0.5 ? 'rgba(255,236,170,1)' : 'rgba(210,228,255,1)', 0.12, 6, t); motes(22, [0, 700, 1080, 1500], '#fff8e8', t, 38870, { sp: -10, sz: 3, a: 0.5, wob: 12 }); devil(t); });
    lay(0.7, () => { for (let i = 0; i < 7; i++) { const r = rng(38880 + i), ph = (t * 0.25 + r()) % 1, rr = 40 + r() * 50; ell(r() * 1080, 2000 - ph * 1500, rr, rr, { wash: '#ffffff', washA: 0.12, w: 3, col: '#ffffff', a: 0.4 }); }   // крупные пузыри у «камеры»
      moodDark(600, 1000, 600, 1500, '#04100a', 0.3); });
  };
  DIR.yeast = {
    outfit: 'minerA', light: { side: -1, rim: '#d8ffe0' }, grade: ['#d0f0d8', 0.05],
    act: () => [[S0.yeast, 'talk'], [EV.ye_sleep, 'smug'], [EV.ye_wake, 'surprised'], [EV.ye_boom, 'shock'], [EV.ye_devil, 'scared']],
    pose: (t, u, b) => { const shh = t > EV.ye_sleep - 0.15 && t < EV.ye_spring - 0.05, duck = t > EV.ye_boom - 0.05 && t < EV.ye_devil - 0.1, pt = t > EV.ye_devil - 0.1, walk = t < EV.ye_sleep - 0.2 ? t * 9 : undefined;
      const x = lerp(860, 700, clamp((t - S0.yeast) / (EV.ye_sleep - S0.yeast - 0.2))), jolt = duck ? Math.max(0, Math.sin((t - EV.ye_boom) * 14)) * 30 * Math.exp(-(t - EV.ye_boom) * 3) : 0;
      return Object.assign(b, { x, y: 1580 + jolt * 0.3, s: 0.66, flip: true, walk, look: shh ? [-0.9, 0.3] : duck ? [-0.2, -0.8] : pt ? [-0.4, -0.9] : [-0.5, -0.1],
        hand: shh ? [60, -330] : duck ? [60, -395] : pt ? [110, -390] : [140, -260], handF: duck ? [-70, -395] : [-120, -205], squint: duck, tailUp: t > EV.ye_wake, rot: duck ? Math.sin(t * 40) * 0.03 : 0 }); },
    hud: t => { infoPlate(t, EV.ye_boom - 0.05, EV.ye_devil - 0.05, { kind: 'num', title: 'ДАВЛЕНИЕ В БУТЫЛКЕ', big: '≈ 6 атм', sub: 'втрое больше, чем в шине машины', y: 540 }); },
    cam: () => [[S0.yeast, 640, 1200, 0.3], [EV.ye_wake, 620, 1150, 0.29], [EV.ye_boom, 600, 1080, 0.27], [S1.yeast, 600, 1040, 0.27]]
  };
  TRANS_IN.yeast = { a: 0.15, b: 0.55, runA: 1, fx(k, t, A, B) {          // морозные кристаллы прорастают от краёв, затягивают кадр и тают в новую сцену
    drawBuf(k < 0.5 ? A : B, 1, 540, 960); const c = Math.sin(k * Math.PI);
    scr(() => { ctx.fillStyle = `rgba(225,240,255,${0.3 * c})`; ctx.fillRect(0, 0, 1080, 1920);
      for (let i = 0; i < 26; i++) { const r = rng(38890 + i), sx = [0, 1080][i % 2] + (r() - 0.5) * 200, sy = r() * 1920, an = (i % 2 ? Math.PI : 0) + (r() - 0.5) * 1.6, L = c * (220 + r() * 380);
        const ex = sx + Math.cos(an) * L, ey = sy + Math.sin(an) * L; pencil([[sx, sy], [ex, ey]], { w: 5, col: '#ffffff', a: 0.9 * c, pass2: false });
        for (let j = 1; j < 5; j++) { const px = lerp(sx, ex, j / 5), py = lerp(sy, ey, j / 5), bl = L * 0.22 * (1 - j / 6); for (const sg of [-1, 1]) pencil([[px, py], [px + Math.cos(an + sg * 0.9) * bl, py + Math.sin(an + sg * 0.9) * bl]], { w: 3, col: '#ffffff', a: 0.85 * c, pass2: false }); } } });
  } };
})();
