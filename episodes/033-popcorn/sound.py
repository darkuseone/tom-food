"""Звук 033 — Попкорн. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (033): popcorn_pop (подпись выпуска — хлопки попкорна), kernel_pop, shutter_roll, magnetron_hum, ticket_rip."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: макро — зерно греется и взрывается хлопьями, хруст, зал кино, экран в сепию, билетёр с фонариком, укус
        ('kernel_pop', 0.0, -4), ('popcorn_pop', 0.15, -10), ('apple_crunch', e('hk_crunch', 0.1), -10), ('film_projector', e('hk_kino'), -14), ('crowd_ooh', e('hk_kino', 0.2), -24),
        ('record_scratch', e('hk_100'), -14), ('time_zoom', e('hk_ago'), -16), ('quiz_buzz', e('hk_no'), -12), ('watch_click', e('hk_no', 0.2), -12),
        ('kernel_pop', e('hk_bite'), -6), ('crunch_crouton', e('hk_bite', 0.1), -6),
        # Перу: песок сыплется (переход), Анды, найденный початок, зёрна лопаются в костре, 6700 лет
        ('grain_pour', S0['peru'] - 0.3, -8), ('seagulls', e('pr_peru'), -18), ('wind_gust', e('pr_peru', 0.2), -16), ('brush_whitewash', e('pr_found'), -10), ('shimmer', e('pr_found', 0.4), -14),
        ('kernel_pop', e('pr_cobs'), -8), ('kernel_pop', e('pr_cobs', 0.35), -10), ('stamp_thud', e('pr_6700'), -10),
        # ★ внутри зерна (Том-малыш): маска-зерно (переход), капля колышется, ртуть ползёт, пар, трещины, БАХ — полёт на хлопье
        ('vortex_suck', S0['kernel'] - 0.3, -10), ('jelly_wobble', e('kn_drop'), -8), ('tiny_tuk', e('kn_kern'), -10), ('steam_hiss', e('kn_180'), -14), ('quiz_ding', e('kn_180', 0.3), -14),
        ('steam_hiss_ol', e('kn_steam'), -8), ('ice_shatter', e('kn_tear'), -14), ('kernel_pop', e('kn_bah'), -2), ('explosion_big', e('kn_bah', 0.02), -16), ('whip_whoosh', e('kn_bah', 0.25), -10),
        # Креторс: клубы пара (переход), год, вывеска, тележка катится, пар, хлопки в тележке, толпа с кульками
        ('steam_hiss_ol', S0['cretors'] - 0.3, -8), ('stamp_thud', e('cr_year'), -12), ('handbell', e('cr_name'), -12), ('coaster_rattle', e('cr_roll'), -14), ('horse_neigh', e('cr_roll', 0.4), -20),
        ('steam_hiss', e('cr_steam'), -12), ('popcorn_pop', e('cr_cart'), -10), ('bag_crinkle', e('cr_street'), -10), ('crowd_cheer', e('cr_street', 0.2), -22),
        # кинодворец: бархатный занавес (переход), билетёр гонит, хруст, мусорит, щётка по коврам
        ('sail_flap', S0['ban'] - 0.3, -10), ('poof_cloth', S0['ban'] - 0.05, -14), ('harpsichord_sting', e('bn_cin'), -16), ('quiz_buzz', e('bn_chase'), -12), ('apple_crunch', e('bn_crunch'), -8),
        ('pebbles_pour', e('bn_litter'), -14), ('crowd_boo', e('bn_litter', 0.2), -24), ('brush_whitewash', e('bn_ruin'), -10), ('cough_gag', e('bn_carpet'), -16),
        # депрессия: газета кружится (переход), лампы мигают, моль из кошелька, кулёк подброшен, монета звенит, руки тянутся
        ('paper_whoosh', S0['depr'] - 0.3, -8), ('paper_whoosh', S0['depr'], -12), ('electric_zap', e('dp_dep'), -18), ('wind_gust', e('dp_dep', 0.1), -16), ('bag_crinkle', e('dp_money'), -14),
        ('bird_flutter', e('dp_none'), -14), ('whip_whoosh', e('dp_bag'), -12), ('bag_crinkle', e('dp_bag', 0.4), -10), ('coin_ring', e('dp_five'), -6), ('coins_pouch', e('dp_cents'), -12),
        # буфет: киноплёнка (переход), монеты у торговца, двери, белый платок, шторка уезжает, аппарат хлопает, очередь
        ('film_projector', S0['stand'] - 0.3, -8), ('coins_pouch', e('st_rich'), -8), ('cash_register', e('st_rich', 0.4), -14), ('door_swing', e('st_door'), -14), ('sail_flap', e('st_give'), -14),
        ('shutter_roll', e('st_open'), -4), ('popcorn_pop', e('st_open', 0.5), -10), ('crowd_cheer', e('st_stand'), -18), ('bell_crack', e('st_stand', 0.05), -24),
        # радар: развёртка (переход), лаборатория, Спенсер, кулёк к рупору, гул магнетрона, взрыв попкорна, ловит хлопья
        ('radio_chime', S0['radar'] - 0.3, -14), ('time_zoom', S0['radar'] - 0.2, -16), ('typewriter', e('rd_year'), -16), ('pencil_scribble', e('rd_spen'), -14), ('bag_crinkle', e('rd_bring'), -10),
        ('magnetron_hum', e('rd_radar'), -2), ('electric_zap', e('rd_radar', 0.3), -14), ('popcorn_pop', e('rd_first'), -4), ('kernel_pop', e('rd_first', 0.05), -6), ('crowd_ooh', e('rd_pop'), -16), ('shimmer', e('rd_micro'), -12),
        # сегодня: разрыв билета (переход), табличка падает, ведро-кубок, билет, рвётся, касса, друг ест, соль/карамель
        ('ticket_rip', S0['today'] - 0.3, -10), ('wood_bonk', e('td_exile', 0.6), -10), ('medal_fanfare', e('td_save'), -16), ('paper_whoosh', e('td_ticket'), -12), ('ticket_rip', e('td_split'), -8),
        ('whip_whoosh', e('td_studio'), -12), ('popcorn_pop', e('td_pop'), -14), ('cash_register', e('td_80'), -8), ('radio_chime', e('td_send'), -14), ('jaw_chomp', e('td_eat'), -10), ('jaw_chomp', e('td_eat', 0.5), -12),
        ('apple_crunch', e('td_before'), -12), ('salt_shake', e('td_salt'), -8), ('honey_pour', e('td_sweet'), -10),
        # кнопка: «хрустнем» — фонтан хлопьев, ПОДПИШИСЬ поверх
        ('crunch_crouton', e('td_crunch'), -6), ('popcorn_pop', e('td_crunch', 0.1), -10), ('teleport_pop', DUR - 2.2, -14),
    ]
    beds = [('restaurant_loop', 0, S1['hook']), ('harbor_loop', S0['peru'], S1['peru']), ('heavy_water_loop', S0['kernel'], S1['kernel']), ('city_loop', S0['cretors'], S1['cretors']),
            ('feast_loop', S0['ban'], S1['ban']), ('city_loop', S0['depr'], S1['depr']), ('restaurant_loop', S0['stand'], S1['stand']),
            ('space_station_loop', S0['radar'], S1['radar']), ('restaurant_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
