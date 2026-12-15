"""Звук 037 — Матча. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (037): chasen_whisk (часэн взбивает матчу, ASMR), powder_sift (пудра сквозь ситечко), straw_mat_unroll (соломенные маты над кустами),
gong_hit (бронзовый гонг), stone_mill_grind (каменный жёрнов)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: макро-часэн (ASMR), коммент-карточка, фломастер, отъезд в кафе, «подкрашивают», «проверил», укус-переход
        ('chasen_whisk', 0.05, -3), ('phone_buzz', e('hk_card'), -14), ('pencil_scribble', e('hk_marker'), -6), ('whip_whoosh', e('hk_out'), -12),
        ('quiz_buzz', e('hk_dye'), -14), ('spoon_clink', e('hk_check'), -10), ('jaw_chomp', e('hk_bite', 0.2), -6), ('crunch_crouton', e('hk_bite', 0.25), -12),
        # Тан: пудра сквозь сито (переход), прессуют, плитка, жёрнов, варят, соль
        ('powder_sift', S0['tang'] - 0.3, -4), ('press_thunk', e('tg_press'), -10), ('wood_bonk', e('tg_cake'), -12), ('stone_mill_grind', e('tg_grind'), -6),
        ('pot_boil', e('tg_boil'), -12), ('salt_shake', e('tg_salt'), -8),
        # Сун: воронка венчика (переход), пудра, взбивают, гонг — бой пены, белая побеждает, зелёная — мимо, чёрная чаша
        ('vortex_suck', S0['song'] - 0.35, -10), ('chasen_whisk', S0['song'] - 0.2, -10), ('powder_sift', e('sg_powder'), -10), ('chasen_whisk', e('sg_whisk'), -3),
        ('gong_hit', e('sg_battle'), -12), ('crowd_ooh', e('sg_battle', 0.4), -18), ('bubble_pop_soft', e('sg_white'), -10), ('zither_sting', e('sg_white', 0.15), -14),
        ('quiz_buzz', e('sg_green'), -14), ('wood_bonk', e('sg_black'), -10), ('shimmer', e('sg_black', 0.15), -16),
        # Эйсай: парус (переход), чайки, монах, мешочек, Япония, лекарство, «раз», лечит, сёгун пьёт, похмелья — полотенце слетает
        ('sail_flap', S0['eisai'] - 0.3, -8), ('seagulls', S0['eisai'] + 0.2, -18), ('handbell', e('es_monk'), -16), ('bag_crinkle', e('es_carry'), -10),
        ('shamisen_sting', e('es_japan'), -12), ('pill_rattle', e('es_med'), -12), ('spoon_clink', e('es_once'), -12), ('shimmer', e('es_cure'), -14),
        ('soup_slurp', e('es_shogun'), -8), ('poof_cloth', e('es_hang'), -10), ('crowd_cheer', e('es_hang', 0.15), -20),
        # Мин: мазки туши (переход), император — гонг, указ разворачивается + печать, плитки падают / листья, пудру сдувает, дуга в Японию
        ('ink_splat', S0['ming'] - 0.3, -8), ('paper_whoosh', S0['ming'] - 0.1, -14), ('gong_hit', e('mg_emp'), -16), ('scroll_unroll', e('mg_dem'), -10),
        ('stamp_thud', e('mg_dem', 0.25), -6), ('wood_bonk', e('mg_leaf'), -12), ('bag_crinkle', e('mg_leaf', 0.1), -14), ('wind_gust', e('mg_pow'), -12),
        ('whip_whoosh', e('mg_forget', -0.1), -12), ('shimmer', e('mg_forget', 0.35), -12),
        # Рикю: квадратный лаз-ирис (переход), часэн на «церемонией», чайный домик, самурай кладёт меч, ползёт, блеск меча; котёл шипит
        ('shoji_slide', S0['rikyu'] - 0.3, -8), ('steam_hiss', S0['rikyu'] + 0.4, -20), ('chasen_whisk', e('rk_cer'), -5), ('tiny_tuk', e('rk_house'), -12),
        ('wood_bonk', e('rk_sam', 0.1), -10), ('poof_cloth', e('rk_crawl'), -14), ('shimmer', e('rk_sword'), -8),
        # Удзи: ряд кустов (переход), Удзи, главный, кусты, 3 недели, маты раскатывают, солнце упирается
        ('bird_flutter', S0['uji'] - 0.3, -12), ('wind_gust', S0['uji'] - 0.2, -18), ('shimmer', e('uj_uji'), -18), ('tiny_tuk', e('uj_main'), -12),
        ('lettuce_crunch', e('uj_bush'), -14), ('quiz_ding', e('uj_three'), -12), ('straw_mat_unroll', e('uj_hide'), -4), ('wood_bonk', e('uj_sun'), -14),
        # ★ лист (Том-малыш): нырок по жилке (переход), темнеет, хлоропласты в панике, Том хлопает — раздувается, копит, аминокислоты, ЗЕЛЁНЫЙ!
        ('dive_splash', S0['leaf'] - 0.3, -10), ('bubbles_burst', S0['leaf'] - 0.1, -12), ('drip_plop', e('lf_dark'), -14), ('bubble_pop_soft', e('lf_panic'), -10),
        ('jelly_wobble', e('lf_panic', 0.2), -12), ('jelly_wobble', e('lf_store'), -6), ('foam_whip_rise', e('lf_chl'), -12), ('ferment_bubble', e('lf_acid'), -12),
        ('electric_zap', e('lf_green'), -12), ('shimmer', e('lf_green', 0.05), -6), ('bubbles_burst', e('lf_green', 0.1), -14),
        # сегодня: норэн (переход), очередь с телефонами, Киото, лимит — шлепок по табличке, «руки», вердикт, НЕ КРАСКА, чаша светится
        ('poof_cloth', S0['today'] - 0.3, -10), ('door_swing', S0['today'] - 0.1, -16), ('phone_buzz', e('td_queue'), -14), ('camera_flash', e('td_queue', 0.3), -16),
        ('neon_buzz', e('td_kyoto'), -18), ('wood_bonk', e('td_limit'), -8), ('quiz_buzz', e('td_hands'), -14), ('gavel_bang', e('td_verd'), -10),
        ('stamp_thud', e('td_paint'), -6), ('shimmer', e('td_dark'), -8), ('neon_buzz', e('td_dark', 0.1), -18),
        # балл 1–10: клетки всплывают, загораются по очереди, ПОДПИШИСЬ поверх
        ('quiz_ding', e('td_score'), -14), *[('tiny_tuk', e('td_ten', -0.6 + i * 0.14), -16) for i in range(5)], ('quiz_ding', e('td_ten', 0.1), -12),
        ('teleport_pop', e('td_sub'), -14),
        ('whip_whoosh', 0.0, -2),   # петля: звучит и на повторе
    ]
    beds = [('restaurant_loop', 0, S1['hook']), ('campfire_loop', S0['tang'], S1['tang']), ('forest_loop', S0['song'], S1['song']), ('harbor_loop', S0['eisai'], S1['eisai']),
            ('cabin_loop', S0['ming'], S1['ming']), ('crickets_loop', S0['rikyu'], S1['rikyu']), ('forest_loop', S0['uji'], S1['uji']), ('underwater_loop', S0['leaf'], S1['leaf']),
            ('city_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)   # музыка без затухания на стыке, мастер −14 LUFS
