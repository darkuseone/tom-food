/* 039 — `hook`: «Я хрущу ягодой, которую в 2023-м вызвали в парламент. За что? / Откусим историю!»
   ВАУ-кадр: макро — во весь экран ягода боярышника в сахарном стекле, по стеклу текут неоновые отражения (розовый/бирюзовый), капля сиропа;
   на «хрущу» — укус: по стеклу бегут трещины, осколки летят в камеру. На «которую» макро уходит вглубь — ночная сеульская лавка танхулу:
   витрина с рядами шпажек, неоновая шпажка-вывеска, очередь подростков с телефонами, за окном улица с вывесками и фарами.
   Том-продавец (козырёк, фартук) жуёт откушенную шпажку; на «парламент» сверху планирует ПОВЕСТКА и прилипает к витрине — Том давится;
   на «За что?» разводит лапами; «Откусим историю!» — кусает ещё раз, искры стекла. Главный свет — неон вывески + витрина снизу. */
(() => {
  EV.hk_crunch = wtw('h1', 'хрущу');
  EV.hk_out = wtw('h1', 'которую');
  EV.hk_parl = wtw('h1', 'парламент.');
  EV.hk_why = wtw('h1', 'За');
  EV.hk_bite = EV.h2;
  SHAKES.push([EV.hk_crunch + 0.05, 0.12, 6], [EV.hk_parl + 0.45, 0.12, 5], [EV.hk_bite + 0.12, 0.1, 4]);
  KEYW.push('хрущу', 'парламент.');
  const landK = t => sm(clamp((t - EV.hk_parl) / 0.55));

  function macro(t) {                                                     // ВАУ: ягода в сахарном стекле во весь кадр, неон в отражениях, укус и осколки
    const fo = clamp((t - EV.hk_out + 0.05) / 0.4); if (fo >= 1) return; const a = 1 - sm(clamp(fo * 1.4 - 0.3)), sc = 1 + 2.2 * fo * fo, cr = clamp((t - EV.hk_crunch) / 0.35), BX = 760, BY = 1000;
    scr(() => { ctx.globalAlpha = a; ctx.save(); ctx.translate(BX, BY); ctx.scale(sc, sc); ctx.translate(-BX, -BY);   // выход: камера пролетает сквозь укус
      const g0 = ctx.createLinearGradient(0, 0, 0, 1920); g0.addColorStop(0, '#120a1e'); g0.addColorStop(0.6, '#1e0e24'); g0.addColorStop(1, '#0a060e'); ctx.fillStyle = g0; ctx.fillRect(-300, -300, 1700, 2600);
      for (let i = 0; i < 14; i++) { const r = rng(39500 + i); ell(r() * 1080, r() * 1920, 40 + r() * 70, 40 + r() * 70, { wash: ['#ff4aa0', '#3ae0e0', '#ffb040'][i % 3], washA: 0.1, line: false }); }   // боке неона
      const B = new Path2D(); B.ellipse(540, 1020, 520, 500, 0, 0, 6.283); ctx.save(); ctx.clip(B);
      const g = ctx.createRadialGradient(400, 780, 60, 560, 1060, 620); g.addColorStop(0, '#ff6a4a'); g.addColorStop(0.45, '#d42a20'); g.addColorStop(0.85, '#7a0c0c'); g.addColorStop(1, '#3a0404'); ctx.fillStyle = g; ctx.fillRect(0, 400, 1080, 1300);
      for (let i = 0; i < 46; i++) { const r = rng(39520 + i); ell(140 + r() * 800, 600 + r() * 840, 5 + r() * 6, 4 + r() * 5, { wash: '#ffcf9a', washA: 0.5, line: false }); }   // крапинки-чечевички
      const bb = rect(0, 400, 1080, 1300, { wash: '#000000', washA: 0, line: false }); hatch(bb.path, bb.bb, { gap: 16, a: 0.06, col: '#3a0404', ang: 0.8, key: 39518, w: 2 });
      for (let k = 0; k < 3; k++) { const ph = t * 0.6 + k * 2.1; pencil(spline([[60, 700 + k * 230 + Math.sin(ph) * 30], [400, 640 + k * 220], [760, 700 + k * 230 + Math.cos(ph) * 30], [1060, 640 + k * 240]], false, 12), { w: 34 - k * 8, col: ['#ff6ac8', '#5af0f0', '#ffd070'][k], a: 0.22, pass2: false }); }   // неон течёт по стеклу
      ctx.restore();
      for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + (i - 2) * 0.42; pencil([[560, 560], [560 + Math.cos(an) * 90, 560 + Math.sin(an) * 70]], { w: 14, col: '#2a0e04', pass2: false }); }   // чашечка
      ell(560, 548, 34, 26, { wash: '#3a1a08', washA: 1, w: 3, col: '#1a0802' });
      pencil(spline([[24, 1040], [40, 700], [300, 500], [560, 498], [840, 520], [1056, 760], [1066, 1060], [980, 1340], [700, 1540], [400, 1540], [120, 1340], [24, 1040]], false, 30), { w: 7, col: '#fff6f0', a: 0.8, pass2: false });   // кромка стекла
      ell(330, 760, 190, 90, { wash: '#ffffff', washA: 0.75, line: false, rot: -0.6 }); ell(250, 880, 40, 26, { wash: '#ffffff', washA: 0.9, line: false, rot: -0.6 }); ell(850, 1180, 40, 120, { wash: '#ffffff', washA: 0.35, line: false, rot: 0.3 });   // блики
      const dy = Math.sin(t * 2) * 10; blob([[600, 1500], [640, 1650 + dy], [660, 1760 + dy], [640, 1800 + dy], [610, 1760 + dy], [596, 1640]], { wash: 'rgba(255,220,170,0.75)', washA: 1, w: 3, col: '#fff6e0' }); ell(625, 1730 + dy, 10, 16, { wash: '#ffffff', washA: 0.8, line: false });   // подтёк сиропа
      rect(530, 1500, 36, 600, { wash: CTH.stick, washA: 1, w: 3, col: CTH.stickD });   // палочка уходит вниз
      if (cr > 0) { const bx = BX, by = BY, ex = bx + 150, ey = by - 60, rx = 300 * cr, ry = 280 * cr;   // укус: мякоть, косточки, толстая кромка стекла
        const fl = ell(ex, ey, rx, ry, { wash: '#f6d89a', washA: 1, w: 4, col: '#a8541a' }); shadeG(fl.path, ex - rx, ey, ex + rx * 0.4, ey, '#c87a2a', 0.5); hatch(fl.path, fl.bb, { gap: 12, a: 0.12, col: '#a8641a', ang: 0.5, key: 39555, w: 2 });
        for (let i = 0; i < 4; i++) { const an = 2.4 + i * 0.5; ell(ex + Math.cos(an) * rx * 0.45, ey + Math.sin(an) * ry * 0.45, 26 * cr, 40 * cr, { wash: '#c8945a', washA: 1, w: 2.4, col: '#6a3a10', rot: an }); }   // косточки боярышника
        ell(ex, ey, rx, ry, { wash: 'rgba(0,0,0,0)', washA: 0, w: 22 * cr, col: 'rgba(255,246,230,0.85)' }); ell(ex, ey, rx + 12, ry + 12, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#ffffff', a: 0.9 });
        const rr = rng(39560); for (let i = 0; i < 12; i++) { const an = 1.6 + rr() * 3.2, L = (260 + rr() * 420) * cr; pencil([[bx - 140, by + 20], [bx - 140 + Math.cos(an) * L * 0.5 + (rr() - 0.5) * 40, by + 20 + Math.sin(an) * L * 0.5], [bx - 140 + Math.cos(an) * L, by + 20 + Math.sin(an) * L]], { w: 4, col: '#ffffff', a: 0.85, pass2: false }); }   // трещины по стеклу
        const q = clamp((t - EV.hk_crunch) / 0.9); for (let i = 0; i < 18; i++) { const r = rng(39580 + i), an = -1.2 + r() * 2.6, d = q * (200 + r() * 900), s2 = (24 + r() * 50) * (1 + q * 2);   // осколки летят в камеру
          push(bx + Math.cos(an) * d, by + Math.sin(an) * d + q * q * 300, 1, r() * 6 + q * 5); poly([[-s2, -s2 * 0.4], [s2 * 0.3, -s2], [s2, s2 * 0.2], [-s2 * 0.2, s2 * 0.8]], { wash: 'rgba(255,240,220,0.5)', washA: 1, w: 3, col: '#ffffff', a: 1 - q * 0.6 }); pop(); }
        glow(bx, by, 220 * (1 - q), 'rgba(255,240,200,1)', 0.5 * (1 - q)); }
      ctx.restore(); });
  }
  function street(t) {                                                    // за окном: ночная улица Сеула — фасады, вывески-коробки, окна, провода, фары
    vgrad(200, 1500, ['#0c0a1e', '#1e1636', '#3a2440']);
    for (let i = 0; i < 7; i++) { const bx = -400 + i * 300, bh = 500 + (i % 3) * 160, r = rng(39600 + i); const b = rect(bx, 1300 - bh, 270, bh, { wash: ['#2a2440', '#30283a', '#241e34'][i % 3], washA: 1, w: 2, col: '#0a0814', key: 39610 + i }); shadeG(b.path, bx, 0, bx + 270, 0, '#0a0814', 0.4);
      for (let w = 0; w < 12; w++) { const wx = bx + 20 + (w % 4) * 62, wy = 1300 - bh + 40 + Math.floor(w / 4) * 110; rect(wx, wy, 44, 70, { wash: r() > 0.4 ? '#ffd88a' : '#3a3450', washA: 0.9, w: 1.2, col: '#0a0814' }); }
      const sc = ['#ff4a8a', '#3ad8e8', '#ffb83a', '#9a6aff'][i % 4]; rect(bx + 30, 1300 - bh + 380, 40, 200, { wash: sc, washA: 0.85, w: 2, col: '#ffffff' }); glow(bx + 50, 1300 - bh + 480, 90, ['rgba(255,74,138,1)', 'rgba(58,216,232,1)', 'rgba(255,184,58,1)', 'rgba(154,106,255,1)'][i % 4], 0.12); }   // вертикальные вывески-коробки
    for (let k = 0; k < 3; k++) pencil(spline([[-500, 560 + k * 40], [400, 640 + k * 30], [1500, 560 + k * 40]], false, 10), { w: 2, col: '#0a0814', pass2: false });   // провода
    for (let i = 0; i < 6; i++) { const ph = (t * 0.25 + i / 6) % 1, cx = -500 + ph * 2000; ell(cx, 1280, 26, 10, { wash: i % 2 ? '#fff6d0' : '#ff3a3a', washA: 0.9, line: false }); glow(cx, 1280, 50, i % 2 ? 'rgba(255,246,208,1)' : 'rgba(255,60,60,1)', 0.18); }   // фары и стоп-сигналы
  }
  function shop(t) {                                                      // стена лавки: потолок с лампами, неоновая шпажка, меню, окно на улицу, полка сиропов, гирлянда
    ctx.save(); const hole = new Path2D(); hole.rect(-800, 0, 2700, 1900); hole.rect(40, 780, 620, 420); ctx.clip(hole, 'evenodd');
    ctx.fillStyle = '#f2d6e2'; ctx.fillRect(-800, 0, 2700, 1900); const wl = rect(-800, 0, 2700, 1900, { wash: '#e8c0d2', washA: 0.5, line: false }); shadeG(wl.path, -800, 0, 1900, 0, '#7a4a6a', 0.4);
    for (let r2 = 0; r2 < 14; r2++) for (let c = 0; c < 20; c++) { const tx = -400 + c * 90 + (r2 % 2) * 45, ty = 300 + r2 * 46; rect(tx, ty, 86, 42, { wash: '#ffe8f0', washA: 0.25, w: 1, col: '#c89ab0', a: 0.35 }); }   // кафель-кабанчик
    ctx.restore(); rect(40, 780, 620, 420, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#f4f4fa' }); pencil([[350, 780], [350, 1200]], { w: 8, col: '#f4f4fa', pass2: false });
    pencil([[80, 810], [220, 900]], { w: 6, col: '#ffffff', a: 0.3, pass2: false }); pencil([[400, 800], [600, 930]], { w: 12, col: '#ffffff', a: 0.16, pass2: false });   // отблеск на стекле
    for (let i = 0; i < 4; i++) { const r = rng(39630 + i); poly([[80 + i * 150, 1190], [96 + i * 150, 1160], [120 + i * 150, 1190]], { wash: '#ffd0e0', washA: 0.8, w: 1, col: '#a86a8a' }); ell(130 + i * 150, 1176, 16, 10, { wash: ['#ff6a9a', '#ffd04a', '#6ad0f0', '#a8e070'][i], washA: 0.9, w: 1, col: '#5a3a4a' }); }   // наклейки на стекле
    const bm = rect(-800, 0, 2700, 150, { wash: '#5a3a3a', washA: 1, w: 3, col: '#1a0a0a', key: 39641 }); shadeG(bm.path, 0, 0, 0, 150, '#1a0a0a', 0.5); for (let i = 0; i < 14; i++) pencil([[-700 + i * 200, 0], [-700 + i * 200, 150]], { w: 3, col: '#2a1414', pass2: false });   // потолочные балки
    for (const lx of [160, 520, 900]) { const sw = Math.sin(t * 1.2 + lx) * 3; pencil([[lx, 150], [lx + sw, 300]], { w: 3, col: '#1a0a0a', pass2: false }); const sh = blob([[lx + sw - 70, 370], [lx + sw - 30, 300], [lx + sw + 30, 300], [lx + sw + 70, 370]], { wash: '#f8c0d8', washA: 1, w: 2.4, col: '#6a2a4a', key: 39642 + lx }); shadeG(sh.path, lx - 70, 0, lx + 70, 0, '#6a2a4a', 0.4);
      ell(lx + sw, 372, 40, 12, { wash: '#fff6d8', washA: 1, line: false }); glow(lx + sw, 380, 120, 'rgba(255,236,200,1)', 0.3); }   // подвесные лампы
    for (let i = 0; i < 16; i++) { const gx = -40 + i * 75, gy = 430 + Math.sin(i * 0.9) * 26; ell(gx, gy, 7, 9, { wash: ['#ffe08a', '#ff8ac0', '#8ae0ff'][i % 3], washA: 1, w: 1, col: '#5a3a3a' }); glow(gx, gy, 24, 'rgba(255,230,180,1)', 0.15 + 0.1 * Math.sin(t * 4 + i)); }   // гирлянда
    pencil(spline([[-60, 420], [300, 470], [700, 410], [1140, 450]], false, 14), { w: 2, col: '#3a1a2a', pass2: false });
    push(250, 620, 1, -0.12); pencil([[-210, 0], [210, 0]], { w: 9, col: '#ffe0a0', pass2: false }); glow(0, 0, 260, 'rgba(255,80,160,1)', 0.22);   // неоновая шпажка-вывеска
    for (let i = 0; i < 4; i++) { const x = -150 + i * 92, on = Math.sin(t * 3 + i) > -0.8 ? 1 : 0.4; pencil(ellPts(x, 0, 42, 40, 0, 0.04, 36), { w: 9, col: '#ff3a90', a: on, pass2: false }); pencil(ellPts(x, 0, 42, 40, 0, 0.04, 36), { w: 3, col: '#ffe0f0', a: on, pass2: false }); }
    for (const hx of [-190, 220]) { pencil(spline([[hx, 70], [hx - 24, 46], [hx - 12, 30], [hx, 44], [hx + 12, 30], [hx + 24, 46], [hx, 70]], false, 10), { w: 6, col: '#5af0f0', pass2: false }); } pop();
    push(740, 470, 1); rect(-60, -40, 330, 250, { wash: '#2a1a24', washA: 1, w: 3, col: '#0a0408' });   // меню-доска с картинками
    for (let i = 0; i < 3; i++) { rect(-40 + i * 104, -20, 92, 140, { wash: '#fff4f8', washA: 1, w: 2, col: '#6a3a4a' }); tangSkewer(6 + i * 104, 100, 0.3, t, { key: 39650 + i * 40, n: 4, kind: ['straw', 'grape', 'haw'][i] }); ell(6 + i * 104, 160, 30, 12, { wash: '#ff8ac0', washA: 0.9, w: 1, col: '#6a1a3a' }); } pop();
    for (let i = 0; i < 6; i++) { push(760 + i * 52, 1000, 0.8); const bt = rect(-20, -110, 40, 110, { wash: ['#e83a5a', '#f0b040', '#8a3aa0', '#e83a5a', '#40a060', '#ff8a3a'][i], washA: 0.9, w: 2, col: '#3a1a2a', key: 39660 + i }); shadeG(bt.path, -20, 0, 20, 0, '#2a0a1a', 0.4); rect(-10, -140, 20, 30, { wash: '#f4f4f4', washA: 1, w: 1.4, col: '#5a5a5a' }); ell(-8, -70, 5, 26, { wash: '#ffffff', washA: 0.4, line: false }); pop(); }   // сиропы
    rect(720, 1000, 340, 18, { wash: '#c8a0b0', washA: 1, w: 2, col: '#5a3a4a' }); for (const bx of [740, 1040]) poly([[bx - 6, 1018], [bx + 6, 1018], [bx, 1060]], { wash: '#8a6a7a', washA: 1, w: 1.4, col: '#3a2a34' });
    push(-20, 1260, 1); const pl = blob([[-40, 0], [-50, -70], [50, -70], [40, 0]], { wash: '#f0f0f4', washA: 1, w: 2, col: '#5a5a6a' }); for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.36; blob([[0, -70], [Math.cos(a) * 60, -70 + Math.sin(a) * 110], [Math.cos(a + 0.2) * 70, -70 + Math.sin(a + 0.2) * 90]], { wash: '#4a9a4a', washA: 1, w: 1.4, col: '#1a4a1a' }); } pop();   // растение
  }
  function staff(t) {                                                     // за прилавком: девушка макает шпажки в сироп, парень выкладывает на холодный поднос
    const dip = Math.max(0, Math.sin(t * 2.4));
    human(250, 1380, 0.72, t, { body: '#ff8ab0', legs: '#2a2a3a', hair: '#1a0e08', face: 'smile', armL: 'down', armR: 'hold', seed: 39670, hat: 'cap', hatCol: '#ff4a8a' });
    push(330, 1180 + dip * 22, 0.7, -0.5); tangSkewer(0, 0, 1, t, { key: 39672, n: 4, kind: 'straw' }); pop();
    push(360, 1320, 0.8); const pt = blob([[-80, 0], [-74, -50], [74, -50], [80, 0]], { wash: '#c8743a', washA: 1, w: 2, col: '#4a1a04', key: 39674 }); shadeG(pt.path, -80, 0, 80, 0, '#4a1a04', 0.5); ell(0, -50, 74, 14, { wash: '#f0b040', washA: 1, w: 1.6, col: '#6a3a04' });
    for (let i = 0; i < 4; i++) { const ph = (t * 0.7 + i / 4) % 1; ell(-40 + i * 26 + Math.sin(t + i) * 8, -70 - ph * 120, 14 + ph * 20, 10 + ph * 14, { wash: '#ffffff', washA: 0.25 * (1 - ph), line: false }); } glow(0, -50, 90, 'rgba(255,180,90,1)', 0.18); pop();   // сироп, пар
    human(600, 1380, 0.7, t, { body: '#3a3a4a', legs: '#1a1a24', hair: '#0e0a08', face: t > EV.hk_parl + 0.4 && t < EV.hk_bite ? 'shock' : 'calm', armL: 'hold', armR: 'down', seed: 39676, flip: -1, hat: 'cap', hatCol: '#ff4a8a' });
  }
  function counter(t) {                                                   // витрина-прилавок: ряды шпажек, неоновая лента, деревянные рейки, наклейки, банка чаевых, урна палочек
    push(560, 1440, 1); ell(0, 14, 600, 30, { wash: '#000000', washA: 0.3, line: false });
    const cf = rect(-580, 0, 1160, 320, { wash: '#f6e8ee', washA: 1, w: 3, col: '#4a2a3a', key: 39690 }); shadeG(cf.path, 0, 0, 0, 320, '#8a5a7a', 0.45);
    for (let i = 0; i < 24; i++) { const sx = -570 + i * 48; const sl = rect(sx, 40, 40, 280, { wash: '#d8a878', washA: 1, w: 1.4, col: '#6a3a1a', key: 39691 + i }); shadeG(sl.path, sx, 0, sx + 40, 0, '#6a3a1a', 0.3); }   // деревянные рейки
    rect(-580, 14, 1160, 18, { wash: '#ff4a9a', washA: 1, w: 1.4, col: '#ffe0f0' }); glow(0, 24, 300, 'rgba(255,80,160,1)', 0.12);   // неоновая лента
    for (let i = 0; i < 4; i++) { const lx = -420 + i * 280; ell(lx, 170, 58, 58, { wash: '#fff4f8', washA: 1, w: 3, col: '#c82a5a' }); tangSkewer(lx, 206, 0.24, t, { key: 39716 + i * 17, n: 3, kind: ['haw', 'straw', 'grape', 'mix'][i] }); }   // круглые наклейки-логотипы
    const gl = rect(-560, -150, 1120, 150, { wash: 'rgba(200,230,250,0.25)', washA: 1, w: 2.4, col: '#e8f4ff' }); shadeG(gl.path, -560, -150, 560, 0, '#8ab0d0', 0.18);
    for (let i = 0; i < 19; i++) { const kk = ['straw', 'grape', 'haw', 'mix'][i % 4]; tangSkewer(-520 + i * 58, -10, 0.3, t, { key: 39700 + i * 23, n: 4, kind: kk, rot: (i % 3 - 1) * 0.05 }); }   // шпажки в витрине
    pencil([[-550, -146], [550, -146]], { w: 4, col: '#ffffff', a: 0.6, pass2: false }); pencil([[-520, -120], [-400, -20]], { w: 6, col: '#ffffff', a: 0.35, pass2: false }); pencil([[120, -130], [200, -40]], { w: 4, col: '#ffffff', a: 0.25, pass2: false });
    lightPool(0, -40, 540, 60, 'rgba(255,240,250,1)', 0.25);
    push(-470, -150, 1); const cup = blob([[-36, 0], [-44, -90], [44, -90], [36, 0]], { wash: '#ff7aa8', washA: 1, w: 2, col: '#6a1a3a', key: 39770 }); shadeG(cup.path, -44, 0, 44, 0, '#6a1a3a', 0.4); for (let i = 0; i < 9; i++) pencil([[-24 + i * 6, -86], [-30 + i * 8, -190 - (i % 3) * 14]], { w: 3, col: CTH.stick, pass2: false }); pop();   // стакан палочек
    push(-330, -150, 1); const jar = blob([[-34, 0], [-38, -80], [-26, -96], [26, -96], [38, -80], [34, 0]], { wash: 'rgba(220,240,255,0.5)', washA: 1, w: 2, col: '#5a7a9a', key: 39772 }); for (let i = 0; i < 6; i++) ell(-18 + (i % 3) * 18, -14 - Math.floor(i / 3) * 16, 12, 6, { wash: '#e8c040', washA: 1, w: 1, col: '#8a6a10' }); ell(-14, -60, 6, 22, { wash: '#ffffff', washA: 0.5, line: false }); pop();   // банка чаевых
    push(420, -150, 1); ell(0, -20, 110, 34, { wash: '#bfe6f6', washA: 0.9, w: 2.4, col: '#3a6a8a' }); for (let i = 0; i < 7; i++) { const r = rng(39780 + i); poly([[-80 + i * 24, -30], [-66 + i * 24, -54 - r() * 12], [-50 + i * 24, -30]], { wash: '#f4fbff', washA: 0.9, w: 1.4, col: '#6a9ab0' }); } pop();   // миска со льдом
    pop();
    for (let i = 0; i < 8; i++) { const r = rng(39790 + i); ell(200 + i * 110, 1800 + r() * 30, 50, 8, { wash: ['#ff4a9a', '#5af0f0'][i % 2], washA: 0.12, line: false }); }   // отражения неона в плитке
  }
  function shards(t) {                                                    // осколки стекла на прилавке
    for (let i = 0; i < 10; i++) { const r = rng(39795 + i); push(330 + r() * 200, 1286 - r() * 6, 1, r() * 3); poly([[-6, 0], [0, -8], [8, -2], [2, 5]], { wash: 'rgba(255,250,240,0.7)', washA: 1, w: 1, col: '#ffffff' }); pop(); }
  }
  function front(t) {                                                     // передний план: подросток снимает на телефон (край кадра), подставка шпажек справа, неоновое боке
    human(390, 2010, 1.2, t, { body: '#6a8ad0', legs: '#2a2a3a', hair: '#1a0e08', face: t > EV.hk_parl + 0.4 && t < EV.hk_bite ? 'shock' : 'grin', armL: 'down', armR: 'phone', prop: 'phone', seed: 39805 });
    ell(450, 1640, 60, 60, { wash: 'rgba(200,230,255,0.12)', washA: 1, line: false });
    push(1190, 1990, 1.3, -0.12); for (let i = 0; i < 4; i++) tangSkewer(-90 + i * 60, 0, 0.6, t, { key: 39810 + i * 29, n: 4, kind: i % 2 ? 'straw' : 'grape', rot: (i - 1.5) * 0.12 }); const st = rect(-150, -60, 300, 80, { wash: '#2a1a24', washA: 1, w: 3, col: '#0a0408', key: 39830 }); shadeG(st.path, -150, 0, 150, 0, '#000000', 0.4); pop();
    for (let i = 0; i < 5; i++) { const r = rng(39840 + i); ell(-120 + r() * 1400, 300 + r() * 300, 50 + r() * 60, 50 + r() * 60, { wash: ['#ff4aa0', '#3ae0e0'][i % 2], washA: 0.07, line: false }); }
  }
  function summonsFly(t) {                                                // ПОВЕСТКА планирует сверху и прилипает к стеклу витрины
    if (t < EV.hk_parl - 0.05) return; const k = landK(t), x = lerp(180, 410, k), y = lerp(560, 1230, k), r = lerp(-1.4, -0.08, k) + Math.sin(t * 9) * 0.12 * (1 - k);
    summons(x, y, 0.62, t, { key: 39850, rot: r, stamp: clamp((t - EV.hk_parl - 0.5) / 0.3), box: k >= 1 ? 'hk_summons' : undefined });
    if (k >= 1) for (const [tx, ty] of [[-70, -100], [70, -100]]) rect(x + tx * 0.62 - 14, y + ty * 0.62 - 6, 28, 12, { wash: '#f0e8a0', washA: 0.8, w: 1, col: '#8a8a5a', rot: 0.3 });   // скотч
  }
  WORLD.hook = (t, u, cat) => {
    lay(18, () => { street(t); haze('#2a1e3a', 0.1); });
    lay(6, () => { shop(t); });
    lay(3, () => { staff(t); motes(18, [-200, 500, 1300, 1400], '#ffd0e8', t, 39860, { sp: 3, sz: 2.4, a: 0.4, wob: 14 }); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#d8c8d0', washA: 1, w: 2, col: '#3a2a34', key: 39865 }); for (let i = 0; i < 12; i++) pencil([[-800 + i * 240, 1500], [-1200 + i * 300, 2200]], { w: 2, col: '#8a7080', a: 0.35, pass2: false });   // плитка
      lightPool(600, 1580, 640, 140, 'rgba(255,220,240,1)', 0.32); counter(t); shards(t); summonsFly(t); cat(); castShadow(760, 1660, 250, 120, 0.4, 0.26); });
    lay(0.7, () => { front(t); moodDark(620, 1000, 600, 1500, '#0e0814', 0.3); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'shopT', light: { side: 1, rim: '#ff9ad0' }, grade: ['#ff8ac8', 0.05],
    act: () => [[0, 'grin'], [EV.hk_out, 'smug'], [EV.hk_parl + 0.3, 'shock'], [EV.hk_why, 'sideeye'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const shock = t > EV.hk_parl + 0.3 && t < EV.hk_why, why = t > EV.hk_why - 0.05 && t < EV.hk_bite - 0.15, bite = t > EV.hk_bite - 0.15;
      return Object.assign(b, { x: 750, y: 1650, s: 1.15, flip: true, look: shock ? [-0.8, 0.2] : why ? [0, 0] : bite ? [-0.2, -0.2] : [-0.3, 0],
        hand: bite ? [70, -350] : shock ? [130, -330] : why ? [180, -300] : [110, -330], handF: why ? [-160, -300] : [-110, -210], prop: t < EV.hk_bite + 0.15 ? 'tangBiteP' : 'tangP', propAng: bite ? -0.5 : shock ? 0.2 : -0.2,
        squint: (t > EV.hk_out && t < EV.hk_out + 0.8) || (bite && t < EV.hk_bite + 0.6), tailUp: why }); },
    afterCat: (t, u, P) => { if (t > EV.hk_bite + 0.1 && t < EV.hk_bite + 1.1) { const q = (t - EV.hk_bite - 0.1); for (let i = 0; i < 10; i++) { const r = rng(39870 + i), an = -2.4 + r() * 1.6;   // искры стекла от укуса
        poly([[0, -6], [5, 0], [0, 6], [-5, 0]].map(([x, y]) => [P.x - 90 * P.s + Math.cos(an) * q * (120 + r() * 160) + x, P.y - 470 * P.s + Math.sin(an) * q * (120 + r() * 160) + q * q * 200 + y]), { wash: '#ffffff', washA: 0.9 * (1 - q), line: false }); } } },
    cam: () => [[0, 620, 1240, 0.46], [EV.hk_out - 0.1, 620, 1240, 0.46], [EV.hk_out + 1.0, 610, 1210, 0.33], [EV.hk_parl + 0.6, 590, 1215, 0.32], [S1.hook, 610, 1195, 0.32]]
  };
})();
