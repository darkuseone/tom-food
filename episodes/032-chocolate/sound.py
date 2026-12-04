"""Звук 032 — Шоколад. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (032): chocolate_snap (подпись выпуска — хруст плитки: первый звук, укус, финал), turkey_gobble, bean_pour, cocoa_froth, conch_churn."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: хруст плитки, весы качаются, индюк, бобы сыплются на чашу, счётчик, окно-пирамида, ценник, укус
        ('chocolate_snap', 0.0, -4), ('jaw_chomp', e('hk_ate', 0.1), -10), ('turkey_gobble', e('hk_turkey'), -6), ('wood_bonk', e('hk_turkey', 0.2), -14),
        ('bean_pour', e('hk_bar'), -8), ('quiz_ding', e('hk_100'), -10), ('time_zoom', e('hk_az'), -14), ('mehter_drum', e('hk_az', 0.1), -16), ('cash_register', e('hk_cost'), -12),
        ('chocolate_snap', e('hk_bite'), -4), ('jaw_chomp', e('hk_bite', 0.12), -8),
        # храм: капля-плавка (переход), рассвет, пенистый напиток льётся, горечь, мороз, чили в чашку, табличка перечёркнута
        ('honey_pour', S0['temple'] - 0.3, -10), ('drip_plop', S0['temple'], -8), ('shimmer', e('tp_3000'), -14), ('cocoa_froth', e('tp_drink'), -6), ('cough_gag', e('tp_bitter', 0.1), -14),
        ('freeze_crackle', e('tp_cold'), -10), ('pepper_grind', e('tp_chili'), -10), ('drip_plop', e('tp_chili', 0.3), -10), ('stamp_thud', e('tp_none'), -10), ('pencil_scribble', e('tp_none', 0.1), -12),
        # рынок: монета-ребро (переход), бобы в мешочке, рынок, год, тамаль — один боб, индюк, сто бобов
        ('coin_ring', S0['market'] - 0.3, -8), ('coins_pouch', e('mk_pay'), -8), ('crowd_ooh', e('mk_market'), -20), ('stamp_thud', e('mk_year'), -12), ('dumpling_plop', e('mk_tam'), -10),
        ('coin_ring', e('mk_one'), -8), ('turkey_gobble', e('mk_turk'), -8), ('bean_pour', e('mk_100'), -6), ('cash_register', e('mk_100', 0.3), -14),
        # фальшивки: трещина (переход), лупа, выскребают боб, набивают глиной, шкурка, глина крошится, штамп ФАЛЬШИВКА
        ('rock_knock', S0['fakes'] - 0.3, -8), ('chisel_strike', S0['fakes'] - 0.1, -12), ('quiz_buzz', e('fk_fake'), -14), ('grater_scrape', e('fk_eat'), -10), ('knife_tuk', e('fk_bean'), -10),
        ('mash_squish', e('fk_fill'), -8), ('dough_slap', e('fk_skin'), -10), ('pebbles_pour', e('fk_clay'), -8), ('stamp_thud', e('fk_clay', 0.15), -4),
        # монастырь: свиток (переход), галеон, мешок какао, перец за окно, сахар, корица, мешалка
        ('scroll_unroll', S0['convent'] - 0.3, -8), ('ship_bell', e('cv_sp'), -14), ('boulder_drop', e('cv_took'), -16), ('whip_whoosh', e('cv_pepper'), -8),
        ('salt_shake', e('cv_sugar'), -8), ('spoon_clink', e('cv_sugar', 0.2), -10), ('wood_bonk', e('cv_cin'), -12), ('whisk_beat', e('cv_cin', 0.2), -12),
        # Фрай: пресс-плита (переход), фабрика, льётся шоколад, вывеска, пресс штампует год, грубый хруст, горько
        ('press_thunk', S0['fry'] - 0.2, -6), ('steam_hiss', e('fr_bar'), -14), ('molten_pour', e('fr_pour'), -8), ('stamp_thud', e('fr_fry'), -10), ('press_thunk', e('fr_year'), -6),
        ('rock_knock', e('fr_rough'), -6), ('chocolate_snap', e('fr_rough', 0.05), -8), ('cough_gag', e('fr_bitter'), -12),
        # Петер: молочный водоворот (переход), календарь листается, отметки, канат-блок, банка едет, молоко льётся
        ('vortex_suck', S0['peter'] - 0.3, -10), ('paper_whoosh', e('pt_peter'), -12), ('pencil_scribble', e('pt_seven'), -10), ('clock_tick_heavy', e('pt_soft'), -16),
        ('door_swing', e('pt_took'), -14), ('whip_whoosh', e('pt_took', 0.2), -12), ('can_hiss', e('pt_milk'), -12), ('honey_pour', e('pt_milk', 0.1), -8), ('quiz_ding', e('pt_nes'), -12),
        # ★ конш Линдта (Том-малыш): волна шоколада (переход), тягучий шоколад, табличка, лента, каток трогается, прыжок, дни-ночи
        ('dive_splash', S0['lindt'] - 0.3, -10), ('mash_squish', e('ld_melt'), -10), ('drip_plop', e('ld_melt', 0.4), -10), ('stamp_thud', e('ld_lindt'), -12), ('scroll_unroll', e('ld_leg'), -12),
        ('conch_churn', e('ld_mach'), -4), ('boulder_roll', e('ld_mach', 0.1), -14), ('jelly_wobble', e('ld_mix'), -10), ('tiny_tuk', e('ld_mix', 0.3), -10), ('time_zoom', e('ld_days'), -12), ('clock_tick_heavy', e('ld_days', 0.3), -14),
        # сегодня: плитка ломается на дольки (переход), монета-боб, плитка, булавка на карте, телефон, прячет, горький/молочный
        ('chocolate_snap', S0['today'] - 0.3, -6), ('table_crash', S0['today'] - 0.1, -20), ('coin_ring', e('td_money'), -8), ('chocolate_snap', e('td_bar'), -8), ('shimmer', e('td_forty'), -12),
        ('tiny_tuk', e('td_ci'), -8), ('radio_chime', e('td_send'), -14), ('bag_crinkle', e('td_hide'), -8), ('wood_bonk', e('td_dark'), -10), ('wood_bonk', e('td_milk'), -10), ('cocoa_froth', e('td_milk', 0.2), -18),
        # кнопка: «растопим» — тает и капает, ПОДПИШИСЬ поверх
        ('honey_pour', e('td_melt'), -8), ('drip_plop', e('td_melt', 0.5), -10), ('teleport_pop', DUR - 2.2, -14),
    ]
    beds = [('kitchen_loop', 0, S1['hook']), ('jungle_loop', S0['temple'], S1['temple']), ('bazaar_loop', S0['market'], S1['market']), ('crickets_loop', S0['fakes'], S1['fakes']),
            ('campfire_loop', S0['convent'], S1['convent']), ('factory_loop', S0['fry'], S1['fry']), ('harbor_loop', S0['peter'], S1['peter']),
            ('heavy_water_loop', S0['lindt'], S1['lindt']), ('restaurant_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
