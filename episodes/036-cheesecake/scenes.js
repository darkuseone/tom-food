/* Выпуск 036 — Японский чизкейк. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: японский чизкейк';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ДРОЖИТ БЕЗ', 'ЖЕЛАТИНА?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], tradition: ['1873', 'ЯПОНИЯ'], berlin: ['1969', 'БЕРЛИН'], dairy: ['1872', 'НЬЮ-ЙОРК'], map: ['ИТОГ', 'ТРИ СТРАНЫ'], boom: ['1970-е', 'ЯПОНИЯ'], fukuoka: ['1990', 'ФУКУОКА'], air: ['СЕКРЕТ', 'ВНУТРИ'], today: ['2026', 'СЕГОДНЯ'], button: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = { h2: LS('h2'), hookEnd: Math.min(2.6, LE('h1') - 0.1) };
const SHAKES = [];
const YEARS = {};
const KEYW = ['историю!', 'откусим!'];
const DIR = {}, WORLD = {}, TRANS_IN = {};
const WT = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); return c ? c.t0 : LS(k); };
const wtS = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); if (!c) return LS(k);
  const i = c.words.findIndex(x => n(x).startsWith(n(w))), L = c.words.map(x => x.length + 1), tot = L.reduce((a, b) => a + b, 0), pre = L.slice(0, i).reduce((a, b) => a + b, 0); return c.t0 + (c.t1 - c.t0) * pre / tot; };
/* карточка рецепта: [строка, когда дописать, когда зачеркнуть, метка ('?' | 'new')]; видно последние 6 */
const RECIPE = [
  ['сыр + рис — 1873', wtS('s1', 'сыр'), wtS('s2', 'появилась'), 'new'],
  ['творог + белки — Берлин 1969', wtS('s2', 'немецкий'), wtS('s3', 'Творог'), 'new'],
  ['сливочный сыр — США 1872', wtS('s3', 'сливочный'), null, 'new'],
  ['белки взбиты в пену', wtS('s4', 'пена'), null, 'new'],
  ['водяная баня', wtS('s7', 'водяной'), null, 'new'],
  ['★ воздух, а не желатин', wtS('s7', 'воздуха:'), null, 'new'],
];
/* шкала ингредиентов слева (17.11.2026, engine/core.js ingrStrip; docs/ref-api.md §Инфографика) — раскомментировать: [иконка, подпись, появилась, зачёркнута|null, эпоха] */
const INGR = [
  [(s, t) => INGR_C36.rice(s, t), 'рис', wtS('s1', 'рисом.'), wtS('s2', 'появилась'), '1873'],
  [(s, t) => INGR_C36.quark(s, t), 'творог', wtS('s2', 'творожный'), wtS('s3', 'сливочный'), '1969'],
  [(s, t) => INGR_C36.cream(s, t), 'сливочный сыр', wtS('s3', 'сливочный'), null, '1872'],
  [(s, t) => INGR_C36.foam(s, t), 'белки в пену', wtS('s4', 'пена'), null, '1969'],
  [(s, t) => INGR_C36.water(s, t), 'водяная баня', wtS('s7', 'водяной'), null, ''],
];
const INGR_OPT = { from: S0.tradition + 0.1 };
/* инфо-плашка «было → стало»: в DIR.<сцена> — hud: t => infoPlate(t, t0, t1, { kind: 'swap', title, a, b, ia, ib, tb }) */
