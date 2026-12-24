/* 048 — костюмы выпуска «Морковь»: nigK — ночной дозор на кухне (пижама + ночной колпак); greK — античный огородник (тога-рубаха + венок); bazK48 — повар восточного базара (чапан + тюрбан); dutK48 — голландский мастер (dutch);
   navK — штурман ночного истребителя (aviator); offK — офицер пресс-службы (postman синий + пилотка); kitK48 — плакатный повар 1940-х (фрак + цилиндр не нужен: colpак toque); eleK — Том-малыш-электрик (mineB); sunK — домашний свитер. Трофей №48 — морковь-доктор на фартуке. */
(() => {
  const add = (k, src, alt, x) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, x || {}, { apron: 1 }); };
  add('nigK', 'nightB', 'pajama', { hat: 'nightcap' }); add('greK', 'aztV', 'medcook', { top: '#f4ecd8', topD: '#b8a47a', topL: '#ffffff', hat: 'laurel' }); add('bazK48', 'chapan', 'tangA', { hat: 'turban' }); add('dutK48', 'dutch', 'vignA'); add('navK', 'aviator', 'puffer');
  add('offK', 'postman', 'soviet', { top: '#3a5a9a', topD: '#14284e', topL: '#8ab0e8', hat: 'garrison' }); add('posK', 'chefT', 'chef', { hat: 'toque' }); add('eleK', 'mineB', 'miner'); add('sunK', 'homeV', 'sweater');
  const _c48 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c48(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; push(26, -34 + bob, 0.1, 0.12); carrot(0, 0, 1, 0, { key: 62340, deco: () => medDoc48() }); pop(); };
})();
