"""Звук 052 — Кокос. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (052): coconut_knock (стук по скорлупе — подпись выпуска), coconut_gurgle (голова булькнула), coconut_crack (раскол), coconut_rain (град кокосов)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: стук, следы, скрип глаз, мяу, бульк, укус
        ('coconut_knock', 0.0, 2), ('gong_hit', 0.05, -10), *[('tiny_tuk', c('hook1', 0.05 + i * 0.16), -5) for i in range(5)], ('pebbles_pour', c('hook1', 0.1), -7), ('crowd_gasp', e('hk_head', 0.0), -9), ('record_scratch', e('hk_hair', -0.08), -7), ('bubble_pop_soft', e('hk_3', -0.08), -2), ('bubble_pop_soft', e('hk_3', 0.03), -2), ('bubble_pop_soft', e('hk_3', 0.14), -2),
        ('cat_meow', e('hk_meow', -0.05), -5), ('coconut_gurgle', e('hk_glug', -0.05), 3), ('bubbles_burst', e('hk_glug', 0.25), -7), ('coconut_crack', e('hk_hist', -0.05), 2), ('jaw_chomp', e('hk_hist', 0.0), -5),
        # палуба: туман, кокос из сундука, лупа, коко, кроватка
        ('wind_gust', S0['ghost'] - 0.2, -4), ('door_swing', S0['ghost'] + 0.2, -6), ('coconut_knock', e('gh_c', 0.0), 0), ('quiz_ding', e('gh_me', 0.0), -10), ('crowd_gasp', e('gh_port', 0.0), -4), ('visor_tink', e('gh_port', 0.3), -7), *[('tiny_tuk', e('gh_3', -0.1 + i * 0.12), -4) for i in range(3)], ('gong_hit', e('gh_name', -0.05), -3), ('press_thunk', e('gh_name', 0.0), -4),
        ('wolf_howl', e('gh_boo', 0.0), -9), ('teleport_pop', c('ghost4', 0.05), -4), ('coconut_knock', e('gh_kid', 0.0), -2),
        # океан: волна, карта, акула, счётчик, росток, весло
        ('wave_crash', S0['drift'] - 0.18, -3), ('seagulls', S0['drift'] + 0.2, -8), ('scroll_unroll', c('drift1', 0.0), -6), *[('tiny_tuk', c('drift1', 0.1 + i * 0.16), -8) for i in range(6)], ('smetana_plop', e('dr_swim', 0.0), -3), ('jaw_chomp', e('dr_oc', 0.45), -2), ('coconut_knock', e('dr_oc', 0.5), 1), *[('clock_tick_heavy', e('dr_110', -0.2 + i * 0.14), -8) for i in range(6)], ('quiz_ding', e('dr_110', 0.65), -7),
        ('dough_stretch', e('dr_gr', -0.25), -2), ('teleport_pop', e('dr_gr', 0.05), -3), ('shimmer', e('dr_gr', 0.15), -7), ('wave_crash', e('dr_oar', -0.3), -9),
        # лодки: парус, кокосы летят, три причины, карта
        ('cloth_rip', S0['canoe'] - 0.12, -8), ('poof_cloth', S0['canoe'] - 0.05, -3), *[('coconut_knock', e('cn_isl', 0.05 + i * 0.33), -5) for i in range(4)], ('wave_crash', e('cn_boat', 0.0), -8), ('coconut_crack', e('cn_food', -0.1), -4), ('stamp_thud', e('cn_food', 0.0), -6), ('drip_plop', e('cn_wat', -0.05), -1), ('stamp_thud', e('cn_wat', 0.0), -6), ('dough_stretch', e('cn_rope', -0.05), -5), ('stamp_thud', e('cn_rope', 0.0), -5),
        ('scroll_unroll', c('canoe4', 0.0), -7), *[('tiny_tuk', c('canoe4', 0.1 + i * 0.15), -8) for i in range(6)], ('stamp_thud', e('cn_mad', -0.1), -5),
        # Кабакон: листья, карта, гонг, меню, нимб, весы
        ('leaf_storm', S0['cult'] - 0.16, -3), ('steamer_horn', S0['cult'] + 0.2, -10), *[('tiny_tuk', S0['cult'] + 0.15 + i * 0.16, -8) for i in range(6)], ('record_scratch', e('cu_over', -0.1), -5), ('coconut_knock', e('cu_isl', 0.0), -5), *[('coconut_knock', e('cu_only', -0.2 + i * 0.1), -5) for i in range(6)], ('jaw_chomp', e('cu_coc', 0.0), -4), ('church_bells', e('cu_imm', -0.4), -11), ('shimmer', e('cu_imm', -0.2), -6),
        ('stone_mill_grind', e('cu_dry', 0.0), -9), ('tiny_tuk', e('cu_dry', 0.3), -5), ('gong_hit', e('cu_39', -0.05), -6), ('press_thunk', e('cu_39', 0.0), -1), ('crowd_ooh', e('cu_39', 0.15), -7),
        # внутри: раскол, нырок, бидон, капля, пресс, обман
        ('coconut_crack', S0['inside'] - 0.05, 3), ('drip_plop', S0['inside'] + 0.4, -4), ('smetana_plop', e('in_dive', -0.05), 0), ('bubbles_burst', e('in_dive', 0.1), -3), ('visor_tink', e('in_milk', 0.0), -6), ('quiz_buzz', e('in_no', 0.0), -3), ('pistachio_crack', e('in_no', -0.05), -5), ('drip_plop', e('in_wat', -0.05), 0), ('bubble_pop_soft', e('in_wat', 0.1), -4),
        ('juice_sac_squish', e('in_press', -0.1), -2), ('pour_oil', e('in_press', 0.15), -3), ('snout_suck', e('in_flesh', 0.0), -5), ('cat_meow', e('in_cat', 0.0), -7),
        # Таиланд: лианы, карта, лезет, диплом, град, зонт
        ('leaf_storm', S0['monkey'] - 0.16, -3), ('monkey_chatter', S0['monkey'] + 0.05, -8), ('scroll_unroll', c('monkey1', 0.0), -7), ('stamp_thud', e('mk_thai', 0.0), -6), *[('tiny_tuk', e('mk_climb', i * 0.13), -4) for i in range(4)], ('monkey_chatter', e('mk_mon', -0.3), -2), ('medal_fanfare', e('mk_mon', -0.1), -8), ('coconut_rain', e('mk_me', 0.0), 0), ('poof_cloth', e('mk_umb', -0.08), 0), ('coconut_knock', e('mk_umb', 0.25), 0),
        # ★ редакция: град, печать, 150, байка, слух
        ('coconut_rain', S0['fall'] - 0.2, 2), ('typewriter', S0['fall'] + 0.15, -6), ('paper_whoosh', c('fall1', 0.0), -2), ('press_thunk', e('fa_kill', 0.15), -2), ('crowd_gasp', e('fa_150', -0.05), -3), ('false_alarm', e('fa_150', 0.1), -11), ('gong_hit', e('fa_year', 0.0), -9), ('record_scratch', e('fa_but', -0.08), -3), ('stamp_thud', e('fa_myth', -0.05), 2), ('coconut_crack', e('fa_myth', 0.0), -3), ('crowd_cheer', e('fa_myth', 0.15), -6), ('poof_cloth', e('fa_myth', 0.2), -5),
        *[('parrot_squawk', c('fall4', 0.05 + i * 0.2), -8 + i) for i in range(3)], ('quiz_ding', e('fa_2', 0.0), -3),
        # дома: пена, карта, суп, щётка
        ('bubbles_burst', S0['today'] - 0.15, -1), ('jelly_wobble', e('to_nofear', 0.0), -6), ('scroll_unroll', c('today1', 0.0), -7), *[('teleport_pop', c('today1', 0.1 + i * 0.12), -11) for i in range(8)], ('stamp_thud', e('to_60', -0.1), -5), ('goblet_clink', e('to_soup', 0.0), -6), ('steam_hiss', e('to_all', 0.1), -10), ('razor_scrape', e('to_br', 0.0), -5), ('bubbles_burst', e('to_br', 0.1), -4),
        # кнопка: подушка, автобус, тишина, шахматы, имя
        ('coconut_knock', e('to_head', 0.0), 0), ('coach_roll', c('button1', 0.0), -6), ('handbell', e('to_home', 0.0), -7), ('clock_tick_heavy', e('to_sil', 0.0), -5), ('clock_tick_heavy', e('to_sil', 0.35), -6), ('knife_tuk', e('to_arg', -0.1), -4), ('coconut_gurgle', e('to_arg', 0.15), -2), *[('paper_whoosh', e('to_how', i * 0.2), -8) for i in range(3)], ('coconut_knock', e('to_write', 0.0), 0), ('chalk_write', e('to_write', 0.1), -9),
    ]
    for k in sorted(E):
        if k.startswith('cut_'):
            sfx.append(('whip_whoosh', E[k] - 0.05, -15))
    beds = [
        ('crickets_loop', 0.0, S1['hook']), ('ship_creak_loop', S0['ghost'], S1['ghost']), ('heavy_water_loop', S0['drift'], S1['drift']), ('harbor_loop', S0['canoe'], S1['canoe']), ('jungle_loop', S0['cult'], S1['cult']),
        ('underwater_loop', S0['inside'], S1['inside']), ('jungle_loop', S0['monkey'], S1['monkey']), ('factory_loop', S0['fall'], S1['fall']), ('kitchen_loop', S0['today'], DUR),
    ]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
