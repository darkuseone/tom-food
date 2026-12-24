"""Звук 050 — Перец чили. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (050): dragon_breath (рёв огня изо рта), fire_truck_siren (пожарная сирена), chili_snap (хруст свежего стручка — укус-бренд), false_alarm (звонок датчика), parrot_squawk (крик тропической птицы)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: хруст, огонь, телефон-рот, сирена, протокол, пар
        ('chili_snap', 0.0, 0), ('dragon_breath', 0.12, -3), ('dragon_breath', 1.0, -7), ('typewriter', c('hook1', 0.0), -9), ('false_alarm', c('hook1', 0.05), -8), ('fire_truck_siren', c('hook2', 0.0), -5), ('coach_roll', c('hook2', 0.05), -9), ('dragon_breath', c('hook3', 0.0), -6), ('door_swing', c('hook3', 0.1), -8), ('scroll_unroll', c('hook4', 0.0), -8), ('quiz_buzz', c('hook4', 0.12), -7), ('quiz_buzz', c('hook4', 0.25), -7), ('quiz_buzz', c('hook4', 0.38), -5), ('record_scratch', e('hk_no', 0.1), -10), ('crowd_ooh', e('hk_who', 0.05), -9), ('cat_meow', e('hk_who', 0.5), -9), ('chili_snap', LS('h2') + 0.15, -1),
        # Америка: карта-лупа; плита; календарь; каравелла; мешок; табличка
        ('scroll_unroll', S0['columbus'] - 0.18, -5), *[('tiny_tuk', S0['columbus'] + 0.1 + i * 0.16, -8) for i in range(6)], ('stamp_thud', S0['columbus'] + 0.95, -8), ('chili_snap', e('co_eat', 0.0), -5), ('crowd_cheer', e('co_eat', 0.1), -12), ('gong_hit', e('co_6', 0.0), -7), ('stone_mill_grind', e('co_6', 0.1), -10), ('wave_crash', c('columbus3', 0.0), -8), ('seagulls', c('columbus3', 0.15), -11), ('pebbles_pour', c('columbus4', 0.0), -4), ('teleport_pop', c('columbus4', 0.18), -6), ('quiz_buzz', e('co_no', 0.0), -8), ('stamp_thud', e('co_name', -0.05), -2), ('press_thunk', e('co_name', 0.0), -5),
        # Азия: каравелла вокруг Африки; ящик; пустые миски; тишина
        ('wave_crash', S0['asia'] - 0.18, -4), *[('tiny_tuk', S0['asia'] + 0.05 + i * 0.16, -8) for i in range(7)], ('stamp_thud', S0['asia'] + 1.2, -8), ('press_thunk', e('as_as', 0.0), -4), ('teleport_pop', e('as_as', 0.1), -6), *[('goblet_clink', c('asia2', i * 0.14), -7 + i) for i in range(3)], ('quiz_buzz', e('as_no', -0.1), -9), ('handbell', e('as_no', 0.2), -7), ('gong_hit', e('as_no', 0.55), -10),
        # Сковилл: лампа; капли; вода; счётчик; рекорд
        ('bubbles_burst', S0['scoville'] - 0.18, -3), ('goblet_clink', S0['scoville'] + 0.3, -9), ('dragon_breath', e('sv_evil', 0.0), -7), ('pour_oil', e('sv_dil', 0.0), -5), *[('smetana_plop', c('scoville3', 0.05 + i * 0.13), -6 - i) for i in range(4)], ('juice_sac_squish', e('sv_wat', 0.0), -9), ('medal_fanfare', e('sv_rec', 0.0), -6), ('crowd_cheer', e('sv_rec', 0.1), -9), ('cash_register', c('scoville5', 0.05), -5), *[('tiny_tuk', c('scoville5', 0.1 + i * 0.09), -9) for i in range(7)], ('dragon_breath', e('sv_mln', 0.0), -7),
        # вода → хуже → молоко
        ('wave_crash', S0['milk'] - 0.18, -1), ('goblet_clink', S0['milk'] + 0.4, -10), ('pour_oil', e('mk_wat', -0.05), -2), ('dragon_breath', e('mk_wrs', -0.05), -1), ('crowd_ooh', e('mk_wrs', 0.1), -9), ('bubble_pop_soft', c('milk3', 0.05), -5), ('bubbles_burst', c('milk3', 0.2), -7), ('quiz_buzz', e('mk_dis', 0.0), -8), ('medal_fanfare', e('mk_milk', -0.1), -5), ('poof_cloth', e('mk_milk', 0.0), -5), ('steam_hiss', c('milk5', 0.15), -6), ('smetana_plop', c('milk5', 0.05), -4), ('cat_meow', e('mk_cats', 0.0), -3), ('cat_meow', e('mk_cats', 0.3), -7), ('crowd_cheer', e('mk_cats', 0.1), -10),
        # ★ во рту: язык; датчик; чайник; чили; штамп
        ('snout_suck', S0['mouth'] - 0.18, -1), ('drip_plop', S0['mouth'] + 0.4, -6), ('wind_gust', e('mo_fire', 0.0), -9), ('smetana_plop', e('mo_dive', 0.0), -4), ('press_thunk', e('mo_sens', -0.05), -2), ('shimmer', e('mo_heat', 0.0), -8), ('press_thunk', c('mouth2', 0.0), -7), ('steam_hiss', e('mo_ket', -0.1), -5), ('false_alarm', e('mo_ket', 0.0), -3), ('vault_door', e('mo_ket', 0.0), -10), ('chili_snap', e('mo_chi', -0.1), -5), ('false_alarm', e('mo_chi', 0.0), -1), ('stamp_thud', e('mo_false', -0.05), 0), ('stamp_passport', e('mo_false', 0.0), -4),
        # нора: челюсти; допрос; мышь жуёт; зубы
        ('jaw_chomp', S0['chew'] - 0.2, 0), ('door_swing', S0['chew'] + 0.35, -10), ('quiz_ding', e('bi_lie', 0.0), -8), ('chili_snap', e('bi_chew', -0.1), -2), ('jaw_chomp', e('bi_chew', 0.15), -6), ('jaw_chomp', e('bi_teeth', 0.2), -2), ('pistachio_crack', e('bi_teeth', 0.25), -3), ('apple_crunch', e('bi_seed', 0.0), -5), ('pebbles_pour', e('bi_seed', 0.1), -7),
        # джунгли: перья; птица глотает; карта
        ('leaf_storm', S0['birds'] - 0.2, -2), ('parrot_squawk', e('bi_bird', -0.05), -1), ('smetana_plop', e('bi_whole', 0.0), -4), ('scroll_unroll', c('birds1', 0.0), -8), ('parrot_squawk', c('birds1', 0.4), -7), *[('teleport_pop', c('birds1', 0.3 + i * 0.22), -9) for i in range(3)], ('shimmer', e('bi_none', 0.1), -9),
        # фиеста: стручки; чертёж; толпа; карта; просьба
        ('pebbles_pour', S0['today'] - 0.18, -2), ('drum_march', S0['today'] + 0.1, -10), ('scroll_unroll', c('today1', 0.0), -7), ('stamp_thud', c('today1', 0.32), -1), ('crowd_cheer', e('to_like', -0.05), -3), ('fireworks', e('to_like', 0.1), -7), ('scroll_unroll', c('today3', 0.0), -7), *[('teleport_pop', c('today3', i * 0.09), -9) for i in range(6)], ('gong_hit', e('to_40', 0.05), -7), ('cash_register', e('to_40', 0.5), -9), ('crowd_ooh', e('to_ask', 0.0), -7), ('dragon_breath', e('to_hot', 0.0), -4),
        # кнопка: пожарные; учения; весы
        ('fire_truck_siren', e('to_fire', 0.1), -11), ('stamp_passport', c('button1', 0.2), -4), ('handbell', e('to_ex', 0.0), -6), ('quiz_ding', e('to_you', 0.0), -9), ('smetana_plop', c('button3', 0.05), -5), ('quiz_ding', e('to_no', 0.2), -9), ('dragon_breath', e('to_more', -0.05), -3), ('crowd_cheer', e('to_more', 0.1), -8), ('cat_meow', e('to_say', 0.05), -8),
    ]
    for k in sorted(E):
        if k.startswith('cut_'):
            sfx.append(('whip_whoosh', E[k] - 0.05, -15))
    beds = [
        ('city_loop', 0.0, S1['hook']), ('campfire_loop', S0['columbus'], S1['columbus']), ('bazaar_loop', S0['asia'], S1['asia']), ('cabin_loop', S0['scoville'], S1['scoville']), ('kitchen_loop', S0['milk'], S1['milk']),
        ('cave_drip_loop', S0['mouth'], S1['mouth']), ('crickets_loop', S0['chew'], S1['chew']), ('jungle_loop', S0['birds'], S1['birds']), ('feast_loop', S0['today'], DUR),
    ]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
