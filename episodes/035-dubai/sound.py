"""Звук 035 — Дубайский шоколад. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (035): bar_snap_asmr (хруст-слом плитки, ASMR), kataifi_pour, clay_scratch, tahini_drip, pistachio_crack."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: макро-слом плитки (ASMR-хруст), вырастают 4 слоя в разрезе, «ноль Дубая» — буззер и штамп, укус-переход
        ('bar_snap_asmr', e('hk_snap', -0.02), -2), ('crunch_crouton', e('hk_broke', 0.05), -12), ('shimmer', e('hk_n1', -0.05), -14), ('tiny_tuk', e('hk_n1'), -12), ('tiny_tuk', e('hk_n2'), -12), ('tiny_tuk', e('hk_n3'), -12), ('tiny_tuk', e('hk_n4'), -11), ('whip_whoosh', e('hk_out', 0.05), -12),
        ('quiz_buzz', e('hk_none'), -12), ('stamp_thud', e('hk_dub'), -8), ('jaw_chomp', e('hk_bite'), -6),
        # корка: шоколадная волна (переход), корка трескается, молоко льётся в чан, год, лампочка-идея, Петер входит
        ('molten_pour', S0['shell'] - 0.3, -10), ('chocolate_snap', e('sh_crust'), -6), ('cocoa_froth', e('sh_milk'), -10), ('stamp_thud', e('sh_year'), -12),
        ('quiz_ding', e('sh_idea'), -10), ('handbell', e('sh_name'), -14),
        # кунафа: кадаиф сыплется колоннами (переход), нити на противень, шкворчит, рецепт пишут, свиток, 800 лет
        ('kataifi_pour', S0['kunafa'] - 0.4, -8), ('kataifi_pour', e('kn_kad'), -8), ('syrnik_sizzle', e('kn_kun'), -12), ('pencil_scribble', e('kn_wrote'), -12),
        ('scroll_unroll', e('kn_bag'), -12), ('stamp_thud', e('kn_800'), -10),
        # тахини: диагональная полоса крема (переход), густая капля, кунжут сыплется, клинопись, 4000 лет, перемотка
        ('honey_pour', S0['tahini'] - 0.3, -10), ('tahini_drip', e('th_tah'), -6), ('grain_pour', e('th_ses'), -14), ('clay_scratch', e('th_cun'), -8),
        ('stamp_thud', e('th_4000'), -10), ('rewind', e('th_ago'), -14),
        # фисташки: раскол скорлупы (переход), падение в крем, раскрытие ореха, портал в Иран, укус Тома-малыша, тысячи лет
        ('pistachio_crack', S0['pistachio'] - 0.35, -6), ('dive_splash', e('ps_deep'), -14), ('pistachio_crack', e('ps_nut'), -5), ('portal_open', e('ps_iran'), -12),
        ('nugget_bite', e('ps_ate'), -8), ('shimmer', e('ps_years'), -14),
        # карта: рулон пергамента (переход), 4 булавки по очереди, «порознь», значки летят в Дубай, кольцо, плитка встаёт
        ('scroll_unroll', S0['map'] - 0.3, -8), ('wood_bonk', e('mp_four', 0.05), -10), ('wood_bonk', e('mp_four', 0.35), -10), ('wood_bonk', e('mp_four', 0.65), -10),
        ('wood_bonk', e('mp_four', 0.95), -10), ('quiz_buzz', e('mp_apart'), -16), ('whip_whoosh', e('mp_met'), -10), ('whip_whoosh', e('mp_met', 0.12), -12),
        ('whip_whoosh', e('mp_met', 0.24), -12), ('whip_whoosh', e('mp_met', 0.36), -12), ('shimmer', e('mp_dubai'), -8), ('stamp_thud', e('mp_dubai', 0.1), -12),
        # Сара: жалюзи (переход), шкаф, живот, «не нашла», крест, ложка и форма, плитка готова
        ('shutter_roll', S0['fix'] - 0.3, -8), ('door_swing', e('fx_sara'), -12), ('jelly_wobble', e('fx_preg'), -12), ('quiz_buzz', e('fx_not'), -12),
        ('pencil_scribble', e('fx_not', 0.55), -10), ('dough_slap', e('fx_made'), -10), ('molten_pour', e('fx_made', 0.15), -12), ('quiz_ding', e('fx_self'), -10),
        ('shimmer', e('fx_self', 0.1), -10),
        # ★ вирус: свайп вверх (переход), телефон, календарь, таймер, хруст экрана, счётчик, 100 млн, итог
        ('whip_whoosh', S0['viral'] - 0.15, -6), ('phone_buzz', e('vr_dec'), -14), ('stamp_thud', e('vr_dec', 0.15), -14), ('clock_tick_heavy', e('vr_15'), -14),
        ('bar_snap_asmr', e('vr_crunch'), -1), ('crunch_crouton', e('vr_crunch', 0.1), -10), ('cash_register', e('vr_100'), -14), ('crowd_cheer', e('vr_100', 0.1), -18),
        ('fireworks', e('vr_views'), -14), ('crowd_ooh', e('vr_views', 0.1), -16),
        # сегодня: пар (переход), гора фисташек, цена +⅓, слайд в суд, Кёльн, молоток, бирка, слайд в студию, вердикт, укус, самолётик, бирка «Дубай», выбор
        ('steam_hiss', S0['today'] - 0.3, -8), ('pebbles_pour', e('td_pist'), -10), ('whip_whoosh', e('td_up'), -12), ('cash_register', e('td_up', 0.1), -14),
        ('paper_whoosh', 44.15, -12), ('church_bells', e('td_koln'), -20), ('gavel_bang', e('td_ban'), -2), ('stamp_thud', e('td_ban', 0.08), -8),
        ('ticket_rip', e('td_tr'), -12), ('paper_whoosh', 47.35, -12), ('shimmer', e('td_verdict'), -14), ('bar_snap_asmr', e('td_crunch'), -2),
        ('crunch_crouton', e('td_crunch', 0.05), -8), ('paper_whoosh', e('td_send'), -10), ('phone_buzz', e('td_send', 0.4), -18), ('coin_ring', e('td_label'), -14),
        ('quiz_ding', e('td_dubai'), -14), ('quiz_ding', e('td_ab', -0.5), -10), ('whip_whoosh', e('td_ab', -0.45), -14),
        # кнопка: ПОДПИШИСЬ поверх
        ('teleport_pop', DUR - 2.2, -14), ('whip_whoosh', 0.0, -2),
    ]
    beds = [('kitchen_loop', 0, S1['hook']), ('factory_loop', S0['shell'], S1['shell']), ('bazaar_loop', S0['kunafa'], S1['kunafa']), ('crickets_loop', S0['tahini'], S1['tahini']),
            ('cave_drip_loop', S0['pistachio'], S1['pistachio']), ('city_loop', S0['map'], S1['map']), ('kitchen_loop', S0['fix'], S1['fix']),
            ('feast_loop', S0['viral'], S1['viral']), ('restaurant_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)
