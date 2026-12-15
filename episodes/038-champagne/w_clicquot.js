/* 038 — `clicquot`: «Подозреваемая номер два — вдова Клико. Её стол с дырками выгнал из вина муть.»
   Реймс, 1816: меловой крайер — туннель уходит вглубь, вдоль стен ряды пюпитров с бутылками горлом вниз, свечи в нишах, на мелу — ростомер «опознания».
   Вдова Клико (чёрное платье, белый вдовий чепец) со свечой рассматривает бутылку на просвет; над ней табличка «ПОДОЗРЕВАЕМАЯ №2».
   Перед Томом-погребщиком пюпитр: на «дырками» Том поворачивает бутылки (щёлк-щёлк), на «выгнал» осадок сползает к пробкам,
   на «муть.» Том поднимает бутылку к свече — осадок в горлышке, вино прозрачное. Главный свет — свеча вдовы + фонарь. Плашка «МУТНОЕ → ПРОЗРАЧНОЕ».
   Переход В сцену: бутылки встают в спираль-«ремюаж», крутятся и раскручиваются в новую сцену. */
(() => {
  EV.cq_two = wtw('s5', 'два');
  EV.cq_widow = wtw('s5', 'Клико.');
  EV.cq_table = wtw('s5', 'стол');
  EV.cq_holes = wtw('s5', 'дырками');
  EV.cq_out = wtw('s5', 'выгнал');
  EV.cq_silt = wtw('s5', 'муть.');
  SHAKES.push([EV.cq_two + 0.05, 0.1, 4]);
  KEYW.push('Клико.', 'муть.');
  const siltK = t => sm(clamp((t - EV.cq_holes + 0.1) / (EV.cq_silt - EV.cq_holes + 0.1))), turnK = t => t > EV.cq_holes - 0.1 && t < EV.cq_out + 0.5 ? (t - EV.cq_holes) * 4 : 0;

  function tunnel(t) {                                                    // дальний план: меловой туннель в перспективу, ряды пюпитров, свечи
    vgrad(150, 1700, ['#1a140e', '#3a2e22', '#2a2018']);
    const vp = [560, 820]; for (const sd of [-1, 1]) { const wl = poly([[vp[0] + sd * 90, vp[1] - 120], [vp[0] + sd * 1100, 100], [vp[0] + sd * 1100, 1700], [vp[0] + sd * 90, vp[1] + 120]], { wash: '#a89878', washA: 1, w: 2, col: '#2a2014', key: 39200 + sd });
      shadeG(wl.path, vp[0] + sd * 1100, 0, vp[0] + sd * 90, 0, '#1a120a', 0.65); hatch(wl.path, wl.bb, { gap: 10, a: 0.18, col: '#4a3a24', ang: sd > 0 ? 0.5 : 2.6, key: 39203 + sd, w: 1.1 });
      for (let i = 0; i < 6; i++) { const f = 0.15 + i * 0.15, x = lerp(vp[0] + sd * 1100, vp[0] + sd * 90, f), h = lerp(1600, 240, f), yb = lerp(1700, vp[1] + 120, f);   // пюпитры вдоль стен
        push(x, yb, h / 1600, sd > 0 ? -0.06 : 0.06); for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { ell(sd * (40 + c * 90), -1300 + r * 200, 30, 20, { wash: '#0e2214', washA: 1, w: 1.6, col: '#000000' }); }
        pencil([[sd * 10, -1400], [sd * 300, 0]], { w: 16, col: '#4a3018', pass2: false }); pop(); } }
    const fl = poly([[vp[0] - 90, vp[1] + 120], [vp[0] + 90, vp[1] + 120], [1700, 1700], [-600, 1700]], { wash: '#6a5a44', washA: 1, w: 2, col: '#2a2014', key: 39208 }); shadeG(fl.path, 0, vp[1], 0, 1700, '#2a2014', 0.4);
    ell(vp[0], vp[1], 90, 120, { wash: '#fff0c8', washA: 0.5, line: false }); glow(vp[0], vp[1], 200, 'rgba(255,230,170,1)', 0.35);   // свет в конце туннеля
    for (let i = 0; i < 4; i++) { const f = 0.2 + i * 0.2, cx = lerp(-400, vp[0] - 90, f), cy = lerp(700, vp[1] - 40, f); ell(cx, cy, 5 * (1 - f) + 2, 10 * (1 - f) + 3, { wash: '#ffcf6a', washA: 1, line: false }); glow(cx, cy, 70 * (1 - f) + 20, 'rgba(255,200,120,1)', 0.4); }
  }
  function widow(t) {                                                     // вдова Клико со свечой, ростомер, табличка «подозреваемая №2»
    push(330, 1000, 1); for (let i = 0; i < 6; i++) { pencil([[-150, i * 70], [150, i * 70]], { w: 2.4, col: '#3a2e1e', a: 0.6, pass2: false }); txt(String(180 - i * 10), -170, i * 70 + 6, 18, { font: 'Osw', col: '#3a2e1e', align: 'center' }); } pop();   // ростомер на мелу
    const insp = t > EV.cq_widow - 0.2; human(360, 1400, 0.98, t, { body: '#1a1418', bodyD: '#08060a', legs: '#1a1418', hair: '#8a8a8a', face: t > EV.cq_silt ? 'smile' : 'calm', armL: insp ? 'up' : 'hold', armR: 'hold', prop: 'candle', hat: 'scarf', hatCol: '#f4f0e8', seed: 39220, long: 1, flip: -1 });
    if (insp) { push(292, 1120, 0.3, 0.5); champBottle(0, 0, 1, t, { key: 39221, label: false, clear: 1, silt: 0.2 + siltK(t) * 0.75 }); pop(); }
    glow(440, 1120, 160, 'rgba(255,210,130,1)', 0.5);
    const pk = popK(t, EV.cq_two - 0.05, 0.35); if (pk > 0) { push(390, 960, pk * 0.82); rect(-130, -40, 260, 70, { wash: '#f4ecd8', washA: 1, w: 2.4, col: '#2a1a0a' }); rect(-124, -34, 248, 58, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: '#a8241e' });
      txt('ПОДОЗРЕВАЕМАЯ №2', 0, -2, fitSize('ПОДОЗРЕВАЕМАЯ №2', 26, 'Osw', 230), { font: 'Osw', col: '#a8241e', align: 'center' }); txt('вдова Клико', 0, 22, 18, { font: 'Hand', col: '#2a1a0a', align: 'center' }); hudBox('табличка подозреваемая', -130, -40, 130, 30); pop(); }
  }
  function rack(t) {                                                      // пюпитр перед Томом и ящик с бутылками
    riddleRack(540, 1530, 0.5, t, { key: 39240, turn: turnK(t), silt: siltK(t) });
    push(250, 1560, 1); const bx = rect(-150, -120, 300, 120, { wash: '#8a5a2e', washA: 1, w: 3, col: '#2a1808', key: 39260 }); shadeG(bx.path, -150, 0, 150, 0, '#2a1808', 0.4); hatch(bx.path, bx.bb, { gap: 30, a: 0.25, col: '#2a1808', ang: 0, key: 39261, w: 2 });
    for (let i = 0; i < 5; i++) { push(-110 + i * 55, -100, 0.22, -0.1 + i * 0.05); champBottle(0, 0, 1, t, { key: 39262 + i, label: false, cork: 1 }); pop(); } txt('REIMS 1816', 0, -50, 24, { font: 'Osw', col: '#f0e0b8', align: 'center' }); hudBox('ящик REIMS', -100, -70, 100, -30); pop();
  }
  function front(t) {                                                     // передний план: фонарь, край мелового столба, капли с потолка
    const cl = blob(spline([[1100, -100], [1160, 600], [1140, 1300], [1180, 2000], [1500, 2000], [1500, -100]], false, 10), { wash: '#8a7a5a', washA: 1, w: 3, col: '#1a120a', key: 39280 }); shadeG(cl.path, 1100, 0, 1400, 0, '#1a120a', 0.6); hatch(cl.path, cl.bb, { gap: 12, a: 0.25, col: '#3a2e1a', ang: 0.7, key: 39281, w: 1.4 });
    push(-60, 1500, 1.1); pencil([[0, -500], [0, -330]], { w: 4, col: '#2a2a2a', pass2: false }); const ln = rect(-40, -330, 80, 120, { wash: '#2a2a2a', washA: 1, w: 3, col: '#000000' }); rect(-30, -320, 60, 100, { wash: '#ffd890', washA: 0.85, line: false }); glow(0, -270, 180, 'rgba(255,210,130,1)', 0.45); pop();
    for (let i = 0; i < 5; i++) { const r = rng(39285 + i), ph = (t * 0.7 + r()) % 1; ell(200 + r() * 800, 200 + ph * 1600, 3, 6, { wash: '#e8f0f0', washA: 0.6 * (1 - ph), line: false }); }
  }
  WORLD.clicquot = (t, u, cat) => {
    lay(10, () => { tunnel(t); motes(20, [0, 400, 1100, 1500], '#ffe8c0', t, 39290, { sp: 2, sz: 2.4, a: 0.4, wob: 12 }); });
    lay(3, () => { widow(t); haze('#1a120a', 0.06); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#7a6a50', washA: 1, w: 2, col: '#2a2014', key: 39295 }); hatch(fl.path, fl.bb, { gap: 24, a: 0.16, col: '#3a2e1e', ang: 0.04, key: 39296, w: 2 });
      lightPool(560, 1560, 600, 130, 'rgba(255,214,150,1)', 0.4); rack(t); cat(); castShadow(820, 1660, 240, 120, 0.4, 0.28); });
    lay(0.7, () => { front(t); moodDark(560, 1050, 560, 1400, '#060402', 0.4); });
  };
  DIR.clicquot = {
    outfit: 'caveA', light: { side: -1, rim: '#ffd890' }, grade: ['#ffd8a0', 0.06],
    act: () => [[S0.clicquot, 'suspicious'], [EV.cq_widow, 'sideeye'], [EV.cq_holes, 'determined'], [EV.cq_silt, 'surprised']],
    pose: (t, u, b) => { const turn = t > EV.cq_holes - 0.15 && t < EV.cq_out + 0.4, hold = t > EV.cq_out + 0.4, tk = turnK(t);
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: turn ? [-0.8, 0.2] : hold ? [-0.2, -0.6] : t > EV.cq_two - 0.1 ? [-0.8, -0.2] : [-0.4, 0],
        hand: turn ? [215, -300 + Math.sin(tk * 3) * 18] : hold ? [110, -420] : [140, -260], handF: turn ? [-90, -280] : [-120, -205], prop: hold ? 'bottleOld' : undefined, propAng: hold ? 2.9 : 0, tailUp: t > EV.cq_silt }); },
    hud: t => { infoPlate(t, EV.cq_out - 0.1, S1.clicquot - 0.05, { kind: 'swap', title: 'ВИНО ПОСЛЕ ПЮПИТРА', a: 'МУТНОЕ', b: 'ПРОЗРАЧНОЕ',
      ia: (s, tt) => champBottle(0, 34, 0.11, tt, { clear: 1, label: false, foil: false, silt: 0, key: 39297 }), ib: (s, tt) => champBottle(0, 34, 0.11, tt, { clear: 1, label: false, foil: false, key: 39298 }), tb: EV.cq_silt }); },
    cam: () => [[S0.clicquot, 600, 1190, 0.29], [EV.cq_widow, 590, 1180, 0.29], [EV.cq_holes, 620, 1200, 0.3], [S1.clicquot, 630, 1190, 0.31]]
  };
  TRANS_IN.clicquot = { a: 0.2, b: 0.6, runA: 1, fx(k, t, A, B) {         // бутылки встают в спираль «ремюажа», проворачиваются и раскручиваются в погреб Реймса
    drawBuf(k < 0.5 ? A : B, 1, 540, 960); const c = Math.sin(k * Math.PI);
    scr(() => { ctx.fillStyle = `rgba(14,10,6,${0.4 * c})`; ctx.fillRect(0, 0, 1080, 1920);
      for (let i = 0; i < 24; i++) { const f = i / 24, an = f * 6.28 * 2 + k * 5, rr = (1 - c) * 900 + 120 + f * 700 * c; push(540 + Math.cos(an) * rr, 960 + Math.sin(an) * rr * 1.2, 0.5 + f * 0.4, an + Math.PI / 2);
        champBottle(0, 280, 1, t, { key: 39300 + i, label: i % 3 ? false : 'CLICQUOT', cork: 1 }); pop(); } });
  } };
})();
