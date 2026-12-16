/* Выпуск 039 — Танхулу. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: танхулу';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ЯГОДУ', 'В ПАРЛАМЕНТ?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], palace: ['XII век', 'ДВОРЕЦ СУН'], archive: ['ХРОНИКИ', 'ИМПЕРИИ'], beijing: ['1900', 'ПЕКИН'], name: ['ВНУТРИ', 'ШПАЖКИ'], glass: ['150 °C', 'КУХНЯ'], korea: ['2023', 'СЕУЛ'], parliament: ['2023', 'ПАРЛАМЕНТ'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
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
  ['«лекарство»: боярышник в сахаре — XII в.', wtS('s1', 'боярышник'), wtS('s2', 'легенда.'), '?'],
  ['легенда: в хрониках ни строчки', wtS('s2', 'строчки:'), null, 'new'],
  ['1900, Пекин: шпажка, виноград, яблочки', wtS('s3', 'виноград'), null, 'new'],
  ['зимний перекус — «от угольного чада»', wtS('s4', 'угольный'), null, 'new'],
  ['имя: «сахарная тыква-горлянка»', wtS('s6', 'сахарная'), null, 'new'],
  ['сахар 150 °C → стекло', wtS('s7', 'стекленеет.'), null, 'new'],
  ['Корея 2023: 1300+ лавок за год', wtS('s8', 'лавок.'), null, 'new'],
  ['★ до 25 г сахара — повестка в парламент', wtS('s9', 'директора'), null, 'new'],
];
/* шкала ингредиентов слева: [иконка, подпись, появилась, зачёркнута|null, эпоха] */
const INGR = [
  [(s, t) => INGR_C39.haw(s, t), 'боярышник', wtS('s1', 'боярышник'), null, 'XII'],
  [(s, t) => INGR_C39.sugar(s, t), 'сахар', wtS('s1', 'сахаре.'), null, 'XII'],
  [(s, t) => INGR_C39.stick(s, t), 'шпажка', wtS('s3', 'палочке'), null, '1900'],
  [(s, t) => INGR_C39.grape(s, t), 'виноград', wtS('s3', 'виноград'), null, '1900'],
  [(s, t) => INGR_C39.apple(s, t), 'яблочки', wtS('s3', 'яблочки.'), null, '1900'],
  [(s, t) => INGR_C39.straw(s, t), 'клубника', wtS('s5', 'клубника'), null, 'XXI'],
  [(s, t) => INGR_C39.glass(s, t), 'стекло 150°', wtS('s7', 'стекленеет.'), null, ''],
];
const INGR_OPT = { from: S0.palace + 0.1 };
