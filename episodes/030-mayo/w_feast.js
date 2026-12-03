/* 030 — `feast`: «Легенда: на пиру повару не хватило сливок — и он взбил желтки с маслом!»
   Пир победы в зале губернаторского дома Маона: своды, гобелен с кораблём, канделябры и хрустальная люстра, длинный стол с жареным
   поросёнком, фруктами и бокалами, офицеры в синем поднимают тосты, лакей с подносом. Том — придворный повар (голубой камзол, парик, фартук; courtA)
   за кухонным столиком справа: кувшин сливок, миска, яйца, бутыль масла. По словам: «Легенда» — свиток-лента «ЛЕГЕНДА»; «пиру» — офицеры чокаются;
   «не хватило» / «сливок» — Том переворачивает кувшин: одна капля, гости стучат ложками; «взбил» — венчик крутится; «желтки» — яйца трескаются;
   «маслом!» — золотая струйка масла, в миске встаёт глянцевая гора майонеза, гости ахают. Главный свет — свечи люстры (тёплый), второй — лунное окно.
   Переход В сцену: облако порохового дыма накрывает кадр и рассеивается клубами. */
(() => {
  EV.fs_leg = wtw('s2', 'Легенда:');
  EV.fs_feast = wtw('s2', 'пиру');
  EV.fs_cream = wtw('s2', 'сливок');
  EV.fs_whisk = wtw('s2', 'взбил');
  EV.fs_yolk = wtw('s2', 'желтки');
  EV.fs_oil = wtw('s2', 'маслом!');
  SHAKES.push([EV.fs_oil + 0.2, 0.12, 4]);
  KEYW.push('маслом!');

  function hall(t) {                                                      // зал: каменные арки, гобелен, окно с луной и бухтой, портреты, герб, колонны
    vgrad(-600, 1500, ['#2a1a14', '#4a2e20', '#5a3a28']); const r = rng(30401);
    for (let i = 0; i < 18; i++) for (let j = 0; j < 12; j++) rect(-500 + i * 120 + (j % 2) * 60, -500 + j * 90, 116, 86, { wash: '#6a4a34', washA: 0.35 + r() * 0.15, w: 1, col: '#3a2418', key: 30402 + i * 20 + j });
    for (const ax of [-200, 400, 1000]) { blob([[ax - 180, 900], [ax - 180, 100], [ax - 120, -60], [ax, -120], [ax + 120, -60], [ax + 180, 100], [ax + 180, 900]], { wash: '#3a2418', washA: 0.6, w: 4, col: '#1a0e08' }); }
    push(400, 260, 1); const w = rect(-130, -260, 260, 420, { wash: '#0e1838', washA: 1, w: 6, col: '#3a2418', key: 30403 }); ctx.save(); ctx.clip(w.path); vgrad(-260, 160, ['#0a1030', '#1a2a5a']); ell(60, -170, 30, 30, { wash: '#f0ecd0', washA: 1, line: false }); glow(60, -170, 70, 'rgba(200,220,255,1)', 0.3); for (let i = 0; i < 5; i++) pencil([[-130, 60 + i * 20], [130, 60 + i * 20]], { w: 3, col: '#5a7ab8', a: 0.4, pass2: false }); shipXVIII(-30, 70, 0.14, t, { key: 30404, flag: 'fr' }); ctx.restore(); pencil([[0, -260], [0, 160]], { w: 5, col: '#3a2418', pass2: false }); pencil([[-130, -60], [130, -60]], { w: 5, col: '#3a2418', pass2: false }); pop();
    push(-200, 300, 1); const g = rect(-200, -220, 400, 380, { wash: '#7a2a2a', washA: 1, w: 3, col: '#3a0e0e', key: 30405 }); hatch(g.path, g.bb, { gap: 6, a: 0.15, col: '#3a0e0e', ang: 1.57, key: 30406 }); rect(-180, -200, 360, 340, { wash: '#c89a5a', washA: 0.15, w: 2, col: '#d8a830' }); shipXVIII(0, 60, 0.42, t, { key: 30407, flag: 'fr', sail: '#e8d8b0' }); for (let i = 0; i < 9; i++) pencil([[-200 + i * 50, 160], [-196 + i * 50, 200]], { w: 3, col: '#d8a830', pass2: false }); pop();
    push(1000, 220, 0.9); rect(-110, -150, 220, 260, { wash: '#d8a830', washA: 1, w: 3, col: '#6a4a08' }); rect(-90, -130, 180, 220, { wash: '#3a2a20', washA: 1, w: 1.6 }); ell(0, -40, 46, 56, { wash: '#e2b48e', washA: 1, w: 2 }); blob([[-50, -80], [-40, -120], [40, -120], [50, -80], [56, 0], [-56, 0]], { wash: '#f0f0f0', washA: 1, w: 1.6 }); blob([[-70, 90], [-60, 20], [60, 20], [70, 90]], { wash: '#2a3a8a', washA: 1, w: 1.6 }); pop();
  }
  function chandelier(t) {                                                // хрустальная люстра со свечами — главный свет
    push(560, -260, 1, Math.sin(t * 0.8) * 0.02); pencil([[0, -300], [0, 0]], { w: 5, col: '#6a4a08', pass2: false });
    for (let k = 0; k < 2; k++) { const rx = 220 - k * 90, y = 40 - k * 90; pencil(ellPts(0, y, rx, 30, 0, 0, 30), { w: 7, col: '#c8a040', pass2: false });
      for (let i = 0; i < 7 - k * 2; i++) { const a = i / (7 - k * 2) * 6.28, x = Math.cos(a) * rx; if (Math.sin(a) < -0.2) continue; candle(x, y - 6, 0.6, t, 30410 + i + k * 10, 1); for (let q = 0; q < 3; q++) ell(x + (q - 1) * 10, y + 20 + q * 12, 4, 8, { wash: '#e0f0ff', washA: 0.7, w: 1, col: '#a8b8c8' }); } }
    glow(0, 0, 320, 'rgba(255,200,120,1)', 0.32); pop();
  }
  function guests(t) {                                                    // офицеры за столом: тост на «пиру», стук ложками на «сливок», «ах!» на «маслом»
    const toast = t > EV.fs_feast && t < EV.fs_cream, bang = t > EV.fs_cream && t < EV.fs_whisk, ah = t > EV.fs_oil;
    const G = [[-120, '#2a3a8a', '#f0f0f0', 30420], [80, '#8a2a2a', '#d8d8d8', 30421], [280, '#2a3a8a', '#f0f0f0', 30422], [460, '#3a5a3a', '#c8a060', 30423]];
    G.forEach(([x, c, h, sd], i) => human(x, 1230, 1.08, t, { body: c, legs: '#f0ece0', hair: h, face: ah ? 'shock' : bang ? 'angry' : toast ? 'grin' : 'smile', armL: 'hold', armR: toast ? 'up' : bang ? 'swing' : 'hold', look: 0.4, seed: sd, flip: i % 2 ? -1 : 1, trim: '#d8a830' }));
    human(-330, 1240, 1.1, t, { body: '#f8f4ec', legs: '#2a2a2a', hair: '#f0f0f0', face: 'calm', armL: 'hold', armR: 'up', seed: 30424 });
    push(-330 + 82 * 1.1, 1240 - 330, 1); ell(0, 0, 80, 14, { wash: '#c8ccd4', washA: 1, w: 2 }); blob([[-50, -4], [-40, -50], [40, -50], [50, -4]], { wash: '#d8dce4', washA: 1, w: 2 }); ell(0, -54, 8, 6, { wash: '#a8acb4', washA: 1, w: 1 }); pop();
    if (toast) for (const x of [-120, 280]) { push(x + 80, 980, 1); blob([[-14, 0], [-16, -40], [16, -40], [14, 0]], { wash: '#a8203a', washA: 0.6, w: 1.6, col: '#c8ccd4' }); pencil([[0, 0], [0, 30]], { w: 2, col: '#c8ccd4', pass2: false }); pop(); }
  }
  function banquet(t) {                                                   // длинный стол: скатерть, поросёнок, виноград, апельсины, графины, канделябр, хлеб
    const tb = rect(-500, 1190, 1240, 120, { wash: '#f8f0e0', washA: 1, w: 2.6, col: '#6a5a4a', key: 30430 }); shadeG(tb.path, 0, 1310, 0, 1190, '#c8b8a0', 0.5); for (let i = 0; i < 14; i++) pencil([[-490 + i * 90, 1310], [-480 + i * 90, 1340]], { w: 4, col: '#d8a830', pass2: false });
    push(100, 1180, 1); blob([[-100, 0], [-90, -50], [-20, -70], [60, -60], [110, -20], [100, 0]], { wash: '#c8783a', washA: 1, w: 2.4, col: '#5a2a0a' }); ell(110, -36, 12, 10, { wash: '#e8302a', washA: 1, w: 1 }); ell(-40, -50, 20, 10, { wash: '#ffd8a0', washA: 0.6, line: false }); ell(0, 6, 130, 14, { wash: '#c8ccd4', washA: 1, w: 2 }); pop();
    for (let i = 0; i < 9; i++) ell(-260 + (i % 3) * 18, 1170 - Math.floor(i / 3) * 16, 10, 10, { wash: '#6a2a6a', washA: 1, w: 1 }); for (let i = 0; i < 4; i++) ell(330 + i * 26, 1172 - (i % 2) * 14, 16, 16, { wash: '#f08a20', washA: 1, w: 1.4, col: '#8a4a08' });
    for (const x of [-400, 500]) { push(x, 1190, 1); blob([[-20, 0], [-26, -50], [-8, -70], [-8, -100], [8, -100], [8, -70], [26, -50], [20, 0]], { wash: '#c8e0e8', washA: 0.4, w: 2, col: '#7a8a90' }); rect(-18, -40, 36, 36, { wash: '#8a1a2a', washA: 0.8, line: false }); pop(); }
    push(220, 1190, 1); pencil([[0, 0], [0, -90]], { w: 6, col: '#c8a040', pass2: false }); pencil([[-50, -90], [50, -90]], { w: 5, col: '#c8a040', pass2: false }); for (const x of [-50, 0, 50]) candle(x, -92, 0.5, t, 30431 + x, 1); glow(0, -140, 80, 'rgba(255,190,110,1)', 0.25); pop();
  }
  function station(t) {                                                   // кухонный столик Тома: кувшин сливок, миска-герой, яйца, бутыль масла, лимоны, соль
    const tb = rect(380, 1440, 1000, 400, { wash: '#8a5a30', washA: 1, w: 3, col: '#3a1a08', key: 30440 }); for (let i = 0; i < 6; i++) pencil([[380, 1460 + i * 26], [1380, 1462 + i * 26]], { w: 2, col: '#5a3418', a: 0.5, pass2: false }); shadeG(tb.path, 0, 1440, 0, 1700, '#3a1a08', 0.5);
    const tip = clamp((t - EV.fs_cream + 0.1) / 0.5); creamJug(300, 1420, 0.9, t, { key: 30441, empty: t > EV.fs_cream, tip: t > EV.fs_cream - 0.1 && t < EV.fs_whisk ? tip : 0 });
    const made = clamp((t - EV.fs_oil) / 0.9); mayoBowl(520, 1470, 0.8, t, { key: 30442, fill: t > EV.fs_yolk ? 1 : 0.0, whisk: t > EV.fs_whisk, col: MY.mayo });
    if (t > EV.fs_yolk && t < EV.fs_oil + 0.3) { ell(520, 1422, 80, 14, { wash: MY.yolk, washA: 1 - made, line: false }); for (let i = 0; i < 3; i++) ell(480 + i * 40, 1420, 16, 10, { wash: '#f0a010', washA: 1 - made, line: false }); }
    if (made > 0) { push(520, 1420, 0.8); blob([[-110 * made, 0], [-60 * made, -50 * made], [0, -90 * made], [60 * made, -40 * made], [110 * made, 0]], { wash: MY.mayo, washA: 1, w: 2, col: MY.mayoS, key: 30443 }); pencil([[-30, -50 * made], [10, -80 * made]], { w: 6, col: '#ffffff', a: 0.8, pass2: false }); pop(); }
    for (let i = 0; i < 3; i++) egg(150 + i * 50, 1520, 0.6, 0.2 * i, { key: 30444 + i, cracked: t > EV.fs_yolk + i * 0.12 });
    push(1010, 1460, 0.9, t > EV.fs_oil - 0.2 && t < EV.fs_oil + 1 ? -0.9 : 0); oilBottle(0, 0, 1.2, {}); pop();
    if (t > EV.fs_oil - 0.1 && t < EV.fs_oil + 1) { pencil(spline([[880, 1320], [760, 1300], [600, 1390]], false, 10), { w: 8, col: MY.oil, pass2: false }); pencil(spline([[880, 1318], [760, 1296], [600, 1386]], false, 10), { w: 2, col: '#fff8c0', pass2: false }); }
    lemonSlice(1150, 1560, 34, 0.5, {}); lemonSlice(1210, 1590, 30, 1.2, {}); push(1260, 1500, 0.8); rect(-26, -60, 52, 60, { wash: '#e8e0d0', washA: 1, w: 1.8 }); txt('SEL', 0, -24, 16, { font: 'Osw', col: '#4a3a2a' }); pop();
    if (t > EV.fs_leg && t < EV.fs_cream - 0.1) { const k = popK(t, EV.fs_leg, 0.4); push(600, 980, k * 0.72, -0.04); blob([[-210, -40], [-230, 0], [-210, 40], [210, 40], [230, 0], [210, -40]], { wash: '#f4e6c8', washA: 1, w: 3, col: '#6a4a24' }); txt('ЛЕГЕНДА', 0, 18, 50, { font: 'Osw', col: '#8a2a1a' }); hudBox('лента ЛЕГЕНДА', -230, -40, 230, 40); pop(); }
    castShadow(760, 1450, 260, 130, 0.5, 0.24);
  }
  WORLD.feast = (t, u, cat) => {
    lay(14, () => { hall(t); haze('#6a4a3a', 0.05); });
    lay(4, () => { banquet(t); guests(t); });
    lay(2.2, () => { chandelier(t); });
    lay(1, () => { lightPool(600, 1460, 700, 120, 'rgba(255,200,120,1)', 0.3); cat(); station(t); });
    lay(0.65, () => { push(-140, 1700, 1.3); for (let i = 0; i < 5; i++) blob([[i * 40 - 60, 0], [i * 40 - 40, -260 - i * 30], [i * 40 - 20, 0]], { wash: '#7a2a2a', washA: 1, w: 2, col: '#3a0e0e' }); pop(); push(1240, 1780, 1.4); candle(0, 0, 1.6, t, 30450, 1); glow(0, -120, 120, 'rgba(255,190,110,1)', 0.28); pop();
      motes(16, [0, 0, 1100, 1300], '#ffe0a0', t, 30451, { sp: 3, sz: 3, a: 0.4, wob: 4 }); moodDark(600, 960, 560, 1500, '#0a0402', 0.42); });
  };
  DIR.feast = {
    outfit: 'courtA', light: { side: -1, rim: '#ffd8a0' }, grade: ['#ffa060', 0.07],
    act: () => [[S0.feast, 'sideeye'], [EV.fs_feast, 'grin'], [EV.fs_cream, 'scared'], [EV.fs_whisk, 'annoyed'], [EV.fs_yolk, 'suspicious'], [EV.fs_oil, 'awe'], [EV.fs_oil + 0.5, 'proud']],
    pose: (t, u, b) => { const wh = t > EV.fs_whisk && t < EV.fs_oil + 0.8; return Object.assign(b, { x: 770, y: 1640, s: 1.14, flip: true, look: t > EV.fs_cream && t < EV.fs_whisk ? [-0.8, 0.3] : [-0.6, 0.5], hand: wh ? [230 + Math.sin(t * 20) * 20, -230] : t > EV.fs_cream - 0.1 && t < EV.fs_whisk ? [330, -280] : [180, -260], handF: [-90, -240], prop: wh ? 'whiskMayoP' : undefined, propAng: wh ? Math.sin(t * 20) * 0.4 : 0, sweat: t > EV.fs_cream && t < EV.fs_oil, apron: 1, tailUp: t > EV.fs_oil + 0.4 }); },
    hud: t => infoPlate(t, EV.fs_cream - 0.1, S1.feast - 0.15, { kind: 'swap', title: 'ЗАМЕНА · ЛЕГЕНДА', a: 'СЛИВКИ', b: 'ЖЕЛТОК + МАСЛО', ia: (s, tt) => INGR_C30.cream(s, tt), ib: (s, tt) => INGR_C30.yolk(s, tt), tb: EV.fs_yolk, y: 760 }),
    cam: () => [[S0.feast, 560, 1080, 0.22], [EV.fs_cream, 600, 1160, 0.26], [EV.fs_yolk, 620, 1200, 0.29], [S1.feast, 640, 1200, 0.31]]
  };
  // переход: клубы порохового дыма накрывают кадр и рассеиваются, открывая зал
  TRANS_IN.feast = { a: 0.3, b: 0.5, runA: 0.4, fx(k, t, A, B) {
    const cover = k < 0.5 ? sm(k * 2) : 1 - sm((k - 0.5) * 2); drawBuf(k < 0.5 ? A : B, 1, 540, 960);
    scr(() => { const r = rng(30460); for (let i = 0; i < 26; i++) { const x = r() * 1080, y = r() * 1920, rr = (180 + r() * 260) * cover; if (rr < 2) continue; ell(x + (k - 0.5) * 200 * (r() - 0.5), y - k * 120, rr, rr * 0.8, { wash: i % 3 ? '#d8d0c8' : '#a8a098', washA: 0.95 * cover, line: false }); } });
  } };
})();
