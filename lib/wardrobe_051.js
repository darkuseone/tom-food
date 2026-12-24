/* 051 — костюмы выпуска «Помидор»: crtC — свидетель в пиджаке; aztC — мезоамериканский едок; engC — английский садовник XVIII в.; frsC — ночной сыщик в лесу; napC — неаполитанский повар; divC — Том-малыш-эксперт (водолаз внутри мякоти); cusC — таможенник; jdgC — присяжный в мантии; mktC — рыночный торговец.
   Трофей №51 — помидорчик на фартуке. */
(() => {
  const add = (k, src, alt, x) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, x || {}, { apron: 1 }); };
  add('crtC', 'noirB', 'detI', { top: '#2a6a8a', topD: '#0a2a4a', topL: '#8ad8f0' }); add('aztC', 'aztV', 'chapan'); add('engC', 'engA', 'gardB', { top: '#6a3aa8', topD: '#2a0a5a', topL: '#c8a0ff' }); add('frsC', 'forK', 'safari'); add('napC', 'itaB', 'chefB');
  add('divC', 'divI', 'scuba'); add('cusC', 'postman', 'nyM', { top: '#1a7a6a', topD: '#043a34', topL: '#7ae8d0', hat: 'kepi' }); add('jdgC', 'barrister', 'lawyer'); add('mktC', 'mktT', 'mktB');
  const _c51 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c51(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; push(-30, -40 + bob, 0.14, -0.2); tomF(0, 0, 1, 0, { key: 70290 }); pop(); };
})();
