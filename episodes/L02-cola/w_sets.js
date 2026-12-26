/* Декорации, общие для планов: set<Место>(t). Образцы (улица, холмы, рынок, порт, дворец, океан, кафе) — L01-coffee/w_sets.js, нужную скопировать и переодеть. */
const SHT = (name, L) => { SHOTS[name] = L.map(([t, draw, cam, o]) => Object.assign({ t, draw, cam: cam || [960, 545, 0.0, 960, 530, 0.06] }, o || {})); WORLD[name] = L[0][1]; DIR[name] = DIR[name] || { grade: ['#ffb060', 0.05] }; };
const Q = sm, seg = (t, a, b) => sm(clamp((t - a) / Math.max(0.01, b - a)));
