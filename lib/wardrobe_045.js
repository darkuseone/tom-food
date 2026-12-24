/* 045 — костюмы выпуска «Авокадо»: cafeV — посетитель кафе (hoodD, хук); climbV — Том-малыш у валуна-косточки (safariA); caveV — у костра (caveman); aztV — рынок Теночтитлана (aztecA); hotV — председатель собрания (lawyer);
   mailV — почтальон (postman); farmV — садовод (botanistA); expV — исследователь плейстоцена (explorer/safari); homeV — дома (pajama).
   Трофей №45 на фартуке — половинка авокадо. */
(() => {
  const add = (k, src, alt) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, { apron: 1 }); };
  add('cafeV', 'hoodD', 'hoodieA'); add('climbV', 'safariA', 'safari'); add('caveV', 'caveman', 'miner'); add('aztV', 'aztecA', 'aztecB'); add('hotV', 'lawyer', 'vicA'); add('mailV', 'postman', 'newsA'); add('farmV', 'dacha', 'botanistA'); add('expV', 'safari', 'safariA'); add('homeV', 'pajama', 'homeA');
  const _c45 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c45(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; push(10, -60 + bob, 0.1); avo(0, 0, 1, 0, { half: 1, key: 53460, lo: 1 }); pop(); };
})();
