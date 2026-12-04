/* 032 — `lindt` (ТОМ-МАЛЫШ): «А таять во рту научил Линдт: по легенде, машина мешала шоколад трое суток!»
   Том-малыш (повар, chef) внутри конша Линдта, 1879: гранитное корыто размером с бассейн, море тёплого шоколада с волнами и бликами, гигантский
   гранитный каток катается туда-сюда; над краем корыта — мастерская в Берне: окно (день/ночь сменяются), календарь ПТ→ПН, водяное колесо на Ааре.
   По словам: «таять во рту» — Том-малыш на плоту-лопатке зачерпывает шоколад, он тянется и тает; «Линдт» — над краем выглядывает огромный Линдт,
   на стенке корыта латунная табличка R. LINDT · BERN; «по легенде» — свиток-ленточка «легенда»; «машина» — каток трогается, волна; «мешала» —
   Том запрыгивает на каток и бежит по нему, как по бревну; «трое суток» — окно трижды меняет солнце на луну, календарь листается до понедельника,
   плашка 72 ЧАСА. Главный свет — лампа над корытом (тёплый конус), второй — окно (день/ночь). Переход В сцену: волна шоколада смывает мастерскую Петера. */
(() => {
  EV.ld_melt = wtw('s7', 'таять');
  EV.ld_lindt = wtw('s7', 'Линдт:');
  EV.ld_leg = wtw('s7', 'легенде,');
  EV.ld_mach = wtw('s7', 'машина');
  EV.ld_mix = wtw('s7', 'мешала');
  EV.ld_days = wtw('s7', 'трое');
  SHAKES.push([EV.ld_mach + 0.1, 0.12, 4]);
  KEYW.push('Линдт:', 'трое');
  const SY = 1300, R = 185;                                               // уровень шоколада, радиус катка
  const rollX = t => t < EV.ld_mach ? 1000 : 1000 - 420 * sm(clamp((t - EV.ld_mach) / 0.7)) + (t > EV.ld_mach + 0.7 ? Math.sin((t - EV.ld_mach - 0.7) * 2.2) * 200 : 0);
  const day = t => t < EV.ld_days ? 0 : clamp((t - EV.ld_days) / 1.6) * 3;   // 0..3 суток

  function shop(t) {                                                      // дальний план: мастерская над краем корыта: окно (день↔ночь), водяное колесо, календарь, полки с формами, лампа
    const d = day(t), ph = (d % 1), night = d > 0 ? Math.sin(ph * Math.PI) : 0;
    vgrad(-700, 900, [lerpC('#5a4a38', '#1a1424', night), lerpC('#6a5440', '#241a2a', night), '#3a2a20']);
    const w = rect(-700, -400, 2600, 1100, { wash: lerpC('#a8885a', '#3a2a30', night * 0.8), washA: 1, line: false, key: 33101 }); hatch(w.path, bbOf([[-700, -400], [1900, 700]]), { gap: 12, a: 0.15, col: '#2a1808', ang: 1.2, key: 33102, w: 1.2 });
    push(300, 120, 1); rect(-230, -300, 460, 380, { wash: '#2a1a10', washA: 1, w: 4 }); ctx.save(); ctx.beginPath(); ctx.rect(-220, -290, 440, 360); ctx.clip();
    vgrad(-290, 70, [lerpC('#7ab8e8', '#0a1030', night), lerpC('#b8dcf4', '#1a2048', night), lerpC('#e8f0f0', '#2a2a50', night)]);
    const ang = ph * Math.PI; ell(-200 + ph * 400, 40 - Math.sin(ang) * 260, 36, 36, { wash: d > 0 && Math.floor(d) % 1 === 0 && night > 0.5 ? '#f0ecd0' : '#fff2c0', washA: 1, w: 1.2 }); glow(-200 + ph * 400, 40 - Math.sin(ang) * 260, 110, night > 0.5 ? 'rgba(220,230,255,1)' : 'rgba(255,230,160,1)', 0.4);
    for (let i = 0; i < 6; i++) { const hx = -220 + i * 80; poly([[hx, 70], [hx, -40 - (i % 3) * 20], [hx + 36, -80 - (i % 3) * 20], [hx + 72, -40 - (i % 3) * 20], [hx + 72, 70]], { wash: lerpC('#d8c8a8', '#2a2430', night), washA: 1, w: 1.4, col: '#2a1a10' }); if (night > 0.5) rect(hx + 26, -20, 18, 22, { wash: '#ffd890', washA: 0.9, line: false }); }
    push(150, 50, 0.7, t * 1.5); ell(0, 0, 90, 90, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#5a3a1a' }); for (let i = 0; i < 8; i++) { ctx.rotate(0.785); rect(-10, -100, 20, 40, { wash: '#7a5a2a', washA: 1, w: 1.4 }); } pop();
    ctx.restore(); pencil([[0, -290], [0, 70]], { w: 8, col: '#2a1a10', pass2: false }); pencil([[-220, -110], [220, -110]], { w: 8, col: '#2a1a10', pass2: false }); pop();
    const days = ['ПТ', 'СБ', 'ВС', 'ПН'], di = Math.min(3, Math.floor(d + (d > 0 ? 0.0001 : 0))); push(820, 40, 1); rect(-110, -140, 220, 260, { wash: '#f4ecd8', washA: 1, w: 2.4, col: '#3a2a1a' }); rect(-110, -140, 220, 56, { wash: '#a8201a', washA: 1, w: 2 }); txt('1879', 0, -98, 30, { font: 'Osw', col: '#fff4e0' }); txt(days[di], 0, 60, 96, { font: 'Osw', col: '#2a1a10' });
    if (d > 0 && d < 3) { const q = (d % 1); if (q < 0.3) { push(0, -84, 1, -q * 3); rect(-110, 0, 220, 204 * (1 - q * 3), { wash: '#f8f0e0', washA: 1, w: 1.4 }); pop(); } } pop();
    push(1250, 200, 1); rect(-200, 0, 400, 18, { wash: '#5a3a1a', washA: 1, w: 2 }); for (let i = 0; i < 4; i++) { rect(-170 + i * 90, -70, 70, 70, { wash: '#8a8e96', washA: 1, w: 1.6, col: '#2a2a30' }); for (let k = 0; k < 4; k++) rect(-164 + i * 90 + (k % 2) * 32, -64 + Math.floor(k / 2) * 32, 26, 26, { wash: '#5a5e66', washA: 1, line: false }); } pop();
    push(-260, 200, 1); rect(-200, 0, 400, 18, { wash: '#5a3a1a', washA: 1, w: 2 }); for (let i = 0; i < 5; i++) { const s = blob([[-150 + i * 76, 0], [-160 + i * 76, -80], [-110 + i * 76, -90], [-100 + i * 76, 0]], { wash: '#c8a868', washA: 1, w: 1.6 }); } pop();
    if (t > EV.ld_lindt - 0.2) { const k = sm(clamp((t - EV.ld_lindt + 0.2) / 0.6)); human(640, 1060 - k * 380, 2.2, t, { body: '#2a2a3a', legs: '#2a2a3a', hair: '#3a2a1a', face: t > EV.ld_mix ? 'grin' : 'smile', armL: 'hold', armR: 'point', seed: 33110, beard: 1 }); }
    shaft(300, 0, 300, 900, 0.3, night > 0.5 ? 'rgba(180,200,255,1)' : 'rgba(255,240,200,1)', 0.12);
  }
  function trough(t) {                                                    // средний план: гранитные стенки корыта, латунная табличка, приводной вал, ремень, капли на стенках
    const wl = rect(-700, 640, 2600, 700, { wash: CH.granite, washA: 1, w: 4, col: '#1a1a20', key: 33120 }); shadeG(wl.path, 0, 640, 0, 1340, CH.graniteD, 0.55); hatch(wl.path, bbOf([[-700, 640], [1900, 1340]]), { gap: 10, a: 0.3, col: '#2a2a30', ang: 0.6, key: 33121, w: 1.2 });
    const r = rng(33122); for (let i = 0; i < 70; i++) ell(-680 + r() * 2560, 660 + r() * 640, 3 + r() * 4, 3, { wash: ['#c8c8d0', '#2a2a30', '#a8a0a8'][i % 3], washA: 1, line: false });
    rect(-700, 620, 2600, 40, { wash: '#a8a8b0', washA: 1, w: 3, col: '#1a1a20' });
    for (let i = 0; i < 10; i++) { const dx = -500 + i * 240, len = 60 + (i % 3) * 50 + Math.sin(t + i) * 10; pencil([[dx, 660], [dx + 4, 660 + len]], { w: 14, col: CH.dark, pass2: false }); ell(dx + 4, 664 + len, 10, 12, { wash: CH.dark, washA: 1, line: false }); }
    if (t > EV.ld_lindt && t < EV.ld_days) { const k = popK(t, EV.ld_lindt, 0.35); push(560, 800, k); rect(-230, -50, 460, 100, { wash: '#c8a040', washA: 1, w: 3, col: '#5a3a08' }); for (const sx of [-210, 210]) ell(sx, 0, 8, 8, { wash: '#8a6a20', washA: 1, w: 1 }); txt('R. LINDT · BERN', 0, 16, 42, { font: 'Osw', col: '#3a2408' }); hudBox('табличка R. LINDT', -230, -50, 230, 50); pop(); }
    if (t > EV.ld_leg && t < EV.ld_mix + 0.3) { const k = popK(t, EV.ld_leg, 0.35); push(560, 940, k, 0.04); rect(-150, -36, 300, 72, { wash: '#f4e6c8', washA: 1, w: 2.4, col: '#6a4a1a' }); poly([[-150, -36], [-190, 0], [-150, 36]], { wash: '#e8d8b0', washA: 1, w: 2 }); poly([[150, -36], [190, 0], [150, 36]], { wash: '#e8d8b0', washA: 1, w: 2 }); txt('ЛЕГЕНДА', 0, 14, 40, { font: 'Osw', col: '#6a2a10' }); hudBox('лента ЛЕГЕНДА', -190, -36, 190, 36); pop(); }
  }
  function sea(t) {                                                       // ближний план: море шоколада с волнами и бликами, каток, плот-лопатка, брызги, тянущийся шоколад
    const rx = rollX(t), moving = t > EV.ld_mach;
    const S = []; for (let i = 0; i <= 40; i++) { const x = -700 + i * 65; S.push([x, SY + Math.sin(x * 0.012 + t * 2.4) * 12 + (moving ? Math.exp(-Math.pow((x - rx) / 260, 2)) * -40 : 0)]); } S.push([1900, 1960], [-700, 1960]);
    const ch = shape(S, { wash: CH.dark, washA: 1, w: 3, col: CH.darkD, key: 33130 }); shadeG(ch.path, 0, SY, 0, 1960, CH.darkD, 0.55);
    pencil(S.slice(0, 41).map(([a, b]) => [a, b + 10]), { w: 6, col: CH.darkL, a: 0.7, pass2: false }); for (let i = 0; i < 8; i++) { const x = -400 + i * 260 + Math.sin(t + i) * 30; pencil(spline([[x, SY + 60 + (i % 3) * 50], [x + 60, SY + 54 + (i % 3) * 50], [x + 120, SY + 62 + (i % 3) * 50]], false, 5), { w: 4, col: '#b87a4a', a: 0.6, pass2: false }); }
    push(rx, SY - R + 60, 1); const rl = ell(0, 0, R, R, { wash: '#a8a8b0', washA: 1, w: 4, col: '#1a1a20', key: 33131 }); shadeG(rl.path, -R, -R, R, R, '#3a3a44', 0.55); hatch(rl.path, bbOf([[-R, -R], [R, R]]), { gap: 9, a: 0.25, col: '#2a2a30', ang: 0.7, key: 33132, w: 1.1 });
    ctx.save(); ctx.rotate(-rx / R); for (let i = 0; i < 8; i++) { ctx.rotate(0.785); ell(0, -R * 0.7, 8, 8, { wash: '#5a5a64', washA: 1, line: false }); } ctx.restore(); ell(0, 0, 40, 40, { wash: '#4a4a54', washA: 1, w: 3 });
    for (let i = 0; i < 5; i++) { const q = (t * 0.8 + i / 5) % 1; ell(Math.cos(i * 1.3) * R * 0.6, R * 0.3 + q * R * 0.6, 8, 10 + q * 6, { wash: CH.dark, washA: 0.9 - q * 0.6, line: false }); } pop();
    if (moving) for (let i = 0; i < 8; i++) { const q = (t * 1.6 + i / 8) % 1, dir = Math.cos((t - EV.ld_mach) * 2.2) > 0 ? -1 : 1; ell(rx + dir * (R + q * 160) * (i % 2 ? 1 : 0.7), SY - 20 - Math.sin(q * 3.14) * 140, 12 - q * 6, 12 - q * 6, { wash: CH.dark, washA: 1 - q, line: false }); }
    const onRaft = t < EV.ld_mix, raftX = 440 + Math.sin(t * 1.2) * 20; if (onRaft || t < EV.ld_mix + 1) { push(raftX, SY - 6 + Math.sin(t * 2.4 + 2) * 8, 1, Math.sin(t * 2) * 0.05); const rf = rect(-170, -20, 340, 34, { wash: '#c8945a', washA: 1, w: 3, col: '#4a2a10', key: 33133 }); hatch(rf.path, bbOf([[-170, -20], [170, 14]]), { gap: 12, a: 0.4, col: '#6a4a20', ang: 0, key: 33134, w: 1.2 }); pencil([[170, -4], [320, -40]], { w: 20, col: '#c8945a', pass2: false }); pop(); }
    if (t > EV.ld_melt && t < EV.ld_lindt + 0.4) { const q = clamp((t - EV.ld_melt) / 0.8); pencil(spline([[raftX + 60, SY - 10], [raftX + 90, SY - 140 * q], [raftX + 100, SY - 260 * q]], false, 8), { w: 20 - q * 8, col: CH.milk, pass2: false }); ell(raftX + 100, SY - 260 * q, 22, 18, { wash: CH.milk, washA: 1, w: 2, col: CH.milkD }); }
    if (t > EV.ld_mix - 0.2 && t < EV.ld_mix + 0.3) { const q = (t - EV.ld_mix + 0.2) / 0.5; for (let i = 0; i < 6; i++) ell(raftX + 40 + i * 20, SY - Math.sin(q * 3.14) * (60 + i * 10), 8, 8, { wash: CH.dark, washA: 1 - q, line: false }); }
  }
  function front(t) {                                                     // передний план: край корыта у камеры, гигантский боб, стрелка мешалки, капли
    push(-180, 1960, 1.4); const b = blob([[-80, 0], [-60, -120], [0, -150], [70, -110], [90, 0]], { wash: CH.bean, washA: 1, w: 3, col: CH.beanD }); shadeG(b.path, 0, -150, 0, 0, CH.beanD, 0.5); pencil([[-40, -110], [20, -130]], { w: 8, col: CH.beanL, a: 0.7, pass2: false }); pop();
    push(1270, 1960, 1.4); rect(-140, -170, 280, 170, { wash: CH.granite, washA: 1, w: 3, col: '#1a1a20' }); pencil([[-140, -170], [140, -170]], { w: 8, col: '#c8c8d0', pass2: false }); for (let i = 0; i < 3; i++) { pencil([[-100 + i * 80, -170], [-98 + i * 80, -120 + Math.sin(t * 2 + i) * 10]], { w: 12, col: CH.dark, pass2: false }); } pop();
  }
  WORLD.lindt = (t, u, cat) => {
    lay(8, () => { shop(t); haze('#2a1a10', 0.05); });
    lay(2.6, () => { trough(t); glow(560, 300, 160, 'rgba(255,200,130,1)', 0.4); shaft(560, 300, 320, 1200, 0, 'rgba(255,210,150,1)', 0.12); });
    lay(1, () => { sea(t); lightPool(560, SY + 40, 700, 100, 'rgba(255,190,120,1)', 0.25); cat(); castShadow(560, SY + 10, 200, 100, 0.3, 0.25); });
    lay(0.65, () => { front(t); motes(14, [0, 500, 1100, 1300], '#ffd8a0', t, 33140, { sp: -3, sz: 3, a: 0.3, wob: 5 }); moodDark(560, 1000, 560, 1500, '#0a0404', 0.4); });
  };
  DIR.lindt = {
    outfit: 'chef', light: { side: 1, rim: '#ffd8a0' }, grade: ['#ffb070', 0.05],
    act: () => [[S0.lindt, 'grin'], [EV.ld_melt, 'laugh'], [EV.ld_lindt, 'awe'], [EV.ld_mach, 'shock'], [EV.ld_mix, 'laugh'], [EV.ld_days, 'proud']],
    pose: (t, u, b) => { let x = 440 + Math.sin(t * 1.2) * 20, y = SY - 20 + Math.sin(t * 2.4 + 2) * 8, walk, rot = 0;
      if (t > EV.ld_mix) { const rx = rollX(t), jq = clamp((t - EV.ld_mix) / 0.4); x = lerp(x, rx, sm(jq)); y = lerp(y, SY - 2 * R + 60, sm(jq)) - Math.sin(jq * 3.14) * 120; walk = t * 12; rot = Math.cos((t - EV.ld_mach) * 2.2) * 0.08; }
      return Object.assign(b, { x, y, s: 0.66, flip: false, walk, rot, look: t > EV.ld_lindt && t < EV.ld_mach ? [-0.4, -0.9] : [0.4, -0.2], hand: t > EV.ld_mix ? [140, -420] : [160, -300], handF: t > EV.ld_mix ? [-150, -420] : [-120, -300], tailUp: true }); },
    cam: () => [[S0.lindt, 480, 1060, 0.2], [EV.ld_lindt, 500, 980, 0.2], [EV.ld_mix, 580, 1080, 0.21], [S1.lindt, 600, 1100, 0.22]],
    hud: t => infoPlate(t, EV.ld_days, S1.lindt - 0.1, { kind: 'num', title: 'КОНШ ЛИНДТА · 1879', big: '72 ЧАСА', sub: 'мешать без остановки', y: 790 })
  };
  // переход: волна шоколада катится слева направо и смывает мастерскую Петера; за гребнем — конш
  TRANS_IN.lindt = { a: 0.25, b: 0.5, runA: 0.45, fx(k, t, A, B) {
    const e = sm(k), x0 = -250 + e * 1600, E = []; for (let i = 0; i <= 24; i++) { const y = i * 80; E.push([x0 + Math.sin(y * 0.01 + e * 6) * 60 + (1 - Math.abs(y - 1100) / 1100) * 160, y]); }
    drawBuf(A, 1, 540, 960);
    scr(() => { ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); E.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(0, 1920); ctx.closePath(); ctx.clip(); drawBuf(B, 1, 540, 960); ctx.restore();
      ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = '#3a1a0c'; ctx.lineWidth = 70; ctx.beginPath(); E.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.strokeStyle = '#8a4a28'; ctx.lineWidth = 16; ctx.beginPath(); E.forEach(([x, y], i) => i ? ctx.lineTo(x + 18, y) : ctx.moveTo(x + 18, y)); ctx.stroke(); ctx.restore(); });
  } };
})();
