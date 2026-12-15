/* 038 — костюмы выпуска «Шампанское»: sommA — сомелье (чёрный жилет, бабочка; хук); vignA — винодел XVII в. (коричневый жилет, льняная рубаха, берет);
   benA — бенедиктинец (чёрная ряса без шапки); caveA — погребщик Реймса 1816 (синяя блуза, вязаная шапка); vicA — викторианец (винно-красный сюртук, цилиндр);
   engA — английский учёный 1662 (коричневый кафтан, брыжи, парик). Готовое: minerA (Том-малыш в бутылке — каска с фонарём), newsA (печатник 1880-х), tuxA (фрак, сегодня).
   Трофей №38 на фартуке — золотые брызги шампанского с пузырьками. */
(() => {
  if (OUTFIT.waiter) OUTFIT.sommA = Object.assign({}, OUTFIT.waiter, { top: '#1a1a20', topD: '#060608', topL: '#3e3e48', tie: 'bow', hat: null, apron: 1 });
  if (OUTFIT.victorian) {
    OUTFIT.vignA = Object.assign({}, OUTFIT.victorian, { top: '#7a5434', topD: '#3a2410', topL: '#a8805a', pants: '#4a3a2a', shirt: '#efe4cc', tie: null, hat: 'barett', apron: 1 });
    OUTFIT.vicA = Object.assign({}, OUTFIT.victorian, { top: '#6a1a2a', topD: '#2a0610', topL: '#9a3e4e', pants: '#26222a', apron: 1 });
    OUTFIT.caveA = Object.assign({}, OUTFIT.victorian, { top: '#2e4a78', topD: '#14243e', topL: '#5a7aa8', pants: '#3a3632', shirt: '#2e4a78', tie: null, hat: 'woolcap', apron: 1 });
  }
  if (OUTFIT.monkG) OUTFIT.benA = Object.assign({}, OUTFIT.monkG, { hat: null, apron: 1 });
  if (OUTFIT.barrister) OUTFIT.engA = Object.assign({}, OUTFIT.barrister, { top: '#4a3020', topD: '#1e120a', topL: '#7a5a3a', pants: '#2a1e16' });
  const _c38 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) {                             // трофей №38: золотые брызги шампанского + три пузырька
    _c38(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; const b = bob;
    blob([[18, -40 + b], [30, -52 + b], [40, -44 + b], [52, -50 + b], [46, -34 + b], [30, -30 + b]], { wash: '#f0cf62', washA: 0.85, line: false });
    for (let i = 0; i < 3; i++) ell(26 + i * 12, -62 - i * 8 + b, 3 + i, 3 + i, { wash: '#fff6c8', washA: 0.8, w: 1, col: '#c8a030', a: 0.7 });
  };
})();
