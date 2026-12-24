"""Звук 047 — Клубника. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (047): laser_hum (лазеры хранилища), stamp_passport (двойной удар печати), ski_slide (лыжи по сахару), leaf_storm (шорох кустов), glue_rip (отклеились усы)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: лазеры; шляпа и очки слетают; сейф; на цыпочках; «историю»
        ('laser_hum', 0.0, -5), ('visor_tink', 0.3, -9), ('dough_stretch', e('hk_spy', -0.2), -8), ('crowd_ooh', e('hk_spy', 0.0), -10), ('medal_fanfare', e('hk_spy', 0.05), -13), ('vault_door', c('hook1', 0.02), -5), ('paper_whoosh', c('hook1', 0.4), -8), ('stamp_thud', e('hk_sec', 0.0), -7), *[('tiny_tuk', c('hook2', 0.05 + i * 0.2), -5) for i in range(4)], ('leaf_storm', c('hook2', 0.1), -7), ('quiz_ding', e('hk_why', 0.05), -12), ('laser_hum', c('hook3', 0.05), -12),
        ('apple_crunch', e('hk_hist', -0.04), -3),
        # лес: листва; ягодка под лупой; кружка; ледяной суп
        ('leaf_storm', S0['forest'] - 0.18, -2), ('bird_flutter', S0['forest'] + 0.5, -10), ('teleport_pop', e('fo_wild', 0.0), -9), ('shimmer', c('forest1', 0.03), -9), ('dough_stretch', e('fo_tiny', -0.1), -6), ('visor_tink', e('fo_tiny', 0.2), -8), *[('drip_plop', c('forest2', 0.05 + i * 0.22), -7) for i in range(3)], ('spoon_clink', c('forest3', 0.05), -8), ('ice_shatter', c('forest4', 0.02), -6), ('shiver_brr', e('fo_cold', -0.05), -6),
        # Чили: пушка; грим; карандаш; ягода из-под земли; весы и курица
        ('scroll_unroll', S0['chile'] - 0.15, -4), ('cannon_boom', S0['chile'] + 0.35, -11), ('seagulls', S0['chile'] + 0.5, -13), ('poof_cloth', c('chile1', 0.03), -5), ('glue_rip', c('chile1', 0.3), -8), ('pencil_scribble', e('ch_dr', 0.0), -5), ('pencil_scribble', c('chile2', 0.5), -7), ('stamp_thud', e('ch_fort', 0.2), -9), ('teleport_pop', e('ch_ber', -0.05), -5), ('crowd_ooh', e('ch_ber', 0.05), -9), ('coin_ring', c('chile4', 0.05), -9), ('chicken_cluck', e('ch_egg', -0.1), -5),
        # море: волна; кустики один за другим; луны; капля; рты
        ('wave_crash', S0['ship'] - 0.2, -3), ('sail_flap', S0['ship'] + 0.5, -8), *[('teleport_pop', e('sh_five', -0.45 + i * 0.11), -10 + i) for i in range(5)], ('leaf_storm', c('ship1', 0.02), -8), ('scroll_unroll', c('ship2', 0.02), -8), *[('pit_knock', c('ship2', 0.15 + i * 0.16), -10 + i) for i in range(5)], ('drip_plop', e('sh_wat', 0.05), -5), ('goblet_clink', e('sh_few', 0.0), -9), ('drip_plop', c('ship4', 0.1), -4), *[('jaw_chomp', e('sh_mouth', -0.05 + i * 0.17), -8) for i in range(2)],
        # сад: лепестки; колесо времён; пусто; фотовспышка; список
        ('leaf_storm', S0['garden'] - 0.18, -4), ('pour_oil', S0['garden'] + 0.4, -13), ('clock_tick_heavy', c('garden1', 0.05), -7), ('clock_tick_heavy', c('garden1', 0.5), -7), ('snore_zzz', c('garden1', 0.4), -13), ('crowd_boo', e('ga_no', 0.0), -10), ('record_scratch', e('ga_no', -0.05), -9), ('camera_flash', c('garden3', 0.12), -4), ('church_bells', c('garden3', 0.1), -14), ('chalk_write', c('garden4', 0.02), -7), ('quiz_buzz', e('ga_gro', 0.05), -10), ('stamp_thud', e('ga_for', 0.0), -5), ('cat_meow', e('ga_for', 0.15), -11),
        # ★ свадьба: фата; две Америки; аромат; пчела; поцелуй; салют
        ('poof_cloth', S0['wedding'] - 0.18, -4), ('church_bells', S0['wedding'] + 0.2, -12), ('paper_whoosh', c('wedding1', 0.02), -7), ('teleport_pop', e('we_nor', -0.05), -6), ('shimmer', e('we_smell', -0.1), -7), ('bee_buzz', c('wedding3', 0.0), -3), ('spore_puff', c('wedding3', 0.3), -8), ('snout_suck', c('wedding4', 0.4), -9), ('medal_fanfare', e('we_mar', -0.05), -6), ('crowd_cheer', e('we_mar', 0.05), -7), ('champagne_pop', e('we_fr', 0.0), -5), ('fireworks', e('we_fr', 0.1), -13),
        # склон: лавина; колыбель; лыжи; семечко раскрывается; табло
        ('ski_slide', S0['slope'] - 0.2, -2), ('salt_shake', S0['slope'] + 0.0, -7), ('handbell', c('slope1', 0.1), -11), ('bubble_pop_soft', c('slope1', 0.5), -7), ('ski_slide', c('slope2', 0.0), -4), ('quiz_buzz', e('sl_ber', 0.0), -11), ('crowd_ooh', e('sl_ber', 0.1), -11), ('pit_knock', c('slope3', 0.05), -6), ('pistachio_crack', e('sl_fr', -0.35), -1), ('shimmer', e('sl_fr', -0.1), -8), ('ski_slide', c('slope4', 0.0), -6), ('crowd_cheer', e('sl_200', 0.0), -9), ('quiz_ding', e('sl_200', 0.1), -10),
        # граница: град печатей; «не клубника»; бабушка и клубок; паспорт; парики; усы
        *[('stamp_passport', S0['border'] - 0.18 + i * 0.16, -5) for i in range(3)], ('quiz_buzz', e('bo_not', 0.0), -7), ('crowd_ooh', e('bo_not', 0.1), -9), ('teleport_pop', e('bo_real', -0.1), -6), ('jelly_wobble', e('bo_ball', -0.2), -7), ('stamp_passport', e('bo_gard', -0.02), -2), ('stamp_thud', e('bo_zem', 0.0), -7), ('laser_hum', c('border3', 0.0), -10), *[('poof_cloth', c('border3', 0.02 + i * 0.32), -8) for i in range(4)], ('glue_rip', e('bo_spy', -0.25), -2), ('visor_tink', e('bo_spy', 0.1), -7), ('crowd_ooh', e('bo_spy', 0.1), -11),
        # сегодня: вода; гора; кувшин; наручники; опознание
        ('pour_oil', S0['today'] - 0.15, -5), ('dive_splash', S0['today'] - 0.1, -9), ('trabant_pass', c('today1', 0.0), -10), ('weight_slam', e('td_10', 0.05), -6), ('crowd_ooh', e('td_ton', 0.0), -11), ('teleport_pop', e('td_cream', -0.1), -6), ('rivets_steel', e('td_cream', 0.35), -8), ('camera_flash', e('td_acc', 0.0), -4), ('gavel_bang', e('td_acc', 0.1), -5), ('cat_meow', e('td_acc', 0.3), -11),
        # кнопка: допрос; укус; меловой контур; подпишись
        ('quiz_ding', e('td_adm', 0.0), -10), ('shimmer', e('td_big', 0.0), -10), ('apple_crunch', e('td_ate', -0.05), -2), ('juice_sac_squish', e('td_ate', 0.08), -5), ('chalk_write', c('button2', 0.05), -6), ('teleport_pop', e('td_sub', 0.0), -7), ('stamp_passport', e('td_sub', 0.08), -6), ('coin_ring', e('td_next', 0.1), -13),
    ]
    # фоли второго плана: ёж, чайки, осьминог, павлин, оркестр, снеговик, рентген, радио
    sfx += [('tiny_tuk', S0['forest'] + 0.9, -11), ('pebbles_pour', c('forest3', 0.3), -12), ('camel_grunt', S0['chile'] + 0.8, -13), ('seagulls', c('chile3', 0.2), -14), ('bubbles_burst', S0['ship'] + 0.7, -11), ('fish_swoosh', c('ship3', 0.1), -11), ('bird_flutter', c('garden2', 0.1), -10), ('drip_plop', S0['garden'] + 0.8, -9), ('harpsichord_sting', c('wedding2', 0.0), -12), ('mandolin_sting', c('wedding5', 0.1), -12), ('shovel_snow', c('slope2', 0.3), -10), ('neon_buzz', S0['border'] + 0.5, -14), ('dachshund_yap', e('bo_not', 0.25), -11), ('radio_chime', S0['today'] + 0.6, -13), ('steam_hiss', c('today2', 0.2), -14)]
    for k in sorted(E):
        if k.startswith('cut_'):
            sfx.append(('whip_whoosh', E[k] - 0.05, -15))
    beds = [
        ('cave_drip_loop', 0.0, S1['hook']), ('forest_loop', S0['forest'], S1['forest']), ('harbor_loop', S0['chile'], S1['chile']), ('ship_creak_loop', S0['ship'], S1['ship']), ('forest_loop', S0['garden'], S1['garden']),
        ('feast_loop', S0['wedding'], S1['wedding']), ('blizzard_loop', S0['slope'], S1['slope']), ('metro_loop', S0['border'], S1['border']), ('kitchen_loop', S0['today'], DUR),
    ]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
