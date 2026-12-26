/* L02 — Кока-кола (длинный ролик 16:9): таблички мест, главы, печати. Рисунки — w_<сцена>.js. */
const SUBTITLE = 'история: кока-кола', SAT = 1.1, BLOOM = 0.12, JUICE = 0.2, CAM_SMOOTH = true;
const YR = { hook: ['', ''], ident: ['', ''], apteka: ['', ''], cents: ['', ''], secret: ['', ''], leaf: ['', ''], bottle: ['', ''], war: ['', ''], fail: ['', ''], sell: ['', ''], answer: ['', ''], table: ['', ''], lion: ['', ''], lionz: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = {}, SHAKES = [], YEARS = {}, KEYW = ['историю!'];
const DIR = {}, WORLD = {}, TRANS_IN = {}, SHOTS = {};
const WT = (k, w) => wtS(k, w);
const wtS = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); if (!c) { console.error('нет слова', k, w); return LS(k); }
  const i = c.words.findIndex(x => n(x).startsWith(n(w))), L = c.words.map(x => x.length + 1), tot = L.reduce((a, b) => a + b, 0), pre = L.slice(0, i).reduce((a, b) => a + b, 0); return c.t0 + (c.t1 - c.t0) * pre / tot; };
const CHAPTERS = {};   // сцена: ['ГЛАВА 1', 'НАЗВАНИЕ']
const STAMPS = [];     // [wtS('ключ', 'слово'), 'ФАКТ' | 'БАЙКА' | 'С ЕГО СЛОВ', x, y]
// const COUNT = { label: '…', max: 3, from: LS('…'), to: LE('…'), hits: [wtS('…', '…')] };   // счётчик справа сверху, если есть что считать
