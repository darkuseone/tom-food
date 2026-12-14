"""Звук 036 — Японский чизкейк. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (036): spoon_tap_asmr (тап ложкой по дрожащему коржу), bubble_pop_soft (пузыри пены), shoji_slide (сёдзи), foam_whip_rise (белки в пену)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: тап ложкой (ASMR) → дрожь, коробка желатина падает, «нет», ложка уходит, укус-переход
        ('spoon_tap_asmr', e('hk_poke', 0.0), -3), ('jelly_wobble', e('hk_shake', 0.0), -6), ('wood_bonk', e('hk_gel', 0.05), -10), ('quiz_buzz', e('hk_none'), -14),
        ('whip_whoosh', e('hk_out', 0.0), -12), ('jaw_chomp', e('hk_bite'), -6),
        # Япония 1873: сёдзи (переход), год, сыр, рис, дрожать нечему
        ('shoji_slide', S0['tradition'] - 0.3, -8), ('stamp_thud', e('tr_year'), -10), ('press_thunk', e('tr_cheese'), -12), ('rice_press', e('tr_rice'), -12),
        ('jelly_wobble', e('tr_tremble'), -14), ('quiz_buzz', e('tr_none'), -16),
        # Берлин 1969: жалюзи (переход), дрожь, год, пекарь, пробует, Берлин, пирог
        ('shutter_roll', S0['berlin'] - 0.3, -8), ('jelly_wobble', e('br_tremor'), -12), ('stamp_thud', e('br_year'), -10), ('door_swing', e('br_baker'), -14),
        ('spoon_clink', e('br_tried'), -10), ('quiz_ding', e('br_berlin'), -12), ('dough_slap', e('br_pie'), -10),
        # Нью-Йорк 1872: молочная волна (переход), творог, сливочный сыр, год, «получили», пытаясь, не вышло
        ('honey_pour', S0['dairy'] - 0.3, -10), ('tvorog_squish', e('da_quark'), -10), ('smetana_plop', e('da_cream'), -10), ('stamp_thud', e('da_year'), -10),
        ('press_thunk', e('da_got'), -12), ('quiz_ding', e('da_try'), -12), ('quiz_buzz', e('da_french'), -12),
        # итог: радар-ирис (переход), булавки на карте, пена, пирог, «почему», Япония
        ('whip_whoosh', S0['map'] - 0.2, -8), ('quiz_ding', e('mp_total'), -14), ('wood_bonk', e('mp_cheese'), -10), ('wood_bonk', e('mp_us'), -10), ('bubble_pop_soft', e('mp_foam'), -10),
        ('wood_bonk', e('mp_de'), -10), ('cheese_pull', e('mp_cake'), -12), ('quiz_buzz', e('mp_why'), -16), ('shimmer', e('mp_jp'), -8),
        # 1970-е: страница (переход), год, листает, журналы, БУМ
        ('paper_whoosh', S0['boom'] - 0.3, -8), ('stamp_thud', e('bm_year'), -12), ('pencil_scribble', e('bm_wrote'), -12), ('paper_whoosh', e('bm_mags'), -12),
        ('whip_whoosh', e('bm_went'), -12), ('explosion_big', e('bm_boom'), -14), ('crowd_cheer', e('bm_boom', 0.1), -16), ('fireworks', e('bm_boom', 0.2), -16),
        # Фукуока и Торонто: табло (переход), год, вывеска, ленточка, «Дядя Тэцу», 2015 — смена, Торонто
        ('clapperboard', S0['fukuoka'] - 0.3, -10), ('stamp_thud', e('fk_year'), -12), ('neon_buzz', e('fk_fuk'), -18), ('knife_chop', e('fk_open'), -10), ('door_swing', e('fk_open', 0.1), -12),
        ('crowd_cheer', e('fk_open', 0.2), -18), ('handbell', e('fk_uncle'), -14), ('whip_whoosh', e('fk_2015'), -8), ('wind_gust', e('fk_2015', 0.05), -16), ('cash_register', e('fk_tor'), -14),
        # ★ воздух: пузыри (переход), дрожь, лопается пузырь, яйцо, венчик, вода, пар
        ('bubbles_burst', S0['air'] - 0.35, -8), ('jelly_wobble', e('air_shake'), -8), ('bubble_pop_soft', e('air_air', 0.3), -5), ('egg_crack', e('air_white', 0.4), -6),
        ('foam_whip_rise', e('air_foam', -0.1), -5), ('whisk_beat', e('air_foam', 0.2), -12), ('pot_boil', e('air_water'), -14), ('steam_hiss', e('air_bain'), -10),
        # сегодня: пар (переход), смартфон, «японским», «зовут», банка, печенье, вердикт — тап ложкой, пустые пузыри, «не он!», самолётик, второй тап (петля в хук)
        ('steam_hiss', S0['today'] - 0.3, -8), ('phone_buzz', e('td_year'), -12), ('shimmer', e('td_name'), -14), ('whip_whoosh', e('td_call'), -14), ('jar_lid', e('td_yog', 0.1), -12),
        ('crunch_crouton', e('td_cook', -0.05), -8), ('spoon_tap_asmr', e('td_verd', 0.35), -3), ('jelly_wobble', e('td_verd', 0.45), -8), ('bubble_pop_soft', e('td_air'), -12),
        ('quiz_buzz', e('td_not'), -12), ('stamp_thud', e('td_not', 0.1), -8), ('paper_whoosh', e('td_send'), -10), ('spoon_tap_asmr', e('td_gel', 0.1), -3), ('jelly_wobble', e('td_gel', 0.2), -8),
        # кнопка: ПОДПИШИСЬ поверх; начальный whoosh — на повторе (петля в хук)
        ('teleport_pop', DUR - 2.2, -14), ('whip_whoosh', 0.0, -2),
    ]
    beds = [('kitchen_loop', 0, S1['hook']), ('cabin_loop', S0['tradition'], S1['tradition']), ('restaurant_loop', S0['berlin'], S1['berlin']), ('crickets_loop', S0['dairy'], S1['dairy']),
            ('city_loop', S0['map'], S1['map']), ('feast_loop', S0['boom'], S1['boom']), ('city_loop', S0['fukuoka'], S1['fukuoka']), ('kitchen_loop', S0['air'], S1['air']),
            ('restaurant_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
