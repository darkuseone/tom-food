// Обложка L01, вторая версия (рисунок без текста, текст — tools/cover_text.cjs): node episodes/L01-coffee/cover_v2.cjs build/L01-coffee/film <out.png> [scene|ref]
const puppeteer = require(require('path').resolve('node_modules/puppeteer-core')), path = require('path'), fs = require('fs');
(async () => { const [film, out, mode = 'scene'] = process.argv.slice(2), b = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] }), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(film) + '/index.html'); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 1200));
  const r = await p.evaluate(mode => { try { const t = 14, INK = '#1a0a1e';
    // объём: радиальная заливка внутри фигуры
    const vol = (path, x, y, r0, r1, stops) => { ctx.save(); ctx.clip(path); const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([q, c]) => g.addColorStop(q, c)); ctx.fillStyle = g; ctx.fillRect(-600, -600, 3200, 2600); ctx.restore(); };
    const fig = (pts, col, w, stops, x, y, r1, key) => { const q = blob(pts, { wash: col, washA: 1, w: 0.1, line: false, key }); vol(q.path, x, y, 0, r1, stops); ctx.save(); ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(q.path); ctx.restore(); return q; };
    const st = (pts, w, col, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); spline(pts, false, 12).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); };
    const el = (x, y, rx, ry, col, rot = 0, w = 0) => { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, 6.3); ctx.fillStyle = col; ctx.fill(); if (w) { ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.stroke(); } ctx.restore(); };
    const rad = (x, y, r, col, op = 'source-over') => { ctx.save(); ctx.globalCompositeOperation = op; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); };
    function guard() {
      // мундир и воротник
      fig([[-120, 1200], [-100, 900], [60, 800], [330, 830], [520, 960], [600, 1200]], '#1c49c4', 15, [[0, '#4a86ff'], [0.5, '#2257d8'], [1, '#0c1c66']], 520, 860, 700, 1);
      fig([[90, 860], [300, 800], [470, 850], [500, 960], [330, 930], [120, 960]], '#d8203a', 13, [[0, '#ff5a5a'], [1, '#8a0a2a']], 460, 860, 380, 2); st([[130, 935], [320, 905], [478, 938]], 12, '#ffd34a');
      // парик: букли
      for (const [x, y, r] of [[-30, 700, 92], [30, 590, 96], [-20, 470, 92], [60, 800, 86], [40, 370, 84]]) { const q = fig(ellPts(x, y, r * 1.25, r, 0, 0, 26), '#f4efff', 11, [[0, '#ffffff'], [0.6, '#cfc4ee'], [1, '#6a58a8']], x + 50, y - 34, r * 1.6, 10 + y); st([[x - 40, y + 14], [x + 6, y - 24], [x + 50, y + 10], [x + 8, y + 32]], 8, '#8a78c0'); }
      // лицо
      const f = fig([[90, 330], [300, 250], [520, 300], [590, 430], [600, 580], [590, 740], [470, 880], [270, 890], [130, 770], [80, 560]], '#ffb98a', 15, [[0, '#ffe0ae'], [0.35, '#ffb983'], [0.75, '#d87850'], [1, '#7a2c48']], 640, 560, 640, 3);
      hatch(f.path, f.bb, { ang: 0.9, gap: 22, w: 3, col: '#7a2c48', a: 0.22 });
      el(250, 690, 84, 54, 'rgba(255,70,60,0.42)', -0.1); st([[190, 850], [320, 892], [450, 868]], 9, '#a04838', 0.8);
      // глаза: прищур на чашку
      for (const [x, y, k] of [[300, 482, 1], [510, 470, 0.86]]) { el(x, y, 82 * k, 62 * k, '#fffdf2', 0, 10); el(x + 40 * k, y + 20 * k, 31 * k, 33 * k, '#3a1608'); el(x + 51 * k, y + 8 * k, 11 * k, 11 * k, '#ffffff');
        const lid = blob([[x - 92 * k, y - 4], [x - 70 * k, y - 66 * k], [x, y - 84 * k], [x + 72 * k, y - 60 * k], [x + 92 * k, y + 8], [x, y - 14 * k]], { wash: '#f09a68', washA: 1, w: 9, col: INK, key: 40 + x }); st([[x - 70 * k, y + 76 * k], [x, y + 92 * k], [x + 66 * k, y + 72 * k]], 7, '#a04838', 0.9); }
      st([[196, 372], [290, 352], [388, 420]], 40, INK); st([[196, 372], [290, 352], [388, 420]], 24, '#f4efff'); st([[448, 418], [520, 350], [588, 372]], 38, INK); st([[448, 418], [520, 350], [588, 372]], 22, '#f4efff'); st([[418, 372], [410, 410], [420, 446]], 8, '#a04838');
      // усы
      const mu = '#fff6e6'; for (const P of [[[520, 740], [400, 720], [260, 760], [130, 690], [180, 830], [340, 872], [500, 830]], [[540, 745], [640, 742], [720, 790], [800, 750], [770, 850], [660, 872], [550, 830]]]) { fig(P, mu, 13, [[0, '#ffffff'], [0.6, '#eadfd6'], [1, '#9a86b0']], 560, 740, 420, P[0][0]); } for (const [a, c] of [[[470, 760], [250, 806]], [[480, 800], [320, 846]], [[590, 770], [740, 806]]]) st([a, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2 + 14], c], 6, '#9a86b0');
      // нос — герой
      const n = fig([[430, 560], [470, 470], [600, 420], [760, 430], [890, 520], [900, 660], [790, 752], [600, 768], [460, 700]], '#ff4a34', 17, [[0, '#ffc09a'], [0.22, '#ff7a55'], [0.55, '#ee3a2c'], [1, '#7a0a2a']], 780, 520, 470, 5);
      hatch(n.path, n.bb, { ang: 0.7, gap: 20, w: 3, col: '#5a0620', a: 0.24 }); for (const [x, y] of [[560, 600], [590, 540], [520, 640], [610, 640], [660, 580], [550, 520]]) el(x, y, 6, 6, 'rgba(110,8,30,0.5)');
      el(800, 700, 62, 36, '#2a0414', -0.5, 9); el(610, 728, 66, 28, '#2a0414', 0.1, 9); st([[520, 660], [548, 720], [530, 760]], 9, '#6a0a22'); el(742, 500, 60, 30, 'rgba(255,255,255,0.92)', 0.25); el(836, 548, 16, 12, 'rgba(255,255,255,0.8)', 0.6);
      // треуголка
      fig([[-140, 330], [-60, 120], [160, -60], [420, -40], [640, 90], [780, 300], [600, 270], [330, 262], [80, 300]], '#1c1c4c', 17, [[0, '#4a55b0'], [0.5, '#23265e'], [1, '#0a0a24']], 560, 60, 760, 6); st([[-110, 306], [80, 270], [330, 232], [600, 240], [752, 280]], 20, '#ffcf3a'); st([[-110, 302], [80, 264], [330, 226], [600, 234]], 6, '#fff3b0');
      el(500, 120, 66, 66, '#d8203a', 0, 11); el(500, 120, 40, 40, '#ffffff', 0, 6); el(500, 120, 18, 18, '#d8203a');
    }
    const f = () => { if (mode === 'ref') { bgL('#f4f4f4', '#f4f4f4', '#f4f4f4'); lay(1, () => { T_(t, { x: 960, y: 1290, s: 2.05, outfit: 'berL', expr: 'scared', look: [-0.6, 0.1], light: { side: 1, rim: '#ffffff' } }); }); return; }
      setBerlin(t); { const cv = ctx.canvas, q = document.createElement('canvas'); q.width = cv.width; q.height = cv.height; q.getContext('2d').drawImage(cv, 0, 0); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'blur(7px)'; ctx.drawImage(q, 0, 0); ctx.restore(); } ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#40308e'; ctx.fillRect(0, 0, 9999, 9999); ctx.restore();
      lay(1, () => { rad(1320, 640, 900, 'rgba(255,140,40,0.75)', 'screen'); rad(1220, 820, 620, 'rgba(255,214,110,0.8)', 'screen'); });
      lay(1, () => { guard();
        // Том отдельным слоем: светлее, с тёплым контуром-наклейкой
        { const cv = ctx.canvas, cp = () => { const q = document.createElement('canvas'); q.width = cv.width; q.height = cv.height; q.getContext('2d').drawImage(cv, 0, 0); return q; }, put = (q, fl) => { ctx.filter = fl || 'none'; ctx.drawImage(q, 0, 0); };
          const A = cp(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.restore();
          T_(t, { x: 1500, y: 1500, s: 2.55, outfit: 'berL', expr: 'scared', look: [-0.95, 0.0], light: { side: -1, rim: '#ffd27a' }, hand: [-96, -150], vis: { open: 0.2, wid: 1.1, round: 0, teeth: 1 }, sweat: 1, chatter: 1, tilt: 0.06 });
          const B = cp(), k = cv.width / 1920; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); put(A); const o = 5 * k; put(B, `drop-shadow(${o}px 0 0 #1a0a1e) drop-shadow(-${o}px 0 0 #1a0a1e) drop-shadow(0 ${o}px 0 #1a0a1e) drop-shadow(0 -${o}px 0 #1a0a1e) drop-shadow(0 0 ${26 * k}px rgba(255,170,60,0.95))`); put(B, 'brightness(1.16) saturate(1.28) contrast(1.05)'); ctx.restore(); }
        // чашка, прижатая к груди; пар уходит в ноздрю
        for (const [w, c, a] of [[74, '#ffb45a', 0.35], [46, '#ffe9c0', 0.7], [22, '#ffffff', 0.95]]) { st([[1130, 800], [1080, 700], [1150, 620], [1050, 560], [980, 640], [900, 690], [830, 700]], w, c, a); } for (const [w, c, a] of [[40, '#ffcf8a', 0.4], [18, '#ffffff', 0.85]]) st([[1230, 800], [1260, 690], [1180, 640], [1220, 540], [1120, 480], [1000, 560], [900, 650]], w, c, a);
        push(1210, 880, 1.5, -0.06); cupF(0, 0, 1, t, { face: 'shock', saucer: 0, steam: 0, look: [-1, -0.3] }); pop();
        for (const [x, y, r] of [[1052, 985, -0.5], [1372, 985, 0.5]]) { ctx.save(); ctx.filter = 'brightness(1.4) saturate(1.35)'; push(x, y, 1); cPaw(0, 0, 1.0, r, '#5a98d8', 85001 + x); pop(); ctx.restore(); }
      });
      lay(1, () => { ctx.save(); const g = ctx.createLinearGradient(0, 760, 0, 1080); g.addColorStop(0, 'rgba(14,4,40,0)'); g.addColorStop(1, 'rgba(14,4,40,0.55)'); ctx.fillStyle = g; ctx.fillRect(-300, 760, 2600, 500); ctx.restore(); }); };
    for (const k in SHOTS) SHOTS[k] = [{ t: 0, draw: f, cam: [960, 540, 0, 960, 540, 0], bare: 1, nohud: 1 }]; for (const k in WORLD) WORLD[k] = f; CAPS.length = 0; VIS_ = 0; lastFr = -1; draw(t); return document.getElementById('c').toDataURL('image/png'); } catch (e) { return 'ERR ' + e.message + e.stack.split('\n').slice(1, 3); } }, mode);
  await b.close(); if (r.startsWith('ERR')) return console.log(r); fs.writeFileSync(out, Buffer.from(r.split(',')[1], 'base64')); console.log('→', out); })();
