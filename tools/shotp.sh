#!/usr/bin/env bash
# Контрольные кадры длинного ролика в 3 потока: tools/shotp.sh <эп> <папка вывода> t1 t2 … → <вывод>/sheet.jpg (4 в ряд, по времени)
set -euo pipefail; cd "$(dirname "$0")/.."; EP=$1; O=$2; shift 2; rm -rf "$O"; mkdir -p "$O"
python3 tools/build_data.py "$EP" >/dev/null; python3 tools/mkpage.py "$EP" >/dev/null
T=("$@"); for k in 0 1 2; do A=(); for ((i=k; i<${#T[@]}; i+=3)); do A+=("${T[$i]}"); done; [ ${#A[@]} -gt 0 ] && (node tools/shot.cjs "build/$EP/film" "$O/p$k" "${A[@]}" 2>&1 | grep -v "мс/кадр\|^ok" || true) & done; wait
for f in "$O"/p?/t*.png; do n=$(basename "$f" .png); ffmpeg -v error -y -i "$f" -vf "scale=640:-1,drawtext=text='${n#t}':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6" "$O/$(printf %07.2f "${n#t}").jpg"; done
N=$(ls "$O"/*.jpg | wc -l); C=$(( N < 3 ? N : 3 )); ffmpeg -v error -y -pattern_type glob -i "$O/0*.jpg" -vf "tile=${C}x$(( (N + C - 1) / C ))" -frames:v 1 "$O/sheet.jpg"; echo "$O/sheet.jpg ($N)"
