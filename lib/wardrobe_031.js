/* 031 — костюмы выпуска «Хот-дог»: студент Йеля 1890-х (тёмно-синий вязаный свитер с белой буквой «Y», канотье `boaterT`), фартук. */
(() => {
  Object.assign(OUTFIT, {
    yaleA: { top: '#1a2e5e', topD: '#0a1430', topL: '#3a5a9a', pants: '#e8e0cc', shirt: '#f4f0e4', detail: 'yale', hat: 'boaterT', boots: 'oxford', apron: 1 },
  });
  COST6.yale = (OF, b, t, bp, L) => {                                     // вязаный свитер: резинка у горла, косы, белая «Y» на груди
    ctx.save(); ctx.clip(bp.path); for (let i = -6; i < 7; i++) pencil([[i * 18, -270 + b], [i * 18 + 2, -80 + b]], { w: 2, col: '#0a1430', a: 0.35, pass2: false }); ctx.restore();
    pencil([[-40, -262 + b], [0, -246 + b], [40, -262 + b]], { w: 10, col: '#f4f0e4', pass2: false });
    pencil([[-30, -230 + b], [0, -190 + b], [30, -230 + b]], { w: 14, col: '#f4f0e4', pass2: false }); pencil([[0, -190 + b], [0, -140 + b]], { w: 14, col: '#f4f0e4', pass2: false });
  };
})();
