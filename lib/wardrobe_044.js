/* 044 — костюмы выпуска «Ананас»: valetA — лакей у колпака (waiter, хук); seaP — моряк с Колумбом (sailorA); kingP — придворный (courtA); gardP — садовник пинарии (dacha);
   coachP — кучер проката (vicA); gearP — рабочий у машины Гинаки (founder); alpP — Том-малыш-альпинист (tyrolA); dentP — исследователь языка (labcoat); aloP — отпускник (beachA, сегодня).
   Трофей №44 на фартуке — кольцо ананаса. */
(() => {
  const add = (k, src, alt) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, { apron: 1 }); };
  add('valetA', 'waiter', 'hostA'); add('seaP', 'sailorA', 'dutch'); add('kingP', 'courtA', 'french'); add('gardP', 'dacha', 'botanistA'); add('coachP', 'vicA', 'victorian'); add('gearP', 'founder', 'miner'); add('alpP', 'tyrolA', 'safariA'); add('dentP', 'labcoat', 'chef'); add('aloP', 'beachA', 'safariA');
  const _c44 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c44(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; const b = bob; ell(-6, -84 + b, 13, 13, { wash: '#ffd83a', washA: 1, w: 1.4, col: '#a8640a' }); ell(-6, -84 + b, 4.5, 4.5, { wash: '#f4ead8', washA: 1, w: 1, col: '#a8640a' }); };
})();
