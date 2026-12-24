/* Выпуск 045 — Авокадо. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: авокадо';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['КТО ЭТО', 'ГЛОТАЛ?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], seed: ['УЛИКА № 1', 'ДИКИЙ ЛЕС'], camp: ['11 000 ЛЕТ', 'НАЗАД, ГОНДУРАС'], name: ['ТРИ ИМЕНИ', 'ОДИН ФРУКТ'], hotel: ['1915', 'ЛОС-АНДЖЕЛЕС'], post: ['1926', 'КАЛИФОРНИЯ'], tree: ['1935', 'ПАТЕНТ ХАССА'], sloth: ['ВЕРСИЯ', '13 000+ ЛЕТ НАЗАД'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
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
/* карточка — «дело о косточке»: подозреваемые */
const RECIPE = [
  ['птица', wtS('s1', 'Птица?'), wtS('s1', 'Не'), 'new'],
  ['кот', wtS('s1', 'Кот?'), wtS('s1', 'Проверил') + 0.4, 'new'],
  ['люди: 11 000 лет', wtS('s2', '11'), null, 'new'],
  ['аллигаторова груша', wtS('s3', 'аллигаторова'), wtS('s4', 'имя:'), 'new'],
  ['имя: авокадо, 1915', wtS('s4', 'авокадо.'), null, 'new'],
  ['дерево почтальона', wtS('s5', 'посадил'), null, 'new'],
  ['хассы — от одного', wtS('s6', 'дерева!'), null, 'new'],
  ['★ ленивец (версия)', wtS('s7', 'ленивец.'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_A45('pit')(s, t), 'загадка', wtS('s1', 'Птица?'), null, ''],
  [(s, t) => INGR_A45('tiny')(s, t), 'дикий', wtS('s2', 'люди?'), wtS('s2', 'покрупнее.'), ''],
  [(s, t) => INGR_A45('green')(s, t), 'крупнее', wtS('s2', 'покрупнее.'), null, ''],
  [(s, t) => INGR_A45('gator')(s, t), 'груша?', wtS('s3', 'аллигаторова'), wtS('s4', 'авокадо.'), ''],
  [(s, t) => INGR_A45('post')(s, t), 'Хасс', wtS('s5', 'почтальон'), null, ''],
  [(s, t) => INGR_A45('hass')(s, t), 'хасс', wtS('s6', 'хассы'), null, ''],
  [(s, t) => INGR_A45('sloth')(s, t), 'он?', wtS('s7', 'ленивец.'), null, ''],
];
const INGR_OPT = { from: S0.seed + 0.1, title: 'ДЕЛО' };
