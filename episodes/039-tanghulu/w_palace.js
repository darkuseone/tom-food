/* 039 — `palace`: «XII век: наложница императора чахнет — и бродячий лекарь прописывает боярышник в сахаре.»
   Опочивальня дворца Сун: за круглым «лунным» окном — сад со сливой в цвету, павильон, туманные горы; красные лаковые колонны, расписные балки,
   шёлковые фонари, ширма с горами, курильница. Слева — ложе под балдахином, бледная наложница на подушке; у изножья два придворных лекаря в чёрных
   шапках качают головами («чахнет»). На «лекарь» слева входит бродячий лекарь: соломенная шляпа, посох с тыквой-горлянкой; на «прописывает» разворачивает
   рецепт. Том — сунский повар у жаровни с котелком сиропа: на «боярышник» поднимает ягоду, на «сахаре» роняет её в сироп — брызги, пар.
   Главный свет — косой солнечный луч из решётчатого окна (пыль в луче) + жаровня. Переход В сцену: кадр хука трескается, как сахарное стекло, осколки осыпаются. */
(() => {
  EV.pl_cent = wtw('s1', 'XII');
  EV.pl_cons = wtw('s1', 'наложница');
  EV.pl_wilt = wtw('s1', 'чахнет');
  EV.pl_doc = wtw('s1', 'лекарь');
  EV.pl_rx = wtw('s1', 'прописывает');
  EV.pl_haw = wtw('s1', 'боярышник');
  EV.pl_sug = wtw('s1', 'сахаре.');
  SHAKES.push([EV.pl_sug + 0.15, 0.1, 3]);
  KEYW.push('чахнет', 'боярышник');
  const docK = t => sm(clamp((t - EV.pl_doc + 0.5) / 1.1)), dropK = t => clamp((t - EV.pl_sug + 0.1) / 0.45);

  function garden(t) {                                                    // за лунным окном: туманные горы, павильон, слива в цвету
    vgrad(200, 1400, ['#cfe0e8', '#f2ead8', '#f8e8d0']);
    for (let i = 0; i < 3; i++) { const m = blob([[-400, 1000], [-100 + i * 300, 640 + i * 60], [200 + i * 300, 760], [500 + i * 260, 600 + i * 70], [1500, 900], [1500, 1100], [-400, 1100]], { wash: ['#a8b8c0', '#8aa0a8', '#6a8a8a'][i], washA: 0.8, w: 1.4, col: '#4a5a5a', key: 39900 + i }); shadeG(m.path, 0, 600, 0, 1000, '#ffffff', 0.3); }
    haze('#f8f0e0', 0.2);
    push(820, 900, 0.7); rect(-150, -60, 300, 120, { wash: '#b83a2a', washA: 1, w: 2, col: '#3a0a04' }); for (let i = 0; i < 6; i++) pencil([[-140 + i * 56, -60], [-140 + i * 56, 60]], { w: 3, col: '#5a1a0a', pass2: false });
    blob([[-220, -60], [-180, -120], [0, -170], [180, -120], [220, -60], [250, -80], [200, -40], [-200, -40], [-250, -80]], { wash: '#3a4a4a', washA: 1, w: 2.4, col: '#0a1414' }); pop();   // павильон
    pencil(spline([[-200, 1200], [80, 1000], [200, 820], [380, 760]], false, 12), { w: 14, col: '#3a2a1a', pass2: false }); pencil(spline([[200, 820], [120, 700], [60, 640]], false, 8), { w: 8, col: '#3a2a1a', pass2: false });
    for (let i = 0; i < 26; i++) { const r = rng(39910 + i); const fx = 40 + r() * 380, fy = 620 + r() * 300; for (let p = 0; p < 5; p++) { const a = p * 1.256; ell(fx + Math.cos(a) * 7, fy + Math.sin(a) * 7, 6, 6, { wash: '#f8c8d8', washA: 1, line: false }); } ell(fx, fy, 3, 3, { wash: '#d84a6a', washA: 1, line: false }); }   // цветы сливы
  }
  function room(t) {                                                      // стена: лунное окно, решётка, колонны, балки с росписью, фонари, ширма, курильница
    ctx.save(); const hole = new Path2D(); hole.rect(-800, 0, 2700, 1900); hole.arc(250, 820, 250, 0, 6.283); ctx.clip(hole, 'evenodd');
    ctx.fillStyle = '#e8d4b0'; ctx.fillRect(-800, 0, 2700, 1900); const wl = rect(-800, 0, 2700, 1900, { wash: '#d8c098', washA: 0.5, line: false }); shadeG(wl.path, -800, 0, 1900, 0, '#6a4a2a', 0.45); hatch(wl.path, wl.bb, { gap: 15, a: 0.08, col: '#6a4a2a', ang: 0.6, key: 39920, w: 1.2 });
    ctx.restore(); pencil(ellPts(250, 820, 252, 252, 0, 0.01, 90), { w: 14, col: '#6a2a14', pass2: false }); pencil(ellPts(250, 820, 266, 266, 0, 0.01, 90), { w: 4, col: '#c89a4a', pass2: false });
    for (let i = 0; i < 6; i++) pencil([[250 - 240 + i * 96, 590], [250 - 240 + i * 96, 1050]].map(([x, y]) => [x, clamp(y, 820 - Math.sqrt(Math.max(0, 250 * 250 - (x - 250) ** 2)), 820 + Math.sqrt(Math.max(0, 250 * 250 - (x - 250) ** 2)))]), { w: 4, col: '#6a2a14', pass2: false });   // решётка окна
    const bm = rect(-800, 100, 2700, 130, { wash: '#2a5a5a', washA: 1, w: 3, col: '#0a1a1a', key: 39921 }); shadeG(bm.path, 0, 100, 0, 230, '#0a1a1a', 0.4);   // расписная балка
    for (let i = 0; i < 16; i++) { const bx = -700 + i * 160; ell(bx, 165, 46, 30, { wash: i % 2 ? '#d8a830' : '#c83a2a', washA: 1, w: 2, col: '#3a1a0a' }); ell(bx, 165, 20, 12, { wash: '#2a8a7a', washA: 1, w: 1.4, col: '#0a2a2a' }); }
    for (const cx of [-120, 620, 1180]) { const c = rect(cx - 40, 230, 80, 1400, { wash: '#a8241e', washA: 1, w: 3, col: '#3a0404', key: 39925 + cx }); shadeG(c.path, cx - 40, 0, cx + 40, 0, '#3a0404', 0.55); pencil([[cx - 20, 240], [cx - 20, 1620]], { w: 6, col: '#ff8a6a', a: 0.25, pass2: false });
      rect(cx - 56, 1560, 112, 70, { wash: '#4a3a2a', washA: 1, w: 2.4, col: '#1a0a04' }); }   // колонны с базами
    for (const lx of [430, 900]) { const sw = Math.sin(t * 1.1 + lx) * 0.04; push(lx, 230, 1, sw); pencil([[0, 0], [0, 90]], { w: 3, col: '#3a1a0a', pass2: false });
      const ln = blob([[-46, 90], [-60, 150], [-46, 210], [46, 210], [60, 150], [46, 90]], { wash: '#e84a2a', washA: 1, w: 2.4, col: '#5a0a04', key: 39930 + lx }); shadeG(ln.path, -60, 0, 60, 0, '#5a0a04', 0.4); for (let k = 0; k < 4; k++) pencil([[-50 + k * 33, 96], [-56 + k * 37, 204]], { w: 1.6, col: '#8a1a0a', a: 0.5, pass2: false });
      rect(-30, 76, 60, 16, { wash: '#d8a830', washA: 1, w: 1.6, col: '#5a3a0a' }); rect(-30, 208, 60, 14, { wash: '#d8a830', washA: 1, w: 1.6, col: '#5a3a0a' }); pencil([[0, 222], [0, 270]], { w: 4, col: '#d8a830', pass2: false }); glow(0, 150, 90, 'rgba(255,170,90,1)', 0.25); pop(); }   // шёлковые фонари
    push(760, 1180, 1); for (let p = 0; p < 4; p++) { const px = -240 + p * 130, sk = p % 2 ? 10 : -10; const pn = poly([[px, -330 + sk], [px + 126, -330 - sk], [px + 126, 120 - sk], [px, 120 + sk]], { wash: '#f4ead0', washA: 1, w: 2.6, col: '#4a2a10', key: 39940 + p }); shadeG(pn.path, px, 0, px + 126, 0, '#8a6a3a', 0.3);
      pencil(spline([[px + 10, 0 + sk], [px + 50, -110], [px + 80, -40], [px + 116, -150]], false, 8), { w: 3, col: '#5a6a6a', a: 0.6, pass2: false }); } pop();   // ширма с горами
    push(-300, 1400, 1); const vs = blob([[-50, 0], [-70, -80], [-40, -170], [-20, -200], [20, -200], [40, -170], [70, -80], [50, 0]], { wash: '#3a6a9a', washA: 1, w: 2.4, col: '#0a1a3a', key: 39950 }); shadeG(vs.path, -70, 0, 70, 0, '#0a1a3a', 0.5); pencil(spline([[-50, -100], [0, -120], [50, -100]], false, 6), { w: 3, col: '#f4f4f4', pass2: false }); pop();   // ваза
  }
  function bed(t) {                                                       // ложе под балдахином, бледная наложница, служанка с веером, лекари у изножья
    const wl = t > EV.pl_wilt - 0.1 && t < EV.pl_doc ? Math.sin((t - EV.pl_wilt) * 10) * 0.08 : 0;
    push(310, 1400, 0.8, 0, -1); rect(-260, -40, 520, 60, { wash: '#6a2a14', washA: 1, w: 2.6, col: '#1a0404', key: 39960 }); for (const lx of [-240, 240]) rect(lx - 14, 20, 28, 80, { wash: '#4a1a0a', washA: 1, w: 2, col: '#1a0404' });
    for (const px of [-250, 250]) { rect(px - 10, -460, 20, 430, { wash: '#6a2a14', washA: 1, w: 2, col: '#1a0404' }); }
    const cn = blob([[-280, -470], [280, -470], [300, -420], [-300, -420]], { wash: '#a8241e', washA: 1, w: 2, col: '#3a0404', key: 39962 }); for (let i = 0; i < 12; i++) ell(-270 + i * 49, -420, 8, 14, { wash: '#d8a830', washA: 1, w: 1, col: '#5a3a0a' });
    for (const sd of [-1, 1]) { const cu = blob([[sd * 290, -420], [sd * 300, -40], [sd * 210, -40], [sd * 250, -260], [sd * 220, -420]], { wash: '#f0c8b8', washA: 0.85, w: 1.6, col: '#8a4a3a', key: 39963 + sd }); hatch(cu.path, cu.bb, { gap: 10, a: 0.18, col: '#a8645a', ang: 1.5, key: 39965 + sd, w: 1.2 }); }   // полог
    const pil = blob([[-230, -60], [-226, -110], [-120, -112], [-116, -60]], { wash: '#f4e8c8', washA: 1, w: 2, col: '#6a4a2a', key: 39967 }); shadeG(pil.path, -230, 0, -116, 0, '#8a6a3a', 0.3);
    push(-170, -120, 1, wl); const fc = ell(0, 0, 40, 46, { wash: '#f2e0d0', washA: 1, w: 2, col: '#6a3a2a' }); shadeG(fc.path, -40, 0, 40, 0, '#c8a890', 0.4); ell(0, -40, 44, 30, { wash: '#1a0e08', washA: 1, w: 1.6, col: '#000' }); ell(14, -66, 20, 18, { wash: '#1a0e08', washA: 1, w: 1.4, col: '#000' });
    pencil([[24, -70], [60, -96]], { w: 3, col: '#d8a830', pass2: false }); ell(62, -98, 6, 6, { wash: '#c8241e', washA: 1, line: false });   // шпилька
    pencil(spline([[-20, 4], [-10, 8], [0, 4]], false, 4), { w: 2, col: '#3a1a0a', pass2: false }); pencil(spline([[8, 4], [18, 8], [26, 4]], false, 4), { w: 2, col: '#3a1a0a', pass2: false }); pencil(spline([[-4, 26], [4, 24], [12, 26]], false, 4), { w: 2, col: '#8a3a3a', pass2: false }); ell(-26, 14, 8, 5, { wash: '#a8c0a8', washA: 0.4, line: false }); pop();   // бледное лицо, глаза закрыты
    const bl = blob([[-130, -70], [-60, -110], [120, -104], [240, -80], [250, -40], [-130, -40]], { wash: '#c8862a', washA: 1, w: 2.2, col: '#4a2a04', key: 39968 }); shadeG(bl.path, -130, -110, 250, -40, '#6a3a04', 0.4); for (let i = 0; i < 6; i++) ell(-90 + i * 60, -76, 14, 8, { wash: '#f0d080', washA: 0.8, w: 1, col: '#8a5a10' });   // шёлковое одеяло
    pop();
  }
  function doctors(t) {                                                   // придворные лекари за ложем качают головами
    for (let i = 0; i < 2; i++) { const shk = t > EV.pl_wilt && t < EV.pl_doc + 0.4 ? Math.sin((t - EV.pl_wilt) * 9 + i) * 0.12 : 0; push(230 + i * 150, 1470, 0.8, shk * 0.3);
      human(0, 0, 1, t, { body: i ? '#2a2a3a' : '#3a2a4a', legs: '#1a1a24', hair: '#1a0e08', face: t > EV.pl_wilt ? 'angry' : 'calm', armL: 'down', armR: i ? 'hold' : 'down', long: 1, seed: 39970 + i, flip: -1, beard: 'long', hat: 'merchant', hatCol: '#1a1a1a' }); pop(); }   // придворные лекари
  }
  function wanderer(t) {                                                  // бродячий лекарь: соломенная шляпа, посох с тыквой-горлянкой, рецепт
    const k = docK(t); if (k <= 0) return; const hx = lerp(-200, 300, k), walk = k < 1 ? Math.sin(t * 9) * 6 : 0, rx = t > EV.pl_rx - 0.1;
    push(hx, 1580 + Math.abs(walk) * 0.5, 0.92); human(0, 0, 1, t, { body: '#8a7a5a', legs: '#4a3a2a', hair: '#3a2a1a', face: rx ? 'smile' : 'calm', armL: 'hold', armR: rx ? 'point' : 'swing', long: 1, seed: 39975, beard: 'long', prop: rx ? 'scroll' : undefined });
    const hy = -322; poly([[-80, hy + 6], [0, hy - 52], [80, hy + 6]], { wash: '#d8b860', washA: 1, w: 2.2, col: '#5a4a10' }); for (let i = 0; i < 6; i++) pencil([[0, hy - 50], [-74 + i * 30, hy + 4]], { w: 1.4, col: '#8a6a20', a: 0.6, pass2: false });   // соломенная шляпа
    pencil([[-66, 10], [-56, -420]], { w: 7, col: '#6a4a1a', pass2: false }); push(-58, -400, 1, Math.sin(t * 3) * 0.08); pencil([[0, 0], [0, 40]], { w: 2, col: '#5a3a10', pass2: false }); gourd(0, 120, 0.6, { key: 39978 }); pop();   // посох с горлянкой
    pop();
  }
  function brazier(t) {                                                   // у ног Тома: бронзовая жаровня на ножках с углями, котелок сиропа, корзинка боярышника, пиала сахара
    push(470, 1610, 0.66); ell(0, 14, 170, 22, { wash: '#000000', washA: 0.3, line: false }); for (const lx of [-70, 0, 70]) pencil([[lx * 0.8, -40], [lx, 10]], { w: 9, col: '#4a3a14', pass2: false });
    const br = blob([[-100, -40], [-110, -100], [110, -100], [100, -40]], { wash: '#8a6a3a', washA: 1, w: 2.4, col: '#2a1a04', key: 39982 }); shadeG(br.path, -110, 0, 110, 0, '#2a1a04', 0.5); for (let i = 0; i < 3; i++) pencil([[-86 + i * 80, -70], [-66 + i * 80, -70]], { w: 3, col: '#d8a830', pass2: false });
    for (let i = 0; i < 7; i++) { const r = rng(39983 + i), fl = 0.6 + 0.4 * Math.sin(t * 7 + i); ell(-75 + i * 25, -102, 12, 7, { wash: lerpC('#3a1a0a', '#ff6a1a', fl * r()), washA: 1, line: false }); } glow(0, -110, 130, 'rgba(255,130,50,1)', 0.32);   // угли
    const pt = blob([[-80, -100], [-90, -190], [90, -190], [80, -100]], { wash: '#4a4a42', washA: 1, w: 2.4, col: '#141410', key: 39990 }); shadeG(pt.path, -90, 0, 90, 0, '#141410', 0.55); ell(0, -190, 90, 17, { wash: '#e8a838', washA: 1, w: 2, col: '#6a3a0a' }); ell(-30, -194, 26, 5, { wash: '#fff0b0', washA: 0.6, line: false });   // котелок сиропа
    for (const sx of [-96, 96]) ell(sx, -170, 10, 16, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#2a2a24' });
    for (let i = 0; i < 6; i++) { const ph = (t * 0.9 + i / 6) % 1; ell(-50 + i * 20 + Math.sin(t + i) * 6, -210 - ph * 160, 16 + ph * 24, 12 + ph * 16, { wash: '#ffffff', washA: 0.25 * (1 - ph), line: false }); }   // пар
    const d = dropK(t); if (d > 0 && d < 1) for (let i = 0; i < 8; i++) { const an = -2.8 + i * 0.35, q = d; ell(Math.cos(an) * 70 * q, -200 + Math.sin(an) * 80 * q + q * q * 90, 7 * (1 - q) + 1, 7 * (1 - q) + 1, { wash: '#f0b040', washA: 0.9, line: false }); }   // брызги сиропа
    pop();
    push(320, 1650, 0.72); const bk = blob([[-56, 0], [-66, -60], [66, -60], [56, 0]], { wash: '#b8904a', washA: 1, w: 2, col: '#4a3010', key: 39992 }); hatch(bk.path, bk.bb, { gap: 7, a: 0.35, col: '#6a4a14', ang: 0.8, key: 39993, w: 1 }); hatch(bk.path, bk.bb, { gap: 7, a: 0.35, col: '#6a4a14', ang: -0.8, key: 39994, w: 1 });
    pencil(spline([[-60, -56], [0, -130], [60, -56]], false, 10), { w: 6, col: '#8a6a2a', pass2: false }); for (let i = 0; i < 9; i++) haw(-44 + (i % 5) * 22, -66 - Math.floor(i / 5) * 16, 13, t, { key: 39995 + i * 3, shell: false }); pop();   // корзинка боярышника
    push(640, 1660, 0.72); const bw = blob([[-46, 0], [-60, -40], [60, -40], [46, 0]], { wash: '#e8e4d8', washA: 1, w: 2, col: '#3a4a6a', key: 40030 }); pencil(spline([[-50, -24], [0, -14], [50, -24]], false, 6), { w: 3, col: '#3a5a9a', pass2: false }); blob([[-50, -40], [-20, -58], [20, -60], [50, -40]], { wash: '#fbf8f0', washA: 1, w: 1.4, col: '#9a9a9a' }); pop();   // пиала сахара
  }
  function front(t) {                                                     // передний план: край шёлкового полога с кистями, ветка сливы, бронзовая курильница с дымом
    const cu = blob([[-300, 0], [-60, 0], [-20, 300], [-90, 900], [-40, 1500], [-300, 1500]], { wash: '#c83a2a', washA: 1, w: 3, col: '#3a0404', key: 40040 }); shadeG(cu.path, -300, 0, -20, 0, '#3a0404', 0.5); hatch(cu.path, cu.bb, { gap: 18, a: 0.2, col: '#5a0a04', ang: 1.5, key: 40041, w: 2 });
    for (let i = 0; i < 3; i++) { const tx = -40 + i * 18, ty = 300 + i * 300; pencil([[tx, ty], [tx, ty + 90]], { w: 3, col: '#d8a830', pass2: false }); for (let k = 0; k < 6; k++) pencil([[tx, ty + 90], [tx - 10 + k * 4, ty + 160]], { w: 2, col: '#d8a830', pass2: false }); ell(tx, ty + 92, 10, 10, { wash: '#d8a830', washA: 1, w: 1, col: '#5a3a0a' }); }
    push(1220, 1960, 1.2); const ic = blob([[-90, 0], [-110, -80], [-70, -150], [70, -150], [110, -80], [90, 0]], { wash: '#6a5a2a', washA: 1, w: 3, col: '#1a1404', key: 40045 }); shadeG(ic.path, -110, 0, 110, 0, '#1a1404', 0.55); for (const lx of [-60, 60]) ell(lx, -150, 14, 30, { wash: '#4a3a14', washA: 1, w: 2, col: '#1a1404' });
    for (let i = 0; i < 4; i++) { const ph = (t * 0.25 + i / 4) % 1; pencil(spline([[0, -160], [Math.sin(t + i) * 40, -260 - ph * 200], [Math.sin(t * 0.7 + i) * 80 - 30, -400 - ph * 300]], false, 10), { w: 10 - ph * 6, col: '#d8d0c8', a: 0.35 * (1 - ph), pass2: false }); } pop();   // дым
    pencil(spline([[1300, 200], [1100, 300], [980, 420]], false, 10), { w: 12, col: '#3a2a1a', pass2: false }); for (let i = 0; i < 8; i++) { const r = rng(40050 + i); const fx = 1000 + r() * 260, fy = 230 + r() * 200; for (let p = 0; p < 5; p++) { const a = p * 1.256; ell(fx + Math.cos(a) * 11, fy + Math.sin(a) * 11, 10, 10, { wash: '#f8c8d8', washA: 1, w: 1, col: '#c86a8a' }); } }
  }
  WORLD.palace = (t, u, cat) => {
    lay(20, () => { garden(t); });
    lay(6, () => { room(t); rays(250, 820, 0.75, 0.32, 1600, 'rgba(255,244,214,1)', 0.16, 6, t); });
    lay(3.5, () => { doctors(t); });
    lay(2.2, () => { bed(t); motes(26, [100, 600, 1100, 1500], '#fff4d8', t, 40060, { sp: 3, sz: 2.6, a: 0.5, wob: 16 }); });
    lay(1.5, () => { wanderer(t); });
    lay(1, () => { const fl = rect(-800, 1500, 2700, 700, { wash: '#8a5a3a', washA: 1, w: 2, col: '#2a1408', key: 40065 }); for (let i = 0; i < 14; i++) pencil([[-800 + i * 200, 1500], [-1300 + i * 260, 2200]], { w: 2, col: '#4a2a14', a: 0.4, pass2: false }); hatch(fl.path, fl.bb, { gap: 30, a: 0.12, col: '#3a1a08', ang: 0.02, key: 40066, w: 2 });
      lightPool(560, 1600, 600, 140, 'rgba(255,214,160,1)', 0.38); brazier(t); cat(); castShadow(820, 1660, 240, 120, 0.4, 0.26); });
    lay(0.7, () => { front(t); moodDark(620, 1050, 640, 1500, '#140604', 0.28); });
  };
  DIR.palace = {
    outfit: 'songCk', light: { side: -1, rim: '#ffd8a0' }, grade: ['#ffcf90', 0.06],
    act: () => [[S0.palace, 'talk'], [EV.pl_wilt, 'scared'], [EV.pl_doc, 'suspicious'], [EV.pl_haw, 'smug'], [EV.pl_sug + 0.2, 'grin']],
    pose: (t, u, b) => { const lift = t > EV.pl_haw - 0.1 && t < EV.pl_sug - 0.05, drop = t > EV.pl_sug - 0.05, sk = Math.sin(t * 6);
      return Object.assign(b, { x: 800, y: 1650, s: 1.15, flip: true, look: lift ? [-0.3, -0.5] : t > EV.pl_doc && t < EV.pl_haw ? [-0.8, 0] : [-0.5, 0.5],
        hand: lift ? [150, -340] : drop ? [190, -250] : [140 + sk * 6, -250], handF: [-110, -210], tailUp: drop }); },
    afterCat: (t, u, P) => { if (t > EV.pl_haw - 0.1 && t < EV.pl_sug + 0.4) { const d = dropK(t), hx = t < EV.pl_sug - 0.05 ? 150 : 190, hy = t < EV.pl_sug - 0.05 ? -340 : -250;   // ягода в лапе → падает в котелок
        const x0 = P.x - hx * P.s, y0 = P.y + hy * P.s - 18; haw(lerp(x0, 470 + (P.x - 800) * 0.4, d), lerp(y0, 1484, d * d), 24, t, { key: 40070, shell: false }); } },
    hud: t => { infoPlate(t, EV.pl_rx, S1.palace - 0.1, { kind: 'list', title: 'РЕЦЕПТ ЛЕКАРЯ', rows: [['боярышник', 'в сахаре', '#c8241e'], ['5–10 ягод', 'перед едой', '#8a5a1a']], y: 520 }); },
    cam: () => [[S0.palace, 600, 1170, 0.25], [EV.pl_doc, 595, 1175, 0.27], [EV.pl_haw, 620, 1190, 0.29], [S1.palace, 630, 1195, 0.3]]
  };
  TRANS_IN.palace = { a: 0.05, b: 0.62, runA: 1, fx(k, t, A, B) {        // кадр хука трескается, как сахарное стекло, и осыпается осколками — под ним дворец Сун
    drawBuf(B, 1.06 - 0.06 * k, 540, 960); const cx0 = 760, cy0 = 980, NX = 5, NY = 8, gw = 1080 / NX, gh = 1920 / NY, rr = rng(40080);
    const V = []; for (let j = 0; j <= NY; j++) { V.push([]); for (let i = 0; i <= NX; i++) { const ed = i === 0 || j === 0 || i === NX || j === NY; V[j].push([i * gw + (ed ? 0 : (rr() - 0.5) * gw * 0.6), j * gh + (ed ? 0 : (rr() - 0.5) * gh * 0.6)]); } }
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) for (let tri = 0; tri < 2; tri++) {
      const P = tri ? [V[j][i], V[j][i + 1], V[j + 1][i + 1]] : [V[j][i], V[j + 1][i + 1], V[j + 1][i]], mx = (P[0][0] + P[1][0] + P[2][0]) / 3, my = (P[0][1] + P[1][1] + P[2][1]) / 3;
      const dist = Math.hypot(mx - cx0, my - cy0) / 1400, q = clamp((k - 0.12 - dist * 0.35) / 0.5), r2 = rng(40100 + j * 20 + i * 2 + tri), dx = (mx - cx0) * 0.25 * q, dy = q * q * 2100, rot = (r2() - 0.5) * 2.4 * q;
      if (q >= 1) continue; const pth = new Path2D(); pth.moveTo(P[0][0], P[0][1]); pth.lineTo(P[1][0], P[1][1]); pth.lineTo(P[2][0], P[2][1]); pth.closePath();
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(mx + dx, my + dy); ctx.rotate(rot); ctx.translate(-mx, -my); ctx.save(); ctx.clip(pth); ctx.drawImage(A, 0, 0); ctx.fillStyle = 'rgba(255,240,220,' + (0.12 + q * 0.25) + ')'; ctx.fill(pth); ctx.restore();
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,' + clamp(k * 6) * 0.85 + ')'; ctx.stroke(pth); ctx.restore(); }
    scr(() => { const g = clamp(1 - k * 3); if (g > 0) glow(cx0, cy0, 260, 'rgba(255,240,210,1)', 0.4 * g); });
  } };
})();
