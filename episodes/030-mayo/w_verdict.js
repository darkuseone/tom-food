/* 030 — `verdict` ★: «Так битва подарила соусу имя. А кто взбил первым — спорят до сих пор!»
   Закат над площадью у моря: слева — французская сторона (кафе с триколорной маркизой, повар в колпаке, болельщики с багетами), справа —
   менорканская (белый дом с зелёными ставнями, бабушка в платке, рыбак, флажки), посередине на бочке — гигантская банка майонеза, через неё перетягивают
   канат. Том — судья (мантия, судейский молоток; judgeA) справа на помосте. По словам: «битва» — за банкой проносится пушечный дымок, табличка;
   «подарила» — на банку садится красный бант; «имя» — этикетка переворачивается: MAHÓN → MAYONNAISE (стрелка); «кто взбил» — повар и бабушка хватают
   канат; «первым» — канат натягивается, банка качается; «спорят» — обе стороны тянут, толпы кричат; «до сих пор!» — Том стучит молотком и разводит
   лапы: ничья. Главный свет — закатное солнце над морем (оранжевый), второй — гирлянда лампочек над площадью. Переход В сцену: кадр закручивается
   венчиком — спираль-водоворот уносит прошлую сцену в центр. */
(() => {
  EV.vd_battle = wtw('s7', 'битва');
  EV.vd_gift = wtw('s7', 'подарила');
  EV.vd_name = wtw('s7', 'имя.');
  EV.vd_who = wtw('s7', 'кто');
  EV.vd_first = wtw('s7', 'первым');
  EV.vd_argue = wtw('s7', 'спорят');
  EV.vd_now = wtw('s7', 'пор!');
  SHAKES.push([EV.vd_now + 0.05, 0.15, 6]);
  KEYW.push('имя.');
  const pull = t => t < EV.vd_first ? 0 : Math.sin((t - EV.vd_first) * 4) * 26;

  function sky(t) {                                                       // закатное небо, солнце над морем, облака, чайки, маяк
    vgrad(-700, 900, ['#2a2a5a', '#a84a5a', '#f08a4a', '#f8c070']); ell(540, 380, 130, 130, { wash: '#ffd890', washA: 1, w: 2, col: '#e8903a' }); glow(540, 380, 340, 'rgba(255,190,110,1)', 0.32);
    for (let i = 0; i < 5; i++) { const x = ((i * 430 + t * 14) % 2400) - 600, y = -300 + (i % 3) * 120; blob([[x, y], [x + 120, y - 30], [x + 300, y - 20], [x + 360, y + 14], [x + 100, y + 20]], { wash: '#c86a7a', washA: 0.6, line: false }); }
    const sea = rect(-600, 460, 2400, 300, { wash: '#3a4a7a', washA: 1, line: false }); for (let i = 0; i < 8; i++) { const w = 60 + i * 26; pencil([[540 - w, 480 + i * 30], [540 + w, 482 + i * 30 + Math.sin(t * 3 + i) * 3]], { w: 6, col: '#ffc880', a: 0.6 - i * 0.06, pass2: false }); }
    for (let i = 0; i < 4; i++) { const x = ((t * 60 + i * 300) % 1800) - 300, y = 100 + i * 50 + Math.sin(t * 3 + i) * 10; pencil(spline([[x - 20, y], [x - 8, y - 10], [x, y], [x + 8, y - 10], [x + 20, y]], false, 5), { w: 3, col: '#2a2a3a', pass2: false }); }
    push(1150, 460, 0.7); rect(-30, -260, 60, 260, { wash: '#f8f4ec', washA: 1, w: 2 }); for (let i = 0; i < 3; i++) rect(-30, -230 + i * 70, 60, 26, { wash: '#c8302a', washA: 1, w: 1 }); ell(0, -280, 30, 24, { wash: '#ffe070', washA: 1, w: 2 }); glow(0, -280, 80, 'rgba(255,230,140,1)', 0.25); pop();
  }
  function sides(t) {                                                     // две стороны площади: французское кафе и менорканский дом, болельщики
    push(-120, 1100, 1); rect(-400, -560, 560, 560, { wash: '#e8dcc8', washA: 1, w: 3, col: '#5a4a3a' }); for (let i = 0; i < 6; i++) rect(-400 + i * 94, -600, 94, 80, { wash: ['#2a4aa8', '#f8f8f8', '#c8202a'][i % 3], washA: 1, w: 1.6 }); txt('CAFÉ', -120, -630, 48, { font: 'Osw', col: '#2a2a2a' }); for (let i = 0; i < 3; i++) rect(-370 + i * 170, -440, 120, 180, { wash: '#2a2a3a', washA: 1, w: 2 }); windows(-370, -440, 460, 180, 3, 1, 30901, 0.9, '#ffd890', '#ffc070', 0.7); pop();
    push(1180, 1100, 1); rect(-200, -580, 600, 580, { wash: '#f8f6ee', washA: 1, w: 3, col: '#8a8070' }); poly([[-220, -580], [100, -680], [420, -580]], { wash: '#c86a3a', washA: 1, w: 2 }); for (let i = 0; i < 2; i++) { rect(-120 + i * 220, -460, 90, 140, { wash: '#1a2a3a', washA: 1, w: 1.4 }); rect(-160 + i * 220, -460, 36, 140, { wash: '#2a7a4a', washA: 1, w: 1.2 }); } pop();
    pencil(spline([[-500, 500], [0, 600], [540, 560], [1100, 610], [1600, 520]], false, 14), { w: 2, col: '#2a2a2a', pass2: false }); for (let i = 0; i < 16; i++) { const x = -400 + i * 120, y = 560 + Math.sin(i * 0.7) * 30; ell(x, y + 14, 10, 14, { wash: '#ffe8a0', washA: 1, w: 1 }); glow(x, y + 14, 30, 'rgba(255,220,140,1)', 0.2); }
    const ar = t > EV.vd_argue; [[-340, '#2a4aa8'], [-220, '#c8202a'], [-90, '#f0ece0']].forEach(([x, c], i) => human(x, 1170, 0.95, t, { body: c, legs: '#3a3a3a', hair: '#3a2010', face: ar ? 'angry' : 'grin', armL: 'hold', armR: ar ? 'swing' : 'up', seed: 30902 + i, prop: i === 1 ? 'stick' : undefined }));
    [[1150, '#2a2a2a', 1], [1270, '#3a5a8a', 0], [1390, '#e8402a', 0]].forEach(([x, c, l], i) => human(x, 1170, 0.95, t, { body: c, legs: '#4a4a4a', long: l, hair: i === 0 ? '#e8e8e8' : '#2a1a0a', face: ar ? 'angry' : 'grin', armL: 'hold', armR: ar ? 'swing' : 'wave', seed: 30905 + i, flip: -1, hat: i === 0 ? 'scarf' : undefined, hatCol: '#3a3a4a' }));
  }
  function tug(t) {                                                       // перетягивание каната: повар — банка на бочке — бабушка (центр левее Тома)
    const p = pull(t), grab = t > EV.vd_who, X = 450, Y = 1080, L = 230, R = 680;
    push(X, Y + 160, 0.9); blob([[-90, 0], [-100, -80], [-90, -160], [90, -160], [100, -80], [90, 0]], { wash: '#8a5a30', washA: 1, w: 2.6, col: '#3a1a08' }); for (let i = 0; i < 3; i++) pencil([[-98, -30 - i * 50], [98, -30 - i * 50]], { w: 5, col: '#4a4a4a', pass2: false }); hatch(pathOf([[-90, 0], [-100, -80], [-90, -160], [90, -160], [100, -80], [90, 0]]), bbOf([[-100, -160], [100, 0]]), { gap: 14, a: 0.2, col: '#3a1a08', ang: -0.5, key: 30915 }); pop();
    const wob = t > EV.vd_first ? Math.sin((t - EV.vd_first) * 9) * 0.06 : 0; push(X + p * 0.3, Y, 0.9, wob); const flip = clamp((t - EV.vd_name) / 0.4), lab = flip < 0.5 ? 'MAHÓN' : 'MAYONNAISE';
    mayoJar(0, 0, 1.1, t, { key: 30910, lid: 0, label: lab, sub: flip < 0.5 ? 'Menorca' : '1756', ribbon: false });
    if (t > EV.vd_gift) { const k = popK(t, EV.vd_gift, 0.4); push(0, -250, k); blob([[0, 0], [-80, -50], [-90, 30], [0, 0], [80, -50], [90, 30]], { wash: '#d8201a', washA: 1, w: 2, col: '#6a0a0a' }); ell(0, 0, 18, 18, { wash: '#b8101a', washA: 1, w: 2 }); pencil([[0, 10], [-30, 90]], { w: 10, col: '#d8201a', pass2: false }); pencil([[0, 10], [30, 90]], { w: 10, col: '#d8201a', pass2: false }); pop(); }
    pop(); glow(X, Y - 60, 220, 'rgba(255,240,200,1)', 0.14);
    if (grab) { pencil(spline([[L + 40 + p, Y - 30], [X - 100 + p * 0.6, Y - 50], [X + p * 0.3, Y - 60], [X + 110 + p * 0.6, Y - 50], [R - 40 + p, Y - 30]], false, 14), { w: 12, col: '#c8a868', pass2: false }); for (let i = 0; i < 9; i++) { const x = L + 50 + i * 44 + p * 0.5; pencil([[x, Y - 50], [x + 14, Y - 36]], { w: 2, col: '#8a6a38', pass2: false }); } }
    human(L + p, Y + 180, 1, t, { body: '#f8f8f8', legs: '#2a2a3a', hair: '#3a2010', face: grab ? 'angry' : 'smile', armL: grab ? 'point' : 'hips', armR: grab ? 'point' : 'hips', seed: 30911, flip: 1 }); push(L + p, Y + 180 - 330, 1); blob([[-40, 0], [-50, -70], [-20, -90], [20, -90], [50, -70], [40, 0]], { wash: '#ffffff', washA: 1, w: 2, col: '#8a8a8a' }); pop(); pencil([[L - 30 + p, Y + 10], [L + 30 + p, Y + 10]], { w: 6, col: '#2a4aa8', pass2: false });
    human(R + p, Y + 180, 1, t, { body: '#2a2a2a', legs: '#2a2a2a', long: 1, hair: '#e8e8e8', face: grab ? 'angry' : 'smile', armL: grab ? 'point' : 'hold', armR: grab ? 'point' : 'hold', seed: 30912, hat: 'scarf', hatCol: '#3a3a4a', flip: -1 });
    if (t > EV.vd_battle && t < EV.vd_gift + 0.4) { const q = clamp((t - EV.vd_battle) / 1); for (let i = 0; i < 5; i++) ell(260 + q * 400 + i * 40, 700 - i * 20 - q * 60, 30 + q * 40, 24 + q * 30, { wash: '#e8e0d8', washA: 0.6 * (1 - q), line: false }); }
  }
  function stage(t) {                                                     // помост судьи: доски, кафедра, колокольчик; табличка «НИЧЬЯ» на «до сих пор»
    const st = rect(560, 1440, 1100, 400, { wash: '#8a5a30', washA: 1, w: 3, col: '#3a1a08', key: 30920 }); for (let i = 0; i < 8; i++) pencil([[560, 1470 + i * 40], [1660, 1472 + i * 40]], { w: 2, col: '#5a3418', pass2: false }); shadeG(st.path, 0, 1440, 0, 1700, '#3a1a08', 0.4);
    push(980, 1450, 1); rect(-50, -40, 100, 40, { wash: '#6a4424', washA: 1, w: 2 }); ell(0, -50, 30, 12, { wash: '#c8a040', washA: 1, w: 1.6 }); pop();
    if (t > EV.vd_now) { const k = popK(t, EV.vd_now, 0.35); push(400, 1440, k, -0.05); rect(-130, -46, 260, 92, { wash: '#f4e6c8', washA: 1, w: 4, col: '#2b2622' }); txt('НИЧЬЯ!', 0, 22, 60, { font: 'Osw', col: '#a8201a' }); hudBox('табличка НИЧЬЯ', -130, -46, 130, 46); pop(); }
  }
  WORLD.verdict = (t, u, cat) => {
    lay(22, () => { sky(t); });
    lay(5, () => { sides(t); haze('#f0a070', 0.05); });
    lay(2.2, () => { tug(t); });
    lay(1, () => { stage(t); lightPool(620, 1460, 700, 120, 'rgba(255,190,110,1)', 0.3); cat(); castShadow(780, 1460, 260, 20, 0.5, 0.24); });
    lay(0.65, () => { push(-150, 1880, 1.4); for (let i = 0; i < 6; i++) { const x = i * 40 - 100; pencil([[x, 0], [x + 10, -260]], { w: 4, col: '#4a3a2a', pass2: false }); rect(x + 10, -260, 34, 24, { wash: ['#2a4aa8', '#f8f8f8', '#c8202a', '#e8c040'][i % 4], washA: 1, w: 1 }); } pop();
      push(1250, 1900, 1.4); mayoJar(0, 0, 0.9, t, { key: 30930, lid: 0, label: 'MAYO', ribbon: 1 }); pop();
      motes(14, [0, 300, 1100, 1300], '#ffd890', t, 30931, { sp: 3, sz: 3, a: 0.4, wob: 4 }); moodDark(560, 1000, 560, 1500, '#1a0808', 0.38); });
  };
  DIR.verdict = {
    outfit: 'judgeA', light: { side: -1, rim: '#ffb070' }, grade: ['#ff9050', 0.07],
    act: () => [[S0.verdict, 'proud'], [EV.vd_gift, 'grin'], [EV.vd_name, 'proud'], [EV.vd_who, 'suspicious'], [EV.vd_argue, 'annoyed'], [EV.vd_now, 'laugh']],
    pose: (t, u, b) => { const bang = t > EV.vd_now - 0.1 && t < EV.vd_now + 0.3, shrug = t > EV.vd_now + 0.3;
      return Object.assign(b, { x: 800, y: 1660, s: 1.14, flip: true, look: t > EV.vd_who && t < EV.vd_now ? [-0.8, -0.2] : [-0.4, 0.3], hand: bang ? [120, -300 + Math.abs(Math.sin(t * 20)) * 60] : shrug ? [230, -360] : [170, -260], handF: shrug ? [-180, -360] : [-90, -240], prop: 'gavelP', propAng: bang ? -0.6 : 0 }); },
    cam: () => [[S0.verdict, 580, 1060, 0.22], [EV.vd_name, 580, 1040, 0.24], [EV.vd_who, 560, 1060, 0.22], [EV.vd_now, 620, 1140, 0.27], [S1.verdict, 640, 1160, 0.29]],
    hud: t => infoPlate(t, EV.vd_who, S1.verdict - 0.15, { kind: 'list', title: '★ ЧЕЙ МАЙОНЕЗ?', rows: [['Имя', 'от города Маон', '#d8a830'], ['Победа', 'французов, 1756', '#2a4aa8'], ['Соус', 'спорят до сих пор', '#c8243a']], x: 700, y: 720 })
  };
  // переход: кадр закручивается венчиком — спираль-водоворот уносит прошлую сцену в центр
  TRANS_IN.verdict = { a: 0.3, b: 0.45, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k); drawBuf(B, 1, 540, 960);
    if (e < 1) { for (let i = 0; i < 6; i++) { const s = (1 - e) * (1 - i * 0.12); if (s <= 0) continue; scr(() => { ctx.save(); ctx.beginPath(); ctx.arc(540, 960, 1200 * s, 0, 6.283); ctx.clip(); drawBuf(A, s, 540, 960, 1, null, 0, 0, e * (3 + i * 0.8)); ctx.restore(); }); }
      scr(() => { for (let i = 0; i < 5; i++) pencil(ellPts(540, 960, 700 * (1 - e) + i * 60, 700 * (1 - e) + i * 60, 0, e * 6 + i, 30).slice(0, 18), { w: 10, col: '#b8bcc4', a: 0.7 * (1 - e), pass2: false }); }); }
  } };
})();
