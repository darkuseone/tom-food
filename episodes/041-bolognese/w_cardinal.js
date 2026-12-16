/* 041 — `cardinal`: «А первым кладёт рагу на пасту повар кардинала из Имолы — будущего папы. В рецепте — корица и мука. А помидоров — ни одного!»
   Ночная кухня епископского дворца в Имоле, ≈ 1790: каменные своды, очаг с котлом рагу (главный свет — огонь слева), медные сковороды, связки
   чеснока и трав, герб кардинала (красная шляпа с кистями). Повар Альвизи у очага кладёт рагу на пасту; кардинал в красном за столом пробует —
   на «папы» его красная шапочка белеет (искры). Том — монах-поварёнок: на «корица» сыплет корицу, на «мука» хлопает по мешку (облако),
   на «ни одного» переворачивает пустую корзину POMODORO — оттуда выкатывается только клубок сена.
   Переход В сцену: капля красного сургуча + печать — оттиск расходится кругом с восковым краем. */
(() => {
  EV.cd_lay = wtw('s5', 'кладёт');
  EV.cd_ragu = wtw('s5', 'рагу');
  EV.cd_cook = wtw('s5', 'повар');
  EV.cd_pope = wtw('s5', 'папы.');
  EV.cd_cinn = wtw('s6', 'корица');
  EV.cd_flour = wtw('s6', 'мука.');
  EV.cd_tom = wtw('s6', 'помидоров');
  EV.cd_none = wtw('s6', 'ни');
  SHAKES.push([EV.cd_none + 0.1, 0.18, 6]);
  KEYW.push('папы.', 'ни', 'одного!');

  const fire = t => 0.82 + 0.12 * Math.sin(t * 9) + 0.06 * Math.sin(t * 23 + 1);
  function vault(t) {                                               // своды, камень, ниши, полки с медью, герб кардинала, окно с луной
    vgrad(-600, 1700, ['#1a1012', '#3a2618', '#2a1a10']);
    for (let i = 0; i < 4; i++) { const x = -420 + i * 520, v = new Path2D(); v.moveTo(x - 260, 700); v.quadraticCurveTo(x, -120, x + 260, 700); ctx.save(); ctx.strokeStyle = '#5a4030'; ctx.lineWidth = 26; ctx.stroke(v); ctx.restore(); }   // арки свода
    const wl = rect(-600, 600, 2300, 1100, { wash: '#6a4a34', washA: 1, w: 2, col: '#2a1a10', key: 43500 }); hatch(wl.path, wl.bb, { gap: 13, a: 0.12, col: '#2a1a10', ang: 0.2, key: 43501, w: 1 });
    for (let r = 0; r < 9; r++) for (let c = 0; c < 10; c++) { const rr = rng(43510 + r * 10 + c); rect(-560 + c * 230 + (r % 2) * 115, 620 + r * 110, 220, 100, { wash: rr() < 0.5 ? '#74523a' : '#5e4230', washA: 0.55, w: 1, col: '#2a1a10' }); }   // кладка
    push(470, 735, 0.62); pencil([[0, -40], [0, -10]], { w: 4, col: '#2a1a10', pass2: false }); ell(0, 0, 150, 26, { wash: '#c81e24', washA: 1, w: 2, col: '#4a0a0a', key: 43520 }); const cr = poly([[-70, 0], [-56, -60], [56, -60], [70, 0]], { wash: '#c81e24', washA: 1, w: 2, col: '#4a0a0a' }); shadeG(cr.path, -70, 0, 70, 0, '#6a0a0a', 0.4);   // галеро — красная шляпа кардинала на крючке
    for (const sg of [-1, 1]) for (let k = 0; k < 3; k++) { pencil([[sg * (120 - k * 10), 10], [sg * (130 + k * 14), 70 + k * 46]], { w: 2.4, col: '#8a0a0a', pass2: false }); ell(sg * (130 + k * 14), 80 + k * 46, 9, 13, { wash: '#c81e24', washA: 1, w: 1, col: '#4a0a0a' }); } pop();
    const wn = new Path2D(); wn.moveTo(900, 1000); wn.lineTo(900, 760); wn.arc(980, 760, 80, Math.PI, 0); wn.lineTo(1060, 1000); wn.closePath(); ctx.save(); ctx.fillStyle = '#16203a'; ctx.fill(wn); ctx.clip(wn); ell(1010, 760, 30, 30, { wash: '#f0ead0', washA: 1, line: false }); for (let i = 0; i < 6; i++) { const r = rng(43525 + i); ell(910 + r() * 140, 700 + r() * 280, 1.8, 1.8, { wash: '#ffffff', washA: 0.7, line: false }); } ctx.restore();
    pencil([[980, 680], [980, 1000]], { w: 5, col: '#2a1a10', pass2: false }); pencil([[900, 860], [1060, 860]], { w: 5, col: '#2a1a10', pass2: false });
    rect(-380, 820, 520, 20, { wash: '#4a2a14', washA: 1, w: 2, col: '#1a0a04' }); for (let i = 0; i < 5; i++) { const p = ell(-340 + i * 110, 790, 40, 30, { wash: '#c8743a', washA: 1, w: 2, col: '#4a2008' }); metalG(p.path, -360 + i * 110, 770, 50, '#ffd0a0', '#c8743a', '#5a2a08', 0.6); pencil([[-300 + i * 110, 790], [-270 + i * 110, 780]], { w: 6, col: '#4a2008', pass2: false }); }   // медные сковороды
    for (let i = 0; i < 3; i++) { const x = 130 + i * 80; pencil([[x, 620], [x + 4, 760]], { w: 2, col: '#6a5030', pass2: false }); for (let k = 0; k < 4; k++) ell(x + (k % 2 ? 6 : -6), 690 + k * 22, 13, 15, { wash: i % 2 ? '#efe8d8' : '#6a8a3a', washA: 1, w: 1.2, col: '#3a3020' }); }   // чеснок и травы
  }
  function hearth(t) {                                              // очаг: огонь, котёл рагу на крюке, угли, искры
    const f = fire(t); const hb = rect(-120, 900, 560, 620, { wash: '#2a1a12', washA: 1, w: 3, col: '#0a0604', key: 43530 }); rect(-160, 860, 640, 60, { wash: '#5a4030', washA: 1, w: 3, col: '#1a0a04' });
    for (let i = 0; i < 7; i++) { const r = rng(43535 + i), x = -40 + i * 64 + Math.sin(t * 7 + i) * 6, h = (120 + r() * 120) * f; blob([[x - 30, 1460], [x - 10, 1460 - h * 0.6], [x + Math.sin(t * 11 + i) * 10, 1460 - h], [x + 14, 1460 - h * 0.55], [x + 30, 1460]], { wash: i % 2 ? '#ff9a2a' : '#ffcf4a', washA: 0.9, w: 1, col: '#c84a0a' }); }
    for (let i = 0; i < 9; i++) { const r = rng(43545 + i); ell(-60 + r() * 460, 1480 + r() * 20, 20 + r() * 20, 10, { wash: r() < 0.5 ? '#ff6a1a' : '#8a2a0a', washA: 1, w: 1, col: '#2a0a04' }); }   // угли
    pencil([[160, 900], [160, 1180]], { w: 5, col: '#1a1a1a', pass2: false }); push(160, 1260, 1); const pot = ell(0, 0, 110, 90, { wash: '#2a2a2a', washA: 1, w: 3, col: '#0a0a0a', key: 43550 }); metalG(pot.path, -40, -30, 120, '#7a7a7a', '#2a2a2a', '#0a0a0a', 0.6);
    ell(0, -80, 100, 22, { wash: CBO.sauce, washA: 1, w: 2, col: CBO.sauceD }); for (let i = 0; i < 4; i++) { const bp = (t * 1.2 + i * 0.25) % 1; ell(-50 + i * 32, -82 - bp * 4, 6 + bp * 10, 3 + bp * 4, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: CBO.sauceL, a: 1 - bp }); } pop();
    steamW(160, 1150, 400, t, 3, 43555, 0.3); glow(160, 1380, 360, 'rgba(255,150,60,1)', 0.55 * f);
    for (let i = 0; i < 8; i++) { const r = rng(43560 + i), q = (t * 0.5 + r()) % 1; ell(20 + r() * 300 + Math.sin(t * 3 + i) * 20, 1400 - q * 520, 2.4, 2.4, { wash: '#ffcf6a', washA: 1 - q, line: false }); }   // искры
  }
  function cook(t) {                                                // повар Альвизи: белый колпак, фартук, половник с рагу — кладёт на пасту
    const lad = clamp((t - EV.cd_lay + 0.1) / 0.9), pour = t > EV.cd_ragu - 0.1 && t < EV.cd_ragu + 0.9;
    human(600, 1364, 1.2, t, { body: '#efe8d8', legs: '#3a2a1a', hair: '#3a2a1a', face: t > EV.cd_cook ? 'grin' : 'smile', armL: 'hold', armR: pour ? 'hold' : 'down', seed: 43570, beard: 'short' });
    push(600, 1364 - 284 * 1.2, 1.2); poly([[-36, -40], [36, -40], [46, -110], [20, -130], [-20, -130], [-46, -110]], { wash: '#fbf8f0', washA: 1, w: 2, col: '#5a5040' }); rect(-38, -46, 76, 14, { wash: '#efe8d8', washA: 1, w: 1.4, col: '#5a5040' }); pop();   // колпак
    push(600, 1364, 1.2); rect(-48, -210, 96, 170, { wash: '#f8f4ea', washA: 0.95, w: 1.6, col: '#8a8070' }); pop();   // фартук
    const lx = 600 - 30 * 1.2 - 40, ly = 1364 - 132 * 1.2 - (pour ? 0 : 30); push(lx, ly, 1, pour ? 0.9 : 0.3); pencil([[0, 0], [-10, -110]], { w: 6, col: '#6a4a2a', pass2: false }); const ld = ell(0, 14, 30, 18, { wash: '#7a7a7a', washA: 1, w: 2, col: '#1a1a1a' }); if (lad < 1 || !pour) ell(0, 8, 24, 10, { wash: CBO.sauce, washA: 1, line: false }); pop();
    if (pour) for (let i = 0; i < 4; i++) { const q = ((t - EV.cd_ragu) * 2 + i * 0.25) % 1; ell(lx - 20, ly + 30 + q * 120, 9, 12, { wash: CBO.sauce, washA: 1 - q * 0.3, w: 1, col: CBO.sauceD }); }
  }
  function cardinal(t) {                                            // кардинал Кьярамонти: красная мантия, белый воротник, пробует; на «папы» шапочка белеет
    const pope = clamp((t - EV.cd_pope - 0.05) / 0.4);
    human(359, 1464, 1.35, t, { body: '#b8141e', legs: '#8a0a14', hair: '#9a9a9a', face: t > EV.cd_tom + 0.3 ? 'shock' : t > EV.cd_ragu + 0.6 ? 'smile' : 'calm', armL: 'hold', armR: t > EV.cd_ragu + 0.6 && t < EV.cd_tom ? 'up' : 'hold', seed: 43580, flip: false });
    push(359, 1464 - 284 * 1.35, 1.35); ell(0, -50, 38, 16, { wash: pope > 0.5 ? '#fbf8f0' : '#c81e24', washA: 1, w: 1.6, col: '#4a0a0a' });   // дзуккетто
    if (pope > 0 && pope < 1) for (let i = 0; i < 8; i++) { const a = i * 0.785; ell(Math.cos(a) * 60 * pope, -50 + Math.sin(a) * 30 * pope, 4, 4, { wash: '#fff6c0', washA: 1 - pope, line: false }); }
    pop(); push(359, 1464, 1.35); rect(-40, -250, 80, 22, { wash: '#fbf8f0', washA: 1, w: 1.2, col: '#6a6050' }); for (let k = 0; k < 6; k++) ell(0, -210 + k * 22, 4, 4, { wash: '#c81e24', washA: 1, w: 0.8, col: '#4a0a0a' }); pop();   // воротник, пуговицы
    if (pope > 0 && t < EV.cd_cinn) { push(359, 1464 - 284 * 1.35 - 150, 1); pencil([[-26, -20], [26, 20]], { w: 8, col: '#e8c050', pass2: false }); pencil([[26, -20], [-26, 20]], { w: 8, col: '#d8d8e0', pass2: false }); ell(-26, -20, 9, 9, { wash: '#e8c050', washA: 1, w: 1, col: '#6a4a10' }); ell(26, -20, 9, 9, { wash: '#d8d8e0', washA: 1, w: 1, col: '#4a4a50' }); pop(); }   // ключи-эмблема всплывают
  }
  function table(t) {                                               // стол: свечи, паста с рагу, мешок муки, корица, пустая корзина POMODORO, фьяско вина
    const tb = rect(150, 1380, 640, 320, { wash: '#6a3a1c', washA: 1, w: 3, col: '#1a0a04', key: 43590 }); shadeG(tb.path, 150, 1380, 150, 1700, '#1a0a04', 0.55); hatch(tb.path, tb.bb, { gap: 11, a: 0.14, col: '#2a1408', ang: 0.05, key: 43591, w: 1 });
    poly([[130, 1380], [810, 1380], [790, 1340], [150, 1340]], { wash: '#efe6d0', washA: 1, w: 2, col: '#6a5a40' }); for (let i = 0; i < 6; i++) pencil([[170 + i * 110, 1342], [160 + i * 110, 1378]], { w: 1.2, col: '#b8a888', a: 0.6, pass2: false });   // скатерть
    const ragOn = t > EV.cd_ragu + 0.4; plateBo(560, 1352, 0.42, { key: 43595 }); push(560, 1346, 0.4); for (let i = 0; i < 8; i++) { const r = rng(43596 + i), a0 = r() * 6.28, pts = []; for (let k = 0; k < 5; k++) { const a = a0 + k * 0.9; pts.push([Math.cos(a) * (40 + r() * 50), -20 + Math.sin(a) * 20]); } spagStr(pts, 9, { key: 43600 + i * 2 }); }
    if (ragOn) raguTop(0, -40, 70 * sm(clamp((t - EV.cd_ragu - 0.4) / 0.5)), 26, t, 43620); pop();
    for (const [x, ph] of [[420, 0], [450, 1.3], [390, 2.1]]) { rect(x - 8, 1250, 16, 90, { wash: '#f4ecd8', washA: 1, w: 1.2, col: '#6a6050' }); const fl = 0.85 + 0.15 * Math.sin(t * 12 + ph); blob([[x - 7, 1250], [x, 1250 - 30 * fl], [x + 7, 1250]], { wash: '#ffcf4a', washA: 1, w: 1, col: '#e8801a' }); }
    glow(420, 1225, 200, 'rgba(255,200,110,1)', 0.45); rect(370, 1336, 100, 8, { wash: '#c8a050', washA: 1, w: 1, col: '#5a4010' });   // канделябр
    const fs = popK(t, EV.cd_flour, 0.25); flourSack(300, 1360, 0.6 + 0.04 * fs, { label: 'FARINA' }); push(300, 1360, 0.6 + 0.04 * fs); hudBox('cd_far', -55, -104, 55, -72); pop();
    if (t > EV.cd_flour) for (let i = 0; i < 10; i++) { const r = rng(43630 + i), q = clamp((t - EV.cd_flour) / 1.4); ell(300 + (r() - 0.5) * 220 * q, 1300 - q * (60 + r() * 120), 14 + q * 30, 10 + q * 22, { wash: '#fbf8f0', washA: 0.7 * (1 - q), line: false }); }   // облако муки
    push(690, 1330, 1); const fk = ell(0, 0, 34, 40, { wash: '#7a9a4a', washA: 0.85, w: 2, col: '#2a3a14' }); rect(-6, -56, 12, 18, { wash: '#7a9a4a', washA: 0.85, w: 1.4, col: '#2a3a14' }); pencil(spline([[-34, 8], [0, 22], [34, 8]], false, 4), { w: 8, col: '#c8a868', pass2: false }); pop();   // фьяско вина в оплётке
    for (let i = 0; i < 3; i++) ell(190 + i * 30, 1366, 26, 14, { wash: '#d8a868', washA: 1, w: 1.4, col: '#5a3a14' });   // хлеб
  }
  function basket(t, x, y, fl) {                                    // пустая корзина POMODORO в лапе Тома: на «ни одного» — вверх дном, выпадает клубок сена
    push(x, y, 0.8, fl * 3.0); const bk = poly([[-90, -120], [90, -120], [70, 0], [-70, 0]], { wash: '#b8884a', washA: 1, w: 2.4, col: '#4a2a0a', key: 43640 }); hatch(bk.path, bk.bb, { gap: 8, a: 0.3, col: '#6a4010', ang: 0.6, key: 43641, w: 1.2 }); hatch(bk.path, bk.bb, { gap: 8, a: 0.3, col: '#6a4010', ang: -0.6, key: 43642, w: 1.2 });
    pencil(spline([[-90, -120], [0, -190], [90, -120]], false, 6), { w: 6, col: '#6a4010', pass2: false }); rect(-60, -86, 120, 30, { wash: '#f4ecd8', washA: 1, w: 1.4, col: '#4a3a1a' }); txt('POMODORO', 0, -64, fitSize('POMODORO', 22, 'Osw', 110), { font: 'Osw', col: '#b8241e', align: 'center' }); if (fl < 0.2) hudBox('cd_pom', -58, -84, 58, -58); pop();
    if (t > EV.cd_none) { const q = clamp((t - EV.cd_none) / 1.4); push(x - q * 300, y - 60 + q * 200 - Math.abs(Math.sin(q * 10)) * 60 * (1 - q), 1, -q * 12); for (let i = 0; i < 9; i++) { const a = i * 0.7; pencil(spline([[Math.cos(a) * 26, Math.sin(a) * 26], [Math.cos(a + 1) * 10, Math.sin(a + 1) * 30], [Math.cos(a + 2) * 28, Math.sin(a + 2) * 18]], false, 5), { w: 2, col: '#c8a860', pass2: false }); } pop(); }   // перекати-поле из сена
  }
  function front(t) {                                               // передний план: свисающие половники и связка лука у края, мешки на полу
    for (let i = 0; i < 3; i++) { const x = 960 + i * 60, sw = Math.sin(t * 1.2 + i) * 0.04; push(x, 300, 1, sw); pencil([[0, 0], [0, 420 + i * 40]], { w: 7, col: '#3a3a3a', pass2: false }); const lb = ell(0, 450 + i * 40, 40, 26, { wash: '#8a8a8a', washA: 1, w: 2, col: '#1a1a1a' }); metalG(lb.path, -10, 440 + i * 40, 50, '#e0e0e0', '#8a8a8a', '#2a2a2a', 0.6); pop(); }
    for (let i = 0; i < 2; i++) { const s = rect(-80 + i * 110, 1780, 160, 240, { wash: '#a8885a', washA: 1, w: 3, col: '#3a2a10' }); hatch(s.path, s.bb, { gap: 10, a: 0.2, col: '#5a4020', ang: 0.8, w: 1 }); }
  }
  WORLD.cardinal = (t, u, cat) => {
    lay(16, () => { vault(t); haze('#3a2418', 0.1); });
    lay(6, () => { hearth(t); });
    lay(3, () => { cook(t); });
    lay(2.2, () => { cardinal(t); });
    lay(1.6, () => { table(t); castShadow(470, 1700, 420, 140, -0.7, 0.3); });
    lay(1, () => { lightPool(560, 1680, 460, 100, 'rgba(255,170,80,1)', 0.28); cat(); castShadow(720, 1690, 220, 150, -0.75, 0.28); });
    lay(0.65, () => { front(t); });
    scr(() => shaft(-60, 900, 420, 1500, -1.0, 'rgba(255,170,90,1)', 0.12)); motes(16, [100, 600, 1000, 1500], '#ffcf8a', t, 43660, { sp: 0.6, sz: 2.2, a: 0.5, wob: 22 });
    moodDark(500, 1100, 380, 1150, '#0a0406', 0.62);
  };
  DIR.cardinal = {
    outfit: 'monkT', light: { side: -1, rim: '#ffb060' }, grade: ['#ff8a3a', 0.08],
    act: () => [[S0.cardinal, 'talk'], [EV.cd_cook, 'proud'], [EV.cd_pope, 'awe'], [EV.cd_cinn, 'grin'], [EV.cd_tom, 'suspicious'], [EV.cd_none, 'shock'], [EV.cd_none + 0.6, 'sideeye']],
    pose: (t, u, b) => { const cin = t > EV.cd_cinn - 0.15 && t < EV.cd_flour + 0.2, fl = t > EV.cd_none - 0.3, look = t > EV.cd_tom - 0.1 && t < EV.cd_none - 0.3;
      return Object.assign(b, { x: 720, y: 1650, s: 1.15, flip: true, look: fl ? [0.6, 0.6] : look ? [0.3, 0.8] : t > EV.cd_pope - 0.2 && t < EV.cd_cinn ? [-0.8, -0.3] : [-0.6, 0.1],
        hand: cin ? [150, -300 + Math.abs(Math.sin(t * 16)) * 24] : fl ? [150, -330] : look ? [150, -250] : [110, -240], handF: fl ? [-110, -260] : [-100, -170],
        prop: cin ? 'cinnP' : null, propAng: cin ? 1.9 : 0, tailUp: fl, squash: t > EV.cd_none && t < EV.cd_none + 0.25 ? 0.05 : 0 }); },
    afterCat: (t, u, P) => { if (t > EV.cd_cinn && t < EV.cd_flour + 0.4) for (let i = 0; i < 10; i++) { const q = ((t - EV.cd_cinn) * 1.6 + i * 0.1) % 1, hx = P.x - 150 * P.s - 20, hy = P.y - 300 * P.s + 30;   // корица сыплется к тарелке
        ell(hx - q * 120 + Math.sin(i * 3) * 8, hy + q * 140, 3, 3, { wash: '#8a4a1a', washA: 1 - q * 0.5, line: false }); }
      if (t > EV.cd_tom - 0.1) { const fl = clamp((t - EV.cd_none + 0.25) / 0.35), hf = fl > 0 ? [150, -330] : [150, -250]; basket(t, P.x - hf[0] * P.s - 20, P.y + hf[1] * P.s - 10, -fl); } },
    hud: t => { infoPlate(t, EV.cd_cinn - 0.1, S1.cardinal - 0.15, { kind: 'list', title: 'РАГУ КАРДИНАЛА ≈ 1790', rows: [['мясо', 'рагу', '#8a3a1a'], ['корица', 'да!', '#8a4a1a'], ['мука', 'для густоты', '#c8b890'], ['помидоры', t > EV.cd_none ? 'НИ ОДНОГО' : '…', '#c8241e']] }); },
    cam: () => [[S0.cardinal, 560, 1120, 0.24], [EV.cd_cook, 550, 1110, 0.28], [EV.cd_pope, 540, 1090, 0.3], [EV.cd_cinn, 570, 1150, 0.3], [EV.cd_tom, 590, 1160, 0.32], [S1.cardinal, 600, 1170, 0.33]]
  };
  TRANS_IN.cardinal = { a: 0.05, b: 0.5, runA: 1, fx(k, t, A, B) {   // сургуч: капля, печать — круг-оттиск с восковым краем раскрывает кухню
    drawBuf(A, 1, 540, 960); const e = sm(k), R = e * 1250, cx = 560, cy = 900;
    const P = new Path2D(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, rr = R * (1 + 0.06 * Math.sin(a * 7 + 1) + 0.04 * Math.sin(a * 13)); i ? P.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : P.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } P.closePath();
    inPath(P, () => drawBuf(B, 1, 540, 960));
    scr(() => { ctx.save(); ctx.lineWidth = 46 * (1 - e * 0.5); ctx.strokeStyle = '#a8141a'; ctx.stroke(P); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,140,140,0.5)'; ctx.stroke(P); ctx.restore();
      if (k < 0.35) { const q = k / 0.35; push(cx, cy - 300 * (1 - q), 1 + (1 - q) * 0.6); ell(0, 0, 90, 90, { wash: '#b8141a', washA: 1, w: 3, col: '#4a0a0a' }); ell(0, 0, 60, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#7a0a10' }); txt('C', 0, 22, 64, { font: 'Osw', col: '#7a0a10', align: 'center' }); pop(); } });
  } };
})();
