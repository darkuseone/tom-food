/* 046 — костюмы выпуска «Арбуз»: poolW — отпускник в гавайке (beachA, хук); herdW — пастух Сахары (bagdadA); nileW — лодочник Нила (sumerA); digW — археолог в гробнице (archA/safari); surfW — Том-малыш-сёрфер (diverK);
   paintW — художник XVII века (econA → courtA); kimW — кимоно (kimA); labW — ассистент лаборатории (labcoat); yardW — летний двор (hoodP).
   Трофей №46 на фартуке — ломоть арбуза. */
(() => {
  const add = (k, src, alt) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, { apron: 1 }); };
  add('poolW', 'beachA', 'touristA'); add('herdW', 'bagdadA', 'chapan'); add('nileW', 'sumerA', 'toga'); add('digW', 'archA', 'safari'); add('surfW', 'diverK', 'beachA'); add('paintW', 'parisA', 'econA'); add('kimW', 'kimA', 'edoA'); add('labW', 'labcoat', 'chef'); add('yardW', 'hoodP', 'hoodC');
  const _c46 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c46(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; push(-34, -78 + bob, 0.11, -0.2); melonSl(0, 0, 1, 0, { key: 56960 }); pop(); };
})();
