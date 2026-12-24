"""Звук 051 — Помидор. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (051): wolf_howl (вой), tomato_squish (сочный помидор — укус-бренд), stink_puff (облачко вони), crowd_gasp (зал ахнул)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: молоток, дверь суда, повестка, ахнули, клятва, укус
        ('gavel_bang', 0.0, 0), ('tomato_squish', 0.12, -5), ('door_swing', c('hook1', 0.0), -5), ('paper_whoosh', c('hook1', 0.12), -3), ('stamp_thud', c('hook1', 0.6), -5), ('gavel_bang', e('hk_tom', -0.12), -4), ('crowd_gasp', e('hk_tom', 0.05), -5),
        ('shimmer', c('hook3', 0.05), -7), ('quiz_ding', e('hk_fr', 0.0), -6), ('tiny_tuk', e('hk_sw', 0.05), -8), ('gavel_bang', e('hk_why', 0.0), -5), ('crowd_ooh', e('hk_q', 0.0), -9), ('typewriter', e('hk_call', 0.0), -10), ('tomato_squish', e('hk_hist', -0.05), 0), ('jaw_chomp', e('hk_hist', 0.0), -5),
        # Анды → Мексика: карта-лапы; бусинка; лупа; раскормили; имя
        ('scroll_unroll', S0['aztec'] - 0.18, -5), *[('tiny_tuk', S0['aztec'] + 0.1 + i * 0.16, -8) for i in range(6)], ('stamp_thud', e('az_and', -0.1), -7), ('leaf_storm', e('az_wild', -0.1), -9), ('pebbles_pour', c('aztec2', 0.0), -7), ('quiz_ding', e('az_bead', 0.0), -7),
        ('scroll_unroll', c('aztec3', 0.0), -8), ('stamp_thud', e('az_mex', 0.12), -7), ('pour_oil', e('az_fat', 0.0), -5), ('jelly_wobble', e('az_fat', 0.35), -3), ('bubbles_burst', e('az_fat', 0.75), -8), ('press_thunk', e('az_name', -0.05), -3), ('crowd_cheer', e('az_name', 0.05), -9),
        # Европа: каравелла; ахнули; кузина; двести лет
        ('wave_crash', S0['fear'] - 0.18, -5), ('seagulls', S0['fear'] + 0.2, -8), *[('tiny_tuk', S0['fear'] + 0.1 + i * 0.17, -9) for i in range(8)], ('stamp_thud', e('fe_eu', 0.1), -7), ('crowd_gasp', e('fe_gasp', -0.05), -1), ('record_scratch', e('fe_bel', -0.1), -6), ('gong_hit', e('fe_bel', 0.05), -8),
        ('goblet_clink', e('fe_eng', 0.0), -9), *[('clock_tick_heavy', c('fear4', 0.05 + i * 0.22), -6) for i in range(4)], ('visor_tink', e('fe_200', 0.0), -8), ('shimmer', e('fe_look', 0.3), -9), ('bubble_pop_soft', e('fe_far', 0.0), -9),
        # волчий персик: вой; табличка; лист; вонь; муха
        ('wolf_howl', S0['wolf'] - 0.1, -5), ('press_thunk', e('wo_name', 0.0), -4), ('press_thunk', e('wo_per', 0.0), -3), ('crowd_ooh', e('wo_per', 0.1), -10), ('snout_suck', e('wo_leaf', -0.05), -4), ('stink_puff', e('wo_fu', -0.05), -2), ('bee_buzz', e('wo_fu', 0.1), -10), ('stink_puff', e('wo_st', 0.0), -5), ('smetana_plop', e('wo_st', 0.45), -6), ('leaf_storm', e('wo_but', 0.0), -9), ('quiz_ding', e('wo_not', 0.0), -5),
        # Неаполь: карта; прыжок; плюх; книга; часы; встреча
        ('scroll_unroll', S0['sauce'] - 0.16, -5), ('tomato_squish', S0['sauce'] - 0.1, -4), *[('tiny_tuk', S0['sauce'] + 0.05 + i * 0.16, -9) for i in range(5)], ('stamp_thud', e('sa_nap', 0.0), -7), ('goblet_clink', e('sa_lat', 0.0), -9), ('whip_whoosh', e('sa_risk', -0.1), -5), ('smetana_plop', e('sa_risk', 0.2), 0), ('tomato_squish', e('sa_risk', 0.24), -1),
        ('bubbles_burst', e('sa_risk', 0.6), -7), ('typewriter', e('sa_sauce', -0.3), -8), ('shimmer', e('sa_sauce', 0.0), -7), ('record_scratch', e('sa_mac', -0.2), -8), ('clock_tick_heavy', e('sa_mac', 0.2), -5), ('clock_tick_heavy', e('sa_mac', 0.6), -5), ('handbell', c('sauce4', 0.0), -4), *[('clock_tick_heavy', c('sauce4', 0.1 + i * 0.13), -6) for i in range(5)], ('crowd_cheer', e('sa_100', 0.4), -8),
        # внутри: нож; тоннель; пробирки; ба!; штамп
        ('knife_tuk', S0['inside'] - 0.12, -1), ('tomato_squish', S0['inside'] + 0.0, -1), ('quiz_buzz', e('in_fr', 0.1), -12), ('snout_suck', e('in_dive', -0.05), -2), ('wind_gust', e('in_dive', 0.1), -6), ('juice_sac_squish', e('in_clue', 0.0), -5), ('goblet_clink', e('in_juice', -0.1), -6), ('pour_oil', e('in_juice', 0.0), -3), ('goblet_clink', e('in_seed', -0.1), -6), ('bubbles_burst', e('in_seed', 0.0), -5), ('teleport_pop', e('in_ba', -0.05), -4), ('stamp_thud', e('in_ber', 0.0), 0), ('medal_fanfare', e('in_ber', 0.05), -8),
        # порт: ящики; гудок; усы; карта; касса; фрукты танцуют; хитрец
        ('press_thunk', S0['money'] - 0.15, -1), ('press_thunk', S0['money'] + 0.02, -4), ('steamer_horn', S0['money'] + 0.25, -8), ('quiz_ding', e('mo_why', 0.1), -11), ('cloth_rip', e('mo_fr', -0.05), -6), ('teleport_pop', e('mo_fr', 0.05), -4), ('scroll_unroll', c('money2', 0.0), -7), *[('tiny_tuk', c('money2', 0.1 + i * 0.16), -8) for i in range(6)], ('stamp_thud', e('mo_veg', 0.3), -8),
        ('cash_register', e('mo_tax', -0.05), -1), ('jaw_chomp', e('mo_tax', 0.3), -6), ('cash_register', e('mo_tax', 0.55), -6), ('oompah_horn', e('mo_free', 0.0), -6), ('quiz_ding', e('mo_no', 0.0), -5), ('record_scratch', e('mo_sly', -0.08), -3), ('crowd_ooh', e('mo_sly', 0.05), -6),
        # ★ приговор: молоток; суп — да; торт — нет; барабан; овощ!
        ('gavel_bang', S0['verdict'] - 0.05, 0), ('drum_march', S0['verdict'] + 0.2, -10), ('gavel_bang', e('ve_simple', 0.0), -5), ('whip_whoosh', c('verdict2', 0.0), -6), ('smetana_plop', e('ve_soup', 0.28), -1), ('tomato_squish', e('ve_soup', 0.3), -4), ('stamp_thud', e('ve_yes', 0.0), -2), ('quiz_ding', e('ve_yes', 0.05), -3),
        ('jelly_wobble', e('ve_des', -0.1), -5), ('quiz_buzz', e('ve_no', 0.0), -1), ('stamp_thud', e('ve_no', 0.0), -3), ('crowd_gasp', e('ve_no', 0.1), -8), ('drum_march', e('ve_so', -0.05), -4), ('gavel_bang', e('ve_veg', -0.08), 1), ('crowd_cheer', e('ve_veg', 0.05), -2), ('fireworks', e('ve_veg', 0.1), -8),
        # рынок: дождь томатов; карта; весы; кот-гирька
        *[('tomato_squish', S0['today'] - 0.15 + i * 0.14, -4 - i) for i in range(4)], ('crowd_cheer', e('to_sad', -0.05), -9), ('scroll_unroll', c('today1', 0.0), -7), *[('teleport_pop', c('today1', 0.1 + i * 0.12), -11) for i in range(8)], ('stamp_thud', e('to_200', -0.1), -6), ('press_thunk', e('to_rec', 0.0), 0), ('dough_stretch', e('to_rec', 0.15), -7), ('cat_meow', e('to_7', 0.1), -9), ('goblet_clink', e('to_7', 0.0), -10), ('jelly_wobble', e('to_fat', 0.0), -5),
        # кнопка: молоток; арбуз крадётся; паспорт; опознание
        ('gavel_bang', e('to_end', 0.0), -3), *[('tiny_tuk', e('to_end', 0.25 + i * 0.14), -7) for i in range(6)], ('record_scratch', e('to_stop', 0.0), -4), ('paper_whoosh', e('to_mel', -0.05), -5), ('stamp_thud', e('to_ber', 0.0), 0), ('paper_whoosh', e('to_who', 0.0), -7), ('false_alarm', e('to_next', -0.4), -9), ('phone_buzz', e('to_next', 0.3), -12),
    ]
    for k in sorted(E):
        if k.startswith('cut_'):
            sfx.append(('whip_whoosh', E[k] - 0.05, -15))
    beds = [
        ('restaurant_loop', 0.0, S1['hook']), ('forest_loop', S0['aztec'], S1['aztec']), ('city_loop', S0['fear'], S1['fear']), ('crickets_loop', S0['wolf'], S1['wolf']), ('kitchen_loop', S0['sauce'], S1['sauce']),
        ('underwater_loop', S0['inside'], S1['inside']), ('harbor_loop', S0['money'], S1['money']), ('restaurant_loop', S0['verdict'], S1['verdict']), ('bazaar_loop', S0['today'], DUR),
    ]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
