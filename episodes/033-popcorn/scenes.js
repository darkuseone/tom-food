/* Выпуск 033 — Попкорн. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: попкорн';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ПОПКОРН', 'ЗАПРЕЩАЛИ?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], peru: ['ДРЕВНОСТЬ', 'ПЕРУ'], kernel: ['ФИЗИКА', 'ВНУТРИ ЗЕРНА'], cretors: ['1885', 'ЧИКАГО · КРЕТОРС'], ban: ['1920-е', 'КИНОДВОРЦЫ'], depr: ['1930', 'ВЕЛИКАЯ ДЕПРЕССИЯ'], stand: ['1930-е', 'БУФЕТ В КИНО'], radar: ['1945', 'ЛАБОРАТОРИЯ РАДАРОВ'], today: ['СЕГОДНЯ', 'СОЛЁНЫЙ ИЛИ СЛАДКИЙ?'], button: ['', ''] };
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
  ['зерно + жар костра', wtS('s1', 'початки'), wtS('s3', 'паровую'), 'new'],
  ['180°: вода → пар → бах!', wtS('s2', 'бах!'), null, 'new'],
  ['1885: в масле, паром', wtS('s3', 'паровую'), null, 'new'],
  ['1930: кулёк — 5 центов', wtS('s5', 'центов.'), null, 'new'],
  ['1945: в микроволнах', wtS('s7', 'микроволновки!'), null, 'new'],
  ['★ попкорн кормит кино', wtS('s8', 'спас'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_C33.kernel(s, t), 'зерно', wtS('s1', 'початки'), null, 'Перу'],
  [(s, t) => INGR_C33.fire(s, t), 'костёр', wtS('s1', 'древний:'), wtS('s3', 'паровую'), ''],
  [(s, t) => INGR_C33.drop(s, t), 'вода', wtS('s2', 'воды'), null, 'внутри'],
  [(s, t) => INGR_C33.oil(s, t), 'масло', wtS('s3', 'паровую'), null, '1885'],
  [(s, t) => INGR_C33.salt(s, t), 'соль', wtS('s6', 'прилавки!'), null, 'кино'],
  [(s, t) => INGR_C33.wave(s, t), 'СВЧ', wtS('s7', 'радару'), null, '1945'],
  [(s, t) => INGR_C33.bucket(s, t), 'ведро', wtS('s8', 'попкорн'), null, 'сегодня'],
];
const INGR_OPT = { from: S0.peru + 0.1 };
