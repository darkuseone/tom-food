/* ВЫПУСК 039 — `parliament` ★ (≈ 76 %): «И парламент вызывает директора главной сети: в палочке — до 25 граммов сахара!»
   Зал парламентских слушаний: дуга столов с депутатами и микрофонами, мониторы со шпажкой, фотографы. Свидетель — директор сети (обобщённый персонаж,
   не реальный человек) за столом, рядом на мольберте улика — гигантская шпажка и весы. Том в костюме-тройке держит повестку.
   По словам: «вызывает» — повестку поднимают, депутаты оборачиваются; «директора» — ★ красная звезда-печать хлопает на повестку, вспышки камер;
   «в палочке» — Том указывает на улику; «до 25 граммов» — с шпажки на весы сыплются кубики сахара, табло бежит до 25 г, директор потеет;
   «сахара!» — Том бьёт молотком, зал вздрагивает. Свет: один — потолочные софиты над столом свидетеля (лучи, лужа света, тени).
   Переход В сцену: страница загибается из правого нижнего угла, как лист дела. */
(() => {
  EV.pa_call = wtw('s9', 'вызывает');
  EV.pa_dir = wtw('s9', 'директора');
  EV.pa_stick = wtw('s9', 'палочке');
  EV.pa_25 = wtw('s9', '25');
  EV.pa_sugar = wtw('s9', 'сахара!');
  EV.pa_bang = EV.pa_sugar + 0.25;
  SHAKES.push([EV.pa_dir + 0.05, 0.12, 4], [EV.pa_bang, 0.16, 6]);
  KEYW.push('директора', '25', 'сахара!');

  const cubesK = t => clamp((t - EV.pa_25 + 0.1) / 1.0), gramsAt = t => Math.round(25 * sm(cubesK(t)));
  function hall(t) {                                                      // дальняя стена: деревянные панели, медальон, мониторы со шпажкой
    vgrad(-800, 2300, ['#1a1410', '#3a2a1e', '#4a3626', '#2a1e14']);
    for (let i = 0; i < 16; i++) { const x = -400 + i * 120; rect(x, -200, 116, 1500, { wash: i % 2 ? '#5a4030' : '#523a2a', washA: 1, w: 1.4, col: '#2a1a10', key: 40000 + i }); pencil([[x + 20, 100], [x + 20, 1200]], { w: 1, col: '#7a5a3a', a: 0.4, pass2: false }); }
    push(330, 770, 1); ell(0, 0, 110, 110, { wash: '#c8a040', washA: 1, w: 3, col: '#5a4010', key: 40020 }); ell(0, 0, 84, 84, { wash: '#2a3a6a', washA: 1, w: 2, col: '#5a4010' }); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; ell(Math.cos(a) * 42, Math.sin(a) * 42, 18, 10, { wash: '#e8c860', washA: 1, w: 1.2, col: '#5a4010', rot: a }); } ell(0, 0, 18, 18, { wash: '#e8c860', washA: 1, w: 1.2, col: '#5a4010' }); pop();
    for (const [x, y] of [[620, 760], [900, 760]]) { push(x, y, 1); rect(-110, -70, 220, 140, { wash: '#0a0a12', washA: 1, w: 4, col: '#1a1a1a', key: 40022 + x }); rect(-100, -60, 200, 120, { wash: '#2a1a2a', washA: 1, line: false }); tangSkewer(0, 52, 0.34, t, { kind: 'straw', n: 4, rot: 1.4, key: 40024 + x }); glow(0, 0, 90, 'rgba(255,120,160,1)', 0.12); pop(); }
    rect(-400, 1050, 2000, 30, { wash: '#7a5a3a', washA: 1, w: 1.6, col: '#2a1a10' });
  }
  function benches(t) {                                                   // дуга депутатских столов: люди с микрофонами, оборачиваются на «вызывает», ахают на «25»
    const turn = t > EV.pa_call + 0.1, gasp = t > EV.pa_25 + 0.2, jump = Math.max(0, 1 - Math.abs(t - EV.pa_bang) * 6);
    for (let i = 0; i < 9; i++) { const x = -260 + i * 180, y = 1160 + Math.pow((i - 4) / 4, 2) * 70 - jump * 8;
      human(x, y, 0.82, t, { body: ['#2a2e3a', '#3a2a2a', '#2a3a3a', '#4a4a52'][i % 4], legs: '#1a1a22', hair: ['#1a1a1a', '#5a5a5a', '#2a1a0a'][i % 3], face: gasp ? 'shock' : turn ? (i % 2 ? 'angry' : 'calm') : 'calm', armL: gasp && i % 3 === 0 ? 'up' : 'down', armR: i % 4 === 1 ? 'point' : 'hold', seed: 40040 + i, look: turn ? (x < 540 ? 0.6 : -0.6) : 0 }); }
    const d = blob(Array.from({ length: 13 }, (_, i) => { const x = -400 + i * 180; return [x, 1180 + Math.pow((x - 540) / 900, 2) * 120]; }).concat([[1800, 1600], [-400, 1600]]), { wash: '#6a4a30', washA: 1, w: 2.4, col: '#2a1a10', key: 40060 });
    shadeG(d.path, -400, 1180, -400, 1600, '#2a1a10', 0.5);
    for (let i = 0; i < 9; i++) { const x = -260 + i * 180, y = 1186 + Math.pow((x - 540) / 900, 2) * 120; rect(x - 34, y - 10, 68, 22, { wash: '#f4f0e8', washA: 1, w: 1.2, col: '#5a5040' }); pencil([[x + 40, y], [x + 50, y - 50], [x + 30, y - 70]], { w: 2.4, col: '#2a2a2a', pass2: false }); ell(x + 30, y - 72, 5, 5, { wash: t > EV.pa_call ? '#ff3a2a' : '#5a1a1a', washA: 1, line: false }); }
  }
  function press(t) {                                                     // фотографы по краям: вспышки на ★ и на молотке
    for (const [x, fl] of [[60, -1], [1020, 1]]) { human(x, 1560, 0.95, t, { body: '#2a2a2a', legs: '#1a1a1a', hair: '#1a1a1a', face: 'calm', armL: 'up', armR: 'up', seed: 40070 + x, flip: fl, look: -fl * 0.5 });
      rect(x - 26, 1310, 52, 36, { wash: '#1a1a1a', washA: 1, w: 1.6, col: '#000' }); ell(x - fl * 4, 1328, 12, 12, { wash: '#3a3a4a', washA: 1, w: 1.4, col: '#000' });
      for (const e of [EV.pa_dir + 0.08, EV.pa_dir + 0.3, EV.pa_bang + 0.05, EV.pa_25 + 0.4]) { const f = Math.max(0, 1 - Math.abs(t - e - (x > 500 ? 0.07 : 0)) * 10); if (f > 0) glow(x, 1300, 200 * f, 'rgba(255,255,240,1)', 0.8 * f); } }
  }
  function witness(t) {                                                   // стол свидетеля: директор сети потеет, стакан воды, весы с табло, мольберт с гигантской шпажкой-уликой
    const sweat = t > EV.pa_25, jump = Math.max(0, 1 - Math.abs(t - EV.pa_bang) * 5);
    human(340, 1470 - jump * 12, 1, t, { body: '#2a2e3a', legs: '#1a1a22', hair: '#2a2a2a', face: sweat ? 'shock' : t > EV.pa_call + 0.2 ? 'calm' : 'smile', armL: 'hold', armR: sweat ? 'up' : 'hold', seed: 40080, look: 0.4 });
    if (sweat) for (let i = 0; i < 3; i++) { const ph = ((t - EV.pa_25) * 1.2 + i / 3) % 1; ell(302 + i * 26, 1300 + ph * 60, 4, 7, { wash: '#a8d8ff', washA: 1 - ph, w: 1, col: '#4a7aa0' }); }
    const d = rect(80, 1460, 620, 300, { wash: '#5a3a24', washA: 1, w: 2.4, col: '#1a0a04', key: 40086 }); shadeG(d.path, 80, 1460, 80, 1760, '#1a0a04', 0.5); rect(70, 1446, 640, 22, { wash: '#7a5434', washA: 1, w: 2, col: '#1a0a04' });
    rect(260, 1500, 150, 30, { wash: '#f4f0e8', washA: 1, w: 1.4, col: '#5a5040' }); pencil([[270, 1515], [400, 1515]], { w: 3, col: '#8a8070', pass2: false });   // табличка свидетеля (без надписи)
    pencil([[410, 1446], [426, 1380], [406, 1350]], { w: 3, col: '#1a1a1a', pass2: false }); ell(406, 1348, 7, 7, { wash: '#ff3a2a', washA: 1, line: false });   // микрофон
    rect(250, 1390, 34, 56, { wash: 'rgba(200,230,255,0.45)', washA: 1, w: 1.4, col: '#5a7a90' }); rect(252, 1410, 30, 34, { wash: 'rgba(160,210,255,0.5)', washA: 1, line: false });   // стакан
    push(540, 1446, 1.15); rect(-70, -26, 140, 26, { wash: '#d8dce4', washA: 1, w: 2, col: '#2a2e36', key: 40090 }); rect(-80, -34, 160, 10, { wash: '#b8bcc4', washA: 1, w: 1.4, col: '#2a2e36' });   // весы
    rect(-46, -20, 92, 18, { wash: '#0a1a0a', washA: 1, w: 1, col: '#000' }); txt(gramsAt(t) + ' г', 0, -5, 17, { font: 'Osw', col: '#7aff7a', align: 'center' }); hudBox('pa_scale', -46, -20, 46, -2);
    const n = Math.floor(cubesK(t) * 6.99); for (let i = 0; i < n; i++) { const tc = EV.pa_25 - 0.1 + i / 6.99, fall = clamp((t - tc) / 0.22), x = -48 + (i % 3) * 32, y = -34 - Math.floor(i / 3) * 28; push(x, lerp(-260, y, fall * fall), 1, (1 - fall) * 2); rect(-13, -26, 26, 26, { wash: '#fbfbff', washA: 1, w: 1.6, col: '#7a8a9a' }); pencil([[-8, -20], [6, -20]], { w: 1.4, col: '#ffffff', pass2: false }); pop(); }
    pop();
  }
  function light(t) {
    rays(400, 300, Math.PI / 2 + 0.12, 0.3, 1300, 'rgba(255,240,210,1)', 0.16, 5, t);
    lightPool(400, 1460, 360, 50, 'rgba(255,236,200,1)', 0.35); castShadow(830, 1660, 220, 220, 0.5, 0.28);
    moodDark(500, 1100, 560, 1400, '#06040a', 0.5);
  }
  function front(t) {                                                     // передний план: затылки зрителей, штатив камеры, микрофон-удочка
    ctx.globalAlpha = 0.95; for (let i = 0; i < 6; i++) { const x = -60 + i * 230; ell(x, 1960, 90, 110, { wash: ['#1a1a1a', '#2a1a10', '#3a3a3a'][i % 3], washA: 1, w: 2, col: '#000', key: 40100 + i }); rect(x - 120, 2000, 240, 200, { wash: '#1a1e2a', washA: 1, w: 2, col: '#000' }); }
    pencil([[1100, 300], [860, 520]], { w: 8, col: '#2a2a2a', pass2: false }); ell(850, 530, 30, 50, { wash: '#4a4a4a', washA: 1, w: 2, col: '#1a1a1a', rot: -0.8 });   // микрофон-удочка
    motes(18, [-100, 300, 1200, 1700], 'rgba(255,240,210,1)', t, 40110, { sp: 8, sz: 2.4, a: 0.4, wob: 14 });
    ctx.globalAlpha = 1;
  }

  WORLD.parliament = (t, u, cat) => {
    lay(18, () => hall(t));
    lay(6, () => { benches(t); haze('#3a2a1e', 0.12); });
    lay(3, () => press(t));
    lay(1.6, () => witness(t));
    lay(1, () => { light(t); cat(); });
    lay(0.7, () => front(t));
  };
  DIR.parliament = {
    outfit: 'lawyer', light: { side: -1, rim: '#ffe0b0' }, grade: ['#ffb070', 0.06],
    act: () => [[S0.parliament, 'smug'], [EV.pa_call, 'talk'], [EV.pa_dir, 'proud'], [EV.pa_stick, 'talk'], [EV.pa_25, 'shock'], [EV.pa_bang, 'angry']],
    pose: (t, u, b) => { const up = t < EV.pa_stick - 0.1, pt = t > EV.pa_stick - 0.1 && t < EV.pa_sugar - 0.15, gav = t > EV.pa_sugar - 0.15, sw = gav ? clamp((t - EV.pa_sugar + 0.15) / 0.4) : 0, hit = gav ? (sw < 1 ? Math.sin(sw * Math.PI) : 0) : 0;
      return Object.assign(b, { x: 800, y: 1650, s: 1.15, flip: true, prop: gav ? null : up ? 'summonsP' : 'tangP', propAng: up ? -0.1 : -0.35,
        look: pt ? [-0.6, -0.4] : up ? [-0.4, -0.1] : [-0.3, 0.3], hand: gav ? [120, -330 - hit * 60] : up ? [110, -385] : [116, -380], handF: pt ? [-40, -330] : [-112, -212], point: pt, tilt: gav ? 0.05 * hit : 0 }); },
    afterCat: (t, u, P) => { const hx = P.x - P.hand[0] * P.s, hy = P.y + P.hand[1] * P.s;
      if (t > EV.pa_dir - 0.05 && t < EV.pa_stick - 0.1) { const k = popK(t, EV.pa_dir - 0.05, 0.35), r = 66 * k, x = hx - 4, y = hy - 86;   // ★ звезда-печать на повестке
        poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return [x + Math.cos(a) * rr, y + Math.sin(a) * rr]; }), { wash: '#d8241e', washA: 0.9, w: 2, col: '#7a0a0a' });
        const f = clamp((t - EV.pa_dir) / 0.5); if (f < 1) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; pencil([[x + Math.cos(a) * (40 + f * 60), y + Math.sin(a) * (40 + f * 60)], [x + Math.cos(a) * (60 + f * 90), y + Math.sin(a) * (60 + f * 90)]], { w: 4, col: '#ffd34a', a: 1 - f, pass2: false }); } }
      if (t > EV.pa_sugar - 0.15) { push(hx, hy, 1, -0.5); pencil([[0, 20], [0, -90]], { w: 9, col: '#6a3a18', pass2: false }); rect(-44, -120, 88, 38, { wash: '#7a4420', washA: 1, w: 2, col: '#2a1408' }); pop();   // молоток
        if (t > EV.pa_bang) { const f = clamp((t - EV.pa_bang) / 0.4); for (let i = 0; i < 6; i++) { const a = -Math.PI * (0.1 + i * 0.16); pencil([[hx - 70 + Math.cos(a) * 30 * (1 + f * 2), hy - 20 + Math.sin(a) * 30 * (1 + f * 2)], [hx - 70 + Math.cos(a) * 50 * (1 + f * 2), hy - 20 + Math.sin(a) * 50 * (1 + f * 2)]], { w: 4, col: '#ffffff', a: 1 - f, pass2: false }); } } } },
    hud: t => { infoPlate(t, EV.pa_25 - 0.1, S1.parliament - 0.15, { kind: 'num', title: 'САХАР В ОДНОЙ ПАЛОЧКЕ', big: 'до 25 г', sub: 'две палочки ≈ суточный предел', y: 520 }); },
    cam: () => [[S0.parliament, 590, 1200, 0.26], [EV.pa_dir, 585, 1195, 0.28], [EV.pa_25, 570, 1230, 0.3], [S1.parliament, 575, 1235, 0.31]]
  };
  TRANS_IN.parliament = { a: 0.12, b: 0.6, runA: 1, fx(k, t, A, B) {     // лист дела загибается из правого нижнего угла: под ним — зал, на обороте — бумага с тенью
    drawBuf(A, 1, 540, 960); const C0 = [1080, 1920], d = [-0.62, -0.78], p = sm(k) * 2700;
    const side = P => (P[0] - C0[0]) * d[0] + (P[1] - C0[1]) * d[1] - p, R = [[0, 0], [1080, 0], [1080, 1920], [0, 1920]], cut = [];
    for (let i = 0; i < 4; i++) { const a = R[i], b = R[(i + 1) % 4], sa = side(a), sb = side(b); if (sa <= 0) cut.push(a); if ((sa <= 0) !== (sb <= 0)) { const u2 = sa / (sa - sb); cut.push([a[0] + (b[0] - a[0]) * u2, a[1] + (b[1] - a[1]) * u2]); } }
    if (cut.length < 3) return; const path = new Path2D(); cut.forEach((q, i) => i ? path.lineTo(q[0], q[1]) : path.moveTo(q[0], q[1])); path.closePath(); inPath(path, () => drawBuf(B, 1, 540, 960));
    const refl = cut.map(q => { const s2 = side(q); return [q[0] - 2 * s2 * d[0], q[1] - 2 * s2 * d[1]]; });   // отражённый уголок — оборот листа
    scr(() => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.fillStyle = '#efe4cc'; ctx.beginPath(); refl.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(90,70,50,0.25)'; ctx.lineWidth = 2; for (let i = 1; i < 8; i++) { ctx.beginPath(); const o = i * 40; ctx.moveTo(refl[0][0] + d[0] * o, refl[0][1] + d[1] * o); ctx.lineTo(refl[refl.length - 1][0] + d[0] * o, refl[refl.length - 1][1] + d[1] * o); ctx.stroke(); } ctx.restore(); });
  } };
})();
