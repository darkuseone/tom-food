/* 040 — `gulls` ★: «А физики? «Кварк» они взяли из романа Джойса — там так кричат чайки!»
   Ирландский берег на закате: круглая каменная башня-мартелло на скалах, купальщики у причала, маяк на дальнем мысу, парусник, солнечная дорожка.
   Том-ирландец (кепка, свитер, фартук) на скалах с книгой. На «Кварк» — над книгой всплывают буквы QUARK; на «Джойса» книга светится,
   плашка-цитата «Three quarks for Muster Mark!»; на «кричат» чайки садятся на столб и корзину, Том зажимает ухо; на «чайки!» три чайки
   кричат «КВАРК!» (пузыри), одна выхватывает из корзины ведёрко творога и уносит. Переход В сцену: огромное крыло чайки проносится справа налево и открывает берег. */
(() => {
  EV.gl_phys = wtw('s7', 'физики?');
  EV.gl_kv = wtw('s7', '«Кварк»');
  EV.gl_joyce = wtw('s7', 'Джойса');
  EV.gl_scream = wtw('s7', 'кричат');
  EV.gl_gull = wtw('s7', 'чайки!');
  SHAKES.push([EV.gl_gull + 0.05, 0.14, 5]);
  KEYW.push('«Кварк»', 'Джойса', 'чайки!');
  const SUN = [940, 1000];
  const landK = t => sm(clamp((t - EV.gl_scream + 0.4) / 0.7));            // чайки садятся
  const grabK = t => clamp((t - EV.gl_gull - 0.15) / 1.2);                  // чайка уносит ведёрко

  function sky(t) {                                                         // закатное небо, облака-ленты, солнце у горизонта — главный свет
    vgrad(-300, 1010, ['#5a6a9a', '#b88aa0', '#f4b890', '#ffd8a0']);
    glow(SUN[0], SUN[1], 360, 'rgba(255,200,120,1)', 0.5); ell(SUN[0], SUN[1], 70, 70, { wash: '#fff0c8', washA: 1, line: false });
    rays(SUN[0], SUN[1], -Math.PI / 2, 2.6, 900, 'rgba(255,220,160,1)', 0.12, 11, t);
    for (let i = 0; i < 7; i++) { const r = rng(43100 + i), cx = ((t * (6 + r() * 6) + r() * 2200) % 2400) - 600, cy = 300 + r() * 520; const c = blob([[cx - 220, cy], [cx - 80, cy - 34 - r() * 20], [cx + 120, cy - 22], [cx + 260, cy + 6], [cx + 40, cy + 22]], { wash: cy > 650 ? '#f8c8a8' : '#d8b0c0', washA: 0.75, w: 1, col: '#9a7a9a', a: 0.4, key: 43110 + i }); shadeG(c.path, 0, cy - 30, 0, cy + 20, '#8a6a8a', 0.25); }
    push(860, 1004, 1); const hw = blob([[-500, 0], [-380, -70], [-200, -110], [0, -96], [220, -60], [520, -20], [700, 0]], { wash: '#6a5a7a', washA: 1, w: 1.6, col: '#3a2a4a', key: 43120 }); hatch(hw.path, -500, -110, 1200, 110, 0.6, '#3a2a4a', 0.25, 43121);   // мыс-силуэт
    rect(-200, -150, 22, 60, { wash: '#f4f0e8', washA: 1, w: 1.4, col: '#3a2a4a' }); rect(-204, -160, 30, 12, { wash: '#2a2a2a', washA: 1, line: false }); glow(-189, -152, 60, 'rgba(255,240,180,1)', 0.6 + 0.3 * Math.sin(t * 3));   // маяк
    const bang = t * 1.4; pencil([[-189, -152], [-189 + Math.cos(bang) * 260, -152 + Math.sin(bang) * 30]], { w: 10, col: '#fff4c8', a: 0.25, pass2: false }); pop();
  }
  function sea(t) {                                                         // море: полосы волн, солнечная дорожка-блёстки
    const sw = rect(-800, 1000, 2700, 700, { wash: '#4a6a8a', washA: 1, line: false, key: 43130 }); shadeG(sw.path, 0, 1000, 0, 1500, '#2a3a5a', 0.45);
    for (let i = 0; i < 9; i++) { const y = 1010 + i * i * 6; pencil(spline([[-800, y], [0, y + Math.sin(t + i) * 3], [800, y - 2], [1900, y + 2]], false, 10), { w: 1.4 + i * 0.3, col: '#c8d8e8', a: 0.35, pass2: false }); }
    for (let i = 0; i < 46; i++) { const r = rng(43140 + i), yy = 1006 + r() * r() * 380, wv = 20 + (yy - 1000) * 0.5, xx = SUN[0] + (r() - 0.5) * wv * 2, fl = 0.5 + 0.5 * Math.sin(t * 6 + i * 2.1);
      ell(xx, yy, 6 + (yy - 1000) * 0.06, 1.5 + (yy - 1000) * 0.01, { wash: '#fff0c0', washA: 0.85 * fl, line: false }); }
    push(560, 1000, 0.6); poly([[-60, 0], [60, 0], [44, 22], [-48, 22]], { wash: '#8a3a2a', washA: 1, w: 1.4, col: '#2a0a04' }); pencil([[0, 0], [0, -170]], { w: 3, col: '#2a1a0a', pass2: false });   // парусник качается
    poly([[4, -166], [4, -10], [90 + Math.sin(t) * 6, -14]], { wash: '#f4ece0', washA: 1, w: 1.4, col: '#5a4a3a' }); poly([[-4, -150], [-4, -16], [-70, -18]], { wash: '#e8dcc8', washA: 1, w: 1.2, col: '#5a4a3a' }); pop();
    push(1150, 1012, 0.5); rect(-160, -40, 320, 40, { wash: '#f4f4f4', washA: 1, w: 1.4, col: '#2a2a3a' }); rect(-80, -80, 150, 40, { wash: '#e8e8e8', washA: 1, w: 1.2, col: '#2a2a3a' }); rect(-20, -120, 30, 40, { wash: '#c83a2a', washA: 1, w: 1, col: '#2a2a3a' }); for (let k = 0; k < 6; k++) ell(-130 + k * 50, -20, 7, 7, { wash: '#ffe8a0', washA: 0.9, line: false }); pop();   // паром
  }
  function tower(t) {                                                       // башня-мартелло на скалах, купальщики, рыбак
    push(170, 1180, 1); for (let i = 0; i < 6; i++) { const r = rng(43160 + i); blob([[-300 + i * 110, 0], [-260 + i * 110, -60 - r() * 50], [-200 + i * 110, -40 - r() * 40], [-180 + i * 110, 0]], { wash: '#6a5a50', washA: 1, w: 1.6, col: '#2a1a14', key: 43170 + i }); }   // скалы
    const tw = poly([[-170, -40], [-150, -400], [150, -400], [170, -40]], { wash: '#c8b8a0', washA: 1, w: 2.4, col: '#3a2a1a', key: 43180 }); shadeG(tw.path, -170, 0, 170, 0, '#5a4a3a', 0.5); hatch(tw.path, -170, -400, 340, 360, 0.7, '#5a4a3a', 0.22, 43181);
    for (let r2 = 0; r2 < 8; r2++) for (let c = 0; c < 6; c++) rect(-140 + c * 48 + (r2 % 2) * 24, -390 + r2 * 44, 44, 40, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1, col: '#8a7a64', a: 0.5 });   // кладка
    rect(-172, -430, 344, 34, { wash: '#b8a890', washA: 1, w: 2, col: '#3a2a1a' }); for (let k = 0; k < 7; k++) rect(-166 + k * 50, -460, 30, 32, { wash: '#b8a890', washA: 1, w: 1.6, col: '#3a2a1a' });   // парапет
    rect(-24, -300, 48, 70, { wash: '#3a2a1a', washA: 1, w: 1.6, col: '#1a0a04' }); pencil([[-24, -230], [-90, -40]], { w: 4, col: '#3a2a1a', pass2: false }); pencil([[24, -230], [-40, -40]], { w: 4, col: '#3a2a1a', pass2: false });   // дверь высоко + лестница
    for (let k = 0; k < 6; k++) pencil([[-30 - k * 11, -200 + k * 30], [16 - k * 11, -200 + k * 30]], { w: 3, col: '#3a2a1a', pass2: false });
    pencil([[0, -460], [0, -560]], { w: 3, col: '#3a2a1a', pass2: false }); const fl = Math.sin(t * 5) * 10; poly([[0, -560], [70, -548 + fl * 0.3], [60 + fl, -526], [0, -520]], { wash: '#3a8a4a', washA: 1, w: 1.2, col: '#0a2a0a' });   // вымпел
    pop();
    for (let i = 0; i < 2; i++) { const ph = (t * 0.35 + i * 0.5) % 1, sx = 360 + i * 60, dive = ph < 0.4;   // купальщики прыгают с причала
      if (dive) { const k = ph / 0.4; push(sx + k * 70, 1120 - Math.sin(k * Math.PI) * 120 + k * 30, 0.5, -0.6 + k * 2.4); ell(0, 0, 14, 40, { wash: '#e8b898', washA: 1, w: 1.4, col: '#5a3a2a' }); ell(0, -46, 12, 12, { wash: '#e8b898', washA: 1, w: 1.4, col: '#5a3a2a' }); pop(); }
      else { const k = (ph - 0.4) / 0.6; pencil(ellPts(sx + 70, 1150, 20 + k * 60, 4 + k * 10, 0, 0, 24), { w: 2, col: '#ffffff', a: 0.6 * (1 - k), pass2: false }); } }
    rect(300, 1120, 200, 24, { wash: '#7a6a5a', washA: 1, w: 1.6, col: '#2a1a14' }); for (let k = 0; k < 4; k++) pencil([[310 + k * 60, 1144], [310 + k * 60, 1190]], { w: 5, col: '#3a2a1a', pass2: false });   // причал
  }
  function promenade(t) {                                                   // набережная: перила, фонарь, люди с руками и мимикой
    const pv = rect(-800, 1230, 2700, 26, { wash: '#8a7a6a', washA: 1, w: 1.6, col: '#2a1a14', key: 43200 }); shadeG(pv.path, 0, 1230, 0, 1256, '#3a2a1a', 0.3);
    pencil([[-800, 1150], [1900, 1150]], { w: 5, col: '#3a4a5a', pass2: false }); for (let i = 0; i < 18; i++) pencil([[-700 + i * 140, 1150], [-700 + i * 140, 1230]], { w: 4, col: '#3a4a5a', pass2: false });
    push(120, 1230, 1); pencil([[0, 0], [0, -330]], { w: 8, col: '#2a3a4a', pass2: false }); poly([[-26, -330], [26, -330], [16, -380], [-16, -380]], { wash: '#ffe8a0', washA: 0.85, w: 2, col: '#2a3a4a' }); pop();
    human(250, 1236, 0.95, t, { body: '#3a5a8a', legs: '#2a2a3a', hair: '#c8a060', face: 'smile', armL: 'down', armR: 'hold', seed: 431, look: 1, hat: 'scarf', hatCol: '#c83a4a' });   // дама с собакой
    pencil(spline([[282, 1110], [300, 1170], [352, 1200]], false, 8), { w: 2, col: '#3a2a1a', pass2: false });   // поводок
    push(330, 1236, 0.6); const dg = ell(0, -30, 40, 22, { wash: '#e8d0a8', washA: 1, w: 1.6, col: '#5a3a1a', key: 43210 }); void dg; ell(40, -50, 18, 16, { wash: '#e8d0a8', washA: 1, w: 1.6, col: '#5a3a1a' }); for (let k = 0; k < 4; k++) pencil([[-24 + k * 16, -14], [-24 + k * 16 + Math.sin(t * 8 + k) * 5, 4]], { w: 4, col: '#5a3a1a', pass2: false }); pencil([[-40, -36], [-62, -50 + Math.sin(t * 10) * 8]], { w: 4, col: '#5a3a1a', pass2: false }); pop();
    human(470, 1236, 0.92, t, { body: '#5a6a4a', legs: '#3a3a3a', hair: '#8a8a8a', face: t > EV.gl_scream ? 'shock' : 'calm', armL: t > EV.gl_scream ? 'up' : 'hold', armR: 'down', prop: 'stick', propAng: 0.7, seed: 433, flip: -1, beard: 1, hat: 'cap', hatCol: '#4a3a2a' });   // рыбак
    pencil([[400, 1030], [300, 1000], [210, 1060]], { w: 1.6, col: '#3a3a3a', a: 0.7, pass2: false });   // леска
  }
  function rocks(t) {                                                       // скала под Томом, столб с чайкой, корзина для пикника с ведёрком
    const rk = blob([[-500, 1460], [-200, 1420], [200, 1440], [600, 1410], [1100, 1440], [1500, 1470], [1500, 1900], [-500, 1900]], { wash: '#6a5a4e', washA: 1, w: 2.6, col: '#2a1a10', key: 43220 }); shadeG(rk.path, -500, 0, 1500, 0, '#2a1a10', 0.35); hatch(rk.path, -500, 1410, 2000, 300, 0.6, '#2a1a10', 0.2, 43221);
    for (let i = 0; i < 9; i++) { const r = rng(43230 + i); ell(-300 + i * 180, 1470 + r() * 30, 30 + r() * 30, 10, { wash: '#4a6a3a', washA: 0.7, line: false }); }   // водоросли и мох
    for (let i = 0; i < 6; i++) { const r = rng(43240 + i); ell(-100 + i * 150 + r() * 40, 1490 + r() * 40, 8, 6, { wash: ['#f4e8d8', '#e8c8a8', '#c8d8e8'][i % 3], washA: 1, w: 1, col: '#5a4a3a' }); }   // ракушки
    push(360, 1440, 1); const ps = rect(-22, -200, 44, 210, { wash: '#7a5a3a', washA: 1, w: 2.2, col: '#2a1a0a', key: 43250 }); shadeG(ps.path, -22, 0, 22, 0, '#2a1a0a', 0.4); for (let k = 0; k < 3; k++) pencil(spline([[-22, -150 + k * 50], [0, -144 + k * 50], [22, -150 + k * 50]], false, 6), { w: 3, col: '#c8a878', pass2: false });   // столб с канатом
    pop();
    push(500, 1444, 1); const bk = poly([[-80, -80], [80, -80], [66, 0], [-66, 0]], { wash: '#c8945a', washA: 1, w: 2.2, col: '#4a2a0a', key: 43260 }); shadeG(bk.path, -80, 0, 80, 0, '#4a2a0a', 0.35);   // корзина
    for (let k = 0; k < 5; k++) pencil([[-76 + k * 4, -64 + k * 14], [76 - k * 4, -64 + k * 14]], { w: 2, col: '#7a4a1a', pass2: false }); for (let k = 0; k < 8; k++) pencil([[-70 + k * 20, -80], [-60 + k * 18, 0]], { w: 1.6, col: '#7a4a1a', pass2: false });
    pencil(spline([[-80, -80], [0, -150], [80, -80]], false, 12), { w: 6, col: '#7a4a1a', pass2: false }); rect(-70, -96, 140, 20, { wash: '#e85a4a', washA: 1, w: 1.4, col: '#5a0a0a' }); for (let k = 0; k < 6; k++) rect(-70 + k * 24, -96, 12, 10, { wash: '#ffffff', washA: 1, line: false });   // клетчатая салфетка
    if (grabK(t) <= 0) quarkTub(20, -84, 0.34, t, { key: 43270, label: 'QUARK' }); flatbread(-36, -92, 0.22, t, { key: 43275 }); pop();
  }
  function birds(t) {                                                       // чайки: кружат, садятся, кричат «КВАРК!», одна уносит ведёрко
    for (let i = 0; i < 6; i++) { const r = rng(43300 + i), ph = t * (0.3 + r() * 0.15) + r() * 6, x = 540 + Math.cos(ph) * (260 + r() * 260), y = 760 + Math.sin(ph * 2) * 80 + r() * 200;
      gull(x, y, 0.34 + r() * 0.2, t, { flap: t * (0.9 + r() * 0.4) + i, flip: Math.sin(ph) > 0 ? 1 : -1, key: 43310 + i }); }
    const lk = landK(t), cry = t > EV.gl_gull - 0.05;
    gull(lerp(120, 360, lk), lerp(900, 1238, lk), 0.6, t, { sit: lk > 0.95, cry: cry && Math.sin(t * 14) > -0.3, key: 43320 });   // на столб
    gull(lerp(900, 640, lk), lerp(820, 1010, lk), 0.56, t, { flap: t * 1.3, cry: cry && Math.sin(t * 13 + 1) > -0.3, flip: -1, key: 43321 });   // зависла в воздухе
    const g = grabK(t); if (t > EV.gl_scream) { const gx = g <= 0 ? lerp(230, 470, landK(t)) : lerp(520, 150, g), gy = g <= 0 ? lerp(1050, 1330, landK(t)) : 1330 - Math.sin(g * 1.6) * 520;
      push(gx, gy, 1); if (g > 0) { quarkTub(-6, 50, 0.3, t, { key: 43271, label: 'QUARK', rot: Math.sin(t * 8) * 0.2 }); } pop(); gull(gx, gy, 0.6, t, { flap: t * 1.6, cry: cry, flip: g > 0 ? -1 : 1, key: 43322 }); }
    for (let i = 0; i < 8; i++) { if (t < EV.gl_gull) break; const r = rng(43330 + i), ph = clamp((t - EV.gl_gull - r() * 0.3) / 1.2); push(500 + (r() - 0.5) * 120 + ph * (r() - 0.5) * 200, 1360 - ph * 140, 1, r() * 6 + ph * 4); ell(0, 0, 10, 3, { wash: '#ffffff', washA: 0.9 * (1 - ph), w: 0.8, col: '#8a8a9a' }); pop(); }   // перья
  }
  function bubbles(t) {                                                     // пузыри «КВАРК!» над тремя чайками
    if (t < EV.gl_gull - 0.05) return; const B = [[380, 1110, -0.08, 0], [650, 900, 0.06, 0.12], [460, 990, -0.04, 0.24]];
    B.forEach(([x, y, rot, d], i) => { const k = popK(t, EV.gl_gull - 0.05 + d, 0.35); if (k <= 0) return; push(x, y, k * 0.86, rot); blob([[-96, -40], [96, -40], [100, 30], [20, 30], [0, 58], [-10, 30], [-100, 30]], { wash: '#ffffff', washA: 1, w: 3, col: '#1a1a2a', key: 43340 + i });
      txt('КВАРК!', 0, 6, fitSize('КВАРК!', 48, 'Osw', 170), { font: 'Osw', col: '#c82a2a', align: 'center' }); hudBox('gl_b' + i, -100, -40, 100, 58); pop(); });
  }
  function front(t) {                                                       // передний план: трава-песколюбка по краям, канат с буйком
    for (const [bx, sd] of [[-80, 1], [1120, -1]]) for (let i = 0; i < 14; i++) { const r = rng(43360 + i + (sd > 0 ? 0 : 20)), sway = Math.sin(t * 1.4 + i) * 12; pencil(spline([[bx + i * 14 * sd, 2100], [bx + i * 14 * sd + sway * 0.5 + sd * 10, 1900 - r() * 60], [bx + i * 14 * sd + sway + sd * 30, 1760 - r() * 120]], false, 10), { w: 4, col: i % 2 ? '#8a9a4a' : '#6a7a3a', pass2: false }); }
    push(1060, 1990, 1.1); pencil(spline([[-240, -40], [-120, 0], [0, -10]], false, 12), { w: 8, col: '#c8a878', pass2: false }); const by = ell(0, -10, 46, 40, { wash: '#e85a2a', washA: 1, w: 2.4, col: '#4a1a0a', key: 43380 }); shadeG(by.path, -46, 0, 46, 0, '#4a1a0a', 0.35); rect(-46, -16, 92, 12, { wash: '#ffffff', washA: 1, line: false }); pop();
  }
  WORLD.gulls = (t, u, cat) => {
    lay(20, () => { sky(t); }); lay(9, () => { sea(t); haze('#ffd8b0', 0.1); }); lay(6, () => { tower(t); }); lay(3.4, () => { promenade(t); });
    lay(1.3, () => { rocks(t); }); lay(1.2, () => { birds(t); bubbles(t); });
    lay(1, () => { cat(); castShadow(730, 1660, 250, 150, 0.5, 0.22); });
    lay(0.7, () => { front(t); motes(14, [-200, 600, 1300, 1500], '#fff0d0', t, 43390, { sp: 1.2, sz: 2, a: 0.35, wob: 20 }); });
  };
  DIR.gulls = {
    outfit: 'irT', light: { side: 1, rim: '#ffc890' }, grade: ['#ff9a60', 0.07],
    act: () => [[S0.gulls, 'talk'], [EV.gl_kv, 'smug'], [EV.gl_joyce, 'proud'], [EV.gl_scream, 'annoyed'], [EV.gl_gull, 'shock'], [EV.gl_gull + 0.7, 'laugh']],
    pose: (t, u, b) => { const ear = t > EV.gl_scream && t < EV.gl_gull + 0.5, up = t > EV.gl_joyce - 0.1 && t < EV.gl_scream, grab = t > EV.gl_gull + 0.5;
      return Object.assign(b, { x: 720, y: 1650, s: 1.15, flip: true, look: grab ? [-0.6, -0.35] : ear ? [-0.5, -0.25] : [-0.3, 0],
        hand: up ? [130, -330] : [110, -250], handF: ear ? [-80, -400] : grab ? [-150, -330] : [-90, -210], prop: 'bookP', propAng: up ? -0.3 : 0, tailUp: grab }); },
    afterCat: (t, u, P) => { if (t < EV.gl_kv - 0.05) return; const up = t > EV.gl_joyce - 0.1 && t < EV.gl_scream, hx = P.x - (up ? 130 : 110) * P.s, hy = P.y + (up ? -330 : -250) * P.s;   // буквы QUARK всплывают из книги
      'QUARK'.split('').forEach((ch, i) => { const ph = clamp((t - EV.gl_kv - i * 0.12) / 2.4); if (ph <= 0 || ph >= 1) return; const x = hx - 150 + i * 32 + Math.sin(t * 3 + i) * 10, y = hy - 70 - ph * 240;
        ctx.globalAlpha = Math.sin(ph * Math.PI); txt(ch, x, y, 40, { font: 'Hand', col: '#fff2c0', align: 'center' }); ctx.globalAlpha = 1; });
      if (up) glow(hx, hy - 20, 110, 'rgba(255,230,150,1)', 0.4); },
    hud: t => { infoPlate(t, EV.gl_joyce, S1.gulls - 0.2, { kind: 'list', title: 'ДЖОЙС, «ПОМИНКИ ПО ФИННЕГАНУ», 1939', rows: [['«Three quarks', '', '#2a5a3a'], ['for Muster Mark!»', '', '#2a5a3a']], y: 520 }); },
    cam: () => [[S0.gulls, 560, 1130, 0.26], [EV.gl_joyce, 570, 1150, 0.3], [EV.gl_gull, 560, 1150, 0.32], [S1.gulls, 560, 1150, 0.33]]
  };
  TRANS_IN.gulls = { a: 0.05, b: 0.62, runA: 1, fx(k, t, A, B) {          // огромное крыло чайки проносится справа налево: передний край гладкий, сзади — перья с тёмными концами, за ними берег
    drawBuf(A, 1, 540, 960); const g = sm(clamp(k)), W = 330, ex = lerp(1400, -900, g), edge = y => ex + Math.sin(y / 300 + 1) * 90 + (y - 960) * 0.22;
    const C = new Path2D(); C.moveTo(edge(-100) + W, -100); for (let y = -100; y <= 2020; y += 40) C.lineTo(edge(y) + W, y); C.lineTo(2400, 2020); C.lineTo(2400, -100); C.closePath();
    inPath(C, () => drawBuf(B, lerp(1.08, 1, g), 540, 960));
    scr(() => { const band = []; for (let y = -100; y <= 2020; y += 40) band.push([edge(y), y]); for (let y = 2020; y >= -100; y -= 40) band.push([edge(y) + W * 0.7, y]);
      poly(band, { wash: '#f4f6fa', washA: 1, w: 3, col: '#5a6070' }); for (let r = 0; r < 3; r++) for (let y = -80; y <= 2000; y += 70) { const x = edge(y) + 60 + r * 70; pencil(spline([[x, y - 26], [x + 30, y], [x, y + 26]], false, 6), { w: 2, col: '#b8c0cc', pass2: false }); }   // кроющие перья
      for (let y = -100; y <= 2020; y += 56) { const x = edge(y) + W * 0.62; push(x, y, 1, 0.08); poly([[0, -30], [170, -18], [200, 4], [170, 26], [0, 30]], { wash: '#e4e8ef', washA: 1, w: 2, col: '#5a6070' }); poly([[110, -20], [170, -18], [200, 4], [170, 26], [110, 24]], { wash: '#2a2e38', washA: 1, line: false }); pencil([[0, 0], [180, 4]], { w: 1.6, col: '#8a92a0', pass2: false }); pop(); } }); } };
})();
