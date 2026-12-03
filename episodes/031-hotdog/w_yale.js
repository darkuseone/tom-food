/* 031 — `yale` ★ разгадка: «А имя — студенческая шутка: в Йеле фургоны с сосисками звали „собачьими“.»
   Ночной кампус Йеля 1890-х: готические корпуса с окнами, вязы, газовый фонарь, луна. К воротам подъезжает конный фургон-закусочная (lunch wagon)
   с горящим окошком, у окна — продавец с сосисками. Студенты в свитерах с «Y», вымпелы, один читает студенческий журнал. Том — студент (sweatB).
   По словам: «имя» — луч фонаря ловит Тома; «студенческая» — студенты машут вымпелами; «шутка» — студент изображает собаку «ГАВ!», хохот;
   «Йеле» — над воротами табличка YALE; «фургоны» — фургон въезжает, лошадь фыркает; «сосисками» — продавец протягивает связку; «собачьими» —
   студент мелом пишет на фургоне DOG WAGON, рисует морду собаки, все «лают». Главный свет — окно фургона (тёплое), второй — луна (холодная).
   Переход В сцену: огромный синий вымпел пролетает по диагонали, его хвост сметает прошлую сцену. */
(() => {
  EV.yl_name = wtw('s6', 'имя');
  EV.yl_stud = wtw('s6', 'студенческая');
  EV.yl_joke = wtw('s6', 'шутка:');
  EV.yl_yale = wtw('s6', 'Йеле');
  EV.yl_wagon = wtw('s6', 'фургоны');
  EV.yl_saus = wtw('s6', 'сосисками');
  EV.yl_dog = wtw('s6', '«собачьими».');
  SHAKES.push([EV.yl_dog + 0.05, 0.15, 5]);
  KEYW.push('шутка:', '«собачьими».');
  const wx = t => t < EV.yl_wagon ? 1500 : 1500 - sm(clamp((t - EV.yl_wagon) / 1.0)) * 800;

  function campus(t) {                                                    // дальний план: ночное небо, луна, готические корпуса с башней, вязы
    vgrad(-700, 900, ['#0a1028', '#1a2448', '#2a3458']); const r = rng(31801); for (let i = 0; i < 50; i++) ell(-500 + r() * 2100, -680 + r() * 500, 2, 2, { wash: '#ffffff', washA: 0.4 + r() * 0.5, line: false });
    ell(200, -480, 60, 60, { wash: '#f4f0dc', washA: 1, w: 1.4 }); glow(200, -480, 160, 'rgba(210,225,255,1)', 0.3);
    push(560, 640, 1); const tw = rect(-90, -1000, 180, 1000, { wash: '#4a4a5a', washA: 1, w: 3, col: '#1a1a2a', key: 31802 }); shadeG(tw.path, -90, 0, 90, 0, '#1a1a2a', 0.4); for (let i = 0; i < 5; i++) poly([[-90 + i * 45, -1000], [-68 + i * 45, -1060], [-45 + i * 45, -1000]], { wash: '#3a3a4a', washA: 1, w: 1.6 }); for (let i = 0; i < 4; i++) { blob([[-30, -880 + i * 200], [-30, -800 + i * 200], [30, -800 + i * 200], [30, -880 + i * 200], [0, -910 + i * 200]], { wash: '#ffd890', washA: i % 2 ? 0.9 : 0.4, w: 1.6 }); } ell(0, -720, 50, 50, { wash: '#e8e0c8', washA: 1, w: 2 }); pencil([[0, -720], [0, -756]], { w: 4, col: '#2a2a2a', pass2: false }); pop();
    for (const [x, w] of [[-260, 520], [1200, 560]]) { push(x, 680, 1); const b = rect(-w / 2, -560, w, 560, { wash: '#5a5468', washA: 1, w: 3, col: '#1a1a2a', key: 31803 + x }); shadeG(b.path, 0, 0, 0, -560, '#1a1a2a', 0.35); for (let i = 0; i < 8; i++) poly([[-w / 2 + i * w / 8, -560], [-w / 2 + i * w / 8 + w / 16, -620], [-w / 2 + (i + 1) * w / 8, -560]], { wash: '#4a4458', washA: 1, w: 1.4 }); for (let r2 = 0; r2 < 3; r2++) for (let c = 0; c < 4; c++) blob([[-w / 2 + 40 + c * w / 4.4, -460 + r2 * 150], [-w / 2 + 40 + c * w / 4.4, -360 + r2 * 150], [-w / 2 + 100 + c * w / 4.4, -360 + r2 * 150], [-w / 2 + 100 + c * w / 4.4, -460 + r2 * 150], [-w / 2 + 70 + c * w / 4.4, -490 + r2 * 150]], { wash: '#ffd890', washA: (r2 + c + (x > 0 ? 1 : 0)) % 3 ? 0.85 : 0.2, w: 1.4 }); pop(); }
    for (const x of [-120, 980]) { push(x, 760, 1); pencil([[0, 0], [0, -300]], { w: 26, col: '#2a1e14', pass2: false }); for (let i = 0; i < 7; i++) blob(ellPts(Math.cos(i) * 120, -360 + Math.sin(i * 2) * 60, 110, 80, 0, 0, 10), { wash: '#1a2a1e', washA: 0.95, line: false }); pop(); }
  }
  function gate(t) {                                                      // средний план: ворота с табличкой YALE, газовый фонарь, студенты с вымпелами
    push(420, 1120, 1); for (const s of [-1, 1]) { rect(s * 260 - 40, -560, 80, 560, { wash: '#6a6070', washA: 1, w: 2.4, col: '#2a2a3a' }); ell(s * 260, -580, 50, 24, { wash: '#7a7080', washA: 1, w: 2 }); } for (let i = 0; i < 9; i++) pencil([[-200 + i * 50, 0], [-200 + i * 50, -380]], { w: 4, col: '#2a2a2a', pass2: false }); pencil(spline([[-220, -380], [0, -460], [220, -380]], false, 10), { w: 6, col: '#2a2a2a', pass2: false });
      if (t > EV.yl_yale) { const k = popK(t, EV.yl_yale, 0.35); push(0, -300, k); rect(-140, -46, 280, 92, { wash: '#0f3a7a', washA: 1, w: 3, col: '#f4ecd8' }); txt('YALE', 0, 24, 66, { font: 'Osw', col: '#f4ecd8' }); hudBox('табличка YALE', -140, -46, 140, 46); pop(); } pop();
    push(-60, 1120, 1); pencil([[0, 0], [0, -620]], { w: 12, col: '#2a2a2a', pass2: false }); poly([[-40, -620], [40, -620], [30, -700], [-30, -700]], { wash: '#ffe8a0', washA: 1, w: 3, col: '#2a2a2a' }); glow(0, -660, 200, 'rgba(255,220,140,1)', 0.35); pop();
    const laugh = t > EV.yl_joke; for (let i = 0; i < 3; i++) { const x = 120 + i * 140; human(x, 1180, 0.9, t, { body: i === 1 ? '#0f3a7a' : '#f4ecd8', legs: '#3a3a3a', hair: ['#c8a060', '#2a1a0a', '#6a3a1a'][i], face: laugh ? 'laugh' : 'smile', armL: 'hold', armR: t > EV.yl_stud ? 'up' : 'hold', seed: 31810 + i }); if (i !== 1) txt('Y', x, 1180 - 260 * 0.9, 34, { font: 'Osw', col: '#0f3a7a' }); if (t > EV.yl_stud) yalePennant(x + 20, 1180 - 420, 0.5, t, { ph: i, rot: -0.3, key: 31815 + i }); }
    if (t > EV.yl_joke && t < EV.yl_yale - 0.05) { const k = popK(t, EV.yl_joke, 0.3); push(430, 800, k, -0.05); blob([[-100, -40], [100, -40], [110, 30], [10, 34], [-20, 70], [-20, 34], [-100, 30]], { wash: '#f8f4ec', washA: 1, w: 2.4 }); txt('ГАВ!', 0, 14, 40, { font: 'Osw', col: '#a8201a' }); hudBox('реплика ГАВ', -110, -40, 110, 70); pop(); }
  }
  function wagon(t) {                                                     // фургон-закусочная с лошадью; продавец; мел DOG WAGON + морда собаки
    const x = wx(t); push(x - 560, 1260, 0.8); const bob = Math.sin(t * 6) * 6; const h = blob([[-160, -260 + bob], [-60, -300 + bob], [60, -260 + bob], [120, -280 + bob], [170, -330 + bob], [190, -300 + bob], [140, -230 + bob], [100, -180], [-140, -170]], { wash: '#6a4428', washA: 1, w: 3, col: '#2a1408', key: 31820 }); shadeG(h.path, 0, -170, 0, -300, '#2a1408', 0.4); for (const lx of [-120, -80, 60, 100]) pencil([[lx, -180], [lx + (t > EV.yl_wagon && t < EV.yl_wagon + 1 ? Math.sin(t * 14 + lx) * 14 : 0), 0]], { w: 12, col: '#5a3418', pass2: false }); pencil(spline([[-150, -250 + bob], [-200, -200], [-190, -120]], false, 6), { w: 8, col: '#2a1408', pass2: false }); pop();
    dogWagon(x, 1250, 0.85, t, { sign: t > EV.yl_dog ? '' : 'LUNCH', key: 31821 });
    human(x - 90, 1060, 0.7, t, { body: '#f4f0e4', legs: '#3a3a3a', hair: '#3a2a1a', face: t > EV.yl_saus ? 'grin' : 'smile', armL: 'hold', armR: t > EV.yl_saus ? 'point' : 'hold', seed: 31822, beard: 1, hat: 'cap', hatCol: '#f4f0e4' }); if (t > EV.yl_saus) sausageLink(x - 200, 920, 0.5, t, { n: 4, key: 31823 });
    if (t > EV.yl_dog) { const q = clamp((t - EV.yl_dog) / 0.9); push(x - 60, 1250 - 160 * 0.85, 0.72); rect(-240, -60, 480, 100, { wash: '#e8dcc0', washA: 1, line: false }); const L = 'DOG WAGON'.slice(0, Math.ceil(q * 9)); txt(L, -20, 20, 58, { font: 'Osw', col: '#f8f8f8' }); txt(L, -22, 18, 58, { font: 'Osw', col: '#3a3a3a', a: 0.4 });
      if (q > 0.6) { push(230, -10, 0.8); ell(0, 0, 40, 34, { wash: '#000000', washA: 0, w: 4, col: '#f8f8f8' }); blob([[-34, -20], [-50, 20], [-30, 10]], { wash: '#000000', washA: 0, w: 4, col: '#f8f8f8' }); blob([[34, -20], [50, 20], [30, 10]], { wash: '#000000', washA: 0, w: 4, col: '#f8f8f8' }); ell(0, 8, 8, 6, { wash: '#f8f8f8', washA: 1, line: false }); pop(); } hudBox('мел DOG WAGON', -240, -60, 280, 40); pop(); }
  }
  function lawn(t) {                                                      // газон и дорожка у Тома: книги, журнал THE YALE RECORD, мел, кепка
    const g = rect(-300, 1440, 1700, 600, { wash: '#2a3a2a', washA: 1, w: 3, col: '#0a140a', key: 31830 }); shadeG(g.path, 0, 1440, 0, 1800, '#0a140a', 0.4); rect(-300, 1440, 1700, 40, { wash: '#7a7468', washA: 1, w: 2 }); const r = rng(31831); for (let i = 0; i < 50; i++) pencil([[-280 + r() * 1660, 1500 + r() * 300], [-276 + r() * 1660, 1486 + r() * 300]], { w: 2, col: '#4a6a3a', a: 0.6, pass2: false });
    push(150, 1480, 1); for (let i = 0; i < 3; i++) rect(-90 + i * 6, -30 - i * 30, 180, 30, { wash: ['#6a1a1a', '#1a3a6a', '#3a5a2a'][i], washA: 1, w: 2 }); pop();
    push(1000, 1500, 1, 0.1); rect(-90, -110, 180, 130, { wash: '#f4ecd8', washA: 1, w: 2 }); txt('THE YALE', 0, -70, 22, { font: 'Osw', col: '#0f3a7a' }); txt('RECORD', 0, -40, 26, { font: 'Osw', col: '#0f3a7a' }); for (let i = 0; i < 3; i++) pencil([[-70, -10 + i * 10], [70, -10 + i * 10]], { w: 1.4, col: '#8a8a8a', pass2: false }); pop();
  }
  WORLD.yale = (t, u, cat) => {
    lay(18, () => { campus(t); haze('#2a3458', 0.06); });
    lay(3.4, () => { gate(t); });
    lay(2.2, () => { wagon(t); lightPool(wx(t) - 120, 1260, 360, 60, 'rgba(255,210,130,1)', 0.3); });
    lay(1, () => { lightPool(560, 1460, 700, 130, 'rgba(255,215,150,1)', 0.26); lawn(t); cat(); castShadow(760, 1450, 260, 140, 0.5, 0.26); });
    lay(0.65, () => { push(-170, 1960, 1.5); for (let i = 0; i < 8; i++) blob(ellPts(i * 30 - 100, -160 - (i % 3) * 40, 80, 60, 0, 0, 10), { wash: '#1a2a1a', washA: 1, w: 2, col: '#0a140a' }); pop(); push(1260, 1940, 1.5); yalePennant(0, -380, 1, t, { rot: -0.2, key: 31840 }); pop();
      motes(18, [0, 300, 1100, 1300], '#ffe8b0', t, 31841, { sp: 2, sz: 3, a: 0.35, wob: 4 }); moodDark(560, 1000, 540, 1500, '#04060e', 0.45); });
  };
  DIR.yale = {
    outfit: 'yaleA', light: { side: -1, rim: '#ffd8a0' }, grade: ['#8090c0', 0.06],
    act: () => [[S0.yale, 'smug'], [EV.yl_stud, 'grin'], [EV.yl_joke, 'laugh'], [EV.yl_wagon, 'awe'], [EV.yl_dog, 'laugh'], [EV.yl_dog + 0.6, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: 790, y: 1620, s: 1.15, flip: true, look: t > EV.yl_wagon && t < EV.yl_dog + 0.5 ? [0.6, -0.4] : [-0.4, 0.2], hand: t > EV.yl_stud && t < EV.yl_wagon ? [200, -400] : [170, -260], handF: t > EV.yl_dog ? [-200, -330] : [-90, -230], prop: 'pennantP', propAng: 0 }),
    cam: () => [[S0.yale, 560, 1060, 0.22], [EV.yl_joke, 520, 1040, 0.24], [EV.yl_wagon, 640, 1080, 0.23], [EV.yl_dog, 700, 1060, 0.26], [S1.yale, 660, 1120, 0.28]],
    hud: t => infoPlate(t, EV.yl_dog - 0.05, S1.yale - 0.1, { kind: 'num', title: '★ ОТКУДА ИМЯ', big: 'DOG WAGON', sub: 'студенты Йеля, 1890-е', y: 700 })
  };
  // переход: огромный синий вымпел пролетает по диагонали слева-снизу вправо-вверх; его треугольный хвост сметает прошлую сцену
  TRANS_IN.yale = { a: 0.3, b: 0.45, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), L = -1600 + e * 3600; drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.translate(540, 960); ctx.rotate(-0.6); ctx.beginPath(); ctx.moveTo(-2000, -1600); ctx.lineTo(L, -1600); for (let i = 0; i <= 16; i++) ctx.lineTo(L + 300 + Math.sin(i * 0.8 + t * 8) * 40 - Math.abs(i - 8) * 60, -1600 + i * 200); ctx.lineTo(-2000, 1600); ctx.closePath(); ctx.restore();
      ctx.save(); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.save(); ctx.translate(540, 960); ctx.rotate(-0.6); ctx.fillStyle = '#0f3a7a'; ctx.beginPath(); ctx.moveTo(L - 60, -1600); for (let i = 0; i <= 16; i++) ctx.lineTo(L + 300 + Math.sin(i * 0.8 + t * 8) * 40 - Math.abs(i - 8) * 60, -1600 + i * 200); ctx.lineTo(L - 60, 1600); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#f4ecd8'; ctx.font = 'bold 200px Oswald, sans-serif'; ctx.fillText('Y', L - 20, 70); ctx.restore(); });
  } };
})();
