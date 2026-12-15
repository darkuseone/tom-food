/* 037 — костюмы выпуска «Матча»: hoodMt — графитовое худи «тушь» (хук, сегодня; контраст к зелёному); tangA — танский чиновник VIII в. (красный халат с круглым воротом,
   пояс с бляхами + чёрная шапка `futou` с мягкими хвостами); songA — сунский мастер чая (сине-бирюзовый халат + `futou`); zenA — дзен-монах (чёрная ряса,
   охристая кэса-лоскутная через плечо, без шапки); mingA — минский чиновник (тёмно-красный халат с нашивкой-журавлём + чёрная шапка `wusha` с крыльями).
   Остальное — готовое: kimA (чайный домик), yunA (сборщик в Удзи, конусная шляпа), safariA (Том-малыш в листе). Трофей №37 на фартуке — зелёный мазок матчи. */
(() => {
  if (OUTFIT.hoodie) OUTFIT.hoodMt = Object.assign({}, OUTFIT.hoodie, { apron: 1, hat: null, top: '#33383a', topD: '#15181a', topL: '#5e6668', pants: '#22262a' });
  if (OUTFIT.robeS) {
    OUTFIT.tangA = Object.assign({}, OUTFIT.robeS, { top: '#b8322a', topD: '#5a120c', topL: '#e0624a', pants: '#3a2420', shirt: '#b8322a', detail: 'tangRobe', hat: 'futou', long: 1, apron: 1 });
    OUTFIT.songA = Object.assign({}, OUTFIT.tangA, { top: '#2a6a78', topD: '#0e3038', topL: '#5a9aa8', pants: '#24343a', shirt: '#2a6a78' });
    OUTFIT.mingA = Object.assign({}, OUTFIT.tangA, { top: '#8a1e2a', topD: '#3a060c', topL: '#b8485a', pants: '#2a1a1e', shirt: '#8a1e2a', detail: 'mingRobe', hat: 'wusha' });
  }
  if (OUTFIT.kimA) OUTFIT.rikA = Object.assign({}, OUTFIT.kimA, { top: '#34302c', topD: '#141210', topL: '#5e5850', pants: '#24201e', shirt: '#34302c' });   // чайный мастер-ваби: угольное кимоно
  if (OUTFIT.monkG) OUTFIT.zenA = Object.assign({}, OUTFIT.monkG, { detail: 'zenKesa', hat: null, apron: 1 });

  COST6.tangRobe = (OF, b, t, bp, L) => {                                  // халат с круглым воротом: ворот-обод, разрез сбоку, пояс с золотыми бляхами
    skirt6(OF, b, L, -118, -10, 96, 116, 37701, OF.top);
    shadeG(bp.path, -L.side * 104, 0, L.side * 40, 0, OF.topD, 0.45); hatch(bp.path, bp.bb, { gap: 8, a: 0.08, col: OF.topD, ang: 1.1, key: 37702, w: 1.2 });
    pencil(spline([[-44, -258 + b], [-30, -232 + b], [0, -224 + b], [30, -232 + b], [44, -258 + b]], false, 6), { w: 7, col: OF.topD, pass2: false });
    pencil(spline([[30, -232 + b], [52, -200 + b], [58, -150 + b]], false, 5), { w: 2.4, col: OF.topD, a: 0.7, pass2: false });
    rect(-92, -114 + b, 184, 16, { wash: '#1a1010', washA: 1, w: 1.6, col: TM.line }); for (let i = 0; i < 5; i++) rect(-76 + i * 36, -112 + b, 14, 12, { wash: '#e0b850', washA: 1, w: 1, col: '#6a4a08' });
  };
  COST6.mingRobe = (OF, b, t, bp, L) => {                                  // минский халат: нашивка-квадрат с журавлём на груди, пояс
    COST6.tangRobe(OF, b, t, bp, L);
    rect(-46, -214 + b, 92, 84, { wash: '#2a3a6a', washA: 1, w: 2, col: '#e0b850' }); ell(0, -170 + b, 20, 12, { wash: '#f4f0e8', washA: 1, w: 1.2, col: TM.line });
    pencil(spline([[0, -176 + b], [8, -196 + b], [14, -200 + b]], false, 4), { w: 3, col: '#f4f0e8', pass2: false }); ell(15, -200 + b, 4, 4, { wash: '#d9282b', washA: 1, line: false });
    for (const sd of [-1, 1]) pencil([[sd * 6, -164 + b], [sd * 24, -146 + b]], { w: 2.4, col: '#f4f0e8', pass2: false }); pencil(spline([[-40, -140 + b], [-10, -150 + b], [20, -138 + b], [40, -146 + b]], false, 6), { w: 2, col: '#5ab0c8', a: 0.8, pass2: false });
  };
  COST6.zenKesa = (OF, b, t, bp, L) => {                                   // чёрная ряса + охристая кэса из лоскутов через левое плечо, белый ворот
    COST6.cassock(OF, b, t, bp, L);
    pencil([[-30, -262 + b], [0, -240 + b], [30, -262 + b]], { w: 8, col: '#f4f0e4', pass2: false });
    ctx.save(); ctx.clip(bp.path); const k = poly([[-90, -250 + b], [-50, -262 + b], [100, -60 + b], [100, 10 + b], [40, 10 + b]], { wash: '#b8782a', washA: 1, w: 2, col: TM.line, key: 37720 });
    shadeG(k.path, -60, -250 + b, 80, 0, '#5a3408', 0.45); for (let i = 1; i < 6; i++) pencil([[-70 + i * 26, -250 + b + i * 40], [-20 + i * 26, -260 + b + i * 52]], { w: 1.6, col: '#6a4010', a: 0.7, pass2: false });
    for (let i = 0; i < 4; i++) pencil([[-60 + i * 40, -240 + b + i * 56], [40 + i * 18, -150 + b + i * 40]], { w: 1.4, col: '#6a4010', a: 0.5, pass2: false }); ctx.restore();
    ell(-56, -236 + b, 10, 10, { wash: '#e0d0a0', washA: 1, w: 1.6, col: '#5a3408' });
  };
  HAT6.futou = (t, o, fx, L) => {                                          // футоу: чёрная шапка-купол с узлом, два мягких хвоста назад
    push(fx * 0.3, -84, 0.84); const sw = Math.sin(t * 2.4) * 6;
    for (const sd of [-1, 1]) pencil(spline([[sd * 40, -40], [sd * 86 - fx * 0.3, -10 + sw], [sd * 100 - fx * 0.4, 50 + sw]], false, 6), { w: 10, col: '#16141a', pass2: false });
    const c = blob([[-88, 2], [-84, -50], [-44, -78], [44, -78], [84, -50], [88, 2]], { wash: '#1c1a22', washA: 1, w: 2.4, col: TM.line, key: 37730 }); shadeG(c.path, -L.side * 88, 0, L.side * 30, 0, '#000000', 0.5);
    blob([[-34, -76], [-30, -120], [0, -132], [30, -120], [34, -76]], { wash: '#24222a', washA: 1, w: 2.2, col: TM.line, key: 37731 }); pencil([[-88, -6], [88, -6]], { w: 5, col: '#3a3842', pass2: false }); pop();
  };
  HAT6.wusha = (t, o, fx, L) => {                                          // учаомао: чёрная шапка с горбом сзади и двумя овальными «крыльями» на прутьях
    push(fx * 0.3, -84, 0.84);
    for (const sd of [-1, 1]) { pencil([[sd * 70, -40], [sd * 150, -50]], { w: 4, col: '#16141a', pass2: false }); const w = ell(sd * 168, -52, 34, 14, { wash: '#1c1a22', washA: 0.92, w: 2, col: TM.line, key: 37740 + sd }); hatch(w.path, w.bb, { gap: 5, a: 0.3, col: '#4a4652', ang: 0.6, key: 37742 + sd, w: 1 }); }
    blob([[-40, -40], [-36, -110], [0, -124], [36, -110], [40, -40]], { wash: '#24222a', washA: 1, w: 2.2, col: TM.line, key: 37744 });
    const c = blob([[-88, 2], [-86, -48], [-50, -66], [50, -66], [86, -48], [88, 2]], { wash: '#1c1a22', washA: 1, w: 2.4, col: TM.line, key: 37745 }); shadeG(c.path, -L.side * 88, 0, L.side * 30, 0, '#000000', 0.5); pop();
  };
  const _c37 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) {                             // трофей №37: зелёный мазок матчи на фартуке
    _c37(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; const b = bob;
    pencil(spline([[-34, -60 + b], [-18, -66 + b], [-4, -58 + b], [8, -64 + b]], false, 6), { w: 7, col: '#5a9a2a', a: 0.85, pass2: false }); ell(12, -56 + b, 4, 4, { wash: '#5a9a2a', washA: 0.8, line: false });
  };
})();
