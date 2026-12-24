/* 050 — костюмы выпуска «Перец чили»: kitC — домашний повар в горчичном; andC — андский огородник (чульо); goaC — купец в тюрбане; labC — аптекарь; mlkC — молочник (кепи); firC — Том-малыш-пожарный (каска, куртка с лентами); jngC — исследователь джунглей; feeC — фиеста (яркая куртка, кампо).
   Трофей №50 — перчик на фартуке. */
(() => {
  const add = (k, src, alt, x) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, x || {}, { apron: 1 }); };
  add('kitC', 'homeB', 'homeG'); add('andC', 'chapan', 'yunA', { top: '#e8542a', topD: '#7a1a14', topL: '#ffb04a', hat: 'chullo', stripes: '#ffe04a' }); add('goaC', 'bagdadA', 'chapan', { top: '#a82ac8', topD: '#4a0a6a', topL: '#e08aff' }); add('labC', 'labcoat', 'chef'); add('mlkC', 'postman', 'newsA', { top: '#f4f8ff', topD: '#a8b8d8', topL: '#ffffff', hat: 'kepi' });
  add('firC', 'miner', 'mineB', { top: '#ffb81e', topD: '#a85a04', topL: '#ffe88a', pants: '#2a3040', shirt: '#e8281e' }); add('dentC', 'dentP', 'labcoat'); add('jngC', 'safari', 'expV'); add('feeC', 'chapan', 'yunA', { top: '#ff2a7a', topD: '#7a0440', topL: '#ff9ac8', hat: 'campo', stripes: '#ffe04a' });
  const _c50 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c50(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; push(30, -46 + bob, 0.1, 0.25); chiliF(0, 0, 1, 0, { key: 68330 }); pop(); };
})();
