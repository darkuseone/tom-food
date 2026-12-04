/* 032 — костюмы выпуска «Шоколад»: ацтек (хлопковая туника-шиколли с каймой-меандром, нефритовые бусы, налобная повязка с перьями кетцаля `quetzal`;
   aztecA — белая, aztecB — охристая ночная, торговец), швейцарский кондитер 1870-х (белая рубаха, красный жилет с крестиком, берет `swissBeret`), фартук. */
(() => {
  Object.assign(OUTFIT, {
    aztecA: { top: '#f2ead8', topD: '#b8a888', topL: '#ffffff', pants: '#e8dcc0', shirt: '#f2ead8', detail: 'xicolli', hat: 'quetzal', boots: 'soft', apron: 1, bord: '#c8341a', bord2: '#1a9a8a' },
    aztecB: { top: '#c8883a', topD: '#7a4a14', topL: '#e8b060', pants: '#a87a3a', shirt: '#c8883a', detail: 'xicolli', hat: 'quetzal', boots: 'soft', apron: 1, bord: '#2a1a10', bord2: '#e8c040' },
    swissP: { top: '#f4f0e6', topD: '#b8b0a0', topL: '#ffffff', pants: '#3a3a44', shirt: '#f4f0e6', detail: 'gilet', hat: 'swissBeret', boots: 'oxford', apron: 1 },
  });
  COST6.xicolli = (OF, b, t, bp, L) => {                                    // туника-шиколли без рукавов: кайма-меандр по низу и вороту, кисточки, нефритовые бусы
    hatch(bp.path, bp.bb, { gap: 9, a: 0.1, col: OF.topD, ang: 1.3, key: 32101, w: 1.1 }); shadeG(bp.path, -L.side * 104, 0, L.side * 40, 0, OF.topD, 0.45);
    const c1 = OF.bord || '#c8341a', c2 = OF.bord2 || '#1a9a8a';
    rect(-100, -70 + b, 200, 26, { wash: c1, washA: 1, w: 1.6, col: TM.line });
    for (let i = 0; i < 9; i++) { const x = -92 + i * 22; pencil([[x, -48 + b], [x, -64 + b], [x + 12, -64 + b], [x + 12, -54 + b], [x + 6, -54 + b]], { w: 2.4, col: c2, pass2: false }); }
    for (let i = 0; i < 10; i++) pencil([[-90 + i * 20, -44 + b], [-92 + i * 20, -30 + b]], { w: 2, col: c1, pass2: false });
    pencil(spline([[-40, -262 + b], [0, -236 + b], [40, -262 + b]], false, 6), { w: 8, col: c1, pass2: false });
    for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.225; ell(Math.sin(a) * 46, -232 + Math.cos(a) * 22 + b, 7, 7, { wash: i % 3 ? '#2aa88a' : '#e8c040', washA: 1, w: 1, col: '#0a3a2a' }); }
  };
  COST6.gilet = (OF, b, t, bp, L) => {                                      // красный жилет поверх белой рубахи, часы на цепочке, значок-крестик, засученные рукава
    const g = poly([[-80, -250 + b], [-20, -250 + b], [0, -180 + b], [20, -250 + b], [80, -250 + b], [88, -60 + b], [-88, -60 + b]], { wash: '#c8241a', washA: 1, w: 2, col: '#4a0a06', key: 32111 });
    shadeG(g.path, -L.side * 88, 0, L.side * 30, 0, '#4a0a06', 0.5); hatch(g.path, bbOf([[-88, -250 + b], [88, -60 + b]]), { gap: 7, a: 0.15, col: '#4a0a06', ang: 1.1, key: 32112, w: 1.1 });
    for (let i = 0; i < 4; i++) ell(10, -170 + i * 28 + b, 4, 4, { wash: '#e8c860', washA: 1, w: 1, col: '#6a4a08' });
    pencil(spline([[12, -120 + b], [40, -104 + b], [64, -118 + b]], false, 6), { w: 2, col: '#e8c860', pass2: false });
    rect(-62, -216 + b, 22, 22, { wash: '#c8241a', washA: 1, w: 1.4, col: '#ffffff' }); rect(-55, -212 + b, 8, 14, { wash: '#ffffff', washA: 1, line: false }); rect(-58, -209 + b, 14, 8, { wash: '#ffffff', washA: 1, line: false });
  };
  HAT6.quetzal = (t, o, fx, L) => {                                         // налобная повязка ацтека: красно-бирюзовая лента, нефритовый диск, 5 перьев кетцаля качаются
    push(fx * 0.3, -60, 0.86); const sw = Math.sin(t * 2.2) * 0.06;
    for (let i = 0; i < 5; i++) { const a = -0.5 + i * 0.25 + sw, len = 150 - Math.abs(i - 2) * 20;
      push(-40 + i * 20, -10, 1, a); const f = blob([[0, 0], [-14, -len * 0.4], [-6, -len], [6, -len * 0.96], [14, -len * 0.4]], { wash: i % 2 ? '#1a9a5a' : '#2ac08a', washA: 1, w: 1.6, col: '#0a3a1a', key: 32121 + i });
      shadeG(f.path, -10, 0, 10, 0, '#0a4a2a', 0.4); pencil([[0, 0], [0, -len * 0.9]], { w: 1.4, col: '#e8f0a0', a: 0.7, pass2: false }); ell(0, -len * 0.8, 6, 9, { wash: '#2a4ac8', washA: 1, line: false }); pop(); }
    rect(-100, -18, 200, 30, { wash: '#c8341a', washA: 1, w: 2.2, col: TM.line }); for (let i = 0; i < 8; i++) rect(-92 + i * 24, -10, 12, 14, { wash: '#1a9a8a', washA: 1, line: false });
    ell(0, -4, 22, 22, { wash: '#2aa88a', washA: 1, w: 2, col: '#0a3a2a' }); ell(-6, -10, 6, 5, { wash: '#a8f0d8', washA: 0.8, line: false }); pop();
  };
  HAT6.swissBeret = (t, o, fx, L) => {                                      // тёмно-синий берет кондитера набок, хвостик
    push(fx * 0.3 + 10, -84, 0.84, -0.12); const c = blob([[-110, 0], [-100, -40], [-40, -70], [60, -66], [112, -30], [104, 4]], { wash: '#1a2a4a', washA: 1, w: 2.4, col: TM.line, key: 32131 });
    shadeG(c.path, -100, 0, 60, 0, '#0a1020', 0.5); pencil([[0, -68], [4, -88]], { w: 5, col: '#1a2a4a', pass2: false }); pencil([[-104, -2], [104, 2]], { w: 3, col: '#2a3a5a', pass2: false }); pop();
  };
})();
if (OUTFIT.hoodie) OUTFIT.hoodC = Object.assign({}, OUTFIT.hoodie, { apron: 1, hat: null, top: '#6a3a24', topD: '#3a1a0c', topL: '#9a6a48' });   // 032 today: худи цвета какао без кепки (кепка NY у повёрнутого Тома читалась зеркально «УИ»)
