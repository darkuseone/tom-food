/* Выпуск 049 — Киви. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: киви';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['УКРАЛИ ИМЯ!', 'ВОР — ФРУКТ'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], china: ['ПЕРСИК МАКАКИ', 'КИТАЙ'], school: ['1904', 'ЧЕМОДАН СЕМЯН'], england: ['БЕЗ ЯГОД', 'АНГЛИЯ'], garden: ['КРЫЖОВНИК?', 'НОВАЯ ЗЕЛАНДИЯ'], naming: ['1959', 'НОВОЕ ИМЯ'], inside: ['ВНУТРИ КИВИ', 'ФЕРМЕНТ'], skin: ['КОЖУРА', 'ВИТАМИН C'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = { h2: LS('h2'), hookEnd: Math.min(2.6, LE('h1') - 0.1) };
const SHAKES = [];
const YEARS = {};
const KEYW = ['историю!', 'откусим!'];
const DIR = {}, WORLD = {}, TRANS_IN = {}, SHOTS = {};   // SHOTS — монтажный лист, заполняет cuts.js
const WT = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); return c ? c.t0 : LS(k); };
const wtS = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); if (!c) return LS(k);
  const i = c.words.findIndex(x => n(x).startsWith(n(w))), L = c.words.map(x => x.length + 1), tot = L.reduce((a, b) => a + b, 0), pre = L.slice(0, i).reduce((a, b) => a + b, 0); return c.t0 + (c.t1 - c.t0) * pre / tot; };
/* карточка — как менялось имя */
const RECIPE = [
  ['персик макаки', wtS('s1', 'персик'), wtS('s2', 'чемодане'), 'new'],
  ['китайский крыжовник', wtS('s4', 'крыжовник»'), wtS('s4', '«мелонетта»'), 'new'],
  ['мелонетта', wtS('s4', '«мелонетта»'), wtS('s4', 'пошлина!'), 'new'],
  ['★ киви', wtS('s5', '«Киви!»'), null, 'new'],
  ['+ фермент', wtS('s6', 'фермент,'), null, 'new'],
  ['+ витамин С', wtS('s7', 'витамина'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_K49('monkey')(s, t), 'макаки', wtS('s1', 'макаки.'), null, ''],
  [(s, t) => INGR_K49('bag')(s, t), 'семена', wtS('s2', 'семена'), null, ''],
  [(s, t) => INGR_K49('bush')(s, t), 'мужики', wtS('s3', 'мужиками!'), null, ''],
  [(s, t) => INGR_K49('melon')(s, t), 'маскировка', wtS('s4', '«мелонетта»'), null, ''],
  [(s, t) => INGR_K49('bird')(s, t), 'птица', wtS('s5', 'птица'), null, ''],
  [(s, t) => INGR_K49('enz')(s, t), 'зубастик', wtS('s6', 'фермент,'), null, ''],
  [(s, t) => INGR_K49('cut')(s, t), 'витамин С', wtS('s7', 'витамина'), null, ''],
];
const INGR_OPT = { from: S0.china + 0.1, title: 'УЛИКИ' };
