/* 042 — костюмы выпуска «Мандарин»: showM — ведущий ток-шоу (hostA, хук); songM — сунский книжник (songA, 1178); seaM — европеец-мореход (dutch, порт);
   copM — сыщик (vicA, опознание); barbM — ботаник-плантатор (beachA, Барбадос); gardM — садовник приюта (botanistA, Алжир); labM — лаборант (labcoat, вскрытие конверта);
   diveM — Том-малыш-водолаз в соке (diverK); nyM — новогодний свитер (sweater, сегодня + кнопка). Трофей №42 на фартуке — долька мандарина с листиком. */
(() => {
  const add = (k, src, alt) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, { apron: 1 }); };
  add('showM', 'hostA', 'waiter'); add('songM', 'songA', 'yunA'); add('seaM', 'dutch', 'sailorA'); add('copM', 'vicA', 'victorian'); add('barbM', 'beachA', 'safariA');
  add('gardM', 'botanistA', 'dacha'); add('labM', 'labcoat', 'chef'); add('diveM', 'diverK', 'diver'); add('nyM', 'sweater', 'hoodie');
  const _c42 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) {                             // трофей №42: долька мандарина + листик
    _c42(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; const b = bob;
    blob([[12, -52 + b], [20, -66 + b], [34, -70 + b], [48, -64 + b], [54, -50 + b], [34, -44 + b]], { wash: '#ff9a22', washA: 1, w: 1.2, col: '#a83c04' }); for (let i = 0; i < 3; i++) pencil([[24 + i * 9, -49 + b], [24 + i * 10, -63 + b]], { w: 1.2, col: '#ffe0a0', pass2: false });
    blob([[48, -66 + b], [58, -76 + b], [66, -74 + b], [58, -64 + b]], { wash: '#2f8a3a', washA: 1, w: 1, col: '#0e4420' });
  };
})();
