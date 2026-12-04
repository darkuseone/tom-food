/* 033 — `cretors`: «В 1885-м чикагец Креторс выкатил паровую тележку — попкорн стал уличной едой.»
   Чикаго, 1885, вечер: кирпичные дома с вывесками, газовые фонари, телеграфные столбы с проводами, конка, брусчатка. Чарльз Креторс (усы,
   жилет) выкатывает красную паровую тележку с витриной; Том в цилиндре (victorian) помогает и держит кулёк. По словам: «1885-м» — фонарщик
   зажигает фонарь; «Креторс» — над лавкой вспыхивает вывеска C. CRETORS & CO; «выкатил» — тележка въезжает слева, колёса крутятся; «паровую» —
   труба пыхтит паром, свисток; «тележку» — в стеклянном котле скачут хлопья; «уличной едой» — собирается толпа: мальчишки, дама, рабочий,
   у каждого кулёк. Главный свет — газовые фонари и лампа тележки (тёплые), второй — сизые сумерки. Переход В сцену: клубы пара катятся
   слева направо и, растворяясь, оставляют за собой улицу. */
(() => {
  EV.cr_year = wtw('s3', '1885-м');
  EV.cr_name = wtw('s3', 'Креторс');
  EV.cr_roll = wtw('s3', 'выкатил');
  EV.cr_steam = wtw('s3', 'паровую');
  EV.cr_cart = wtw('s3', 'тележку');
  EV.cr_street = wtw('s3', 'уличной');
  SHAKES.push([EV.cr_steam + 0.1, 0.1, 3]);
  KEYW.push('Креторс', 'паровую');
  const cartX = t => t < EV.cr_roll ? -500 : -500 + 900 * sm(clamp((t - EV.cr_roll) / 1.1));

  function street(t) {                                                    // дальний план: небо в сумерках, кирпичные дома, окна, провода, конка
    vgrad(-700, 1200, ['#1a2040', '#4a4a6a', '#a87a6a', '#d8a080']);
    for (let i = 0; i < 6; i++) { const bx = -600 + i * 420, bh = 700 + (i % 3) * 160, by = 1100 - bh; const b = rect(bx, by, 400, bh, { wash: ['#8a3a2a', '#6a3a30', '#9a4a32'][i % 3], washA: 1, w: 3, col: '#2a1008', key: 33801 + i });
      hatch(b.path, bbOf([[bx, by], [bx + 400, 1100]]), { gap: 16, a: 0.25, col: '#3a1408', ang: 0, key: 33811 + i, w: 1.2 }); rect(bx - 10, by - 30, 420, 34, { wash: '#4a2a20', washA: 1, w: 2 });
      for (let r = 0; r < Math.floor(bh / 170); r++) for (let c = 0; c < 3; c++) { const wx = bx + 40 + c * 120, wy = by + 60 + r * 170, lit = ((i + r + c) % 3) > 0; rect(wx, wy, 80, 110, { wash: lit ? '#ffd890' : '#2a2a3a', washA: lit ? 0.85 + Math.sin(t * 2 + i + r) * 0.05 : 1, w: 2.4, col: '#2a1008' }); pencil([[wx + 40, wy], [wx + 40, wy + 110]], { w: 3, col: '#2a1008', pass2: false }); poly([[wx - 6, wy], [wx + 40, wy - 26], [wx + 86, wy]], { wash: '#5a2a1a', washA: 1, w: 1.6 }); } }
    for (let i = 0; i < 4; i++) { const px = -400 + i * 640; pencil([[px, 1100], [px, 260]], { w: 10, col: '#3a2414', pass2: false }); pencil([[px - 60, 300], [px + 60, 300]], { w: 6, col: '#3a2414', pass2: false }); }
    for (let k = 0; k < 3; k++) pencil(spline([[-400, 300 + k * 10], [-80, 360 + k * 10], [240, 300 + k * 10], [560, 360 + k * 10], [880, 300 + k * 10], [1200, 360 + k * 10], [1520, 300 + k * 10]], false, 10), { w: 2, col: '#1a1008', a: 0.7, pass2: false });
    push(1500 - ((t * 60) % 2600), 1040, 0.9); rect(-200, -200, 400, 160, { wash: '#c8a040', washA: 1, w: 3, col: '#3a2408' }); for (let i = 0; i < 5; i++) rect(-180 + i * 76, -180, 56, 60, { wash: '#ffe0a0', washA: 0.8, w: 1.6 }); for (const wx of [-120, 120]) ell(wx, -30, 34, 34, { wash: '#2a1a10', washA: 1, w: 2 });
    push(300, -60, 1); blob([[-80, 0], [-60, -110], [60, -110], [80, 0]], { wash: '#5a3a20', washA: 1, w: 2 }); for (const lx of [-40, 40]) pencil([[lx, 0], [lx + Math.sin(t * 8) * 10, 70]], { w: 10, col: '#4a2a14', pass2: false }); pop(); pop();
  }
  function shop(t) {                                                      // средний план: лавка Креторса с витриной и вывеской, фонарщик, газовые фонари, толпа
    push(-60, 1100, 1); const sh = rect(-260, -420, 520, 420, { wash: '#4a2a1a', washA: 1, w: 3, col: '#1a0a04', key: 33830 }); rect(-220, -340, 440, 240, { wash: '#ffd890', washA: 0.8, w: 3, col: '#2a1408' });
    for (let i = 0; i < 4; i++) { popPile(-160 + i * 110, -110, 0.5, t, 6, 33831 + i * 10); } for (let i = 0; i < 3; i++) pencil([[-220 + i * 147, -340], [-220 + i * 147, -100]], { w: 5, col: '#2a1408', pass2: false });
    if (t > EV.cr_name) { const k = popK(t, EV.cr_name, 0.35); push(820, -700, k * 0.6); pencil([[-230, -46], [-300, 300]], { w: 3, col: '#1a1a1a', pass2: false }); pencil([[230, -46], [300, 300]], { w: 3, col: '#1a1a1a', pass2: false }); rect(-250, -46, 500, 92, { wash: '#1a2a1a', washA: 1, w: 3, col: '#d8a838' }); txt('C. CRETORS & CO', 0, 16, 44, { font: 'Osw', col: '#f0c860' }); hudBox('вывеска CRETORS', -250, -46, 250, 46); pop(); } pop();
    for (const lx of [380, 1180]) { pencil([[lx, 1120], [lx, 640]], { w: 12, col: '#1a1a1a', pass2: false }); poly([[lx - 40, 640], [lx + 40, 640], [lx + 30, 570], [lx - 30, 570]], { wash: '#2a2a2a', washA: 1, w: 2 });
      const lit = lx === 1180 || t > EV.cr_year + 0.3; ell(lx, 605, 22, 26, { wash: lit ? '#ffe8a0' : '#6a6a5a', washA: 1, line: false }); if (lit) glow(lx, 605, 120, 'rgba(255,220,140,1)', 0.55); }
    const lq = t > EV.cr_year ? clamp((t - EV.cr_year) / 0.5) : 0; human(330, 1180, 1.25, t, { body: '#3a3a4a', legs: '#2a2a3a', hair: '#4a3020', face: 'calm', armL: 'down', armR: 'stick', seed: 33840, hat: 'cap', hatCol: '#2a2a3a' });
    if (lq > 0 && lq < 1) glow(380, 605, 40, 'rgba(255,200,120,1)', 0.6);
    const crowd = t > EV.cr_street - 0.4 ? sm(clamp((t - EV.cr_street + 0.4) / 0.8)) : 0;
    const P = [[920, 1220, '#5a6a8a', 'smile', 1.1, 'hold'], [1060, 1240, '#8a3a4a', 'grin', 1.15, 'hold'], [620, 1250, '#6a5a3a', 'grin', 0.85, 'up'], [760, 1260, '#3a5a3a', 'smile', 0.8, 'hold']];
    P.forEach(([px, py, col, face, s, arm], i) => { const x = px + (1 - crowd) * 300 * (i % 2 ? 1 : -1); if (crowd <= 0 && i > 1) return; human(x, py, s * 1.2, t, { body: col, legs: '#2a2a2a', hair: ['#3a2010', '#c89a5a', '#1a1008', '#6a3a1a'][i], face: crowd > 0.5 ? face : 'calm', armL: 'down', armR: crowd > 0.5 ? arm : 'down', seed: 33850 + i, hat: i === 0 ? 'merchant' : i === 1 ? 'cap' : undefined, hatCol: '#2a2a3a', long: i === 1 ? 1 : 0 });
      if (crowd > 0.5) paperBag(x + 50 * s, py - 260 * s, 0.35 * s, t, { key: 33860 + i }); });
  }
  function cart(t) {                                                      // ближний план: брусчатка, тележка Креторса с паром, сам Креторс, скачущие хлопья
    const cx = cartX(t), moving = t > EV.cr_roll && t < EV.cr_roll + 1.1;
    cretorsWagon(cx, 1400, 0.95, t, { roll: (cx + 500) / 70, steam: t > EV.cr_steam - 0.2, popping: t > EV.cr_cart, key: 33870 });
    if (t > EV.cr_steam && t < EV.cr_steam + 0.6) { const q = (t - EV.cr_steam) / 0.6; for (let i = 0; i < 4; i++) ell(cx + 256 + i * 20, 1400 - 430 - q * 180 - i * 30, 30 + q * 60, 24 + q * 40, { wash: '#f4f4f0', washA: 0.7 * (1 - q), line: false }); }
    human(cx - 320, 1420, 1.35, t, { body: '#3a2a20', legs: '#2a2a2a', hair: '#2a1a10', face: t > EV.cr_street ? 'grin' : t > EV.cr_roll ? 'smile' : 'calm', armL: 'hold', armR: t > EV.cr_cart ? 'wave' : 'hold', seed: 33880, beard: 1, hat: 'merchant', hatCol: '#2a1a10' });
    if (moving) for (let i = 0; i < 5; i++) { const q = (t * 3 + i / 5) % 1; ell(cx - 200 - q * 160, 1460 + (i % 2) * 10, 10 - q * 6, 5, { wash: '#a89070', washA: 0.6 * (1 - q), line: false }); }
  }
  function front(t) {                                                     // передний план: брусчатка крупно, пожарный гидрант, газетная тумба, лужа с отражением фонаря
    const r = rng(33890); for (let row = 0; row < 3; row++) for (let i = 0; i < 12; i++) { const bx = -500 + i * 200 + (row % 2) * 100, by = 1760 + row * 70; blob([[bx - 90, by], [bx - 80, by - 30], [bx + 80, by - 30], [bx + 90, by], [bx + 80, by + 30], [bx - 80, by + 30]], { wash: ['#5a5050', '#6a6060', '#4a4444'][Math.floor(r() * 3)], washA: 1, w: 2, col: '#1a1414' }); }
    ell(700, 1800, 160, 26, { wash: '#2a3050', washA: 0.8, line: false }); ell(700, 1800, 20, 8, { wash: '#ffd890', washA: 0.7, line: false });
    push(-180, 1960, 1.4); rect(-80, -420, 160, 420, { wash: '#6a4a2a', washA: 1, w: 3, col: '#1a0a04' }); for (let i = 0; i < 4; i++) rect(-70, -400 + i * 90, 140, 70, { wash: ['#f0e4c8', '#e8d8b0', '#f4ecd8', '#d8c8a0'][i], washA: 1, w: 1.6 }); for (let i = 0; i < 8; i++) pencil([[-60, -385 + i * 45], [50, -385 + i * 45]], { w: 2, col: '#5a4a3a', a: 0.6, pass2: false }); pop();
    push(1270, 1960, 1.4); rect(-40, -140, 80, 140, { wash: '#c8241a', washA: 1, w: 3, col: '#5a0a08' }); ell(0, -150, 46, 24, { wash: '#c8241a', washA: 1, w: 3, col: '#5a0a08' }); ell(-50, -90, 14, 14, { wash: '#a81a10', washA: 1, w: 2 }); ell(50, -90, 14, 14, { wash: '#a81a10', washA: 1, w: 2 }); pop();
  }
  WORLD.cretors = (t, u, cat) => {
    lay(14, () => { street(t); haze('#a88090', 0.08); });
    lay(3.2, () => { shop(t); });
    lay(1, () => { const ground = rect(-800, 1360, 2700, 400, { wash: '#4a4040', washA: 1, w: 2, col: '#1a1414', key: 33895 }); hatch(ground.path, bbOf([[-800, 1360], [1900, 1760]]), { gap: 30, a: 0.3, col: '#2a2424', ang: 0, key: 33896, w: 2 });
      lightPool(cartX(t), 1440, 520, 110, 'rgba(255,200,120,1)', 0.35); cart(t); cat(); castShadow(800, 1630, 260, 120, 0.7, 0.28); });
    lay(0.65, () => { front(t); motes(10, [0, 400, 1100, 1300], '#ffe0b0', t, 33897, { sp: -2, sz: 3, a: 0.3, wob: 5 }); moodDark(560, 1000, 560, 1500, '#0a0818', 0.35); });
  };
  DIR.cretors = {
    outfit: 'victorian', light: { side: -1, rim: '#ffd090' }, grade: ['#c890a0', 0.05],
    act: () => [[S0.cretors, 'proud'], [EV.cr_name, 'grin'], [EV.cr_roll, 'awe'], [EV.cr_steam, 'shock'], [EV.cr_cart, 'laugh'], [EV.cr_street, 'proud']],
    pose: (t, u, b) => Object.assign(b, { x: 780, y: 1620, s: 1.14, flip: true, look: t > EV.cr_roll && t < EV.cr_street ? [-0.9, 0.1] : [-0.4, 0.2], hand: t > EV.cr_street ? [170, -330] : [140, -260], handF: [-90, -230], prop: t > EV.cr_street ? 'bagP' : null, propAng: 0, tailUp: t > EV.cr_cart }),
    cam: () => [[S0.cretors, 680, 1080, 0.22], [EV.cr_name, 600, 1000, 0.22], [EV.cr_roll, 640, 1100, 0.23], [EV.cr_cart, 660, 1120, 0.24], [S1.cretors, 700, 1110, 0.26]],
    hud: t => infoPlate(t, EV.cr_steam, S1.cretors - 0.1, { kind: 'swap', title: 'КАК ЖАРЯТ', a: 'КОСТЁР', b: 'ПАР + МАСЛО', ia: INGR_C33.fire, ib: INGR_C33.oil, tb: EV.cr_cart, y: 560 })
  };
  // переход: клубы пара катятся слева направо; за ними — улица; кромка — белые пухлые клубы
  TRANS_IN.cretors = { a: 0.3, b: 0.55, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), x0 = -300 + e * 1700; drawBuf(A, 1, 540, 960);
    const puffs = []; for (let i = 0; i < 12; i++) { const r = rng(33898 + i); puffs.push([x0 + (r() - 0.5) * 160, i * 175 + (r() - 0.5) * 60, 120 + r() * 70]); }
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(-10, -10, Math.max(0, x0) + 10, 1940); puffs.forEach(([x, y, r]) => { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.283); }); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.save(); ctx.fillStyle = 'rgba(244,244,240,0.55)'; puffs.forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x + r * 0.4, y, r * 0.75, 0, 6.283); ctx.fill(); }); ctx.restore(); });
  } };
})();
