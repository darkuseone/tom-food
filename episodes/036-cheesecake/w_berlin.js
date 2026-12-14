/* 036 — `berlin`: «Дрожь появилась в 1969-м: кондитер из Кобе попробовал в Берлине немецкий творожный пирог.»
   Слой 1969 (творог + взбитые белки): Том-кондитер из Кобе (итамаэ в белой куртке с хатимаки) сидит в берлинской кондитерской-кафе: окно в снежный вечер с телебашней-шаром, золотые буквы KONDITOREI
   на стекле, кружевная занавеска, деревянные панели, подвесные лампы со стеклянными абажурами, зеркало, витрина с пирогами, мраморный столик и венские стулья. «Дрожь» — на тарелке кусок творожного
   пирога подрагивает; «кондитер из Кобе» — над Томом выскакивает табличка города; «попробовал» — Том подносит вилку ко рту, глаза расширяются (!); «в Берлине» — плашка на окне; «немецкий творожный пирог» —
   Том достаёт блокнот и зарисовывает: пирог → пена из белков, карандаш царапает. Официантка в белом фартуке несёт поднос. Главный свет — подвесные лампы (тёплый), второй — снег в окне (синий).
   Переход В сцену: «жалюзи» — горизонтальные планки-ламели переворачиваются волной сверху вниз, на обороте — новая сцена. */
(() => {
  EV.br_tremor = wtw('s2', 'Дрожь');
  EV.br_year = wtw('s2', '1969-м:');
  EV.br_baker = wtw('s2', 'кондитер');
  EV.br_tried = wtw('s2', 'попробовал');
  EV.br_berlin = wtw('s2', 'Берлине');
  EV.br_pie = wtw('s2', 'пирог.');
  SHAKES.push([EV.br_tried + 0.2, 0.1, 3]);
  KEYW.push('Берлине', 'пирог.');
  const eatK = t => sm(clamp((t - EV.br_tried) / 0.4)) * (1 - sm(clamp((t - EV.br_tried - 1.1) / 0.4)));
  const noteK = t => sm(clamp((t - EV.br_pie + 0.4) / 0.5));

  function street(t) {                                                    // дальний план: снежные сумерки Берлина, телебашня с шаром, дома с окнами, фонарь, снег
    vgrad(-700, 1600, ['#1a2a48', '#3a4a6a', '#9aa0b8']);
    for (let i = 0; i < 30; i++) { const q = rng(36601 + i); ell(-300 + q() * 1700, -500 + q() * 600, 1.5, 1.5, { wash: '#fff4d0', washA: 0.4 + 0.4 * Math.sin(t * 2 + i), line: false }); }
    for (const [bx, bw, bh] of [[-120, 260, 560], [160, 200, 480], [720, 240, 520], [980, 280, 600], [1280, 200, 460]]) { const p = rect(bx, 900 - bh, bw, bh, { wash: '#4a5068', washA: 1, w: 2.6, col: '#12182a', key: 36610 + bx }); shadeG(p.path, bx, 900 - bh, bx + bw, 900, '#12182a', 0.5); windows(bx + 8, 900 - bh + 14, bw - 16, bh - 28, 5, Math.floor(bh / 38), bx, 0.5); poly([[bx - 10, 900 - bh], [bx + bw + 10, 900 - bh], [bx + bw / 2, 900 - bh - 60]], { wash: '#2a2e44', washA: 1, w: 2.4, col: '#12182a', key: 36620 + bx }); }
    push(520, 900, 1); poly([[-12, 0], [12, 0], [6, -560], [-6, -560]], { wash: '#8a90a8', washA: 1, w: 2.2, col: '#12182a', key: 36630 }); poly([[-26, 0], [26, 0], [10, -200], [-10, -200]], { wash: '#9aa0b8', washA: 1, w: 2.2, col: '#12182a', key: 36631 });                   // телебашня
    const sp = ell(0, -440, 66, 66, { wash: '#c8ccd8', washA: 1, w: 3, col: '#12182a', key: 36632 }); shadeG(sp.path, -60, -500, 60, -380, '#12182a', 0.4); for (let i = 0; i < 6; i++) pencil([[-60, -440 + (i - 2.5) * 20], [60, -440 + (i - 2.5) * 20]], { w: 1.4, col: '#6a7088', a: 0.55, pass2: false }); pencil([[6, -560], [2, -700]], { w: 3, col: '#c8ccd8', pass2: false }); glow(0, -704, 30, 'rgba(255,70,70,1)', 0.5 * (0.6 + 0.4 * Math.sin(t * 4))); glow(0, -440, 110, 'rgba(255,240,200,1)', 0.12); pop();
    push(1100, 900, 1); pencil([[0, 0], [0, -300]], { w: 6, col: '#1a1a26', pass2: false }); pencil([[0, -300], [40, -320]], { w: 5, col: '#1a1a26', pass2: false }); glow(44, -316, 90, 'rgba(255,220,150,1)', 0.45); pop();
    motes(60, [-200, -300, 1300, 900], '#ffffff', t, 36640, { sp: 3.4, vx: -0.6, sz: 4, a: 0.85, wob: 16 }); haze('#9aa0b8', 0.1);
  }
  function hall(t) {                                                      // средний план: панели, обои, окно с занавеской и надписью, зеркало, рамки, лампы, полки с чашками
    rect(-300, 360, 1800, 1100, { wash: '#8a4a3a', washA: 1, w: 3, col: '#2a1008', key: 36650 });
    for (let c = 0; c < 17; c++) for (let r = 0; r < 6; r++) { const x = -300 + c * 106, y = 380 + r * 96; pencil([[x + 53, y + 10], [x + 80, y + 48], [x + 53, y + 86], [x + 26, y + 48], [x + 53, y + 10]], { w: 1.4, col: '#c8886a', a: 0.4, pass2: false }); }
    rect(-300, 960, 1800, 520, { wash: '#4a2a1a', washA: 1, w: 3, col: '#1a0a04', key: 36651 }); for (let i = 0; i < 12; i++) rect(-300 + i * 150, 984, 130, 440, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#2a1408', a: 0.8 });
    push(700, 540, 1); const win = rect(-300, -160, 600, 560, { wash: '#101a3a', washA: 1, w: 7, col: '#3a2010', key: 36652 }); ctx.save(); ctx.beginPath(); ctx.rect(-300, -160, 600, 560); ctx.clip(); ctx.translate(0, 300); ctx.scale(0.62, 0.62); ctx.translate(-520, -900); street(t); ctx.restore();
    pencil([[0, -160], [0, 400]], { w: 7, col: '#3a2010', pass2: false }); pencil([[-300, 120], [300, 120]], { w: 7, col: '#3a2010', pass2: false }); txt('KONDITOREI', 0, -80, 66, { font: 'Osw', col: '#e8c860', align: 'center' });
    for (const sd of [-1, 1]) { const cu = poly([[sd * 300, -160], [sd * 120, -160], [sd * 160, 200], [sd * 300, 400]], { wash: '#f4ecd8', washA: 0.5, w: 1.6, col: '#8a7a5a', key: 36653 + sd }); for (let i = 0; i < 8; i++) pencil(spline([[sd * (300 - i * 24), -150], [sd * (290 - i * 24) + 6, 100], [sd * (300 - i * 24), 380]], false, 6), { w: 1.2, col: '#8a7a5a', a: 0.4, pass2: false }); } pop();
    push(180, 700, 1); const mir = ell(0, 0, 120, 170, { wash: '#a8c0cc', washA: 1, w: 6, col: '#5a3a14', key: 36660 }); shadeG(mir.path, -100, -150, 100, 150, '#4a6a7a', 0.45); pencil([[-60, -90], [20, 60]], { w: 8, col: '#ffffff', a: 0.3, pass2: false }); pop();
    for (const [fx, fy, fw, fh] of [[1010, 520, 150, 190], [1010, 780, 190, 130]]) { rect(fx, fy, fw, fh, { wash: '#e8dcc0', washA: 1, w: 5, col: '#5a3a14', key: 36670 + fy }); rect(fx + 14, fy + 14, fw - 28, fh - 28, { wash: '#8aa0b0', washA: 1, w: 1.6, col: '#3a2a14' }); }
    for (const lx of [340, 1000]) { const sw = Math.sin(t * 1.3 + lx) * 0.03; push(lx, 360, 1, sw); pencil([[0, -100], [0, 80]], { w: 2.4, col: '#1a1008', pass2: false }); const gl = blob([[-60, 80], [-70, 140], [-44, 190], [44, 190], [70, 140], [60, 80]], { wash: '#f4d890', washA: 0.95, w: 2.6, col: '#5a3a08', key: 36680 + lx }); shadeG(gl.path, 70, 140, -60, 140, '#7a4a08', 0.4); glow(0, 150, 230, 'rgba(255,200,110,1)', 0.4); pop(); }
  }
  function display(t) {                                                   // витрина: стекло, полки с целыми пирогами и кусками, табличка Käsekuchen, официантка с подносом
    push(1010, 1440, 1); const cs = rect(-190, -280, 380, 280, { wash: '#6a3a22', washA: 1, w: 3.2, col: '#1a0a04', key: 36700 }); shadeG(cs.path, 0, -280, 0, 0, '#1a0a04', 0.45); rect(-180, -540, 360, 270, { wash: '#cfe8f4', washA: 0.2, w: 3.4, col: '#8ab0c8', key: 36701 });
    for (let r = 0; r < 3; r++) { rect(-176, -300 - r * 90, 352, 6, { wash: '#a8c0d0', washA: 0.9, w: 1.4 }); for (let i = 0; i < 3; i++) { push(-110 + i * 110, -304 - r * 90, 0.22); cakeSlab(0, 0, 1, 0, { key: 36710 + r * 4 + i, crumb: 0 }); pop(); } }
    rect(-90, -588, 180, 44, { wash: '#fff4e0', washA: 1, w: 2, col: '#3a2410' }); txt('Käsekuchen', 0, -556, 34, { font: 'Hand', col: '#2a1a0a', align: 'center' }); pop();
    const wx = 1070 - 150 * (0.5 + 0.5 * Math.sin(t * 0.7)); human(wx, 1450, 0.85, t, { body: '#2a2a3a', legs: '#1a1a24', hair: '#6a3a1a', face: 'smile', armL: 'hold', armR: 'down', seed: 36720, flip: -1 });
    push(wx - 30, 1450 - 190 * 0.85, 0.85); ell(0, 6, 48, 8, { wash: '#c8c8d0', washA: 1, w: 1.6, col: '#3a3a44' }); rect(-22, -26, 20, 24, { wash: '#fff8ec', washA: 1, w: 1.6, col: '#3a2a1a' }); ell(-12, -26, 10, 3, { wash: '#4a2a14', washA: 1, w: 1 }); pop();
  }
  function table(t) {                                                     // главный план: мраморный столик, тарелка с куском пирога (подрагивает), чашка, вилка, блокнот; венский стул
    const tr = Math.max(0, t - EV.br_tremor) < 1.4 ? Math.sin(t * 16) * 0.04 * Math.exp(-(t - EV.br_tremor) * 1.8) : 0;
    push(520, 1560, 1.15); ell(0, 70, 230, 26, { wash: '#000000', washA: 0.3, line: false }); pencil([[0, -10], [0, 70]], { w: 22, col: '#2a1a12', pass2: false }); pencil([[-80, 70], [0, 40], [80, 70]], { w: 14, col: '#2a1a12', pass2: false });
    const tp = ell(0, -20, 240, 38, { wash: '#f0ece4', washA: 1, w: 3.4, col: '#4a3a2a', key: 36730 }); shadeG(tp.path, -200, -40, 200, 0, '#8a8478', 0.4); for (let i = 0; i < 6; i++) pencil(spline([[-180 + i * 60, -26], [-150 + i * 60, -18], [-170 + i * 60, -8]], false, 6), { w: 1.2, col: '#9a948a', a: 0.5, pass2: false });
    ell(-30, -26, 90, 20, { wash: '#ffffff', washA: 1, w: 2.4, col: '#6a5a4a' });                                           // тарелка
    push(-30, -34, 0.34, tr); cakeSlab(0, 0, 1, t, { key: 36740, wob: 0, cut: eatK(t) > 0.3 ? 0 : 0 }); pop();                // кусок пирога
    rect(110, -52, 56, 36, { wash: '#fff8ec', washA: 1, w: 2.2, col: '#3a2a1a', key: 36750 }); ell(138, -52, 28, 7, { wash: '#4a2a14', washA: 1, w: 1.4 }); ell(170, -36, 12, 14, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#fff8ec' });
    for (let k = 0; k < 2; k++) { const q = (t * 0.7 + k / 2) % 1; pencil(spline([[130 + k * 10, -62 - q * 60], [138 + Math.sin(t * 2 + k) * 8, -92 - q * 60], [130 + k * 10, -122 - q * 60]], false, 6), { w: 3, col: '#ffffff', a: 0.4 * (1 - q), pass2: false }); }
    const nb = noteK(t); if (nb > 0) { push(-210, -34, 1, -0.1); poly([[-60, 0], [60, 0], [74, -64], [-46, -64]], { wash: '#fff6dc', washA: 1, w: 2.2, col: '#5a4018', key: 36760 }); const wr = clamp((t - EV.br_pie) / 0.8); for (let i = 0; i < 3; i++) pencil([[-40 + i * 4, -50 + i * 14], [-40 + i * 4 + 70 * clamp(wr * 3 - i), -50 + i * 14 - 2]], { w: 2, col: '#2a1a0a', a: 0.8, pass2: false }); ell(30, -26, 12 * wr, 12 * wr, { wash: '#ffffff', washA: 0.9, w: 1.4, col: '#8a7a50' }); pop(); }
    pop();
    push(980, 1620, 1.2); pencil(spline([[-60, -250], [-70, -120], [-50, 0]], false, 8), { w: 10, col: '#4a2a14', pass2: false }); pencil(spline([[60, -250], [70, -120], [50, 0]], false, 8), { w: 10, col: '#4a2a14', pass2: false }); ell(0, -130, 70, 18, { wash: '#8a5a30', washA: 1, w: 2.4, col: '#2a1408' }); pencil([[-60, -250], [60, -250]], { w: 10, col: '#4a2a14', pass2: false }); pop();
  }
  function front(t) {                                                     // передний план: вешалка с пальто и шляпой, снег на подоконнике, блики
    push(-10, 1900, 1.25); pencil([[0, 0], [0, -520]], { w: 12, col: '#1a0a04', pass2: false }); for (const [hx, hy] of [[-50, -480], [50, -440], [-40, -380]]) pencil([[0, hy], [hx, hy - 24]], { w: 8, col: '#1a0a04', pass2: false });
    poly([[-60, -470], [60, -440], [70, -200], [-50, -190]], { wash: '#3a3a4a', washA: 0.95, w: 2.4, col: '#0a0a14', key: 36780 }); ell(-30, -500, 46, 12, { wash: '#2a2a34', washA: 1, w: 2 }); rect(-52, -540, 44, 40, { wash: '#2a2a34', washA: 1, w: 2 }); pop();
    for (let i = 0; i < 10; i++) { const q = (t * 0.25 + i / 10) % 1; ell(60 + ((i * 163) % 1000), 250 + q * 1300, 3, 3, { wash: '#ffffff', washA: 0.6, line: false }); }
  }
  WORLD.berlin = (t, u, cat) => {
    lay(18, () => { rect(-300, 360, 1900, 1100, { wash: '#8a4a3a', washA: 1, line: false }); });
    lay(4, () => { hall(t); display(t); });
    lay(1.5, () => { rect(-300, 1540, 1900, 700, { wash: '#7a5a42', washA: 1, w: 3, col: '#1a0a04', key: 36790 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) if ((r + c) % 2) rect(-300 + c * 220, 1540 + r * 140, 220, 140, { wash: '#f0e4cc', washA: 0.2, line: false }); lightPool(520, 1560, 560, 110, 'rgba(255,190,100,1)', 0.35); table(t); });
    lay(1, () => { cat(); castShadow(790, 1670, 250, 110, 0.45, 0.24); });
    lay(0.65, () => { front(t); motes(12, [0, 200, 1100, 1500], '#ffe0a0', t, 36800, { sp: 2, sz: 3, a: 0.28, wob: 8 }); moodDark(560, 1000, 560, 1500, '#0a0610', 0.4); });
  };
  DIR.berlin = {
    outfit: 'itaA', light: { side: -1, rim: '#ffc070' }, grade: ['#ffb070', 0.05],
    act: () => [[S0.berlin, 'talk'], [EV.br_baker, 'smug'], [EV.br_tried, 'awe'], [EV.br_tried + 0.6, 'shock'], [EV.br_berlin, 'grin'], [EV.br_pie, 'proud']],
    pose: (t, u, b) => { const e = eatK(t), nb = noteK(t); const hx = lerp(195, 85, e) * (1 - nb) + 150 * nb, hy = (lerp(-235, -335, e)) * (1 - nb) + -220 * nb + (nb > 0.5 ? Math.sin(t * 20) * 6 : 0);
      return Object.assign(b, { x: 790, y: 1670, s: 1.16, flip: true, look: [-0.5, 0.3], hand: [hx, hy], handF: [-105, -235], squint: e > 0.9, tailUp: t > EV.br_tried + 0.4 }); },
    afterCat: (t, u, P) => { const e = eatK(t), nb = noteK(t), hx = P.x - (lerp(195, 85, e) * (1 - nb) + 150 * nb) * P.s, hy = P.y + ((lerp(-235, -335, e)) * (1 - nb) - 220 * nb) * P.s;
      if (nb < 0.5) { push(hx, hy, P.s * 0.9, 3.14 - 0.7); pencil([[0, -40], [0, 110]], { w: 7, col: CK.steel, pass2: false }); for (const k of [-9, -3, 3, 9]) pencil([[k, -40], [k, -76]], { w: 3, col: CK.steel, pass2: false }); if (e < 0.9) poly([[-12, -78], [12, -78], [10, -96], [-10, -96]], { wash: CK.sp, washA: 1, line: false }); pop(); }
      else { push(hx, hy, P.s * 0.9, 1.3); pencil([[0, 0], [0, 90]], { w: 8, col: '#e8c040', pass2: false }); pop(); }
      if (t > EV.br_tried + 0.35 && t < EV.br_tried + 1.2) { const k = popK(t, EV.br_tried + 0.35, 0.3); push(P.x - 20 * P.s, P.y - 470 * P.s, k); txt('!', 0, 0, 90, { font: 'Osw', col: '#e8402a', align: 'center' }); pop(); } },
    hud: t => infoPlate(t, EV.br_berlin - 0.1, S1.berlin - 0.05, { kind: 'list', title: 'НЕМЕЦКИЙ ПИРОГ', rows: [['творог', 'основа', '#f4ecd0'], ['белки', 'взбиты отдельно', '#e8a0b0']], y: 560 }),
    cam: () => [[S0.berlin, 640, 1130, 0.25], [EV.br_tried, 600, 1170, 0.27], [EV.br_pie - 0.3, 620, 1140, 0.29], [S1.berlin, 630, 1130, 0.3]]
  };
  // переход «жалюзи»: горизонтальные планки переворачиваются волной сверху вниз; на оборотной стороне — новая сцена
  TRANS_IN.berlin = { a: 0.15, b: 0.6, runA: 0.4, fx(k, t, A, B) {
    const N = 16, sh = 2100 / N;
    scr(() => { for (let i = 0; i < N; i++) { const p = clamp((k * 1.5 - i * 0.045) / 0.55), y0 = -80 + i * sh, cy = y0 + sh / 2, ang = p * 3.14159, sy = Math.max(0.02, Math.abs(Math.cos(ang))), src = p < 0.5 ? A : B;
      ctx.save(); ctx.beginPath(); ctx.rect(0, y0, 1080, sh + 1); ctx.clip(); ctx.translate(0, cy); ctx.scale(1, sy); ctx.translate(0, -cy); drawBuf(src, 1, 540, 960); ctx.restore();
      if (p > 0.05 && p < 0.95) { ctx.fillStyle = 'rgba(20,10,6,' + (0.5 * Math.sin(ang)) + ')'; ctx.fillRect(0, cy - sh / 2 * sy, 1080, sh * sy); ctx.strokeStyle = 'rgba(240,230,210,' + (0.7 * Math.sin(ang)) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, cy - sh / 2 * sy); ctx.lineTo(1080, cy - sh / 2 * sy); ctx.stroke(); } } });
  } };
})();
