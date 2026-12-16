/* 041 — `artusi`: «Сто лет спустя, библия Артузи: телятина, масло, сливки… Помидоров всё ещё нет!»
   Флоренция, 1891: кабинет-кухня Пеллегрино Артузи. Газовый рожок на стене (главный свет, тёплый), за окном сумеречный Дуомо и кампанила,
   книжные шкафы, печать Флоренции. Артузи (лысина, белые бакенбарды и усы) пишет пером за конторкой; кухарка у плиты мешает кастрюлю.
   На пюпитре — огромная раскрытая книга LA SCIENZA IN CUCINA: на «библия» — лучи и сияние; на страницу пером вписываются vitello, burro, panna,
   в конце строка «pomodoro?» перечёркнута. На сковороде на жаровне — телятина (падает), брусок масла (тает), Том наливает сливки из кувшина.
   Переход В сцену: печатный пресс — плита с литерами опускается и поднимается, оставляя «оттиск» новой сцены. */
(() => {
  EV.ar_100 = wtw('s7', 'Сто');
  EV.ar_bib = wtw('s7', 'библия');
  EV.ar_veal = wtw('s7', 'телятина,');
  EV.ar_but = wtw('s7', 'масло,');
  EV.ar_cream = wtw('s7', 'сливки…');
  EV.ar_tom = wtw('s7', 'Помидоров');
  EV.ar_no = wtw('s7', 'нет!');
  SHAKES.push([EV.ar_no + 0.05, 0.16, 5]);
  KEYW.push('библия', 'нет!');

  const gas = t => 0.9 + 0.06 * Math.sin(t * 7) + 0.04 * Math.sin(t * 17);
  function room(t) {                                                // стена: обои, книжные шкафы, окно с Дуомо, гравюра, газовый рожок
    vgrad(-600, 1700, ['#2a2a22', '#4a3e2c', '#3a2c1e']);
    const wp = rect(-600, -200, 2300, 1500, { wash: '#5a5a3a', washA: 1, w: 2, col: '#2a2a1a', key: 44000 }); hatch(wp.path, wp.bb, { gap: 40, a: 0.16, col: '#8a8a5a', ang: 1.57, key: 44001, w: 2 });
    for (let r = 0; r < 8; r++) for (let c = 0; c < 14; c++) ell(-560 + c * 160 + (r % 2) * 80, -150 + r * 160, 10, 14, { wash: '#7a7a4a', washA: 0.4, line: false });   // узор обоев
    for (const bx of [-480, -60]) { rect(bx, 120, 380, 1240, { wash: '#4a2a14', washA: 1, w: 3, col: '#1a0a04' }); for (let s = 0; s < 6; s++) { rect(bx + 14, 150 + s * 200, 352, 14, { wash: '#2a1408', washA: 1, line: false }); let x = bx + 18; const r = rng(44010 + bx + s);
        while (x < bx + 350) { const w = 18 + r() * 22, h = 120 + r() * 50; rect(x, 150 + s * 200 + 160 - h, w, h, { wash: ['#6a1a1a', '#1a3a5a', '#3a4a1a', '#8a6a2a', '#4a2a4a'][Math.floor(r() * 5)], washA: 1, w: 1, col: '#0a0604' }); pencil([[x + 3, 150 + s * 200 + 175 - h], [x + w - 3, 150 + s * 200 + 175 - h]], { w: 1.4, col: '#d8b870', a: 0.7, pass2: false }); x += w + 2; } } }   // книжные шкафы
    const W = new Path2D(); W.rect(700, 280, 320, 470); ctx.save(); ctx.clip(W); vgrad(280, 750, ['#2a3a6a', '#8a6a8a', '#e8a06a']);   // окно: сумеречная Флоренция
    push(860, 760, 1); const dm = ell(0, -170, 120, 110, { wash: '#a8583a', washA: 1, w: 2, col: '#3a1a10', key: 44030 }); shadeG(dm.path, 120, -170, -120, -170, '#4a1a10', 0.5); for (let k = -3; k <= 3; k++) pencil(spline([[k * 34, -60], [k * 30, -170], [k * 4, -276]], false, 6), { w: 2.4, col: '#f0e0c8', a: 0.8, pass2: false });   // купол Дуомо с рёбрами
    rect(-14, -310, 28, 40, { wash: '#f0e0c8', washA: 1, w: 1.4, col: '#3a2a1a' }); rect(-200, -80, 400, 80, { wash: '#c8a888', washA: 1, w: 1.6, col: '#3a2a1a' }); pop();
    push(990, 760, 1); rect(-24, -380, 48, 380, { wash: '#e8dcc8', washA: 1, w: 1.6, col: '#3a2a1a' }); for (let k = 0; k < 4; k++) rect(-12, -340 + k * 80, 24, 40, { wash: '#3a5a4a', washA: 0.8, line: false }); pop();   // кампанила
    for (let i = 0; i < 14; i++) { const r = rng(44035 + i); rect(700 + r() * 320, 690 + r() * 50, 30 + r() * 40, 60, { wash: '#4a3a3a', washA: 1, line: false }); if (r() < 0.6) rect(710 + r() * 300, 700 + r() * 40, 6, 8, { wash: '#ffcf7a', washA: 0.9, line: false }); }   // крыши, огоньки
    ctx.restore(); rect(690, 270, 340, 490, { wash: 'rgba(0,0,0,0)', washA: 0, w: 12, col: '#3a2410' }); pencil([[860, 280], [860, 750]], { w: 7, col: '#3a2410', pass2: false }); pencil([[700, 510], [1020, 510]], { w: 7, col: '#3a2410', pass2: false });
    const cu = rect(620, 220, 90, 600, { wash: '#7a2a2a', washA: 1, w: 2, col: '#2a0a0a' }); shadeG(cu.path, 620, 0, 710, 0, '#3a0a0a', 0.5); for (let k = 0; k < 4; k++) pencil([[634 + k * 18, 230], [630 + k * 18, 810]], { w: 2, col: '#4a0a0a', a: 0.6, pass2: false });   // штора
    push(460, 560, 1); pencil([[0, 0], [0, 70]], { w: 6, col: '#b8903a', pass2: false }); pencil([[0, 70], [40, 70]], { w: 6, col: '#b8903a', pass2: false }); const g = gas(t); blob([[34, 70], [40, 70 - 34 * g], [46, 70]], { wash: '#bfe0ff', washA: 0.9, w: 1, col: '#6a8aff' }); blob([[36, 70], [40, 70 - 22 * g], [44, 70]], { wash: '#fff4c0', washA: 1, line: false });
    glow(40, 50, 380, 'rgba(255,220,150,1)', 0.5 * g); pop();   // газовый рожок — главный свет
  }
  function cook(t) {                                                // кухарка у плиты: платок, фартук, мешает кастрюлю
    const st = rect(140, 990, 380, 170, { wash: '#2a2a2a', washA: 1, w: 3, col: '#0a0a0a', key: 44050 }); metalG(st.path, 200, 1000, 260, '#6a6a6a', '#2a2a2a', '#0a0a0a', 0.5); for (let k = 0; k < 2; k++) ell(220 + k * 160, 1080, 40, 16, { wash: '#ff7a2a', washA: 0.6 + 0.2 * Math.sin(t * 9 + k), line: false });
    human(300, 1120, 1.05, t, { body: '#3a4a6a', legs: '#2a2a3a', hair: '#5a3a1a', face: 'smile', armL: 'hold', armR: 'hold', seed: 44055, hat: 'scarf' }); push(300, 1120, 1.05); poly([[-36, -180], [36, -180], [46, -40], [-46, -40]], { wash: '#efe8d8', washA: 0.95, w: 1.4, col: '#8a8070' }); pop();
    push(370, 1000, 1); const pt = poly([[-62, -64], [62, -64], [56, -8], [40, 0], [-40, 0], [-56, -8]], { wash: '#b8743a', washA: 1, w: 2, col: '#4a2008' }); metalG(pt.path, -30, -40, 80, '#ffd0a0', '#b8743a', '#5a2a08', 0.6); ell(0, -64, 62, 12, { wash: '#3a1a08', washA: 1, w: 2, col: '#4a2008' }); ell(0, -62, 52, 8, { wash: '#a8642a', washA: 0.8, line: false }); for (const sg of [-1, 1]) pencil([[sg * 62, -50], [sg * 84, -54]], { w: 6, col: '#6a3a14', pass2: false }); pencil([[-20 + Math.sin(t * 4) * 16, -60], [-50 + Math.sin(t * 4) * 30, -170]], { w: 5, col: '#6a4a2a', pass2: false }); pop(); steamW(370, 920, 300, t, 3, 44060, 0.3);
  }
  function artusi(t) {                                              // Артузи: лысина, белые бакенбарды и усы, сюртук; пишет пером за конторкой
    const wr = t > EV.ar_veal - 0.1 && t < EV.ar_tom, q = wr ? Math.sin(t * 18) * 6 : 0;
    human(560, 1300, 1.3, t, { body: '#2a2a3a', legs: '#1a1a22', hair: '#e8d0b8', face: t > EV.ar_no ? 'shock' : t > EV.ar_bib ? 'smile' : 'calm', armL: 'hold', armR: 'hold', seed: 44070 });
    push(560, 1300 - 284 * 1.3, 1.3); for (const sg of [-1, 1]) { blob([[sg * 34, -30], [sg * 46, 0], [sg * 40, 30], [sg * 30, 10]], { wash: '#f4f4f4', washA: 1, w: 1.2, col: '#8a8a8a' }); blob([[0, 18], [sg * 30, 14], [sg * 40, 28], [sg * 14, 30]], { wash: '#fbfbfb', washA: 1, w: 1.2, col: '#8a8a8a' }); }   // бакенбарды и усы
    ell(0, -36, 30, 14, { wash: '#f0d8c0', washA: 0.8, line: false }); pop();   // блик лысины
    push(560, 1300, 1.3); rect(-28, -232, 56, 14, { wash: '#efefef', washA: 1, w: 1, col: '#6a6a6a' }); ell(0, -222, 10, 6, { wash: '#1a1a1a', washA: 1, line: false }); pop();   // воротничок, бант
    const dk = poly([[410, 1150], [730, 1150], [710, 1230], [430, 1230]], { wash: '#5a3a1c', washA: 1, w: 2.4, col: '#1a0a04', key: 44075 }); hatch(dk.path, dk.bb, { gap: 8, a: 0.2, col: '#2a1408', ang: 0.1, w: 1 }); rect(440, 1230, 260, 200, { wash: '#4a2a14', washA: 1, w: 2, col: '#1a0a04' });   // конторка
    for (let i = 0; i < 4; i++) poly([[470 + i * 6, 1146 - i * 4], [610 + i * 6, 1146 - i * 4], [614 + i * 6, 1140 - i * 4], [474 + i * 6, 1140 - i * 4]], { wash: '#f4efe0', washA: 1, w: 1, col: '#6a6050' });   // рукопись
    push(610 + q, 1126, 1, -0.6 + q * 0.02); pencil([[0, 0], [40, -90]], { w: 2, col: '#3a2a1a', pass2: false }); blob([[40, -90], [24, -40], [48, -80], [70, -140]], { wash: '#fbf8f0', washA: 1, w: 1, col: '#8a8070' }); pop();   // перо
    ell(690, 1140, 18, 8, { wash: '#1a1a2a', washA: 1, w: 1.4, col: '#0a0a0a' });   // чернильница
  }
  function book(t) {                                                // пюпитр и огромная книга LA SCIENZA IN CUCINA: на «библия» — сияние, строки вписываются по словам
    const hb = sm(clamp((t - EV.ar_bib + 0.1) / 0.5)) * clamp((EV.ar_veal + 0.8 - t) / 0.6 + 0.35);
    if (hb > 0) { rays(420, 1160, -1.57, 1.2, 700, 'rgba(255,240,190,1)', 0.22 * hb, 9, t); glow(420, 1160, 420, 'rgba(255,236,180,1)', 0.5 * hb); }
    pencil([[420, 1260], [420, 1640]], { w: 18, col: '#3a2010', pass2: false }); for (const sg of [-1, 1]) pencil([[420, 1600], [420 + sg * 80, 1660]], { w: 12, col: '#3a2010', pass2: false }); poly([[250, 1270], [590, 1270], [610, 1240], [230, 1240]], { wash: '#5a3418', washA: 1, w: 2, col: '#1a0a04' });
    push(420, 1150, 1, -0.02); for (const sg of [-1, 1]) { const pg = poly([[0, 90], [sg * 175, 98], [sg * 182, -86], [0, -94]], { wash: '#f6f0dc', washA: 1, w: 2.2, col: '#5a4a30', key: 44080 + sg }); shadeG(pg.path, 0, 0, sg * 180, 0, '#c8b890', 0.35); }
    poly([[-188, 104], [188, 104], [186, 92], [-186, 92]], { wash: '#6a1a14', washA: 1, w: 2, col: '#2a0a04' }); pencil([[0, -94], [0, 90]], { w: 3, col: '#8a7a5a', pass2: false });
    txt('LA SCIENZA', -84, -50, fitSize('LA SCIENZA', 28, 'Osw', 120), { font: 'Osw', col: '#6a1a14', align: 'center' }); txt('IN CUCINA', -84, -18, fitSize('IN CUCINA', 28, 'Osw', 120), { font: 'Osw', col: '#6a1a14', align: 'center' }); hudBox('ar_tit', -146, -74, -22, -8); pencil([[-130, 4], [-38, 4]], { w: 2, col: '#6a1a14', pass2: false }); txt('P. ARTUSI · 1891', -84, 30, fitSize('P. ARTUSI · 1891', 15, 'Osw', 110), { font: 'Osw', col: '#5a4a30', align: 'center' });
    for (let k = 0; k < 3; k++) pencil([[-150, 48 + k * 16], [-20, 48 + k * 16]], { w: 1.4, col: '#8a8070', a: 0.6, pass2: false });   // текст левой страницы
    txt('Maccheroni', 88, -66, fitSize('Maccheroni', 20, 'Osw', 150), { font: 'Osw', col: '#2a2420', align: 'center' }); txt('alla bolognese', 88, -46, fitSize('alla bolognese', 17, 'Osw', 150), { font: 'Osw', col: '#6a1a14', align: 'center' }); hudBox('ar_rec', 12, -84, 164, -40);
    const L = [['vitello', EV.ar_veal], ['burro', EV.ar_but], ['panna', EV.ar_cream], ['pomodoro?', EV.ar_tom]];
    L.forEach(([w, t0], i) => { const k = clamp((t - t0 + 0.05) / 0.35); if (k <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(14, -34 + i * 32, 160 * k, 32); ctx.clip(); txt('· ' + w, 20, -10 + i * 32, fitSize('· ' + w, 26, 'Osw', 150), { font: 'Osw', col: i === 3 ? '#b8241e' : '#2a2420', align: 'left' }); ctx.restore(); hudBox('ar_l' + i, 16, -32 + i * 32, 166, -4 + i * 32);
      if (i === 3 && t > EV.ar_no) { const s = clamp((t - EV.ar_no) / 0.25); pencil([[16, -20 + i * 32], [16 + 150 * s, -24 + i * 32]], { w: 6, col: '#b8241e', pass2: false }); } });
    pop();
  }
  function pan(t) {                                                 // жаровня и сковорода: телятина падает, масло тает, сливки льются
    const br = rect(470, 1440, 240, 120, { wash: '#2a2a2a', washA: 1, w: 2.4, col: '#0a0a0a', key: 44090 }); metalG(br.path, 520, 1450, 160, '#6a6a6a', '#2a2a2a', '#0a0a0a', 0.5); for (let k = 0; k < 5; k++) ell(500 + k * 45, 1470, 14, 6, { wash: '#ff7a2a', washA: 0.7 + 0.2 * Math.sin(t * 8 + k), line: false });
    const p = ell(590, 1426, 130, 34, { wash: '#2a2a2a', washA: 1, w: 3, col: '#0a0a0a', key: 44091 }); metalG(p.path, 560, 1410, 140, '#8a8a8a', '#2a2a2a', '#0a0a0a', 0.6); pencil([[720, 1426], [840, 1410]], { w: 10, col: '#1a1a1a', pass2: false });
    const cr = clamp((t - EV.ar_cream - 0.3) / 1.2); ell(590, 1424, 112, 26, { wash: cr > 0 ? '#f4e8d0' : '#c89a5a', washA: cr > 0 ? 0.5 + cr * 0.5 : 0.7, line: false });
    const vk = clamp((t - EV.ar_veal) / 0.3); if (vk > 0) for (let i = 0; i < 4; i++) { const yy = lerp(1300, 1418, vk); ell(540 + i * 34, yy - (i % 2) * 4, 20, 10, { wash: '#c88a6a', washA: 1, w: 1.4, col: '#5a2a1a' }); }   // телятина
    const bk = clamp((t - EV.ar_but) / 0.3), mt = clamp((t - EV.ar_but - 0.4) / 1.6); if (bk > 0) { const yy = lerp(1300, 1406, bk); rect(610, yy - 14 * (1 - mt), 44, 24 * (1 - mt * 0.8), { wash: '#ffe48a', washA: 1, w: 1.4, col: '#a8902a' }); if (mt > 0) ell(632, 1420, 30 + mt * 40, 8, { wash: '#ffe48a', washA: 0.6, line: false }); }   // масло тает
    if (vk > 0.9) for (let i = 0; i < 4; i++) { const q = (t * 1.6 + i * 0.25) % 1; ell(520 + i * 50 + Math.sin(t * 3 + i) * 6, 1400 - q * 60, 4, 4, { wash: '#ffffff', washA: 0.5 * (1 - q), line: false }); }   // шкворчит
    steamW(590, 1380, 360, t, 3, 44095, 0.22);
  }
  function floor(t) {                                               // паркет ёлочкой и ковёр с узором
    const fl = rect(-700, 1400, 2500, 1200, { wash: '#6a4424', washA: 1, w: 2, col: '#2a1408', key: 44110 }); shadeG(fl.path, 0, 1400, 0, 2000, '#2a1408', 0.45);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 22; c++) { const x = -700 + c * 110 + (r % 2) * 55, y = 1420 + r * 70; pencil([[x, y], [x + 55, y + 35], [x + 110, y]], { w: 1.4, col: '#3a2010', a: 0.5, pass2: false }); }
    const rg = poly([[-120, 1520], [1100, 1520], [1180, 1760], [-200, 1760]], { wash: '#7a1a1a', washA: 1, w: 2.4, col: '#2a0a0a', key: 44111 }); hatch(rg.path, rg.bb, { gap: 12, a: 0.18, col: '#3a0a0a', ang: 0.3, w: 1.2, key: 44112 });
    poly([[-80, 1540], [1070, 1540], [1130, 1740], [-150, 1740]], { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#d8a84a' }); for (let i = 0; i < 9; i++) ell(40 + i * 120, 1640, 26, 14, { wash: '#d8a84a', washA: 0.55, w: 1, col: '#8a5a1a' });
  }
  function front(t) {                                               // передний план: край стола со скатертью, бокал вина, подсвечник
    const tb = rect(-260, 1600, 740, 500, { wash: '#efe6d0', washA: 1, w: 2.4, col: '#6a5a40', key: 44100 }); shadeG(tb.path, 0, 1600, 0, 2100, '#b8a888', 0.5); ctx.save(); ctx.clip(tb.path); ctx.globalAlpha = 0.42; ctx.fillStyle = '#c0281e'; for (let i = 0; i < 14; i++) { ctx.fillRect(-260 + i * 56, 1600, 28, 500); ctx.fillRect(-260, 1600 + i * 56, 740, 28); } ctx.restore(); pencil([[-260, 1602], [480, 1602]], { w: 3, col: '#6a1a14', pass2: false });   // скатерть в красную клетку
    push(330, 1600, 1); const ch = poly([[-60, 0], [60, 0], [40, -50]], { wash: '#f0d070', washA: 1, w: 2, col: '#8a6a1a', key: 44120 }); for (let i = 0; i < 4; i++) ell(-20 + i * 16, -14 - (i % 2) * 10, 5, 4, { wash: '#c8a040', washA: 0.8, line: false }); pop();   // клин пармезана
    push(220, 1600, 1); ell(0, -16, 50, 18, { wash: '#c8883a', washA: 1, w: 2, col: '#5a3010', key: 44121 }); for (let i = 0; i < 3; i++) pencil([[-30 + i * 24, -28], [-20 + i * 24, -8]], { w: 2, col: '#7a4a1a', pass2: false }); pop();   // хлеб
    push(-10, 1600, 1); rect(-14, -40, 28, 40, { wash: '#e8e8f0', washA: 1, w: 1.6, col: '#6a6a7a' }); ell(0, -40, 14, 5, { wash: '#c8c8d0', washA: 1, w: 1, col: '#6a6a7a' }); pop();   // солонка
    push(110, 1600, 1); ell(0, -10, 30, 8, { wash: '#7a1a2a', washA: 0.85, w: 1.6, col: '#3a0a10' }); pencil([[0, -10], [0, 60]], { w: 4, col: '#d8e0e8', pass2: false }); poly([[-34, -10], [34, -10], [24, -90], [-24, -90]], { wash: 'rgba(220,230,240,0.25)', washA: 0.25, w: 2, col: '#8a9aa8' }); pop();
  }
  WORLD.artusi = (t, u, cat) => {
    lay(14, () => { room(t); haze('#3a3a2a', 0.1); });
    lay(5, () => { cook(t); });
    lay(2.6, () => { floor(t); artusi(t); });
    lay(1.5, () => { book(t); });
    lay(1.2, () => { pan(t); castShadow(590, 1560, 200, 90, -0.6, 0.3); });
    lay(1, () => { lightPool(600, 1670, 440, 100, 'rgba(255,220,150,1)', 0.25); cat(); castShadow(780, 1690, 220, 150, 0.7, 0.26); });
    lay(0.72, () => { front(t); });
    scr(() => shaft(420, 330, 420, 1500, -0.3, 'rgba(255,224,160,1)', 0.12)); motes(16, [200, 400, 950, 1500], '#fff0c8', t, 44110, { sp: 0.5, sz: 2.2, a: 0.45, wob: 22 });
    moodDark(560, 1050, 460, 1200, '#0e0a06', 0.55);
  };
  DIR.artusi = {
    outfit: 'artT', light: { side: -1, rim: '#ffe0a8' }, grade: ['#ffc070', 0.06],
    act: () => [[S0.artusi, 'talk'], [EV.ar_bib, 'awe'], [EV.ar_veal, 'grin'], [EV.ar_cream, 'proud'], [EV.ar_tom, 'suspicious'], [EV.ar_no, 'shock'], [EV.ar_no + 0.6, 'annoyed']],
    pose: (t, u, b) => { const pour = t > EV.ar_cream - 0.25 && t < EV.ar_tom, srch = t > EV.ar_tom - 0.1;
      return Object.assign(b, { x: 760, y: 1650, s: 1.15, flip: true, look: srch ? [-0.7, 0.3] : pour ? [-0.5, 0.7] : t > EV.ar_bib - 0.1 && t < EV.ar_veal ? [-0.8, 0] : [-0.5, 0.2],
        hand: pour ? [160, -290] : srch ? [180, -330] : [100, -230], handF: t > EV.ar_no ? [-150, -330] : [-100, -170],
        prop: t < EV.ar_tom ? 'creamJugP' : null, propAng: pour ? 1.3 : 0.1, tailUp: t > EV.ar_no && t < EV.ar_no + 0.6, squash: t > EV.ar_no && t < EV.ar_no + 0.2 ? 0.05 : 0 }); },
    afterCat: (t, u, P) => {
      if (t > EV.ar_cream && t < EV.ar_tom) { const hx = P.x - 160 * P.s - 40, hy = P.y - 290 * P.s + 40; pencil(spline([[hx, hy], [hx - 20, hy + 60], [hx - 16, 1410]], false, 6), { w: 9, col: '#f8f0e0', pass2: false }); }   // струя сливок
      if (t > EV.ar_tom - 0.1) { const hx = P.x - 180 * P.s, hy = P.y - 330 * P.s; push(hx, hy, P.s * 0.9, -0.4); pencil([[0, 0], [50, 60]], { w: 10, col: '#6a4a2a', pass2: false }); ell(0, 0, 44, 44, { wash: 'rgba(200,230,255,0.25)', washA: 0.25, w: 7, col: '#b8903a' }); pencil([[-20, -20], [-8, -30]], { w: 4, col: '#ffffff', a: 0.8, pass2: false }); pop(); } },   // лупа: ищет помидоры в книге
    hud: t => { infoPlate(t, EV.ar_cream - 0.05, S1.artusi - 0.15, { kind: 'swap', title: '1790 → 1891', a: 'КОРИЦА', b: 'СЛИВКИ', ia: 'cinn', ib: 'cream', tb: EV.ar_cream + 0.5 }); },
    cam: () => [[S0.artusi, 560, 1100, 0.24], [EV.ar_bib, 520, 1120, 0.3], [EV.ar_veal, 560, 1170, 0.32], [EV.ar_tom, 540, 1140, 0.33], [S1.artusi, 550, 1150, 0.34]]
  };
  TRANS_IN.artusi = { a: 0.05, b: 0.62, runA: 1, fx(k, t, A, B) {   // печатный пресс: плита с литерами опускается (A), поднимается — уже оттиск B
    const dn = k < 0.5, e = dn ? sm(k * 2) : 1 - sm((k - 0.5) * 2), Y = e * 1990 - 40;
    drawBuf(dn ? A : B, 1, 540, 960); if (!dn) { scr(() => { ctx.fillStyle = 'rgba(30,20,10,' + (0.35 * e) + ')'; ctx.fillRect(0, 0, 1080, 1920); }); }
    scr(() => { const pl = rect(-20, Y - 2000, 1120, 2000, { wash: '#2a2a2e', washA: 1, w: 4, col: '#0a0a0a', key: 44120 }); metalG(pl.path, 300, Y - 300, 900, '#6a6a72', '#2a2a2e', '#0a0a0c', 0.5);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 22; c++) rect(40 + c * 46, Y - 150 + r * 34, 36, 26, { wash: '#1a1a1c', washA: 1, w: 1, col: '#4a4a52' });   // литеры
      for (let c = 0; c < 6; c++) ell(80 + c * 184, Y - 220, 12, 12, { wash: '#5a5a62', washA: 1, w: 1.6, col: '#0a0a0a' }); rect(-20, Y - 14, 1120, 14, { wash: '#0a0a0a', washA: 0.8, line: false });
      pencil([[540, Y - 2000], [540, Y - 260]], { w: 40, col: '#3a3a40', pass2: false }); });
  } };
})();
