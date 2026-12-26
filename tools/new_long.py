#!/usr/bin/env python3
"""Заготовка длинного ролика 16:9 (правила — скил longform).
  python3 tools/new_long.py L02-tea "Чай" hook,ident,<сцены>,answer,table
Сцены: hook — хук, ident — «Откусим историю!» (без реплик), answer — разгадка, table — финальный разговор; короткая заставка (lion, lionz) добавляется сама.
Создаёт episodes/<эп>/: episode.json (весь гардероб, еда, lib/long*.js), scenes.js, w_z.js (заставка), sound.py, text.txt (реплики без ударений → tools/accent.py), script.md, голос z2 (готовый, не перегенерировать);
lib/long_<Lnn>.js и lib/wardrobe_<Lnn>.js — свои персонажи и костюмы; docs/sources/<эп>.md. Существующие файлы не трогает."""
import json, re, shutil, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent
if len(sys.argv) < 4: sys.exit(__doc__)
ep, dish, names = sys.argv[1], sys.argv[2], [n.strip() for n in sys.argv[3].split(',') if n.strip()]
num, d, L1 = ep.split('-')[0], R / 'episodes' / ep, R / 'episodes/L01-coffee'
if d.exists(): sys.exit(f'{d} уже есть')
(d / 'voice').mkdir(parents=True)
def put(p, s):
    if not p.exists(): p.write_text(s)
put(R / f'lib/long_{num}.js', f'/* {num} «{dish}» — персонажи и предметы длинного ролика. Готовое — long_L01.js (cupF, potF, goatF, shipF, houseF, circleF, scrollF, bubL …) и lib/people.js, если уже есть. */\n')
put(R / f'lib/wardrobe_{num}.js', f'/* {num} «{dish}» — костюмы Тома. Образец — wardrobe_L01.js; готовые — docs/ref-costumes.md. */\n')
lib = R / 'lib'; longs = sorted(p.name for p in lib.glob('long_L*.js')); ward = sorted(p.name for p in lib.glob('wardrobe_*.js'))
worlds = ['props.js', *sorted(p.name for p in lib.glob('food_*.js')), *[w for w in ward if '_L' not in w], *(['people.js'] if (lib / 'people.js').exists() else []), 'long.js', *longs, *[w for w in ward if '_L' in w], 'tom2.js']   # новый Том (26.12.2026) — после всех библиотек
body = [n for n in names if n not in ('ident',)]
json.dump({'num': num, 'city': dish, 'title': 'TODO', 'hook': 'TODO', 'long': True, 'size': [1920, 1080],
           'timeline': {'scene_gap': 0.3, 'line_gap': 0.22, 'tail': 1.2, 'tunnel': 1.4, 'pause': {'ident': 2.6, 'lion': 1.9}, 'beats': {}},
           'voice_tempo': 1.25, 'cap_align': True, 'worlds': worlds + ['w_sets.js'] + [f'w_{n}.js' for n in body] + ['w_z.js'],
           'scenes': [[n, []] for n in names] + [['lion', []], ['lionz', ['z2']]]}, open(d / 'episode.json', 'w'), ensure_ascii=False, indent=1)
src = (L1 / 'scenes.js').read_text().splitlines()
out = [f'/* {num} — {dish} (длинный ролик 16:9): таблички мест, главы, печати. Рисунки — w_<сцена>.js. */', re.sub(r"SUBTITLE = '[^']*'", f"SUBTITLE = 'история: {dish.lower()}'", src[1]),
       'const YR = { ' + ', '.join(f"{n}: ['', '']" for n in names + ['lion', 'lionz']) + ' };']
out += [x for x in src[3:] if not x.startswith(('const CHAPTERS', 'const STAMPS', 'const COUNT', 'const YR'))]
out += ["const CHAPTERS = {};   // сцена: ['ГЛАВА 1', 'НАЗВАНИЕ']", "const STAMPS = [];     // [wtS('ключ', 'слово'), 'ФАКТ' | 'БАЙКА' | 'С ЕГО СЛОВ', x, y]",
        "// const COUNT = { label: '…', max: 3, from: LS('…'), to: LE('…'), hits: [wtS('…', '…')] };   // счётчик справа сверху, если есть что считать"]
(d / 'scenes.js').write_text('\n'.join(out) + '\n')
(d / 'w_sets.js').write_text('/* Декорации, общие для планов: set<Место>(t). Образцы (улица, холмы, рынок, порт, дворец, океан, кафе) — L01-coffee/w_sets.js, нужную скопировать и переодеть. */\n' + '\n'.join((L1 / 'w_sets.js').read_text().splitlines()[1:3]) + '\n')
for n in body: (d / f'w_{n}.js').write_text(f"""/* {n}: планы. SHT(сцена, [[t, рисунок(t, u), [x, y, z, x2, y2, z2], {{bare}}], …]); образец — L01-coffee/w_a.js … w_e.js */
(() => {{
  function {n}_1(t, u) {{ bgL('#ffd86a', '#f08a3a', '#8a2a1a'); lay(1, () => {{ T_(t, {{ expr: 'talk' }}); }}); }}   // TODO
  SHT('{n}', [[S0.{n}, {n}_1, [960, 540, 0, 960, 530, 0.06]]]);
}})();
""")
if 'ident' in names: (d / 'w_z.js').write_text("SHT('ident', [[S0.ident, (t, u) => { bgL('#8a4a1a', '#4a1a08', '#1a0804'); /* TODO: укус + провал во вкус, образец — L01 w_a.js, ident */ }, [960, 540, 0, 960, 540, 0.2], { bare: 1 }]]);\n")
with open(d / 'w_z.js', 'a') as f: f.write("""/* Заставка ≈ 6 с: рык → сразу фраза. Табличку и кольцо украсить под тему (образец — O в L01-coffee/w_e.js: signDeco, ringDeco). */
lionShort({ /* ringDeco: (i, t) => {}, signDeco: t => {} */ });
""")
s = (L1 / 'sound.py').read_text(); a = s.index("    c = lambda n"); head = s[:a]; head = re.sub(r'""".*?"""', f'"""Звук {num} — {dish} (длинный). SFX: (файл, время, дБ). Образец — L01-coffee/sound.py."""', head, count=1, flags=re.S)
(d / 'sound.py').write_text(head + """    c = lambda n, d=0.0: E['cut_' + n] + d                          # начало плана: c('hook1', 0.2); сначала node tools/shotlist.cjs
    sfx = [
        # TODO: ≈ 4 звука на план
        # заставка: прожекторы, рык, табличка
        ('spotlight_clunk', S0['lion'] + 0.1, 5), ('spotlight_clunk', S0['lion'] + 0.3, 4), ('poof_cloth', S0['lion'] + 0.4, -6), ('lion_cat_roar', E['li_roar'] - 0.12, 7), ('wood_bonk', E['li_board'] + 0.35, 1), ('stamp_thud', E['li_board'] + 0.35, -3), ('shimmer', LE('z2') - 0.6, -7),
    ]
    quiet = ()                                                     # планы без взмаха (серьёзное место)
    for k in sorted(E):
        if k.startswith('cut_') and k[4:] not in quiet and not k.startswith('cut_lion'): sfx.append(('whip_whoosh', E[k] - 0.05, -16))
    beds = []                                                      # (луп, от, до) — атмосфера в каждой сцене
    music = [('music_tomnavkus', 0, S0['lion']), ('music_coffee_studio', S0['lion'], DUR)]   # по главам; тихое место — свой трек
    return dict(sfx=[(f, max(0, t), d) for f, t, d in sfx], beds=beds, music=music, lufs=-14)
""")
z = json.load(open(L1 / 'lines.json'))['z2']; json.dump({'z2': z}, open(d / 'lines.json', 'w'), ensure_ascii=False, indent=1); shutil.copy(L1 / 'voice/z2.mp3', d / 'voice/z2.mp3')
(d / 'text.txt').write_text('# «ключ: [тег эмоции] реплика» без ударений. Готово → tools/.ra/bin/python tools/accent.py ' + ep + '\nz2: ' + z.replace('\u0301', '') + '\n')
shutil.copy(L1 / 'cover_code.cjs', d / 'cover_code.cjs')
(d / 'script.md').write_text(f'# {num} · {dish} — сценарий\n\n- **Вопрос ролика:** …? Ответ — в разгадке: …\n- **Нить (что возвращается):** …\n- **Герой-спутник Тома:** …\n- **Критик:** …/10\n\n## 0:00 · Хук\n')
put(R / f'docs/sources/{ep}.md', f'# Источники: {dish} ({ep})\n| факт | источники (2+) |\n|---|---|\n\nОтброшено: —\n')
print('готово:', d, '· реплики раздать по сценам в episode.json → scenes')
