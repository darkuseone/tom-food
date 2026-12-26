/* bottle: планы. SHT(сцена, [[t, рисунок(t, u), [x, y, z, x2, y2, z2], {bare}], …]); образец — L01-coffee/w_a.js … w_e.js */
(() => {
  function bottle_1(t, u) { bgL('#ffd86a', '#f08a3a', '#8a2a1a'); lay(1, () => { T_(t, { expr: 'talk' }); }); }   // TODO
  SHT('bottle', [[S0.bottle, bottle_1, [960, 540, 0, 960, 530, 0.06]]]);
})();
