/* 031 — `myth`: «Легенда: карикатурист Дорган нарисовал таксу в булке, а подписал — „хот-дог“!»
   Сепия-легенда: бейсбольный стадион начала XX в. (трибуны, флажки, табло, игроки на поле), разносчик с ящиком сосисок кричит. На трибуне —
   карикатурист Тэд Дорган за мольбертом; Том — газетчик (newsA) с блокнотом. Над трибуной растёт карикатура: такса в булке, рисуется линия
   за линией, подпись «HOT DOG!». По словам: «Легенда» — лента ЛЕГЕНДА; «карикатурист» — Дорган берёт карандаш; «Дорган» — табличка с именем;
   «таксу» — такса прорисовывается; «булке» — булка вокруг; «подписал» — буквы пишутся; «хот-дог» — толпа вскакивает, мяч летит.
   Главный свет — низкое послеполуденное солнце (тёплая сепия), второй — блики на трибунах. Переход В сцену: бейсбольный мяч летит в камеру,
   растёт — внутри мяча уже новая сцена, швы мяча разъезжаются. */
(() => {
  EV.my_leg = wtw('s3', 'Легенда:');
  EV.my_art = wtw('s3', 'карикатурист');
  EV.my_dorg = wtw('s3', 'Дорган');
  EV.my_dog = wtw('s3', 'таксу');
  EV.my_bun = wtw('s3', 'булке,');
  EV.my_sign = wtw('s3', 'подписал');
  EV.my_hd = wtw('s3', '«хот-дог»!');
  SHAKES.push([EV.my_hd + 0.05, 0.15, 5]);
  KEYW.push('таксу', '«хот-дог»!');
  const dq = t => t > EV.my_dog ? clamp((t - EV.my_dog) / 0.7) : 0;

  function stadium(t) {                                                   // дальний план: небо в сепии, табло, флаги, трибуны амфитеатром, поле с игроками
    vgrad(-700, 900, ['#c8a878', '#e8d0a0', '#f4e4c0']); for (let i = 0; i < 3; i++) { const x = ((i * 700 + t * 8) % 2400) - 600; blob([[x, -520], [x + 200, -560], [x + 400, -530], [x + 460, -500], [x + 80, -490]], { wash: '#f8ecd0', washA: 0.8, line: false }); }
    push(980, -260, 1); rect(-200, -160, 400, 240, { wash: '#3a3a2a', washA: 1, w: 3, col: '#1a1a0a' }); txt('GIANTS  3', 0, -80, 44, { font: 'Osw', col: '#f4e6c8' }); txt('VISITORS  2', 0, -10, 40, { font: 'Osw', col: '#f4e6c8' }); for (let i = 0; i < 9; i++) rect(-180 + i * 40, 30, 30, 30, { wash: '#f4e6c8', washA: i < 6 ? 0.9 : 0.2, line: false }); pencil([[-120, 80], [-120, 400]], { w: 12, col: '#3a3a2a', pass2: false }); pencil([[120, 80], [120, 400]], { w: 12, col: '#3a3a2a', pass2: false }); pop();
    for (let i = 0; i < 6; i++) { const x = -300 + i * 300; pencil([[x, -60], [x, -300]], { w: 4, col: '#5a4a30', pass2: false }); poly([[x, -300], [x + 90, -270 + Math.sin(t * 5 + i) * 10], [x, -240]], { wash: i % 2 ? '#a8402a' : '#2a4a7a', washA: 0.8, w: 1.4 }); }
    for (let row = 0; row < 7; row++) { const y = -60 + row * 70; const st = rect(-600, y, 2400, 70, { wash: row % 2 ? '#8a6a48' : '#9a7a54', washA: 1, w: 1.6, col: '#4a3418', key: 31501 + row }); const r = rng(31510 + row); for (let i = 0; i < 40; i++) { const x = -560 + i * 60 + r() * 20, jump = t > EV.my_hd && r() > 0.4 ? Math.abs(Math.sin((t - EV.my_hd) * 8 + i)) * 20 : 0; ell(x, y + 20 - jump, 12, 14, { wash: ['#e8c8a0', '#c89870', '#a87850'][i % 3], washA: 1, w: 1 }); rect(x - 14, y + 32 - jump, 28, 30, { wash: ['#3a3a4a', '#6a3a2a', '#4a5a3a', '#e8e0d0'][(i + row) % 4], washA: 1, w: 1 }); if (i % 4 === 0) rect(x - 14, y + 2 - jump, 28, 8, { wash: '#2a2a2a', washA: 1, line: false }); } }
    const fld = rect(-600, 430, 2400, 300, { wash: '#8aa060', washA: 1, w: 2, key: 31520 }); shadeG(fld.path, 0, 430, 0, 730, '#5a7040', 0.4); poly([[300, 560], [560, 470], [820, 560], [560, 650]], { wash: '#c8a878', washA: 1, w: 2 }); for (const [x, y] of [[560, 470], [820, 560], [560, 650], [300, 560]]) rect(x - 10, y - 10, 20, 20, { wash: '#f8f4ec', washA: 1, w: 1 });
    human(560, 620, 0.5, t, { body: '#f4ecd8', legs: '#f4ecd8', hair: '#2a1a0a', face: 'calm', armL: 'hold', armR: 'swing', prop: 'stick', seed: 31521, hat: 'cap', hatCol: '#2a2a4a' }); human(820, 580, 0.45, t, { body: '#8a8a8a', legs: '#8a8a8a', hair: '#3a2a1a', face: 'calm', armL: 'up', armR: 'down', seed: 31522, hat: 'cap', hatCol: '#5a2a1a' });
  }
  function stands(t) {                                                    // средний план: перила трибуны, разносчик с ящиком, болельщики в котелках, Дорган за мольбертом
    rect(-600, 980, 2400, 40, { wash: '#6a4a24', washA: 1, w: 2 }); for (let i = 0; i < 22; i++) pencil([[-560 + i * 100, 1020], [-560 + i * 100, 1150]], { w: 6, col: '#5a3a1a', pass2: false });
    const shout = Math.floor(t * 2) % 2; human(-80, 1180, 0.95, t, { body: '#f4ecd8', legs: '#3a3a3a', hair: '#3a2a1a', face: shout ? 'grin' : 'smile', armL: 'hold', armR: shout ? 'up' : 'hold', seed: 31530, hat: 'cap', hatCol: '#f4ecd8' }); push(-80, 1000, 0.95); rect(-90, -20, 180, 70, { wash: '#a8743a', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) sausage(-60 + i * 40, -16, 0.3, t, { rot: 1.4, len: 140, key: 31531 + i }); pop();
    if (shout && t < EV.my_dorg - 0.1) { push(340, 840, 1); blob([[-120, -40], [120, -40], [130, 30], [-10, 34], [-40, 70], [-40, 34], [-120, 30]], { wash: '#f8f4ec', washA: 1, w: 2 }); txt('RED HOTS!', 0, 10, 32, { font: 'Osw', col: '#a8201a' }); hudBox('выкрик разносчика', -130, -40, 130, 70); pop(); }
    for (let i = 0; i < 3; i++) human(1000 + i * 130, 1170, 0.9, t, { body: ['#3a3a4a', '#5a3a2a', '#2a4a3a'][i], legs: '#2a2a2a', hair: '#2a1a0a', face: t > EV.my_hd ? 'laugh' : 'smile', armL: 'hold', armR: t > EV.my_hd ? 'up' : 'hold', seed: 31535 + i, hat: 'merchant', hatCol: '#2a2a2a', beard: i === 1, flip: -1 });
    const art = t > EV.my_art; human(280, 1200, 1, t, { body: '#4a4a5a', legs: '#2a2a3a', hair: '#2a1a0a', face: t > EV.my_hd ? 'grin' : art ? 'smile' : 'calm', armL: 'hold', armR: art ? 'point' : 'hold', seed: 31540, hat: 'merchant', hatCol: '#3a3a3a', flip: -1 });
    push(140, 1180, 1); pencil([[0, 0], [-40, -340]], { w: 6, col: '#6a4a24', pass2: false }); pencil([[0, 0], [60, -340]], { w: 6, col: '#6a4a24', pass2: false }); rect(-90, -420, 200, 160, { wash: '#f8f4ec', washA: 1, w: 2.4, col: '#4a3418' });
      if (dq(t) > 0) { push(10, -340, 0.28); dachshund(0, 0, 1, t, { bun: dq(t) > 0.5 || t > EV.my_bun, key: 31541 }); pop(); } pop();
    if (t > EV.my_dorg) { const k = popK(t, EV.my_dorg, 0.35); push(520, 970, k, 0.04); rect(-130, -36, 260, 72, { wash: '#f4e6c8', washA: 1, w: 3, col: '#2b2622' }); txt('T. A. DORGAN', 0, 14, 34, { font: 'Osw', col: '#2b2622' }); hudBox('табличка DORGAN', -130, -36, 130, 36); pop(); }
  }
  function cartoon(t) {                                                   // большая карикатура над трибуной: такса в булке рисуется линией, подпись HOT DOG!
    if (t < EV.my_dog - 0.1) return; const k = popK(t, EV.my_dog - 0.1, 0.4); push(730, 540, k * 0.62, -0.03);
    const fr = rect(-300, -200, 600, 400, { wash: '#fbf3e0', washA: 1, w: 5, col: '#2b2622', key: 31550 }); shadeG(fr.path, 300, 200, 0, 0, '#c8b490', 0.4); hudBox('карикатура', -300, -200, 300, 200);
    ctx.save(); ctx.clip(fr.path); const q = dq(t); ctx.globalAlpha = q; dachshund(-20, 60, 1.1, t, { bun: t > EV.my_bun, must: t > EV.my_bun + 0.3, key: 31551 }); ctx.globalAlpha = 1;
    if (t > EV.my_sign) { const s = clamp((t - EV.my_sign) / 0.8), L = 'HOT DOG!'.slice(0, Math.ceil(s * 8)); txt(L, 0, -110, 70, { font: 'Osw', col: '#a8201a' }); } ctx.restore(); pop();
  }
  function rail(t) {                                                      // ближний план у Тома: перила, кепка, программка, бутылка, мяч на «хот-дог»
    const c = rect(-300, 1440, 1700, 600, { wash: '#7a5a34', washA: 1, w: 3, col: '#2a1a08', key: 31560 }); shadeG(c.path, 0, 1440, 0, 1800, '#2a1a08', 0.4); for (let i = 0; i < 5; i++) pencil([[-300, 1470 + i * 60], [1400, 1472 + i * 60]], { w: 2, col: '#4a3418', a: 0.6, pass2: false });
    push(160, 1470, 1); rect(-80, -20, 160, 110, { wash: '#f4ecd8', washA: 1, w: 2 }); txt('PROGRAM', 0, 20, 22, { font: 'Osw', col: '#3a3a3a' }); pencil([[-60, 40], [60, 40]], { w: 2, col: '#8a8a8a', pass2: false }); pencil([[-60, 60], [40, 60]], { w: 2, col: '#8a8a8a', pass2: false }); pop();
    push(1000, 1470, 1); ell(0, 0, 70, 16, { wash: '#3a3a4a', washA: 1, w: 2 }); blob([[-60, 0], [-50, -50], [50, -50], [60, 0]], { wash: '#3a3a4a', washA: 1, w: 2 }); pop();
    if (t > EV.my_hd) { const q = clamp((t - EV.my_hd) / 1.2); push(lerp(500, 1100, q), 1000 - Math.sin(q * Math.PI) * 600, 1, q * 9); ell(0, 0, 30, 30, { wash: '#f8f4ec', washA: 1, w: 2 }); pencil(spline([[-20, -20], [-8, 0], [-20, 20]], false, 5), { w: 2, col: '#c8201a', pass2: false }); pop(); }
  }
  WORLD.myth = (t, u, cat) => {
    lay(16, () => { stadium(t); haze('#e8d0a0', 0.08); });
    lay(3.6, () => { stands(t); });
    lay(2.4, () => { cartoon(t); });
    lay(1, () => { lightPool(560, 1460, 720, 130, 'rgba(255,220,160,1)', 0.3); rail(t); cat(); castShadow(760, 1450, 260, 140, 0.7, 0.26); });
    lay(0.65, () => { push(-160, 1920, 1.5); rect(-110, -300, 220, 300, { wash: '#8a6a44', washA: 1, w: 3 }); txt('5¢', 0, -140, 70, { font: 'Osw', col: '#f4ecd8' }); pop(); push(1260, 1960, 1.5); for (let i = 0; i < 5; i++) pencil([[i * 30 - 60, 0], [i * 30 - 50, -300]], { w: 10, col: '#5a3a1a', pass2: false }); pop();
      motes(12, [0, 300, 1100, 1300], '#fff0c8', t, 31570, { sp: 3, sz: 3, a: 0.35, wob: 4 }); moodDark(560, 1000, 560, 1500, '#2a1808', 0.4); });
  };
  DIR.myth = {
    outfit: 'newsA', light: { side: -1, rim: '#ffe0a0' }, grade: ['#c89050', 0.14],
    act: () => [[S0.myth, 'sideeye'], [EV.my_art, 'awe'], [EV.my_dog, 'shock'], [EV.my_bun, 'laugh'], [EV.my_hd, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1620, s: 1.15, flip: true, look: t > EV.my_dog && t < EV.my_hd ? [-0.4, -0.9] : [-0.4, 0.2], hand: t > EV.my_sign ? [200, -380] : [170, -260], handF: [-90, -230], prop: 'pencilP31', propAng: 0 }),
    cam: () => [[S0.myth, 560, 1040, 0.22], [EV.my_dog, 580, 900, 0.25], [EV.my_sign, 600, 920, 0.26], [S1.myth, 620, 1100, 0.27]],
    hud: t => { if (t > EV.my_leg && t < EV.my_dog - 0.15) infoPlate(t, EV.my_leg, EV.my_dog - 0.15, { kind: 'num', title: 'ВЕРСИЯ', big: 'ЛЕГЕНДА', sub: 'о карикатуре Доргана', y: 760 }); }
  };
  // переход: бейсбольный мяч летит в камеру, растёт; внутри круга мяча — новая сцена, красные швы уходят за края
  TRANS_IN.myth = { a: 0.3, b: 0.45, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), R = 30 + e * e * 1500, cx = lerp(820, 540, e), cy = lerp(500, 960, e); drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore(); ctx.save(); ctx.translate(cx, cy); ctx.rotate(e * 4); ctx.strokeStyle = '#c8201a'; ctx.lineWidth = 6 + R * 0.03; ctx.setLineDash([R * 0.08, R * 0.05]);
      ctx.beginPath(); ctx.arc(-R * 0.9, 0, R * 0.62, -1.1, 1.1); ctx.stroke(); ctx.beginPath(); ctx.arc(R * 0.9, 0, R * 0.62, 2.04, 4.24); ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = '#f4ecd8'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.283); ctx.stroke(); ctx.restore(); });
  } };
})();
