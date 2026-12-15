/* 038 — `hook`: «Шампанское придумал монах Периньон? Я копнул: он пузыри всю жизнь выводил! / Откусим историю!»
   ВАУ-кадр: макро сбоку в бокал — золото, колонны пузырей от точек на стекле, ободок пены; на «Периньон?» снизу в кадр летит пробка с мюзле, брызги.
   Отъезд: меловой погреб-крайер (своды, ниши с бутылками, световой колодец сверху, свечи), бар-стойка со льдом и бутылкой в ведёрке.
   Слева мраморный бюст монаха на постаменте, табличка «ИЗОБРЁЛ ШАМПАНСКОЕ». Том-сомелье: нюхает бокал → на «копнул» копает лопаткой гору пробок (пробки летят)
   → на «выводил!» тычет в бюст, на табличку падает штамп «МИФ?»; «Откусим» — отпивает, золотые пузыри вверх. Главный свет — колодец сверху + свечи. */
(() => {
  EV.hk_pop = wtw('h1', 'Периньон?');
  EV.hk_out = wtw('h1', 'Я');
  EV.hk_dig = wtw('h1', 'копнул:');
  EV.hk_bub = wtw('h1', 'пузыри');
  EV.hk_myth = wtw('h1', 'выводил!');
  EV.hk_bite = EV.h2;
  SHAKES.push([EV.hk_pop + 0.05, 0.12, 6], [EV.hk_myth + 0.12, 0.14, 6]);
  KEYW.push('Периньон?', 'выводил!');
  const digK = t => t > EV.hk_dig - 0.1 && t < EV.hk_myth - 0.15 ? Math.max(0, Math.sin((t - EV.hk_dig) * 9)) : 0;

  function macro(t) {                                                     // ВАУ: макро сбоку в бокал — колонны пузырей, ободок, пробка влетает в кадр
    const fo = sm(clamp((t - EV.hk_out + 0.15) / 0.45)); if (fo >= 1) return; const a = 1 - fo, sc = 1 + 0.35 * fo;
    scr(() => { ctx.globalAlpha = a; ctx.save(); ctx.translate(540, 980); ctx.scale(sc, sc); ctx.translate(-540, -980);
      const g0 = ctx.createLinearGradient(0, 0, 1080, 0); g0.addColorStop(0, '#1a1008'); g0.addColorStop(0.5, '#3a2814'); g0.addColorStop(1, '#120a04'); ctx.fillStyle = g0; ctx.fillRect(-200, -200, 1500, 2400);   // тёмный бар за стеклом
      for (let i = 0; i < 9; i++) { const r = rng(38195 + i); ell(r() * 1080, 200 + r() * 1500, 30 + r() * 50, 30 + r() * 50, { wash: i % 2 ? '#ffcf80' : '#fff0c0', washA: 0.12, line: false }); }   // боке огней бара
      const bowl = new Path2D(); bowl.moveTo(70, -120); bowl.bezierCurveTo(60, 900, 140, 1560, 540, 1960); bowl.bezierCurveTo(940, 1560, 1020, 900, 1010, -120); bowl.closePath();
      ctx.save(); ctx.clip(bowl); const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#d8b04a'); g.addColorStop(0.25, '#e8be4e'); g.addColorStop(0.6, '#f2cf62'); g.addColorStop(1, '#a8782a'); ctx.fillStyle = g; ctx.fillRect(-200, 430, 1500, 2400);
      ctx.fillStyle = 'rgba(255,250,235,0.18)'; ctx.fillRect(-200, -200, 1500, 630);
      const lq = rect(-100, 420, 1300, 1700, { wash: '#f0c858', washA: 0.35, line: false }); shadeG(lq.path, -100, 0, 1200, 0, '#8a5a14', 0.45); hatch(lq.path, lq.bb, { gap: 14, a: 0.06, col: '#8a5a14', ang: 1.57, key: 38201, w: 2 });
      for (let c = 0; c < 7; c++) { const cx = 120 + c * 140 + Math.sin(c * 2.3) * 30, sp = 260 + c * 30; ell(cx, 1880, 8, 4, { wash: '#fff6d0', washA: 0.9, line: false });   // точки зарождения пузырей
        for (let i = 0; i < 16; i++) { const yy = 1880 - ((t * sp + i * 96 + c * 40) % 1460), rr = 5 + (1880 - yy) / 1460 * 22, wob = Math.sin(t * 7 + i + c) * 6;
          ell(cx + wob, yy, rr, rr, { wash: '#fffbe8', washA: 0.25, w: 2, col: '#fff8d8', a: 0.85 }); ell(cx + wob - rr * 0.35, yy - rr * 0.35, rr * 0.28, rr * 0.28, { wash: '#ffffff', washA: 0.95, line: false }); } }
      for (let i = 0; i < 40; i++) { const r = rng(38210 + i); ell(r() * 1080, 430 + Math.sin(t * 2 + i) * 6, 6 + r() * 16, 5 + r() * 9, { wash: '#fffbe8', washA: 0.9, w: 1.4, col: '#e8d8a0', a: 0.8 }); }   // ободок пены
      pencil(spline([[-60, 430], [300, 418], [700, 440], [1140, 424]], false, 10), { w: 6, col: '#ffffff', a: 0.7, pass2: false });
      
      ctx.restore(); pencil(spline([[70, -120], [66, 700], [120, 1400], [540, 1960]], false, 16), { w: 14, col: '#fffbe8', a: 0.55, pass2: false }); pencil(spline([[1010, -120], [1014, 700], [960, 1400], [540, 1960]], false, 16), { w: 8, col: '#fffbe8', a: 0.4, pass2: false });   // стенки бокала
      pencil(spline([[150, -100], [140, 800], [210, 1350]], false, 10), { w: 30, col: '#ffffff', a: 0.16, pass2: false }); pencil(spline([[900, 0], [910, 700], [870, 1200]], false, 10), { w: 10, col: '#ffffff', a: 0.2, pass2: false });   // блики на стекле
      glow(300, 300, 380, 'rgba(255,250,220,1)', 0.25);
      if (t > EV.hk_pop - 0.25) { const q = clamp((t - EV.hk_pop + 0.25) / 0.7), cy = lerp(2100, -400, q * q), rot = q * 2.4;   // пробка летит вверх, брызги
        for (let i = 0; i < 24; i++) { const r = rng(38230 + i), an = -1.57 + (r() - 0.5) * 1.4, d = q * (300 + r() * 700); ell(540 + Math.cos(an) * d * 0.7, 1400 + Math.sin(an) * d, 6 + r() * 10, 6 + r() * 10, { wash: '#fffbe0', washA: 0.85 * (1 - q), line: false }); }
        corkTop(540, cy, 3.2, rot, { key: 38240 }); }
      ctx.restore(); });
  }
  function vault(t) {                                                     // дальний план: меловые своды крайера, ниши с бутылками, световой колодец
    const bg = rect(-700, 200, 2600, 1400, { wash: '#3a3026', washA: 1, line: false, key: 38250 }); shadeG(bg.path, 0, 200, 0, 1500, '#120c08', 0.6);
    for (let i = 0; i < 4; i++) { const ax = -400 + i * 560, ar = blob(spline([[ax - 250, 1500], [ax - 250, 700], [ax, 420], [ax + 250, 700], [ax + 250, 1500]], false, 14), { wash: '#b8a682', washA: 1, w: 3, col: '#3a2e1e', key: 38251 + i });
      shadeG(ar.path, ax - 250, 0, ax + 250, 0, '#4a3a24', 0.6); shadeG(ar.path, 0, 420, 0, 1500, '#2a1e10', 0.35); for (let k = 0; k < 6; k++) pencil(spline([[ax - 246, 820 + k * 110], [ax, 812 + k * 110 + (k % 2) * 8], [ax + 246, 822 + k * 110]], false, 6), { w: 2, col: '#6a5a3a', a: 0.45, pass2: false });   // пласты мела
      hatch(ar.path, ar.bb, { gap: 9, a: 0.22, col: '#6a5a3a', ang: 0.6 + i * 0.2, key: 38255 + i, w: 1.2 });
      for (let k = 0; k < 7; k++) { const r = rng(38260 + i * 10 + k); pencil([[ax - 200 + r() * 400, 760 + r() * 600], [ax - 190 + r() * 400, 780 + r() * 600]], { w: 2, col: '#7a6a4a', a: 0.5, pass2: false }); }   // следы кирки на мелу
      const ni = blob(spline([[ax - 190, 1420], [ax - 190, 860], [ax, 700], [ax + 190, 860], [ax + 190, 1420]], false, 10), { wash: '#1e160e', washA: 1, w: 2.4, col: '#3a2a18', key: 38265 + i });
      for (let r2 = 0; r2 < 7; r2++) for (let c = 0; c < 7; c++) { const bx = ax - 162 + c * 54, by = 1390 - r2 * 86; if (by < 820 + Math.abs(c - 3) * 34) continue; ell(bx, by, 22, 22, { wash: '#0e2214', washA: 1, w: 1.6, col: '#000000' }); ell(bx - 6, by - 6, 7, 7, { wash: CHM.bottleL, washA: 0.7, line: false }); } }
    shaft(560, 200, 380, 1500, 0.4, 'rgba(255,240,200,1)', 0.22); ell(560, 300, 160, 40, { wash: '#fff4d8', washA: 0.9, w: 3, col: '#8a7a5a' }); glow(560, 300, 260, 'rgba(255,244,210,1)', 0.35);
    for (const [cx, cy] of [[-120, 960], [1240, 960]]) { rect(cx - 6, cy, 12, 60, { wash: '#2a2018', washA: 1, w: 1.4 }); ell(cx, cy - 6, 8, 16, { wash: '#ffd27a', washA: 1, line: false }); glow(cx, cy - 10, 130, 'rgba(255,200,120,1)', 0.4); }   // свечи-бра
  }
  function bar(t) {                                                       // средний план: стойка, ведёрко со льдом и бутылкой, бокалы, бюст монаха на постаменте
    const st = rect(-600, 1280, 1180, 220, { wash: '#4a2e1a', washA: 1, w: 3, col: '#140a04', key: 38280 }); shadeG(st.path, 0, 1280, 0, 1500, '#140a04', 0.5); hatch(st.path, st.bb, { gap: 16, a: 0.15, col: '#1e1008', ang: 0.04, key: 38281, w: 1.6 });
    rect(-620, 1262, 1220, 26, { wash: '#7a5a3a', washA: 1, w: 2.4, col: '#1e1008' }); pencil([[-600, 1268], [580, 1268]], { w: 3, col: '#c8a070', a: 0.5, pass2: false });
    push(450, 1262, 1); const bk = blob([[-80, 0], [-96, -150], [96, -150], [80, 0]], { wash: '#c8c8d0', washA: 1, w: 2.6, col: '#3a3a42', key: 38283 }); shadeG(bk.path, -96, 0, 96, 0, '#4a4a52', 0.5); ell(0, -150, 96, 16, { wash: '#e8f4f8', washA: 1, w: 2, col: '#5a5a62' });
    for (let i = 0; i < 7; i++) { const r = rng(38284 + i); poly([[-70 + i * 22, -150], [-60 + i * 22, -176 - r() * 14], [-46 + i * 22, -152]], { wash: '#f4fcff', washA: 0.9, w: 1, col: '#9ab0c0' }); }
    champBottle(-10, -40, 0.5, t, { key: 38286, rot: 0.32, cork: t < EV.hk_pop }); if (t > EV.hk_pop) { const q = clamp((t - EV.hk_pop) / 1.6); for (let i = 0; i < 12; i++) { const r = rng(38287 + i); ell(-94 + Math.sin(i) * 18 - q * 30 * r(), -330 - q * (80 + r() * 140) + q * q * 160, 6 + r() * 8, 6 + r() * 8, { wash: '#fffbe0', washA: 0.85 * (1 - q), line: false }); } }
    pop(); flute(590, 1130, 0.4, t, { key: 38290 }); flute(660, 1140, 0.38, t, { key: 38291, fill: 0.5 });
    push(270, 1262, 0.8); const pd = rect(-110, -330, 220, 330, { wash: '#d8d0c4', washA: 1, w: 2.6, col: '#4a4238', key: 38293 }); shadeG(pd.path, -110, 0, 110, 0, '#6a6258', 0.5); hatch(pd.path, pd.bb, { gap: 9, a: 0.12, col: '#5a5248', ang: 1.2, key: 38294, w: 1 });
    rect(-130, -350, 260, 24, { wash: '#e8e2d6', washA: 1, w: 2, col: '#4a4238' });
    const bu = blob([[-110, -350], [-100, -420], [-60, -450], [-40, -520], [-60, -600], [-30, -660], [30, -660], [60, -600], [40, -520], [60, -450], [100, -420], [110, -350]], { wash: '#ece8e0', washA: 1, w: 2.6, col: '#4a4640', key: 38295 });
    shadeG(bu.path, -110, 0, 110, 0, '#8a8478', 0.55); hatch(bu.path, bu.bb, { gap: 8, a: 0.1, col: '#6a6458', ang: 0.9, key: 38296, w: 1 });
    blob([[-58, -600], [-64, -690], [0, -726], [64, -690], [58, -600], [34, -640], [-34, -640]], { wash: '#d8d2c6', washA: 1, w: 2.2, col: '#4a4640' });   // капюшон
    pencil([[-24, -590], [-10, -586]], { w: 2.2, col: '#5a564c', pass2: false }); pencil([[10, -586], [24, -590]], { w: 2.2, col: '#5a564c', pass2: false }); pencil(spline([[-14, -556], [0, -550], [14, -556]], false, 4), { w: 2, col: '#5a564c', pass2: false });
    flute(80, -470, 0.32, t, { key: 38297, flat: 0, fill: 0.6 }); pencil([[60, -440], [40, -400]], { w: 14, col: '#ece8e0', pass2: false });   // мраморная рука с бокалом
    const pl = rect(-100, -260, 200, 110, { wash: '#a8822a', washA: 1, w: 2.4, col: '#4a3408', key: 38298 }); shadeG(pl.path, -100, 0, 100, 0, '#5a3a08', 0.4); rect(-90, -250, 180, 90, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: '#e8c860' });
    txt('ДОМ ПЕРИНЬОН', 0, -224, fitSize('ДОМ ПЕРИНЬОН', 22, 'Osw', 170), { font: 'Osw', col: '#fff0c0', align: 'center' }); txt('изобрёл', 0, -196, 20, { font: 'Hand', col: '#fff0c0', align: 'center' }); txt('шампанское', 0, -170, fitSize('шампанское', 24, 'Hand', 170), { font: 'Hand', col: '#fff0c0', align: 'center' });
    if (t > EV.hk_out + 0.3) hudBox('табличка бюста', -100, -260, 100, -150);   // во время макро бюст закрыт бокалом
    if (t > EV.hk_myth) { push(0, -205, 1, -0.16); sealStamp(0, 0, 0.5, popK(t, EV.hk_myth, 0.3), 'МИФ?'); pop(); }
    pop();
  }
  function corks(t) {                                                     // гора пробок у стойки — Том копает, пробки летят
    push(470, 1560, 1); ell(0, 30, 230, 34, { wash: '#000000', washA: 0.3, line: false });
    for (let i = 0; i < 46; i++) { const r = rng(38300 + i), px = (r() - 0.5) * 400 * (1 - i / 60), py = 10 - r() * 140 * (1 - Math.abs(px) / 230), rot = r() * 6.28;
      push(px, py, 0.34, rot); const c = blob([[-26, 0], [-24, -40], [-36, -56], [-34, -84], [0, -96], [34, -84], [36, -56], [24, -40], [26, 0]], { wash: i % 3 ? CHM.cork : '#c0904e', washA: 1, w: 2.4, col: CHM.corkD, key: 38310 + i }); shadeG(c.path, -36, 0, 36, 0, CHM.corkD, 0.35); if (i % 4 === 0) ell(0, -92, 20, 6, { wash: '#d8d8de', washA: 1, w: 1.6, col: '#5a5a62' }); pop(); }
    if (t > EV.hk_dig - 0.1 && t < EV.hk_myth + 0.4) for (let i = 0; i < 10; i++) { const r = rng(38360 + i), ph = ((t - EV.hk_dig) * 1.6 + r()) % 1, x0 = 160 + r() * 40, vx = -120 - r() * 220;
      push(x0 + vx * ph, -60 - 380 * ph + 520 * ph * ph, 0.3, ph * 8 + i); blob([[-26, 0], [-24, -40], [-36, -56], [-34, -84], [0, -96], [34, -84], [36, -56], [24, -40], [26, 0]], { wash: CHM.cork, washA: 1, w: 2.4, col: CHM.corkD }); pop(); }
    pop();
  }
  function front(t) {                                                     // передний план: край бочки и ящик с соломой, тёмные силуэты бутылок
    const br = blob(spline([[-200, 2000], [-160, 1660], [-40, 1560], [120, 1580], [200, 1700], [220, 2000]], false, 10), { wash: '#3a2412', washA: 1, w: 3, col: '#0e0604', key: 38380 }); shadeG(br.path, -200, 0, 220, 0, '#0e0604', 0.55); hatch(br.path, br.bb, { gap: 26, a: 0.25, col: '#1a0e06', ang: 0.1, key: 38381, w: 2.4 });
    for (const y of [1640, 1780]) pencil(spline([[-190, y + 40], [0, y - 10], [200, y + 30]], false, 6), { w: 12, col: '#5a5a62', pass2: false });
    for (let i = 0; i < 3; i++) champBottle(1190 + i * 70, 2000, 0.9, t, { key: 38384 + i, label: false, rot: -0.05 + i * 0.04 });
  }
  WORLD.hook = (t, u, cat) => {
    lay(16, () => { vault(t); motes(26, [0, 300, 1100, 1400], '#fff4d8', t, 38390, { sp: 5, sz: 3, a: 0.45, wob: 18 }); });
    lay(3, () => { bar(t); haze('#2a1e14', 0.08); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#8a7a62', washA: 1, w: 2, col: '#2a2014', key: 38395 }); hatch(fl.path, fl.bb, { gap: 30, a: 0.15, col: '#4a3e2a', ang: 0.02, key: 38396, w: 2 });
      lightPool(600, 1560, 640, 140, 'rgba(255,236,190,1)', 0.36); corks(t); cat(); castShadow(800, 1660, 250, 120, 0.4, 0.26); });
    lay(0.7, () => { front(t); moodDark(620, 1000, 580, 1500, '#0c0806', 0.32); });
    macro(t);
  };
  DIR.hook = {
    outfit: 'sommA', light: { side: -1, rim: '#ffe6b0' }, grade: ['#ffd890', 0.05],
    act: () => [[0, 'suspicious'], [EV.hk_pop, 'shock'], [EV.hk_dig, 'smug'], [EV.hk_bub, 'sideeye'], [EV.hk_myth, 'proud'], [EV.hk_bite, 'grin']],
    pose: (t, u, b) => { const dig = t > EV.hk_dig - 0.15 && t < EV.hk_myth - 0.1, pt = t > EV.hk_myth - 0.1 && t < EV.hk_bite - 0.1, sip = t > EV.hk_bite - 0.1, dk = digK(t);
      return Object.assign(b, { x: 790, y: 1650, s: 1.15, flip: true, look: dig ? [-0.6, 0.6] : pt ? [-0.8, -0.2] : sip ? [-0.2, -0.3] : [-0.4, -0.2],
        hand: dig ? [150, -215 + dk * 26] : pt ? [172, -290] : sip ? [70, -330] : [140, -300], handF: [-120, -205], prop: dig ? 'shovelP' : pt ? undefined : 'fluteP', propAng: dig ? 0.5 - dk * 0.35 : 0,
        squint: sip && t < EV.hk_bite + 0.8, tailUp: t > EV.hk_myth }); },
    afterCat: (t, u, P) => { if (t > EV.hk_bite && t < EV.hk_bite + 1.4) { const q = t - EV.hk_bite; for (let i = 0; i < 14; i++) { const r = rng(38398 + i);   // пузыри от глотка
        ell(P.x - (40 + r() * 90) * P.s, P.y - (340 + q * (220 + r() * 200)) * P.s, 4 + r() * 6, 4 + r() * 6, { wash: '#fff6c8', washA: 0.8 * (1 - q / 1.4), w: 1, col: '#e8c860', a: 0.8 }); } } },
    cam: () => [[0, 640, 1250, 0.5], [EV.hk_out - 0.2, 640, 1250, 0.5], [EV.hk_out + 0.9, 600, 1210, 0.33], [EV.hk_myth, 590, 1190, 0.31], [S1.hook, 640, 1170, 0.32]]
  };
})();
