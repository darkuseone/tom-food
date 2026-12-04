/* 033 — `stand`: «Торговцы богатели у дверей — и кинотеатры сдались: открыли свои прилавки!»
   Фойе кинотеатра 1930-х в стиле ар-деко: веерные светильники, зеркальные колонны, стеклянные двери слева — за ними улица, торговец у тачки,
   у него на «богатели» растёт стопка монет и мешок с ¢. Справа — прилавок с железной шторкой; на «сдались» управляющий машет белым платком,
   на «открыли» шторка уезжает вверх: за ней светится стеклянный попкорн-аппарат, полки с конфетами, вывеска REFRESHMENTS загорается лампочками;
   на «прилавки!» к прилавку бежит очередь. Том — буфетчица (waitB) за прилавком, выдаёт ведро. Главный свет — лампы аппарата и вывески.
   Переход В сцену: киноплёнка — кадр B въезжает снизу в рамке с перфорацией, плёнка тормозит и кадр раскрывается на весь экран. */
(() => {
  EV.st_sell = wtw('s6', 'Торговцы');
  EV.st_rich = wtw('s6', 'богатели');
  EV.st_door = wtw('s6', 'дверей');
  EV.st_give = wtw('s6', 'сдались:');
  EV.st_open = wtw('s6', 'открыли');
  EV.st_stand = wtw('s6', 'прилавки!');
  SHAKES.push([EV.st_open + 0.35, 0.12, 4]);
  KEYW.push('богатели', 'открыли');
  const up = t => t > EV.st_open ? sm(clamp((t - EV.st_open) / 0.7)) : 0;

  function lobby(t) {                                                     // дальний план: стена ар-деко, веерные светильники, зеркальные колонны, афиши, лестница на балкон
    vgrad(-700, 1400, ['#3a1a20', '#5a2a24', '#7a3a28']);
    for (let i = 0; i < 7; i++) { const x = -500 + i * 330; rect(x - 40, 100, 80, 1100, { wash: '#c8a050', washA: 1, w: 2, col: '#4a2a10' }); for (let k = 0; k < 8; k++) pencil([[x - 30, 140 + k * 130], [x + 30, 140 + k * 130]], { w: 2, col: '#8a6a30', a: 0.6, pass2: false });
      push(x, 260, 1); for (let r = 0; r < 5; r++) { const a = -1.2 + r * 0.6; poly([[0, 0], [Math.sin(a) * 120, -Math.cos(a) * 120], [Math.sin(a + 0.3) * 120, -Math.cos(a + 0.3) * 120]], { wash: '#ffe0a0', washA: 0.5, line: false }); } glow(0, -40, 120, 'rgba(255,210,140,1)', 0.25); pop(); }
    for (const px of [140, 980]) { push(px, 640, 1); rect(-110, -170, 220, 320, { wash: '#1a1012', washA: 1, w: 4, col: '#c8a050' }); rect(-96, -156, 192, 292, { wash: px < 500 ? '#2a3a6a' : '#6a1a2a', washA: 1, w: 1, line: false });
      human(0, 120, 0.55, t, { body: px < 500 ? '#e8d8c8' : '#1a1a1a', legs: '#1a1a1a', hair: px < 500 ? '#e8c070' : '#1a1008', face: 'smile', armL: 'down', armR: px < 500 ? 'up' : 'down', seed: 33601 + (px > 500 ? 1 : 0), long: px < 500 ? 1 : 0 }); pop(); }
    poly([[1300, 1200], [1700, 700], [1800, 700], [1800, 1200]], { wash: '#5a2a2a', washA: 1, w: 2, col: '#2a0a0a' }); for (let i = 0; i < 8; i++) pencil([[1330 + i * 50, 1170 - i * 60], [1800, 1170 - i * 60]], { w: 2, col: '#3a1010', a: 0.6, pass2: false });
  }
  function doors(t) {                                                     // средний план слева: стеклянные двери, за ними улица и торговец; монеты растут
    push(420, 1240, 1); rect(-300, -760, 600, 760, { wash: '#2a1a10', washA: 1, w: 4, col: '#c8a050', key: 33610 });
    for (const dx of [-150, 150]) { rect(dx - 130, -730, 260, 700, { wash: '#6a8aa8', washA: 0.85, w: 3, col: '#c8a050' }); pencil([[dx - 100, -700], [dx + 40, -500]], { w: 6, col: '#e8f0f8', a: 0.35, pass2: false }); }
    vgrad(-730, -30, ['rgba(150,170,190,0.4)', 'rgba(110,120,130,0.4)']);
    const rich = t > EV.st_rich ? sm(clamp((t - EV.st_rich) / 1.2)) : 0; human(-80, -40, 0.85, t, { body: '#5a4a3a', legs: '#2a2a2a', hair: '#3a2a1a', face: rich > 0.3 ? 'grin' : 'smile', armL: 'hold', armR: rich > 0 ? 'up' : 'down', seed: 33611, hat: 'cap', hatCol: '#4a3a2a' });
    rect(10, -240, 160, 120, { wash: '#4a6a4a', washA: 1, w: 2, col: '#1a2a1a' }); ell(90, -270, 60, 30, { wash: '#c87a3a', washA: 1, w: 2 }); popPile(90, -290, 0.4, t, 6, 33612);
    const n = Math.floor(rich * 9); for (let i = 0; i < n; i++) ell(140, -130 - i * 14, 30, 9, { wash: '#d8c070', washA: 1, w: 1.6, col: '#6a5020' });
    if (rich > 0.2) { push(-10, -110, 0.6 + rich * 0.5); blob([[-50, 0], [-40, -70], [0, -90], [40, -70], [50, 0]], { wash: '#c8b088', washA: 1, w: 2.5, col: '#5a4020' }); txt('¢', 0, -24, 50, { font: 'Osw', col: '#5a3010' }); pop(); }
    for (const dx of [-150, 150]) { rect(dx + 70, -400, 20, 120, { wash: '#c8a050', washA: 1, w: 2 }); }
    pop();
  }
  function counter(t) {                                                   // главный план справа: прилавок, вывеска, шторка, аппарат, полки конфет, кассовый аппарат
    const u = up(t); push(760, 1360, 1);
    rect(-80, -720, 300, 140, { wash: '#1a0a0a', washA: 1, w: 3, col: '#c8a050' }); for (let i = 0; i < 7; i++) { const on = u > 0.5 && (Math.floor(t * 10) + i) % 4 !== 0; ell(-60 + i * 43, -706, 7, 7, { wash: on ? '#ffe8a0' : '#4a3a20', washA: 1, line: false }); ell(-60 + i * 43, -594, 7, 7, { wash: on ? '#ffe8a0' : '#4a3a20', washA: 1, line: false }); }
    txt('REFRESHMENTS', 70, -636, 34, { font: 'Osw', col: u > 0.5 ? '#ffe0a0' : '#8a6a40' }); hudBox('вывеска REFRESHMENTS', -80, -700, 220, -600); if (u > 0.5) glow(70, -650, 220, 'rgba(255,210,130,1)', 0.3 * u);
    rect(-340, -580, 680, 400, { wash: '#4a2a1a', washA: 1, w: 3, col: '#1a0a04' });
    for (let r = 0; r < 3; r++) { rect(-330, -560 + r * 130, 200, 10, { wash: '#8a6a40', washA: 1, line: false }); for (let k = 0; k < 6; k++) rect(-322 + k * 32, -610 + r * 130, 26, 48, { wash: ['#c8282a', '#2a6ac8', '#e8c040', '#2a9a4a'][(k + r) % 4], washA: 1, w: 1.4, col: '#2a1a10' }); }
    const gx = 120; rect(gx - 130, -560, 260, 360, { wash: '#c82a2a', washA: 1, w: 3, col: '#4a0a0a', key: 33620 }); rect(gx - 110, -540, 220, 230, { wash: '#fff4d0', washA: 0.85, w: 3, col: '#c8a050' }); popPile(gx, -340, 0.8, t, 16, 33621);
    if (u > 0.3) for (let i = 0; i < 8; i++) { const q = (t * 1.6 + i / 8) % 1; push(gx - 60 + ((i * 37) % 120), -520 + q * 160, 1, t * 5 + i); popFlake(0, 0, 0.35, 0, 33622 + i); pop(); }
    ell(gx, -470, 50, 14, { wash: '#a8a8a8', washA: 1, w: 2 }); glow(gx, -400, 160, 'rgba(255,220,150,1)', 0.45 * u);
    rect(-380, -180, 760, 180, { wash: '#7a3a1a', washA: 1, w: 4, col: '#2a0a04', key: 33625 }); for (let i = 0; i < 6; i++) rect(-360 + i * 125, -160, 100, 140, { wash: '#a8582a', washA: 1, w: 2, col: '#3a1a08' }); rect(-390, -200, 780, 26, { wash: '#c8a050', washA: 1, w: 2 });
    push(-250, -210, 1); rect(-60, -90, 120, 90, { wash: '#8a8a8a', washA: 1, w: 2, col: '#2a2a2a' }); rect(-46, -130, 92, 40, { wash: '#2a2a2a', washA: 1, w: 2 }); txt('5¢', 0, -100, 26, { font: 'Osw', col: '#e8e0a0' }); pop();
    if (u < 1) { const sy = -580 - u * 420, h = 400 - u * 0; push(0, 0, 1); ctx.save(); ctx.beginPath(); ctx.rect(-345, -585, 690, 405); ctx.clip(); rect(-345, sy, 690, h, { wash: '#7a7a80', washA: 1, w: 3, col: '#2a2a30' }); for (let i = 0; i < 12; i++) pencil([[-345, sy + 20 + i * 32], [345, sy + 20 + i * 32]], { w: 3, col: '#4a4a50', pass2: false }); ctx.restore(); pop(); }
    if (t > EV.st_give && t < EV.st_open + 0.6) { const w = Math.sin(t * 14); human(-420, -10, 0.95, t, { body: '#1a1a1a', legs: '#1a1a1a', hair: '#6a6a6a', face: 'shock', armL: 'down', armR: 'up', seed: 33630, beard: 1 }); blob([[-380, -330], [-330 + w * 20, -360], [-320 + w * 26, -300], [-372, -290]], { wash: '#ffffff', washA: 1, w: 2, col: '#8a8a8a' }); }
    pop();
  }
  function queue(t) {                                                     // очередь к прилавку на «прилавки!»: люди подходят слева направо
    const q = t > EV.st_stand - 0.2 ? sm(clamp((t - EV.st_stand + 0.2) / 1.0)) : 0; if (q <= 0) return;
    for (let i = 0; i < 4; i++) human(-200 + i * 130 + q * 200, 1390 + (i % 2) * 14, 1.05, t, { body: ['#2a4a7a', '#8a2a3a', '#4a4a4a', '#6a5a2a'][i], legs: '#1a1a1a', hair: ['#1a1008', '#c89a5a', '#3a2a1a', '#8a4a1a'][i], face: 'grin', armL: 'down', armR: i % 2 ? 'up' : 'hold', seed: 33640 + i, long: i % 2, hat: i === 2 ? 'merchant' : undefined });
  }
  function front(t) {                                                     // передний план: латунные стойки с бархатным канатом, ковёр с ар-деко узором
    for (const px of [-120, 380]) { push(px, 1960, 1.4); rect(-14, -320, 28, 320, { wash: '#c8a050', washA: 1, w: 2, col: '#4a2a10' }); ell(0, -330, 30, 30, { wash: '#e8c070', washA: 1, w: 2 }); ell(0, 0, 70, 20, { wash: '#a88040', washA: 1, w: 2 }); pop(); }
    pencil([[-80, 1520], [130, 1600], [340, 1520]], { w: 22, col: '#8a1a22', pass2: false });
  }
  WORLD.stand = (t, u, cat) => {
    lay(12, () => { lobby(t); haze('#5a2a20', 0.12); });
    lay(3, () => { doors(t); });
    lay(1, () => { const fl = rect(-800, 1360, 2700, 700, { wash: '#6a1a22', washA: 1, w: 2, col: '#2a0a0a', key: 33650 }); for (let i = 0; i < 9; i++) poly([[-700 + i * 300, 1460], [-640 + i * 300, 1400], [-580 + i * 300, 1460], [-640 + i * 300, 1520]], { wash: '#c8a050', washA: 0.5, line: false });
      lightPool(880, 1420, 520, 120, 'rgba(255,200,120,1)', 0.25 + up(t) * 0.25); counter(t); queue(t); cat(); castShadow(820, 1640, 260, 110, 0.5, 0.26); });
    lay(0.65, () => { front(t); motes(14, [0, 200, 1100, 1300], '#ffe0a0', t, 33660, { sp: 3, sz: 3, a: 0.3, wob: 10 }); moodDark(700, 1000, 560, 1500, '#100404', 0.35); });
  };
  DIR.stand = {
    outfit: 'waitB', light: { side: 1, rim: '#ffd890' }, grade: ['#ffb070', 0.06],
    act: () => [[S0.stand, 'talk'], [EV.st_rich, 'annoyed'], [EV.st_give, 'shock'], [EV.st_open, 'laugh'], [EV.st_stand, 'proud']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1640, s: 1.12, flip: true, look: t < EV.st_give ? [-0.9, -0.1] : [-0.2, 0.1], hand: t > EV.st_open ? [150, -330] : [120, -230], handF: [-90, -230], prop: t > EV.st_open ? 'bucketP' : null, tailUp: t > EV.st_open }),
    cam: () => [[S0.stand, 700, 1060, 0.22], [EV.st_door, 705, 1080, 0.225], [EV.st_give, 720, 1100, 0.22], [S1.stand, 730, 1120, 0.23]],
    hud: t => infoPlate(t, EV.st_give, S1.stand - 0.1, { kind: 'swap', title: 'ПОПКОРН ПРОДАЮТ', a: 'У ДВЕРЕЙ', b: 'В ФОЙЕ', ia: (s, tt) => INGR_C33.flake(s, tt), ib: (s, tt) => INGR_C33.bucket(s, tt), tb: EV.st_open, y: 780 })
  };
  // переход: киноплёнка — кадр B в рамке с перфорацией въезжает снизу, плёнка тормозит, рамка расходится на весь экран
  TRANS_IN.stand = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), slide = clamp(e / 0.6), open = clamp((e - 0.6) / 0.4), y = 1920 * (1 - sm(slide)), sc = 0.72 + 0.28 * sm(open);
    drawBuf(A, 1, 540, 960, 1, null, 0, -y * 0.25);
    scr(() => { const fw = 1080 * sc, fh = 1920 * sc; ctx.fillStyle = '#121010'; ctx.fillRect(540 - fw / 2 - 90 * (1 - open), y + 960 - fh / 2 - 2000, fw + 180 * (1 - open), fh + 4000);
      ctx.fillStyle = 'rgba(240,230,210,' + (1 - open) + ')'; for (let i = -30; i < 30; i++) { const yy = y + 960 + i * 80 + ((t * 600) % 80) * (1 - slide); ctx.fillRect(540 - fw / 2 - 70, yy, 36, 44); ctx.fillRect(540 + fw / 2 + 34, yy, 36, 44); }
      ctx.save(); ctx.beginPath(); ctx.rect(540 - fw / 2, y + 960 - fh / 2, fw, fh); ctx.clip(); drawBuf(B, sc, 540, 960 + y); ctx.restore(); });
  } };
})();
