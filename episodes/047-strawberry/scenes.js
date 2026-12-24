/* Выпуск 047 — Клубника. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: клубника';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ЕЁ ПРИВЁЗ', 'ШПИОН!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], forest: ['ДО ШПИОНА', 'ЕВРОПА, ЛЕС'], chile: ['1712', 'ЧИЛИ'], ship: ['ПОЛГОДА', 'ОКЕАН'], garden: ['ФРАНЦИЯ', 'САД БЕЗ ЯГОД'], wedding: ['СВАДЬБА', 'XVIII ВЕК'], slope: ['200 ПЛОДОВ', 'НА ОДНОЙ ЯГОДЕ'], border: ['КОНТРОЛЬ', 'НАСТОЯЩЕЕ ИМЯ'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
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
/* карточка — «дело» клубники */
const RECIPE = [
  ['мелкая лесная', wtS('s1', 'земляника.'), wtS('s2', 'ягода'), 'new'],
  ['с куриное яйцо', wtS('s2', 'яйцо!'), null, 'new'],
  ['пять кустов на борту', wtS('s3', 'пять'), null, 'new'],
  ['одни невесты!', wtS('s4', 'невест.'), wtS('s5', 'поженились'), 'new'],
  ['+ северная родня', wtS('s5', 'северная'), null, 'new'],
  ['★ не ягода', wtS('s6', 'ягода!'), null, 'new'],
  ['★ и не клубника', wtS('s7', 'клубника!'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_B47('wild')(s, t), 'лесная', wtS('s1', 'земляника.'), null, ''],
  [(s, t) => INGR_B47('chile')(s, t), 'Чили', wtS('s2', 'яйцо!'), null, ''],
  [(s, t) => INGR_B47('bush')(s, t), 'на борту', wtS('s3', 'пять'), null, ''],
  [(s, t) => INGR_B47('veil')(s, t), 'невесты', wtS('s4', 'невест.'), null, ''],
  [(s, t) => INGR_B47('bee')(s, t), 'свадьба', wtS('s5', 'пчела'), null, ''],
  [(s, t) => INGR_B47('seed')(s, t), 'плод', wtS('s6', 'плод.'), null, ''],
  [(s, t) => INGR_B47('spy')(s, t), 'шпион', wtS('s7', 'шпион!'), null, ''],
];
const INGR_OPT = { from: S0.forest + 0.1, title: 'ДЕЛО' };
