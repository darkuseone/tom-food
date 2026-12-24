/* 047 — костюмы выпуска «Клубника»: spyK — секретный агент (чёрный смокинг + федора); forK — сборщица/сборщик в лесу (medcook + косынка); merK — «купец» XVIII века (courtA в зелёном + треуголка); seaK — моряк в жёлтой клеёнке (fiskA + зюйдвестка);
   vigK — французский садовник (vignA); wedK — шафер (tuxA); skiK — Том-малыш-лыжник (puffer, розовый); borK — офицер паспортного контроля (postman, зелёный + пилотка); robK — утренний халат (robeS).
   Трофей №47 на фартуке — клубника в чёрных очках. */
(() => {
  const add = (k, src, alt, x) => { const b = OUTFIT[src] || OUTFIT[alt] || OUTFIT.chef; if (b) OUTFIT[k] = Object.assign({}, b, x || {}, { apron: 1 }); };
  add('spyK', 'waiterS', 'waiter', { hat: 'fedora' }); add('forK', 'medcook', 'rubA', { hat: 'kerchief' }); add('merK', 'courtA', 'french', { top: '#2a8a5a', topD: '#0e4a2e', topL: '#6ac89a', hat: 'tricorn' }); add('seaK', 'fiskA', 'sailorA', { hat: 'souwester' });
  add('vigK', 'vignA', 'botanistA'); add('wedK', 'tuxA', 'vicA'); add('skiK', 'puffer', 'sweater', { top: '#ff5a9a', topD: '#a01a5a', topL: '#ffa8cc', pin: null, hat: 'woolcap' }); add('borK', 'postman', 'soviet', { top: '#3a7a5a', topD: '#1a4a34', topL: '#7ab894', hat: 'garrison' }); add('robK', 'robeS', 'pajama');
  const _c47 = costume5;
  costume5 = function (OF, bob, t, bp, L, o) { _c47(OF, bob, t, bp, L, o); if (!(OF.apron || (o && o.apron))) return; push(26, -34 + bob, 0.1, 0.15); berry(0, 0, 1, 0, { key: 60320, lo: 1, deco: () => spyFace({ hat: null }) }); pop(); };
})();
