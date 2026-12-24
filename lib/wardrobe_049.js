/* 049 — костюмы выпуска «Киви»: detI — сыщик (тренч + федора); chiI — горный проводник (конусная шляпа); shpI — матрос парохода; engI — английский садовник-джентльмен (deerstalker); nzI — фермер (соломенная); offI — рекламщик 1959 (газетчик);
   divI — Том-малыш-водолаз в мякоти; barI — цирюльник; fesI — праздничный повар с красным воротом. Трофей №49 — птица киви на фартуке. */
(() => {
  const add = (k, src, alt, x) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, x || {}, { apron: 1 }); };
  add('detI', 'noirB', 'vicA', { hat: 'fedora' }); add('chiI', 'tangA', 'chapan', { hat: 'conical' }); add('shpI', 'sailorA', 'fiskA'); add('engI', 'vicA', 'lawyer', { hat: 'deer' }); add('nzI', 'dacha', 'farmV', { hat: 'straw' }); add('offI', 'newsA', 'founder', { hat: 'newsboy' });
  add('divI', 'diverK', 'puffer'); add('barI', 'waiterS', 'waiter', { hat: 'boaterT' }); add('fesI', 'tangA', 'chapan', { top: '#e8342e', topD: '#7a0a14', topL: '#ff9a6a', hat: 'futou' });
  const _c49 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c49(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; push(-34, -50 + bob, 0.11, 0.1); kbird(0, 0, 1, 0, { key: 65330 }); pop(); };
})();
