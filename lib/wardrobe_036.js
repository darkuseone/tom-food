/* 036 — костюмы выпуска «Японский чизкейк»: retro70 — оранжевый свитер 1970-х (бум журналов), cafeB — бордовый кардиган-кондитер (Берлин 1969, фартук). Остальное — готовое: kimA (Япония 1873), itaA/itaB (кондитер-итамаэ), victorianA (Нью-Йорк 1872), hoodS (сегодня), chefB. */
(() => {
  if (OUTFIT.hoodie) OUTFIT.retro70 = Object.assign({}, OUTFIT.hoodie, { apron: 1, hat: null, top: '#d9702a', topD: '#7a3a10', topL: '#f0a060', pants: '#5a3a22' });
  if (OUTFIT.hoodie) OUTFIT.cafeB = Object.assign({}, OUTFIT.hoodie, { apron: 1, hat: null, top: '#7a2a3a', topD: '#3a0e18', topL: '#b05a68', pants: '#2a2a34' });
})();
