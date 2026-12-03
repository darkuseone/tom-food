/* Выпуск 031 — Хот-дог. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: хот-дог';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ГОРЯЧАЯ', 'СОБАКА?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], frank: ['XIX ВЕК', 'ФРАНКФУРТ · ВЕНА'], coney: ['1867', 'КОНИ-АЙЛЕНД'], myth: ['ЛЕГЕНДА', 'ТАКСА ДОРГАНА'], debunk: ['1903', 'ПРОВЕРКА'], nathan: ['1916', 'ЗА 5 ЦЕНТОВ'], yale: ['1890-е', 'ЙЕЛЬ'], verdict: ['ИТОГ', 'ОТКУДА ИМЯ?'], today: ['СЕГОДНЯ', 'ГОРЧИЦА ИЛИ КЕТЧУП?'], button: ['', ''] };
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
  ['франкфуртер / винер', wtS('s1', 'франкфуртер'), null, 'new'],
  ['1867: сосиска в булке', wtS('s2', 'булке'), null, 'new'],
  ['легенда: такса Доргана', wtS('s3', 'таксу'), wtS('s4', 'нашли.'), '?'],
  ['1916: за 5 центов', wtS('s5', 'центов'), null, 'new'],
  ['★ имя — шутка Йеля', wtS('s6', 'шутка:'), null, 'new'],
  ['+ горчица или кетчуп', wtS('t1', 'горчицей'), null, '?'],
];
const INGR = [
  [(s, t) => INGR_C31.saus(s, t), 'сосиска', wtS('s1', 'сосиска:'), null, 'XIX'],
  [(s, t) => INGR_C31.wiener(s, t), 'винер', wtS('s1', '«винер»'), null, ''],
  [(s, t) => INGR_C31.bun(s, t), 'булка', wtS('s2', 'булке'), null, '1867'],
  [(s, t) => INGR_C31.dog(s, t), 'такса', wtS('s3', 'таксу'), wtS('s4', 'нашли.'), 'миф'],
  [(s, t) => INGR_C31.nickel(s, t), '5 центов', wtS('s5', 'центов'), null, '1916'],
  [(s, t) => INGR_C31.must(s, t), 'горчица', wtS('t1', 'горчицей'), null, '?'],
  [(s, t) => INGR_C31.ketch(s, t), 'кетчуп', wtS('t1', 'кетчупом?'), null, '?'],
];
const INGR_OPT = { from: S0.frank + 0.1 };
