"""Звук 040 — Творог. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (040): whey_drip_cloth (сыворотка капает сквозь марлю, ASMR), blender_whirr (блендер, TikTok-мороженое),
uilleann_sting (ирландская волынка — подпись эпохи), visor_tink (ложка звякает о стекло шлема)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: галактика творожных зёрен мерцает, ложка входит, ЗАЧЕРПНУЛА (ASMR), пролёт сквозь ложку, ценник шлёпнулся, мел, кварки вылетают, прищур, укус
        ('shimmer', 0.05, -14), ('whip_whoosh', 0.35, -14), ('tvorog_squish', e('hk_lift', -0.05), -1), ('pebbles_pour', e('hk_lift', 0.15), -16),
        ('vortex_suck', e('hk_out', -0.1), -10), ('clock_tick_heavy', e('hk_out', 0.6), -18), ('paper_whoosh', e('hk_tag', -0.2), -14), ('stamp_thud', e('hk_tag'), -6),
        ('chalk_write', e('hk_phys'), -12), ('teleport_pop', e('hk_q'), -10), ('electric_zap', e('hk_q', 0.1), -16), ('jelly_wobble', e('hk_q', 0.3), -14),
        ('watch_click', e('hk_why'), -12), ('tvorog_squish', e('hk_bite', 0.05), -3), ('jaw_chomp', e('hk_bite', 0.15), -8),
        # неолит: глиняное сито — дырочки растут, корова, сито в лапах, лупа в поры, капли жира, льёт молоко, СЫВОРОТКА КАПАЕТ (ASMR), творог
        ('grain_pour', S0['neolith'] - 0.15, -10), ('clay_scratch', S0['neolith'], -12), ('cow_moo', S0['neolith'] + 0.9, -18),
        ('clay_scratch', e('ne_sieve'), -10), ('tiny_tuk', e('ne_sieve', 0.2), -14), ('whip_whoosh', e('ne_pore', -0.1), -16), ('shimmer', e('ne_pore', 0.1), -18),
        ('bubble_pop_soft', e('ne_fat'), -12), ('bubble_pop_soft', e('ne_fat', 0.25), -14), ('honey_pour', e('ne_pour', -0.05), -9),
        ('whey_drip_cloth', e('ne_whey', -0.1), -2), ('drip_plop', e('ne_whey', 0.5), -12), ('tvorog_squish', e('ne_curd'), -4), ('quiz_ding', e('ne_curd', 0.3), -16),
        # лактоза: огромная капля сыворотки падает — круг, «Зачем?», сосед пьёт, рентген живота — пузыри, ест творог, ухмылка
        ('drip_plop', S0['lactose'] - 0.2, -3), ('bubbles_burst', S0['lactose'], -14), ('snore_zzz', S0['lactose'] + 0.6, -20), ('record_scratch', e('lc_why'), -14),
        ('soup_slurp', e('lc_adult', 0.1), -8), ('electric_zap', e('lc_dig', -0.05), -18), ('ferment_bubble', e('lc_dig', 0.1), -8),
        ('fork_squish', e('lc_curd'), -8), ('shimmer', e('lc_less'), -14), ('quiz_ding', e('lc_less', 0.2), -16),
        # рынок XIV: марля падает и поднимается, колокол кирхи, гусли — славяне, умпа — немцы, звёздочки «не выговорили», буквы ТВОРОГ → КВАРК, Г падает
        ('poof_cloth', S0['market'] - 0.15, -8), ('church_bells', S0['market'] + 0.3, -18), ('gusli_sting', e('mk_slav'), -12), ('oompah_horn', e('mk_de'), -12),
        ('shimmer', e('mk_say'), -12), ('wood_bonk', e('mk_say', 0.3), -16), ('tiny_tuk', e('mk_tv'), -14),
        *[('teleport_pop', e('mk_kv', 0.08 + i * 0.06), -16) for i in range(5)], ('wood_bonk', e('mk_kv', 0.75), -10),
        # США-1918: плакат разворачивается сверху, хонки-тонк, Форд, барабан войны, топор мясника — «МЯСА МАЛО», плакат оживает — салют ложкой, карточки рецептов
        ('scroll_unroll', S0['poster'] - 0.2, -6), ('paper_whoosh', S0['poster'] + 0.1, -12), ('honkytonk_sting', e('ps_usa'), -12), ('trabant_pass', S0['poster'] + 0.5, -18),
        ('drum_march', e('ps_war'), -12), ('cleaver_thwack', e('ps_meat'), -8), ('shimmer', e('ps_eat'), -12), ('spoon_clink', e('ps_eat', 0.2), -12),
        *[('paper_whoosh', e('ps_eat', 0.5 + i * 0.25), -18) for i in range(3)],
        # ТОМ-МАЛЫШ в чане коттеджа: сливочные волны с краёв, банджо, гребёт, «коттедж», зерно-валун подпрыгивает, гигантская ложка ныряет, волна
        ('smetana_plop', S0['cottage'] - 0.15, -8), ('dive_splash', S0['cottage'] + 0.05, -14), ('banjo_sting', e('ct_us'), -12),
        *[('fish_swoosh', e('ct_us', 0.3 + i * 0.7), -20) for i in range(3)], ('quiz_ding', e('ct_name'), -14),
        ('jelly_wobble', e('ct_grain'), -8), ('tvorog_squish', e('ct_grain', 0.1), -10), ('whip_whoosh', e('ct_cream', -0.35), -12),
        ('dive_splash', e('ct_cream'), -7), ('smetana_plop', e('ct_cream', 0.15), -10),
        # сегодня: экран телефона раскрывается, лайки, БЛЕНДЕР, лепёшка со сковороды, касса, +20 %, гудок завода, ведёрки исчезают, «РАЗОБРАЛИ»
        ('phone_buzz', S0['today'] - 0.25, -10), ('teleport_pop', S0['today'] + 0.05, -12), ('quiz_ding', e('td_tt'), -14), ('bubble_pop_soft', e('td_tt', 0.3), -16),
        ('blender_whirr', e('td_ice', -0.1), -4), ('spatula_flip', e('td_flat', -0.1), -8), ('syrnik_sizzle', e('td_flat', 0.1), -12),
        ('cash_register', e('td_sales'), -10), ('coin_ring', e('td_20'), -10), ('crowd_ooh', e('td_20', 0.2), -16),
        ('steamer_horn', e('td_fact'), -16), *[('teleport_pop', e('td_fact', i * 0.28), -18) for i in range(6)], ('stamp_thud', e('td_late', -0.1), -6),
        # ★ чайки: крыло проносится, волынка, буквы QUARK из книги, книга светится, чайки орут, «КВАРК!» — выхватывает ведёрко, перья
        ('bird_flutter', S0['gulls'] - 0.25, -4), ('whip_whoosh', S0['gulls'] - 0.1, -10), ('uilleann_sting', e('gl_phys'), -9),
        ('shimmer', e('gl_kv'), -14), ('paper_whoosh', e('gl_joyce', -0.1), -10), ('shimmer', e('gl_joyce', 0.1), -14),
        ('seagulls', e('gl_scream', -0.1), -7), ('seagulls', e('gl_gull', -0.05), -2), ('bird_flutter', e('gl_gull', 0.2), -8), ('poof_cloth', e('gl_gull', 0.35), -14),
        # атом: зерно разрастается в звёздное небо, разводит лапами, лупа щёлк, зерно → атом → протон (пружинки), кварки сыплются, звёзды, своя галактика
        ('time_zoom', S0['atom'] - 0.3, -10), ('poof_cloth', e('at_nope'), -16), ('watch_click', e('at_spoon'), -12), ('shimmer', e('at_spoon', 0.2), -16),
        ('electric_zap', e('at_q', -0.05), -14), ('whip_whoosh', e('at_q', 0.7), -16), ('jelly_wobble', e('at_q', 0.8), -12),
        ('grain_pour', e('at_more'), -10), ('shimmer', e('at_stars'), -10), ('portal_open', e('at_uni', -0.1), -8),
        # кнопка: плашка ударений, «пиши», ПОДПИШИСЬ, ложка ЗВЯКАЕТ о шлем, творог шлёпается на стекло — петля в первый кадр
        ('quiz_ding', e('bt_q'), -14), ('typewriter', e('bt_write'), -14), ('teleport_pop', e('bt_sub'), -14),
        ('visor_tink', e('bt_clink', -0.02), 10), ('spoon_clink', e('bt_clink'), -4), ('tvorog_squish', e('bt_clink', 0.06), -5),
        ('whip_whoosh', 0.0, -6),   # петля: звучит и на повторе
    ]
    beds = [('space_station_loop', 0, E['hk_out']), ('crickets_loop', E['hk_out'], S1['hook']), ('forest_loop', S0['neolith'], S1['neolith']),
            ('campfire_loop', S0['lactose'], S1['lactose']), ('bazaar_loop', S0['market'], S1['market']), ('city_loop', S0['poster'], S1['poster']),
            ('restaurant_loop', S0['cottage'], S1['cottage']), ('kitchen_loop', S0['today'], S1['today']), ('harbor_loop', S0['gulls'], S1['gulls']),
            ('space_station_loop', S0['atom'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)   # музыка без затухания на стыке, мастер −14 LUFS
