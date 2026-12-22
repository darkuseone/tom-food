/* Выпуск 042 — Мандарин. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: мандарин';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['АПЕЛЬСИН —', 'ЧЕЙ СЫН?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], book: ['1178', 'КИТАЙ'], port: ['XVI ВЕК', 'ЮГ КИТАЯ'], lineup: ['ВЕРСИЯ 1', 'ЛИМОН'], barbados: ['XVIII ВЕК', 'БАРБАДОС'], algeria: ['КОНЕЦ XIX', 'АЛЖИР'], reveal: ['ТЕСТ ДНК', 'ЛАБОРАТОРИЯ'], inside: ['ВНУТРИ', 'КЛЕТКА МАНДАРИНА'], today: ['СЕГОДНЯ', 'ПО МИРУ'], button: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = { h2: LS('h2'), hookEnd: Math.min(2.6, LE('h1') - 0.1) };
const SHAKES = [];
const YEARS = {};
const KEYW = ['историю!', 'откусим!'];
const DIR = {}, WORLD = {}, TRANS_IN = {}, SHOTS = {};   // SHOTS — монтажный лист (cuts.js): планы меняются каждые 1–3 с
const WT = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); return c ? c.t0 : LS(k); };
const wtS = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); if (!c) return LS(k);
  const i = c.words.findIndex(x => n(x).startsWith(n(w))), L = c.words.map(x => x.length + 1), tot = L.reduce((a, b) => a + b, 0), pre = L.slice(0, i).reduce((a, b) => a + b, 0); return c.t0 + (c.t1 - c.t0) * pre / tot; };
/* карточка рецепта — «дело об отцовстве»: [строка, когда дописать, когда зачеркнуть, метка] */
const RECIPE = [
  ['отец: мандарин, Китай', wtS('s1', 'Китая.'), null, 'new'],
  ['1178: книга о 27 сортах', wtS('s1', 'сортов!'), null, 'new'],
  ['имя: «советник»', wtS('s3', '«советник».'), null, 'new'],
  ['лимон — внук мандарина', wtS('s4', 'внук!'), null, 'new'],
  ['грейпфрут — сын апельсина', wtS('s5', 'апельсина!'), null, 'new'],
  ['клементин — и сын, и внук', wtS('s6', 'дед!'), null, 'new'],
  ['★ мать апельсина — помело', wtS('s7', 'помело!'), null, 'new'],
  ['клементин: 1/5 генов — помело', wtS('s8', 'пятая'), null, 'new'],
];
/* шкала «СЕМЬЯ»: отец → подозреваемые (зачёркиваются с алиби) → мать */
const INGR = [
  [INGR_C42_F('mandarin'), 'отец', wtS('s1', 'Отец'), null, ''],
  [INGR_C42_F('lemon'), 'лимон?', wtS('s4', 'Лимон?'), wtS('s4', 'внук!'), 'МАТЬ?'],
  [INGR_C42_F('grapefruit'), 'грейпфрут?', wtS('s5', 'Грейпфрут?'), wtS('s5', 'апельсина!'), ''],
  [INGR_C42_F('clementine'), 'клементин?', wtS('s6', 'Клементин?'), wtS('s6', 'дед!'), ''],
  [INGR_C42_F('pomelo'), 'помело!', wtS('s7', 'помело!'), null, 'МАТЬ'],
  [INGR_C42_F('orange'), 'сын', wtS('s7', 'помело!') + 0.5, null, ''],
];
function INGR_C42_F(k) { return (s, t) => INGR_C42.m(k)(s, t); }
const INGR_OPT = { from: S0.book + 0.1, title: 'СЕМЬЯ' };
