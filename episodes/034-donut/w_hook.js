/* 034 — `hook`: «Мне написали: «Зачем пончику дырка?» Нет, не ради экономии теста! / Откусим историю!»
   ВАУ-КАДР: розовый пончик с посыпкой сверху во весь экран, медленно крутится, капля глазури тянется; камера НЫРЯЕТ в дырку — дырка растёт
   на весь экран, и сквозь неё открывается ночная пончиковая: витрина с рядами пончиков, неоновый пончик-вывеска, кофемашина с паром,
   окно с дождём и фарами, бариста, посетители. Том (бирюзовое худи) с телефоном и пончиком. По словам: «написали» — телефон жужжит;
   комментарий «Зачем пончику дырка?» всплывает карточкой (после хука-текста); «Нет» — Том грозит пальцем; «экономии теста» — над кассой
   хозяин с весами и монетами, весы перечёркиваются. «Откусим» — Том кусает пончик, посыпка летит. Главный свет — витрина (тёплый), второй — неон. */
(() => {
  EV.hk_wrote = wtw('h1', 'написали:');
  EV.hk_q = wtw('h1', 'Зачем');
  EV.hk_no = wtw('h1', 'Нет,');
  EV.hk_save = wtw('h1', 'экономии');
  EV.hk_dough = wtw('h1', 'теста!');
  EV.hk_bite = EV.h2;
  SHAKES.push([EV.hk_no + 0.05, 0.12, 4]);
  KEYW.push('дырка?»', 'Нет,');
  const pk = t => clamp(t / 1.5);

  function shop(t) {                                                      // дальний план: стена с кафелем, окно с дождём и фарами, меню-доска, неоновый пончик, полки
    vgrad(-700, 1500, ['#1a0e14', '#2a1620', '#3a1e22']);
    for (let r = 0; r < 14; r++) for (let c = 0; c < 16; c++) rect(-700 + c * 160, 700 + r * 50, 150, 44, { wash: (r + c) % 2 ? '#e8d8c8' : '#d8c4b0', washA: 0.25, w: 1, col: '#5a3a2a', a: 0.3, line: (r * c) % 4 === 0 });
    push(-120, 360, 1); rect(-260, -280, 520, 520, { wash: '#0a1020', washA: 1, w: 8, col: '#3a2a20', key: 34401 }); ctx.save(); ctx.beginPath(); ctx.rect(-256, -276, 512, 512); ctx.clip();
    for (let i = 0; i < 5; i++) { const bx = -240 + i * 110; rect(bx, -20 - (i % 3) * 60, 90, 300, { wash: '#1a2238', washA: 1, line: false }); for (let k = 0; k < 6; k++) rect(bx + 14 + (k % 2) * 40, 10 - (i % 3) * 60 + Math.floor(k / 2) * 60, 24, 30, { wash: (i + k) % 3 ? '#ffd890' : '#2a3048', washA: 0.8, line: false }); }
    const cx = ((t * 260) % 900) - 450; ell(cx, 200, 14, 8, { wash: '#fff8d0', washA: 1, line: false }); glow(cx, 200, 60, 'rgba(255,240,200,1)', 0.4); ell(-cx * 0.7, 190, 10, 6, { wash: '#ff3020', washA: 1, line: false });
    for (let i = 0; i < 30; i++) { const q = (t * 1.6 + i / 30) % 1, rx = -250 + ((i * 89) % 500); pencil([[rx, -276 + q * 560], [rx - 6, -250 + q * 560]], { w: 2, col: '#a8c0e8', a: 0.5, pass2: false }); }
    ctx.restore(); pencil([[0, -276], [0, 236]], { w: 8, col: '#3a2a20', pass2: false }); pencil([[-256, -20], [256, -20]], { w: 8, col: '#3a2a20', pass2: false }); pop();
    push(640, 260, 1); rect(-300, -150, 600, 300, { wash: '#1a1a1a', washA: 1, w: 6, col: '#6a4a2a', key: 34402 }); for (let i = 0; i < 4; i++) { donut(-220, -90 + i * 66, 0.22, t, { glaze: [PD.pink, PD.choc, '#fff4e8', null][i], key: 34403 + i }); for (let k = 0; k < 3; k++) pencil([[-170, -96 + i * 66 + k * 8], [180 - k * 40, -96 + i * 66 + k * 8]], { w: 3, col: '#f0e8d8', a: 0.7 - k * 0.2, pass2: false }); } pop();
    push(1180, 200, 1); const nf = 0.85 + Math.sin(t * 17) * 0.08 + (Math.sin(t * 3.1) > 0.95 ? -0.4 : 0); ell(0, 0, 130, 90, { wash: 'rgba(0,0,0,0)', washA: 0, w: 18, col: lerpC('#5a2a40', '#ff6ab0', nf) }); ell(0, 0, 50, 34, { wash: 'rgba(0,0,0,0)', washA: 0, w: 12, col: lerpC('#5a2a40', '#ff6ab0', nf) }); glow(0, 0, 220, 'rgba(255,100,170,1)', 0.25 * nf);
    for (let i = 0; i < 6; i++) { const a = i * 1.05; ell(Math.cos(a) * 90, Math.sin(a) * 62, 10, 5, { wash: SPR[i], washA: nf, line: false }); } pop();
    for (const sy of [620, 760]) { rect(900, sy, 700, 14, { wash: '#6a4a2a', washA: 1, w: 2, col: '#2a1a0a' }); for (let i = 0; i < 6; i++) { push(940 + i * 110, sy - 40, 1); rect(-30, -50, 60, 90, { wash: ['#e8e0d0', '#c86a3a', '#5a8a6a'][i % 3], washA: 1, w: 2, col: '#2a1a10' }); ell(0, -50, 30, 8, { wash: '#f8f0e0', washA: 1, w: 1.4 }); pop(); } }
  }
  function counter(t) {                                                   // средний план: стеклянная витрина с рядами пончиков, кофемашина с паром, бариста, касса с весами
    push(300, 1240, 1);
    const cs = rect(-560, -260, 1120, 260, { wash: '#4a2a1a', washA: 1, w: 3, col: '#1a0a04', key: 34410 }); shadeG(cs.path, 0, -260, 0, 0, '#1a0a04', 0.35);
    rect(-540, -520, 1080, 260, { wash: '#fff4e0', washA: 0.25, w: 3, col: '#c8a070' }); glow(0, -390, 520, 'rgba(255,220,160,1)', 0.35);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) donut(-470 + i * 135, -420 + r * 110, 0.42, t, { glaze: [PD.pink, PD.choc, '#fff4e8', null, '#f8d040', PD.pink, PD.choc, '#a8e0f0'][(i + r * 3) % 8], spr: (i + r) % 2, key: 34411 + r * 10 + i });
    pencil([[-540, -500], [-300, -280]], { w: 10, col: '#ffffff', a: 0.25, pass2: false });
    push(470, -540, 1); rect(-90, -200, 180, 200, { wash: '#8a9098', washA: 1, w: 3, col: '#2a3038', key: 34430 }); rect(-60, -60, 120, 30, { wash: '#2a2a2a', washA: 1, w: 2 }); ell(-30, -20, 22, 30, { wash: '#f4f0e8', washA: 1, w: 2 });
    for (let k = 0; k < 4; k++) { const q = (t * 0.8 + k / 4) % 1; ell(-30 + Math.sin(q * 6 + k) * 16, -60 - q * 160, 16 + q * 30, 12 + q * 20, { wash: '#ffffff', washA: 0.35 * (1 - q), line: false }); } pop();
    human(-200, -520, 1.1, t, { body: '#1f8a8a', legs: '#2a2a2a', hair: '#3a1a10', face: t > EV.hk_bite ? 'grin' : 'smile', armL: 'hold', armR: 'wave', seed: 34431, hat: 'cap', hatCol: '#f08ab0' });
    const sv = t > EV.hk_save ? sm(clamp((t - EV.hk_save) / 0.5)) : 0; if (sv > 0) { push(170, -560, 1); human(0, 40, 1.0 * sv, t, { body: '#2a2a2a', legs: '#1a1a1a', hair: '#8a8a8a', face: 'grin', armL: 'hold', armR: 'up', seed: 34432, beard: 1, hat: 'merchant', hatCol: '#1a1a1a' });
      push(90, -200, sv); pencil([[0, 0], [0, -60]], { w: 4, col: '#c8a040', pass2: false }); pencil([[-70, -60], [70, -60]], { w: 4, col: '#c8a040', pass2: false }); ell(-70, -30, 34, 10, { wash: '#c8a040', washA: 1, w: 2 }); ell(70, -40, 34, 10, { wash: '#c8a040', washA: 1, w: 2 }); olykoek(-70, -52, 0.22, t, { key: 34433 }); for (let i = 0; i < 3; i++) ell(70, -54 - i * 7, 14, 4, { wash: '#e8c040', washA: 1, w: 1 });
      if (t > EV.hk_dough) { const k = clamp((t - EV.hk_dough) / 0.3); pencil([[-110, -110], [-110 + 220 * k, 20 - 130 * (1 - k)]], { w: 12, col: '#d82a2a', pass2: false }); } pop(); pop(); }
    pop();
  }
  function front(t) {                                                     // передний план: столик с чашкой и тарелкой крошек, стул, газета
    push(-60, 1720, 1.3); rect(-200, -20, 400, 30, { wash: '#6a3a20', washA: 1, w: 3, col: '#1a0a04' }); pencil([[0, 10], [0, 300]], { w: 14, col: '#2a1a10', pass2: false });
    ell(-80, -30, 70, 16, { wash: '#f4f0e8', washA: 1, w: 2, col: '#5a4a3a' }); for (let i = 0; i < 7; i++) ell(-110 + i * 10, -36 - (i % 2) * 4, 4, 3, { wash: SPR[i % 6], washA: 1, line: false });
    rect(40, -110, 80, 90, { wash: '#f4f0e8', washA: 1, w: 2, col: '#5a4a3a' }); ell(80, -110, 40, 10, { wash: '#4a2a1a', washA: 1, w: 1.6 }); for (let k = 0; k < 3; k++) { const q = (t * 0.7 + k / 3) % 1; pencil(spline([[70 + k * 10, -120 - q * 80], [80 + Math.sin(t * 2 + k) * 14, -150 - q * 80], [70 + k * 10, -180 - q * 80]], false, 6), { w: 3, col: '#ffffff', a: 0.4 * (1 - q), pass2: false }); } pop();
    push(1300, 1900, 1.4); rect(-140, -260, 30, 260, { wash: '#3a2a1a', washA: 1, w: 2 }); rect(-140, -120, 240, 24, { wash: '#5a3a20', washA: 1, w: 2 }); pop();
  }
  function comment(t) {                                                   // экранная карточка комментария «Зачем пончику дырка?» — всплывает после текста-хука
    const t0 = Math.max(EV.hookEnd, EV.hk_q) + 0.1; if (t < t0 || t > EV.hk_bite + 0.4) return; const a = sm(clamp((t - t0) / 0.35)) * (1 - clamp((t - EV.hk_bite) / 0.4)), y = 760 + (1 - a) * 40;
    scr(() => { ctx.globalAlpha = a; push(600, y, 1); rect(-270, -60, 540, 120, { wash: '#ffffff', washA: 0.96, w: 3, col: '#2a2a2a' }); ell(-210, 0, 36, 36, { wash: '#f08ab0', washA: 1, w: 2, col: '#2a2a2a' }); donut(-210, 2, 0.22, t, { glaze: null, key: 34440 });
      txt('@гость', -40, -18, 26, { font: 'Osw', col: '#6a6a6a' }); txt('Зачем пончику дырка?', 50, 28, 38, { font: 'Osw', col: '#1a1a1a' }); ell(240, 20, 14, 12, { wash: '#e83a5a', washA: 1, line: false }); pop();
      hudBox('комментарий', 330, y - 60, 870, y + 60); ctx.globalAlpha = 1; });
  }
  function macro(t) {                                                     // ВАУ: пончик сверху во весь экран крутится, глазурь тянется — камера ныряет в дырку
    const k = pk(t); if (k >= 1) return; const dive = sm(clamp((k - 0.35) / 0.65)), sc = 6 + dive * 30, a = 1 - sm(clamp((k - 0.8) / 0.2));
    scr(() => { const hr = 30 * sc * 0.97; ctx.save(); ctx.beginPath(); ctx.rect(-1000, -1000, 3200, 4000); ctx.arc(540, 960, Math.max(1, hr), 0, 6.283); ctx.clip('evenodd'); ctx.globalAlpha = a; ctx.translate(540, 960); ctx.rotate(t * 0.5); ctx.translate(-540, -960);
      ctx.fillStyle = '#1a0a08'; ctx.fillRect(-1000, -1000, 3200, 4000);
      push(540, 960, sc); ell(0, 0, 100, 96, { wash: PD.crust, washA: 1, w: 2, col: PD.crustD, key: 34450 }); const g = []; for (let i = 0; i < 24; i++) { const an = i / 24 * 6.283, w = (i % 4 === 1 ? 10 : 0); g.push([Math.cos(an) * (88 + w), Math.sin(an) * (84 + w)]); } blob(g, { wash: PD.pink, washA: 1, w: 1.4, col: PD.pinkD, key: 34451 });
      const q = rng(34452); for (let i = 0; i < 40; i++) { const an = q() * 6.28, d = 40 + q() * 44; push(Math.cos(an) * d, Math.sin(an) * d * 0.96, 1, q() * 3); rect(-6, -2, 12, 4, { wash: SPR[i % 6], washA: 1, line: false }); pop(); }
      pencil([[-60, -50], [-20, -74]], { w: 7, col: '#ffffff', a: 0.6, pass2: false }); ell(0, 0, 31, 30, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: PD.crustD }); ell(0, 0, 36, 35, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: PD.crust }); pop();
      ctx.restore();
      if (dive < 0.05) for (let i = 0; i < 3; i++) { const q2 = (t * 0.8 + i / 3) % 1; ell(540 + 300 + i * 20, 960 - 300 + q2 * 200, 10, 14 + q2 * 20, { wash: PD.pink, washA: a, line: false }); } });
  }
  WORLD.hook = (t, u, cat) => {
    lay(14, () => { shop(t); haze('#2a1420', 0.06); });
    lay(3, () => { counter(t); });
    lay(1, () => { const fl = rect(-800, 1400, 2700, 700, { wash: '#2a1a1a', washA: 1, w: 2, col: '#0a0404', key: 34460 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) if ((r + c) % 2) rect(-800 + c * 230, 1400 + r * 140, 230, 140, { wash: '#e8dcc8', washA: 0.18, line: false });
      lightPool(560, 1460, 560, 120, 'rgba(255,200,140,1)', 0.35); cat(); castShadow(800, 1640, 260, 110, 0.5, 0.26); });
    lay(0.65, () => { front(t); motes(12, [0, 300, 1100, 1300], '#ffd8e8', t, 34470, { sp: 2, sz: 3, a: 0.25, wob: 8 }); moodDark(560, 1000, 560, 1500, '#08040a', 0.4); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'hoodD', light: { side: -1, rim: '#ff9ac8' }, grade: ['#ffb0c8', 0.05],
    act: () => [[0, 'awe'], [EV.hk_wrote, 'suspicious'], [EV.hk_q, 'sideeye'], [EV.hk_no, 'smug'], [EV.hk_save, 'laugh'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const bite = t > EV.hk_bite && t < EV.hk_bite + 0.7, wag = t > EV.hk_no && t < EV.hk_save;
      return Object.assign(b, { x: 780, y: 1620, s: 1.16, flip: true, look: t > EV.hk_wrote && t < EV.hk_no ? [-0.3, 0.6] : [-0.2, 0.1], hand: bite ? [70, -340] : [150, -260], handF: wag ? [40, -380 + Math.sin(t * 18) * 14] : [-90, -230],
        prop: 'donutP', point: wag, squint: bite, tailUp: t > EV.hk_no }); },
    afterCat: (t, u, P) => { if (t > EV.hk_bite && t < EV.hk_bite + 1) { const q = (t - EV.hk_bite); for (let i = 0; i < 8; i++) { const r = rng(34480 + i); push(P.x - (70 + r() * 80) * P.s, P.y - (340 - q * 300 * r() - 400 * q * q) * P.s, P.s, q * 6 + i); rect(-6, -2, 12, 4, { wash: SPR[i % 6], washA: 1 - clamp(q - 0.5), line: false }); pop(); } }
      if (t > EV.hk_wrote && t < EV.hk_no) { const bz = Math.sin(t * 60) * 3; push(P.x - 80 * P.s + bz, P.y - 230 * P.s, P.s); rect(-26, -46, 52, 92, { wash: '#1a1a1a', washA: 1, w: 2, col: '#000000' }); rect(-20, -38, 40, 70, { wash: '#6ac8ff', washA: 1, line: false }); glow(0, 0, 60, 'rgba(120,200,255,1)', 0.3); pop(); } },
    hud: t => comment(t),
    cam: () => [[0, 620, 1080, 0.24], [EV.hk_wrote, 640, 1100, 0.25], [EV.hk_save, 600, 1060, 0.24], [EV.hk_bite, 660, 1140, 0.29], [S1.hook, 670, 1150, 0.31]]
  };
})();
