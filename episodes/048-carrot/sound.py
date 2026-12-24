"""Звук 048 — Морковь. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (048): carrot_snap (сочный хруст моркови — укус-бренд), cupboard_crash (кот влетел в буфет, посуда), plane_flyby (винтовой истребитель проносится), radar_ping (писк радара с эхом), eye_blink (мокрое моргание)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: лампы-глаза; прибор ночного видения; укус; удар; лампа
        ('laser_hum', 0.0, -8), ('shimmer', 0.1, -9), ('teleport_pop', e('hk_car', 0.0), -10), ('radar_ping', c('hook1', 0.05), -8), ('tiny_tuk', c('hook1', 0.3), -9), ('tiny_tuk', c('hook1', 0.55), -9), ('carrot_snap', e('hk_ate', -0.02), -1), ('record_scratch', e('hk_ate', 0.4), -13), ('cupboard_crash', e('hk_boom', -0.03), 0), ('plate_spin', e('hk_boom', 0.5), -8), ('cat_meow', e('hk_wrd', 0.15), -8), ('visor_tink', e('hk_who', -0.05), -8), ('quiz_ding', e('hk_who', 0.15), -10),
        ('carrot_snap', e('hk_hist', -0.04), -1),
        # древность: листья; меню; семена; подвал
        ('leaf_storm', S0['roots'] - 0.18, -3), ('mandolin_sting', S0['roots'] + 0.3, -13), ('paper_whoosh', c('roots1', 0.02), -8), ('quiz_buzz', c('roots1', 0.15), -11), ('chalk_write', e('ro_top', 0.0), -10), ('leaf_storm', e('ro_top', -0.1), -8), ('pebbles_pour', e('ro_seed', 0.0), -7), ('teleport_pop', e('ro_root', -0.1), -7), ('drip_plop', c('roots3', 0.1), -7), ('mouse_squeak' if T.has('mouse_squeak') else 'visor_tink', c('roots3', 0.4), -11), ('quiz_buzz', e('ro_base', 0.1), -13),
        # Персия: карта; толстеет; фиолетовый; ложка; язык
        ('dive_splash', S0['east'] - 0.18, -6), ('scroll_unroll', S0['east'] + 0.05, -5), *[('tiny_tuk', S0['east'] + 0.25 + i * 0.16, -8) for i in range(4)], ('stamp_thud', e('ea_per', 0.1), -8), ('dough_stretch', e('ea_fat', -0.05), -5), ('teleport_pop', e('ea_pur', -0.05), -5), ('crowd_ooh', e('ea_pur', 0.05), -8), ('shimmer', c('east2', 0.0), -10), ('spoon_clink', c('east3', 0.05), -7), ('soup_slurp', c('east3', 0.4), -3), ('ragu_blop', e('ea_soup', 0.1), -9), ('jelly_wobble', c('east4', 0.03), -5), ('drip_plop', e('ea_ink', 0.3), -7), ('drip_plop', e('ea_tng', 0.2), -8),
        # Голландия: мельница; карта; супы; принц; папка
        ('sail_flap', S0['dutch'] - 0.18, -4), ('scroll_unroll', S0['dutch'] + 0.05, -6), *[('tiny_tuk', S0['dutch'] + 0.2 + i * 0.18, -8) for i in range(5)], ('stamp_thud', e('du_hol', 0.25), -8), ('shimmer', e('du_or', 0.0), -7), ('spoon_clink', c('dutch2', 0.1), -8), ('ragu_blop', e('du_soup', 0.1), -9), ('medal_fanfare', e('du_pr', -0.1), -9), ('paper_whoosh', e('du_look', 0.0), -7), ('envelope_tear', c('dutch4', 0.02), -7), ('bird_flutter', e('du_doc', 0.1), -6), ('stamp_thud', e('du_zero', -0.05), -2),
        # война: облака; карта; истребитель; звёзды мелом
        ('paper_whoosh', S0['war'] - 0.18, -6), ('quiz_ding', e('wa_dark', 0.0), -12), ('plane_flyby', c('war1', 0.0), -4), ('stamp_thud', e('wa_war', 0.1), -7), ('plane_flyby', e('wa_pil', -0.3), -6), *[('pit_knock', e('wa_19', i * 0.1), -9 + i * 0.4) for i in range(9)], ('chalk_write', c('war3', 0.02), -7), ('crowd_cheer', e('wa_win', 0.0), -12), ('crowd_ooh', e('wa_how', 0.0), -8), ('quiz_ding', e('wa_how', 0.15), -9),
        # ★ радар: газета; простыня; радар; луч
        ('radar_ping', S0['radar'] - 0.18, -5), ('camera_flash', S0['radar'] + 0.3, -7), ('camera_flash', e('ra_say', 0.0), -8), ('paper_whoosh', c('radar1', 0.0), -5), ('stamp_thud', e('ra_eat', 0.2), -6), ('door_creak_open' if T.has('door_creak_open') else 'pit_knock', e('ra_look', 0.0), -7), ('poof_cloth', e('ra_sec', -0.05), -3), ('stamp_thud', e('ra_sec', 0.0), -6), ('crowd_ooh', e('ra_rad', 0.0), -6), ('radar_ping', e('ra_rad', -0.02), -1), ('radar_ping', c('radar4', 0.15), -4), ('laser_hum', c('radar4', 0.0), -9), ('leaf_storm', e('ra_hid', 0.0), -6), ('carrot_snap', e('ra_beh', 0.1), -6),
        # доктор: плакаты; гора; всюду; джем; доктор
        *[('paper_whoosh', S0['doctor'] - 0.18 + i * 0.09, -8) for i in range(3)], ('pebbles_pour', e('do_car', 0.0), -8), ('weight_slam', e('do_100', -0.05), -4), ('potato_tumble' if T.has('potato_tumble') else 'pebbles_pour', c('doctor1', 0.2), -6), ('crowd_ooh', e('do_ext', 0.0), -10), *[('teleport_pop', c('doctor2', 0.05 + i * 0.12), -7 + i * 0.5) for i in range(5)], ('ragu_blop', e('do_push', 0.2), -10), ('mayo_squelch', e('do_jam', 0.0), -4), *[('pit_knock', e('do_fud', -0.05 + i * 0.09), -7) for i in range(5)], ('medal_fanfare', e('do_doc', -0.1), -6), ('crowd_cheer', e('do_doc', 0.1), -9), ('coin_ring', e('do_too', 0.1), -10),
        # глаз: моргание; капля; гаснет; вспыхивает; дождь; рыжий
        ('eye_blink', S0['eye'] - 0.18, -2), ('drip_plop', e('ey_drop', -0.05), -5), ('shimmer', e('ey_drop', 0.1), -9), ('teleport_pop', e('ey_vit', 0.05), -8), ('pit_knock', c('eye1', 0.5), -4), ('laser_hum', e('ey_dark', 0.0), -9), ('shiver_brr', e('ey_dark', 0.2), -12), *[('pit_knock', e('ey_bl', 0.3 + i * 0.08), -8) for i in range(4)], ('shimmer', e('ey_bl', 0.4), -6), ('pebbles_pour', e('ey_ext', -0.15), -6), ('dough_stretch', c('eye4', 0.05), -7), ('crowd_ooh', e('ey_red', 0.0), -8),
        # сегодня: варенье; карта; закон; фрукт
        ('juice_sac_squish', S0['today'] - 0.15, -4), ('spoon_clink', S0['today'] + 0.3, -11), ('scroll_unroll', c('today1', 0.02), -6), ('weight_slam', e('td_40', 0.05), -7), ('pebbles_pour', c('today1', 0.5), -9), ('mandolin_sting', e('td_eu', 0.0), -14), ('paper_whoosh', c('today2', 0.02), -6), ('gavel_bang', e('td_law', 0.1), -6), ('teleport_pop', e('td_fr', -0.15), -5), ('crowd_ooh', e('td_fr', 0.0), -7), ('stamp_passport', e('td_fr', 0.1), -4),
        # кнопка: бабушка; шкаф обиделся; доска; укус
        ('cat_meow', e('td_gr', -0.05), -11), ('shimmer', e('td_gr', 0.1), -11), ('pit_knock', e('td_wrd', 0.0), -3), ('plate_spin', e('td_wrd', 0.1), -12), ('chalk_write', c('button2', 0.05), -6), ('quiz_ding', e('td_lie', 0.1), -10), ('carrot_snap', e('td_wr', 0.12), -3), ('typewriter', e('td_wr', 0.3), -13),
    ]
    for k in sorted(E):
        if k.startswith('cut_'):
            sfx.append(('whip_whoosh', E[k] - 0.05, -15))
    beds = [
        ('kitchen_loop', 0.0, S1['hook']), ('forest_loop', S0['roots'], S1['roots']), ('bazaar_loop', S0['east'], S1['east']), ('harbor_loop', S0['dutch'], S1['dutch']), ('cabin_loop', S0['war'], S1['war']),
        ('factory_loop', S0['radar'], S1['radar']), ('factory_loop', S0['doctor'], S1['doctor']), ('cave_drip_loop', S0['eye'], S1['eye']), ('kitchen_loop', S0['today'], DUR),
    ]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
