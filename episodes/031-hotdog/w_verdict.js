/* 031 — `verdict`: «Так шутка про собачатину стала именем. В США за лето съедают около семи миллиардов!»
   Летняя ярмарка-суд: деревянный помост под гирляндами, на скамье подсудимых — такса в булке (с бабочкой), адвокат-сосиска, присяжные-болельщики
   на трибуне; Том — судья (judge) с молотком. Сзади — табло-счётчик и колесо обозрения, закат. По словам: «шутка» — такса виновато поджимает
   уши; «собачатину» — присяжные ахают; «стала именем» — штамп на свитке «ИМЯ: HOT DOG», такса оправдана, виляет; «США» — на табло звёздный флаг;
   «за лето» — солнце-смайлик; «семь миллиардов» — табло крутит цифры до 7 000 000 000, сверху сыплются хот-доги, салют. Главный свет — закатное
   солнце сзади (контровой), второй — гирлянда. Переход В сцену: ряды хот-догов едут горизонтальными полосами, как жалюзи, — за каждым полоса
   уже новой сцены. */
(() => {
  EV.vd_joke = wtw('s7', 'шутка');
  EV.vd_meat = wtw('s7', 'собачатину');
  EV.vd_name = wtw('s7', 'именем.');
  EV.vd_usa = wtw('s7', 'США');
  EV.vd_summer = wtw('s7', 'лето');
  EV.vd_7 = wtw('s7', 'семи');
  EV.vd_bn = wtw('s7', 'миллиардов!');
  SHAKES.push([EV.vd_name + 0.05, 0.15, 5], [EV.vd_bn + 0.1, 0.12, 4]);
  KEYW.push('именем.', 'миллиардов!');
  const cnt = t => t < EV.vd_7 ? 0 : Math.round(7e9 * sm(clamp((t - EV.vd_7) / 0.9)));

  function fair(t) {                                                      // дальний план: закат, колесо обозрения, американские горки, флажки, табло-счётчик
    vgrad(-700, 900, ['#3a2a5a', '#c85a5a', '#f8a050', '#f8d080']); ell(560, 200, 140, 140, { wash: '#ffe090', washA: 1, w: 2, col: '#f0a040' }); glow(560, 200, 360, 'rgba(255,200,110,1)', 0.35);
    if (t > EV.vd_summer) { const k = popK(t, EV.vd_summer, 0.35); push(560, 200, k); ell(-40, -20, 12, 16, { wash: '#8a4010', washA: 1, line: false }); ell(40, -20, 12, 16, { wash: '#8a4010', washA: 1, line: false }); pencil(spline([[-60, 30], [0, 70], [60, 30]], false, 8), { w: 8, col: '#8a4010', pass2: false }); pop(); }
    push(-140, 640, 1); const R = 360, sp = t * 0.25; pencil(ellPts(0, -R, R, R, 0, 0, 48), { w: 6, col: '#3a2a3a', pass2: false }); for (let i = 0; i < 12; i++) { const a = sp + i * 0.524, x = Math.cos(a) * R, y = -R + Math.sin(a) * R; pencil([[0, -R], [x, y]], { w: 2.4, col: '#3a2a3a', pass2: false }); rect(x - 20, y, 40, 34, { wash: ['#c8342a', '#f0c030', '#2a6aa8'][i % 3], washA: 1, w: 1.4 }); ell(x, y, 5, 5, { wash: '#ffe0a0', washA: 1, line: false }); } pencil([[-140, 0], [0, -R]], { w: 8, col: '#3a2a3a', pass2: false }); pencil([[140, 0], [0, -R]], { w: 8, col: '#3a2a3a', pass2: false }); pop();
    pencil(spline([[700, 640], [800, 300], [900, 500], [1000, 200], [1150, 520], [1300, 340], [1500, 640]], false, 30), { w: 8, col: '#3a2a3a', pass2: false }); for (let i = 0; i < 10; i++) pencil([[760 + i * 74, 640], [760 + i * 74, 380 + Math.sin(i) * 80]], { w: 3, col: '#3a2a3a', pass2: false });
    push(760, 420, 0.68); rect(-260, -170, 520, 300, { wash: '#1a1a22', washA: 1, w: 5, col: '#5a5a62' }); hudBox('табло', -260, -170, 260, 130);
      if (t > EV.vd_usa) { const k = popK(t, EV.vd_usa, 0.3); push(0, -100, k); rect(-140, -40, 280, 90, { wash: '#f4f0e4', washA: 1, w: 2 }); for (let i = 0; i < 7; i++) rect(-140, -40 + i * 13, 280, 6, { wash: '#c8201a', washA: 1, line: false }); rect(-140, -40, 110, 50, { wash: '#1a3a7a', washA: 1, line: false }); for (let i = 0; i < 8; i++) ell(-124 + (i % 4) * 26, -28 + Math.floor(i / 4) * 22, 4, 4, { wash: '#ffffff', washA: 1, line: false }); pop(); }
      const n = cnt(t), s = n.toLocaleString('ru-RU').replace(/ /g, ' '); txt(t > EV.vd_7 ? s : '— — —', 0, 90, 56, { font: 'Osw', col: '#ffd040' }); if (t > EV.vd_7) glow(0, 60, 260, 'rgba(255,210,80,1)', 0.25); pop();
    if (t > EV.vd_bn) for (let i = 0; i < 4; i++) { const q = ((t - EV.vd_bn) * 0.8 + i * 0.25) % 1, x = 200 + i * 240, y = -200 - q * 100; for (let j = 0; j < 10; j++) { const a = j * 0.628; pencil([[x + Math.cos(a) * 30 * q, y + Math.sin(a) * 30 * q], [x + Math.cos(a) * 120 * q, y + Math.sin(a) * 120 * q]], { w: 4, col: ['#ffd040', '#ff6a8a', '#8ae0ff', '#ffffff'][i], a: 1 - q, pass2: false }); } }
  }
  function court(t) {                                                     // средний план: гирлянда, присяжные на трибуне, скамья подсудимых с таксой в булке, адвокат-сосиска
    pencil(spline([[-500, 560], [0, 660], [540, 620], [1100, 670], [1600, 580]], false, 14), { w: 2, col: '#1a1a1a', pass2: false }); for (let i = 0; i < 16; i++) { const x = -420 + i * 130, y = 620 + Math.sin(i * 0.7) * 30; ell(x, y + 14, 10, 14, { wash: '#ffe8a0', washA: 1, w: 1 }); }
    const gasp = t > EV.vd_meat && t < EV.vd_name; for (let row = 0; row < 2; row++) for (let i = 0; i < 4; i++) human(-40 + i * 120 + row * 60, 1000 + row * 90, 0.72, t, { body: ['#c8342a', '#2a6aa8', '#f0c030', '#3a8a4a'][(i + row) % 4], legs: '#2a2a3a', hair: ['#2a1a0a', '#c8a060', '#6a3a1a'][i % 3], face: gasp ? 'shock' : t > EV.vd_name ? 'laugh' : 'smile', armL: 'hold', armR: t > EV.vd_bn ? 'up' : gasp ? 'point' : 'hold', seed: 31910 + row * 4 + i, hat: i % 2 ? 'cap' : undefined, hatCol: '#c8201a' });
    push(560, 1240, 1); rect(-170, -200, 340, 200, { wash: '#8a5a30', washA: 1, w: 3, col: '#3a1a08' }); for (let i = 0; i < 6; i++) pencil([[-150 + i * 60, -200], [-150 + i * 60, -260]], { w: 8, col: '#6a4424', pass2: false }); pencil([[-170, -260], [170, -260]], { w: 8, col: '#6a4424', pass2: false });
      const free = t > EV.vd_name; dachshund(0, -300 + (free ? -Math.abs(Math.sin(t * 8)) * 30 : 0), 0.55, t, { bun: true, must: true, key: 31920, bark: free && Math.sin(t * 8) > 0.5 });
      push(110, -370, 0.55); poly([[-20, 0], [-40, -14], [-40, 14]], { wash: '#c8201a', washA: 1, w: 1.4 }); poly([[20, 0], [40, -14], [40, 14]], { wash: '#c8201a', washA: 1, w: 1.4 }); ell(0, 0, 8, 8, { wash: '#a8101a', washA: 1, w: 1 }); pop(); pop();
    push(870, 1180, 1); sausage(0, -100, 0.9, t, { rot: -1.45, len: 260, key: 31921 }); ell(-14, -200, 8, 9, { wash: '#ffffff', washA: 1, w: 1.4 }); ell(14, -200, 8, 9, { wash: '#ffffff', washA: 1, w: 1.4 }); ell(-14, -198, 3, 4, { wash: '#1a1a1a', washA: 1, line: false }); ell(14, -198, 3, 4, { wash: '#1a1a1a', washA: 1, line: false }); rect(-40, -140, 80, 50, { wash: '#2a2a3a', washA: 1, w: 1.4 }); poly([[-8, -140], [8, -140], [0, -100]], { wash: '#c8201a', washA: 1, w: 1 }); pop();
  }
  function bench(t) {                                                     // судейский стол: молоток, свиток со штампом «ИМЯ: HOT DOG», колокольчик, гора хот-догов на «миллиардов»
    const c = rect(-300, 1440, 1700, 600, { wash: '#6a4020', washA: 1, w: 3, col: '#1a0a04', key: 31930 }); shadeG(c.path, 0, 1440, 0, 1800, '#1a0a04', 0.45); for (let i = 0; i < 6; i++) rect(-300 + i * 300, 1500, 260, 200, { wash: '#000000', washA: 0, w: 2, col: '#4a2a10' });
    push(200, 1440, 1); rect(-150, -40, 300, 50, { wash: '#f4ecd0', washA: 1, w: 2 }); ell(-150, -16, 16, 26, { wash: '#e8dcb8', washA: 1, w: 2 }); ell(150, -16, 16, 26, { wash: '#e8dcb8', washA: 1, w: 2 }); pop();
    if (t > EV.vd_name) { const k = popK(t, EV.vd_name, 0.3); push(600, 1060, k * 0.9, -0.06); rect(-170, -70, 340, 140, { wash: '#f8f0d8', washA: 1, w: 3, col: '#6a4a24' }); txt('ИМЯ:', 0, -16, 34, { font: 'Osw', col: '#3a2a10' }); txt('HOT DOG', 0, 44, 56, { font: 'Osw', col: '#c8201a' }); hudBox('свиток ИМЯ', -170, -70, 170, 70); pop(); }
    if (t > EV.vd_bn) for (let i = 0; i < 8; i++) { const q = clamp((t - EV.vd_bn - i * 0.06) / 0.6), x = 80 + (i * 137) % 900, y = lerp(-200, 1400 - (i % 3) * 30, q * q); if (q > 0) hotDog(x, y, 0.45, t, { must: true, rot: (1 - q) * 3 + i, key: 31940 + i }); }
  }
  WORLD.verdict = (t, u, cat) => {
    lay(18, () => { fair(t); haze('#f8a060', 0.06); });
    lay(3.6, () => { court(t); });
    lay(1, () => { lightPool(560, 1460, 720, 130, 'rgba(255,200,120,1)', 0.3); bench(t); cat(); castShadow(760, 1450, 300, 160, -0.6, 0.28); });
    lay(0.65, () => { push(-170, 1940, 1.5); for (let i = 0; i < 5; i++) pencil([[i * 30 - 60, 0], [i * 30 - 50, -300]], { w: 8, col: '#4a2a10', pass2: false }); rect(-100, -340, 200, 60, { wash: '#c8201a', washA: 1, w: 2 }); pop(); push(1260, 1960, 1.5); mustardBottle(0, 0, 1, t, { key: 31950 }); pop();
      motes(16, [0, 300, 1100, 1300], '#ffd890', t, 31951, { sp: 3, sz: 3, a: 0.4, wob: 4 }); moodDark(560, 1000, 560, 1500, '#1a0808', 0.38); });
  };
  DIR.verdict = {
    outfit: 'judge', light: { side: -1, rim: '#ffb070' }, grade: ['#ff9050', 0.07],
    act: () => [[S0.verdict, 'proud'], [EV.vd_meat, 'shock'], [EV.vd_name, 'grin'], [EV.vd_usa, 'proud'], [EV.vd_7, 'awe'], [EV.vd_bn, 'laugh']],
    pose: (t, u, b) => { const bang = t > EV.vd_name - 0.1 && t < EV.vd_name + 0.35;
      return Object.assign(b, { x: 800, y: 1630, s: 1.15, flip: true, look: t > EV.vd_usa && t < EV.vd_bn ? [0.3, -0.9] : [-0.5, 0.1], hand: bang ? [120, -300 + Math.abs(Math.sin(t * 20)) * 60] : t > EV.vd_bn ? [230, -380] : [170, -260], handF: t > EV.vd_bn ? [-200, -380] : [-90, -230], prop: 'gavelP', propAng: bang ? -0.6 : 0 }); },
    cam: () => [[S0.verdict, 580, 1060, 0.22], [EV.vd_name, 560, 1080, 0.24], [EV.vd_usa, 700, 900, 0.22], [EV.vd_bn, 640, 1000, 0.24], [S1.verdict, 640, 1100, 0.27]],
    hud: t => infoPlate(t, EV.vd_7 - 0.1, S1.verdict - 0.15, { kind: 'num', title: 'ЗА ЛЕТО В США', big: '≈ 7 МЛРД', sub: 'хот-догов', y: 770, x: 480 })
  };
  // переход: горизонтальные полосы-жалюзи; по каждой проезжает хот-дог, за ним полоса уже новой сцены
  TRANS_IN.verdict = { a: 0.3, b: 0.5, runA: 0.5, fx(k, t, A, B) {
    drawBuf(A, 1, 540, 960); const N = 8, H = 1920 / N;
    for (let i = 0; i < N; i++) { const q = clamp(k * 1.6 - i * 0.08), dir = i % 2 ? -1 : 1, X = dir > 0 ? -300 + q * 1700 : 1380 - q * 1700; if (q <= 0) continue;
      scr(() => { ctx.save(); ctx.beginPath(); if (dir > 0) ctx.rect(0, i * H, X, H); else ctx.rect(X, i * H, 1080 - X, H); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore(); });
      if (q < 1) { const hx = X, hy = i * H + H / 2; scr(() => { hotDog(hx, hy + 20, 0.9, t, { must: true, rot: dir > 0 ? 0 : Math.PI, key: 31960 + i }); }); } }
  } };
})();
