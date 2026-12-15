/* Выпуск 037 — Матча. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: матча';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['МАТЧУ', 'КРАСЯТ?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], tang: ['VIII век', 'КИТАЙ'], song: ['XI век', 'КИТАЙ'], eisai: ['1191', 'ЯПОНИЯ'], ming: ['1391', 'КИТАЙ'], rikyu: ['XVI век', 'ЯПОНИЯ'], uji: ['XVI век', 'УДЗИ'], leaf: ['СЕКРЕТ', 'ВНУТРИ ЛИСТА'], today: ['2026', 'КИОТО'], button: ['', ''] };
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
  ['лепёшка + соль — VIII в.', wtS('s1', 'лепёшки,'), wtS('s2', 'порошок'), 'new'],
  ['порошок + венчик — Сун', wtS('s2', 'порошок'), null, 'new'],
  ['белая пена — в почёте', wtS('s3', 'белая'), wtS('s9', 'зелёный!'), 'new'],
  ['лекарство — Япония, 1191', wtS('s4', 'лекарство.'), null, 'new'],
  ['церемония, чайный домик', wtS('s7', 'церемонией:'), null, 'new'],
  ['3 недели в тени — Удзи', wtS('s8', 'солнца.'), null, 'new'],
  ['★ зелёный от тени, не краска', wtS('s9', 'зелёный!'), null, 'new'],
];
/* шкала ингредиентов слева: [иконка, подпись, появилась, зачёркнута|null, эпоха] */
const INGR = [
  [(s, t) => INGR_C37.cake(s, t), 'лепёшка', wtS('s1', 'лепёшки,'), wtS('s2', 'порошок'), 'VIII'],
  [(s, t) => INGR_C37.salt(s, t), 'соль', wtS('s1', 'солью!'), wtS('s2', 'порошок'), 'VIII'],
  [(s, t) => INGR_C37.powder(s, t), 'порошок', wtS('s2', 'порошок'), null, 'XI'],
  [(s, t) => INGR_C37.whisk(s, t), 'венчик', wtS('s2', 'венчиком'), null, 'XI'],
  [(s, t) => INGR_C37.shade(s, t), 'тень', wtS('s8', 'прячут'), null, 'XVI'],
];
const INGR_OPT = { from: S0.tang + 0.1 };
/* инфо-плашка «было → стало»: в DIR.<сцена> — hud: t => infoPlate(t, t0, t1, { kind: 'swap', title, a, b, ia, ib, tb }) */
