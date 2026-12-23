/* Выпуск 043 — Банан. Сцены, годы/подписи карточки рецепта, реестры для миров. */
const SUBTITLE = 'история: банан';
const SAT = 1.1;
const BLOOM = 0.12;                                         // свечение только самых ярких мест (ТОМ-ТУР 12.11.2026: больше — ореолы и мыло)
const JUICE = 0.2;                                          // «сочность» итогового кадра: +контраст и насыщенность
const SAFE = true;                                          // безопасная зона TikTok/Shorts (владелец, 23.10.2026): HUD ниже чёлки и дальше от краёв
const CAM_SMOOTH = true;                                    // 19.11.2026: плавная кинокамера — сплайн через ключи, без панч-зумов (lib/direct.js)
const ENDCARD = true;                                       // владелец 03.11.2026: плашка «ПОДПИШИСЬ» в конце обязательна (тает перед петлёй)
const LOOP = 0.4;                                           // тест v1: последние 0.4 с перетекают в первый кадр — ролик зацикливается
const HOOK_LINES = ['ТВОЙ БАНАН', 'САМОЗВАНЕЦ!'];                     // текст-хук первых ~2.5 с, ≤3 слов в строке
const YR = { hook: ['', ''], wild: ['≈ 7000 ЛЕТ НАЗАД', 'НОВАЯ ГВИНЕЯ'], clone: ['ВЕКАМИ', 'ОТРОСТОК ЗА ОТРОСТКОМ'], michel: ['1920-е', 'АМЕРИКА'], blight: ['1950-е', 'ПЛАНТАЦИИ'], duke: ['1830-е', 'ЧАТСВОРТ, АНГЛИЯ'], shop: ['СЕГОДНЯ', 'МАГАЗИН'], gum: ['УЛИКА', 'ЖВАЧКА'], today: ['ПРЯМО СЕЙЧАС', 'ПО МИРУ'], button: ['', ''] };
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
/* карточка — «дело о пропавшем банане» */
const RECIPE = [
  ['дикий банан — одни косточки', wtS('s1', 'косточки,'), null, 'new'],
  ['Новая Гвинея: почти без них', wtS('s1', 'Гвинее'), null, 'new'],
  ['сажают отростком — клон', wtS('s2', 'Клон!'), null, 'new'],
  ['звезда: Большой Мишель', wtS('s3', 'Мишель:'), wtS('s4', 'пропал'), 'new'],
  ['грибок: панамская болезнь', wtS('s4', 'грибок.'), null, 'new'],
  ['запасной: Кавендиш', wtS('s5', 'Кавендиш'), null, 'new'],
  ['99 из 100 — его клоны', wtS('s6', 'магазине'), null, 'new'],
  ['★ вкус Мишеля — в жвачке', wtS('s7', 'жвачке!'), null, 'new'],
  ['грибок вернулся', wtS('t1', 'вернулся'), null, 'new'],
];
const INGR = [
  [(s, t) => INGR_B43('wild')(s, t), 'дикий', wtS('s1', 'Дикий'), wtS('s1', 'нашлись'), ''],
  [(s, t) => INGR_B43('baby')(s, t), 'клон', wtS('s2', 'Клон!'), null, ''],
  [(s, t) => INGR_B43('michel')(s, t), 'Мишель', wtS('s3', 'Мишель:'), wtS('s4', 'пропал'), 'ЗВЕЗДА'],
  [(s, t) => INGR_B43('fungus')(s, t), 'грибок', wtS('s4', 'грибок.'), null, ''],
  [(s, t) => INGR_B43('cav')(s, t), 'Кавендиш', wtS('s5', 'Кавендиш'), null, 'ЗАПАСНОЙ'],
  [(s, t) => INGR_B43('gum')(s, t), 'вкус тут!', wtS('s7', 'жвачке!'), null, ''],
];
const INGR_OPT = { from: S0.wild + 0.1, title: 'ДЕЛО' };
