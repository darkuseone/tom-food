"""Звук 042 — Мандарин. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (042): citrus_peel (кожуру сдирают, ASMR), zest_spray (пшик цедры — только тихо), juice_sac_squish (лопаются мешочки сока),
envelope_tear (рвут конверт с тестом), pomelo_thud (мама-помело падает на весы)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: мандарин трескается, кожура расходится, брызги; младенец — «поп»; отъезд в студию; конверт; кто мать — луч по силуэтам; укус дольки
        ('citrus_peel', 0.0, 2), ('zest_spray', 0.25, -20), ('juice_sac_squish', e('hk_son', -0.1), -6), ('teleport_pop', e('hk_son', 0.1), -10),
        ('whip_whoosh', e('hk_out', -0.05), -8), ('crowd_ooh', e('hk_out', 0.15), -14), ('paper_whoosh', e('hk_test'), -8), ('quiz_ding', e('hk_dna'), -14),
        ('quiz_buzz', e('hk_who'), -14), *[('tiny_tuk', e('hk_who', 0.1 + i * 0.16), -14) for i in range(5)], ('juice_sac_squish', e('hk_bite', -0.05), -2), ('drip_plop', e('hk_bite', 0.35), -12),
        # книга: спираль кожуры; эрху; отец приосанился; кисть; свиток; 27 сортов — дробь; печать
        ('citrus_peel', S0['book'] - 0.25, -3), ('bubble_pop_soft', e('bk_dad'), -12), ('erhu_sting', e('bk_china', -0.1), -10), ('chalk_write', e('bk_write'), -18),
        ('scroll_unroll', e('bk_book', -0.1), -8), *[('tiny_tuk', e('bk_27', i * 0.07), -16) for i in range(9)], ('stamp_thud', e('bk_seal'), -4),
        # порт: капля туши; чайки; ткань шляпы; гонг чиновника; цепочка слов; гиря на чашу; все кивают
        ('drip_plop', S0['port'] - 0.15, -4), ('seagulls', S0['port'] + 0.3, -14), ('ship_creak_loop', e('pt_euro'), -22), ('poof_cloth', e('pt_mand'), -10),
        ('gong_hit', e('pt_off'), -10), ('scroll_unroll', e('pt_skr'), -14), ('shimmer', e('pt_sov'), -12), ('wood_bonk', e('pt_table'), -14),
        ('pomelo_thud', e('pt_kg'), -8), ('coins_pouch', e('pt_kg', 0.1), -18), ('jelly_wobble', e('pt_nod'), -10), ('crowd_cheer', e('pt_nod', 0.2), -20),
        # участок: срез-колесо; лампа; фонарь в лицо; родословная; внук! — штамп
        ('whip_whoosh', S0['lineup'] - 0.1, -4), ('zest_spray', S0['lineup'] + 0.05, -22), ('watch_click', S0['lineup'] + 0.55, -8),
        ('watch_click', e('ln_lem', -0.05), -6), ('record_scratch', e('ln_lem', 0.15), -16), ('drip_plop', e('ln_lem', 0.35), -12),
        ('paper_whoosh', e('ln_ali'), -8), *[('tiny_tuk', e('ln_ali', 0.15 + i * 0.25), -12) for i in range(3)], ('teleport_pop', e('ln_kid'), -10), ('stamp_thud', e('ln_kid', 0.15), -3),
        # Барбадос: пальмовый лист; волна; пушки фрегата; замах, удар мачете — сок; очки; отец
        ('whip_whoosh', S0['barbados'] - 0.05, -4), ('bird_flutter', S0['barbados'] + 0.05, -10), ('goblet_clink', e('bb_grp'), -12), ('wave_crash', e('bb_isl', -0.2), -12),
        ('cannon_boom', e('bb_age'), -8), ('whip_whoosh', e('bb_self', -0.2), -14), ('knife_tuk', e('bb_son'), 0), ('juice_sac_squish', e('bb_son', 0.03), 0),
        ('zest_spray', e('bb_son', 0.05), -20), ('tiny_tuk', e('bb_son', 0.5), -10), ('teleport_pop', e('bb_or', -0.1), -12), ('quiz_ding', e('bb_or', 0.1), -14),
        # Алжир: арка; клементин вырос; колокол приюта; нож садовника; рамы вспыхивают; дед! ; хлопушка
        ('dust_whoosh', S0['algeria'] - 0.1, -8), ('bubble_pop_soft', e('al_cl'), -10), ('church_bells', e('al_alg', -0.2), -14), ('knife_tuk', e('al_man', -0.3), -14),
        ('shimmer', e('al_man'), -18), ('quiz_ding', e('al_par'), -12), ('gong_hit', e('al_gr'), -12), ('crowd_ooh', e('al_gr', 0.1), -14), ('clapperboard', e('al_tv', 0.05), -2),
        # лаборатория ★: молния-ДНК; пузырьки; конверт рвётся; падение мамы; весы; характер; пауза — звон
        ('whip_whoosh', S0['reveal'] - 0.1, -6), *[('tiny_tuk', S0['reveal'] + i * 0.05, -18) for i in range(8)], ('bubbles_burst', S0['reveal'] + 0.6, -20),
        ('envelope_tear', e('rv_open'), 1), ('shimmer', e('rv_open', 0.3), -8), ('pomelo_thud', e('rv_mum', 0.22), 4), ('goblet_clink', e('rv_mum', 0.3), -10),
        ('crowd_ooh', e('rv_mum', 0.35), -10), ('teleport_pop', e('rv_mum', 0.6), -10), ('quiz_ding', e('rv_kg'), -10), ('medal_fanfare', e('rv_char'), -16), ('tiny_tuk', e('rv_gag'), -6),
        # ТОМ-МАЛЫШ внутри: нырок; мешочек лопнул; следы — шлёп-шлёп; пятая часть
        ('dive_splash', S0['inside'] - 0.1, -4), ('bubbles_burst', S0['inside'] + 0.4, -10), ('juice_sac_squish', e('in_pom', -0.05), 2), ('shimmer', e('in_pom', 0.1), -14),
        *[('drip_plop', e('in_trace', i * 0.16), -8) for i in range(5)], ('bubbles_burst', e('in_clem'), -14), ('quiz_ding', e('in_fifth'), -10), ('teleport_pop', e('in_fifth', -0.08), -10),
        # сегодня: кожура-звезда; бубенцы; гора растёт; салют; эрху; пара; золото
        ('citrus_peel', S0['today'] - 0.15, -2), ('sleigh_bells', S0['today'] + 0.2, -10), *[('bubble_pop_soft', e('td_50', i * 0.18), -10) for i in range(4)],
        ('fireworks', e('td_50', 0.6), -18), ('erhu_sting', e('td_china'), -14), ('teleport_pop', e('td_pair', -0.2), -12), ('shimmer', e('td_gold'), -4), ('coin_ring', e('td_gold', 0.1), -10),
        # кнопка: чистит — ASMR; счёт долек; вопрос; ПОДПИШИСЬ; брызги к петле
        ('citrus_peel', e('td_peel'), 3), ('zest_spray', e('td_peel', 0.3), -20), *[('tiny_tuk', e('td_count', i * 0.13), -10) for i in range(10)],
        ('quiz_ding', e('td_q'), -12), ('teleport_pop', e('td_sub'), -12), ('sleigh_bells', e('td_sub', 0.2), -14), ('juice_sac_squish', e('td_more'), -4), ('citrus_peel', e('td_more', 0.3), -6),
    ]
    # монтаж 22.12.2026: у каждой склейки — свой звук по смыслу вставки (ровный мягкий свист под ним)
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    for k in [q for q in E if q.startswith('cut_')]: sfx.append(('whip_whoosh', E[k] - 0.06, -19))
    sfx += [
        ('paper_whoosh', c('hook1'), -8), ('shimmer', c('hook1', 0.1), -14), ('clock_tick_heavy', c('hook2'), -10), ('clock_tick_heavy', c('hook2', 0.45), -10),
        ('scroll_unroll', c('book1'), -10), ('bubble_pop_soft', c('book1', 0.25), -8), ('chalk_write', c('book2', 0.05), -10), ('drip_plop', c('book2', 1.0), -12), ('stamp_thud', c('book4', 0.15), -10),
        ('wood_bonk', c('port1'), -8), ('teleport_pop', c('port1', 0.3), -10), ('wood_bonk', c('port2', 0.45), -8), ('wood_bonk', c('port2', 1.0), -8), ('wood_bonk', c('port2', 1.45), -8),
        ('goblet_clink', c('port3', 0.05), -10), ('gavel_bang', c('port3', 0.5), -8), ('camera_flash', c('lineup2'), -6), ('stamp_thud', c('barbados1', 1.1), -4), ('paper_whoosh', c('barbados1'), -8),
        ('knife_tuk', c('barbados3'), -4), ('bird_flutter', c('algeria1'), -12), ('bubble_pop_soft', c('algeria1', 0.3), -8), ('teleport_pop', c('algeria3', 0.1), -8), ('watch_click', c('algeria4'), -4), ('crowd_ooh', c('algeria4', 0.2), -14),
        ('coin_ring', c('reveal3'), -10), ('tiny_tuk', c('reveal3', 0.2), -8), ('shimmer', c('reveal4'), -14), ('bubbles_burst', c('inside1'), -12), ('knife_chop', c('inside2', 0.1), -14), ('juice_sac_squish', c('inside2', 1.1), -4),
        ('dust_whoosh', c('today1'), -12), ('steamer_horn', c('today1', 0.4), -20), ('gong_hit', c('today2'), -10), ('coins_pouch', c('today3', 0.3), -6), ('fireworks', c('today3', 0.35), -14), ('bubble_pop_soft', c('button1'), -8),
    ]
    beds = [('restaurant_loop', E['hk_out'], S1['hook']), ('crickets_loop', S0['book'], S1['book']), ('harbor_loop', S0['port'], S1['port']),
            ('metro_loop', S0['lineup'], S1['lineup']), ('harbor_loop', S0['barbados'], S1['barbados']), ('bazaar_loop', S0['algeria'], S1['algeria']),
            ('space_station_loop', S0['reveal'], S1['reveal']), ('cave_drip_loop', S0['inside'], S1['inside']), ('campfire_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)   # музыка без затухания на стыке, мастер −14 LUFS
