---
name: deliver
description: Финальный рендер и сдача выпуска «ТОМ НА ВКУС» — render.sh фоном, проверка final.sh, отправка chat.mp4 + cover.png, файл выкладки, учёт (dishes, STATUS, костюмы), git. Вызывать, когда миры и звук готовы.
---
# Рендер и сдача

1. Рендер фоном (Bash `run_in_background`): `tools/render.sh <эп> > build/<эп>/render.log 2>&1; tail -4 build/<эп>/render.log`. Сам делает build_data, mkpage, dbg, cover, render, mix, final.mp4 (5 Мбит/с), chat.mp4 (H.265 ≤ 29,4 МиБ). Пока идёт — пункты 3–5.
2. До рендера — `python3 tools/qa.py <эп>` без ⚠. После — `tools/final.sh <эп>` → громкость (с 009 — LUFS −14, true peak ≤ −1), длина, старт голоса, размер chat; Read `build/<эп>/final_sheet.jpg` (8 кадров) и с 009 — `build/<эп>/loop.jpg` (конец | начало — стык петли).
3. Тексты выкладки — блок в общий файл очереди `docs/publish-<первый>-<последний>.txt` (формат — `docs/publish-035-041.txt`): TikTok, потом YouTube Shorts; название (1 предложение, эмодзи иногда) / описание 2–3 простых предложения с поисковыми словами и призывом / **ровно 3 хэштега**. Без «часть 2», времени выкладки и упоминания ТОМ-ТУР.
4. Учёт: строка в `docs/dishes.md` «Сделано» (длина, тип хука, структура, финальная фраза, дата) + «Учёт вариаций <эп>» (укус, Том-малыш, переходы, палитра, костюмы); новые костюмы → `docs/ref-costumes.md`; `STATUS.md`; `python3 tools/libindex.py`; новые приёмы → `docs/episode-formula.md`.
5. Git: `final.mp4`, `voice/*.mp3`, `cover.png` — в git, `build/` — нет. Ветка и fast-forward в `main` — `CLAUDE.md` §0; если не ff — `git merge` без перезаписи истории.
6. Владельцу: SendUserFile `build/<эп>/chat.mp4` + `episodes/<эп>/cover.png` → 2–3 строки (сюжет, слабые места честно). Файл выкладки — один раз, после всей очереди; у одиночного ролика — вместе с ним.
