/* 039 — костюмы выпуска «Танхулу»: shopT — продавец танхулу в Сеуле (вишнёвое поло, козырёк; хук, сегодня); songCk — сунский дворцовый повар (охристый халат + `futou`);
   qingA — пекинский уличный торговец 1900 (синяя ватная куртка с косой застёжкой + меховая шапка `murmolka`); hoodK — розовое худи (Корея-2023);
   kidT — Том-малыш на шпажке (синий пуховик + очки-гогглы); glassCk — кондитер у сиропа (белый китель + колпак). Готовое: archA (архивариус), lawyer (костюм-тройка в парламенте).
   Трофей №39 на фартуке — красная карамельная капля со стеклянным бликом. */
(() => {
  if (OUTFIT.waiter) OUTFIT.shopT = Object.assign({}, OUTFIT.waiter, { top: '#b8243a', topD: '#5a0a18', topL: '#e0566a', shirt: '#b8243a', tie: null, hat: 'visor', apron: 1 });
  if (OUTFIT.songA) OUTFIT.songCk = Object.assign({}, OUTFIT.songA, { top: '#c8862a', topD: '#6a3e0a', topL: '#e8b05a', shirt: '#c8862a', pants: '#3a2a1a' });
  if (OUTFIT.yunA) OUTFIT.qingA = Object.assign({}, OUTFIT.yunA, { top: '#2a3a5a', topD: '#0e1630', topL: '#4e6290', shirt: '#2a3a5a', pants: '#1e2230', hat: 'murmolka' });
  if (OUTFIT.hoodie) OUTFIT.hoodK = Object.assign({}, OUTFIT.hoodie, { top: '#e07a9e', topD: '#8a2a4a', topL: '#f8a8c4', pants: '#2a2a3a', hat: null, apron: 1 });
  if (OUTFIT.pufferK) OUTFIT.kidT = Object.assign({}, OUTFIT.pufferK, { hat: 'goggles' });
  if (OUTFIT.chef) OUTFIT.glassCk = Object.assign({}, OUTFIT.chef, { hat: 'toque', apron: 1 });
  const _c39 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) {                             // трофей №39: красная карамельная капля с бликом
    _c39(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; const b = bob;
    blob([[-40, -46 + b], [-28, -60 + b], [-18, -48 + b], [-22, -30 + b], [-30, -18 + b], [-38, -30 + b]], { wash: '#c8241e', washA: 0.9, w: 1.2, col: '#6a0a0a' });
    ell(-31, -48 + b, 4, 6, { wash: '#ffffff', washA: 0.8, line: false, rot: -0.5 });
  };
})();
