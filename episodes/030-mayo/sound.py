"""Звук 030 — Майонез. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (030): harpsichord_sting (подпись выпуска — клавесин XVIII в.: первый звук, разгадка, «ничья»), mayo_squelch, oil_drip, musket_volley."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: клавесин, нырок в майонезный завиток, этикетка правится, корабли на карте, пушка, «?», укус
        ('harpsichord_sting', 0.0, -6), ('mayo_squelch', 0.25, -2), ('whip_whoosh', 0.6, -12), ('pencil_scribble', e('hk_mahon'), -8), ('knife_tuk', e('hk_city'), -10), ('cannon_boom', e('hk_battle'), -10), ('musket_volley', e('hk_battle', 0.2), -6), ('quiz_ding', e('hk_q'), -12), ('mayo_squelch', e('hk_bite'), -2), ('jaw_chomp', e('hk_bite', 0.1), -8),
        # осада 1756: крышка банки откручивается (переход), залп, флаг меняется, табличка, барабан
        ('jar_lid', S0['siege'] - 0.3, -6), ('cannon_boom', e('sg_year'), -8), ('drum_march', e('sg_fr'), -14), ('musket_volley', e('sg_take'), -4), ('sail_flap', e('sg_take', 0.3), -12), ('stamp_thud', e('sg_mahon'), -8), ('seagulls', e('sg_men'), -18),
        # пир: пороховой дым (переход), бокалы, кувшин пуст, венчик, яйца, масло, «ЛЕГЕНДА»
        ('dust_whoosh', S0['feast'] - 0.2, -8), ('goblet_clink', e('fs_feast'), -10), ('scroll_unroll', e('fs_leg'), -10), ('drip_plop', e('fs_cream'), -10), ('whisk_beat', e('fs_whisk'), 4), ('egg_crack', e('fs_yolk'), -6), ('pour_oil', e('fs_oil'), -8), ('crowd_ooh', e('fs_oil', 0.3), -18),
        # книги: клякса-желток (переход), фолиант, календарь листается, перо скрипит, пауза-гэг
        ('ink_splat', S0['print'] - 0.2, -8), ('paper_whoosh', e('pr_book'), -10), ('press_thunk', e('pr_app'), -10), ('paper_whoosh', e('pr_50'), -8), ('clock_tick_heavy', e('pr_50', 0.2), -14), ('pencil_scribble', e('pr_write'), -6), ('record_scratch', e('pr_who'), -14), ('pencil_scribble', e('pr_gag'), -10),
        # Менорка: волна (переход), чайки, ступка, изразец, гитара-фламенко, корабль зачёркнут
        ('dive_splash', S0['menorca'] - 0.2, -12), ('seagulls', e('mn_men'), -14), ('rock_knock', e('mn_claim'), -8), ('rock_knock', e('mn_claim', 0.25), -10), ('flamenco_sting', e('mn_salsa'), -10), ('stamp_thud', e('mn_had'), -10), ('pencil_scribble', e('mn_fr'), -8),
        # Том-малыш в миске: падение в каплю (переход), желток, капли масла, лимон, водопад масла, сворачивание, ПЛЮХ
        ('vortex_suck', S0['drop'] - 0.3, -10), ('jelly_wobble', e('dp_rec'), -12), ('jelly_wobble', e('dp_yolk'), -8), ('oil_drip', e('dp_drop'), -2), ('oil_drip', e('dp_drop', 0.35), -4), ('oil_drip', e('dp_drop', 0.7), -6), ('drip_plop', e('dp_lemon'), -6), ('pour_oil', e('dp_rush'), -4), ('mudflow_roar', e('dp_rush', 0.3), -18), ('fork_squish', e('dp_curd'), -6), ('mayo_squelch', e('dp_gag'), 0),
        # Нью-Йорк 1913: лента-этикетка (переход), трамвай, касса, разлив по банкам, крышки, лента
        ('paper_whoosh', S0['jar'] - 0.2, -8), ('handbell', e('jr_ny'), -14), ('cash_register', e('jr_hell'), -10), ('pour_oil', e('jr_pour'), -8), ('jar_lid', e('jr_jars'), -8), ('jar_lid', e('jr_jars', 0.3), -10), ('shimmer', e('jr_ribbon'), -10), ('crowd_cheer', e('jr_ribbon', 0.2), -20),
        # ★ перетягивание: венчик-водоворот (переход), пушечный дым, бант, этикетка, канат, крики, молоток, клавесин-разгадка
        ('time_zoom', S0['verdict'] - 0.3, -10), ('cannon_boom', e('vd_battle'), -14), ('teleport_pop', e('vd_gift'), -8), ('shimmer', e('vd_name'), -8), ('harpsichord_sting', e('vd_name', 0.1), -12), ('ship_creak_loop', e('vd_first'), -16), ('crowd_boo', e('vd_argue'), -14), ('gavel_bang', e('vd_now'), -4), ('crowd_ooh', e('vd_now', 0.2), -16),
        # сегодня: дозатор рисует линию (переход), телефон, ложка майонеза, соусницы прыгают
        ('ketchup_squirt', S0['today'] - 0.3, -6), ('radio_chime', e('td_send'), -14), ('mayo_squelch', e('td_spoon'), 0), ('jaw_chomp', e('td_spoon', 0.4), -10), ('crowd_cheer', e('td_spoon', 0.3), -20), ('quiz_ding', e('td_must'), -10), ('quiz_ding', e('td_garl'), -8),
        # кнопка: «пиши», подмигивание на «взобьём», ПОДПИШИСЬ поверх, петля в хук
        ('pencil_scribble', e('td_write'), -12), ('whisk_beat', e('td_whip'), -2), ('teleport_pop', DUR - 2.2, -14),
    ]
    beds = [('kitchen_loop', 0, S1['hook']), ('harbor_loop', S0['siege'], S1['siege']), ('feast_loop', S0['feast'], S1['feast']), ('cabin_loop', S0['print'], S1['print']),
            ('harbor_loop', S0['menorca'], S1['menorca']), ('heavy_water_loop', S0['drop'], S1['drop']), ('city_loop', S0['jar'], S1['jar']),
            ('bazaar_loop', S0['verdict'], S1['verdict']), ('restaurant_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
