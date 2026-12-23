"""Звук 044 — Ананас. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (044): pine_chik (машина срезает кожуру), pine_slice (нож по ананасу, ASMR), coach_roll (карета по брусчатке), nibble_swarm (стая мелких зубов)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: сочный срез; бирка; отъезд — колпак; монеты; часы; «нельзя!»; укус
        ('pine_slice', 0.0, -2), ('juice_sac_squish', 0.12, -6), ('paper_whoosh', e('hk_rent', -0.1), -8), ('whip_whoosh', e('hk_out', 0.05), -9), ('cloche_lift', e('hk_out', 0.35), -8),
        ('coins_pouch', c('hook1', 0.1), -4), ('cash_register', c('hook1', 0.45), -12), ('clock_tick_heavy', c('hook2', 0.05), -4), ('church_bells', c('hook2', 0.35), -14), ('crowd_ooh', e('hk_bite', 0.15), -16), ('quiz_buzz', e('hk_no', -0.02), -10), ('gavel_bang', e('hk_no'), -6),
        ('crowd_ooh', e('hk_no', 0.1), -13), ('apple_crunch', e('hk_hist'), -3), ('juice_sac_squish', e('hk_hist', 0.05), -8),
        # Гваделупа: волна; скрип; шишка; укус; восторг; ярлык
        ('wave_crash', S0['ship'] - 0.2, -5), ('sail_flap', S0['ship'] + 0.6, -12), ('ship_bell', e('sp_col'), -14), ('wood_bonk', c('ship1', 0.1), -6), ('teleport_pop', e('sp_cone', 0.02), -8), ('crowd_ooh', e('sp_cone', 0.1), -16), ('apple_crunch', e('sp_try', 0.25), -6),
        ('juice_sac_squish', e('sp_wow', -0.05), 0), ('crowd_cheer', e('sp_wow'), -9), ('drip_plop', e('sp_wow', 0.3), -10), ('stamp_thud', e('sp_name', 0.1), -7), ('paper_whoosh', e('sp_name'), -10),
        # дворец: рама; океан; гниль с мухами; штора падает; фанфары
        ('door_swing', S0['king'] - 0.1, -8), ('wave_crash', c('king1'), -8), ('ship_bell', c('king1', 0.35), -12), *[('tiny_tuk', c('king1', 0.15 + i * 0.22), -10) for i in range(6)], ('bee_buzz', c('king2'), -10), ('mash_squish', e('kg_rot'), -6), ('cough_gag', e('kg_rot', 0.25), -12),
        ('poof_cloth', e('kg_king', -0.05), 0), ('medal_fanfare', e('kg_king', 0.15), -9), ('crowd_ooh', e('kg_king', 0.15), -14), ('harpsichord_sting', e('kg_pic'), -13), ('quiz_ding', e('kg_pin'), -13),
        # теплица: пар; печь; стекло; навоз; весы
        ('steam_hiss', S0['stove'] - 0.15, -8), ('oven_roar', S0['stove'] + 0.3, -14), ('bubbles_burst', e('st_grow'), -10), ('goblet_clink', c('stove1', 0.05), -8), ('sleigh_bells', c('stove1', 0.1), -18), ('mash_squish', c('stove2', 0.05), -3), ('steam_hiss', c('stove2', 0.15), -9), ('cough_gag', e('st_dung', 0.1), -10),
        ('coin_ring', e('st_cost', 0.05), -8), ('coin_ring', e('st_cost', 0.2), -9), ('coins_pouch', e('st_cost', 0.3), -8), ('weight_slam', e('st_rich', -0.1), -6), ('coins_pouch', e('st_rich'), -4),
        # прокат: дверца; карета; вилка; граф; книга; барон; гниль
        ('coach_roll', S0['rent'] - 0.05, -3), ('horse_neigh', S0['rent'] + 0.2, -16), ('goblet_clink', e('rn_pity', -0.1), -8), ('shiver_brr', e('rn_pity'), -14), ('door_swing', e('rn_count', -0.35), -8), ('crowd_cheer', e('rn_count'), -17), ('coach_roll', e('rn_go'), -5),
        *[('stamp_thud', c('rent3', 0.05 + i * 0.14), -7) for i in range(4)], ('coach_roll', e('rn_last', -0.5), -6), ('bee_buzz', c('rent5'), -9), ('mash_squish', e('rn_smell', -0.05), -5), ('cough_gag', e('rn_smell', 0.12), -10),
        # Гавайи: крышка; чертёж; рычаг; чик; кожура; поток; банка
        ('jar_lid', S0['can'] - 0.15, -4), ('steamer_horn', S0['can'] + 0.15, -17), ('chalk_write', c('can1', 0.05), -7), ('pencil_scribble', c('can1', 0.4), -8), ('press_thunk', e('cn_chik', -0.15), -5), ('pine_chik', e('cn_chik', -0.05), 2), ('juice_sac_squish', e('cn_chik', 0.12), -6),
        ('cloth_rip', c('can3'), -8), ('crowd_ooh', c('can3', 0.1), -12), *[('pine_chik', e('cn_hund', -0.2 + i * 0.22), -8 - i) for i in range(5)], ('medal_fanfare', e('cn_king', -0.05), -14), ('drip_plop', e('cn_can', -0.1), -6), ('can_hiss', e('cn_can'), -8), ('jar_lid', e('cn_can', 0.15), -5),
        # гора: листья; ледоруб; цветы; сращивание; толпа; шуба
        ('lettuce_crunch', S0['giant'] - 0.1, -5), ('rock_knock', S0['giant'] + 0.35, -6), ('rock_knock', S0['giant'] + 1.1, -7), ('crowd_ooh', e('gi_one'), -15), *[('bubble_pop_soft', c('giant1', i * 0.09), -8) for i in range(8)], *[('jelly_wobble', e('gi_berry', -0.45 + i * 0.12), -9) for i in range(3)],
        ('crowd_cheer', e('gi_crowd', -0.05), -8), ('poof_cloth', c('giant3', 0.02), -3), ('crowd_cheer', e('gi_coat'), -14),
        # ★ пасть: зубы; стая; язык; белок; тишина; кусь
        ('jaw_chomp', S0['bite'] - 0.05, 0), ('nibble_swarm', e('bt_bite', -0.35), 0), ('fish_swoosh', e('bt_bite', -0.3), -8), ('electric_zap', e('bt_ton', -0.1), -14), ('jelly_wobble', e('bt_ton'), -6), ('nibble_swarm', e('bt_enz', -0.1), -4), ('shimmer', e('bt_enz'), -12),
        ('nibble_swarm', c('bite3', 0.05), 1), *[('bubble_pop_soft', c('bite3', 0.1 + i * 0.13), -6) for i in range(5)], ('apple_crunch', e('bt_you', 0.2), -8), ('dino_snort', e('bt_he', -0.25), -8), ('gong_hit', e('bt_he'), -9), ('jaw_chomp', e('bt_end', 0.0), 3), ('crowd_ooh', e('bt_end', 0.1), -10), ('jaw_chomp', e('bt_end', 0.35), -4),
        # сегодня: листья; глобус; рвёт ценник; ура
        ('lettuce_crunch', S0['today'] - 0.1, -7), ('sizzle_loop', S0['today'] + 0.1, -16), *[('wood_bonk', c('today1', 0.05 + i * 0.12), -9) for i in range(7)], ('stamp_thud', c('today1', 0.55), -4), ('paper_whoosh', e('td_rent', -0.2), -8), ('envelope_tear', e('td_no', -0.05), -2), ('crowd_cheer', e('td_no'), -10),
        # кнопка: язык; кусь; подписка; петля к срезу
        ('drip_plop', S0['button'] + 0.1, -10), ('nibble_swarm', c('button1', 0.02), -3), ('jelly_wobble', e('td_ton'), -7), ('teleport_pop', e('td_sub'), -8), ('quiz_ding', e('td_sub', 0.1), -14), ('banana_peel', e('td_king', -0.3), -2), ('whip_whoosh', DUR - 0.3, -10),
    ]
    for k in [q for q in E if q.startswith('cut_')]: sfx.append(('whip_whoosh', E[k] - 0.06, -19))
    beds = [('restaurant_loop', e('hk_out'), S1['hook']), ('harbor_loop', S0['ship'], S1['ship']), ('feast_loop', S0['king'], S1['king']), ('oven_roar', S0['stove'], S1['stove']), ('crickets_loop', S0['rent'], S1['rent']),
            ('factory_loop', S0['can'], S1['can']), ('jungle_loop', S0['giant'], S1['giant']), ('underwater_loop', S0['bite'], S1['bite']), ('harbor_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
