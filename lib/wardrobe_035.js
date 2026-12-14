/* 035 — костюмы выпуска «Дубайский шоколад»: hoodDub — шоколадное худи с золотым оттенком (сегодня, Дубай); bagdadA — багдадский повар XIII в. (изумрудный халат, белый тюрбан);
   sumerA — писец-повар Междуречья (льняная накидка, охра, без шапки). Остальное — готовое: swissP (Веве 1875), chapanA (Иран, Том-малыш). */
(() => {
  if (OUTFIT.hoodie) OUTFIT.hoodDub = Object.assign({}, OUTFIT.hoodie, { apron: 1, hat: null, top: '#4a2a18', topD: '#241008', topL: '#8a5a30', pants: '#2a2a34' });
  if (OUTFIT.chapan) OUTFIT.bagdadA = Object.assign({}, OUTFIT.chapan, { top: '#1f7a5a', topD: '#0a3a2a', topL: '#5aaa8a', cuff: '#f0d890', stripes: '#f0d890', hat: 'turban', apron: 1 });
  if (OUTFIT.caveman) OUTFIT.sumerA = Object.assign({}, OUTFIT.caveman, { top: '#d8b878', topD: '#7a5a2a', topL: '#f4dca0', apron: 1, hat: null });
})();
