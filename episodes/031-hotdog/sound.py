"""Звук 031 — Хот-дог. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (031): calliope_sting (подпись выпуска — паровой каллиоп Кони-Айленда: первый звук, разгадка, финал), dachshund_yap, chalk_write, horse_neigh."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: каллиоп, шкворчание, горчица рисует зигзаг, неон, такса тявкает, булка поднимается, галочка, «?», укус
        ('calliope_sting', 0.0, -6), ('sausage_fry', 0.1, -10), ('ketchup_squirt', 0.3, -6), ('neon_buzz', e('hk_hd'), -10), ('electric_zap', e('hk_dog'), -14), ('dachshund_yap', e('hk_dog', 0.15), -6), ('bread_tear', e('hk_check'), -10), ('quiz_ding', e('hk_none', 0.2), -12), ('dachshund_yap', e('hk_none', 0.4), -14), ('ketchup_squirt', e('hk_q'), -10), ('fry_crunch', e('hk_bite'), -6), ('jaw_chomp', e('hk_bite', 0.1), -8),
        # Франкфурт/Вена: булка-створки (переход), связка падает, вывески, дым, вальс, указатель вертится
        ('bread_tear', S0['frank'] - 0.3, -8), ('sausage_slice', e('fr_saus'), -8), ('wood_bonk', e('fr_saus', 0.1), -12), ('stamp_thud', e('fr_frank'), -10), ('whip_whoosh', e('fr_frank', 0.1), -14), ('zither_sting', e('fr_wien'), -14), ('stamp_thud', e('fr_wien', 0.1), -12), ('watch_click', e('fr_vienna'), -10),
        # Кони-Айленд: колесо (переход), волна, чайки, табличка, колокольчик, котёл, булка летит, тележка катится
        ('coaster_rattle', S0['coney'] - 0.3, -14), ('dive_splash', e('cn_year'), -14), ('seagulls', e('cn_year', 0.2), -16), ('wood_bonk', e('cn_coney'), -10), ('handbell', e('cn_felt'), -8), ('steam_hiss', e('cn_saus'), -10), ('whip_whoosh', e('cn_bun'), -10), ('crowd_cheer', e('cn_bun', 0.6), -20), ('train_rush', e('cn_cart'), -24),
        # легенда: мяч (переход), выкрик разносчика, карандаш, табличка, такса рисуется, подпись, толпа, мяч летит
        ('whip_whoosh', S0['myth'] - 0.25, -8), ('scroll_unroll', e('my_leg'), -10), ('pencil_scribble', e('my_art'), -8), ('stamp_thud', e('my_dorg'), -12), ('pencil_scribble', e('my_dog'), -6), ('dachshund_yap', e('my_bun'), -12), ('pencil_scribble', e('my_sign'), -6), ('crowd_cheer', e('my_hd'), -12), ('wood_bonk', e('my_hd', 0.1), -12),
        # архив: газета рвётся (переход), подшивка хлопает, рамка «?», ящики пустые, штамп, фото, поезд по нитке, календарь
        ('cloth_rip', S0['debunk'] - 0.3, -8), ('paper_whoosh', e('db_no'), -10), ('quiz_buzz', e('db_pic'), -12), ('table_crash', e('db_nf'), -18), ('stamp_thud', e('db_nf', 0.2), -6), ('knife_tuk', e('db_dorg'), -10), ('train_rush', e('db_came'), -16), ('stamp_thud', e('db_1903'), -6), ('pencil_scribble', e('db_1903', 0.15), -10),
        # Том-малыш в хот-доге: сплющивание (переход), шаги по сосиске, флажки, монеты, нож, горка
        ('jelly_wobble', S0['nathan'] - 0.3, -10), ('tiny_tuk', e('nt_year'), -10), ('tiny_tuk', e('nt_work'), -10), ('cash_register', e('nt_nat'), -12), ('coin_ring', e('nt_five', 0.2), -6), ('coin_ring', e('nt_five', 0.35), -8), ('coin_ring', e('nt_five', 0.5), -10), ('coins_pouch', e('nt_cent'), -8), ('knife_chop', e('nt_half'), -4), ('whip_whoosh', e('nt_cheap'), -10), ('crowd_ooh', e('nt_cheap', 0.3), -18),
        # ★ Йель: вымпел (переход), вымпелы, «ГАВ!», хохот, табличка, фургон, лошадь, сосиски, мел DOG WAGON, лай студентов, каллиоп-разгадка
        ('sail_flap', S0['yale'] - 0.3, -10), ('sail_flap', e('yl_stud'), -12), ('dachshund_yap', e('yl_joke'), -8), ('crowd_cheer', e('yl_joke', 0.2), -18), ('stamp_thud', e('yl_yale'), -12), ('horse_neigh', e('yl_wagon'), -10), ('sausage_slice', e('yl_saus'), -10), ('chalk_write', e('yl_dog'), -4), ('calliope_sting', e('yl_dog', 0.2), -12), ('dachshund_yap', e('yl_dog', 0.6), -12),
        # вердикт: жалюзи хот-догов (переход), ахают, молоток, свиток, флаг, табло крутится, салют, дождь хот-догов
        ('whip_whoosh', S0['verdict'] - 0.3, -10), ('crowd_ooh', e('vd_meat'), -12), ('gavel_bang', e('vd_name'), -4), ('stamp_thud', e('vd_name', 0.1), -8), ('dachshund_yap', e('vd_name', 0.3), -12), ('medal_fanfare', e('vd_usa'), -16), ('shimmer', e('vd_summer'), -12), ('typewriter', e('vd_7'), -10), ('fireworks', e('vd_bn'), -10), ('crowd_cheer', e('vd_bn', 0.1), -14),
        # сегодня: обёртка (переход), телефон, ам-ам, горчица/кетчуп
        ('bag_crinkle', S0['today'] - 0.3, -8), ('radio_chime', e('td_send'), -14), ('fry_crunch', e('td_two'), -8), ('fry_crunch', e('td_bites'), -6), ('jaw_chomp', e('td_bites', 0.15), -10), ('ketchup_squirt', e('td_must'), -8), ('ketchup_blop', e('td_ketch'), -6),
        # кнопка: «пиши», шуршание обёртки на «завернём», ПОДПИШИСЬ поверх
        ('pencil_scribble', e('td_write'), -12), ('bag_crinkle', e('td_wrap'), -6), ('teleport_pop', DUR - 2.2, -14),
    ]
    beds = [('city_loop', 0, S1['hook']), ('bazaar_loop', S0['frank'], S1['frank']), ('harbor_loop', S0['coney'], S1['coney']), ('feast_loop', S0['myth'], S1['myth']),
            ('cabin_loop', S0['debunk'], S1['debunk']), ('sizzle_loop', S0['nathan'], S1['nathan']), ('crickets_loop', S0['yale'], S1['yale']),
            ('bazaar_loop', S0['verdict'], S1['verdict']), ('harbor_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
