// Проверка анатомии Тома (владелец, 14.12.2026: «руки не должны удлиняться»).
//   node tools/anatomycheck.cjs <эп>   (страница build/<эп>/film должна быть собрана — check.sh)
// По кадрам (1/15 с) считает расстояние плечо → лапа в локальных координатах Тома (плечи (±64, −232), покой ≈ 96 для ближней руки).
// ⚠, если лапа дальше MAX (175) дольше 0.25 с — рука визуально вытягивается; поднеси предмет ближе или двигай корпус (x/y/s), а не лапу.
// ⚠, если лапа заходит за голову/корпус неестественно близко к плечу (< 30) — рука «схлопывается».
const puppeteer = require('puppeteer-core'); const path = require('path');
(async () => {
  const ep = process.argv[2], film = path.resolve(`build/${ep}/film`), MAX = 175, MIN = 30;
  const b = await puppeteer.launch({ protocolTimeout: 900000, executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + film + '/index.html'); await new Promise(r => setTimeout(r, 500));
  const res = await p.evaluate((MAX, MIN) => {
    const out = [], dt = 1 / 15, st = {}; let worst = { d: 0 };
    const inTr = t => TRANS.some(q => t >= q.t - q.a - 0.05 && t < q.t + q.b + 0.05);
    for (let t = 0.05; t < DUR - 0.2; t += dt) { const i = sceneAt(t), name = SC[i][0], u = t - SC[i][1], P = catPose(name, t, u); if (inTr(t) || P.hidden || (typeof shotAt === 'function' && (shotAt(name, t) || {}).draw)) continue;
      for (const [arm, sh, h] of [['ближняя', [64, -232], P.hand || [82, -138]], ['дальняя', [-64, -232], P.handF || [-82, -140]]]) { const d = Math.hypot(h[0] - sh[0], h[1] - sh[1]), k = name + arm; if (d > worst.d) worst = { d, name, t, arm };
        const bad = d > MAX ? 'long' : d < MIN ? 'short' : null;
        if (bad) { st[k] = st[k] || { t0: t, bad, d, n: 0 }; st[k].n++; st[k].d = bad === 'long' ? Math.max(st[k].d, d) : Math.min(st[k].d, d); st[k].t1 = t; }
        else if (st[k]) { const s = st[k]; if (s.n * dt >= 0.25) out.push(`⚠ РУКА ${s.bad === 'long' ? 'вытянута' : 'схлопнута'}: ${name}, ${arm}, ${s.t0.toFixed(2)}–${s.t1.toFixed(2)} с (плечо→лапа ${s.d | 0} при норме 40–${MAX})`); delete st[k]; } } }
    for (const k in st) { const s = st[k]; if (s.n * dt >= 0.25) out.push(`⚠ РУКА ${s.bad === 'long' ? 'вытянута' : 'схлопнута'}: ${k}, ${s.t0.toFixed(2)}–${s.t1.toFixed(2)} с (${s.d | 0})`); }
    return { out, worst };
  }, MAX, MIN);
  await b.close(); res.out.forEach(l => console.log(l)); console.log(`макс. вылет руки: ${res.worst.d | 0} (${res.worst.name}, ${res.worst.arm}, ${(res.worst.t || 0).toFixed(1)} с)`); console.log(res.out.length ? `anatomy: ${res.out.length} ⚠` : 'anatomy: OK');
})();
