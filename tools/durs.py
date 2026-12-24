"""Пересчёт episodes/<эп>/durs.json по готовым wav (после параллельного prep_voice).  python3 tools/durs.py <эп>"""
import json, subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent; ep = sys.argv[1]; L = json.load(open(R / f'episodes/{ep}/lines.json'))
D = {k: round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(R / f'build/{ep}/vf/{k}.wav')], capture_output=True, text=True).stdout), 6) for k in L}
json.dump(D, open(R / f'episodes/{ep}/durs.json', 'w')); print(len(D), 'реплик', round(sum(D.values()), 1), 'с')
