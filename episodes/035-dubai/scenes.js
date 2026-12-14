/* Выпуск 035 — Дубайский шоколад. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: дубайский шоколад';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ЧЕТЫРЕ СЛОЯ,', 'НОЛЬ ДУБАЯ!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], shell: ['1875', 'ВЕВЕ'], kunafa: ['XIII в.', 'БАГДАД'], tahini: ['≈2000 до н.э.', 'МЕЖДУРЕЧЬЕ'], pistachio: ['ДО НАШЕЙ ЭРЫ', 'ИРАН'], map: ['СЕГОДНЯ', 'ДУБАЙ'], fix: ['2021–22', 'КУХНЯ САРЫ'], viral: ['ДЕК. 2023', '15 СЕКУНД'], today: ['2025', 'ЦЕНА И СУД'], button: ['', ''] };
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
/* карточка рецепта: [строка, когда дописать, когда зачеркнуть, метка ('?' | 'new')]; видно последние 6 */
const RECIPE = [
  ['корка: молочный шоколад', wtS('s1', 'молочный'), null, 'new'],
  ['+ кадаиф (рецепт XIII в.)', wtS('s2', 'кадаиф'), null, 'new'],
  ['+ тахини (кунжут)', wtS('s3', 'тахини.'), null, 'new'],
  ['+ фисташки (Иран)', wtS('s4', 'фисташки:'), null, 'new'],
  ['2021–22: слои в одной плитке', wtS('s5', 'сошлись'), null, 'new'],
  ['★ рецепт, а не адрес', wtS('t1', 'рецепт'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_C35.milk(s, t), 'шоколад', wtS('s1', 'молочный'), null, '1875'],
  [(s, t) => INGR_C35.kat(s, t), 'кадаиф', wtS('s2', 'кадаиф'), null, 'XIII в.'],
  [(s, t) => INGR_C35.tahini(s, t), 'тахини', wtS('s3', 'тахини.'), null, '4000 л.'],
  [(s, t) => INGR_C35.pista(s, t), 'фисташки', wtS('s4', 'фисташки:'), null, 'до н.э.'],
  [(s, t) => INGR_C35.dubai(s, t), 'Дубай', wtS('s5', 'Дубае!'), null, '2021'],
];
const INGR_OPT = { from: S0.shell + 0.1 };
