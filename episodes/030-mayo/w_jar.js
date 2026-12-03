/* 030 — `jar`: «1913-й, Нью-Йорк. Лавочник Хельман разливает майонез жены по банкам с синей лентой.»
   Деликатесная лавка на Коламбус-авеню, утро: витрина с золотыми буквами DELICATESSEN, за стеклом — улица с трамваем, конкой и газетчиком;
   полки до потолка с банками, сырами, колбасами на крюках, весы, кассовый аппарат, бочка огурцов. Жена лавочника взбивает майонез в большой миске,
   покупатели в очереди (дама в шляпе, рабочий, мальчишка). Том — продавец (полосатая рубаха, нарукавники; butchA) за прилавком с черпаком.
   По словам: «1913-й» — звонок кассы, табличка года; «Нью-Йорк» — за окном звенит трамвай; «Хельман» — вывеска над прилавком; «разливает» — Том
   наполняет банки, конвейер банок едет по прилавку; «жены» — жена поднимает миску, гордо; «банкам» — банки встают рядом; «синей лентой» — на банки
   наклеиваются синие ленты, очередь тянет руки. Главный свет — утреннее окно-витрина (тёплый пучок), второй — зелёная лампа над кассой.
   Переход В сцену: широкая этикетка с синей лентой обворачивает кадр — полоса проезжает по экрану. */
(() => {
  EV.jr_year = wtw('s6', '1913-й,');
  EV.jr_ny = wtw('s6', 'Нью-Йорк.');
  EV.jr_hell = wtw('s6', 'Хельман');
  EV.jr_pour = wtw('s6', 'разливает');
  EV.jr_wife = wtw('s6', 'жены');
  EV.jr_jars = wtw('s6', 'банкам');
  EV.jr_ribbon = wtw('s6', 'синей');
  SHAKES.push([EV.jr_year + 0.05, 0.1, 3]);
  KEYW.push('синей', 'лентой.');

  function street(t) {                                                    // улица за витриной: дома из бурого камня, трамвай, конка, газетчик, пешеходы
    vgrad(-400, 900, ['#c8d8e8', '#e8e0d0']); for (let i = 0; i < 6; i++) { const x = -500 + i * 360; rect(x, -400, 330, 900, { wash: ['#8a5a3a', '#7a4a34', '#9a6a4a'][i % 3], washA: 1, w: 2, col: '#3a2010' }); windows(x + 20, -360, 290, 700, 4, 6, 30801 + i, 0.3, '#f8e8c0', '#c8d8e8', 0.8); }
    rect(-600, 500, 2400, 300, { wash: '#8a8478', washA: 1, line: false }); for (let i = 0; i < 2; i++) pencil([[-600, 620 + i * 40], [1800, 620 + i * 40]], { w: 4, col: '#4a4a4a', pass2: false });
    const tx = ((t - S0.jar) * 160 + (t > EV.jr_ny ? 0 : -400)) % 2000 - 600; push(tx, 610, 1); rect(-220, -200, 440, 180, { wash: '#c8a040', washA: 1, w: 3, col: '#3a2a08' }); for (let i = 0; i < 6; i++) rect(-200 + i * 70, -180, 56, 70, { wash: '#f8e8c0', washA: 1, w: 1.4 }); txt('COLUMBUS AV', 0, -70, 26, { font: 'Osw', col: '#6a1a1a' }); pencil([[0, -200], [40, -320]], { w: 3, col: '#2a2a2a', pass2: false }); for (const wx of [-150, 150]) ell(wx, -14, 22, 22, { wash: '#2a2a2a', washA: 1, w: 2 }); pop();
    human(900, 680, 0.8, t, { body: '#6a5a4a', legs: '#3a3a3a', hair: '#3a2a1a', face: 'grin', armL: 'hold', armR: 'up', seed: 30802, hat: 'cap', hatCol: '#4a4a4a', prop: 'scroll' });
    for (let i = 0; i < 3; i++) human(-200 + i * 260 + ((t * 40) % 200), 690, 0.7, t, { body: ['#2a2a3a', '#6a2a4a', '#3a4a6a'][i], legs: '#2a2a2a', long: i === 1, hair: '#2a1a0a', face: 'calm', armL: 'swing', armR: 'swing', seed: 30803 + i, hat: i === 1 ? 'merchant' : 'cap', hatCol: '#1a1a1a' });
  }
  function shopfront(t) {                                                 // рама витрины с золотыми буквами + стены с полками до потолка
    rect(-600, -600, 2400, 300, { wash: '#2a4a3a', washA: 1, w: 2, col: '#0a1a10' });
    push(540, 300, 1); const fr = rect(-560, -560, 1120, 820, { wash: '#000000', washA: 0, w: 22, col: '#2a4a3a', key: 30810 }); pencil([[0, -560], [0, 260]], { w: 16, col: '#2a4a3a', pass2: false }); txt('DELICATESSEN', 0, -480, 64, { font: 'Osw', col: '#d8a830' }); txt('R. HELLMANN', 0, -410, 34, { font: 'Osw', col: '#d8a830', a: t > EV.jr_hell ? 1 : 0.5 }); pop();
    for (const side of [-1, 1]) { const x0 = side < 0 ? -600 : 1140; rect(x0, -600, 560, 1700, { wash: '#6a4424', washA: 1, w: 3, col: '#1a0e06' }); const r = rng(30811 + side);
      for (let sh = 0; sh < 8; sh++) { const y = -500 + sh * 150; rect(x0, y + 120, 560, 14, { wash: '#4a2a14', washA: 1, w: 1.4 }); for (let i = 0; i < 8; i++) { const x = x0 + 20 + i * 66, kind = Math.floor(r() * 4);
        if (kind === 0) mayoJar(x + 26, y + 120, 0.24, t, { key: 30812 + sh * 10 + i, label: 'MAYO', ribbon: sh > 3 });
        else if (kind === 1) { rect(x, y + 50, 50, 70, { wash: ['#c8402a', '#2a6a3a', '#d8a830'][i % 3], washA: 1, w: 1.4, col: '#2a1a0a' }); rect(x + 4, y + 70, 42, 26, { wash: '#f8f0dc', washA: 1, w: 1 }); }
        else if (kind === 2) { ell(x + 26, y + 96, 26, 24, { wash: '#f0c040', washA: 1, w: 1.6, col: '#8a6a10' }); ell(x + 18, y + 90, 4, 4, { wash: '#c8a020', washA: 1, line: false }); }
        else blob([[x, y + 120], [x + 4, y + 50], [x + 24, y + 30], [x + 44, y + 50], [x + 48, y + 120]], { wash: '#3a6a3a', washA: 0.7, w: 1.4, col: '#1a3a1a' }); } } }
    for (let i = 0; i < 6; i++) { const x = 60 + i * 180; pencil([[x, -300], [x, -220]], { w: 2, col: '#4a4a4a', pass2: false }); blob([[x - 16, -220], [x - 20, -60 - (i % 2) * 40], [x, -40 - (i % 2) * 40], [x + 20, -60 - (i % 2) * 40], [x + 16, -220]], { wash: i % 2 ? '#a83a2a' : '#c86a4a', washA: 1, w: 2, col: '#4a1408' }); }
  }
  function counter(t) {                                                   // прилавок: мраморная столешница, весы, касса, бочка огурцов, жена с миской, очередь
    human(-40, 1210, 1.05, t, { body: '#f8f4ec', legs: '#4a4a6a', long: 1, hair: '#6a3a1a', face: t > EV.jr_wife ? 'grin' : 'smile', armL: t > EV.jr_wife && t < EV.jr_jars ? 'up' : 'hold', armR: t > EV.jr_wife && t < EV.jr_jars ? 'up' : 'hold', seed: 30820 });
    mayoBowl(-40, t > EV.jr_wife && t < EV.jr_jars ? 840 : 1000, 0.6, t, { key: 30821, whisk: t < EV.jr_wife });
    const reach = t > EV.jr_ribbon; human(240, 1230, 1.0, t, { body: '#6a2a4a', legs: '#6a2a4a', long: 1, hair: '#c88a3a', face: reach ? 'shock' : 'smile', armL: 'hold', armR: reach ? 'point' : 'hold', seed: 30822, hat: 'merchant', hatCol: '#3a1a2a' });
    human(400, 1240, 0.95, t, { body: '#4a5a6a', legs: '#3a3a3a', hair: '#2a1a0a', face: reach ? 'grin' : 'calm', armL: 'hold', armR: reach ? 'up' : 'hold', seed: 30823, hat: 'cap', hatCol: '#3a3a3a' });
    const ct = rect(-600, 1220, 2400, 220, { wash: '#e8e4dc', washA: 1, w: 3, col: '#4a4a4a', key: 30824 }); for (let i = 0; i < 10; i++) pencil([[-600 + i * 260, 1220], [-500 + i * 260, 1440]], { w: 2, col: '#b8b4ac', a: 0.6, pass2: false }); rect(-600, 1300, 2400, 140, { wash: '#6a4424', washA: 1, w: 2.4, col: '#1a0e06' }); for (let i = 0; i < 12; i++) rect(-580 + i * 200, 1320, 180, 100, { wash: '#5a3418', washA: 1, w: 1.4 });
    push(-330, 1220, 1); rect(-60, -40, 120, 40, { wash: '#c8a040', washA: 1, w: 2 }); ell(0, -110, 60, 60, { wash: '#f8f4ec', washA: 1, w: 3, col: '#6a4a08' }); pencil([[0, -110], [Math.sin(t * 2) * 30, -150]], { w: 3, col: '#c8201a', pass2: false }); ell(0, -190, 70, 14, { wash: '#c8ccd4', washA: 1, w: 2 }); pop();
    push(1000, 1220, 1); const reg = rect(-100, -150, 200, 150, { wash: '#a8783a', washA: 1, w: 3, col: '#3a2008', key: 30825 }); shadeG(reg.path, 100, 0, -60, 0, '#5a3a10', 0.4); for (let i = 0; i < 8; i++) ell(-70 + (i % 4) * 46, -100 + Math.floor(i / 4) * 40, 12, 12, { wash: '#f8f4ec', washA: 1, w: 1.4 }); rect(-60, -210, 120, 60, { wash: '#1a1a1a', washA: 1, w: 2 }); txt(t > EV.jr_year ? '$0.10' : '$0.00', 0, -168, 30, { font: 'Osw', col: '#f8f4ec' }); pop();
    pencil([[1000, 700], [1000, 860]], { w: 3, col: '#2a2a2a', pass2: false }); blob([[940, 860], [960, 820], [1040, 820], [1060, 860]], { wash: '#2a7a4a', washA: 1, w: 2 }); glow(1000, 870, 100, 'rgba(200,255,200,1)', 0.22);
  }
  function jars(t) {                                                      // конвейер банок на прилавке: наполняются на «разливает», ленты — на «синей»
    const n = 5; for (let i = 0; i < n; i++) { const ti = EV.jr_pour + i * 0.28, lv = clamp((t - ti) / 0.5) * 0.85, x = 300 + i * 100 - clamp((t - EV.jr_jars) / 0.8) * 30 * i; if (t < EV.jr_pour - 0.4 + i * 0.1) continue;
      mayoJar(x, 1470, 0.62, t, { key: 30830 + i, lid: t > EV.jr_ribbon + i * 0.15 ? 0 : 'off', level: lv, ribbon: t > EV.jr_ribbon + i * 0.15, label: "HELLMANN'S" }); }
    if (t > EV.jr_pour && t < EV.jr_jars + 0.6) { const i = Math.min(4, Math.floor((t - EV.jr_pour) / 0.28)), x = 300 + i * 100; pencil(spline([[x + 140, 1140], [x + 60, 1160], [x, 1300]], false, 8), { w: 18, col: MY.mayo, pass2: false }); pencil(spline([[x + 136, 1136], [x + 56, 1156], [x - 4, 1296]], false, 8), { w: 4, col: '#ffffff', a: 0.8, pass2: false }); }
    if (t > EV.jr_ribbon) { const k = popK(t, EV.jr_ribbon, 0.35); push(360, 1120, k); for (let i = 0; i < 5; i++) { const a = i * 1.256 + t; poly([[Math.cos(a) * 30, Math.sin(a) * 30], [Math.cos(a + 0.3) * 80, Math.sin(a + 0.3) * 80], [Math.cos(a - 0.3) * 80, Math.sin(a - 0.3) * 80]], { wash: '#f8d040', washA: 0.6, line: false }); } pop(); }
  }
  WORLD.jar = (t, u, cat) => {
    lay(14, () => { street(t); haze('#e8e0d0', 0.08); });
    lay(5, () => { shopfront(t); });
    lay(2.2, () => { counter(t); haze('#fff0d0', 0.04); });
    lay(1, () => { lightPool(560, 1460, 700, 110, 'rgba(255,230,170,1)', 0.3); shaft(540, -200, 400, 1500, 0.25, 'rgba(255,240,200,1)', 0.1); glow(560, 1100, 300, 'rgba(255,230,170,1)', 0.12); cat(); jars(t); castShadow(760, 1460, 240, 140, 0.5, 0.22); });
    lay(0.65, () => { push(-140, 1900, 1.4); blob([[-120, 0], [-110, -260], [110, -260], [120, 0]], { wash: '#8a5a30', washA: 1, w: 3, col: '#3a1a08' }); for (let i = 0; i < 3; i++) pencil([[-120, -60 - i * 80], [120, -60 - i * 80]], { w: 6, col: '#4a4a4a', pass2: false }); for (let i = 0; i < 6; i++) blob([[-80 + i * 30, -260], [-70 + i * 30, -320], [-60 + i * 30, -260]], { wash: '#4a7a2a', washA: 1, w: 1.4 }); pop();
      push(1250, 1960, 1.5); for (let i = 0; i < 3; i++) ell(0, -i * 40, 120, 26, { wash: '#f0c040', washA: 1, w: 2, col: '#8a6a10' }); pop();
      motes(16, [200, 100, 1000, 1300], '#fff0c8', t, 30840, { sp: 2, sz: 3, a: 0.4, wob: 3 }); moodDark(560, 1000, 560, 1500, '#0a0804', 0.38); });
  };
  DIR.jar = {
    outfit: 'butchA', light: { side: -1, rim: '#fff0c8' }, grade: ['#ffd090', 0.05],
    act: () => [[S0.jar, 'grin'], [EV.jr_ny, 'talk'], [EV.jr_hell, 'proud'], [EV.jr_pour, 'grin'], [EV.jr_wife, 'awe'], [EV.jr_ribbon, 'proud'], [EV.jr_ribbon + 0.5, 'wink']],
    pose: (t, u, b) => { const pour = t > EV.jr_pour && t < EV.jr_jars + 0.6, i = Math.min(4, Math.max(0, Math.floor((t - EV.jr_pour) / 0.28)));
      return Object.assign(b, { x: 780, y: 1640, s: 1.14, flip: true, look: t > EV.jr_wife && t < EV.jr_jars ? [-0.8, -0.4] : [-0.6, 0.5], hand: pour ? [(780 - (440 + i * 100)) / 1.14, -420] : [170, -260], handF: [-90, -240], prop: pour ? 'bowlMayoP' : 'jarMayoP', propAng: pour ? -0.9 : 0, apron: 1 }); },
    hud: t => infoPlate(t, EV.jr_jars - 0.1, S1.jar - 0.15, { kind: 'num', title: 'НЬЮ-ЙОРК', big: '1913', sub: 'майонез в банках', y: 760 }),
    cam: () => [[S0.jar, 560, 1060, 0.22], [EV.jr_hell, 560, 1100, 0.24], [EV.jr_pour, 560, 1180, 0.27], [EV.jr_ribbon, 560, 1200, 0.29], [S1.jar, 580, 1200, 0.3]]
  };
  // переход: широкая этикетка-лента с синей полосой проезжает по кадру, будто банку обворачивают
  TRANS_IN.jar = { a: 0.25, b: 0.45, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), X = lerp(1500, -420, e); drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(X + 180, 0, 2000, 1920); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      push(X, 960, 1, 0.04); rect(-190, -1100, 380, 2200, { wash: '#f8f4e8', washA: 1, w: 6, col: '#4a4030' }); rect(-190, -120, 380, 150, { wash: MY.blue, washA: 1, w: 3 }); txt('BLUE', 0, -30, 70, { font: 'Osw', col: '#ffffff' }); txt('RIBBON', 0, 120, 60, { font: 'Osw', col: '#c8201a' }); txt('1913', 0, 300, 60, { font: 'Osw', col: '#2a3a6a' }); pop(); });
  } };
})();
