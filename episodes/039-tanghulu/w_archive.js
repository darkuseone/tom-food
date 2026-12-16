/* 039 — `archive`: «Через полмесяца здорова. Только в хрониках — ни строчки: легенда.»
   Императорский архив: до потолка стеллажи-соты со свитками (красные бирки), лестница, высокое окно с косым лучом, фонарь под потолком;
   слева спит архивариус у свечи. На «полмесяца» на стене листаются 15 листков-дней, на «здорова» разворачивается свиток-картина: наложница пляшет с веером.
   Том-архивариус на «хрониках» вытягивает толстый свиток и раскатывает его по столу — колонки пустые; на «ни строчки» смотрит в лупу (пыль летит),
   на «легенда» шлёпает красную печать «ЛЕГЕНДА». Главный свет — луч из окна + свеча. Переход В сцену: кадр дворца сворачивается в два свитка, раскатывающихся от центра. */
(() => {
  EV.ar_half = wtw('s2', 'полмесяца');
  EV.ar_well = wtw('s2', 'здорова.');
  EV.ar_chron = wtw('s2', 'хрониках');
  EV.ar_none = wtw('s2', 'строчки:');
  EV.ar_leg = wtw('s2', 'легенда.');
  SHAKES.push([EV.ar_leg + 0.12, 0.12, 5]);
  KEYW.push('здорова.', 'легенда.');
  const unK = t => sm(clamp((t - EV.ar_chron + 0.1) / 0.6)), paintK = t => sm(clamp((t - EV.ar_well + 0.25) / 0.5)), stampK = t => clamp((t - EV.ar_leg + 0.05) / 0.22);

  function shelves(t) {                                                   // стеллажи-соты до потолка, свитки с бирками, высокое окно, балки
    vgrad(0, 1900, ['#3a2a1e', '#5a4430', '#6a5038']);
    for (const wx of [500]) { ctx.save(); const w = new Path2D(); w.rect(wx - 80, 120, 160, 300); const g = ctx.createLinearGradient(0, 120, 0, 420); g.addColorStop(0, '#fff6d8'); g.addColorStop(1, '#f0d8a8'); ctx.fillStyle = g; ctx.fill(w); ctx.restore();
      rect(wx - 80, 120, 160, 300, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#2a1a0e' }); for (let i = 1; i < 4; i++) pencil([[wx - 80 + i * 40, 120], [wx - 80 + i * 40, 420]], { w: 4, col: '#2a1a0e', pass2: false }); pencil([[wx - 80, 270], [wx + 80, 270]], { w: 4, col: '#2a1a0e', pass2: false }); }   // высокое окно
    for (const [sx, sw] of [[-560, 420], [-100, 440], [700, 520]]) { const fr = rect(sx, 140, sw, 1500, { wash: '#4a2e1a', washA: 1, w: 3, col: '#140a04', key: 40200 + sx }); shadeG(fr.path, sx, 0, sx + sw, 0, '#140a04', 0.4);
      for (let r2 = 0; r2 < 11; r2++) for (let c = 0; c < Math.floor(sw / 104); c++) { const cx = sx + 14 + c * 104, cy = 160 + r2 * 132, rr = rng(40210 + sx + r2 * 17 + c);
        rect(cx, cy, 92, 118, { wash: '#24160c', washA: 1, w: 1.6, col: '#0a0402' });
        const n = 2 + Math.floor(rr() * 3); for (let k = 0; k < n; k++) { const ry = cy + 100 - k * 30, rx = cx + 8 + rr() * 10; const sc = rect(rx, ry - 22, 74, 24, { wash: ['#e8d8b0', '#d8c090', '#f0e4c4'][k % 3], washA: 1, w: 1.4, col: '#5a4020' }); ell(rx, ry - 10, 6, 12, { wash: '#c8a870', washA: 1, w: 1.2, col: '#5a4020' }); ell(rx + 74, ry - 10, 6, 12, { wash: '#c8a870', washA: 1, w: 1.2, col: '#5a4020' });
          if (rr() > 0.5) { pencil([[rx + 60, ry - 10], [rx + 66, ry + 14]], { w: 2, col: '#8a1a0a', pass2: false }); rect(rx + 60, ry + 12, 12, 18, { wash: '#c8241e', washA: 1, w: 1, col: '#5a0a04' }); } } } }   // свитки с красными бирками
    push(1150, 1640, 1, 0.12); for (const lx of [-50, 50]) pencil([[lx, 0], [lx * 0.6, -1300]], { w: 10, col: '#6a4024', pass2: false }); for (let i = 0; i < 11; i++) pencil([[-48 + i * 2, -60 - i * 116], [48 - i * 2, -60 - i * 116]], { w: 7, col: '#6a4024', pass2: false }); pop();   // лестница
    const bm = rect(-800, 0, 2700, 130, { wash: '#2a1a0e', washA: 1, w: 3, col: '#0a0402', key: 40250 }); shadeG(bm.path, 0, 0, 0, 130, '#000000', 0.4);
  }
  function lantern(t) {                                                   // фонарь под потолком + вывеска-лента на шнурах
    const sw = Math.sin(t * 1.2) * 0.04; push(780, 130, 1, sw); pencil([[0, 0], [0, 120]], { w: 3, col: '#140a04', pass2: false });
    const ln = blob([[-50, 120], [-64, 190], [-50, 260], [50, 260], [64, 190], [50, 120]], { wash: '#f0c070', washA: 1, w: 2.4, col: '#5a2a04', key: 40255 }); shadeG(ln.path, -64, 0, 64, 0, '#8a4a0a', 0.4); for (let k = 0; k < 4; k++) pencil([[-54 + k * 36, 126], [-60 + k * 40, 254]], { w: 1.6, col: '#8a5a1a', a: 0.6, pass2: false });
    rect(-34, 106, 68, 16, { wash: '#2a1a0a', washA: 1, w: 1.4, col: '#000' }); rect(-34, 258, 68, 14, { wash: '#2a1a0a', washA: 1, w: 1.4, col: '#000' }); glow(0, 190, 150, 'rgba(255,200,120,1)', 0.32); pop();
  }
  function sleeper(t) {                                                   // слева: архивариус спит над свитком у свечи, на «строчки» вскакивает
    const up = t > EV.ar_none + 0.1, zz = (t * 0.8) % 1;
    push(390, 1440, 0.85); rect(-160, -150, 320, 26, { wash: '#5a3a1e', washA: 1, w: 2, col: '#1a0a04' }); for (const lx of [-140, 140]) rect(lx - 10, -124, 20, 124, { wash: '#4a2a14', washA: 1, w: 2, col: '#1a0a04' });
    human(-40, 0, 1, t, { body: '#5a4a6a', legs: '#2a2a3a', hair: '#9a9a9a', face: up ? 'shock' : 'calm', armL: up ? 'up' : 'down', armR: up ? 'up' : 'hold', long: 1, seed: 40260, beard: 'long', hat: 'merchant', hatCol: '#1a1a24' });
    if (!up) for (let i = 0; i < 3; i++) { const q = (zz + i / 3) % 1; txt('z', 20 + q * 60, -380 - q * 120, 26 + q * 20, { font: 'Hand', col: '#f4e8c8', a: 1 - q }); }
    push(90, -150, 1); rect(-12, -60, 24, 60, { wash: '#f4ecd8', washA: 1, w: 1.4, col: '#6a5a3a' }); const fl = 1 + Math.sin(t * 13) * 0.08; blob([[-7, -60], [0, -60 - 28 * fl], [7, -60]], { wash: '#ffd060', washA: 1, line: false }); glow(0, -74, 90, 'rgba(255,200,110,1)', 0.35); pop();   // свеча
    pop();
  }
  function wall(t) {                                                      // на стене: листки-дни (полмесяца летят) и свиток-картина «здорова»
    push(330, 700, 1); pencil([[-110, 0], [110, 0]], { w: 4, col: '#2a1a0a', pass2: false });
    const pk = paintK(t), H = 440 * pk; rect(-130, -10, 260, 20, { wash: '#6a3a14', washA: 1, w: 2, col: '#1a0a04' });
    if (H > 4) { const sc = rect(-120, 10, 240, H, { wash: '#f4e8c8', washA: 1, w: 2, col: '#5a4020', key: 40270 }); shadeG(sc.path, -120, 0, 120, 0, '#a88a5a', 0.25);
      ctx.save(); ctx.clip(sc.path); push(0, 230, 1); human(0, 170, 0.72, t, { body: '#e86a8a', legs: '#e86a8a', hair: '#1a0e08', face: 'smile', armL: 'up', armR: 'wave', long: 1, seed: 40272 }); push(62, -40, 1, Math.sin(t * 4) * 0.3); ell(0, -30, 34, 32, { wash: '#f8d870', washA: 1, w: 1.4, col: '#8a5a10' }); pencil([[0, -4], [0, 16]], { w: 3, col: '#6a3a10', pass2: false }); pop();
        for (let i = 0; i < 5; i++) pencil([[-70 + i * 34, 150], [-60 + i * 34, 136]], { w: 2, col: '#5a8a5a', pass2: false }); pop(); ctx.restore();
      rect(-130, 10 + H, 260, 20, { wash: '#6a3a14', washA: 1, w: 2, col: '#1a0a04' }); }
    pop();
    if (t > EV.ar_half - 0.2 && t < EV.ar_well + 0.6) { const k = clamp((t - EV.ar_half + 0.2) / (EV.ar_well - EV.ar_half + 0.2)), n = Math.floor(k * 15);   // 15 листков-дней срываются и летят
      push(560, 820, 1); rect(-70, -90, 140, 170, { wash: '#f8f0dc', washA: 1, w: 2, col: '#5a4020' }); rect(-70, -90, 140, 34, { wash: '#c8241e', washA: 1, w: 1.6, col: '#5a0a04' }); for (let i = 0; i < 4; i++) pencil([[-50, -30 + i * 24], [50, -30 + i * 24]], { w: 2, col: '#a89878', a: 0.6, pass2: false });
      for (let i = 0; i < Math.min(n, 15); i++) { const q = clamp((k * 15 - i) / 2), r = rng(40280 + i); if (q >= 1) continue; push(q * (120 + r() * 200), q * q * 500 - q * 60, 1, q * (2 + r() * 3)); rect(-60, -80, 120, 150, { wash: '#f8f0dc', washA: 1 - q, w: 1.4, col: '#5a4020', a: 1 - q }); pop(); }
      pop(); }
  }
  function desk(t) {                                                      // стол Тома: свиток раскатывается — пустые колонки, тушечница, кисть, печать, стопка
    push(540, 1450, 1); ell(0, 14, 300, 26, { wash: '#000000', washA: 0.3, line: false });
    const tb = rect(-290, -18, 580, 36, { wash: '#6a4222', washA: 1, w: 2.6, col: '#1a0a04', key: 40290 }); hatch(tb.path, tb.bb, { gap: 9, a: 0.2, col: '#2a1408', ang: 0.02, key: 40291, w: 1.2 }); for (const lx of [-260, 260]) rect(lx - 14, 18, 28, 160, { wash: '#4a2a14', washA: 1, w: 2, col: '#1a0a04' });
    const u = unK(t), L = 20 + 440 * u; if (t > EV.ar_chron - 0.2) { const sc = rect(-60 - L * 0.5, -30, L, 22, { wash: '#f4e8c8', washA: 1, w: 1.6, col: '#6a5030', key: 40292 });
      const sh = poly([[-60 - L * 0.5, -30], [-60 + L * 0.5, -30], [-30 + L * 0.5, -150], [-90 - L * 0.5, -150]], { wash: '#f6ecd0', washA: 1, w: 2, col: '#6a5030', key: 40293 }); shadeG(sh.path, 0, -150, 0, -30, '#c8b088', 0.25); pencil([[-84 - L * 0.5, -138], [-36 + L * 0.5, -138]], { w: 3, col: '#c8241e', a: 0.6, pass2: false }); pencil([[-64 - L * 0.5, -42], [-56 + L * 0.5, -42]], { w: 3, col: '#c8241e', a: 0.6, pass2: false });   // лист в перспективе, красная разлиновка
      for (let i = 0; i < Math.floor(L / 34); i++) { const lx = -60 - L * 0.5 + 20 + i * 34; pencil([[lx, -46], [lx + 10, -132]], { w: 2, col: '#b8986a', a: 0.8, pass2: false }); }   // пустые колонки
      ell(-60 + L * 0.5, -40, 16, 34, { wash: '#c8a870', washA: 1, w: 2, col: '#5a4020' }); ell(-60 - L * 0.5, -40, 10, 30, { wash: '#c8a870', washA: 1, w: 1.6, col: '#5a4020' }); }
    const st = stampK(t); if (st > 0) { push(-60, -90, 1 + (1 - st) * 0.8, -0.12); ctx.globalAlpha *= Math.min(1, st * 1.5); rect(-96, -30, 192, 60, { wash: 'rgba(200,36,30,0.12)', washA: 1, w: 5, col: '#c8241e' }); txt('ЛЕГЕНДА', 0, 12, fitSize('ЛЕГЕНДА', 40, 'Osw', 170), { font: 'Osw', col: '#c8241e', align: 'center' }); if (st >= 1) hudBox('ar_stamp', -96, -30, 96, 30); pop(); }
    if (t < EV.ar_chron - 0.2) { push(-60, -40, 1); const rl = rect(-160, -30, 320, 60, { wash: '#e8d8b0', washA: 1, w: 2, col: '#5a4020', key: 40294 }); shadeG(rl.path, 0, -30, 0, 30, '#8a6a3a', 0.4); ell(-160, 0, 14, 30, { wash: '#c8a870', washA: 1, w: 1.6, col: '#5a4020' }); ell(160, 0, 14, 30, { wash: '#c8a870', washA: 1, w: 1.6, col: '#5a4020' }); rect(-20, -30, 40, 60, { wash: '#c8241e', washA: 0.9, w: 1, col: '#5a0a04' }); pop(); }   // свёрнутая хроника
    push(220, -18, 1); const ink = rect(-46, -26, 92, 26, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000', key: 40296 }); ell(-10, -24, 26, 6, { wash: '#0a0a0a', washA: 1, line: false }); pencil([[20, -30], [70, -90]], { w: 5, col: '#6a4a24', pass2: false }); blob([[64, -84], [78, -110], [84, -94]], { wash: '#1a1a1a', washA: 1, w: 1, col: '#000' }); pop();   // тушечница и кисть
    push(-250, -18, 1); for (let i = 0; i < 4; i++) rect(-50 + i * 4, -22 - i * 20, 100, 20, { wash: ['#e8d8b0', '#d8c090', '#f0e4c4', '#c8b080'][i], washA: 1, w: 1.4, col: '#5a4020' }); pop();   // стопка свитков
    pop();
  }
  function dust(t) {                                                      // пыль из свитка на «ни строчки»
    if (t < EV.ar_none - 0.1 || t > EV.ar_none + 1.6) return; const q = (t - EV.ar_none + 0.1) / 1.7;
    for (let i = 0; i < 22; i++) { const r = rng(40300 + i); ell(380 + r() * 320 + Math.sin(t * 3 + i) * 20, 1400 - q * (120 + r() * 260), 5 + r() * 9, 5 + r() * 9, { wash: '#d8c8a8', washA: 0.5 * (1 - q), line: false }); }
  }
  function front(t) {                                                     // передний план: край стеллажа со свитками, свисающая бирка, кувшин с кистями
    const fr = rect(-200, 200, 250, 1900, { wash: '#2a1a0e', washA: 1, w: 3, col: '#0a0402', key: 40310 }); shadeG(fr.path, -200, 0, 50, 0, '#000000', 0.5); for (let i = 0; i < 6; i++) { rect(-190, 400 + i * 230, 230, 20, { wash: '#3a2414', washA: 1, w: 1.6, col: '#0a0402' }); for (let k = 0; k < 3; k++) ell(20, 380 + i * 230 - k * 30, 10, 14, { wash: '#d8c090', washA: 1, w: 1.4, col: '#5a4020' }); }
    pencil([[30, 1060], [44, 1180]], { w: 2, col: '#8a1a0a', pass2: false }); rect(32, 1176, 26, 40, { wash: '#c8241e', washA: 1, w: 1.4, col: '#5a0a04', rot: 0.1 });
    push(1220, 1980, 1.2); const jg = blob([[-70, 0], [-90, -110], [-50, -180], [50, -180], [90, -110], [70, 0]], { wash: '#3a5a7a', washA: 1, w: 3, col: '#0a1a2a', key: 40315 }); shadeG(jg.path, -90, 0, 90, 0, '#0a1a2a', 0.5); pencil(spline([[-80, -90], [0, -110], [80, -90]], false, 8), { w: 3, col: '#e8e8f0', pass2: false });
    for (let i = 0; i < 5; i++) { const a = -0.4 + i * 0.2; pencil([[0, -170], [Math.sin(a) * 200, -170 - Math.cos(a) * 200]], { w: 6, col: '#6a4a24', pass2: false }); } pop();   // кисти в кувшине
  }
  WORLD.archive = (t, u, cat) => {
    lay(9, () => { shelves(t); rays(500, 280, 1.05, 0.22, 1700, 'rgba(255,236,190,1)', 0.18, 5, t); });
    lay(5, () => { lantern(t); wall(t); });
    lay(3, () => { sleeper(t); motes(30, [200, 300, 1000, 1500], '#ffe8c0', t, 40320, { sp: 2.5, sz: 2.6, a: 0.55, wob: 18 }); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#5a3a22', washA: 1, w: 2, col: '#1a0a04', key: 40325 }); for (let i = 0; i < 12; i++) pencil([[-800 + i * 240, 1500], [-1200 + i * 300, 2200]], { w: 2, col: '#3a2010', a: 0.4, pass2: false }); hatch(fl.path, fl.bb, { gap: 30, a: 0.12, col: '#1a0a04', ang: 0.02, key: 40326, w: 2 });
      lightPool(560, 1580, 620, 140, 'rgba(255,214,150,1)', 0.36); desk(t); dust(t); cat(); castShadow(820, 1660, 240, 120, 0.4, 0.28); });
    lay(0.7, () => { front(t); moodDark(620, 1050, 600, 1450, '#0a0402', 0.34); });
  };
  DIR.archive = {
    outfit: 'archA', light: { side: -1, rim: '#ffd8a0' }, grade: ['#ffc880', 0.07],
    act: () => [[S0.archive, 'talk'], [EV.ar_well, 'smug'], [EV.ar_chron, 'suspicious'], [EV.ar_none, 'sideeye'], [EV.ar_leg, 'proud']],
    pose: (t, u, b) => { const roll = t > EV.ar_chron - 0.15 && t < EV.ar_none - 0.1, look = t > EV.ar_none - 0.1 && t < EV.ar_leg - 0.05, stamp = t > EV.ar_leg - 0.05, sk = stamp ? Math.max(0, Math.sin((t - EV.ar_leg) * 14)) * Math.exp(-(t - EV.ar_leg) * 3) : 0;
      return Object.assign(b, { x: 800, y: 1650, s: 1.15, flip: true, look: roll || look || stamp ? [-0.6, 0.6] : t < EV.ar_chron ? [-0.9, -0.3] : [-0.3, 0],
        hand: roll ? [180, -230] : look ? [150, -330] : stamp ? [175, -230 + sk * 40] : [140, -260], prop: look ? 'magP' : stamp ? 'stampP' : undefined, propAng: look ? 0.3 : 0,
        handF: roll ? [-145, -218] : [-110, -210], squint: look, tailUp: stamp }); },
    hud: t => { infoPlate(t, EV.ar_none - 0.1, S1.archive - 0.1, { kind: 'num', title: 'ЗАПИСЕЙ В ХРОНИКАХ', big: '0', sub: 'про «лекарство» — ни одной', y: 520 }); },
    cam: () => [[S0.archive, 610, 1170, 0.27], [EV.ar_chron, 600, 1190, 0.3], [EV.ar_leg, 595, 1200, 0.32], [S1.archive, 600, 1200, 0.32]]
  };
  TRANS_IN.archive = { a: 0.1, b: 0.55, runA: 1, fx(k, t, A, B) {       // кадр дворца сворачивается к краям в два свитка — от центра раскатывается архив
    const e = sm(k), gap = e * 640, R = 46 + 20 * Math.sin(k * Math.PI);
    drawBuf(A, 1, 540, 960); const pb = new Path2D(); pb.rect(540 - gap, -40, gap * 2, 2000); inPath(pb, () => drawBuf(B, 1.04 - e * 0.04, 540, 960));
    scr(() => { for (const sd of [-1, 1]) { const x = 540 + sd * gap; if (x < -80 || x > 1160) continue; const r = rect(x - R, -40, R * 2, 2000, { wash: '#e8d4a8', washA: 1, w: 3, col: '#5a4020' }); shadeG(r.path, x - R, 0, x + R, 0, '#8a6a3a', 0.55);
      for (let i = 0; i < 14; i++) { const yy = ((i * 150 + t * 400 * sd) % 2100 + 2100) % 2100 - 60; pencil([[x - R + 6, yy], [x + R - 6, yy + 20]], { w: 2, col: '#a8845a', a: 0.5, pass2: false }); }
      for (const yy of [-30, 1950]) ell(x, yy, R + 14, 22, { wash: '#6a3a14', washA: 1, w: 2, col: '#1a0a04' }); } });
  } };
})();
