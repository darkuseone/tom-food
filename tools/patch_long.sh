#!/usr/bin/env bash
# Точечная правка длинного ролика: перерисовать только окна (целые секунды) и вклеить в готовый build/<эп>/video.mp4, звук не трогать.
#   tools/patch_long.sh <эп> <с>:<длина> [<с>:<длина> …]    # затем сам собирает final.mp4 и chat.mp4 (render_long.sh remix)
set -euo pipefail
cd "$(dirname "$0")/.."
EP=$1; shift; B=build/$EP; mkdir -p "$B/patch"; python3 tools/build_data.py "$EP" > /dev/null
IN=(-i "$B/video.mp4"); F=""; L="0:v"; i=1
for w in "$@"; do
  T=${w%:*}; D=${w#*:}; P="$B/patch/p${T}_$D.mp4"
  python3 tools/mkpage.py "$EP" "$B/film_p" "$T" "$D" > /dev/null
  npx hyperframes render "$B/film_p" -f 30 -q high -w 4 --quiet -o "$P"
  IN+=(-i "$P"); F+="[$i:v]setpts=PTS-STARTPTS+$T/TB[p$i];[$L][p$i]overlay=eof_action=pass:enable='between(t,$T-0.001,$T+$D-0.02)'[v$i];"; L="v$i"; i=$((i+1))
done
ffmpeg -y -v error "${IN[@]}" -filter_complex "${F%;}" -map "[$L]" -c:v libx264 -preset veryfast -crf 13 -pix_fmt yuv420p "$B/video_p.mp4"
mv "$B/video_p.mp4" "$B/video.mp4"
SKIPMIX=1 tools/render_long.sh "$EP" remix
