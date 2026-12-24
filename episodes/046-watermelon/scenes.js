/* Выпуск 046 — Арбуз. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: арбуз';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ТЫ ЕШЬ ЕГО', 'НАОБОРОТ!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], sahara: ['6000 ЛЕТ', 'НАЗАД, САХАРА'], nile: ['ВЕРХОВЬЯ', 'СУДАН → ЕГИПЕТ'], tomb: ['ГРОБНИЦА', 'ТУТАНХАМОН'], flask: ['ФЛЯГА', 'ВНУТРИ АРБУЗА'], art: ['XVII ВЕК', 'НА КАРТИНЕ'], square: ['1978', 'ЯПОНИЯ'], seedless: ['XX ВЕК', 'ЛАБОРАТОРИЯ'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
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
/* карточка — что в арбузе считали едой */
const RECIPE = [
  ['едим: косточки', wtS('s1', 'щёлкают'), wtS('s7', 'косточки.'), 'new'],
  ['мякоть горькая', wtS('s1', 'горький.'), wtS('s2', 'горький!'), 'new'],
  ['мякоть не горькая', wtS('s2', 'горький!'), null, 'new'],
  ['косточки — фараону', wtS('s3', 'гробницу'), null, 'new'],
  ['вода в дорогу', wtS('s4', 'вода.'), null, 'new'],
  ['цвет: красный', wtS('s5', 'покраснел.'), null, 'new'],
  ['форма: куб (зачем?)', wtS('s6', 'квадратный:'), wtS('s6', 'невкусный.'), 'new'],
  ['★ без косточек', wtS('s7', 'Стоп!'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_W46('white')(s, t), 'горький', wtS('s1', 'горький.'), wtS('s2', 'родственник:'), ''],
  [(s, t) => INGR_W46('pale')(s, t), 'бледный', wtS('s2', 'бледный,'), null, ''],
  [(s, t) => INGR_W46('mum')(s, t), 'фараон', wtS('s3', 'гробницу'), null, ''],
  [(s, t) => INGR_W46('fl')(s, t), 'фляга', wtS('s4', 'фляга!'), null, ''],
  [(s, t) => INGR_W46('red')(s, t), 'красный', wtS('s5', 'покраснел.'), null, ''],
  [(s, t) => INGR_W46('sq')(s, t), 'куб', wtS('s6', 'квадратный:'), wtS('s6', 'невкусный.'), ''],
  [(s, t) => INGR_W46('clean')(s, t), 'без них', wtS('s7', 'косточки.'), null, ''],
];
const INGR_OPT = { from: S0.sahara + 0.1, title: 'АРБУЗ' };
