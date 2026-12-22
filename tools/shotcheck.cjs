// Проверка монтажа (владелец, 22.12.2026: «картинка долго висит на одном месте; кадры должны меняться каждые 1,5–3 с»).
//   node tools/shotcheck.cjs <эп>   (страница build/<эп>/film собрана). ⚠ план длиннее 3 с, короче 0.7 с, или средний > 2.4 с.
const puppeteer = require('puppeteer-core'); const path = require('path');
(async () => {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const p = await b.newPage(); await p.goto('file://' + path.resolve(`build/${process.argv[2]}/film`) + '/index.html'); await new Promise(r => setTimeout(r, 500));
  const L = await p.evaluate(() => { const o = []; SC.forEach(([n, a]) => { const S = SHOTS[n] || [], e = S1[n]; const T = [a, ...S.map(s => s.t).filter(t => t > a + 0.05 && t < e)]; T.forEach((t, i) => { const s = shotAt(n, t + 0.001); o.push([n, t, (T[i + 1] ?? e) - t, s && s.draw ? 'вставка' : s && s.cam ? 'крупно' : 'общий']); }); }); return o; });
  await b.close(); let w = 0; const avg = L.reduce((a, q) => a + q[2], 0) / L.length;
  if (process.argv[3]) L.forEach(q => console.log(`${q[1].toFixed(2)}  ${q[2].toFixed(2)} с  ${q[0]} ${q[3]}`));
  L.forEach(q => { if (q[2] > 3 || q[2] < 0.7) { w++; console.log(`⚠ ПЛАН ${q[2] > 3 ? 'висит' : 'мелькает'}: ${q[0]} ${q[1].toFixed(2)} с — ${q[2].toFixed(2)} с (${q[3]})`); } });
  if (avg > 2.4) { w++; console.log('⚠ средний план длиннее 2.4 с'); }
  console.log(`планов ${L.length}, средний ${avg.toFixed(2)} с, вставок ${L.filter(q => q[3] === 'вставка').length}`); console.log(w ? `shotcheck: ${w} ⚠` : 'shotcheck: OK');
})();
