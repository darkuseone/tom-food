/* Выпуск 050 — Перец чили. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: перец чили';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['РОТ ГОРИТ!', 'А ПОЖАРА НЕТ'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], columbus: ['6000 ЛЕТ', 'АМЕРИКА'], asia: ['XVI ВЕК', 'АЗИЯ'], scoville: ['1912', 'АПТЕКА'], milk: ['ТУШИМ', 'ВОДА ИЛИ МОЛОКО'], mouth: ['ВНУТРИ РТА', 'ДАТЧИК ЖАРА'], chew: ['ЗАЧЕМ ВРАТЬ?', 'ЗУБЫ'], birds: ['ДЖУНГЛИ', 'ПТИЦЫ'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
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
/* карточка — путь жгучего стручка */
const RECIPE = [
  ['с кукурузой', wtS('s1', 'едят'), wtS('s1', 'перцем'), 'new'],
  ['«перец»', wtS('s1', 'перцем'), null, 'new'],
  ['+ азиатский котёл', wtS('s2', 'Азию.'), null, 'new'],
  ['+ сладкая вода', wtS('s3', 'сладкой'), wtS('s4', 'хуже!'), 'new'],
  ['+ молоко', wtS('s4', 'молоко'), null, 'new'],
  ['★ огня нет!', wtS('s5', 'ложный!'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_K50('corn')(s, t), 'кукуруза', wtS('s1', 'едят'), null, ''],
  [(s, t) => INGR_K50('ship')(s, t), 'корабль', wtS('s2', 'португальцы'), null, ''],
  [(s, t) => INGR_K50('curry')(s, t), 'карри', wtS('s2', 'чили'), null, ''],
  [(s, t) => INGR_K50('phial')(s, t), 'колба', wtS('s3', 'разводил'), null, ''],
  [(s, t) => INGR_K50('milk')(s, t), 'молоко', wtS('s4', 'молоко'), null, ''],
  [(s, t) => INGR_K50('siren')(s, t), 'датчик', wtS('s5', 'датчик'), null, ''],
  [(s, t) => INGR_K50('bird')(s, t), 'птица', wtS('s7', 'птицы'), null, ''],
];
const INGR_OPT = { from: S0.columbus + 0.1, title: 'СЛЕДЫ' };
