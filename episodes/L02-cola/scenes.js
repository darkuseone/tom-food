/* L02 — Кока-кола (длинный ролик 16:9): таблички мест, главы, печати. Рисунки — w_<сцена>.js. */
const SUBTITLE = 'история: кока-кола', SAT = 1.1, BLOOM = 0.12, JUICE = 0.2, CAM_SMOOTH = true;
const YR = { hook: ['', ''], ident: ['', ''], apteka: ['АТЛАНТА', '1886'], cents: ['АТЛАНТА', '1886–1888'], secret: ['АТЛАНТА', '1891'], leaf: ['АТЛАНТА', 'около 1903'], bottle: ['АМЕРИКА', '1899–1931'], war: ['ВЕСЬ МИР', '1940-е'], fail: ['АТЛАНТА', '1985'], sell: ['АТЛАНТА', '1979 и 2006'], answer: ['ХРАНИЛИЩЕ', 'с 2011'], table: ['СЕГОДНЯ', 'у тебя дома'], lion: ['', ''], lionz: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = {}, SHAKES = [], YEARS = {}, KEYW = ['историю!'];
const DIR = {}, WORLD = {}, TRANS_IN = {}, SHOTS = {};
const WT = (k, w) => wtS(k, w);
const wtS = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); if (!c) { console.error('нет слова', k, w); return LS(k); }
  const i = c.words.findIndex(x => n(x).startsWith(n(w))), L = c.words.map(x => x.length + 1), tot = L.reduce((a, b) => a + b, 0), pre = L.slice(0, i).reduce((a, b) => a + b, 0); return c.t0 + (c.t1 - c.t0) * pre / tot; };
const CHAPTERS = { apteka: ['ГЛАВА 1', 'ЛЕКАРСТВО, КОТОРОЕ ПОЁТ'], secret: ['ГЛАВА 2', 'КАК ПРИДУМАЛИ СЕКРЕТ'], leaf: ['ГЛАВА 3', 'ТОТ САМЫЙ ЛИСТ'], bottle: ['ГЛАВА 4', 'БУТЫЛКИ ЗА ОДИН ДОЛЛАР'], war: ['ГЛАВА 5', 'КОЛА ИДЁТ НА ВОЙНУ'], fail: ['ГЛАВА 6', '«ВЕРНИТЕ!»'], sell: ['ГЛАВА 7', 'КРАЖА ДЛЯ ПЕПСИ'], answer: ['РАЗГАДКА', 'ЧТО СТЕРЕЖЁТ ДВЕРЬ?'] };   // сцена: ['ГЛАВА 1', 'НАЗВАНИЕ']
const STAMPS = [[wtS('p5', 'сахар') + 1.2, 'ФАКТ', 960, 250], [wtS('s2', 'байка') - 0.1, 'БАЙКА', 520, 420], [wtS('s4', 'девять') + 0.5, 'ФАКТ', 960, 800], [wtS('k6', 'восемь') + 0.8, 'ФАКТ', 1640, 420], [wtS('d1', 'кокаин') + 0.2, 'ФАКТ', 460, 330], [wtS('b3', 'осколкам') - 0.3, 'ФАКТ', 460, 330], [wtS('b6', 'байка') - 0.1, 'БАЙКА', 960, 790], [wtS('w3', 'апельсинов') + 1.3, 'ФАКТ', 1610, 400], [wtS('n4', 'полторы') + 0.6, 'ФАКТ', 960, 820], [wtS('t4', 'печенья') - 0.1, 'ФАКТ', 960, 330]];     // [wtS('ключ', 'слово'), 'ФАКТ' | 'БАЙКА' | 'С ЕГО СЛОВ', x, y]
const COUNT = { label: 'РЕЦЕПТ МЕНЯЛИ', max: 3, from: wtS('p5', 'рецепт') - 0.2, to: LS('t1'), hits: [wtS('p5', 'первый'), wtS('d3', 'второй'), wtS('n3', 'третий')] };
