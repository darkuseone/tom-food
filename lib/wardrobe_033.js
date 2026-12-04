/* 033 — костюмы выпуска «Попкорн»: hoodP — красное худи «кинозал» без кепки (кепка с буквами у повёрнутого Тома читается зеркально), фартук.
   Остальное — готовое: caveman (Перу), miner (Том-малыш в зерне, фонарь), victorian (1885), architect (1920-е, котелок), director (1930-е, кепка),
   waitB (буфет кинотеатра), soviet (инженер 1945). */
(() => {
  if (OUTFIT.hoodie) OUTFIT.hoodP = Object.assign({}, OUTFIT.hoodie, { apron: 1, hat: null, top: '#b8281e', topD: '#6a1008', topL: '#e05a42', pants: '#2a2a34' });
})();
