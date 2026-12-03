/* Выпуск 030 — Майонез. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: майонез';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['СОУС', 'ИЗ МАОНА?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], siege: ['1756', 'МАОН · МЕНОРКА'], feast: ['1756', 'ЛЕГЕНДА · ПИР'], print: ['≈ 1800-е', 'ПЕРВЫЕ КНИГИ'], menorca: ['ВЕРСИЯ', 'МЕНОРКА'], drop: ['РЕЦЕПТ', 'ПО КАПЛЕ'], jar: ['1913', 'НЬЮ-ЙОРК'], verdict: ['ИТОГ', 'ЧЕЙ СОУС?'], today: ['СЕГОДНЯ', 'ГОРЧИЦА ИЛИ ЧЕСНОК?'], button: ['', ''] };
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
const RECIPE = [
  ['легенда: сливок нет', wtS('s2', 'сливок'), null, '?'],
  ['желтки + масло', wtS('s2', 'желтки'), null, 'new'],
  ['≈ 1800-е: в книгах', wtS('s3', 'полвека'), null, null],
  ['Менорка: «маонеса»', wtS('s4', '«сальса'), null, '?'],
  ['масло — по капле', wtS('s5', 'масло'), null, 'new'],
  ['+ лимон', wtS('s5', 'лимон.'), null, 'new'],
  ['1913: банка с лентой', wtS('s6', 'банкам'), null, 'new'],
  ['★ имя — от Маона', wtS('s7', 'имя.'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_C30.cream(s, t), 'сливки', wtS('s2', 'сливок'), wtS('s2', 'взбил'), 'легенда'],
  [(s, t) => INGR_C30.yolk(s, t), 'желток', wtS('s2', 'желтки'), null, '1756'],
  [(s, t) => INGR_C30.oil(s, t), 'масло', wtS('s2', 'маслом!'), null, ''],
  [(s, t) => INGR_C30.lemon(s, t), 'лимон', wtS('s5', 'лимон.'), null, ''],
  [(s, t) => INGR_C30.jar(s, t), 'банка', wtS('s6', 'банкам'), null, '1913'],
  [(s, t) => INGR_C30.mustard(s, t), 'горчица', wtS('t1', 'горчицей'), null, '?'],
  [(s, t) => INGR_C30.garlic(s, t), 'чеснок', wtS('t1', 'чесноком?'), null, '?'],
];
const INGR_OPT = { from: S0.siege + 0.3 };
