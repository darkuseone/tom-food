"""Звук 046 — Арбуз. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (046): melon_thump (гулкий стук по арбузу), melon_crack (сочный раскол), seed_spit (очередь косточек), juice_surf (сёрф по соку)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: укус-раскол, очередь косточек, мир вверх ногами; колпак; ведро; «историю»
        ('melon_crack', 0.0, 0), ('seed_spit', 0.35, -4), ('seed_spit', 1.0, -7), ('fish_swoosh', e('hk_flip', -0.03), -4), ('teleport_pop', e('hk_flip', 0.35), -7), ('crowd_ooh', e('hk_flip', 0.2), -12),
        ('cloche_lift', c('hook1', 0.03), -5), ('quiz_ding', c('hook1', 0.3), -13), ('pebbles_pour', c('hook1', 0.1), -9), ('dust_whoosh', c('hook2', 0.05), -9), ('weight_slam', c('hook2', 0.8), -7), ('mash_squish', c('hook2', 0.82), -4), ('stamp_thud', e('hk_fu', -0.1), -5), ('bee_buzz', c('hook2', 0.1), -13), ('quiz_buzz', c('hook3', 0.02), -13),
        ('melon_crack', e('hk_hist', -0.04), -3),
        # Сахара: песчаная буря; часы; щёлк-щёлк; злюка
        ('dust_whoosh', S0['sahara'] - 0.18, -3), ('fire_flare', S0['sahara'] + 0.3, -11), ('pebbles_pour', c('sahara1', 0.03), -5), ('stamp_thud', e('sa_6', 0.1), -7), ('pit_knock', e('sa_shep', 0.1), -11), *[('hardtack_crack', c('sahara3', 0.12 + i * 0.35), -6) for i in range(3)], ('seed_spit', c('sahara3', 0.3), -8),
        ('melon_crack', e('sa_in', -0.05), -5), ('dino_snort', e('sa_white', 0.1), -10), ('cat_meow', e('sa_bit', 0.05), -9), ('quiz_buzz', e('sa_bit'), -13),
        # Нил: волна; лупа; родственник; поцелуй; карта
        ('wave_crash', S0['nile'] - 0.2, -4), ('fish_swoosh', S0['nile'] + 0.15, -9), ('sail_flap', S0['nile'] + 0.45, -9), ('shimmer', c('nile1', 0.05), -10), ('teleport_pop', c('nile1', 0.45), -7), ('crowd_cheer', c('nile2', 0.0), -14), ('melon_thump', c('nile2', 0.2), -7), ('apple_crunch', e('ni_not', 0.05), -8), ('quiz_ding', e('ni_not', 0.2), -13),
        ('paper_whoosh', c('nile4', 0.0), -8), ('ship_bell', c('nile4', 0.3), -14), ('drip_plop', c('nile4', 0.6), -9), ('stamp_thud', e('ni_eg', 0.0), -9),
        # гробница: плита; семечки; крышка; фараон; тот свет
        ('boulder_roll', S0['tomb'] - 0.2, -2), ('fire_flare', S0['tomb'] + 0.4, -10), ('pebbles_pour', c('tomb1', 0.0), -1), ('shimmer', c('tomb1', 0.5), -13), ('boulder_roll', e('to_tut', -0.2), -4), ('medal_fanfare', e('to_king', -0.02), -7), ('crowd_ooh', e('to_king', 0.1), -10), ('cat_meow', e('to_king', 0.35), -12), ('teleport_pop', e('to_what', 0.0), -10), ('wave_crash', c('tomb5', 0.02), -8), ('banjo_sting', c('tomb5', 0.1), -9),
        # фляга: сок; сёрф; прыг-скок; караван
        ('juice_surf', S0['flask'] - 0.2, 0), ('wave_crash', S0['flask'] - 0.1, -8), ('teleport_pop', e('fl_fl', 0.0), -9), ('crowd_cheer', e('fl_fl', 0.1), -13), *[('melon_thump', c('flask1', 0.02 + i * 0.8), -1) for i in range(2)], ('quiz_ding', e('fl_drip', 0.1), -13), ('quiz_ding', e('fl_brk', 0.0), -12), ('hardtack_crack', c('flask1', 0.35), -11), ('juice_surf', c('flask2', 0.0), -3), ('drip_plop', e('fl_wat', 0.0), -5), ('dino_steps', c('flask3', 0.05), -9), ('handbell', c('flask3', 0.2), -12),
        # мастерская: мазки; рама; завитушки; розы; румянец
        *[('brush_whitewash', S0['art'] - 0.15 + i * 0.2, -4) for i in range(3)], ('brush_whitewash', S0['art'] + 0.8, -9), ('stamp_thud', c('art1', 0.05), -7), ('shimmer', c('art1', 0.3), -11), ('teleport_pop', c('art2', 0.0), -9), ('crowd_boo', c('art2', 0.2), -16), ('crowd_cheer', e('ar_pra', -0.1), -8), ('medal_fanfare', e('ar_pra', 0.1), -14), ('snout_suck', c('art4', 0.05), -8), ('shimmer', c('art4', 0.3), -7), ('crowd_ooh', e('ar_blu', 0.2), -11),
        # Токио: кубики; поезд; рост в кубе; явление; полка; «невкусный»
        *[('wood_bonk', S0['square'] - 0.1 + i * 0.13, -6 - i) for i in range(4)], ('trabant_pass', S0['square'] + 0.4, -14), ('neon_buzz', S0['square'] + 0.3, -13), ('dough_stretch', c('square1', 0.05), -3), ('pit_knock', c('square1', 0.65), -6), ('stamp_thud', e('sq_sq', -0.02), -5), ('crowd_ooh', e('sq_sq', 0.05), -9), ('boulder_roll', c('square3', 0.0), -5), ('melon_thump', c('square3', 0.75), -2), ('wood_bonk', e('sq_shelf', 0.0), -6), ('quiz_ding', e('sq_shelf', 0.1), -13), ('apple_crunch', e('sq_pity', 0.0), -7), ('crowd_boo', e('sq_bad', 0.0), -12), ('cat_meow', e('sq_bad', 0.15), -10),
        # ★ лаборатория: сок; пинцет; чемоданы; СТОП; перемотка
        ('juice_surf', S0['seedless'] - 0.2, -5), ('bubble_pop_soft', S0['seedless'] + 0.5, -10), ('dough_stretch', c('seedless1', 0.02), -5), ('teleport_pop', c('seedless1', 0.75), -3), *[('pit_knock', e('se_seed', -0.05 + i * 0.16), -9) for i in range(4)], ('gong_hit', e('se_stop', -0.02), -4), ('weight_slam', e('se_stop', 0.0), -7), ('rewind', c('seedless4', 0.0), -5), ('crowd_ooh', e('se_beg', -0.1), -8), ('quiz_buzz', e('se_beg', 0.1), -13),
        # двор: нож; планета; укус; пьедестал
        ('melon_crack', S0['today'] - 0.08, 1), ('crowd_cheer', S0['today'] + 0.15, -12), *[('melon_thump', c('today1', 0.12 + i * 0.13), -5) for i in range(6)], ('stamp_thud', e('td_100', 0.05), -5), ('melon_crack', c('today2', 0.1), -8), ('medal_fanfare', c('today3', 0.02), -9), ('seed_spit', e('td_spit', 0.0), -4), ('crowd_cheer', e('td_spit', 0.2), -12),
        # кнопка: стук; консилиум; подписка; «занято!»
        ('teleport_pop', S0['button'], -10), *[('melon_thump', e('td_kn', -0.28 + i * 0.483), 1) for i in range(3)], ('melon_thump', c('button2', 0.35), -3), ('stamp_thud', e('td_wise', 0.14), -8), ('quiz_ding', e('td_sub', 0.08), -13), ('teleport_pop', e('td_sub'), -8), *[('melon_thump', e('td_next', -0.33 + i * 0.14), 0) for i in range(3)], ('crowd_ooh', e('td_next', 0.05), -11), ('whip_whoosh', DUR - 0.3, -10),
    ]
    for k in [q for q in E if q.startswith('cut_')]: sfx.append(('whip_whoosh', E[k] - 0.06, -19))
    beds = [('forest_loop', 0.0, S1['hook']), ('campfire_loop', S0['sahara'], S1['sahara']), ('forest_loop', S0['nile'], S1['nile']), ('campfire_loop', S0['tomb'], S1['tomb']), ('jungle_loop', S0['flask'], S1['flask']), ('feast_loop', S0['art'], S1['art']),
            ('restaurant_loop', S0['square'], S1['square']), ('kitchen_loop', S0['seedless'], S1['seedless']), ('crickets_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
