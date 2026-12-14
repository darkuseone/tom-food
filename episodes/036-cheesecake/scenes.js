/* Выпуск 036 — Японский чизкейк. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: японский чизкейк';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['TODO', 'TODO?!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], tradition: ['TODO', 'TODO'], berlin: ['TODO', 'TODO'], dairy: ['TODO', 'TODO'], map: ['TODO', 'TODO'], boom: ['TODO', 'TODO'], fukuoka: ['TODO', 'TODO'], air: ['TODO', 'TODO'], today: ['TODO', 'TODO'], button: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = { h2: LS('h2'), hookEnd: Math.min(2.6, LE('h1') - 0.1) };
const SHAKES = [];
const YEARS = {};
const KEYW = ['историю!', 'откусим!'];
const DIR = {}, WORLD = {}, TRANS_IN = {};
const WT = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); return c ? c.t0 : LS(k); };
/* карточка рецепта: [строка, когда дописать, когда зачеркнуть, метка ('?' | 'new')]; видно последние 6 */
const RECIPE = [
  // ['ингредиент', WT('s1', 'слово'), null, 'new'],
];
/* шкала ингредиентов слева (17.11.2026, engine/core.js ingrStrip; docs/ref-api.md §Инфографика) — раскомментировать: [иконка, подпись, появилась, зачёркнута|null, эпоха]
const INGR = [
  ['beet', 'свёкла', WT('s2', 'свёкла'), null, 'XVIII'],
  ['kvas', 'квас', WT('s1', 'квас'), WT('s4', 'томат'), ''],
];
const INGR_OPT = { from: S0.<вторая сцена> };   // необязательно
   инфо-плашка «было → стало»: в DIR.<сцена> — hud: t => infoPlate(t, t0, t1, { kind: 'swap', title: 'КИСЛИНКА', a: 'КВАС', b: 'ТОМАТ', ia: 'kvas', ib: 'tomato', tb }) */
