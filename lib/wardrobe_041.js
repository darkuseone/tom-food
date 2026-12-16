/* 041 — костюмы выпуска «Спагетти болоньезе»: dinT — турист в траттории (touristA, хук); pressT — репортёр (newsA, мэрия);
   kidB — Том-малыш-пиццайоло на золотой тальятелле (pizzA); monkT — повар кардинала в подряснике (monkG, Имола);
   artT — повар-джентльмен 1891 (econA, бабочка; Артузи); clerkT — служащий палаты (lawyer, 1982); chefT — шеф Академии (chef, 2023);
   nyT — повар-домохозяин Среднего Запада 1917 (diner; книга издана в Джейнсвилле, Висконсин); linerT — официант лайнера (waiter, сегодня + кнопка).
   Трофей №41 на фартуке — гнёздышко спагетти с каплей рагу. */
(() => {
  const mk = (src, alt, extra) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; return b ? Object.assign({}, b, { apron: 1 }, extra || {}) : null; };
  const add = (k, src, alt, extra) => { const o = mk(src, alt, extra); if (o) OUTFIT[k] = o; };
  add('dinT', 'touristA', 'trattA'); add('pressT', 'newsA', 'postman'); add('kidB', 'pizzA', 'chef'); add('monkT', 'monkG', 'medcook');
  add('artT', 'econA', 'victorian'); add('clerkT', 'lawyer', 'econA'); add('chefT', 'chef', 'pizzA'); add('nyT', 'diner', 'chef'); add('linerT', 'waiter', 'waitB');
  const _c41 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) {                             // трофей №41: гнездо спагетти + капля рагу
    _c41(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; const b = bob;
    ell(-30, -32 + b, 17, 9, { wash: '#f0cc78', washA: 1, w: 1.2, col: '#a8702a' });
    for (let i = 0; i < 3; i++) pencil(spline([[-44, -34 + b + i * 3], [-30, -40 + b + i * 4], [-16, -33 + b + i * 3]], false, 5), { w: 1.6, col: '#a8702a', pass2: false });
    blob([[-36, -40 + b], [-28, -46 + b], [-20, -40 + b], [-28, -36 + b]], { wash: '#b8321e', washA: 1, w: 1, col: '#5e1206' });
  };
})();
