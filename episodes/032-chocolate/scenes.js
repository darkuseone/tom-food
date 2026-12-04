/* Выпуск 032 — Шоколад. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: шоколад';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['Я СЪЕЛ', 'ИНДЕЙКУ?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], temple: ['ДРЕВНОСТЬ', 'КАКАО ПЬЮТ'], market: ['1545', 'РЫНОК ТЛАШКАЛЫ'], fakes: ['ФАЛЬШИВКИ', 'БОБЫ С ГЛИНОЙ'], convent: ['XVI ВЕК', 'ИСПАНИЯ'], fry: ['1847', 'БРИСТОЛЬ · ФРАЙ'], peter: ['1875', 'ВЕВЕ · ПЕТЕР'], lindt: ['1879', 'БЕРН · ЛИНДТ'], today: ['СЕГОДНЯ', 'ГОРЬКИЙ ИЛИ МОЛОЧНЫЙ?'], button: ['', ''] };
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
  ['напиток: горький, с чили', wtS('s1', 'горьким'), wtS('s4', 'перца'), 'new'],
  ['1545: 100 бобов = индейка', wtS('s2', 'индейка'), null, 'new'],
  ['+ сахар и корица', wtS('s4', 'сахар'), null, 'new'],
  ['1847: плитка Фрая', wtS('s5', 'Фрай'), null, 'new'],
  ['1875: + сгущёнка', wtS('s6', 'сгущёнку'), null, 'new'],
  ['★ 1879: мешать 3 суток', wtS('s7', 'мешала'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_C32.bean(s, t), 'какао', wtS('s1', 'какао'), null, 'майя'],
  [(s, t) => INGR_C32.chili(s, t), 'чили', wtS('s1', 'чили.'), wtS('s4', 'перца'), ''],
  [(s, t) => INGR_C32.clay(s, t), 'глина', wtS('s3', 'глиной!'), wtS('s3', 'глиной!') + 0.7, 'фальшь'],
  [(s, t) => INGR_C32.sugar(s, t), 'сахар', wtS('s4', 'сахар'), null, 'XVI'],
  [(s, t) => INGR_C32.cin(s, t), 'корица', wtS('s4', 'корицей.'), null, ''],
  [(s, t) => INGR_C32.bar(s, t), 'плитка', wtS('s5', 'плитку'), null, '1847'],
  [(s, t) => INGR_C32.milk(s, t), 'молоко', wtS('s6', 'сгущёнку'), null, '1875'],
];
const INGR_OPT = { from: S0.temple + 0.1 };
