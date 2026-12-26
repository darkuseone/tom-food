/* L02 «Кока-кола» — костюмы Тома (на базе готовых) + трофей: крышка от бутылки на фартуке. nigL — ночной взломщик, aptL — помощник аптекаря, cndL — деловой в цилиндре, labL — халат, botL — стекольщик, warL — лётчик снабжения, prtL — 1985-й, detL — сыщик, dinL — закусочная сегодня. */
(() => {
  const add = (k, src, alt, x) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, x || {}, { apron: 1 }); };
  add('nigL', 'spyK', 'sleuth'); add('aptL', 'cafeV', 'waiter'); add('cndL', 'noirB', 'waiter'); add('labL', 'labcoat', 'physT'); add('botL', 'econA', 'artT'); add('warL', 'aviatorA', 'aviator'); add('prtL', 'retro70', 'hoodie70'); add('detL', 'sleuth', 'detI'); add('dinL', 'diner', 'waiter'); add('tuxL', 'tuxA', 'waiter');
  (window.TROPHIES = window.TROPHIES || []).push(() => capB(0, 0, 0.17, { rot: 0.3, star: 1, col: '#d8201e' }));
})();
