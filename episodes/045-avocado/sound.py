"""Звук 045 — Авокадо. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (045): avo_twist (половинки проворачиваются, ASMR), avo_scoop (ложка в мякоти), sloth_gulp (гигант глотает целиком), pit_knock (стук косточкой по столу)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: разрез, кашель, косточка вылетает; посылка; линейка; рентген; укус
        ('avo_twist', 0.0, -1), ('cough_gag', e('hk_cough', -0.05), -3), ('teleport_pop', e('hk_out', -0.05), -4), ('crowd_ooh', e('hk_out', 0.1), -12), ('fish_swoosh', e('hk_out', 0.05), -9), ('pit_knock', e('hk_out', 0.75), -5),
        ('paper_whoosh', c('hook1'), -8), ('pit_knock', c('hook1', 0.15), -7), ('stamp_thud', e('hk_who', 0.12), -7), ('tape_measure', e('hk_big', -0.1), -5), ('quiz_ding', e('hk_big', 0.1), -14),
        ('electric_zap', c('hook3', 0.02), -11), ('neon_buzz', c('hook3', 0.1), -13), ('gong_hit', e('hk_kto', 0.1), -10), ('avo_scoop', e('hk_hist', -0.05), -3), ('apple_crunch', e('hk_hist'), -9),
        # долина: половинки; птица; «нет»; пасть; «нет»; такси-жук
        ('avo_twist', S0['seed'] - 0.12, -3), ('bird_flutter', e('sd_bird', 0.05), -4), ('quiz_buzz', e('sd_no1'), -11), ('stamp_thud', e('sd_no1', -0.03), -6), ('cat_meow', e('sd_cat'), -9), ('jaw_chomp', e('sd_try', 0.05), -5), ('pit_knock', e('sd_try', 0.2), -3), ('stamp_thud', e('sd_no2', -0.05), -5), ('quiz_buzz', e('sd_no2'), -10),
        ('boulder_roll', e('sd_but', -0.05), -9), ('bee_buzz', c('seed3', 0.05), -9), ('dust_whoosh', c('seed3', 0.2), -9), ('handbell', e('sd_far'), -15),
        # пещера: дым; факел; карта; хруст; раскоп; отбор
        ('dust_whoosh', S0['camp'] - 0.15, -6), ('fire_flare', S0['camp'] + 0.2, -10), ('wave_crash', c('camp1'), -14), ('wood_bonk', e('cp_hon', 0.2), -5), ('avo_scoop', e('cp_eat'), -4), ('apple_crunch', e('cp_eat', 0.25), -9), *[('brush_whitewash', c('camp3', 0.05 + i * 0.4), -8) for i in range(3)], ('shimmer', c('camp3', 0.6), -13), ('pit_knock', c('camp3', 0.7), -8),
        *[('teleport_pop', e('cp_sel', -0.35 + i * 0.13), -9 + i) for i in range(4)], ('quiz_buzz', e('cp_big', -0.15), -14), ('crowd_cheer', e('cp_big'), -12),
        # рынок: каменный круг; имена; парус; зубастая
        ('boulder_roll', S0['name'] - 0.2, -5), ('drum_march', S0['name'] + 0.2, -15), ('teleport_pop', e('nm_a1', -0.1), -7), ('quiz_ding', e('nm_a1'), -14), ('sail_flap', c('name1', 0.02), -4), ('ship_bell', c('name1', 0.2), -14), ('teleport_pop', e('nm_a2', -0.12), -6), ('banjo_sting', e('nm_us', -0.25), -12),
        ('jaw_chomp', e('nm_gat', -0.05), -1), ('crowd_ooh', e('nm_gat', 0.05), -8), ('cat_meow', e('nm_gat', 0.2), -11), ('jaw_chomp', e('nm_gat', 0.65), -5),
        # отель: вертушка; дама; ваза; молоток; «фордики»; голосование; имя
        ('door_swing', S0['hotel'] - 0.15, -5), ('goblet_clink', S0['hotel'] + 0.3, -12), ('jaw_chomp', c('hotel1', 0.08), -2), ('shiver_brr', c('hotel1', 0.2), -10), ('jaw_chomp', c('hotel1', 0.55), -5), ('crowd_boo', e('ho_teeth', 0.1), -15), ('gavel_bang', e('ho_so', 0.1), -5), ('trabant_pass', c('hotel3'), -5), ('honkytonk_sting', c('hotel3', 0.1), -14),
        ('pencil_scribble', e('ho_vote'), -8), ('gavel_bang', e('ho_name', -0.06), -2), ('poof_cloth', e('ho_name', -0.15), -6), ('medal_fanfare', e('ho_name', 0.02), -10), ('crowd_cheer', e('ho_name', 0.05), -8),
        # почтальон: конверт; лунка; корешок; отказ; крона; ложка
        ('envelope_tear', S0['post'] - 0.05, -4), ('stamp_thud', S0['post'] + 0.12, -8), ('bird_flutter', S0['post'] + 0.5, -15), ('mash_squish', c('post1', 0.05), -8), ('dough_stretch', c('post1', 0.2), -6), ('teleport_pop', c('post1', 0.6), -9), ('dough_stretch', e('po_tree', -0.1), -9), ('quiz_buzz', e('po_stub', -0.1), -11), ('cloth_rip', e('po_stub', -0.2), -9),
        ('lettuce_crunch', e('po_kids', -0.5), -4), ('crowd_cheer', e('po_kids'), -13), ('avo_scoop', c('post4', 0.02), 1), ('shimmer', e('po_yum', 0.1), -11),
        # дерево: корни; шары-копии; глобус; патент; монетка; тощая пачка
        ('bark_scratch', S0['tree'] - 0.15, -3), ('lettuce_crunch', S0['tree'] + 0.05, -8), *[('bubble_pop_soft', S0['tree'] + 0.3 + i * 0.13, -10) for i in range(4)], ('shimmer', c('tree1', 0.05), -9), *[('bubble_pop_soft', c('tree1', 0.1 + i * 0.07), -8) for i in range(8)], ('crowd_ooh', e('tr_tree'), -13), ('wood_bonk', e('tr_tree', 0.02), -8),
        ('paper_whoosh', c('tree3'), -8), ('stamp_thud', e('tr_post', 0.18), -4), ('coin_ring', e('tr_got', 0.05), -4), ('paper_whoosh', c('tree4', 0.05), -9), ('crowd_boo', e('tr_5', 0.3), -14),
        # ★ чаща: лапа; рык; явление; слон; глоток; прогулка; «посадил»
        ('dust_whoosh', S0['sloth'] - 0.2, -4), ('bark_scratch', S0['sloth'] - 0.1, -6), ('dino_snort', c('sloth1', 0.1), -4), ('lettuce_crunch', c('sloth1', 0.7), -7), ('boulder_drop', e('sl_he', -0.15), -3), ('bear_growl', e('sl_he', 0.0), -7), ('cat_meow', e('sl_he', 0.2), -9), ('weight_slam', c('sloth3', 0.05), -5), ('elephants', c('sloth3', 0.25), -5), ('quiz_ding', e('sl_el', 0.12), -10),
        ('sloth_gulp', e('sl_ate', -0.45), 2), ('drip_plop', e('sl_ate', 0.05), -6), *[('dino_steps', c('sloth5', 0.05), -4)], ('snout_suck', e('sl_put', 0.0), -9), ('mash_squish', e('sl_put', 0.1), 0), ('bee_buzz', c('sloth7', 0.02), -8), ('teleport_pop', e('sl_ud', -0.3), -7), ('crowd_ooh', e('sl_ud', 0.1), -11),
        # кухня: тостер; косточка вздыхает; гора; часы
        ('cloche_lift', S0['today'] - 0.1, -6), ('teleport_pop', S0['today'], -5), ('clock_tick_heavy', c('today1', 0.05), -5), ('clock_tick_heavy', c('today1', 0.6), -6), ('pebbles_pour', c('today2', 0.05), -4), ('stamp_thud', e('td_10', -0.28), -5), ('crowd_cheer', e('td_10'), -12),
        # кнопка: стук-камень; светофор спелости; чпок; подписка; раскол
        *[('pit_knock', S0['button'] + 0.18 + i * 0.37, -1) for i in range(5)], ('clock_tick_heavy', c('button1', 0.05), -4), ('rewind', c('button1', 0.0), -14), ('quiz_ding', e('td_ripe', -0.02), -9), ('avo_twist', e('td_ripe', 0.0), -2), ('teleport_pop', e('td_sub'), -8), ('quiz_ding', e('td_sub', 0.1), -14), ('hardtack_crack', e('td_nut', -0.05), -2), ('crowd_ooh', e('td_nut', 0.1), -12), ('whip_whoosh', DUR - 0.3, -10),
    ]
    for k in [q for q in E if q.startswith('cut_')]: sfx.append(('whip_whoosh', E[k] - 0.06, -19))
    beds = [('restaurant_loop', e('hk_out'), S1['hook']), ('forest_loop', S0['seed'], S1['seed']), ('campfire_loop', S0['camp'], S1['camp']), ('bazaar_loop', S0['name'], S1['name']), ('feast_loop', S0['hotel'], S1['hotel']),
            ('forest_loop', S0['post'], S1['post']), ('crickets_loop', S0['tree'], S1['tree']), ('jungle_loop', S0['sloth'], S1['sloth']), ('kitchen_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
