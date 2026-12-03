/* 031 — `hook`: «Хот-дог — „горячая собака“! Я проверил: собаку в булку никто не клал. Откуда имя? / Откусим историю!»
   ВАУ-КАДР: макро — горячий хот-дог во весь экран, пар, бутылка рисует жёлтый зигзаг горчицы прямо по кадру → отъезд: ночная улица, киоск
   «HOT DOGS» с неоном, Том в худи у стойки, рядом прохожая с таксой на поводке. По словам: «Хот-дог» — неон вспыхивает; «собака» — неон
   перестраивается в силуэт собаки, такса в ужасе прячется за ногу хозяйки; «проверил» — Том поднимает верх булки лупой; «никто не клал» — внутри
   только сосиска, такса выдыхает и виляет; «имя?» — над киоском «?» из горчицы; «Откусим» — укус. Главный свет — неон киоска (розово-тёплый),
   второй — холодный фонарь. */
(() => {
  EV.hk_hd = wtw('h1', 'Хот-дог');
  EV.hk_dog = wtw('h1', 'собака»!');
  EV.hk_check = wtw('h1', 'проверил:');
  EV.hk_none = wtw('h1', 'никто');
  EV.hk_q = wtw('h1', 'Откуда');
  EV.hk_bite = wtw('h2', 'Откусим');
  SHAKES.push([EV.hk_dog + 0.1, 0.15, 6], [EV.hk_bite + 0.05, 0.12, 4]);
  KEYW.push('«горячая', 'собака»!');
  const pk = t => sm(clamp((t - 0.45) / 0.95));

  function street(t) {                                                    // дальний план: ночной город, кирпич, окна, водонапорная бочка, мост вдали, луна
    vgrad(-700, 1100, ['#0a0e24', '#1a1e3e', '#3a2a4a']); const r = rng(31201);
    for (let i = 0; i < 40; i++) ell(-500 + r() * 2100, -650 + r() * 300, 2, 2, { wash: '#ffffff', washA: 0.5 + r() * 0.4, line: false });
    ell(1180, -480, 50, 50, { wash: '#f4ecd0', washA: 1, w: 1.4 }); glow(1180, -480, 120, 'rgba(220,230,255,1)', 0.25);
    for (let i = 0; i < 7; i++) { const x = -500 + i * 330, h = 700 + (i * 137 % 400); const b = rect(x, 700 - h, 300, h, { wash: i % 2 ? '#3a2430' : '#2a2034', washA: 1, w: 2, col: '#140a18', key: 31210 + i }); shadeG(b.path, x, 700, x + 300, 700 - h, '#140a18', 0.35);
      windows(x + 20, 740 - h, 260, h - 120, 4, Math.floor((h - 120) / 90), 31220 + i, 0.55, '#ffd890', '#f0b060', 0.8); }
    push(320, -60, 1); rect(-60, -120, 120, 120, { wash: '#5a3a24', washA: 1, w: 2 }); poly([[-70, -120], [0, -170], [70, -120]], { wash: '#4a2a18', washA: 1, w: 2 }); for (const lx of [-50, 50]) pencil([[lx, 0], [lx, 80]], { w: 4, col: '#2a1a10', pass2: false }); pop();
    pencil(spline([[-500, 560], [100, 480], [700, 470], [1300, 520], [1700, 600]], false, 16), { w: 6, col: '#1a1a2a', pass2: false }); for (let i = 0; i < 12; i++) { const x = -400 + i * 170; pencil([[x, 520 - Math.sin(i * 0.5) * 30], [x, 600]], { w: 2, col: '#1a1a2a', pass2: false }); ell(x, 510 - Math.sin(i * 0.5) * 30, 4, 4, { wash: '#ffe0a0', washA: 0.9, line: false }); }
  }
  function sidewalk(t) {                                                  // средний план: тротуар, фонарь, пожарный гидрант, прохожая с таксой, такси проезжает
    const sw = rect(-500, 1000, 2100, 500, { wash: '#4a4250', washA: 1, w: 2, col: '#1a1420', key: 31230 }); shadeG(sw.path, 0, 1000, 0, 1500, '#1a1420', 0.4); for (let i = 0; i < 14; i++) pencil([[-500 + i * 160, 1000], [-560 + i * 160, 1500]], { w: 2, col: '#2a2430', a: 0.6, pass2: false });
    push(-120, 1040, 1); pencil([[0, 0], [0, -760]], { w: 12, col: '#2a2a32', pass2: false }); pencil(spline([[0, -760], [40, -800], [110, -790]], false, 6), { w: 8, col: '#2a2a32', pass2: false }); poly([[90, -790], [130, -790], [146, -750], [74, -750]], { wash: '#3a3a42', washA: 1, w: 2 }); ell(110, -746, 30, 10, { wash: '#e0ecff', washA: 1, w: 1 }); pop();
    shaft(-10, 300, 280, 760, 0, 'rgba(210,225,255,1)', 0.08);
    const tx = ((t * 260) % 2600) - 900; push(tx, 990, 0.9); rect(-200, -120, 400, 90, { wash: '#f0c020', washA: 1, w: 2.4, col: '#3a2a08' }); poly([[-130, -120], [-90, -190], [90, -190], [130, -120]], { wash: '#f0c020', washA: 1, w: 2.4, col: '#3a2a08' }); rect(-80, -180, 70, 50, { wash: '#8ab0d8', washA: 1, w: 1.4 }); rect(10, -180, 70, 50, { wash: '#8ab0d8', washA: 1, w: 1.4 }); for (const wx of [-120, 120]) ell(wx, -30, 34, 34, { wash: '#1a1a1a', washA: 1, w: 2 }); rect(-30, -212, 60, 22, { wash: '#f8f4e4', washA: 1, w: 1 }); pop();
    const fear = t > EV.hk_dog && t < EV.hk_none + 0.3;
    human(1000, 1300, 1.0, t, { body: '#7a3a6a', legs: '#2a2a3a', long: 1, hair: '#c8803a', face: fear ? 'shock' : 'smile', armL: 'hold', armR: fear ? 'point' : 'down', seed: 31231, flip: -1, look: -0.6 });
    pencil(spline([[970, 1040], [930, 1180], [900 + (fear ? 40 : 0), 1300]], false, 8), { w: 2.4, col: '#c8302a', pass2: false });
    dachshund(fear ? 960 : 880, 1290, 0.5, t, { key: 31232, flip: 1, bark: fear });
    if (t > EV.hk_none && t < EV.hk_q + 0.4) { const k = popK(t, EV.hk_none + 0.2, 0.3); push(860, 1150, k); for (let i = 0; i < 3; i++) pencil([[i * 16 - 16, 0], [i * 16 - 12, -24]], { w: 4, col: '#f8f4e4', pass2: false }); pop(); }
    human(220, 1240, 0.9, t, { body: '#2a5a8a', legs: '#2a2a2a', hair: '#1a1a1a', face: 'grin', armL: 'hold', armR: 'hold', prop: 'phone', seed: 31233 });
  }
  function stand(t) {                                                     // киоск: неон «HOT DOGS» → силуэт собаки на «собака», гриль с сосисками, банки, салфетки
    push(600, 960, 0.72); const k = rect(-420, -620, 840, 620, { wash: '#c8342a', washA: 1, w: 4, col: '#3a0a08', key: 31240 }); shadeG(k.path, 0, 0, 0, -620, '#3a0a08', 0.35);
    for (let i = 0; i < 10; i++) rect(-420 + i * 84, -660, 84, 60, { wash: i % 2 ? '#f8f4e4' : '#c8342a', washA: 1, w: 1.6 }); blob([[-440, -600], [-420, -560], [420, -560], [440, -600]], { wash: '#000000', washA: 0.25, line: false });
    rect(-380, -540, 760, 300, { wash: '#1a0e14', washA: 1, w: 3 });
    const on = t > EV.hk_hd, dogN = t > EV.hk_dog; const fl = on ? 0.8 + 0.2 * Math.sin(t * 30) * (t < EV.hk_hd + 0.4 ? 1 : 0) : 0.15;
    if (!dogN) { txt('HOT DOGS', 0, -360, 104, { font: 'Osw', col: lerpC('#5a2a3a', '#ff6ab0', fl) }); } else { const q = clamp((t - EV.hk_dog) / 0.4); push(0, -390, 1); const P = [[-220, 20], [-200, -40], [160, -44], [190, -90], [240, -70], [250, -20], [210, 0], [200, 40], [-200, 44], [-230, 0], [-280, -40]]; pencil(P.slice(0, Math.max(2, Math.round(P.length * q))), { w: 12, col: '#ff6ab0', pass2: false }); pop(); txt('HOT', 0, -270, 48, { font: 'Osw', col: '#ff6ab0' }); }
    glow(0, -390, 380, 'rgba(255,110,180,1)', 0.28 * fl);
    rect(-380, -220, 760, 220, { wash: '#b8bcc4', washA: 1, w: 3, col: '#4a4e54' }); for (let i = 0; i < 9; i++) pencil([[-360 + i * 90, -200], [-360 + i * 90, -20]], { w: 2, col: '#7a7e84', a: 0.6, pass2: false });
    for (let i = 0; i < 6; i++) sausage(-260 + i * 80, -250, 0.42, t, { rot: 1.57, len: 190, key: 31241 + i }); for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; pencil(spline([[-200 + i * 160, -300 - q * 80], [-190 + i * 160 + Math.sin(t * 3 + i) * 14, -330 - q * 90], [-200 + i * 160, -370 - q * 100]], false, 6), { w: 6, col: '#ffffff', a: 0.35 * (1 - q), pass2: false }); }
    pop();
    if (t > EV.hk_q - 0.1 && t < EV.hk_bite + 0.3) { const k = clamp((t - EV.hk_q + 0.1) / 0.6); push(560, 300, 1.2); const P = spline([[-30, -60], [0, -100], [40, -70], [10, -20], [0, 20]], false, 10); pencil(P.slice(0, Math.max(2, Math.floor(P.length * k))), { w: 24, col: HD.must, pass2: false }); if (k > 0.9) ell(0, 50, 14, 12, { wash: HD.must, washA: 1, w: 1.4, col: HD.mustD }); pop(); }
  }
  function counter(t) {                                                   // стойка у Тома: салфетки, горчица, кетчуп, лук, хот-дог в лотке; на «проверил» верх булки поднимается
    const c = rect(-300, 1440, 1700, 600, { wash: '#8a2a20', washA: 1, w: 3, col: '#2a0804', key: 31250 }); shadeG(c.path, 0, 1440, 0, 1800, '#2a0804', 0.4); rect(-300, 1430, 1700, 26, { wash: '#c8ccd2', washA: 1, w: 2 });
    mustardBottle(140, 1440, 0.62, t, { key: 31251 }); mustardBottle(240, 1440, 0.62, t, { col: HD.ketch, key: 31252 }); rect(330, 1370, 90, 70, { wash: '#f4f4f0', washA: 1, w: 1.6 }); for (let i = 0; i < 4; i++) pencil([[336, 1380 + i * 14], [414, 1380 + i * 14]], { w: 1, col: '#a8a8a0', pass2: false });
    push(500, 1500, 1); rect(-200, -30, 400, 50, { wash: '#f4ecd8', washA: 1, w: 2, col: '#8a7a5a' }); const up = t > EV.hk_check ? sm(clamp((t - EV.hk_check) / 0.4)) * (t < EV.hk_q ? 1 : clamp(1 - (t - EV.hk_q) / 0.4)) : 0;
    hotBun(0, 0, 1, t, { len: 300, key: 31253 }); sausage(0, -28, 1, t, { len: 330, key: 31254 }); push(0, 4 - up * 150, 1, -up * 0.3); hotBun(0, -10, 1, t, { len: 290, key: 31255 }); pop();
    if (t > EV.hk_none && t < EV.hk_q) { const k = popK(t, EV.hk_none, 0.3); push(0, -120, k); ell(0, 0, 60, 60, { wash: '#2a8a3a', washA: 1, w: 3, col: '#0a3a12' }); pencil([[-26, 0], [-6, 22], [28, -24]], { w: 9, col: '#ffffff', pass2: false }); pop(); }
    pop(); for (let i = 0; i < 8; i++) rect(-200 + i * 30 + (i % 2) * 6, 1520 + (i % 3) * 8, 8, 8, { wash: HD.onion, washA: 1, w: 0.6 });
  }
  function macro(t) {                                                     // ВАУ: хот-дог во весь экран, пар, бутылка рисует горчичный зигзаг, камера отъезжает
    const k = pk(t); if (k >= 1) return; const a = 1 - sm(clamp((k - 0.7) / 0.3));
    scr(() => { ctx.save(); ctx.globalAlpha = a; vgrad(0, 1920, ['#2a1018', '#4a1a20', '#2a1018']); const z = 3.4 - k * 2.4;
      push(540, 1000, z, -0.25); hotDog(0, 0, 1, t, { len: 300, must: clamp(t / 0.7), steam: true, key: 31260 }); pop();
      const bq = clamp(t / 0.7); push(lerp(60, 1000, bq), 760 + Math.sin(bq * 9) * 40 - k * 400, 1.6 * (1 - k * 0.6), 2.6); mustardBottle(0, 0, 1, t, { key: 31261 }); pop();
      for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; ell(400 + i * 140, 600 - q * 400, 60 + q * 80, 40 + q * 60, { wash: '#ffffff', washA: 0.25 * (1 - q), line: false }); }
      ctx.restore(); });
  }
  WORLD.hook = (t, u, cat) => {
    lay(16, () => { street(t); haze('#5a3a6a', 0.06); });
    lay(3.4, () => { sidewalk(t); });
    lay(2.2, () => { stand(t); motes(12, [100, 300, 1000, 900], '#ff9ad0', t, 31270, { sp: 2, sz: 3, a: 0.35, wob: 3 }); });
    lay(1, () => { lightPool(560, 1460, 720, 140, 'rgba(255,140,190,1)', 0.28); cat(); counter(t); castShadow(740, 1450, 260, 120, 0.5, 0.25); });
    lay(0.65, () => { push(-180, 1920, 1.5); rect(-80, -260, 160, 260, { wash: '#2a5a3a', washA: 1, w: 3 }); ell(0, -260, 80, 20, { wash: '#3a6a4a', washA: 1, w: 2 }); for (let i = 0; i < 3; i++) rect(-60 + i * 40, -330, 30, 80, { wash: '#f4f0e4', washA: 1, w: 1 }); pop();
      push(1260, 1960, 1.5); ell(0, -40, 90, 120, { wash: '#c8302a', washA: 1, w: 3 }); rect(-30, -190, 60, 40, { wash: '#a8201a', washA: 1, w: 2 }); pop();
      motes(8, [100, 600, 1000, 1500], '#ffffff', t, 31271, { sp: -6, sz: 4, a: 0.22, wob: 5 }); moodDark(560, 1000, 540, 1500, '#08040e', 0.42); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'hoodieO', light: { side: 1, rim: '#ff9ad0' }, grade: ['#ff70a0', 0.05],
    act: () => [[0, 'awe'], [EV.hk_hd, 'grin'], [EV.hk_dog, 'shock'], [EV.hk_check, 'suspicious'], [EV.hk_none, 'smug'], [EV.hk_q, 'sideeye'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const lift = t > EV.hk_check && t < EV.hk_q, bite = t > EV.hk_bite;
      return Object.assign(b, { x: 760, y: 1610, s: 1.16, flip: true, look: lift ? [-0.8, 0.6] : t > EV.hk_dog && t < EV.hk_check ? [0.6, 0.2] : t > EV.hk_q && t < EV.hk_bite ? [-0.4, -0.8] : [-0.4, 0.2], hand: lift ? [230, -150] : bite ? [80, -330] : [180, -250], handF: [-90, -230],
        prop: lift ? 'magnGP' : 'hotdogP', propAng: 0, squint: bite && t < EV.hk_bite + 0.6, tailUp: bite || (t > EV.hk_none && t < EV.hk_q) }); },
    cam: () => [[0, 560, 1080, 0.24], [EV.hk_dog, 580, 1000, 0.26], [EV.hk_check, 560, 1180, 0.28], [EV.hk_q, 580, 1000, 0.27], [EV.hk_bite, 620, 1160, 0.32], [S1.hook, 630, 1170, 0.34]]
  };
})();
