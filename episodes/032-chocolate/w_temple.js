/* 032 — `temple`: «Три тысячи лет какао пили: горьким, холодным, с перцем чили. Никаких плиток!»
   Терраса ацтекского дворца на рассвете: озеро Тескоко, дамба, вулкан Попокатепетль дымит, Великий храм с двумя святилищами (красное и синее),
   балюстрада с головами змей, дерево какао в кадке, флажки-перья. Знатная дама льёт шоколад с высоты из кувшина в тыкву — пена; слуга трёт какао на метате;
   воин с копьём. Том — ацтек (aztecA) с чашей-тыквой. По словам: «Три тысячи» — над храмом загорается солнце, плашка 3000 ЛЕТ; «пили» — струя с высоты, пена;
   «горьким» — Том морщится; «холодным» — иней и дрожь; «перцем чили» — слуга бросает в чашу чили, из ушей Тома пар; «Никаких плиток!» — каменная стела
   с плиткой перечёркнута. Главный свет — восходящее солнце справа (лучи, длинные тени), второй — жаровня у слуги.
   Переход В сцену: кадр хука «тает» — край из стекающих капель шоколада ползёт вниз, открывая храм. */
(() => {
  EV.tp_3000 = wtw('s1', 'Три');
  EV.tp_drink = wtw('s1', 'пили:');
  EV.tp_bitter = wtw('s1', 'горьким,');
  EV.tp_cold = wtw('s1', 'холодным,');
  EV.tp_chili = wtw('s1', 'перцем');
  EV.tp_none = wtw('s1', 'Никаких');
  SHAKES.push([EV.tp_chili + 0.35, 0.12, 4], [EV.tp_none + 0.1, 0.1, 3]);
  KEYW.push('пили:', 'чили.');
  Object.assign(PROPS, { gourdP() { push(0, -10, 1); const g = blob([[-60, -20], [60, -20], [50, 20], [0, 44], [-50, 20]], { wash: '#c8341a', washA: 1, w: 2.2, col: '#3a0a04' }); shadeG(g.path, -60, 0, 60, 0, '#3a0a04', 0.5); for (let i = 0; i < 5; i++) pencil([[-44 + i * 22, -8], [-40 + i * 22, 14]], { w: 3, col: '#f2e6c8', pass2: false }); ell(0, -20, 60, 12, { wash: '#c8a07a', washA: 1, w: 1.6, col: '#5a2a10' }); for (let i = 0; i < 5; i++) ell(-34 + i * 17, -24, 10, 6, { wash: '#d8b890', washA: 1, line: false }); pop(); } });
  const sun = t => sm(clamp((t - EV.tp_3000 + 0.4) / 1.4));

  function sky(t) {                                                       // дальний план: рассветное небо, солнце, вулканы с дымом, озеро, дамба, каноэ
    const k = sun(t); vgrad(-700, 900, [lerpC('#3a2a5a', '#f0a068', k), lerpC('#8a5a7a', '#f8d0a0', k), '#f4e0c0']);
    ell(1180, -200 + (1 - k) * 160, 90, 90, { wash: '#fff2c0', washA: 1, w: 1.4 }); glow(1180, -200 + (1 - k) * 160, 380, 'rgba(255,220,150,1)', 0.45 * k);
    for (let i = 0; i < 4; i++) { const x = ((i * 640 + t * 10) % 2700) - 700; blob([[x, -420 + i * 40], [x + 200, -460 + i * 40], [x + 380, -440 + i * 40], [x + 440, -410 + i * 40], [x + 60, -400 + i * 40]], { wash: '#ffe8d0', washA: 0.7, line: false }); }
    for (const [vx, vh, vc] of [[-200, 520, '#6a5a7a'], [260, 380, '#7a6a8a']]) { const v = poly([[vx - 460, 300], [vx - 60, 300 - vh], [vx + 60, 300 - vh], [vx + 460, 300]], { wash: vc, washA: 1, w: 2, col: '#3a2a4a', key: 32401 + vx });
      shadeG(v.path, vx - 460, 0, vx + 460, 0, '#2a1a3a', 0.4); poly([[vx - 100, 300 - vh + 60], [vx - 60, 300 - vh], [vx + 60, 300 - vh], [vx + 100, 300 - vh + 60], [vx + 30, 300 - vh + 40], [vx - 30, 300 - vh + 70]], { wash: '#f8f4f0', washA: 1, w: 1.4 }); }
    for (let i = 0; i < 5; i++) { const q = (t * 0.12 + i / 5) % 1; ell(-200 + q * 160, -240 - q * 360, 50 + q * 90, 36 + q * 50, { wash: '#b8a8b8', washA: 0.5 * (1 - q), line: false }); }
    const lake = rect(-700, 300, 2700, 400, { wash: '#4a8aa8', washA: 1, line: false, key: 32405 }); shadeG(lake.path, 0, 300, 0, 700, '#2a5a7a', 0.5);
    for (let i = 0; i < 12; i++) pencil([[1180 - 200 + i * 12 + Math.sin(t + i) * 14, 320 + i * 28], [1180 + 200 - i * 12 + Math.sin(t + i) * 14, 322 + i * 28]], { w: 4, col: '#fff0c0', a: 0.5 * sun(t) - i * 0.03, pass2: false });
    rect(-700, 420, 2700, 16, { wash: '#a8946a', washA: 1, w: 1.4 }); for (let i = 0; i < 3; i++) { const cx = ((t * 26 + i * 700) % 2600) - 600; push(cx, 520 + i * 50, 0.8); blob([[-90, 0], [90, 0], [70, 20], [-70, 20]], { wash: '#5a3a1a', washA: 1, w: 1.6 }); human(-20, 0, 0.32, t, { body: '#f2ead8', hair: '#1a1008', armL: 'oar', seed: 32406 + i }); pop(); }
  }
  function city(t) {                                                      // средний план: Великий храм с двумя святилищами, ступени, жаровни, дома с плоскими крышами, флаги
    push(560, 760, 1); for (let i = 0; i < 6; i++) { const w = 760 - i * 110, y = -i * 80; const st = rect(-w / 2, y - 80, w, 80, { wash: i % 2 ? '#d8c8a8' : '#e8d8b8', washA: 1, w: 2, col: '#6a5a3a', key: 32410 + i }); shadeG(st.path, -w / 2, 0, w / 2, 0, '#8a7a5a', 0.4); }
    rect(-60, -480, 120, 480, { wash: '#c8b898', washA: 1, w: 1.6, col: '#6a5a3a' }); for (let i = 0; i < 12; i++) pencil([[-60, -40 * i], [60, -40 * i]], { w: 1.4, col: '#8a7a5a', pass2: false });
    for (const [sx, c] of [[-120, '#c8341a'], [120, '#2a6ab8']]) { rect(sx - 70, -620, 140, 140, { wash: c, washA: 1, w: 2.4, col: '#2a1008' }); rect(sx - 30, -560, 60, 80, { wash: '#1a0a04', washA: 1, w: 1.4 }); poly([[sx - 84, -620], [sx, -700], [sx + 84, -620]], { wash: lerpC(c, '#000000', 0.3), washA: 1, w: 2 });
      for (let j = 0; j < 4; j++) ell(sx - 50 + j * 34, -636, 10, 10, { wash: '#f4ecd8', washA: 1, w: 1 }); }
    for (const sx of [-340, 340]) { push(sx, -10, 1); blob([[-30, 0], [-40, -40], [40, -40], [30, 0]], { wash: '#5a4a3a', washA: 1, w: 1.6 }); for (let j = 0; j < 3; j++) { const fy = -40 - ((t * 60 + j * 20) % 60); ell(-10 + j * 10, fy, 10, 18, { wash: '#ff9a30', washA: 0.8, line: false }); } glow(0, -60, 70, 'rgba(255,150,60,1)', 0.4); pop(); }
    pop();
    for (let i = 0; i < 7; i++) { const hx = -380 + i * 230 + (i > 2 ? 380 : 0); if (hx > 200 && hx < 920) continue; push(hx, 800, 0.8); rect(-90, -120, 180, 120, { wash: '#e8dcc0', washA: 1, w: 2, col: '#6a5a3a' }); rect(-24, -70, 48, 70, { wash: '#3a2a1a', washA: 1, w: 1.4 }); rect(-100, -136, 200, 18, { wash: '#a8946a', washA: 1, w: 1.6 }); pop(); }
    for (let i = 0; i < 5; i++) { const fx = -200 + i * 360; push(fx, 700, 0.9); pencil([[0, 0], [0, -200]], { w: 4, col: '#3a2a1a', pass2: false }); const fl = Math.sin(t * 3 + i) * 14; blob([[0, -200], [70 + fl, -190], [60 + fl, -150], [0, -160]], { wash: ['#2ac08a', '#c8341a', '#e8c040'][i % 3], washA: 1, w: 1.4 }); pop(); }
  }
  function terrace(t) {                                                   // ближний план: балюстрада со змеиными головами, кадка с деревом какао, дама льёт шоколад, слуга с метате, воин
    const bl = rect(-700, 1060, 2700, 120, { wash: '#d8c8a0', washA: 1, w: 3, col: '#5a4a2a', key: 32420 }); shadeG(bl.path, 0, 1060, 0, 1180, '#8a7a50', 0.4); for (let i = 0; i < 26; i++) rect(-680 + i * 104, 1080, 80, 80, { wash: '#e8dcc0', washA: 1, w: 1.4, col: '#8a7a50' });
    for (const hx of [-120, 1240]) { push(hx, 1060, 1); const h = blob([[-80, 0], [-90, -100], [-30, -150], [80, -130], [110, -70], [60, -20], [80, 0]], { wash: '#6aa870', washA: 1, w: 2.4, col: '#1a3a1a', key: 32421 + hx }); hatch(h.path, bbOf([[-90, -150], [110, 0]]), { gap: 10, a: 0.3, col: '#1a3a1a', ang: 0.6, key: 32423, w: 1.2 }); ell(20, -100, 14, 12, { wash: '#f8e040', washA: 1, w: 1.4 }); ell(22, -100, 4, 10, { wash: '#000000', washA: 1, line: false }); for (let j = 0; j < 4; j++) poly([[80 - j * 10, -40], [90 - j * 10, -10], [70 - j * 10, -30]], { wash: '#f8f4ec', washA: 1, w: 1 }); pop(); }
    push(-200, 1180, 1); blob([[-110, 0], [-130, -120], [130, -120], [110, 0]], { wash: '#a85a2a', washA: 1, w: 2.4, col: '#3a1408' }); for (let i = 0; i < 6; i++) pencil([[-110 + i * 44, -110], [-100 + i * 44, -10]], { w: 3, col: '#f2e6c8', a: 0.7, pass2: false }); cacaoTree(0, -120, 0.85, t, { key: 32430 }); pop();
    const pour = t > EV.tp_drink - 0.2, wx = 470;
    human(wx, 1240, 1.0, t, { body: '#f8f2e4', legs: '#f8f2e4', long: 1, hair: '#1a1008', face: 'smile', armL: pour ? 'up' : 'hold', armR: 'hold', seed: 32440, trim: '#c8341a' });
    push(wx, 1240, 1); for (let i = 0; i < 5; i++) ell(-30 + i * 15, -310, 6, 6, { wash: '#2aa88a', washA: 1, w: 0.8 }); push(-10, -400, 1); for (let i = 0; i < 4; i++) pencil([[-30 + i * 20, 0], [-40 + i * 24, -60]], { w: 6, col: i % 2 ? '#2ac08a' : '#1a9a5a', pass2: false }); pop(); pop();
    if (pour) { frothJug(wx - 60, 760, 0.55, t, { tilt: -1.9, key: 32441 }); pourStream(wx - 110, 790, wx - 130, 1150, t, { w: 12 }); }
    push(wx - 130, 1180, 1); const g = blob([[-70, -20], [70, -20], [56, 30], [0, 56], [-56, 30]], { wash: '#a8501a', washA: 1, w: 2.4, col: '#3a1408' }); shadeG(g.path, -70, 0, 70, 0, '#3a1408', 0.5); ell(0, -20, 70, 14, { wash: CH.dark, washA: 1, w: 1.6 });
    const fr = pour ? clamp((t - EV.tp_drink) / 1.2) : 0; for (let i = 0; i < 7; i++) ell(-48 + i * 16, -24 - fr * 20 - Math.sin(t * 4 + i) * 3, 12 + fr * 6, 8 + fr * 6, { wash: '#c8a07a', washA: fr, w: 1, col: '#7a4a2a' }); pop();
    const sx = 90; human(sx, 1300, 0.85, t, { body: '#e8d8b8', legs: '#c8b898', hair: '#1a1008', face: t > EV.tp_chili && t < EV.tp_chili + 1 ? 'grin' : 'calm', armL: 'hold', armR: t > EV.tp_chili - 0.1 && t < EV.tp_chili + 0.6 ? 'up' : 'hold', seed: 32450 });
    metate(sx, 1330, 0.7, t, { key: 32451 }); push(sx + 140, 1310, 0.8); blob([[-40, 0], [-50, -40], [50, -40], [40, 0]], { wash: '#5a4a3a', washA: 1, w: 1.6 }); for (let j = 0; j < 3; j++) { const fy = -40 - ((t * 50 + j * 16) % 46); ell(-10 + j * 10, fy, 8, 14, { wash: '#ff8a30', washA: 0.8, line: false }); } glow(0, -50, 60, 'rgba(255,140,50,1)', 0.45); pop();
    for (let i = 0; i < 5; i++) chili(sx - 160 + i * 22, 1330, 0.5, 1.2 + i * 0.2, { green: i % 3 === 0 });
    human(1180, 1230, 0.95, t, { body: '#c8341a', legs: '#f2ead8', hair: '#1a1008', face: 'calm', armL: 'spear', armR: 'down', seed: 32452, trim: '#e8c040' });
  }
  function front(t) {                                                     // у Тома: каменный пол, циновка, корзина с плодами какао, чаши, чили летит в чашу, иней, стела «никаких плиток»
    const fl = rect(-500, 1440, 2200, 520, { wash: '#c8b088', washA: 1, w: 3, col: '#5a4a2a', key: 32460 }); shadeG(fl.path, 0, 1440, 0, 1960, '#6a5a3a', 0.45); for (let i = 0; i < 14; i++) pencil([[-500 + i * 170, 1440], [-560 + i * 190, 1960]], { w: 2, col: '#8a7a50', a: 0.6, pass2: false });
    push(160, 1520, 1); rect(-170, -30, 340, 60, { wash: '#d8b870', washA: 1, w: 2, col: '#6a5a2a' }); hatch(rect(-170, -30, 340, 60, { line: false }).path, bbOf([[-170, -30], [170, 30]]), { gap: 10, a: 0.4, col: '#8a6a2a', ang: 0.8, key: 32461, w: 1.4 });
    blob([[-120, -20], [-130, -110], [-10, -110], [-20, -20]], { wash: '#a8743a', washA: 1, w: 2, col: '#4a2a08' }); cacaoPod(-100, -140, 0.3, t, { rot: 0.6, key: 32462 }); cacaoPod(-40, -150, 0.3, t, { rot: -0.4, col: CH.podR, key: 32463 }); cacaoPod(-70, -120, 0.3, t, { col: '#d8c030', key: 32464 }); pop();
    for (let i = 0; i < 3; i++) { push(1060 + i * 120, 1560 + (i % 2) * 20, 0.7); blob([[-60, -20], [60, -20], [50, 20], [0, 44], [-50, 20]], { wash: ['#c8341a', '#e8c040', '#2a6ab8'][i], washA: 1, w: 2 }); ell(0, -20, 60, 12, { wash: CH.dark, washA: 1, w: 1.4 }); pop(); }
    if (t > EV.tp_chili && t < EV.tp_chili + 0.7) { const q = (t - EV.tp_chili) / 0.7; chili(lerp(170, 700, q), lerp(1180, 1240, q) - Math.sin(q * 3.14) * 220, 0.7, q * 9); }
    if (t > EV.tp_chili + 0.6 && t < EV.tp_none + 0.3) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const q = (t * 1.5 + j / 3) % 1; ell(700 + (i ? 230 : 0) + (i ? 1 : -1) * q * 50, 840 - q * 120, 16 + q * 20, 12 + q * 14, { wash: '#f8f4f0', washA: 0.6 * (1 - q), line: false }); }
    if (t > EV.tp_cold && t < EV.tp_chili) { const q = clamp((t - EV.tp_cold) / 0.4); for (let i = 0; i < 10; i++) { const a = i * 0.628 + t; const r0 = 260 + Math.sin(t * 8 + i) * 10; push(830 + Math.cos(a) * r0, 1100 + Math.sin(a) * r0 * 0.9, q * 0.9, a); for (let j = 0; j < 3; j++) pencil([[0, 0], [Math.cos(j * 2.09) * 18, Math.sin(j * 2.09) * 18]], { w: 3, col: '#c8e8ff', pass2: false }); pop(); } }
    if (t > EV.tp_none - 0.1) { const k = popK(t, EV.tp_none - 0.1, 0.35); push(560, 1170, k * 0.8, -0.05); const st = rect(-110, -160, 220, 200, { wash: '#b8a888', washA: 1, w: 3, col: '#4a3a1a', key: 32470 }); hatch(st.path, bbOf([[-110, -160], [110, 40]]), { gap: 8, a: 0.3, col: '#6a5a3a', ang: 1.1, key: 32471, w: 1.2 });
      chocBar(0, -60, 0.4, t, { cols: 3, rows: 4, key: 32472 }); const x2 = clamp((t - EV.tp_none) / 0.35); if (x2 > 0) { pencil([[-90, -150], [-90 + 180 * x2, -150 + 170 * x2]], { w: 14, col: '#c8241a', pass2: false }); pencil([[90, -150], [90 - 180 * x2, -150 + 170 * x2]], { w: 14, col: '#c8241a', pass2: false }); } hudBox('стела без плиток', -110, -160, 110, 40); pop(); }
  }
  WORLD.temple = (t, u, cat) => {
    lay(20, () => { sky(t); haze('#f8d8b0', 0.08); });
    lay(5, () => { city(t); haze('#f8e0c0', 0.05); });
    lay(2, () => { terrace(t); shaft(1300, -200, 380, 1900, 0.5, 'rgba(255,220,150,1)', 0.18 * sun(t)); lightPool(900, 1200, 400, 80, 'rgba(255,200,130,1)', 0.25); });
    lay(1, () => { lightPool(620, 1470, 760, 140, 'rgba(255,220,160,1)', 0.32); cat(); front(t); castShadow(760, 1450, 340, 180, -0.9, 0.32); });
    lay(0.65, () => { push(-150, 1960, 1.5); for (let i = 0; i < 6; i++) { push(0, 0, 1, -0.9 + i * 0.3); const l = blob([[0, 0], [-40, -160], [0, -340], [40, -160]], { wash: i % 2 ? '#3a7a2a' : '#5a9a3a', washA: 1, w: 2, col: '#143a0a' }); pencil([[0, 0], [0, -320]], { w: 2, col: '#a8d878', a: 0.6, pass2: false }); pop(); } pop();
      push(1260, 1960, 1.5); blob([[-120, 0], [-100, -140], [100, -140], [120, 0]], { wash: '#c8683a', washA: 1, w: 3 }); rect(-110, -100, 220, 20, { wash: '#1a1a1a', washA: 1, line: false }); pop();
      motes(14, [0, 300, 1100, 1400], '#fff0c8', t, 32480, { sp: 2, sz: 3, a: 0.35, wob: 4 }); moodDark(600, 1000, 560, 1500, '#2a1008', 0.3); });
  };
  DIR.temple = {
    outfit: 'aztecA', light: { side: 1, rim: '#ffd8a0' }, grade: ['#ffb070', 0.05],
    act: () => [[S0.temple, 'awe'], [EV.tp_drink, 'grin'], [EV.tp_bitter, 'annoyed'], [EV.tp_cold, 'cold'], [EV.tp_chili, 'shock'], [EV.tp_none, 'smug']],
    pose: (t, u, b) => Object.assign(b, { x: 820, y: 1620, s: 1.14, flip: true, look: t > EV.tp_drink && t < EV.tp_bitter ? [-0.9, -0.4] : t > EV.tp_none ? [-0.8, 0.3] : [-0.3, 0.2], hand: t > EV.tp_bitter && t < EV.tp_none ? [90, -320] : [170, -260], handF: [-90, -230], prop: 'gourdP', propAng: 0,
      squint: t > EV.tp_bitter && t < EV.tp_cold + 0.3, shiver: t > EV.tp_cold && t < EV.tp_chili, tailUp: t > EV.tp_chili && t < EV.tp_none }),
    cam: () => [[S0.temple, 600, 1040, 0.22], [EV.tp_drink, 620, 1060, 0.24], [EV.tp_chili, 640, 1100, 0.26], [S1.temple, 600, 1120, 0.27]],
    hud: t => infoPlate(t, EV.tp_3000 + 0.2, EV.tp_cold, { kind: 'num', title: 'КАКАО', big: '3000 ЛЕТ', sub: 'только пили', y: 740 })
  };
  // переход: кадр хука тает — край из стекающих капель шоколада ползёт вниз, за ним храм
  TRANS_IN.temple = { a: 0.3, b: 0.55, runA: 0.5, fx(k, t, A, B) {
    const e = sm(k), y0 = -200 + e * 2400; drawBuf(B, 1, 540, 960);
    const edge = []; for (let i = 0; i <= 24; i++) { const x = i * 45, d = (Math.sin(i * 2.7) * 0.5 + 0.5) * 220 * (0.4 + e); edge.push([x, y0 + d * (i % 2 ? 1 : 0.35)]); }
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(0, 1920); ctx.lineTo(0, edge[0][1]); edge.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(1080, 1920); ctx.closePath(); ctx.clip(); drawBuf(A, 1, 540, 960); ctx.restore();
      ctx.save(); ctx.strokeStyle = '#3a1a0c'; ctx.lineWidth = 46; ctx.lineJoin = 'round'; ctx.beginPath(); edge.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.strokeStyle = '#7a4024'; ctx.lineWidth = 12; ctx.stroke(); ctx.restore(); });
  } };
})();
