/* 036 — `boom`: «В 1970-х о нём писали женские журналы — и пошёл бум!»
   Слой 1970-х (журналы запускают моду): Том (оранжевый свитер 70-х, фартук) в токийской кофейне-кондитерской 1970-х: обои с психоделическими кругами, деревянные панели, шарообразные лампы, стойка с журналами, телевизор на тумбе,
   оранжевый диван, плакат с растущей стрелкой. «В 1970-х» — табличка эпохи; «писали» — Том листает журнал, на развороте картинка чизкейка (дрожит), посетительницы в клёшах листают такие же,
   «женские журналы» — над стопкой журналов вспыхивают сердечки; «и пошёл бум!» — Том подбрасывает журнал, из-за прилавка вырастает очередь (пять человек по одному), коробки с тортами летят вверх, на стене бьёт «БУМ!» звездой и конфетти.
   Главный свет — шаровые лампы (тёплый янтарь), второй — окно (дневной, холодный). Переход В сцену: «страница» — страница журнала переворачивается справа налево, на обороте — точечный растр печати. */
(() => {
  EV.bm_year = wtw('s5', '1970-х');
  EV.bm_wrote = wtw('s5', 'писали');
  EV.bm_fem = wtw('s5', 'женские');
  EV.bm_mags = wtw('s5', 'журналы');
  EV.bm_went = wtw('s5', 'пошёл');
  EV.bm_boom = wtw('s5', 'бум!');
  SHAKES.push([EV.bm_boom + 0.02, 0.16, 8]);
  KEYW.push('журналы', 'бум!');
  const readK = t => 1 - sm(clamp((t - EV.bm_went) / 0.3));
  const tossK = t => clamp((t - EV.bm_boom) / 0.9);
  const queue = t => clamp((t - EV.bm_went) / 1.3);

  function window_(t) {                                                   // дальний план: дневное окно — крыши Токио, неоновые вывески, облака
    vgrad(-700, 1600, ['#78b8e8', '#c8e0f0', '#f4f0e0']);
    for (let i = 0; i < 4; i++) { const q = rng(37301 + i), cx = ((q() * 1900 + t * (8 + q() * 6)) % 2100) - 300; push(cx, -200 + q() * 400, 1); for (const [dx, dy, r] of [[0, 0, 70], [70, -16, 90], [150, 0, 70]]) ell(dx, dy, r, r * 0.55, { wash: '#ffffff', washA: 0.85, line: false }); pop(); }
    for (const [bx, bw, bh, col] of [[-100, 200, 420, '#8a8aa8'], [130, 160, 340, '#a08a98'], [330, 220, 460, '#7a8aa0'], [780, 200, 400, '#9a8aa8'], [1010, 240, 500, '#7a7a98'], [1280, 200, 380, '#a0909c']]) { const p = rect(bx, 900 - bh, bw, bh, { wash: col, washA: 1, w: 2.4, col: '#2a2a44', key: 37310 + bx }); windows(bx + 8, 900 - bh + 14, bw - 16, bh - 28, 5, Math.floor(bh / 40), bx, 0.35, '#fff0b8', '#a8d8f8', 0.7); }
    for (const [sx, sy, c] of [[300, 640, '#e8402a'], [860, 560, '#2a8ad8']]) { rect(sx - 70, sy - 30, 140, 60, { wash: c, washA: 1, w: 2.4, col: '#1a1a2a' }); txt('ケーキ', sx, sy + 12, 34, { font: 'Osw', col: '#ffffff', align: 'center' }); }
    haze('#d8e8f0', 0.1);
  }
  function room(t) {                                                      // средний план: психоделические обои, панели, окно, шаровые лампы, плакат-график, ТВ на тумбе, стойка с журналами
    rect(-300, 360, 1800, 1100, { wash: '#e8b050', washA: 1, w: 3, col: '#4a2a08', key: 37320 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) { const cx = -200 + c * 220 + (r % 2) * 110, cy = 440 + r * 200; for (const [rr, col] of [[84, '#c8602a'], [58, '#f0d890'], [32, '#8a3a1a']]) ell(cx, cy, rr, rr, { wash: col, washA: 0.9, line: false }); }
    rect(-300, 990, 1800, 470, { wash: '#6a3a1e', washA: 1, w: 3, col: '#1a0a04', key: 37321 }); for (let i = 0; i < 16; i++) pencil([[-300 + i * 120, 990], [-300 + i * 120, 1460]], { w: 2, col: '#3a1a08', a: 0.6, pass2: false });
    push(190, 600, 1); const win = rect(-130, -190, 260, 420, { wash: '#78b8e8', washA: 1, w: 7, col: '#3a2010', key: 37322 }); ctx.save(); ctx.beginPath(); ctx.rect(-130, -190, 260, 420); ctx.clip(); ctx.translate(-190, -600); window_(t); ctx.restore(); pencil([[0, -190], [0, 230]], { w: 6, col: '#3a2010', pass2: false }); pop();
    for (const lx of [480, 900]) { const sw = Math.sin(t * 1.4 + lx) * 0.03; push(lx, 360, 1, sw); pencil([[0, -100], [0, 40]], { w: 2.4, col: '#2a1408', pass2: false }); ell(0, 100, 62, 62, { wash: '#fff0c8', washA: 0.95, w: 2.4, col: '#7a4a10', key: 37330 + lx }); ell(-18, 80, 16, 12, { wash: '#ffffff', washA: 0.7, line: false }); glow(0, 100, 260, 'rgba(255,190,90,1)', 0.42); pop(); }
    push(1050, 1060, 1); rect(-100, -20, 200, 120, { wash: '#4a2a14', washA: 1, w: 3, col: '#1a0a04', key: 37340 }); const tv = rect(-86, -190, 172, 170, { wash: '#8a6a3a', washA: 1, w: 3, col: '#2a1408', key: 37341 }); const sc = rect(-70, -174, 110, 138, { wash: '#2a3a4a', washA: 1, w: 2, col: '#0a0a12' }); push(-15, -100, 0.22); cakeSlab(0, 40, 1, t, { key: 37342, wob: 1, ph: Math.floor(t * 0.7) / 0.7, crumb: 0 }); pop(); pencil([[-60, -190], [-20, -250]], { w: 3, col: '#2a2a30', pass2: false }); pencil([[40, -190], [0, -250]], { w: 3, col: '#2a2a30', pass2: false }); ell(60, -130, 8, 8, { wash: '#d9282b', washA: 1, w: 1.4 }); pop();
    push(640, 560, 1); rect(-170, -140, 340, 280, { wash: '#fffaf0', washA: 1, w: 4, col: '#4a2a10', key: 37350 }); txt('ЧИЗКЕЙК-БУМ', 0, -96, 32, { font: 'Osw', col: '#d9282b', align: 'center' }); for (let i = 0; i < 6; i++) { const bh = 20 + i * 24; rect(-130 + i * 46, 100 - bh, 34, bh, { wash: i % 2 ? '#e8a030' : '#e8644a', washA: 1, w: 2, col: '#3a1a08' }); } pencil([[-130, 80], [-84, 50], [-38, 56], [8, 10], [54, -14], [100, -48]], { w: 5, col: '#2a8a3a', pass2: false }); poly([[100, -66], [132, -40], [88, -32]], { wash: '#2a8a3a', washA: 1, w: 1.6, col: '#0a3a14' }); pop();
  }
  function rack(t) {                                                      // стойка журналов с обложками-чизкейками, качающиеся на ветерке
    push(560, 1180, 1); rect(-250, -20, 500, 18, { wash: '#7a4a22', washA: 1, w: 2.6, col: '#2a1408', key: 37360 }); rect(-250, -200, 500, 18, { wash: '#7a4a22', washA: 1, w: 2.6, col: '#2a1408' }); rect(-250, -380, 500, 18, { wash: '#7a4a22', washA: 1, w: 2.6, col: '#2a1408' }); for (const sx of [-250, 238]) rect(sx, -380, 12, 380, { wash: '#5a3a1a', washA: 1, w: 2.4, col: '#2a1408' });
    const cols = ['#e8638a', '#4aa0d8', '#e8b030', '#6ac08a', '#a878d8']; for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) magazine36(-190 + i * 95, -102 - r * 180, 0.62, Math.sin(t * 1.2 + i + r) * 0.02, { col: cols[(i + r) % 5], title: ['MORE', 'an·an', 'non-no', 'LEE', 'CREA'][i], key: 37370 + i + r * 7 }); pop();
  }
  function crowd(t) {                                                     // очередь: люди по одному выходят и встают к прилавку, у каждого журнал или торт
    const q = queue(t); const cols = ['#2a8a7a', '#c84a6a', '#4a5aa8', '#d8a030', '#8a4aa8']; for (let i = 0; i < 5; i++) { const a = clamp(q * 5.5 - i); if (a <= 0) continue; const x = 1050 - i * 150 + (1 - sm(a)) * 300, y = 1430 + (i % 2) * 14; human(x, y, 0.8, t, { body: cols[i], legs: i % 2 ? '#3a2a4a' : '#6a4a2a', hair: ['#1a1210', '#4a2a14', '#1a1a2a', '#6a3a1a', '#2a1a1a'][i], face: i % 2 ? 'smile' : 'grin', armL: i % 2 ? 'hold' : 'down', armR: 'swing', seed: 37380 + i, flip: -1, prop: i === 2 ? 'phone' : undefined }); }
    push(1090, 1450, 1); rect(-120, -150, 240, 150, { wash: '#f4e6cc', washA: 1, w: 3, col: '#4a2a10', key: 37390 }); for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) { push(-70 + i * 70, -50 - r * 34, 0.2); cakeSlab(0, 0, 1, 0, { key: 37391 + r * 4 + i, crumb: 0 }); pop(); } pop();
    const bk = tossK(t); if (t > EV.bm_boom) for (let i = 0; i < 6; i++) { const r = rng(37400 + i), kk = clamp(bk * 1.3 - r() * 0.3); if (kk <= 0 || kk >= 1) continue; push(1000 - i * 90, 1380 - Math.sin(kk * 3.14) * 560, 0.8, kk * 6 + i); rect(-34, -22, 68, 44, { wash: '#fff0c8', washA: 1, w: 2.2, col: '#5a3a10' }); pencil([[-34, 0], [34, 0]], { w: 4, col: '#e86a9a', pass2: false }); pop(); }
  }
  function sofa(t) {                                                      // главный план: журнальный столик со стопкой журналов, чашка; оранжевый диван
    push(240, 1600, 1.1); ell(0, 16, 220, 22, { wash: '#000000', washA: 0.28, line: false }); const sf = blob([[-210, 0], [-220, -90], [-190, -150], [190, -150], [220, -90], [210, 0]], { wash: '#d8681a', washA: 1, w: 3.4, col: '#4a1e04', key: 37410 }); shadeG(sf.path, 210, -150, -210, 0, '#4a1e04', 0.5); for (let i = 0; i < 4; i++) ell(-150 + i * 100, -100, 44, 40, { wash: '#e8802a', washA: 1, w: 2, col: '#4a1e04' }); pop();
    push(560, 1650, 1.1); rect(-170, -50, 340, 18, { wash: '#6a3a1e', washA: 1, w: 2.6, col: '#1a0a04', key: 37420 }); for (const sx of [-150, 140]) rect(sx, -32, 14, 80, { wash: '#4a2a12', washA: 1, w: 2 });
    for (let i = 0; i < 5; i++) { push(-100, -62 - i * 14, 1, (i - 2) * 0.04); rect(-70, -14, 140, 14, { wash: ['#e8638a', '#4aa0d8', '#e8b030', '#6ac08a', '#a878d8'][i], washA: 1, w: 1.8, col: '#2a1008' }); pop(); } rect(70, -90, 52, 40, { wash: '#fff8ec', washA: 1, w: 2.2, col: '#3a2a1a' }); ell(96, -90, 26, 7, { wash: '#4a2a14', washA: 1, w: 1.4 }); pop();
  }
  function hearts(t) {                                                    // сердечки над журналами на «женские журналы»
    for (let i = 0; i < 9; i++) { const q = rng(37430 + i), k = clamp((t - EV.bm_fem - q() * 0.5) / 1.6); if (k <= 0 || k >= 1) continue; push(420 + q() * 380, 1000 - k * 420, 0.8 + q() * 0.7, Math.sin(k * 8 + i) * 0.3); poly([[0, 14], [-22, -6], [-20, -24], [-6, -26], [0, -14], [6, -26], [20, -24], [22, -6]], { wash: ['#e8438a', '#f08ab0', '#e8642a'][i % 3], washA: 1 - k * 0.8, w: 1.6, col: '#5a0a24' }); pop(); }
  }
  function burst(t) {                                                     // звезда «БУМ!» + конфетти на пике
    const q = t - EV.bm_boom; if (q < 0 || q > 1.6) return; const k = popK(t, EV.bm_boom, 0.3), a = 1 - clamp((q - 1.0) / 0.5);
    push(560, 850, k * 1.2, -0.08); ctx.globalAlpha = a; const pts = []; for (let i = 0; i < 18; i++) { const an = i / 18 * 6.283, r = i % 2 ? 150 : 250; pts.push([Math.cos(an) * r, Math.sin(an) * r * 0.8]); } poly(pts, { wash: '#ffd22a', washA: 1, w: 5, col: '#5a2a04', key: 37440 }); txt('БУМ!', 0, 36, 130, { font: 'Osw', col: '#d9282b', align: 'center' }); ctx.globalAlpha = 1; hudBox('boom', -250, -200, 250, 200); pop();
    for (let i = 0; i < 40; i++) { const r = rng(37450 + i), kk = clamp(q / 1.5), ang = -r() * 3.14, d = kk * (200 + r() * 700); push(560 + Math.cos(ang) * d, 850 + Math.sin(ang) * d * 0.9 + kk * kk * 300, 1, r() * 6 + q * 4); rect(-6, -3, 12, 6, { wash: ['#e8438a', '#ffd22a', '#4aa0d8', '#6ac08a'][i % 4], washA: 1 - kk, line: false }); pop(); }
  }
  WORLD.boom = (t, u, cat) => {
    lay(16, () => { rect(-300, 360, 1900, 1100, { wash: '#e8b050', washA: 1, line: false }); });
    lay(4, () => { room(t); rack(t); });
    lay(2, () => { crowd(t); });
    lay(1.3, () => { rect(-300, 1540, 1900, 700, { wash: '#7a4a2a', washA: 1, w: 3, col: '#1a0a04', key: 37460 }); for (let i = 0; i < 9; i++) pencil([[-300 + i * 220, 1540], [-340 + i * 230, 2200]], { w: 2, col: '#3a1a08', a: 0.4, pass2: false }); lightPool(560, 1560, 560, 110, 'rgba(255,190,90,1)', 0.34); sofa(t); });
    lay(1, () => { cat(); castShadow(800, 1670, 250, 110, 0.45, 0.24); hearts(t); burst(t); });
    lay(0.65, () => { motes(14, [0, 200, 1100, 1500], '#ffe0a0', t, 37470, { sp: 2, sz: 3, a: 0.3, wob: 8 }); moodDark(560, 1000, 560, 1500, '#100804', 0.36); });
  };
  DIR.boom = {
    outfit: 'retro70', light: { side: -1, rim: '#ffb060' }, grade: ['#ffa860', 0.06],
    act: () => [[S0.boom, 'talk'], [EV.bm_wrote, 'smug'], [EV.bm_fem, 'proud'], [EV.bm_went, 'shock'], [EV.bm_boom, 'laugh']],
    pose: (t, u, b) => { const rd = readK(t), tk = tossK(t), up = t > EV.bm_boom ? sm(clamp(tk * 3)) : 0; return Object.assign(b, { x: 800, y: 1670, s: 1.16, flip: true, look: [-0.5, 0.3], hand: t > EV.bm_boom ? [95, -240 - 140 * up] : [150 + Math.sin(t * 5) * 6 * rd, -285], handF: t > EV.bm_boom ? [-70, -380 * 0 - 240 - 130 * up] : [-70, -280], tailUp: t > EV.bm_boom }); },
    afterCat: (t, u, P) => { const rd = readK(t); if (rd > 0.01 && t > EV.bm_year) { const mx = P.x - 110 * P.s, my = P.y - 290 * P.s; push(mx, my, P.s * 1.15, 0.12); magazine36(0, 0, 1.0, 0, { col: '#e8638a', title: 'MORE', key: 37480 }); pop(); }
      else if (t > EV.bm_boom && t < EV.bm_boom + 1.2) { const k = (t - EV.bm_boom) / 1.2; push(P.x - 120 * P.s + k * 40, P.y - 420 * P.s - Math.sin(k * 3.14) * 360, P.s, k * 9); magazine36(0, 0, 0.9, 0, { col: '#e8638a', key: 37481 }); pop(); } },
    hud: t => infoPlate(t, EV.bm_year - 0.1, S1.boom - 0.05, { kind: 'num', title: 'ЖУРНАЛЫ', big: '1970-е', sub: 'бум чизкейка в Японии', y: 560 }),
    cam: () => [[S0.boom, 650, 1130, 0.25], [EV.bm_mags, 610, 1160, 0.27], [EV.bm_boom - 0.1, 630, 1140, 0.29], [S1.boom, 640, 1120, 0.3]]
  };
  // переход «страница»: страница журнала переворачивается справа налево, на обороте печатный растр
  TRANS_IN.boom = { a: 0.15, b: 0.6, runA: 0.4, fx(k, t, A, B) {
    const e = sm(k), fx0 = 1080 * (1 - e); drawBuf(B, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(-100, -100, fx0 + 100, 2200); ctx.clip(); drawBuf(A, 1, 540, 960); ctx.restore();
      const w = Math.min(1080 - fx0, fx0); if (w > 4) { const g = ctx.createLinearGradient(fx0 - w, 0, fx0, 0); g.addColorStop(0, '#f0e0c8'); g.addColorStop(0.8, '#fff6e4'); g.addColorStop(1, '#c8b898'); ctx.fillStyle = g; ctx.fillRect(fx0 - w, -100, w, 2200); ctx.fillStyle = 'rgba(232,99,138,0.35)'; for (let y = 0; y < 2100; y += 26) for (let x = fx0 - w + 10 + ((y / 26) % 2) * 13; x < fx0; x += 26) { ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.3); ctx.fill(); }
        const sh = ctx.createLinearGradient(fx0, 0, fx0 + 120, 0); sh.addColorStop(0, 'rgba(0,0,0,0.45)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sh; ctx.fillRect(fx0, -100, 120, 2200); } });
  } };
})();
