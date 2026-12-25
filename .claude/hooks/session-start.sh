#!/usr/bin/env bash
# Старт сессии: печатает в контекст STATUS.md, незаконченную очередь и состояние git; в облаке — фоном ставит окружение (tools/setup.sh).
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
echo "=== STATUS.md (уже прочитан, повторно не открывать) ==="; cat STATUS.md
echo; echo "=== git ==="; echo "ветка: $(git branch --show-current)"; git log --oneline -3 2>/dev/null
n=$(git status --porcelain 2>/dev/null | wc -l); [ "$n" -gt 0 ] && echo "незакоммиченных файлов: $n"
q=$(grep -E '^\| *([0-9]+ *\| *)?[0-9L]+-' docs/week.md 2>/dev/null | grep -viE '(готов|сдан)[^|]*\|? *$' | tail -8); [ -n "$q" ] && { echo "=== не закончено в docs/week.md ==="; echo "$q"; }
echo "=== окружение ==="; [ -n "${ELEVENLABS_API_KEY:-}" ] && echo "ключ ElevenLabs: есть" || echo "ключ ElevenLabs: НЕТ — озвучка не пойдёт, сказать владельцу"
if [ -d node_modules/hyperframes ] && [ -x tools/bin/rhubarb/rhubarb ] && [ -x tools/.ra/bin/python ]; then echo "инструменты: готовы"
elif [ "${CLAUDE_CODE_REMOTE:-}" = true ]; then mkdir -p build; pgrep -f tools/setup.sh >/dev/null || nohup bash tools/setup.sh > build/setup.log 2>&1 < /dev/null &
  echo "инструменты ставятся фоном: build/setup.log (последняя строка «готово»); до озвучки и рендера проверить"
else echo "инструменты не стоят: tools/setup.sh"; fi
exit 0
