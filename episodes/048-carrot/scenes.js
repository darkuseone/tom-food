/* Выпуск 048 — Морковь. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: морковь';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['Я ЕЛ МОРКОВЬ', 'И… БУМ!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], roots: ['ДРЕВНОСТЬ', 'ЕЛИ БОТВУ'], east: ['X ВЕК', 'ПЕРСИЯ'], dutch: ['XVII ВЕК', 'ГОЛЛАНДИЯ'], war: ['1941', 'БРИТАНИЯ'], radar: ['СЕКРЕТНО', 'АНГАР'], doctor: ['1942', 'ЛИШНЯЯ МОРКОВЬ'], eye: ['ВНУТРИ ГЛАЗА', 'ВИТАМИН А'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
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
/* карточка — как менялась морковь */
const RECIPE = [
  ['ботва и семена', wtS('s1', 'ботву'), wtS('s2', 'растолстел'), 'new'],
  ['бледный корешок', wtS('s1', 'бледный,'), wtS('s2', 'фиолетовым!'), 'new'],
  ['фиолетовая', wtS('s2', 'фиолетовым!'), wtS('s3', 'оранжевую:'), 'new'],
  ['оранжевая', wtS('s3', 'оранжевую:'), null, 'new'],
  ['ночное зрение?', wtS('s4', 'видит'), wtS('s5', 'радар!'), '?'],
  ['★ радар', wtS('s5', 'радар!'), null, 'new'],
  ['джем и помадка', wtS('s6', 'джем,'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_C48('tops')(s, t), 'ботва', wtS('s1', 'ботву'), null, ''],
  [(s, t) => INGR_C48('purple')(s, t), 'Персия', wtS('s2', 'фиолетовым!'), null, ''],
  [(s, t) => INGR_C48('orange')(s, t), 'рыжая', wtS('s3', 'оранжевую:'), null, ''],
  [(s, t) => INGR_C48('plane')(s, t), '19 побед', wtS('s4', 'девятнадцать'), null, ''],
  [(s, t) => INGR_C48('radar')(s, t), 'радар', wtS('s5', 'радар!'), null, ''],
  [(s, t) => INGR_C48('jam')(s, t), 'джем', wtS('s6', 'джем,'), null, ''],
  [(s, t) => INGR_C48('eye')(s, t), 'витамин А', wtS('s7', 'витамина'), null, ''],
];
const INGR_OPT = { from: S0.roots + 0.1, title: 'ВРАНЬЁ?' };
