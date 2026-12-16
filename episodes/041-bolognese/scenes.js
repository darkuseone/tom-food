/* Выпуск 041 — Спагетти болоньезе. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: спагетти болоньезе';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['МЭР:', 'ЭТО ФЕЙК?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], mayor: ['2019', 'БОЛОНЬЯ'], tagli: ['1972', 'ЭТАЛОН'], cardinal: ['≈ 1790', 'ИМОЛА'], artusi: ['1891', 'ФЛОРЕНЦИЯ'], chamber: ['1982', 'БОЛОНЬЯ'], update: ['2023', 'АКАДЕМИЯ КУХНИ'], book: ['1917', 'ВИСКОНСИН, США'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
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
  ['2019: мэр — «спагетти болоньезе — фейк»', wtS('s1', 'фейком.'), null, 'new'],
  ['тальятелле: золотой эталон 8 мм', wtS('s2', 'эталон'), null, 'new'],
  ['12 000 ленточек = башня Азинелли, 97 м', wtS('s3', 'башня'), null, 'new'],
  ['≈1790, Имола: рагу на пасту', wtS('s5', 'пасту'), null, 'new'],
  ['корица + мука, помидоров нет', wtS('s6', 'помидоров'), null, 'new'],
  ['1891, Артузи: телятина, масло, сливки', wtS('s7', 'телятина,'), null, 'new'],
  ['1982: рецепт — в Торговой палате', wtS('s8', 'хранение'), null, 'new'],
  ['2023: молоко по желанию, мука — нет', wtS('t1', 'молоко'), null, 'new'],
  ['★ 1917, США: рагу + спагетти', wtS('s9', 'американская'), null, 'new'],
];
/* шкала ингредиентов слева: [иконка, подпись, появилась, зачёркнута|null, эпоха] */
const INGR = [
  ['meat', 'мясо', wtS('s5', 'рагу'), null, '1790'],
  [(s, t) => INGR_C41.flour(s, t), 'мука', wtS('s6', 'мука.'), wtS('t1', 'мука'), ''],
  [(s, t) => INGR_C41.cinn(s, t), 'корица', wtS('s6', 'корица'), wtS('s8', 'томат…'), ''],
  ['tomato', 'помидор?', wtS('s6', 'помидоров'), wtS('s6', 'ни') + 0.2, ''],
  [(s, t) => INGR_C41.cream(s, t), 'сливки', wtS('s7', 'сливки…'), null, '1891'],
  ['tomato', 'томат', wtS('s8', 'томат…'), null, '1982'],
  [(s, t) => INGR_C41.milk(s, t), 'молоко', wtS('s8', 'молоко!'), null, ''],
  [(s, t) => INGR_C41.spag(s, t), 'спагетти', wtS('s9', 'спагетти?'), null, '1917'],
];
const INGR_OPT = { from: S0.mayor + 0.1 };
