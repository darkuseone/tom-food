# API движка — шпаргалка (читать ВМЕСТО engine/*.js и tom.js)

> Экономия токенов: `engine/tom.js` ≈ 108 КБ, `engine.js` + `core.js` ≈ 25 КБ. Не читать целиком. Здесь всё, что нужно для мира; детали — `grep -n` по имени.

## Холст и время
- Кадр 1080×1920 (`W`, `H`), центр 540/960, пол героя `GY = 1450`. Время `t` — секунды ролика, `u` — от начала сцены. Линия «кипит» по `FRAME` (12/с), движение — 24 к/с.
- Случайность только с зерном: `rng(seed)` → `r()`; `hsh(...числа)` → зерно. «Кипящее» зерно: `rng(hsh(FRAME, k))`, стабильное: `rng(k)`.
- `clamp(x,a=0,b=1)`, `lerp(a,b,k)`, `sm(k)` (smoothstep), `popK(t,t0,d=0.35)` (выскок с отскоком 0→1), `lerpC('#rrggbb','#rrggbb',k)` (props.js).

## Рисование (engine.js)
- `push(x,y,s=1,r=0,fx=1)` / `pop()` — трансформ (толщины линий остаются в экранных px).
- `pencil(pts,{w,col,a,jit,gap:false,pass2:false,taper:false,key})` — карандашная линия. `line(cp,{...,smooth:false})` — через сплайн.
- Формы (контур + заливки): `shape(pts,o)`, `ell(cx,cy,rx,ry,o)`, `blob(cp,o)` (сплайн), `rect(x,y,w,h,o)`, `poly(pts,o)` (core). Опции `o`: `wash` (цвет акварели) `washA`, `fill` (цветной карандаш, дорого), `shade:{gap,a,ang,col}` (штриховка), `line:false`, `w`, `col`, `rot` (для ell). Возвращают `{path, bb}`.
- `hatch(path,bb,{ang,gap,w,col,a,seg})`, `crayon(path,bb,col,o)` — дорого на больших площадях. `wash(path,col,a)`.
- `spline(cp,closed,n)`, `pathOf(pts)`, `bbOf(pts)`, `ellPts(cx,cy,rx,ry,rot,over,n)`.
- `txt(s,x,y,size,{font:'Osw'|'Hand',col,a,align,rot,reveal,bold})` — Osw = Oswald (заголовки), Hand = Caveat (рукопись).

## Сцена, свет, частицы (core.js)
- `lay(z, fn)` — слой на глубине z (1 = план героя; фон 20–40; средние 3–8; передний план 0.5–0.7). Камера `CAM {x,y,z}` задаётся `DIR.cam`.
- `vgrad(y0,y1,[цвета],a)` — вертикальный градиент на всю ширину; `haze(col,a)` — воздух между слоями; `screenFill(col,a,op)`.
- `glow(x,y,r,col,a,op='lighter')`, `rays(x,y,ang,spread,len,col,a,n,t)`, `motes(n,[x0,y0,x1,y1],col,t,seed,{sp,vx,sz,a,tw,add,wob,stretch})` (снег/пыль/пепел/пузыри), `sil(pts,col,a)` (силуэт без линии), `windows(x,y,w,h,cols,rows,seed,on,cA,cB,a)`, `note(s,x,y,t,t0,t1,col,size,rot,arr)` (рукописная заметка со стрелкой).
- `K` — палитра (ink, amber, ember, brick, stone, water, snow, ice, copper, patina, steel…), `shakeAmt(t)`.
- Буферы переходов: `BUF[0/1]`, `renderTo(canvas, fn)`.

## Переходы (episodes/<эп>/transitions.js)
`drawBuf(c,s,cx,cy,a,op,dx,dy,rot)`, `inCircle(cx,cy,R,fn)`, `inPath(path,fn)`, `ringFX(cx,cy,R,t,cols,a)`, `smear(c,dx,dy,n,base)`, `whiteOut(a,'r,g,b')`, `scr(fn)` — рисовать в экранных координатах.
`TRANS_IN[сцена] = { a, b, fx(k, t, A, B), holdA?, runA? }` — k 0→1 за (a+b) с вокруг S0.сцены; A — прошлая сцена, B — эта.

## Том: `tom(o)` (через DIR.pose; ноги в (x,y), рост ≈ 540·s, голова ≈ y−372·s, плечи ≈ [±64,−232])
`x y s rot flip` · `expr expr2 ek` (смешивание эмоций — приходит из act) · `look:[x,y]` (−1…1) · `hand:[x,y]` `handF:[x,y]` (лапы, локальные) · `point` · `walk` (фаза, напр. `t*8`) · `tilt nod squash` · `chatter frost sweat tailUp` · `watchInHand glow spin` (часы) · `prop` + `propAng`/`propAngF` · `noHat noBlink squint` · `outfit` · `light {side, rim}`.
- **Эмоции (14):** neutral talk shock awe smug sideeye annoyed grin laugh scared cold proud suspicious wink.
- **Костюмы:** 001 — puffer miner astro safari fur explorer dutch victorian sailor iron hoodie; 002 — pufferM diver tulup knyaz kolchuga master painter founder hussar metro hoodieM. Новый костюм: запись в `OUTFIT` + ветка в `costume5` (тело) + `hat5` (шапка); параметры костюма: `pin print capTxt boots mail cuff cuffFur cuffGold slash rolled mitt splash soot long gloves collar detail hat` (grep `OF.<имя>`).
- **Реквизит prop:** coin binoc trowel brush spyglass goblet scroll chisel key medal lantern.

## Режиссура выпуска (каркас 002+: scenes.js / direct.js)
- Реестры: `WORLD[n] = (t,u,cat) => {...; lay(1, () => {...; cat();}) }`, `DIR[n] = { outfit, light, grade:[цвет,сила], act:()=>[[t,эмоция],...], pose:(t,u,b)=>Object.assign(b,{...}), cam:()=>[[t,x,y,z,'x'?],...], hud?(t), afterCat?(t,u,P) }`, `TRANS_IN[n]`.
- Время: `S0.n`/`S1.n` (начало/конец сцены), `LS(k)`/`LE(k)`/`LF(k, доля)` (реплика), `WT(k,'слово')` (фрагмент субтитра со словом), `DUR`. Никаких захардкоженных секунд.
- `EV.<сцена>_<событие> = ...` (звук берёт их через `tools/evdump.cjs`), `SHAKES.push([t0, длит, px])`, `KEYW.push('слово.')` (ровно как в субтитрах, с пунктуацией).
- Камера: `'x'` в ключе — экспо-провал (Spider-Verse), скорость даёт линии и RGB-сдвиг. Панч-зум на KEYW — автоматически.
- Безопасная зона площадок: `const SAFE = true;` в scenes.js (с 009) — плашка, карточка, хук и субтитры сами в зоне x 96–984, y 250–1640 (ниже y 900 — левее x 880); `SAFEZ()` в core.js.
- HUD (сам): хук (`hook()` в direct.js, текст из episode.json-идеи), табличка года `YR`, шкала, субтитры y≈1588, «ПОДПИШИСЬ» в последнюю секунду. Голова Тома — вне y 1520–1660; верх y 140–380 — под табличку.
- Флаги scenes.js (с 009, тест v1): `ENDCARD = false` — без «ПОДПИШИСЬ»; `LOOP = 0.4` — последние 0.4 с перетекают в первый кадр хука (`frame()` в direct.js); `timeline.beats {сцена: сек}` в episode.json — немая пауза после реплики сцены (build_data.py).
- Обложка: `w_cover.js` → `COVER = { scene, t, cam:{x,y,z}, pose:{...}, title:[[строка,цвет],...], size (170), ty (440), badge, sub }` → `node tools/cover.cjs <эп>`. Плашка города — под заголовком; Том и локация — в полосе y 240–1680 (сетка 3:4). render.sh вставляет её первым кадром ролика; в чат — отдельным файлом тоже.

## Монтаж: SHOTS (22.12.2026; с 042) — lib/direct.js, лист в episodes/<эп>/cuts.js
- `SHOTS.<сцена> = [{ t, cam?, draw?, bare?, detail? }, …]` по времени. Только `t` — общий план (камера из `DIR`); `cam: [x0,y0,z0, x1,y1,z1]` — другой план той же сцены; `draw(t, u)` — вставка на весь экран вместо мира (`u` — секунды от склейки).
- `bare: 1` — без карточки рецепта и плашек сцены (у вставок всегда); `detail: 1` — крупный план предмета, Том в кадре не требуется.
- Время склеек попадает в `EV.cut_<сцена><n>` → `ev.json` → звук в `sound.py`. Проверка: `node tools/shotcheck.cjs <эп> v`.
- `episode.json`: `voice_tempo` — темп речи (1.18), `cap_align: true` — субтитры по настоящим паузам голоса.

## Инфографика рецепта (владелец, 17.11.2026; с 024) — engine/core.js
- **Шкала ингредиентов слева** (`ingrStrip`, рисует lib/direct.js сам) — только если в scenes.js задан `INGR` (старые выпуски не меняются):
  `const INGR = [[иконка, 'подпись', tAdd, tStrike | null, 'эпоха' | ''], ...];` — сверху вниз = время; иконка выскакивает в tAdd, в tStrike зачёркивается красным крестом.
  Иконки `INGR_ICONS`: borshchevik kvas beet cabbage turnip potato tomato smetana meat onion carrot garlic dill bread kefir bran egg salt — или своя функция `(s, t) => {...}` (квадрат ±30).
  Необязательно: `const INGR_OPT = { x: 96, y0: 712, title: 'СОСТАВ', from: S0.<сцена>, n: 8, rh: 92, w: 122 };` (по умолчанию появляется после хука).
  Раскладка SAFE: x 96–218, y 712–1518 — под карточкой рецепта, над субтитрами; Тома держать x ≥ 560. Время слова в scenes.js — локальный `wtS(k, 'слово')` (props.js с `wtw` грузится позже scenes.js).
- **Инфо-плашка** `infoPlate(t, t0, t1, o)` — крупно справа от карточки (x 470–970, y ≈ 420–640), вызывать из `DIR.<сцена>.hud(t)`:
  `{ kind: 'swap', title, a, b, ia, ib, tb }` — было → стало (tb — когда появляется «стало» и зачёркивается «было»); `{ kind: 'num', title, big, sub, icon }` — число-сувенир (big сам ужимается по ширине);
  `{ kind: 'list', title, rows: [['Польша', 'прозрачный, ушки', '#c0102a'], ...] }` — мини-карта/список. Пример — episodes/024-borsch-chei.

## Инструменты (короткий вывод)
- `tools/check.sh <эп> [t1 t2 …]` — сборка + ошибки + контакт-лист `build/<эп>/shots/sheet.jpg` + мс/кадр одной командой.
- `python3 tools/new_episode.py <NNN-город> "<Город>"` — заготовка выпуска (каркас 002+).
- `python3 tools/libindex.py` → `docs/library.md` — индекс готовых деталей из прошлых миров (что брать за основу).
