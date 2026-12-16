/* 040 — костюмы выпуска «Творог»: physT — физик (белый халат labcoat, хук); neoT — неолитический сыродел (шкура furA + кожаный фартук; неолит, лактоза);
   mktT — средневековый торговец (котта medcook, рынок XIV в.); mailT — почтальон США 1918 (postman, плакат); kidC — Том-малыш в чане коттедж-чиза (diner);
   blogT — блогер (мятное худи, сегодня); irT — ирландец на берегу (pubA, чайки); spaceT — космонавт (astroA, атом + кнопка).
   Трофей №40 на фартуке — белая горка творога с голубой каплей сыворотки. */
(() => {
  if (OUTFIT.labcoat) OUTFIT.physT = Object.assign({}, OUTFIT.labcoat, { apron: 1 });
  if (OUTFIT.furA) OUTFIT.neoT = Object.assign({}, OUTFIT.furA, { apron: 1 });
  if (OUTFIT.medcook) OUTFIT.mktT = Object.assign({}, OUTFIT.medcook, { apron: 1 });
  if (OUTFIT.postman) OUTFIT.mailT = Object.assign({}, OUTFIT.postman, { apron: 1 });
  if (OUTFIT.diner) OUTFIT.kidC = Object.assign({}, OUTFIT.diner, { apron: 1 });
  if (OUTFIT.hoodie) OUTFIT.blogT = Object.assign({}, OUTFIT.hoodie, { top: '#7ac8b0', topD: '#2a6a5a', topL: '#a8e4d0', pants: '#2a2a3a', hat: null, apron: 1 });
  if (OUTFIT.pubA) OUTFIT.irT = Object.assign({}, OUTFIT.pubA, { apron: 1 });
  if (OUTFIT.astroA) OUTFIT.spaceT = Object.assign({}, OUTFIT.astroA, { apron: 1 });
  const _c40 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) {                             // трофей №40: горка творога + капля сыворотки
    _c40(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; const b = bob;
    blob([[-46, -24 + b], [-40, -40 + b], [-30, -46 + b], [-20, -42 + b], [-14, -26 + b]], { wash: '#fbf6ea', washA: 1, w: 1.2, col: '#9a8a6a' });
    for (let i = 0; i < 4; i++) ell(-38 + i * 6, -34 + b + (i % 2) * 5, 2.4, 2.4, { wash: '#e0d4b8', washA: 1, line: false });
    blob([[-10, -36 + b], [-6, -44 + b], [-2, -36 + b], [-6, -31 + b]], { wash: '#9fd0dc', washA: 0.95, w: 1, col: '#4a8a9a' });
  };
})();
