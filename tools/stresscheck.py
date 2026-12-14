"""Сверка ударений в lines.json с автоматическим акцентуатором (ruaccent, модель с HuggingFace) — владелец, 14.12.2026: «ударение неправильное — слух режет».
  python3 tools/stresscheck.py <эп>          # печатает расхождения: слово | у нас | у модели (омографы модель решает по контексту)
Расхождение — не всегда ошибка (модель путает иностранные слова и имена): реши по словарю (tools/stress.md, Викисловарь, орфоэпический),
подтверждённое «наше» занеси в tools/stress_ok.txt (по строке: слово с ударением), ошибку модели не принимай на веру.
Окружение: tools/setup.sh ставит venv tools/.ra (pip install ruaccent). Первый запуск качает модель (~15 с)."""
import json, re, sys, subprocess, os
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; VENV = ROOT / 'tools/.ra/bin/python'
if sys.prefix == sys.base_prefix and VENV.exists():                    # не в venv → перезапуск в нём
    sys.exit(subprocess.call([str(VENV), __file__] + sys.argv[1:]))
sys.path.insert(0, str(ROOT / 'tools'))
from voicetext import ALT, SAY
ACC = '́'; VOW = 'аеёиоуыэюя'
OK = set(l.strip().lower() for l in open(ROOT / 'tools/stress_ok.txt', encoding='utf8') if l.strip() and not l.startswith('#')) if (ROOT / 'tools/stress_ok.txt').exists() else set()


def stress_idx(w):                                                      # позиция ударной гласной в слове (по нашему U+0301 или «ё»), иначе None
    plain = ''; pos = None
    for ch in w:
        if ch == ACC: pos = len(plain) - 1; continue
        plain += ch
    if pos is None:
        for i, ch in enumerate(plain.lower()):
            if ch == 'ё': pos = i
    return plain, pos


def main(ep):
    from ruaccent import RUAccent
    ra = RUAccent(); ra.load(omograph_model_size='turbo', use_dictionary=True)
    L = json.load(open(ROOT / 'episodes' / ep / 'lines.json')); bad = 0
    for key, text in L.items():
        body = re.sub(r'\[.*?\]\s*', '', ALT.sub(r'\2', text)); ours = re.findall(r"[А-Яа-яЁё\-́]+", body)
        plain = re.sub(ACC, '', body); model = ra.process_all(plain)
        theirs = re.findall(r"[А-Яа-яЁё\-+]+", model)
        if len(theirs) != len(ours): print(f'{key}: слов {len(ours)} ≠ {len(theirs)} у модели — пропуск'); continue
        for o, m in zip(ours, theirs):
            for po, pm in zip(o.split('-'), m.split('-')):
                wo, io = stress_idx(po); wm = pm.replace('+', ''); im = pm.index('+') if '+' in pm else None
                if sum(c in VOW for c in wo.lower()) < 2: continue
                if wo.lower() != wm.lower(): continue
                if io is None: print(f'{key}: НЕТ ударения «{wo}» (модель: {pm})'); bad += 1; continue
                if im is not None and im != io and (po.lower() not in OK):
                    print(f'{key}: «{po}» — у нас {wo[:io+1]}́{wo[io+1:]}, у модели {pm} — проверь по словарю'); bad += 1
    print('ударения: расхождений нет' if not bad else f'ударения: {bad} слов проверить (словарь/Викисловарь), ок-слова → tools/stress_ok.txt')


if __name__ == '__main__':
    main(sys.argv[1]) if len(sys.argv) > 1 else sys.exit(__doc__)
