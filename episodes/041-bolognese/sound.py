"""Звук 041 — Спагетти болоньезе. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (041): ragu_blop (густое рагу булькает, ASMR), spaghetti_slurp (макаронину втягивают со шлепком соуса),
vault_door (дверь сейфа Торговой палаты), wave_crash (океанская волна — переход на лайнер)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: макро — рагу БУЛЬКАЕТ, вилка накручивает, снег пармезана; гнездо в камеру — пролёт в ночную Болонью; газета; штамп FAKE; прищур; втягивает макаронину
        ('ragu_blop', 0.0, 6), ('pasta_twirl', 0.12, -6), ('grater_scrape', 0.55, -18), ('ragu_blop', 0.75, 2),
        ('whip_whoosh', e('hk_lift', -0.05), -8), ('vortex_suck', e('hk_lift', 0.3), -12), ('mandolin_sting', e('hk_out'), -12),
        ('paper_whoosh', e('hk_paper', -0.1), -8), ('stamp_thud', e('hk_fake'), -3), ('record_scratch', e('hk_fake', 0.15), -14),
        ('tiny_tuk', e('hk_who'), -14), ('spaghetti_slurp', e('hk_bite', -0.05), -1), ('drip_plop', e('hk_bite', 0.4), -12),
        # мэр: макаронина-хлыст; фото на доску по одной (кнопки), Том строчит в блокнот; нитки к Болонье; ФЕЙК — штамп и цепочка штампов, вспышки, «ох»
        ('whip_whoosh', S0['mayor'] - 0.2, -4), ('dough_slap', S0['mayor'] + 0.1, -12),
        *[('tiny_tuk', e('my_photo', i * 0.11), -16) for i in range(9)], ('chalk_write', e('my_photo', 0.5), -18),
        ('shimmer', e('my_world'), -14), ('scroll_unroll', e('my_world', 0.1), -18),
        ('stamp_thud', e('my_fake'), -2), *[('stamp_thud', e('my_fake', 0.17 + i * 0.1), -15) for i in range(5)],
        ('camera_flash', e('my_fake', 0.2), -12), ('crowd_ooh', e('my_fake', 0.3), -18),
        # ТОМ-МАЛЫШ в тарелке тальятелле: скалка катится; озеро рагу булькает; лента вспыхивает золотом; штангенциркуль щёлк; стопка растёт; башня, голубь
        ('dough_stretch', S0['tagli'] - 0.15, -8), ('wood_bonk', S0['tagli'] + 0.3, -14),
        ('ragu_blop', e('tg_ragu'), 4), *[('ragu_blop', S0['tagli'] + 2.6 + i * 1.9, -4) for i in range(3)],
        ('shimmer', e('tg_gold'), -10), ('quiz_ding', e('tg_gold', 0.2), -16), ('watch_click', e('tg_etal'), -10), ('tiny_tuk', e('tg_mm'), -12),
        *[('dough_fold', e('tg_12', i * 0.4), -14) for i in range(5)], ('bird_flutter', e('tg_tow'), -6), ('church_bells', e('tg_tow', 0.3), -16),
        # кардинал: капля сургуча + печать; рагу на пасту; клавесин эпохи; «папы» — колокола и искры; корица; мука хлопком; пустая корзина — сено
        ('honey_pour', S0['cardinal'] - 0.35, -12), ('stamp_thud', S0['cardinal'], -6),
        ('fork_squish', e('cd_lay'), -8), ('ragu_blop', e('cd_ragu'), 2), ('harpsichord_sting', e('cd_cook'), -12),
        ('church_bells', e('cd_pope'), -12), ('shimmer', e('cd_pope', 0.1), -12), ('grain_pour', e('cd_cinn'), -12),
        ('poof_cloth', e('cd_flour'), -8), ('record_scratch', e('cd_tom'), -16), ('wood_bonk', e('cd_none'), -8), ('tiny_tuk', e('cd_none', 0.35), -14),
        # Артузи: печатный пресс; мандолина Флоренции; «библия» — сияние; перо вписывает; телятина шлёп, масло тает, сливки льются; pomodoro? зачёркнут
        ('press_thunk', S0['artusi'] - 0.1, -4), ('mandolin_sting', e('ar_100', 0.2), -14), ('shimmer', e('ar_bib'), -10),
        ('dough_slap', e('ar_veal'), -8), ('chalk_write', e('ar_veal', 0.1), -18), ('steam_hiss', e('ar_veal', 0.3), -18),
        ('bubble_pop_soft', e('ar_but'), -10), ('chalk_write', e('ar_but', 0.1), -18), ('honey_pour', e('ar_cream'), -8), ('chalk_write', e('ar_cream', 0.1), -18),
        ('chalk_write', e('ar_tom'), -12), ('record_scratch', e('ar_no'), -12),
        # Торговая палата: ДВЕРЬ СЕЙФА; машинка нотариуса; документ летит в витрину и штамп DEPOSITATO; «золотой» — сияние; томат прыгает; молоко плеск
        ('vault_door', S0['chamber'] - 0.25, -2), ('typewriter', e('ch_y', 0.3), -16), ('paper_whoosh', e('ch_dep'), -10), ('stamp_thud', e('ch_dep', 0.4), -4),
        ('watch_click', e('ch_keep'), -12), ('shimmer', e('ch_gold'), -8), ('quiz_ding', e('ch_gold', 0.2), -14),
        ('jelly_wobble', e('ch_tom'), -10), ('tiny_tuk', e('ch_tom', 0.25), -14), ('drip_plop', e('ch_milk'), -6),
        # Академия 2023: свайп телефона; рагу на плите; молоко → «по желанию»; мука под прицелом; молоток — ЗАПРЕТ, облако муки, «ох»
        ('phone_buzz', S0['update'] - 0.3, -10), ('whip_whoosh', S0['update'] + 0.1, -10), ('teleport_pop', S0['update'] + 0.4, -14),
        ('ragu_blop', S0['update'] + 1.0, -2), ('honey_pour', e('up_milk'), -10), ('quiz_ding', e('up_milk', 0.3), -16),
        ('tiny_tuk', e('up_opt'), -12), ('bubble_pop_soft', e('up_opt', 0.2), -14), ('shimmer', e('up_flour'), -12),
        ('gavel_bang', e('up_ban'), -4), ('poof_cloth', e('up_ban', 0.05), -8), ('crowd_ooh', e('up_ban', 0.2), -18),
        # ★ 1917: уголок страницы; коробка спагетти шуршит; спагетти сыплются в тарелку; рагу шлёпается сверху; хонки-тонк; книга падает; ★ сияние
        ('paper_whoosh', S0['book'] - 0.25, -4), ('scroll_unroll', S0['book'], -12), ('pebbles_pour', e('bk_sp'), -10),
        ('pasta_twirl', e('bk_first'), -10), ('ragu_blop', e('bk_meet'), 4), ('drip_plop', e('bk_meet', 0.2), -8),
        ('honkytonk_sting', e('bk_am'), -10), ('stamp_thud', e('bk_book'), -4), ('poof_cloth', e('bk_book', 0.1), -14),
        ('shimmer', e('bk_y'), -6), ('quiz_ding', e('bk_y', 0.15), -10), ('crowd_ooh', e('bk_y', 0.3), -16),
        # сегодня: ВОЛНА; чайки; записка FAKE рвётся пополам; вердикт; флажок Болоньи; свадьба — колокола, сердечки; рис и гудок лайнера
        ('wave_crash', S0['today'] - 0.15, -2), ('seagulls', S0['today'] + 0.4, -12), ('ticket_rip', e('td_half'), -4),
        ('quiz_ding', e('td_ragu'), -14), ('ragu_blop', e('td_ragu', 0.1), 0), ('teleport_pop', e('td_bol'), -12), ('organetto_sting', e('td_bol', 0.05), -12),
        ('church_bells', e('td_wed'), -12), ('shimmer', e('td_wed', 0.1), -10), ('steamer_horn', e('td_ocean'), -6), ('crowd_cheer', e('td_ocean', 0.1), -12),
        # кнопка: А/Б выскакивают; самолётик; ПОДПИШИСЬ; «пиши» — машинка; Том накручивает спагетти — петля к хуку
        ('teleport_pop', e('td_ab'), -12), ('quiz_ding', e('td_ab', 0.15), -16), ('paper_whoosh', e('td_send'), -8),
        ('teleport_pop', DUR - 2.6, -14), ('typewriter', e('td_x'), -14), ('pasta_twirl', e('td_twirl'), -4), ('spaghetti_slurp', e('td_twirl', 0.8), -10),
    ]
    beds = [('kitchen_loop', 0, E['hk_out']), ('restaurant_loop', E['hk_out'], S1['hook']), ('feast_loop', S0['mayor'], S1['mayor']),
            ('restaurant_loop', S0['tagli'], S1['tagli']), ('campfire_loop', S0['cardinal'], S1['cardinal']), ('kitchen_loop', S0['artusi'], S1['artusi']),
            ('city_loop', S0['chamber'], S1['chamber']), ('kitchen_loop', S0['update'], S1['update']), ('campfire_loop', S0['book'], S1['book']),
            ('harbor_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)   # музыка без затухания на стыке, мастер −14 LUFS
