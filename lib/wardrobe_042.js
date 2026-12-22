/* 042 — костюмы выпуска «Мандарин»: showM — ведущий ток-шоу (hostA, хук); songM — сунский книжник (songA, 1178); seaM — европеец-мореход (dutch, порт);
   copM — сыщик (vicA, опознание); barbM — ботаник-плантатор (beachA, Барбадос); gardM — садовник приюта (botanistA, Алжир); labM — лаборант (labcoat, вскрытие конверта);
   diveM — Том-малыш-водолаз в соке (diverK); nyM — новогодний свитер (sweater, сегодня + кнопка). Трофей №42 на фартуке — долька мандарина с листиком. */
(() => {
  const add = (k, src, alt) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, { apron: 1 }); };
  add('showM', 'hostA', 'waiter'); add('songM', 'songA', 'yunA'); add('seaM', 'dutch', 'sailorA'); add('copM', 'vicA', 'victorian'); add('barbM', 'beachA', 'safariA');
  add('gardM', 'botanistA', 'dacha'); add('labM', 'labcoat', 'chef'); add('diveM', 'diverK', 'diver'); add('nyM', 'sweater', 'hoodie'); if (OUTFIT.nyM) OUTFIT.nyM.hat = 'santaM';
  HAT6.santaM = (t, o, fx, L) => {                                       // колпак с мягким изгибом набок (старый santa ломается на углы)
    const s = Math.sin(t * 2.6) * 7; push(fx * 0.3, -82, 0.88, 0.05); const c = blob([[-100, 4], [-84, -66], [-34, -132], [40, -158], [112, -128], [156, -62 + s], [132, -50 + s], [100, -84], [82, -72], [100, 4]], { wash: '#c8282a', washA: 1, w: 2.6, col: TM.line, key: 42390 }); shadeG(c.path, -L.side * 100, 0, 60, -100, '#6a0a10', 0.45);
    pencil(spline([[60, -70], [78, -104], [116, -106]], false, 6), { w: 3, col: '#7a0e14', pass2: false }); ell(146, -46 + s, 27, 27, { wash: '#fbf8f0', washA: 1, w: 2.4, col: TM.line, key: 42391 }); blob([[-116, 0], [-108, -26], [0, -34], [108, -26], [116, 0], [106, 22], [0, 16], [-106, 22]], { wash: '#fbf8f0', washA: 1, w: 2.6, col: TM.line, key: 42392 }); pop();
  };
  const _c42 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) {                             // трофей №42: долька мандарина + листик
    _c42(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; const b = bob;
    blob([[12, -52 + b], [20, -66 + b], [34, -70 + b], [48, -64 + b], [54, -50 + b], [34, -44 + b]], { wash: '#ff9a22', washA: 1, w: 1.2, col: '#a83c04' }); for (let i = 0; i < 3; i++) pencil([[24 + i * 9, -49 + b], [24 + i * 10, -63 + b]], { w: 1.2, col: '#ffe0a0', pass2: false });
    blob([[48, -66 + b], [58, -76 + b], [66, -74 + b], [58, -64 + b]], { wash: '#2f8a3a', washA: 1, w: 1, col: '#0e4420' });
  };
})();
