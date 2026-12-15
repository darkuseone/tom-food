"""Звук 038 — Шампанское. SFX: (файл, время, дБ). BEDS: (луп, начало, конец).
Новые (038): champagne_pop (пробка + шипение), champagne_pour (налив с пузырьками, ASMR), bottle_burst (бутылка лопается от давления),
riddling_clink (поворот бутылок в пюпитре), litho_press (чугунный печатный пресс)."""


def sound(T):
    E, S0, S1, LS, LF, DUR = T.EV, T.S0, T.S1, T.LS, T.LF, T.DUR
    e = lambda k, d=0.0: E[k] + d
    sfx = [
        # хук: макро-бокал шипит, пробка, отъезд в погреб, копает пробки, пузыри, штамп МИФ?, глоток
        ('champagne_pour', 0.05, -6), ('champagne_pop', e('hk_pop', -0.05), -4), ('whip_whoosh', e('hk_out'), -12), ('shovel_snow', e('hk_dig'), -10),
        ('wood_bonk', e('hk_dig', 0.3), -16), ('bubbles_burst', e('hk_bub'), -14), ('stamp_thud', e('hk_myth', 0.1), -5), ('quiz_buzz', e('hk_myth', 0.2), -16),
        ('soup_slurp', e('hk_bite', 0.1), -10), ('bubble_pop_soft', e('hk_bite', 0.35), -12),
        # погреб XVII: колонны пузырей (переход), эпоха, птицы над лозой, налив из кувшина, бокал к свету, щелчок по стеклу — тишина
        ('bubbles_burst', S0['cellar'] - 0.3, -8), ('harpsichord_sting', e('cl_cent'), -16), ('bird_flutter', e('cl_champ'), -16), ('pour_oil', e('cl_wine'), -10),
        ('goblet_clink', e('cl_quiet'), -12), ('spoon_tap_asmr', e('cl_none'), -6),
        # ТОМ-МАЛЫШ в бутылке: иней (переход), зима, храп дрожжей, весна, просыпаются — бульки, БАХ, морда дьявола
        ('freeze_crackle', S0['yeast'] - 0.3, -8), ('shiver_brr', e('ye_winter'), -14), ('snore_zzz', e('ye_sleep'), -10), ('bird_flutter', e('ye_spring'), -14),
        ('ferment_bubble', e('ye_wake'), -8), ('bubbles_burst', e('ye_wake', 0.4), -12), ('bottle_burst', e('ye_boom'), -2), ('explosion_big', e('ye_boom', 0.05), -16),
        ('thunder_crack', e('ye_devil'), -16), ('bear_growl', e('ye_devil', 0.1), -16),
        # аббатство 1668: створки (переход), колокол, ключи, свиток задания, сито черпает, пузырь лопается
        ('door_swing', S0['monk'] - 0.35, -6), ('wood_bonk', S0['monk'] - 0.05, -12), ('church_bells', e('mk_name'), -20), ('coins_pouch', e('mk_cellar'), -12),
        ('scroll_unroll', e('mk_task'), -8), ('drip_plop', e('mk_rid'), -10), ('bubble_pop_soft', e('mk_bub'), -6),
        # литография 1880-х: лист из-под валика (переход), пресс, звёзды-афиша, оттиск, шкала эпох, «после него»
        ('paper_whoosh', S0['advert'] - 0.3, -6), ('shutter_roll', S0['advert'] - 0.1, -18), ('litho_press', e('ad_say', -0.1), -4), ('shimmer', e('ad_stars'), -10),
        ('paper_whoosh', e('ad_ad'), -12), ('clock_tick_heavy', e('ad_age'), -12), ('quiz_ding', e('ad_after'), -14),
        # Клико 1816: спираль бутылок (переход), табличка №2, вдова, стол, ремюаж, осадок сполз, прозрачное
        ('riddling_clink', S0['clicquot'] - 0.35, -6), ('vortex_suck', S0['clicquot'] - 0.2, -14), ('stamp_thud', e('cq_two'), -10), ('harpsichord_sting', e('cq_widow'), -14),
        ('wood_bonk', e('cq_table'), -14), ('riddling_clink', e('cq_holes'), -4), ('riddling_clink', e('cq_out'), -8), ('shimmer', e('cq_silt'), -10),
        # салон XIX: сахарная лавина (переход), кубик в купе, башня растёт кусочками, «литр!», облачко DRY, отодвигает
        ('pebbles_pour', S0['sweet'] - 0.35, -8), ('salt_shake', S0['sweet'] - 0.1, -14), ('goblet_clink', e('sw_sweet'), -10),
        *[('tiny_tuk', e('sw_g', i * 0.13), -16) for i in range(10)], ('quiz_ding', e('sw_sugar'), -12), ('crowd_ooh', e('sw_sugar', 0.2), -20),
        ('teleport_pop', e('sw_dry', 0.1), -14), ('poof_cloth', e('sw_brit'), -12),
        # ★ Англия 1662: стеклянный пузырь (переход), перо, лист рецепта, сахар в бутылку, ИГРАЕТ, тонкая лопается, стук по толстой, печь, ★ печать, 6 лет, «до монаха»
        ('foam_whip_rise', S0['england'] - 0.45, -12), ('ice_shatter', S0['england'] - 0.05, -10), ('pencil_scribble', e('en_merret'), -12), ('scroll_unroll', e('en_recipe'), -10),
        ('drip_plop', e('en_sugar', 0.3), -10), ('kvass_fizz', e('en_fizz'), -6), ('crowd_ooh', e('en_fizz', 0.3), -18), ('tiny_tuk', e('en_burst'), -10),
        ('bottle_burst', e('en_burst', 0.35), -4), ('fire_flare', e('en_coal'), -8), ('oven_roar', e('en_coal', 0.1), -14), ('stamp_thud', e('en_star'), -4),
        ('medal_fanfare', e('en_star', 0.05), -10), ('crowd_cheer', e('en_star', 0.3), -18), ('quiz_ding', e('en_six'), -12), ('gavel_bang', e('en_monk'), -14),
        # сегодня: пробка + пена (переход), налив в пирамиду, 266 млн, салют, вердикт, монах, вдова, тост — звон, ПОДПИШИСЬ
        ('champagne_pop', S0['today'] - 0.35, -4), ('foam_whip_rise', S0['today'] - 0.2, -12), ('champagne_pour', e('td_now'), -4), ('cash_register', e('td_num'), -14),
        ('fireworks', e('td_year'), -20), ('gavel_bang', e('td_verd'), -10), ('tiny_tuk', e('td_monk'), -14), ('tiny_tuk', e('td_widow'), -14),
        ('goblet_clink', e('td_eng'), -6), ('crowd_cheer', e('td_eng', 0.2), -16),
        # кнопка: пузырьки в «?», поле ответа печатается, ПОДПИШИСЬ
        ('bubbles_burst', e('td_q'), -14), ('typewriter', e('td_write'), -14), ('teleport_pop', e('td_sub'), -14),
        ('whip_whoosh', 0.0, -2),   # петля: звучит и на повторе
    ]
    beds = [('restaurant_loop', 0, S1['hook']), ('forest_loop', S0['cellar'], S1['cellar']), ('underwater_loop', S0['yeast'], S1['yeast']), ('cabin_loop', S0['monk'], S1['monk']),
            ('factory_loop', S0['advert'], S1['advert']), ('cave_drip_loop', S0['clicquot'], S1['clicquot']), ('feast_loop', S0['sweet'], S1['sweet']),
            ('forge_loop', S0['england'], S1['england']), ('city_loop', S0['today'], DUR)]
    return dict(sfx=sfx, beds=beds, music='music_tomnavkus', loop=True, lufs=-14)   # музыка без затухания на стыке, мастер −14 LUFS
