"""Звук 039 — Танхулу. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (039): sugar_glass_crunch (укус ягоды в сахарном стекле, ASMR), syrup_boil_thick (густой сироп в сотейнике),
balloon_deflate (надувная шпажка сдувается), erhu_sting (подпись эпохи — эрху), shutter_slam_down (ставня лавки с лязгом)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: капля сиропа по стеклу, ХРУСТ — осколки, нырок в лавку, вспышки телефонов, повестка планирует и шлёпается, Том давится, «За что?», укус
        ('glaze_drip', 0.08, -14), ('sugar_glass_crunch', e('hk_crunch', -0.03), -1), ('ice_shatter', e('hk_crunch', 0.08), -10),
        ('whip_whoosh', e('hk_out', -0.1), -10), ('camera_flash', e('hk_out', 0.7), -18), ('paper_whoosh', e('hk_parl', -0.05), -8),
        ('stamp_thud', e('hk_parl', 0.42), -6), ('cough_gag', e('hk_parl', 0.55), -10), ('record_scratch', e('hk_why'), -12),
        ('sugar_glass_crunch', e('hk_bite', 0.08), -3), ('shimmer', e('hk_bite', 0.25), -16),
        # дворец Сун XII: кадр трескается сахарным стеклом и осыпается, эрху, подушка, кашель, лекарь входит (посох), рецепт, ягода, плюх в сироп, пар
        ('ice_shatter', S0['palace'] - 0.08, -6), ('pebbles_pour', S0['palace'] + 0.1, -14), ('erhu_sting', e('pl_cent'), -9),
        ('pillow_poof', e('pl_cons'), -16), ('cough_gag', e('pl_wilt', 0.1), -16), ('door_swing', e('pl_doc', -0.1), -12), ('wood_bonk', e('pl_doc', 0.25), -14),
        ('scroll_unroll', e('pl_rx'), -8), ('syrup_boil_thick', e('pl_haw', -0.6), -14), ('tiny_tuk', e('pl_haw'), -12),
        ('drip_plop', e('pl_sug', 0.1), -5), ('steam_hiss', e('pl_sug', 0.25), -14),
        # архив: кадр сворачивается в свитки, листки-дни, свиток с пляской, свиток по столу, пыль из-под лупы, ПЕЧАТЬ «ЛЕГЕНДА»
        ('scroll_unroll', S0['archive'] - 0.08, -6), ('paper_whoosh', S0['archive'] + 0.12, -12), ('clock_tick_heavy', e('ar_half'), -12),
        *[('paper_whoosh', e('ar_half', 0.15 + i * 0.12), -20) for i in range(4)], ('scroll_unroll', e('ar_well'), -10), ('shimmer', e('ar_well', 0.3), -18),
        ('straw_mat_unroll', e('ar_chron'), -8), ('dust_whoosh', e('ar_none'), -10), ('stamp_thud', e('ar_leg', 0.05), -3), ('quiz_buzz', e('ar_leg', 0.2), -15),
        # Пекин 1900: капля туши расплывается, кисть пишет, гонг эпохи, шпажки, метель гуще — брр, хруст, жаровня чадит — кашель, клубника из рукава
        ('drip_plop', S0['beijing'] - 0.3, -12), ('ink_splat', S0['beijing'] - 0.08, -6), ('pencil_scribble', e('bj_rec'), -14), ('gong_hit', e('bj_1900'), -14),
        ('tiny_tuk', e('bj_stick'), -10), ('bubble_pop_soft', e('bj_grape'), -14), ('tiny_tuk', e('bj_apple'), -12),
        ('wind_gust', e('bj_night', -0.1), -10), ('shiver_brr', e('bj_night', 0.3), -12), ('sugar_glass_crunch', e('bj_bite', 0.05), -3),
        ('fire_flare', e('bj_coal'), -14), ('cough_gag', e('bj_coal', 0.3), -12), ('teleport_pop', e('bj_straw'), -12), ('whip_whoosh', e('bj_straw', 0.1), -16),
        ('quiz_ding', e('bj_new'), -12),
        # ТОМ-МАЛЫШ в ягоде: нырок, съезжает по палочке, приземлился, топ-топ, золотая обводка + выскакивает горлянка, поскальзывается, монетки
        ('vortex_suck', S0['name'] - 0.3, -10), ('bubble_pop_soft', S0['name'], -10), ('ice_slide', e('nm_tang', 0.05), -12), ('wood_bonk', e('nm_land'), -12),
        *[('tiny_tuk', e('nm_sugar', i * 0.18), -16) for i in range(3)], ('shimmer', e('nm_gourd'), -10), ('teleport_pop', e('nm_gourd', 0.5), -12),
        ('ice_slide', e('nm_hulu'), -8), ('wood_bonk', e('nm_hulu', 0.5), -14), ('coins_pouch', e('nm_luck'), -8), ('coin_ring', e('nm_luck', 0.35), -10),
        # кухня: сироп занавесом, ломает пластину стекла, ручка сотейника, стрелка до 150, бульки, окунание, лёд — пар, стеклянный блик
        ('honey_pour', S0['glass'] - 0.3, -8), ('glaze_drip', S0['glass'], -12), ('tiny_tuk', e('gl_crunch'), -14), ('sugar_glass_crunch', e('gl_snap', -0.02), -1),
        ('ice_shatter', e('gl_snap', 0.06), -12), ('spoon_clink', e('gl_sugar'), -14), ('watch_click', e('gl_150'), -14), ('syrup_boil_thick', e('gl_150', 0.1), -6),
        ('quiz_ding', e('gl_deg'), -16), ('honey_pour', e('gl_deg', 0.2), -14), ('freeze_crackle', e('gl_cold'), -8), ('steam_hiss', e('gl_cold', 0.1), -10),
        ('spoon_clink', e('gl_cold', 0.3), -14), ('shimmer', e('gl_glass'), -6), ('goblet_clink', e('gl_glass', 0.2), -14),
        # Сеул 2023: веер шпажек, неон, вспышки телефонов, раскладушки-витрины одна за другой, счётчик 1300+, гаснут — ставни, плашка «было → стало»
        ('whip_whoosh', S0['korea'] - 0.3, -8), *[('tiny_tuk', S0['korea'] - 0.25 + i * 0.1, -18) for i in range(4)], ('electric_zap', e('kr_year'), -18),
        ('camera_flash', e('kr_korea'), -16), ('camera_flash', e('kr_korea', 0.4), -18),
        *[('teleport_pop', e('kr_more') + i * (E['kr_shops'] - E['kr_more']) / 9, -16) for i in range(9)], ('cash_register', e('kr_shops'), -12),
        ('shutter_slam_down', e('kr_before', -0.2), -10), ('wind_gust', e('kr_before', 0.1), -18), ('quiz_buzz', e('kr_less', 0.35), -14),
        # ★ парламент: лист дела загибается, депутаты оборачиваются, ★ печать + вспышки, указывает, кубики сахара на весы, табло, МОЛОТОК
        ('paper_whoosh', S0['parliament'] - 0.3, -6), ('crowd_ooh', e('pa_call'), -18), ('stamp_thud', e('pa_dir'), -4), ('camera_flash', e('pa_dir', 0.1), -10),
        ('camera_flash', e('pa_dir', 0.35), -14), ('crowd_ooh', e('pa_dir', 0.2), -16), ('whip_whoosh', e('pa_stick'), -14),
        *[('tiny_tuk', e('pa_25', 0.05 + i * 0.12), -14) for i in range(6)], ('salt_shake', e('pa_sugar'), -12), ('gavel_bang', e('pa_bang'), -3), ('crowd_ooh', e('pa_bang', 0.2), -16),
        # сегодня: ставни-планки (переход), фонарь, ветер со стаканчиками, шпажка сдувается, ставни через дорогу с лязгом, одна поднимается
        ('shutter_roll', S0['today'] - 0.3, -8), ('watch_click', e('td_half'), -12), ('wind_gust', e('td_half', 0.2), -12), ('balloon_deflate', e('td_pop', -0.05), -4),
        ('shutter_slam_down', e('td_close', -0.4), -8), ('shutter_slam_down', e('td_close', -0.15), -11), ('shutter_slam_down', e('td_more', -0.3), -12),
        ('shutter_roll', e('td_open'), -10),
        # кнопка: плашка команд, поднимает боярышник / клубнику, «пиши», ПОДПИШИСЬ, ХРУСТ — петля в первый кадр
        ('quiz_ding', e('bt_team'), -16), ('tiny_tuk', e('bt_haw'), -10), ('tiny_tuk', e('bt_str'), -10), ('typewriter', e('bt_write'), -14),
        ('teleport_pop', e('bt_sub'), -14), ('sugar_glass_crunch', e('bt_crunch', 0.05), -2),
        ('whip_whoosh', 0.0, -6),   # петля: звучит и на повторе
    ]
    beds = [('restaurant_loop', 0, S1['hook']), ('forest_loop', S0['palace'], S1['palace']), ('crickets_loop', S0['archive'], S1['archive']),
            ('blizzard_loop', S0['beijing'], S1['beijing']), ('cave_drip_loop', S0['name'], S1['name']), ('kitchen_loop', S0['glass'], S1['glass']),
            ('bazaar_loop', S0['korea'], S1['korea']), ('feast_loop', S0['parliament'], S1['parliament']), ('city_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)   # музыка без затухания на стыке, мастер −14 LUFS
