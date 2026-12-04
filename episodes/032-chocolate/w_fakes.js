/* 032 — `fakes`: «Поэтому были и фальшивомонетчики: выедали боб и набивали пустую шкурку глиной!»
   Ночь, глинобитная хижина фальшивомонетчика: светильник-плошка на столе — единственный свет, тени до потолка; полки с горшками, связки кукурузы и чили,
   за окошком — луна и факелы стражи рынка. На столе гигантский боб какао (крупный план), миска мокрой глины, ножик, кучка «готовых» бобов.
   Том — рыночный контролёр (aztecA) с лупой. По словам: «фальшивомонетчики» — из тени выходит хитрый мастер, ухмыляется; «выедали» — ножик
   выскребает мякоть боба, крошки летят; «боб» — пустая шкурка-лодочка; «набивали» — пальцы вминают глину; «шкурку» — шкурку закрывают, как новенькую;
   «глиной!» — Том ломает боб — внутри глина, крошится, табличка ФАЛЬШИВКА. Главный свет — плошка (тёплый круг), второй — холодная луна в окне.
   Переход В сцену: кадр рынка трескается, как скорлупа боба, — половинки разъезжаются, за ними хижина. */
(() => {
  EV.fk_fake = wtw('s3', 'фальшивомонетчики:');
  EV.fk_eat = wtw('s3', 'выедали');
  EV.fk_bean = wtw('s3', 'боб');
  EV.fk_fill = wtw('s3', 'набивали');
  EV.fk_skin = wtw('s3', 'шкурку');
  EV.fk_clay = wtw('s3', 'глиной!');
  SHAKES.push([EV.fk_clay + 0.15, 0.15, 5]);
  KEYW.push('фальшивомонетчики:', 'глиной!');
  const LX = 470, LY = 1250;                                              // светильник-плошка

  function room(t) {                                                      // дальний план: глинобитные стены, окно с луной и факелами стражи, полки, связки кукурузы и чили
    vgrad(-700, 1400, ['#120a08', '#1e120c', '#2a1a10']);
    const w = rect(-700, -300, 2600, 1700, { wash: '#5a3a24', washA: 1, line: false, key: 32701 }); hatch(w.path, bbOf([[-700, -300], [1900, 1400]]), { gap: 12, a: 0.2, col: '#1a0a04', ang: 1.2, key: 32702, w: 1.3 });
    const r = rng(32703); for (let i = 0; i < 40; i++) ell(-600 + r() * 2400, -200 + r() * 1400, 6 + r() * 14, 4 + r() * 8, { wash: '#3a2414', washA: 0.5, line: false });
    push(1040, 300, 1); rect(-170, -230, 340, 300, { wash: '#0a1430', washA: 1, w: 4, col: '#1a0a04' }); ctx.save(); ctx.beginPath(); ctx.rect(-164, -224, 328, 288); ctx.clip();
    vgrad(-230, 70, ['#0a1030', '#1a2450', '#2a2a50']); ell(80, -150, 40, 40, { wash: '#f0ecd0', washA: 1, w: 1.4 }); glow(80, -150, 140, 'rgba(220,230,255,1)', 0.35);
    for (let i = 0; i < 8; i++) rect(-170 + i * 46, 10 - (i % 3) * 30, 42, 60 + (i % 3) * 30, { wash: '#141a34', washA: 1, w: 1 });
    for (let i = 0; i < 2; i++) { const gx = -100 + i * 140 + Math.sin(t * 0.8 + i) * 20; human(gx, 70, 0.34, t, { body: '#1a1a2a', hair: '#0a0a0a', armL: 'spear', armR: 'up', seed: 32704 + i }); for (let j = 0; j < 3; j++) { const fy = -40 - ((t * 60 + j * 14) % 40); ell(gx + 26, fy, 6, 10, { wash: '#ffa040', washA: 0.85, line: false }); } glow(gx + 26, -50, 50, 'rgba(255,150,50,1)', 0.5); }
    ctx.restore(); for (let i = 0; i < 3; i++) pencil([[-170 + i * 170, -230], [-170 + i * 170, 70]], { w: 8, col: '#2a1408', pass2: false }); pop();
    shaft(1000, 330, 200, 900, 0.35, 'rgba(160,190,255,1)', 0.08);
    push(-120, 220, 1); rect(-200, 0, 400, 20, { wash: '#5a3a1a', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) { const px = -160 + i * 80; const pt = shape(spline([[px - 28, 0], [px - 36, -40], [px - 20, -70], [px + 20, -70], [px + 36, -40], [px + 28, 0]], false, 6), { wash: ['#a85a2a', '#c8784a', '#8a4a1a', '#b8683a', '#a85a2a'][i], washA: 1, w: 2, col: '#2a0a04' }); shadeG(pt.path, px - 36, 0, px + 36, 0, '#2a0a04', 0.5); } pop();
    push(-120, 470, 1); rect(-200, 0, 400, 20, { wash: '#5a3a1a', washA: 1, w: 2 }); for (let i = 0; i < 6; i++) { const bx = -170 + i * 66; blob([[bx - 26, 0], [bx - 30, -50], [bx + 30, -50], [bx + 26, 0]], { wash: '#a8743a', washA: 1, w: 1.6 }); for (let j = 0; j < 3; j++) cacaoBean(bx - 12 + j * 12, -56, 0.26, j, { key: 32710 + i * 3 + j }); } pop();
    for (let i = 0; i < 5; i++) { push(380 + i * 70, -150, 1, Math.sin(t * 0.7 + i) * 0.04); pencil([[0, 0], [0, 60]], { w: 2, col: '#8a6a3a', pass2: false }); for (let j = 0; j < 5; j++) chili(Math.sin(j) * 10, 80 + j * 34, 0.5, 3.1 + Math.sin(j + i) * 0.3, { green: false }); pop(); }
    for (let i = 0; i < 3; i++) { push(-460 + i * 110, -100, 1, Math.sin(t * 0.6 + i) * 0.04); pencil([[0, 0], [0, 40]], { w: 2, col: '#8a6a3a', pass2: false }); for (let j = 0; j < 4; j++) ell(-14 + (j % 2) * 28, 80 + Math.floor(j / 2) * 70, 16, 34, { wash: '#e8b030', washA: 1, w: 1.4, col: '#6a4a08' }); pop(); }
  }
  function den(t) {                                                       // средний план: мастер-фальшивомонетчик, мешок «готовых» бобов, жернов, кошка-мышелов
    const on = t > EV.fk_fake - 0.2, k = sm(clamp((t - EV.fk_fake + 0.2) / 0.5));
    push(150 - (1 - k) * 200, 1220, 1); ctx.globalAlpha = 0.3 + 0.7 * k;
    human(0, 0, 1.0, t, { body: '#3a2a20', legs: '#2a1a10', hair: '#0a0604', face: on ? 'grin' : 'calm', armL: t > EV.fk_eat && t < EV.fk_skin + 0.5 ? 'hold' : 'down', armR: t > EV.fk_fill && t < EV.fk_clay ? 'point' : 'hold', seed: 32720, beard: 1 }); ctx.globalAlpha = 1; pop();
    push(-130, 1250, 1); blob([[-80, 0], [-90, -140], [-40, -170], [40, -170], [90, -140], [80, 0]], { wash: '#a8844a', washA: 1, w: 2.4, col: '#3a2408' }); pencil([[-40, -170], [40, -170]], { w: 4, col: '#5a3a1a', pass2: false });
    for (let i = 0; i < 6; i++) cacaoBean(-36 + (i % 3) * 30, -180 - Math.floor(i / 3) * 16, 0.36, i, { key: 32721 + i }); pop();
    push(-300, 1300, 0.8); blob([[-40, 0], [-30, -40], [20, -50], [60, -30], [70, 0]], { wash: '#c8a070', washA: 1, w: 2 }); ell(60, -50, 24, 18, { wash: '#c8a070', washA: 1, w: 2 }); ell(70, -54, 3, 3, { wash: '#000', washA: 1, line: false }); pencil([[-40, -10], [-70, -40 + Math.sin(t * 6) * 10]], { w: 6, col: '#c8a070', pass2: false }); pop();
  }
  function table(t) {                                                     // стол: плошка-светильник, гигантский боб (выскребают, набивают глиной, закрывают), миска глины, ножик, крошки
    const tb = rect(-300, 1300, 1100, 60, { wash: '#6a4224', washA: 1, w: 3, col: '#1a0a04', key: 32730 }); shadeG(tb.path, 0, 1300, 0, 1360, '#1a0a04', 0.5); for (const lx of [-260, 760]) rect(lx, 1360, 30, 140, { wash: '#4a2a14', washA: 1, w: 2 });
    push(LX, LY + 40, 1); blob([[-50, 0], [-40, -30], [40, -30], [50, 0]], { wash: '#b8683a', washA: 1, w: 2, col: '#3a1408' }); const fl = Math.sin(t * 9) * 4; blob([[-8, -30], [0, -80 + fl], [8, -30]], { wash: '#ffd060', washA: 1, line: false }); ell(0, -44, 5, 12, { wash: '#ffffff', washA: 0.9, line: false }); glow(0, -50, 120, 'rgba(255,190,90,1)', 0.7); pop();
    push(640, 1290, 1); blob([[-60, 0], [-70, -50], [70, -50], [60, 0]], { wash: '#8a5a3a', washA: 1, w: 2 }); const cl = blob([[-64, -50], [-30, -70], [30, -66], [64, -50], [0, -40]], { wash: CH.clay, washA: 1, w: 1.6, col: CH.clayD }); hatch(cl.path, bbOf([[-64, -70], [64, -40]]), { gap: 5, a: 0.4, col: CH.clayD, ang: 0.6, key: 32731, w: 1 }); pop();
    const stage = t < EV.fk_eat ? 0 : t < EV.fk_fill ? 1 : t < EV.fk_skin ? 2 : t < EV.fk_clay ? 3 : 4, BX = 250, BY = 1200;
    if (stage < 4) {
      push(BX, BY, 2.6, 0.1); const p = blob([[-36, 0], [-24, -20], [0, -26], [26, -18], [38, 0], [24, 20], [0, 26], [-26, 18]], { wash: CH.bean, washA: 1, w: 1.4, col: CH.beanD, key: 32732 }); shadeG(p.path, 0, 26, 0, -26, CH.beanD, 0.55); pencil([[-16, -14], [10, -18]], { w: 3, col: CH.beanL, a: 0.7, pass2: false });
      if (stage >= 1) { const q = stage === 1 ? clamp((t - EV.fk_eat) / 0.7) : 1; const ins = blob([[-28, -2], [-16, -14], [16, -12], [28, -2], [14, 10], [-14, 10]], { wash: stage >= 2 ? (stage >= 2 && t > EV.fk_fill ? CH.clay : '#2a1208') : lerpC('#7a4a2a', '#2a1208', q), washA: 1, w: 1, col: CH.beanD });
        if (stage === 2 || stage === 3) { const f = stage === 3 ? 1 : clamp((t - EV.fk_fill) / 0.6); hatch(ins.path, bbOf([[-28, -14], [28, 10]]), { gap: 3, a: 0.5 * f, col: CH.clayD, ang: 0.7, key: 32733, w: 0.8 }); } }
      if (stage === 3) { const q = clamp((t - EV.fk_skin) / 0.4); blob([[-34, 0], [-24, -18 * q], [0, -24 * q], [24, -18 * q], [36, 0], [0, 2]], { wash: CH.bean, washA: 1, w: 1.2, col: CH.beanD }); pencil([[-28, 0], [28, 0]], { w: 1.2, col: CH.beanD, a: 0.6 * q, pass2: false }); }
      pop();
      if (stage === 1) { const kn = Math.sin((t - EV.fk_eat) * 14); push(BX + 40 + kn * 20, BY - 40, 1, -0.6 + kn * 0.2); rect(-6, -10, 12, 90, { wash: '#4a2a14', washA: 1, w: 1.4 }); poly([[-8, -10], [0, -90], [8, -10]], { wash: '#c8ccd2', washA: 1, w: 1.4 }); pop();
        for (let i = 0; i < 6; i++) { const q = ((t - EV.fk_eat) * 2 + i / 6) % 1; ell(BX + 20 + Math.cos(i * 1.7) * q * 160, BY - 30 - Math.sin(q * 3.14) * 120 + q * 60, 7, 5, { wash: '#7a4a2a', washA: 1 - q, line: false }); } }
      if (stage === 2) { const q = (t - EV.fk_fill) * 6; push(BX + Math.sin(q) * 14, BY - 50, 1); for (let i = 0; i < 2; i++) blob([[-14 + i * 24, 0], [-10 + i * 24, -60], [6 + i * 24, -62], [10 + i * 24, 0]], { wash: '#c88a6a', washA: 1, w: 1.6, col: '#5a2a14' }); pop(); }
    } else {
      const q = clamp((t - EV.fk_clay) / 0.5); for (const sd of [-1, 1]) { push(BX + sd * (20 + q * 70), BY - q * 30, 2.6, 0.1 + sd * q * 0.5); ctx.save(); ctx.beginPath(); ctx.rect(sd < 0 ? -40 : 0, -30, 40, 60); ctx.clip();
        const p = blob([[-36, 0], [-24, -20], [0, -26], [26, -18], [38, 0], [24, 20], [0, 26], [-26, 18]], { wash: CH.bean, washA: 1, w: 1.4, col: CH.beanD, key: 32734 }); shadeG(p.path, 0, 26, 0, -26, CH.beanD, 0.55);
        const ins = blob([[-30, -2], [-18, -16], [18, -14], [30, -2], [16, 12], [-16, 12]], { wash: CH.clay, washA: 1, w: 1, col: CH.clayD }); hatch(ins.path, bbOf([[-30, -16], [30, 12]]), { gap: 3, a: 0.5, col: CH.clayD, ang: 0.7, key: 32735, w: 0.8 }); ctx.restore(); pop(); }
      for (let i = 0; i < 12; i++) { const r = rng(32736 + i), qq = clamp((t - EV.fk_clay) / 0.9); ell(BX + (r() - 0.5) * 300 * qq, BY - 20 + r() * 120 * qq + qq * qq * 80, 5 + r() * 6, 4 + r() * 4, { wash: i % 2 ? CH.clay : '#d8a87a', washA: 1 - qq * 0.6, line: false }); }
    }
    const r = rng(32750); for (let i = 0; i < 7; i++) cacaoBean(-100 + r() * 180, 1290 + r() * 10, 0.36, r() * 3, { key: 32750 + i });
  }
  function front(t) {                                                     // передний: земляной пол, циновка, горшки, черепки, мышь, сундучок
    const fl = rect(-500, 1440, 2200, 520, { wash: '#4a3020', washA: 1, w: 3, col: '#1a0a04', key: 32760 }); shadeG(fl.path, 0, 1440, 0, 1960, '#120804', 0.5); hatch(fl.path, bbOf([[-500, 1440], [1700, 1960]]), { gap: 12, a: 0.2, col: '#0a0402', ang: 0.2, key: 32761, w: 1.2 });
    push(200, 1520, 1); const m = rect(-200, -24, 400, 60, { wash: '#a88a4a', washA: 1, w: 2, col: '#4a3a1a' }); hatch(m.path, bbOf([[-200, -24], [200, 36]]), { gap: 9, a: 0.4, col: '#5a4a1a', ang: 0.8, key: 32762, w: 1.2 }); pop();
    for (let i = 0; i < 3; i++) { push(1080 + i * 110, 1540 + (i % 2) * 20, 0.8); const pt = shape(spline([[-40, 0], [-50, -60], [-30, -100], [30, -100], [50, -60], [40, 0]], false, 6), { wash: ['#8a4a1a', '#a85a2a', '#6a3a14'][i], washA: 1, w: 2, col: '#1a0804' }); shadeG(pt.path, -50, 0, 50, 0, '#1a0804', 0.5); pop(); }
    for (let i = 0; i < 4; i++) poly([[60 + i * 70, 1600], [90 + i * 70, 1590], [80 + i * 70, 1612]], { wash: '#a85a2a', washA: 1, w: 1 });
    push(440 + Math.sin(t * 2) * 30, 1600, 0.7); ell(0, 0, 30, 16, { wash: '#8a8070', washA: 1, w: 1.4 }); ell(28, -6, 12, 10, { wash: '#8a8070', washA: 1, w: 1.2 }); ell(34, -14, 6, 6, { wash: '#e8b0b0', washA: 1, line: false }); pencil(spline([[-30, 0], [-60, 10], [-80, -6]], false, 5), { w: 2, col: '#8a8070', pass2: false }); pop();
    if (t > EV.fk_clay + 0.1) { const k = popK(t, EV.fk_clay + 0.1, 0.35); push(540, 1070, k, -0.12); rect(-170, -46, 340, 92, { wash: '#f4e6c8', washA: 1, w: 3, col: '#a8201a' }); txt('ФАЛЬШИВКА', 0, 18, 50, { font: 'Osw', col: '#a8201a' }); hudBox('штамп ФАЛЬШИВКА', -170, -46, 170, 46); pop(); }
  }
  WORLD.fakes = (t, u, cat) => {
    lay(12, () => { room(t); haze('#1a0c06', 0.06); });
    lay(3, () => { den(t); });
    lay(1.6, () => { lightPool(LX, LY + 40, 520, 120, 'rgba(255,180,90,1)', 0.45); table(t); });
    lay(1, () => { lightPool(560, 1470, 640, 120, 'rgba(255,170,80,1)', 0.3); cat(); front(t); castShadow(820, 1450, 300, 200, -0.6, 0.4); });
    lay(0.65, () => { push(-170, 1960, 1.5); rect(-90, -300, 180, 300, { wash: '#3a2414', washA: 1, w: 3 }); for (let i = 0; i < 4; i++) pencil([[-90, -260 + i * 70], [90, -260 + i * 70]], { w: 3, col: '#1a0a04', pass2: false }); pop();
      push(1270, 1960, 1.5); blob([[-110, 0], [-120, -160], [-60, -200], [60, -200], [120, -160], [110, 0]], { wash: '#6a4a24', washA: 1, w: 3 }); pop();
      motes(12, [100, 700, 900, 1400], '#ffc880', t, 32770, { sp: 1, sz: 3, a: 0.3, wob: 4 }); moodDark(LX + 100, 1150, 380, 1300, '#050202', 0.6); });
  };
  DIR.fakes = {
    outfit: 'aztecA', light: { side: -1, rim: '#ffb060' }, grade: ['#ff9040', 0.06],
    act: () => [[S0.fakes, 'suspicious'], [EV.fk_fake, 'sideeye'], [EV.fk_eat, 'shock'], [EV.fk_fill, 'suspicious'], [EV.fk_skin, 'annoyed'], [EV.fk_clay, 'laugh']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: [-0.8, 0.3], hand: t > EV.fk_clay - 0.3 ? [330, -370] : [190, -280], handF: [-90, -230], prop: 'magnGP', propAng: 0, tailUp: t > EV.fk_clay }),
    cam: () => [[S0.fakes, 620, 1080, 0.24], [EV.fk_eat, 540, 1120, 0.27], [EV.fk_clay, 580, 1100, 0.27], [S1.fakes, 620, 1110, 0.27]],
    hud: t => infoPlate(t, EV.fk_fill, S1.fakes - 0.15, { kind: 'swap', title: 'БОБ-МОНЕТА', a: 'КАКАО', b: 'ГЛИНА', ia: INGR_C32.bean, ib: INGR_C32.clay, tb: EV.fk_clay, y: 560 })
  };
  // переход: кадр рынка трескается по зигзагу, как скорлупа боба; половинки разъезжаются в стороны, за ними хижина
  TRANS_IN.fakes = { a: 0.25, b: 0.5, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), crack = []; for (let i = 0; i <= 12; i++) crack.push([540 + (i % 2 ? 40 : -40) * (i % 3 ? 1 : 0.5), i * 160]); const off = e * 620;
    drawBuf(B, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); crack.forEach(([x, y]) => ctx.lineTo(x - off, y)); ctx.lineTo(0, 1920); ctx.closePath(); ctx.clip(); drawBuf(A, 1, 540 - off, 960); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.moveTo(1080, 0); crack.forEach(([x, y]) => ctx.lineTo(x + off, y)); ctx.lineTo(1080, 1920); ctx.closePath(); ctx.clip(); drawBuf(A, 1, 540 + off, 960); ctx.restore();
      ctx.save(); ctx.lineWidth = 22; ctx.strokeStyle = '#5a2e14'; ctx.lineJoin = 'round'; for (const sd of [-1, 1]) { ctx.beginPath(); crack.forEach(([x, y], i) => i ? ctx.lineTo(x + sd * off, y) : ctx.moveTo(x + sd * off, y)); ctx.stroke(); } ctx.restore(); });
  } };
})();
