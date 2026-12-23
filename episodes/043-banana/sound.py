"""Звук 043 — Банан. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (043): zip_open (молния), banana_peel (чистка, ASMR), gum_blow / gum_pop (пузырь жвачки), spore_puff (облачко спор)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    c = lambda n, dt=0.0: E['cut_' + n] + dt
    sfx = [
        # хук: молния; маска слетает; отъезд в кабинет; меловой контур; сейф; укус
        ('zip_open', 0.0, 2), ('teleport_pop', e('hk_fake'), -6), ('whip_whoosh', e('hk_fake', 0.05), -8), ('crowd_ooh', e('hk_fake', 0.2), -16), ('whip_whoosh', e('hk_out', 0.1), -10),
        ('chalk_write', c('hook1', 0.05), -8), *[('tiny_tuk', e('hk_gone', n * 0.12), -8) for n in (1, 2, 3)], ('stamp_thud', e('hk_gone', -0.05), -8),
        ('watch_click', c('hook3', 0.1), -8), ('watch_click', c('hook3', 0.45), -8), ('watch_click', c('hook3', 0.8), -8), ('vault_door', c('hook3', 0.9), -10), ('shimmer', e('hk_smell', 0.1), -12), ('banana_peel', c('hook4'), 0), ('juice_sac_squish', e('hk_bite', -0.05), -4),
        # дикий: занавес из кожуры; косточки сыплются; кирка; стена разъезжается; срез
        ('banana_peel', S0['wild'] - 0.15, -2), ('knife_chop', c('wild1', 0.02), -10), *[('wood_bonk', c('wild1', 0.25 + i * 0.1), -12) for i in range(5)],
        ('whip_whoosh', e('wl_hit', -0.2), -12), ('rock_knock', e('wl_hit'), 2), ('coin_ring', e('wl_hit', 0.02), -6), ('dust_whoosh', e('wl_ng', -0.35), -8), ('teleport_pop', e('wl_ban', -0.08), -10), ('quiz_ding', c('wild4', 0.35), -10), ('crowd_cheer', e('wl_no'), -20),
        # клон: сканер; аист; посадка; машина; штамповка
        ('shimmer', S0['clone'] - 0.1, -10), ('bird_flutter', e('cl_kids', -0.6), -10), ('drip_plop', e('cl_kids', 0.05), -8), ('dust_whoosh', c('clone1', 0.35), -12), ('juice_sac_squish', c('clone1', 0.5), -8),
        ('bubbles_burst', e('cl_grow'), -10), ('bubble_pop_soft', e('cl_grow', 0.6), -10), ('stamp_thud', c('clone3', 0.02), -2), ('stamp_thud', c('clone3', 0.48), -2), ('stamp_thud', c('clone3', 0.95), -2), ('quiz_ding', e('cl_clone'), -14),
        # Мишель: афиша; гудок; конфетти; перчатка; духи; салют
        ('scroll_unroll', S0['michel'] - 0.15, -6), ('steamer_horn', S0['michel'] + 0.5, -14), ('medal_fanfare', e('mc_star'), -12), ('crowd_cheer', e('mc_star', 0.05), -14), ('camera_flash', e('mc_star', 0.2), -8), ('jelly_wobble', e('mc_skin', 0.14), -6), ('dough_slap', e('mc_skin', 0.12), 0),
        ('zest_spray', c('michel2', 0.05), -20), ('shimmer', c('michel2', 0.1), -8), ('fireworks', c('michel4', 0.1), -10), ('crowd_cheer', e('mc_him'), -14),
        # грибок: туман; земля; скан; домино; календарь; пусто
        ('spore_puff', S0['blight'] - 0.1, 0), ('gong_hit', e('bl_fun', -0.05), -6), ('spore_puff', e('bl_fun', 0.1), -4), ('camera_flash', c('blight2', 0.05), -10), *[('tiny_tuk', c('blight2', 0.1 + i * 0.1), -12) for i in range(5)],
        *[('spore_puff', e('bl_one', -0.1 + i * 0.2), -8 + i) for i in range(5)], *[('paper_whoosh', c('blight4', i * 0.18), -10) for i in range(5)], ('cough_gag', e('bl_one', 0.15), -12), ('stamp_thud', c('blight4', 0.9), -5), ('drip_plop', e('bl_gone'), -8), ('record_scratch', e('bl_gone', 0.05), -16),
        # герцог: створки; скамейка; карта; фанфары; портреты
        ('goblet_clink', S0['duke'] - 0.1, -10), ('sleigh_bells', S0['duke'] + 0.1, -18), ('jelly_wobble', e('dk_res', -0.2), -10), ('teleport_pop', e('dk_eng', -0.05), -8), ('goblet_clink', e('dk_eng', 0.1), -12),
        ('medal_fanfare', e('dk_duke', -0.4), -10), ('poof_cloth', e('dk_cav', -0.1), -8), ('stamp_thud', e('dk_cav'), -6), ('teleport_pop', c('duke3', 1.0), -8), ('crowd_ooh', e('dk_too'), -18),
        # магазин: лента кассы; сетка — дробь; альбом — щелчки; ужас
        ('whip_whoosh', S0['shop'] - 0.1, -4), ('cash_register', S0['shop'] + 0.1, -10), *[('tiny_tuk', c('shop1', i * 0.075), -14) for i in range(12)], ('quiz_buzz', c('shop1', 0.62), -16), ('stamp_thud', e('sh_99', -0.08), -5),
        *[('camera_flash', e('sh_life', -0.48 + i * 0.3), -6) for i in range(3)], ('gong_hit', e('sh_ban'), -10),
        # ★ жвачка: пузырь-переход; фантик; надувание; облако; лопнул
        ('gum_blow', S0['gum'] - 0.2, -4), ('gum_pop', S0['gum'] + 0.1, 0), ('gum_blow', e('gm_q', -0.5), -2), ('envelope_tear', c('gum1', 0.05), -2), ('shimmer', e('gm_gum'), -5), ('crowd_ooh', e('gm_gum', 0.1), -10), ('medal_fanfare', e('gm_gum', 0.05), -16),
        ('quiz_ding', e('gm_ar', 0.4), -12), ('bubbles_burst', c('gum3', 0.05), -12), ('drip_plop', e('gm_ban', -0.15), -10), ('gum_pop', e('gm_ban', 0.05), 0),
        # сегодня: занавеска; стук в окно; прицел; чистит; укус
        ('poof_cloth', S0['today'] - 0.1, -4), ('spore_puff', e('td_back', -0.35), -2), ('gong_hit', e('td_back'), -10), ('goblet_clink', e('td_back', 0.25), -10), ('watch_click', c('today1', 0.3), -4), ('watch_click', c('today1', 0.6), -4), ('jelly_wobble', c('today1', 0.65), -12),
        ('quiz_buzz', e('td_cav'), -16), ('banana_peel', c('today3'), 3), ('juice_sac_squish', e('td_give', -0.05), 0), ('drip_plop', e('td_give', 0.25), -12),
        # кнопка: лапы; последний; подписка; петля к молнии
        ('paper_whoosh', S0['button'], -12), *[('whip_whoosh', c('button1', i * 0.12), -12) for i in range(4)], ('wood_bonk', c('button1', 0.8), -6), ('crowd_ooh', e('td_last'), -14), ('teleport_pop', e('td_sub'), -8), ('quiz_ding', e('td_sub', 0.1), -14), ('banana_peel', e('td_next'), -4), ('zip_open', DUR - 0.5, -12),
    ]
    for k in [q for q in E if q.startswith('cut_')]: sfx.append(('whip_whoosh', E[k] - 0.06, -19))
    beds = [('restaurant_loop', e('hk_out'), S1['hook']), ('jungle_loop', S0['wild'], S1['wild']), ('space_station_loop', S0['clone'], S1['clone']), ('harbor_loop', S0['michel'], S1['michel']), ('crickets_loop', S0['blight'], S1['blight']),
            ('jungle_loop', S0['duke'], S1['duke']), ('metro_loop', S0['shop'], S1['shop']), ('restaurant_loop', S0['gum'], S1['gum']), ('kitchen_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
