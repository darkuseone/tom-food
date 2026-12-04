/* 033 — `today`: s8 «Так изгнанник спас кино: билет делят со студией, а попкорн даёт до восьмидесяти процентов!»
   + t1 «Отправь тому, кто съедает попкорн до фильма. Солёный или сладкий?» (+ кнопка x1 «Пиши блюдо — хрустнем следующее!» в том же кадре).
   Фойе современного мультиплекса: неоновые полосы, светящиеся меню-табло, огромный стеклянный попкорн-аппарат (зёрна лопаются, горка растёт),
   постеры в лайтбоксах, очередь с телефонами, вход в тёмный зал с лучом проектора. На «изгнанник» старая сепиевая табличка «попкорн запрещён» в
   рамке на стене падает; на «спас» Том поднимает ведро, как кубок; на «билет» поверх кадра появляется билет, на «делят» он рвётся пополам: «СТУДИИ»
   улетает, «КИНО» остаётся; на «восьмидесяти» касса звенит, плашка «ДО 80 %». t1: друг в очереди съедает ведро ещё до входа в зал — ведро пустеет,
   крошки; на «Солёный» / «сладкий» плашка с солью и карамелью. Главный свет — сам аппарат (тёплый) + неон (холодный контр). Переход В сцену:
   разрыв билета — кадр A рвётся по зубчатой линии, половинки разъезжаются, открывая фойе. */
(() => {
  EV.td_exile = wtw('s8', 'изгнанник');
  EV.td_save = wtw('s8', 'спас');
  EV.td_ticket = wtw('s8', 'билет');
  EV.td_split = wtw('s8', 'делят');
  EV.td_studio = wtw('s8', 'студией,');
  EV.td_pop = wtw('s8', 'попкорн');
  EV.td_80 = wtw('s8', 'восьмидесяти');
  EV.td_send = wtw('t1', 'Отправь');
  EV.td_eat = wtw('t1', 'съедает');
  EV.td_before = wtw('t1', 'фильма.');
  EV.td_salt = wtw('t1', 'Солёный');
  EV.td_sweet = wtw('t1', 'сладкий?');
  EV.td_crunch = wtw('x1', 'хрустнем');
  SHAKES.push([EV.td_split + 0.15, 0.1, 3], [EV.td_crunch + 0.1, 0.12, 4]);
  KEYW.push('спас', 'делят', 'восьмидесяти', 'Солёный', 'сладкий?');

  function hall(t) {                                                      // дальний план: тёмный потолок с точечными лампами, неоновые полосы, лайтбоксы, вход в зал
    vgrad(-700, 1400, ['#0e0c1a', '#1c1426', '#2a1c24']);
    for (let i = 0; i < 12; i++) { ell(-500 + i * 200, -40, 10, 10, { wash: '#fff0d0', washA: 1, line: false }); glow(-500 + i * 200, -30, 40, 'rgba(255,230,190,1)', 0.25); }
    for (const [y, c] of [[60, '#ff3a6a'], [90, '#3ac8ff']]) { pencil([[-600, y], [1800, y]], { w: 6, col: c, pass2: false }); glow(600, y, 900, c === '#ff3a6a' ? 'rgba(255,60,110,1)' : 'rgba(60,200,255,1)', 0.08); }
    for (let i = 0; i < 4; i++) { const px = -380 + i * 260; push(px, 520, 1); rect(-100, -170, 200, 300, { wash: '#0a0a10', washA: 1, w: 3, col: '#5a5a6a' }); rect(-88, -158, 176, 276, { wash: ['#2a4a8a', '#8a2a3a', '#2a6a4a', '#6a3a8a'][i], washA: 1, line: false });
      human(0, 100, 0.5, t, { body: ['#e8e8e8', '#1a1a1a', '#c84a1a', '#2a2a2a'][i], legs: '#1a1a1a', hair: ['#1a1008', '#e8c070', '#3a2a1a', '#8a2a1a'][i], face: ['grin', 'shock', 'smile', 'angry'][i], armL: 'down', armR: i % 2 ? 'up' : 'point', seed: 33801 + i, long: i % 2 }); glow(0, -20, 140, 'rgba(255,255,255,1)', 0.08); pop(); }
    push(1400, 1200, 1); rect(-200, -640, 400, 640, { wash: '#050508', washA: 1, w: 4, col: '#3a3a4a' }); poly([[-150, -560], [180, -260], [180, -120], [-150, -500]], { wash: 'rgba(200,220,255,0.12)', washA: 1, line: false }); txt('ЗАЛ 3', 0, -680, 40, { font: 'Osw', col: '#3ac8ff' }); pop();
  }
  function exile(t) {                                                     // сепиевая табличка «попкорн запрещён» — падает на «изгнанник»
    const f = t > EV.td_exile ? clamp((t - EV.td_exile) / 0.8) : 0; if (f >= 1) return; push(640, 330 + f * f * 900, 1, f * 1.4);
    rect(-90, -70, 180, 140, { wash: '#c8b088', washA: 1, w: 4, col: '#5a3a10' }); paperBag(0, 40, 0.3, t, { label: '', key: 33810 }); pencil([[-60, -50], [60, 50]], { w: 10, col: '#a81a10', pass2: false }); ell(0, 0, 70, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#a81a10' }); pop();
  }
  function counter(t) {                                                   // главный план: стойка буфета, меню-табло, попкорн-аппарат, касса, напитки
    push(380, 1380, 1);
    for (let i = 0; i < 3; i++) { push(-240 + i * 240, -760, 1); rect(-110, -70, 220, 140, { wash: '#0a0a14', washA: 1, w: 3, col: '#3a3a4a' }); for (let k = 0; k < 4; k++) rect(-90, -50 + k * 30, 120 - (k * 23) % 50, 14, { wash: ['#ffe070', '#ffffff', '#ff8a5a'][i], washA: 0.8, line: false }); popBucket(70, 40, 0.28, t, { key: 33820 + i }); glow(0, 0, 130, 'rgba(255,230,160,1)', 0.12); pop(); }
    const gx = -40; rect(gx - 170, -620, 340, 420, { wash: '#c8282a', washA: 1, w: 4, col: '#4a0a0a', key: 33830 }); rect(gx - 150, -600, 300, 320, { wash: '#fff4d0', washA: 0.8, w: 3, col: '#e8c050' });
    const pile = 0.6 + 0.4 * ((t * 0.1) % 1); popPile(gx, -300 - pile * 20, 1.1, t, 22, 33831); ell(gx, -560, 60, 18, { wash: '#b8b8b8', washA: 1, w: 2 });
    for (let i = 0; i < 10; i++) { const q = (t * 1.8 + i / 10) % 1; popFlake(gx - 100 + ((i * 41) % 200), -560 + q * 220, 0.4, t * 5 + i, 33840 + i); } glow(gx, -440, 220, 'rgba(255,220,150,1)', 0.5);
    rect(-420, -200, 840, 200, { wash: '#1a1a24', washA: 1, w: 4, col: '#05050a', key: 33850 }); pencil([[-420, -196], [420, -196]], { w: 8, col: '#ff3a6a', pass2: false }); glow(0, -196, 420, 'rgba(255,60,110,1)', 0.12);
    for (let i = 0; i < 3; i++) { push(160 + i * 70, -210, 1); rect(-26, -90, 52, 90, { wash: ['#c8282a', '#2a2a2a', '#2a6ac8'][i], washA: 1, w: 2, col: '#0a0a0a' }); rect(-26, -70, 52, 26, { wash: '#ffffff', washA: 0.85, line: false }); pencil([[0, -90], [8, -140]], { w: 5, col: '#e8e8e8', pass2: false }); pop(); }
    const ka = t > EV.td_80 && t < EV.td_80 + 0.6; push(-310, -210, 1); rect(-70, -100, 140, 100, { wash: '#2a2a34', washA: 1, w: 2, col: '#0a0a0a' }); rect(-50, -140 - (ka ? 30 : 0), 100, 44, { wash: '#3ac8ff', washA: 0.85, w: 2, col: '#0a0a0a' }); if (ka) { glow(0, -130, 90, 'rgba(255,230,120,1)', 0.5); for (let i = 0; i < 4; i++) ell(-40 + i * 26, -170 - ((t - EV.td_80) * 300 + i * 20) % 80, 10, 10, { wash: '#e8c040', washA: 1, w: 1.4, col: '#6a5010' }); } pop();
    pop();
  }
  function friend(t) {                                                    // t1: друг в очереди ест ведро ещё до зала — ведро пустеет, крошки, сытое лицо
    const eat = t > EV.td_eat ? clamp((t - EV.td_eat) / 1.6) : 0, chew = eat > 0 && eat < 1 ? Math.abs(Math.sin(t * 14)) : 0, on = t > EV.td_send - 0.3 ? sm(clamp((t - EV.td_send + 0.3) / 0.6)) : 0;
    for (let i = 0; i < 3; i++) human(860 + i * 120, 1300 + (i % 2) * 10, 0.95, t, { body: ['#2a2a3a', '#6a2a4a', '#3a5a3a'][i], legs: '#1a1a1a', hair: ['#1a1008', '#c89a5a', '#5a3a1a'][i], face: 'calm', armL: 'down', armR: 'hold', seed: 33860 + i, long: i === 1 ? 1 : 0, flip: -1 });
    if (on <= 0) return; const fx = 600 - (1 - on) * 400; human(fx, 1440, 1.15, t, { body: '#e8a020', legs: '#2a3a5a', hair: '#2a1a10', face: eat >= 1 ? 'grin' : eat > 0 ? 'shock' : 'smile', armL: 'hold', armR: eat > 0 && eat < 1 ? 'up' : 'hold', seed: 33870 });
    popBucket(fx + 50, 1260, 0.45, t, { fill: 1 - eat, key: 33871 }); if (chew) for (let i = 0; i < 3; i++) popFlake(fx + 20 + i * 14, 1110 - chew * 40 - i * 10, 0.3, t * 9 + i, 33872 + i);
    if (eat > 0) for (let i = 0; i < Math.floor(eat * 8); i++) { const r = rng(33880 + i); popFlake(fx - 60 + r() * 140, 1440 - r() * 10, 0.25, r() * 6, 33885 + i); }
  }
  function front(t) {                                                     // передний план: стойки с лентой-ограждением, мусорка с ведром, неоновая стрелка
    for (const px of [-140, 300]) { push(px, 1960, 1.4); rect(-12, -300, 24, 300, { wash: '#a8a8b0', washA: 1, w: 2, col: '#2a2a2a' }); ell(0, -305, 22, 14, { wash: '#d8d8e0', washA: 1, w: 2 }); ell(0, 0, 60, 18, { wash: '#6a6a70', washA: 1, w: 2 }); pop(); }
    pencil([[-120, 1550], [80, 1580], [280, 1550]], { w: 14, col: '#2a2a6a', pass2: false });
    push(1260, 1960, 1.4); rect(-80, -220, 160, 220, { wash: '#2a2a2a', washA: 1, w: 3, col: '#0a0a0a' }); popBucket(10, -200, 0.35, t, { fill: 0, rot: 0.3, key: 33895 }); pop();
  }
  WORLD.today = (t, u, cat) => {
    lay(12, () => { hall(t); exile(t); haze('#2a1c30', 0.1); });
    lay(3, () => { counter(t); });
    lay(1, () => { rect(-800, 1360, 2700, 700, { wash: '#2a2230', washA: 1, w: 2, col: '#0a0810', key: 33896 }); for (let i = 0; i < 10; i++) pencil([[-700 + i * 280, 1360], [-860 + i * 320, 2060]], { w: 2, col: '#4a3a50', a: 0.4, pass2: false });
      lightPool(380, 1450, 560, 130, 'rgba(255,200,120,1)', 0.35); friend(t); cat(); castShadow(800, 1640, 260, 110, 0.5, 0.26); });
    lay(0.65, () => { front(t); motes(14, [0, 300, 1100, 1300], '#ffe8c0', t, 33897, { sp: 2, sz: 3, a: 0.25, wob: 8 }); moodDark(560, 1000, 560, 1500, '#05040a', 0.35); });
  };
  function ticket(t) {                                                    // экранный билет: появляется на «билет», рвётся на «делят» — «СТУДИИ» улетает, «КИНО» остаётся
    if (t < EV.td_ticket || t > EV.td_pop + 0.4) return; const a = sm(clamp((t - EV.td_ticket) / 0.3)) * (1 - clamp((t - EV.td_pop) / 0.4)), sp = t > EV.td_split ? sm(clamp((t - EV.td_split) / 0.7)) : 0;
    scr(() => { ctx.globalAlpha = a; for (const sd of [-1, 1]) { const off = sd < 0 ? sp * 60 : 0, rot = sd < 0 ? -sp * 0.25 : sp * 0.05;
      push(380 + sd * 75 - off, 1240 - (sd < 0 ? sp * 40 : 0), 1, rot); rect(-75, -70, 150, 140, { wash: '#f4e8c8', washA: 1, w: 3, col: '#8a1a1a' }); rect(-65, -60, 130, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#c8a050' });
      txt(sd < 0 ? 'СТУДИИ' : 'КИНО', 0, 4, 30, { font: 'Osw', col: '#8a1a1a' }); txt('50 %', 0, 46, 26, { font: 'Osw', col: '#3a2a1a' }); pop(); }
      hudBox('билет 50/50', 230, 1140, 530, 1320); ctx.globalAlpha = 1; });
  }
  DIR.today = {
    outfit: 'hoodP', light: { side: -1, rim: '#ff8ab0' }, grade: ['#ffb080', 0.05],
    act: () => [[S0.today, 'proud'], [EV.td_save, 'laugh'], [EV.td_split, 'smug'], [EV.td_80, 'awe'], [EV.td_send, 'sideeye'], [EV.td_eat, 'grin'], [EV.td_salt, 'suspicious'], [EV.td_sweet, 'wink']],
    pose: (t, u, b) => { const raise = t > EV.td_save && t < EV.td_ticket + 0.4 ? sm(clamp((t - EV.td_save) / 0.3)) : 0;
      return Object.assign(b, { x: 780, y: 1640, s: 1.14, flip: true, look: t > EV.td_send && t < EV.td_salt ? [-0.9, 0.1] : [-0.2, 0.1], hand: [120 + raise * 40, -300 - raise * 140], handF: [-90, -230], prop: 'bucketP', tailUp: raise > 0 || t > EV.td_sweet }); },
    cam: () => [[S0.today, 650, 1100, 0.22], [EV.td_ticket, 630, 1080, 0.22], [EV.td_80, 650, 1100, 0.23], [EV.td_send - 0.2, 670, 1120, 0.23], [EV.td_salt, 710, 1140, 0.25], [S1.today, 740, 1150, 0.27]],
    hud: t => { ticket(t); infoPlate(t, EV.td_80 - 0.2, EV.td_send - 0.3, { kind: 'num', title: 'ПОПКОРН В КИНО', big: 'ДО 80 %', sub: 'цены — чистая прибыль', y: 560 });
      infoPlate(t, EV.td_salt - 0.2, S1.today - 0.05, { kind: 'swap', title: 'ТВОЙ ВЫБОР?', a: 'СОЛЁНЫЙ', b: 'СЛАДКИЙ', ia: (s, tt) => INGR_C33.salt(s, tt), ib: (s, tt) => INGR_C33.caramel(s, tt), tb: EV.td_sweet, y: 560 }); }
  };
  // переход: разрыв билета — кадр A рвётся по зубчатой вертикали, половинки уезжают в стороны и чуть поворачиваются, под ними фойе
  TRANS_IN.today = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), off = e * 700, zig = []; for (let i = 0; i <= 24; i++) zig.push([540 + (i % 2 ? 26 : -26), i * 80]);
    drawBuf(B, 1.06 - 0.06 * e, 540, 960);
    scr(() => { for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * off, 0); ctx.translate(540, 960); ctx.rotate(sd * e * 0.12); ctx.translate(-540, -960); ctx.beginPath(); ctx.moveTo(sd < 0 ? -200 : 1280, -200); for (const p of zig) ctx.lineTo(p[0], p[1]); ctx.lineTo(sd < 0 ? -200 : 1280, 2120); ctx.closePath(); ctx.clip();
      drawBuf(A, 1, 540 + sd * off, 960, 1, null, 0, 0, sd * e * 0.12); ctx.restore(); } });
  } };
})();

(() => {                                                                  // кнопка: тот же кадр, Том хрустит — из ведра фонтан хлопьев на «хрустнем»
  WORLD.button = (t, u, cat) => WORLD.today(t, u, cat);
  DIR.button = Object.assign({}, DIR.today, { act: () => [[S0.button, 'grin'], [EV.td_crunch, 'laugh']], hud: null, pose: (t, u, b) => Object.assign(DIR.today.pose(t, u, b), { look: [0.2, 0.1], hand: [150, -340] }),
    afterCat: (t, u, P) => { if (t > EV.td_crunch) { const q = t - EV.td_crunch; for (let i = 0; i < 12; i++) { const r = rng(33900 + i), a = -1.57 + (r() - 0.5) * 2, v = 260 + r() * 300, tt = Math.min(q, 1.6);
      popFlake(P.x - 150 * P.s + Math.cos(a) * v * tt, P.y - 420 * P.s + Math.sin(a) * v * tt + 700 * tt * tt * 0.5, 0.45, t * 4 + i, 33910 + i); } } },
    cam: () => { const L = DIR.today.cam().slice(-1)[0]; return [[S0.button, L[1], L[2], L[3]], [DUR, L[1], L[2] + 30, L[3] + 0.04]]; } });   // продолжение кадра today без склейки; ПОДПИШИСЬ всплывает поверх
})();
