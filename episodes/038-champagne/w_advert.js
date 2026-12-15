/* 038 — `advert`: «А «Я пью звёзды!» — фраза из рекламы, через полтора века после него.»
   Литографская мастерская 1880-х: большое окно с переплётом (главный свет — косой дневной луч, пыль), чугунный ручной пресс с маховиком,
   на верёвках сохнут афиши, на полках банки с краской, валики, рулоны бумаги; печатник-подмастерье крутит валик, девушка-разносчица со стопкой афиш.
   На «Я пью звёзды!» Том-печатник дёргает рычаг пресса — из-под пресса выезжает афиша в стиле модерн: монах с бокалом и звёзды, «Я ПЬЮ ЗВЁЗДЫ!»;
   на «рекламы» Том поднимает свежий оттиск; на «полтора века» — на стене лента-шкала 1715 ✝ → 1880-е, бегунок едет. Плашка «150+ ЛЕТ».
   Переход В сцену: лист бумаги из-под валика накрывает кадр сверху и уезжает вниз. */
(() => {
  EV.ad_say = wtw('s4', 'пью');
  EV.ad_stars = wtw('s4', 'звёзды!»');
  EV.ad_ad = wtw('s4', 'рекламы,');
  EV.ad_age = wtw('s4', 'полтора');
  EV.ad_after = wtw('s4', 'него.');
  SHAKES.push([EV.ad_stars + 0.05, 0.12, 5]);
  KEYW.push('звёзды!»', 'рекламы,');
  const pullK = t => { const q = (t - EV.ad_say + 0.1) / 0.6; return q > 0 && q < 1 ? Math.sin(q * Math.PI) : 0; }, outK = t => sm(clamp((t - EV.ad_stars) / 0.7)), runK = t => sm(clamp((t - EV.ad_age + 0.1) / 1.1));

  function poster(x, y, s, t, o = {}) {                                   // афиша-модерн: золотой фон, монах с бокалом, звёзды, надпись
    push(x, y, s, o.rot || 0); const pp = rect(-150, -220, 300, 440, { wash: '#f4e2b0', washA: 1, w: 3, col: '#3a2a10', key: 39020 }); shadeG(pp.path, -150, -220, 150, 220, '#c8a050', 0.35);
    rect(-136, -206, 272, 412, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#8a5a1a' }); const sky = rect(-128, -198, 256, 250, { wash: '#1e2a5a', washA: 1, w: 1.6, col: '#0a1030' }); shadeG(sky.path, 0, -198, 0, 52, '#3a4a8a', 0.4);
    for (let i = 0; i < 12; i++) { const r = rng(39021 + i), sx = -110 + r() * 220, sy = -180 + r() * 200, ss = 6 + r() * 7 + Math.sin(t * 4 + i) * 1.5; poly([[sx, sy - ss], [sx + ss * 0.3, sy - ss * 0.3], [sx + ss, sy], [sx + ss * 0.3, sy + ss * 0.3], [sx, sy + ss], [sx - ss * 0.3, sy + ss * 0.3], [sx - ss, sy], [sx - ss * 0.3, sy - ss * 0.3]], { wash: '#ffe680', washA: 1, w: 0.8, col: '#a8822a' }); }
    blob([[-70, 52], [-60, -40], [-34, -96], [0, -110], [34, -96], [50, -40], [70, 52]], { wash: '#2a1e18', washA: 1, w: 2, col: '#0a0604' }); ell(0, -70, 26, 28, { wash: '#e8c8a0', washA: 1, w: 1.6, col: '#4a2a10' });   // силуэт монаха
    pencil(spline([[-12, -66], [-4, -62]], false, 3), { w: 2, col: '#2a1408', pass2: false }); pencil(spline([[4, -62], [12, -66]], false, 3), { w: 2, col: '#2a1408', pass2: false }); pencil(spline([[-8, -52], [0, -46], [8, -52]], false, 3), { w: 2, col: '#2a1408', pass2: false });
    flute(46, -120, 0.26, t, { key: 39030 }); pencil(spline([[40, -30], [54, -60], [46, -86]], false, 6), { w: 10, col: '#2a1e18', pass2: false });
    const ttl = 'Я ПЬЮ ЗВЁЗДЫ!'; txt(ttl, 0, 108, fitSize(ttl, 40, 'Osw', 250), { font: 'Osw', col: '#a8241e', align: 'center' }); txt('ШАМПАНСКОЕ', 0, 158, fitSize('ШАМПАНСКОЕ', 30, 'Osw', 220), { font: 'Osw', col: '#3a2a10', align: 'center' });
    for (const sd of [-1, 1]) pencil(spline([[sd * 130, 70], [sd * 110, 130], [sd * 130, 196]], false, 6), { w: 3, col: '#8a5a1a', pass2: false });
    if (!o.noBox) hudBox('афиша ' + (o.id || ''), -150, -220, 150, 220); pop();
  }
  function room(t) {                                                      // дальний план: стена с окном, полки, верёвки с афишами, шкала эпох
    const wl = rect(-700, 150, 2600, 1500, { wash: '#7a6a54', washA: 1, line: false, key: 39040 }); shadeG(wl.path, -700, 0, 1900, 0, '#3a2e20', 0.45); hatch(wl.path, wl.bb, { gap: 14, a: 0.12, col: '#3a2e20', ang: 0.8, key: 39041, w: 1.2 });
    for (let i = 0; i < 16; i++) { const r = rng(39042 + i); blob([[-600 + r() * 2200, 300 + r() * 1100], [-560 + r() * 2200, 320 + r() * 1100], [-580 + r() * 2200, 350 + r() * 1100]], { wash: '#5a4a38', washA: 0.25, line: false }); }   // пятна на штукатурке
    push(-80, 560, 1); const wf = rect(-260, -330, 520, 660, { wash: '#d8e8f0', washA: 1, w: 16, col: '#3a2a1a', key: 39050 }); shadeG(wf.path, -260, -330, 260, 330, '#8aa0b0', 0.4);   // окно
    for (let i = 1; i < 3; i++) { pencil([[-260 + i * 173, -330], [-260 + i * 173, 330]], { w: 10, col: '#3a2a1a', pass2: false }); pencil([[-260, -330 + i * 220], [260, -330 + i * 220]], { w: 10, col: '#3a2a1a', pass2: false }); }
    for (let i = 0; i < 5; i++) { rect(-240 + i * 100, 120 - (i % 3) * 30, 60, 210 + (i % 3) * 30, { wash: '#9aa8b0', washA: 0.6, line: false }); }   // крыши за окном
    pop();
    for (let i = 0; i < 2; i++) { const sy = 380 + i * 170; pencil(spline([[300, sy], [700, sy + 30], [1200, sy]], false, 10), { w: 3, col: '#5a4a3a', pass2: false });   // верёвки с сохнущими афишами
      for (let k = 0; k < 4; k++) { const px = 380 + k * 200 + i * 60, sw = Math.sin(t * 1.8 + k + i) * 0.05; push(px, sy + 22 + Math.sin(k) * 6, 0.42, sw); rect(-120, 0, 240, 330, { wash: ['#e8c860', '#c84a3a', '#5a8ac8', '#f4e2b0'][(k + i) % 4], washA: 1, w: 2, col: '#2a1a0a' });
        rect(-100, 20, 200, 200, { wash: '#ffffff', washA: 0.25, line: false }); for (let j = 0; j < 3; j++) pencil([[-90, 250 + j * 24], [90, 250 + j * 24]], { w: 6, col: '#2a1a0a', a: 0.5, pass2: false }); pencil([[-60, -10], [-60, 16]], { w: 4, col: '#8a6a3a', pass2: false }); pencil([[60, -10], [60, 16]], { w: 4, col: '#8a6a3a', pass2: false }); pop(); } }
    for (let r2 = 0; r2 < 2; r2++) { rect(-500, 1000 + r2 * 170, 520, 18, { wash: '#5a3a20', washA: 1, w: 2, col: '#1e0e04' });   // полки: банки краски, валики
      for (let i = 0; i < 6; i++) { const r = rng(39060 + r2 * 10 + i), bx = -470 + i * 82; rect(bx, 1000 + r2 * 170 - 70, 56, 70, { wash: ['#c82a1a', '#2a5ac8', '#e8c040', '#2a2a2a', '#3a9a5a', '#e8e0d0'][i], washA: 1, w: 2, col: '#1a0e04' }); ell(bx + 28, 1000 + r2 * 170 - 70, 28, 7, { wash: '#8a8a8a', washA: 1, w: 1.4 }); } }
    push(840, 1170, 1); const rk = runK(t); rect(-320, -30, 640, 60, { wash: '#efe2c4', washA: 1, w: 2.4, col: '#3a2a10', key: 39070 });   // лента-шкала эпох
    for (let i = 0; i <= 8; i++) pencil([[-300 + i * 75, -30], [-300 + i * 75, -12]], { w: 2, col: '#3a2a10', pass2: false }); txt('1715 ✝', -250, 12, 24, { font: 'Osw', col: '#3a2a10', align: 'center' }); txt('1880-е', 250, 12, 24, { font: 'Osw', col: '#a8241e', align: 'center' });
    if (rk > 0) { pencil([[-250, -40], [lerp(-250, 250, rk), -40]], { w: 8, col: '#a8241e', pass2: false }); poly([[lerp(-250, 250, rk), -56], [lerp(-250, 250, rk) + 18, -40], [lerp(-250, 250, rk), -24]], { wash: '#a8241e', washA: 1, w: 1 }); }
    hudBox('шкала эпох', -320, -60, 320, 30); pop();
  }
  function shop(t) {                                                      // средний план: подмастерье с валиком, разносчица со стопкой афиш, рулоны бумаги
    human(170, 1390, 0.92, t, { body: '#6a5a4a', legs: '#3a3030', hair: '#3a2010', face: 'smile', armL: 'hold', armR: 'hold', hat: 'cap', hatCol: '#3a3a3a', seed: 39080 });
    push(170, 1100, 0.92); pencil([[-60, 0], [60, 0]], { w: 8, col: '#3a2a10', pass2: false }); ell(Math.sin(t * 3) * 20, 0, 50, 16, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000000' }); pop();
    human(380, 1400, 0.9, t, { body: '#8a3a4a', legs: '#5a2a3a', hair: '#7a4a20', face: t > EV.ad_stars ? 'shock' : 'calm', armL: 'hold', armR: t > EV.ad_stars && t < EV.ad_age ? 'point' : 'hold', hat: 'scarf', hatCol: '#e8d0a0', seed: 39081, flip: -1, long: 1 });
    push(345, 1120, 0.9); for (let i = 0; i < 6; i++) rect(-70, -i * 8, 140, 8, { wash: i % 2 ? '#f4e2b0' : '#e8c860', washA: 1, w: 1.2, col: '#3a2a10' }); pop();
    for (let i = 0; i < 4; i++) { push(-220 + i * 60, 1470, 0.9); const rl = ell(0, 0, 26, 26, { wash: '#efe6d0', washA: 1, w: 2, col: '#5a4a3a' }); ell(0, 0, 8, 8, { wash: '#8a7a5a', washA: 1, w: 1 }); pop(); }
  }
  function pressM(t) {                                                    // пресс: станина, маховик, рычаг, талер с выезжающей афишей
    const pk = pullK(t), ok = outK(t);
    push(480, 1520, 1); ell(0, 20, 230, 30, { wash: '#000000', washA: 0.3, line: false });
    for (const sx of [-170, 170]) { const p = rect(sx - 22, -420, 44, 420, { wash: '#2a2a30', washA: 1, w: 2.6, col: '#08080a', key: 39090 + sx }); shadeG(p.path, sx - 22, 0, sx + 22, 0, '#08080a', 0.5); }
    rect(-200, -440, 400, 50, { wash: '#3a3a42', washA: 1, w: 2.6, col: '#08080a' }); ell(0, -440, 70, 22, { wash: '#5a5a62', washA: 1, w: 2, col: '#08080a' });
    push(0, -300 + pk * 30, 1); rect(-150, -30, 300, 40, { wash: '#4a4a52', washA: 1, w: 2.4, col: '#08080a' }); pop();   // плита-пиан
    const tl = rect(-210, -150, 420, 40, { wash: '#5a4a3a', washA: 1, w: 2.4, col: '#1a0e04', key: 39093 }); shadeG(tl.path, 0, -150, 0, -110, '#1a0e04', 0.4);
    push(230, -330, 1, -0.4 - pk * 0.9); pencil([[0, 0], [150, 0]], { w: 12, col: '#2a2a30', pass2: false }); ell(150, 0, 18, 18, { wash: '#8a5a2a', washA: 1, w: 2, col: '#2a1408' }); pop();   // рычаг
    push(-230, -300, 1, t * 0.6 + pk * 2); ell(0, 0, 70, 70, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#2a2a30' }); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; pencil([[0, 0], [Math.cos(a) * 66, Math.sin(a) * 66]], { w: 5, col: '#2a2a30', pass2: false }); } pop();   // маховик
    if (ok > 0 && t < EV.ad_ad - 0.1) poster(lerp(0, -40, ok), lerp(-170, -360, ok), lerp(0.5, 0.62, ok), t, { rot: lerp(-1.5, -0.05, ok), id: 'на прессе' });
    pop();
  }
  function front(t) {                                                     // передний план: стопка бумаги, банка с кистями, край наборной кассы
    const st = rect(-160, 1620, 380, 400, { wash: '#efe6d0', washA: 1, w: 3, col: '#4a3a2a', key: 39100 }); shadeG(st.path, -160, 0, 220, 0, '#6a5a4a', 0.4); for (let i = 0; i < 14; i++) pencil([[-160, 1640 + i * 18], [220, 1636 + i * 18]], { w: 1.4, col: '#8a7a6a', a: 0.6, pass2: false });
    push(1180, 1760, 1.1); rect(-60, -140, 120, 140, { wash: '#3a5a8a', washA: 1, w: 2.4, col: '#0a1a2a' }); for (let i = 0; i < 3; i++) { pencil([[-30 + i * 30, -140], [-40 + i * 34, -260]], { w: 8, col: '#8a5a2a', pass2: false }); ell(-40 + i * 34, -270, 12, 22, { wash: ['#c82a1a', '#e8c040', '#2a2a2a'][i], washA: 1, w: 1.4 }); } pop();
  }
  PROPS.starPosterP = t => { push(0, 0, 1, 0, -1); poster(0, -150, 0.58, t || 0, { id: 'в лапе' }); pop(); };   // Том отзеркален — афишу разворачиваем обратно
  WORLD.advert = (t, u, cat) => {
    lay(14, () => { room(t); shaft(-80, 560, 520, 1400, 0.55, 'rgba(255,248,225,1)', 0.2); motes(26, [-200, 500, 900, 1500], '#fff4dc', t, 39110, { sp: 3, sz: 2.4, a: 0.5, wob: 14 }); });
    lay(3, () => { shop(t); haze('#4a3a2a', 0.06); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#7a6a58', washA: 1, w: 2, col: '#2a2014', key: 39115 }); for (let i = 0; i < 14; i++) pencil([[-800, 1520 + i * 34], [1900, 1520 + i * 34]], { w: 2, col: '#4a3e2e', a: 0.5, pass2: false });
      lightPool(520, 1560, 640, 130, 'rgba(255,244,215,1)', 0.38); pressM(t); cat(); castShadow(820, 1660, 240, 120, 0.5, 0.25); });
    lay(0.7, () => { front(t); moodDark(620, 1000, 620, 1500, '#100a06', 0.26); });
  };
  DIR.advert = {
    outfit: 'newsA', light: { side: -1, rim: '#fff4d8' }, grade: ['#ffe8c0', 0.05],
    act: () => [[S0.advert, 'smug'], [EV.ad_stars, 'grin'], [EV.ad_ad, 'sideeye'], [EV.ad_age, 'talk'], [EV.ad_after, 'smug']],
    pose: (t, u, b) => { const pull = t > EV.ad_say - 0.25 && t < EV.ad_stars + 0.4, show = t > EV.ad_ad - 0.15 && t < EV.ad_age, pt = t > EV.ad_age - 0.1;
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: pull ? [-0.6, -0.1] : show ? [-0.2, -0.4] : pt ? [-0.3, -0.5] : [-0.4, 0],
        hand: pull ? [170, -300 + pullK(t) * 80] : show ? [100, -400] : pt ? [120, -430] : [140, -260], handF: [-120, -205], prop: show ? 'starPosterP' : undefined, tailUp: t > EV.ad_stars }); },
    hud: t => { infoPlate(t, EV.ad_age - 0.05, S1.advert - 0.05, { kind: 'num', title: 'ФРАЗА МОНАХА?', big: '150+ ЛЕТ', sub: 'спустя — в рекламе', y: 540 }); },
    cam: () => [[S0.advert, 630, 1180, 0.3], [EV.ad_stars, 620, 1170, 0.3], [EV.ad_ad, 650, 1150, 0.31], [S1.advert, 660, 1140, 0.31]]
  };
  TRANS_IN.advert = { a: 0.2, b: 0.6, runA: 1, fx(k, t, A, B) {           // лист бумаги выезжает из-под валика сверху, накрывает кадр и уезжает вниз — под ним мастерская
    const y = k < 0.5 ? lerp(-1960, 0, sm(k / 0.5)) : lerp(0, 1960, sm((k - 0.5) / 0.5)); drawBuf(k < 0.5 ? A : B, 1, 540, 960);
    scr(() => { const sh = rect(-20, y, 1120, 1920, { wash: '#f2e8d0', washA: 1, w: 3, col: '#6a5a3a', key: 39130 }); shadeG(sh.path, 0, y, 0, y + 1920, '#c8b890', 0.3); hatch(sh.path, sh.bb, { gap: 16, a: 0.08, col: '#8a7a5a', ang: 0.02, key: 39131, w: 1 });
      poster(540, y + 960, 3.6, t, { noBox: 1 }); for (let i = 0; i < 8; i++) { const r = rng(39132 + i); ell(r() * 1080, y + r() * 1920, 40 + r() * 60, 14, { wash: '#d8c8a0', washA: 0.25, line: false }); }   // на листе — оттиск той самой афиши
      const ry = k < 0.5 ? y + 1920 : y; const rl = rect(-40, ry - 50, 1160, 100, { wash: '#2a2a30', washA: 1, w: 3, col: '#08080a' }); shadeG(rl.path, 0, ry - 50, 0, ry + 50, '#5a5a62', 0.5); pencil([[-40, ry - 20], [1120, ry - 20]], { w: 6, col: '#8a8a92', a: 0.6, pass2: false }); });   // валик
  } };
})();
