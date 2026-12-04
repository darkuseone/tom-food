"""Звук 034 — Пончик. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (034): glaze_drip (подпись выпуска — глазурь), cat_sneeze, donut_machine, phone_buzz."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: макро-пончик крутится, глазурь тянется, нырок в дырку, ночная пончиковая, телефон, «не ради экономии» — весы зачёркнуты, укус
        ('glaze_drip', 0.0, -2), ('vortex_suck', 0.6, -12), ('phone_buzz', e('hk_wrote'), -16), ('pencil_scribble', e('hk_q'), -14), ('quiz_ding', e('hk_q', 0.3), -16),
        ('quiz_buzz', e('hk_no'), -12), ('watch_click', e('hk_no', 0.2), -14), ('cash_register', e('hk_save'), -14), ('dough_slap', e('hk_dough'), -10),
        ('nugget_bite', e('hk_bite'), -6), ('fry_crunch', e('hk_bite', 0.08), -10),
        # Голландия: розовая глазурь сползает (переход), очаг, дырка затягивается, масло шкворчит, сахарные шарики
        ('honey_pour', S0['dutch'] - 0.3, -10), ('jelly_wobble', e('dt_hole'), -10), ('fire_flare', e('dt_dutch'), -16), ('deep_fry', e('dt_fry'), -10),
        ('pour_oil', e('dt_oil'), -12), ('dumpling_plop', e('dt_balls'), -10), ('salt_shake', e('dt_balls', 0.3), -12), ('accordion_sting', e('dt_oly'), -16),
        # ★ внутри шарика (Том-малыш): разрез теста (переход), сыро — вязнет, падает орех, лезет на орех, имя «доунат»
        ('dough_stretch', S0['nuts'] - 0.3, -8), ('mash_squish', e('nt_raw'), -8), ('dough_fold', e('nt_there'), -10), ('whip_whoosh', e('nt_nuts', -0.3), -12),
        ('boulder_drop', e('nt_nuts'), -10), ('rock_knock', e('nt_ver'), -12), ('shimmer', e('nt_name'), -14), ('stamp_thud', e('nt_name', 0.2), -12),
        # Грегори: волна (переход), год, юнга, режет крышкой, пробка теста вылетает, перец — чих
        ('dive_splash', S0['gregory'] - 0.3, -10), ('ship_bell', e('gr_year'), -14), ('seagulls', e('gr_boy'), -20), ('knife_tuk', e('gr_cut'), -8),
        ('jar_lid', e('gr_mid'), -8), ('teleport_pop', e('gr_lid'), -12), ('pepper_grind', e('gr_pep', -0.3), -10), ('cat_sneeze', e('gr_pep', 0.2), -6),
        # байка: спицы штурвала (переход), гром, штурвал, шторм — дождь замирает, сепия, штамп «БАЙКА»
        ('time_zoom', S0['legend'] - 0.3, -14), ('thunder_crack', e('lg_tale'), -14), ('sail_flap', e('lg_wheel'), -12), ('wind_gust', e('lg_storm'), -10),
        ('thunder_crack', e('lg_storm', 0.3), -12), ('rewind', e('lg_pretty'), -14), ('freeze_crackle', e('lg_pretty', 0.1), -14), ('stamp_thud', e('lg_fake'), -4), ('quiz_buzz', e('lg_fake', 0.1), -16),
        # фронт 1917: пузыри масла (переход), далёкий разрыв, девушки машут, жарят, пончик солдату, ракета
        ('bubbles_burst', S0['lassies'] - 0.3, -8), ('cannon_boom', e('ls_war'), -16), ('drum_march', e('ls_girls'), -20), ('harmonica_sting', e('ls_army'), -16),
        ('deep_fry', e('ls_fry'), -10), ('spatula_flip', e('ls_fry', 0.3), -12), ('crowd_cheer', e('ls_dn'), -22), ('fireworks', e('ls_front'), -16),
        # Левитт: конвейерная лента (переход), поезд надземки, поклон, ключ, автомат оживает, корзина наполняется, кепки в воздух
        ('escalator_rise', S0['levitt'] - 0.3, -12), ('train_rush', e('le_year'), -14), ('honkytonk_sting', e('le_name'), -16), ('rivets_steel', e('le_build'), -12),
        ('donut_machine', e('le_auto'), 0), ('press_thunk', e('le_auto'), -10), ('fryer_dunk', e('le_dn'), -10), ('crowd_ooh', e('le_dn', 0.2), -18),
        ('donut_machine', e('le_conv'), -2), ('crowd_cheer', e('le_conv', 0.1), -18),
        # ответ: зум сквозь дырку (переход), «зачем» — смотрит сквозь кольцо, жар — фритюр вскипает, стрелки, ровно — галочка, сырая — крест
        ('portal_open', S0['hole'] - 0.3, -12), ('shimmer', e('ho_why'), -16), ('fryer_dunk', e('ho_heat'), -8), ('sizzle_loop', e('ho_heat', 0.1), -14),
        ('whip_whoosh', e('ho_in'), -14), ('quiz_ding', e('ho_even'), -10), ('quiz_buzz', e('ho_raw'), -12),
        # сегодня: буря посыпки (переход), фото девушек, конфетти, календарь, отправь, друг выхватывает пончик, выбор
        ('pebbles_pour', S0['today'] - 0.3, -10), ('camera_flash', e('td_girls'), -14), ('fireworks', e('td_day'), -14), ('crowd_cheer', e('td_day', 0.1), -18),
        ('stamp_thud', e('td_fri'), -12), ('phone_buzz', e('td_send'), -18), ('whip_whoosh', e('td_only'), -10), ('jaw_chomp', e('td_hole'), -10),
        ('spoon_clink', e('td_with'), -12), ('glaze_drip', e('td_fill'), -2), ('ketchup_blop', e('td_fill', 0.2), -14),
        # кнопка: «продырявим» — пончик в камеру, ПОДПИШИСЬ поверх
        ('vortex_suck', e('td_poke'), -10), ('glaze_drip', e('td_poke', 0.3), -4), ('teleport_pop', DUR - 2.2, -14),
    ]
    beds = [('kitchen_loop', 0, S1['hook']), ('campfire_loop', S0['dutch'], S1['dutch']), ('underwater_loop', S0['nuts'], S1['nuts']),
            ('ship_creak_loop', S0['gregory'], S1['gregory']), ('blizzard_loop', S0['legend'], S1['legend']), ('campfire_loop', S0['lassies'], S1['lassies']),
            ('factory_loop', S0['levitt'], S1['levitt']), ('sizzle_loop', S0['hole'], S1['hole']), ('feast_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
