"""Слова субтитров по репликам — для wtw(key, 'слово'): токен ровно как в субтитре, с пунктуацией и кавычками.
  python3 tools/words.py <эп> [ключи...]"""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
if len(sys.argv) < 2: sys.exit(__doc__)
s = (ROOT / 'episodes' / sys.argv[1] / 'data.js').read_text(); i = s.find('const CAPS='); j = s.find(';', i)
caps = json.loads(s[i + 11:j]); keys = set(sys.argv[2:])
cur = None
for c in caps:
    if keys and c['key'] not in keys: continue
    if c['key'] != cur: cur = c['key']; print(f"\n{cur}:", end='')
    print(f"  {c['t0']:.2f} " + ' '.join(repr(w)[1:-1] for w in c['words']), end='')
print()
