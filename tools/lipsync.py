"""Русский липсинк (владелец, 26.12.2026): точное время каждой буквы (ElevenLabs forced alignment) → формы рта → episodes/<эп>/lips/<k>.json.
Rhubarb русского текста не знает и гадает по-английски — остаётся запасным, если API недоступен. Зовётся из prep_voice.py сам.
  python3 tools/lipsync.py <эп> [ключи...]          # папка вывода: LIPS_OUT=…
Формы (VZ в lib/tom2.js): A м/б/п · G ф/в · D а/я · C э/е · B и/ы · E о/ё · F у/ю · H л · S с/з/т/д/н/ц/р · W ш/ж/щ/ч · X молчит. amp — сила: ударение × громкость."""
import json, os, re, subprocess, sys, wave
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent)); from voicetext import spoken
ROOT = Path(__file__).resolve().parent.parent
MAP = {**dict.fromkeys('мбп', 'A'), **dict.fromkeys('фв', 'G'), **dict.fromkeys('ая', 'D'), **dict.fromkeys('эе', 'C'), **dict.fromkeys('иый', 'B'), **dict.fromkeys('оё', 'E'),
       **dict.fromkeys('ую', 'F'), 'л': 'H', **dict.fromkeys('сзтднцр', 'S'), **dict.fromkeys('шжщч', 'W')}      # к г х ь ъ — рот держит форму соседа
VOW = 'аяэеиыоёую'


def plain(raw):                                                          # → текст без тегов и номера ударных букв
    t = re.sub(r'\[.*?\]\s*', '', spoken(raw)); out, st = [], set()
    for ch in t:
        if ch == '\u0301': st.add(len(out) - 1)
        else:
            if ch in 'ёЁ': st.add(len(out))
            out.append(ch)
    s = ''.join(out)
    for m in re.finditer(r'[А-Яа-яЁё]+', s):                             # односложные слова — ударные
        v = [i for i in range(*m.span()) if s[i].lower() in VOW]
        if len(v) == 1: st.add(v[0])
    return s, st


def align(wav, text):
    r = subprocess.run(['curl', '-s', '--fail-with-body', '--max-time', '120', '-K', '-', '-F', f'file=@{wav}', '--form-string', f'text={text}', 'https://api.elevenlabs.io/v1/forced-alignment'],
                       input=f'header = "xi-api-key: {os.environ["ELEVENLABS_API_KEY"]}"', capture_output=True, text=True)
    if r.returncode: raise RuntimeError(r.stdout[:200])
    return json.loads(r.stdout)['characters']


def cues(wav, raw):
    text, st = plain(raw); C = align(wav, text); w = wave.open(str(wav)); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768; dur = len(a) / sr
    rms = lambda p, q: float(np.sqrt(np.mean(a[int(p * sr):max(int(p * sr) + 200, int(q * sr))] ** 2) + 1e-9))
    if ''.join(c['text'] for c in C) != text: st = set()                 # текст разошёлся — без ударений, но со звуками
    ref = np.percentile([rms(c['start'], c['end']) for c in C if c['text'].lower() in VOW] or [0.1], 85); Q = []
    for i, c in enumerate(C):
        ch, p, q = c['text'].lower(), c['start'], c['end']
        if ch in MAP and ch:
            v, amp = MAP[ch], 1.0
            if ch in VOW:
                if st and i not in st: v = 'D' if ch == 'о' else 'B' if ch in 'ея' else v; amp = 0.62     # безударные: о → а, е/я → и
                amp *= min(1.15, 0.62 + 0.45 * rms(p, q) / ref)
            Q.append([p, q, v, round(amp, 2)])
        elif not ch.isalpha() and q - p > 0.13: Q.append([p + 0.05, q - 0.03, 'X', 1])
    if not Q: return []
    for k in range(len(Q) - 1): Q[k][1] = max(Q[k][1], min(Q[k + 1][0], Q[k][1] + 0.12)) if Q[k][2] != 'X' else Q[k + 1][0]
    for k, x in enumerate(Q):                                            # смычки м/б/п и ф/в видны хотя бы 2 кадра (30 к/с)
        need = 0.075 if x[2] == 'A' else 0.065 if x[2] == 'G' else 0
        if x[1] - x[0] < need:
            g = (need - x[1] + x[0]) / 2; x[0] -= g; x[1] += g
            if k: Q[k - 1][1] = min(Q[k - 1][1], x[0])
            if k + 1 < len(Q): Q[k + 1][0] = max(Q[k + 1][0], x[1])
    Q = [x for x in Q if x[1] - x[0] > 0.012]; out = []
    for x in Q:
        if out and out[-1][2] == x[2] and x[2] != 'X': out[-1][1] = x[1]; out[-1][3] = max(out[-1][3], x[3]); continue
        if out and x[0] - out[-1][1] > 0.1: out.append([out[-1][1], x[0], 'X', 1])
        out.append(x)
    if out[0][0] > 0.05: out.insert(0, [0, out[0][0], 'X', 1])
    out.append([min(out[-1][1], dur), dur, 'X', 1])
    return [{'start': round(max(0, p), 3), 'end': round(q, 3), 'value': v, 'amp': m} for p, q, v, m in out]


def main(ep, keys=()):
    L = json.load(open(ROOT / 'episodes' / ep / 'lines.json')); o = Path(os.environ.get('LIPS_OUT') or ROOT / 'episodes' / ep / 'lips'); o.mkdir(parents=True, exist_ok=True)
    from concurrent.futures import ThreadPoolExecutor
    def one(k):
        c = cues(ROOT / 'build' / ep / 'vf' / f'{k}.wav', L[k]); (o / f'{k}.json').write_text(json.dumps({'mouthCues': c})); return k, len(c)
    with ThreadPoolExecutor(4) as p: print('липсинк:', *[f'{k}:{n}' for k, n in p.map(one, [k for k in L if not keys or k in keys])])


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
