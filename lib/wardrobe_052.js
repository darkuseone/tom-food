/* 052 — костюмы выпуска «Кокос»: bchC — курортник; seaC — юнга каравеллы; lifC — спасатель; islC — островитянин в венке; natC — натуралист в пробковом шлеме; divC2 — Том-малыш-ныряльщик; thaC — сборщик с конической шляпой; repC — репортёр в кепке; homC — хозяин дома.
   Трофей №52 — кокосик с тремя глазами на фартуке. */
(() => {
  const add = (k, src, alt, x) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, x || {}, { apron: 1 }); };
  add('bchC', 'beachA', 'poolW'); add('seaC', 'sailorA', 'sailor'); add('lifC', 'surfW', 'sailor', { top: '#ff5a2a', topD: '#8a1a0a', topL: '#ffc08a', hat: 'visor' }); add('islC', 'aztV', 'chapan', { hat: 'laurel' }); add('natC', 'safariA', 'safari', { hat: 'pith' });
  add('divC2', 'scuba', 'diverK'); add('thaC', 'farmV', 'chapan', { hat: 'conical', top: '#7a3ae0', topD: '#2a0a6a', topL: '#c8a0ff' }); add('repC', 'newsA', 'newsboy', { hat: 'newsboy' }); add('homC', 'homeV', 'kitC');
  const _c52 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c52(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; push(34, -78 + bob, 0.13, 0.2); cocoF(0, 0, 1, 0, { key: 72190, m: 'smile', look: [0, 0] }); pop(); };
})();
