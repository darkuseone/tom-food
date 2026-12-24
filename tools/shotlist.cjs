/* Длинный ролик: список планов (сцена, №, начало, длина) → episodes/<эп>/ev.json (EV.cut_*) и отчёт о затянутых планах. node tools/shotlist.cjs <эп> */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), ep = process.argv[2];
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('console', m => m.type() === 'error' && console.log(m.text())); p.on('pageerror', e => console.log('ОШИБКА', e.message));
  await p.goto('file://' + path.resolve(`build/${ep}/film/index.html`)); await p.waitForTimeout(2500);
  const r = await p.evaluate(() => ({ EV, S: Object.entries(SHOTS).map(([k, v]) => [k, S0[k], S1[k], v.map(x => x.t)]) })); await b.close();
  const E = { ...r.EV }, all = []; for (const [k, a, e, v] of r.S) v.forEach((t, i) => { E[`cut_${k}${i}`] = t; all.push([k + i, t, (v[i + 1] ?? e) - t]); });
  fs.writeFileSync(`episodes/${ep}/ev.json`, JSON.stringify({ EV: E })); all.sort((a, b) => a[1] - b[1]); const d = all.map(x => x[2]);
  console.log(`планов ${all.length}, средняя ${(d.reduce((a, b) => a + b, 0) / d.length).toFixed(2)} с`); console.log('длиннее 7,5 с:', all.filter(x => x[2] > 7.5).map(x => `${x[0]} ${x[1].toFixed(1)} (${x[2].toFixed(1)})`).join(', ')); console.log('короче 1,2 с:', all.filter(x => x[2] < 1.2).map(x => `${x[0]} (${x[2].toFixed(2)})`).join(', ')); console.log(all.map(x => `${x[0]} ${x[1].toFixed(1)}`).join(' | ')); })();
