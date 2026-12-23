/* 043 — костюмы выпуска «Банан»: noirB — сыщик (vicA, хук); mineB — Том-малыш-шахтёр (minerA, дикий банан); labB — лаборант (labcoat, клоны); pressB — репортёр 1920-х (newsA, порт);
   nightB — ночной сторож плантации (safariA); gardB — садовник Чатсворта (botanistA); hoodB — худи (shop, жвачка: hoodMt/hoodK); cookB — домашний повар (сегодня). Трофей №43 — банановая шкурка. */
(() => {
  const add = (k, src, alt) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, { apron: 1 }); };
  add('noirB', 'vicA', 'victorian'); add('mineB', 'minerA', 'miner'); add('labB', 'labcoat', 'chef'); add('pressB', 'newsA', 'architect'); add('nightB', 'safariA', 'safari'); add('gardB', 'botanistA', 'dacha'); add('hoodB', 'hoodD', 'hoodie'); add('gumB', 'retro70', 'sweater'); add('cookB', 'hoodMt', 'homeB');
  const _c43 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c43(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; const b = bob; for (const q of [-0.7, 0, 0.7]) { push(-34, -30 + b, 1, q); blob([[-5, 0], [-7, 14], [0, 27], [7, 14], [5, 0]], { wash: '#ffd21e', washA: 1, w: 1.2, col: '#8a5404' }); pop(); } ell(-34, -31 + b, 5, 5, { wash: '#7a5a10', washA: 1, w: 1 }); };
})();
