/* Выпуск 038 — Шампанское. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: шампанское';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ШАМПАНСКОЕ', 'ОТ МОНАХА?'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], cellar: ['XVII век', 'ШАМПАНЬ'], yeast: ['ВНУТРИ', 'БУТЫЛКИ'], monk: ['1668', 'ОВИЛЛЕ'], advert: ['1880-е', 'РЕКЛАМА'], clicquot: ['1816', 'РЕЙМС'], sweet: ['XIX век', 'ЕВРОПА'], england: ['1662', 'ЛОНДОН'], today: ['СЕГОДНЯ', 'ШАМПАНЬ'], button: ['', ''] };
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
  ['вино тихое, без пузырей — XVII в.', wtS('s1', 'тихое,'), wtS('s2', 'взрывались.'), 'new'],
  ['пузыри = брак, «вино дьявола»', wtS('s2', 'дьявола!'), null, 'new'],
  ['монаху: убрать пузыри — 1668', wtS('s3', 'избавиться'), null, 'new'],
  ['«Я пью звёзды!» — реклама 1880-х', wtS('s4', 'рекламы,'), null, 'new'],
  ['стол Клико: муть долой — 1816', wtS('s5', 'муть.'), null, 'new'],
  ['сахар 140 г/л → брют до 12 г', wtS('s6', 'британцы.'), null, 'new'],
  ['★ сахар + крепкое стекло — Англия, 1662', wtS('s8', 'англичане'), null, 'new'],
];
/* шкала ингредиентов слева: [иконка, подпись, появилась, зачёркнута|null, эпоха] */
const INGR = [
  [(s, t) => INGR_C38.grape(s, t), 'виноград', wtS('s1', 'вино'), null, 'XVII'],
  [(s, t) => INGR_C38.yeast(s, t), 'дрожжи', wtS('s2', 'дрожжи'), null, 'XVII'],
  [(s, t) => INGR_C38.bubbles(s, t), 'пузыри', wtS('s2', 'просыпались'), null, 'XVII'],
  [(s, t) => INGR_C38.silt(s, t), 'муть', wtS('s2', 'засыпали,'), wtS('s5', 'муть.'), '1816'],
  [(s, t) => INGR_C38.sugar(s, t), 'сахар 140 г', wtS('s6', 'сахара'), wtS('s6', 'британцы.'), 'XIX'],
  [(s, t) => INGR_C38.glass(s, t), 'крепкое стекло', wtS('s8', 'стекла.'), null, '1662'],
];
const INGR_OPT = { from: S0.cellar + 0.1 };
/* инфо-плашка «было → стало»: в DIR.<сцена> — hud: t => infoPlate(t, t0, t1, { kind: 'swap', title, a, b, ia, ib, tb }) */
