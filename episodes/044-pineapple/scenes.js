/* Выпуск 044 — Ананас. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: ананас';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['АНАНАС', 'НАПРОКАТ?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], ship: ['1493', 'ГВАДЕЛУПА'], king: ['1670-е', 'ЛОНДОН, ДВОРЕЦ'], stove: ['≈ 1720', 'АНГЛИЯ, ТЕПЛИЦА'], rent: ['XVIII ВЕК', 'ПРОКАТ АНАНАСОВ'], can: ['1911', 'ГАВАЙИ'], giant: ['ПОД КОЖУРОЙ', 'ТОМ-АЛЬПИНИСТ'], bite: ['УЛИКА', 'ТВОЙ ЯЗЫК'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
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
/* карточка — «биография звезды» */
const RECIPE = [
  ['1493: «индейская шишка»', wtS('s1', 'шишка.'), null, 'new'],
  ['на картине с Карлом II', wtS('s2', 'картину'), null, 'new'],
  ['растёт на навозе', wtS('s3', 'навозе!'), null, 'new'],
  ['стоит состояние', wtS('s3', 'состояние.'), wtS('s5', 'минуту.'), 'new'],
  ['сдаётся напрокат', wtS('s4', 'сегодня'), wtS('t1', 'напрокат'), 'new'],
  ['машина: 100 в минуту', wtS('s5', 'сто'), null, 'new'],
  ['переехал в банку', wtS('s5', 'банку.'), null, 'new'],
  ['это сотня ягод', wtS('s6', 'ягод.'), null, 'new'],
  ['★ ест тебя в ответ', wtS('s7', 'тебя!'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_P44('green')(s, t), 'шишка', wtS('s1', 'Колумбом.'), null, ''],
  [(s, t) => INGR_P44('gold')(s, t), 'король', wtS('s2', 'Карл'), null, ''],
  [(s, t) => INGR_P44('rot')(s, t), 'прокат', wtS('s4', 'графа,'), wtS('t1', 'напрокат'), ''],
  [(s, t) => INGR_P44('can')(s, t), 'банка', wtS('s5', 'банку.'), null, ''],
  [(s, t) => INGR_P44('crowd')(s, t), 'толпа', wtS('s6', 'ягод.'), null, ''],
  [(s, t) => INGR_P44('enz')(s, t), 'кусака', wtS('s7', 'фермент'), null, ''],
];
const INGR_OPT = { from: S0.ship + 0.1, title: 'РОЛИ' };
