/* Выпуск 034 — Пончик. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: пончик';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ЗАЧЕМ', 'ДЫРКА?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], dutch: ['XVII в.', 'НОВЫЙ АМСТЕРДАМ'], nuts: ['ВНУТРИ', 'СЫРАЯ СЕРЕДИНА'], gregory: ['1847', 'ЮНГА ГРЕГОРИ'], legend: ['БАЙКА', 'ШТУРВАЛ В ШТОРМ'], lassies: ['1917', 'ФРОНТ · ФРАНЦИЯ'], levitt: ['1920', 'НЬЮ-ЙОРК · ЛЕВИТТ'], hole: ['ОТВЕТ', 'ЗАЧЕМ ДЫРКА'], today: ['СЕГОДНЯ', 'С ДЫРКОЙ ИЛИ С НАЧИНКОЙ?'], button: ['', ''] };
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
  ['шарик теста в масле', wtS('s1', 'масле'), wtS('s3', 'вырезал'), 'new'],
  ['сырой центр → орех', wtS('s2', 'орехи.'), wtS('s3', 'вырезал'), '?'],
  ['1847: дырка — крышкой', wtS('s3', 'перечницы!'), null, 'new'],
  ['1917: жарят у фронта', wtS('s5', 'фронта.'), null, 'new'],
  ['1920: автомат-конвейер', wtS('s6', 'конвейером.'), null, 'new'],
  ['★ дырка = ровный жар', wtS('s7', 'ровно,'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_C34.dough(s, t), 'тесто', wtS('s1', 'шарики'), null, 'XVII'],
  [(s, t) => INGR_C34.oil(s, t), 'масло', wtS('s1', 'масле'), null, ''],
  [(s, t) => INGR_C34.nut(s, t), 'орех', wtS('s2', 'орехи.'), wtS('s3', 'вырезал'), 'центр'],
  [(s, t) => INGR_C34.pepper(s, t), 'крышка', wtS('s3', 'крышкой'), null, '1847'],
  [(s, t) => INGR_C34.hole(s, t), 'дырка', wtS('s3', 'середину'), null, ''],
  [(s, t) => INGR_C34.gear(s, t), 'автомат', wtS('s6', 'автомат'), null, '1920'],
  [(s, t) => INGR_C34.pink(s, t), 'глазурь', wtS('s8', 'День'), null, 'сегодня'],
];
const INGR_OPT = { from: S0.dutch + 0.1 };
