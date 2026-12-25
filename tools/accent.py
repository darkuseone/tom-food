#!/usr/bin/env python3
"""Ударения для большого текста: episodes/<эп>/text.txt (строки «ключ: [тег] реплика», без ударений) → lines.json с U+0301.
  tools/.ra/bin/python tools/accent.py <эп> [ключ …]     # без ключей — все; с ключами — только они (правки остальных сохраняются)
Исправления модели — episodes/<эп>/stress_fix.json {"слово": "сло́во"}. Модель ошибается на именах, омографах и иностранных словах: печать прочитать глазами, спорное — по словарю."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
if len(sys.argv) < 2: sys.exit(__doc__)
d = ROOT / 'episodes' / sys.argv[1]; only = set(sys.argv[2:])
T = dict(re.match(r'(\w+):\s*(.+)', x).groups() for x in (d / 'text.txt').read_text().splitlines() if re.match(r'\w+:\s*\S', x))
FIX = json.load(open(d / 'stress_fix.json')) if (d / 'stress_fix.json').exists() else {}
from ruaccent import RUAccent
ra = RUAccent(); ra.load(omograph_model_size='turbo', use_dictionary=True)
ac = lambda s: re.sub(r'\+(.)', lambda m: m.group(1) + ('' if m.group(1) in 'ёЁ' else '\u0301'), s)
f = d / 'lines.json'; old = json.load(open(f)) if f.exists() else {}; out = {}
def one(m):                                                              # односложные — без ударения; правки
    w = m.group(0); pl = w.replace('\u0301', '')
    if pl.lower() in FIX: x = FIX[pl.lower()]; return x[0].upper() + x[1:] if pl[0].isupper() else x
    return pl if sum(c in 'аеёиоуыэюя' for c in pl.lower()) < 2 else w
for k, s in T.items():
    if only and k not in only and k in old: out[k] = old[k]; continue
    r = ''
    for p in re.split(r'(\[.*?\]\s*|\{[^|]*\||\}|[«»—…])', s):
        if not p or re.match(r'\[|\{|\}|[«»—…]', p) or not re.search('[а-яё]', p.lower()): r += p; continue
        m = re.match(r'(\s*)(.*?)(\s*)$', p, re.S); r += m[1] + ac(ra.process_all(m[2])) + m[3]
    out[k] = re.sub('[А-Яа-яЁё\u0301]+', one, r); print(k + ': ' + out[k])
    if re.sub('\u0301', '', out[k]) != s: print('  ≠ текст изменился, проверить:', k)
json.dump(out, open(f, 'w'), ensure_ascii=False, indent=1)
print(sum(len(re.sub(r'\[.*?\]', '', v)) for v in T.values()), 'знаков,', sum(len(v.split()) for v in T.values()), 'слов')
