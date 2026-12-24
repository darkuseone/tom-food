/* L01 — костюмы длинного ролика «Кофе» (на базе готовых) + трофей: кофейное зерно на фартуке. */
(() => {
  const add = (k, src, alt, x) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, x || {}, { apron: 1 }); };
  add('berL', 'courtA', 'french'); add('barL', 'cafeV', 'waiter'); add('shpL', 'herdW', 'bagdadA'); add('sufL', 'chapan', 'ottomanA', { top: '#fff0d0', topD: '#c8904a', topL: '#ffffff' });
  add('mecL', 'ottomanA', 'chapan'); add('caiL', 'ottomanA', 'chapan', { top: '#2ab8a8', topD: '#0a5a5a', topL: '#a8fff0' }); add('mocL', 'sailorA', 'sailor'); add('gdnL', 'botanistA', 'botanist'); add('javL', 'dutchA', 'dutch');
  add('lonL', 'courtA', 'french', { top: '#e83a4a', topD: '#7a0a2a', topL: '#ffb0a0' }); add('oceL', 'sailorA', 'sailor'); add('marL', 'safariA', 'safari'); add('braL', 'courtA', 'french', { top: '#3ab86a', topD: '#0a5a3a', topL: '#c0ffb0' });
  add('nowL', 'homeV', 'waiter'); add('astL', 'astroA', 'astro'); add('tuxL', 'tuxA', 'waiter');
  const _c = costume5; costume5 = function (OF, bob, t, bp, L, o) { _c(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; push(34, -78 + bob, 0.16, 0.4); beanF(0, 0, 1, 0, { key: 82900 }); pop(); };
})();
