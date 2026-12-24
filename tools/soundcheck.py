"""Проверка sound.py до рендера: список звуков собирается, каждый файл есть в assets/sfx, времена внутри ролика. python3 tools/soundcheck.py <эп>
048: ошибка в sound.py всплыла только после рендера картинки."""
import importlib.util, json, pathlib, sys
from types import SimpleNamespace as NS
R = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(R / 'tools'))


def main(ep):
    E = R / 'episodes' / ep
    tl = None
    if tl is None:
        t = json.load(open(E / 'times.json')); ev = json.load(open(E / 'ev.json')); ev = ev.get('EV', ev)
        VO, VD = t['start'], t['dur']; SC = t['SCN']
        tl = NS(EV=ev, VO=VO, VD=VD, DUR=t['DUR'], S0={s[0]: s[1] for s in SC}, S1={s[0]: min(s[2], t['DUR']) for s in SC}, LS=lambda k: VO[k], LE=lambda k: VO[k] + VD[k], LF=lambda k, f: VO[k] + VD[k] * f)
    sp = importlib.util.spec_from_file_location('snd', E / 'sound.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    d = m.sound(tl); have = {p.stem for p in (R / 'assets/sfx').iterdir()}; bad = 0
    for n in sorted({x[0] for x in d['sfx']} | {x[0] for x in d['beds']} | ({x[0] for x in d['music']} if isinstance(d['music'], list) else {d['music']})):
        if n not in have and not list((R / 'assets').rglob(n + '.*')): print('⚠ НЕТ ЗВУКА', n); bad += 1
    for x in d['sfx']:
        if not -0.5 <= x[1] <= tl.DUR: print('⚠ ВНЕ РОЛИКА', x[0], round(x[1], 2)); bad += 1
    print('soundcheck:', f'{bad} ⚠' if bad else f"OK, {len(d['sfx'])} звуков")
    return bad


if __name__ == '__main__':
    sys.exit(1 if main(sys.argv[1]) else 0)
