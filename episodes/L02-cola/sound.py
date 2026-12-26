"""Звук L02 — Кока-кола (длинный). SFX: (файл, время, дБ). Образец — L01-coffee/sound.py."""
import json, re
from pathlib import Path


def sound(T):
    E, S0, S1, LS, LE, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LE, T.LF, T.DUR
    caps = json.loads(re.search(r'const CAPS=(.*);', (Path(__file__).parent / 'data.js').read_text()).group(1))
    nm = lambda x: re.sub(r'[^а-яёa-z0-9-]', '', x.lower())
    def w(k, s, d=0.0):                                            # начало слова, как wtS в scenes.js
        c = next((c for c in caps if c['key'] == k and any(nm(x) == nm(s) for x in c['words'])), None) or next((c for c in caps if c['key'] == k and any(nm(x).startswith(nm(s)) for x in c['words'])), None)
        if not c: print('нет слова', k, s); return LS(k) + d
        i = next(i for i, x in enumerate(c['words']) if nm(x).startswith(nm(s))); L = [len(x) + 1 for x in c['words']]
        return c['t0'] + (c['t1'] - c['t0']) * sum(L[:i]) / sum(L) + d
    c = lambda n, d=0.0: E['cut_' + n] + d                          # начало плана: c('hook1', 0.2); сначала node tools/shotlist.cjs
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
