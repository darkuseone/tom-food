/* 037 — `rikyu`: «В Японии чай стал церемонией: в чайный домик даже самурай вползает без меча.»
   Чайный домик в разрезе, как кукольный дом. Справа — комната в 4,5 татами: сёдзи с мягким светом (главный источник), ниша-токонома со свитком «和敬清寂» и камелией
   в бамбуковой вазе, очаг с железным котлом (пар), утварь: чайница, ложечка, кувшин для воды, черпак. Слева — сад-родзи: камни-ступени, каменный фонарь, чаша-цукубаи
   с бамбуковым носиком, клён в красном, бамбуковая изгородь; под свесом — стойка для мечей. В стене у пола — крошечная дверца-нидзигучи.
   Том — чайный мастер в угольном кимоно: на «церемонией» кланяется и взбивает чай; «самурай» — самурай кладёт меч на стойку; «вползает» — сгибается и ползёт,
   его голова высовывается из дверцы уже в комнате (гэг); «без меча.» — меч на стойке сверкает. Переход В сцену: квадратная дверца-нидзигучи растёт и впускает в новый мир. */
(() => {
  EV.rk_cer = wtw('s7', 'церемонией:');
  EV.rk_house = wtw('s7', 'домик');
  EV.rk_sam = wtw('s7', 'самурай');
  EV.rk_crawl = wtw('s7', 'вползает');
  EV.rk_sword = wtw('s7', 'меча.');
  SHAKES.push([EV.rk_crawl + 0.55, 0.1, 3]);
  KEYW.push('церемонией:', 'вползает', 'меча.');
  const crawlK = t => sm(clamp((t - EV.rk_crawl + 0.05) / 0.9)), swordOn = t => t > EV.rk_sam + 0.25, DX = 500, DY = 1196;   // дверца: левый край стены x 500, пол y 1196

  function back(t) {                                                // сад позади: бамбуковая изгородь, клён, фонарь, мох; небо в листве; комната: стена, сёдзи, токонома
    vgrad(-600, 1300, ['#a8c0a0', '#d8e0c0', '#c8d4a8']);
    for (let i = 0; i < 6; i++) { const r = rng(38100 + i), cx = -200 + i * 140, cy = 300 + r() * 200; ell(cx, cy, 160, 120, { wash: i % 2 ? '#5a7a3a' : '#4a6a30', washA: 0.85, w: 1.6, col: '#1a2a10' }); }
    push(160, 1100, 1); pencil(spline([[0, 0], [-10, -260], [30, -480], [10, -640]], false, 8), { w: 26, col: '#3a2418', pass2: false }); for (const [bx, by, ang] of [[10, -400, -2.4], [20, -520, -0.6], [0, -600, -2.0], [30, -300, -0.4]]) pencil([[bx, by], [bx + Math.cos(ang) * 200, by + Math.sin(ang) * 120]], { w: 10, col: '#3a2418', pass2: false });
    for (let k = 0; k < 60; k++) { const r = rng(38110 + k), a = r() * 6.28, d = 60 + r() * 230, lx = Math.cos(a) * d, ly = -520 + Math.sin(a) * d * 0.7; push(lx, ly, 0.7 + r() * 0.5, r() * 6); for (let p = 0; p < 5; p++) pencil([[0, 0], [Math.cos(p * 1.26) * 18, Math.sin(p * 1.26) * 18]], { w: 5, col: ['#c83a1a', '#e85a2a', '#a82a14'][k % 3], pass2: false }); pop(); } pop();
    for (let i = 0; i < 22; i++) { const fx = -300 + i * 40; pencil([[fx, 1010], [fx, 820]], { w: 9, col: '#b8a060', pass2: false }); pencil([[fx + 3, 1006], [fx + 3, 826]], { w: 2, col: '#e8d8a0', a: 0.6, pass2: false }); } for (const by of [860, 950]) pencil([[-320, by], [560, by]], { w: 6, col: '#6a4a24', pass2: false });
    const ms = rect(-400, 1000, 1000, 400, { wash: '#5a7a3a', washA: 1, w: 0, line: false, key: 38115 }); shadeG(ms.path, 0, 1000, 0, 1300, '#2a4a1a', 0.4); hatch(ms.path, ms.bb, { gap: 6, a: 0.16, col: '#2a4a1a', ang: 0.4, key: 38116, w: 1.1 });
    const rw = rect(560, -400, 1100, 1600, { wash: '#c8b48a', washA: 1, w: 0, line: false, key: 38117 }); shadeG(rw.path, 560, 0, 1660, 0, '#6a5a3a', 0.35); hatch(rw.path, rw.bb, { gap: 9, a: 0.1, col: '#6a5a3a', ang: 1.2, key: 38118, w: 1.1 });
    const sj = rect(580, 380, 200, 520, { wash: '#fff8e8', washA: 1, w: 3, col: '#4a3a24', key: 38119 }); glow(680, 640, 260, 'rgba(255,248,225,1)', 0.5); for (let i = 1; i < 3; i++) pencil([[580 + i * 67, 380], [580 + i * 67, 900]], { w: 3, col: '#6a5a3a', pass2: false }); for (let j = 1; j < 8; j++) pencil([[580, 380 + j * 65], [780, 380 + j * 65]], { w: 3, col: '#6a5a3a', pass2: false });
    for (let i = 0; i < 4; i++) { const r = rng(38120 + i), lx = 600 + r() * 160, ly = 420 + r() * 300 + Math.sin(t + i) * 6; ell(lx, ly, 26, 10, { wash: '#8a9a6a', washA: 0.25, line: false }); }
    const tk = rect(800, 300, 300, 660, { wash: '#a89470', washA: 1, w: 3, col: '#3a2a14', key: 38121 }); shadeG(tk.path, 800, 0, 1100, 0, '#3a2a14', 0.45); moodDark(950, 650, 40, 300, '#2a1a0a', 0.25); pencil([[800, 300], [800, 960]], { w: 12, col: '#4a3018', pass2: false });
    push(900, 330, 1); pencil([[0, -20], [0, 10]], { w: 2, col: '#2a2a2a', pass2: false }); const sc = rect(-60, 10, 120, 420, { wash: '#f0e8d0', washA: 1, w: 2.4, col: '#5a4a2a', key: 38122 }); rect(-70, 10, 140, 30, { wash: '#4a5a3a', washA: 1, w: 1.6 }); rect(-70, 400, 140, 30, { wash: '#4a5a3a', washA: 1, w: 1.6 });
    for (const [ch, k] of [['和', 0], ['敬', 1], ['清', 2], ['寂', 3]]) txt(ch, 0, 110 + k * 80, 58, { col: '#1a1410', align: 'center' }); hudBox('свиток 和敬清寂', -70, 10, 70, 430); pop();
    push(1050, 900, 1); const vs = rect(-18, -150, 36, 150, { wash: '#8a9a4a', washA: 1, w: 2, col: '#2a3a10', key: 38123 }); pencil([[-18, -100], [18, -100]], { w: 2, col: '#2a3a10', pass2: false }); pencil(spline([[0, -150], [-20, -210], [-10, -250]], false, 5), { w: 3, col: '#2a4a1a', pass2: false }); ell(-14, -200, 16, 10, { wash: '#2a5a20', washA: 1, w: 1.2 }); for (let p = 0; p < 5; p++) ell(-10 + Math.cos(p * 1.26) * 12, -256 + Math.sin(p * 1.26) * 12, 12, 12, { wash: '#c8203a', washA: 1, w: 1.2, col: '#5a0a14' }); ell(-10, -256, 6, 6, { wash: '#f0d040', washA: 1, line: false }); pop();
  }
  function house(t) {                                               // разрез домика: стена-срез с решёткой, дверца, свес крыши, татами, очаг с котлом, утварь; сад: камни, фонарь, цукубаи, стойка для мечей
    const tat = poly([[520, 1000], [1700, 1000], [1900, 1900], [520, 1900]], { wash: '#c8c080', washA: 1, w: 2, col: '#4a4a20', key: 38130 }); shadeG(tat.path, 0, 1000, 0, 1600, '#6a6a30', 0.35); hatch(tat.path, tat.bb, { gap: 6, a: 0.14, col: '#6a6a30', ang: 0.03, key: 38131, w: 1 });
    for (const ty of [1120, 1340]) pencil([[520, ty], [1800, ty]], { w: 8, col: '#2a2a1a', pass2: false }); pencil([[900, 1000], [980, 1900]], { w: 8, col: '#2a2a1a', pass2: false });
    const rf = poly([[-400, 230], [1700, 230], [1500, 70], [-200, 70]], { wash: '#5a4a34', washA: 1, w: 3, col: '#140c04', key: 38132 }); shadeG(rf.path, 0, 70, 0, 230, '#140c04', 0.45); for (let i = 0; i < 40; i++) pencil([[-380 + i * 52, 228], [-180 + i * 44, 72]], { w: 1.4, col: '#2a2014', a: 0.6, pass2: false });
    const wl = rect(DX, 230, 60, 966, { wash: '#b89a68', washA: 1, w: 2.6, col: '#2a1a08', key: 38133 }); shadeG(wl.path, DX, 0, DX + 60, 0, '#4a3418', 0.4); for (let i = 0; i < 16; i++) pencil([[DX + 6, 250 + i * 58], [DX + 54, 270 + i * 58]], { w: 2, col: '#6a4a20', a: 0.6, pass2: false });
    const ow = rect(DX - 160, 230, 160, 966, { wash: '#a88a5a', washA: 1, w: 2.4, col: '#2a1a08', key: 38134 }); hatch(ow.path, ow.bb, { gap: 8, a: 0.12, col: '#4a3418', ang: 1.3, key: 38135, w: 1 });
    const sw = ell(DX - 80, 560, 56, 56, { wash: '#e8dcb0', washA: 1, w: 2.4, col: '#3a2a10', key: 38136 }); for (let i = -2; i <= 2; i++) { pencil([[DX - 80 + i * 20, 508], [DX - 80 + i * 20, 612]], { w: 2.4, col: '#6a5a2a', pass2: false }); pencil([[DX - 132, 560 + i * 20], [DX - 28, 560 + i * 20]], { w: 2.4, col: '#6a5a2a', pass2: false }); }
    rect(DX - 120, DY - 104, 120, 104, { wash: '#1a120a', washA: 1, w: 3, col: '#3a2410' }); rect(DX, DY - 104, 60, 104, { wash: '#2a1e10', washA: 1, w: 2, col: '#3a2410' }); pencil([[DX - 124, DY - 108], [DX + 4, DY - 108]], { w: 6, col: '#5a3a1a', pass2: false });
    push(DX - 70, 930, 0.8); rect(-90, 0, 180, 14, { wash: '#4a2a14', washA: 1, w: 2, col: '#140804' }); for (const lx of [-80, 76]) rect(lx, 0, 12, 140, { wash: '#4a2a14', washA: 1, w: 1.6 }); rect(-100, 130, 200, 14, { wash: '#4a2a14', washA: 1, w: 2, col: '#140804' });
    if (swordOn(t)) { const q = popK(t, EV.rk_sam + 0.25, 0.3); push(0, 0, 1, 0); pencil([[-110, -10 + (1 - q) * 60], [110, -26 + (1 - q) * 60]], { w: 9, col: '#1a1a1a', pass2: false }); pencil([[-60, -16 + (1 - q) * 60], [-56, -4 + (1 - q) * 60]], { w: 12, col: '#c8a040', pass2: false }); pencil([[-110, -10 + (1 - q) * 60], [-70, -13 + (1 - q) * 60]], { w: 11, col: '#4a1a1a', pass2: false }); pop();
      if (t > EV.rk_sword - 0.1) { const g = clamp((t - EV.rk_sword + 0.1) / 0.6), gx = lerp(-60, 100, g); glow(gx, -20, 50, 'rgba(255,255,230,1)', 0.8 * Math.sin(g * 3.14)); for (let r2 = 0; r2 < 4; r2++) { const a = r2 * 1.57 + t * 2; pencil([[gx, -20], [gx + Math.cos(a) * 34, -20 + Math.sin(a) * 34]], { w: 3, col: '#ffffff', a: 0.8 * Math.sin(g * 3.14), pass2: false }); } } }
    pop();
    for (const [sx, sy, sr] of [[120, 1250, 70], [250, 1222, 60], [360, 1206, 54]]) { const st = ell(sx, sy, sr, sr * 0.34, { wash: '#8a8478', washA: 1, w: 2.2, col: '#2a2a20', key: 38140 + sx }); shadeG(st.path, sx - sr, 0, sx + sr, 0, '#2a2a20', 0.4); }
    push(-60, 1160, 1); const tb = blob([[-90, 0], [-80, -60], [80, -60], [90, 0]], { wash: '#9a948a', washA: 1, w: 2.4, col: '#2a2a20', key: 38145 }); shadeG(tb.path, -90, 0, 90, 0, '#3a3a30', 0.45); ell(0, -60, 74, 14, { wash: '#3a5a6a', washA: 1, w: 2, col: '#1a2a2a' }); ell(0, -60, 56, 8, { wash: '#8ab8c8', washA: 0.6, line: false });
    pencil([[150, -140], [40, -90]], { w: 10, col: '#a8a050', pass2: false }); const dq = (t * 1.4) % 1; ell(40, -90 + dq * 30, 4, 6, { wash: '#a8d8f0', washA: 0.9 * (1 - dq), line: false }); if (dq < 0.15) ell(0, -60, 20 + dq * 200, 4 + dq * 40, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: '#ffffff' }); pop();
    push(200, 1130, 0.9); const lt = rect(-26, -220, 52, 220, { wash: '#8a8478', washA: 1, w: 2.2, col: '#2a2a20', key: 38147 }); shadeG(lt.path, -26, 0, 26, 0, '#2a2a20', 0.4); poly([[-80, -220], [0, -270], [80, -220]], { wash: '#7a746a', washA: 1, w: 2.2, col: '#2a2a20' }); rect(-46, -330, 92, 70, { wash: '#8a8478', washA: 1, w: 2, col: '#2a2a20' }); rect(-24, -316, 48, 40, { wash: '#ffd890', washA: 0.85, line: false }); glow(0, -296, 50, 'rgba(255,210,130,1)', 0.3); poly([[-90, -330], [0, -390], [90, -330]], { wash: '#6a645a', washA: 1, w: 2.2, col: '#2a2a20' }); pop();
    push(612, 1250, 0.8); const ro = rect(-110, -40, 220, 80, { wash: '#2a2420', washA: 1, w: 2.4, col: '#0a0806', key: 38150 }); for (let i = 0; i < 6; i++) ell(-70 + i * 28, 10, 12, 8, { wash: '#e85a1a', washA: 0.9, line: false }); glow(0, 0, 110, 'rgba(255,120,40,1)', 0.35);
    const ka = blob([[-80, -40], [-90, -100], [-60, -150], [60, -150], [90, -100], [80, -40]], { wash: '#2a2a2a', washA: 1, w: 2.6, col: '#000000', key: 38151 }); shadeG(ka.path, -90, 0, 90, 0, '#000000', 0.5); hatch(ka.path, ka.bb, { gap: 5, a: 0.2, col: '#5a5a5a', ang: 0.8, key: 38152, w: 1 }); ell(0, -150, 50, 12, { wash: '#4a3a2a', washA: 1, w: 2 }); for (const hx of [-90, 90]) ell(hx, -110, 10, 14, { wash: '#3a3a3a', washA: 1, w: 1.6 });
    for (let s2 = 0; s2 < 3; s2++) { const q = (t * 0.5 + s2 / 3) % 1; pencil(spline([[0, -160], [Math.sin(t * 1.5 + s2) * 24, -230 - q * 120], [Math.sin(t + s2) * 40, -300 - q * 200]], false, 6), { w: 10, col: '#ffffff', a: 0.3 * (1 - q), pass2: false }); } pop();
    push(1060, 1300, 1); const mz = blob([[-50, 0], [-56, -90], [56, -90], [50, 0]], { wash: '#3a4a5a', washA: 1, w: 2.4, col: '#0a1018', key: 38153 }); shadeG(mz.path, -56, 0, 56, 0, '#0a1018', 0.4); ell(0, -92, 60, 12, { wash: '#2a1a14', washA: 1, w: 2 }); ell(110, -20, 26, 22, { wash: '#1a1010', washA: 1, w: 2, col: '#000000' }); ell(110, -42, 22, 6, { wash: '#2a1a1a', washA: 1, line: false }); pencil([[150, -10], [240, -30]], { w: 4, col: '#c8b880', pass2: false }); pop();
  }
  function samurai(t) {                                             // самурай: стоит, кладёт меч → сгибается и ползёт в дверцу; голова высовывается уже в комнате
    const c = crawlK(t), put = t > EV.rk_sam - 0.2 && t < EV.rk_sam + 0.4, sx = lerp(300, 420, c), sy = DY;
    if (c < 0.02) { human(sx, sy, 1.05, t, { body: '#2a3a5a', bodyD: '#121a30', legs: '#3a3a40', hair: '#1a1410', face: 'calm', armL: 'hold', armR: put ? 'point' : 'hold', seed: 38160, belt: '#5a1a1a', flip: 1 }); jpHat(sx, sy, 1.05, 'mage');
      if (!swordOn(t)) { push(sx, sy, 1.05); pencil([[-60, -150], [90, -80]], { w: 8, col: '#1a1a1a', pass2: false }); pencil([[-60, -150], [-20, -132]], { w: 10, col: '#4a1a1a', pass2: false }); pop(); } return; }
    const ang = lerp(0, 1.3, sm(clamp(c * 2.2))), inside = clamp((c - 0.35) / 0.65);
    const cp = new Path2D(); cp.rect(-1000, -2000, DX - 120 + 1000, 4000); inPath(cp, () => { push(sx, sy, 1.05, ang); human(0, 0, 1, t, { body: '#2a3a5a', bodyD: '#121a30', legs: '#3a3a40', hair: '#1a1410', face: 'shock', armL: 'point', armR: 'point', seed: 38160, belt: '#5a1a1a' }); jpHat(0, 0, 1, 'mage'); pop(); });
    if (inside > 0) { const hx = DX + 40 + inside * 80, hy = DY - 96; push(hx, hy, 1.05, -0.2); ell(0, 0, 42, 44, { wash: '#e2b48e', washA: 1, w: 2.4, col: '#1c120a' }); blob([[-42, -6], [-36, -40], [0, -52], [36, -40], [42, -6], [30, -26], [-30, -26]], { wash: '#1a1410', washA: 1, w: 1.8, col: '#1c120a' }); pencil([[-4, -50], [-4, -76], [14, -82]], { w: 9, col: '#1a1410', pass2: false });
      for (const ex of [-14, 14]) { ell(ex, -4, 6, 7, { wash: '#f8f4ea', washA: 1, w: 1.2, col: '#1c120a' }); ell(ex + 2, -3, 2.6, 2.8, { wash: '#1c120a', washA: 1, line: false }); } ell(0, 22, 8, 9, { wash: '#4a1a10', washA: 1, w: 1.4 }); pop();
      for (const hd of [-1, 1]) ell(hx + 40 + hd * 30, DY - 10, 16, 12, { wash: '#e2b48e', washA: 1, w: 2, col: '#1c120a' }); }
  }
  function front(t) {                                               // передний план: ветка клёна сверху слева, камень-ступень и мох внизу, веер-подставка с венчиком справа
    push(-60, 120, 1.5, 0.25); pencil(spline([[0, 0], [140, 60], [300, 40], [420, 110]], false, 8), { w: 12, col: '#3a2418', pass2: false }); for (let k = 0; k < 9; k++) { const lx = 40 + k * 44, ly = 40 + Math.sin(k * 1.3) * 36 + Math.sin(t * 1.4 + k) * 4; push(lx, ly, 1, k * 0.7); for (let p = 0; p < 5; p++) pencil([[0, 0], [Math.cos(p * 1.26) * 26, Math.sin(p * 1.26) * 26]], { w: 7, col: ['#d8401a', '#b82a10', '#e8702a'][k % 3], pass2: false }); pop(); } pop();
    push(-40, 1880, 1.3); const st = ell(0, 0, 170, 52, { wash: '#7a746a', washA: 1, w: 2.4, col: '#2a2a20', key: 38170 }); shadeG(st.path, -170, 0, 170, 0, '#2a2a20', 0.45); for (let i = 0; i < 14; i++) { const r = rng(38171 + i); ell(-160 + r() * 320, -40 + r() * 20, 16, 8, { wash: '#4a6a2a', washA: 0.9, line: false }); } pop();
    push(1170, 1880, 1.3); const tr = rect(-100, -30, 200, 30, { wash: '#2a1a10', washA: 1, w: 2.2, col: '#000000', key: 38173 }); chasen(-40, -70, 0.5, 0, { key: 38174 }); matchaBowl(60, -64, 0.32, t, { key: 38175 }); pop();
  }
  WORLD.rikyu = (t, u, cat) => {
    lay(14, () => { back(t); });
    lay(3, () => { house(t); samurai(t); motes(14, [520, 400, 1100, 1200], '#fff8e0', t, 38180, { sp: 4, sz: 3, a: 0.45, wob: 18 }); shaft(760, 640, 300, 900, 0.15, 'rgba(255,248,225,1)', 0.14); });
    lay(1, () => { lightPool(760, 1580, 520, 120, 'rgba(255,240,210,1)', 0.34);
      push(548, 1650, 1); const db = rect(-110, -272, 220, 18, { wash: '#1a1210', washA: 1, w: 2.4, col: '#000000', key: 38190 }); shadeG(db.path, -110, 0, 110, 0, '#000000', 0.3); pencil([[-104, -268], [104, -268]], { w: 2, col: '#8a6a3a', a: 0.6, pass2: false }); for (const lx of [-100, 88]) rect(lx, -254, 12, 254, { wash: '#1a1210', washA: 1, w: 1.6 }); rect(-110, -16, 220, 16, { wash: '#1a1210', washA: 1, w: 2 });
      matchaBowl(-6, -318, 0.42, t, { key: 38191, zig: t > EV.rk_cer ? 1 : 0 }); pop(); cat(); castShadow(800, 1660, 230, 140, 0.2, 0.25); });
    lay(0.7, () => { front(t); moodDark(560, 1000, 620, 1500, '#140c06', 0.3); haze('#f0e8d0', 0.04); });
  };
  DIR.rikyu = {
    outfit: 'rikA', light: { side: 1, rim: '#fff4dc' }, grade: ['#f8f0d8', 0.04],
    act: () => [[S0.rikyu, 'talk'], [EV.rk_cer, 'proud'], [EV.rk_sam, 'suspicious'], [EV.rk_crawl + 0.5, 'shock'], [EV.rk_sword, 'smug']],
    pose: (t, u, b) => { const wsk = t > EV.rk_cer - 0.1 && t < EV.rk_house + 0.2, bow = t > EV.rk_cer - 0.2 && t < EV.rk_cer + 0.6;
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: t > EV.rk_crawl + 0.4 ? [-0.8, 0.6] : [-0.4, 0.3], hand: wsk ? [170 + Math.sin(t * 16) * 12, -185] : [135, -235], handF: [-120, -205], prop: wsk ? 'chasenP' : undefined, nod: bow }); },
    cam: () => [[S0.rikyu, 600, 1150, 0.24], [EV.rk_house, 590, 1170, 0.26], [EV.rk_crawl, 585, 1180, 0.28], [EV.rk_sword + 0.3, 590, 1175, 0.29]]
  };
  TRANS_IN.rikyu = { a: 0.1, b: 0.6, runA: 1, fx(k, t, A, B) {      // квадратная дверца-нидзигучи в центре растёт и впускает: внутри — новый мир, по краю — деревянная рама
    const e = sm(k), sz = lerp(60, 2400, e * e), cx = 540, cy = lerp(1100, 960, e);
    drawBuf(A, 1 + e * 0.25, 540, 960, 1); const p = new Path2D(); p.rect(cx - sz / 2, cy - sz / 2, sz, sz); inPath(p, () => drawBuf(B, 1.25 - e * 0.25, 540, 960));
    scr(() => { const fw = 18 + sz * 0.04; ctx.save(); ctx.lineWidth = fw; ctx.strokeStyle = '#3a2410'; ctx.strokeRect(cx - sz / 2 - fw / 2, cy - sz / 2 - fw / 2, sz + fw, sz + fw); ctx.lineWidth = 3; ctx.strokeStyle = '#8a6a3a'; ctx.strokeRect(cx - sz / 2 - 2, cy - sz / 2 - 2, sz + 4, sz + 4); ctx.restore(); });
  } };
})();
