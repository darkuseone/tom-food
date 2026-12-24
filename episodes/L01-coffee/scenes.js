/* L01 — Кофе (длинный ролик 16:9). Сцены, таблички мест, главы, печати, счётчик запретов. Рисунки — w_sets.js (декорации) и w_a…w_e.js (планы). */
const SUBTITLE = 'история: кофе', SAT = 1.1, BLOOM = 0.12, JUICE = 0.2, CAM_SMOOTH = true;
const YR = { hook: ['БЕРЛИН', '1781 ГОД'], bans: ['', ''], ident: ['', ''], goats: ['ЭФИОПИЯ', 'ПО ЛЕГЕНДЕ'], yemen: ['ЙЕМЕН', 'XV ВЕК'], mecca: ['МЕККА', '1511 ГОД'], court: ['МЕККА', 'СУД · 1511 ГОД'], cairo: ['КАИР', 'ДВОР СУЛТАНА'], mocha: ['МОХА', 'ПОРТ В ЙЕМЕНЕ'], plant: ['МОХА', 'ОГОРОД ТОМА'], java: ['ЯВА', 'И АМСТЕРДАМ'], london: ['ЛОНДОН', 'XVII ВЕК'], wives: ['ЛОНДОН', '1674 ГОД'], charles: ['ЛОНДОН', '1675 ГОД'], ocean: ['АТЛАНТИКА', 'XVIII ВЕК'], martin: ['МАРТИНИКА', 'КАРИБСКОЕ МОРЕ'], brazil: ['ГВИАНА', '1727 ГОД'], brazil2: ['БРАЗИЛИЯ', 'С 1727 ГОДА'], berlin2: ['БЕРЛИН', '1781 ГОД'], sniff: ['БЕРЛИН', '1780-Е'], answer: ['', ''], orbit: ['ОРБИТА', '2015 ГОД'], table: ['', ''], lion0: ['', ''], lion1: ['', ''], lion2: ['', ''], lion3: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = {}, SHAKES = [], YEARS = {}, KEYW = ['историю!'];
const DIR = {}, WORLD = {}, TRANS_IN = {}, SHOTS = {};
const WT = (k, w) => wtS(k, w);
const wtS = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); if (!c) { console.error('нет слова', k, w); return LS(k); }
  const i = c.words.findIndex(x => n(x).startsWith(n(w))), L = c.words.map(x => x.length + 1), tot = L.reduce((a, b) => a + b, 0), pre = L.slice(0, i).reduce((a, b) => a + b, 0); return c.t0 + (c.t1 - c.t0) * pre / tot; };
const CHAPTERS = { goats: ['ГЛАВА 1', 'ТАНЦУЮЩИЕ КОЗЫ'], mecca: ['ГЛАВА 2', 'СУД НАД ЧАШКОЙ'], mocha: ['ГЛАВА 3', 'СЕКРЕТ ПОРТА МОХА'], london: ['ГЛАВА 4', 'КОРОЛЬ И КОФЕЙНИ'], ocean: ['ГЛАВА 5', 'РОСТОК И ОКЕАН'], brazil: ['ГЛАВА 6', 'БУКЕТ С СЕКРЕТОМ'], berlin2: ['ГЛАВА 7', 'КОРОЛЕВСКИЙ НОС'], answer: ['РАЗГАДКА', 'ЧЕГО ОНИ БОЯЛИСЬ?'] };
const STAMPS = [[wtS('g4', 'байка'), 'БАЙКА', 420, 380], [wtS('m2', 'смотритель'), 'ФАКТ', 1600, 330], [wtS('c4', 'записал') + 0.5, 'С ЕГО СЛОВ', 1500, 330], [wtS('b4', 'байка'), 'БАЙКА', 960, 250], [wtS('b5', 'правда'), 'ФАКТ', 1600, 300], [wtS('r3', 'четыреста'), 'ФАКТ', 1600, 280]];
const COUNT = { label: 'ЗАПРЕТОВ НЕ ВЫШЛО', max: 3, from: LS('m8'), to: LE('r6') + 1.2, hits: [wtS('m8', 'номер') + 0.55, wtS('l8', 'номер') + 0.55, wtS('r6', 'номер') + 0.55] };
