"""Звук 049 — Киви. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (049): kiwi_bird_cry (жалобный свист птицы), monkey_chatter (макаки галдят), enzyme_chomp (быстрые зубки), kiwi_bite (сочный укус с кожурой — укус-бренд), razor_scrape (бритва по пене)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: крик птицы, бумага; ножницы; прожектор; срез; карта
        ('kiwi_bird_cry', 0.02, 0), ('paper_whoosh', 0.35, -10), ('tiny_tuk', 0.7, -9), ('tiny_tuk', 0.95, -9), ('kiwi_bird_cry', e('hk_bird', 1.2), -9), ('cloth_rip', c('hook2', 0.05), -6), ('stamp_thud', c('hook2', 0.2), -8), ('press_thunk', e('hk_thief', -0.03), -2), ('crowd_ooh', e('hk_thief', 0.08), -9), ('apple_crunch', c('hook4', 0.0), -9), ('juice_sac_squish', c('hook4', 0.05), -5), ('scroll_unroll', c('hook5', 0.0), -7), ('quiz_buzz', c('hook5', 0.35), -5), ('kiwi_bite', e('hk_hist', -0.04), 0),
        # Китай: карта-следы; костюм персика; макаки
        ('wind_gust', S0['china'] - 0.18, -7), ('scroll_unroll', S0['china'] + 0.05, -6), *[('tiny_tuk', S0['china'] + 0.2 + i * 0.17, -8) for i in range(6)], ('erhu_sting', e('ch_ch', 0.05), -10), ('gong_hit', e('ch_ch', 0.0), -9), ('scroll_unroll', c('china2', 0.0), -7), ('teleport_pop', c('china2', 0.05), -8), ('teleport_pop', c('china2', 0.22), -7), ('teleport_pop', c('china2', 0.48), -5), ('monkey_chatter', c('china3', 0.0), -2), ('leaf_storm', c('china3', 0.05), -9), ('monkey_chatter', e('ch_lov', 0.0), -6),
        # чемодан: пряжки; семена сыплются; колокольчик; карта-пароход
        ('press_thunk', S0['school'] - 0.12, -4), ('steamer_horn', S0['school'] + 0.35, -9), ('seagulls', S0['school'] + 0.6, -12), ('pebbles_pour', c('school1', 0.05), -3), ('teleport_pop', e('sc_seed', 0.0), -8), ('handbell', e('sc_dir', 0.0), -5), ('crowd_ooh', e('sc_dir', 0.1), -11), ('door_swing', e('sc_bag', 0.0), -8), ('press_thunk', e('sc_bag', 0.2), -7), ('scroll_unroll', c('school4', 0.0), -7), ('wave_crash', c('school4', 0.1), -9), *[('tiny_tuk', c('school4', 0.1 + i * 0.15), -8) for i in range(5)], ('stamp_thud', c('school4', 0.75), -8),
        # Англия: зонт; карта; календарь; мухи; усы
        ('poof_cloth', S0['england'] - 0.18, -3), ('scroll_unroll', S0['england'] + 0.1, -7), ('stamp_thud', S0['england'] + 0.6, -9), ('church_bells', e('en_pl', 0.0), -13), ('goblet_clink', e('en_pl', 0.3), -11), *[('paper_whoosh', c('england1', 0.05 + i * 0.16), -8) for i in range(4)], ('clock_tick_heavy', c('england1', 0.1), -8), ('quiz_buzz', e('en_no', 0.0), -7), ('bee_buzz', e('en_no', 0.2), -11), ('leaf_storm', e('en_bush', -0.3), -8), ('teleport_pop', e('en_men', -0.05), -3), ('teleport_pop', e('en_men', 0.08), -5), ('crowd_cheer', e('en_men', 0.1), -8), ('oompah_horn', e('en_men', 0.15), -10),
        # сад: лоза; урожай; маскировка; касса пуста; таможня
        ('leaf_storm', S0['garden'] - 0.18, -2), ('sheep_baa', S0['garden'] + 0.4, -8), ('dough_stretch', e('ga_grew', -0.1), -8), ('shimmer', e('ga_grew', 0.05), -8), ('dachshund_yap', c('garden1', 0.3), -12), ('teleport_pop', e('ga_go', -0.08), -6), ('cash_register', c('garden3', 0.05), -4), ('wind_gust', c('garden3', 0.3), -10), ('poof_cloth', e('ga_mel', -0.1), -3), ('visor_tink', e('ga_mel', 0.2), -8), ('press_thunk', e('ga_tax', -0.2), -6), ('stamp_passport', e('ga_tax', 0.0), -2), ('stamp_thud', e('ga_tax', 0.05), -5),
        # ★ имя: плакат; проектор; галочки; вывеска
        ('scroll_unroll', S0['naming'] - 0.18, -4), ('typewriter', S0['naming'] + 0.15, -7), ('phone_buzz', S0['naming'] + 0.9, -12), ('film_projector', e('na_look', -0.05), -8), ('chalk_write', e('na_br', 0.0), -7), ('quiz_ding', e('na_br', 0.1), -9), ('quiz_ding', e('na_fz', 0.0), -8), ('kiwi_bird_cry', e('na_bird', -0.2), -7), ('quiz_ding', e('na_bird', 0.35), -7), ('quiz_ding', e('na_fz2', 0.0), -6), ('medal_fanfare', e('na_kiwi', -0.05), -3), ('neon_buzz', e('na_kiwi', 0.0), -8), ('crowd_cheer', e('na_kiwi', 0.08), -5), ('teleport_pop', e('na_kiwi', -0.02), -4),
        # внутри: укус; зубастики; желе; хвать
        ('kiwi_bite', S0['inside'] - 0.18, 0), ('bubbles_burst', S0['inside'] + 0.35, -9), ('enzyme_chomp', e('in_bite', -0.1), -3), ('enzyme_chomp', c('inside1', 0.05), -3), ('enzyme_chomp', c('inside1', 0.55), -5), ('pit_knock', e('in_prot', 0.0), -8), ('enzyme_chomp', e('in_prot', 0.1), -7), ('jelly_wobble', c('inside3', 0.02), -4), ('jelly_wobble', c('inside3', 0.4), -6), ('smetana_plop', e('in_not', 0.0), -3), ('enzyme_chomp', e('in_me', 0.0), -4), ('jaw_chomp', e('in_try', 0.0), -3), ('cat_meow', e('in_try', 0.12), -4),
        # кожура: бритва; колбы; пена; укус; язык
        ('razor_scrape', S0['skin'] - 0.18, -2), ('bubble_pop_soft', S0['skin'] + 0.3, -8), ('pour_oil', c('skin1', 0.0), -6), ('citrus_peel', e('sk_or', 0.0), -9), ('quiz_ding', c('skin1', 0.55), -9), ('razor_scrape', c('skin2', 0.05), -5), ('coach_roll', c('skin2', 0.0), -12), ('kiwi_bite', e('sk_eat', -0.02), -1), ('record_scratch', e('sk_try', 0.15), -9), ('snout_suck', c('skin4', 0.12), -5), ('jelly_wobble', c('skin4', 0.5), -8), ('cat_meow', e('sk_me', 0.1), -5),
        # сегодня: ворота; салют; карта; макака; маска
        ('vault_door', S0['today'] - 0.18, -7), ('fireworks', S0['today'] + 0.1, -7), ('drum_march', S0['today'] + 0.2, -11), ('knife_tuk', e('td_half', 0.0), -7), ('scroll_unroll', c('today1', 0.0), -7), *[('tiny_tuk', c('today1', 0.1 + i * 0.15), -8) for i in range(4)], ('gong_hit', e('td_ch', 0.0), -5), ('monkey_chatter', e('td_back', 0.0), -5), ('crowd_cheer', e('td_back', 0.1), -10), ('teleport_pop', c('today3', 0.1), -6), ('crowd_ooh', e('td_for', 0.05), -9),
        # кнопка: птица; паспорт; бейджи; печать
        ('kiwi_bird_cry', e('td_sor', 0.0), -5), ('quiz_buzz', e('td_no', 0.0), -11), *[('teleport_pop', c('button2', 0.05 + i * 0.17), -8 + i) for i in range(4)], ('typewriter', e('td_wr', 0.0), -9), ('stamp_passport', e('td_wr', 0.15), -5), ('kiwi_bite', e('td_wr', 0.75), -8),
    ]
    for k in sorted(E):
        if k.startswith('cut_'):
            sfx.append(('whip_whoosh', E[k] - 0.05, -15))
    beds = [
        ('city_loop', 0.0, S1['hook']), ('jungle_loop', S0['china'], S1['china']), ('harbor_loop', S0['school'], S1['school']), ('restaurant_loop', S0['england'], S1['england']), ('forest_loop', S0['garden'], S1['garden']),
        ('metro_loop', S0['naming'], S1['naming']), ('underwater_loop', S0['inside'], S1['inside']), ('kitchen_loop', S0['skin'], S1['skin']), ('bazaar_loop', S0['today'], DUR),
    ]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
