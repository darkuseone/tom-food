/* Выпуск 040 — Творог. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: творог';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['Я ЕМ', 'КВАРК?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], neolith: ['7000 ЛЕТ НАЗАД', 'ПОЛЬША'], lactose: ['НЕОЛИТ', 'ЛАКТОЗА'], market: ['XIV ВЕК', 'РЫНОК'], poster: ['1918', 'США'], cottage: ['США', 'КОТТЕДЖ'], today: ['СЕГОДНЯ', 'ПО МИРУ'], gulls: ['1939', 'ДЖОЙС'], atom: ['1 ЛОЖКА', 'ТВОРОГА'], button: ['', ''] };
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
  ['кислое молоко + глиняное сито', wtS('s1', 'сито'), null, 'new'],
  ['сыворотка — вниз, творог — в сите', wtS('s2', 'сыворотка'), null, 'new'],
  ['в твороге меньше лактозы', wtS('s3', 'лактозы'), null, 'new'],
  ['XIV в.: «творог» → нем. «кварк»', wtS('s4', 'вышел'), null, 'new'],
  ['1918, США: «Ешь больше творога!»', wtS('s5', 'Ешь'), null, 'new'],
  ['«коттедж»: зёрна творога + сливки', wtS('s6', 'зёрнышки'), null, 'new'],
  ['TikTok: мороженое и лепёшки', wtS('s9', 'мороженое'), null, 'new'],
  ['продажи в США: +20 % за год', wtS('s10', 'плюс'), null, 'new'],
  ['★ «кварк» физиков — крик чаек у Джойса', wtS('s7', 'чайки!'), null, 'new'],
];
/* шкала ингредиентов слева: [иконка, подпись, появилась, зачёркнута|null, эпоха] */
const INGR = [
  [(s, t) => INGR_C40.milk(s, t), 'молоко', wtS('s1', 'молока.'), null, '−5000'],
  [(s, t) => INGR_C40.sieve(s, t), 'сито', wtS('s1', 'сито'), null, '−5000'],
  [(s, t) => INGR_C40.sour(s, t), 'скисание', wtS('s2', 'Кислое'), null, ''],
  [(s, t) => INGR_C40.whey(s, t), 'сыворотка', wtS('s2', 'сыворотка'), wtS('s2', 'вниз,') + 0.35, ''],
  [(s, t) => INGR_C40.cream(s, t), 'сливки', wtS('s6', 'сливках.'), null, 'США'],
  [(s, t) => INGR_C40.ice(s, t), 'мороженое', wtS('s9', 'мороженое'), null, 'XXI'],
  [(s, t) => INGR_C40.egg(s, t), 'яйцо', wtS('s9', 'лепёшки.'), null, 'XXI'],
];
const INGR_OPT = { from: S0.neolith + 0.1 };
