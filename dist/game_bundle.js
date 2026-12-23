/* Auto-generated standalone classic JS bundle for direct file:// & HTTP launch */
(function () {
  'use strict';
  if (window.__HTML_NARUTO_BOOTED__) return;
  const lobbyData = {"settings":{"version":"1.0","audio":{"masterVolume":0.85,"bgmVolume":0.35,"sfxVolume":0.9,"voiceVolume":0.95,"muted":false},"gameplay":{"hudMode":"pc","aiDifficulty":4,"showHitboxes":false,"showVirtualControls":false,"roundSeconds":60,"hpMultiplier":1,"seed":20261215},"keybinds":{"p1":{"up":"KeyW","down":"KeyS","left":"KeyA","right":"KeyD","attack":"KeyJ","skill1":"KeyU","skill2":"KeyI","ultimate":"KeyO","scroll":"KeyK","summon":"KeyL","sub":"Space","subAlt":"ShiftLeft","subSkill":"KeyQ","combo":"KeyH"},"p2":{"up":"ArrowUp","down":"ArrowDown","left":"ArrowLeft","right":"ArrowRight","attack":"Numpad1","skill1":"Numpad4","skill2":"Numpad5","ultimate":"Numpad6","scroll":"Numpad2","summon":"Numpad3","sub":"Numpad0","subAlt":"Slash","subSkill":"Numpad9","combo":"Numpad7"}}},"roster":{"version":"1.0","source":"HTML火影1.0","titleScene":{"bg":"assets/ui/title_bg.webp","bgm":"assets/audio/bgm_title.mp3"},"sharedUi":{"sharedAtlas":"data/atlas_shared_vfx.json","extraAtlas":"data/atlas_extra_vfx.json","unityVfxAtlases":{"vfx_common":"data/atlas_vfx_common.json","vfx_wm":"data/atlas_vfx_wm.json","vfx_tb":"data/atlas_vfx_tb.json","vfx_ts":"data/atlas_vfx_ts.json"},"unityVfxScenesJson":"data/unity_vfx_scenes.json","unityParticlesJson":"data/unity_particles.json","timelinesJson":"data/anim_timelines.json","ringAlly":"assets/ui/ring_ally.webp","ringEnemy":"assets/ui/ring_enemy.webp","bannerBattleStart":"assets/ui/banner_battle_start.webp","bannerKo":"assets/ui/banner_ko.webp","sfx":{"hitLight":"assets/audio/wm_1a_hit.mp3","hitHeavy":"assets/audio/wm_2a_hit.mp3","hitSlash":"assets/audio/ts_1a_hit.mp3","sub":"assets/audio/sfx_sub.mp3","ult":"assets/audio/sfx_ult_shatter.mp3","ko":"assets/audio/sfx_start.mp3","switch":"assets/audio/sfx_switch.mp3","scrollCommon":"assets/audio/sfx_scroll_common.mp3","battleReady":"assets/audio/sfx_battle_ready.mp3","battleStart":"assets/audio/sfx_battle_start.mp3","summonSmoke":"assets/audio/summon_smoke.mp3","summonHit":"assets/audio/summon_hit.mp3","finisher":"assets/audio/impact_finisher.ogg","cut":"assets/audio/impact_cut.ogg","spark":"assets/audio/impact_spark.ogg","water":"assets/audio/impact_water.ogg"},"fxTextures":{"fire_crater":"assets/fx_textures/fire_crater.webp","fire_flame1":"assets/fx_textures/fire_flame1.webp","fire_flame2":"assets/fx_textures/fire_flame2.webp","fire_swirl":"assets/fx_textures/fire_swirl.webp","wind_swirl1":"assets/fx_textures/wind_swirl1.webp","wind_swirl2":"assets/fx_textures/wind_swirl2.webp","smoke_puff":"assets/fx_textures/smoke_puff.webp","crater_crack":"assets/fx_textures/crater_crack.webp","rock_debris":"assets/fx_textures/rock_debris.webp","tobirama_ult_wave":"assets/fx_textures/tobirama_ult_wave.webp","tobirama_water_orb":"assets/fx_textures/tobirama_water_orb.webp","tobirama_puddle":"assets/fx_textures/tobirama_puddle.webp","wm_fire_core":"assets/fx_textures/wm_fire_core.webp","wm_fire_tongue":"assets/fx_textures/wm_fire_tongue.webp","wm_fire_ember":"assets/fx_textures/wm_fire_ember.webp","wm_fire_mask":"assets/fx_textures/wm_fire_mask.webp","wm_fire_spiral":"assets/fx_textures/wm_fire_spiral.webp","wm_fire_airflow":"assets/fx_textures/wm_fire_airflow.webp","wm_fire_ring":"assets/fx_textures/wm_fire_ring.webp","wm_wind_ring":"assets/fx_textures/wm_wind_ring.webp","wm_wind_swirl":"assets/fx_textures/wm_wind_swirl.webp","wm_wind_column":"assets/fx_textures/wm_wind_column.webp","wm_combo_edge":"assets/fx_textures/wm_combo_edge.webp","wm_smoke_puff":"assets/fx_textures/wm_smoke_puff.webp","waterspout1":"assets/fx_textures/waterspout1.png","waterspout2":"assets/fx_textures/waterspout2.png","waterspout3":"assets/fx_textures/waterspout3.png","waterspout4":"assets/fx_textures/waterspout4.png","waterspout5":"assets/fx_textures/waterspout5.png","waterspout6":"assets/fx_textures/waterspout6.png","bolt1":"assets/fx_textures/bolt1.png","bolt2":"assets/fx_textures/bolt2.png","bolt3":"assets/fx_textures/bolt3.png","bolt4":"assets/fx_textures/bolt4.png","bolt5":"assets/fx_textures/bolt5.png","bolt6":"assets/fx_textures/bolt6.png","bolt7":"assets/fx_textures/bolt7.png","bolt8":"assets/fx_textures/bolt8.png","hound_a1":"assets/fx_textures/hound_a1.png","hound_a2":"assets/fx_textures/hound_a2.png","hound_a3":"assets/fx_textures/hound_a3.png","hound_a4":"assets/fx_textures/hound_a4.png","hound_b1":"assets/fx_textures/hound_b1.png","hound_b2":"assets/fx_textures/hound_b2.png","hound_b3":"assets/fx_textures/hound_b3.png","hound_b4":"assets/fx_textures/hound_b4.png","hound_c1":"assets/fx_textures/hound_c1.png","hound_c2":"assets/fx_textures/hound_c2.png","hound_c3":"assets/fx_textures/hound_c3.png","hound_c4":"assets/fx_textures/hound_c4.png","hound_d1":"assets/fx_textures/hound_d1.png","hound_d2":"assets/fx_textures/hound_d2.png","hound_d3":"assets/fx_textures/hound_d3.png","hound_d4":"assets/fx_textures/hound_d4.png","hound_e1":"assets/fx_textures/hound_e1.png","hound_e2":"assets/fx_textures/hound_e2.png","hound_e3":"assets/fx_textures/hound_e3.png","hound_e4":"assets/fx_textures/hound_e4.png","hound_f1":"assets/fx_textures/hound_f1.png","hound_f2":"assets/fx_textures/hound_f2.png","hound_f3":"assets/fx_textures/hound_f3.png","hound_f4":"assets/fx_textures/hound_f4.png","stake":"assets/fx_textures/stake.png","chakra1":"assets/fx_textures/chakra1.png","chakra2":"assets/fx_textures/chakra2.png","chakra3":"assets/fx_textures/chakra3.png","chakra4":"assets/fx_textures/chakra4.png","chakra5":"assets/fx_textures/chakra5.png","chakra6":"assets/fx_textures/chakra6.png","chakra7":"assets/fx_textures/chakra7.png","chakra8":"assets/fx_textures/chakra8.png"},"impacts":{"打击1":{"duration":0.35000002,"frames":[{"time":0,"path":"assets/impact/hit_0.png","ppu":59.952038},{"time":0.15,"path":"assets/impact/hit_1.png","ppu":59.952038},{"time":0.2,"path":"assets/impact/hit_2.png","ppu":59.952038},{"time":0.25,"path":"assets/impact/hit_3.png","ppu":59.952038},{"time":0.3,"path":"assets/impact/hit_4.png","ppu":59.952038}]},"打击2":{"duration":0.3125,"frames":[{"time":0,"path":"assets/impact/hit_5.png","ppu":92.72727},{"time":0.0625,"path":"assets/impact/hit_6.png","ppu":98.4556},{"time":0.125,"path":"assets/impact/hit_7.png","ppu":100},{"time":0.1875,"path":"assets/impact/hit_8.png","ppu":100},{"time":0.25,"path":"assets/impact/hit_9.png","ppu":100}]},"打击3":{"duration":0.2,"frames":[{"time":0,"path":"assets/impact/hit_10.png","ppu":81.50685},{"time":0.05,"path":"assets/impact/hit_11.png","ppu":81.50685},{"time":0.15,"path":"assets/impact/hit_12.png","ppu":81.50685}]},"打击4":{"duration":0.44444445,"frames":[{"time":0,"path":"assets/impact/hit_13.png","ppu":100},{"time":0.055555556,"path":"assets/impact/hit_14.png","ppu":100},{"time":0.11111111,"path":"assets/impact/hit_15.png","ppu":100},{"time":0.16666667,"path":"assets/impact/hit_16.png","ppu":100},{"time":0.22222222,"path":"assets/impact/hit_17.png","ppu":100},{"time":0.2777778,"path":"assets/impact/hit_18.png","ppu":100},{"time":0.33333334,"path":"assets/impact/hit_19.png","ppu":100},{"time":0.3888889,"path":"assets/impact/hit_13.png","ppu":100}]},"打击7":{"duration":0.24000001,"frames":[{"time":0,"path":"assets/impact/hit_20.png","ppu":100},{"time":0.04,"path":"assets/impact/hit_21.png","ppu":100},{"time":0.08,"path":"assets/impact/hit_22.png","ppu":100},{"time":0.12,"path":"assets/impact/hit_23.png","ppu":100},{"time":0.16,"path":"assets/impact/hit_24.png","ppu":100},{"time":0.2,"path":"assets/impact/hit_25.png","ppu":100}]},"斩击1":{"duration":0.26666668,"frames":[{"time":0,"path":"assets/impact/hit_26.png","ppu":60},{"time":0.06666667,"path":"assets/impact/hit_27.png","ppu":60},{"time":0.13333334,"path":"assets/impact/hit_28.png","ppu":60},{"time":0.2,"path":"assets/impact/hit_29.png","ppu":60}],"blend":"screen"},"斩击2":{"duration":0.4,"frames":[{"time":0,"path":"assets/impact/hit_30.png","ppu":65.64103},{"time":0.05,"path":"assets/impact/hit_31.png","ppu":65.64103},{"time":0.1,"path":"assets/impact/hit_32.png","ppu":65.64103},{"time":0.15,"path":"assets/impact/hit_33.png","ppu":65.64103},{"time":0.2,"path":"assets/impact/hit_34.png","ppu":65.64103},{"time":0.25,"path":"assets/impact/hit_35.png","ppu":65.64103},{"time":0.3,"path":"assets/impact/hit_36.png","ppu":65.64103},{"time":0.35,"path":"assets/impact/hit_37.png","ppu":65.64103}]},"斩击3":{"duration":0.35000002,"frames":[{"time":0,"path":"assets/impact/hit_38.png","ppu":100},{"time":0.05,"path":"assets/impact/hit_39.png","ppu":100},{"time":0.1,"path":"assets/impact/hit_40.png","ppu":100},{"time":0.15,"path":"assets/impact/hit_41.png","ppu":100},{"time":0.2,"path":"assets/impact/hit_42.png","ppu":100},{"time":0.25,"path":"assets/impact/hit_43.png","ppu":100},{"time":0.3,"path":"assets/impact/hit_44.png","ppu":100}]},"属性1":{"duration":0.6666667,"frames":[{"time":0,"path":"assets/impact/hit_45.png","ppu":36.129032},{"time":0.06666667,"path":"assets/impact/hit_46.png","ppu":36.129032},{"time":0.13333334,"path":"assets/impact/hit_47.png","ppu":36.129032},{"time":0.2,"path":"assets/impact/hit_48.png","ppu":36.129032},{"time":0.26666668,"path":"assets/impact/hit_49.png","ppu":36.129032},{"time":0.33333334,"path":"assets/impact/hit_50.png","ppu":36.129032},{"time":0.4,"path":"assets/impact/hit_51.png","ppu":36.129032},{"time":0.46666667,"path":"assets/impact/hit_52.png","ppu":36.129032},{"time":0.53333336,"path":"assets/impact/hit_53.png","ppu":36.129032},{"time":0.6,"path":"assets/impact/hit_54.png","ppu":36.129032}]},"属性2":{"duration":0.25,"frames":[{"time":0,"path":"assets/impact/hit_55.png","ppu":60},{"time":0.083333336,"path":"assets/impact/hit_56.png","ppu":60},{"time":0.16666667,"path":"assets/impact/hit_57.png","ppu":60}]},"属性3":{"duration":0.46666667,"frames":[{"time":0,"path":"assets/impact/hit_58.png","ppu":29.76744},{"time":0.06666667,"path":"assets/impact/hit_59.png","ppu":29.76744},{"time":0.13333334,"path":"assets/impact/hit_60.png","ppu":29.76744},{"time":0.2,"path":"assets/impact/hit_61.png","ppu":29.76744},{"time":0.26666668,"path":"assets/impact/hit_62.png","ppu":29.76744},{"time":0.33333334,"path":"assets/impact/hit_63.png","ppu":29.76744},{"time":0.4,"path":"assets/impact/hit_64.png","ppu":29.76744}]},"属性4":{"duration":0.5,"frames":[{"time":0,"path":"assets/impact/hit_45.png","ppu":36.129032},{"time":0.05,"path":"assets/impact/hit_46.png","ppu":36.129032},{"time":0.1,"path":"assets/impact/hit_47.png","ppu":36.129032},{"time":0.15,"path":"assets/impact/hit_48.png","ppu":36.129032},{"time":0.2,"path":"assets/impact/hit_49.png","ppu":36.129032},{"time":0.25,"path":"assets/impact/hit_50.png","ppu":36.129032},{"time":0.3,"path":"assets/impact/hit_51.png","ppu":36.129032},{"time":0.35,"path":"assets/impact/hit_52.png","ppu":36.129032},{"time":0.4,"path":"assets/impact/hit_53.png","ppu":36.129032},{"time":0.45,"path":"assets/impact/hit_54.png","ppu":36.129032}]}}},"stages":[{"id":"konoha","name":"决斗场","sub":"","bgm":"assets/audio/bgm_duel.mp3","weather":"rain","layers":{"sky":"assets/stages/konoha_sky.webp","ground":"assets/stages/konoha_ground.webp"}},{"id":"forest","name":"密林","floor":0.61,"bgm":"assets/audio/bgm_duel.mp3","layers":{"scene":"assets/stages/forest.png"}},{"id":"uchiha","name":"宇智波据点","floor":0.74,"bgm":"assets/audio/bgm_duel.mp3","layers":{"scene":"assets/stages/uchiha.png"}},{"id":"valley","name":"终结谷","rects":[[1,0,2001,431],[6,514,2001,452],[593,1050,973,64],[0,1258,2002,504]],"layers":{"scene":"assets/arena/valley.png"},"bgm":"assets/audio/bgm_duel.mp3"},{"id":"snow","name":"雪地","rects":[[7,0,2024,679],[0,768,1202,244]],"layers":{"scene":"assets/arena/snow.png"},"bgm":"assets/audio/bgm_duel.mp3"}],"characters":[{"id":"white_mask","name":"白面具","shortName":"白面具","ultName":"通灵之术 · 外道魔像","ppu":15,"atlasJson":"data/atlas_white_mask.json","portrait":"assets/ui/portraits143/white_mask.png","cutin":"assets/ui/cutin_wm_1.webp","finisherArt":"assets/ui/finisher_wm_1.webp","finishers":[{"art":"assets/ui/finisher_wm_1.webp","quote":"这世界已经没有希望，一切皆为虚妄。","voice":"assets/audio/wm_win.mp3"},{"art":"assets/ui/finisher_wm_2.webp","quote":"在月之眼的梦境中，化作永恒吧！","voice":"assets/audio/wm_win_2.mp3"},{"art":"assets/ui/finisher_wm_3.webp","quote":"你所守护的羁绊，不过是自欺欺人！","voice":"assets/audio/wm_win_3.mp3"},{"art":"assets/ui/finisher_wm_4.webp","quote":"宇智波斑的力量，好好见证吧！","voice":"assets/audio/wm_win_4.mp3"}],"defaultScrollKey":"反","defaultSummonKey":"熊猫","summary":"技能互强化 · 虚化/神威抓取 · 宇智波反弹","icons":{"skill1":"assets/ui/icon_wm_s1.webp","skill2":"assets/ui/icon_wm_s2.webp","phase":"assets/ui/icon_wm_phase.webp","ult":"assets/ui/icon_wm_ult.webp","reflect":"assets/ui/icon_wm_reflect.webp"},"audio":{"a1":"assets/audio/wm_1a.mp3","a1_2":"assets/audio/wm_1a_2.mp3","a2":"assets/audio/wm_2a.mp3","a2_2":"assets/audio/wm_2a_2.mp3","a3":"assets/audio/wm_3a.mp3","a3_2":"assets/audio/wm_3a_2.mp3","a4":"assets/audio/wm_4a.mp3","a4_2":"assets/audio/wm_4a_2.mp3","a5":"assets/audio/wm_5a.mp3","a5_2":"assets/audio/wm_5a_2.mp3","s1":"assets/audio/wm_s1.mp3","s1_2":"assets/audio/wm_s1_2.mp3","s1e":"assets/audio/wm_s1_enh.mp3","s1e_2":"assets/audio/wm_s1_enh_2.mp3","fire1":"assets/audio/wm_fire_sfx1.mp3","fire2":"assets/audio/wm_fire_sfx2.mp3","s2":"assets/audio/wm_s2.mp3","s2_2":"assets/audio/wm_s2_2.mp3","s2e":"assets/audio/wm_s2_enh.mp3","s2e_2":"assets/audio/wm_s2_enh_2.mp3","phase":"assets/audio/wm_s2_phase.mp3","phase_2":"assets/audio/wm_s2_phase_2.mp3","phase_3":"assets/audio/wm_s2_phase_3.mp3","phase_4":"assets/audio/wm_s2_phase_4.mp3","kamui":"assets/audio/wm_kamui_release.mp3","combo":"assets/audio/wm_combo.mp3","reflectUp1":"assets/audio/wm_reflect_up_1.mp3","reflectUp2":"assets/audio/wm_reflect_up_2.mp3","reflectBlock":"assets/audio/wm_reflect_block.mp3","reflect":"assets/audio/wm_reflect.mp3","ult":"assets/audio/wm_ult.mp3","win1":"assets/audio/wm_win.mp3","win2":"assets/audio/wm_win_2.mp3","win3":"assets/audio/wm_win_3.mp3","win4":"assets/audio/wm_win_4.mp3"}},{"id":"edo_tobirama","name":"死二","shortName":"死二","ultName":"秽土转生 · 互乘起爆符","ppu":16,"atlasJson":"data/atlas_edo_tobirama.json","portrait":"assets/ui/portraits143/edo_tobirama.png","cutin":"assets/ui/cutin_tb_1.webp","finisherArt":"assets/ui/finisher_tb_1.webp","finishers":[{"art":"assets/ui/finisher_tb_1.webp","quote":"让你见识一下，我内心的火之意志！","voice":"assets/audio/tb_finisher_1.mp3"},{"art":"assets/ui/finisher_tb_2.webp","quote":"集中一点，连续爆破！","voice":"assets/audio/tb_finisher_2.mp3"},{"art":"assets/ui/finisher_tb_3.webp","quote":"如果对村子有威胁的话，我会用这双手来铲除！","voice":"assets/audio/tb_finisher_3.mp3"},{"art":"assets/ui/finisher_tb_4.webp","quote":"这便是二代目的实力！","voice":"assets/audio/tb_finisher_4.mp3"},{"art":"assets/ui/finisher_tb_5.webp","quote":"愚昧之人！","voice":"assets/audio/tb_finisher_5.mp3"}],"easterFinishers":[{"vs":"taka_sasuke","art":"assets/ui/finisher_tb_vs_sasuke.webp","quote":"天生邪恶的宇智波小鬼，老夫这就亲手解决你！","voice":"assets/audio/tb_finisher_sasuke.mp3"}],"defaultScrollKey":"散","defaultSummonKey":"贝壳","summary":"飞雷神标记瞬移 · 抓取引爆 · 全屏起爆符","icons":{"skill1":"assets/ui/icon_tb_s1.webp","skill2":"assets/ui/icon_tb_s2.webp","skill2Swap":"assets/ui/icon_tb_s1b.webp","ult":"assets/ui/icon_tb_ult.webp"},"audio":{"a1":"assets/audio/tb_1a.mp3","a1_2":"assets/audio/tb_1a_2.mp3","a1_3":"assets/audio/tb_1a_3.mp3","a1_4":"assets/audio/tb_1a_4.mp3","a2":"assets/audio/tb_2a.mp3","a2_2":"assets/audio/tb_2a_2.mp3","a2_3":"assets/audio/tb_2a_3.mp3","a2_4":"assets/audio/tb_2a_4.mp3","a3":"assets/audio/tb_3a.mp3","a3_2":"assets/audio/tb_3a_2.mp3","a3_3":"assets/audio/tb_3a_3.mp3","a3_4":"assets/audio/tb_3a_4.mp3","a4":"assets/audio/tb_4a.mp3","a4_2":"assets/audio/tb_4a_2.mp3","a4_3":"assets/audio/tb_4a_3.mp3","a5":"assets/audio/tb_5a.mp3","a5_2":"assets/audio/tb_5a_2.mp3","s1_1":"assets/audio/tb_s1_1.mp3","s1_2":"assets/audio/tb_s1_2.mp3","s1_2_2":"assets/audio/tb_s1_2_2.mp3","s1_3":"assets/audio/tb_s1_3.mp3","s1_3_2":"assets/audio/tb_s1_3_2.mp3","s1_3_hold":"assets/audio/tb_s1_3_hold.mp3","s2":"assets/audio/tb_s2.mp3","s2_2":"assets/audio/tb_s2_2.mp3","s2_3":"assets/audio/tb_s2_3.mp3","s2_4":"assets/audio/tb_s2_4.mp3","s2hit":"assets/audio/tb_s2_hit.mp3","s2swap":"assets/audio/tb_s2_swap.mp3","raijin":"assets/audio/tb_raijin.mp3","ult":"assets/audio/tb_ult.mp3","fin1":"assets/audio/tb_finisher_1.mp3","fin2":"assets/audio/tb_finisher_2.mp3","fin3":"assets/audio/tb_finisher_3.mp3","fin4":"assets/audio/tb_finisher_4.mp3","fin5":"assets/audio/tb_finisher_5.mp3","finSasuke":"assets/audio/tb_finisher_sasuke.mp3"}},{"id":"taka_sasuke","name":"鹰佐","shortName":"鹰佐","ultName":"万花筒写轮眼 · 天照","ppu":10.5,"atlasJson":"data/atlas_taka_sasuke.json","portrait":"assets/ui/portraits143/taka_sasuke.png","cutin":"assets/ui/cutin_ts_1.webp","finisherArt":"assets/ui/finisher_ts_1.webp","finishers":[{"art":"assets/ui/finisher_ts_1.webp","quote":"在天照的黑色火焰中，燃尽一切吧！","voice":"assets/audio/ts_ult_3_1.mp3"},{"art":"assets/ui/finisher_ts_2.webp","quote":"鹰小队的羽翼，已经彻底展开！","voice":"assets/audio/ts_ult_3_2.mp3"},{"art":"assets/ui/finisher_ts_3.webp","quote":"这就是万花筒写轮眼的力量！","voice":"assets/audio/ts_ult_2_1.mp3"},{"art":"assets/ui/finisher_ts_4.webp","quote":"阻挡我复仇之路的人，统统抹杀！","voice":"assets/audio/ts_ult_2_2.mp3"},{"art":"assets/ui/finisher_ts_5.webp","quote":"一切都结束了……","voice":"assets/audio/ts_win.mp3"}],"defaultScrollKey":"霸体","defaultSummonKey":"大象","summary":"二技能三段扫地 · 组合技抓取 · 滑普攻吐火","icons":{"skill1":"assets/ui/icon_ts_s1.webp","skill2":"assets/ui/icon_ts_s2_1.webp","skill2_2":"assets/ui/icon_ts_s2_2.webp","skill2_3":"assets/ui/icon_ts_s2_3.webp","ult":"assets/ui/icon_ts_ult.webp"},"audio":{"a1":"assets/audio/ts_1a.mp3","a1_2":"assets/audio/ts_1a_2.mp3","a2":"assets/audio/ts_2a.mp3","a2_2":"assets/audio/ts_2a_2.mp3","a3":"assets/audio/ts_3a.mp3","a3_2":"assets/audio/ts_3a_2.mp3","a3_3":"assets/audio/ts_3a_3.mp3","a4":"assets/audio/ts_4a.mp3","a4_2":"assets/audio/ts_4a_2.mp3","a4_3":"assets/audio/ts_4a_3.mp3","a5":"assets/audio/ts_5a.mp3","sheathe":"assets/audio/ts_sheathe.mp3","slide1":"assets/audio/ts_slide_fire_1.mp3","slide2":"assets/audio/ts_slide_fire_2.mp3","s1":"assets/audio/ts_s1.mp3","spear":"assets/audio/ts_chidori_spear.mp3","s2_1":"assets/audio/ts_s2_1.mp3","s2_2":"assets/audio/ts_s2_2.mp3","s2_2_2":"assets/audio/ts_s2_2_2.mp3","s2_3":"assets/audio/ts_s2_3.mp3","s2_3_2":"assets/audio/ts_s2_3_2.mp3","s2hit":"assets/audio/ts_s2_hit.mp3","s2hit_2":"assets/audio/ts_s2_hit_2.mp3","combo":"assets/audio/ts_combo.mp3","combo_2":"assets/audio/ts_combo_2.mp3","ult1_1":"assets/audio/ts_ult_1_1.mp3","ult1_2":"assets/audio/ts_ult_1_2.mp3","ult2_1":"assets/audio/ts_ult_2_1.mp3","ult2_2":"assets/audio/ts_ult_2_2.mp3","ult3_1":"assets/audio/ts_ult_3_1.mp3","ult3_2":"assets/audio/ts_ult_3_2.mp3","ult":"assets/audio/ts_ult.mp3","win":"assets/audio/ts_win.mp3"}},{"id":"jf_naruto","name":"疾风鸣人","shortName":"疾风鸣人","ultName":"风遁·螺旋手里剑","portrait":"assets/jf/portrait.png","atlasJson":"data/atlas_jf_naruto.json","ppu":16,"cutin":"assets/jf/art.png","finisherArt":"assets/jf/art.png","finishers":[{"art":"assets/jf/art.png","voice":"assets/jf/end.ogg"}],"defaultScrollKey":"水龙卷","defaultSummonKey":"蛞蝓","icons":{"skill1":"assets/jf/s1.png","skill2":"assets/jf/s2.png","ult":"assets/jf/ult.png","sub":"assets/jf/sub.png"},"summary":"影分身追击，一技能接普攻换位，长按二技能蓄力螺旋丸。","audio":{"a1":"assets/jf/a1.ogg","a2":"assets/jf/a2.ogg","a3":"assets/jf/a3.ogg","a5":"assets/jf/a5.ogg","s1":"assets/jf/s1.ogg","s2":"assets/jf/s2.ogg","intro":"assets/jf/intro.ogg","ult":"assets/jf/ult.ogg","end":"assets/jf/end.ogg"}},{"id":"minato","name":"死水","shortName":"死水","ultName":"飞雷神·时空疾风闪","summary":"飞雷神绕背，二技能突进后以螺旋丸击飞。","portrait":"assets/minato/portrait.png","atlasJson":"data/atlas_minato.json","ppu":16,"cutin":"assets/minato/art.png","finisherArt":"assets/minato/art.png","finishers":[{"art":"assets/minato/art.png","voice":"assets/minato/end.ogg"}],"defaultScrollKey":"水龙卷","defaultSummonKey":"蛞蝓","icons":{"skill1":"assets/minato/s1.png","skill2":"assets/minato/s2.png","ult":"assets/minato/ult.png"},"audio":{"a1":"assets/minato/a1.ogg","a2":"assets/minato/a2.ogg","s1":"assets/minato/s1.ogg","s2":"assets/minato/s2.ogg","intro":"assets/minato/intro.ogg","ult":"assets/minato/ult.ogg","end":"assets/minato/end.ogg"}},{"id":"pain","name":"天道超","shortName":"天道超","ultName":"超·神罗天征","summary":"万象天引拉近敌人，神罗天征震开周身对手。","portrait":"assets/pain/portrait.png","atlasJson":"data/atlas_pain.json","ppu":16,"cutin":"assets/pain/art.png","finisherArt":"assets/pain/art.png","finishers":[{"art":"assets/pain/art.png","voice":"assets/pain/end.ogg"}],"defaultScrollKey":"水龙卷","defaultSummonKey":"蛞蝓","icons":{"skill1":"assets/pain/s1.png","skill2":"assets/pain/s2.png","ult":"assets/pain/ult.png"},"audio":{"a1":"assets/pain/a1.ogg","a2":"assets/pain/a2.ogg","a3":"assets/pain/a3.ogg","s1":"assets/pain/s1.ogg","s2":"assets/pain/s2.ogg","intro":"assets/pain/intro.ogg","end":"assets/pain/end.ogg"}},{"id":"madara","name":"解斑","shortName":"解斑","ultName":"须佐能乎","summary":"火遁远攻，木龙追打。奥义后限时强化普攻。","portrait":"assets/madara/portrait.png","atlasJson":"data/atlas_madara.json","ppu":16,"cutin":"assets/madara/art.png","finisherArt":"assets/madara/art.png","finishers":[{"art":"assets/madara/art.png","voice":"assets/madara/end.ogg"}],"defaultScrollKey":"水龙卷","defaultSummonKey":"蛞蝓","icons":{"skill1":"assets/madara/s1.png","skill2":"assets/madara/s2.png","ult":"assets/madara/ult.png"},"audio":{"a1":"assets/madara/a1.ogg","a2":"assets/madara/a2.ogg","a3":"assets/madara/a3.ogg","s1":"assets/madara/s1.ogg","s2":"assets/madara/s2.ogg","intro":"assets/madara/intro.ogg","ult":"assets/madara/ult.ogg","end":"assets/madara/end.ogg"}},{"id":"kurama","name":"九鸣","shortName":"九鸣","ultName":"尾兽玉","summary":"连续爪击，二技能突进命中可追击。","portrait":"assets/kurama/portrait.png","atlasJson":"data/atlas_kurama.json","ppu":16,"cutin":"assets/kurama/art.png","finisherArt":"assets/kurama/art.png","finishers":[{"art":"assets/kurama/art.png","voice":"assets/kurama/end.ogg"}],"defaultScrollKey":"水龙卷","defaultSummonKey":"蛞蝓","icons":{"skill1":"assets/kurama/s1.png","skill2":"assets/kurama/s2.png","ult":"assets/kurama/ult.png"},"audio":{"a1":"assets/kurama/a1.ogg","a2":"assets/kurama/a2.ogg","a3":"assets/kurama/a3.ogg","s1":"assets/kurama/s1.ogg","s2":"assets/kurama/s2.ogg","intro":"assets/kurama/intro.ogg","ult":"assets/kurama/ult.ogg","end":"assets/kurama/end.ogg"}},{"id":"lee","name":"忍战李","shortName":"忍战李","ultName":"八门遁甲","summary":"高速体术连打，一技能命中可接第二段。","portrait":"assets/lee/portrait.png","atlasJson":"data/atlas_lee.json","ppu":16,"cutin":"assets/lee/art.png","finisherArt":"assets/lee/art.png","finishers":[{"art":"assets/lee/art.png","voice":"assets/lee/end.ogg"}],"defaultScrollKey":"水龙卷","defaultSummonKey":"蛞蝓","icons":{"skill1":"assets/lee/s1.png","skill2":"assets/lee/s2.png","ult":"assets/lee/ult.png"},"audio":{"a1":"assets/lee/a1.ogg","a2":"assets/lee/a2.ogg","a3":"assets/lee/a3.ogg","s1":"assets/lee/s1.ogg","s2":"assets/lee/s2.ogg","intro":"assets/lee/intro.ogg","ult":"assets/lee/ult.ogg","end":"assets/lee/end.ogg"}},{"id":"jiraiya","name":"自来也","shortName":"自来也","ultName":"仙法·五右卫门","summary":"远程火遁压制，二技能命中后可追击。","portrait":"assets/ui/portraits143/jiraiya.png","atlasJson":"data/atlas_jiraiya.json","ppu":16,"cutin":"assets/jiraiya/art.png","finisherArt":"assets/jiraiya/art.png","finishers":[{"art":"assets/jiraiya/art.png","voice":"assets/jiraiya/end.ogg"}],"defaultScrollKey":"水龙卷","defaultSummonKey":"蛞蝓","icons":{"skill1":"assets/jiraiya/s1.png","skill2":"assets/jiraiya/s2.png","ult":"assets/jiraiya/ult.png"},"audio":{"a1":"assets/jiraiya/a1.ogg","a2":"assets/jiraiya/a2.ogg","a3":"assets/jiraiya/a3.ogg","s1":"assets/jiraiya/s1.ogg","s2":"assets/jiraiya/s2.ogg","intro":"assets/jiraiya/intro.ogg","ult":"assets/jiraiya/ult.ogg","end":"assets/jiraiya/end.ogg"}}],"scrolls":[{"key":"霸体","id":"super_armor","name":"霸体","cd":30,"icon":"assets/ui/icon_scroll_armor.webp","sfx":"assets/audio/scroll_armor.mp3","desc":"CD 30s · 4.8秒霸体"},{"key":"散","id":"dispel","name":"解术·散","cd":23,"icon":"assets/ui/icon_scroll_dispel.webp","sfx":"assets/audio/scroll_dispel.mp3","desc":"CD 23s · 清除霸体+600伤"},{"key":"八连臭火","id":"eight_flames","name":"八连火","cd":20,"icon":"assets/ui/icon_scroll_fire8.webp","sfx":"assets/audio/scroll_fire.mp3","desc":"CD 20s · 5段追踪火柱"},{"key":"反","id":"uchiha_reflect","name":"宇智波反弹","cd":25,"icon":"assets/ui/icon_wm_reflect.webp","sfx":"assets/audio/wm_reflect.mp3","desc":"白面具与斑专属 · 50%免伤3级防反"},{"key":"雷电击","id":"bolt","name":"雷电击","icon":"assets/ui/icon_bolt.png","sfx":"assets/audio/bolt.ogg","cd":22,"desc":"短时锁定附近敌人，落雷击飞，基础伤害 320"},{"key":"水龙卷","id":"waterspout","name":"水龙卷","icon":"assets/ui/icon_waterspout.png","sfx":"assets/audio/sfx_scroll_common.mp3","cd":24,"desc":"前方生成持续水柱，三次浮空，每段基础伤害 135"},{"key":"扦插","id":"stakes","name":"扦插","icon":"assets/ui/icon_stakes.png","sfx":"assets/audio/stakes.ogg","cd":26,"desc":"前方木刺两段命中，地面硬直，基础伤害 100 + 140"},{"key":"查克拉","id":"chakra","name":"查克拉","icon":"assets/ui/icon_chakra.png","sfx":"assets/audio/chakra.ogg","cd":30,"desc":"恢复 2 点奥义，满点时不消耗秘卷"},{"key":"复","id":"sage_restore","name":"仙人模式","cd":25,"icon":"assets/kurama/s1.png","desc":"九鸣专属 · 双技能减 6 秒，替身减 3 秒，命中驱散霸体"},{"id":"wind","key":"风杀阵","name":"风杀阵","cd":23,"desc":"向前移动并吸附敌人","icon":"assets/arena/wind.png","frames":["assets/arena/wind1.png","assets/arena/wind2.png","assets/arena/wind3.png"],"timeline":{"duration":0.8333333,"events":[{"t":0.083333336,"fn":"B动画事件","int":1},{"t":0.25,"fn":"B动画事件","int":2},{"t":0.41666666,"fn":"B动画事件","int":3},{"t":0.8333333,"fn":"对象池销毁","int":0}]}},{"id":"arrows","key":"豪火矢","name":"豪火矢","cd":20,"desc":"方向控制发射点 · 三枚独立火矢","icon":"assets/arena/arrows.png","frames":["assets/arena/arrows1.png","assets/arena/arrows2.png","assets/arena/arrows3.png","assets/arena/arrows4.png","assets/arena/arrows5.png","assets/arena/arrows6.png","assets/arena/arrows7.png","assets/arena/arrows8.png"],"timeline":{"duration":1.2666667,"events":[{"t":0.06666667,"fn":"B动画事件","int":0},{"t":0.53333336,"fn":"B动画事件","int":1},{"t":0.6666667,"fn":"B动画事件","int":2},{"t":1.2666667,"fn":"对象池销毁","int":0}]}}],"summons":[{"key":"熊猫","id":"panda","name":"熊猫","cd":35,"icon":"assets/ui/icon_summon_panda.webp","sfx":"assets/audio/summon_panda.mp3","desc":"CD 35s · 4s霸体+300击飞"},{"key":"贝壳","id":"clam","name":"蜃(贝壳)","cd":35,"icon":"assets/ui/icon_summon_clam.webp","sfx":"assets/audio/summon_clam.mp3","desc":"CD 35s · 移速+30%+多段击飞"},{"key":"大象","id":"baku","name":"梦貘(大象)","cd":35,"icon":"assets/ui/icon_summon_baku.webp","sfx":"assets/audio/wm_fire_sfx1.mp3","desc":"CD 35s · 移速+20%+全场吸附"},{"key":"忍犬","id":"hounds","name":"忍犬","icon":"assets/ui/icon_hounds.png","sfx":"assets/audio/hounds.ogg","cd":35,"desc":"六只忍犬依次向前冲锋，每只基础伤害 90"},{"key":"蛞蝓","id":"slug","name":"蛞蝓","cd":35,"icon":"assets/ui/icon_slug.png","sfx":"assets/audio/slug.ogg","desc":"两次治疗，分别恢复最大生命的 4% 和 6%。满血不消耗次数。"},{"id":"sages","key":"蛤蟆仙人","name":"蛤蟆仙人","cd":35,"desc":"音波攻击 · 自来也召唤时音波可驱散霸体","icon":"assets/arena/sages.png","frames":["assets/arena/sages1.png","assets/arena/sages2.png","assets/arena/sages3.png","assets/arena/sages4.png","assets/arena/sages5.png","assets/arena/sages6.png"],"timeline":{"duration":1.5,"events":[{"t":0.1,"fn":"B动画事件","int":0},{"t":0.9,"fn":"B动画事件","int":1},{"t":1.5,"fn":"对象池销毁","int":0}]}},{"id":"shark","key":"鲨鱼","name":"鲨鱼","cd":35,"desc":"撕咬 · 未命中折返 · 攻击提升15%","icon":"assets/arena/shark.png","frames":["assets/arena/shark1.png","assets/arena/shark2.png","assets/arena/shark3.png","assets/arena/shark4.png","assets/arena/shark5.png","assets/arena/shark6.png","assets/arena/shark7.png","assets/arena/shark8.png","assets/arena/shark9.png"],"timeline":{"duration":2,"events":[{"t":0.13333334,"fn":"B动画事件","int":0},{"t":0.33333334,"fn":"B动画事件","int":1},{"t":0.8,"fn":"B动画事件","int":2},{"t":1.3333334,"fn":"B动画事件","int":3},{"t":1.8666667,"fn":"B动画事件","int":4},{"t":2,"fn":"对象池销毁","int":0}]}}]},"moves10":{"white_mask":["虚化与神威","I 抓中后点 Q，至少 2 点才可进入神威空间。进空间后再试 O。入场时双技能剩余冷却各减 1 秒。","K 固定宇智波反弹，迎着对手出招按。抓空或黄条结束不能进空间。"],"edo_tobirama":["分身合击","I 起手迅速接 U，双技能都要可用。长按 U 观察分身连续追击。","看黄条复按 U 续段。分身退场或错开纵深时先重新贴近。"],"taka_sasuke":["穿身与追刀","U 起手稍停滑向 J，或 U 快接 I 打组合。","I 插刀，等收招后在黄条内再按 I 追击，二段可滑 J。刀留在原地，注意对手横移。"],"jf_naruto":["影分身","U 放分身，上下调整纵深。连点三次 U 打砸拳、上勾拳和飞踢。分身出拳前可按 J 换位。","I 短按打连击，持续按住或约三分之一秒再按住进入长按段。分身消失后无法换位。"],"minato":["飞雷神","3A 标记敌人，4A 飞雷神追击。5A 上下控插标方向，6A 横斩。短 U 投苦无，长 U 高跳插标，空中按 I 接丸。命中连段时按 J 取消，按 I 接盖帽。","敌人身上有标记时，长按 I 追踪盖帽。地面苦无保留约 10 秒，U 或 I 起手滑 J 换位续招，收招按 J 换位撤回。普通技能攒一格，满三格强化下一招。"],"pain":["吸抓与斥力","U 吸抓，3 秒内再按 U 举起下砸，再按 U 黑棒穿刺。长按 U 命中自动追击，U 滑 J 可直达穿刺。","短 I 击退，长按或滑 J 持续推开。普攻第四段抓住后接 J 或 I。O 分段控制。"],"madara":["火海与须佐","U 喷火，起手滑 J 召唤分身。3 秒内再按 U 扇出风卷，趁火海还在时接才能蔓延。火海中长按 I 可点燃木龙。","点按 I 骑龙，滞空时 J 下砸，O 花两点接组合技。长按 I 放龙俯冲。满四豆受击僵直或浮空时也可按 O 开须佐，抓取、倒地和奥义受击除外。持续按住 O 约 2.2 秒出终结，短按变身退场后可接技能或普攻。"],"kurama":["追击与换边","四段普攻抓住后按左右接 J。长 U 起跳，空中按 I。U 起手滑 J 直接出九尾头尾兽玉。","I 命中 0.8 秒内选 Q 狐头、I 爪击或 U 微型尾兽玉。长 O 前三炮左、下、右选区，第四炮覆盖全场。「复」减双技能 6 秒、替身 3 秒，命中驱散霸体。"],"lee":["瞬风与莲华","U 命中看黄条再按两次 U。Q → Q → Q 连踢。I 两层，地面接 J 出三段，空中接 J 出四段。","满 4 点，U → I → Q 或 Q → I → U，起手快速分开按。八门时变里莲华。O 可直接放。","造成或承受实伤累计 3000 开八门，8 秒瞬风免耗。瞬风每 7 秒回一层。回复不积能，抓空或被替身会断连。"],"jiraiya":["仙人与常态","仙人起手。I 沿途抓人，抓中自动喷水，空中后摇接 U 超大玉。长按 J 到五段切形，技能后摇可接五段。三、四段命中挂标记。","常态 U 移动蓄丸，J 出丸。有标记长 U 放超大玉回仙。常态 I 接 J 提前出针。留意蛤蟆位置。"]}};
  const battleData = {"hash":"f834c464aab0ef5c","size":1646973,"start":104,"end":1646971};

  /* ===== src/engine/constants.js ===== */
/* src/engine/constants.js */

/**
 * 《HTML火影1.0》Exact Original Engine Constants
 * Extracted directly from Assembly-CSharp (Character, Attack, 战斗通用事件, 镜头跟随脚本).
 */

const WORLD = Object.freeze({
  // 战斗通用事件__ctor
  MAP_X_MIN: -15.0,
  MAP_X_MAX: 15.0,
  MAP_Y_MIN: -5.0,
  MAP_Y_MAX: 1.0,

  // 镜头跟随脚本__ctor & level4/6 Camera
  CAMERA_ORTHO_SIZE: 8.0, // visible height = 16.0 Unity units
  CAMERA_LOOKAHEAD_X: 6.0, // 前视点数值
  CAMERA_OFFSET_Y: 3.0,    // 高度数值
  CAMERA_WIDTH_X: 10.0,    // widthX (clamps camX to [MAP_X_MIN + 10, MAP_X_MAX - 10] = [-5, 5])
  CAMERA_MIN_Y: 2.0,
  CAMERA_MAX_Y: 2.0,
  CAMERA_SMOOTH_SPEED: 6.0,

  // Spawn positions (from prefabs / 战斗通用事件)
  P1_SPAWN_X: -8.0,
  P2_SPAWN_X: 8.0,
  SPAWN_Y: -2.0,

  ROUND_SECONDS: 60,
  FIXED_DT: 1 / 60,
});

const CHAR_DEFAULTS = Object.freeze({
  // Character__ctor
  MAX_HP: 10000,
  MAX_ENERGY: 100.0,
  START_ULT_POINTS: 2,
  MAX_ULT_POINTS: 4,
  ULT_UNLOCK_POINTS: 4,
  SUB_COOLDOWN: 15.0,
  WAKE_INVULN_TIME: 1.8,
  BODY_HEIGHT_STAND: 4.5, // 角色体型[0]
  BODY_HEIGHT_AIR: 2.5,   // 角色体型[1]
  COLLIDER_W: 2.5,        // BoxCollider2D size.x
  COLLIDER_H: 1.2,        // BoxCollider2D size.y
  MOVE_SPEED: 12.0,       // Effective walk X speed = 12 * 11 / 12 = 11.0 u/s
  WALK_Y_RATIO: 0.55,     // Move() Y multiplier
  CRIT_RATE: 10.0,        // roll <= 10 on [0..99]
  CRIT_MULT: 1.5,
  BASE_GRAVITY: -29.0,    // -(29.0 + 浮空保护等级 * 1.0)
  BOUNCE_FACTOR: 0.4,     // 弹地速度 = 下落速度 * 0.4
  DASH_DRAG_MULT: 10.0,   // 冲刺速度.x -= 冲刺阻力 * dt * 10.0
  AIR_KB_DRAG_MULT: 0.8,  // 浮空击退阻力 * 0.8
  STAGE_GUARD_TIME: 0.1,  // 攻击转阶段保护计时
  CD_TICK_INTERVAL: 0.1,  // 技能冷却刷新计时
  HIT_FLASH_TIME: 0.3,    // Character_命中滤镜(0.3f)
  SUB_DETECT_RANGE_X: 10.0,
  SUB_DETECT_RANGE_Y: 3.2,
  SUB_BEHIND_OFFSET: 1.5,
  ULT_EXECUTE_HP: 2600,
});

// Deterministic PRNG (Mulberry32) so tests & replays are 100% reproducible
function createRng(seed = 20261215) {
  let a = seed >>> 0;
  return {
    state() { return a >>> 0; },
    next() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    rangeInt(min, maxExclusive) {
      return min + Math.floor(this.next() * (maxExclusive - min));
    },
    rangeFloat(min, max) {
      return min + this.next() * (max - min);
    },
    pick(arr) {
      if (!arr || arr.length === 0) return null;
      return arr[this.rangeInt(0, arr.length)];
    },
  };
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function moveTowards(cur, target, maxDelta) {
  const diff = target - cur;
  if (Math.abs(diff) <= maxDelta) return target;
  return cur + Math.sign(diff) * maxDelta;
}


  /* ===== src/engine/unity_vfx.js ===== */
/* src/engine/unity_vfx.js */

/**
 * 《HTML火影1.0》Native Unity Multi-Layer VFX & ParticleSystem Runtime for HTML5 Canvas
 *
 * Directly plays exported Unity Prefab hierarchies + AnimationClips (`data/unity_vfx_scenes.json`)
 * and Unity ParticleSystem emitters (`data/unity_particles.json`) with exact:
 * - Per-sprite Unity `m_PixelsToUnits` & `m_Pivot`
 * - Multi-layer `SpriteRenderer` `sortingOrder` & `Additive`/`Alpha` blend modes
 * - `PPtrCurve` sprite swaps, `PositionCurve`, `ScaleCurve`, `EulerCurve`, `Color.a`, `m_IsActive`, `m_Enabled`
 * - Real-time Unity `ParticleSystem` simulation (flipbook UV tiles, bursts, emission rate, gravity, fade)
 */

function evalStep(curve, t, fallback) {
  if (!curve || curve.length === 0) return fallback;
  let val = curve[0][1];
  for (let i = 0; i < curve.length; i++) {
    if (curve[i][0] <= t + 1e-4) val = curve[i][1];
    else break;
  }
  return val;
}

function evalScalar(curve, t, fallback) {
  if (!curve || curve.length === 0) return fallback;
  if (t <= curve[0][0]) return curve[0][1];
  const last = curve.length - 1;
  if (t >= curve[last][0]) return curve[last][1];
  for (let i = 0; i < last; i++) {
    const a = curve[i];
    const b = curve[i + 1];
    if (t >= a[0] && t <= b[0]) {
      const span = b[0] - a[0];
      const u = span > 1e-6 ? (t - a[0]) / span : 0;
      return a[1] + (b[1] - a[1]) * u;
    }
  }
  return curve[last][1];
}

function evalVec2(curve, t, fallback) {
  if (!curve || curve.length === 0) return fallback;
  if (t <= curve[0][0]) return [curve[0][1], curve[0][2]];
  const last = curve.length - 1;
  if (t >= curve[last][0]) return [curve[last][1], curve[last][2]];
  for (let i = 0; i < last; i++) {
    const a = curve[i];
    const b = curve[i + 1];
    if (t >= a[0] && t <= b[0]) {
      const span = b[0] - a[0];
      const u = span > 1e-6 ? (t - a[0]) / span : 0;
      return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
    }
  }
  return [curve[last][1], curve[last][2]];
}

/**
 * Draw an exported Unity multi-layer AnimationClip scene directly onto HTML5 Canvas 2D.
 * Returns true if at least one layer was drawn (or scene exists).
 */
function drawUnityScene(ctx, assets, scene, t, worldX, worldY, facing, cam, worldToScreen, ppuScreen, opts = {}) {
  if (!scene || !scene.layers || scene.layers.length === 0) return false;
  const atlas = assets.getAtlas(scene.atlas);
  if (!atlas || !atlas.image || !atlas.data?.frames) return false;

  const dur = scene.duration > 0 ? scene.duration : 1.0;
  const evalT = opts.loop ? (t % dur + dur) % dur : Math.min(dur, Math.max(0, t));
  const globalScaleX = opts.scaleX ?? 1.0;
  const globalScaleY = opts.scaleY ?? 1.0;
  const globalAlpha = opts.alpha ?? 1.0;
  const orderFilter = opts.orderFilter || 'all'; // 'all' | 'behind' | 'front'

  // Respect Unity SortingLayers: backdrop layers (`背景` / `底` / `滤镜层`) draw before foreground VFX (`水球`/`大海浪`/`大爆炸`/`起爆符特写`)!
  let orderedLayers = scene.layers;
  if (!scene._sortedByUnityLayer) {
    const layerBucket = (p) => {
      if (!p) return 0;
      if (p === '背景' || p.startsWith('背景海浪')) return -20;
      if (p.includes('背景') || p.includes('神威空间/')) return -10;
      if (p.includes('滤镜')) return 20;
      return 0;
    };
    orderedLayers = [...scene.layers].sort((a, b) => {
      const ba = layerBucket(a.path);
      const bb = layerBucket(b.path);
      if (ba !== bb) return ba - bb;
      return (a.order || 0) - (b.order || 0);
    });
    scene.layers = orderedLayers;
    scene._sortedByUnityLayer = true;
  }

  for (let i = 0; i < orderedLayers.length; i++) {
    const L = orderedLayers[i];
    const dynOrder = L.orderC ? evalStep(L.orderC, evalT, L.order) : L.order;
    if (orderFilter === 'behind' && dynOrder >= 0) continue;
    if (orderFilter === 'front' && dynOrder < 0) continue;

    // 1. Visibility check (m_IsActive & m_Enabled)
    const active = L.activeC ? evalStep(L.activeC, evalT, L.baseActive ? 1 : 0) > 0.5 : L.baseActive;
    if (!active) continue;
    const enabled = L.enabledC ? evalStep(L.enabledC, evalT, L.baseEnabled ? 1 : 0) > 0.5 : L.baseEnabled;
    if (!enabled) continue;

    // 2. Sprite lookup
    const sprGuid = L.sprites ? evalStep(L.sprites, evalT, L.sprite) : L.sprite;
    if (!sprGuid) continue;
    const rect = atlas.data.frames[sprGuid];
    if (!rect) continue;
    const image = rect.path ? assets.getImage(rect.path) : atlas.image;
    if (!image) continue;

    // 3. Opacity
    const baseA = L.color ? L.color[3] : 1.0;
    const a = (L.alphaC ? evalScalar(L.alphaC, evalT, baseA) : baseA) * globalAlpha;
    if (a <= 0.015) continue;

    // 4. Local transform curves
    const pos = L.posC ? evalVec2(L.posC, evalT, L.pos) : L.pos;
    const sc = L.scaleC ? evalVec2(L.scaleC, evalT, L.scale) : L.scale;
    const rotZ = L.rotC ? evalScalar(L.rotC, evalT, L.rotZ) : L.rotZ;
    const flipX = L.flipXC ? evalStep(L.flipXC, evalT, L.flipX ? 1 : 0) > 0.5 : L.flipX;
    const flipY = L.flipYC ? evalStep(L.flipYC, evalT, L.flipY ? 1 : 0) > 0.5 : L.flipY;
    const isAdditive = L.blendC ? evalStep(L.blendC, evalT, L.blend === 'additive' ? 1 : 0) > 0.5 : L.blend === 'additive';

    if (Math.abs(sc[0]) < 1e-3 || Math.abs(sc[1]) < 1e-3) continue;

    // Exact Unity world coordinates (Y-up!) -> Canvas screen coordinates (Y-down!)
    const wx = worldX + pos[0] * facing * globalScaleX;
    const wy = worldY + pos[1] * globalScaleY;
    const screen = worldToScreen(wx, wy, cam);

    const pxScale = ppuScreen / (rect.ppu || 100.0);
    const dw = rect.w * pxScale;
    const dh = rect.h * pxScale;
    const ax = (rect.ax ?? rect.w * 0.5) * pxScale;
    const ay = (rect.ay ?? rect.h * 0.5) * pxScale;

    if (opts.coverBackdrop && L.path==='背景') {
      const {width,height}=ctx.canvas, scale=Math.max(width/rect.w,height/rect.h);
      ctx.save();
      ctx.globalAlpha=clamp(a,0,1);
      ctx.translate(width/2,height/2);
      ctx.scale(facing*scale,scale);
      ctx.drawImage(image,rect.x,rect.y,rect.w,rect.h,-rect.w/2,-rect.h/2,rect.w,rect.h);
      ctx.restore();
      continue;
    }
    ctx.save();
    ctx.translate(screen.sx, screen.sy);
    if (facing < 0) ctx.scale(-1, 1);
    if (rotZ) ctx.rotate((-rotZ * Math.PI) / 180);
    ctx.scale(
      sc[0] * globalScaleX * (flipX ? -1 : 1),
      sc[1] * globalScaleY * (flipY ? -1 : 1),
    );
    ctx.globalAlpha = Math.min(1, Math.max(0, a));
    if (isAdditive) {
      ctx.globalCompositeOperation = 'lighter';
    }
    if (rect.path && (L.blendC || L.blend === 'screen')) {
      ctx.globalCompositeOperation = (L.blendC ? isAdditive : true) ? 'screen' : 'source-over';
    }
    ctx.drawImage(image, rect.x, rect.y, rect.w, rect.h, -ax, -ay, dw, dh);
    ctx.restore();
  }
  return true;
}

/**
 * Real-time Unity ParticleSystem Runner for HTML5 Canvas 2D.
 * Drives genuine Unity ParticleSystem emitters exported from Prefabs (fire waves, wind vortices, sparks, water droplets).
 */
class UnityParticleSystemRunner {
  constructor() {
    this.particles = [];
    this.tintedSheets = new Map();
    this.maxParticles = (typeof window !== 'undefined' && window.innerWidth <= 900) ? 160 : 280;
    this.emitterStates = new Map(); // instanceId -> { accum, firedBursts: Set }
  }

  clear() {
    this.particles.length = 0;
    this.emitterStates.clear();
  }

  /**
   * Step an active emitter group bound to an entity (character, EffectEntity, or PureVfx).
   */
  emitForClip(instanceKey, emitters, animTime, dt, worldX, worldY, facing, rng) {
    if (!emitters || emitters.length === 0 || dt <= 0) return;

    for (let idx = 0; idx < emitters.length; idx++) {
      const em = emitters[idx];
      // Check active curve
      if (em.active && evalStep(em.active, animTime, 0) <= 0.5) continue;

      const stateKey = `${instanceKey}#${idx}`;
      let st = this.emitterStates.get(stateKey);
      if (!st) {
        st = { accum: 0, lastT: -1, firedBursts: new Set() };
        this.emitterStates.set(stateKey, st);
      }

      let spawnCount = 0;
      // Continuous rateOverTime (scaled slightly for crisp 60fps Canvas readability)
      if (em.rate > 0) {
        st.accum += Math.min(em.rate, 38) * dt;
        const n = Math.floor(st.accum);
        st.accum -= n;
        spawnCount += n;
      }

      // Discrete bursts
      if (em.bursts && em.bursts.length > 0) {
        for (let b = 0; b < em.bursts.length; b++) {
          const [bt, bc] = em.bursts[b];
          if (!st.firedBursts.has(b) && animTime >= bt) {
            st.firedBursts.add(b);
            spawnCount += Math.min(bc, 12);
          }
        }
      }

      if (spawnCount <= 0) continue;

      const ex = worldX + (em.pos?.[0] || 0) * facing;
      const ey = worldY + (em.pos?.[1] || 0);
      const rad = Math.min(em.radius || 0.6, 3.2);
      const baseScale = Math.max(0.25, Math.min(3.5, ((Math.abs(em.scale?.[0] || 1) + Math.abs(em.scale?.[1] || 1)) * 0.5)));

      for (let k = 0; k < spawnCount; k++) {
        if (this.particles.length >= this.maxParticles) break;
        const ang = (rng ? rng.next() : Math.random()) * Math.PI * 2;
        const r = Math.sqrt(rng ? rng.next() : Math.random()) * rad;
        const spd = Math.min(em.speed || 2.0, 14.0) * (0.55 + (rng ? rng.next() : Math.random()) * 0.7);
        const life = Math.max(0.18, Math.min(1.6, (em.life || 0.55) * (0.75 + (rng ? rng.next() : Math.random()) * 0.45)));
        const size = Math.max(0.45, Math.min(5.2, (em.size || 1.2) * baseScale * (0.75 + (rng ? rng.next() : Math.random()) * 0.5)));

        this.particles.push({
          x: ex + Math.cos(ang) * r,
          y: ey + Math.sin(ang) * r * 0.6,
          vx: Math.cos(ang) * spd * facing,
          vy: Math.sin(ang) * spd * 0.75 + Math.abs(spd) * 0.25,
          grav: (em.gravity || 0) * 14.0,
          age: 0,
          life,
          size,
          rot: (rng ? rng.next() : Math.random()) * Math.PI * 2,
          vrot: ((rng ? rng.next() : Math.random()) - 0.5) * 5.0,
          tex: em.tex || null,
          spriteTint: em.spriteTint,
          blend: em.blend || 'normal',
          color: em.color || [1, 0.7, 0.3, 1],
          tilesX: em.tilesX || 1,
          tilesY: em.tilesY || 1,
          order: em.order || 5,
        });
      }
    }
  }

  pruneStale(activeKeys) {
    for (const k of this.emitterStates.keys()) {
      const base = k.split('#')[0];
      if (!activeKeys.has(base)) this.emitterStates.delete(k);
    }
  }

  update(dt) {
    if (dt <= 0) return;
    let write = 0;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.life) continue;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy -= p.grav * dt;
      p.vx *= Math.max(0, 1 - 1.5 * dt);
      p.rot += p.vrot * dt;
      this.particles[write++] = p;
    }
    this.particles.length = write;
  }

  render(ctx, assets, cam, worldToScreen, ppuScreen) {
    if (this.particles.length === 0) return;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const u = p.age / p.life;
      const fade = u < 0.15 ? u / 0.15 : u > 0.6 ? (1 - u) / 0.4 : 1.0;
      const alpha = Math.max(0, Math.min(1, fade * (p.color[3] ?? 1) * 0.82));
      if (alpha <= 0.02) continue;

      const screen = worldToScreen(p.x, p.y, cam);
      const szPx = p.size * ppuScreen * (0.75 + u * 0.45);
      let img = p.tex ? assets.getImage(p.tex) : null;
      if (img && p.spriteTint) {
        const key=p.tex+p.spriteTint;
        if (!this.tintedSheets.has(key)) {
          const sheet=document.createElement('canvas'), ink=sheet.getContext('2d');
          sheet.width=img.width;sheet.height=img.height;
          ink.drawImage(img,0,0);
          ink.globalCompositeOperation='source-in';
          ink.fillStyle=p.spriteTint;
          ink.fillRect(0,0,sheet.width,sheet.height);
          this.tintedSheets.set(key,sheet);
        }
        img=this.tintedSheets.get(key);
      }

      ctx.save();
      ctx.translate(screen.sx, screen.sy);
      ctx.rotate(p.rot);
      ctx.globalAlpha = alpha;
      if (p.blend === 'additive') ctx.globalCompositeOperation = 'lighter';

      if (img) {
        let tx = p.tilesX || 1;
        let ty = p.tilesY || 1;
        // Auto-slice un-configured vertical/horizontal flipbook strips so strips never draw squished!
        if (tx === 1 && ty === 1 && img.width > 0 && img.height > 0) {
          if (img.height / img.width >= 3.0) {
            ty = Math.max(2, Math.round(img.height / img.width));
          } else if (img.width / img.height >= 3.0) {
            tx = Math.max(2, Math.round(img.width / img.height));
          }
        }
        if (tx > 1 || ty > 1) {
          const total = tx * ty;
          const fi = Math.min(total - 1, Math.floor(u * total));
          const cx = fi % tx;
          const cy = Math.floor(fi / tx);
          const cw = img.width / tx;
          const ch = img.height / ty;
          ctx.drawImage(img, cx * cw, cy * ch, cw, ch, -szPx * 0.5, -szPx * 0.5, szPx, szPx);
        } else {
          ctx.drawImage(img, -szPx * 0.5, -szPx * 0.5, szPx, szPx);
        }
      } else {
        const r = Math.round((p.color[0] ?? 1) * 255);
        const g = Math.round((p.color[1] ?? 0.6) * 255);
        const b = Math.round((p.color[2] ?? 0.2) * 255);
        const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, szPx * 0.5);
        grad.addColorStop(0, `rgba(${r},${g},${b},0.9)`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, szPx * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}


  /* ===== src/engine/attack.js ===== */
/* src/engine/attack.js */

/**
 * 《HTML火影1.0》Exact Attack Hitbox (`攻击框` + `抓取框`) & EffectEntity (`攻击特效脚本`)
 * Core battle logic module
 */

function resolveExtraDamageBonus(owner, orbType) {
  if (!owner) return 0;
  switch (orbType) {
    case '普攻': return owner.atkBonus + owner.dmgBonus;
    case '一技能': return owner.s1Bonus + owner.dmgBonus;
    case '二技能': return owner.s2Bonus + owner.dmgBonus;
    case '组合技': return owner.s2Bonus + owner.s1Bonus + owner.dmgBonus;
    case '奥义': return owner.ultBonus + owner.dmgBonus;
    case '秘卷': return owner.scrollBonus + owner.dmgBonus;
    case '通灵': return owner.summonBonus + owner.dmgBonus;
    default: return owner.dmgBonus;
  }
}

class HitboxEntity {
  constructor(spec) {
    this.kind = spec.kind || 'attack'; // 'attack' (攻击框) | 'grab' (抓取框)
    this.owner = spec.owner;           // CharacterEntity
    this.ownerVfx = spec.ownerVfx || null; // EffectEntity | null
    this.team = spec.team || spec.owner.team;

    this.x = spec.x;
    this.y = spec.y;
    this.w = spec.w;
    this.h = spec.h;
    this.followType = spec.followType || '不跟随'; // '跟随底座' | '不跟随' | '不跟随底座'
    this.offsetX = this.ownerVfx ? this.x - this.ownerVfx.x : this.x - this.owner.baseX;
    this.offsetY = this.ownerVfx ? this.y - this.ownerVfx.y : this.y - this.owner.baseY;
    this.isFollowOwnerBox = this.followType === '跟随底座' && !this.ownerVfx; // 是否随身框

    this.airMin = spec.airRange ? spec.airRange[0] : 0;
    this.airMax = spec.airRange ? spec.airRange[1] : 6.0;
    this.duration = spec.duration ?? 0.15;
    this.elapsed = 0;

    this.oncePerTarget = !!spec.oncePerTarget;
    this.hitTargets = new Set(); // mirrors allEnemys.Remove(enemy) per hit

    this.dmg = spec.dmg ?? 100;
    this.power = spec.power ?? 0; // 攻击强度
    this.orbType = spec.orbType || '普攻';
    this.extraBonus = resolveExtraDamageBonus(this.owner, this.orbType)+(this.owner.sharkBoost>0?.15:0);
    this.label = spec.label || '';

    // 4-state reaction table
    this.vsAir = spec.vsAir || { eff: '击飞', param: 5, anim: '空中受击1' };
    this.vsStand = spec.vsStand || { eff: '僵直', param: 0.5, anim: '地面受击1' };
    this.vsGround = spec.vsGround || { eff: '暂无', param: 0, anim: '受击动作' };
    this.vsGrab = spec.vsGrab || { eff: '暂无', param: 0, anim: '受击动作' };

    // Grab-specific fields
    this.canGrabGround = Boolean(spec.canGrabGround);
    this.grabTag = spec.grabTag || '暂无';
    this.grabEff = spec.grabEff || '暂无'; // '原地抓取' | '固定抓取' | '跟随抓取'
    this.grabHeight = spec.grabHeight ?? 0;
    this.grabAnim = spec.grabAnim || '抓取受击1';
    this.grabTime = spec.grabTime ?? 1.5;
    this.breakGrabTag = spec.breakGrabTag || '';
    this.grabOffsetX = spec.grabOffsetX ?? 0;

    // Knockback & Adsorb
    const baseDir = this.ownerVfx ? this.ownerVfx.facing : this.owner.facing;
    this.kbEff = spec.kbEff || '暂无';
    this.kbPower = spec.kbPower ?? this.power;
    this.kbDir = (spec.kbDir ?? 1) * baseDir;
    this.kbSpd = spec.kbSpd ?? 0;
    this.kbDrag = spec.kbDrag ?? 10;

    this.pullEff = spec.pullEff || '暂无';
    this.pullX = spec.pullX ?? 0;
    this.pullTime = spec.pullTime ?? 0;
    this.pullSpd = spec.pullSpd ?? 0;

    // Feedback
    this.hitstop = spec.hitstop ?? 0;
    this.selfHitstop = spec.selfHitstop ?? 0;
    // Weight affects presentation only. Reuse the authored stop and shake cues.
    this.impactWeight = spec.impactWeight ?? (this.hitstop >= 0.15 || this.dmg >= 300 || spec.shakeType === '定格'
      ? 2 : (this.hitstop >= 0.08 || spec.shakeParam >= 2 || this.dmg >= 160 ? 1 : 0));
    this.shakeType = spec.shakeType || '暂无';
    this.shakeParam = spec.shakeParam ?? 0;
    this.hitSfx = spec.hitSfx || null;
    this.hitVfxType = spec.hitVfxType || '暂无';
    this.hitVfxParam = spec.hitVfxParam ?? 1;
    this.hitFilter = spec.hitFilter || '暂无';
    this.hitCallback = spec.hitCallback || '暂无';
    this.grabCallback = spec.grabCallback || '暂无';

    this.alive = true;
  }

  update(dt, world) {
    if (!this.alive) return;

    // Attacker-hit cancel (是否随身框)
    if (this.isFollowOwnerBox && this.owner && (this.owner.isDead || this.owner.hitState !== '无')) {
      this.alive = false;
      return;
    }

    // Update position if following owner or effect
    if (this.followType === '跟随底座') {
      if (this.ownerVfx) {
        if (!this.ownerVfx.alive) {
          this.alive = false;
          return;
        }
        this.x = this.ownerVfx.x + this.offsetX;
        this.y = this.ownerVfx.y + this.offsetY;
      } else if (this.owner) {
        this.x = this.owner.baseX + this.offsetX;
        this.y = this.owner.baseY + this.offsetY;
      }
    }

    this.elapsed += dt;
    // Sample on every fixed physics tick. A short overlap between two
    // 40ms polls used to vanish. hitTargets gates continuous contact.
    this._checkOverlaps(world);
    if (this.elapsed + 1e-8 >= this.duration) {
      this.alive = false;
    }
  }

  _checkOverlaps(world) {
    for (const enemy of world.characters) {
      if (enemy.team === this.team) continue;
      if (world.isFighting === false) {
        this._traceContact(enemy, world, 'rejected', 0, 'stopped');
        return;
      }
      if (enemy.isDead || enemy.hitState === '死亡' || enemy.hp <= 0 || enemy.isInvuln) {
        this._traceContact(enemy, world, 'rejected', 0, enemy.isInvuln ? 'invulnerable' : 'dead');
        continue;
      }

      // 2.5D ground-plane AABB overlap
      const overlapXY =
        Math.abs(this.x - enemy.baseX) <= (this.w + enemy.colliderW) * 0.5 &&
        Math.abs(this.y - enemy.baseY) <= (this.h + enemy.colliderH) * 0.5;

      if (!overlapXY) {
        // Mirror OnTriggerExit2D: leaving collider allows re-entry hit
        this._traceContact(enemy, world, 'rejected', 0, 'depth-or-range');
        if (!this.oncePerTarget) this.hitTargets.delete(enemy);
        continue;
      }
      if (this.hitTargets.has(enemy)) {
        this._traceContact(enemy, world, 'rejected', 0, 'already-hit');
        continue;
      }

      // Inclusive interval intersection also covers narrow attacks wholly
      // inside the body. Floor depth and airborne height are independent.
      const low = enemy.hitState === '浮空' || enemy.hitState === '躺地';
      const bottom = enemy.airHeight;
      const top = bottom + enemy.bodyHeights[low ? 1 : 0];
      if (this.airMax < bottom || this.airMin > top) {
        this._traceContact(enemy, world, 'rejected', 0, 'height');
        continue;
      }

      if(world.contacts){
        if(this.kind==='grab'&&(this.grabEff==='暂无'||!this.grabEff||(enemy.hitState==='躺地'&&!this.canGrabGround)))continue;
        world.contacts.push({box:this,target:enemy,life:enemy.lifeEpoch});
        continue;
      }
      if (this.kind === 'grab') {
        this._resolveGrabBox(enemy, world);
      } else {
        this._resolveAttackBox(enemy, world);
      }
    }
  }

  _resolveAttackBox(enemy, world) {
    const hs = enemy.hitState;
    if (((hs === '无' || hs === '僵直') && enemy.airHeight > 0.1) || hs === '浮空') {
      this._applyGeneralEffect(enemy, this.vsAir.eff, this.vsAir.param, this.vsAir.anim, this.power, world);
    } else if (hs === '无' || hs === '僵直') {
      this._applyGeneralEffect(enemy, this.vsStand.eff, this.vsStand.param, this.vsStand.anim, this.power, world);
    } else if (hs === '躺地') {
      this._applyGeneralEffect(enemy, this.vsGround.eff, this.vsGround.param, this.vsGround.anim, this.power, world);
    } else if (hs === '抓取') {
      if (this.breakGrabTag && enemy.grabTag === this.breakGrabTag) {
        // Hardcoded power=2 on matching 破抓标志!
        this._applyGeneralEffect(enemy, this.vsGrab.eff, this.vsGrab.param, this.vsGrab.anim, 2, world);
      } else {
        this._applyDamageOnly(enemy, world);
      }
    }
  }

  _resolveGrabBox(enemy, world) {
    const hs = enemy.hitState;
    if (hs === '无' || hs === '浮空' || hs === '僵直') {
      this._applyGrabEffect(enemy, this.grabEff, this.grabHeight, this.grabAnim, world);
    } else if (hs === '躺地' && this.canGrabGround) {
      this._applyGrabEffect(enemy, this.grabEff, this.grabHeight, this.grabAnim, world);
    } else if (hs === '抓取') {
      if (this.breakGrabTag && enemy.grabTag === this.breakGrabTag) {
        this._applyGrabEffect(enemy, this.grabEff, this.grabHeight, this.grabAnim, world);
      } else {
        this._applyDamageOnly(enemy, world);
      }
    }
  }

  _awardUltOrb() {
    const o = this.owner;
    if (!o) return;
    if (this.orbType === '一技能') {
      if (!o.s1Hit) {
        o.s1Hit = true;
        if (o.ultPoints < o.maxUltPoints) o.ultPoints += 1;
      }
    } else if (this.orbType === '二技能') {
      if (!o.s2Hit) {
        o.s2Hit = true;
        if (o.ultPoints < o.maxUltPoints) o.ultPoints += 1;
      }
    } else if (this.orbType === '组合技') {
      if (!o.s1Hit) {
        o.s1Hit = true;
        if (o.ultPoints < o.maxUltPoints) o.ultPoints += 1;
      } else if (!o.s2Hit) {
        o.s2Hit = true;
        if (o.ultPoints < o.maxUltPoints) o.ultPoints += 1;
      }
    }
  }

  _runPreHit(enemy, world, applySelfHitstop = true) {
    const result = enemy.resolveDamage(
      this.dmg,
      this.owner.critRate,
      this.owner.critMult,
      this.extraBonus,
      this.orbType === '奥义',
      this.owner,
      world,
    );
    this._traceContact(enemy, world, result.kind, result.hpDelta);
    if (!result.accepted) return false;
    world.reviewHit?.(this,result);
    if (result.credit) this._awardUltOrb();
    if (applySelfHitstop && this.selfHitstop > 0) {
      this.owner.applySelfHitstop(this.selfHitstop);
    }
    world.onHitCombo(this.owner, enemy);
    if (result.hpDelta<0 && this.shakeType && this.shakeType !== '暂无') {
      world.triggerScreenShake(this.shakeType, this.shakeParam);
    }
    if (this.hitFilter && this.hitFilter !== '暂无') {
      enemy.applyHitFlash(this.hitFilter);
    }
    if (this.hitSfx) {
      world.playSfx(this.hitSfx);
    } else if(result.hpDelta<0) {
      world.playHitSfxByVfx(this.hitVfxType, this.power, this.hitVfxParam, this.impactWeight);
    }
    // The last hit still earns its normal credit and impact feedback. A KO
    // must never dispatch combat callbacks or replace the death animation.
    if (!result.allowReaction) {
      this._spawnHitVfx(enemy, world);
      this.hitTargets.add(enemy);
      return false;
    }
    if (!this.owner.isDead && this.hitCallback && this.hitCallback !== '暂无') {
      if (this.hitCallback === '清除霸体') {
        enemy.endSuperArmor();
        world.showSubtitle('霸体已驱散！', 1.2);
      } else if (this.ownerVfx?.onHitCallback) {
        this.ownerVfx.onHitCallback(this.hitCallback, this.owner, enemy, world);
      } else if (this.owner?.kit?.onHitCallback) {
        this.owner.kit.onHitCallback(this.owner, this.hitCallback, enemy, world);
      }
    }
    return true;
  }

  _traceContact(enemy, world, kind, hpDelta = 0, reason = null) {
    world.traceHit?.({
      step:world.stepIndex, serial:this.serial,sourceId:this.sourceId,sourcePlay:this.sourcePlay,sourceEvent:this.sourceEvent,source:this.ownerVfx?.animName,life:enemy.lifeEpoch,ownerLife:this.owner.lifeEpoch, owner:this.owner.slot, target:enemy.slot, label:this.label,
      box:this.kind, kind, reason, hpDelta, hpBefore:enemy.hp-hpDelta, hp:enemy.hp, state:enemy.hitState,
      anim:this.owner.currentAnim, time:this.owner.animTime, facing:this.owner.facing,
      area:[this.x,this.y,this.w,this.h,this.airMin,this.airMax],
      targetPos:[enemy.baseX,enemy.baseY,enemy.airHeight],
    });
  }

  _spawnHitVfx(enemy, world) {
    if (!this.hitVfxType || this.hitVfxType === '暂无') return;
    const isLow = enemy.hitState === '浮空' || enemy.hitState === '躺地';
    const baseY = enemy.bodyY + (isLow ? 0.5 : 2.5);
    world.spawnHitSpark(this.hitVfxType, this.hitVfxParam, enemy.baseX, baseY, this.kbDir, this.impactWeight);
  }

  _applyGeneralEffect(enemy, eff, param, anim, power, world) {
    if (!eff || eff === '暂无') return;
    if (eff === '纯吸附') {
      this._traceContact(enemy, world, 'pull');
      enemy.applyAdsorb(this.kbPower, this.pullEff, this.x + this.pullX, this.y, this.pullTime, this.pullSpd);
      this.hitTargets.add(enemy);
      return;
    }
    if (eff === '检测') {
      this._traceContact(enemy, world, 'detect');
      if (this.hitCallback && this.hitCallback !== '暂无') {
        if (this.ownerVfx?.onHitCallback) this.ownerVfx.onHitCallback(this.hitCallback, this.owner, enemy, world);
        else if (this.owner?.kit?.onHitCallback) this.owner.kit.onHitCallback(this.owner, this.hitCallback, enemy, world);
      }
      this.hitTargets.add(enemy);
      return;
    }

    if (!this._runPreHit(enemy, world, true)) return;

    if (eff === '纯伤害') {
      this.hitTargets.add(enemy);
      return;
    }

    if (eff === '击飞') {
      if (this.hitstop > 0) enemy.applyHitstop(this.hitstop);
      enemy.launch(power, param, anim);
    } else if (eff === '击落') {
      if (this.hitstop > 0) enemy.applyHitstop(this.hitstop);
      enemy.slamDown(power, param, anim);
    } else if (eff === '僵直') {
      if (this.hitstop > 0) enemy.applyHitstop(this.hitstop);
      enemy.applyHitstun(power, Math.max(0.05, param - this.hitstop), anim);
    } else if (eff === '触地') {
      if (enemy.hitState === '躺地') {
        if (this.hitstop > 0) enemy.applyHitstop(this.hitstop);
        if (enemy.canStandUp) enemy.applyHitstun(power, Math.max(0.05, param - this.hitstop), anim);
      }
    } else if (eff === '浮空') {
      if (this.hitstop > 0) enemy.applyHitstop(this.hitstop);
      enemy.floatTo(power, param, anim);
    }

    // Common post-step
    enemy.applyAdsorb(this.kbPower, this.pullEff, this.x + this.pullX, this.y, this.pullTime, this.pullSpd);
    enemy.applyKnockback(this.kbEff, this.kbPower, this.kbDir, this.kbSpd, this.kbDrag);
    this._spawnHitVfx(enemy, world);
    enemy.onHitBlockedAndCallback(world);
    this.hitTargets.add(enemy);
  }

  _applyGrabEffect(enemy, eff, height, anim, world) {
    if (!eff || eff === '暂无') return;
    if (!this._runPreHit(enemy, world, false)) return;

    if (this.grabCallback && this.grabCallback !== '暂无' && enemy.armorLevel <= 2) {
      if (this.ownerVfx?.onGrabCallback) {
        this.ownerVfx.onGrabCallback(this.grabCallback, this.owner, enemy, world);
      } else if (this.owner?.kit?.onGrabCallback) {
        this.owner.kit.onGrabCallback(this.owner, this.grabCallback, enemy, world);
      }
    }

    if (eff === '原地抓取') {
      enemy.grabFixed(height, anim, this.grabTime, this.grabTag, this.kbDir);
      enemy.applyKnockback(this.kbEff, this.kbPower, this.kbDir, this.kbSpd, this.kbDrag);
    } else if (eff === '固定抓取') {
      if (this.kbEff !== '水平击退') {
        enemy.applyKnockback('停止', this.kbPower, this.kbDir, this.kbSpd, this.kbDrag);
      } else {
        enemy.applyKnockback('水平击退', this.kbPower, this.kbDir, this.kbSpd, this.kbDrag);
      }
      if (enemy.armorLevel <= 2) {
        enemy.baseX = clamp(this.x + this.grabOffsetX, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
        enemy.baseY = clamp(this.y, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
        enemy.grabFixed(height, anim, this.grabTime, this.grabTag, this.kbDir);
      }
    } else if (eff === '跟随抓取') {
      if (enemy.armorLevel <= 2) {
        enemy.grabFollow(
          this.owner,
          this.ownerVfx,
          anim,
          this.grabTime,
          this.grabTag,
          this.kbDir,
          this.grabOffsetX,
          height,
        );
      }
    }

    this._spawnHitVfx(enemy, world);
    enemy.onHitBlockedAndCallback(world);
    this.hitTargets.add(enemy);
  }

  _applyDamageOnly(enemy, world) {
    if (!this._runPreHit(enemy, world, false)) return;
    this._spawnHitVfx(enemy, world);
    this.hitTargets.add(enemy);
  }
}

/**
 * Attack VFX Entity (port of `攻击特效脚本`: projectiles, clones, summons, scroll effects)
 */
class EffectEntity {
  constructor(opts) {
    this.id = opts.id || `fx_${Math.random().toString(36).slice(2, 8)}`;
    this.owner = opts.owner;
    this.team = opts.team || opts.owner.team;
    this.x = opts.x;
    this.y = opts.y;
    this.zOffset = opts.zOffset || 0;
    this.facing = opts.facing ?? opts.owner.facing;
    this.scaleX = opts.scaleX ?? 1.0;
    this.scaleY = opts.scaleY ?? 1.0;

    this.animName = opts.animName; // logical Unity clip name
    this.atlasId = opts.atlasId || 'extra'; // 'extra' | 'shared' | 'white_mask' | 'edo_tobirama' | 'taka_sasuke' | 'procedural'
    this.spriteAnimKey = opts.spriteAnimKey || null;
    this.unitySceneKey = opts.unitySceneKey || null; // exact Unity multi-layer scene key in unity_vfx_scenes.json!
    this.proceduralType = opts.proceduralType || null; // fallback if no Unity scene

    this.timeline = opts.timeline || null; // { duration, events: [{t, fn, int, str}] }
    this.duration = opts.duration ?? (this.timeline ? this.timeline.duration : 1.0);
    this.playId = 0;
    this.animTime = 0;
    this.firedEventIdx = 0;

    // Movement state (攻击特效脚本)
    this.clampBounds = Boolean(opts.clampBounds);
    this.clampMargin = 0.0;
    this.isProjectile = false;
    this.stopMove = true;
    this.moveDist = 0;
    this.moveSpeed = 0;
    this.startX = this.x;

    // Callbacks (bound per kit/scroll/summon)
    this.onEvent = opts.onEvent || null;
    this.onUpdate = opts.onUpdate || null;
    this.onHitCallback = opts.onHitCallback || null;
    this.onGrabCallback = opts.onGrabCallback || null;

    this.state = opts.state || {};
    this.alive = true;
  }

  moveHorizontal(dist, speed) {
    this.moveDist = dist;
    this.moveSpeed = speed;
    this.startX = this.x;
    this.stopMove = false;
  }

  stopMoving() {
    this.stopMove = true;
  }

  teleportX(dist) {
    this.x += this.facing * dist;
  }

  clampOnce(margin = 0) {
    if (
      (this.x <= WORLD.MAP_X_MIN - margin && this.facing === -1) ||
      (this.x >= WORLD.MAP_X_MAX + margin && this.facing === 1)
    ) {
      this.stopMove = true;
    }
    this.x = clamp(this.x, WORLD.MAP_X_MIN - margin, WORLD.MAP_X_MAX + margin);
    this.y = clamp(this.y, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
  }

  seekEvent(fn, code) {
    const events = this.timeline?.events || [];
    const i = events.findIndex(e => e.fn === fn && e.int === code);
    if (i < 0) return false;
    ++this.playId;
    this.animTime = events[i].t;
    this.firedEventIdx = i;
    return true;
  }

  switchStage(newAnimName, startFrame = 0, newTimeline = null, newSpriteKey = null, newUnitySceneKey = null) {
    ++this.playId;
    this.animName = newAnimName;
    if (newTimeline) {
      this.timeline = newTimeline;
      this.duration = newTimeline.duration || this.duration;
    }
    if (newSpriteKey !== null) this.spriteAnimKey = newSpriteKey;
    if (newUnitySceneKey !== null) this.unitySceneKey = newUnitySceneKey;
    const fps = this.timeline?.sampleRate || 30;
    const t0 = startFrame > 0 ? Math.min(this.duration * 0.95, startFrame / fps) : 0;
    this.animTime = t0;
    this.firedEventIdx = 0;
    if (this.timeline?.events && t0 > 0) {
      while (this.firedEventIdx < this.timeline.events.length && this.timeline.events[this.firedEventIdx].t < t0) {
        this.firedEventIdx += 1;
      }
    }
  }

  update(dt, world) {
    if (!this.alive) return;

    // 1. Continuous boundary clamp
    if (this.clampBounds) {
      if (
        (this.x <= WORLD.MAP_X_MIN - this.clampMargin && this.facing === -1) ||
        (this.x >= WORLD.MAP_X_MAX + this.clampMargin && this.facing === 1)
      ) {
        this.stopMove = true;
        this.x = clamp(this.x, WORLD.MAP_X_MIN - this.clampMargin, WORLD.MAP_X_MAX + this.clampMargin);
        this.y = clamp(this.y, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
      }
    }

    // 2. Horizontal movement
    if (!this.stopMove) {
      this.x += this.moveSpeed * this.facing * dt;
      if (Math.abs(this.x - this.startX) >= this.moveDist) {
        this.stopMove = true;
      }
    }

    // 3. Custom update (e.g., Taka Sasuke homing lightning ball, Eight Flames homing)
    const instance = this.playId;
    if (this.onUpdate) this.onUpdate(this, dt, world);
    if (!this.alive || this.playId !== instance) return;

    // 4. Advance clip & fire B动画事件
    this.animTime += dt;
    if (this.timeline?.events) {

      while (this.firedEventIdx < this.timeline.events.length) {
        const ev = this.timeline.events[this.firedEventIdx];
        if (ev.t <= this.animTime + 1e-5) {
          this.firedEventIdx += 1;
          if (ev.fn === '对象池销毁') {
            this.alive = false;
            return;
          }
          if (ev.fn === 'B动画事件' && this.onEvent) {
            this.onEvent(this, this.animName, ev.int || 0, world);
            if (!this.alive || this.playId !== instance) return;
          }
        } else {
          break;
        }
      }
    }

    if (this.animTime >= this.duration) {
      this.alive = false;
    }
  }
}


  /* ===== src/engine/scrolls_summons.js ===== */
/* src/engine/scrolls_summons.js */

/**
 * 《HTML火影1.0》Exact Scrolls (`秘卷`) & Summons (`通灵`)
 * Core battle logic module
 */

const SCROLL_META = Object.freeze({
  霸体: { id: 'super_armor', name: '霸体', cd: 30.0, icon: 'assets/ui/icon_scroll_armor.webp', desc: 'CD 30s · 4.8秒霸体(免疫非抓取受击)' },
  散: { id: 'dispel', name: '解术·散', cd: 23.0, icon: 'assets/ui/icon_scroll_dispel.webp', desc: 'CD 23s · 2段300伤，命中直接清除敌方霸体' },
  八连臭火: { id: 'eight_flames', name: '火遁·八连火', cd: 20.0, icon: 'assets/ui/icon_scroll_fire8.webp', desc: 'CD 20s · 向前方中距离连续召唤4道火柱轰炸（无全屏追踪）' },
  反: { id: 'uchiha_reflect', name: '宇智波反弹', cd: 25.0, icon: 'assets/ui/icon_wm_reflect.webp', desc: '白面具专属 · CD 25s(弹反18s)，50%免伤3级防反+瞬移反打' },
});

const SUMMON_META = Object.freeze({
  熊猫: { id: 'panda', name: '熊猫', cd: 35.0, icon: 'assets/ui/icon_summon_panda.webp', desc: 'CD 35s · 登场4秒霸体 + 泰山压顶300伤高浮空' },
  贝壳: { id: 'clam', name: '蜃(贝壳)', cd: 35.0, icon: 'assets/ui/icon_summon_clam.webp', desc: 'CD 35s · 5秒移速+30% + 持续冲击80x多段浮空' },
  大象: { id: 'baku', name: '梦貘(大象)', cd: 35.0, icon: 'assets/ui/icon_summon_baku.webp', desc: 'CD 35s · 6秒移速+20% + 全场大范围吸附连击' },
});

// Shared hit response for the new items. Timing comes from the clips;
// damage, range and launch strength are tuned for this game's scale.
function spawnItemHit(world, fx, type, width, damage, lift, { duration = 0.13, impactWeight } = {}) {
  const launch = { eff: '击飞', param: lift, anim: '空中受击1' };
  world.spawnAttackBox({
    owner: fx.owner, ownerVfx: fx, x: fx.x, y: fx.y, w: width, h: 2.2,
    followType: '跟随底座', label: fx.animName, orbType: type, duration, impactWeight,
    dmg: damage, power: 1, airRange: [0, type === '通灵' ? 2.5 : 7],
    vsAir: launch, vsStand: launch, vsGround: launch,
    kbEff: '暂无', hitstop: 0.04, shakeType: '单次', shakeParam: 1,
    hitSfx: type === '通灵' && impactWeight === 0 ? 'assets/audio/wm_1a_hit.mp3' : null,
    hitVfxType: type === '通灵' ? '打击' : '属性',
    hitVfxParam: fx.animName === '水龙卷' ? 3 : 2,
  });
}

// B event times are imported from the supplied normal-mode clips.
// Geometry, strength, buff duration and trajectory are web adaptations.
// Event positions are relative to the effect, including mirrored pulls.
function impactFromClip(world,f,n,label){
  const b=f.timeline.boxes?.[n];
  if(!b)return;
  return world.spawnAttackBox({...b,owner:f.owner,ownerVfx:f,label,
    x:f.x+f.facing*b.x,y:f.y+b.y,pullX:f.facing*b.pullX,oncePerTarget:true});
}
function castSages(ch,w,x,y,dir){
  const name='蛤蟆仙人',key='extra:'+name,chant=w.getVfxTimeline(key+'攻击');
  // At B0 the 1.43 counter exits after six 0.6 s loops, back to frame 10 of the summon.
  let cycles=0;
  w.spawnEffect({owner:ch,x:clamp(x,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX),y,facing:dir,
    animName:name,unitySceneKey:key,timeline:w.getVfxTimeline(key),
    onEvent(f,anim,n,world){
      if(anim===name){
        if(n===1)f.switchStage(name+'攻击',0,chant,null,key+'攻击');
      }else if(n===0){
        if(++cycles>6)f.switchStage(name,10,{...w.getVfxTimeline(key),sampleRate:10},null,key);
      }else{
        const pulse=impactFromClip(world,f,n,name);
        if(pulse&&ch.charId==='jiraiya')pulse.hitCallback='清除霸体';
      }
    },
    onUpdate(f,dt){
      if(f.animName!==name && f.animTime+dt>=chant.duration-1e-6){
        f.switchStage(f.animName,0,chant);
      }
    }
  });
}
function castArenaItem(ch,w,key,type){
  const meta=w.arenaItems[key],dir=ch.facing;
  ch.setCooldown(type,meta.cd);
  w.showSubtitle(type+' · '+key,1);
  const arrows=key==='豪火矢',wind=key==='风杀阵',shark=key==='鲨鱼';
  if(shark)ch.sharkBoost=6;
  for(const lane of arrows?[-1,0,1]:[0]){
    const x=ch.baseX+dir*(arrows?2+ch.inputDir.x*dir:1.4);
    const y=clamp(ch.baseY+(arrows?ch.inputDir.y*1.1+lane*.7:0),WORLD.MAP_Y_MIN,WORLD.MAP_Y_MAX);
    if(key==='蛤蟆仙人'){castSages(ch,w,x,y,dir);continue;}
    w.spawnEffect({owner:ch,x,y,facing:dir,animName:key,timeline:meta.timeline,
      state:{frames:meta.frames,hit:false},
      onUpdate(f,dt){
        const speed=wind?4:arrows&&f.animTime>=.5?13:shark&&f.animTime>=.3?10:0;
        f.x+=dt*f.facing*speed;
        if(Math.abs(f.x)>WORLD.MAP_X_MAX+1){
          if(shark||wind)f.x=clamp(f.x,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX);
          else f.alive=false;
        }
      },
      onHitCallback(tag,owner,target){this.state.hit=true},
      onEvent(f,anim,n,world){
        if(arrows&&n!==1)return;
        if(shark){
          if(n===3&&!f.state.hit)f.facing*=-1;
          if(!(n===1||n===3&&!f.state.hit))return;
        }
        const launch={eff:wind&&n<3?'僵直':'击飞',param:wind&&n<3?.18:7,anim:wind&&n<3?'地面受击1':'空中受击1'};
        world.spawnAttackBox({owner:f.owner,ownerVfx:f,x:f.x,y:f.y,followType:'跟随底座',
          w:wind?5:arrows?2.5:3.6,h:arrows?1.4:3,airRange:[0,7],duration:wind?.14:arrows?.66:.52,
          dmg:wind?90:arrows?120:380,power:1,orbType:type,label:key,
          vsAir:launch,vsStand:launch,vsGround:launch,hitstop:.04,hitVfxType:'属性',
          pullEff:wind?'水平吸附':'暂无',pullTime:.2,pullSpd:12,kbPower:1,
          hitCallback:shark?'咬中':'暂无'});
      }
    });
  }
  return true;
}
function castScrollEffect(ch, scrollKey, world) {
  if(world.arenaItems?.[scrollKey])return castArenaItem(ch,world,scrollKey,'秘卷');
  const dir = ch.facing;

  if (scrollKey === '查克拉') {
    ch.setCooldown('秘卷', 30);
    const before = ch.ultPoints;
    ch.changeUltPoints(2);
    world.showSubtitle('查克拉 · 奥义 +' + (ch.ultPoints - before), 0.85);
    world.playSfx('assets/audio/chakra.ogg');
    world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: scrollKey,
      timeline: world.getVfxTimeline('查克拉:查克拉'),
      state: { itemSprite: 'chakra' },
      onUpdate(fx) { fx.x = ch.baseX; fx.y = ch.bodyY; },
    });
    return true;
  }

  if (scrollKey === '扦插') {
    ch.setCooldown('秘卷', 26);
    world.playSfx('assets/audio/stakes.ogg');
    world.spawnEffect({
      owner: ch, facing: dir, animName: scrollKey, y: ch.baseY,
      x: clamp(ch.baseX + 4 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX),
      timeline: world.getVfxTimeline('扦插:扦插'),
      state: { itemSprite: 'stakes' },
      onEvent(fx, _anim, frame, w) {
        if (frame !== 2) return;
        const first = fx.animTime < 0.5;
        w.spawnAttackBox({
          owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, w: 5, h: 2.3,
          label: '扦插', orbType: '秘卷', duration: 0.1, airRange: [0, 3],
          dmg: first ? 100 : 140, power: 1, hitstop: 0.04,
          impactWeight: first ? 0 : 1,
          hitSfx: first ? 'assets/audio/wm_1a_hit.mp3' : null,
          vsStand: { eff: '僵直', param: first ? 0.32 : 0.85, anim: '地面受击1' },
          vsAir: { eff: '击飞', param: 5, anim: '空中受击1' },
          kbEff: '暂无', hitVfxType: '打击', hitVfxParam: 2,
          shakeType: '单次', shakeParam: first ? 0 : 1,
        });
      },
    });
    return true;
  }

  if (scrollKey === '雷电击' || scrollKey === '水龙卷') {
    const bolt = scrollKey === '雷电击';
    ch.setCooldown('秘卷', bolt ? 22 : 24);
    world.playSfx(bolt ? 'assets/audio/bolt.ogg' : 'assets/audio/sfx_scroll_common.mp3');
    const x = ch.baseX, y = ch.baseY;
    world.spawnEffect({
      owner: ch, facing: dir, animName: scrollKey,
      x: clamp(x + dir * 4, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y,
      timeline: world.getVfxTimeline(scrollKey + ':' + scrollKey),
      state: { itemSprite: bolt ? 'bolt' : 'waterspout', pulse: 0 },
      onEvent(fx, _anim, frame, w) {
        if (bolt && frame === 2) {
          const target = w.findNearestEnemy(ch);
          if (target && Math.abs(target.baseX - x) <= 12 && Math.abs(target.baseY - y) <= 3) {
            fx.x = target.baseX;
            fx.y = target.baseY;
          }
        } else if (bolt && frame === 4) {
          spawnItemHit(w, fx, '秘卷', 3, 320, 10);
        } else if (!bolt && frame === 2) {
          spawnItemHit(w, fx, '秘卷', 4.6, 135, 7, { impactWeight: ++fx.state.pulse === 3 ? 1 : 0 });
        }
      },
    });
    return true;
  }

  // 1. 霸体 (CD 30s, Super Armor 4.8s)
  if (scrollKey === '霸体') {
    ch.setCooldown('秘卷', 30.0);
    ch.applySuperArmor(4.8);
    world.playSfx('assets/audio/scroll_armor.mp3');
    world.spawnPureVfx('scroll_super_armor', ch.baseX, ch.baseY, dir, {
      atlasId: 'shared',
      animKey: 'scroll_super_armor',
      unitySceneKey: 'armor:霸体',
      duration: 4.8,
      followChar: ch,
      scale: 1.0,
    });
    world.showSubtitle('霸体！', 1.2);
    return true;
  }

  // 2. 散 (CD 23s, 2 hits of 300 dmg, power 2, clears super armor!)
  if (scrollKey === '散') {
    ch.setCooldown('秘卷', 23.0);
    world.playSfx('assets/audio/scroll_dispel.mp3');
    const tl = world.getVfxTimeline('散:散') || {
      duration: 1.0,
      events: [
        { t: 0.15, fn: 'B动画事件', int: 2 },
        { t: 0.35, fn: 'B动画事件', int: 4 },
      ],
    };
    world.spawnEffect({
      owner: ch,
      x: ch.baseX,
      y: ch.baseY,
      facing: dir,
      animName: '散',
      atlasId: 'shared',
      spriteAnimKey: 'scroll_dispel',
      unitySceneKey: 'dispel:散',
      scaleX: 1.0,
      scaleY: 1.0,
      timeline: tl,
      onEvent(fx, _anim, frame, w) {
        if (frame === 1 || frame === 2 || frame === 3) {
          w.spawnAttackBox({
            owner: ch,
            ownerVfx: fx,
            x: fx.x,
            y: fx.y,
            w: 12.0,
            h: 6.5,
            followType: '跟随底座',
            label: '散',
            airRange: [0, 6.0],
            duration: 0.2,
            dmg: 300,
            power: 2,
            orbType: '秘卷',
            vsAir: { eff: '击飞', param: 8.0, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: 1.0, anim: '地面受击2' },
            vsGround: { eff: '触地', param: 1.0, anim: '地面受击2' },
            kbEff: '水平击退',
            kbPower: 2,
            kbDir: 1,
            kbSpd: 15.0,
            kbDrag: 15.0,
            shakeType: '单次',
            shakeParam: 1,
            hitCallback: '清除霸体',
          });
        } else if (frame === 4) {
          w.spawnAttackBox({
            owner: ch,
            ownerVfx: fx,
            x: fx.x,
            y: fx.y,
            w: 16.8,
            h: 8.0,
            followType: '跟随底座',
            label: '散',
            airRange: [0, 6.3],
            duration: 0.25,
            dmg: 300,
            power: 2,
            orbType: '秘卷',
            vsAir: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: 1.1, anim: '地面受击1' },
            vsGround: { eff: '触地', param: 1.1, anim: '地面受击2' },
            kbEff: '水平击退',
            kbPower: 2,
            kbDir: 1,
            kbSpd: 25.0,
            kbDrag: 15.0,
            shakeType: '单次',
            shakeParam: 2,
            hitCallback: '清除霸体',
          });
        }
      },
    });
    return true;
  }

  // 3. 八连臭火 / 八连火 (Nerfed: CD 20s, 4 fixed mid-range forward flame pillars — NO full-screen tracking!)
  if (scrollKey === '八连臭火' || scrollKey === '八连火') {
    ch.setCooldown('秘卷', 20.0);
    world.playSfx('assets/audio/scroll_fire.mp3');
    const tl = {
      duration: 1.25,
      events: [
        { t: 0.056, fn: 'B动画事件', int: 1 },
        { t: 0.222, fn: 'B动画事件', int: 2 },
        { t: 0.444, fn: 'B动画事件', int: 2 },
        { t: 0.667, fn: 'B动画事件', int: 2 },
        { t: 0.889, fn: 'B动画事件', int: 2 },
      ],
    };
    const subTl = world.getVfxTimeline('八连臭火:八连臭火攻击') || {
      duration: 1.056,
      events: [
        { t: 0.056, fn: 'B动画事件', int: 1 },
        { t: 0.611, fn: 'B动画事件', int: 2 },
        { t: 0.722, fn: 'B动画事件', int: 3 },
        { t: 0.833, fn: 'B动画事件', int: 4 },
      ],
    };
    const castX = ch.baseX;
    const castY = ch.baseY;
    const yPattern = [0, 0.35, -0.35, 0];
    world.spawnEffect({
      owner: ch,
      x: castX + 1.5 * dir,
      y: castY,
      facing: dir,
      animName: '八连臭火',
      atlasId: 'shared',
      spriteAnimKey: 'scroll_eight_flames',
      unitySceneKey: 'fire8:八连臭火',
      scaleX: 1.0,
      scaleY: 1.0,
      timeline: tl,
      state: { spawnCount: 0 },
      onEvent(fx, _anim, frame, w) {
        if (frame === 2 && fx.state.spawnCount < 4) {
          const idx = fx.state.spawnCount;
          fx.state.spawnCount += 1;
          // Fixed mid-range forward line along caster's Y-axis (max ~12.4u reach, ZERO full-screen homing!)
          const initX = clamp(castX + (2.8 + idx * 2.5) * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
          const initY = clamp(castY + (yPattern[idx] || 0), WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
          w.spawnEffect({
            owner: ch,
            x: initX,
            y: initY,
            facing: dir,
            animName: '八连臭火攻击',
            atlasId: 'shared',
            spriteAnimKey: 'scroll_eight_flames',
            unitySceneKey: 'fire8:八连臭火攻击',
            scaleX: 0.9,
            scaleY: 0.9,
            timeline: subTl,
            state: {},
            onEvent(pfx, _a, pframe, ww) {
              if (pframe === 2 || pframe === 3 || pframe === 4) {
                ww.spawnPureVfx('fire_pit', pfx.x, pfx.y, dir, { duration: 0.8, scale: 0.78 });
                ww.spawnAttackBox({
                  owner: ch,
                  ownerVfx: pfx,
                  x: pfx.x,
                  y: pfx.y,
                  w: 4.8,
                  h: 1.85,
                  followType: '不跟随',
                  label: '秘卷',
                  airRange: [0, 7.0],
                  duration: 0.16,
                  dmg: pframe === 4 ? 105 : 75,
                  power: 1,
                  orbType: '秘卷',
                  vsAir: { eff: '击飞', param: pframe === 4 ? 10.5 : 5.5, anim: '空中受击1' },
                  vsStand: { eff: '击飞', param: pframe === 4 ? 11.0 : 7.0, anim: '空中受击1' },
                  vsGround: { eff: '击飞', param: pframe === 4 ? 11.0 : 7.0, anim: '空中受击1' },
                  kbEff: '水平击退',
                  kbPower: 1,
                  kbDir: 1,
                  kbSpd: 9.0,
                  kbDrag: 10.0,
                  hitstop: pframe === 4 ? 0.06 : 0,
                  shakeType: '单次',
                  shakeParam: pframe === 4 ? 2 : 1,
                  hitVfxType: '属性',
                  hitVfxParam: 1,
                  hitFilter: '闪红',
                });
              }
            },
          });
        }
      },
    });
    return true;
  }

  return false;
}

function castSummonEffect(ch, summonKey, world) {
  const dir = ch.facing;
  world.playSfx('assets/audio/summon_smoke.mp3', 'sfx');
  // Always spawn summon seal on the ground at exact Unity scale
  world.spawnPureVfx('fx_summon_seal', ch.baseX + 3.0 * dir, ch.baseY, dir, {
    atlasId: 'extra',
    animKey: 'fx_summon_seal',
    unitySceneKey: 'seal:通灵印',
    duration: 1.0,
    scale: 1.0,
  });

  if(world.arenaItems?.[summonKey])return castArenaItem(ch,world,summonKey,'通灵');
  if (summonKey === '蛞蝓') {
    ch.setCooldown('通灵', 35);
    world.playSfx('assets/audio/slug.ogg');
    world.showSubtitle('通灵之术 · 蛞蝓', 0.7);
    world.spawnEffect({
      owner: ch, x: clamp(ch.baseX + 3 * dir, WORLD.MAP_X_MIN + 2, WORLD.MAP_X_MAX - 2),
      y: ch.baseY + 0.15, facing: dir, animName: '蛞蝓',
      atlasId: 'shared', spriteAnimKey: 'slug', timeline: world.getVfxTimeline('蛞蝓:蛞蝓'),
      onEvent(fx, _anim, frame, w) {
        if ((frame !== 1 && frame !== 2) || !w.isFighting || ch.isDead || ch.hp <= 0) return;
        // Event times come from the clip. Healing amounts are specific to the web game.
        const amount = Math.min(ch.maxHp - ch.hp, Math.round(ch.maxHp * (frame === 1 ? 0.04 : 0.06)));
        if (amount <= 0) return;
        ch.hp += amount;
        ch.hpTrail = Math.max(ch.hpTrail, ch.hp);
        w.spawnDamageText(ch.baseX, ch.bodyY + 4, amount, false, true);
      },
    });
    return true;
  }

  if (summonKey === '忍犬') {
    ch.setCooldown('通灵', 35);
    world.playSfx('assets/audio/hounds.ogg');
    world.showSubtitle('通灵之术 · 忍犬！', 1.4);
    world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: '忍犬',
      timeline: world.getVfxTimeline('忍犬:忍犬'),
      state: { index: 0, controllerOnly: true },
      onEvent(fx, _anim, frame, w) {
        if (frame !== 2 || fx.state.index >= 6) return;
        const i = fx.state.index++;
        const dog = w.spawnEffect({
          owner: ch, x: fx.x, y: clamp(fx.y + (i % 3 - 1) * 0.6, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX),
          facing: dir, animName: '忍犬冲锋', duration: 1.2,
          state: { itemSprite: 'hound_' + 'abcdef'[i] },
        });
        dog.moveHorizontal(21.6, 18);
        spawnItemHit(w, dog, '通灵', 2.4, 90, 4, { duration: dog.duration, impactWeight: i === 5 ? 2 : 0 });
      },
    });
    return true;
  }

  // 1. 熊猫
  if (summonKey === '熊猫') {
    const isNewYear = false;
    ch.setCooldown('通灵', isNewYear ? 40.0 : 35.0);
    ch.applySuperArmor(4.0);
    if (isNewYear) {
      ch.applyCritBuff(15.0, 10.0);
      world.showSubtitle('通灵 · 熊猫护体！', 1.4);
    } else {
      world.showSubtitle('通灵之术 · 熊猫！', 1.4);
    }
    world.playSfx(isNewYear ? 'assets/audio/summon_nypanda.mp3' : 'assets/audio/summon_panda.mp3');
    const tl = world.getVfxTimeline(`熊猫:${summonKey}`) || {
      duration: 1.6,
      events: [{ t: 0.35, fn: 'B动画事件', int: 1 }],
    };
    world.spawnEffect({
      owner: ch,
      x: clamp(ch.baseX + 7.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX),
      y: ch.baseY,
      facing: dir,
      animName: summonKey,
      atlasId: 'shared',
      spriteAnimKey: isNewYear ? 'summon_newyear_panda' : 'summon_panda',
      unitySceneKey: 'panda:熊猫',
      scaleX: 0.78,
      scaleY: 0.78,
      timeline: tl,
      onEvent(fx, _a, frame, w) {
        if (frame === 1) {
          w.triggerScreenShake('上下', 2);
          w.spawnDust('land', fx.x, fx.y, dir);
          w.spawnAttackBox({
            owner: ch,
            ownerVfx: fx,
            x: fx.x - 0.7 * dir,
            y: fx.y,
            w: 10.5,
            h: 3.0,
            followType: '跟随底座',
            label: '熊猫',
            airRange: [0, 8.0],
            duration: 0.3,
            dmg: 300,
            power: 1,
            orbType: '通灵',
            vsAir: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            kbEff: '暂无',
            kbPower: 2,
            kbDir: 1,
            kbSpd: 1.0,
            kbDrag: 5.0,
            hitstop: 0.1,
            shakeType: '单次',
            shakeParam: 2,
            hitVfxType: '打击',
            hitVfxParam: 4,
          });
        }
      },
    });
    return true;
  }

  // 2. 贝壳 (蜃): CD 35s, +30% speed 5s, multi-hit 80 dmg launch 10
  if (summonKey === '贝壳') {
    ch.setCooldown('通灵', 35.0);
    ch.applySpeedBuff(0.3, 5.0);
    world.playSfx('assets/audio/summon_clam.mp3');
    world.showSubtitle('通灵之术 · 蜃！移速提升', 1.4);
    const tl = world.getVfxTimeline('贝壳:贝壳') || {
      duration: 2.2,
      events: [
        { t: 0.3, fn: 'B动画事件', int: 1 },
        { t: 0.65, fn: 'B动画事件', int: 1 },
        { t: 1.0, fn: 'B动画事件', int: 1 },
        { t: 1.35, fn: 'B动画事件', int: 1 },
      ],
    };
    world.spawnEffect({
      owner: ch,
      x: clamp(ch.baseX + 8.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX),
      y: ch.baseY,
      facing: dir,
      animName: '贝壳',
      atlasId: 'shared',
      spriteAnimKey: 'summon_clam',
      unitySceneKey: 'clam:贝壳',
      scaleX: 0.78,
      scaleY: 0.78,
      timeline: tl,
      onEvent(fx, _a, frame, w) {
        if (frame >= 1) {
          w.spawnAttackBox({
            owner: ch,
            ownerVfx: fx,
            x: fx.x,
            y: fx.y,
            w: 11.0,
            h: 3.5,
            followType: '不跟随',
            label: '贝壳',
            airRange: [0, 8.0],
            duration: 0.12,
            dmg: 80,
            power: 1,
            orbType: '通灵',
            vsAir: { eff: '击飞', param: 2.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            vsGround: { eff: '触地', param: 2.0, anim: '地面受击1' },
            kbEff: '水平击退',
            kbPower: 1,
            kbDir: 1,
            kbSpd: 3.0,
            kbDrag: 12.0,
            hitstop: 0.05,
            shakeType: '单次',
            shakeParam: 2,
            hitVfxType: '打击',
            hitVfxParam: 3,
          });
        }
      },
    });
    return true;
  }

  // 3. 大象 (梦貘): CD 35s, +20% speed 6s, spawns at baseX - 4*dir, massive suction + finisher!
  if (summonKey === '大象') {
    ch.setCooldown('通灵', 35.0);
    ch.applySpeedBuff(0.2, 6.0);
    world.playSfx('assets/audio/wm_fire_sfx1.mp3', 'sfx');
    world.showSubtitle('通灵之术 · 梦貘！', 1.4);
    const tl = world.getVfxTimeline('大象:大象') || {
      duration: 4.2,
      events: [
        { t: 0.867, fn: 'B动画事件', int: 1 },
        { t: 1.067, fn: 'B动画事件', int: 1 },
        { t: 1.267, fn: 'B动画事件', int: 1 },
        { t: 1.467, fn: 'B动画事件', int: 1 },
        { t: 1.667, fn: 'B动画事件', int: 1 },
        { t: 1.867, fn: 'B动画事件', int: 1 },
        { t: 2.067, fn: 'B动画事件', int: 1 },
        { t: 2.267, fn: 'B动画事件', int: 1 },
        { t: 2.467, fn: 'B动画事件', int: 1 },
        { t: 2.667, fn: 'B动画事件', int: 1 },
        { t: 2.867, fn: 'B动画事件', int: 1 },
        { t: 3.067, fn: 'B动画事件', int: 1 },
        { t: 3.267, fn: 'B动画事件', int: 2 },
      ],
    };
    world.spawnEffect({
      owner: ch,
      x: clamp(ch.baseX - 4.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX),
      y: ch.baseY,
      facing: dir,
      animName: '大象',
      atlasId: 'shared',
      spriteAnimKey: 'summon_baku',
      unitySceneKey: 'baku:大象',
      scaleX: 0.78,
      scaleY: 0.78,
      timeline: tl,
      onEvent(fx, _a, frame, w) {
        if (frame === 1) {
          w.triggerRadialBlur(1.5, 0.3);
          w.spawnAttackBox({
            owner: ch,
            ownerVfx: fx,
            x: fx.x + 14.0 * dir,
            y: fx.y,
            w: 23.0,
            h: 3.0,
            followType: '不跟随',
            label: '大象',
            airRange: [0, 10.0],
            duration: 0.2,
            dmg: 50,
            power: 1,
            orbType: '通灵',
            vsAir: { eff: '浮空', param: 4.5, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            kbEff: '暂无',
            kbPower: 1,
            kbDir: 1,
            kbSpd: 5.0,
            kbDrag: 8.0,
            pullEff: '水平吸附',
            pullX: -8.0 * dir,
            pullTime: 0.1,
            pullSpd: 10.0,
            shakeType: '单次',
            shakeParam: 1,
          });
        } else if (frame === 2) {
          w.spawnAttackBox({
            owner: ch,
            ownerVfx: fx,
            x: fx.x + 13.0 * dir,
            y: fx.y,
            w: 21.0,
            h: 3.0,
            followType: '不跟随',
            label: '大象',
            airRange: [0, 10.0],
            duration: 0.2,
            dmg: 50,
            power: 1,
            orbType: '通灵',
            vsAir: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            kbEff: '水平击退',
            kbPower: 1,
            kbDir: 1,
            kbSpd: 15.0,
            kbDrag: 10.0,
            hitstop: 0.1,
            shakeType: '两次',
            shakeParam: 2,
            hitVfxType: '打击',
            hitVfxParam: 4,
          });
        }
      },
    });
    return true;
  }

  return false;
}


  /* ===== src/engine/character.js ===== */
/* src/engine/character.js */

/**
 * 《HTML火影1.0》Exact Character Base Class
 * Core battle logic module
 * damage/crit, substitution, super armor, invincibility, cancel flags, AnimationEvents).
 */

// 1.43 霸体更新, keyed by the playing clip. White Mask, Tobirama and
// Sasuke already own their armor rules in their independent kits.
const skillArmorClips = {
  jf_naruto: new Set(['一技能1段','二技能1段','二技能长按']),
  minato: new Set(['一技能1段','二技能1段','一技能取消后摇','一技能命中连段','一技能金身取消后摇',
    '一技能金身飞雷神','一技能高跳','二技能盖帽','二技能金身抓取','二技能金身螺旋丸','技能换位后摇','子技能换位']),
  pain: new Set(['一技能1段','一技能2段','一技能3段','一技能4段','二技能1段','二技能2段','二技能3段']),
  madara: new Set(['一技能1段','一技能2段','一技能长按','二技能1段','二技能2段','组合技','须佐结束']),
  kurama: new Set(['一技能1段','子技能一1段','二技能1段','二技能空中','子技能二1段','组合技一','组合技二','二技能反弹']),
  lee: new Set(['一技能1段','一技能2段','一技能3段','一技能4段','二技能','二技能2','二技能3',
    '三技能1段','三技能2段','三技能3段','三技能3段2','三技能4段']),
  jiraiya: new Set(['一技能火','二技能荡','一技能丸跑','一技能丸冲','二技能针普','二技能扎普','一技能超大玉','二技能荡秋千命中']),
};

class CharacterEntity {
  constructor(opts) {
    this.slot = opts.slot; // 'p1' | 'p2'
    this.team = opts.slot === 'p1' ? '己方' : '敌方'; // 角色归属
    this.charId = opts.charId; // 'white_mask' | 'edo_tobirama' | 'taka_sasuke'
    this.config = opts.config; // roster character entry
    this.timelines = opts.timelines || {}; // exact anim_timelines.json for this character
    this.kit = opts.kit; // character-specific subclass module
    this.scrollId = opts.scrollId || 'super_armor';
    this.summonId = opts.summonId || 'panda';
    this.scrollKey = opts.scrollKey || '霸体';
    const rawQueue = Array.isArray(opts.summonQueue) && opts.summonQueue.length > 0
      ? opts.summonQueue.slice(0, 3)
      : [opts.summonKey || '熊猫', '大象', '贝壳'];
    this.summonQueue = rawQueue;
    this.summonUsedCount = Math.max(0, Math.min(rawQueue.length, opts.summonUsedCount || 0));
    this.summonUsesMax = Math.min(3, rawQueue.length);
    this.summonUsesLeft = Math.max(0, this.summonUsesMax - this.summonUsedCount);
    this.summonKey = this.summonQueue[Math.min(this.summonUsedCount, this.summonQueue.length - 1)] || opts.summonKey || '熊猫';
    this.enhanceMode = opts.enhanceMode || '暂无'; // '暂无' | '进阶'
    // Ranked high-tier hidden AI perks (2900+ CD -1s; 3900+ Ult zero recovery & all skills ground-sweep)
    this.rankedCdBonus = opts.rankedCdBonus || 0.0;
    this.rankedUltNoRecovery = Boolean(opts.rankedUltNoRecovery);
    this.rankedSkillGroundSweep = Boolean(opts.rankedSkillGroundSweep);

    // 2.5D spatial transform (底座位置 & 角色位置)
    this.baseX = opts.spawnX ?? (opts.slot === 'p1' ? WORLD.P1_SPAWN_X : WORLD.P2_SPAWN_X);
    this.baseY = opts.spawnY ?? WORLD.SPAWN_Y;
    this.airHeight = 0.0; // 浮空高度 = bodyY - baseY
    this.facing = opts.slot === 'p1' ? 1 : -1; // 攻击方向.x
    this.attackDirY = 0; // 攻击方向.y
    this.inputDir = { x: 0, y: 0 };
    this.dirBufferX = 0;
    this.dirJustPressedX = 0;
    this._consumeDirBuffer = null;
    this.moveDir = { x: 0, y: 0 };

    // Base stats (Character__ctor exact values)
    const hpMult = opts.hpMultiplier ?? 1.0;
    this.maxHp = Math.round(CHAR_DEFAULTS.MAX_HP * hpMult);
    this.hp = this.maxHp;
    this.hpTrail = this.maxHp;
    this.maxEnergy = CHAR_DEFAULTS.MAX_ENERGY;
    this.energy = 0.0;
    this.ultPoints = CHAR_DEFAULTS.START_ULT_POINTS;
    this.maxUltPoints = CHAR_DEFAULTS.MAX_ULT_POINTS;
    this.ultUnlockPoints = CHAR_DEFAULTS.ULT_UNLOCK_POINTS;

    // Cooldowns & timers
    this.subCooldownMax = CHAR_DEFAULTS.SUB_COOLDOWN;
    this.wakeInvulnTime = CHAR_DEFAULTS.WAKE_INVULN_TIME;
    this.cdTickAccum = 0.0;
    this.cd = {
      s1: 0.0,
      s2: 0.0,
      ult: 0.0,
      scroll: 0.0,
      summon: 0.0,
      sub: 0.0,
      sub1: 0.0,
    };
    this.cdMax = {
      s1: 10.0,
      s2: 10.0,
      scroll: 25.0,
      summon: 35.0,
      sub: 15.0,
    };
    this.s1Hit = false; // 一技能命中 (for 1 orb per cast)
    this.s2Hit = false; // 二技能命中

    // Multi-stage timers & yellow bars (0..1 fill + remaining seconds for crisp HUD rings)
    this.s1Stage2Timer = 0.0;
    this.s1Stage3Timer = 0.0;
    this.s2Stage2Timer = 0.0;
    this.s2Stage3Timer = 0.0;
    this.yellowBars = { attack: 0.0, s1: 0.0, s2: 0.0, ult: 0.0, sub1: 0.0 };
    this.yellowSecs = { s1: 0.0, s2: 0.0, sub1: 0.0 };
    this.lastHitByUlt = false;
    this.lastAttacker = null;

    // Movement & combat modifiers
    this.moveSpeed = CHAR_DEFAULTS.MOVE_SPEED;
    this.extraSpeed = 0.0;
    this.slowAccum = 0.0;
    this.slowTimer = 0.0;
    this.isSlowed = false;
    this.hasteAccum = 0.0;
    this.hasteTimer = 0.0;
    this.isHasted = false;
    this.isSpeedOverride = false; // 是否变速
    this.overrideSpeedX = 0.0;
    this.overrideSpeedY = 0.0;

    // Damage / Defense / Crit
    this.dmgBonus = 0.0;
    this.sharkBoost=0;
    this.atkBonus = 0.0;
    this.s1Bonus = 0.0;
    this.s2Bonus = 0.0;
    this.ultBonus = 0.0;
    this.scrollBonus = 0.0;
    this.summonBonus = 0.0;
    this.s1CdReduce = 0.0;
    this.s2CdReduce = 0.0;
    this.summonCdReduce = 0.0;
    this.critRate = CHAR_DEFAULTS.CRIT_RATE;
    this.critMult = CHAR_DEFAULTS.CRIT_MULT;
    this.critBuffTimer = 0.0;
    this.critBuffVal = 0.0;
    this.blockDef = 1.0; // 格挡防御
    this.extraDef = 0.0; // 叠加防御力
    this.damageReduction = 0.0; // 免伤率
    this.protDr = 0.0; // 保护值免伤率

    // Body dimensions
    this.bodyHeights = [CHAR_DEFAULTS.BODY_HEIGHT_STAND, CHAR_DEFAULTS.BODY_HEIGHT_AIR];
    this.colliderW = CHAR_DEFAULTS.COLLIDER_W;
    this.colliderH = CHAR_DEFAULTS.COLLIDER_H;

    // Exact State Machine Strings
    this.specialForm = '暂无'; // 特殊形态 (e.g. '虚化')
    this.hitState = '无'; // '无' | '僵直' | '浮空' | '躺地' | '抓取' | '死亡'
    this.attackState = '无'; // '无' | '普攻1段' | ... | '替身' | '起身' | '秘卷' | '通灵'
    this.currentAnim = '待机'; // Unity state name (Chinese)
    this.playId = this.animCycle = 0;
    this.animTime = 0.0;
    this.animSpeed = 1.0;
    this.animFrozen = false; // 是否动画停止
    this.firedEventIdx = 0; // tracks fired m_Events up to animTime
    this.stageGuardTimer = 0.0; // 攻击转阶段保护计时 (0.1s)

    // Hit / Airborne / Bounce / Protection state
    this.hitstunTimer = 0.0;
    this.grabTimer = 0.0;
    this.lyingTimer = 1.0;
    this.hitstopTimer = 0.0; // 时停计时
    this.isFrozen = false; // 是否时停
    this.selfHitstopTimer = 0.0; // 自身卡肉
    this.grabTag = '暂无';
    this.canStandUp = false; // 是否可起立
    this.canBounce = true; // 是否可弹地
    this.forceBounce = false; // 是否强制弹地
    this.fallVel = 0.0; // 下落速度
    this.fallAccel = -25.0; // 下落加速度 (becomes -(29 + airProtLevel))
    this.bounceVel = 0.0;
    this.airProtValue = 0; // 浮空保护值
    this.airProtLevel = 0; // 浮空保护等级
    this.otgProtValue = 0; // 扫地保护值
    this.firstLaunchHp = this.maxHp; // 首次击飞时血量
    this.isFirstLaunch = true;

    // Adsorption & Follow-Grab
    this.isAdsorbed = false;
    this.adsorbTimer = 0.0;
    this.adsorbTargetX = 0.0;
    this.adsorbTargetY = 0.0;
    this.adsorbSpeed = 0.0;
    this.followGrabOwner = null; // CharacterEntity | null
    this.followGrabVfx = null;   // EffectEntity | null
    this.followGrabTimer = 0.0;
    this.followGrabOffsetX = 0.0;
    this.followGrabOffsetY = 0.0;

    // Dash / Knockback / Self-Jump
    this.isDashing = false;
    this.isKnockedBack = false;
    this.dashDirX = 1;
    this.dashSpeedX = 0.0;
    this.dashDrag = 0.0;
    this.dashDist = 0.0;
    this.dashStartX = 0.0;
    this.storedKbSpeed = 0.0; // 击退存储速度 (applied after 卡肉 ends)

    this.isJumping = false;
    this.jumpHeight = 0.0;
    this.jumpStartY = 0.0;
    this.jumpAccel = 0.0;

    // Armor, Shield, Block, Invincibility, Vanish
    this.armorLevel = 0; // 0, 1, 2, 3
    this.isSuperArmor = false;
    this.superArmorTimer = 0.0;
    this.armorUseGuardTimer = 0.0;
    this.isShield = false;
    this.isBlocking = false;
    this.blockTimer = 0.0;
    this.blockCount = 0;

    this.isInvuln = false;
    this.invulnLayers = 0;
    this.invulnTimer = 0.0;
    this.subInvulnTimer = 0.0;
    this.subInvulnExtra = 0.0;
    this.isVanished = false;
    this.spriteAlpha = 1.0;
    this.baseAlpha = 1.0;
    this.isDead = false;
    this.deathTimer = 0.0;
    this.lifeEpoch = 0;

    // Hit Flash (命中滤镜 0.3s)
    this.hitFlashTimer = 0.0;
    this.hitFlashColor = null;
    this.hitFlashAmount = 0.0;

    // Cancel Flags (9 flags from Character)
    this.cancel = {
      move: false,
      s1: false,
      s2: false,
      ult: false,
      item: false,
      attack: false,
      combo: false,
      sub1: false,
      sub2: false,
    };

    // UI dynamic icon overrides (e.g., Taka Sasuke S2 3-stage icons, Tobirama swap icon, White Mask sub-skill)
    this.uiIcons = {
      s1: opts.config.icons?.skill1 || null,
      s2: opts.config.icons?.skill2 || null,
      ult: opts.config.icons?.ult || null,
      sub1: null,
      scroll: null, // overridden if 白面具 equips 反
    };

    // Character-specific runtime state bag (populated by kit.init)
    this.kitState = {};
    this.stats = { actualDamage: 0, damagingHits: 0, damageDealt: 0, hitsLanded: 0, maxCombo: 0, subsUsed: 0, ultsUsed: 0 };

    if (this.kit && typeof this.kit.init === 'function') {
      this.kit.init(this);
    }
  }

  // Keep references held by the training UI, but discard action-local state.
  // Position reset is distinct from the full cooldown refill button.
  resetTrainingLife(x, y, facing) {
    const fresh = new CharacterEntity({
      slot: this.slot, charId: this.charId, config: this.config, timelines: this.timelines,
      kit: this.kit, scrollKey: this.scrollKey, summonQueue: this.summonQueue,
      summonUsedCount: this.summonUsedCount, enhanceMode: this.enhanceMode,
      hpMultiplier: this.maxHp / CHAR_DEFAULTS.MAX_HP, spawnX: x, spawnY: y,
    });
    const { cd, cdMax, cdTickAccum, ultPoints, energy, stats } = this;
    // Training reset keeps cooldowns. Rebuilding the kit must not refill wind or Q.
    if(this.kitState.lee){
      const {charges,reload,cd3,lock}=this.kitState.lee;
      Object.assign(fresh.kitState.lee,{charges,reload,cd3,lock});
    }
    Object.assign(this, fresh, { lifeEpoch:this.lifeEpoch + 1, cd, cdMax, cdTickAccum, ultPoints, energy, stats, facing });
    this.playAnim('待机', 0);
  }

  // One stored meter. Lee counts HP, other kits use their existing units.
  get energy() {
    return this.kit?.hpPerBar ? this.meterUnits * 100 / this.kit.hpPerBar : this.meterUnits;
  }
  set energy(percent) {
    this.meterUnits=this.kit?.hpPerBar ? Math.round(percent*this.kit.hpPerBar/100) : percent;
  }

  get bodyY() {
    return this.baseY + this.airHeight;
  }

  setFacing(dir) {
    if (dir > 0) this.facing = 1;
    else if (dir < 0) this.facing = -1;
  }

  flipFromInput() {
    if (this.inputDir.x > 0) {
      this.facing = 1;
      if (this._consumeDirBuffer) this._consumeDirBuffer();
      this.dirBufferX = 0;
    } else if (this.inputDir.x < 0) {
      this.facing = -1;
      if (this._consumeDirBuffer) this._consumeDirBuffer();
      this.dirBufferX = 0;
    } else if (this.dirBufferX !== 0) {
      this.facing = this.dirBufferX > 0 ? 1 : -1;
      if (this._consumeDirBuffer) this._consumeDirBuffer();
      this.dirBufferX = 0;
    }
    this.attackDirY = this.inputDir.y > 0 ? 1 : this.inputDir.y < 0 ? -1 : 0;
  }

  flipSelf() {
    this.facing = this.facing === 1 ? -1 : 1;
  }

  // ==================== EXACT Character_Update ORDER ====================
  update(dt, world, input) {
    if (input) {
      this.inputDir.x = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      this.inputDir.y = (input.up ? 1 : 0) - (input.down ? 1 : 0);
      this.dirBufferX = input.dirBufferX || 0;
      this.dirJustPressedX = input.dirJustPressedX || 0;
      this._consumeDirBuffer = input.consumeDirBuffer || null;
    } else {
      this.inputDir.x = 0;
      this.inputDir.y = 0;
      this.dirBufferX = 0;
      this.dirJustPressedX = 0;
      this._consumeDirBuffer = null;
    }

    // All characters can turn around cleanly during basic-attack startup (所有角色平A都能调头!)
    if (
      world.isFighting &&
      !this.isDead &&
      this.hitState === '无' &&
      (this.attackState.startsWith('普攻') || this.attackState === '强化普攻') &&
      this.animTime <= 0.08 &&
      (this.inputDir.x !== 0 || this.dirJustPressedX !== 0)
    ) {
      const turnX = this.dirJustPressedX || this.inputDir.x;
      if (turnX !== 0 && turnX !== this.facing) {
        this.facing = turnX > 0 ? 1 : -1;
        if (this._consumeDirBuffer) this._consumeDirBuffer();
        this.dirBufferX = 0;
      }
    }

    if(this.sharkBoost>0&&!this.isFrozen)this.sharkBoost=Math.max(0,this.sharkBoost-dt);
    // Smooth white HP trail
    if (this.hpTrail > this.hp) {
      this.hpTrail = Math.max(this.hp, this.hpTrail - this.maxHp * 0.45 * dt);
    } else {
      this.hpTrail = this.hp;
    }

    if (this.isDead) {
      this.deathTimer += dt;
      return;
    }

    // 1. 底座维护 (Move + 冲刺 + map bounds clamp)
    this._updateBase(dt, world);

    // 2. 浮空下落 (Airborne gravity, bounce, lying, self-jump, adsorption, follow-grab)
    this._updateAirborneAndFollow(dt, world);

    // 3. 计时轮循 (Hitstun, grab, lying, hitstop, invuln, 0.1s batched cooldown refresh)
    this._updateTimers(dt, world);

    // 4. Advance Animation & Fire exact Unity m_Events!
    this._updateAnimationAndEvents(dt, world);

    // 5. 霸体更新 (virtual)
    this._updateArmorBase();
    if (this.kit?.updateArmor) this.kit.updateArmor(this, world);

    // 6. 状态维护
    this._maintainState(dt, world);

    // 7. 默认状态维护 (idle / walk animation)
    if (
      this.attackState === '无' &&
      this.hitState === '无' &&
      this.specialForm === '暂无' &&
      this.stageGuardTimer <= 0
    ) {
      const targetAnim = this.inputDir.x !== 0 || this.inputDir.y !== 0 ? '移动' : '待机';
      if (this.currentAnim !== targetAnim) {
        this.playAnim(targetAnim, 0);
      }
    }

    // 8. 移动取消后摇
    if (
      this.stageGuardTimer <= 0 &&
      this.hitState === '无' &&
      !this.isFrozen &&
      this.cancel.move &&
      (this.inputDir.x !== 0 || this.inputDir.y !== 0)
    ) {
      this.cancel.move = false;
      this.attackState = '无';
    }

    // 9. Subclass Update (yellow bars, timers, Kamui pocket, Flying Raijin mark, etc.)
    if (this.kit?.update) this.kit.update(this, dt, world);
  }

  _updateBase(dt, world) {
    // Move()
    if (world.isFighting && this.attackState === '无' && this.hitState === '无') {
      if (this.inputDir.x > 0) {
        this.moveDir.x = 1;
        this.facing = 1;
      } else if (this.inputDir.x < 0) {
        this.moveDir.x = -1;
        this.facing = -1;
      } else {
        this.moveDir.x = 0;
      }
      this.moveDir.y = this.inputDir.y > 0 ? 1 : this.inputDir.y < 0 ? -1 : 0;
      this.attackDirY = this.moveDir.y;

      this.isDashing = false;
      this.dashSpeedX = 0;
      this.dashDrag = 0;

      if (!this.isFrozen) {
        const effSpeed = clamp(((this.extraSpeed + this.moveSpeed) * 11.0) / 12.0, 1.0, 99.0);
        this.baseX += this.moveDir.x * effSpeed * dt;
        this.baseY += this.moveDir.y * CHAR_DEFAULTS.WALK_Y_RATIO * effSpeed * dt;
      }
    }

    // Mid-attack speed override (变速)
    if (this.attackState !== '无' && this.isSpeedOverride && !this.isFrozen) {
      this.baseX += this.inputDir.x * this.overrideSpeedX * dt;
      this.baseY += this.inputDir.y * CHAR_DEFAULTS.WALK_Y_RATIO * this.overrideSpeedY * dt;
    }

    // 冲刺()
    if (this.hitState === '无') {
      if (this.isDashing && !this.isFrozen) {
        this.baseX += this.dashDirX * this.dashSpeedX * dt;
        // Equivalent starts must brake on the same tick. Repeated additions
        // can leave an exact distance a few ulps short, e.g. 3 * (20/60).
        if (Math.abs(this.baseX - this.dashStartX) + 1e-9 >= this.dashDist) {
          this.dashSpeedX -= this.dashDrag * dt * CHAR_DEFAULTS.DASH_DRAG_MULT;
          if (this.dashSpeedX <= 0) {
            this.dashSpeedX = 0;
            this.isDashing = false;
          }
        }
      }
      if (this.isJumping && Math.abs(this.airHeight - this.jumpStartY) >= this.jumpHeight) {
        this.fallVel = 0;
        this.jumpAccel = 0;
        this.isJumping = false;
      }
      if (this.attackState === '无' && !this.isJumping && this.specialForm === '暂无') {
        this.land();
      }
    } else {
      if (this.isDashing) this.isDashing = false;
      if (this.isSpeedOverride) this.stopSpeedOverride();
    }

    if (this.attackState === '无' || this.attackState === '替身') {
      if (this.isSpeedOverride) this.stopSpeedOverride();
    }

    // Knockback motion (runs regardless of hitState)
    if (this.isKnockedBack && !this.isFrozen) {
      if (this.dashSpeedX > 0) {
        this.baseX += this.dashDirX * this.dashSpeedX * dt;
        this.dashSpeedX -= this.dashDrag * dt * CHAR_DEFAULTS.DASH_DRAG_MULT;
        if (this.dashSpeedX < 0) this.dashSpeedX = 0;
      }
      if (this.dashSpeedX <= 0 && this.storedKbSpeed === 0) {
        this.isKnockedBack = false;
      }
    }

    // Clamp to arena bounds [-15, 15] x [-5, 1]
    this.baseX = clamp(this.baseX, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
    this.baseY = clamp(this.baseY, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
  }

  _updateAirborneAndFollow(dt, world) {
    if (!this.isFrozen) {
      if (this.hitState !== '无') {
        if (this.hitState === '浮空') {
          this.fallVel += this.fallAccel * dt;
          this.airHeight += this.fallVel * dt;

          if (this.airHeight <= 0.0 && this.fallVel < 0.0) {
            this.bounceVel = this.fallVel * CHAR_DEFAULTS.BOUNCE_FACTOR;
            this.fallVel = 0.0;
            this.airHeight = 0.0;

            if (this.forceBounce || (this.canBounce && this.airProtLevel < 2 && !this.isSuperArmor)) {
              // Bounce!
              this.fallVel = -this.bounceVel;
              this.canBounce = false;
              this.forceBounce = false;
              this.playHitAnim('弹地');
              world.spawnDust('land', this.baseX, this.baseY, this.facing);
            } else {
              // Enter 躺地
              this.playHitAnim('躺地');
              this.hitState = '躺地';
              world.spawnDust('land', this.baseX, this.baseY, this.facing);
              if (this.isFirstLaunch || this.otgProtValue < 0.1 * this.firstLaunchHp) {
                this.lyingTimer = 0.5;
              } else if (this.otgProtValue < 0.2 * this.firstLaunchHp) {
                this.lyingTimer = 0.3;
              } else {
                this.lyingTimer = 0.1;
              }
            }
          }
        }
      } else if (this.isJumping) {
        this.fallVel += this.jumpAccel * dt;
        this.airHeight += this.fallVel * dt;
        if (this.airHeight <= 0.0 && this.fallVel < 0.0) {
          this.fallVel = 0.0;
          this.airHeight = 0.0;
          this.isJumping = false;
        }
      }
    }

    // Adsorption (runs even during hitstop)
    if (this.isAdsorbed && this.adsorbTimer > 0) {
      this.adsorbTimer -= dt;
      if (this.hitState !== '抓取' && this.armorLevel < 3) {
        const dx = this.adsorbTargetX - this.baseX;
        const dy = this.adsorbTargetY - this.baseY;
        const dist = Math.hypot(dx, dy);
        const step = this.adsorbSpeed * dt;
        if (dist <= step || dist < 1e-4) {
          this.baseX = this.adsorbTargetX;
          this.baseY = this.adsorbTargetY;
        } else {
          this.baseX += (dx / dist) * step;
          this.baseY += (dy / dist) * step;
        }
        this.baseX = clamp(this.baseX, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
        this.baseY = clamp(this.baseY, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
      }
      if (this.armorLevel >= 3 || this.adsorbTimer <= 0) {
        this.isAdsorbed = false;
      }
    }

    // Detach after a break strike, even when the grab timer never expired.
    if(this.hitState!=='抓取' && (this.followGrabOwner||this.followGrabVfx)){
      this.followGrabOwner=this.followGrabVfx=null;
      this.followGrabTimer=this.grabTimer=0;
      this.grabTag='暂无';
    }
    // Follow-Grab tracking (runs even during hitstop)
    if (this.hitState === '抓取' && this.followGrabTimer > 0) {
      if (this.followGrabOwner) {
        if (this.followGrabOwner.hitState === '无' && !this.followGrabOwner.isDead) {
          this.baseX = clamp(this.followGrabOwner.baseX + this.followGrabOffsetX, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
          this.baseY = clamp(this.followGrabOwner.baseY, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
          this.airHeight = Math.max(0, this.followGrabOwner.airHeight + this.followGrabOffsetY);
        } else {
          // Grabber was interrupted -> release quickly
          this.followGrabOwner = null;
          this.followGrabTimer = 0;
          this.grabTimer = Math.min(this.grabTimer, 0.1);
        }
      } else if (this.followGrabVfx) {
        if (this.followGrabVfx.alive) {
          this.baseX = clamp(this.followGrabVfx.x + this.followGrabOffsetX, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
          this.baseY = clamp(this.followGrabVfx.y, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
          this.airHeight = Math.max(0, this.followGrabOffsetY);
        } else {
          this.followGrabVfx = null;
          this.followGrabTimer = 0;
          this.grabTimer = Math.min(this.grabTimer, 0.1);
        }
      }
    }
  }

  _updateTimers(dt, world) {
    // Stage guard timer
    if (this.stageGuardTimer > 0) {
      this.stageGuardTimer = Math.max(0, this.stageGuardTimer - dt);
    }

    // Self hitstop (only pauses animation)
    if (this.selfHitstopTimer > 0) {
      this.selfHitstopTimer -= dt;
      if (this.selfHitstopTimer <= 0) {
        this.selfHitstopTimer = 0;
        if (!this.isFrozen && !this.animFrozen) this.animSpeed = 1.0;
      }
    }

    // Target hitstop / time-stop (时停计时)
    if (this.isFrozen) {
      this.hitstopTimer -= dt;
      if (this.hitstopTimer <= 0) {
        this.hitstopTimer = 0;
        this.isFrozen = false;
        if (!this.animFrozen && this.selfHitstopTimer <= 0) this.animSpeed = 1.0;
        if (this.storedKbSpeed !== 0) {
          this.dashSpeedX = this.storedKbSpeed;
          this.storedKbSpeed = 0;
        }
      }
    }

    // Hit flash (0.3s)
    if (this.hitFlashTimer > 0) {
      this.hitFlashTimer -= dt;
      if (this.hitFlashTimer <= 0) {
        this.hitFlashTimer = 0;
        this.hitFlashColor = null;
        this.hitFlashAmount = 0;
      }
    }

    // Speed buffs/debuffs
    if (this.isSlowed && !this.isFrozen) {
      this.slowTimer -= dt;
      if (this.slowTimer <= 0) {
        this.extraSpeed += this.slowAccum;
        this.slowAccum = 0;
        this.slowTimer = 0;
        this.isSlowed = false;
      }
    }
    if (this.isHasted && !this.isFrozen) {
      this.hasteTimer -= dt;
      if (this.hasteTimer <= 0) {
        this.extraSpeed -= this.hasteAccum;
        this.hasteAccum = 0;
        this.hasteTimer = 0;
        this.isHasted = false;
      }
    }
    if (this.critBuffTimer > 0 && !this.isFrozen) {
      this.critBuffTimer -= dt;
      if (this.critBuffTimer <= 0) {
        this.critRate -= this.critBuffVal;
        this.critBuffVal = 0;
        this.critBuffTimer = 0;
      }
    }

    // Timed invincibility (无敌持续计时)
    if (this.isInvuln && this.invulnTimer > 0 && !this.isFrozen) {
      this.invulnTimer -= dt;
      if (this.invulnTimer <= 0) {
        this.invulnTimer = 0;
        this.invulnLayers -= 1;
        if (this.invulnLayers <= 0) {
          this.invulnLayers = 0;
          this.isInvuln = false;
          this.isVanished = false;
          this.baseAlpha = 1.0;
          if (this.subInvulnTimer <= 0) this.spriteAlpha = 1.0;
        }
      }
    }

    // Sub / Wakeup invincibility (替身无敌计时)
    if (this.isInvuln && this.subInvulnTimer > 0 && !world.battleTimeStop) {
      this.subInvulnTimer -= dt;
      if (this.subInvulnTimer <= 0) {
        this.subInvulnTimer = 0;
        this.invulnLayers -= 1;
        if (this.invulnLayers <= 0) {
          this.invulnLayers = 0;
          this.isInvuln = false;
          this.isVanished = false;
          this.spriteAlpha = 1.0;
          this.baseAlpha = 1.0;
        }
      }
    }

    // Hit states countdown (when !是否时停)
    if (this.hitState !== '无' && !this.isFrozen) {
      if (this.hitState === '僵直') {
        if (this.hitstunTimer > 0) {
          this.hitstunTimer -= dt;
          if (this.hitstunTimer <= 0) {
            this.hitstunTimer = 0;
            this.hitState = this.airHeight >= 0.3 ? '浮空' : '无';
          }
        } else {
          this.hitState = this.airHeight >= 0.3 ? '浮空' : '无';
        }
      } else if (this.hitState === '抓取') {
        if (this.grabTimer > 0) {
          this.grabTimer -= dt;
          if (this.grabTimer <= 0) {
            this.grabTimer = 0;
            this.followGrabTimer = 0;
            this.followGrabOwner = null;
            this.followGrabVfx = null;
            this.launch(2, 3.0, '空中受击1');
            this.playHitAnim('下落');
          }
        }
      } else if (this.hitState === '躺地') {
        if (this.lyingTimer > 0) {
          this.lyingTimer -= dt;
          if (this.lyingTimer <= 0) {
            this.lyingTimer = 0;
            this.playHitAnim('起身');
            this._onLyingEnd(world);
          }
        }
      }
    }

    // Batched cooldown refresh (every 0.1s when !战斗时停)
    if (!world.battleTimeStop) {
      this.cdTickAccum += dt;
      if (this.cdTickAccum >= CHAR_DEFAULTS.CD_TICK_INTERVAL) {
        const step = this.cdTickAccum;
        this.cdTickAccum = 0;
        this._refreshCooldowns(step, world);
      }
    }
  }

  _refreshCooldowns(step, world) {
    this.kit?.tickReserve?.(this,step,world.trainingInfiniteFire);
    if (world.trainingInfiniteFire) {
      this.cd.s1 = 0;
      this.cd.s2 = 0;
      this.cd.sub = 0;
      this.cd.scroll = 0;
      this.cd.summon = 0;
      this.ultPoints = this.maxUltPoints;
    } else {
      if (this.cd.sub > 0) this.cd.sub = Math.max(0, this.cd.sub - step);
      if (this.cd.s1 > 0) {
        this.cd.s1 = Math.max(0, this.cd.s1 - step);
        if (this.cd.s1 <= 0) this.s1Hit = false;
      }
      if (this.cd.s2 > 0) {
        this.cd.s2 = Math.max(0, this.cd.s2 - step);
        if (this.cd.s2 <= 0) this.s2Hit = false;
      }
      if (this.cd.ult > 0) this.cd.ult = Math.max(0, this.cd.ult - step);
      if (this.cd.scroll > 0) this.cd.scroll = Math.max(0, this.cd.scroll - step);
      if (this.cd.summon > 0) this.cd.summon = Math.max(0, this.cd.summon - step);
    }

    // Multi-stage timers (stage 3 ticks before stage 2, exact C# if/else)
    if (this.s1Stage3Timer > 0) this.s1Stage3Timer = Math.max(0, this.s1Stage3Timer - step);
    else if (this.s1Stage2Timer > 0) this.s1Stage2Timer = Math.max(0, this.s1Stage2Timer - step);

    if (this.s2Stage3Timer > 0) this.s2Stage3Timer = Math.max(0, this.s2Stage3Timer - step);
    else if (this.s2Stage2Timer > 0) this.s2Stage2Timer = Math.max(0, this.s2Stage2Timer - step);
  }

  _updateAnimationAndEvents(dt, world) {
    if (this.animFrozen || this.animSpeed <= 0) return;

    const tl = this.timelines[this.currentAnim];
    const dur = tl ? Math.max(0.05, tl.duration) : 0.6;
    const spd = (tl?.speed || 1.0) * this.animSpeed;

    const instance = this.playId;
    let remaining = dt * spd;
    // Advance to the boundary before wrapping. A callback can restart this very clip.
    do {
      const end = this.animTime + remaining;
      this.animTime = Math.min(dur, end);
      // The normalized recovery rule invokes endAttack at 99%. Dispatch its
      // equivalent terminal marker there, never advance a hit or a loop early.
      const events=tl?.events;
      if (!tl?.loop && this.attackState!=='无' && this.hitState==='无' &&
          end>=dur*.99 && events?.length===this.firedEventIdx+1 &&
          events[this.firedEventIdx].fn==='攻击结束') this.animTime=dur;
      while (this.firedEventIdx < (tl?.events?.length || 0)) {
        const ev = tl.events[this.firedEventIdx];
        if (ev.t > this.animTime + 1e-5) break;
        ++this.firedEventIdx;
        this._dispatchAnimEvent(ev, world);
        if (instance !== this.playId || this.animFrozen) return;
      }
      if (!tl?.loop || end < dur) break;
      remaining = end - dur;
      this.animTime = this.firedEventIdx = 0;
      ++this.animCycle;
    } while (remaining > 0);

    // Ranked 3900+ Boss Perk: Ultimate has ZERO hard recovery — freely cancelable into skills/attacks!
    if (
      this.rankedUltNoRecovery &&
      this.attackState === '奥义' &&
      this.hitState === '无' &&
      this.animTime >= Math.min(dur * 0.52, 1.25)
    ) {
      this.cancel.s1 = true;
      this.cancel.s2 = true;
      this.cancel.attack = true;
      this.cancel.item = true;
      this.cancel.combo = true;
      this.cancel.move = true;
    }

    // Preserve normalized recovery for completed non-loop clips, never skip a pending tail.
    if (!tl?.loop && (this.animTime >= dur ||
        (this.animTime >= dur * 0.99 && this.firedEventIdx >= (tl?.events?.length || 0)))) {
        if (this.currentAnim.includes('起身')) {
          this.playAnim('待机', 0);
          this.attackState = '无';
          this.hitState = '无';
        } else if (
          (this.currentAnim.includes('空中受击1') ||
            this.currentAnim.includes('空中受击2') ||
            this.currentAnim.includes('弹地')) &&
          this.hitState === '浮空'
        ) {
          this.playHitAnim('下落');
        } else if (this.attackState !== '无' && this.hitState === '无') {
          // Safety completion if clip ended after last event
          this.endAttack();
        }
    }
  }

  _dispatchAnimEvent(ev, world) {
    const fn = ev.fn;
    const pInt = ev.int || 0;
    if (fn === 'A动画事件') {
      const impulse=this.timelines[this.currentAnim]?.impulses?.[this.firedEventIdx-1];
      if(impulse)this.dashHorizontal(...impulse);
      if (this.kit?.onAnimEvent) this.kit.onAnimEvent(this, this.currentAnim, pInt, world);
    } else if (fn === '普攻下一段可接') {
      this.cancel.attack = pInt !== 0;
    } else if (fn === '后摇一技能可接') {
      this.cancel.s1 = pInt !== 0;
    } else if (fn === '后摇二技能可接') {
      this.cancel.s2 = pInt !== 0;
    } else if (fn === '后摇双技能可接') {
      this.cancel.s1 = pInt !== 0;
      this.cancel.s2 = pInt !== 0;
    } else if (fn === '后摇奥义可接') {
      this.cancel.ult = pInt !== 0;
    } else if (fn === '后摇秘卷通灵可接') {
      this.cancel.item = pInt !== 0;
    } else if (fn === '后摇可接') {
      const v = pInt !== 0;
      this.cancel.s1 = v;
      this.cancel.s2 = v;
      this.cancel.item = v;
      this.cancel.ult = v;
    } else if (fn === '前摇组合技可接') {
      this.cancel.combo = pInt !== 0;
    } else if (fn === '后摇移动可接') {
      if (pInt === 1 && this.stageGuardTimer <= 0) {
        this.cancel.move = true;
      } else if (pInt === 14 && this.stageGuardTimer <= 0) {
        // Note: in Unity clips like 白面具 一技能1段, int=14 is passed; allow move cancel on recovery
        this.cancel.move = true;
      }
    } else if (fn === '攻击结束') {
      this.endAttack();
    } else if (fn === '落地') {
      this.land();
    } else if (fn === '角色翻转') {
      this.flipFromInput();
    } else if (fn === '自身翻转') {
      this.flipSelf();
    } else if (fn === '急停') {
      this.hardStop();
    }
  }

  _updateArmorBase() {
    const clips = skillArmorClips[this.charId];
    if (clips && !this.isSuperArmor && !this.isShield && this.hitState === '无' && this.attackState !== '无') {
      if (clips.has(this.currentAnim)) this.armorLevel = 1;
      else if (/^普攻|^强化普攻/.test(this.currentAnim) ||
               (this.charId === 'jf_naruto' && this.currentAnim === '一技能滑普攻')) this.armorLevel = 0;
    }
    if (this.armorLevel >= 1 && !this.isSuperArmor && this.attackState === '无' && !this.isShield) {
      this.armorLevel = 0;
    }
    if (this.attackState === '秘卷' || this.attackState === '通灵') {
      this.armorLevel = 3;
    }
  }

  _maintainState(dt, world) {
    if (this.hp > this.maxHp) this.hp = this.maxHp;
    if (this.hp <= 0) {
      this.hp = 0;
      this._die(world);
      return;
    }
    if (this.energy > this.maxEnergy) this.energy = this.maxEnergy;
    if (this.energy < 0) this.energy = 0;
    this.ultPoints = clamp(this.ultPoints, 0, this.maxUltPoints);

    if (this.hitState !== '无' && this.attackState !== '无') {
      this.attackState = '无';
    }
    if (this.isShield && this.hitState !== '无') {
      this.endShield();
    }
    if (this.hitState !== '无' && this.isBlocking) {
      this.clearBlock();
    }

    // Super armor maintenance (状态维护)
    if (this.isSuperArmor && !this.isFrozen && this.armorUseGuardTimer >= 0) {
      this.armorUseGuardTimer -= dt;
    }
    if (this.superArmorTimer > 0 && this.isSuperArmor && !this.isFrozen) {
      if (this.armorLevel < 2) this.armorLevel = 2;
      else if (this.armorLevel >= 3 && this.armorUseGuardTimer <= 0) {
        this.endSuperArmor();
        return;
      }
      this.superArmorTimer -= dt;
      if (this.superArmorTimer <= 0) {
        this.endSuperArmor();
      }
    }
  }

  // ==================== ANIMATION & STATE TRANSITIONS ====================
  playAnim(animName, startFrame = 0) {
    ++this.playId;
    this.animCycle = 0;
    this.currentAnim = animName;
    const tl = this.timelines[animName];
    let t0 = 0;
    if (startFrame > 0 && tl) {
      // Exact Unity frame jump: (frame / sampleRate)
      const fps = tl.sampleRate || 30;
      t0 = Math.min(tl.duration * 0.98, startFrame / fps);
    }
    this.animTime = t0;
    this.firedEventIdx = 0;
    if (tl && tl.events && t0 > 0) {
      while (this.firedEventIdx < tl.events.length && tl.events[this.firedEventIdx].t < t0) {
        this.firedEventIdx += 1;
      }
    }
  }

  playHitAnim(animName) {
    this.playAnim(animName, 0);
  }

  // 攻击转阶段 (3-arg flips, 4-arg with flip=false does NOT flip)
  enterAttackStage(stateName, animName, startFrame = 0, allowFlip = true, world = null) {
    this.stageGuardTimer = CHAR_DEFAULTS.STAGE_GUARD_TIME;
    this.attackState = stateName;
    this.cancel.attack = false;
    this.cancel.move = false;
    this.cancel.s1 = false;
    this.cancel.s2 = false;
    this.cancel.combo = false;
    this.cancel.ult = false;
    this.cancel.item = false;
    this.isDashing = false;
    this.playAnim(animName, startFrame);
    if (allowFlip) {
      this.flipFromInput();
      if (world && this.aiFaceLockTarget) {
        const dx = this.aiFaceLockTarget.baseX - this.baseX;
        if (Math.abs(dx) > 0.05) this.setFacing(dx > 0 ? 1 : -1);
      }
    }
  }

  endAttack() {
    this.cancel.move = false;
    if (this.attackState !== '无' && this.stageGuardTimer <= 0) {
      this.cancel.attack = false;
      this.cancel.s1 = false;
      this.cancel.s2 = false;
      this.cancel.combo = false;
      this.cancel.ult = false;
      this.cancel.item = false;
      this.armorLevel = this.isSuperArmor ? (this.isShield ? 3 : 2) : 0;
      this.attackState = '无';
    }
  }

  // ==================== COOLDOWNS & RESOURCES ====================
  setCooldown(type, seconds) {
    if (type === '一技能') {
      this.s1Hit=false;
      const v = Math.max(seconds * (1.0 - this.s1CdReduce) - (this.rankedCdBonus || 0), 0.5);
      this.cd.s1 = v;
      this.cdMax.s1 = v;
    } else if (type === '二技能') {
      this.s2Hit=false;
      const v = Math.max(seconds * (1.0 - this.s2CdReduce) - (this.rankedCdBonus || 0), 0.5);
      this.cd.s2 = v;
      this.cdMax.s2 = v;
    } else if (type === '奥义') {
      this.cd.ult = clamp(seconds, 0.2, 99.0);
    } else if (type === '替身') {
      this.cd.sub = clamp(seconds, 0.5, 99.0);
      this.cdMax.sub = this.cd.sub;
    } else if (type === '秘卷') {
      this.cd.scroll = clamp(seconds, 0.2, 99.0);
      this.cdMax.scroll = this.cd.scroll;
    } else if (type === '通灵') {
      this.cd.summon = Math.max(seconds - this.summonCdReduce, 0.5);
      this.cdMax.summon = this.cd.summon;
    }
  }

  changeUltPoints(delta) {
    if (this.hitState === '死亡' || this.hp <= 0) return;
    this.ultPoints = clamp(this.ultPoints + delta, 0, this.maxUltPoints);
  }

  resetCooldownsAndHeal() {
    this.kit?.tickReserve?.(this,0,true);
    this.hp = this.maxHp;
    this.hpTrail = this.maxHp;
    this.cd.sub = 0;
    this.cd.s1 = 0;
    this.cd.s2 = 0;
    this.cd.scroll = 0;
    this.cd.summon = 0;
    this.cd.ult = 0;
    this.ultPoints = this.maxUltPoints;
    this.summonUsedCount = 0;
    this.summonUsesLeft = this.summonUsesMax;
    this.summonKey = this.summonQueue[0] || this.summonKey;
    this._resetProtection();
  }

  // ==================== MOVEMENT HELPERS ====================
  stopAtOpponent(world, lane) {
    if (!this.isDashing || this.dashDirX !== this.facing) return;
    const foe = world.findNearestEnemy(this);
    if (!foe || foe.isDead || foe.isInvuln) return;
    const x = foe.stepStartX ?? foe.baseX, y = foe.stepStartY ?? foe.baseY;
    if (Math.abs(y - this.baseY) > lane || (x - this.dashStartX) * this.facing < 0 ||
        (x - this.baseX) * this.facing > 1.5) return;
    this.baseX = clamp(x - 1.5 * this.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
    this.hardStop();
  }

  dashHorizontal(dist, speed, drag) {
    this.isDashing = true;
    this.dashDirX = speed > 0 ? this.facing : -this.facing;
    this.dashSpeedX = Math.abs(speed);
    this.dashDrag = drag;
    this.dashDist = dist;
    this.dashStartX = this.baseX;
  }

  hardStop() {
    this.isDashing = false;
    this.dashSpeedX = 0;
    this.dashDrag = 0;
    this.dashDist = 0;
    this.dashStartX = this.baseX;
  }

  startSpeedOverride(vx, vy = vx) {
    this.isSpeedOverride = true;
    this.overrideSpeedX = vx;
    this.overrideSpeedY = vy;
  }

  stopSpeedOverride() {
    this.isSpeedOverride = false;
    this.overrideSpeedX = 0;
    this.overrideSpeedY = 0;
  }

  applySpeedBuff(ratio, duration) {
    const delta = this.moveSpeed * ratio;
    this.hasteAccum += delta;
    this.extraSpeed += delta;
    this.hasteTimer = duration;
    this.isHasted = true;
  }

  applyCritBuff(rateBonus, duration) {
    if (this.critBuffTimer > 0) {
      this.critRate -= this.critBuffVal;
    }
    this.critBuffVal = rateBonus;
    this.critRate += rateBonus;
    this.critBuffTimer = duration;
  }

  jump(height, vel, accel) {
    this.airHeight += 0.1;
    this.jumpHeight = height;
    this.jumpStartY = this.airHeight;
    this.isJumping = true;
    this.fallVel = vel;
    this.jumpAccel = accel;
  }

  hover(yOffset) {
    this.jumpAccel = 0;
    this.fallVel = 0;
    this.isJumping = true;
    this.airHeight = yOffset;
  }

  land() {
    this.isJumping = false;
    this.fallVel = 0;
    this.jumpAccel = 0;
    this.airHeight = 0;
  }

  teleportX(d1) {
    this.baseX = clamp(this.baseX + d1 * this.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
  }

  teleport4Way(d0, d1, d2) {
    if (this.inputDir.x !== 0 || this.inputDir.y !== 0) {
      if (this.inputDir.x !== 0) {
        this.baseX += d1 * this.facing;
        this.baseY += d2 * this.inputDir.y;
      } else {
        this.baseY += d2 * this.inputDir.y;
      }
    } else {
      this.baseX += d0 * this.facing;
      this.baseY += d2 * this.inputDir.y;
    }
    this.baseX = clamp(this.baseX, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
    this.baseY = clamp(this.baseY, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
  }

  // ==================== ARMOR, SHIELD & INVINCIBILITY ====================
  applySuperArmor(time) {
    this.armorUseGuardTimer = 0.5;
    this.superArmorTimer = time;
    this.isSuperArmor = true;
    if (this.armorLevel < 2) this.armorLevel = 2;
  }

  endSuperArmor() {
    if (this.armorLevel <= 2) {
      this.superArmorTimer = 0;
      if (!this.isBlocking) {
        this.isSuperArmor = false;
        this.armorLevel = 1;
      }
    } else {
      this.isSuperArmor = false;
      this.superArmorTimer = 0;
    }
  }

  startShield(dr) {
    if (this.hitState !== '无') return;
    this.isSuperArmor = true;
    this.isShield = true;
    this.armorLevel = 3;
    this.damageReduction = dr;
  }

  endShield() {
    this.isSuperArmor = false;
    this.isShield = false;
    this.armorLevel = 1;
    this.damageReduction = 0.0;
  }

  clearBlock() {
    if (this.superArmorTimer <= 0) this.isSuperArmor = false;
    this.isBlocking = false;
    this.blockCount = 0;
    this.blockDef = 1.0;
    if (this.armorLevel < 3 && !this.isShield) this.armorLevel = 1;
  }

  setInvuln(duration = null) {
    if (duration == null) {
      if (this.isInvuln) this.invulnLayers += 1;
      else {
        this.invulnLayers = 1;
        this.isInvuln = true;
      }
    } else {
      if (this.isInvuln) {
        if (this.invulnTimer <= 0) this.invulnLayers += 1;
        this.invulnTimer = duration;
      } else {
        this.invulnLayers = 1;
        this.isInvuln = true;
        this.invulnTimer = duration;
      }
    }
    if (this.isVanished) {
      this.baseAlpha = 1.0;
      this.isVanished = false;
    }
  }

  setVanish(duration = null) {
    this.setInvuln(duration);
    this.isVanished = true;
    this.baseAlpha = 0.0;
  }

  endInvuln() {
    this.invulnLayers -= 1;
    if (this.invulnLayers <= 0) {
      this.invulnTimer = 0;
      this.isInvuln = false;
      this.invulnLayers = 0;
      this.isVanished = false;
      this.baseAlpha = 1.0;
      if (this.subInvulnTimer <= 0) this.spriteAlpha = 1.0;
    }
  }

  // ==================== HIT REACTIONS & PROTECTION ====================
  _resetProtection() {
    this.isFirstLaunch = true;
    this.canBounce = true;
    this.forceBounce = false;
    this.protDr = 0.0;
    this.airProtValue = 0;
    this.otgProtValue = 0;
    this.airProtLevel = 0;
  }

  _onLyingEnd(world) {
    this.invulnLayers = 1;
    this.isInvuln = true;
    this.isAdsorbed = false;
    this.isDashing = false;
    this.isKnockedBack = false;
    this.isJumping = false;
    this.invulnTimer = 0.0;
    this.subInvulnTimer = this.wakeInvulnTime;
    this.attackState = '起身';
    this.hitState = '无';
    this.cancel.attack = false;
    this.cancel.move = false;
    this.cancel.s1 = false;
    this.cancel.s2 = false;
    this.cancel.ult = false;
    this.cancel.item = false;
    this.spriteAlpha = 0.5;
    this._resetProtection();
    world.onComboReset?.(this.team);
  }

  updateProtection(dmg, world) {
    if (world?.trainingNoProt) {
      this.protDr = 0;
      this.airProtLevel = 0;
      this.fallAccel = CHAR_DEFAULTS.BASE_GRAVITY;
      return;
    }
    if (this.hitState === '浮空' || (this.hitState === '抓取' && this.airHeight > 0.1)) {
      this.airProtValue += dmg;
    }
    if (this.hitState === '躺地') {
      this.otgProtValue += dmg;
    }
    this.airProtLevel = Math.floor((10.0 * this.airProtValue) / this.maxHp);
    this.fallAccel = -(29.0 + this.airProtLevel * 1.0);
    this.protDr = this.airProtLevel >= 3 ? this.airProtLevel * 0.04 : 0.0;
  }

  applyDamage(...args) {
    return this.resolveDamage(...args).damage;
  }

  resolveDamage(rawDmg, attackerCritRate, attackerCritMult, extraBonus, isUltDamage, attacker, world) {
    if (this.isDead || this.hitState === '死亡' || this.hp <= 0 || !world.isFighting || this.isInvuln) {
      return { accepted:false, kind:'rejected', damage:0, hpDelta:0, killed:false, allowReaction:false, credit:false };
    }
    const before = this.hp;

    const roll = world.rng.rangeInt(0, 100); // 0..99
    const critDisabled = world.mode === 'training' && world.trainingNoCrit;
    const isCrit = roll <= attackerCritRate && !critDisabled;
    const mult = clamp(1.0 + extraBonus, 0.0, 99.0);
    const protMult = isUltDamage ? 1.0 : 1.0 - this.protDr;

    let dmg = 0;
    if (!isCrit) {
      const def = this.blockDef + this.extraDef || 1.0;
      dmg = Math.trunc((rawDmg * mult * (1.0 - this.damageReduction) * protMult) / def);
    } else {
      const def = Math.max(0.1, this.blockDef + this.extraDef);
      dmg = Math.trunc((rawDmg * attackerCritMult * mult * (1.0 - this.damageReduction) * protMult) / def);
    }
    dmg = Math.max(0, dmg);

    this.updateProtection(dmg, world);
    this.hp = Math.max(0, this.hp - dmg);
    const lost=before-this.hp;
    if(lost>0){
      this.kit?.onHealthLoss?.(this,lost);
      if(attacker && attacker!==this)attacker.kit?.onHealthLoss?.(attacker,lost);
    }
    this.lastHitByUlt = Boolean(isUltDamage || (attacker && attacker.attackState.includes('奥义')));
    if (attacker) {
      this.lastAttacker = attacker;
      attacker.stats.actualDamage = (attacker.stats.actualDamage || 0) + lost;
      if (lost > 0) attacker.stats.damagingHits = (attacker.stats.damagingHits || 0) + 1;
      attacker.stats.damageDealt += dmg;
      attacker.stats.hitsLanded += 1;
    }

    const jitterX = isCrit ? 0 : world.rng.rangeFloat(-1.0, 1.0);
    const jitterY = isCrit ? 0 : world.rng.rangeFloat(-0.5, 0.5);
    if(dmg>0)world.spawnDamageText(this.baseX + jitterX, this.bodyY + 3.5 + jitterY, dmg, isCrit);

    if (this.hp <= 0) {
      this._die(world);
    }
    return {
      accepted:true, kind:this.isDead ? 'kill' : dmg ? 'damage' : 'zero',
      damage:dmg, hpDelta:this.hp - before, killed:this.isDead,
      allowReaction:!this.isDead, credit:true,
    };
  }

  applyHitstun(power, duration, animName) {
    if (this.canStandUp) this.canStandUp = false;
    if (duration <= 0 || power < this.armorLevel) return;
    this.hitstunTimer = duration;
    this.hitState = '僵直';
    this.playHitAnim(animName);
  }

  launch(power, force, animName) {
    if (this.canStandUp && this.hitState !== '抓取') this.canStandUp = false;
    if (power < this.armorLevel) return;
    this.hitState = '浮空';
    this.canBounce = true;
    this.playHitAnim(animName);
    this.airHeight += force / 10.0;
    this.fallVel = force;
    if (this.isFirstLaunch) {
      this.firstLaunchHp = this.hp;
      this.isFirstLaunch = false;
    }
  }

  floatTo(power, height, animName) {
    if (power < this.armorLevel) return;
    if (this.canStandUp) this.canStandUp = false;
    this.hitState = '浮空';
    this.canBounce = true;
    this.playHitAnim(animName);
    this.airHeight = height;
    this.fallVel = 0.0;
    if (this.isFirstLaunch) {
      this.firstLaunchHp = this.hp;
      this.isFirstLaunch = false;
    }
  }

  slamDown(power, force, animName) {
    if (this.canStandUp && this.hitState !== '抓取') this.canStandUp = false;
    if (power < this.armorLevel) return;
    this.hitState = '浮空';
    this.forceBounce = true;
    this.canBounce = true;
    this.playHitAnim(animName);
    this.fallVel = -2.5 * force;
    if (this.isFirstLaunch) {
      this.firstLaunchHp = this.hp;
      this.isFirstLaunch = false;
    }
  }

  grabFixed(height, animName, duration, grabTag, grabDir) {
    if (this.armorLevel > 2 || duration <= 0) return;
    this.followGrabOwner = null;
    this.followGrabVfx = null;
    this.followGrabTimer = 0;
    this.grabTimer = duration;
    this.hitState = '抓取';
    this.canStandUp = true;
    this.grabTag = grabTag;
    this.canBounce = true;
    this.playHitAnim(animName);
    this.airHeight = height;
    if (grabDir === 1) this.facing = -1;
    else if (grabDir === -1) this.facing = 1;
    this.fallVel = 0.0;
  }

  grabFollow(ownerChar, ownerVfx, animName, duration, grabTag, grabDir, offsetX, offsetY) {
    if (this.armorLevel > 2 || duration <= 0) return;
    this.followGrabOwner = ownerVfx ? null : ownerChar;
    this.followGrabVfx = ownerVfx || null;
    this.followGrabOffsetX = offsetX;
    this.followGrabOffsetY = offsetY;
    this.grabTimer = duration;
    this.followGrabTimer = Math.max(0.05, duration - 0.05);
    this.hitState = '抓取';
    this.canStandUp = true;
    this.grabTag = grabTag;
    this.canBounce = true;
    this.playHitAnim(animName);
    if (ownerVfx) {
      this.baseX = clamp(ownerVfx.x + offsetX, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
      this.baseY = clamp(ownerVfx.y, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
      this.airHeight = Math.max(0, offsetY);
    }
    if (grabDir === 1) this.facing = -1;
    else if (grabDir === -1) this.facing = 1;
    this.fallVel = 0.0;
  }

  applyKnockback(type, power, dir, speed, drag) {
    if (power < this.armorLevel) return;
    if (type === '水平击退') {
      this.isDashing = false;
      this.dashSpeedX = 0;
      this.dashDirX = dir;
      this.dashDrag = this.hitState === '浮空' ? drag * CHAR_DEFAULTS.AIR_KB_DRAG_MULT : drag;
      if (this.isFrozen) {
        this.dashSpeedX = 0;
        this.storedKbSpeed = speed;
      } else {
        this.dashSpeedX = speed;
      }
      this.isKnockedBack = true;
    } else if (type === '停止' || type === '急停') {
      this.isDashing = false;
      this.isKnockedBack = false;
      this.dashDrag = 0;
      this.dashSpeedX = 0;
      this.storedKbSpeed = 0;
    }
  }

  applyAdsorb(power, type, targetX, targetY, duration, speed) {
    if (power < this.armorLevel || !type || type === '暂无') return;
    if (type === '水平吸附') {
      this.adsorbTargetX = targetX;
      this.adsorbTargetY = this.baseY;
      this.adsorbSpeed = speed;
      this.adsorbTimer = duration;
      this.isAdsorbed = true;
    } else if (type === '中心吸附') {
      this.adsorbTargetX = targetX;
      this.adsorbTargetY = targetY;
      this.adsorbSpeed = speed;
      this.adsorbTimer = duration;
      this.isAdsorbed = true;
    }
  }

  applyHitstop(t) {
    if (t <= 0) return;
    if (!this.isFrozen) {
      this.isFrozen = true;
      this.animSpeed = 0;
      this.hitstopTimer = t;
    } else if (t > this.hitstopTimer) {
      this.hitstopTimer = t;
    }
  }

  applySelfHitstop(t) {
    if (t <= 0) return;
    this.selfHitstopTimer = Math.max(this.selfHitstopTimer, t);
    this.animSpeed = 0;
  }

  applyHitFlash(filterName) {
    const map = {
      闪白: { color: '#ffffff', amount: 0.7 },
      闪红: { color: '#ef4444', amount: 0.7 },
      闪蓝: { color: '#38bdf8', amount: 0.7 },
      闪黑: { color: '#111827', amount: 0.95 },
      闪黄: { color: '#fde047', amount: 0.95 },
      闪灰: { color: '#9ca3af', amount: 0.8 },
      闪绿: { color: '#22c55e', amount: 0.5 },
      闪紫: { color: '#a855f7', amount: 0.75 },
    };
    const cfg = map[filterName];
    if (!cfg) return;
    this.hitFlashTimer = CHAR_DEFAULTS.HIT_FLASH_TIME;
    this.hitFlashColor = cfg.color;
    this.hitFlashAmount = cfg.amount;
  }

  onHitBlockedAndCallback(world) {
    if (this.blockCount > 0 && this.isBlocking) {
      this.blockCount -= 1;
      if (this.blockCount <= 0) this.clearBlock();
    }
    if (this.kit?.onDamaged) this.kit.onDamaged(this, world);
  }

  // ==================== SUBSTITUTION (使用替身 / 替身) ====================
  useSub(world) {
    if (
      this.hitState === '抓取' ||
      this.hitState === '无' ||
      this.hitState === '死亡' ||
      this.isFrozen ||
      this.ultPoints < 1 ||
      this.cd.sub > 0
    ) {
      return false;
    }
    this.cd.sub = Math.max(0.5, this.subCooldownMax);
    this.cdMax.sub = this.cd.sub;
    this.ultPoints -= 1;
    this.stats.subsUsed += 1;

    this.isAdsorbed = false;
    this.isDashing = false;
    this.isKnockedBack = false;
    this.isJumping = false;
    this.invulnTimer = 0;
    this.invulnLayers = 1;
    this.isInvuln = true;
    this.subInvulnTimer = CHAR_DEFAULTS.WAKE_INVULN_TIME + this.subInvulnExtra;
    this.attackState = '替身';
    this.playHitAnim('替身');
    this.hitState = '无';
    this.cancel.attack = false;
    this.cancel.move = false;
    this.cancel.s1 = false;
    this.cancel.s2 = false;
    this.cancel.ult = false;
    this.cancel.item = false;
    this.spriteAlpha = 0.5;

    // Spawn substitution smoke + log at old position
    world.spawnPureVfx('fx_smoke_poof', this.baseX, this.baseY, this.facing, { scale: 1.15, logDecoy: true });
    world.playSfx('assets/audio/sfx_sub.mp3');
    world.onComboReset?.(this.team);

    this._resetProtection();

    // Exact displacement: find closest opposing character within X < 10.0 and |dY| <= 3.2
    let minDist = 100.0;
    let chosen = null;
    for (const enemy of world.getEnemiesOf(this)) {
      if (enemy.isDead) continue;
      const dx = Math.abs(enemy.baseX - this.baseX);
      const dy = Math.abs(enemy.baseY - this.baseY);
      if (dx <= minDist && dy <= CHAR_DEFAULTS.SUB_DETECT_RANGE_Y) {
        minDist = dx;
        chosen = enemy;
      }
    }
    if (chosen && minDist < CHAR_DEFAULTS.SUB_DETECT_RANGE_X) {
      this.baseX = clamp(chosen.baseX - chosen.facing * CHAR_DEFAULTS.SUB_BEHIND_OFFSET, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
      this.baseY = clamp(chosen.baseY, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
      this.airHeight = 0;
      this.facing = chosen.facing;
    } else {
      this.airHeight = 0;
    }
    return true;
  }

  // ==================== DEFAULT ACTION DISPATCH ====================
  useAttack(world, ctx = {}) {
    if (this.hitState !== '无' || this.isFrozen) return false;
    return this.kit?.useAttack ? this.kit.useAttack(this, world, ctx) : false;
  }

  useSkill1(world, ctx = {}) {
    if (this.hitState !== '无' || this.isFrozen) return false;
    return this.kit?.useSkill1 ? this.kit.useSkill1(this, world, ctx) : false;
  }

  useSkill2(world, ctx = {}) {
    if (this.hitState !== '无' || this.isFrozen) return false;
    return this.kit?.useSkill2 ? this.kit.useSkill2(this, world, ctx) : false;
  }

  useSubSkill1(world, ctx = {}) {
    if (this.hitState !== '无' || this.isFrozen) return false;
    return this.kit?.useSubSkill1 ? this.kit.useSubSkill1(this, world, ctx) : false;
  }

  useComboShortcut(world) {
    if (this.hitState !== '无' || this.isFrozen) return false;
    return this.kit?.useComboShortcut ? this.kit.useComboShortcut(this, world) : false;
  }

  useUlt(world, ctx = {}) {
    if(this.kit?.dragonUlt?.(this,world,ctx))return true;
    if(this.charId==='madara' && this.kitState.susano)return false;
    if (this.kit?.useUlt) return this.kit.useUlt(this, world, ctx);
    // Video variant: four orbs can break an ordinary hit reaction, never a
    // grab, knockdown, or ultimate. A buffered tap survives normal hitstop.
    const escape=this.charId==='madara' && this.ultPoints>=4 && !this.lastHitByUlt &&
      (this.hitState==='僵直'||this.hitState==='浮空') && !this.isDead && this.hp>0;
    if (
      this.ultPoints < this.ultUnlockPoints ||
      (!escape && (this.hitState !== '无' || (this.attackState !== '无' && !this.cancel.ult))) ||
      this.isFrozen
    ) {
      return false;
    }
    if(escape){
      this.hitState='无';this.hitstunTimer=0;
      this.isAdsorbed=this.isKnockedBack=this.canStandUp=false;
      this.hardStop();this.storedKbSpeed=0;
      this._resetProtection();world.onComboReset?.(this.team);
    }
    this.enterAttackStage('奥义', '奥义', 0, true, world);
    this.ultPoints = 0;
    this.land();
    this.armorLevel = 3;
    this.stats.ultsUsed += 1;
    world.triggerUltCutin(this);
    return true;
  }

  useScroll(world) {
    if (['豪火矢','风杀阵'].includes(this.scrollKey)&&!world.arenaItems?.[this.scrollKey])return false;
    if (this.scrollKey === '查克拉' && this.ultPoints >= this.maxUltPoints) return false;
    if (this.kit?.useScroll) {
      const handled = this.kit.useScroll(this, world);
      if (handled !== null) return handled;
    }
    if (
      this.hitState !== '无' ||
      (this.attackState !== '无' && !this.cancel.item) ||
      this.cd.scroll > 0 ||
      this.isFrozen
    ) {
      return false;
    }
    this.enterAttackStage('秘卷', '秘卷通灵', 0, true, world);
    this.armorLevel = 3;
    this.land();
    this.hardStop();
    return world.castScroll(this, this.scrollKey);
  }

  useSummon(world) {
    if (
      this.hitState !== '无' ||
      (this.attackState !== '无' && !this.cancel.item) ||
      this.cd.summon > 0 ||
      this.summonUsesLeft <= 0 ||
      this.isFrozen
    ) {
      return false;
    }
    const castKey = this.summonQueue[this.summonUsedCount] || this.summonKey;
    if (['鲨鱼','蛤蟆仙人'].includes(castKey)&&!world.arenaItems?.[castKey])return false;
    if (castKey === '蛞蝓' && (this.hp >= this.maxHp || this.hp <= 0)) return false;
    this.summonUsedCount += 1;
    this.summonUsesLeft = Math.max(0, this.summonUsesMax - this.summonUsedCount);
    if (this.summonUsedCount < this.summonQueue.length) {
      this.summonKey = this.summonQueue[this.summonUsedCount];
    }
    this.enterAttackStage('通灵', '秘卷通灵', 0, true, world);
    this.armorLevel = 3;
    this.land();
    this.hardStop();
    return world.castSummon(this, castKey);
  }

  _die(world) {
    if (this.isDead) return;
    this.isDead = true;
    this.hitState = '死亡';
    this.followGrabOwner=this.followGrabVfx=null;
    this.grabTag='暂无';this.grabTimer=0;
    this.attackState = '无';
    this.isKnockedBack = false;
    this.isDashing = false;
    this.airHeight = 0;
    this.spriteAlpha = 0.7;
    this.playHitAnim('死亡');
    world.onCharacterDeath?.(this);
  }
}


  /* ===== src/engine/world.js ===== */
/* src/engine/world.js */

/**
 * 《HTML火影1.0》Exact Battle World (`战斗通用事件` + `镜头跟随脚本`)
 * Coordinates characters, HitboxEntity, EffectEntity, PureVfx, Camera, ScreenShake,
 * TimeStop, DamageText, ComboCounters, Subtitles, and Scrolls/Summons.
 */



// Exact screen shake keyframe tables from 战斗通用事件_屏幕抖动
const SHAKE_SEQUENCES = {
  单次: {
    0: [{ zoom: 0.98, t: 0.015 }],
    1: [{ zoom: 0.96, t: 0.02 }],
    2: [{ zoom: 0.93, t: 0.036 }],
    3: [{ zoom: 0.90, t: 0.054 }],
  },
  两次: {
    1: [{ zoom: 0.92, t: 0.036 }, { zoom: 1.0, t: 0.017 }, { zoom: 0.92, t: 0.036 }, { zoom: 1.0, t: 0.017 }],
    2: [{ zoom: 0.87, t: 0.045 }, { zoom: 1.0, t: 0.034 }, { zoom: 0.92, t: 0.034 }],
    3: [{ zoom: 0.83, t: 0.054 }, { zoom: 1.0, t: 0.045 }, { zoom: 0.87, t: 0.034 }],
  },
  定格: {
    1: [{ zoom: 0.80, t: 0.072 }, { zoom: 1.0, t: 0.072 }, { zoom: 0.90, t: 0.054 }],
    2: [{ zoom: 0.70, t: 0.090 }, { zoom: 1.0, t: 0.072 }, { zoom: 0.80, t: 0.072 }, { zoom: 0.75, t: 0.054 }, { zoom: 1.0, t: 0.051 }, { zoom: 0.90, t: 0.054 }],
    3: [{ zoom: 0.65, t: 0.108 }, { zoom: 1.0, t: 0.085 }, { zoom: 0.80, t: 0.072 }, { zoom: 0.75, t: 0.054 }, { zoom: 1.0, t: 0.034 }, { zoom: 0.90, t: 0.054 }],
  },
  上下: {
    1: [{ dy: 0.30, t: 0.025 }, { dy: -0.30, t: 0.025 }, { dy: -0.20, t: 0.025 }, { dy: 0.20, t: 0.025 }],
    2: [{ dy: 0.40, t: 0.035 }, { dy: -0.40, t: 0.035 }, { dy: -0.25, t: 0.030 }, { dy: 0.25, t: 0.030 }],
    3: [{ dy: 0.50, t: 0.050 }, { dy: -0.50, t: 0.050 }, { dy: -0.35, t: 0.040 }, { dy: 0.35, t: 0.040 }],
  },
};

class BattleWorld {
  constructor(opts) {
    this.timelines = opts.timelines || { characters: {}, vfx: {} };
    this.mode = opts.mode || 'training'; // 'training' | '1v1_ai' | '1v1_pvp' | '3v3_ai' | '3v3_pvp'
    this.stageId = opts.stageId || 'konoha';
    this.rng = createRng(opts.seed ?? 20261215);
    this.playSfxCb = opts.playSfx || (() => {});
    this.onDeathCb = opts.onDeath || null;

    this.characters = [];
    this.hitboxes = [];
    this.boxSerial=0;
    this.effects = [];
    this.pureVfx = [];
    this.damageTexts = [];
    this.subtitles = [];

    this.isFighting = true;
    this.roundTimer = WORLD.ROUND_SECONDS;
    this.battleElapsed = 0;
    this.stepIndex = 0;
    this.traceHit = null; // Optional local diagnostics, never used for simulation.

    // Battle time-stop (奥义/反弹时停)
    this.battleTimeStop = false;
    this.timeStopTimer = 0;

    // Training mode toggles (演练模式)
    this.trainingInfiniteFire = Boolean(opts.trainingInfiniteFire);
    this.trainingNoProt = Boolean(opts.trainingNoProt);
    this.trainingNoCrit = Boolean(opts.trainingNoCrit);
    this.trainingAiEnabled = Boolean(opts.trainingAiEnabled);

    // Combo counters (keyed by attacker slot 'p1' | 'p2')
    this.combos = {
      p1: { count: 0, timer: 0 },
      p2: { count: 0, timer: 0 },
    };

    // Camera state (镜头跟随脚本)
    this.camera = {
      x: 0.0,
      y: WORLD.CAMERA_MIN_Y,
      orthoSize: WORLD.CAMERA_ORTHO_SIZE,
      zoomScale: 1.0,
      closeup: false,
      closeupNoClamp: false,
      closeupTargetX: 0,
      closeupTargetY: 2.0,
      closeupSpeed: 20,
      closeupTimer: 0,
      closeupZoom: 1.0,
      closeupZoomSpeed: 20,
      shakeZoom: 1.0,
      shakeY: 0.0,
      zoomShakeQueue: [],
      yShakeQueue: [],
      radialBlurTimer: 0,
      radialBlurStrength: 0,
    };

    // Global visual overlays (Kamui Space, Ult cut-in banner, Fullscreen Ult Finisher `奥义终结`, Round Intro 1s Countdown, KO Banner, Screen flash)
    this.kamuiSpaceActive = false;
    this.screenFlash = { timer: 0, maxTimer: 0, color: '#ffffff', alpha: 0 };
    this.ultBanner = null; // { name, charName, cutin, team, elapsed, duration }
    this.ultFinisher = null; // { killerChar, victimChar, artPath, quote, isLowHp, elapsed, duration, shattered }
    this.roundIntro = null; // { phase: 'countdown'|'fight', round, timer, duration, fightElapsed, fightDuration }
    this.koBanner = null; // { elapsed, duration, text }
  }

  startRoundIntro(roundNum = 1, countdownSeconds = 1.0) {
    this.isFighting = false;
    this.roundIntro = {
      phase: 'countdown',
      round: roundNum,
      timer: countdownSeconds,
      duration: countdownSeconds,
      fightElapsed: 0,
      fightDuration: 1.35,
    };
    this.playSfx('assets/audio/sfx_battle_ready.mp3', 'voice');
  }

  triggerKoBanner(text = '胜负已分') {
    this.koBanner = { elapsed: 0, duration: 1.6, text };
  }

  invalidateTrainingEntities(owner = null) {
    for (const list of [this.effects, this.hitboxes]) {
      for (const item of list) {
        if (!owner || item.owner === owner) item.alive = false;
      }
    }
    this.effects = this.effects.filter(fx => fx.alive);
    this.hitboxes = this.hitboxes.filter(box => box.alive);
    if (owner) return;
    this.pureVfx.length = this.damageTexts.length = this.subtitles.length = 0;
    if(this.kamuiOwner)this.kamuiOwner.kitState.inKamuiSpace=false;
    this.kamuiOwner=null;
    this.kamuiSpaceActive = this.battleTimeStop = false;
    this.ultFinisher = this.ultBanner = this.koBanner = null;
    this.timeStopTimer = this.screenFlash.timer = 0;
    this.camera.zoomShakeQueue.length = this.camera.yShakeQueue.length = 0;
    this.restoreCamera();
    for (const combo of Object.values(this.combos)) combo.count = combo.timer = 0;
  }

  addCharacter(ch) {
    this.characters.push(ch);
  }

  getEnemiesOf(ch) {
    return this.characters.filter((c) => c.team !== ch.team);
  }

  findNearestEnemy(ch) {
    let best = null;
    let bestD = Infinity;
    for (const e of this.characters) {
      if (e.team === ch.team || e.isDead) continue;
      const d = Math.hypot(e.baseX - ch.baseX, e.baseY - ch.baseY);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    return best;
  }

  getVfxTimeline(key) {
    return this.timelines.vfx?.[key] || null;
  }

  // ==================== HITBOX & EFFECT SPAWNERS ====================
  _applyRankedSkillSweep(spec) {
    if (!spec?.owner?.rankedSkillGroundSweep) return spec;
    const lbl = spec.label || '';
    const isSkill =
      spec.orbType === '一技能' ||
      spec.orbType === '二技能' ||
      spec.orbType === '组合技' ||
      spec.orbType === '技能' ||
      lbl.includes('技能') ||
      lbl.includes('组合');
    if (!isSkill) return spec;
    const prevRange = Array.isArray(spec.airRange) ? spec.airRange : [0, 6.5];
    const hasGround = spec.vsGround && spec.vsGround.eff && spec.vsGround.eff !== '无' && spec.vsGround.eff !== '暂无';
    return {
      ...spec,
      airRange: [0, Math.max(prevRange[1] ?? 6.5, 6.5)],
      vsGround: hasGround ? spec.vsGround : { eff: '击飞', param: 11.5, anim: '空中受击1' },
    };
  }

  spawnAttackBox(spec) {
    const finalSpec = this._applyRankedSkillSweep(spec);
    const box = new HitboxEntity({ ...finalSpec, kind: 'attack' });
    box.serial=++this.boxSerial;
    box.sourceId=spec.ownerVfx?.sourceId??spec.owner.reviewId;
    box.sourcePlay=spec.owner.playId;
    box.sourceEvent=spec.owner.firedEventIdx-1;
    this.hitboxes.push(box);
    return box;
  }

  spawnGrabBox(spec) {
    const finalSpec = this._applyRankedSkillSweep(spec);
    const box = new HitboxEntity({ ...finalSpec, kind: 'grab' });
    box.serial=++this.boxSerial;
    box.sourceId=spec.ownerVfx?.sourceId??spec.owner.reviewId;
    box.sourcePlay=spec.owner.playId;
    box.sourceEvent=spec.owner.firedEventIdx-1;
    this.hitboxes.push(box);
    return box;
  }

  spawnEffect(opts) {
    const fx = new EffectEntity(opts);
    fx.sourceId=opts.owner?.reviewId;
    this.effects.push(fx);
    return fx;
  }

  spawnPureVfx(kind, x, y, facing = 1, extra = {}) {
    const item = {
      kind, // e.g. 'fire_pit', 'fire_pit_big', 'wind_field', 'kamui_in', 'kamui_out', 'summon_seal', 'fx_smoke_poof', 'land_dust', 'dash_dust', 'raijin_flash', 'raijin_mark', 'water_puddle', 'ult_bg', 'flash_filter', 'hit_spark'
      x,
      y,
      zOffset: extra.zOffset || 0,
      facing,
      scaleX: extra.scaleX ?? extra.scale ?? 1.0,
      scaleY: extra.scaleY ?? extra.scale ?? 1.0,
      duration: extra.duration ?? 0.6,
      elapsed: 0,
      atlasId: extra.atlasId || 'shared',
      animKey: extra.animKey || kind,
      unitySceneKey: extra.unitySceneKey || null,
      followChar: extra.followChar || null,
      followCamera: Boolean(extra.followCamera),
      logDecoy: Boolean(extra.logDecoy),
      rotation: extra.rotation || 0,
      color: extra.color || null,
      label: extra.label || null,
      alive: true,
    };
    this.pureVfx.push(item);
    return item;
  }

  spawnDust(type, x, y, facing) {
    if (type === 'land') {
      this.spawnPureVfx('fx_land_dust', x, y, facing, { atlasId: 'shared', animKey: 'fx_land_143', duration: 0.5, scale: 2.5 });
    } else {
      this.spawnPureVfx('fx_dash_dust', x, y, facing, { atlasId: 'shared', animKey: 'fx_dash_dust', duration: 0.4, scale: 1.0 });
    }
  }

  spawnHitSpark(vfxType, param, x, y, dir, weight = 0) {
    const colorMap = {
      斩击: '#fef08a',
      打击: '#fb923c',
      属性: param === 2 ? '#a3caff' : param === 3 ? '#57dbff' : param === 4 ? '#a855f7' : '#f97316',
      自定义: '#38bdf8',
    };
    const spark = this.spawnPureVfx('hit_spark', x, y, dir, {
      atlasId: 'shared',
      animKey: 'fx_hit_spark',
      duration: 0.28,
      scale: param >= 3 ? 1.3 : 1.0,
      rotation: this.rng.rangeFloat(0, Math.PI * 2),
      color: colorMap[vfxType] || '#fde047',
    });
    spark.impactKey = vfxType + param;
    spark.weight = weight;
    // Fade the previous contact at this point without shortening its simulation lifetime.
    for (const prev of this.pureVfx) {
      if (prev === spark || prev.kind !== 'hit_spark' || prev.facing !== dir ||
          prev.weight > weight || prev.fadeAt != null) continue;
      if (Math.abs(prev.x - x) < 1.6 && Math.abs(prev.y - y) < 1.6) prev.fadeAt = prev.elapsed;
    }
  }

  spawnDamageText(x, y, dmg, isCrit, isHeal = false) {
    // Separate simultaneous small numbers without changing combat RNG.
    if(!isHeal&&!isCrit)for(const prev of this.damageTexts){
      if(prev.elapsed<.15&&!prev.isHeal&&Math.abs(x-prev.x)<1.8&&Math.abs(y-prev.y)<.75)y=prev.y+.8;
    }
    this.damageTexts.push({
      x,
      y,
      dmg,
      isCrit,
      isHeal,
      elapsed: 0,
      duration: isCrit ? 0.85 : 0.65,
      vy: isCrit ? 2.8 : 2.1,
    });
  }

  showSubtitle(text, duration = 1.8) {
    this.subtitles.push({ text, elapsed: 0, duration });
    if (this.subtitles.length > 3) this.subtitles.shift();
  }

  triggerUltCutin(ch, customTitle = null, customCutin = null) {
    this.ultBanner = {
      name: customTitle || ch.config?.ultName || ch.config?.name || '奥义',
      charName: ch.config?.name || '',
      cutin: customCutin || ch.config?.cutin || ch.config?.portrait,
      team: ch.team,
      elapsed: 0,
      duration: ch.charId==='kurama' ? .46 : 1.4,
    };
    this.playSfx('assets/audio/sfx_ult_shatter.mp3');
  }

  triggerUltFinisher(killer, victim) {
    const finishers = killer.config?.finishers || [];
    let chosen = null;
    // Check character-specific Easter Egg finisher first (e.g. 秽土扉间终结鹰佐!)
    const easterEggs = killer.config?.easterFinishers || [];
    for (const egg of easterEggs) {
      if (egg.vs === victim?.charId) {
        chosen = egg;
        break;
      }
    }
    if (!chosen && finishers.length > 0) {
      chosen = this.rng.pick(finishers);
    }
    const isLowHp = killer.hp <= killer.maxHp * 0.2;
    this.ultFinisher = {
      killerSlot: killer.slot,
      killerName: killer.config?.name || killer.charId,
      artPath: chosen?.art || killer.config?.finisherArt || killer.config?.cutin,
      quote: chosen?.quote || '胜负已分！',
      isLowHp,
      elapsed: 0,
      duration: 3.9,
      done: false,
    };
    this.triggerScreenFlash('#ffffff', 0.85, 0.35);
    if (isLowHp) {
      this.playSfx('assets/audio/sfx_ult_shatter.mp3', 'sfx');
    } else {
      this.playSfx('assets/audio/sfx_start.mp3', 'sfx');
    }
    const voicePath = chosen?.voice || killer.config?.audio?.ult;
    if (voicePath) {
      this.playSfx(voicePath, 'voice');
    }
  }

  skipUltFinisher() {
    if (this.ultFinisher && this.ultFinisher.elapsed >= 0.85) {
      this.ultFinisher.elapsed = this.ultFinisher.duration;
      this.ultFinisher.done = true;
    }
  }

  triggerScreenFlash(color = '#ffffff', alpha = 0.6, duration = 0.22) {
    this.screenFlash = { timer: duration, maxTimer: duration, color, alpha };
  }

  triggerRadialBlur(strength = 3.0, duration = 0.5) {
    this.camera.radialBlurStrength = strength;
    this.camera.radialBlurTimer = Math.max(this.camera.radialBlurTimer, duration);
  }

  triggerTimeStop(caster, duration, extraFreeze = 0) {
    this.battleTimeStop = true;
    this.timeStopTimer = Math.max(this.timeStopTimer, duration);
    for (const enemy of this.getEnemiesOf(caster)) {
      if (!enemy.isDead) {
        enemy.applyHitstop(duration + extraFreeze);
      }
    }
  }

  triggerCameraCloseup(x, y, speed, duration, zoomScale, zoomSpeed, noClamp = false) {
    this.camera.closeup = true;
    this.camera.closeupNoClamp = noClamp;
    this.camera.closeupTargetX = x;
    this.camera.closeupTargetY = y;
    this.camera.closeupSpeed = speed;
    this.camera.closeupTimer = duration;
    this.camera.closeupZoom = zoomScale;
    this.camera.closeupZoomSpeed = zoomSpeed;
  }

  restoreCamera() {
    this.camera.closeup = false;
    this.camera.closeupTimer = 0;
    this.camera.closeupZoom = 1.0;
  }

  triggerScreenShake(type, param = 1) {
    const table = SHAKE_SEQUENCES[type];
    if (!table) return;
    const seq = table[param] || table[1];
    if (!seq) return;
    if (type === '上下') {
      this.camera.yShakeQueue = seq.map((s) => ({ ...s }));
    } else if (this.camera.zoomShakeQueue.length === 0) {
      this.camera.zoomShakeQueue = seq.map((s) => ({ ...s }));
    }
  }

  playSfx(path, channel = 'sfx') {
    if (path) this.playSfxCb(path, channel);
  }

  playHitSfxByVfx(vfxType, power, param, weight) {
    if (vfxType === '属性' && param === 2) this.playSfx('assets/audio/impact_spark.ogg');
    else if (vfxType === '属性' && param === 3) this.playSfx('assets/audio/impact_water.ogg');
    else if (vfxType === '斩击') this.playSfx(weight ? 'assets/audio/impact_cut.ogg' : 'assets/audio/ts_1a_hit.mp3');
    else if (weight === 2) this.playSfx('assets/audio/impact_finisher.ogg');
    else if (power >= 1) this.playSfx('assets/audio/wm_2a_hit.mp3');
    else this.playSfx('assets/audio/wm_1a_hit.mp3');
  }

  onHitCombo(attacker, victim) {
    const slot = attacker.slot;
    const c = this.combos[slot];
    if (!c) return;
    c.count += 1;
    c.timer = 2.6;
    if (c.count > attacker.stats.maxCombo) attacker.stats.maxCombo = c.count;
  }

  onComboReset(victimTeam) {
    const attackerSlot = victimTeam === '敌方' ? 'p1' : 'p2';
    this.combos[attackerSlot].count = 0;
    this.combos[attackerSlot].timer = 0;
  }

  onCharacterDeath(ch) {
    ch.kit?.onOwnerDeath?.(ch,this);
    if(this.pendingDeaths)this.pendingDeaths.push(ch);
    else if (this.onDeathCb) this.onDeathCb(ch);
  }

  castScroll(ch, scrollKey) {
    return castScrollEffect(ch, scrollKey, this);
  }

  castSummon(ch, summonKey) {
    return castSummonEffect(ch, summonKey, this);
  }

  // ==================== FIXED-STEP WORLD UPDATE ====================
  step(dt, inputsBySlot) {
    const owner = this.kamuiOwner;
    if (owner && (!this.kamuiSpaceActive || owner.isDead || !this.characters.includes(owner) ||
        !owner.kitState.inKamuiSpace || (this.kamuiTime -= dt) <= 0)) {
      owner.kitState.inKamuiSpace = false;
      this.kamuiSpaceActive = false;
      this.kamuiOwner = null;
    }
    this.stepIndex += 1;
    this.battleElapsed += dt;

    // 0. Round Intro 1-second Countdown (`准备` -> `战斗开始！`)
    if (this.roundIntro) {
      if (this.roundIntro.phase === 'countdown') {
        this.isFighting = false;
        this.roundIntro.timer -= dt;
        if (this.roundIntro.timer <= 0) {
          this.roundIntro.timer = 0;
          this.roundIntro.phase = 'fight';
          this.roundIntro.fightElapsed = 0;
          this.isFighting = true;
          this.playSfx('assets/audio/sfx_battle_start.mp3', 'voice');
          this.triggerScreenFlash('#fef08a', 0.25, 0.16);
        }
      } else if (this.roundIntro.phase === 'fight') {
        this.roundIntro.fightElapsed += dt;
        if (this.roundIntro.fightElapsed >= this.roundIntro.fightDuration) {
          this.roundIntro = null;
        }
      }
    }
    if (this.koBanner) {
      this.koBanner.elapsed += dt;
      if (this.koBanner.elapsed >= this.koBanner.duration) this.koBanner = null;
    }

    // 1. Battle time-stop countdown
    if (this.battleTimeStop) {
      this.timeStopTimer -= dt;
      if (this.timeStopTimer <= 0) {
        this.timeStopTimer = 0;
        this.battleTimeStop = false;
      }
    }

    // 2. Round timer (pauses during training or battle time-stop)
    if (this.isFighting && this.mode !== 'training' && !this.battleTimeStop) {
      this.roundTimer = Math.max(0, this.roundTimer - dt);
    }

    for (const ch of this.characters) ch.command = null;
    // 3. Process combat inputs: matches Unity `Input.GetKey` continuous hold + 230ms buffer + anti-ghosting combo!
    if (this.isFighting) {
      for (const ch of this.characters) {
        if (ch.isDead) continue;
        const inp = inputsBySlot[ch.slot];
        if (!inp) continue;
        ch.inputDir.x = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
        ch.inputDir.y = (inp.up ? 1 : 0) - (inp.down ? 1 : 0);
        ch.dirBufferX = inp.dirBufferX || 0;
        ch.dirJustPressedX = inp.dirJustPressedX || 0;
        ch._consumeDirBuffer = inp.consumeDirBuffer || null;

        const jp = inp.justPressed || {};
        const held = inp.held || {};
        const buf = inp.buffered || {};
        const consume = inp.consume || (() => {});
        const slidePair = inp.slidePair || null;
        ch.command = {held, jp, slidePair, consume};

        const want = (a) => Boolean(jp[a] || buf[a] || held[a]);
        const fresh = (a) => Boolean(jp[a] || buf[a]);
        const ctxFor = (a) => ({
          isFresh: fresh(a),
          justPressed: Boolean(jp[a]),
          held: Boolean(held[a]),
          buffered: Boolean(buf[a]),
          slidePair,
        });

        if (want('sub') && ch.useSub(this)) consume('sub');
        if (fresh('combo') && ch.useComboShortcut(this)) consume('combo');
        if (want('ultimate') && ch.useUlt(this, ctxFor('ultimate'))) consume('ultimate');
        if (want('subSkill') && ch.useSubSkill1(this, ctxFor('subSkill'))) consume('subSkill');
        if (fresh('scroll') && ch.useScroll(this)) consume('scroll');
        if (fresh('summon')) {
          if (ch.summonKey === '蛞蝓' && ch.hp >= ch.maxHp && ch.summonUsesLeft > 0 && ch.cd.summon <= 0) {
            if (jp.summon) this.showSubtitle('生命已满 · 蛞蝓未消耗', 0.8);
            consume('summon');
          } else if (ch.useSummon(this)) consume('summon');
        }
        if (want('skill1') && ch.useSkill1(this, ctxFor('skill1'))) consume('skill1');
        if (want('skill2') && ch.useSkill2(this, ctxFor('skill2'))) consume('skill2');
        if (want('attack') && ch.useAttack(this, ctxFor('attack'))) consume('attack');
      }
    }

    // Sample tracking positions before either fighter advances this tick.
    for(const ch of this.characters){
      ch.stepStartX=ch.baseX;
      ch.stepStartY=ch.baseY;
      ch.stepStartHeight=ch.airHeight;
    }
    // 4. Update all characters
    for (const ch of this.characters) {
      ch.update(dt, this, inputsBySlot[ch.slot]);
    }

    // 5. Update attack effects (projectiles, clones, summons, scrolls)
    for (const fx of this.effects) {
      if (fx.alive) fx.update(dt, this);
    }
    this.effects = this.effects.filter((fx) => fx.alive);

    // 6. Update hitboxes (Attack_Update)
    // Sample both fighters before applying any hit reaction. A callback can
    // spawn another wave, but cannot revoke a strike already in flight.
    if(this.hitboxes.length){
      this.pendingDeaths=[];
      let cursor=0;
      for(let wave=0;cursor<this.hitboxes.length&&wave<16;wave++){
        const end=this.hitboxes.length;
        this.contacts=[];
        for(;cursor<end;cursor++){
          const h=this.hitboxes[cursor];
          if(h.alive)h.update(dt,this);
        }
        const batch=this.contacts.sort((a,b)=>a.box.serial-b.box.serial);
        this.contacts=null;
        const power=h=>h.orbType==='奥义'?2:h.kind==='grab'?1:0;
        const priority=new Map();
        for(const {box,target} of batch)priority.set(target,Math.max(priority.get(target)||0,power(box)));
        for(const {box,target,life} of batch){
          if(target.lifeEpoch!==life||target.isDead||box.hitTargets.has(target))continue;
          const incoming=priority.get(box.owner)||0;
          if((incoming===1&&box.kind==='grab'&&power(box)===1)||
             (incoming>power(box)&&!box.ownerVfx)){
            box.hitTargets.add(target);
            box._traceContact(target,this,'rejected',0,incoming===2?'ultimate-priority':'grab-clash');
            continue;
          }
          if(box.kind==='grab')box._resolveGrabBox(target,this);
          else box._resolveAttackBox(target,this);
        }
      }
      const deaths=this.pendingDeaths;
      this.pendingDeaths=null;
      for(const dead of deaths)this.onDeathCb?.(dead);
    }
    this.hitboxes = this.hitboxes.filter((hb) => hb.alive);

    // 7. Update pure VFX
    for (const pv of this.pureVfx) {
      pv.elapsed += dt;
      if (pv.followChar && !pv.followChar.isDead) {
        pv.x = pv.followChar.baseX;
        pv.y = pv.followChar.baseY;
      }
      if (pv.elapsed >= pv.duration) pv.alive = false;
    }
    this.pureVfx = this.pureVfx.filter((pv) => pv.alive);

    // 8. Update floating damage numbers, subtitles, combos, overlays
    for (const d of this.damageTexts) {
      d.elapsed += dt;
      d.y += d.vy * dt;
      d.vy *= Math.max(0, 1 - 3.0 * dt);
    }
    this.damageTexts = this.damageTexts.filter((d) => d.elapsed < d.duration);

    for (const s of this.subtitles) s.elapsed += dt;
    this.subtitles = this.subtitles.filter((s) => s.elapsed < s.duration);

    for (const slot of ['p1', 'p2']) {
      const c = this.combos[slot];
      if (c.timer > 0) {
        c.timer -= dt;
        // Also reset combo if opponent returned to neutral standing
        const opp = this.characters.find((x) => x.slot !== slot);
        if (c.timer <= 0 || (opp && opp.hitState === '无' && opp.attackState !== '替身' && c.timer < 2.2)) {
          c.count = 0;
          c.timer = 0;
        }
      }
    }

    if (this.screenFlash.timer > 0) {
      this.screenFlash.timer = Math.max(0, this.screenFlash.timer - dt);
    }
    if (this.ultBanner) {
      this.ultBanner.elapsed += dt;
      if (this.ultBanner.elapsed >= this.ultBanner.duration) this.ultBanner = null;
    }
    if (this.ultFinisher && !this.ultFinisher.done) {
      this.ultFinisher.elapsed += dt;
      if (this.ultFinisher.elapsed >= this.ultFinisher.duration) {
        this.ultFinisher.done = true;
      }
    }

    // 9. Update Camera (镜头跟随脚本)
    this._updateCamera(dt);
  }

  _updateCamera(dt, snap = false) {
    const cam = this.camera;
    const p1 = this.characters.find((c) => c.slot === 'p1');
    const p2 = this.characters.find((c) => c.slot === 'p2');

    if (cam.closeup) {
      const step = cam.closeupSpeed * dt;
      cam.x = moveTowards(cam.x, cam.closeupTargetX, step);
      cam.y = moveTowards(cam.y, cam.closeupTargetY, step);
      if (!cam.closeupNoClamp) {
        cam.x = clamp(cam.x, WORLD.MAP_X_MIN + WORLD.CAMERA_WIDTH_X - 4, WORLD.MAP_X_MAX - WORLD.CAMERA_WIDTH_X + 4);
      }
      cam.zoomScale = moveTowards(cam.zoomScale, cam.closeupZoom, cam.closeupZoomSpeed * dt * 0.12);
      cam.closeupTimer -= dt;
      if (cam.closeupTimer <= 0) {
        cam.closeup = false;
      }
    } else if (p1) {
      const focus = cam.followSlot === 'p2' && p2 ? p2 : p1;
      const rival = focus === p1 ? p2 : p1;
      let targetX = focus.baseX + focus.facing * WORLD.CAMERA_LOOKAHEAD_X;
      if (cam.followSlot) {
        // Give the opponent some space in front, without swinging on a facing change.
        const dx = rival && !rival.isDead ? rival.baseX - focus.baseX : 0;
        targetX = focus.baseX + clamp(dx * 0.25, -3, 3);
      } else if (this.mode.includes('pvp') && p2 && !p2.isDead) {
        targetX = (p1.baseX + p2.baseX) * 0.5;
      }
      const clampedX = clamp(
        targetX,
        WORLD.MAP_X_MIN + WORLD.CAMERA_WIDTH_X,
        WORLD.MAP_X_MAX - WORLD.CAMERA_WIDTH_X,
      );
      const clampedY = clamp(focus.baseY + WORLD.CAMERA_OFFSET_Y, WORLD.CAMERA_MIN_Y, WORLD.CAMERA_MAX_Y);
      const lerpT = snap ? 1 : Math.min(1, WORLD.CAMERA_SMOOTH_SPEED * dt);
      cam.x += (clampedX - cam.x) * lerpT;
      // Keep the local player inside a 16:9 view even on a cross-map teleport.
      if (cam.followSlot) cam.x = clamp(cam.x, focus.baseX - 12, focus.baseX + 12);
      cam.y += (clampedY - cam.y) * lerpT;
      cam.zoomScale = moveTowards(cam.zoomScale, 1.0, 4.0 * dt);
    }

    // Process zoom shake queue
    if (cam.zoomShakeQueue.length > 0) {
      const cur = cam.zoomShakeQueue[0];
      cam.shakeZoom = cur.zoom;
      cur.t -= dt;
      if (cur.t <= 0) cam.zoomShakeQueue.shift();
    } else {
      cam.shakeZoom = 1.0;
    }

    // Process Y-offset shake queue
    if (cam.yShakeQueue.length > 0) {
      const cur = cam.yShakeQueue[0];
      cam.shakeY = cur.dy;
      cur.t -= dt;
      if (cur.t <= 0) cam.yShakeQueue.shift();
    } else {
      cam.shakeY = 0.0;
    }

    if (cam.radialBlurTimer > 0) {
      cam.radialBlurTimer = Math.max(0, cam.radialBlurTimer - dt);
    }

    cam.orthoSize = WORLD.CAMERA_ORTHO_SIZE * cam.zoomScale * cam.shakeZoom;
  }
}


  /* ===== src/engine/ai.js ===== */
/* src/engine/ai.js */

/**
 * 《HTML火影1.0》超影·绝影极智 AI 控制器
 * 核心策略：
 * 1. 威胁值分级系统 (threatScore 0~100)：绝不乱反应普通平A（1A/2A 威胁值低）；对最远 18 身位的技能/飞行物/抓取/通灵触发虚化/弹反/金刚体顶技或锐利错轴躲技+反手抓后摇。
 * 2. 帧级取消窗与零吞指令门禁：高难度下实时监听 cancel.* 窗口、虚化反打、神威抓取、飞雷神标记与对手无敌结束首帧，零延迟接招，绝不在不可取消帧浪费指令。
 * 3. 被拿起手主动拖替身时间差：血量健康时故意吃 1.35s~2.15s 硬直或拖到黄保护/对手替身快好再替，打出替身 CD 优势。
 * 4. 透视玩家替身时间 + 不漏后摇假动作拉扯 + 防掉连段守卫：提前 2.4s 进入骗替节奏；对手没替身时全力追打压墙角打满高伤连段（并在红保护 airProtLevel>=3 时及时收手控中场打起身）。
 * 5. 三角色核心机制全拉满：
 *    - 死二：1A→2A 远程苦无骗替（绝不 3A 送脸）+ 全屏飞雷神标记瞬移抓无敌结束/抓后摇 + 二接一分身脱身；
 *    - 鹰佐：二技能三段中场瞬移拉扯 + 追踪雷球 + 二接一无敌抓取破霸体/打反手 + 天照无缝接全套技能；
 *    - 白面具：虚化闪现反打 + 神威抓取秒接火龙卷组合技 + 4A 神威位移回中场 + 宇智波反弹精准防反。
 * 6. 精准奥义门禁 + 主动技能蹭豆开大：区分角色奥义出伤快慢与能否接技，支持先放脱手一技能再无缝开大蹭查克拉。
 * 7. 严格反霸体纪律：识别霸体状态，仅用「散」或真抓取破霸体，破不了时拉扯走位拖完霸体，绝不乱交技能。
 */

const AI_DIFFICULTIES = Object.freeze([
  { level: 0, name: '简单', thinkInterval: 0.34, commitTime: 0.10, subProb: 0.0, subInterval: 999.0, faceLock: false, react: 0.0, spacing: 0.0 },
  { level: 1, name: '普通', thinkInterval: 0.18, commitTime: 0.10, subProb: 0.55, subInterval: 0.90, faceLock: false, react: 0.28, spacing: 0.20 },
  { level: 2, name: '困难', thinkInterval: 0.08, commitTime: 0.07, subProb: 0.76, subInterval: 0.42, faceLock: true, react: 0.65, spacing: 0.60 },
  { level: 3, name: '超影', thinkInterval: 0.03, commitTime: 0.04, subProb: 0.92, subInterval: 0.16, faceLock: true, react: 0.92, spacing: 0.90 },
  { level: 4, name: '绝影·极智', thinkInterval: 0.016, commitTime: 0.025, subProb: 0.98, subInterval: 0.06, faceLock: true, react: 1.0, spacing: 1.0 },
]);

// Character long-range poke & sub-bait spacing profiles (exact world units)
const SPACING_PROFILES = Object.freeze({
  jf_naruto: {
    optMin: 3.2, optMax: 7.5, baitMin: 4, baitMax: 7,
    pokeRange: 9, s2Range: 7, ultPostFollowRange: 6,
  },
  edo_tobirama: {
    optMin: 6.8, optMax: 13.4,
    baitMin: 6.4, baitMax: 11.4,     // ~1 body-length 2A kunai + S1 clone sub-bait band
    pokeRange: 17.5, s2Range: 14.5, ultPostFollowRange: 8.5,
  },
  taka_sasuke: {
    optMin: 7.8, optMax: 14.8,
    baitMin: 7.2, baitMax: 13.2,     // ~1 body-length S1 Chidori Spear + S2-3 vanish band
    pokeRange: 18.5, s2Range: 14.0, ultPostFollowRange: 8.8,
  },
  white_mask: {
    optMin: 7.4, optMax: 13.8,
    baitMin: 6.8, baitMax: 12.4,     // ~1 body-length 4A Kamui warp + S1 Fire Tornado band
    pokeRange: 16.0, s2Range: 12.0, ultPostFollowRange: 7.5,
  },
});

// Exact per-character Ultimate speed, safe sub CD threshold, and post-ult follow-up capability
const ULT_PROFILES = Object.freeze({
  jf_naruto: { minSafeSubCd: 7, followUpSafeSubCd: 99, killHp: 2450, canFollowUp: false },
  white_mask: {
    minSafeSubCd: 6.5,       // 外道魔像动画长、出伤慢，必须确保玩家6.5秒内无替身！
    followUpSafeSubCd: 99.0, // 出伤慢不可接技能
    killHp: 3400,
    canFollowUp: false,
  },
  edo_tobirama: {
    minSafeSubCd: 5.5,       // 互乘起爆符出伤偏慢，需5.5秒以上无替身安全窗
    followUpSafeSubCd: 99.0, // 不可稳定接技能
    killHp: 3400,
    canFollowUp: false,
  },
  taka_sasuke: {
    minSafeSubCd: 4.2,       // 天照抓取快、出伤快
    followUpSafeSubCd: 5.4,  // 大招打完接技能时仍确保玩家无替身
    killHp: 3400,
    canFollowUp: true,       // 天照后可稳定接一技能/二技能/通灵/秘卷
  },
});

const SCROLL_LETHAL_DMG = Object.freeze({
  散: 540,
  八连臭火: 500,
  八连火: 500,
  霸体: 0,
  反: 0,
});

const SUMMON_LETHAL_DMG = Object.freeze({
  熊猫: 300,
  贝壳: 420,
  大象: 600,
});

class AIController {
  constructor(difficultyLevel = 4) {
    this.setDifficulty(difficultyLevel);
    this.aiState = '拉扯'; // '待机' | '拉扯' | '追击' | '攻击' | '走位'
    this.thinkTimer = 0;
    this.commitTimer = 0;
    this.subCheckTimer = 0;
    this.strafeDirY = 1;

    // Pure reactive & timing-gap state (ZERO predictive extrapolation)
    this._prevTargetSubCd = 0;
    this._prevTargetInvuln = false;
    this._invulnJustEndedTimer = 0;
    this._targetJustSubbedTimer = 0;
    this._postSubRecatchArmed = false;
    this._postSubCounterTimer = 0;
    this._dodgeTimer = 0;
    this._reactCooldown = 0;
    this._postUltFollowupTimer = 0;
    this._footsieWeaveTimer = 0;

    // Sub-stall timing gap (拖替身时间差)
    this._inHitstunTime = 0;
    this._subStallTarget = 1.6;

    // Continuous micro-feint & zero-recovery 1A feint state (绝不站着不动)
    this._feintOscTimer = 0;
    this._feintOscDir = 1;
    this._feint1ACooldown = 0;
  }

  setDifficulty(level) {
    const idx = Math.max(0, Math.min(AI_DIFFICULTIES.length - 1, level | 0));
    this.rankedScore = null;
    this.cfg = { ...AI_DIFFICULTIES[idx], reactCd: 0.24, threatThreshold: 60 };
  }

  /**
   * Ranked Mode: AI intelligence scales strictly at EVERY +100 integer score threshold (0..4000, default 2400).
   */
  setRankedScore(score) {
    const clamped = Math.max(0, Math.min(4000, Number.isFinite(Number(score)) ? Number(score) : 2400));
    const step = Math.floor(clamped / 100); // Integer 100-point tier: 24 at 2400, 25 at 2500 ... 40 at 4000
    this.rankedScore = clamped;
    // Normalized progression: 0.0 at 2400 -> 1.0 at 4000 (and smoothly scales below 2400 down to 0)
    const tAbove = Math.max(0, Math.min(1, (step - 24) / 16));
    const tBelow = step < 24 ? Math.max(0, step / 24) : 1.0;

    if (step >= 24) {
      this.cfg = {
        level: step >= 28 ? 4 : 3,
        name: `排位${step * 100}`,
        rankedStep: step,
        thinkInterval: Number((0.064 - 0.052 * tAbove).toFixed(4)),   // 0.064s @2400 -> 0.012s @4000
        commitTime: Number((0.056 - 0.040 * tAbove).toFixed(4)),      // 0.056s @2400 -> 0.016s @4000
        subProb: Number((0.82 + 0.17 * tAbove).toFixed(3)),           // 0.82   @2400 -> 0.99   @4000
        subInterval: Number((0.24 - 0.20 * tAbove).toFixed(3)),       // 0.24s  @2400 -> 0.04s  @4000
        faceLock: true,
        react: Number((0.76 + 0.24 * tAbove).toFixed(3)),             // 0.76   @2400 -> 1.00   @4000
        spacing: Number((0.76 + 0.24 * tAbove).toFixed(3)),           // 0.76   @2400 -> 1.00   @4000
        reactCd: Number((0.36 - 0.22 * tAbove).toFixed(3)),           // 0.36s  @2400 -> 0.14s  @4000
        threatThreshold: Math.round(64 - 8 * tAbove),                 // 64     @2400 -> 56     @4000
      };
    } else {
      this.cfg = {
        level: step >= 18 ? 3 : step >= 10 ? 2 : 1,
        name: `排位${step * 100}`,
        rankedStep: step,
        thinkInterval: Number((0.18 - 0.116 * tBelow).toFixed(4)),
        commitTime: Number((0.10 - 0.044 * tBelow).toFixed(4)),
        subProb: Number((0.50 + 0.32 * tBelow).toFixed(3)),
        subInterval: Number((0.75 - 0.51 * tBelow).toFixed(3)),
        faceLock: step >= 12,
        react: Number((0.28 + 0.48 * tBelow).toFixed(3)),
        spacing: Number((0.25 + 0.51 * tBelow).toFixed(3)),
        reactCd: Number((0.55 - 0.19 * tBelow).toFixed(3)),
        threatThreshold: 64,
      };
    }
  }

  _isSummonReady(ch) {
    return ch.cd.summon <= 0 && (ch.summonUsesLeft ?? 3) > 0;
  }

  _getProfile(ch) {
    return SPACING_PROFILES[ch.charId] || SPACING_PROFILES.white_mask;
  }

  _getUltProfile(ch) {
    const base = ULT_PROFILES[ch.charId] || ULT_PROFILES.white_mask;
    if (ch.rankedUltNoRecovery) {
      return {
        ...base,
        minSafeSubCd: Math.min(base.minSafeSubCd, 3.2),
        followUpSafeSubCd: 3.8,
        canFollowUp: true,
      };
    }
    return base;
  }

  /**
   * Exact engine cancelability gate: never waste a decision/cooldown on a locked frame!
   */
  _canEmitAction(ch, action) {
    if (!action) return false;
    if (ch.hitState !== '无') return false;
    const idle = ch.attackState === '无';
    const c = ch.cancel || {};
    switch (action) {
      case 'attack':
        return idle || Boolean(c.attack) || ch.specialForm === '虚化' || (ch.kitState?.kamuiGrabTimer ?? 0) > 0;
      case 'skill1':
        return idle || Boolean(c.s1) || Boolean(c.combo) || (ch.kitState?.kamuiGrabTimer ?? 0) > 0;
      case 'skill2':
        return idle || Boolean(c.s2) || Boolean(c.combo);
      case 'ultimate':
        return idle || Boolean(c.ult);
      case 'scroll':
      case 'summon':
        return idle || Boolean(c.item);
      default:
        return idle;
    }
  }

  _subEstimate(target) {
    return this.cfg.level>=4 ? target.cd.sub : Math.floor(this._seenSubTime||0);
  }

  _updateReactiveTimers(ch, target, dt, world) {
    // Lower difficulties observe a substitution, then estimate remaining whole seconds.
    if(this._watched!==target||this._watchedLife!==target.lifeEpoch){
      this._watched=target;this._watchedLife=target.lifeEpoch;
      this._seenSubs=target.stats.subsUsed;this._seenSubTime=0;
    }
    if(target.stats.subsUsed>this._seenSubs){
      this._seenSubTime=target.subCooldownMax;
      this._targetJustSubbedTimer=1.35;this._postSubRecatchArmed=true;
    }else this._seenSubTime=Math.max(0,this._seenSubTime-dt);
    this._seenSubs=target.stats.subsUsed;

    // Detect exact frame when opponent invulnerability ends (post-sub or red-protection wakeup!)
    const curInvuln = Boolean(target.isInvuln);
    if (this._prevTargetInvuln && !curInvuln) {
      this._invulnJustEndedTimer = 0.35;
    } else if (this._invulnJustEndedTimer > 0) {
      this._invulnJustEndedTimer = Math.max(0, this._invulnJustEndedTimer - dt);
    }
    this._prevTargetInvuln = curInvuln;

    // Track continuous hitstun duration for sub-CD timing gap (拖替身时间差)
    if (ch.hitState !== '无' && ch.hitState !== '死亡') {
      if (this._inHitstunTime === 0) {
        this._subStallTarget = 1.35 + (world.rng ? world.rng.next() * 0.8 : 0.4);
      }
      this._inHitstunTime += dt;
    } else {
      this._inHitstunTime = 0;
    }

    // Track if AI just finished casting Ultimate (only useful for characters that can follow up!)
    if (ch.attackState === '奥义' && this._getUltProfile(ch).canFollowUp) {
      this._postUltFollowupTimer = 1.5;
    } else if (this._postUltFollowupTimer > 0) {
      this._postUltFollowupTimer = Math.max(0, this._postUltFollowupTimer - dt);
    }

    if (this._targetJustSubbedTimer > 0) {
      this._targetJustSubbedTimer = Math.max(0, this._targetJustSubbedTimer - dt);
      if (this._targetJustSubbedTimer <= 0) this._postSubRecatchArmed = false;
    }
    if (this._postSubCounterTimer > 0) this._postSubCounterTimer = Math.max(0, this._postSubCounterTimer - dt);
    if (this._dodgeTimer > 0) this._dodgeTimer = Math.max(0, this._dodgeTimer - dt);
    if (this._reactCooldown > 0) this._reactCooldown = Math.max(0, this._reactCooldown - dt);
    if (this._feint1ACooldown > 0) this._feint1ACooldown = Math.max(0, this._feint1ACooldown - dt);

    this._footsieWeaveTimer -= dt;
    if (this._footsieWeaveTimer <= 0) {
      this._footsieWeaveTimer = 0.42;
      this.strafeDirY = -this.strafeDirY;
    }

    this._feintOscTimer -= dt;
    if (this._feintOscTimer <= 0) {
      this._feintOscTimer = 0.20;
      this._feintOscDir = -this._feintOscDir;
    }
  }

  /**
   * Threat-Scored Real-Time Detection (威胁值系统 0~100):
   * - Basic normals (1A/2A): score 18~24 -> NEVER triggers panic/scroll/summon/skill reaction!
   * - Heavy normals (3A~5A): score 35 -> still below defensive burn threshold (60).
   * - Skills / Projectiles (up to 18u): score 68~82 -> triggers iframe/parry/Vajra crouch armor/sharp Y-sidestep!
   * - Grabs / Combos / Summons / Scrolls / Ultimates: score 88~100 -> instant high-priority defense!
   */
  _detectIncomingThreat(ch, target, world) {
    let score = 0;
    let imminent = false;
    let isGrabThreat = false;
    let threatY = target.baseY;
    let threatDist = 999;

    // 1. Live enemy attack hitboxes
    for (const hb of world.hitboxes || []) {
      if (!hb.alive || hb.team === ch.team) continue;
      const dx = Math.abs(hb.x - ch.baseX);
      const dy = Math.abs(hb.y - ch.baseY);
      const reachX = hb.w * 0.5 + 3.6;
      const reachY = hb.h * 0.5 + 1.4;
      if (dx <= reachX && dy <= reachY) {
        const lbl = hb.label || '';
        const isNormalBox = lbl.startsWith('普攻') || hb.orbType === '普攻';
        let boxScore = isNormalBox ? 22 : 76;
        if (hb.kind === 'grab' || (hb.power && hb.power >= 2)) {
          boxScore = Math.max(boxScore, 88);
          if (hb.kind === 'grab' || hb.power >= 3) isGrabThreat = true;
        }
        if (lbl.includes('奥义') || hb.orbType === '奥义') {
          boxScore = 100;
          isGrabThreat = true;
        }
        if (hb.orbType === '通灵' || hb.orbType === '秘卷') {
          boxScore = Math.max(boxScore, 84);
        }
        if (boxScore > score) {
          score = boxScore;
          threatY = hb.y;
        }
        if (boxScore >= 60 && dx <= hb.w * 0.5 + 2.6) imminent = true;
        threatDist = Math.min(threatDist, dx);
      }
    }

    // 2. Live enemy projectiles / summons / scroll effects moving toward AI
    for (const fx of world.effects || []) {
      if (!fx.alive || fx.team === ch.team) continue;
      const dx = Math.abs(fx.x - ch.baseX);
      const dy = Math.abs(fx.y - ch.baseY);
      const comingToward = (ch.baseX - fx.x) * fx.facing >= -1.5;
      if (comingToward && dx <= 12.5 && dy <= 2.3) {
        const fxScore = fx.animName === '普攻苦无' ? 32 : 78;
        if (fxScore > score) {
          score = fxScore;
          threatY = fx.y;
        }
        if (fxScore >= 60 && dx <= 7.8) imminent = true;
        threatDist = Math.min(threatDist, dx);
      }
    }

    // 3. Real-time read of player's committed attack / skill startup (extended to 18u for long linear skills!)
    if (target.attackState && target.attackState !== '无' && target.attackState !== '替身' && target.hitState === '无') {
      const facingMe = (ch.baseX - target.baseX) * target.facing >= -1.2;
      const dx = Math.abs(target.baseX - ch.baseX);
      const dy = Math.abs(target.baseY - ch.baseY);
      const isNormal = target.attackState.startsWith('普攻');
      const threatReach = isNormal ? 5.4 : 18.0;

      if (facingMe && target.animTime < 0.45 && dx <= threatReach && dy <= 2.4) {
        let atkScore = 20;
        if (isNormal) {
          atkScore = target.attackState === '普攻1段' || target.attackState === '普攻2段' ? 18 : 34;
        } else if (target.attackState.includes('奥义')) {
          atkScore = 100;
          isGrabThreat = true;
        } else if (target.attackState.includes('组合技')) {
          atkScore = 92;
          isGrabThreat = true;
        } else if (target.attackState === '秘卷' || target.attackState === '通灵') {
          atkScore = 84;
        } else {
          atkScore = 74; // 一技能 / 二技能
        }

        if (atkScore > score) {
          score = atkScore;
          threatY = target.baseY;
        }
        if (atkScore >= 60 && dx <= 10.5) imminent = true;
        threatDist = Math.min(threatDist, dx);
      }
    }

    const thresh = this.cfg.threatThreshold ?? 60;
    return { score, urgent: score >= thresh, imminent, isGrabThreat, threatY, threatDist };
  }

  /**
   * Pure reactive defense: ONLY fires when `threat.score >= 60` (NEVER wastes resources on normal 1A/2A!).
   */
  _pickDefensiveReaction(ch, target, threat, world) {
    const thresh = this.cfg.threatThreshold ?? 60;
    if (threat.score < thresh || ch.hitState !== '无' || ch.isInvuln || this._reactCooldown > 0) return null;
    if (world.rng.next() > this.cfg.react) return null;

    // 1. White Mask: Uchiha Reflection parry or Kamui Phasing
    if (ch.charId === 'white_mask') {
      if (ch.scrollKey === '反' && ch.cd.scroll <= 0 && !threat.isGrabThreat && threat.imminent && this._canEmitAction(ch, 'scroll')) {
        this._reactCooldown = this.cfg.reactCd ?? 0.24;
        return 'scroll';
      }
      if ((ch.kitState?.s2EnhTimer ?? 0) > 0 && ch.cd.s2 <= 0 && threat.imminent && this._canEmitAction(ch, 'skill2')) {
        this._reactCooldown = this.cfg.reactCd ?? 0.24;
        return 'skill2';
      }
    }

    // 2. Taka Sasuke: S2 Stage 1 iframe dash
    if (ch.charId === 'taka_sasuke') {
      if (ch.cd.s2 <= 0 && ch.s2Stage2Timer <= 0 && ch.s2Stage3Timer <= 0 && threat.imminent && threat.threatDist <= 11.5 && this._canEmitAction(ch, 'skill2')) {
        this._reactCooldown = this.cfg.reactCd ?? 0.24;
        return 'skill2';
      }
    }

    // 3. Edo Tobirama: S2 counter
    if (ch.charId === 'edo_tobirama') {
      if (ch.cd.s2 <= 0 && threat.imminent && threat.threatDist <= 9.5 && this._canEmitAction(ch, 'skill2')) {
        this._reactCooldown = this.cfg.reactCd ?? 0.24;
        return 'skill2';
      }
    }

    // 4. Vajra Crouch Armor Clash (秘卷/通灵下蹲 3 级金刚体顶技 — 仅顶高威胁技能/飞行物，绝不顶平A!)
    if (this.cfg.level >= 2 && threat.score >= 70 && threat.imminent && !ch.isSuperArmor && threat.threatDist <= 8.8) {
      if (ch.scrollKey === '霸体' && ch.cd.scroll <= 0 && !threat.isGrabThreat && this._canEmitAction(ch, 'scroll')) {
        this._reactCooldown = Math.max(0.20, (this.cfg.reactCd ?? 0.24) + 0.12);
        return 'scroll';
      }
      if (ch.summonKey === '熊猫' && this._isSummonReady(ch) && !threat.isGrabThreat && this._canEmitAction(ch, 'summon')) {
        this._reactCooldown = Math.max(0.20, (this.cfg.reactCd ?? 0.24) + 0.12);
        return 'summon';
      }
      if (!threat.isGrabThreat && threat.threatDist <= 7.5) {
        if (ch.cd.scroll <= 0 && (ch.scrollKey === '散' || ch.scrollKey === '八连臭火' || ch.scrollKey === '八连火') && this._canEmitAction(ch, 'scroll')) {
          this._reactCooldown = Math.max(0.20, (this.cfg.reactCd ?? 0.24) + 0.12);
          return 'scroll';
        }
        if (this._isSummonReady(ch) && (ch.summonKey === '贝壳' || ch.summonKey === '大象') && this._canEmitAction(ch, 'summon')) {
          this._reactCooldown = Math.max(0.20, (this.cfg.reactCd ?? 0.24) + 0.12);
          return 'summon';
        }
      }
    }

    return null;
  }

  /**
   * 3-Character Offense (先手压墙角拉扯 / 骗替) & Defense (反手拉开身位拖替身CD) Playbook:
   * - 死二 (edo_tobirama): 1A -> 2A 远程苦无循环 (绝不按 3A 送脸) + 一技能分身拉扯
   * - 鹰佐 (taka_sasuke): 二技能1段 -> 2段 -> 3段 (朝中场瞬移拉扯身位 + 追踪雷球) + 一技能千鸟锐枪 + 1A假动作
   * - 白面具 (white_mask): 虚化闪现反打 / 神威抓取接火龙卷 / 1A->4A (神威位移走9.5身位回中场!) + 一技能火龙卷拉扯
   */
  _decideSubBaitPoke(ch, target, dx, dy) {
    const prof = this._getProfile(ch);
    if (dy > 2.2 || target.isInvuln) return null;

    // 1. 死二 (Edo Tobirama): Keep ~1 body-length, loop 1A -> 2A (ranged kunai) + S1 clone, NEVER 3A!
    if (ch.charId === 'edo_tobirama') {
      const s1Ready = ch.cd.s1 <= 0 || ch.s1Stage2Timer > 0 || ch.s1Stage3Timer > 0;
      if (ch.attackState === '普攻1段' && ch.cancel.attack) return 'attack'; // 1A -> 2A ranged kunai
      if (ch.attackState === '普攻2段') return null; // STOP at 2A! Never 3A into sub!
      if (s1Ready && dx >= 4.8 && dx <= prof.pokeRange && dy <= 1.85 && this._canEmitAction(ch, 'skill1')) return 'skill1';
      if (ch.attackState === '无' && dx >= 3.8 && dx <= 12.8 && dy <= 1.7) return 'attack';
      return null;
    }

    // 2. 鹰佐 (Taka Sasuke): Use S2 1->2->3 (二技能三段瞬移拉扯身位 + 雷球) + S1 千鸟锐枪 + 1A feint!
    if (ch.charId === 'taka_sasuke') {
      if (ch.s2Stage3Timer > 0 && this._canEmitAction(ch, 'skill2')) return 'skill2';
      if (ch.s2Stage2Timer > 0 && dx <= 10.8 && this._canEmitAction(ch, 'skill2')) return 'skill2';
      if (ch.cd.s2 <= 0 && dx <= 13.0 && dy <= 2.0 && this._canEmitAction(ch, 'skill2')) return 'skill2';
      if (ch.cd.s1 <= 0 && dx >= 5.2 && dx <= prof.pokeRange && dy <= 1.9 && this._canEmitAction(ch, 'skill1')) return 'skill1';
      if (ch.attackState === '普攻4段' && ch.cancel.attack) return 'attack'; // 4A -> 5A fireball
      if (ch.attackState === '普攻1段') return null; // Zero-recovery 1A feint
      if (ch.attackState === '无' && dx <= 11.2 && dy <= 1.7 && this._feint1ACooldown <= 0) {
        this._feint1ACooldown = 0.44;
        return 'attack';
      }
      return null;
    }

    // 3. 白面具 (White Mask): 虚化反打 + 神威抓取接火龙卷 + 1A->4A Kamui displacement + S1 火龙卷拉扯!
    if (ch.charId === 'white_mask') {
      if (ch.specialForm === '虚化' && dx <= 12.0 && dy <= 1.8) return 'attack';
      if ((ch.kitState?.kamuiGrabTimer ?? 0) > 0) {
        return ch.cd.s1 <= 0 ? 'skill1' : 'attack';
      }
      if (ch.cd.s1 <= 0 && dx >= 5.0 && dx <= prof.pokeRange && dy <= 2.0 && this._canEmitAction(ch, 'skill1')) return 'skill1';
      if (['普攻1段', '普攻2段', '普攻3段'].includes(ch.attackState) && ch.cancel.attack) {
        return 'attack'; // Chain to 4A Kamui warp displacement!
      }
      if (ch.attackState === '普攻4段') return null; // Stop after 4A Kamui warp
      if (ch.attackState === '无' && dx <= 10.8 && dy <= 1.75 && this._feint1ACooldown <= 0) {
        this._feint1ACooldown = 0.40;
        return 'attack';
      }
      return null;
    }

    return null;
  }

  /**
   * Check whether AI currently has a lingering active projectile/effect/hitbox on field
   * that will hit the enemy during/after Ultimate and refund an ult point ("蹭查克拉 / 蹭豆").
   */
  _hasActiveChakraRefundSetup(ch, target, world) {
    for (const fx of world.effects || []) {
      if (!fx.alive || fx.owner !== ch) continue;
      if (Math.abs(fx.x - target.baseX) <= 13.5 && Math.abs(fx.y - target.baseY) <= 4.0) {
        return true;
      }
    }
    for (const hb of world.hitboxes || []) {
      if (!hb.alive || hb.owner !== ch) continue;
      if (Math.abs(hb.x - target.baseX) <= hb.w * 0.5 + 4.0 && Math.abs(hb.y - target.baseY) <= hb.h * 0.5 + 2.5) {
        return true;
      }
    }
    return false;
  }

  /**
   * Character-Aware Strict Ultimate Gate:
   * - White Mask (slow, canFollowUp=false): ONLY if player has NO sub for >=6.5s AND (Kill OR Chakra-Refund)!
   * - Edo Tobirama (slow, canFollowUp=false): ONLY if player has NO sub for >=5.5s AND (Kill OR Chakra-Refund)!
   * - Taka Sasuke (fast, canFollowUp=true): ONLY if player has NO sub for >=4.2s AND (Kill OR Chakra-Refund OR Follow-Up with subCD >=5.4s)!
   */
  _canCastSmartUlt(ch, target, dx, dy, world) {
    if (ch.ultPoints < ch.ultUnlockPoints || target.isInvuln) return false;
    if (!this._canEmitAction(ch, 'ultimate')) return false;
    if (dx > 15.5 || dy > 2.3) return false;

    const uProf = this._getUltProfile(ch);
    const playerHasNoSubForUlt = target.ultPoints < 1 || this._subEstimate(target) >= uProf.minSafeSubCd;
    if (!playerHasNoSubForUlt) return false;

    // Condition A: Precise Kill (斩杀)
    if (target.hp <= uProf.killHp) return true;

    // Condition B: Active Chakra Refund ("蹭查克拉 / 蹭豆") via lingering field effect/hitbox
    if (this._hasActiveChakraRefundSetup(ch, target, world)) return true;

    // Condition C: Post-Ult Follow-up — ONLY allowed for characters whose Ult actually connects into follow-ups!
    if (!uProf.canFollowUp) return false;

    const playerNoSubAfterUlt = target.ultPoints < 1 || this._subEstimate(target) >= uProf.followUpSafeSubCd;
    if (!playerNoSubAfterUlt) return false;

    const prof = this._getProfile(ch);
    const hasSkillFollowup = ch.cd.s1 <= 3.0 || ch.cd.s2 <= 3.0 || ch.s2Stage2Timer > 0 || ch.s2Stage3Timer > 0;
    const hasScrollFollowup = ch.cd.scroll <= 2.2 && (ch.scrollKey === '八连臭火' || ch.scrollKey === '八连火' || ch.scrollKey === '散');
    const hasSummonFollowup = ch.summonKey !== '蛞蝓' && ch.cd.summon <= 2.2 && (ch.summonUsesLeft ?? 3) > 0;
    const hasNormalFollowup = dx <= prof.ultPostFollowRange && target.airProtLevel < 3;

    if ((hasSkillFollowup || hasScrollFollowup || hasSummonFollowup || hasNormalFollowup) && target.hp <= 5600) {
      return true;
    }

    return false;
  }

  // Short input scripts. Each plan belongs to one life and competes with
  // ordinary AI only at close range. Never write to the combat state.
  _route(ch,target,dx,dy,world,out) {
    this.routes ||= new WeakMap();
    let r=this.routes.get(ch);
    if(!r || r.life!==ch.lifeEpoch){
      r={life:ch.lifeEpoch,wait:0,next:0,time:0};
      this.routes.set(ch,r);
    }
    if(ch.hitState!=='无'||target.isDead||r.keys&&(target.stats.subsUsed!==r.subs||target.attackState==='替身')){
      r.keys=null;r.wait=0;return false;
    }
    if(!r.keys){
      if(r.next>0){r.next--;return false}
      if(dx>3.6||dy>.85||ch.attackState!=='无'||target.isInvuln||target.hitState!=='无'){
        r.wait=0;return false;
      }
      if(++r.wait<Math.max(4,Math.ceil(this.cfg.thinkInterval*90)))return true;
      r.wait=0;
      const U='skill1',I='skill2',Q='subSkill',A='attack',s=ch.kitState;
      const choices={
        white_mask:[[0,I],[53,Q]],edo_tobirama:[[0,I],[9,U]],taka_sasuke:[[0,U],[12,A]],
        jf_naruto:[[0,U],[26,A]],minato:[[0,U,25],[75,I,26]],pain:[[0,U,200]],
        madara:[[0,U],[65,U]],kurama:[[0,I],[23,Q]],jiraiya:[[0,A,165]],
        lee:[[[0,U],[33,U],[72,U]],[[0,Q],[18,Q],[32,I],[37,A]],[[0,I],[7,A]],[[0,Q],[18,Q],[42,Q]]][(r.turn||0)%4]
      };
      const alt={
        white_mask:[[0,U]],edo_tobirama:[[0,U,100]],taka_sasuke:[[0,I],[60,I],[160,I]],
        jf_naruto:[[0,U],[25,U],[50,U]],minato:[[0,U,25],[75,I],[81,A]],pain:[[0,I,90]],
        madara:[[0,U],[64,I,50]],kurama:[[0,I],[23,U]],jiraiya:[[0,A,170],[225,I]]
      };
      const keys=(r.turn%2&&alt[ch.charId])||choices[ch.charId];
      r.next=110+Math.round(this.cfg.thinkInterval*600);
      if(!keys || (ch.charId==='madara' && s.boost)
        ||keys.some(([,k])=>k===U?ch.cd.s1>0:k===I?ch.cd.s2>0:k===Q && s.lee?.cd3>0))return false;
      r.subs=target.stats.subsUsed;r.hits=ch.stats.hitsLanded;r.keys=keys;r.time=0;r.turn=(r.turn||0)+1;
    }
    if(world.battleTimeStop)return true;
    if(r.time>0&&r.keys.some(([at])=>at===r.time)){
      const missed=ch.stats.hitsLanded===r.hits;
      // A planted kunai allows a swap even when the throw missed.
      const needsHit=ch.charId==='white_mask'||ch.charId==='lee'&&r.time>=33;
      const swap=ch.charId==='minato' && r.keys.at(-1)[1]==='attack';
      if(swap ? ch.kitState.markTime<=0 : dy>2.8||target.isInvuln||needsHit&&missed||dx>9&&missed){
        r.keys=null;return false;
      }
    }
    out.held={};
    for(const [at,key,length=3] of r.keys){
      if(at===r.time){
        out.justPressed[key]=true;
        if(ch.charId==='taka_sasuke' && key==='attack')out.slidePair='skill1->attack';
      }
      if(at<=r.time && r.time<at+length)out.held[key]=true;
    }
    const last=r.keys.at(-1);
    if(++r.time>=last[0]+(last[2]||3))r.keys=null;
    return true;
  }

  think(ch, dt, world, trainingDummyMode = null) {
    const out = { up: false, down: false, left: false, right: false, justPressed: {} };
    if (ch.isDead || !world.isFighting) return out;

    const target = world.findNearestEnemy(ch);
    if (!target) return out;

    // Training dummy overrides
    if (trainingDummyMode === 'stand') return out;
    if (trainingDummyMode === 'walk_y') {
      if (ch.baseY <= WORLD.MAP_Y_MIN + 0.6) this.strafeDirY = 1;
      if (ch.baseY >= WORLD.MAP_Y_MAX - 0.6) this.strafeDirY = -1;
      out.up = this.strafeDirY > 0;
      out.down = this.strafeDirY < 0;
      return out;
    }
    if (trainingDummyMode === 'sub_counter') {
      if (ch.hitState !== '无' && ch.hitState !== '抓取' && ch.cd.sub <= 0 && ch.ultPoints >= 1) {
        out.justPressed.sub = true;
      }
      return out;
    }

    this._updateReactiveTimers(ch, target, dt, world);
    ch.aiFaceLockTarget = this.cfg.faceLock ? target : null;

    // Positions are current. Only the highest tier sees the exact timer.
    const dxRaw = target.baseX - ch.baseX;
    const dyRaw = target.baseY - ch.baseY;
    const dx = Math.abs(dxRaw);
    const dy = Math.abs(dyRaw);
    if(ch.attackState==='无'&&ch.hitState==='无'&&!ch.isFrozen&&dy<1.1&&!target.isInvuln&&dx<6){
      if(['风杀阵','豪火矢'].includes(ch.scrollKey)&&ch.cd.scroll<=0&&this._canEmitAction(ch,'scroll')){
        out.justPressed.scroll=true;return out;
      }
      if(['蛤蟆仙人','鲨鱼'].includes(ch.summonKey)&&this._isSummonReady(ch)&&this._canEmitAction(ch,'summon')){
        out.justPressed.summon=true;return out;
      }
    }
    if(this._route(ch,target,dx,dy,world,out))return out;

    const hasOpener = target.hitState !== '无' && target.hitState !== '死亡';
    const oppSubReady = target.ultPoints >= 1 && this._subEstimate(target) <= 0.15;
    const oppSubSoon = target.ultPoints >= 1 && this._subEstimate(target) > 0.15 && this._subEstimate(target) <= 2.4;
    const oppHasSubOrSoon = oppSubReady || oppSubSoon;
    const aiSubOnCd = ch.cd.sub > 1.2;
    const mapCenterX = (WORLD.MAP_X_MIN + WORLD.MAP_X_MAX) * 0.5;
    const oppNearCorner = target.baseX <= WORLD.MAP_X_MIN + 10.5 || target.baseX >= WORLD.MAP_X_MAX - 10.5;
    const oppSuperArmor = Boolean(target.isSuperArmor);
    const oppRedProt = hasOpener && (target.airProtLevel ?? 0) >= 3;
    const hasActiveFieldLock = this._hasActiveChakraRefundSetup(ch, target, world);

    // Character signature live states
    const edoMarked =
      ch.charId === 'edo_tobirama' &&
      ch.kitState?.markedEnemy === target &&
      (ch.kitState?.markTimer ?? 0) > 0;
    const wmPhasing = ch.charId === 'white_mask' && ch.specialForm === '虚化';
    const wmKamuiGrab = ch.charId === 'white_mask' && (ch.kitState?.kamuiGrabTimer ?? 0) > 0;

    // Combo Continuity Guard: NEVER drop a live combo (before red protection) just to walk away!
    const comboDropping =
      hasOpener &&
      !oppRedProt &&
      !hasActiveFieldLock &&
      (target.hitState === '躺地' ||
        (target.hitState === '僵直' && (target.hitstunTimer ?? 0) < 0.46) ||
        (target.hitState === '浮空' && (target.airHeight ?? 0) < 2.0));

    const safeToSpaceCorner = hasOpener && oppNearCorner && this.cfg.spacing >= 0.5 && (!comboDropping || oppSubReady);
    const cornerPinSpacing =
      safeToSpaceCorner &&
      (oppHasSubOrSoon || hasActiveFieldLock || oppRedProt || (target.hitState === '浮空' && (target.airHeight ?? 0) >= 2.2));
    const stallOwnSubMode = aiSubOnCd && this.cfg.spacing >= 0.5 && !comboDropping;
    const prof = this._getProfile(ch);
    const uProf = this._getUltProfile(ch);

    // 1. 拖替身时间差 (Smart Delayed Substitution — widen sub-CD gap instead of insta-subbing!)
    if (
      ch.hitState !== '无' &&
      ch.hitState !== '抓取' &&
      ch.hitState !== '死亡' &&
      ch.cd.sub <= 0 &&
      ch.ultPoints >= 1 &&
      !target.isInvuln
    ) {
      const committedHighBurst =
        target.attackState &&
        !target.attackState.startsWith('普攻') &&
        target.attackState !== '无' &&
        target.attackState !== '替身';

      let shouldSubNow = false;
      if (this.cfg.level < 3) {
        shouldSubNow = true;
      } else {
        const lowHpEmergency = ch.hp <= ch.maxHp * 0.34;
        const stalledEnough = this._inHitstunTime >= this._subStallTarget;
        const yellowProtReached = ch.airProtLevel >= 2 && this._inHitstunTime >= 0.72;
        const punishSkillBurst = committedHighBurst && this._inHitstunTime >= 0.50;
        const beatPlayerSubReturn = this._subEstimate(target) > 0.2 && this._subEstimate(target) <= 1.8 && this._inHitstunTime >= 0.42;

        shouldSubNow = lowHpEmergency || stalledEnough || yellowProtReached || punishSkillBurst || beatPlayerSubReturn;
      }

      if (shouldSubNow) {
        this.subCheckTimer -= dt;
        if (this.subCheckTimer <= 0) {
          this.subCheckTimer = this.cfg.subInterval;
          if (world.rng.next() <= this.cfg.subProb) {
            out.justPressed.sub = true;
            this._postSubCounterTimer = 0.60;
            this._inHitstunTime = 0;
            return out;
          }
        }
      }
    } else {
      this.subCheckTimer = Math.min(this.subCheckTimer, this.cfg.subInterval);
    }

    // 2. Threat-Scored Real-Time Reaction (ONLY reacts to threat.score >= 60 — NEVER panics on 1A/2A!)
    const threat = this.cfg.react > 0.2 ? this._detectIncomingThreat(ch, target, world) : { score: 0, urgent: false, imminent: false };
    if (threat.urgent && ch.hitState === '无') {
      const defAct = this._pickDefensiveReaction(ch, target, threat, world);
      if (defAct) {
        if (dxRaw > 0.15) out.right = true;
        else if (dxRaw < -0.15) out.left = true;
        out.justPressed[defAct] = true;
        return out;
      }
      if (this.cfg.level >= 3 && ch.attackState === '无') {
        this._dodgeTimer = 0.24;
        this.aiState = '走位';
        const roomUp = WORLD.MAP_Y_MAX - ch.baseY;
        const roomDown = ch.baseY - WORLD.MAP_Y_MIN;
        if (threat.threatY >= ch.baseY) {
          this.strafeDirY = roomDown > 1.3 ? -1 : 1;
        } else {
          this.strafeDirY = roomUp > 1.3 ? 1 : -1;
        }
      }
    }

    // 3. Tactical Brain & Spacing State Machine (Frame-exact fast-path on cancel windows & urgent states!)
    this.thinkTimer -= dt;
    this.commitTimer -= dt;

    const c = ch.cancel || {};
    const fastPathNow =
      this.cfg.level >= 3 &&
      (Boolean(c.attack) ||
        Boolean(c.combo) ||
        Boolean(c.s1) ||
        Boolean(c.s2) ||
        Boolean(c.ult) ||
        comboDropping ||
        wmPhasing ||
        wmKamuiGrab ||
        this._invulnJustEndedTimer > 0 ||
        this._postUltFollowupTimer > 0);

    if (this.thinkTimer <= 0 || fastPathNow) {
      if (this.thinkTimer <= 0) this.thinkTimer = this.cfg.thinkInterval;

      if (this.commitTimer <= 0 || fastPathNow) {
        if (this.commitTimer <= 0) this.commitTimer = this.cfg.commitTime;
        const hasLongPokeReady = ch.cd.s1 <= 0 || ch.cd.s2 <= 0;

        if (oppSuperArmor) {
          // Opponent has active Super Armor! NEVER walk into melee to dump non-grab skills!
          const canBreakArmorNow =
            (ch.scrollKey === '散' && ch.cd.scroll <= 0) ||
            (ch.charId === 'edo_tobirama' && ch.cd.s2 <= 0) ||
            (ch.charId === 'white_mask' && ch.cd.s2 <= 0 && (ch.kitState?.s2EnhTimer ?? 0) <= 0) ||
            (ch.charId === 'taka_sasuke' && ch.cd.s1 <= 0 && (ch.cd.s2 <= 0 || ['二技能1段', '二技能2段'].includes(ch.attackState)));
          this.aiState = canBreakArmorNow && dx <= 12.5 ? '追击' : '走位';
          if (this.aiState === '走位') this.strafeDirY = dyRaw >= 0 ? -1 : 1;
        } else if (target.isInvuln) {
          // Opponent is invincible (post-sub or red-prot wakeup) -> immediately kite off-angle!
          this.aiState = dx < 9.5 ? '走位' : '拉扯';
          if (this.aiState === '走位') this.strafeDirY = dyRaw >= 0 ? -1 : 1;
        } else if (oppRedProt) {
          // Opponent reached red protection -> stop overcommitting, reposition to open mid-stage for oki!
          this.aiState = '拉扯';
        } else if (comboDropping && !oppSubReady) {
          // NEVER drop a live combo just to space! Immediately stay on/extend the combo!
          this.aiState = dx <= 5.8 && dy <= 1.45 ? '攻击' : '追击';
        } else if (this._dodgeTimer > 0) {
          this.aiState = '走位';
        } else if (stallOwnSubMode && !oppSubReady && dx <= 15.0) {
          this.aiState = '拉扯';
        } else if (cornerPinSpacing) {
          this.aiState = '拉扯';
        } else if (hasOpener && !oppHasSubOrSoon) {
          // Player has NO sub for > 2.4s -> aggressive high-DPS punish!
          this.aiState = dx <= 5.8 && dy <= 1.45 ? '攻击' : '追击';
        } else if (hasOpener && oppHasSubOrSoon && this.cfg.spacing >= 0.5) {
          this.aiState = '拉扯';
        } else if (!hasOpener && dx <= 6.2 && dy <= 1.55) {
          // Eliminate neutral close-range deadzone: NEVER backpedal passively when player enters melee!
          this.aiState = '攻击';
        } else if (this.cfg.spacing >= 0.5 && (hasLongPokeReady || ch.charId === 'edo_tobirama')) {
          this.aiState = '拉扯';
        } else if (dx <= 5.2 && dy <= 1.25) {
          this.aiState = '攻击';
        } else {
          this.aiState = '追击';
        }
      }

      // 4. Action Decision Ladder (Resource-Disciplined, Signature-Maximized, Frame-Exact)
      let action = null;

      // HARD GATE: Anti-Super-Armor Discipline (看到霸体绝不把非抓取技能交上去送死！)
      if (oppSuperArmor && !target.isInvuln) {
        if (this.cfg.level >= 2 && ch.scrollKey === '散' && ch.cd.scroll <= 0 && dx <= 12.0 && dy <= 3.0) {
          action = 'scroll';
        } else if (ch.charId === 'edo_tobirama' && ch.cd.s2 <= 0 && dx <= 10.5 && dy <= 2.0) {
          action = 'skill2';
        } else if (ch.charId === 'white_mask' && ch.cd.s2 <= 0 && (ch.kitState?.s2EnhTimer ?? 0) <= 0 && dx <= 9.5 && dy <= 2.0) {
          action = 'skill2';
        } else if (ch.charId === 'taka_sasuke') {
          if (['二技能1段', '二技能2段'].includes(ch.attackState) && ch.cd.s1 <= 0 && dx <= 12.5 && dy <= 2.2) {
            action = 'skill1';
          } else if (ch.cd.s2 <= 0 && ch.cd.s1 <= 0 && dx <= 11.5 && dy <= 2.2) {
            action = 'skill2';
          }
        }
        if (!action && dx <= 6.2 && dy <= 2.2 && !ch.isSuperArmor && !ch.isInvuln) {
          if (ch.charId === 'white_mask' && (ch.kitState?.s2EnhTimer ?? 0) > 0 && ch.cd.s2 <= 0) {
            action = 'skill2';
          } else if (ch.scrollKey === '霸体' && ch.cd.scroll <= 0) {
            action = 'scroll';
          } else if (ch.summonKey === '熊猫' && this._isSummonReady(ch)) {
            action = 'summon';
          } else if (ch.scrollKey === '反' && ch.cd.scroll <= 0 && target.attackState !== '无') {
            action = 'scroll';
          }
        }
        if (action && this._canEmitAction(ch, action)) {
          if (dxRaw > 0.15) out.right = true;
          else if (dxRaw < -0.15) out.left = true;
          out.justPressed[action] = true;
        }
      } else if (!target.isInvuln) {
        // Priority S0: Instant Signature Finisher Windows (白面具神威抓取接火龙卷 / 虚化闪现反打)
        if (wmKamuiGrab) {
          if (ch.cd.s1 <= 0 && this._canEmitAction(ch, 'skill1')) action = 'skill1';
          else if (this._canEmitAction(ch, 'attack')) action = 'attack';
        } else if (wmPhasing && dx <= 12.0 && dy <= 1.85 && this._canEmitAction(ch, 'attack')) {
          action = 'attack';
        }

        // Priority A0: Frame-1 Post-Sub / Post-Invuln Re-Catch! ("玩家秒替原地/无敌结束首帧 -> 反手通灵或飞雷神再拿起手")
        if (
          !action &&
          (this._postSubRecatchArmed || this._invulnJustEndedTimer > 0) &&
          this.cfg.level >= 2 &&
          !hasOpener
        ) {
          // Edo Tobirama full-screen Flying Raijin teleport punish if player is marked!
          if (edoMarked && (ch.cd.s1 <= 0 || ch.s1Stage2Timer > 0 || ch.s1Stage3Timer > 0) && this._canEmitAction(ch, 'skill1')) {
            action = 'skill1';
            this._postSubRecatchArmed = false;
            this._invulnJustEndedTimer = 0;
          } else if (edoMarked && ch.cd.s2 <= 0 && this._canEmitAction(ch, 'skill2')) {
            action = 'skill2';
            this._postSubRecatchArmed = false;
            this._invulnJustEndedTimer = 0;
          } else if (dx <= 12.5 && dy <= 2.8) {
            if (this._postSubRecatchArmed && ch.summonKey !== '蛞蝓' && this._isSummonReady(ch) && dx <= 11.2 && this._canEmitAction(ch, 'summon')) {
              action = 'summon';
              this._postSubRecatchArmed = false;
            } else if (ch.cd.s1 <= 0 && dx <= prof.pokeRange && dy <= 2.1 && this._canEmitAction(ch, 'skill1')) {
              action = 'skill1';
              this._postSubRecatchArmed = false;
              this._invulnJustEndedTimer = 0;
            } else if (ch.cd.s2 <= 0 && dx <= prof.s2Range && dy <= 2.1 && this._canEmitAction(ch, 'skill2')) {
              action = 'skill2';
              this._postSubRecatchArmed = false;
              this._invulnJustEndedTimer = 0;
            }
          }
        }

        // Priority A: Instant post-ult follow-up (鹰佐 OR Ranked 3900+ zero-recovery Ult cancel!)
        const canUltFollowNow =
          this._postUltFollowupTimer > 0 &&
          (ch.attackState === '无' || (ch.rankedUltNoRecovery && ch.attackState === '奥义' && (ch.cancel?.s1 || ch.cancel?.s2 || ch.cancel?.attack)));
        if (!action && canUltFollowNow) {
          if (ch.cd.s1 <= 0 && dx <= prof.pokeRange && dy <= 2.4 && this._canEmitAction(ch, 'skill1')) action = 'skill1';
          else if (ch.cd.s2 <= 0 && dx <= prof.s2Range && dy <= 2.4 && this._canEmitAction(ch, 'skill2')) action = 'skill2';
          else if (dx <= 6.2 && dy <= 1.6 && this._canEmitAction(ch, 'attack')) action = 'attack';
          else if (ch.summonKey !== '蛞蝓' && this._isSummonReady(ch) && dx <= 10.5 && dy <= 2.6 && this._canEmitAction(ch, 'summon')) action = 'summon';
          else if (ch.cd.scroll <= 0 && (ch.scrollKey === '八连臭火' || ch.scrollKey === '八连火' || ch.scrollKey === '散') && dx <= 11.5 && dy <= 2.2 && this._canEmitAction(ch, 'scroll')) {
            action = 'scroll';
          }
        }

        // Priority B: Video 2 Counter-Attack Combo & Own-Sub-CD Stalling ("打反手：组合技拉开身位 + 拖好自己替身CD")
        if (!action && (this._postSubCounterTimer > 0 || stallOwnSubMode) && dx <= 12.0 && dy <= 2.3) {
          if (ch.charId === 'edo_tobirama') {
            if (ch.attackState === '二技能1段' && ch.cd.s1 <= 0 && this._canEmitAction(ch, 'skill1')) {
              action = 'skill1';
            } else if (this._postSubCounterTimer > 0 && ch.cd.s2 <= 0 && ch.cd.s1 <= 0 && dx <= 10.0 && this._canEmitAction(ch, 'skill2')) {
              action = 'skill2';
            }
          } else if (ch.charId === 'taka_sasuke') {
            if (['二技能1段', '二技能2段'].includes(ch.attackState) && ch.cd.s1 <= 0 && dx <= 11.0 && this._canEmitAction(ch, 'skill1')) {
              action = 'skill1';
            } else if (this._postSubCounterTimer > 0 && ch.cd.s2 <= 0 && dx <= 11.5 && this._canEmitAction(ch, 'skill2')) {
              action = 'skill2';
            }
          } else if (ch.charId === 'white_mask') {
            if (['普攻1段', '普攻2段', '普攻3段'].includes(ch.attackState) && ch.cancel.attack && stallOwnSubMode) {
              action = 'attack';
            } else if (this._postSubCounterTimer > 0) {
              if (ch.cd.s2 <= 0 && this._canEmitAction(ch, 'skill2')) action = 'skill2';
              else if (ch.cd.s1 <= 0 && this._canEmitAction(ch, 'skill1')) action = 'skill1';
            }
          }
          if (!action && this._postSubCounterTimer > 0) {
            if (ch.cd.s2 <= 0 && this._canEmitAction(ch, 'skill2')) action = 'skill2';
            else if (ch.cd.s1 <= 0 && this._canEmitAction(ch, 'skill1')) action = 'skill1';
            else if (dx <= 5.6 && this._canEmitAction(ch, 'attack')) action = 'attack';
          }
        }

        if (!action && !hasOpener && ch.summonKey === '蛞蝓' && ch.hp <= 0.8 * ch.maxHp &&
            dx >= 6 && this._isSummonReady(ch) && this._canEmitAction(ch, 'summon')) {
          action = 'summon';
        }

        // Priority B2: Summon Zoning while AI's own sub is on CD & player rushes back in!
        if (
          !action &&
          stallOwnSubMode &&
          ch.summonKey !== '蛞蝓' &&
          !hasOpener &&
          ch.cd.sub > 2.5 &&
          this._isSummonReady(ch) &&
          dx >= 4.2 &&
          dx <= 10.8 &&
          dy <= 2.4 &&
          (target.attackState !== '无' || dx <= 7.5) &&
          this._canEmitAction(ch, 'summon')
        ) {
          action = 'summon';
        }

        if (!action && !hasOpener && !target.isInvuln && !oppSuperArmor && ch.cd.scroll <= 0 &&
            this._canEmitAction(ch, 'scroll')) {
          if (ch.scrollKey === '查克拉' && ch.ultPoints <= ch.maxUltPoints - 2 && dx > 8) action = 'scroll';
          if (ch.scrollKey === '扦插' && dx >= 2.5 && dx <= 5.5 && dy <= 1) action = 'scroll';
          if (ch.scrollKey === '雷电击' && dx <= 11 && dy <= 2.6 && target.attackState !== '无') action = 'scroll';
          if (ch.scrollKey === '水龙卷' && dx >= 2.5 && dx <= 5.5 && dy <= 1) action = 'scroll';
        }

        // Priority D: Precise Lethal Scroll / Summon Finish ONLY (拿到起手绝不浪费高CD资源打普通伤害!)
        if (!action && hasOpener && !oppSubReady) {
          const scrollDmg = SCROLL_LETHAL_DMG[ch.scrollKey] || 0;
          const summonDmg = SUMMON_LETHAL_DMG[ch.summonKey] || 0;
          if (scrollDmg > 0 && ch.cd.scroll <= 0 && target.hp <= scrollDmg && dx <= 11.2 && dy <= 2.1 && this._canEmitAction(ch, 'scroll')) {
            action = 'scroll';
          } else if (summonDmg > 0 && this._isSummonReady(ch) && target.hp <= summonDmg && dx <= 10.0 && dy <= 2.5 && this._canEmitAction(ch, 'summon')) {
            action = 'summon';
          }
        }

        // Priority E: Character-Aware Strict Ultimate Gate (算准玩家替身时间 + 区分奥义出伤快慢与能否接技!)
        if (!action && this._canCastSmartUlt(ch, target, dx, dy, world)) {
          action = 'ultimate';
        }

        // Priority E1: Proactive Chakra-Refund Setup ("主动放脱手一技能 -> 下一帧蹭豆开大!")
        if (
          !action &&
          this.cfg.level >= 3 &&
          hasOpener &&
          !oppRedProt &&
          ch.ultPoints >= ch.ultUnlockPoints &&
          (target.ultPoints < 1 || this._subEstimate(target) >= uProf.minSafeSubCd + 1.2) &&
          target.hp > uProf.killHp &&
          target.hp <= 4800 &&
          !hasActiveFieldLock &&
          ch.cd.s1 <= 0 &&
          dx <= 13.5 &&
          dy <= 1.9 &&
          this._canEmitAction(ch, 'skill1')
        ) {
          action = 'skill1';
        }

        // Priority E2: Combo Continuity Saver (绝不为了拉扯掉连段！发现对手快落地/脱连立刻接招续连!)
        if (!action && comboDropping && !oppSubReady) {
          if (ch.attackState.startsWith('普攻') && ch.cancel.attack && dx <= 7.5 && dy <= 1.65) {
            action = 'attack';
          } else if (ch.charId === 'taka_sasuke' && ch.s2Stage3Timer > 0 && dx <= 13.5 && dy <= 2.2 && this._canEmitAction(ch, 'skill2')) {
            action = 'skill2';
          } else if (dx <= 5.8 && dy <= 1.55 && ch.attackState === '无') {
            action = 'attack';
          } else if (ch.cd.s1 <= 0 && dx <= prof.pokeRange && dy <= 2.1 && this._canEmitAction(ch, 'skill1')) {
            action = 'skill1';
          } else if (ch.cd.s2 <= 0 && dx <= prof.s2Range && dy <= 2.1 && this._canEmitAction(ch, 'skill2')) {
            action = 'skill2';
          }
        }

        // Priority F: Character-Specific Mid-Stage Ranged Looping (Video 1 压墙角拉扯 + Video 2 拖替身CD拉扯 + 骗替身!)
        if (!action && (cornerPinSpacing || (hasOpener && oppHasSubOrSoon) || (stallOwnSubMode && hasOpener)) && this.cfg.spacing >= 0.5 && !oppRedProt) {
          action = this._decideSubBaitPoke(ch, target, dx, dy);
        }

        // Priority G: Oki / Ground-Sweep Punish on downed player (`躺地`)
        if (!action && this.cfg.level >= 3 && target.hitState === '躺地' && !oppRedProt && dx <= 14.0 && dy <= 2.2) {
          if (ch.charId === 'taka_sasuke' && ch.s2Stage3Timer > 0 && this._canEmitAction(ch, 'skill2')) action = 'skill2';
          else if (!oppHasSubOrSoon && ch.cd.s1 <= 0 && dx <= prof.pokeRange && this._canEmitAction(ch, 'skill1')) action = 'skill1';
          else if (!oppHasSubOrSoon && ch.cd.s2 <= 0 && dx <= prof.s2Range && this._canEmitAction(ch, 'skill2')) action = 'skill2';
          else if (dx <= 5.4 && this._canEmitAction(ch, 'attack')) action = 'attack';
        }

        // Priority H: Pure Reactive Whiff Punish + Edo Marked Teleport Punish (抓技能后摇 / 飞雷神全屏瞬移抓人!)
        if (!action && this.cfg.level >= 3 && !hasOpener) {
          const oppCommittedSkill =
            target.attackState !== '无' &&
            target.attackState !== '替身' &&
            !target.attackState.startsWith('普攻') &&
            target.animTime > 0.14;

          if (edoMarked && (oppCommittedSkill || dx <= 20.0)) {
            if ((ch.cd.s1 <= 0 || ch.s1Stage2Timer > 0 || ch.s1Stage3Timer > 0) && this._canEmitAction(ch, 'skill1')) {
              action = 'skill1';
            } else if (ch.cd.s2 <= 0 && this._canEmitAction(ch, 'skill2')) {
              action = 'skill2';
            }
          } else if (oppCommittedSkill && dx > 3.5 && dx <= prof.pokeRange && dy <= 2.2) {
            if (ch.cd.s1 <= 0 && this._canEmitAction(ch, 'skill1')) action = 'skill1';
            else if (ch.cd.s2 <= 0 && dx <= prof.s2Range && this._canEmitAction(ch, 'skill2')) action = 'skill2';
          }
        }

        // Priority I: Character-specific high-level kit AI (when NOT sub-baiting and NOT red-prot!)
        if (!action && this.cfg.level >= 2 && ch.kit?.hardAiDecide && !(hasOpener && oppHasSubOrSoon) && !oppRedProt) {
          const kitState = this.aiState === '拉扯' ? '追击' : this.aiState;
          const kitAct = ch.kit.hardAiDecide(ch, kitState, dx, dy, target, world);
          if (kitAct && kitAct !== 'ultimate' && kitAct !== 'scroll' && kitAct !== 'summon' && this._canEmitAction(ch, kitAct)) {
            action = kitAct;
          }
        }

        // Priority J: High-DPS Combo Execution & Proactive Neutral Footsies
        if (!action && !(hasOpener && oppHasSubOrSoon) && !oppRedProt) {
          if (this.aiState === '攻击') {
            if (hasOpener && !oppHasSubOrSoon) {
              // Full high-DPS combo chain when player has NO sub!
              if (ch.charId === 'taka_sasuke' && ['二技能1段', '二技能2段'].includes(ch.attackState) && ch.cd.s1 <= 0 && this._canEmitAction(ch, 'skill1')) {
                action = 'skill1'; // 鹰佐高伤二接一组合技
              } else if ((ch.s2Stage2Timer > 0 || ch.s2Stage3Timer > 0) && this._canEmitAction(ch, 'skill2')) {
                action = 'skill2';
              } else if ((ch.s1Stage2Timer > 0 || ch.s1Stage3Timer > 0) && this._canEmitAction(ch, 'skill1')) {
                action = 'skill1';
              } else if (ch.attackState.startsWith('普攻') && ch.cancel.attack && dx <= 7.2 && dy <= 1.6) {
                action = 'attack';
              } else if (ch.cd.s1 <= 0 && dx <= prof.pokeRange && dy <= 2.0 && this._canEmitAction(ch, 'skill1')) {
                action = 'skill1';
              } else if (ch.cd.s2 <= 0 && dx <= prof.s2Range && dy <= 2.0 && this._canEmitAction(ch, 'skill2')) {
                action = 'skill2';
              } else if (this._canEmitAction(ch, 'attack')) {
                action = 'attack';
              }
            } else {
              // Neutral close-range contest (no deadzone!)
              if (ch.cd.s1 <= 0 && dx <= 11.5 && dy <= 1.85 && this._canEmitAction(ch, 'skill1')) action = 'skill1';
              else if (ch.cd.s2 <= 0 && dx <= 9.5 && dy <= 1.85 && this._canEmitAction(ch, 'skill2')) action = 'skill2';
              else if (this._canEmitAction(ch, 'attack')) action = 'attack';
            }
          } else if (this.aiState === '拉扯') {
            if (ch.charId === 'edo_tobirama' && ch.attackState === '普攻1段' && ch.cancel.attack && dy <= 1.75) {
              action = 'attack';
            } else if (ch.cd.s1 <= 0 && dx <= prof.pokeRange && dy <= 1.75 && this._canEmitAction(ch, 'skill1')) {
              action = 'skill1';
            } else if (ch.cd.s2 <= 0 && dx <= prof.s2Range && dy <= 1.75 && (!oppHasSubOrSoon || target.attackState !== '无' || dx <= 8.5) && this._canEmitAction(ch, 'skill2')) {
              action = 'skill2';
            } else if (ch.charId === 'edo_tobirama' && ch.attackState === '无' && dx >= 4.5 && dx <= 12.6 && dy <= 1.65) {
              action = 'attack';
            }
          } else if (this.aiState === '追击') {
            if (ch.attackState.startsWith('普攻') && ch.cancel.attack && dx <= 7.5 && dy <= 1.55) {
              action = 'attack';
            } else if (hasOpener && !oppSubReady && ch.attackState === '无' && dx <= 5.8 && dy <= 1.45) {
              // Fix: immediately start normals in chase state when close to juggled/stunned opponent!
              action = 'attack';
            } else if (!oppHasSubOrSoon && ch.cd.s1 <= 0 && dx <= prof.pokeRange && dy <= 1.95 && this._canEmitAction(ch, 'skill1')) {
              action = 'skill1';
            } else if (!oppHasSubOrSoon && ch.cd.s2 <= 0 && dx <= prof.s2Range && dy <= 1.95 && this._canEmitAction(ch, 'skill2')) {
              action = 'skill2';
            }
          }
        }

        if (action && this._canEmitAction(ch, action)) {
          const centerSideDir = target.baseX <= mapCenterX ? 1 : -1;
          const steerToCenter =
            (ch.charId === 'white_mask' && action === 'attack' && ch.attackState === '普攻3段' && (cornerPinSpacing || stallOwnSubMode || oppHasSubOrSoon)) ||
            (ch.charId === 'taka_sasuke' && action === 'skill2' && (ch.s2Stage3Timer > 0 || ch.attackState === '二技能3段') && (cornerPinSpacing || stallOwnSubMode || oppHasSubOrSoon));
          if (steerToCenter) {
            out.right = centerSideDir > 0;
            out.left = centerSideDir < 0;
          } else {
            if (dxRaw > 0.15) out.right = true;
            else if (dxRaw < -0.15) out.left = true;
          }
          out.justPressed[action] = true;
        }
      } // end if (!oppSuperArmor && !target.isInvuln)
    }

    // 5. Continuous 2.5D Movement (Active Micro-Feint Oscillations & Crisp Y-Alignment — NEVER stands idle!)
    if (this.aiState === '拉扯') {
      const inCornerOrStall = cornerPinSpacing || stallOwnSubMode || oppRedProt;
      const bandMin = inCornerOrStall ? Math.max(prof.baitMin, 7.2) : (hasOpener && oppHasSubOrSoon ? prof.baitMin : prof.optMin);
      const bandMax = inCornerOrStall ? Math.max(prof.baitMax, 13.0) : (hasOpener && oppHasSubOrSoon ? prof.baitMax : prof.optMax);
      const nearLeft = ch.baseX < WORLD.MAP_X_MIN + 3.5;
      const nearRight = ch.baseX > WORLD.MAP_X_MAX - 3.5;

      const centerSideDir = target.baseX <= mapCenterX ? 1 : -1;
      const aiOnCenterSide = (ch.baseX - target.baseX) * centerSideDir >= 0;

      if (inCornerOrStall && !aiOnCenterSide && dx < 8.0) {
        if (centerSideDir > 0) out.right = true;
        else out.left = true;
      } else if (dx < bandMin) {
        if (centerSideDir > 0 && !nearRight) out.right = true;
        else if (centerSideDir < 0 && !nearLeft) out.left = true;
        else if (dxRaw > 0 && !nearLeft) out.left = true;
        else if (dxRaw < 0 && !nearRight) out.right = true;
      } else if (dx > bandMax) {
        if (dxRaw > 0) out.right = true;
        else out.left = true;
      } else {
        if (this._feintOscDir > 0) {
          if (dxRaw > 0 && !nearLeft) out.left = true;
          else if (dxRaw < 0 && !nearRight) out.right = true;
        } else {
          if (dxRaw > 0) out.right = true;
          else out.left = true;
        }
      }

      const wantAlign = (hasOpener && oppHasSubOrSoon) || ch.cd.s1 <= 0 || ch.cd.s2 <= 0 || ch.charId === 'edo_tobirama';
      if (wantAlign && !target.isInvuln && dx >= bandMin - 1.5 && dx <= prof.pokeRange) {
        if (dy > 0.55) {
          out.up = dyRaw > 0;
          out.down = dyRaw < 0;
        }
      } else {
        if (ch.baseY < WORLD.MAP_Y_MIN + 1.2) this.strafeDirY = 1;
        if (ch.baseY > WORLD.MAP_Y_MAX - 1.2) this.strafeDirY = -1;
        if (dy < 1.3) {
          out.up = this.strafeDirY > 0;
          out.down = this.strafeDirY < 0;
        } else if (dy > 2.8) {
          out.up = dyRaw > 0;
          out.down = dyRaw < 0;
        }
      }
    } else if (this.aiState === '追击') {
      if (dx > 2.8) {
        out.right = dxRaw > 0;
        out.left = dxRaw < 0;
      }
      if (dy > 0.45) {
        out.up = dyRaw > 0;
        out.down = dyRaw < 0;
      }
    } else if (this.aiState === '走位') {
      const nearLeft = ch.baseX < WORLD.MAP_X_MIN + 3.0;
      const nearRight = ch.baseX > WORLD.MAP_X_MAX - 3.0;
      const centerSideDir = target.baseX <= mapCenterX ? 1 : -1;
      if (centerSideDir > 0 && !nearRight) out.right = true;
      else if (centerSideDir < 0 && !nearLeft) out.left = true;
      else if (dxRaw > 0 && !nearLeft) out.left = true;
      else if (dxRaw < 0 && !nearRight) out.right = true;
      if (ch.baseY < WORLD.MAP_Y_MIN + 1.1) this.strafeDirY = 1;
      if (ch.baseY > WORLD.MAP_Y_MAX - 1.1) this.strafeDirY = -1;
      out.up = this.strafeDirY > 0;
      out.down = this.strafeDirY < 0;
    } else if (this.aiState === '攻击') {
      if (dy > 0.45) {
        out.up = dyRaw > 0;
        out.down = dyRaw < 0;
      }
      if (dx > 2.5) {
        out.right = dxRaw > 0;
        out.left = dxRaw < 0;
      }
    }

    return out;
  }
}


  /* ===== src/engine/characters/white_mask.js ===== */
/* src/engine/characters/white_mask.js */

/**
 * 《HTML火影1.0》宇智波带土 [忍界大战 · 白面具]
 * Core battle logic module
 *
 * Signature mechanics faithfully reproduced:
 * - Mutual Skill Enhancement (一技能命中/释放 -> 3.5s 二技能强化; 二技能释放 -> 3.5s 一技能强化)
 * - Normal S1 Fire Wave (`一技能火`, brakes on first hit) vs Enhanced S1 Giant Fire Wave (`一技能强化火` + `一技能火坑大`)
 * - Normal S2 Kamui Dash-Grab (`二技能1段`, 650 dmg, traps target in Kamui pocket 1.6s!)
 * - Enhanced S2 Kamui Phasing (`虚化`, 1.6s translucent phase + 1.8s invuln -> Attack unleashes `二技能强化`!)
 * - Kamui Pocket follow-ups: Attack -> `强化普攻` (Paper Bomb Drop), S1 -> `组合技` (Wind Vortex + Fire Pillar!), Sub-Skill 1 (Q, >=2 orbs) -> `小奥义` (Enter Kamui Space + Black Rods Pin, S1/S2 CD -1s!)
 * - Exclusive Secret Scroll `反` -> `宇智波反弹` (50% DR Lv3 Shield parry counter -> teleport behind enemy 500 dmg slam, OR press Attack during stage 1/2 to Kamui-warp escape!)
 * - Full Ult (`奥义` Gedo Statue / Ten-Tails Blast, exits Kamui Space with grab if inside!)
 */

const WM_AUDIO = {
  a1: ['assets/audio/wm_1a.mp3', 'assets/audio/wm_1a_2.mp3'],
  a2: ['assets/audio/wm_2a.mp3', 'assets/audio/wm_2a_2.mp3'],
  a3: ['assets/audio/wm_3a.mp3', 'assets/audio/wm_3a_2.mp3'],
  a4: ['assets/audio/wm_4a.mp3', 'assets/audio/wm_4a_2.mp3'],
  a5: ['assets/audio/wm_5a.mp3', 'assets/audio/wm_5a_2.mp3'],
  s1: ['assets/audio/wm_s1.mp3', 'assets/audio/wm_s1_2.mp3'],
  s1e: ['assets/audio/wm_s1_enh.mp3', 'assets/audio/wm_s1_enh_2.mp3'],
  fireSfx: ['assets/audio/wm_fire_sfx1.mp3', 'assets/audio/wm_fire_sfx2.mp3'],
  s2: ['assets/audio/wm_s2.mp3', 'assets/audio/wm_s2_2.mp3'],
  s2e: ['assets/audio/wm_s2_enh.mp3', 'assets/audio/wm_s2_enh_2.mp3'],
  s2p: ['assets/audio/wm_s2_phase.mp3', 'assets/audio/wm_s2_phase_2.mp3', 'assets/audio/wm_s2_phase_3.mp3', 'assets/audio/wm_s2_phase_4.mp3'],
  combo: ['assets/audio/wm_combo.mp3'],
  reflectUp: ['assets/audio/wm_reflect_up_1.mp3', 'assets/audio/wm_reflect_up_2.mp3'],
  reflectBlock: ['assets/audio/wm_reflect_block.mp3'],
  reflect: ['assets/audio/wm_reflect.mp3'],
  ult: ['assets/audio/wm_ult.mp3'],
  kamui: ['assets/audio/wm_kamui_release.mp3'],
};

function playWmSfx(world, key, channel = 'voice') {
  const list = WM_AUDIO[key];
  if (list && list.length) world.playSfx(world.rng.pick(list), channel);
}

const WhiteMaskKit = {
  id: 'white_mask',

  init(ch) {
    ch.kitState = {
      s1EnhTimer: 0.0,       // 一技能强化计时 (3.5s)
      s2EnhTimer: 0.0,       // 二技能强化计时 (3.5s)
      kamuiGrabTimer: 0.0,   // 神威抓取计时 (1.6s)
      phaseTimer: 0.0,       // 二技能虚化计时 (1.6s)
      kamuiTargets: [],      // 神威抓取目标
      reflectCanWarp: false, // 反弹可位移
      inKamuiSpace: false,   // 是否进入神威空间
      redEyeGlow: false,     // 红眼强化特效
      a4ManualDir: 0,        // 4A空中玩家主动调头方向
    };
    if (ch.scrollKey === '反') {
      ch.uiIcons.scroll = 'assets/ui/icon_wm_reflect.webp';
    }
  },

  update(ch, dt, world) {
    const ks = ch.kitState;

    // 1. S1 Enhancement Timer (一技能强化计时)
    if (ks.s1EnhTimer > 0) {
      ks.s1EnhTimer -= dt;
      ch.energy = clamp((ks.s1EnhTimer / 3.0) * 100.0, 0, 100);
      if (ks.s1EnhTimer <= 0) {
        ks.s1EnhTimer = 0;
        ks.redEyeGlow = ks.s2EnhTimer > 0;
        if (!ks.redEyeGlow) ch.energy = 0;
      }
    }

    // 2. S2 Enhancement Timer (二技能强化计时)
    if (ks.s2EnhTimer > 0) {
      ks.s2EnhTimer -= dt;
      ch.energy = clamp((ks.s2EnhTimer / 3.0) * 100.0, 0, 100);
      if (ks.s2EnhTimer <= 0) {
        ks.s2EnhTimer = 0;
        ks.redEyeGlow = ks.s1EnhTimer > 0;
        if (!ks.redEyeGlow) ch.energy = 0;
      }
    }

    // 3. Kamui Grab Timer (神威抓取计时) & Timeout Spit-Out
    if (ks.kamuiGrabTimer > 0) {
      ks.kamuiGrabTimer -= dt;
      ch.yellowBars.s1 = clamp(ks.kamuiGrabTimer / 1.6, 0, 1);
      ch.yellowSecs.s1 = ks.kamuiGrabTimer;
      if (ks.kamuiGrabTimer <= 0) {
        ks.kamuiGrabTimer = 0;
        playWmSfx(world, 'kamui');
        world.spawnPureVfx('fx_kamui_out', ch.baseX + 0.5 * ch.facing, ch.baseY, ch.facing, {
          atlasId: 'extra',
          animKey: 'fx_kamui_out',
          unitySceneKey: 'kamui_fx:时空间特效放大',
          zOffset: 4.0,
          duration: 0.45,
          scale: 1.0,
        });
        for (const t of ks.kamuiTargets) {
          if (!t.isDead) {
            t.baseAlpha = 1.0;
            t.spriteAlpha = 1.0;
            t.baseX = clamp(ch.baseX + 0.5 * ch.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
            t.baseY = ch.baseY;
            t.airHeight = ch.airHeight + 4.0;
            t.launch(2, 8.0, '空中受击1');
          }
        }
        ks.kamuiTargets = [];
      }
    } else if (ks.s1EnhTimer > 0) {
      ch.yellowBars.s1 = clamp(ks.s1EnhTimer / 3.5, 0, 1);
      ch.yellowSecs.s1 = ks.s1EnhTimer;
    } else {
      ch.yellowBars.s1 = 0;
      ch.yellowSecs.s1 = 0;
    }

    // 4. S2 Phasing Timer (二技能虚化计时) or S2 Enhancement Timer (3.5s)
    if (ks.phaseTimer > 0 && !ch.isFrozen) {
      ks.phaseTimer -= dt;
      ch.yellowBars.s2 = clamp(ks.phaseTimer / 1.6, 0, 1);
      ch.yellowSecs.s2 = ks.phaseTimer;
      if (ks.phaseTimer <= 0) {
        ks.phaseTimer = 0;
        ch.specialForm = '暂无';
        ch.setInvuln(0.02);
      }
    } else if (ks.phaseTimer <= 0) {
      if (ks.s2EnhTimer > 0) {
        ch.yellowBars.s2 = clamp(ks.s2EnhTimer / 3.5, 0, 1);
        ch.yellowSecs.s2 = ks.s2EnhTimer;
      } else {
        ch.yellowBars.s2 = 0;
        ch.yellowSecs.s2 = 0;
      }
    }

    // 5. Phasing animation override
    if (ch.attackState === '无' && ch.hitState === '无' && ch.specialForm === '虚化') {
      const targetAnim = ch.inputDir.x !== 0 || ch.inputDir.y !== 0 ? '移动（虚化）' : '待机（虚化）';
      if (ch.currentAnim !== targetAnim) ch.playAnim(targetAnim, 0);
    }

    // 5b. White Mask 4A directional turn-around (`白面具反着A时4A可调头`):
    // - Before f=2 teleport (t < 0.29s): allow steering teleport facing from held/tapped inputDir.x!
    // - After f=2 reappear (0.29s..0.54s): if player actively taps a new direction, steer shuriken throw!
    if (ch.attackState === '普攻4段') {
      if (ch.animTime < 0.285 && (ch.inputDir.x !== 0 || ch.dirJustPressedX !== 0)) {
        const wantX = ch.dirJustPressedX || ch.inputDir.x;
        if (wantX !== 0) ch.setFacing(wantX);
      } else if (ch.animTime >= 0.29 && ch.animTime < 0.54 && ch.dirJustPressedX !== 0) {
        ks.a4ManualDir = ch.dirJustPressedX;
      }
    } else if (ks.a4ManualDir !== 0) {
      ks.a4ManualDir = 0;
    }

    // 6. Sub-Skill 1 disabled
    ch.cancel.sub1 = false;
    ch.uiIcons.sub1 = null;
    ch.yellowBars.sub1 = 0;
    ch.yellowSecs.sub1 = 0;
  },

  updateArmor(ch) {
    if (
      ch.armorLevel < 3 &&
      ['奥义', '宇智波反弹1段', '宇智波反弹2段', '宇智波反弹3段'].includes(ch.attackState)
    ) {
      ch.armorLevel = 3;
    }
    if (
      ch.armorLevel !== 1 &&
      !ch.isSuperArmor &&
      ['一技能1段', '二技能1段', '二技能强化', '一技能强化', '组合技', '反弹过渡'].includes(ch.currentAnim)
    ) {
      ch.armorLevel = 1;
    }
    if (
      ch.armorLevel >= 1 &&
      !ch.isSuperArmor &&
      ['普攻1段', '普攻2段', '普攻3段', '普攻4段', '普攻5段', '强化普攻'].includes(ch.currentAnim)
    ) {
      ch.armorLevel = 0;
    }
  },

  // ==================== INPUT HANDLERS ====================
  useAttack(ch, world) {
    const ks = ch.kitState;
    // 1. Normal 1A
    if (ch.attackState === '无' && ks.kamuiGrabTimer <= 0 && ch.specialForm === '暂无') {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻1段', '普攻1段', 0, true, world);
      return true;
    }
    // 2. Uchiha Reflection Teleport Cancel
    if ((ch.attackState === '宇智波反弹1段' || ch.attackState === '宇智波反弹2段') && ks.reflectCanWarp) {
      ks.reflectCanWarp = false;
      ch.setVanish(0.25);
      world.spawnPureVfx('fx_kamui_in', ch.baseX, ch.baseY, ch.facing, {
        atlasId: 'extra',
        animKey: 'fx_kamui_in',
        unitySceneKey: 'kamui_fx:时空间特效缩小',
        zOffset: 2.0,
        duration: 0.45,
        scale: 1.0,
      });
      ch.enterAttackStage('反弹过渡', '反弹过渡', 0, true, world);
      return true;
    }
    // 3. Enhanced Normal Attack (Paper Bomb Drop on Kamui target)
    if (ch.attackState === '无' && ks.kamuiGrabTimer > 0 && ch.specialForm === '暂无') {
      ks.kamuiGrabTimer = 1.2;
      ch.cancel.attack = false;
      ch.enterAttackStage('强化普攻', '强化普攻', 0, true, world);
      return true;
    }
    // 4. Phasing Dash-Grab Strike
    if (ch.attackState === '无' && ch.specialForm === '虚化') {
      ch.specialForm = '暂无';
      ch.setInvuln(0.02);
      ch.enterAttackStage('二技能强化', '二技能强化', 0, true, world);
      ks.phaseTimer = 0;
      return true;
    }
    // 5-8. Normal Chain 2A..5A
    if (ch.attackState === '普攻1段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻2段', '普攻2段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻2段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻3段', '普攻3段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻3段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻4段', '普攻4段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻4段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻5段', '普攻5段', 0, true, world);
      ch.jump(0.1, 20.0, 10.0);
      return true;
    }
    return false;
  },

  useSkill1(ch, world) {
    const ks = ch.kitState;
    if ((ch.attackState !== '无' && !ch.cancel.s1) || ch.cd.s1 > 0) return false;

    // 1. Normal S1 (一技能1段)
    if (ks.s1EnhTimer <= 0 && ks.kamuiGrabTimer <= 0) {
      const cd = 10.0;
      ch.setCooldown('一技能', cd);
      ch.enterAttackStage('一技能1段', '一技能1段', 0, true, world);
      return true;
    }
    // 2. Enhanced S1 (一技能强化)
    if (ks.s1EnhTimer > 0 && ks.kamuiGrabTimer <= 0) {
      const cd = 12.0;
      ch.setCooldown('一技能', cd);
      ch.enterAttackStage('一技能强化', '一技能强化', 0, true, world);
      ks.s1EnhTimer = 0;
      ks.redEyeGlow = false;
      ch.energy = 0;
      return true;
    }
    // 3. Combo Skill (组合技: S1 while target trapped in Kamui!)
    if (ks.kamuiGrabTimer > 0) {
      ks.kamuiGrabTimer = 0.5;
      const cd = 12.0;
      ch.setCooldown('一技能', cd);
      ch.enterAttackStage('组合技', '组合技', 0, true, world);
      ks.s1EnhTimer = 0;
      ks.redEyeGlow = false;
      ch.energy = 0;
      return true;
    }
    return false;
  },

  useSkill2(ch, world) {
    const ks = ch.kitState;
    if (ch.cd.s2 > 0) return false;

    // 1. Normal S2 (二技能1段)
    if ((ch.attackState === '无' || ch.cancel.s2) && ks.s2EnhTimer <= 0) {
      const cd = 10.0;
      ch.setCooldown('二技能', cd);
      ch.setInvuln(0.35);
      ch.enterAttackStage('二技能1段', '二技能1段', 0, true, world);
      return true;
    }
    // 2. Enhanced S2 — Kamui Phasing (虚化)
    if ((ch.attackState === '无' || ch.cancel.s1 || ch.cancel.s2) && ks.s2EnhTimer > 0) {
      const cd = 12.0;
      ch.setCooldown('二技能', cd);
      ch.enterAttackStage('无', '移动（虚化）', 0, true, world);
      ch.specialForm = '虚化';
      ks.phaseTimer = 1.6;
      ch.setInvuln(1.8);
      ks.s2EnhTimer = 0;
      ks.redEyeGlow = false;
      ch.energy = 0;
      playWmSfx(world, 's2p');
      world.showSubtitle('神威·虚化！', 1.2);
      return true;
    }
    return false;
  },

  useScroll(ch, world) {
    if (ch.scrollKey !== '反') return null; // delegate to normal scroll
    if (
      ch.hitState !== '无' ||
      (ch.attackState !== '无' && !ch.cancel.item) ||
      ch.cd.scroll > 0 ||
      ch.isFrozen
    ) {
      return false;
    }
    ch.enterAttackStage('宇智波反弹1段', '宇智波反弹1段', 0, true, world);
    ch.armorLevel = 3;
    ch.land();
    ch.setCooldown('秘卷', 25.0);
    ch.startShield(0.5);
    return true;
  },

  useComboShortcut(ch, world) {
    const ks = ch.kitState;
    // Anti-ghosting combo shortcut: if enemy trapped in Kamui -> unleash Wind+Fire Combo immediately!
    if (ks.kamuiGrabTimer > 0 && ch.cd.s1 <= 0) {
      return this.useSkill1(ch, world, { isFresh: true });
    }
    if (ks.s2EnhTimer > 0 && ch.cd.s2 <= 0) {
      return this.useSkill2(ch, world, { isFresh: true });
    }
    return false;
  },

  onOwnerDeath(ch,world) {
    const ks=ch.kitState;
    if(world.kamuiOwner===ch) {
      world.kamuiOwner=null;
      ks.inKamuiSpace=world.kamuiSpaceActive=false;
    }
    for(const target of ks.kamuiTargets) {
      if(target.isDead)continue;
      target.baseAlpha=target.spriteAlpha=1;
      if(target.hitState==='抓取' && target.grabTag==='白面具抓取') {
        target.airHeight=1;
        target.grabTimer=.01;
      }
    }
    ks.kamuiTargets=[];
    ks.kamuiGrabTimer=0;
  },

  useSubSkill1(ch, world, ctx) {
    const ks = ch.kitState;
    if (!ctx.justPressed || ch.ultPoints < 2 || world.kamuiSpaceActive ||
        ch.attackState.includes('奥义') || !ks.spaceEligible || ks.kamuiGrabTimer <= 0 ||
        !ks.kamuiTargets.some(t => !t.isDead && t.hitState === '抓取' && t.grabTag === '白面具抓取')) return false;
    ch.ultPoints -= 2;
    ks.spaceEligible = false;
    ks.inKamuiSpace = world.kamuiSpaceActive = true;
    world.kamuiOwner = ch;
    world.kamuiTime = 10;
    ch.cd.s1 = Math.max(0,ch.cd.s1-1);
    ch.cd.s2 = Math.max(0,ch.cd.s2-1);
    ks.kamuiGrabTimer = .001; // use the existing release and visibility cleanup
    world.showSubtitle('神威空间', 1);
    return true;
  },

  useUlt(ch, world) {
    const ks = ch.kitState;
    if (
      ch.ultPoints < ch.ultUnlockPoints ||
      ch.hitState !== '无' ||
      (ch.attackState !== '无' && !ch.cancel.ult) ||
      ch.isFrozen
    ) {
      return false;
    }
    ch.enterAttackStage('奥义', '奥义', 0, true, world);
    ch.ultPoints = 0;
    ch.land();
    ch.armorLevel = 3;
    ch.stats.ultsUsed += 1;
    world.triggerUltCutin(ch, '通灵之术 · 外道魔像');
    return true;
  },

  // ==================== CALLBACKS ====================
  onGrabCallback(ch, cbName, victim, world) {
    const ks = ch.kitState;
    ks.spaceEligible = cbName === '二技能抓取命中检测';
    if (cbName === '二技能抓取命中检测') {
      if (!ks.kamuiTargets.includes(victim)) ks.kamuiTargets.push(victim);
      victim.baseAlpha = 0;
      victim.spriteAlpha = 0.05;
      ks.kamuiGrabTimer = 1.6;
      world.showSubtitle('结束了！', 1.5);
    } else if (cbName === '奥义抓取命中检测') {
      if (!ks.kamuiTargets.includes(victim)) ks.kamuiTargets.push(victim);
      victim.baseAlpha = 0;
      victim.spriteAlpha = 0.05;
      ks.kamuiGrabTimer = 2.0;
      world.showSubtitle('意外的顽强呢！', 2.0);
    }
  },

  onDamaged(ch, world) {
    // Uchiha Reflection Parry Counter!
    if (ch.attackState === '宇智波反弹1段' && ch.isShield) {
      world.triggerTimeStop(ch, 0.1, 1.1);
      world.triggerScreenFlash('#ef4444', 0.45, 0.25);
      world.showSubtitle('宇智波反弹！！', 1.5);
      ch.enterAttackStage('宇智波反弹2段', '宇智波反弹2段', 0, true, world);
      ch.setCooldown('秘卷', 18.0);
    }
  },

  // ==================== EXACT A动画事件 ====================
  onAnimEvent(ch, anim, f, world) {
    const dir = ch.facing;
    const ks = ch.kitState;

    if (anim === '普攻1段') {
      if (f === 1) {
        ch.dashHorizontal(0.5, 15.0, 15.0);
        playWmSfx(world, 'a1');
      } else if (f === 2) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 1.0 * dir, y: ch.baseY, followType: '跟随底座', w: 7.5, h: 1.5,
          label: '普攻1段', airRange: [0, 5.2], duration: 0.15, dmg: 140, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 5.5, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.5, anim: '地面受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 15.0, kbDrag: 7.0,
          shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 3,
        });
      }
    } else if (anim === '普攻2段') {
      if (f === 1) {
        ch.dashHorizontal(1.0, 20.0, 20.0);
        playWmSfx(world, 'a2');
      } else if (f === 2) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 1.6 * dir, y: ch.baseY, followType: '跟随底座', w: 8.6, h: 1.5,
          label: '普攻2段', airRange: [0, 5.0], duration: 0.15, dmg: 90, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 3.5, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.6, anim: '地面受击2' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 24.0, kbDrag: 6.0,
          shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 3,
        });
      } else if (f === 3) {
        ch.dashHorizontal(3.0, 35.0, 20.0);
      } else if (f === 4) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 0.5 * dir, y: ch.baseY, followType: '跟随底座', w: 12.0, h: 1.5,
          label: '普攻2段', airRange: [0, 5.0], duration: 0.15, dmg: 150, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 7.7, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.68, anim: '地面受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 23.0, kbDrag: 7.0,
          shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 3,
        });
      } else if (f === 5) {
        world.spawnDust('dash', ch.baseX, ch.baseY, dir);
      }
    } else if (anim === '普攻3段') {
      if (f === 1) {
        ch.dashHorizontal(2.0, 20.0, 15.0);
        playWmSfx(world, 'a3');
      } else if (f === 2) {
        world.spawnDust('dash', ch.baseX + 0.5 * dir, ch.baseY, dir);
        world.spawnPureVfx('wm_3a_rock', ch.baseX + 1.5 * dir, ch.baseY, dir, {
          unitySceneKey: 'wm_pure:3a碎石',
          duration: 0.5,
          scale: 1.0,
        });
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 2.3 * dir, y: ch.baseY, followType: '跟随底座', w: 13.0, h: 1.5,
          label: '普攻3段', airRange: [0, 6.0], duration: 0.2, dmg: 180, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 13.0, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 1.15, anim: '地面受击2' },
          vsGround: { eff: '击飞', param: 15.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 24.0, kbDrag: 8.0,
          hitstop: 0.15, selfHitstop: 0.05, shakeType: '两次', shakeParam: 2, hitVfxType: '打击', hitVfxParam: 4,
        });
      }
    } else if (anim === '普攻4段') {
      if (f === 1) {
        ks.a4ManualDir = 0;
        ch.setVanish(0.5);
        playWmSfx(world, 'a4');
        world.spawnPureVfx('fx_kamui_in', ch.baseX, ch.baseY, dir, {
          atlasId: 'extra', animKey: 'fx_kamui_in', unitySceneKey: 'wm_pure:普攻神威', zOffset: 2.5, duration: 0.45, scale: 1.0,
        });
      } else if (f === 2) {
        ch.teleportX(9.5);
        ch.hover(5.0);
        ch.flipSelf();
      } else if (f === 21) {
        const atLeftWall = Math.abs(ch.baseX - WORLD.MAP_X_MIN) <= 2.0;
        const atRightWall = Math.abs(ch.baseX - WORLD.MAP_X_MAX) <= 2.0;
        if (atLeftWall || atRightWall) {
          const wallX = atLeftWall ? WORLD.MAP_X_MIN : WORLD.MAP_X_MAX;
          const enemy = world.findNearestEnemy(ch);
          const enemyInThatCorner = Boolean(enemy && Math.abs(enemy.baseX - wallX) <= 6.5);
          ch.teleportX(5.0);
          // Only flip back toward the wall when trapping a cornered enemy there!
          // When doing 反着A against an empty back wall, keep facing into the arena (调头)!
          if (enemyInThatCorner && ks.a4ManualDir === 0) {
            ch.flipSelf();
          }
        }
        world.spawnPureVfx('fx_kamui_out', ch.baseX, ch.baseY, ch.facing, {
          atlasId: 'extra', animKey: 'fx_kamui_out', unitySceneKey: 'wm_pure:普攻神威', zOffset: 3.0, duration: 0.45, scale: 1.0,
        });
      } else if (f === 3) {
        if (ks.a4ManualDir !== 0) {
          ch.setFacing(ks.a4ManualDir);
          ks.a4ManualDir = 0;
        }
        this._spawnShuriken(ch, world);
        ch.jump(1.0, 15.0, 10.0);
        ch.dashHorizontal(1.5, -13.0, 15.0);
      } else if (f === 4) {
        ch.jump(7.0, -25.0, 10.0);
      } else if (f === 5) {
        world.spawnDust('land', ch.baseX, ch.baseY, dir);
        ch.land();
      }
    } else if (anim === '强化普攻') {
      if (f === 1) {
        world.spawnPureVfx('wind_field', ch.baseX, ch.baseY, dir, { duration: 1.6, scale: 1.2 });
        ch.jump(4.0, 20.0, 10.0);
        playWmSfx(world, 'a5');
      } else if (f === 2) {
        this._spawnPaperBomb(ch, world);
      } else if (f === 21) {
        ks.kamuiGrabTimer = 0;
        for (const t of ks.kamuiTargets) {
          if (!t.isDead) {
            t.applyHitstop(0.2);
            t.baseAlpha = 1.0;
            t.spriteAlpha = 1.0;
            t.baseX = clamp(ch.baseX + 3.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
            t.baseY = ch.baseY;
            t.airHeight = 4.2;
            t.launch(2, 2.0, '空中受击1');
          }
        }
        ks.kamuiTargets = [];
      } else if (f === 3) {
        ch.jump(5.0, -15.0, 10.0);
      } else if (f === 4) {
        world.spawnDust('land', ch.baseX, ch.baseY, dir);
        ch.land();
      }
    } else if (anim === '普攻5段') {
      if (f === 1) {
        ch.setVanish(0.5);
        playWmSfx(world, 'kamui');
        world.spawnPureVfx('fx_kamui_in', ch.baseX, ch.baseY, dir, { atlasId: 'extra', animKey: 'fx_kamui_in', zOffset: 2.5, duration: 0.45, scale: 1.3 });
      } else if (f === 2) {
        ch.teleportX(13.0);
        ch.land();
        ch.flipSelf();
        world.spawnDust('dash', ch.baseX, ch.baseY, ch.facing);
      } else if (f === 21) {
        if (Math.abs(ch.baseX - WORLD.MAP_X_MIN) <= 2.0 || Math.abs(ch.baseX - WORLD.MAP_X_MAX) <= 2.0) {
          ch.teleportX(7.5);
          ch.flipSelf();
        }
        world.spawnPureVfx('fx_kamui_out', ch.baseX, ch.baseY, ch.facing, { atlasId: 'extra', animKey: 'fx_kamui_out', zOffset: 2.5, duration: 0.45, scale: 1.3 });
      } else if (f === 3) {
        ch.flipFromInput();
        ch.dashHorizontal(0.5, 15.0, 15.0);
        playWmSfx(world, 'a5');
      } else if (f === 4) {
        world.spawnDust('dash', ch.baseX, ch.baseY, ch.facing);
        world.triggerScreenShake('上下', 2);
        world.triggerScreenShake('定格', 1);
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 6.2 * ch.facing, y: ch.baseY, followType: '跟随底座', w: 18.0, h: 2.0,
          label: '普攻5段', airRange: [0, 8.0], duration: 0.2, dmg: 280, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 15.8, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 18.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 18.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 10.0, kbDrag: 8.0,
          hitstop: 0.16, hitVfxType: '斩击', hitVfxParam: 2, hitFilter: '闪红',
        });
      }
    } else if (anim === '一技能1段') {
      if (f === 1) {
        playWmSfx(world, 's1');
        ks.s2EnhTimer = 3.5;
        ks.redEyeGlow = true;
      } else if (f === 2) {
        playWmSfx(world, 'fireSfx', 'sfx');
        world.spawnAttackBox({
          owner: ch, x: ch.baseX, y: ch.baseY, followType: '不跟随底座', w: 6.0, h: 2.0,
          label: '一技能', airRange: [0, 7.0], duration: 0.15, dmg: 100, power: 1, orbType: '一技能',
          vsAir: { eff: '击飞', param: 3.0, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.6, anim: '地面受击2' },
          vsGround: { eff: '击飞', param: 4.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 20.0, kbDrag: 4.0,
        });
        this._spawnFireWave(ch, world, false);
        ch.dashHorizontal(1.5, -20.0, 12.0);
      }
    } else if (anim === '一技能强化') {
      if (f === 1) {
        playWmSfx(world, 's1e');
      } else if (f === 2) {
        playWmSfx(world, 'fireSfx', 'sfx');
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 1.0 * dir, y: ch.baseY, followType: '不跟随底座', w: 6.0, h: 2.0,
          label: '一技能', airRange: [0, 7.0], duration: 0.15, dmg: 100, power: 1, orbType: '一技能',
          vsAir: { eff: '击飞', param: 3.0, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.6, anim: '地面受击2' },
          vsGround: { eff: '击飞', param: 4.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 20.0, kbDrag: 4.0,
        });
        this._spawnFireWave(ch, world, true);
        world.spawnPureVfx('wind_field', ch.baseX + 3.0 * dir, ch.baseY, dir, { duration: 2.0, scale: 1.6 });
        ch.dashHorizontal(2.0, -20.0, 12.0);
      }
    } else if (anim === '二技能1段' || anim === '二技能强化') {
      const isEnh = anim === '二技能强化';
      if (f === 1) {
        if (!isEnh) {
          ks.s1EnhTimer = 3.5;
          ks.redEyeGlow = true;
          playWmSfx(world, 's2');
        } else {
          playWmSfx(world, 's2e');
        }
      } else if (f === 2) {
        world.spawnDust('dash', ch.baseX, ch.baseY, dir);
        ch.dashHorizontal(13.5, 70.0, 60.0);
        world.spawnGrabBox({
          owner: ch, x: ch.baseX + 1.0 * dir, y: ch.baseY, followType: '跟随底座', w: isEnh ? 9.0 : 8.0, h: 2.5,
          label: '二技能', airRange: [0, 6.0], duration: 0.15, dmg: 650, power: 2, orbType: '二技能',
          canGrabGround: false, grabTag: '白面具抓取', grabEff: '固定抓取', grabHeight: 20.0,
          grabAnim: '抓取受击1', grabTime: 3.5, breakGrabTag: '白面具抓取', grabOffsetX: -1.0 * dir,
          shakeType: '单次', shakeParam: 1, hitVfxType: '打击', hitVfxParam: 1, grabCallback: '二技能抓取命中检测',
        });
      } else if (f === 3) {
        world.spawnGrabBox({
          owner: ch, x: ch.baseX + 2.0 * dir, y: ch.baseY, followType: '跟随底座', w: isEnh ? 8.0 : 9.0, h: 3.0,
          label: '二技能', airRange: [0, 7.0], duration: 0.15, dmg: 650, power: 2, orbType: '二技能',
          canGrabGround: false, grabTag: '白面具抓取', grabEff: '固定抓取', grabHeight: 20.0,
          grabAnim: '抓取受击1', grabTime: 3.5, breakGrabTag: '白面具抓取', grabOffsetX: 0,
          shakeType: '单次', shakeParam: 1, hitVfxType: '打击', hitVfxParam: 1, grabCallback: '二技能抓取命中检测',
        });
      } else if (f === 4) {
        world.spawnDust('dash', ch.baseX, ch.baseY, dir);
      }
    } else if (anim === '组合技') {
      if (f === 1) {
        playWmSfx(world, 'combo');
        ks.kamuiGrabTimer = 0.5;
      } else if (f === 2) {
        ks.kamuiGrabTimer = 0;
        const rx = clamp(ch.baseX + 8.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
        world.spawnPureVfx('fx_kamui_out', rx, ch.baseY, dir, {
          atlasId: 'extra', animKey: 'fx_kamui_out', unitySceneKey: 'kamui_fx:时空间特效放大', zOffset: 2.0, duration: 0.45, scale: 1.0,
        });
        for (const t of ks.kamuiTargets) {
          if (!t.isDead) {
            t.baseAlpha = 1.0;
            t.spriteAlpha = 1.0;
            t.baseX = rx;
            t.baseY = ch.baseY;
            t.airHeight = 2.0;
            t.grabFixed(2.0, '空中受击1', 1.0, '白面具抓取', dir);
          }
        }
        ks.kamuiTargets = [];
        world.triggerScreenShake('单次', 2);
      } else if (f === 3) {
        world.triggerScreenShake('上下', 1);
        this._spawnComboWind(ch, world);
      } else if (f === 4) {
        world.spawnPureVfx('wind_field', ch.baseX, ch.baseY, dir, { duration: 1.8, scale: 1.6 });
        world.triggerScreenShake('上下', 2);
        world.triggerScreenFlash('#f97316', 0.35, 0.3);
        world.triggerRadialBlur(3.0, 0.5);
      } else if (f === 5) {
        this._spawnComboFire(ch, world);
      }
    } else if (anim === '奥义') {
      if (f === 1) {
        world.triggerTimeStop(ch, 3.5, 0.3);
        ch.setVanish(8.0);
        world.triggerCameraCloseup(ch.baseX, ch.bodyY + 4.0, 60.0, 2.0, 0.78, 30.0, false);
        playWmSfx(world, 'ult');
      } else if (f === 11) {
        world.spawnDust('land', ch.baseX, ch.baseY, dir);
        world.spawnPureVfx('wind_field', ch.baseX, ch.baseY, dir, { duration: 2.0, scale: 1.8 });
        world.spawnPureVfx('fx_summon_seal', ch.baseX, ch.baseY, dir, { atlasId: 'extra', animKey: 'fx_summon_seal', duration: 1.2, scale: 1.5 });
        world.triggerScreenShake('上下', 2);
      } else if (f === 12) {
        this._spawnUltEffect(ch, world);
      } else if (f === 2) {
        world.triggerCameraCloseup(ch.baseX + 3.0 * dir, ch.bodyY + 6.0, 25.0, 2.0, 0.75, 10.0, true);
      } else if (f === 21 || f === 41) {
        world.triggerScreenFlash('#dc2626', 0.35, 0.25);
        world.triggerScreenShake('单次', 2);
      } else if (f === 22) {
        world.triggerScreenShake('两次', 2);
      } else if (f === 3) {
        world.triggerCameraCloseup(ch.baseX, ch.bodyY + 5.0, 60.0, 3.6, 1.15, 30.0, true);
      } else if (f === 42) {
        world.triggerScreenFlash('#ffffff', 0.55, 0.35);
      } else if (f === 43) {
        world.spawnPureVfx('fx_kamui_out', ch.baseX, ch.baseY, dir, { atlasId: 'extra', animKey: 'fx_kamui_out', zOffset: 4.0, duration: 0.7, scale: 1.6 });
        if (ks.inKamuiSpace) {
          world.kamuiSpaceActive = false;
          world.spawnGrabBox({
            owner: ch, x: ch.baseX + 2.0 * dir, y: ch.baseY, followType: '跟随底座', w: 28.0, h: 4.0,
            label: '奥义', airRange: [0, 13.0], duration: 0.15, dmg: 100, power: 2, orbType: '奥义',
            canGrabGround: false, grabTag: '白面具抓取', grabEff: '固定抓取', grabHeight: 20.0,
            grabAnim: '抓取受击1', grabTime: 3.5, breakGrabTag: '白面具抓取', grabOffsetX: 0,
            grabCallback: '奥义抓取命中检测',
          });
          ks.inKamuiSpace = false;
        }
      } else if (f === 6) {
        world.restoreCamera();
      }
    } else if (anim === '宇智波反弹1段') {
      if (f === 1) {
        playWmSfx(world, 'reflectUp');
        world.spawnDust('land', ch.baseX, ch.baseY, dir);
      } else if (f === 2) {
        ks.reflectCanWarp = true;
      } else if (f === 3) {
        ks.reflectCanWarp = false;
        ch.endShield();
      }
    } else if (anim === '宇智波反弹2段') {
      if (f === 1) {
        playWmSfx(world, 'reflectBlock', 'sfx');
      } else if (f === 2) {
        ks.reflectCanWarp = true;
      } else if (f === 3) {
        ks.reflectCanWarp = false;
        ch.enterAttackStage('宇智波反弹3段', '宇智波反弹3段', 0, true, world);
      }
    } else if (anim === '宇智波反弹3段') {
      if (f === 1) {
        world.triggerScreenFlash('#dc2626', 0.4, 0.3);
        world.spawnPureVfx('fx_kamui_in', ch.baseX, ch.baseY, dir, {
          atlasId: 'extra', animKey: 'fx_kamui_in', unitySceneKey: 'kamui_fx:时空间特效缩小', zOffset: 2.0, duration: 0.45, scale: 1.0,
        });
      } else if (f === 2) {
        const enemy = world.findNearestEnemy(ch);
        if (enemy) {
          ch.setFacing(enemy.facing);
          ch.baseX = clamp(enemy.baseX - 3.0 * ch.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
          ch.baseY = enemy.baseY;
        }
        world.spawnPureVfx('fx_kamui_out', ch.baseX, ch.baseY, ch.facing, {
          atlasId: 'extra', animKey: 'fx_kamui_out', unitySceneKey: 'kamui_fx:时空间特效放大', zOffset: 2.0, duration: 0.45, scale: 1.0,
        });
      } else if (f === 3) {
        world.spawnPureVfx('wind_field', ch.baseX, ch.baseY, ch.facing, { duration: 1.6, scale: 1.5 });
        playWmSfx(world, 'reflect');
        world.triggerRadialBlur(3.0, 0.5);
        world.triggerScreenShake('定格', 1);
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 5.0 * ch.facing, y: ch.baseY, followType: '不跟随底座', w: 14.0, h: 2.5,
          label: '秘卷', airRange: [0, 8.0], duration: 0.25, dmg: 500, power: 1, orbType: '秘卷',
          vsAir: { eff: '击飞', param: 13.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 14.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 14.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 20.0, kbDrag: 8.0,
          hitstop: 0.1, shakeType: '暂无', shakeParam: 1, hitVfxType: '打击', hitVfxParam: 4,
        });
      } else if (f === 4) {
        ch.endShield();
      }
    } else if (anim === '反弹过渡') {
      if (f === 1) {
        playWmSfx(world, 'kamui');
        ch.teleport4Way(0.0, 11.0, 2.0);
        ch.endShield();
      } else if (f === 2) {
        world.spawnPureVfx('fx_kamui_out', ch.baseX, ch.baseY, ch.facing, { atlasId: 'extra', animKey: 'fx_kamui_out', zOffset: 2.0, duration: 0.45, scale: 1.4 });
      }
    }
  },

  // ==================== EXACT 白面具特效脚本 SPAWNERS ====================
  _spawnShuriken(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('普攻手里剑') || {
      duration: 2.167,
      events: [{ t: 0.222, fn: 'B动画事件', int: 1 }, { t: 0.389, fn: 'B动画事件', int: 2 }],
    };
    world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: '普攻手里剑',
      atlasId: 'procedural', unitySceneKey: 'wm_atk:普攻手里剑', proceduralType: 'wm_shuriken', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 1) {
          w.triggerScreenShake('上下', 2);
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 4.5 * dir, y: fx.y, followType: '不跟随', w: 16.0, h: 1.6,
            label: '普攻', airRange: [0, 9.0], duration: 0.2, dmg: 100, power: 0, orbType: '普攻',
            vsAir: { eff: '击飞', param: 6.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 15.0, kbDrag: 12.0,
            hitVfxType: '斩击', hitVfxParam: 1,
          });
        } else if (f === 2) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 4.8 * dir, y: fx.y, followType: '不跟随', w: 14.0, h: 1.7,
            label: '普攻', airRange: [0, 8.0], duration: 0.2, dmg: 120, power: 0, orbType: '普攻',
            vsAir: { eff: '击飞', param: 11.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 13.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 13.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 10.0, kbDrag: 15.0,
            hitstop: 0.1, shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 1,
          });
        }
      },
    });
  },

  _spawnPaperBomb(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('普攻起爆符') || {
      duration: 0.867,
      events: [{ t: 0.267, fn: 'B动画事件', int: 1 }, { t: 0.4, fn: 'B动画事件', int: 2 }],
    };
    world.spawnEffect({
      owner: ch, x: clamp(ch.baseX + 3.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
      facing: dir, animName: '普攻起爆符', atlasId: 'procedural', unitySceneKey: 'wm_atk:普攻起爆符', proceduralType: 'wm_paper_bomb', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 1) {
          w.triggerScreenShake('两次', 2);
          w.triggerRadialBlur(3.0, 0.5);
          w.spawnPureVfx('fire_pit', fx.x, fx.y, dir, { duration: 1.2, scale: 1.1 });
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '不跟随', w: 8.0, h: 2.2,
            label: '一技能', airRange: [0, 6.0], duration: 0.2, dmg: 200, power: 0, orbType: '普攻',
            vsAir: { eff: '击飞', param: 6.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            vsGrab: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            breakGrabTag: '白面具二技能抓取',
            kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 10.0, kbDrag: 10.0,
            hitstop: 0.1, hitVfxType: '属性', hitVfxParam: 1, hitFilter: '闪红',
          });
        } else if (f === 2) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '不跟随', w: 8.0, h: 2.2,
            label: '一技能', airRange: [0, 6.0], duration: 0.2, dmg: 250, power: 0, orbType: '普攻',
            vsAir: { eff: '击飞', param: 13.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 14.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 14.0, anim: '空中受击1' },
            vsGrab: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            breakGrabTag: '白面具二技能抓取',
            kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 10.0, kbDrag: 10.0,
            hitstop: 0.13, hitVfxType: '属性', hitVfxParam: 1, hitFilter: '闪红',
          });
        }
      },
    });
  },

  _spawnFireWave(ch, world, enhanced) {
    const dir = ch.facing;
    const clipName = enhanced ? '一技能强化火' : '一技能火';
    const tl = world.getVfxTimeline(clipName) || {
      duration: enhanced ? 2.267 : 2.0,
      events: enhanced
        ? [
            { t: 0.067, fn: 'B动画事件', int: 0 },
            { t: 0.133, fn: 'B动画事件', int: 1 }, { t: 0.267, fn: 'B动画事件', int: 1 }, { t: 0.4, fn: 'B动画事件', int: 1 }, { t: 0.667, fn: 'B动画事件', int: 1 },
            { t: 0.8, fn: 'B动画事件', int: 2 }, { t: 0.933, fn: 'B动画事件', int: 2 }, { t: 1.067, fn: 'B动画事件', int: 2 }, { t: 1.2, fn: 'B动画事件', int: 2 }, { t: 1.333, fn: 'B动画事件', int: 2 }, { t: 1.467, fn: 'B动画事件', int: 2 }, { t: 1.6, fn: 'B动画事件', int: 2 },
            { t: 1.733, fn: 'B动画事件', int: 3 },
          ]
        : [
            { t: 0.067, fn: 'B动画事件', int: 0 },
            { t: 0.133, fn: 'B动画事件', int: 1 }, { t: 0.267, fn: 'B动画事件', int: 11 }, { t: 0.4, fn: 'B动画事件', int: 11 }, { t: 0.533, fn: 'B动画事件', int: 11 },
            { t: 0.667, fn: 'B动画事件', int: 2 }, { t: 0.8, fn: 'B动画事件', int: 2 }, { t: 0.933, fn: 'B动画事件', int: 2 }, { t: 1.067, fn: 'B动画事件', int: 2 }, { t: 1.2, fn: 'B动画事件', int: 2 },
            { t: 1.267, fn: 'B动画事件', int: 3 },
          ],
    };

    world.spawnEffect({
      owner: ch,
      x: clamp(ch.baseX + (enhanced ? 2.5 : 2.0) * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX),
      y: ch.baseY,
      facing: dir,
      animName: clipName,
      atlasId: 'procedural',
      unitySceneKey: enhanced ? 'wm_skill:一技能强化火' : 'wm_skill:一技能火',
      proceduralType: enhanced ? 'wm_fire_wave_enh' : 'wm_fire_wave',
      timeline: tl,
      state: { s1HitBraked: false },
      onHitCallback(cb, _owner, _enemy, _w) {
        if (cb === '一技能命中' && !this.state.s1HitBraked) {
          this.state.s1HitBraked = true;
          this.moveHorizontal(1.5, 20.0);
        }
      },
      onEvent(fx, _a, f, w) {
        if (!enhanced) {
          if (f === 0) {
            fx.moveHorizontal(16.0, 32.0);
            fx.clampBounds = true;
            fx.isProjectile = true;
          } else if (f === 1 || f === 11) {
            w.spawnPureVfx('fire_pit', fx.x, fx.y, dir, { duration: 1.5, scale: 1.15 });
            w.spawnAttackBox({
              owner: ch, ownerVfx: fx, x: fx.x - 1.0 * dir, y: fx.y, followType: '不跟随',
              w: f === 1 ? 9.0 : 8.0, h: 3.0, label: '一技能', airRange: [0, 10.0], duration: 0.15,
              dmg: 100, power: 1, orbType: '一技能',
              vsAir: { eff: '浮空', param: 3.5, anim: '空中受击1' },
              vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
              vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
              kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 10.0, kbDrag: 10.0,
              pullEff: '中心吸附', pullX: (f === 1 ? 2.5 : 1.5) * dir, pullTime: 0.1, pullSpd: 35.0,
              shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 1,
              hitCallback: f === 11 ? '一技能命中' : '暂无',
            });
          } else if (f === 2) {
            w.spawnPureVfx('fire_pit', fx.x, fx.y, dir, { duration: 1.5, scale: 1.1 });
            w.spawnAttackBox({
              owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '不跟随', w: 7.0, h: 2.5,
              label: '一技能', airRange: [0, 10.0], duration: 0.15, dmg: 150, power: 1, orbType: '一技能',
              vsAir: { eff: '浮空', param: 4.5, anim: '空中受击1' },
              vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
              vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
              kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 10.0, kbDrag: 10.0,
              pullEff: '中心吸附', pullX: 0.2 * dir, pullTime: 0.1, pullSpd: 35.0,
              shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 1,
            });
          } else if (f === 3) {
            w.spawnAttackBox({
              owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '不跟随', w: 6.0, h: 2.5,
              label: '一技能', airRange: [0, 10.0], duration: 0.2, dmg: 150, power: 1, orbType: '一技能',
              vsAir: { eff: '击飞', param: 14.0, anim: '空中受击1' },
              vsStand: { eff: '击飞', param: 16.0, anim: '空中受击1' },
              vsGround: { eff: '击飞', param: 16.0, anim: '空中受击1' },
              kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 5.0, kbDrag: 10.0,
              hitstop: 0.13, shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 1,
            });
          }
        } else {
          // Enhanced S1 (一技能强化火)
          if (f === 0) {
            fx.moveHorizontal(17.5, 25.0);
            fx.clampBounds = true;
            fx.isProjectile = true;
          } else if (f === 1 || f === 11) {
            w.spawnPureVfx('fire_pit_big', fx.x, fx.y, dir, { duration: 1.6, scale: 1.65 });
            w.spawnAttackBox({
              owner: ch, ownerVfx: fx, x: fx.x - 2.0 * dir, y: fx.y, followType: '不跟随', w: 11.0, h: 4.5,
              label: '一技能', airRange: [0, 10.0], duration: 0.15, dmg: 120, power: 1, orbType: '一技能',
              vsAir: { eff: '浮空', param: 3.7, anim: '空中受击1' },
              vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
              vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
              kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 10.0, kbDrag: 10.0,
              pullEff: '中心吸附', pullX: 3.0 * dir, pullTime: 0.1, pullSpd: 25.0,
              shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 1,
            });
          } else if (f === 2) {
            w.spawnPureVfx('fire_pit_big', fx.x, fx.y, dir, { duration: 1.6, scale: 1.65 });
            w.spawnAttackBox({
              owner: ch, ownerVfx: fx, x: fx.x - 2.0 * dir, y: fx.y, followType: '不跟随', w: 12.0, h: 4.5,
              label: '一技能', airRange: [0, 10.0], duration: 0.15, dmg: 180, power: 1, orbType: '一技能',
              vsAir: { eff: '浮空', param: 4.7, anim: '空中受击1' },
              vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
              vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
              kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 10.0, kbDrag: 10.0,
              pullEff: '中心吸附', pullX: 2.5 * dir, pullTime: 0.1, pullSpd: 35.0,
              shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 1,
            });
          } else if (f === 3) {
            w.spawnAttackBox({
              owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '不跟随', w: 8.0, h: 3.5,
              label: '一技能', airRange: [0, 10.0], duration: 0.2, dmg: 180, power: 1, orbType: '一技能',
              vsAir: { eff: '击飞', param: 14.0, anim: '空中受击1' },
              vsStand: { eff: '击飞', param: 15.0, anim: '空中受击1' },
              vsGround: { eff: '击飞', param: 15.0, anim: '空中受击1' },
              kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 5.0, kbDrag: 10.0,
              hitstop: 0.16, shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 1,
            });
          }
        }
      },
    });
  },

  _spawnComboWind(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('组合技风') || {
      duration: 1.538,
      events: [
        { t: 0.077, fn: 'B动画事件', int: 0 },
        { t: 0.154, fn: 'B动画事件', int: 1 }, { t: 0.308, fn: 'B动画事件', int: 1 }, { t: 0.462, fn: 'B动画事件', int: 1 },
        { t: 0.615, fn: 'B动画事件', int: 1 }, { t: 0.769, fn: 'B动画事件', int: 1 }, { t: 0.923, fn: 'B动画事件', int: 1 },
        { t: 1.077, fn: 'B动画事件', int: 1 }, { t: 1.231, fn: 'B动画事件', int: 2 },
      ],
    };
    world.spawnEffect({
      owner: ch, x: clamp(ch.baseX + 8.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
      facing: dir, animName: '组合技风', atlasId: 'procedural', unitySceneKey: 'wm_skill:组合技风', proceduralType: 'wm_combo_wind', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 0) fx.clampBounds = true;
        else if (f === 1) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '不跟随', w: 14.0, h: 3.0,
            label: '一技能', airRange: [0, 9.0], duration: 0.1, dmg: 80, power: 1, orbType: '一技能',
            vsAir: { eff: '浮空', param: 3.5, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            pullEff: '中心吸附', pullX: 0, pullTime: 0.1, pullSpd: 15.0,
            shakeType: '单次', shakeParam: 1,
          });
        } else if (f === 2) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '不跟随', w: 14.0, h: 3.0,
            label: '一技能', airRange: [0, 9.0], duration: 0.1, dmg: 100, power: 1, orbType: '一技能',
            vsAir: { eff: '浮空', param: 4.5, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            vsGrab: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            breakGrabTag: '白面具抓取',
            pullEff: '中心吸附', pullX: 0, pullTime: 0.1, pullSpd: 15.0,
            shakeType: '单次', shakeParam: 2,
          });
        }
      },
    });
  },

  _spawnComboFire(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('组合技火') || {
      duration: 2.857,
      events: [
        { t: 0.071, fn: 'B动画事件', int: 0 },
        { t: 0.143, fn: 'B动画事件', int: 1 }, { t: 0.286, fn: 'B动画事件', int: 1 }, { t: 0.429, fn: 'B动画事件', int: 1 },
        { t: 0.571, fn: 'B动画事件', int: 1 }, { t: 0.714, fn: 'B动画事件', int: 1 }, { t: 0.857, fn: 'B动画事件', int: 1 },
        { t: 1.0, fn: 'B动画事件', int: 1 }, { t: 1.143, fn: 'B动画事件', int: 1 }, { t: 1.286, fn: 'B动画事件', int: 1 },
        { t: 1.357, fn: 'B动画事件', int: 11 }, { t: 1.429, fn: 'B动画事件', int: 2 },
      ],
    };
    world.spawnEffect({
      owner: ch, x: clamp(ch.baseX + 8.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
      facing: dir, animName: '组合技火', atlasId: 'procedural', unitySceneKey: 'wm_skill:组合技火', proceduralType: 'wm_combo_fire', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 0) {
          fx.clampBounds = true;
          w.spawnPureVfx('fire_pit_big', fx.x, fx.y, dir, { duration: 2.2, scale: 2.0 });
        } else if (f === 1) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '不跟随', w: 15.5, h: 3.5,
            label: '一技能', airRange: [0, 10.0], duration: 0.1, dmg: 140, power: 1, orbType: '一技能',
            vsAir: { eff: '浮空', param: 5.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            pullEff: '中心吸附', pullX: 0, pullTime: 0.1, pullSpd: 15.0,
            shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 1,
          });
        } else if (f === 11) {
          w.triggerRadialBlur(3.5, 0.5);
          w.triggerScreenShake('定格', 1);
          w.triggerScreenFlash('#f97316', 0.4, 0.3);
        } else if (f === 2) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '不跟随', w: 15.5, h: 3.5,
            label: '一技能', airRange: [0, 10.0], duration: 0.2, dmg: 250, power: 1, orbType: '一技能',
            vsAir: { eff: '击飞', param: 15.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 16.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 16.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 5.0, kbDrag: 10.0,
            hitstop: 0.1, shakeType: '暂无', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 1,
          });
        }
      },
    });
  },

  _spawnUltEffect(ch, world) {
    const dir = ch.facing;
    // Exact 22-hit Gedo Statue / Ten-Tails Blast from 奥义特效_1
    const events = [];
    for (let t = 2.889; t <= 6.23; t += 0.1667) {
      events.push({ t: Number(t.toFixed(4)), fn: 'B动画事件', int: 1 });
    }
    events.push({ t: 6.389, fn: 'B动画事件', int: 2 });
    world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: '奥义特效',
      atlasId: 'procedural', unitySceneKey: 'wm_skill:奥义特效', proceduralType: 'wm_ult_gedo', duration: 7.11,
      timeline: { duration: 7.11, events },
      onEvent(fx, _a, f, w) {
        if (f === 1) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '跟随底座', w: 36.0, h: 5.5,
            label: '奥义1段', airRange: [0, 15.0], duration: 0.2, dmg: 130, power: 1, orbType: '奥义',
            vsAir: { eff: '击飞', param: 2.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            hitVfxType: '属性', hitVfxParam: 2,
          });
        } else if (f === 2) {
          w.triggerScreenFlash('#ffffff', 0.65, 0.35);
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '跟随底座', w: 38.0, h: 5.5,
            label: '奥义2段', airRange: [0, 15.0], duration: 0.2, dmg: 280, power: 1, orbType: '奥义',
            vsAir: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 5.0, kbDrag: 15.0,
            hitstop: 0.2, hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪白',
          });
        }
      },
    });
  },

  // Exact 白面具_困难人机自定义
  hardAiDecide(ch, aiState, dx, dy, target, world) {
    const ks = ch.kitState;
    if (aiState === '攻击' || aiState === '追击') {
      if (ch.cd.s1 <= 0 && dx <= 16.5 && dy <= 2.5) return 'skill1';
      if (ch.cd.s2 <= 0 && ks.s2EnhTimer <= 0 && dx <= 12.0 && dy <= 1.5) return 'skill2';
      if (ch.cd.s2 <= 0 && ks.s2EnhTimer > 0 && dx <= 5.0 && dy <= 1.5) return 'skill2';
      if (ch.specialForm === '虚化' && dx <= 12.0 && dy <= 1.5) return 'attack';
      if ((ch.attackState === '普攻1段' || ch.attackState === '普攻2段') && dx <= 6.5 && dy <= 1.0) return 'attack';
      if ((ch.attackState === '普攻3段' || ch.attackState === '普攻4段') && dx <= 9.0 && dy <= 1.0) return 'attack';
    } else if (aiState === '走位') {
      if (ch.cd.s2 <= 0 && ks.s2EnhTimer > 0 && dx <= 4.0 && dy <= 1.5) return 'skill2';
    }
    return null;
  },
};


  /* ===== src/engine/characters/edo_tobirama.js ===== */
/* src/engine/characters/edo_tobirama.js */

/**
 * 《HTML火影1.0》千手扉间 [秽土转生 · 死二]
 * Core battle logic module
 *
 * Signature mechanics faithfully reproduced:
 * - 1A..5A + 5A↑ -> 6A Water Slam (`普攻6段`)!
 * - 2A Kunai (`普攻苦无`) applies 4.0s Flying Raijin Mark (`飞雷神标记计时`) driving energy bar!
 * - 3A & S1 & Combo auto-teleport behind marked enemy (`target.x - 3*dir`)!
 * - S1 (`一技能结印` -> Clone 3-stage Flying Raijin Slashes + Stage 3 Sword Wave `剑气特效` 3 hits!)
 *   - Pressing S1 again during S1-1 (`组合技可接`) sets `分身是否长按 = true` -> auto-chains all 3 slashes!
 *   - Pressing Attack during S1-1/2/3 (`普攻可接`) switches to Real-Body Flying Raijin Slash!
 * - S2 (`二技能1段`, CD 10s): Dash Grab & Water Slam (if missed, skips to miss recovery!)
 * - Combo (S2 -> S1): Spawns Combo Clone that executes grab & slam, enabling S2 Swap (`二技能换位`, 2.0s yellow bar)!
 * - Ult (`奥义` 互乘起爆符): Massive multi-stage tandem paper bomb explosions!
 */

const TB_AUDIO = {
  a1: ['assets/audio/tb_1a.mp3', 'assets/audio/tb_1a_2.mp3', 'assets/audio/tb_1a_3.mp3', 'assets/audio/tb_1a_4.mp3'],
  a2: ['assets/audio/tb_2a.mp3', 'assets/audio/tb_2a_2.mp3', 'assets/audio/tb_2a_3.mp3', 'assets/audio/tb_2a_4.mp3'],
  a3: ['assets/audio/tb_3a.mp3', 'assets/audio/tb_3a_2.mp3', 'assets/audio/tb_3a_3.mp3', 'assets/audio/tb_3a_4.mp3'],
  a4: ['assets/audio/tb_4a.mp3', 'assets/audio/tb_4a_2.mp3', 'assets/audio/tb_4a_3.mp3'],
  a5: ['assets/audio/tb_5a.mp3', 'assets/audio/tb_5a_2.mp3'],
  s1_1: ['assets/audio/tb_s1_1.mp3'],
  s1_2: ['assets/audio/tb_s1_2.mp3', 'assets/audio/tb_s1_2_2.mp3'],
  s1_3: ['assets/audio/tb_s1_3.mp3', 'assets/audio/tb_s1_3_2.mp3'],
  s1_3_hold: ['assets/audio/tb_s1_3_hold.mp3'],
  s2: ['assets/audio/tb_s2.mp3', 'assets/audio/tb_s2_2.mp3', 'assets/audio/tb_s2_3.mp3', 'assets/audio/tb_s2_4.mp3'],
  s2hit: ['assets/audio/tb_s2_hit.mp3'],
  s2swap: ['assets/audio/tb_s2_swap.mp3'],
  raijin: ['assets/audio/tb_raijin.mp3'],
  ult: ['assets/audio/tb_ult.mp3'],
};

function playTbSfx(world, key, channel = 'voice') {
  const list = TB_AUDIO[key];
  if (list && list.length) world.playSfx(world.rng.pick(list), channel);
}

const EdoTobiramaKit = {
  id: 'edo_tobirama',

  init(ch) {
    ch.kitState = {
      markTimer: 0.0,       // 飞雷神标记计时 (4.0s)
      markedEnemy: null,    // 普攻标记敌方
      s2GrabHit: false,     // 二技能抓取命中
      currentClone: null,   // 当前分身 (S1)
      comboClone: null,     // 组合技分身 (S2+S1)
      s1HoldQueued: false,  // 长按一技能自动触发三段连斩队列
    };
  },

  update(ch, dt, world) {
    const ks = ch.kitState;

    if(ks.currentClone && !ks.currentClone.alive)ks.currentClone=null;
    if(ks.comboClone && !ks.comboClone.alive){
      ks.comboClone=null;
      ch.s2Stage2Timer=0;
    }

    // 1. S1 yellow bar (3.0s window for stage 2 / stage 3)
    if (ch.s1Stage3Timer > 0) {
      ch.yellowBars.s1 = clamp(ch.s1Stage3Timer / 3.0, 0, 1);
      ch.yellowSecs.s1 = ch.s1Stage3Timer;
    } else if (ch.s1Stage2Timer > 0) {
      ch.yellowBars.s1 = clamp(ch.s1Stage2Timer / 3.0, 0, 1);
      ch.yellowSecs.s1 = ch.s1Stage2Timer;
    } else {
      ch.yellowBars.s1 = 0;
      ch.yellowSecs.s1 = 0;
    }

    // 2. S2 yellow bar (2.0s swap window) + swap icon
    if (ch.s2Stage2Timer > 0) {
      ch.yellowBars.s2 = clamp(ch.s2Stage2Timer / 2.0, 0, 1);
      ch.yellowSecs.s2 = ch.s2Stage2Timer;
      ch.uiIcons.s2 = 'assets/ui/icon_tb_s1b.webp';
    } else {
      ch.yellowBars.s2 = 0;
      ch.yellowSecs.s2 = 0;
      ch.uiIcons.s2 = ch.config?.icons?.skill2 || 'assets/ui/icon_tb_s2.webp';
    }

    // 3. Flying Raijin Mark Timer -> energy bar
    if (ks.markTimer > 0 && !ch.isFrozen) {
      ks.markTimer -= dt;
      ch.energy = clamp((ks.markTimer * 100.0) / 4.0, 0, 100);
      if (ks.markTimer <= 0 || ks.markedEnemy?.isDead) {
        ks.markTimer = 0;
        ch.energy = 0;
        ks.markedEnemy = null;
      }
    }
  },

  updateArmor(ch) {
    if (ch.armorLevel < 3 && ch.currentAnim === '奥义') ch.armorLevel = 3;
    if (
      ch.armorLevel !== 1 &&
      !ch.isSuperArmor &&
      ['一技能1段', '二技能1段', '一技能2段', '一技能3段', '组合技', '一技能结印'].includes(ch.currentAnim)
    ) {
      ch.armorLevel = 1;
    }
    if (
      ch.armorLevel >= 1 &&
      !ch.isSuperArmor &&
      ['普攻1段', '普攻2段', '普攻3段', '普攻4段', '普攻5段', '强化普攻'].includes(ch.currentAnim)
    ) {
      ch.armorLevel = 0;
    }
  },

  // ==================== INPUT HANDLERS ====================
  useAttack(ch, world) {
    if (ch.attackState === '无') {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻1段', '普攻1段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻1段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻2段', '普攻2段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻2段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻3段', '普攻3段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻3段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻4段', '普攻4段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻4段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻5段', '普攻5段', 0, true, world);
      return true;
    }
    // 5A↑ -> 6A Water Slam!
    if (ch.attackState === '普攻5段' && ch.cancel.combo && ch.inputDir.y > 0) {
      ch.cancel.combo = false;
      ch.enterAttackStage('普攻6段', '普攻6段', 0, true, world);
      return true;
    }
    // Real-body S1 override (pressing A during S1 seal/clone states)
    if (ch.attackState === '一技能1段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('一技能1段', '一技能1段', 0, true, world);
      return true;
    }
    if (ch.attackState === '一技能2段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('一技能2段', '一技能2段', 0, true, world);
      return true;
    }
    if (ch.attackState === '一技能3段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('一技能3段', '一技能3段', 0, true, world);
      return true;
    }
    return false;
  },

  _airLandFlash(ch, world) {
    if (ch.airHeight > 0.2) {
      ch.land();
      world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, ch.facing, {
        atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.4,
      });
    }
  },

  useComboShortcut(ch, world) {
    // Dedicated anti-ghosting Combo Shortcut (`H`): executes 死二 S2 -> S1 Combo Clone!
    const s1Avail = ch.cd.s1 <= 0 || ch.s1Stage2Timer > 0 || ch.s1Stage3Timer > 0;
    const canStart = ch.attackState === '二技能1段' || ((ch.attackState === '无' || ch.cancel.s2) && ch.cd.s2 <= 0);
    if (!canStart || !s1Avail) return false;
    ch.setCooldown('二技能', 10.0);
    if (ch.s1Stage3Timer > 0) {
      ch.setCooldown('一技能', 13.0);
      ch.s1Stage3Timer = 0;
    } else if (ch.s1Stage2Timer > 0) {
      ch.setCooldown('一技能', 14.0);
      ch.s1Stage2Timer = 0;
      ch.s1Stage3Timer = 3.0;
    } else {
      ch.setCooldown('一技能', 14.0);
      ch.s1Stage2Timer = 3.0;
    }
    ch.enterAttackStage('组合技', '组合技', 0, true, world);
    return true;
  },

  useSkill1(ch, world, ctx = {}) {
    const ks = ch.kitState;
    const isFresh = ctx.isFresh !== false;
    // 1. Combo (S2 -> S1) checked FIRST with generous anti-ghosting window!
    if (
      ch.attackState === '二技能1段' &&
      (ch.cancel.combo || (ch.animTime <= 0.36 && (isFresh || ctx.slidePair === 'skill2->skill1'))) &&
      (ch.cd.s1 <= 0 || ch.s1Stage3Timer > 0 || ch.s1Stage2Timer > 0) &&
      true
    ) {
      ch.setCooldown('二技能', 10.0);
      if (ch.s1Stage3Timer > 0) {
        ch.setCooldown('一技能', 13.0);
        ch.s1Stage3Timer = 0;
      } else if (ch.s1Stage2Timer > 0) {
        ch.setCooldown('一技能', 14.0);
        ch.s1Stage2Timer = 0;
        ch.s1Stage3Timer = 3.0;
      } else {
        ch.setCooldown('一技能', 14.0);
        ch.s1Stage2Timer = 3.0;
      }
      ch.enterAttackStage('组合技', '组合技', 0, true, world);
      return true;
    }
    // 2. Hold / Auto-chain 3-slash clone (holding U >= 0.14s OR pressing U during 一技能1段!)
    if (ch.attackState === '一技能1段' && (ch.cancel.combo || (ctx.held && ch.animTime >= 0.14))) {
      if (ks.currentClone?.alive) {
        if (!ks.currentClone.state.holdChain) {
          ch.setCooldown('一技能', 13.0);
          ch.s1Stage2Timer = 0;
          ks.currentClone.state.holdChain = true;
          ks.s1HoldQueued = false;
          world.showSubtitle('飞雷神 · 三段连斩！', 1.1);
          return true;
        }
        return false;
      }
      // Clone not spawned yet (still sealing before t=0.286s): queue hold-chain immediately!
      ks.s1HoldQueued = true;
      return false;
    }
    // 3. Stage 1
    if ((ch.attackState === '无' || ch.cancel.s1) && ch.cd.s1 <= 0 && ch.s1Stage2Timer <= 0 && ch.s1Stage3Timer <= 0) {
      this._airLandFlash(ch, world);
      ks.s1HoldQueued = false;
      ch.enterAttackStage('一技能1段', '一技能结印', 0, true, world);
      ch.setCooldown('一技能', 14.0);
      ch.s1Stage2Timer = 3.0;
      return true;
    }
    // 4. Stage 2 (require fresh tap so holding U on Stage 1 triggers hold-chain instead of wasting Stage 2!)
    if (isFresh && (ch.attackState === '无' || ch.cancel.s1) && ch.s1Stage2Timer > 0) {
      this._airLandFlash(ch, world);
      ks.s1HoldQueued = false;
      if (false) {
        ch.setCooldown('一技能', 0.5);
        ch.s1Stage2Timer = 0;
      } else {
        ch.setCooldown('一技能', 14.0);
        ch.s1Stage2Timer = 0;
        ch.s1Stage3Timer = 3.0;
      }
      ch.enterAttackStage('一技能2段', '一技能结印', 0, true, world);
      return true;
    }
    // 5. Stage 3 (require fresh tap)
    if (isFresh && (ch.attackState === '无' || ch.cancel.s1) && ch.s1Stage3Timer > 0) {
      this._airLandFlash(ch, world);
      ks.s1HoldQueued = false;
      ch.setCooldown('一技能', 13.0);
      ch.s1Stage3Timer = 0;
      ch.enterAttackStage('一技能3段', '一技能结印', 0, true, world);
      return true;
    }
    return false;
  },

  useSkill2(ch, world) {
    const ks = ch.kitState;
    // 1. Swap with Combo Clone (二技能换位)
    if ((ch.attackState === '无' || ch.cancel.s2) && ch.s2Stage2Timer > 0) {
      if (!ks.comboClone?.alive || !ks.comboClone.state.canSwap) return false;
      ch.s2Stage2Timer = 0;
      ch.enterAttackStage('二技能换位', '二技能换位', 0, true, world);
      return true;
    }
    // 2. Normal S2
    if ((ch.attackState === '无' || ch.cancel.s2) && ch.cd.s2 <= 0) {
      if (false) {
        ch.setCooldown('二技能', 10.0);
        ch.enterAttackStage('组合技', '组合技', 0, true, world);
      } else {
        this._airLandFlash(ch, world);
        ch.setCooldown('二技能', 10.0);
        ch.enterAttackStage('二技能1段', '二技能1段', 0, true, world);
      }
      return true;
    }
    return false;
  },

  onHitCallback(ch, cbName, victim, world) {
    if (cbName === '普攻标记') {
      const ks = ch.kitState;
      ks.markedEnemy = victim;
      ks.markTimer = 4.0;
      world.showSubtitle('飞雷神印记！', 2.0);
      world.spawnPureVfx('tb_raijin_mark', victim.baseX, victim.baseY, ch.facing, {
        atlasId: 'edo_tobirama',
        animKey: 'tb_raijin_mark',
        unitySceneKey: 'tb_pure:飞雷神标记',
        zOffset: 3.5,
        duration: ks.markTimer,
        followChar: victim,
        scale: 1.0,
      });
    }
  },

  onGrabCallback(ch, cbName) {
    if (cbName === '二技能抓取命中检测' && !ch.kitState.s2GrabHit) {
      ch.kitState.s2GrabHit = true;
    }
  },

  // ==================== EXACT A动画事件 ====================
  onAnimEvent(ch, anim, f, world) {
    const dir = ch.facing;
    const ks = ch.kitState;

    if (anim === '普攻1段') {
      if (f === 1) {
        ch.dashHorizontal(1.0, 25.0, 15.0);
        playTbSfx(world, 'a1');
      } else if (f === 2) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 1.0 * dir, y: ch.baseY, followType: '跟随底座', w: 7.5, h: 1.5,
          label: '普攻1段', airRange: [0, 5.0], duration: 0.15, dmg: 140, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 5.0, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.5, anim: '地面受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 18.0, kbDrag: 5.0,
          shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 3,
        });
      }
    } else if (anim === '普攻2段') {
      if (f === 1) {
        ch.dashHorizontal(1.2, 20.0, 20.0);
        playTbSfx(world, 'a2');
      } else if (f === 2) {
        world.spawnDust('dash', ch.baseX, ch.baseY, dir);
        this._spawnKunai(ch, world);
      }
    } else if (anim === '普攻3段') {
      if (f === 0) playTbSfx(world, 'a3');
      else if (f === 1) {
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, dir, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.4 });
        ch.setVanish(0.35);
        ch.teleportX(8.0);
      } else if (f === 2) {
        if (ks.markedEnemy && !ks.markedEnemy.isDead) {
          ch.setFacing(ks.markedEnemy.facing);
          ch.baseX = clamp(ks.markedEnemy.baseX - 3.0 * ch.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
          ch.baseY = ks.markedEnemy.baseY;
        }
      } else if (f === 3) {
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, ch.facing, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.4 });
        ch.dashHorizontal(4.0, 20.0, 12.0);
      } else if (f === 4) {
        world.spawnDust('dash', ch.baseX + 2.0 * ch.facing, ch.baseY, ch.facing);
        world.spawnAttackBox({
          owner: ch, x: ch.baseX - 1.0 * ch.facing, y: ch.baseY, followType: '跟随底座', w: 12.0, h: 1.5,
          label: '普攻3段', airRange: [0, 5.5], duration: 0.18, dmg: 170, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 7.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 10.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 11.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 35.0, kbDrag: 8.5,
          hitstop: 0.1, shakeType: '单次', shakeParam: 2, hitVfxType: '斩击', hitVfxParam: 3,
        });
      }
    } else if (anim === '普攻4段') {
      if (f === 1) {
        ch.dashHorizontal(1.5, 20.0, 20.0);
        playTbSfx(world, 'a4');
      } else if (f === 2) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 0.6 * dir, y: ch.baseY, followType: '跟随底座', w: 10.0, h: 1.5,
          label: '普攻2段', airRange: [0, 6.0], duration: 0.1, dmg: 140, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 4.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 9.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 22.0, kbDrag: 8.0,
          hitstop: 0.05, shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 3,
        });
      } else if (f === 3) {
        ch.dashHorizontal(1.8, 25.0, 20.0);
      } else if (f === 4) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX, y: ch.baseY, followType: '跟随底座', w: 13.0, h: 1.5,
          label: '普攻2段', airRange: [0, 6.0], duration: 0.1, dmg: 160, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 7.5, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 12.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 15.0, kbDrag: 5.0,
          hitstop: 0.1, shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 3,
        });
      }
    } else if (anim === '普攻5段') {
      if (f === 2) {
        playTbSfx(world, 'a5');
        this._spawn5aClone(ch, world);
      }
    } else if (anim === '普攻6段') {
      if (f === 1) {
        ch.setVanish(0.25);
        playTbSfx(world, 'a5');
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, dir, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.4 });
        ch.teleportX(10.0);
        ch.hover(4.0);
        ch.flipSelf();
      } else if (f === 11) {
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, ch.facing, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', zOffset: 4.0, duration: 0.45, scale: 1.4 });
      } else if (f === 12) {
        world.spawnPureVfx('tb_water_pool', ch.baseX + 11.0 * ch.facing, ch.baseY, ch.facing, { atlasId: 'edo_tobirama', animKey: 'tb_water_pool', duration: 1.24, scale: 1.4 });
      } else if (f === 2) {
        world.triggerScreenShake('上下', 2);
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 7.0 * ch.facing, y: ch.baseY, followType: '不跟随', w: 15.0, h: 2.0,
          label: '普攻', airRange: [0, 8.5], duration: 0.2, dmg: 200, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 15.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 17.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 17.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: -1, kbSpd: 5.0, kbDrag: 10.0,
          hitstop: 0.2, shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 3,
        });
      } else if (f === 3) {
        ch.dashHorizontal(2.0, -20.0, 15.0);
        ch.jump(6.0, -25.0, 20.0);
      } else if (f === 4) {
        ch.land();
        world.spawnDust('land', ch.baseX, ch.baseY, ch.facing);
      }
    } else if (anim === '一技能结印') {
      if (f === 1) {
        ch.land();
        ks.currentClone = null;
      } else if (f === 2) {
        const stageAnim =
          ch.attackState === '一技能1段' ? '一技能1段' :
          ch.attackState === '一技能2段' ? '一技能2段' : '一技能3段';
        ks.currentClone = this._spawnS1Clone(ch, stageAnim, world);
        if (stageAnim === '一技能1段' && ks.s1HoldQueued && ks.currentClone) {
          ks.s1HoldQueued = false;
          ks.currentClone.state.holdChain = true;
          ch.setCooldown('一技能', 13.0);
          ch.s1Stage2Timer = 0;
          world.showSubtitle('飞雷神 · 三段连斩！', 1.1);
        }
      }
    } else if (anim === '一技能1段' || anim === '一技能2段' || anim === '一技能3段') {
      const stNum = anim === '一技能1段' ? 1 : anim === '一技能2段' ? 2 : 3;
      if (f === 1) {
        playTbSfx(world, stNum === 1 ? 's1_1' : stNum === 2 ? 's1_2' : 's1_3');
        ch.setVanish(stNum === 1 ? 0.25 : 0.3);
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, dir, {
          atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', unitySceneKey: 'tb_pure:飞雷神闪光', duration: 0.45, scale: 1.0,
        });
      } else if (f === 11) {
        if (ks.markedEnemy && !ks.markedEnemy.isDead) {
          ch.setFacing(ks.markedEnemy.facing);
          ch.baseX = clamp(ks.markedEnemy.baseX - 3.0 * ch.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
          ch.baseY = ks.markedEnemy.baseY;
        } else {
          ch.teleportX(stNum === 1 ? 6.0 : 7.0);
        }
      } else if (f === 2) {
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, ch.facing, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.4 });
        ch.dashHorizontal(stNum === 1 ? 7.0 : 6.0, 45.0, 25.0);
      } else if (f === 3) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX - (stNum === 1 ? 3.0 : 4.0) * ch.facing, y: ch.baseY, followType: '跟随底座',
          w: 22.0, h: 2.0, label: '一技能', airRange: [0, stNum === 1 ? 5.0 : 5.5], duration: stNum === 1 ? 0.2 : 0.25,
          dmg: 300, power: 1, orbType: '一技能',
          vsAir: stNum === 3 ? { eff: '浮空', param: 3.0, anim: '空中受击1' } : { eff: '击飞', param: stNum === 1 ? 8.0 : 9.0, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: stNum === 2 ? 1.6 : 1.4, anim: '地面受击2' },
          vsGround: stNum === 1 ? { eff: '触地', param: 1.4, anim: '地面受击1' } : { eff: '击飞', param: 12.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: stNum === 2 ? 25.0 : 20.0, kbDrag: 6.0,
          hitstop: 0.2, shakeType: '单次', shakeParam: 2, hitVfxType: '斩击', hitVfxParam: 3, hitFilter: '闪白',
        });
      } else if (f === 4) {
        world.spawnDust('dash', ch.baseX + 1.0 * ch.facing, ch.baseY, ch.facing);
        if (stNum === 3) {
          this._spawnSwordWave(ch, ch.baseX - 6.0 * ch.facing, ch.baseY, ch.facing, world);
        }
      }
    } else if (anim === '二技能1段') {
      if (f === 1) {
        ch.land();
        ks.s2GrabHit = false;
        playTbSfx(world, 's2');
      } else if (f === 2) {
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, dir, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.4, scale: 1.3 });
        world.spawnDust('dash', ch.baseX, ch.baseY, dir);
        ch.dashHorizontal(12.0, 75.0, 60.0);
        ch.setInvuln(0.2);
        world.spawnGrabBox({
          owner: ch, x: ch.baseX, y: ch.baseY, followType: '跟随底座', w: 8.0, h: 2.0,
          label: '二技能', airRange: [0, 6.0], duration: 0.35, dmg: 300, power: 2, orbType: '二技能',
          canGrabGround: true, grabTag: '死二二技能抓取', grabEff: '跟随抓取', grabHeight: 0.5,
          grabAnim: '抓取受击2', grabTime: 2.0, breakGrabTag: '死二二技能抓取', grabOffsetX: 3.5 * dir,
          shakeType: '单次', shakeParam: 2, grabCallback: '二技能抓取命中检测',
        });
      } else if (f === 3) {
        if (!ks.s2GrabHit) {
          ch.enterAttackStage('二技能1段', '二技能1段', 66, false, world);
        }
      } else if (f === 4) {
        playTbSfx(world, 's2hit');
        world.spawnGrabBox({
          owner: ch, x: ch.baseX + 1.0 * dir, y: ch.baseY, followType: '跟随底座', w: 10.0, h: 2.5,
          label: '二技能', airRange: [0, 5.0], duration: 0.15, dmg: 50, power: 2, orbType: '二技能',
          canGrabGround: false, grabTag: '死二二技能抓取', grabEff: '固定抓取', grabHeight: 0.0,
          grabAnim: '地面受击2', grabTime: 1.5, breakGrabTag: '死二二技能抓取', grabOffsetX: 5.0 * dir,
          shakeType: '单次', shakeParam: 1,
        });
        world.spawnPureVfx('tb_ground_water', clamp(ch.baseX + 6.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), ch.baseY, dir, {
          atlasId: 'extra', animKey: 'tb_ground_water', unitySceneKey: 'tb_skill:二技能地面水', duration: 2.0, scale: 1.0,
        });
      } else if (f === 5) {
        world.spawnDust('dash', ch.baseX, ch.baseY, dir);
        ch.dashHorizontal(2.0, 20.0, 25.0);
        ch.jump(4.0, 25.0, 20.0);
      } else if (f === 6) {
        ch.jump(1.5, -25.0, 20.0);
      } else if (f === 71) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 2.0 * dir, y: ch.baseY, followType: '跟随底座', w: 8.0, h: 2.0,
          label: '二技能', airRange: [0, 5.0], duration: 0.15, dmg: 100, power: 1, orbType: '二技能',
          vsAir: { eff: '浮空', param: 2.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 10.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 10.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 5.0, kbDrag: 16.0,
          shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 3,
        });
      } else if (f === 72) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 2.0 * dir, y: ch.baseY, followType: '跟随底座', w: 9.0, h: 2.0,
          label: '二技能', airRange: [0, 7.0], duration: 0.15, dmg: 150, power: 1, orbType: '二技能',
          vsAir: { eff: '击飞', param: 13.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 16.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 16.0, anim: '空中受击1' },
          vsGrab: { eff: '击飞', param: 16.0, anim: '空中受击1' },
          breakGrabTag: '死二二技能抓取',
          kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 10.0, kbDrag: 16.0,
          hitstop: 0.25, shakeType: '定格', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 3,
        });
      } else if (f === 8) {
        ch.dashHorizontal(2.0, -20.0, 15.0);
        ch.land();
      }
    } else if (anim === '组合技') {
      if (f === 1) {
        ks.comboClone = null;
        playTbSfx(world, 'a3');
      } else if (f === 2) {
        ks.comboClone = this._spawnComboClone(ch, world);
      }
    } else if (anim === '二技能换位') {
      if (f === 1) {
        ch.land();
        playTbSfx(world, 's2swap');
      } else if (f === 2) {
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, dir, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.4 });
        ch.setVanish(0.35);
      } else if (f === 3 && ks.comboClone?.alive) {
        ch.baseX = clamp(ks.comboClone.x, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
        ch.baseY = clamp(ks.comboClone.y, WORLD.MAP_Y_MIN, WORLD.MAP_Y_MAX);
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, dir, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.4 });
        ks.comboClone.alive = false;
        world.spawnPureVfx('fx_smoke_poof', ch.baseX, ch.baseY, dir, { atlasId: 'shared', animKey: 'fx_smoke_poof', duration: 0.45, scale: 1.1 });
      }
    } else if (anim === '奥义') {
      if (f === 1) {
        world.triggerTimeStop(ch, 0.8);
        world.triggerCameraCloseup(ch.baseX, ch.bodyY + 3.0, 20.0, 2.0, 0.9, 20.0, false);
        playTbSfx(world, 'ult');
      } else if (f === 2) {
        this._spawnUltEffect(ch, world);
      } else if (f === 21) {
        ch.setVanish(null);
      } else if (f === 3) {
        ch.animFrozen = true;
      } else if (f === 4) {
        world.spawnPureVfx('tb_raijin_flash', ch.baseX, ch.baseY, dir, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.5 });
      } else if (f === 5) {
        world.restoreCamera();
      } else if (f === 6) {
        ch.endInvuln();
      }
    }
  },

  // ==================== EXACT 死二特效脚本 SPAWNERS ====================
  _spawnKunai(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('死二技能特效:普攻苦无') || {
      duration: 0.56,
      events: [{ t: 0.04, fn: 'B动画事件', int: 1 }, { t: 0.16, fn: 'B动画事件', int: 2 }],
    };
    world.spawnEffect({
      owner: ch, x: ch.baseX + 3.0 * dir, y: ch.baseY, facing: dir, animName: '普攻苦无',
      atlasId: 'extra', spriteAnimKey: 'tb_kunai', unitySceneKey: 'tb_skill:普攻苦无', timeline: tl, state: { marked: false },
      onHitCallback(cb, owner, enemy, w) {
        if (cb === '普攻标记' && !this.state.marked) {
          this.state.marked = true;
          EdoTobiramaKit.onHitCallback(owner, '普攻标记', enemy, w);
        }
      },
      onEvent(fx, _a, f, w) {
        if (f === 1) {
          fx.moveHorizontal(13.0, 60.0);
          fx.isProjectile = true;
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x - 2.0 * dir, y: fx.y, followType: '跟随底座', w: 6.0, h: 1.5,
            label: '普攻', airRange: [0, 5.0], duration: 0.2, dmg: 80, power: 0, orbType: '普攻',
            vsAir: { eff: '击飞', param: 4.0, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: 0.5, anim: '地面受击1' },
            kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 28.0, kbDrag: 5.0,
            shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 3, hitCallback: '普攻标记',
          });
        } else if (f === 2) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x - 5.0 * dir, y: fx.y, followType: '跟随底座', w: 12.0, h: 1.5,
            label: '普攻', airRange: [0, 6.0], duration: 0.2, dmg: 80, power: 0, orbType: '普攻',
            vsAir: { eff: '击飞', param: 6.0, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: 0.62, anim: '地面受击1' },
            kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 18.0, kbDrag: 8.0,
            shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 3, hitCallback: '普攻标记',
          });
        }
      },
    });
  },

  _spawn5aClone(ch, world) {
    const dir = ch.facing;
    const wallAhead = (ch.baseX < WORLD.MAP_X_MIN + 2.0 && dir === -1) || (ch.baseX > WORLD.MAP_X_MAX - 2.0 && dir === 1);
    const sx = clamp(wallAhead ? ch.baseX - 6.0 * dir : ch.baseX + 12.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
    const cDir = wallAhead ? dir : -dir;
    const tl = world.getVfxTimeline('死二技能特效:普攻分身') || {
      duration: 1.333,
      events: [{ t: 0.1, fn: 'B动画事件', int: 1 }, { t: 0.4, fn: 'B动画事件', int: 11 }, { t: 0.45, fn: 'B动画事件', int: 2 }, { t: 0.7, fn: 'B动画事件', int: 3 }, { t: 1.0, fn: 'B动画事件', int: 4 }],
    };
    world.spawnEffect({
      owner: ch, x: sx, y: ch.baseY, facing: cDir, animName: '普攻分身',
      atlasId: 'extra', spriteAnimKey: 'tb_clone_5a', unitySceneKey: 'tb_skill:普攻分身', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 1) {
          w.spawnPureVfx('fx_smoke_poof', fx.x, fx.y, cDir, { atlasId: 'shared', animKey: 'fx_smoke_poof', zOffset: 4.5, duration: 0.45 });
        } else if (f === 11) {
          w.spawnPureVfx('tb_water_pool', fx.x + 11.0 * cDir, fx.y, cDir, { atlasId: 'edo_tobirama', animKey: 'tb_water_pool', duration: 1.24, scale: 1.4 });
        } else if (f === 2) {
          w.triggerScreenShake('上下', 2);
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 7.0 * cDir, y: fx.y, followType: '不跟随', w: 15.0, h: 2.0,
            label: '普攻', airRange: [0, 8.5], duration: 0.2, dmg: 200, power: 0, orbType: '普攻',
            vsAir: { eff: '击飞', param: 15.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 17.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 17.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 0, kbDir: -1, kbSpd: 5.0, kbDrag: 10.0,
            hitstop: 0.2, shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 3,
          });
        } else if (f === 3) {
          fx.moveHorizontal(3.0, -15.0);
        } else if (f === 4) {
          w.spawnDust('land', fx.x, fx.y, cDir);
        }
      },
    });
  },

  _spawnS1Clone(ch, stageAnim, world) {
    const dir = ch.facing;
    const sprMap = { 一技能1段: 'tb_clone_s1_1', 一技能2段: 'tb_clone_s1_2', 一技能3段: 'tb_clone_s1_3' };
    const tl = world.getVfxTimeline(`死二技能特效:${stageAnim}`) || {
      duration: 0.9,
      events: [{ t: 0.05, fn: 'B动画事件', int: 1 }, { t: 0.15, fn: 'B动画事件', int: 11 }, { t: 0.25, fn: 'B动画事件', int: 2 }, { t: 0.32, fn: 'B动画事件', int: 3 }, { t: 0.6, fn: 'B动画事件', int: 4 }],
    };

    const selfKit = this;
    return world.spawnEffect({
      owner: ch, x: clamp(ch.baseX + 1.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
      facing: dir, animName: stageAnim, atlasId: 'extra', spriteAnimKey: sprMap[stageAnim] || 'tb_clone_s1_1',
      unitySceneKey: `tb_skill:${stageAnim}`,
      timeline: tl, state: { holdChain: false },
      onEvent(fx, curAnim, f, w) {
        const ks = ch.kitState;
        const isHold = curAnim.includes('长按');
        const stNum = curAnim.includes('1段') ? 1 : curAnim.includes('2段') ? 2 : 3;

        if (f === 1) {
          fx.clampBounds = !isHold;
          if (!isHold) {
            fx.clampOnce(0);
            playTbSfx(w, stNum === 1 ? 's1_1' : stNum === 2 ? 's1_2' : 's1_3');
            w.spawnPureVfx('fx_smoke_poof', fx.x + fx.facing, fx.y, fx.facing, { atlasId: 'shared', animKey: 'fx_smoke_poof', zOffset: 2.5, duration: 0.4 });
          } else {
            playTbSfx(w, stNum === 3 ? 's1_3_hold' : 's1_2');
          }
        } else if (f === 11) {
          if (ks.markedEnemy && !ks.markedEnemy.isDead) {
            fx.facing = ks.markedEnemy.facing;
            fx.x = clamp(ks.markedEnemy.baseX - 3.0 * fx.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
            fx.y = ks.markedEnemy.baseY;
            w.spawnPureVfx('tb_raijin_flash', fx.x, fx.y, fx.facing, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.4 });
          } else {
            if (stNum === 1) fx.teleportX(6.0);
            else fx.moveHorizontal(stNum === 2 ? 7.0 : 8.0, 75.0);
            fx.clampOnce(0);
          }
        } else if (f === 2) {
          if (isHold) {
            if (fx.facing === 1 && fx.x > WORLD.MAP_X_MAX - 0.5) fx.facing = -1;
            else if (fx.facing === -1 && fx.x < WORLD.MAP_X_MIN + 0.5) fx.facing = 1;
            fx.moveHorizontal(8.0, 45.0);
          } else {
            if (stNum === 1) w.spawnPureVfx('tb_raijin_flash', fx.x, fx.y, fx.facing, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.4, scale: 1.3 });
            fx.clampOnce(0);
            fx.moveHorizontal(7.0, 45.0);
          }
        } else if (f === 3) {
          fx.clampBounds = true;
          fx.clampOnce(0);
          const offX = stNum === 1 ? -3.0 : -4.0;
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + offX * fx.facing, y: fx.y, followType: '跟随底座',
            w: 22.0, h: 2.0, label: '一技能', airRange: [0, stNum === 1 ? 5.0 : 5.5], duration: stNum === 1 ? 0.2 : 0.25,
            dmg: 300, power: 1, orbType: '一技能',
            vsAir: stNum === 3 ? { eff: '浮空', param: 3.0, anim: '空中受击1' } : { eff: '击飞', param: stNum === 1 ? 10.0 : isHold ? 8.0 : 11.0, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: stNum === 2 ? 1.6 : 1.4, anim: '地面受击2' },
            vsGround: stNum === 1 ? { eff: '触地', param: 1.4, anim: '地面受击1' } : { eff: '击飞', param: isHold ? 12.0 : 13.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: stNum === 1 ? 5.0 : stNum === 2 ? 18.0 : 16.0, kbDrag: 6.0,
            pullEff: stNum === 2 && !isHold ? '暂无' : '水平吸附',
            pullX: (stNum === 1 ? 6.5 : stNum === 2 ? 7.0 : 5.0) * fx.facing,
            pullTime: stNum === 2 ? 0.2 : 0.15, pullSpd: 30.0,
            hitstop: isHold && stNum === 3 ? 0.2 : 0.15, shakeType: '单次', shakeParam: 2,
            hitVfxType: '斩击', hitVfxParam: 3, hitFilter: '闪白',
          });
        } else if (f === 31) {
          w.spawnDust('dash', fx.x + fx.facing, fx.y, fx.facing);
        } else if (f === 4) {
          if (stNum === 1 && fx.state.holdChain) {
            const tl2 = w.getVfxTimeline('死二技能特效:一技能2段长按') || w.getVfxTimeline('死二技能特效:一技能2段');
            fx.switchStage('一技能2段长按', 0, tl2, 'tb_clone_s1_2', 'tb_skill:一技能2段长按');
          } else if (curAnim === '一技能2段长按') {
            const tl3 = w.getVfxTimeline('死二技能特效:一技能3段长按') || w.getVfxTimeline('死二技能特效:一技能3段');
            fx.switchStage('一技能3段长按', 0, tl3, 'tb_clone_s1_3', 'tb_skill:一技能3段长按');
          } else if (stNum === 3) {
            selfKit._spawnSwordWave(ch, fx.x - 6.0 * fx.facing, fx.y, fx.facing, w);
          } else {
            w.spawnPureVfx('fx_smoke_poof', fx.x, fx.y, fx.facing, { atlasId: 'shared', animKey: 'fx_smoke_poof', zOffset: 2.5, duration: 0.4 });
          }
        } else if (f === 5) {
          w.spawnPureVfx('fx_smoke_poof', fx.x, fx.y, fx.facing, { atlasId: 'shared', animKey: 'fx_smoke_poof', zOffset: 2.5, duration: 0.4 });
        }
      },
    });
  },

  _spawnSwordWave(ch, x, y, dir, world) {
    const tl = world.getVfxTimeline('死二剑气特效:剑气特效') || {
      duration: 1.55,
      events: [{ t: 0.25, fn: 'B动画事件', int: 1 }, { t: 0.55, fn: 'B动画事件', int: 2 }, { t: 0.85, fn: 'B动画事件', int: 3 }],
    };
    world.spawnEffect({
      owner: ch, x: clamp(x, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y, facing: dir, animName: '剑气特效',
      atlasId: 'edo_tobirama', spriteAnimKey: 'tb_sword_wave', unitySceneKey: 'tb_sword:剑气特效', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 1) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '跟随底座', w: 20.0, h: 2.0,
            label: '一技能', airRange: [0, 5.5], duration: 0.2, dmg: 80, power: 1, orbType: '一技能',
            vsAir: { eff: '浮空', param: 2.5, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: 1.0, anim: '地面受击2' },
            vsGround: { eff: '击飞', param: 4.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 10.0, kbDrag: 16.0,
            pullEff: '水平吸附', pullX: 0, pullTime: 0.1, pullSpd: 15.0, shakeType: '单次', shakeParam: 1,
          });
        } else if (f === 2) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '跟随底座', w: 20.0, h: 2.0,
            label: '一技能', airRange: [0, 5.5], duration: 0.2, dmg: 80, power: 1, orbType: '一技能',
            vsAir: { eff: '击飞', param: 6.0, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: 1.3, anim: '地面受击2' },
            vsGround: { eff: '击飞', param: 8.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 10.0, kbDrag: 16.0,
            pullEff: '水平吸附', pullX: 0, pullTime: 0.1, pullSpd: 15.0, hitstop: 0.1, shakeType: '单次', shakeParam: 2,
          });
        } else if (f === 3) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '跟随底座', w: 15.0, h: 2.0,
            label: '一技能', airRange: [0, 5.5], duration: 0.2, dmg: 100, power: 1, orbType: '一技能',
            vsAir: { eff: '击飞', param: 11.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 13.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 13.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 10.0, kbDrag: 16.0,
            pullEff: '水平吸附', pullX: 0, pullTime: 0.1, pullSpd: 15.0, hitstop: 0.15,
            shakeType: '两次', shakeParam: 2, hitFilter: '闪白',
          });
        }
      },
    });
  },

  _spawnComboClone(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('死二技能特效:组合技') || {
      duration: 4.133,
      events: [
        { t: 0.05, fn: 'B动画事件', int: 1 }, { t: 0.15, fn: 'B动画事件', int: 2 },
        { t: 0.35, fn: 'B动画事件', int: 22 }, { t: 0.45, fn: 'B动画事件', int: 23 },
        { t: 0.65, fn: 'B动画事件', int: 3 }, { t: 1.0, fn: 'B动画事件', int: 41 },
        { t: 1.15, fn: 'B动画事件', int: 42 }, { t: 1.25, fn: 'B动画事件', int: 43 },
      ],
    };
    return world.spawnEffect({
      owner: ch, x: clamp(ch.baseX + 1.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
      facing: dir, animName: '组合技', atlasId: 'extra', spriteAnimKey: 'tb_clone_combo',
      unitySceneKey: 'tb_skill:组合技',
      timeline: tl, state: { grabHit: false, canSwap: false },
      onGrabCallback(cb) {
        if (cb === '二技能抓取命中检测') this.state.grabHit = true;
      },
      onEvent(fx, _a, f, w) {
        const ks = ch.kitState;
        if (f === 1) {
          fx.state.grabHit = false;
          fx.state.canSwap = false;
        } else if (f === 2) {
          fx.clampOnce(0);
          const marked = ks.markedEnemy && !ks.markedEnemy.isDead;
          if (marked) {
            fx.facing = ks.markedEnemy.facing;
            fx.x = clamp(ks.markedEnemy.baseX - 3.0 * fx.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
            fx.y = ks.markedEnemy.baseY;
            w.spawnPureVfx('tb_raijin_flash', fx.x, fx.y, fx.facing, { atlasId: 'edo_tobirama', animKey: 'tb_raijin_flash', duration: 0.45, scale: 1.4 });
            fx.moveHorizontal(9.0, 70.0);
          } else {
            fx.moveHorizontal(14.0, 85.0);
            w.spawnDust('dash', fx.x, fx.y, fx.facing);
          }
          w.spawnGrabBox({
            owner: ch, ownerVfx: fx, x: fx.x + 1.0 * fx.facing, y: fx.y, followType: '跟随底座', w: 8.0, h: 2.0,
            label: '二技能', airRange: [0, 6.5], duration: 0.15, dmg: 100, power: 2, orbType: '二技能',
            canGrabGround: true, grabTag: '死二二技能抓取', grabEff: '固定抓取', grabHeight: 0.5,
            grabAnim: '抓取受击2', grabTime: 3.5, breakGrabTag: '死二二技能抓取', grabOffsetX: 2.5 * fx.facing,
            kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: marked ? 30.0 : 35.0, kbDrag: 7.0,
            grabCallback: '二技能抓取命中检测',
          });
        } else if (f === 22) {
          fx.clampOnce(0);
          w.spawnGrabBox({
            owner: ch, ownerVfx: fx, x: fx.x - 3.0 * fx.facing, y: fx.y, followType: '跟随底座', w: 10.0, h: 2.0,
            label: '二技能', airRange: [0, 6.5], duration: 0.1, dmg: 200, power: 2, orbType: '二技能',
            canGrabGround: true, grabTag: '死二二技能抓取', grabEff: '固定抓取', grabHeight: 0.5,
            grabAnim: '抓取受击2', grabTime: 3.5, breakGrabTag: '死二二技能抓取', grabOffsetX: 5.0 * fx.facing,
            kbEff: '停止', kbPower: 2, kbDir: 1, kbSpd: 30.0, kbDrag: 7.0,
            shakeType: '单次', shakeParam: 2, grabCallback: '二技能抓取命中检测',
          });
        } else if (f === 23) {
          if (!fx.state.grabHit) {
            fx.switchStage('组合技', 62);
            fx.state.canSwap = true;
          }
        } else if (f === 3) {
          fx.clampOnce(0);
          playTbSfx(w, 's2hit');
          w.spawnGrabBox({
            owner: ch, ownerVfx: fx, x: fx.x + 2.0 * fx.facing, y: fx.y, followType: '跟随底座', w: 8.0, h: 2.5,
            label: '二技能', airRange: [0, 6.0], duration: 0.15, dmg: 50, power: 2, orbType: '二技能',
            canGrabGround: false, grabTag: '死二二技能抓取', grabEff: '固定抓取', grabHeight: 0.0,
            grabAnim: '地面受击2', grabTime: 3.5, breakGrabTag: '死二二技能抓取', grabOffsetX: 3.5 * fx.facing,
            kbEff: '停止', shakeType: '单次', shakeParam: 1,
          });
          w.spawnPureVfx('tb_ground_water', clamp(fx.x + 5.5 * fx.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), fx.y, fx.facing, {
            atlasId: 'extra', animKey: 'tb_ground_water', unitySceneKey: 'tb_skill:二技能地面水', duration: 2.0, scale: 1.0,
          });
        } else if (f === 32) {
          fx.moveHorizontal(2.0, 30.0);
        } else if (f === 41) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 2.0 * fx.facing, y: fx.y, followType: '跟随底座', w: 8.0, h: 2.0,
            label: '二技能', airRange: [0, 5.0], duration: 0.15, dmg: 100, power: 1, orbType: '二技能',
            vsAir: { eff: '浮空', param: 2.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 5.0, kbDrag: 16.0,
            shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 3,
          });
        } else if (f === 42) {
          fx.state.canSwap = true;
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 2.0 * fx.facing, y: fx.y, followType: '跟随底座', w: 9.0, h: 2.0,
            label: '二技能', airRange: [0, 7.0], duration: 0.15, dmg: 150, power: 1, orbType: '二技能',
            vsAir: { eff: '击飞', param: 13.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 16.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 16.0, anim: '空中受击1' },
            vsGrab: { eff: '击飞', param: 16.0, anim: '空中受击1' },
            breakGrabTag: '死二二技能抓取',
            kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 10.0, kbDrag: 16.0,
            hitstop: 0.25, shakeType: '定格', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 3,
          });
        } else if (f === 43) {
          ch.s2Stage2Timer = 2.5;
        } else if (f === 44) {
          ch.s2Stage2Timer = 2.0;
        }
      },
    });
  },

  _spawnUltEffect(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('死二奥义特效:奥义特效') || {
      duration: 6.2,
      events: [
        { t: 0.4, fn: 'B动画事件', int: 11 }, { t: 0.8, fn: 'B动画事件', int: 12 }, { t: 1.2, fn: 'B动画事件', int: 2 },
        { t: 1.6, fn: 'B动画事件', int: 31 }, { t: 2.2, fn: 'B动画事件', int: 41 }, { t: 2.6, fn: 'B动画事件', int: 43 },
        { t: 2.9, fn: 'B动画事件', int: 43 }, { t: 3.2, fn: 'B动画事件', int: 43 }, { t: 3.5, fn: 'B动画事件', int: 5 },
        { t: 4.1, fn: 'B动画事件', int: 61 }, { t: 4.5, fn: 'B动画事件', int: 61 }, { t: 5.0, fn: 'B动画事件', int: 62 },
        { t: 5.5, fn: 'B动画事件', int: 7 },
      ],
    };
    world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: '奥义特效',
      atlasId: 'procedural', unitySceneKey: 'tb_ult:奥义特效', proceduralType: 'tb_ult_bombs', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 11) {
          w.triggerScreenShake('上下', 2);
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 1.5 * dir, y: fx.y, followType: '不跟随', w: 40.0, h: 6.0,
            label: '奥义', airRange: [0, 8.0], duration: 0.15, dmg: 150, power: 2, orbType: '奥义',
            vsAir: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 20.0, kbDrag: 5.0,
            pullEff: '水平吸附', pullX: 11.5 * dir, pullTime: 0.2, pullSpd: 35.0, shakeType: '单次', shakeParam: 1,
          });
        } else if (f === 12 || f === 2) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 6.5 * dir, y: fx.y, followType: '不跟随', w: 38.0, h: 6.0,
            label: '奥义', airRange: [0, 8.0], duration: 0.15, dmg: 100, power: 2, orbType: '奥义',
            vsAir: f === 12 ? { eff: '浮空', param: 3.0, anim: '空中受击1' } : { eff: '僵直', param: 3.0, anim: '下落' },
            vsStand: f === 12 ? { eff: '击飞', param: 12.0, anim: '空中受击1' } : { eff: '僵直', param: 3.0, anim: '下落' },
            vsGround: f === 12 ? { eff: '击飞', param: 12.0, anim: '空中受击1' } : { eff: '僵直', param: 3.0, anim: '下落' },
            pullEff: '中心吸附', pullX: 6.0 * dir, pullTime: 0.2, pullSpd: 20.0, shakeType: '单次', shakeParam: 1,
          });
        } else if (f === 31) {
          w.spawnGrabBox({
            owner: ch, ownerVfx: fx, x: fx.x + 12.0 * dir, y: fx.y, followType: '不跟随', w: 35.0, h: 5.0,
            label: '奥义', airRange: [0, 12.0], duration: 0.15, dmg: 150, power: 2, orbType: '奥义',
            canGrabGround: true, grabTag: '死二奥义抓取', grabEff: '固定抓取', grabHeight: 8.0,
            grabAnim: '下落', grabTime: 4.0, breakGrabTag: '死二奥义抓取', grabOffsetX: 2.0 * dir,
            kbEff: '停止', shakeType: '两次', shakeParam: 2, hitVfxType: '打击', hitVfxParam: 3,
          });
        } else if (f === 41) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 14.0 * dir, y: fx.y, followType: '不跟随', w: 33.0, h: 6.0,
            label: '奥义', airRange: [0, 12.0], duration: 0.15, dmg: 150, power: 1, orbType: '奥义',
            vsAir: { eff: '浮空', param: 8.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            vsGrab: { eff: '击飞', param: 6.0, anim: '空中受击1' },
            breakGrabTag: '死二奥义抓取', hitstop: 0.2, shakeType: '单次', shakeParam: 2,
          });
        } else if (f === 42) {
          w.triggerTimeStop(ch, 1.2);
        } else if (f === 43) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 14.0 * dir, y: fx.y, followType: '不跟随', w: 33.0, h: 6.0,
            label: '奥义', airRange: [0, 12.0], duration: 0.15, dmg: 80, power: 1, orbType: '奥义',
            vsAir: { eff: '浮空', param: 8.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            hitstop: 0.1, shakeType: '单次', shakeParam: 1,
          });
        } else if (f === 5) {
          w.triggerRadialBlur(4.0, 1.5);
          w.spawnGrabBox({
            owner: ch, ownerVfx: fx, x: fx.x + 14.0 * dir, y: fx.y, followType: '不跟随', w: 33.0, h: 5.0,
            label: '奥义', airRange: [0, 12.0], duration: 0.2, dmg: 150, power: 2, orbType: '奥义',
            canGrabGround: true, grabTag: '死二奥义抓取', grabEff: '固定抓取', grabHeight: 2.0,
            grabAnim: '空中受击1', grabTime: 1.0, breakGrabTag: '死二奥义抓取', grabOffsetX: 0,
            kbEff: '停止', shakeType: '单次', shakeParam: 2,
          });
        } else if (f === 61) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 14.0 * dir, y: fx.y, followType: '不跟随', w: 35.0, h: 6.0,
            label: '奥义', airRange: [0, 12.0], duration: 0.15, dmg: 120, power: 1, orbType: '奥义',
            vsAir: { eff: '击飞', param: 3.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 5.0, anim: '空中受击1' },
            hitstop: 0.1, shakeType: '单次', shakeParam: 1,
          });
        } else if (f === 62) {
          w.triggerScreenFlash('#ffffff', 0.65, 0.35);
          w.triggerScreenShake('两次', 2);
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 14.0 * dir, y: fx.y, followType: '不跟随', w: 36.0, h: 6.0,
            label: '奥义', airRange: [0, 12.0], duration: 0.2, dmg: 180, power: 1, orbType: '奥义',
            vsAir: { eff: '击飞', param: 12.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 15.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 15.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 10.0, kbDrag: 15.0,
            hitstop: 0.2, shakeType: '单次', shakeParam: 2,
          });
        } else if (f === 7) {
          ch.animFrozen = false;
          ch.enterAttackStage('奥义', '奥义', 40, false, w);
          w.restoreCamera();
        }
      },
    });
  },

  // Exact 死二_困难人机自定义
  hardAiDecide(ch, aiState, dx, dy, target) {
    const ks = ch.kitState;
    const s1Ready = ch.cd.s1 <= 0 || ch.s1Stage2Timer > 0 || ch.s1Stage3Timer > 0;
    if (aiState === '攻击') {
      if (s1Ready && dx <= 8 && dy <= 1.5 && target.cd.sub > 12) return 'skill1';
      if (ch.cd.s2 <= 0 && dx <= 8 && dy <= 1.5 && target.cd.sub > 9) return 'skill2';
    } else if (aiState === '追击') {
      if (s1Ready && ch.attackState !== '一技能1段' && dx <= 18 && dy <= 1.5) return 'skill1';
      if (s1Ready && target === ks.markedEnemy && !target.isInvuln) return 'skill1';
      if (ch.cd.s2 <= 0 && target === ks.markedEnemy && ['一技能1段', '一技能2段', '一技能3段'].includes(ch.attackState) && !target.isInvuln) return 'skill2';
      if (ch.cd.s2 <= 0 && dx <= 17 && dy <= 1.5) return 'skill2';
      if (ch.attackState === '普攻1段' && ks.markedEnemy && dx <= 15 && dy <= 1.5 && !target.isInvuln) return 'attack';
      if (ch.attackState === '普攻2段' && ks.markedEnemy && dx <= 20 && dy <= 4.0 && !target.isInvuln) return 'attack';
    } else if (aiState === '走位') {
      if (s1Ready && dx <= 4 && dy <= 1.5 && target.attackState !== '无' && target.attackState !== '替身') return 'skill1';
      if (ch.attackState === '一技能1段' && ks.markTimer > 0 && ch.cancel.combo) return 'skill1';
      if (['一技能1段', '一技能2段', '一技能3段'].includes(ch.attackState) && dx <= 5 && dy <= 1.5) return 'attack';
      if (ch.cd.s2 <= 0 && dx <= 4 && dy <= 1.5) return 'skill2';
    }
    return null;
  },
};


  /* ===== src/engine/characters/taka_sasuke.js ===== */
/* src/engine/characters/taka_sasuke.js */

/**
 * 《HTML火影1.0》宇智波佐助 [鹰小队 · 鹰佐]
 * Core battle logic module
 *
 * Signature mechanics faithfully reproduced:
 * - 1A..5A (5A spawns `第5A火球特效` 200 dmg launch 15!)
 * - S1 (`一技能` 千鸟锐枪, CD 12s): 2 close hits (150x2) + detached beam `一技能脱手特效` (400 + 500 = 900 dmg!)
 * - S1-Slide-A & S2-2-Slide-A (`一/二技能滑普攻`): Invincible backflip aerial fireball (`一/二技能滑普攻吐火` 150 + 250)!
 * - S2 3-Stage Chain (CD 10s, 4.0s yellow bar per stage, dynamic icon swap `[1]->[2]->[3]->[1]`):
 *   - Stage 1 (`二技能1段`): Speed-override + 0.55s invuln + teleport dash-slash (300 dmg)!
 *   - Stage 2 (`二技能2段`): Ground blade stab (420 dmg launch 16) + records `雷球追踪位置`!
 *   - Stage 3 (`二技能3段`): 4-dir vanish teleport (press S2 again during window for 2nd 4-dir invuln teleport!) + Homing Lightning Ball (`二技能三段雷球`, homes to `雷球追踪位置` at 40u/s and detonates for 400 dmg launch 17, or early-detonates on enemy touch!)
 * - Combo (S1->S2 or S2-1/2/3->S1 -> `组合技`): 0.7s invuln dash grab (350 dmg) -> on hit, jumps to grab-confirm lift (2 -> 3 -> 4 -> 5.8 -> 8.0 height!) + 4x 280 lightning bursts + 240 slam finisher!
 * - Ult (`奥义` 天照): 26x4.5 full-screen grab (200 dmg) + 22-hit Amaterasu detached black flames (`150 + 19x90 + 130 + 150`)!
 */

const TS_AUDIO = {
  a1: ['assets/audio/ts_1a.mp3', 'assets/audio/ts_1a_2.mp3'],
  a2: ['assets/audio/ts_2a.mp3', 'assets/audio/ts_2a_2.mp3'],
  a3: ['assets/audio/ts_3a.mp3', 'assets/audio/ts_3a_2.mp3', 'assets/audio/ts_3a_3.mp3'],
  a4: ['assets/audio/ts_4a.mp3', 'assets/audio/ts_4a_2.mp3', 'assets/audio/ts_4a_3.mp3'],
  a5: ['assets/audio/ts_5a.mp3'],
  sheathe: ['assets/audio/ts_sheathe.mp3'],
  slideFire: ['assets/audio/ts_slide_fire_1.mp3', 'assets/audio/ts_slide_fire_2.mp3'],
  s1: ['assets/audio/ts_s1.mp3'],
  chidoriSpear: ['assets/audio/ts_chidori_spear.mp3'],
  s2_1: ['assets/audio/ts_s2_1.mp3'],
  s2_2: ['assets/audio/ts_s2_2.mp3', 'assets/audio/ts_s2_2_2.mp3'],
  s2_3_1: ['assets/audio/ts_s2_3.mp3'],
  s2_3_2: ['assets/audio/ts_s2_3_2.mp3'],
  s2_elec: ['assets/audio/ts_s2_hit.mp3', 'assets/audio/ts_s2_hit_2.mp3'],
  combo: ['assets/audio/ts_combo.mp3', 'assets/audio/ts_combo_2.mp3'],
  ult1: ['assets/audio/ts_ult_1_1.mp3', 'assets/audio/ts_ult_1_2.mp3'],
  ult2: ['assets/audio/ts_ult_2_1.mp3', 'assets/audio/ts_ult_2_2.mp3'],
  ult3: ['assets/audio/ts_ult_3_1.mp3', 'assets/audio/ts_ult_3_2.mp3'],
};

function playTsSfx(world, key, channel = 'voice') {
  const list = TS_AUDIO[key];
  if (list && list.length) world.playSfx(world.rng.pick(list), channel);
}

const TakaSasukeKit = {
  id: 'taka_sasuke',

  init(ch) {
    ch.kitState = {
      comboGrabHit: false,      // 组合技抓取是否命中
      s2IconChanged: false,     // 二技能2段图标是否改变
      s2Stage3CanHold: false,   // 二技能3段长按可接
      ballTargetX: ch.baseX,    // 雷球追踪位置.x
      ballTargetY: ch.baseY,    // 雷球追踪位置.y
      a4_2Timer: 0.0,           // 进阶 普攻4段2可接计时
      a4_3Timer: 0.0,           // 进阶 普攻4段3可接计时
    };
  },

  update(ch, dt) {
    const ks = ch.kitState;

    // 1. Speed-override safety release
    if (ch.isSpeedOverride && ch.attackState !== '二技能1段' && ch.attackState !== '组合技') {
      ch.stopSpeedOverride();
    }

    // 2. Skill 2 yellow bar (4.0s window for stages 2 and 3)
    if (ch.s2Stage3Timer > 0) {
      ch.yellowBars.s2 = clamp(ch.s2Stage3Timer / 4.0, 0, 1);
      ch.yellowSecs.s2 = ch.s2Stage3Timer;
    } else if (ch.s2Stage2Timer > 0) {
      ch.yellowBars.s2 = clamp(ch.s2Stage2Timer / 4.0, 0, 1);
      ch.yellowSecs.s2 = ch.s2Stage2Timer;
    } else {
      ch.yellowBars.s2 = 0;
      ch.yellowSecs.s2 = 0;
    }

    // 3. Skill 2 icon auto-reset
    if (ks.s2IconChanged && ch.s2Stage2Timer <= 0 && ch.s2Stage3Timer <= 0) {
      ch.uiIcons.s2 = 'assets/ui/icon_ts_s2_1.webp';
      ks.s2IconChanged = false;
    }

    // 4. 进阶 4A chain energy bar
    if (ks.a4_2Timer > 0) {
      ks.a4_2Timer -= dt;
      ch.energy = clamp((ks.a4_2Timer * 100.0) / 6.0, 0, 100);
      if (ks.a4_2Timer <= 0) {
        ks.a4_2Timer = 0;
        ch.energy = 0;
      }
    } else if (ks.a4_3Timer > 0) {
      ks.a4_3Timer -= dt;
      ch.energy = clamp((ks.a4_3Timer * 100.0) / 6.0, 0, 100);
      if (ks.a4_3Timer <= 0) {
        ks.a4_3Timer = 0;
        ch.energy = 0;
      }
    } else if (ch.energy > 0) {
      ch.energy = 0;
    }
  },

  updateArmor(ch) {
    if (ch.armorLevel < 3 && ch.currentAnim === '奥义') ch.armorLevel = 3;
    if (
      ch.armorLevel !== 1 &&
      !ch.isSuperArmor &&
      ['一技能', '二技能1段', '二技能2段', '二技能3段', '二技能3段长按', '组合技', '一技能滑普攻', '二技能滑普攻'].includes(ch.currentAnim)
    ) {
      ch.armorLevel = 1;
    }
    if (
      ch.armorLevel >= 1 &&
      !ch.isSuperArmor &&
      ['普攻1段', '普攻2段', '普攻3段', '普攻4段', '普攻5段'].includes(ch.currentAnim)
    ) {
      ch.armorLevel = 0;
    }
  },

  // ==================== INPUT HANDLERS ====================
  useAttack(ch, world, ctx = {}) {
    const ks = ch.kitState;
    if (ch.attackState === '普攻4段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻5段', '普攻5段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻3段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.flipSelf();
      ch.enterAttackStage('普攻4段', '普攻4段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻2段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻3段', '普攻3段', 0, true, world);
      return true;
    }
    if (ch.attackState === '普攻1段' && ch.cancel.attack) {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻2段', '普攻2段', 0, true, world);
      return true;
    }
    if (ch.attackState === '无') {
      ch.cancel.attack = false;
      ch.enterAttackStage('普攻1段', '普攻1段', 0, true, world);
      return true;
    }
    // S1-Slide-A & S2-2-Slide-A (supports both exact cancel window & sequential anti-ghosting slide!)
    if (ch.attackState === '一技能' && (ch.cancel.attack || (ch.animTime >= 0.16 && ctx.slidePair === 'skill1->attack'))) {
      ch.cancel.attack = false;
      ch.enterAttackStage('一技能滑普攻', '一技能滑普攻', 0, true, world);
      return true;
    }
    if (ch.attackState === '二技能2段' && (ch.cancel.attack || (ch.animTime >= 0.14 && ctx.slidePair === 'skill2->attack'))) {
      ch.cancel.attack = false;
      ch.enterAttackStage('二技能滑普攻', '二技能滑普攻', 0, true, world);
      return true;
    }
    return false;
  },

  useComboShortcut(ch, world) {
    // Dedicated anti-ghosting Combo Shortcut (`H`): instantly casts 鹰佐 S1+S2 Combo!
    const s2Avail = ch.cd.s2 <= 0 || ch.s2Stage2Timer > 0 || ch.s2Stage3Timer > 0;
    const canStart = ch.attackState === '无' || ch.cancel.s1 || ch.cancel.s2 || ch.cancel.combo || ['一技能', '二技能1段', '二技能2段', '二技能3段'].includes(ch.attackState);
    if (!canStart || ch.cd.s1 > 0 || !s2Avail) return false;
    ch.land();
    const cd = ch.s2Stage3Timer > 0 ? 12.0 : ch.s2Stage2Timer > 0 ? 11.0 : 10.0;
    ch.setCooldown('一技能', cd);
    ch.setCooldown('二技能', cd);
    ch.s2Stage2Timer = 0;
    ch.s2Stage3Timer = 0;
    ch.uiIcons.s2 = 'assets/ui/icon_ts_s2_1.webp';
    ch.enterAttackStage('组合技', '组合技', 0, true, world);
    return true;
  },

  useSkill1(ch, world, ctx = {}) {
    const isFresh = ctx.isFresh !== false;
    const allowCombo = ch.cancel.combo || (ch.animTime <= 0.36 && (isFresh || ctx.slidePair === 'skill2->skill1'));
    // 1. Combo from S2 Stage 1/2/3 checked FIRST so S2->S1 never drops!
    if (ch.attackState === '二技能1段' && allowCombo && ch.cd.s1 <= 0) {
      ch.setCooldown('一技能', 10.0);
      ch.setCooldown('二技能', 10.0);
      ch.s2Stage2Timer = 0;
      ch.s2Stage3Timer = 0;
      ch.enterAttackStage('组合技', '组合技', 0, true, world);
      return true;
    }
    if (ch.attackState === '二技能2段' && allowCombo && ch.cd.s1 <= 0) {
      ch.setCooldown('一技能', 11.0);
      ch.setCooldown('二技能', 11.0);
      ch.s2Stage3Timer = 0;
      ch.uiIcons.s2 = 'assets/ui/icon_ts_s2_1.webp';
      ch.enterAttackStage('组合技', '组合技', 0, true, world);
      return true;
    }
    if (ch.attackState === '二技能3段' && allowCombo && ch.cd.s1 <= 0) {
      ch.land();
      ch.setCooldown('一技能', 12.0);
      ch.setCooldown('二技能', 12.0);
      ch.uiIcons.s2 = 'assets/ui/icon_ts_s2_1.webp';
      ch.enterAttackStage('组合技', '组合技', 0, true, world);
      return true;
    }
    // 2. Normal S1
    if ((ch.attackState === '无' || ch.cancel.s1) && ch.cd.s1 <= 0) {
      ch.enterAttackStage('一技能', '一技能', 0, true, world);
      ch.setCooldown('一技能', 12.0);
      return true;
    }
    return false;
  },

  useSkill2(ch, world, ctx = {}) {
    const ks = ch.kitState;
    const isFresh = ctx.isFresh !== false;
    const allowCombo = ch.cancel.combo || (ch.animTime <= 0.36 && (isFresh || ctx.slidePair === 'skill1->skill2'));
    // 1. Combo from S1 (S1 -> S2)
    if (ch.attackState === '一技能' && allowCombo && (ch.cd.s2 <= 0 || ch.s2Stage2Timer > 0 || ch.s2Stage3Timer > 0)) {
      const cd = ch.s2Stage3Timer > 0 || ch.s2Stage2Timer > 0 ? 12.0 : 10.0;
      ch.setCooldown('一技能', cd);
      ch.setCooldown('二技能', cd);
      ch.s2Stage2Timer = 0;
      ch.s2Stage3Timer = 0;
      ch.uiIcons.s2 = 'assets/ui/icon_ts_s2_1.webp';
      ch.enterAttackStage('组合技', '组合技', 0, true, world);
      return true;
    }
    // 2. S2 Stage 3 Hold / 2nd Teleport (works via BOTH hold and tap!)
    if (ch.attackState === '二技能3段' && ks.s2Stage3CanHold) {
      ks.s2Stage3CanHold = false;
      ch.enterAttackStage('二技能3段', '二技能3段', 18, true, world);
      ch.setVanish(0.3);
      ch.uiIcons.s2 = 'assets/ui/icon_ts_s2_1.webp';
      return true;
    }
    // 3. Normal S2 Stage 1
    if ((ch.attackState === '无' || ch.cancel.s2) && ch.cd.s2 <= 0 && ch.s2Stage2Timer <= 0 && ch.s2Stage3Timer <= 0) {
      ch.enterAttackStage('二技能1段', '二技能1段', 0, true, world);
      ch.setCooldown('二技能', 10.0);
      ch.s2Stage2Timer = 4.0;
      ch.uiIcons.s2 = 'assets/ui/icon_ts_s2_2.webp';
      ks.s2IconChanged = true;
      return true;
    }
    // 4. Normal S2 Stage 2 (requires fresh tap so holding I from Stage 1 never wastes Stage 2!)
    if (isFresh && (ch.attackState === '无' || ch.cancel.s2) && ch.s2Stage2Timer > 0 && ch.s2Stage3Timer <= 0) {
      ch.setCooldown('二技能', 10.0);
      ch.s2Stage2Timer = 0;
      ch.s2Stage3Timer = 4.0;
      ch.enterAttackStage('二技能2段', '二技能2段', 0, true, world);
      ch.uiIcons.s2 = 'assets/ui/icon_ts_s2_3.webp';
      return true;
    }
    // 5. Normal S2 Stage 3 (requires fresh tap)
    if (isFresh && (ch.attackState === '无' || ch.cancel.s2) && ch.s2Stage3Timer > 0) {
      ch.setCooldown('二技能', 10.0);
      ch.s2Stage3Timer = 0;
      ch.enterAttackStage('二技能3段', '二技能3段', 0, true, world);
      ch.uiIcons.s2 = 'assets/ui/icon_ts_s2_1.webp';
      return true;
    }
    return false;
  },

  onGrabCallback(ch, cbName) {
    if (cbName === '组合技抓取命中检测') {
      ch.kitState.comboGrabHit = true;
    }
  },

  // ==================== EXACT A动画事件 ====================
  onAnimEvent(ch, anim, f, world) {
    const dir = ch.facing;
    const ks = ch.kitState;

    if (anim === '普攻1段') {
      if (f === 1) {
        playTsSfx(world, 'a1');
        ch.cancel.s1 = ch.cancel.s2 = ch.cancel.item = ch.cancel.ult = true;
      } else if (f === 2) {
        ch.dashHorizontal(0.6, 20.0, 30.0);
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 1.6 * dir, y: ch.baseY, followType: '跟随底座', w: 6.9, h: 1.5,
          label: '普攻1段', airRange: [0, 4.8], duration: 0.15, dmg: 100, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 4.0, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.5, anim: '地面受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 16.0, kbDrag: 10.0,
          shakeType: '单次', shakeParam: 1, hitVfxType: '斩击', hitVfxParam: 3,
        });
      }
    } else if (anim === '普攻2段') {
      if (f === 1) {
        playTsSfx(world, 'a2');
        ch.cancel.s1 = ch.cancel.s2 = ch.cancel.item = ch.cancel.ult = true;
      } else if (f === 2) {
        ch.dashHorizontal(1.0, 18.0, 15.0);
        world.spawnPureVfx('ts_2a_kick', ch.baseX + 1.2 * dir, ch.baseY, dir, {
          unitySceneKey: 'ts_skill:2a踢腿特效',
          duration: 0.45,
          scale: 1.0,
        });
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 1.5 * dir, y: ch.baseY, followType: '跟随底座', w: 6.3, h: 1.5,
          label: '普攻2段', airRange: [0, 4.2], duration: 0.15, dmg: 130, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 4.5, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.6, anim: '地面受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 20.0, kbDrag: 7.0,
          hitstop: 0.03, shakeType: '单次', shakeParam: 1, hitVfxType: '打击', hitVfxParam: 7,
        });
      }
    } else if (anim === '普攻3段') {
      if (f === 1) {
        ch.dashHorizontal(6.5, 50.0, 28.0);
      } else if (f === 2) {
        playTsSfx(world, 'a3');
      } else if (f === 3) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX - 1.3 * dir, y: ch.baseY, followType: '跟随底座', w: 14.5, h: 1.5,
          label: '普攻3段', airRange: [0, 5.0], duration: 0.2, dmg: 160, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 7.3, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.7, anim: '地面受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 20.0, kbDrag: 7.0,
          hitstop: 0.1, selfHitstop: 0.05, shakeType: '单次', shakeParam: 2,
          hitVfxType: '斩击', hitVfxParam: 3, hitFilter: '闪白',
        });
      }
    } else if (anim === '普攻4段') {
      if (f === 1) playTsSfx(world, 'a4');
      else if (f === 3) playTsSfx(world, 'sheathe', 'sfx');
      else if (f === 2) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 2.0 * dir, y: ch.baseY, followType: '跟随底座', w: 10.5, h: 1.5,
          label: '普攻4段', airRange: [0, 7.5], duration: 0.2, dmg: 170, power: 0, orbType: '普攻',
          vsAir: { eff: '击飞', param: 13.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 14.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 14.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 22.0, kbDrag: 12.0,
          hitstop: 0.15, selfHitstop: 0.05, shakeType: '单次', shakeParam: 2,
          hitVfxType: '斩击', hitVfxParam: 3, hitFilter: '闪白',
        });
      }
    } else if (anim === '普攻5段') {
      if (f === 1) playTsSfx(world, 'a5');
      else if (f === 2) this._spawn5aFireball(ch, world);
      else if (f === 3) playTsSfx(world, 'sheathe', 'sfx');
    } else if (anim === '一技能滑普攻' || anim === '二技能滑普攻') {
      const orbType = anim === '一技能滑普攻' ? '一技能' : '二技能';
      if (f === 1) {
        ch.setInvuln(0.2);
        ch.jump(5.5, 25.0, 10.0);
        ch.dashHorizontal(1.0, -12.0, 6.0);
      } else if (f === 2) {
        ch.jump(8.0, -25.0, 10.0);
      } else if (f === 3) {
        playTsSfx(world, 'slideFire');
      } else if (f === 4) {
        ch.hover(5.5);
        this._spawnSlideFire(ch, orbType, world);
        ch.jump(2.5, 15.0, 5.0);
        ch.dashHorizontal(2.5, -15.0, 16.0);
      }
    } else if (anim === '一技能') {
      if (f === 1) {
        ch.cancel.combo = false;
        playTsSfx(world, 's1');
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 1.2 * dir, y: ch.baseY, followType: '跟随底座', w: 8.0, h: 2.0,
          label: '一技能', airRange: [0, 16.0], duration: 0.2, dmg: 150, power: 1, orbType: '一技能',
          vsAir: { eff: '击飞', param: 4.0, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.7, anim: '地面受击1' },
          vsGround: { eff: '击飞', param: 7.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 15.0, kbDrag: 5.0,
          pullEff: '水平吸附', pullX: 4.0 * dir, pullTime: 0.1, pullSpd: 30.0,
          shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪蓝',
        });
      } else if (f === 2) {
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 1.2 * dir, y: ch.baseY, followType: '跟随底座', w: 8.0, h: 2.0,
          label: '一技能', airRange: [0, 16.0], duration: 0.2, dmg: 150, power: 1, orbType: '一技能',
          vsAir: { eff: '浮空', param: 5.0, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 0.7, anim: '地面受击1' },
          vsGround: { eff: '击飞', param: 7.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 15.0, kbDrag: 5.0,
          pullEff: '水平吸附', pullX: 6.0 * dir, pullTime: 0.1, pullSpd: 40.0,
          shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪蓝',
        });
      } else if (f === 3) {
        playTsSfx(world, 'chidoriSpear', 'sfx');
        this._spawnS1Beam(ch, world);
      } else if (f === 4) {
        world.spawnPureVfx('ts_s1_crater', clamp(ch.baseX + 18.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), ch.baseY, dir, {
          unitySceneKey: 'ts_skill:千鸟锐枪坑',
          duration: 1.56,
          scale: 1.0,
        });
      } else if (f === 6) {
        ch.cancel.combo = true;
      }
    } else if (anim === '二技能1段') {
      if (f === 1) ch.startSpeedOverride(ch.moveSpeed * 1.1);
      else if (f === 6) {
        ch.cancel.combo = true;
        ch.setInvuln(0.55);
      } else if (f === 5) playTsSfx(world, 's2_1');
      else if (f === 7) {
        ch.cancel.combo = false;
        ch.flipFromInput();
      } else if (f === 2) ch.stopSpeedOverride();
      else if (f === 4) {
        ch.teleportX(5.0);
        ch.dashHorizontal(6.0, 40.0, 20.0);
        world.spawnAttackBox({
          owner: ch, x: ch.baseX - 3.5 * ch.facing, y: ch.baseY, followType: '跟随底座', w: 16.0, h: 2.3,
          label: '二技能1段', airRange: [0, 5.5], duration: 0.25, dmg: 300, power: 1, orbType: '二技能',
          vsAir: { eff: '击飞', param: 12.0, anim: '空中受击1' },
          vsStand: { eff: '僵直', param: 1.6, anim: '地面受击1' },
          kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 25.0, kbDrag: 8.0,
          pullEff: '水平吸附', pullX: 7.0 * ch.facing, pullTime: 0.1, pullSpd: 32.0,
          hitstop: 0.2, shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪蓝',
        });
      }
    } else if (anim === '二技能2段') {
      if (f === 1) {
        ch.cancel.combo = true;
        ch.dashHorizontal(1.0, 20.0, 25.0);
        playTsSfx(world, 's2_2');
      } else if (f === 2) {
        world.triggerScreenShake('上下', 1);
        const bx = clamp(ch.baseX + 2.3 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
        ks.ballTargetX = bx;
        ks.ballTargetY = ch.baseY;
        world.spawnPureVfx('ts_blade_stab', bx, ch.baseY, dir, {
          atlasId: 'extra', animKey: 'ts_blade_stab', unitySceneKey: 'ts_skill:二技能二段扎刀', duration: 4.5, scale: 1.0,
        });
        world.spawnPureVfx('ts_blade_elec', bx, ch.baseY, dir, {
          atlasId: 'extra', animKey: 'ts_blade_elec', unitySceneKey: 'ts_skill:扎刀雷电特效', duration: 0.67, scale: 1.0,
        });
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 2.5 * dir, y: ch.baseY, followType: '不跟随', w: 12.0, h: 2.6,
          label: '二技能2段', airRange: [0, 12.2], duration: 0.15, dmg: 420, power: 1, orbType: '二技能',
          vsAir: { eff: '击飞', param: 16.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 16.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 16.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 10.0, kbDrag: 10.0,
          hitstop: 0.2, selfHitstop: 0.1, shakeType: '单次', shakeParam: 3,
          hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪蓝',
        });
      } else if (f === 7) {
        ch.cancel.combo = false;
      }
    } else if (anim === '二技能3段') {
      if (f === 1) {
        ch.setVanish(0.35);
        ch.cancel.combo = true;
      } else if (f === 2) {
        ch.teleport4Way(0.0, 8.0, 2.0);
        playTsSfx(world, 's2_3_1');
      } else if (f === 7) {
        ks.s2Stage3CanHold = true;
      } else if (f === 8) {
        ch.setInvuln(0.35);
        playTsSfx(world, 's2_3_2');
        ch.teleport4Way(0.0, 7.0, 3.0);
      } else if (f === 3) {
        ch.flipSelf();
        ch.cancel.combo = false;
        ks.s2Stage3CanHold = false;
        world.triggerScreenShake('上下', 1);
        this._spawnLightningBall(ch, world);
        world.spawnPureVfx('ts_lightning_bolt', ch.baseX + 0.5 * ch.facing, ch.baseY, ch.facing, {
          atlasId: 'extra', animKey: 'ts_lightning_bolt', unitySceneKey: 'ts_skill:二技能3段闪电特效', duration: 0.8, scale: 1.0,
        });
        // 鹰佐二技能第三段落雷增加扫地击飞判定
        world.spawnAttackBox({
          owner: ch, x: ch.baseX + 0.5 * ch.facing, y: ch.baseY, followType: '不跟随', w: 11.5, h: 2.8,
          label: '二技能3段', airRange: [0, 12.0], duration: 0.22, dmg: 180, power: 1, orbType: '二技能',
          vsAir: { eff: '击飞', param: 15.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 16.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 16.5, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 6.0, kbDrag: 10.0,
          hitstop: 0.14, shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪蓝',
        });
      } else if (f === 4) {
        ch.jump(3.0, 25.0, 20.0);
      } else if (f === 5) {
        ch.jump(5.0, -35.0, 20.0);
      } else if (f === 6) {
        ch.land();
        ch.cancel.item = true;
        ch.cancel.ult = true;
        ch.cancel.s1 = true;
        ch.cancel.combo = false;
      }
    } else if (anim === '组合技') {
      if (f === 1) {
        ks.comboGrabHit = false;
        ch.startSpeedOverride(ch.moveSpeed * 1.2);
        ch.setInvuln(0.7);
        playTsSfx(world, 'combo');
      } else if (f === 5) {
        ch.flipFromInput();
        ch.stopSpeedOverride();
      } else if (f === 6) {
        ch.teleportX(6.0);
        ch.dashHorizontal(7.5, 45.0, 25.0);
        world.spawnGrabBox({
          owner: ch, x: ch.baseX - 4.0 * ch.facing, y: ch.baseY, followType: '跟随底座', w: 17.0, h: 2.8,
          label: '组合技', airRange: [0, 6.0], duration: 0.5, dmg: 350, power: 2, orbType: '组合技',
          canGrabGround: true, grabTag: '鹰佐组合技抓取', grabEff: '跟随抓取', grabHeight: 0.5,
          grabAnim: '空中受击1', grabTime: 2.0, breakGrabTag: '鹰佐组合技抓取', grabOffsetX: 2.5 * ch.facing,
          shakeType: '两次', shakeParam: 2, hitVfxType: '自定义', hitVfxParam: 1, hitFilter: '闪白',
          grabCallback: '组合技抓取命中检测',
        });
      } else if (f === 2) {
        world.triggerScreenShake('上下', 1);
      } else if (f === 222) {
        ch.dashHorizontal(2.0, 15.0, 15.0);
      } else if (f === 3) {
        if (ks.comboGrabHit) {
          // Jump into grab-confirm lift sequence (t=1.7s -> frame ~51 at 30fps)
          ch.enterAttackStage('组合技', '组合技', 47, false, world);
        }
      } else if (f === 10) {
        ch.flipFromInput();
        world.spawnGrabBox({
          owner: ch, x: clamp(ch.baseX + 2.0 * ch.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
          followType: '跟随底座', w: 14.0, h: 2.0, label: '组合技抓取', airRange: [0, 4.0], duration: 0.2,
          dmg: 10, power: 2, orbType: '组合技', canGrabGround: true, grabTag: '鹰佐组合技抓取',
          grabEff: '跟随抓取', grabHeight: 2.0, grabAnim: '抓取受击1', grabTime: 1.0, breakGrabTag: '鹰佐组合技抓取', grabOffsetX: 2.0 * ch.facing,
          hitVfxType: '属性', hitVfxParam: 2,
        });
      } else if (f === 14 || f === 12 || f === 13) {
        const cfg = f === 14 ? { ox: 4.0, h: 3.0, air: 5.0, kb: 7.0 } : f === 12 ? { ox: 6.0, h: 4.0, air: 6.0, kb: 8.0 } : { ox: 8.0, h: 5.8, air: 7.0, kb: 10.0 };
        world.spawnGrabBox({
          owner: ch, x: clamp(ch.baseX + cfg.ox * ch.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
          followType: '跟随底座', w: 14.0, h: 2.0, label: '组合技抓取', airRange: [0, cfg.air], duration: 0.2,
          dmg: 10, power: 2, orbType: '组合技', canGrabGround: true, grabTag: '鹰佐组合技抓取',
          grabEff: '固定抓取', grabHeight: cfg.h, grabAnim: '抓取受击1', grabTime: 1.0, breakGrabTag: '鹰佐组合技抓取', grabOffsetX: 0,
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: cfg.kb, kbDrag: 20.0, hitVfxType: '属性', hitVfxParam: 2,
        });
      } else if (f === 41) {
        world.spawnGrabBox({
          owner: ch, x: clamp(ch.baseX + 13.0 * ch.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
          followType: '跟随底座', w: 14.0, h: 2.5, label: '组合技抓取', airRange: [0, 9.0], duration: 0.2,
          dmg: 150, power: 2, orbType: '组合技', canGrabGround: true, grabTag: '鹰佐组合技抓取',
          grabEff: '固定抓取', grabHeight: 8.0, grabAnim: '抓取受击1', grabTime: 2.0, breakGrabTag: '鹰佐组合技抓取', grabOffsetX: 0,
          kbEff: '水平击退', kbPower: 2, kbDir: 1, kbSpd: 13.0, kbDrag: 20.0,
          shakeType: '单次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 2,
        });
      } else if (f === 42) {
        world.spawnAttackBox({
          owner: ch, x: clamp(ch.baseX + 13.0 * ch.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
          followType: '跟随底座', w: 11.0, h: 3.0, label: '一技能', airRange: [0, 9.0], duration: 0.2,
          dmg: 280, power: 1, orbType: '组合技',
          vsAir: { eff: '击飞', param: 5.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 8.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 8.0, anim: '空中受击1' },
          kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 10.0, kbDrag: 15.0,
          shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 2,
        });
      } else if (f === 43) {
        world.triggerScreenShake('上下', 2);
        world.spawnAttackBox({
          owner: ch, x: clamp(ch.baseX + 13.0 * ch.facing, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), y: ch.baseY,
          followType: '跟随底座', w: 11.0, h: 3.0, label: '一技能', airRange: [0, 9.0], duration: 0.2,
          dmg: 240, power: 1, orbType: '组合技',
          vsAir: { eff: '击飞', param: 14.0, anim: '空中受击1' },
          vsStand: { eff: '击飞', param: 14.0, anim: '空中受击1' },
          vsGround: { eff: '击飞', param: 14.0, anim: '空中受击1' },
          vsGrab: { eff: '击飞', param: 15.0, anim: '空中受击1' },
          breakGrabTag: '鹰佐组合技抓取',
          kbEff: '水平击退', kbPower: 1, kbDir: -1, kbSpd: 15.0, kbDrag: 7.0,
          hitstop: 0.2, shakeType: '两次', shakeParam: 2, hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪白',
        });
      }
    } else if (anim === '奥义') {
      if (f === 91) world.triggerTimeStop(ch, 0.5);
      else if (f === 6) world.triggerCameraCloseup(ch.baseX + 9.0 * dir, ch.bodyY + 3.2, 30.0, 5.0, 0.95, 30.0, false);
      else if (f === 9) playTsSfx(world, 'ult1');
      else if (f === 8) playTsSfx(world, 'ult2');
      else if (f === 7) playTsSfx(world, 'ult3');
      else if (f === 2) world.triggerScreenShake('上下', 1);
      else if (f === 1) {
        world.spawnGrabBox({
          owner: ch, x: ch.baseX + 9.5 * dir, y: ch.baseY, followType: '跟随底座', w: 26.0, h: 4.5,
          label: '奥义抓取', airRange: [0, 13.0], duration: 0.2, dmg: 200, power: 2, orbType: '奥义',
          canGrabGround: true, grabTag: '鹰佐奥义抓取', grabEff: '固定抓取', grabHeight: 2.8,
          grabAnim: '抓取受击1', grabTime: 2.0, breakGrabTag: '鹰佐奥义抓取', grabOffsetX: 2.7 * dir,
          kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 5.0, kbDrag: 25.0,
          shakeType: '两次', shakeParam: 2, hitFilter: '闪白',
        });
      } else if (f === 13) {
        world.triggerScreenFlash('#ffffff', 0.6, 0.3);
      } else if (f === 12) {
        world.triggerScreenFlash('#09090b', 0.55, 1.2);
      } else if (f === 3) {
        this._spawnAmaterasu(ch, world);
      } else if (f === 10) {
        const ux = clamp(ch.baseX + 10.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
        world.spawnPureVfx('ts_ult_crater', ux, ch.baseY, dir, { unitySceneKey: 'ts_skill:奥义坑', duration: 2.8, scale: 1.0 });
        world.spawnPureVfx('ts_ult_remnant', ux, ch.baseY, dir, { unitySceneKey: 'ts_skill:奥义残余火', duration: 2.8, scale: 1.0 });
      }
    }
  },

  // ==================== EXACT 佐助鹰佐特效脚本 SPAWNERS ====================
  _spawn5aFireball(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('鹰佐特效脚本:第5A火球特效') || {
      duration: 0.8,
      events: [{ t: 0.2, fn: 'B动画事件', int: 1 }],
    };
    world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: '第5A火球特效',
      atlasId: 'procedural', unitySceneKey: 'ts_skill:第5A火球特效', proceduralType: 'ts_5a_fireball', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 1) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 4.0 * dir, y: fx.y, followType: '跟随底座', w: 12.0, h: 2.0,
            label: '普攻', airRange: [0, 15.0], duration: 0.2, dmg: 200, power: 0, orbType: '普攻',
            vsAir: { eff: '击飞', param: 15.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 15.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 15.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 0, kbDir: 1, kbSpd: 1.0, kbDrag: 5.0,
            hitstop: 0.15, shakeType: '单次', shakeParam: 3, hitVfxType: '属性', hitVfxParam: 1, hitFilter: '闪红',
          });
        }
      },
    });
  },

  _spawnSlideFire(ch, orbType, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('一技能滑普攻吐火') || {
      duration: 1.389,
      events: [{ t: 0.028, fn: 'B动画事件', int: 1 }, { t: 0.167, fn: 'B动画事件', int: 2 }, { t: 0.417, fn: 'B动画事件', int: 3 }],
    };
    world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: '一技能滑普攻吐火',
      atlasId: 'extra', unitySceneKey: orbType === '二技能' ? 'ts_slide:二技能滑普攻吐火' : 'ts_slide:一技能滑普攻吐火', spriteAnimKey: 'ts_slide_fire', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 1) {
          fx.moveHorizontal(10.0, 30.0);
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '跟随底座', w: 10.0, h: 2.6,
            label: orbType, airRange: [0, 11.0], duration: 0.3, dmg: 150, power: 1, orbType,
            vsAir: { eff: '浮空', param: 4.5, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: 0.9, anim: '地面受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 15.0, kbDrag: 5.0,
            pullEff: '水平吸附', pullX: 3.0 * dir, pullTime: 0.2, pullSpd: 30.0,
            hitstop: 0.1, shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 1,
          });
        } else if (f === 2) {
          fx.clampBounds = true;
        } else if (f === 3) {
          w.triggerScreenShake('上下', 2);
          w.triggerScreenShake('两次', 2);
          w.spawnPureVfx('fire_pit', fx.x + 2.0 * dir, fx.y, dir, { duration: 1.2, scale: 1.3 });
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 2.0 * dir, y: fx.y, followType: '跟随底座', w: 16.0, h: 3.0,
            label: orbType, airRange: [0, 11.0], duration: 0.2, dmg: 250, power: 1, orbType,
            vsAir: { eff: '击飞', param: 16.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 17.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 17.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 5.0, kbDrag: 15.0,
            pullEff: '水平吸附', pullX: 3.0 * dir, pullTime: 0.15, pullSpd: 20.0,
            hitstop: 0.15, hitVfxType: '属性', hitVfxParam: 1, hitFilter: '闪红',
          });
        }
      },
    });
  },

  _spawnS1Beam(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('一技能脱手特效') || {
      duration: 0.76,
      events: [{ t: 0.06, fn: 'B动画事件', int: 1 }, { t: 0.16, fn: 'B动画事件', int: 2 }],
    };
    world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: '一技能脱手特效',
      atlasId: 'extra', unitySceneKey: 'ts_ult:一技能脱手特效', spriteAnimKey: 'ts_s1_beam', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 1) {
          w.triggerScreenShake('上下', 1);
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 12.0 * dir, y: fx.y, followType: '跟随底座', w: 16.0, h: 2.2,
            label: '一技能', airRange: [0, 12.0], duration: 0.2, dmg: 400, power: 1, orbType: '一技能',
            vsAir: { eff: '击飞', param: 6.0, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: 0.7, anim: '地面受击1' },
            vsGround: { eff: '击飞', param: 8.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 15.0, kbDrag: 5.0,
            pullEff: '水平吸附', pullX: 2.0 * dir, pullTime: 0.1, pullSpd: 40.0,
            shakeType: '两次', shakeParam: 3, hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪蓝',
          });
        } else if (f === 2) {
          w.triggerScreenShake('上下', 2);
          w.spawnPureVfx('ts_s1_crater', clamp(fx.x + 15.0 * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX), fx.y, dir, {
            unitySceneKey: 'ts_skill:千鸟锐枪坑',
            duration: 1.56,
            scale: 1.0,
          });
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 12.0 * dir, y: fx.y, followType: '跟随底座', w: 26.0, h: 2.2,
            label: '一技能', airRange: [0, 12.0], duration: 0.2, dmg: 500, power: 1, orbType: '一技能',
            vsAir: { eff: '击飞', param: 17.0, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 19.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 19.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 5.0, kbDrag: 15.0,
            hitstop: 0.15, shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪蓝',
          });
        }
      },
    });
  },

  _spawnLightningBall(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('鹰佐雷球动画:二技能三段雷球') || {
      duration: 1.188,
      events: [{ t: 0.0625, fn: 'B动画事件', int: 1 }, { t: 0.125, fn: 'B动画事件', int: 2 }, { t: 0.4375, fn: 'B动画事件', int: 3 }, { t: 0.5625, fn: 'B动画事件', int: 4 }],
    };
    const {ballTargetX:targetX,ballTargetY:targetY}=ch.kitState;
    return world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: '二技能三段雷球',
      atlasId: 'extra', unitySceneKey: 'ts_ball:二技能三段雷球', spriteAnimKey: 'ts_lightning_ball', timeline: tl,
      state: { targetX, targetY, detonated:false, exploded: false, trackTimer: 0, destroyTimer: 0 },
      onUpdate(fx, dt) {

        if (fx.state.trackTimer > 0) {
          const dx = fx.state.targetX - fx.x;
          const dy = fx.state.targetY - fx.y;
          const dist = Math.hypot(dx, dy);
          const step = 40.0 * dt;
          if (dist <= step || dist < 0.05) {
            fx.x = fx.state.targetX;
            fx.y = fx.state.targetY;
          } else {
            fx.x += (dx / dist) * step;
            fx.y += (dy / dist) * step;
          }
        }
        if (fx.state.destroyTimer > 0) {
          fx.state.destroyTimer = Math.max(0, fx.state.destroyTimer - dt);
        }
      },
      onHitCallback(cb, owner, victim, w) {
        if (cb === '雷球检测' && this.alive && !this.state.exploded) {
          this.state.exploded = true;
          this.state.trackTimer = 0;
          this.state.destroyTimer = 0;
          this.state.trigger='contact';
          for(const h of w.hitboxes)if(h.ownerVfx===this && h.hitCallback===cb)h.alive=false;
          this.seekEvent('B动画事件',4);
        }
      },
      onEvent(fx, _a, f, w) {

        if (f === 1) {
          fx.state.exploded = false;
        } else if (f === 2) {
          fx.state.trackTimer = 2.0;
          fx.state.destroyTimer = 4.0;
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '跟随底座', w: 6.5, h: 2.4,
            label: '二技能', airRange: [0, 10.5], duration: 0.7, dmg: 20, power: 1, orbType: '二技能',
            vsAir: { eff: '击飞', param: 4.0, anim: '空中受击1' },
            vsStand: { eff: '僵直', param: 0.5, anim: '地面受击1' },
            vsGround: { eff: '击飞', param: 14.0, anim: '空中受击1' },
            kbEff: '急停', hitstop: 0.15, hitCallback: '雷球检测',
          });
        } else if (f === 3) {
          const dist = Math.hypot(fx.x - fx.state.targetX, fx.y - fx.state.targetY);
          if (dist > 0.15 && !fx.state.exploded && fx.state.destroyTimer > 0.1) {
            fx.switchStage('二技能三段雷球', 5);
            fx.state.trackTimer = 2.0;
          } else {
            fx.state.exploded = true;
            fx.state.trackTimer = 0;
            fx.state.destroyTimer = 0;
          }
        } else if (f === 4) {
          if(fx.state.detonated)return;
          fx.state.detonated=true;
          fx.state.trigger ||= 'arrival';
          for(const h of w.hitboxes)if(h.ownerVfx===fx && h.hitCallback==='雷球检测')h.alive=false;
          w.triggerScreenShake('上下', 2);
          playTsSfx(w, 's2_elec', 'sfx');
          w.spawnPureVfx('ts_blade_elec', fx.x, fx.y, dir, {
            atlasId: 'extra', animKey: 'ts_blade_elec', unitySceneKey: 'ts_skill:扎刀雷电特效', duration: 0.67, scale: 1.15,
          });
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x, y: fx.y, followType: '跟随底座', w: 9.0, h: 2.8,
            label: '二技能', airRange: [0, 15.0], duration: 0.24, dmg: 400, power: 1, orbType: '二技能',
            vsAir: { eff: '击飞', param: 17.5, anim: '空中受击1' },
            vsStand: { eff: '击飞', param: 17.5, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 18.0, anim: '空中受击1' },
            kbEff: '水平击退', kbPower: 1, kbDir: 1, kbSpd: 5.0, kbDrag: 10.0,
            hitstop: 0.2, hitVfxType: '属性', hitVfxParam: 2, hitFilter: '闪蓝',
          });
        }
      },
    });
  },

  _spawnAmaterasu(ch, world) {
    const dir = ch.facing;
    const tl = world.getVfxTimeline('鹰佐奥义脱手特效') || {
      duration: 3.356,
      events: [
        { t: 0.489, fn: 'B动画事件', int: 0 },
        ...Array.from({ length: 19 }, (_, i) => ({ t: Number((0.6 + i * 0.111).toFixed(4)), fn: 'B动画事件', int: 1 })),
        { t: 2.711, fn: 'B动画事件', int: 2 },
        { t: 2.844, fn: 'B动画事件', int: 3 },
      ],
    };
    world.spawnEffect({
      owner: ch, x: ch.baseX, y: ch.baseY, facing: dir, animName: '鹰佐奥义脱手特效',
      atlasId: 'extra', unitySceneKey: 'ts_ult:鹰佐奥义脱手特效', spriteAnimKey: 'ts_ult_fire', timeline: tl,
      onEvent(fx, _a, f, w) {
        if (f === 0) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 12.0 * dir, y: fx.y, followType: '跟随底座', w: 24.0, h: 4.5,
            label: '奥义', airRange: [0, 18.0], duration: 0.2, dmg: 150, power: 1, orbType: '奥义',
            vsAir: { eff: '击飞', param: 6.0, anim: '空中受击2' },
            vsStand: { eff: '击飞', param: 8.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 8.0, anim: '空中受击2' },
            vsGrab: { eff: '击飞', param: 10.0, anim: '空中受击1' },
            breakGrabTag: '鹰佐奥义抓取', hitstop: 0.15, shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 4,
          });
        } else if (f === 1) {
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 12.0 * dir, y: fx.y, followType: '跟随底座', w: 24.0, h: 4.5,
            label: '奥义', airRange: [0, 18.0], duration: 0.2, dmg: 90, power: 1, orbType: '奥义',
            vsAir: { eff: '击飞', param: 2.0, anim: '空中受击2' },
            vsStand: { eff: '击飞', param: 2.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 2.0, anim: '空中受击2' },
            shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 4,
          });
        } else if (f === 2) {
          w.triggerScreenShake('上下', 1);
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 12.0 * dir, y: fx.y, followType: '跟随底座', w: 24.0, h: 4.5,
            label: '奥义', airRange: [0, 18.0], duration: 0.2, dmg: 130, power: 1, orbType: '奥义',
            vsAir: { eff: '击飞', param: 6.0, anim: '空中受击2' },
            vsStand: { eff: '击飞', param: 6.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 6.0, anim: '空中受击2' },
            shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 4,
          });
        } else if (f === 3) {
          w.triggerScreenShake('上下', 2);
          w.spawnAttackBox({
            owner: ch, ownerVfx: fx, x: fx.x + 12.0 * dir, y: fx.y, followType: '跟随底座', w: 24.0, h: 4.5,
            label: '奥义', airRange: [0, 18.0], duration: 0.2, dmg: 150, power: 1, orbType: '奥义',
            vsAir: { eff: '击飞', param: 12.0, anim: '空中受击2' },
            vsStand: { eff: '击飞', param: 14.0, anim: '空中受击1' },
            vsGround: { eff: '击飞', param: 14.0, anim: '空中受击2' },
            hitstop: 0.18, shakeType: '单次', shakeParam: 1, hitVfxType: '属性', hitVfxParam: 4,
          });
        }
      },
    });
  },

  // Exact 鹰佐_困难人机自定义
  hardAiDecide(ch, aiState, dx, dy, target) {
    if (aiState === '攻击') {
      if (ch.ultPoints >= 4 && ch.cd.s1 <= 6 && target.cd.sub >= 8) return 'ultimate';
      if (ch.cd.s1 <= 0 && (target.cd.sub > 12.5 || ch.ultPoints === 0)) return 'skill1';
      if (ch.cd.s2 <= 0 && (target.cd.sub > 12 || ch.ultPoints < 2)) return 'skill2';
      if (ch.s2Stage2Timer > 0 || ch.s2Stage3Timer > 0) return 'skill2';
      if (['二技能1段', '二技能2段', '二技能3段'].includes(ch.attackState) && target.cd.sub > 12) return 'skill1';
    } else if (aiState === '追击') {
      if (ch.cd.s1 <= 0 && dx <= 21 && dy <= 2) return 'skill1';
      if (ch.cd.s1 <= 0 && ['二技能2段', '二技能3段'].includes(ch.attackState) && dx <= 16 && dy <= 3) return 'skill1';
      if (ch.ultPoints >= 4 && ch.cd.s1 <= 6 && target.cd.sub >= 8 && !target.isInvuln && dx <= 20 && dy <= 2) return 'ultimate';
      if ((ch.attackState === '普攻1段' || ch.attackState === '普攻3段') && dx <= 6.5 && dy <= 1) return 'attack';
      if (ch.attackState === '普攻2段' && dx <= 12 && dy <= 1) return 'attack';
      if (ch.cd.s2 <= 0 && ch.s2Stage2Timer <= 0 && dx <= 16 && dy <= 2.5) return 'skill2';
      if (ch.s2Stage2Timer > 0 && dx <= 4 && dy <= 2) return 'skill2';
      if ((ch.s2Stage3Timer > 0 || ch.attackState === '二技能3段') && dx <= 12 && dy <= 2.5) return 'skill2';
    } else if (aiState === '走位') {
      if ((ch.cd.s2 <= 0 || ch.s2Stage3Timer > 0) && dx <= 5 && dy <= 2) return 'skill2';
      if (['二技能2段', '二技能3段'].includes(ch.attackState) && ch.cd.s1 <= 0 && dx <= 5 && dy <= 2) return 'skill1';
      if (ch.attackState === '一技能' && ch.s2Stage2Timer > 0 && dx <= 5 && dy <= 2) return 'skill2';
    }
    return null;
  },
};


  /* ===== src/assets.js ===== */
/* src/assets.js */

/**
 * Sprite Atlas, Stage Image & WebAudio / BGM Asset Manager
 * Loads packed PNG atlases + JSON frame metadata, stages, UI icons, and OGG audio with BGM looping & mute control.
 */

class AssetManager {
  constructor(audioSettings = {}) {
    this.images = new Map();
    this.imageTasks = new Map();
    this.retrying = new Set();
    this.textureBytes = 0;
    this.atlases = new Map(); // id -> { image, data }
    this.unityVfxScenes = {};
    this.unityParticles = {};
    this.failed = [];
    this.audioBuffers = new Map();
    this.audioHtml = new Map();
    this.audioPools = new Map();
    this.lastPlayedAt = new Map();
    this.isFileProtocol = typeof window !== 'undefined' && window.location?.protocol === 'file:';

    this.audioCtx = null;
    this.bgmAudio = null;
    this.currentBgmPath = null;
    this.unlocked = false;

    this.settings = {
      masterVolume: audioSettings.masterVolume ?? 0.8,
      bgmVolume: audioSettings.bgmVolume ?? 0.35,
      sfxVolume: audioSettings.sfxVolume ?? 0.85,
      voiceVolume: audioSettings.voiceVolume ?? 0.9,
      muted: Boolean(audioSettings.muted),
    };
    this.onError = null;
    this.stats = { imagesLoaded: 0, imagesFailed: 0, audioLoaded: 0, audioFailed: 0 };
  }

  setErrorListener(fn) {
    this.onError = fn;
  }

  updateAudioSettings(partial) {
    Object.assign(this.settings, partial);
    if (this.bgmAudio) {
      this.bgmAudio.muted = this.settings.muted;
      this.bgmAudio.volume = Math.max(0, Math.min(1, this.settings.masterVolume * this.settings.bgmVolume));
    }
  }

  unlockAudio() {
    if (!this.unlocked) {
      this.unlocked = true;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx && !this.audioCtx) this.audioCtx = new Ctx();
      } catch {
        // Fallback to HTMLAudioElement
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    if (this.bgmAudio && this.bgmAudio.paused && !this.settings.muted) {
      this.bgmAudio.play().catch(() => {});
    }
  }

  playBgm(relPath) {
    if (!relPath) return;
    if (this.currentBgmPath === relPath && this.bgmAudio) {
      if (!this.settings.muted && this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {});
      }
      return;
    }
    this.stopBgm();
    this.currentBgmPath = relPath;
    const el = new Audio();
    el.preload = 'none';
    el.src = relPath;
    el.loop = true;
    el.muted = this.settings.muted;
    el.volume = Math.max(0, Math.min(1, this.settings.masterVolume * this.settings.bgmVolume));
    this.bgmAudio = el;
    if (this.unlocked && !this.settings.muted) {
      el.play().catch(() => {});
    }
  }

  stopBgm() {
    if (this.bgmAudio) {
      try {
        this.bgmAudio.pause();
        this.bgmAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.bgmAudio = null;
    }
    this.currentBgmPath = null;
  }

  configureDownloads(manifest) {
    if(!manifest || !window.fetch || !window.AbortController || !URL.createObjectURL)return;
    this.packed = new Map();
    for(const pack of manifest.packs){
      for(const [path,[start,length]] of Object.entries(pack.entries)){
        this.packed.set(path,{pack,start,length});
      }
    }
    this.sheets = manifest.sheets;
  }

  async downloadBlob(path,timeout,retry=false,progress=null) {
    const controller=new AbortController();
    let timer;
    // A slow connection that's still delivering chunks should keep its progress.
    const reset=()=>{
      clearTimeout(timer);
      timer=setTimeout(()=>controller.abort(),timeout);
    };
    reset();
    try{
      // Only use force-cache on paths carrying a content hash.
      const res=await fetch(path,{cache:retry?'reload':'force-cache',signal:controller.signal});
      if(!res.ok)throw Error('HTTP '+res.status);
      if(!res.body?.getReader)return await res.blob();
      const reader=res.body.getReader(),chunks=[];
      let size=0;
      for(;;){
        const {value,done}=await reader.read();
        if(done)break;
        reset();
        chunks.push(value);
        size+=value.byteLength;
        if(progress)progress(size);
        else this.textureBytes+=value.byteLength;
      }
      return new Blob(chunks,{type:res.headers.get('content-type')||''});
    }finally{clearTimeout(timer)}
  }

  async loadBattleData(info){
    if(!this.configTask){
      this.configTask=(async()=>{
        const path='dist/game_data.js?content='+info.hash;
        for(let attempt=0;attempt<2;attempt++){
          this.configProgress={loaded:0,total:info.size,retry:!!attempt};
          try{
            const blob=await this.downloadBlob(path,attempt?24000:12000,!!attempt,
              bytes=>this.configProgress.loaded=bytes);
            if(blob.size!==info.size)throw Error('incomplete config');
            const data=JSON.parse(await blob.slice(info.start,info.end).text());
            if(!data['data/anim_timelines.json']?.characters)throw Error('missing timelines');
            window.__EMBEDDED_JSON__=data;
            return;
          }catch{
            if(attempt)throw Error('对战配置下载失败，请重试');
          }
        }
      })().finally(()=>{this.configTask=null;this.configProgress=null});
    }
    return this.configTask;
  }

  async downloadPack(pack){
    const read=async retry=>{
      const blob=await this.downloadBlob(pack.file,retry?24000:12000,retry);
      if(blob.size!==pack.size)throw Error('incomplete pack');
      return blob;
    };
    try{return await read(false)}
    catch{
      // Retry the shared request once before falling back to dozens of originals.
      this.retrying.add(pack.file);
      try{return await read(true)}finally{this.retrying.delete(pack.file)}
    }
  }

  async imageBytes(path){
    const entry=this.packed?.get(path);
    if(entry){
      const {pack,start,length}=entry;
      if(!pack.task){
        pack.task=this.downloadPack(pack).finally(()=>{pack.task=null});
      }
      const blob=await pack.task;
      return blob.slice(start,start+length,path.endsWith('.png')?'image/png':'image/webp');
    }
    const hash=this.sheets?.[path];
    if(hash)return this.downloadBlob(path+'?content='+hash,18000);
    return null;
  }

  readImage(src,timeout) {
    return new Promise(resolve=>{
      const img=new Image();
      img.decoding='async';
      const finish=value=>{
        clearTimeout(timer);
        img.onload=img.onerror=null;
        if(!value)img.removeAttribute('src');
        resolve(value);
      };
      const timer=setTimeout(()=>finish(null),timeout);
      img.onload=()=>finish(img);
      img.onerror=()=>finish(null);
      img.src=src;
    });
  }

  loadImage(relPath, reportError = true) {
    if (!relPath) return Promise.resolve(null);
    if (this.images.has(relPath)) return Promise.resolve(this.images.get(relPath));
    if (this.imageTasks.has(relPath)) return this.imageTasks.get(relPath);
    const task = (async()=>{
      let img=null;
      const packed=this.packed?.has(relPath)||this.sheets?.[relPath];
      if(packed){
        let url;
        try{
          url=URL.createObjectURL(await this.imageBytes(relPath));
          img=await this.readImage(url,12000);
        }catch{
          // A stale proxy, incomplete pack or unsupported blob URL can use the original.
        }finally{if(url)URL.revokeObjectURL(url)}
      }
      if(!img){
        const src=relPath.startsWith('assets/madara/sheet')?relPath+'?v=range20':relPath;
        if(packed)this.retrying.add(relPath);
        img=await this.readImage(src,this.sheets?.[relPath]?35000:12000);
        if(!img&&!this.isFileProtocol&&!packed){
          this.retrying.add(relPath);
          const retry=new URL(src,document.baseURI);
          retry.searchParams.set('retry',String(Date.now()));
          img=await this.readImage(retry.href,18000);
        }
      }
      const msg='图像加载失败: '+relPath;
      if(img){
        this.images.set(relPath,img);
        this.failed=this.failed.filter(error=>error!==msg);
        this.stats.imagesLoaded++;
      }else{
        this.stats.imagesFailed++;
        if(!this.failed.includes(msg))this.failed.push(msg);
        if(reportError&&this.onError)this.onError(msg);
      }
      return img;
    })().finally(()=>{this.imageTasks.delete(relPath);this.retrying.delete(relPath)});
    this.imageTasks.set(relPath,task);
    return task;
  }

  getImage(relPath) {
    return relPath ? this.images.get(relPath) || null : null;
  }

  async loadJson(jsonPath) {
    if (typeof window !== 'undefined' && window.__EMBEDDED_JSON__ && Object.prototype.hasOwnProperty.call(window.__EMBEDDED_JSON__, jsonPath)) {
      return window.__EMBEDDED_JSON__[jsonPath];
    }
    const res = await fetch(jsonPath);
    if (!res.ok) throw new Error(`配置读取失败: ${jsonPath}`);
    return res.json();
  }

  async atlasPlan(id, jsonPath) {
    const data = await this.loadJson(jsonPath);
    if (!data.image) throw Error('缺少图集主图 ' + id);
    const sheets = new Set(Object.values(data.frames || {}).map(frame => frame.path).filter(Boolean));
    sheets.add(data.image);
    return { id, data, sheets: [...sheets] };
  }

  async loadAtlas({ id, data, sheets }, progress) {
    await this.requireImages(sheets, progress);
    const img = this.images.get(data.image);
    const atlas = { id, image: img, data };
    this.atlases.set(id, atlas);
    return atlas;
  }

  getAtlas(id) {
    return this.atlases.get(id) || null;
  }

  async preloadAudio(relPath) {
    if (!relPath) return false;
    if (this.audioHtml.has(relPath) || this.audioBuffers.has(relPath)) return true;

    // Lightweight audio registration: keep memory footprint minimal on mobile WebViews
    try {
      const el = new Audio();
      el.preload = this.impactSounds?.has(relPath) ? 'auto' : 'none';
      el.src = relPath;
      this.audioHtml.set(relPath, el);
      this.stats.audioLoaded += 1;
      return true;
    } catch (err) {
      this.stats.audioFailed += 1;
      const msg = `音频加载失败: ${relPath} (${err?.message || 'err'})`;
      this.failed.push(msg);
      if (this.onError) this.onError(msg);
      return false;
    }
  }

  playAudio(relPath, channel = 'sfx') {
    if (!relPath || this.settings.muted) return false;
    const chVol = channel === 'voice' ? this.settings.voiceVolume : this.settings.sfxVolume;
    const vol = Math.max(0, Math.min(1, this.settings.masterVolume * chVol));
    if (vol <= 0.001) return false;

    const now = performance.now();
    if (now - (this.lastPlayedAt.get(relPath) || 0) < 42) return false;
    this.lastPlayedAt.set(relPath, now);

    this.unlockAudio();

    if (!this.isFileProtocol && this.audioCtx && this.audioBuffers.has(relPath)) {
      try {
        const src = this.audioCtx.createBufferSource();
        src.buffer = this.audioBuffers.get(relPath);
        const gain = this.audioCtx.createGain();
        gain.gain.value = vol;
        src.connect(gain);
        gain.connect(this.audioCtx.destination);
        src.start(0);
        return true;
      } catch {
        // fallback below
      }
    }

    try {
      let pool = this.audioPools.get(relPath);
      if (!pool) {
        pool = { idx: 0, els: [] };
        this.audioPools.set(relPath, pool);
      }
      let el;
      if (pool.els.length < 2) {
        el = pool.els.length === 0 && this.impactSounds?.has(relPath)
          ? this.audioHtml.get(relPath) || new Audio(relPath)
          : new Audio(relPath);
        pool.els.push(el);
      } else {
        el = pool.els[pool.idx % pool.els.length];
        pool.idx += 1;
        try {
          el.currentTime = 0;
        } catch {
          // ignore if not ready
        }
      }
      el.volume = vol;
      const p = el.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  async requireImages(paths, progress = () => {}) {
    const images = await Promise.all(paths.map(p => this.loadImage(p, false).then(img=>{
      if(img)progress();
      return img;
    })));
    const missing = paths.filter((_, i) => !images[i]);
    if (missing.length) throw Error('战斗资源加载失败，请重试 · ' + missing[0]);
  }

  prepareBattle(rosterData, onProgress, plan = null) {
    const key = JSON.stringify(plan);
    if (this.battleKey === key && this.battleTask) return this.battleTask;
    this.battleKey = key;
    this.battleReport = null;
    const roster = plan ? {
      ...rosterData,
      characters: rosterData.characters.filter(c => plan.ids.includes(c.id)),
      stages: rosterData.stages.filter(s => s.id === plan.stage)
    } : rosterData;
    const task = this.preloadRoster(roster, onProgress).then(report => {
      if (this.battleTask === task) this.battleReport = report;
      return report;
    }).catch(err => {
      if (this.battleTask === task) this.battleTask = null;
      throw err;
    });
    return this.battleTask = task;
  }

  async preloadRoster(rosterData, onProgress = null) {
    if(this.prepareData)await this.prepareData();
    const atlasTasks = [
      ['shared', rosterData.sharedUi.sharedAtlas],
      ...(rosterData.sharedUi.extraAtlas ? [['extra', rosterData.sharedUi.extraAtlas]] : []),
      ...Object.entries(rosterData.sharedUi.unityVfxAtlases || {}),
      ...rosterData.characters.map((c) => [c.id, c.atlasJson]),
    ];

    const imgSet = new Set();
    const audioSet = new Set();

    // Load Unity multi-layer VFX scenes & ParticleSystem definitions first so we can preload all PS textures!
    if (rosterData.sharedUi.unityVfxScenesJson) {
      this.unityVfxScenes = await this.loadJson(rosterData.sharedUi.unityVfxScenesJson);
    }
    if (rosterData.sharedUi.unityParticlesJson) {
      this.unityParticles = await this.loadJson(rosterData.sharedUi.unityParticlesJson);
      for (const list of Object.values(this.unityParticles || {})) {
        for (const em of list || []) {
          if (em.tex) imgSet.add(em.tex);
        }
      }
    }

    // Title assets
    Object.entries(rosterData.titleScene || {}).forEach(([k, v]) => {
      if (!v) return;
      if (v.endsWith('.mp3') || v.endsWith('.ogg')) audioSet.add(v);
      else if(this.isFileProtocol)imgSet.add(v);
    });

    // Stages
    for (const st of rosterData.stages || []) {
      Object.values(st.layers || {}).forEach((p) => p && imgSet.add(p));
      if (st.bgm) audioSet.add(st.bgm);
    }

    // Shared UI & FX Textures
    if (rosterData.sharedUi.ringAlly) imgSet.add(rosterData.sharedUi.ringAlly);
    if (rosterData.sharedUi.ringEnemy) imgSet.add(rosterData.sharedUi.ringEnemy);
    if (rosterData.sharedUi.bannerBattleStart) imgSet.add(rosterData.sharedUi.bannerBattleStart);
    if (rosterData.sharedUi.bannerKo) imgSet.add(rosterData.sharedUi.bannerKo);
    const sounds = rosterData.sharedUi.sfx || {};
    this.impactSounds = new Set(['hitLight','hitHeavy','hitSlash','finisher','cut','spark','water']
      .map(key => sounds[key]).filter(Boolean));
    Object.values(rosterData.sharedUi.sfx || {}).forEach((a) => a && audioSet.add(a));
    for (const clip of Object.values(rosterData.sharedUi.impacts || {})) {
      for (const frame of clip.frames) imgSet.add(frame.path);
    }
    Object.values(rosterData.sharedUi.fxTextures || {}).forEach((p) => p && imgSet.add(p));

    // Characters (+ all authentic HD Finisher Artworks, Easter Eggs & voices)
    for (const ch of rosterData.characters || []) {
      [ch.portrait, ch.cutin, ch.finisherArt, ...Object.values(ch.icons || {})].forEach((p) => p && imgSet.add(p));
      for (const f of [...(ch.finishers || []), ...(ch.easterFinishers || [])]) {
        if (f?.art) imgSet.add(f.art);
        if (f?.voice) audioSet.add(f.voice);
      }
      Object.values(ch.audio || {}).forEach((a) => a && audioSet.add(a));
    }

    // Scrolls & Summons
    for (const item of [...(rosterData.scrolls || []), ...(rosterData.summons || [])]) {
      if (item.icon) imgSet.add(item.icon);
      for(const frame of item.frames||[])imgSet.add(frame);
      if (item.sfx) audioSet.add(item.sfx);
      if (item.hitSfx) audioSet.add(item.hitSfx);
    }

    const plans = await Promise.all(atlasTasks.map(([id, p]) => this.atlasPlan(id, p)));
    // Audio registration creates HTMLAudioElements, it doesn't wait for a download.
    const total = plans.reduce((n, plan) => n + plan.sheets.length, 0) + imgSet.size;
    let done = 0;
    if(onProgress)onProgress(0,total);
    const bump = () => {
      done += 1;
      if (onProgress) onProgress(done, total);
    };

    await Promise.all([
      ...plans.map(plan => this.loadAtlas(plan, bump)),
      this.requireImages([...imgSet], bump),
    ]);
    await Promise.all([...audioSet].map((p) => this.preloadAudio(p)));

    return {
      atlasesLoaded: this.atlases.size,
      imagesLoaded: this.stats.imagesLoaded,
      imagesFailed: this.stats.imagesFailed,
      audioLoaded: this.stats.audioLoaded,
      audioFailed: this.stats.audioFailed,
      failed: [...this.failed],
    };
  }
}


  /* ===== src/input.js ===== */
/* src/input.js */

/**
 * 《HTML火影1.0》Responsive Input Manager
 * Matches original `战斗通用事件_按键检测` (`Input.GetKey` continuous polling!) PLUS:
 * - 220ms action input buffer so early taps right before a cancel window NEVER drop!
 * - Sequential anti-ghosting slide buffer (e.g., U then I, I then U, U then J within 0.34s)
 *   so laptop/membrane keyboards with 2-key rollover NEVER fail combo skills!
 * - Dedicated remappable `combo` shortcut key (`H` for 1P, `Num7` for 2P)
 * - Virtual joystick + mobile wheel slide-to-combo support + blur protection
 */

const ACTION_LABELS = Object.freeze({
  up: '向上移动 (Y-)',
  down: '向下移动 (Y+)',
  left: '向左移动 (X-)',
  right: '向右移动 (X+)',
  attack: '普攻 (按住连A)',
  skill1: '一技能 (死二长按三段)',
  skill2: '二技能',
  combo: '组合技快捷 (防键位冲突)',
  ultimate: '奥义 (4豆)',
  sub: '替身术',
  subAlt: '替身术(备用键)',
  scroll: '秘卷',
  summon: '通灵',
  subSkill: '子技能',
});

const COMBAT_ACTIONS = [
  'attack', 'skill1', 'skill2', 'combo', 'ultimate', 'scroll', 'summon', 'sub', 'subSkill',
];

const BUFFER_WINDOW_MS = 230;
const SLIDE_WINDOW_MS = 340;

function formatKeyCode(code) {
  if (!code) return '-';
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'Num' + code.slice(6);
  const map = {
    Space: 'Space',
    ShiftLeft: 'L-Shift',
    ShiftRight: 'R-Shift',
    ArrowLeft: '←',
    ArrowRight: '→',
    ArrowUp: '↑',
    ArrowDown: '↓',
    Comma: ',',
    Period: '.',
    Slash: '/',
    Semicolon: ';',
    Quote: "'",
    BracketLeft: '[',
    BracketRight: ']',
    Enter: 'Enter',
    Escape: 'Esc',
  };
  return map[code] || code;
}

class InputManager {
  constructor(initialKeybinds) {
    this.keybinds = JSON.parse(JSON.stringify(initialKeybinds));
    this.heldCodes = new Set();
    this.actionPointers = new Map();
    this.virtualHeld = { p1: new Set(), p2: new Set() };
    this.queuedPresses = { p1: new Set(), p2: new Set() };
    this.pressTimestamps = { p1: new Map(), p2: new Map() }; // action -> performance.now()
    this.lastActionHistory = { p1: [], p2: [] }; // [{ action, ts }]
    this.dirBuffer = { p1: { x: 0, ts: 0, justX: 0 }, p2: { x: 0, ts: 0, justX: 0 } };
    this.stickVec = { x: 0, y: 0, active: false };
    this._prevStickDirX = this._prevStickDirY = 0;
    this.remappingTarget = null;
    this.handlers = { pause: null, toggleHitboxes: null, anyGesture: null };

    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onKeyUp = this._handleKeyUp.bind(this);
    this._onBlur = this.clearAll.bind(this);
    this._onVis = () => { if (document.hidden) this.clearAll(); };
  }

  attach() {
    window.addEventListener('keydown', this._onKeyDown, { passive: false });
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    document.addEventListener('visibilitychange', this._onVis);
  }

  setHandler(name, fn) {
    this.handlers[name] = fn;
  }

  setKeybinds(kb) {
    this.keybinds = JSON.parse(JSON.stringify(kb));
    this.clearAll();
  }

  setJoystickVector(x, y, active) {
    const dirY = active ? (y > 0.28 ? 1 : y < -0.28 ? -1 : 0) : 0;
    this.stickVec.x = x;
    this.stickVec.y = y;
    this.stickVec.active = active;
    const dirX = active ? (x > 0.28 ? 1 : x < -0.28 ? -1 : 0) : 0;
    if (dirX !== 0 && dirX !== this._prevStickDirX) {
      this.onLocalPress?.(dirX > 0 ? 'right' : 'left');
      this.dirBuffer.p1.x = dirX;
      this.dirBuffer.p1.ts = performance.now();
      this.dirBuffer.p1.justX = dirX;
    }
    if (dirX !== this._prevStickDirX || dirY !== this._prevStickDirY) this.onLocalChange?.();
    this._prevStickDirY = dirY;
    this._prevStickDirX = dirX;
  }

  _recordPress(player, action) {
    if (player === 'p1') this.onLocalPress?.(action);
    const now = performance.now();
    if (action === 'left' || action === 'right') {
      const dx = action === 'right' ? 1 : -1;
      if (this.dirBuffer[player]) {
        this.dirBuffer[player].x = dx;
        this.dirBuffer[player].ts = now;
        this.dirBuffer[player].justX = dx;
      }
      return;
    }
    this.queuedPresses[player]?.add(action);
    this.pressTimestamps[player]?.set(action, now);
    const hist = this.lastActionHistory[player];
    if (hist) {
      hist.push({ action, ts: now });
      if (hist.length > 6) hist.shift();
    }
  }

  pressVirtual(player, action) {
    if (this.handlers.anyGesture) this.handlers.anyGesture();
    this.virtualHeld[player]?.add(action);
    this._recordPress(player, action);
  }

  releaseVirtual(player, action) {
    if (this.virtualHeld[player]?.delete(action) && player === 'p1') this.onLocalChange?.();
  }

  consumeBuffer(player, action) {
    this.pressTimestamps[player]?.delete(action);
  }

  startRemap(player, action) {
    return new Promise((resolve) => {
      this.remappingTarget = { player, action, resolve };
    });
  }

  cancelRemap() {
    if (this.remappingTarget) {
      const r = this.remappingTarget.resolve;
      this.remappingTarget = null;
      r(null);
    }
  }

  getConflicts() {
    const map = new Map();
    for (const player of ['p1', 'p2']) {
      for (const [action, code] of Object.entries(this.keybinds[player] || {})) {
        if (!code) continue;
        if (!map.has(code)) map.set(code, []);
        map.get(code).push({ player, action });
      }
    }
    const list = [];
    for (const [code, owners] of map.entries()) {
      if (owners.length > 1) list.push({ code, owners });
    }
    return list;
  }

  clearAll() {
    this.onReset?.();
    this.heldCodes.clear();
    this.actionPointers.clear();
    this.virtualHeld.p1.clear();
    this.virtualHeld.p2.clear();
    this.queuedPresses.p1.clear();
    this.queuedPresses.p2.clear();
    this.pressTimestamps.p1.clear();
    this.pressTimestamps.p2.clear();
    this.lastActionHistory.p1.length = 0;
    this.lastActionHistory.p2.length = 0;
    this.dirBuffer.p1 = { x: 0, ts: 0, justX: 0 };
    this.dirBuffer.p2 = { x: 0, ts: 0, justX: 0 };
    this.stickVec = { x: 0, y: 0, active: false };
    this._prevStickDirX = this._prevStickDirY = 0;
  }

  _handleKeyDown(e) {
    if (e.target?.tagName === "INPUT") return;
    if (this.handlers.anyGesture) this.handlers.anyGesture();

    if (this.remappingTarget) {
      e.preventDefault();
      e.stopPropagation();
      const { player, action, resolve } = this.remappingTarget;
      this.remappingTarget = null;
      if (e.code === 'Escape') return resolve(null);
      this.keybinds[player][action] = e.code;
      return resolve(e.code);
    }

    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.code === 'Escape') {
      if (this.handlers.pause) this.handlers.pause();
      return;
    }
    if (e.code === 'F3') {
      e.preventDefault();
      if (this.handlers.toggleHitboxes) this.handlers.toggleHitboxes();
      return;
    }

    const matched = this._findActions(e.code);
    if (matched.length > 0) e.preventDefault();

    const isFresh = !this.heldCodes.has(e.code);
    this.heldCodes.add(e.code);
    if (isFresh) {
      for (const { player, action } of matched) {
        if (this.remoteP2 && player === "p2") continue;
        const normalized = action === 'subAlt' ? 'sub' : action;
        this._recordPress(player, normalized);
      }
    }
  }

  _handleKeyUp(e) {
    if (this.heldCodes.delete(e.code)) this.onLocalChange?.();
  }

  _findActions(code) {
    const out = [];
    for (const player of ['p1', 'p2']) {
      for (const [action, bound] of Object.entries(this.keybinds[player] || {})) {
        if (bound === code) out.push({ player, action });
      }
    }
    return out;
  }

  _held(player, action) {
    if (this.virtualHeld[player]?.has(action)) return true;
    if (this.remoteP2 && player === "p2") return false;
    const code = this.keybinds[player]?.[action];
    if (code && this.heldCodes.has(code)) return true;
    if (action === 'sub') {
      const alt = this.keybinds[player]?.subAlt;
      if (alt && this.heldCodes.has(alt)) return true;
    }
    return false;
  }

  getP1VisualStick() {
    if (this.stickVec.active) return { x: this.stickVec.x, y: this.stickVec.y };
    const x = (this._held('p1', 'right') ? 1 : 0) - (this._held('p1', 'left') ? 1 : 0);
    const y = (this._held('p1', 'down') ? 1 : 0) - (this._held('p1', 'up') ? 1 : 0);
    const len = Math.hypot(x, y);
    return len > 0 ? { x: x / len, y: y / len } : { x: 0, y: 0 };
  }

  pollPlayer(player) {
    if(player==='p2')this.consumeRemote?.();
    const now = performance.now();
    const justPressed = {};
    for (const act of this.queuedPresses[player]) justPressed[act] = true;
    this.queuedPresses[player].clear();

    const held = {};
    const buffered = {};
    const tsMap = this.pressTimestamps[player];
    for (const act of COMBAT_ACTIONS) {
      held[act] = this._held(player, act);
      const t = tsMap.get(act);
      if (t !== undefined) {
        if (now - t <= BUFFER_WINDOW_MS) {
          buffered[act] = true;
        } else {
          tsMap.delete(act);
        }
      }
    }

    // Detect sequential slide-combo (e.g. skill1 -> skill2 or skill2 -> skill1 within 340ms) without needing simultaneous press!
    const hist = this.lastActionHistory[player];
    while (hist.length > 0 && now - hist[0].ts > SLIDE_WINDOW_MS) hist.shift();
    let slidePair = null;
    if (hist.length >= 2) {
      const prev = hist[hist.length - 2];
      const curr = hist[hist.length - 1];
      if (curr.ts - prev.ts <= SLIDE_WINDOW_MS && prev.action !== curr.action) {
        slidePair = `${prev.action}->${curr.action}`;
      }
    }

    let up = this._held(player, 'up');
    let down = this._held(player, 'down');
    let left = this._held(player, 'left');
    let right = this._held(player, 'right');

    if (player === 'p1' && this.stickVec.active) {
      if (this.stickVec.y < -0.28) up = true;
      if (this.stickVec.y > 0.28) down = true;
      if (this.stickVec.x < -0.28) left = true;
      if (this.stickVec.x > 0.28) right = true;
    }

    const db = this.dirBuffer[player];
    const dirJustPressedX = db ? db.justX : 0;
    if (db) db.justX = 0;
    const dirBufferX = db && db.x !== 0 && now - db.ts <= BUFFER_WINDOW_MS ? db.x : 0;

    return {
      up,
      down,
      left,
      right,
      dirBufferX,
      dirJustPressedX,
      consumeDirBuffer: () => {
        if (db) {
          db.x = 0;
          db.ts = 0;
        }
      },
      justPressed,
      held,
      buffered,
      slidePair,
      consume: (act) => this.consumeBuffer(player, act),
    };
  }
}


  /* ===== src/render.js ===== */
/* src/render.js */

/**
 * 《HTML火影1.0》Unity-Scale 2.5D Pixel Renderer
 * - Exact Camera projection: orthoSize = 8.0 -> visible height = 16.0 Unity units (45 px/u on 1280x720)
 * - Exact per-character Unity PPU (White Mask=15.0, Tobirama=16.0, Taka Sasuke=10.5) -> huge ~245px crisp pixel sprites!
 * - Layered authentic stage parallax (`beach`, `rain`, `konoha`, `valley`)
 * - Massive particle-textured Fire Pits, Fire Tornadoes, Wind Vortices, Kamui Dimension, Water Waves, Lightning Balls
 * - Floating Crit/Normal Damage Numbers, Subtitles, Ult Cut-in Banner, Hit Flash, and F3 2.5D Hitbox/Height Debugger
 */


const CHAR_VFX_PREFIX = {
  jf_naruto: 'jf',
  minato:'minato', pain:'pain', madara:'madara', kurama:'kurama', lee:'lee', jiraiya:'jiraiya',
  white_mask: 'char_wm',
  edo_tobirama: 'char_tb',
  taka_sasuke: 'char_ts',
};

// Map Chinese Unity AnimatorState names -> { atlas: 'char'|'extra', anim: key }
const ANIM_STATE_MAP = {
  white_mask: {
    待机: { atlas: 'char', anim: 'idle' },
    移动: { atlas: 'char', anim: 'walk' },
    '待机（虚化）': { atlas: 'char', anim: 'idle_phase' },
    '移动（虚化）': { atlas: 'char', anim: 'walk_phase' },
    出场: { atlas: 'char', anim: 'intro' },
    普攻1段: { atlas: 'char', anim: 'attack1' },
    普攻2段: { atlas: 'char', anim: 'attack2' },
    普攻3段: { atlas: 'char', anim: 'attack3' },
    普攻4段: { atlas: 'char', anim: 'attack4' },
    普攻5段: { atlas: 'char', anim: 'attack5' },
    强化普攻: { atlas: 'char', anim: 'attack_enh' },
    一技能1段: { atlas: 'char', anim: 'skill1' },
    一技能强化: { atlas: 'char', anim: 'skill1_enh' },
    二技能1段: { atlas: 'char', anim: 'skill2' },
    二技能强化: { atlas: 'char', anim: 'skill2_enh' },
    组合技: { atlas: 'char', anim: 'combo_skill' },
    宇智波反弹1段: { atlas: 'char', anim: 'reflect1' },
    宇智波反弹2段: { atlas: 'char', anim: 'reflect2' },
    宇智波反弹3段: { atlas: 'char', anim: 'reflect3' },
    反弹过渡: { atlas: 'char', anim: 'walk_phase' },
    小奥义: { atlas: 'extra', anim: 'wm_mini_ult' },
    奥义: { atlas: 'char', anim: 'ult' },
    替身: { atlas: 'char', anim: 'sub' },
    秘卷通灵: { atlas: 'char', anim: 'cast_item' },
    地面受击1: { atlas: 'char', anim: 'hurt1' },
    地面受击2: { atlas: 'char', anim: 'hurt2' },
    空中受击1: { atlas: 'char', anim: 'air_hurt' },
    空中受击2: { atlas: 'char', anim: 'air_hurt2' },
    抓取受击1: { atlas: 'char', anim: 'grab_hurt' },
    抓取受击2: { atlas: 'char', anim: 'grab_hurt2' },
    下落: { atlas: 'char', anim: 'fall' },
    弹地: { atlas: 'char', anim: 'bounce' },
    躺地: { atlas: 'char', anim: 'knockdown' },
    起身: { atlas: 'char', anim: 'recover' },
    死亡: { atlas: 'char', anim: 'death' },
  },
  edo_tobirama: {
    待机: { atlas: 'char', anim: 'idle' },
    移动: { atlas: 'char', anim: 'walk' },
    出场: { atlas: 'char', anim: 'intro' },
    普攻1段: { atlas: 'char', anim: 'attack1' },
    普攻2段: { atlas: 'char', anim: 'attack2' },
    普攻3段: { atlas: 'char', anim: 'attack3' },
    普攻4段: { atlas: 'char', anim: 'attack4' },
    普攻5段: { atlas: 'char', anim: 'attack5' },
    普攻6段: { atlas: 'char', anim: 'attack6' },
    一技能结印: { atlas: 'extra', anim: 'tb_s1_seal' },
    一技能1段: { atlas: 'char', anim: 'skill1_1' },
    一技能2段: { atlas: 'char', anim: 'skill1_2' },
    一技能3段: { atlas: 'char', anim: 'skill1_3' },
    二技能1段: { atlas: 'char', anim: 'skill2' },
    二技能换位: { atlas: 'char', anim: 'skill2_swap' },
    组合技: { atlas: 'extra', anim: 'tb_combo_body' },
    奥义: { atlas: 'char', anim: 'ult' },
    替身: { atlas: 'char', anim: 'sub' },
    秘卷通灵: { atlas: 'char', anim: 'cast_item' },
    地面受击1: { atlas: 'char', anim: 'hurt1' },
    地面受击2: { atlas: 'char', anim: 'hurt2' },
    空中受击1: { atlas: 'char', anim: 'air_hurt' },
    空中受击2: { atlas: 'char', anim: 'air_hurt2' },
    抓取受击1: { atlas: 'char', anim: 'grab_hurt' },
    抓取受击2: { atlas: 'char', anim: 'grab_hurt2' },
    下落: { atlas: 'char', anim: 'fall' },
    弹地: { atlas: 'char', anim: 'bounce' },
    躺地: { atlas: 'char', anim: 'knockdown' },
    起身: { atlas: 'char', anim: 'recover' },
    死亡: { atlas: 'char', anim: 'death' },
  },
  taka_sasuke: {
    待机: { atlas: 'char', anim: 'idle' },
    移动: { atlas: 'char', anim: 'walk' },
    出场: { atlas: 'char', anim: 'intro' },
    普攻1段: { atlas: 'char', anim: 'attack1' },
    普攻2段: { atlas: 'char', anim: 'attack2' },
    普攻3段: { atlas: 'char', anim: 'attack3' },
    普攻4段: { atlas: 'char', anim: 'attack4' },
    普攻5段: { atlas: 'char', anim: 'attack5' },
    一技能: { atlas: 'char', anim: 'skill1' },
    一技能滑普攻: { atlas: 'char', anim: 'skill1_slide' },
    二技能滑普攻: { atlas: 'extra', anim: 'ts_s2_slide' },
    二技能1段: { atlas: 'char', anim: 'skill2_1' },
    二技能2段: { atlas: 'char', anim: 'skill2_2' },
    二技能3段: { atlas: 'char', anim: 'skill2_3' },
    组合技: { atlas: 'extra', anim: 'ts_combo_body' },
    奥义: { atlas: 'char', anim: 'ult' },
    替身: { atlas: 'char', anim: 'sub' },
    秘卷通灵: { atlas: 'char', anim: 'cast_item' },
    地面受击1: { atlas: 'char', anim: 'hurt1' },
    地面受击2: { atlas: 'char', anim: 'hurt2' },
    空中受击1: { atlas: 'char', anim: 'air_hurt' },
    空中受击2: { atlas: 'char', anim: 'air_hurt2' },
    抓取受击1: { atlas: 'char', anim: 'grab_hurt' },
    抓取受击2: { atlas: 'char', anim: 'grab_hurt2' },
    下落: { atlas: 'char', anim: 'fall' },
    弹地: { atlas: 'char', anim: 'bounce' },
    躺地: { atlas: 'char', anim: 'knockdown' },
    起身: { atlas: 'char', anim: 'recover' },
    死亡: { atlas: 'char', anim: 'death' },
  },
};

class GameRenderer {
  constructor(canvas, assets, settings, rosterData) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.assets = assets;
    this.settings = settings;
    this.rosterData = rosterData;
    this.rainDrops = Array.from({ length: 75 }, (_, i) => ({
      x: (i * 197.3) % 1280,
      y: (i * 83.7) % 720,
      len: 18 + (i % 16),
      spd: 580 + (i % 5) * 90,
    }));
    this.titleTime = 0;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.flashCanvas = document.createElement('canvas');
    this.flashCanvas.width = 512;
    this.flashCanvas.height = 512;
    this.flashCtx = this.flashCanvas.getContext('2d');
    this.particleRunner = new UnityParticleSystemRunner();
    this._activeEmitterKeys = new Set();
    this._w2sBound = (wx, wy, cam) => this.worldToScreen(wx, wy, cam);
  }

  // Unity world (wx, wy, wzHeight) -> Canvas (sx, sy)
  worldToScreen(wx, wy, cam) {
    const W = this.canvas.width;
    const H = this.canvas.height;
    const ppuScreen = H / (cam.orthoSize * 2.0); // at orthoSize=8 & H=720 -> 45 px / Unity unit
    const sx = W * 0.5 + (wx - cam.x) * ppuScreen;
    const sy = H * 0.5 - (wy - (cam.y + cam.shakeY)) * ppuScreen;
    return { sx, sy, ppuScreen };
  }

  renderTitle(dt) {
    this.titleTime += dt;
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);

    const bg = this.assets.getImage(this.rosterData.titleScene?.bg);
    if (bg) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      const scale = Math.max(W / bg.width, H / bg.height);
      const dw = bg.width * scale;
      const dh = bg.height * scale;
      ctx.drawImage(bg, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);
      ctx.restore();
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    if (!this.reducedMotion.matches) {
      const t = this.titleTime;
      ctx.save();
      ctx.strokeStyle = 'rgba(189,205,230,0.19)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (const drop of this.rainDrops) {
        const y = (drop.y + t * drop.spd) % (H + 40) - 40;
        const x = (drop.x + y * 0.32 + W) % W;
        ctx.moveTo(x, y);
        ctx.lineTo(x + drop.len * 0.32, y + drop.len);
      }
      ctx.stroke();
      ctx.fillStyle = '#f35527';
      for (let i = 0; i < 26; i++) {
        const phase = (i * 0.617 + t * (0.1 + i % 4 * 0.03)) % 1;
        const x = (i * 313 + phase * 55 + 9 * Math.sin(t * 2 + i)) % W;
        ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.68;
        ctx.fillRect(x, H - phase * (95 + i % 6 * 27), 1.5 + i % 2, 2 + i % 3);
      }
      ctx.restore();
    }

    const mask = ctx.createLinearGradient(0, 0, W * 0.49, 0);
    mask.addColorStop(0, 'rgba(6, 9, 18, 0.82)');
    mask.addColorStop(0.55, 'rgba(6, 9, 18, 0.52)');
    mask.addColorStop(1, 'rgba(6, 9, 18, 0.0)');
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, W, H);
  }

  renderBattle(world, dt) {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    // Only the strongest recent impact moves the view. Never change the simulation camera.
    let cam = world.camera;
    // Frame the full Susanoo without changing simulation coordinates or input.
    const giant=world.characters.find(c=>c.charId==='madara' && !c.isDead &&
      (c.kitState.susano || c.attackState==='须佐结束' || c.attackState==='奥义'||c.attackState==='组合技'));
    if(giant){
      const t=giant.animTime, fx=giant.kitState.finisher;
      const weight=giant.attackState==='组合技'?clamp(Math.min(t/.6,(6.7-t)/.6),0,1):
        giant.attackState==='须佐结束'?clamp(1-(t-.5)/.75,0,1):
        giant.attackState==='奥义'&&!fx?clamp(Math.min(t/.55,(4.7-t)/1.4),0,1):1;
      const zoom=Math.max(cam.orthoSize,fx?16:18.5);
      cam={...cam,x:fx?fx.x:cam.x,orthoSize:cam.orthoSize+(zoom-cam.orthoSize)*weight,
        y:cam.y+(giant.baseY+zoom*.54-cam.y)*weight};
    }else{
      const rider=world.characters.find(c=>c.charId==='madara' && c.attackState==='二技能1段' && c.kitState.action?.riding);
      if(rider){
        const lift=clamp(Math.min((rider.animTime-.30)/.42,rider.airHeight/9),0,1);
        cam={...cam,orthoSize:cam.orthoSize+(13-cam.orthoSize)*lift,
          y:cam.y+(rider.baseY+7-cam.y)*lift};
      }
    }
    if (!this.reducedMotion.matches) {
      let kick = 0;
      for (const hit of world.pureVfx) {
        if (hit.kind !== 'hit_spark' || !hit.weight || hit.elapsed >= 0.12) continue;
        const u = hit.elapsed / 0.12;
        const x = hit.facing * (hit.weight === 2 ? 0.16 : 0.065) *
          Math.sin(u * Math.PI * 2) * (1 - u) * (1 - u);
        if (Math.abs(x) > Math.abs(kick)) kick = x;
      }
      if (kick) cam = { ...cam, x: cam.x - kick };
    }
    const ppuScreen = H / (cam.orthoSize * 2.0);

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);

    // 1. Stage Parallax Background
    this._drawStage(world, cam, ppuScreen, dt);

    // 2. Kamui Space Dimension Override (when White Mask used 小奥义!)
    if (world.kamuiSpaceActive) {
      this._drawKamuiDimension(W, H, world.battleElapsed);
    }

    // 3. Ground-plane persistent VFX (fire pits, craters, summon seals, water puddles, stabbed blades)
    const GROUND_VFX_KINDS = ['fire_pit', 'fire_pit_big', 'fx_summon_seal', 'tb_water_pool', 'tb_ground_water', 'ts_s1_crater', 'ts_ult_crater', 'ts_ult_remnant', 'ts_blade_stab', 'wm_3a_rock'];
    for (const pv of world.pureVfx) {
      if (GROUND_VFX_KINDS.includes(pv.kind)) {
        this._drawPureVfx(pv, cam, ppuScreen, world.battleElapsed, dt, this.visualRng ??= createRng(13579));
      }
    }

    for(const ch of world.characters){
      if(ch.charId==='minato' && !ch.isDead)this._drawMinato(ch,world,cam,ppuScreen);
    }

    // Short live tether only during a confirmed pull. Never retain a target in the renderer.
    for(const target of world.characters){
      const owner=target.followGrabOwner;
      if(owner?.charId!=='lee'||target.hitState!=='抓取'||target.grabTag!=='忍战李一技能抓取')continue;
      const a=this.worldToScreen(owner.baseX,owner.bodyY+2,cam);
      const b=this.worldToScreen(target.baseX,target.bodyY+1.4,cam);
      const ctx=this.ctx;
      ctx.save();ctx.strokeStyle='#ede2be';ctx.lineWidth=ppuScreen*.085;
      for(const sign of [-1,1]){
        ctx.beginPath();ctx.moveTo(a.sx,a.sy);ctx.quadraticCurveTo((a.sx+b.sx)/2,a.sy+sign*ppuScreen*.48,b.sx,b.sy);ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Depth-sorted actors (Characters + Attack Effects sorted by ground baseY descending: higher Y = further back!)
    this._activeEmitterKeys.clear();
    const drawList = [];
    for (const ch of world.characters) {
      drawList.push({ y: ch.baseY, kind: 'char', obj: ch });
    }
    for (const fx of world.effects) {
      drawList.push({ y: fx.animName?.startsWith('解斑') ? WORLD.MAP_Y_MAX+1 : fx.y - 0.05, kind: 'fx', obj: fx });
    }
    drawList.sort((a, b) => b.y - a.y);

    for (const item of drawList) {
      if (item.kind === 'char') {
        this._drawCharacter(item.obj, cam, ppuScreen, world.battleElapsed, dt, this.visualRng ??= createRng(13579), world.camera.followSlot);
      } else {
        this._drawEffectEntity(item.obj, cam, ppuScreen, world.battleElapsed, dt, this.visualRng ??= createRng(13579));
      }
    }

    // 5. Foreground Pure VFX (wind fields, Kamui portals, hit sparks, smoke, Raijin flashes)
    for (const pv of world.pureVfx) {
      if (!GROUND_VFX_KINDS.includes(pv.kind)) {
        this._drawPureVfx(pv, cam, ppuScreen, world.battleElapsed, dt, this.visualRng ??= createRng(13579));
      }
    }

    // 5b. Real-time Unity ParticleSystem Simulation & Rendering!
    this.particleRunner.pruneStale(this._activeEmitterKeys);
    this.particleRunner.update(dt);
    this.particleRunner.render(ctx, this.assets, cam, this._w2sBound, ppuScreen);

    // 6. Weather rain overlay
    const stage = this.rosterData.stages.find((s) => s.id === world.stageId);
    if (stage?.weather === 'rain' && !world.kamuiSpaceActive) {
      this._drawRain(dt, W, H);
    }

    // 7. Debug 2.5D Hitboxes & Height Ranges (F3)
    if (this.settings.gameplay?.showHitboxes) {
      this._drawDebugBoxes(world, cam, ppuScreen);
    }

    // 8. Floating Damage Numbers (Crit / Normal)
    this._drawDamageTexts(world, cam);

    // 9. Radial Blur / Hit Screen Flash / Ult Cut-in Banner / Subtitles
    this._drawPostOverlays(world, W, H);
  }

  _drawStage(world, cam, ppuScreen, dt) {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const stage = this.rosterData.stages.find((s) => s.id === world.stageId) || this.rosterData.stages[0];

    const sky = this.assets.getImage(stage?.layers?.sky);
    const mid = this.assets.getImage(stage?.layers?.mid);
    const ground = this.assets.getImage(stage?.layers?.ground);

    // Arena ground top (Y = MAP_Y_MAX = +1.0) and bottom (Y = MAP_Y_MIN = -5.0)
    const topFloor = this.worldToScreen(0, WORLD.MAP_Y_MAX + 0.35, cam).sy;
    const botFloor = this.worldToScreen(0, WORLD.MAP_Y_MIN - 1.5, cam).sy;

    const scene = this.assets.getImage(stage.layers.scene);
    if(scene&&stage.rects){
      const line=clamp(topFloor,H*.32,H*.78);
      const layer=(i,top,bottom,shift)=>{
        const [x,y,w,h]=stage.rects[i],width=W*1.24;
        ctx.drawImage(scene,x,scene.height-y-h,w,h,clamp((W-width)/2-cam.x*ppuScreen*shift,W-width,0),top,width,bottom-top);
      };
      ctx.fillStyle=stage.id==='snow'?'#b3c9da':'#454961';ctx.fillRect(0,0,W,H);
      if(stage.id==='snow'){layer(1,0,line*.92,.18);layer(0,line*.24,H,.52)}
      else {layer(3,0,line,.08);layer(2,line*.4,line*.67,.16);layer(1,line*.34,line+H*.08,.32);layer(0,line-H*.045,H,.55)}
      return;
    }
    if (scene) {
      const width = Math.max(W * 1.2, H * scene.width / scene.height);
      const left = clamp((W - width) / 2 - cam.x * ppuScreen * .55, W - width, 0);
      const horizon = Math.round(scene.height * stage.floor);
      const line = Math.round(clamp(topFloor, H * .32, H * .78));
      ctx.drawImage(scene, 0, 0, scene.width, horizon, left, 0, width, line);
      ctx.drawImage(scene, 0, horizon, scene.width, scene.height - horizon, left, line, width, H - line);
      return;
    }

    // 1. Sky backdrop fills full upper sky down behind horizon (never leaves black gaps!)
    const skyScroll = -cam.x * ppuScreen * 0.22;
    if (sky) {
      const skyH = Math.max(topFloor + 80, H * 0.58);
      const skyW = Math.max(W, (sky.width / sky.height) * skyH);
      const startX = W * 0.5 - skyW * 0.5 + skyScroll;
      for (let x = startX - skyW; x <= W + skyW; x += skyW - 2) {
        ctx.drawImage(sky, Math.floor(x), 0, Math.ceil(skyW + 2), Math.ceil(skyH));
      }
    } else {
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Midground horizon layer (seamless horizontal tiling right on horizon line)
    if (mid) {
      const midScroll = -cam.x * ppuScreen * 0.52;
      const isBeach = world.stageId === 'beach';
      const midH = isBeach ? Math.round(H * 0.16) : Math.round(H * 0.42);
      const midW = Math.max(320, (mid.width / mid.height) * midH);
      const midY = isBeach ? topFloor - midH * 0.92 : topFloor - midH * 0.78;
      const stepW = isBeach ? midW - 2 : Math.max(120, midW * 0.86);
      const startX = W * 0.5 - midW * 0.5 + midScroll;
      for (let x = startX - stepW * 3; x <= W + stepW * 3; x += stepW) {
        ctx.drawImage(mid, Math.floor(x), Math.round(midY), Math.ceil(midW + 2), Math.ceil(midH));
      }
    }

    // 3. Ground fighting plane (标准 world scroll covering [-15, 15] + margins)
    const leftEdge = this.worldToScreen(WORLD.MAP_X_MIN - 12, 0, cam).sx;
    const rightEdge = this.worldToScreen(WORLD.MAP_X_MAX + 12, 0, cam).sx;
    const floorW = rightEdge - leftEdge;
    const floorH = Math.max(H - topFloor + 24, botFloor - topFloor);
    if (ground) {
      ctx.drawImage(ground, Math.floor(leftEdge), Math.round(topFloor - 6), Math.ceil(floorW), Math.ceil(floorH + 12));
    } else {
      ctx.fillStyle = '#d9b98b';
      ctx.fillRect(0, topFloor, W, H - topFloor);
    }

    // Subtle arena X boundary pillars so player clearly feels wall corners (-15 / +15)
    const wallL = this.worldToScreen(WORLD.MAP_X_MIN, 0, cam).sx;
    const wallR = this.worldToScreen(WORLD.MAP_X_MAX, 0, cam).sx;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(wallL, topFloor);
    ctx.lineTo(wallL, H);
    ctx.moveTo(wallR, topFloor);
    ctx.lineTo(wallR, H);
    ctx.stroke();
    ctx.restore();
  }

  _drawKamuiDimension(W, H, t) {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = 'rgba(14, 10, 28, 0.76)';
    ctx.fillRect(0, 0, W, H);
    // Iconic Kamui geometric floating blocks
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.35)';
    ctx.fillStyle = 'rgba(30, 22, 58, 0.65)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      const bx = ((i * 137 + t * 18) % (W + 160)) - 80;
      const by = 110 + (i % 5) * 115 + Math.sin(t * 1.2 + i) * 12;
      const bw = 46 + (i % 4) * 28;
      const bh = 64 + (i % 3) * 34;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);
    }
    ctx.restore();
  }

  _getFrameFromAtlas(atlasId, animKey, animTime, loop = false) {
    const atlas = this.assets.getAtlas(atlasId);
    if (!atlas || !atlas.image) return null;
    const anim = atlas.data.animations?.[animKey] || atlas.data.vfx?.[animKey];
    if (!anim) return null;

    // Support both v2 format (`frames: [frameId]`, `fps`) and extra_vfx format (`frames: [{t, f}]`, `duration`)
    const frames = anim.frames || [];
    if (frames.length === 0) return null;

    let frameId = null;
    if (typeof frames[0] === 'string') {
      const fps = anim.fps || 14;
      let idx = Math.floor(animTime * fps);
      idx = loop ? idx % frames.length : Math.min(frames.length - 1, Math.max(0, idx));
      frameId = frames[idx];
    } else {
      const dur = anim.duration || 0.6;
      const t = loop && dur > 0 ? animTime % dur : Math.min(dur, Math.max(0, animTime));
      frameId = frames[0].id || frames[0].f;
      for (let i = 0; i < frames.length; i++) {
        if (frames[i].t <= t + 1e-4) frameId = frames[i].id || frames[i].f;
        else break;
      }
    }

    const fRect = atlas.data.frames?.[frameId];
    if (!fRect) return null;
    const ppu = fRect.ppu || anim.ppu || atlas.data.defaultPpu || 15.0;
    const image = fRect.path ? this.assets.getImage(fRect.path) : atlas.image;
    return image ? { image, rect: fRect, ppu, anim } : null;
  }

  _drawMinato(ch,world,cam,ppu){
    const ctx=this.ctx,s=ch.kitState,t=ch.animTime;
    if(s.mark && s.markTime>0){
      const p=this.worldToScreen(s.mark.x,s.mark.y,cam);
      ctx.save();ctx.translate(p.sx,p.sy);ctx.scale(ppu,ppu);
      ctx.globalAlpha=clamp(s.markTime*3,0,1);
      ctx.strokeStyle=ch.slot==='p1'?'#ffda63':'#ff8d68';
      ctx.lineWidth=.07;ctx.fillStyle='#2c160b70';
      ctx.beginPath();ctx.ellipse(0,0,1.04,.28,0,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.ellipse(0,0,1.26,.4,0,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,s.markTime/10));ctx.stroke();
      // B111 reserves the destination before the flying kunai arrives at B113.
      if(world.effects.some(f=>f.plantedMark===s.mark && f.firedEventIdx<3)){
        ctx.restore();return;
      }
      ctx.rotate(.23);ctx.strokeStyle='#221b27';ctx.fillStyle='#fff4ba';
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-.26,-.74);ctx.lineTo(-.4,-.96);ctx.lineTo(-.09,-.85);
      ctx.lineTo(-.09,-1.46);ctx.lineTo(.09,-1.46);ctx.lineTo(.09,-.85);ctx.lineTo(.4,-.96);ctx.lineTo(.26,-.74);
      ctx.closePath();ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.arc(0,-1.59,.15,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore();
    }
    if(ch.hitState!=='无')return;
    const flash=ch.attackState==='普攻4段'?t-.033:s.action?.swapAt!=null?t-s.action.swapAt:1;
    if(flash>=0 && flash<.18){
      const p=this.worldToScreen(ch.baseX,ch.baseY+2,cam);
      ctx.save();ctx.translate(p.sx,p.sy);ctx.scale(ppu,ppu);
      ctx.globalAlpha=(1-flash/.18)*(this.reducedMotion.matches ? .32 : .85);
      ctx.fillStyle='#fff5a6';
      for(let i=0;i<4;i++){
        ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(-.42,0);ctx.lineTo(0,3.6);ctx.lineTo(.42,0);ctx.fill();
      }
      ctx.restore();
    }
    if(ch.attackState!=='普攻6段'||t<.13332||t>.56)return;
    // The 6A slash follows the physical box. The dim leading streak is windup only.
    const h=world.hitboxes.find(b=>b.owner===ch&&b.label==='普攻6段'&&b.alive);
    const spec=ch.timelines['普攻6段'].strikes[0].box;
    const p=this.worldToScreen(h?h.x:ch.baseX+ch.facing*spec.x,ch.baseY+2.1,cam);
    const width=h?h.w:spec.w, u=clamp((t-.13333)/.16667,0,1);
    ctx.save();ctx.translate(p.sx,p.sy);ctx.scale(ppu*ch.facing,ppu);
    ctx.globalAlpha=h ? .94 : t<.3 ? .28*u : .33*clamp((.56-t)/.14,0,1);
    const left=-width*.5,right=left+width*u;
    const glow=ctx.createLinearGradient(0,-1,0,1);
    glow.addColorStop(0,'#fa7c1400');glow.addColorStop(.36,'#ffc22eaa');
    glow.addColorStop(.5,'#ffffe9');glow.addColorStop(.64,'#ffcf44aa');glow.addColorStop(1,'#f88b1000');
    ctx.fillStyle=glow;ctx.beginPath();ctx.moveTo(left,0);ctx.quadraticCurveTo(0,-2.25,right,0);
    ctx.quadraticCurveTo(0,2.25,left,0);ctx.fill();
    ctx.fillStyle='#fff6be';
    for(const sign of [-1,1]){
      const x=sign>0?left+1:left+4, end=sign>0?right-3:right;
      ctx.beginPath();ctx.moveTo(x,sign*.09);
      ctx.quadraticCurveTo(-1,sign*1.45,end,0);
      ctx.quadraticCurveTo(0,sign*1.23,x,sign*.09);ctx.fill();
    }
    if(h){
      ctx.fillStyle='#ffcc45';
      for(let j=0;j<9;j++){
        const x=left+1+((j*7.3+t*22)%20), y=(j%2?1:-1)*(.42+j%4*.17);
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+1.65,y-.06);ctx.lineTo(x+1.2,y+.05);ctx.fill();
      }
    }
    ctx.restore();
  }

  _drawCharacter(ch, cam, ppuScreen, time, dt = 0, rng = null, followSlot = null) {
    const ctx = this.ctx;
    const baseScreen = this.worldToScreen(ch.baseX, ch.baseY, cam);
    const partner=ch.kitState?.partner;
    if(partner && !ch.isDead){
      drawUnityScene(ctx,this.assets,this.assets.unityVfxScenes['jiraiya:'+partner.name],
        partner.time,partner.x,partner.y,partner.dir,cam,this._w2sBound,ppuScreen);
    }
    const bodyScreen = this.worldToScreen(ch.baseX, ch.bodyY, cam);

    // Resolve authentic Unity built-in child VFX scene for this character animation (exact PPU, offset, scale!)
    const vfxPref = CHAR_VFX_PREFIX[ch.charId];
    if(ch.charId==='madara' && ch.kitState.finisher)return;
    if(ch.charId==='kurama' && ch.attackState===ch.currentAnim && ch.hitState==='无'){
      const t=ch.animTime,dir=ch.facing;
      const scene=(name,clock,x,y,scale)=>drawUnityScene(ctx,this.assets,
        this.assets.unityVfxScenes['kurama:'+name],clock,x,y,dir,cam,this._w2sBound,ppuScreen,
        {scaleX:scale,scaleY:scale});
      if(ch.currentAnim==='奥义长按'){
        scene('奥义长按',t*4.43333/4,ch.baseX-dir*1.5,ch.baseY,.9);
        return;
      }
      if(ch.currentAnim==='奥义' && t>.615 && t<5.08){
        if(t<2.77)scene('奥义前段',(t-.615)*3.95/2.155,cam.x+dir*(14-ctx.canvas.width/(2*ppuScreen)),cam.y+4.1,.76);
        else scene('奥义中段',(t-2.77)*4.75/2.31,(ch.kitState.action?.impact??ch.baseX)-dir*2,ch.baseY+5,.64);
        return;
      }
    }
    const childPose=ch.charId==='madara' && ch.kitState.susano && ch.currentAnim==='待机'?'待机（须佐）':ch.currentAnim;
    const childKey = vfxPref ? vfxPref+':'+childPose : null;
    const childScene = childKey ? this.assets.unityVfxScenes?.[childKey] : null;
    const childPs = childKey ? this.assets.unityParticles?.[childKey] : null;
    if (childPs && dt > 0) {
      const emKey = `ch_${ch.slot}_${childKey}`;
      this._activeEmitterKeys.add(emKey);
      this.particleRunner.emitForClip(emKey, childPs, ch.animTime, dt, ch.baseX, ch.bodyY, ch.facing, rng);
    }

    // 1. Ground ring / shadow (底座贴图)
    if (ch.baseAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = ch.baseAlpha * (ch.airHeight > 0.2 ? Math.max(0.35, 1 - ch.airHeight * 0.08) : 0.92);
      const ally = followSlot ? ch.slot === followSlot : ch.team === '己方';
      const ringImg = this.assets.getImage(
        ally ? this.rosterData.sharedUi.ringAlly : this.rosterData.sharedUi.ringEnemy,
      );
      const rw = 2.6 * ppuScreen;
      const rh = 1.05 * ppuScreen;
      if (ringImg) {
        ctx.drawImage(ringImg, baseScreen.sx - rw * 0.5, baseScreen.sy - rh * 0.5, rw, rh);
      } else {
        ctx.fillStyle = ally ? 'rgba(56,189,248,0.45)' : 'rgba(248,113,113,0.45)';
        ctx.beginPath();
        ctx.ellipse(baseScreen.sx, baseScreen.sy, rw * 0.5, rh * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (ch.isVanished && ch.spriteAlpha < 0.08) return;

    // 1b. Behind-character Unity child VFX layers (sortingOrder < 0, e.g. 底特效 / 底烟雾 / 背景)
    if (childScene) {
      drawUnityScene(ctx, this.assets, childScene, ch.animTime, ch.baseX, ch.bodyY, ch.facing, cam, this._w2sBound, ppuScreen, {
        orderFilter: 'behind',
        alpha: ch.spriteAlpha,
      });
    }

    // 2. Resolve sprite frame from exact character state map
    const stateMap = ANIM_STATE_MAP[ch.charId] || {};
    const entry = stateMap[ch.currentAnim] || { atlas: 'char', anim: !ANIM_STATE_MAP[ch.charId] ? ch.currentAnim : 'idle' };
    const atlasId = entry.atlas === 'extra' ? 'extra' : ch.charId;
    const isLoop = ['待机', '移动', '待机（虚化）', '移动（虚化）', '躺地', '下落'].includes(ch.currentAnim) ||
      (entry.anim === 'bounce' && this.assets.getAtlas(atlasId)?.data.animations.bounce?.loop);
    const form = ch.charId === 'madara' && ch.kitState.susano ? '（须佐）' :
      ch.charId === 'jiraiya' && ch.kitState.normal ? '（普自）' : '';
    const pose = form && ch.timelines[ch.currentAnim + form] && ch.attackState === '无'
      ? ch.currentAnim + form : entry.anim;
    // The source switches to 0空白帧 during flight. Keep the rider visible
    // over the separately rendered dragon until the descent frame.
    const riding=ch.charId==='madara' && pose==='二技能1段' && ch.kitState.action?.riding;
    let resolved = this._getFrameFromAtlas(atlasId, pose,
      riding && ch.animTime>=.7 && ch.animTime<1.466667 ? .4 : ch.animTime, isLoop);
    if (!resolved) {
      resolved = this._getFrameFromAtlas(ch.charId, !ANIM_STATE_MAP[ch.charId] ? '待机' : 'idle', time, true);
    }
    if (!resolved) return;

    const { image, rect, ppu } = resolved;
    // EXACT Unity world-unit scale: 1 sprite pixel = (1 / ppu) Unity units -> (ppuScreen / ppu) canvas px!
    const pxScale = ppuScreen / (rect.path ? ppu : ch.config?.ppu || ppu);
    const dw = rect.w * pxScale;
    const dh = rect.h * pxScale;
    const ax = (rect.px ?? rect.ax ?? rect.w * 0.5) * pxScale;
    const ay = (rect.py ?? rect.ay ?? rect.h) * pxScale;

    ctx.save();
    ctx.translate(Math.round(bodyScreen.sx), Math.round(bodyScreen.sy));
    if (ch.facing < 0) ctx.scale(-1, 1);

    // Alpha: phasing / wakeup / substitution / vanished
    let alpha = ch.spriteAlpha;
    if (ch.specialForm === '虚化') alpha = Math.min(alpha, 0.52);
    if (ch.isVanished) alpha = Math.min(alpha, 0.14);
    ctx.globalAlpha = alpha;

    // Super Armor / Shield golden-red aura glow
    if (ch.isShield) {
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 22;
    } else if (ch.isSuperArmor || ch.armorLevel >= 2) {
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 18;
    } else if (ch.kitState?.redEyeGlow) {
      ctx.shadowColor = '#dc2626';
      ctx.shadowBlur = 16;
    }

    // Draw main sprite (with silhouette-masked Hit Flash on offscreen scratch canvas so no bounding-box artifacts!)
    if (ch.hitFlashTimer > 0 && ch.hitFlashColor && this.flashCtx) {
      const fc = this.flashCanvas;
      const fctx = this.flashCtx;
      const cw = Math.ceil(dw) + 4;
      const chh = Math.ceil(dh) + 4;
      if (fc.width < cw) fc.width = cw;
      if (fc.height < chh) fc.height = chh;
      fctx.clearRect(0, 0, cw, chh);
      fctx.imageSmoothingEnabled = false;
      fctx.globalCompositeOperation = 'source-over';
      fctx.globalAlpha = 1;
      fctx.drawImage(image, rect.x, rect.y, rect.w, rect.h, 2, 2, dw, dh);
      fctx.globalCompositeOperation = 'source-atop';
      fctx.fillStyle = ch.hitFlashColor;
      fctx.globalAlpha = ch.hitFlashAmount * (ch.hitFlashTimer / 0.3);
      fctx.fillRect(0, 0, cw, chh);
      fctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(fc, 0, 0, cw, chh, -ax - 2, -ay - 2, cw, chh);
    } else {
      ctx.drawImage(image, rect.x, rect.y, rect.w, rect.h, -ax, -ay, dw, dh);
    }

    ctx.restore();

    // 2b. Front-of-character Unity child VFX layers (sortingOrder >= 0, EXACT Unity PPU/pos/scale — fixes oversized Tobirama slash!)
    if (childScene) {
      drawUnityScene(ctx, this.assets, childScene, ch.animTime, ch.baseX, ch.bodyY, ch.facing, cam, this._w2sBound, ppuScreen, {
        orderFilter: 'front',
        coverBackdrop: childKey==='madara:组合技',
        alpha: ch.spriteAlpha,
      });
    }

    // Sharingan Red-Eye indicator above White Mask when skill enhancement active
    if (ch.kitState?.redEyeGlow) {
      ctx.save();
      const ex = bodyScreen.sx;
      const ey = bodyScreen.sy - 4.7 * ppuScreen;
      const pulse = 1 + Math.sin(time * 12) * 0.14;
      ctx.fillStyle = '#dc2626';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(ex, ey, 9 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.arc(ex, ey, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Super Armor / Shield ring badge on character
    if (ch.isSuperArmor || ch.isShield) {
      ctx.save();
      ctx.strokeStyle = ch.isShield ? 'rgba(239,68,68,0.85)' : 'rgba(250,204,21,0.82)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(bodyScreen.sx, bodyScreen.sy - 2.3 * ppuScreen, 1.45 * ppuScreen, 2.4 * ppuScreen, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawEffectEntity(fx, cam, ppuScreen, time, dt = 0, rng = null) {
    const ctx = this.ctx;
    const pos = this.worldToScreen(fx.x, fx.y + fx.zOffset, cam);

    if(fx.state?.frames){
      const frames=fx.state.frames,img=this.assets.getImage(frames[Math.min(frames.length-1,Math.floor(fx.animTime/fx.duration*frames.length))]);
      if(img){
        const width=ppuScreen*({'豪火矢':2,'鲨鱼':4,'风杀阵':4}[fx.animName]||3);
        const height=width*img.height/img.width;
        ctx.save();ctx.translate(pos.sx,pos.sy);ctx.scale(fx.facing,1);
        ctx.drawImage(img,-width/2,-height,width,height);
        ctx.restore();
      }
      return;
    }
    if (fx.proceduralType === 'minato_kunai') {
      // Use the effect's plane and captured facing, even if its owner has turned.
      const t=fx.animTime, [first,near,far,end]=fx.timeline.events;
      const pin=first.mark, until=pin?end.t:near.t;
      const travel=pin?clamp((t-first.t)/(far.t-first.t),0,1):0;
      if(pin && fx.firedEventIdx>=3)return;
      const x=pin?pin[0]*travel:0, y=pin?pin[1]*travel:0;
      const point=this.worldToScreen(fx.x+fx.facing*x,fx.y+y,cam);
      ctx.save();
      ctx.translate(point.sx,point.sy-ppuScreen*(pin?2.6-2.4*travel:2.3));
      ctx.scale(fx.facing*ppuScreen,ppuScreen);
      ctx.globalAlpha=clamp((until-t)*20,0,1);
      if(pin)ctx.rotate(.23+1.1*travel**6);
      const tail=ctx.createLinearGradient(-4,0,.45,0);
      tail.addColorStop(0,'#ffb21600');tail.addColorStop(.8,'#ffc52dde');tail.addColorStop(1,'#fffbd5');
      ctx.fillStyle=tail;
      ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(.45,-.24);ctx.lineTo(.45,.24);ctx.fill();
      ctx.strokeStyle='#251f2d';ctx.lineWidth=.085;ctx.fillStyle='#fff8cc';
      ctx.beginPath();ctx.moveTo(.9,0);ctx.lineTo(-.08,-.18);ctx.lineTo(-.35,-.46);
      ctx.lineTo(-.32,-.06);ctx.lineTo(-1.08,-.06);ctx.lineTo(-1.08,.06);
      ctx.lineTo(-.32,.06);ctx.lineTo(-.35,.46);ctx.lineTo(-.08,.18);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.restore();
      return;
    }
    if (fx.state?.controllerOnly) return;
    if (fx.spriteAnimKey === 'slug' && fx.animTime < 0.2) return; // SpriteRenderer enable key
    const sprite = fx.state?.itemSprite;
    if (sprite === 'stakes') {
      const image = this.assets.getImage(this.rosterData.sharedUi.fxTextures.stake);
      if (!image) return;
      const t = fx.animTime;
      const retract = clamp((1.46 - t) / 0.25, 0, 1);
      if (!retract) return;
      ctx.save();
      ctx.translate(pos.sx, pos.sy);
      ctx.scale(ppuScreen * fx.facing, ppuScreen);
      ctx.globalAlpha = retract;
      for (let i = -2; i <= 2; i++) {
        const rise = clamp((t - 0.26 - Math.abs(i) * 0.065) / 0.13, 0, 1);
        if (!rise) continue;
        ctx.save();
        ctx.translate(i * 0.86, 0);
        ctx.rotate(Math.PI + i * 0.13);
        ctx.drawImage(image, -0.14, 0, 0.28, (3.4 - Math.abs(i) * 0.48) * rise * retract);
        ctx.restore();
      }
      ctx.restore();
      return;
    }
    if (sprite === 'chakra') {
      const frame = 1 + Math.min(7, Math.floor(fx.animTime * 8 / fx.duration));
      const image = this.assets.getImage(this.rosterData.sharedUi.fxTextures['chakra' + frame]);
      if (!image) return;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const size = ppuScreen * 5;
      ctx.drawImage(image, pos.sx - size / 2, pos.sy - size * 0.88, size, size);
      ctx.restore();
      return;
    }
    if (sprite) {
      const bolt = sprite === 'bolt', water = sprite === 'waterspout';
      const t = fx.animTime;
      if (bolt && t < 0.13) return;
      const frame = bolt ? Math.min(7, Math.floor((t - 0.13) * 11)) :
        Math.floor(t * 14) % (water ? 6 : 4);
      const image = this.assets.getImage(this.rosterData.sharedUi.fxTextures[sprite + (frame + 1)]);
      if (!image) return;
      const h = ppuScreen * (bolt ? 8 : water ? 6 : 1.4);
      const w = h * image.width / image.height;
      ctx.save();
      ctx.translate(pos.sx, pos.sy);
      ctx.scale(fx.facing, 1);
      ctx.globalAlpha = clamp((fx.duration - t) * 5, 0, 1);
      if (bolt || water) ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(image, -w / 2, -h * 0.94, w, h);
      ctx.restore();
      return;
    }

    // 0. PRIORITY: Genuine Exported Unity Multi-Layer Prefab + ParticleSystem!
    if (fx.unitySceneKey) {
      const uScene = this.assets.unityVfxScenes?.[fx.unitySceneKey];
      const uPs = this.assets.unityParticles?.[fx.unitySceneKey];
      const isWmVortex = ['wm_fire_wave', 'wm_fire_wave_enh', 'wm_combo_wind', 'wm_combo_fire'].includes(fx.proceduralType);
      if (uPs && dt > 0 && !isWmVortex) {
        const emKey = `fx_${fx.id}_${fx.unitySceneKey}`;
        this._activeEmitterKeys.add(emKey);
        this.particleRunner.emitForClip(emKey, uPs, fx.animTime, dt, fx.x, fx.y + fx.zOffset, fx.facing, rng);
      }
      if (uScene) {
        drawUnityScene(ctx, this.assets, uScene, fx.animTime, fx.x, fx.y + fx.zOffset, fx.facing, cam, this._w2sBound, ppuScreen, {
          scaleX: fx.scaleX,
          scaleY: fx.scaleY,
          coverBackdrop: fx.unitySceneKey==='madara:奥义特效',
        });
        if (!isWmVortex) return;
      }
    }

    // 1. Sprite-based Attack Effects (fallback for clips without multi-layer Unity export, e.g. lightning ball / S1 beam)
    if (fx.atlasId !== 'procedural' && fx.spriteAnimKey) {
      const resolved = this._getFrameFromAtlas(fx.atlasId, fx.spriteAnimKey, fx.animTime, false);
      if (resolved) {
        const { image, rect, ppu } = resolved;
        const pxScale = ppuScreen / ppu;
        const dw = rect.w * pxScale * fx.scaleX;
        const dh = rect.h * pxScale * fx.scaleY;
        const ax = (rect.px ?? rect.ax ?? rect.w * 0.5) * pxScale * fx.scaleX;
        const ay = (rect.py ?? rect.ay ?? rect.h) * pxScale * fx.scaleY;
        ctx.save();
        ctx.translate(Math.round(pos.sx), Math.round(pos.sy));
        if (fx.facing < 0) ctx.scale(-1, 1);
        ctx.drawImage(image, rect.x, rect.y, rect.w, rect.h, -ax, -ay, dw, dh);
        ctx.restore();
        return;
      }
    }

    // 2. Massive Texture-Layered Procedural VFX (matching live_game_cap.webp!)
    const pType = fx.proceduralType;
    if (!pType) return;

    const progress = Math.min(1, fx.animTime / Math.max(0.05, fx.duration));
    const fade = progress > 0.8 ? (1 - progress) / 0.2 : 1.0;

    ctx.save();
    ctx.translate(pos.sx, pos.sy);
    ctx.globalAlpha = fade;

    if (pType === 'wm_fire_wave' || pType === 'wm_fire_wave_enh') {
      const big = pType === 'wm_fire_wave_enh';
      const wPx = (big ? 11.5 : 8.2) * ppuScreen;
      const hPx = (big ? 8.8 : 6.2) * ppuScreen;
      this._drawLayeredFireTornado(ctx, wPx, hPx, time, big);
    } else if (pType === 'wm_combo_wind') {
      const wPx = 13.5 * ppuScreen;
      const hPx = 9.0 * ppuScreen;
      this._drawLayeredWindVortex(ctx, wPx, hPx, time);
    } else if (pType === 'wm_combo_fire') {
      const wPx = 15.0 * ppuScreen;
      const hPx = 11.5 * ppuScreen;
      this._drawLayeredFireTornado(ctx, wPx, hPx, time, true);
    } else if (pType === 'wm_shuriken') {
      ctx.save();
      ctx.translate(fx.facing * 4.5 * ppuScreen, -2.5 * ppuScreen);
      ctx.rotate(time * 22 * fx.facing);
      ctx.strokeStyle = '#e2e8f0';
      ctx.fillStyle = '#334155';
      ctx.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(68, -22);
        ctx.lineTo(42, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    } else if (pType === 'wm_paper_bomb') {
      const r = (1.5 + progress * 3.8) * ppuScreen;
      const g = ctx.createRadialGradient(0, -1.8 * ppuScreen, 8, 0, -1.8 * ppuScreen, r);
      g.addColorStop(0, '#fef08a');
      g.addColorStop(0.45, '#f97316');
      g.addColorStop(1, 'rgba(220,38,38,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -1.8 * ppuScreen, r, 0, Math.PI * 2);
      ctx.fill();
    } else if (pType === 'wm_black_rods') {
      ctx.strokeStyle = '#09090b';
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 16;
      ctx.lineWidth = 9;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 42 - 35, -7.5 * ppuScreen);
        ctx.lineTo(i * 28 + 12, 8);
        ctx.stroke();
      }
    } else if (pType === 'wm_ult_gedo') {
      // Colossal crimson shockwave & Gedo pillar blast
      const rad = (5.5 + Math.sin(time * 18) * 1.4 + progress * 5.0) * ppuScreen;
      const g = ctx.createRadialGradient(0, -4.0 * ppuScreen, 20, 0, -4.0 * ppuScreen, rad);
      g.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
      g.addColorStop(0.35, 'rgba(239, 68, 68, 0.85)');
      g.addColorStop(0.75, 'rgba(127, 29, 29, 0.45)');
      g.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -4.0 * ppuScreen, rad, 0, Math.PI * 2);
      ctx.fill();
      this._drawLayeredFireTornado(ctx, 18 * ppuScreen, 12 * ppuScreen, time, true);
    } else if (pType === 'tb_ult_bombs') {
      // Tandem Paper Bombs + Tidal Wave (tobirama_ult_wave.webp + tobirama_water_orb.webp!)
      const waveImg = this.assets.getImage('assets/fx_textures/tobirama_ult_wave.webp');
      const orbImg = this.assets.getImage('assets/fx_textures/tobirama_water_orb.webp');
      const shiftX = fx.facing * 12.0 * ppuScreen;
      if (waveImg) {
        ctx.drawImage(waveImg, shiftX - 420, -240, 840, 260);
      }
      if (orbImg) {
        const s = 1.0 + Math.sin(time * 16) * 0.14;
        ctx.drawImage(orbImg, shiftX - 200 * s, -320 * s, 400 * s, 260 * s);
      }
      // Red explosive bursts
      const r = (4.5 + Math.sin(time * 24) * 1.5) * ppuScreen;
      const g = ctx.createRadialGradient(shiftX, -3.5 * ppuScreen, 16, shiftX, -3.5 * ppuScreen, r);
      g.addColorStop(0, 'rgba(255,255,220,0.92)');
      g.addColorStop(0.4, 'rgba(249,115,22,0.75)');
      g.addColorStop(1, 'rgba(220,38,38,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(shiftX, -3.5 * ppuScreen, r, 0, Math.PI * 2);
      ctx.fill();
    } else if (pType === 'ts_5a_fireball') {
      const shiftX = fx.facing * 4.0 * ppuScreen;
      const r = 4.2 * ppuScreen;
      const g = ctx.createRadialGradient(shiftX, -2.5 * ppuScreen, 10, shiftX, -2.5 * ppuScreen, r);
      g.addColorStop(0, '#fef08a');
      g.addColorStop(0.45, '#f97316');
      g.addColorStop(1, 'rgba(220,38,38,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(shiftX, -2.5 * ppuScreen, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawLayeredFireTornado(ctx, wPx, hPx, time, big) {
    // Authentic Unity White Mask Fire Tornado using clean alpha flame/spiral textures (ZERO box/strip artifacts!)
    const flame1 = this.assets.getImage('assets/fx_textures/fire_flame1.webp');
    const flame2 = this.assets.getImage('assets/fx_textures/fire_flame2.webp') || flame1;
    const coreTex = this.assets.getImage('assets/fx_textures/wm_fire_core.webp') || flame1;
    const spiralTex = this.assets.getImage('assets/fx_textures/wm_fire_spiral.webp');
    const ringTex = this.assets.getImage('assets/fx_textures/wm_fire_ring.webp');
    const swirlTex = this.assets.getImage('assets/fx_textures/fire_swirl.webp');

    ctx.save();
    // 1. Ground heat ring (`sce_1802_0`)
    if (ringTex) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.72;
      const rw = wPx * (0.9 + Math.sin(time * 16) * 0.05);
      const rh = hPx * 0.25;
      ctx.drawImage(ringTex, -rw * 0.5, -rh * 0.52, rw, rh);
      ctx.restore();
    }

    // 2. Sculpted crimson-orange vortex cone matching hitbox
    const coneW = wPx * 0.72;
    const coneH = hPx * 0.84;
    const g = ctx.createLinearGradient(0, 0, 0, -coneH);
    g.addColorStop(0, 'rgba(255, 241, 168, 0.85)');
    g.addColorStop(0.28, 'rgba(249, 115, 22, 0.78)');
    g.addColorStop(0.72, 'rgba(220, 38, 38, 0.52)');
    g.addColorStop(1, 'rgba(153, 27, 27, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-coneW * 0.22, 0);
    ctx.quadraticCurveTo(-coneW * 0.52, -coneH * 0.48, -coneW * 0.42, -coneH);
    ctx.lineTo(coneW * 0.42, -coneH);
    ctx.quadraticCurveTo(coneW * 0.52, -coneH * 0.48, coneW * 0.22, 0);
    ctx.closePath();
    ctx.fill();

    // 3. Swirling crisp orange/gold flame tongues (`fire_flame1` + `fire_flame2` + `wm_fire_core`)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const bands = big ? 7 : 5;
    for (let i = 0; i < bands; i++) {
      const phase = ((time * 2.4 + i / bands) % 1);
      const yPos = -phase * coneH * 0.88;
      const widthScale = 0.42 + phase * 0.58;
      const sway = Math.sin(time * 12 + i * 1.9) * coneW * 0.16;
      const fw = coneW * 0.52 * widthScale;
      const fh = coneH * (0.42 + (i % 2) * 0.1);
      const tex = i % 3 === 0 ? coreTex : i % 2 === 0 ? flame1 : flame2;
      if (tex) {
        ctx.save();
        ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.76;
        ctx.translate(sway, yPos);
        ctx.rotate(Math.sin(time * 8 + i) * 0.26);
        ctx.drawImage(tex, -fw * 0.5, -fh * 0.5, fw, fh);
        ctx.restore();
      }
    }

    // 4. Crisp golden spiral wind rings (`tra_0812` & `fire_swirl`) wrapping around the fire tornado
    const rings = big ? 4 : 3;
    for (let r = 0; r < rings; r++) {
      const ry = -coneH * (0.16 + r * 0.23);
      const rw = coneW * (0.64 + r * 0.16 + Math.sin(time * 15 + r) * 0.05);
      const rh = coneH * 0.17;
      const rtex = r % 2 === 0 ? spiralTex : swirlTex;
      if (rtex) {
        ctx.save();
        ctx.globalAlpha = 0.72 - r * 0.08;
        ctx.translate(0, ry);
        if ((Math.floor(time * 10) + r) % 2 === 0) ctx.scale(-1, 1);
        ctx.drawImage(rtex, -rw * 0.5, -rh * 0.5, rw, rh);
        ctx.restore();
      }
    }

    // 5. Rising glowing embers
    for (let e = 0; e < (big ? 12 : 8); e++) {
      const ep = ((time * 1.8 + e * 0.17) % 1);
      const ex = Math.sin(time * 6 + e * 2.3) * coneW * (0.28 + ep * 0.35);
      const ey = -ep * coneH * 1.05;
      const er = (big ? 4.2 : 3.2) * (1 - ep * 0.6);
      ctx.globalAlpha = Math.sin(ep * Math.PI) * 0.9;
      ctx.fillStyle = e % 2 === 0 ? '#fef08a' : '#fb923c';
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }

  _drawLayeredWindVortex(ctx, wPx, hPx, time) {
    // Clean transparent Unity wind rings (`tra_0231_0` + `win_0314` + `wind_swirl1` — NO opaque box mask!)
    const ringTex = this.assets.getImage('assets/fx_textures/wm_wind_ring.webp') || this.assets.getImage('assets/fx_textures/wind_swirl1.webp');
    const swirlTex = this.assets.getImage('assets/fx_textures/wm_wind_swirl.webp') || this.assets.getImage('assets/fx_textures/wind_swirl2.webp');
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const phase = ((time * 2.2 + i * 0.25) % 1);
      const ry = -hPx * (0.12 + phase * 0.72);
      const rw = wPx * (0.48 + phase * 0.42 + Math.sin(time * 14 + i) * 0.06);
      const rh = hPx * 0.18;
      const tex = i % 2 === 0 ? ringTex : swirlTex;
      if (tex) {
        ctx.save();
        ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.65;
        ctx.translate(0, ry);
        if (i % 2 === 1) ctx.scale(-1, 1);
        ctx.drawImage(tex, -rw * 0.5, -rh * 0.5, rw, rh);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  _drawImpact(hit, pos, ppuScreen) {
    const clip = this.rosterData.sharedUi.impacts?.[hit.impactKey];
    if (!clip) return false;
    const ctx = this.ctx;
    const reduced = this.reducedMotion.matches;
    const weight = hit.weight || 0;
    const duration = Math.min(hit.duration, 0.18 + 0.05 * weight);
    const phase = Math.max(0, hit.elapsed - WORLD.FIXED_DT) / duration;
    const overlap = hit.fadeAt == null ? 1 : Math.max(0, 1 - (hit.elapsed - hit.fadeAt) / (2 * WORLD.FIXED_DT));
    if (phase >= 1 || overlap <= 0) return true;
    const time = phase * clip.duration;
    let frame = clip.frames[0];
    for (const next of clip.frames) {
      if (next.time > time) break;
      frame = next;
    }
    const image = this.assets.getImage(frame.path);
    if (!image) return false;
    const slash = hit.impactKey.startsWith('斩击');
    const element = hit.impactKey.startsWith('属性');
    const radius = ppuScreen * (reduced ? 0.85 : 0.88 + weight * 0.24);
    const scale = radius / Math.max(frame.ppu, image.width / 4.6, image.height / 4.6);
    const w = image.width * scale, h = image.height * scale;
    ctx.save();
    ctx.translate(pos.sx, pos.sy);
    ctx.scale(hit.facing < 0 ? -1 : 1, 1);
    if (clip.blend === 'screen') ctx.globalCompositeOperation = 'screen';
    if (slash) ctx.rotate(0.42 * Math.sin(hit.rotation));
    else if (!element) ctx.rotate(hit.rotation);
    ctx.globalAlpha = overlap * Math.min(1, (1 - phase) * 3) * (reduced ? 0.68 : 1);
    ctx.drawImage(image, -w / 2, -h / 2, w, h);
    if (!reduced && phase < 0.55) {
      const t = phase / 0.55;
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = overlap * (1 - t) * 0.84;
      ctx.fillStyle = '#fff6df';
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * (slash ? 0.72 : 0.29), radius * (slash ? 0.075 : 0.22), -0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hit.color;
      const count = 4 + 2 * weight;
      for (let i = 0; i < count; i++) {
        const angle = hit.rotation + i * Math.PI * 2 / count;
        const dx = Math.cos(angle), dy = Math.sin(angle);
        const near = radius * (0.16 + t * 1.2);
        const far = near + radius * (1 - t) * (i % 2 ? 0.48 : 0.98);
        const offset = radius * t * 0.5;
        ctx.beginPath();
        ctx.moveTo(offset + dx * near, dy * near);
        ctx.lineTo(offset + dx * far, dy * far);
        ctx.lineTo(offset + dx * near - dy * radius * 0.07, dy * near + dx * radius * 0.07);
        ctx.fill();
      }
    }
    ctx.restore();
    return true;
  }

  _drawPureVfx(pv, cam, ppuScreen, time, dt = 0, rng = null) {
    const ctx = this.ctx;
    const pos = this.worldToScreen(pv.x, pv.y + pv.zOffset, cam);
    const progress = Math.min(1, pv.elapsed / Math.max(0.05, pv.duration));
    const fade = progress > 0.72 ? (1 - progress) / 0.28 : 1.0;

    if (pv.kind === 'hit_spark' && this._drawImpact(pv, pos, ppuScreen)) return;

    // 0. PRIORITY: Genuine Exported Unity Multi-Layer Pure VFX!
    if (pv.unitySceneKey) {
      const uScene = this.assets.unityVfxScenes?.[pv.unitySceneKey];
      const uPs = this.assets.unityParticles?.[pv.unitySceneKey];
      if (uPs && dt > 0) {
        const emKey = `pv_${pv.kind}_${pv.unitySceneKey}`;
        this._activeEmitterKeys.add(emKey);
        this.particleRunner.emitForClip(emKey, uPs, pv.elapsed, dt, pv.x, pv.y + pv.zOffset, pv.facing, rng);
      }
      if (uScene) {
        const isLoop = pv.unitySceneKey === 'armor:霸体' || pv.unitySceneKey === 'tb_pure:飞雷神标记';
        drawUnityScene(ctx, this.assets, uScene, pv.elapsed, pv.x, pv.y + pv.zOffset, pv.facing, cam, this._w2sBound, ppuScreen, {
          scaleX: pv.scaleX,
          scaleY: pv.scaleY,
          alpha: fade,
          loop: isLoop,
        });
        return;
      }
    }

    // Ground fire craters (一技能火坑 / 一技能火坑大 — matching live_game_cap.webp!)
    if (pv.kind === 'fire_pit' || pv.kind === 'fire_pit_big') {
      const crater = this.assets.getImage('assets/fx_textures/fire_crater.webp');
      const wPx = (pv.kind === 'fire_pit_big' ? 11.5 : 7.5) * ppuScreen * pv.scaleX;
      const hPx = (pv.kind === 'fire_pit_big' ? 3.8 : 2.5) * ppuScreen * pv.scaleY;
      ctx.save();
      ctx.translate(pos.sx, pos.sy);
      ctx.globalAlpha = fade * 0.92;
      if (crater) {
        ctx.drawImage(crater, -wPx * 0.5, -hPx * 0.5, wPx, hPx);
      }
      // Glowing lava core
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(0, 0, 8, 0, 0, wPx * 0.45);
      g.addColorStop(0, pv.color || 'rgba(251, 146, 60, 0.75)');
      g.addColorStop(0.6, pv.color || 'rgba(220, 38, 38, 0.4)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, wPx * 0.48, hPx * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    // Wind field (一技能风场)
    if (pv.kind === 'wind_field') {
      ctx.save();
      ctx.translate(pos.sx, pos.sy);
      ctx.globalAlpha = fade * 0.48;
      this._drawLayeredWindVortex(ctx, 8.8 * ppuScreen * pv.scaleX, 5.6 * ppuScreen * pv.scaleY, time);
      ctx.restore();
      return;
    }

    // Substitution log decoy at old spot
    if (pv.logDecoy && progress < 0.85) {
      ctx.save();
      ctx.translate(pos.sx, pos.sy - 14);
      ctx.rotate(progress * 0.9 * pv.facing);
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 3;
      ctx.fillRect(-16, -26, 32, 46);
      ctx.strokeRect(-16, -26, 32, 46);
      ctx.restore();
    }

    // Sprite atlas Pure VFX
    const resolved = this._getFrameFromAtlas(pv.atlasId, pv.animKey, pv.elapsed, false);
    if (resolved) {
      const { image, rect, ppu } = resolved;
      const pxScale = (ppuScreen / ppu) * (rect.path ? 1 : 1.1);
      const dw = rect.w * pxScale * pv.scaleX;
      const dh = rect.h * pxScale * pv.scaleY;
      const ax = (rect.px ?? rect.ax ?? rect.w * 0.5) * pxScale * pv.scaleX;
      const ay = (rect.py ?? rect.ay ?? rect.h) * pxScale * pv.scaleY;
      ctx.save();
      ctx.translate(Math.round(pos.sx), Math.round(pos.sy));
      if (pv.rotation) ctx.rotate(pv.rotation);
      if (pv.facing < 0) ctx.scale(-1, 1);
      if (pv.animKey === 'fx_land_143') ctx.globalCompositeOperation = 'screen'; // 落地烟雾.prefab → 滤色.mat
      ctx.globalAlpha = rect.path ? 1 : fade;
      ctx.drawImage(image, rect.x, rect.y, rect.w, rect.h, -ax, -ay, dw, dh);
      ctx.restore();
    }
  }

  _drawRain(dt, W, H) {
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const d of this.rainDrops) {
      d.y += d.spd * dt;
      d.x -= d.spd * 0.22 * dt;
      if (d.y > H) {
        d.y = -20;
        d.x = (d.x + W + 240) % (W + 240);
      }
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - d.len * 0.22, d.y + d.len);
    }
    ctx.stroke();
    ctx.restore();
  }

  _drawDebugBoxes(world, cam, ppuScreen) {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = 'bold 11px monospace';

    // Character hurtboxes + ground collider + protection readout
    for (const ch of world.characters) {
      if (ch.isDead) continue;
      const base = this.worldToScreen(ch.baseX, ch.baseY, cam);
      const gw = ch.colliderW * ppuScreen;
      const gh = ch.colliderH * ppuScreen;
      ctx.strokeStyle = ch.isInvuln ? '#38bdf8' : '#22c55e';
      ctx.lineWidth = 2;
      ctx.strokeRect(base.sx - gw * 0.5, base.sy - gh * 0.5, gw, gh);

      // Vertical body column
      const bodyH = (ch.hitState === '浮空' || ch.hitState === '躺地' ? ch.bodyHeights[1] : ch.bodyHeights[0]) * ppuScreen;
      const bodyBot = this.worldToScreen(ch.baseX, ch.bodyY, cam).sy;
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.55)';
      ctx.strokeRect(base.sx - gw * 0.5, bodyBot - bodyH, gw, bodyH);

      ctx.fillStyle = '#fef08a';
      ctx.fillText(
        `${ch.hitState}/${ch.attackState} Z:${ch.airHeight.toFixed(1)} P:Lv${ch.airProtLevel}(-${Math.round(ch.protDr * 100)}%) Armor:${ch.armorLevel}`,
        base.sx - 75,
        bodyBot - bodyH - 6,
      );
    }

    if(world.mode==='training'){
      const c=world.characters[0],e=world.lastContact;
      ctx.fillStyle='#080b13d9';ctx.fillRect(18,125,540,55);
      ctx.fillStyle='#ffe199';ctx.font='16px monospace';
      ctx.fillText('#'+world.stepIndex+' '+c.currentAnim+' 事件 '+c.firedEventIdx+' 纵深 '+c.baseY.toFixed(2)+' 高度 '+c.airHeight.toFixed(2),26,146);
      const why={'depth-or-range':'距离或纵深','height':'高度','invulnerable':'无敌',dead:'死亡',stopped:'停战'};
      ctx.fillText(e?e.owner+' '+e.box+' '+e.label+' '+(why[e.reason]||e.kind)+' '+e.hpDelta+'  高度 '+e.area.slice(4).join('–')+' 纵深 '+e.area[1].toFixed(1)+' ±'+(e.area[3]/2).toFixed(1):'等待接触 · 绿受击 / 红攻击 / 紫抓取',26,169);
    }
    // Active attack / grab hitboxes
    for (const hb of world.hitboxes) {
      const p = this.worldToScreen(hb.x, hb.y, cam);
      const w = hb.w * ppuScreen;
      const h = hb.h * ppuScreen;
      ctx.fillStyle = hb.kind === 'grab' ? 'rgba(168, 85, 247, 0.26)' : 'rgba(239, 68, 68, 0.26)';
      ctx.strokeStyle = hb.kind === 'grab' ? '#c084fc' : '#f87171';
      ctx.lineWidth = 2;
      ctx.fillRect(p.sx - w * 0.5, p.sy - h * 0.5, w, h);
      ctx.strokeRect(p.sx - w * 0.5, p.sy - h * 0.5, w, h);
      // The filled footprint tests depth. Outline the separate vertical reach.
      ctx.save();
      ctx.setLineDash([5,4]);
      ctx.strokeRect(p.sx-w*.5,p.sy-hb.airMax*ppuScreen,w,(hb.airMax-hb.airMin)*ppuScreen);
      ctx.restore();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${hb.label} ${hb.dmg} [${+hb.airMin.toFixed(2)}-${+hb.airMax.toFixed(2)}]`, p.sx - w * 0.45, p.sy - h * 0.5 - 4);
    }
    ctx.restore();
  }

  _drawDamageTexts(world, cam) {
    const ctx = this.ctx;
    ctx.save();
    ctx.textAlign = 'center';
    // Keep the newest hit close to the target. Stack only overlapping labels.
    const labels = [];
    for (let i = world.damageTexts.length - 1; i >= 0; i--) {
      const d = world.damageTexts[i];
      const p = this.worldToScreen(d.x, d.y, cam);
      const progress = d.elapsed / d.duration;
      const alpha = progress > 0.65 ? (1 - progress) / 0.35 : 1;
      const pop = progress < 0.14 ? 0.7 + (progress / 0.14) * 0.45 : 1.0;
      ctx.save();
      ctx.font = d.isCrit ? '900 italic 30px "Microsoft YaHei", sans-serif' : '800 22px "Microsoft YaHei", sans-serif';
      const txt = d.isHeal ? '+' + d.dmg : d.isCrit ? `暴击 ${d.dmg}` : `${d.dmg}`;
      const half = ctx.measureText(txt).width * 0.58 + 8;
      const x = clamp(p.sx, half, this.canvas.width - half);
      let y = Math.max(112, p.sy);
      for (const other of labels) {
        if (Math.abs(x - other.x) < half + other.half && Math.abs(y - other.y) < 42) {
          y = other.y - 42;
        }
      }
      if (y < 104) { ctx.restore(); continue; }
      labels.push({ x, y, half });
      labels.sort((a, b) => b.y - a.y);
      ctx.translate(x, y);
      ctx.scale(pop, pop);
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#111827';
      ctx.strokeText(txt, 0, 0);
      ctx.fillStyle = d.isHeal ? '#77ffac' : d.isCrit ? '#fde047' : '#ffffff';
      ctx.fillText(txt, 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  _drawPostOverlays(world, W, H) {
    const ctx = this.ctx;

    // Radial blur speedlines burst
    if (world.camera.radialBlurTimer > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2;
      const cx = W * 0.5;
      const cy = H * 0.5;
      for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * 260, cy + Math.sin(ang) * 160);
        ctx.lineTo(cx + Math.cos(ang) * 760, cy + Math.sin(ang) * 460);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Screen flash
    if (world.screenFlash.timer > 0) {
      ctx.save();
      ctx.fillStyle = world.screenFlash.color;
      ctx.globalAlpha = world.screenFlash.alpha * (world.screenFlash.timer / Math.max(0.01, world.screenFlash.maxTimer));
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    // Ult Cut-in Banner
    if (world.ultBanner) {
      const b = world.ultBanner;
      const t = b.elapsed / b.duration;
      const slide = t < 0.15 ? t / 0.15 : t > 0.8 ? (1 - t) / 0.2 : 1;
      ctx.save();
      ctx.globalAlpha = Math.min(1, slide);
      const barH = 148;
      const barY = H * 0.5 - barH * 0.5;
      const grad = ctx.createLinearGradient(0, barY, W, barY);
      grad.addColorStop(0, 'rgba(127, 29, 29, 0.94)');
      grad.addColorStop(0.5, 'rgba(220, 38, 38, 0.86)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, barY, W, barH);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(0, barY, W, 4);
      ctx.fillRect(0, barY + barH - 4, W, 4);

      const cutin = this.assets.getImage(b.cutin);
      if (cutin) {
        const ch = barH * 1.15;
        const cw = (cutin.width / cutin.height) * ch;
        const x = b.team === '己方' ? 90 * slide : W - cw - 90 * slide;
        ctx.drawImage(cutin, x, barY - 12, cw, ch);
      }

      ctx.textAlign = 'center';
      ctx.font = '900 italic 44px "Microsoft YaHei", sans-serif';
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#111827';
      ctx.strokeText(b.name, W * 0.5, barY + 86);
      ctx.fillStyle = '#fef08a';
      ctx.fillText(b.name, W * 0.5, barY + 86);
      ctx.restore();
    }

    // Subtitles (e.g. "结束了！", "飞雷神印记！")
    if (world.subtitles.length > 0 && !world.ultFinisher) {
      const sub = world.subtitles[world.subtitles.length - 1];
      const rem = sub.duration - sub.elapsed;
      ctx.save();
      ctx.globalAlpha = Math.min(1, rem * 3);
      ctx.textAlign = 'center';
      ctx.font = '900 italic 26px "Microsoft YaHei", sans-serif';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#09090b';
      ctx.strokeText(sub.text, W * 0.5, 165);
      ctx.fillStyle = '#fde047';
      ctx.fillText(sub.text, W * 0.5, 165);
      ctx.restore();
    }

    // Round Intro 1-second Countdown & Authentic Unity 「开始战斗」 Banner (`开始战斗.webp`)!
    if (world.roundIntro) {
      this._drawRoundIntro(world.roundIntro, W, H);
    }

    // Authentic Unity 「胜负已分」 KO Banner (`胜负已分.webp`)!
    if (world.koBanner && !world.ultFinisher) {
      this._drawKoBanner(world.koBanner, W, H);
    }

    // Full-screen Authentic 「奥义终结」 Finisher Animation (`显示奥义图` + Low-HP Mirror Shatter!)
    if (world.ultFinisher && !world.ultFinisher.done) {
      this._drawUltFinisher(world.ultFinisher, W, H, world.onlineMatch);
    }
  }

  _drawRoundIntro(intro, W, H) {
    const ctx = this.ctx;
    ctx.save();
    if (intro.phase === 'countdown') {
      const rem = Math.max(0, intro.timer);
      const frac = rem / Math.max(0.01, intro.duration);
      const cx = W * 0.5;
      const cy = H * 0.44;

      // Subtle dark spotlight strip across center
      const grad = ctx.createLinearGradient(0, cy - 88, 0, cy + 88);
      grad.addColorStop(0, 'rgba(6, 10, 22, 0)');
      grad.addColorStop(0.25, 'rgba(6, 10, 22, 0.62)');
      grad.addColorStop(0.75, 'rgba(6, 10, 22, 0.62)');
      grad.addColorStop(1, 'rgba(6, 10, 22, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, cy - 88, W, 176);

      // Round label ("第 X 回合 · 准备")
      ctx.textAlign = 'center';
      ctx.font = '900 italic 30px "Microsoft YaHei", sans-serif';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#09090b';
      const rTxt = `第 ${intro.round} 回合 · 战斗准备`;
      ctx.strokeText(rTxt, cx, cy - 58);
      ctx.fillStyle = '#fef08a';
      ctx.fillText(rTxt, cx, cy - 58);

      // Golden animated 1.0s countdown ring
      const rad = 52;
      ctx.beginPath();
      ctx.arc(cx, cy + 16, rad, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy + 16, rad, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * frac);
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#facc15';
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 16;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Countdown digit (`1`) + precise sub-second readout
      const pop = 1 + (1 - frac) * 0.14;
      ctx.save();
      ctx.translate(cx, cy + 28);
      ctx.scale(pop, pop);
      ctx.font = '900 italic 54px "Microsoft YaHei", sans-serif';
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#7c2d12';
      ctx.strokeText('1', 0, 0);
      ctx.fillStyle = '#fef08a';
      ctx.fillText('1', 0, 0);
      ctx.restore();

      ctx.font = '700 14px "Microsoft YaHei", sans-serif';
      ctx.fillStyle = '#fde68a';
      ctx.fillText(`${rem.toFixed(1)}s`, cx, cy + 56);
    } else if (intro.phase === 'fight') {
      const t = intro.fightElapsed;
      const dur = intro.fightDuration || 1.35;
      // Match Unity `开始战斗.anim`: dramatic slam-in from large scale -> 1.0 over 0.24s, hold, fade out!
      const slamT = Math.min(1, t / 0.24);
      const scale = slamT < 1 ? 3.2 - 2.2 * (1 - Math.pow(1 - slamT, 3)) : 1.0;
      const alpha = t < 0.12 ? t / 0.12 : t > dur - 0.3 ? Math.max(0, (dur - t) / 0.3) : 1.0;

      ctx.globalAlpha = alpha;
      const cx = W * 0.5;
      const cy = H * 0.42;
      const img = this.assets.getImage('assets/ui/banner_battle_start.webp');
      if (img) {
        const dw = img.width * 1.45 * scale;
        const dh = img.height * 1.45 * scale;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, cx - dw * 0.5, cy - dh * 0.5, dw, dh);
      } else {
        ctx.textAlign = 'center';
        ctx.font = '900 italic 72px "Microsoft YaHei", sans-serif';
        ctx.lineWidth = 9;
        ctx.strokeStyle = '#7f1d1d';
        ctx.strokeText('战斗开始！', cx, cy + 24);
        ctx.fillStyle = '#fde047';
        ctx.fillText('战斗开始！', cx, cy + 24);
      }
    }
    ctx.restore();
  }

  _drawKoBanner(ko, W, H) {
    const ctx = this.ctx;
    const t = ko.elapsed;
    const dur = ko.duration || 1.6;
    const slamT = Math.min(1, t / 0.22);
    const scale = slamT < 1 ? 2.4 - 1.4 * slamT : 1.0;
    const alpha = t > dur - 0.28 ? Math.max(0, (dur - t) / 0.28) : 1.0;
    ctx.save();
    ctx.globalAlpha = alpha;
    const cx = W * 0.5;
    const cy = H * 0.42;
    const img = this.assets.getImage('assets/ui/banner_ko.webp');
    if (img) {
      const dw = img.width * 1.35 * scale;
      const dh = img.height * 1.35 * scale;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, cx - dw * 0.5, cy - dh * 0.5, dw, dh);
    } else {
      ctx.textAlign = 'center';
      ctx.font = '900 italic 68px "Microsoft YaHei", sans-serif';
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#09090b';
      ctx.strokeText(ko.text || '胜负已分', cx, cy + 20);
      ctx.fillStyle = '#ef4444';
      ctx.fillText(ko.text || '胜负已分', cx, cy + 20);
    }
    ctx.restore();
  }

  _drawUltFinisher(fin, W, H, onlineMatch) {
    const ctx = this.ctx;
    const t = fin.elapsed;
    const dur = fin.duration || 3.9;
    const fadeOut = t > dur - 0.35 ? Math.max(0, (dur - t) / 0.35) : 1.0;

    ctx.save();
    ctx.globalAlpha = fadeOut;

    // 1. Deep dark cinematic backdrop
    ctx.fillStyle = 'rgba(4, 6, 14, 0.92)';
    ctx.fillRect(0, 0, W, H);

    // 2. Character HD 奥义图 with dramatic slam-in + shake (`奥义图晃动` / `奥义图破碎`)
    const art = this.assets.getImage(fin.artPath);
    const slam = t < 0.22 ? 1.38 - (t / 0.22) * 0.38 : 1.0 + Math.sin(t * 1.8) * 0.015;
    const shakeMag = t < 0.45 ? (1 - t / 0.45) * 16 : 0;
    const sx = (Math.sin(t * 75) * shakeMag);
    const sy = (Math.cos(t * 62) * shakeMag);

    if (art) {
      const scale = Math.max(W / art.width, (H * 0.82) / art.height) * slam;
      const dw = art.width * scale;
      const dh = art.height * scale;
      ctx.save();
      ctx.translate(W * 0.5 + sx, H * 0.48 + sy);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(art, -dw * 0.5, -dh * 0.5, dw, dh);
      ctx.restore();
    }

    // 3. Low-HP (<=20%) Authentic Mirror Glass Shatter (`奥义图破碎`)!
    if (fin.isLowHp) {
      ctx.save();
      const cx = W * 0.5;
      const cy = H * 0.46;
      const crackGrow = Math.min(1, t / 0.32);
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.9)';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.lineWidth = 2.6;
      const rays = 14;
      for (let i = 0; i < rays; i++) {
        const ang = (i / rays) * Math.PI * 2 + 0.17 * (i % 3);
        const len = (240 + (i % 4) * 120) * crackGrow;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang) * len * 0.48 + (i % 2 ? 18 : -16), cy + Math.sin(ang) * len * 0.48);
        ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
        ctx.stroke();
      }
      // Drifting glowing glass shards
      ctx.fillStyle = 'rgba(224, 242, 254, 0.28)';
      for (let s = 0; s < 16; s++) {
        const ang = (s / 16) * Math.PI * 2 + 0.4;
        const dist = 70 + t * (95 + (s % 5) * 35);
        const px = cx + Math.cos(ang) * dist;
        const py = cy + Math.sin(ang) * dist * 0.65 + t * t * 28;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(t * (s % 2 ? 2.6 : -2.2) + s);
        ctx.beginPath();
        ctx.moveTo(-14, -8);
        ctx.lineTo(18, -2);
        ctx.lineTo(4, 15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    // 4. Dramatic top & bottom anime letterbox bars
    const barH = 82;
    ctx.fillStyle = 'rgba(6, 9, 18, 0.94)';
    ctx.fillRect(0, 0, W, barH);
    ctx.fillRect(0, H - barH - 26, W, barH + 26);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, barH, W, 3);
    ctx.fillRect(0, H - barH - 26, W, 3);

    // 5. Authentic 13-frame Unity 「终结」 calligraphy emblem (`common:ult_finisher_emblem`)!
    const embScene = this.assets.unityVfxScenes?.['common:ult_finisher_emblem'];
    if (embScene) {
      const dummyCam = { x: 0, y: 0, orthoSize: 8.0, shakeY: 0 };
      drawUnityScene(ctx, this.assets, embScene, t, -9.8, 4.4, 1, dummyCam, this._w2sBound, 45, {
        scaleX: 0.72,
        scaleY: 0.72,
      });
    }

    // Badge header ("奥义终结" + Killer name + Low-HP shatter tag)
    ctx.textAlign = 'left';
    ctx.font = '900 italic 34px "Microsoft YaHei", sans-serif';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#7f1d1d';
    const titleStr = fin.isLowHp ? '奥义终结 · 绝境破碎！' : '奥义终结';
    ctx.strokeText(titleStr, 36, 52);
    ctx.fillStyle = '#fde047';
    ctx.fillText(titleStr, 36, 52);

    ctx.textAlign = 'right';
    ctx.font = '800 22px "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(`${fin.killerName}  (+1 查克拉)`, W - 36, 50);

    // 6. Iconic Finisher Quote at bottom bar!
    ctx.textAlign = 'center';
    ctx.font = '900 italic 28px "Microsoft YaHei", sans-serif';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#09090b';
    ctx.strokeText(`「${fin.quote}」`, W * 0.5, H - 56);
    ctx.fillStyle = '#fef9c3';
    ctx.fillText(`「${fin.quote}」`, W * 0.5, H - 56);

    if (t >= 0.85) {
      ctx.font = '700 13px "Microsoft YaHei", sans-serif';
      ctx.fillStyle = 'rgba(203, 213, 225, 0.8)';
      ctx.fillText(onlineMatch ? '联机演出中 · 房主可按空格或攻击键跳过' : '按 空格 / 攻击键 跳过', W * 0.5, H - 18);
    }

    // Initial white impact flash fade
    if (t < 0.28) {
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = (1 - t / 0.28) * 0.85;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }
}


  /* ===== src/phone-duel.js ===== */
// LAN play via room code or offline QR pairing. No STUN or TURN.
class PhoneDuel {
  constructor(duel,mode) {
    this.duel=duel;
    this.mode=mode;
    this.session=mode?crypto.getRandomValues(new Uint32Array(2)).join('-'):null;
  }
  active(){ return this.duel.peer===this && !this.closed; }
  stopCamera(){
    ++this.scanId;
    clearTimeout(this.scanTimer);
    this.stream?.getTracks().forEach(t=>t.stop());
    this.stream=null;
    $('lanVideo').srcObject=null;
    $('lanVideo').hidden=true;
    $('lanQR').hidden=false;
  }
  destroy(){
    this.closed=true;
    clearTimeout(this.timer);
    this.closeRoom();
    this.channel?.close();
    this.pc?.close();
  }
  fail(message){
    if(this.active())this.duel.fail(message);
  }
  // Only pairing goes through the existing room service. A match always
  // uses the ordered, host-candidate-only data channel shared with QR pairing.
  closeRoom(){
    const socket=this.roomSocket;
    if(!socket)return;
    this.roomSocket=null;
    socket.onmessage=socket.onopen=socket.onerror=socket.onclose=null;
    if(socket.readyState===1 && this.registered)socket.send('["bye"]');
    socket.close();
  }
  openRoom(code){
    const host=!!this.mode, status=$('netStatus');
    const primary=this.duel.endpoint, backup=this.duel.hkEndpoint;
    const unavailable='配对服务连接失败，请检查网络或改用「局域网互扫」。';
    const blocked='直连失败，请连同一 Wi-Fi 或热点，或改用「智能联机」。';
    const timeout=(ms,fn)=>{
      clearTimeout(this.timer);
      this.timer=setTimeout(fn,ms);
    };
    // The high half of the numeric codes identifies the backup. The guest
    // always dials the service that issued the code, even on a different ISP.
    const dial=(alternate,attempt=0)=>{
      if(!this.active())return;
      const endpoint=alternate?backup:primary;
      if(!endpoint)return this.fail('请用网页版打开该房间，或改用局域网互扫。');
      const digits=host ? String(Number(code)%50000000+(alternate?50000000:0)).padStart(8,'0') : code;
      const id=(0xa0000000+Number(digits)).toString(16);
      const role=host?'host':'guest';
      let socket;
      const active=()=>this.active() && this.roomSocket===socket && this.channel?.readyState!=='open';
      const retry=()=>{
        if(!active())return;
        this.closeRoom();
        if(this.paired)return this.fail(blocked);
        if(this.registered)return this.fail('房间连接已断开，请重新建房。');
        if(host && !alternate && backup && primary!==backup)return dial(true);
        if(attempt<1){
          status.textContent='正在重新连接配对服务…';
          return timeout(1000*(attempt+1),()=>dial(alternate,attempt+1));
        }
        this.fail(unavailable);
      };
      status.textContent=host?(alternate?'正在用香港备用线路建房…':'正在创建局域网房间…'):'正在核对房间码…';
      try{
        socket=this.roomSocket=new WebSocket(endpoint+'/v3/'+id+'/'+role);
      }catch{
        if(host && !alternate && backup && primary!==backup)return dial(true);
        return this.fail('浏览器无法建立网络连接，请改用系统浏览器或局域网互扫。');
      }
      timeout(6000,retry);
      socket.onopen=()=>{
        if(!active())return;
        const token=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
        socket.send(JSON.stringify(['hello',token,false,'p2p']));
      };
      socket.onerror=socket.onclose=retry;
      socket.onmessage=async event=>{
        if(!active())return;
        try{
          const [op,kind,sdp]=JSON.parse(event.data);
          if(op==='error'){
            return this.fail(kind==='busy'?'房间已满或房间码被占用。':'房间不存在或已关闭，请核对线路和房间码。');
          }
          if(op==='created' && host && !this.registered){
            this.registered=true;
            $('netCode').value=digits;
            $('netInvite').hidden=location.protocol!=='https:';
            status.textContent='房间码 '+digits+' · 等待同一网络的好友加入';
            timeout(300000,()=>this.fail('等待已满 5 分钟，请重新建房。'));
            return;
          }
          if(op==='paired' && !this.paired && kind==='sig'){
            this.registered=this.paired=true;
            $('netInvite').hidden=true;
            status.textContent='好友已加入，正在建立局域网直连…';
            timeout(20000,()=>this.fail(blocked));
            if(host)await this.describe();
            return;
          }
          if(op==='bye'||op==='lost')return this.fail('房间已关闭或好友已离开，请重新建房。');
          if(!this.paired || op!=='sig' || kind!==(host?'lan-answer':'lan-offer') || this.busy)
            return this.fail('请双方刷新并选择「手机局域网 · 房间码」。');
          this.busy=true;
          await this.setRemote(sdp);
          if(active() && !host)await this.describe();
        }catch{if(active())this.fail(blocked)}
      };
    };
    dial(!host && Number(code)>=50000000);
  }
  async setRemote(sdp){
    if(typeof sdp!=='string'||sdp.length>12000||!/^m=application /m.test(sdp)||/^m=(?!application )/m.test(sdp))throw Error();
    if(this.byCode){
      const candidates=sdp.split(/\r?\n/).filter(l=>l.startsWith('a=candidate:'));
      if(!candidates.length||candidates.some(l=>!l.includes(' typ host')))throw Error();
    }
    await this.pc.setRemoteDescription({type:this.mode?'answer':'offer',sdp});
  }
  async begin(code){
    this.byCode=!!code;
    this.scanId=0;
    this.stopCamera();
    if(!code)this.prepareScan();
    try {
      const Peer=window.RTCPeerConnection||window.webkitRTCPeerConnection;
      if(!Peer)return this.fail('当前浏览器不支持局域网直连，请用系统浏览器打开或选择「智能联机」。');
      this.pc=new Peer({iceServers:[]});
      this.pc.onconnectionstatechange=()=>{
        if(this.pc.connectionState==='failed') this.fail('局域网直连失败，请双方改选「智能联机」重新建房。');
      };
      if(this.mode) this.bind(this.pc.createDataChannel('duel',{ordered:true}));
      else this.pc.ondatachannel=e=>this.bind(e.channel);
      if(code)return this.openRoom(code);
      if(!await this.duel.game.ui.prepareBattle() || !this.active()){
        return this.fail('资源加载失败，请联网重试。');
      }
      if(this.mode) await this.describe();
      else {
        $('lanScan').hidden=$('lanPaste').hidden=false;
        $('netStatus').textContent='对准房主二维码，识别后再让房主扫你的回执。';
        await this.scan();
      }
    } catch {this.fail('无法创建本地连接，请使用支持 WebRTC 的系统浏览器。')}
  }
  prepareScan(){
    $('lanQR').width=256;
    $('lanCopy').hidden=true;
    $('lanScan').hidden=$('lanPaste').hidden=true;
    $('lanScan').textContent='重新扫码';
    $('lanStep').textContent=this.mode?'正在生成房间码':'第一步 · 扫房主的码';
    $('netStatus').textContent='正在加载对战资源，请保持前台。';
    $('lanScan').onclick=()=>this.scan();
    $('lanPaste').onclick=()=>{
      const text=prompt('粘贴对方的完整配对码');
      if(text) this.accept(text.trim());
    };
    $('lanCopy').onclick=async()=>{
      try {await navigator.clipboard.writeText(this.code);$('netStatus').textContent='已复制，只发给本局好友。'}
      catch {prompt('长按复制配对码',this.code)}
    };
  }
  async describe(){
    const pc=this.pc;
    await pc.setLocalDescription(this.mode?await pc.createOffer():await pc.createAnswer());
    if(pc.iceGatheringState!=='complete') await new Promise(resolve=>{
      const timer=setTimeout(resolve,3500);
      pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(timer);resolve()}};
    });
    if(!this.active()) return;
    const sdp=pc.localDescription.sdp;
    if(!sdp.includes(' typ host'))return this.fail('未获得局域网地址，请允许浏览器访问本地网络。');
    if(this.byCode){
      if(sdp.length>12000)throw Error();
      const packet=JSON.stringify(['sig',this.mode?'lan-offer':'lan-answer',sdp]);
      this.roomSocket.send(packet);
      return;
    }
    const text=JSON.stringify([this.session,sdp]);
    const zipped=typeof CompressionStream==='function';
    let bytes=new TextEncoder().encode(text);
    if(zipped)bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
    if(!this.active())return;
    this.code='WX1'+(this.mode?'O':'A')+(zipped?'Z':'R')+btoa(String.fromCharCode(...bytes));
    const qr=new LanQR.QR(0,0);
    qr.addData(this.code);
    qr.make();
    const n=qr.getModuleCount(),canvas=$('lanQR');
    canvas.width=canvas.height=(n+8)*6;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#000';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect(24+6*x,24+6*y,6,6);
    $('lanCopy').hidden=false;
    $('lanScan').hidden=$('lanPaste').hidden=!this.mode;
    $('lanScan').textContent='扫好友回执';
    $('lanStep').textContent=this.mode?'第一步 · 好友扫此码':'第二步 · 房主扫此码';
    $('netStatus').textContent=this.mode?'好友生成回执后，点「扫好友回执」。':'保持此页面，等房主扫码。';
  }
  async scan(){
    if(!this.active() || this.busy)return;
    this.stopCamera();
    const id=this.scanId;
    const current=()=>this.active() && id===this.scanId;
    try {
      const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false});
      if(!current()){stream.getTracks().forEach(t=>t.stop());return}
      const video=$('lanVideo');
      this.stream=video.srcObject=stream;
      video.hidden=false;
      $('lanQR').hidden=true;
      await video.play();
      const canvas=document.createElement('canvas');
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      const read=()=>{
        if(!current())return;
        const size=Math.min(video.videoWidth,video.videoHeight,900);
        if(size>0){
          canvas.width=canvas.height=size;
          const side=Math.min(video.videoWidth,video.videoHeight);
          ctx.drawImage(video,(video.videoWidth-side)/2,(video.videoHeight-side)/2,side,side,0,0,size,size);
          const result=LanQR.decode(ctx.getImageData(0,0,size,size).data,size,size,{inversionAttempts:'dontInvert'});
          if(result?.data?.startsWith('WX1'))return void this.accept(result.data);
        }
        this.scanTimer=setTimeout(read,200);
      };
      read();
    } catch {
      if(current()){this.stopCamera();$('netStatus').textContent='无法开启相机，可改用配对码。请用 HTTPS 页面并允许相机。'}
    }
  }
  async accept(code){
    if(this.busy||!this.active())return;
    this.busy=true;
    this.stopCamera();
    try{
      if(code.length>4096 || !code.startsWith(this.mode?'WX1A':'WX1O'))throw Error();
      const bytes=Uint8Array.from(atob(code.slice(5)),c=>c.charCodeAt(0));
      let stream=new Blob([bytes]).stream();
      if(code[4]==='Z')stream=stream.pipeThrough(new DecompressionStream('deflate'));
      const reader=stream.getReader();
      let text='';
      while(true){
        const {done,value}=await reader.read();
        if(done)break;
        text+=new TextDecoder().decode(value);
        if(text.length>12000){reader.cancel();throw Error()}
      }
      const [id,sdp]=JSON.parse(text);
      if(!/^\d{1,10}-\d{1,10}$/.test(id) || (this.mode && this.session!==id))throw Error();
      if(!this.active())return;
      await this.setRemote(sdp);
      if(!this.active())return;
      this.session=id;
      if(!this.mode)return await this.describe();
      $('lanStep').textContent='正在建立直连';
      $('lanScan').hidden=$('lanPaste').hidden=true;
      $('netStatus').textContent='请保持两台手机在同一网络。';
      if(!this.duel.connected)this.timer=setTimeout(()=>this.fail('直连超时，请换热点或双方改选「智能联机」重新建房。'),18000);
    }catch {
      if(this.active()){
        this.busy=false;
        $('netStatus').textContent='配对码不匹配，请重新扫描本局对方的码。';
      }
    }
  }
  bind(channel){
    if(!this.active() || this.channel || channel.label!=='duel')return channel.close();
    this.channel=channel;
    const o=this.duel;
    const conn=o.conn={
      get open(){return channel.readyState==='open'},
      send:m=>{if(conn.open)channel.send(JSON.stringify(m))},
      close:()=>channel.close(),dataChannel:channel
    };
    channel.onclose=()=>this.fail('手机直连已断开，请重新建房。');
    channel.onmessage=e=>{
      if(!this.active())return;
      o.last=Date.now();
      // The first incoming game packet confirms the other side is on WebRTC.
      if(this.byCode)this.closeRoom();
      try{o.receive(JSON.parse(e.data),false)}catch{this.fail('联机数据异常，请双方刷新后重试。')}
    };
    channel.onopen=()=>{
      if(!this.active())return;
      clearTimeout(this.timer);
      this.stopCamera();
      o.last=Date.now();
      if(this.mode){conn.send(['mode',this.mode]);o.select(this.mode)}
      o.watch=setInterval(()=>{
        if(!this.active())return;
        if(Date.now()-o.last>20000)return this.fail('好友连接超时，请重新建房。');
        conn.send(['ping',performance.now(),'lan']);
      },1000);
    };
  }
}


  /* ===== src/online.js ===== */
// The host polls both sides and sends an ordered stream of fixed-step inputs.
// Only the host consumes key buffers. The guest renders its own simulation.
const NET_KEYS = ['up','down','left','right', ...COMBAT_ACTIONS];
const maskOf = obj => NET_KEYS.reduce((v,k,i) => obj[k] ? v | (1<<i) : v, 0);
const fromMask = n => Object.fromEntries(NET_KEYS.map((k,i) => [k, !!(n & (1<<i))]));
function packInput(p) {
  return [maskOf({...p.held, ...p}), maskOf(p.justPressed), maskOf(p.buffered),
    p.dirBufferX, p.dirJustPressedX, p.slidePair];
}
function unpackInput([held, pressed, buffered, dirBufferX, dirJustPressedX, slidePair]) {
  const keys = fromMask(held);
  return {...keys, held:keys, justPressed:fromMask(pressed), buffered:fromMask(buffered),
    dirBufferX, dirJustPressedX, slidePair, consume(){}, consumeDirBuffer(){}};
}

// A preview never modifies the confirmed game, plays audio or settles a KO.
// Keep references between fighters, attacks and effects intact, but share static data.
function cloneBattle(value, seen = new Map()) {
  if (!value || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);
  const out = value instanceof Set ? new Set() : Array.isArray(value) ? [] :
    Object.create(Object.getPrototypeOf(value));
  seen.set(value,out);
  if (value instanceof Set) {
    for (const item of value) out.add(cloneBattle(item,seen));
  } else {
    for (const key of Object.keys(value)) {
      out[key] = ['timelines','timeline','kit','config'].includes(key)
        ? value[key] : cloneBattle(value[key],seen);
    }
  }
  return out;
}

function battleDigest(game) {
  const w = game.world, m = game.match;
  const quant = n => Math.round(n * 1000);
  // Only stable values, never serialize owners, callbacks or the effect graph.
  const skillHash=p=>{
    const s=p.kitState||{}, a=s.action, clone=s.clone;
    const raw=JSON.stringify([p.playId,p.animCycle,p.sharkBoost,p.stats?.actualDamage,p.stats?.damagingHits,p.stats?.hitsLanded,p.lifeEpoch,p.meterUnits,p.energy,a?.victim,a?.riding,a?.combo,a?.goldGround,s.chain?.stage,s.chain?.queued,s.chain?.hit,s.chain?.fx.x,s.chain?.fx.y,s.chain?.fx.animTime,a?.gripped,s.susano,a?.finish,a?.ignited,s.finisher?.animTime,a?.canRelease,a?.caught?.slot,p.armorLevel,clone?.y,p.firedEventIdx,p.followGrabOwner?.slot,p.grabTimer,
      p.s1Stage2Timer,p.s2Stage2Timer,p.stats?.subsUsed,p.isInvuln,p.isSuperArmor,p.cancel,
      s.foxSlot,s.foxSubs,s.foxEpoch,s.markTimer,s.markedEnemy?.slot,s.ballTargetX,s.ballTargetY,
      s.currentClone?.animTime,s.comboClone?.state?.canSwap,s.comboClone?.animTime,
      s.lee,s.normal,s.markSlot,s.markEpoch,s.markTime,s.mark,s.lock,a?.pinBranch,a?.earlySlide,a?.resumed,a?.swapStart,a?.released,s.kunaiTarget,s.boost,s.charge,s.fire,s.follow,s.reserve,s.partner,
      s.spaceEligible,s.kamuiGrabTimer,s.inKamuiSpace,clone?.alive,clone?.facing,clone?.animTime,clone?.x,
      a?.index,a?.locked,a?.confirmed,a?.move?.anim]);
    let h=2166136261;
    for(let i=0;i<raw.length;i++)h=Math.imul(h^raw.charCodeAt(i),16777619);
    return h>>>0;
  };
  const fighter = p => [p.charId,p.hp,quant(p.baseX),quant(p.baseY),quant(p.airHeight),
    p.facing,p.ultPoints,p.attackState,p.hitState,quant(p.animTime),p.summonUsedCount,
    ...Object.values(p.cd).map(quant),skillHash(p)];
  let hash=2166136261;
  const add=n=>{hash=Math.imul(hash^(n|0),16777619)};
  const tag=t=>{for(let i=0;i<(t?.length||0);i++)add(t.charCodeAt(i))};
  for(const f of w.effects){
    tag(f.owner?.slot);tag(f.animName);add(f.facing);add(f.playId);add(f.firedEventIdx);
    add(quant(f.x));add(quant(f.y));add(quant(f.animTime));add(quant(f.state?.targetX));add(quant(f.state?.targetY));add(f.state?.detonated);add(f.state?.loops);add(f.ignited);
  }
  for(const h of w.hitboxes){
    tag(h.owner?.slot);tag(h.kind);tag(h.label);add(quant(h.elapsed));add(quant(h.duration));
    add(quant(h.x));add(quant(h.y));add(h.dmg);add(h.alive);
    for(const target of h.hitTargets||[])tag(target.slot);
  }
  return JSON.stringify([m.round,m.p1Idx,m.p2Idx,m.matchOver,m.pendingWinnerSlot,m.result?.reason,
    quant(w.roundTimer),w.isFighting,w.rng.state(),w.hitboxes.length,w.effects.length,hash>>>0,
    fighter(game.p1),fighter(game.p2),quant(m.roundEndingTimer||0),
    w.ultFinisher ? [quant(w.ultFinisher.elapsed),quant(w.ultFinisher.duration),!!w.ultFinisher.done] : null]);
}

// Compact the ordered series of presses separately from the final held state.
// A down/up pair between animation frames must still make it to the host.
function validateRemoteKeys(held,events) {
  if (!Number.isInteger(held) || held < 0 || held >= 1<<NET_KEYS.length ||
      !Array.isArray(events) || events.length>64 ||
      events.some(i=>!Number.isInteger(i) || !NET_KEYS[i])) throw Error('invalid keys');
}
function applyRemoteKeys(input,held,events) {
  for (const index of events) input._recordPress('p2',NET_KEYS[index]);
  const down = input.virtualHeld.p2;
  NET_KEYS.forEach((key,i) => {
    if (held & (1<<i)) down.add(key);
    else down.delete(key);
  });
}

function checkFrame(frame) {
  return Array.isArray(frame) && frame.length===6 &&
    frame.slice(0,3).every(n=>Number.isInteger(n) && n>=0 && n<(1<<NET_KEYS.length)) &&
    [-1,0,1].includes(frame[3]) && [-1,0,1].includes(frame[4]) &&
    (frame[5]===null || (typeof frame[5]==='string' && frame[5].length<40));
}

const DUEL_RELAY = 'wss://woxiao-duel-604.woxiao604.workers.dev';
const HK_RELAY = 'wss://47.83.157.171';
const P2P_ICE_SERVERS = [
  { urls: 'stun:stun.miwifi.com:3478' },
  { urls: 'stun:stun.chat.bilibili.com:3478' },
  { urls: 'stun:stun.qq.com:3478' },
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:stun.l.google.com:19302' },
];
const DUEL_RULES = 'hk36';
class OnlineDuel {
  constructor(game) {
    this.game = game;
    this.dialog = $('netDialog');
    this.endpoint=(location.protocol==='file:' && window.__TEST_RELAY__) || DUEL_RELAY;
    this.hkEndpoint=location.protocol==='file:' ? null : HK_RELAY;
    $('netRoute').querySelector?.('[value="hk"]')?.toggleAttribute('disabled',!this.hkEndpoint);
    this.lan = false;
    $('netRoute').value='auto';
    $('netRoute').disabled=!this.endpoint;
    this.events=[];
    this.pending=[];
    this.history=[];
    this.p2pPc=null;
    this.dc=null;
    this.p2pActive=false;
    this.p2pTrying=false;
    this.hadP2p=false;
    this.p2pGen=0;
    this.pendingIce=[];
    this.canSig=false;
    this.matchGen=0;
    this.enqueuedFrame=this.highestSeen=0;
    this.lastReliableReq=null;
    this.lastRepair=null;
    this.enqueuedPair=null;
    this.stepQueue=[];
    this.futureSteps=new Map();
    this.futureKeys=new Map();
    this.keyQueue=[];
    this.usedSeq=this.keyTick=0;
    game.input.consumeRemote=()=>this._consumeKeys();
    this.reliableSeq=0;
    this.gapSince=null;
    this.fullHistory=[];
    this.keyHistory=[];
    this.guestAccum=0;
    this.lastReqAt=-Infinity;
    this.lastKeyResend=-Infinity;
    this.kaTick=0;
    this._flushScheduled=false;
    game.input.onReset = () => {
      this.events.length=0;
      if(!this.recovering){this.keyQueue.length=0;this.lastEdge=null;this.usedSeq=this.ack;}
    };
    game.input.onLocalChange = () => {
      if (this.guest && this.connected && !this.recovering && game.screen==='battle') this._scheduleSendControls();
    };
    game.input.onLocalPress = action => {
      if (!this.guest || !this.connected || this.recovering || game.screen!=='battle') return;
      const index=NET_KEYS.indexOf(action);
      if (index>=0 && this.events.length<64) {
        this.events.push(index);
        this._scheduleSendControls();
      }
    };
    $('netInvite').onclick = async () => {
      const url = new URL(location.href);
      url.search='';
      const route=$('netRoute').value;
      if(['lan','auto','hk'].includes(route))url.searchParams.set('v','hk36');
      url.hash=(route==='relay'?'room':route)+'='+$('netCode').value;
      try {
        await navigator.clipboard.writeText(url.href);
        $('netStatus').textContent='邀请链接已复制，发给好友即可。';
      } catch { $('netStatus').textContent=url.href; }
    };
    window.addEventListener('hashchange',()=>this.openInvite());

    $('netOpen').onclick = () => {
      game.assets.unlockAudio();
      routeChanged();
      this.dialog.showModal();
    };
    const routeChanged = () => {
      this.pendingComponent=null;
      const local=$('netRoute').value==='scan',lan=$('netRoute').value==='lan';
      const hk=$('netRoute').value==='hk',smart=hk||$('netRoute').value==='auto';
      $('netCode').inputMode=lan||smart?'numeric':'text';
      $('netCode').placeholder=lan||smart?'8 位数字房间码':'好友的 8 位房间码';
      this.dialog.classList.toggle('lan-choice',local);
      $('netJoin').textContent=local?'扫码加入':'加入房间';
      $('netStatus').textContent=hk?'香港配对，优先直连。好友可用智能联机输入同一个房间码。':smart?'双方选智能联机，输入 8 位数字。优先直连，连不上自动走中继。':local?'同一 Wi-Fi 下，房主建房，好友点扫码加入。':lan?'同一 Wi-Fi 或热点，联网输码配对，对战走局域网。':'两边选择相同线路，请保持页面在前台。';
    };
    $('netRoute').onchange=routeChanged;
    $('netOne').onclick = () => this.connect('1v1_pvp');
    $('netThree').onclick = () => this.connect('3v3_pvp');
    $('netJoin').onclick = () => {
      if ($('netCode').readOnly) { $('netCode').select(); return; }
      this.connect(null);
    };
    $('netClose').onclick = () => this.leave();
    $('netJoin').addEventListener('pointerdown',()=>game.assets.unlockAudio());
    this.dialog.oncancel = () => this.leave();
    $('netExit').onclick = () => game.goTitle();
    $('selectScreen').addEventListener('click', e => {
      if (this.connected && this.conn?.open && e.composedPath().some(el => this.cols.includes(el)) && !this.locked) this.share();
    });
    window.addEventListener('pagehide', () => { if (this.peer) game.goTitle(); });
  }
  openInvite() {
    const invite=location.hash.match(/^#(room|direct|lan|auto|hk)=([a-f0-9]{8})$/i);
    if (!invite || this.peer || this.game.screen!=='title') return;
    $('netCode').value=invite[2];
    const route=invite[1].toLowerCase();
    $('netRoute').value=route==='room'?'relay':route;
    $('netRoute').onchange();
    $('netStatus').textContent='好友邀请已填入，点击加入房间。';
    if (!this.dialog.open) this.dialog.showModal();
  }
  _scheduleSendControls() {
    if (this._flushScheduled || typeof queueMicrotask!=='function' || typeof window.requestAnimationFrame!=='function') return;
    this._flushScheduled=true;
    queueMicrotask(()=>{
      this._flushScheduled=false;
      if (this.guest && this.connected && !this.recovering && this.game.screen==='battle') this.sendControls();
    });
  }
  closeP2P() {
    this.p2pGen=(this.p2pGen||0)+1;
    clearTimeout(this.p2pTimer);
    this.p2pTimer=null;
    this.p2pActive=false;
    this.p2pTrying=false;
    this.dropP2p=null;
    this.pendingIce=[];
    const dc=this.dc; this.dc=null;
    const pc=this.p2pPc; this.p2pPc=null;
    if (dc) {
      dc.onopen=dc.onclose=dc.onerror=dc.onmessage=null;
      try { dc.close(); } catch {}
    }
    if (pc) {
      pc.onicecandidate=pc.ondatachannel=pc.onconnectionstatechange=pc.oniceconnectionstatechange=null;
      try { pc.close(); } catch {}
    }
  }
  startP2P(wsSend) {
    if (typeof RTCPeerConnection!=='function') return;
    this.closeP2P();
    const gen=++this.p2pGen;
    this.p2pTrying=true;
    if (this.game.screen==='select') this.label();
    let pc;
    try {
      pc=this.p2pPc=new RTCPeerConnection({ iceServers: P2P_ICE_SERVERS });
    } catch {
      this.p2pTrying=false;
      if (this.game.screen==='select') this.label();
      return;
    }
    const active=()=>this.p2pGen===gen && this.p2pPc===pc && this.connected;
    const dropP2p=()=>{
      if (!active()) return;
      const wasActive=this.p2pActive;
      this.closeP2P();
      if (this.game.screen==='select') this.label();
      if (wasActive && !this.guest && this.game.screen==='battle' && !this.recovering && !this.game.match.matchOver) {
        this._sendStepBatch(Math.max(0,this.frame-12),true);
      }
      if (wasActive && this.game.screen==='battle' && this.conn?.open) {
        if (this.guest && !this.recovering) {
          this._replayKeys();
          this.sendControls();
        }
        this.conn.send(['ping',performance.now(),'relay']);
      }
    };
    this.dropP2p=dropP2p;
    const bindDc=ch=>{
      if (!active()) return;
      this.dc=ch;
      ch.onopen=()=>{
        if (!active()) return;
        clearTimeout(this.p2pTimer);
        this.lastDirect=Date.now();
        this.p2pActive=true;
        this.hadP2p=true;
        this.p2pTrying=false;
        if (this.game.screen==='select') this.label();
        try { ch.send(JSON.stringify(['ping',performance.now(),'p2p'])); } catch {}
      };
      ch.onclose=dropP2p;
      ch.onerror=dropP2p;
      ch.onmessage=e=>{
        if (!active() || typeof e.data!=='string') return;
        this.lastDirect=this.last=Date.now();
        try { this.receive(JSON.parse(e.data),true); }
        catch(err) { console.warn('P2P消息错误',err); dropP2p(); }
      };
    };
    pc.onicecandidate=e=>{
      if (active() && e.candidate) wsSend(['sig','ice',e.candidate.toJSON()]);
    };
    pc.onconnectionstatechange=()=>{
      if (active() && (['failed','closed'].includes(pc.connectionState) || (this.p2pActive && pc.connectionState==='disconnected'))) dropP2p();
    };
    pc.oniceconnectionstatechange=()=>{
      if (active() && pc.iceConnectionState==='failed') dropP2p();
    };
    this.p2pTimer=setTimeout(()=>{
      if (active() && !this.p2pActive) dropP2p();
    },6000);
    if (!this.guest) {
      try { bindDc(pc.createDataChannel('duel-udp',{ ordered:false, maxRetransmits:0 })); }
      catch { return dropP2p(); }
      Promise.resolve().then(()=>pc.createOffer())
        .then(offer=>active()?pc.setLocalDescription(offer):null)
        .then(()=>{ if (active() && pc.localDescription) wsSend(['sig','offer',pc.localDescription.toJSON()]); })
        .catch(dropP2p);
    } else {
      pc.ondatachannel=e=>{ if (active()) bindDc(e.channel); };
    }
  }
  handleSig(kind,payload,wsSend) {
    const pc=this.p2pPc, gen=this.p2pGen;
    if (!pc || !this.canSig || !payload) return;
    const active=()=>this.p2pGen===gen && this.p2pPc===pc && this.connected;
    const flushIce=async ()=>{
      while (active() && pc.remoteDescription && this.pendingIce.length) {
        try { await pc.addIceCandidate(this.pendingIce.shift()); } catch {}
      }
    };
    if (kind==='offer' && this.guest) {
      pc.setRemoteDescription(payload)
        .then(()=>flushIce())
        .then(()=>active()?pc.createAnswer():null)
        .then(ans=>ans && active()?pc.setLocalDescription(ans):null)
        .then(()=>{ if (active() && pc.localDescription) wsSend(['sig','answer',pc.localDescription.toJSON()]); })
        .catch(()=>{ if (active()) this.closeP2P(); });
    } else if (kind==='answer' && !this.guest) {
      pc.setRemoteDescription(payload)
        .then(()=>flushIce())
        .catch(()=>{ if (active()) this.closeP2P(); });
    } else if (kind==='ice') {
      if (pc.remoteDescription) pc.addIceCandidate(payload).catch(()=>{});
      else if (this.pendingIce.length<64) this.pendingIce.push(payload);
    }
  }
  leave() {
    this.pendingComponent=null;
    if (this.savedStage) this.game.stageId = this.savedStage;
    this.savedStage = this.peerPick = null;
    if (this.savedOpponent) {
      Object.assign(this.game.selection, this.savedOpponent);
      this.savedOpponent = null;
    }
    const peer = this.peer;
    if (this.lan && peer) {
      if(peer.byCode && peer.mode)$('netCode').value='';
      peer.stopCamera();
      $('lanScan').onclick=$('lanCopy').onclick=$('lanPaste').onclick=null;
    }
    const notify = this.conn?.open;
    if (notify) this.conn.send(['bye']);
    this.closeP2P();
    this.canSig=false;
    this.hadP2p=false;
    this.remoteId=null;
    this.recovering=false;
    this.pending=[];
    this.history=[];
    this.fullHistory=[];
    this.keyHistory=[];
    this.stepQueue=[];
    this.futureKeys.clear();
    this.keyQueue.length=0;this.lastEdge=null;
    this.usedSeq=this.keyTick=0;
    this.gapSince=null;
    this.futureSteps.clear();
    this.enqueuedFrame=this.highestSeen=0;
    this.lastReliableReq=null;
    this.lastRepair=null;
    this.enqueuedPair=null;
    this.guestAccum=0;
    this.lastReqAt=-Infinity;
    this.lastKeyResend=-Infinity;
    this.kaTick=0;
    this.lan = false;
    this.dialog.classList?.remove('lan-pairing');
    $('netInvite').hidden=true;
    $('btnResultSelect').disabled=false;
    $('btnResultRematch').disabled=false;
    $('btnResultRematch').textContent='再来一局';
    this.peer = this.conn = null;
    this.game.input.remoteP2 = false;
    $('netRoute').disabled=!this.endpoint;
    this.events.length=0;
    this.connected = this.guest = this.locked = this.otherReady = false;
    this.previous = 0;
    clearTimeout(this.retryTimer);
    clearInterval(this.watch);
    if (notify) setTimeout(()=>peer.destroy(),180);
    else peer?.destroy();
    $('netCode').readOnly = false;
    $('netJoin').textContent = $('netRoute').value==='scan'?'扫码加入':'加入房间';
    this.dialog.close();
    document.body.classList.remove('netplay');
    document.querySelectorAll('.select-col').forEach(el => el.inert = false);
    $('btnStartDuel').disabled = false;
    $('btnStartDuel').textContent = '进入决斗场！';
    $('netInfo').textContent = '全角色 · 全通灵开放';
  }
  fail(reason) {
    this.game.goTitle();
    $('netStatus').textContent = reason;
    this.dialog.showModal();
  }
  // Smart codes 00–29 use Cloudflare, 30–49 use HK. Reject retired codes before dialing.
  roomEndpoint(code) {
    const n=Number(code);
    return n>=50000000 ? null : n>=30000000 ? this.hkEndpoint : this.endpoint;
  }
  connectRelay(mode,code,endpoint,smart=false,onlyHK=false) {
    const host=!!mode;
    const key=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
    const candidates=new Set();
    const cancelRace=()=>{
      clearTimeout(peer.raceTimer);
      clearTimeout(peer.backupTimer);
      for(const ws of candidates)ws.close();
      candidates.clear();
    };
    const peer=this.peer={destroy:()=>{
      cancelRace();
      clearTimeout(peer.retry);
      peer.socket?.close();
    }};
    let retries=0, opened=false, created=false;
    const roomId=digits=>smart?(0xb0000000+Number(digits)).toString(16):digits;
    let legacySig=false;
    const explain=()=>{
      if(this.connected) return '好友掉线超过 20 秒，请重新建房。';
      if(created) return '房间等待已满 5 分钟，请重新创建。';
      if(endpoint===HK_RELAY)return '香港线路暂时无法连接，双方可改选同一条备用线路重新建房。';
      if(opened) return '已连接中继，但没收到房间确认。请双方刷新后重试。';
      if(smart)return '无法连接房间服务。换网络重试，或在同一热点下选「局域网互扫」。';
      return '当前网络连不上公网中继。请双方切换到同一条备用线路后重新建房。';
    };
    const fail=msg=>{if(this.peer===peer)this.fail(msg)};
    const lost=()=>{
      this.lastRepair=null;
      this.closeP2P();
      if (this.game.screen!=='battle') return fail('好友断开了连接，请重新建房。');
      this.recovering=true;
      this.gapSince=null;
      this.game.input.clearAll();
      this.status('网络中断 · 正在重连',true);
    };
    const showCode=()=>{
      created=true;
      $('netCode').value=code.toUpperCase();
      $('netInvite').hidden=location.protocol!=='https:';
      $('netStatus').textContent=(endpoint===HK_RELAY?'香港 · ':'')+'房间码 '+code.toUpperCase()+' · 等待好友加入';
    };
    const dial=(winner=null)=>{
      if (this.peer!==peer) return;
      let socket;
      try {
        socket=peer.socket=winner||new WebSocket(endpoint+'/v3/'+roomId(code)+'/'+(host?'host':'guest'));
        peer.hk=endpoint===HK_RELAY;
        peer.dialAt=Date.now();
      } catch {
        return fail('浏览器无法启动 WebSocket，请用系统浏览器打开。');
      }
      if (!this.connected) $('netStatus').textContent='正在连接公网信令…'+(retries?' 第 '+retries+' 次重试':'');
      const active=()=>this.peer===peer && peer.socket===socket;
      const conn=this.conn={
        get open(){return socket.readyState===1},
        dataChannel:socket,
        send:msg=>{
          if(!active()||!conn.open)return;
          // Older relays forward ready messages but have no dedicated signaling opcode.
          if(legacySig && msg[0]==='sig'){
            const packet=JSON.stringify(['ready','rtc',msg[1],msg[2]]);
            if(new TextEncoder().encode(packet).length<=4096)socket.send(packet);
          }else socket.send(JSON.stringify(msg));
        },
        close:()=>{this.closeP2P();socket.close()}
      };
      socket.onopen=()=>{
        if(!active())return;
        opened=true;
        if (!this.connected) $('netStatus').textContent=host?'已连接，正在创建房间…':'已连接，正在核对房间码…';
        conn.send(['hello',key,this.connected,'p2p']);
      };
      socket.onclose=()=>{
        if(!active())return;
        if(this.connected)lost();
        if(this.peer!==peer)return;
        if(created && !this.connected)return fail('等待时房间连接已中断，请重新建房。');
        if(!this.connected && ++retries>2)return fail(explain());
        peer.retry=setTimeout(dial,this.connected?350:900);
      };
      socket.onmessage=event=>{
        if(!active())return;
        try{
          const msg=JSON.parse(event.data);
          if(smart && msg[0]==='ready' && msg[1]==='rtc'){
            if(legacySig)this.handleSig(msg[2],msg[3],m=>conn.send(m));
            return;
          }
          this.last=Date.now();
          switch(msg[0]){
            case 'error':
              return fail(({busy:'房间已满或房间码被占用。',missing:'房间不存在或已关闭。'})[msg[1]]||'连接被拒绝，请重新建房。');
            case 'created':return showCode();
            case 'paired':
              legacySig=smart && msg[1]!=='sig';
              this.canSig=legacySig || msg[1]==='sig';
              if(host){conn.send(['mode',mode]);this.select(mode)}
              if(this.canSig && host) this.startP2P(m=>conn.send(m));
              return;
            case 'waiting':return;
            case 'lost':return lost();
            case 'back':
              this.closeP2P();
              legacySig=smart && msg[1]!=='sig';
              this.canSig=legacySig || msg[1]==='sig';
              this.recovering=true;
              if(!host) {
                this.flushStepQueue();
                this.futureSteps.clear();
                this.gapSince=null;
                conn.send(['resume',this.frame]);
              }
              // Keep recovery on one ordered stream until the digest is confirmed.
              return;
            case 'sig':
              if(this.canSig) this.handleSig(msg[1],msg[2],m=>conn.send(m));
              return;
            default:this.receive(msg,false);
          }
        }catch(err){console.warn('联机消息错误',err);fail('数据校验失败，请双方刷新后重试。')}
      };
      if(winner)showCode();
    };
    // Publish only a confirmed room. Its high digit pins joins and reconnects to the winner.
    const race=()=>{
      if(this.peer!==peer)return;
      $('netStatus').textContent=retries?'正在重新连接房间服务…':'正在自动选线并创建房间…';
      const retry=()=>{
        cancelRace();
        peer.retry=setTimeout(race,Math.min(5000,800*++retries));
      };
      const launch=(ep,start,count)=>{
        const digits=String((Number(code)+retries)%count+start).padStart(8,'0');
        let ws;
        try { ws=new WebSocket(ep+'/v3/'+roomId(digits)+'/host'); } catch { return; }
        candidates.add(ws);
        const active=()=>this.peer===peer && candidates.has(ws);
        ws.onopen=()=>{if(active())ws.send(JSON.stringify(['hello',key,false,'p2p']))};
        ws.onclose=()=>{
          if(!active())return;
          candidates.delete(ws);
          if(!candidates.size){
            if(onlyHK)return retries ? fail(explain()) : retry();
            if(peer.backupTimer)return backups();
            retry();
          }
        };
        ws.onmessage=event=>{
          if(!active())return;
          let reply;
          try{reply=JSON.parse(event.data)}catch{}
          if(reply?.[0]!=='created'){ws.close();return}
          candidates.delete(ws);
          cancelRace();
          endpoint=ep;
          code=digits;
          opened=true;
          this.last=Date.now();
          dial(ws);
        };
      };
      const backups=()=>{
        clearTimeout(peer.backupTimer);
        peer.backupTimer=null;
        if(this.peer!==peer || created)return;
        $('netStatus').textContent='正在尝试备用线路…';
        launch(this.endpoint,0,30000000);
        if(!candidates.size)fail('浏览器无法启动 WebSocket，请用系统浏览器打开。');
      };
      // A second HK-only handshake shares the original 12 s budget. Use a
      // fresh, still unpublished code if the first acknowledgement was lost.
      if(onlyHK){
        const remaining=12000-(Date.now()-this.last);
        if(remaining<=0)return fail(explain());
        peer.raceTimer=setTimeout(retries?()=>fail(explain()):retry,retries?remaining:5000);
      }else peer.raceTimer=setTimeout(retry,30000);
      if(this.hkEndpoint){
        $('netStatus').textContent=retries?'正在重新连接中国香港…':'正在连接中国香港…';
        launch(this.hkEndpoint,30000000,20000000);
        if(onlyHK){if(!candidates.size)fail(explain());return}
        if(candidates.size){peer.backupTimer=setTimeout(backups,800);return}
      }
      backups();
    };
    this.last=Date.now();
    this.watch=setInterval(()=>{
      const age=Date.now()-this.last;
      if(age>(!this.connected && created ? 300000 : this.connected ? 20000 : smart && host && !onlyHK ? 30000 : 12000))
        return fail(explain());
      if(smart && host && !onlyHK && !created && age>5000 && !retries)$('netStatus').textContent='仍在连接房间服务，请稍候…';
      // Retry a guest handshake only before hello. Never rejoin an already
      // registered seat as a new guest, or extend the original join deadline.
      const stalledJoin=!host && !opened && !this.connected && retries===0;
      if((this.recovering || stalledJoin) && peer.socket?.readyState===0 && Date.now()-peer.dialAt>=5000){
        if(stalledJoin)retries++;
        const stale=peer.socket;
        peer.socket=null;
        stale.close();
        dial();
      }
      if(!this.connected||this.recovering)return;
      // Mobile networks can silently blackhole UDP while the channel still reports open.
      if(this.p2pActive && Date.now()-this.lastDirect>2400)this.dropP2p?.();
      // Don't spend the recovery window waiting for the WebSocket close handshake.
      if(peer.socket?.readyState===2 || (age>4500 && this.conn?.open)){
        const stale=peer.socket;
        peer.socket=null;
        stale.close();
        lost();
        if(this.peer===peer)dial();
        return;
      }
      if(this.p2pActive && this.dc?.readyState==='open'){
        try { this.dc.send(JSON.stringify(['ping',performance.now(),'p2p'])); } catch {}
        if(++this.kaTick%10===0) this.conn?.send(['ping',0,'ka']);
      } else {
        this.conn?.send(['ping',performance.now(),'relay']);
      }
      if(age>1800)this.status('网络波动 · 等待好友',true);
    },1000);
    if(smart && host)race();else dial();
  }
  connect(mode,attempt=0) {
    const route=$('netRoute').value;
    if((route==='scan'&&!window.LanQR)||(route==='direct'&&!window.Peer)){
      const scan=route==='scan',pending=this.pendingComponent={};
      const label=scan?'扫码组件':'备用直连组件';
      $('netStatus').textContent='正在加载'+label+'…';
      const current=()=>this.pendingComponent===pending&&this.dialog.open&&$('netRoute').value===route;
      loadComponent(scan?'vendor/lan-qr.js':'vendor/peerjs.min.js',
        ()=>scan?!!window.LanQR:!!window.Peer,label).then(()=>{
          if(current())this.connect(mode,attempt);
        },err=>{if(current())$('netStatus').textContent=err.message});
      return;
    }
    if ($('netRoute').value==='scan') {
      this.leave();
      this.dialog.showModal();
      this.lan=true;
      this.guest=!mode;
      this.dialog.classList.add('lan-pairing');
      this.peer=new PhoneDuel(this,mode);
      this.peer.begin();
      return;
    }
    const lan=$('netRoute').value==='lan';
    const hk=$('netRoute').value==='hk',smart=hk||$('netRoute').value==='auto';
    const random=mode?crypto.getRandomValues(new Uint32Array(1))[0]:0;
    const code=mode?(lan||smart?String(random%100000000):random.toString(16)).padStart(8,'0')
                   :$('netCode').value.trim().toLowerCase();
    if((lan||smart) && !/^\d{8}$/.test(code)){
      $('netStatus').textContent='请输入 8 位数字房间码。';
      return;
    }
    if(smart && !mode && !this.roomEndpoint(code)){
      $('netStatus').textContent='该房间码已停用或当前版本不支持，请双方刷新网页版后重新建房。';
      return;
    }
    if(hk && (!this.hkEndpoint || (!mode && this.roomEndpoint(code)!==this.hkEndpoint))){
      $('netStatus').textContent='请用网页版的智能联机加入该房间。';
      return;
    }
    if (!/^[a-f0-9]{8}$/.test(code)) {
      $('netStatus').textContent = '请输入 8 位房间码。';
      return;
    }
    this.leave();
    this.dialog.showModal();
    $('netStatus').textContent = '正在连接…';
    $('netCode').value = mode ? '' : code;
    $('netCode').readOnly = !!mode;
    $('netJoin').textContent = mode ? '选中房间码' : '加入房间';
    this.guest = !mode;
    $('netRoute').disabled=true;
    if(lan){
      this.lan=true;
      this.peer=new PhoneDuel(this,mode);
      this.peer.begin(code);
      return;
    }
    if(smart)return this.connectRelay(mode,code,mode ? this.hkEndpoint || this.endpoint : this.roomEndpoint(code),true,hk);
    if($('netRoute').value==='relay') return this.connectRelay(mode,code,this.endpoint);
    if (!window.Peer) return this.fail('直连组件未加载，请刷新后重试。');
    const id = 'duel-v2-' + code;
    const peer = this.peer = new Peer(mode ? id : 'guest-' + crypto.getRandomValues(new Uint32Array(3)).join('-'), {
      config: { iceServers: P2P_ICE_SERVERS }
    });
    const fail = msg => { if (this.peer === peer) this.fail(msg); };
    const bind = c => {
      if (this.conn || peer !== this.peer || (this.remoteId && c.peer !== this.remoteId)) {
        c.close(); return;
      }
      this.conn = c;
      const lost = () => {
        if (peer !== this.peer || this.conn !== c) return;
        this.conn = null;
        if (!this.connected || this.game.screen !== 'battle') return fail('好友已离开或连接中断。');
        this.recovering = true;
        this.game.input.clearAll();
        this.status('连接中断 · 正在重连',true);
        if (this.guest) this.retryAt = Date.now()+700;
      };
      c.on('close', lost);
      c.on('error', lost);
      c.on('open', () => {
        if (peer !== this.peer || this.conn !== c) return;
        this.remoteId = c.peer;
        if (this.recovering) {
          if (this.guest) { this.flushStepQueue(); c.send(['resume',this.frame]); }
          return;
        }
        this.last = Date.now();
        if (mode) {
          c.send(['mode',mode]);
          this.select(mode);
        }
      });
      c.on('data', data => {
        if (peer !== this.peer || this.conn !== c) return;
        this.last = Date.now();
        try { this.receive(data,false); } catch (err) {
          console.warn('联机数据错误',err);
          fail('双方版本或数据不一致，请重新建房。');
        }
      });
    };
    const dial = () => bind(peer.connect(id,{reliable:true,serialization:'json'}));
    peer.on('connection', c => mode ? bind(c) : c.close());
    peer.on('disconnected',()=>{
      if (peer===this.peer && this.connected && !peer.destroyed) {
        setTimeout(()=>{if(peer===this.peer && peer.disconnected && !peer.destroyed) peer.reconnect()},1500);
      }
    });
    peer.on('error', e => {
      if (peer !== this.peer) return;
      if (!this.connected && !this.conn && attempt<2 &&
          ['network','server-error','socket-error','socket-closed'].includes(e.type)) {
        clearInterval(this.watch);
        clearTimeout(this.retryTimer);
        $('netStatus').textContent='信令连接中断，正在重试（'+(attempt+1)+'/2）';
        this.retryTimer=setTimeout(()=>{
          if (peer===this.peer && !this.connected) this.connect(mode,attempt+1);
        },1200*(attempt+1));
        return;
      }
      if (this.recovering && e.type==='peer-unavailable') {
        if (!this.conn?.open) {
          const stale=this.conn;
          this.conn=null;
          stale?.close();
          this.retryAt=Date.now()+1200;
        }
        return;
      }
      if (this.connected && this.conn?.open) return;
      fail(e.type === 'peer-unavailable' ? '房间不存在或已关闭。' : '连接失败，请检查网络后重试。');
    });
    peer.on('open', () => {
      if (this.peer !== peer) return;
      if (!mode) dial();
      else {
        $('netStatus').textContent = '房间码 ' + code.toUpperCase() + ' · 等待好友加入';
        $('netCode').value = code.toUpperCase();
        $('netInvite').hidden = location.protocol !== 'https:';
      }
    });
    this.last = Date.now();
    this.watch = setInterval(() => {
      const age = Date.now()-this.last;
      if (age > (this.connected ? 20000 : mode ? 300000 : 25000))
        return fail('连接超时，请重新建房或更换网络。');
      if (!this.connected) return;
      if (this.recovering) {
        if (this.guest && !this.conn && Date.now()>=this.retryAt && !peer.disconnected) dial();
        return;
      }
      if (this.conn?.open) this.conn.send(['ping',performance.now(),'p2p']);
      if (age>1800) this.status('网络波动 · 等待好友',true);
    },1000);
  }
  select(mode) {
    this.drawn=false;
    if(this.game.features)this.game.features.flags=0;
    if (!['1v1_pvp','3v3_pvp'].includes(mode)) throw Error();
    this.connected = true;
    this.game.arena?.resetSeries();
    $('btnResultSelect').disabled=false;
    this.status('已连接');
    this.game.input.remoteP2 = true;
    this.dialog.close();
    document.body.classList.add('netplay');
    // Restore the local offline opponent after a guest leaves.
    const remote = this.guest ? 'p1' : 'p2';
    this.savedOpponent = Object.fromEntries(Object.entries(this.game.selection).filter(([k]) => k.startsWith(remote)));
    this.peerPick = null;
    this.roomRevision = this.guest ? null : crypto.getRandomValues(new Uint32Array(1))[0] + 1;
    this.loadedKey = null;
    if (this.guest) this.savedStage = this.game.stageId;
    this.game.goSelect(mode);
    this.cols = [...document.querySelectorAll('.select-col')];
    this.cols[this.guest ? 0 : 1].inert = true;
    this.game.ui._updateStartLabel(this.game);
    this.share();
    this.label();
  }
  label() {
    const link = this.lan ? ' · 局域网' : this.p2pActive ? ' · P2P直连' : this.p2pTrying ? ' · 尝试直连' : this.peer?.hk ? ' · 香港中继' : this.peer?.socket ? ' · 中继' : '';
    $('netInfo').textContent = this.game.mode.slice(0,3) + (this.guest ? ' · 你是 2P（右）' : ' · 你是 1P（左）') +
      link + (this.otherReady ? ' · 对方已准备' : ' · 对方选人中');
    $('p2ColTitle').textContent = '2P 出战阵容';
  }
  lineup(side) {
    const s = this.game.selection, squad = s[side+'Squad'];
    return [squad, squad.map(id => this.game.scrollFor(side,id)), s[side+'SummonQueue']];
  }
  matchKey() {
    return JSON.stringify([DUEL_RULES,this.game.mode,this.game.stageId,this.game.arena?.best||1,this.lineup('p1'),this.lineup('p2')]);
  }
  share() {
    const [squad,scrolls,summons] = this.lineup(this.guest ? 'p2' : 'p1');
    this.conn.send(['pick',squad,scrolls[0],summons,scrolls,[DUEL_RULES,this.game.stageId,this.game.arena?.best||1,this.game.features?.flags||0]]);
    this.label();
  }
  withdraw(){
    if(!this.conn?.open||this.game.screen!=='select')return;
    this.conn.send(['ready','withdraw',this.roomRevision]);
    this.unlockSelection();
  }
  unlockSelection(){
    this.drawn=false;this.locked=this.otherReady=false;this.loadedKey=null;
    this.cols[this.guest?1:0].inert=false;
    $('btnStartDuel').disabled=false;
    $('btnStartDuel').textContent='准备就绪';
    $('stagePick').disabled=this.guest;
    this.label();
  }
  assetsReady() {
    const g=this.game;
    return g.assets.battleReport && g.assets.battleKey===JSON.stringify(g.battlePlan());
  }
  ready() {
    if (this.locked || !this.conn?.open || !this.assetsReady()) return;
    this.share();
    this.locked = true;
    this.cols[this.guest ? 1 : 0].inert = true;
    $('btnStartDuel').disabled = true;
    $('btnStartDuel').textContent = '等待开战…';
    $('stagePick').disabled = true;
    this.conn.send(['ready',DUEL_RULES,JSON.stringify(this.lineup(this.guest ? 'p2' : 'p1')),this.roomRevision]);
    this.begin();
  }
  begin() {
    if (!this.locked || !this.otherReady || this.game.screen !== 'select' || !this.assetsReady()) return;
    if(!this.drawn&&this.game.features?.flags){
      this.drawn=true;
      this.game.features.draw(this.roomRevision);
      this.game.ui._renderSelectScreen(this.game);
      if(!this.assetsReady())return;
    }
    const key = this.matchKey();
    if (this.guest) {
      if(this.loadedKey===key)return;
      this.loadedKey = key;
      this.conn.send(['ready','loaded',this.roomRevision,key]);
      return;
    }
    if (!this.loadedKey) return;
    if (this.loadedKey !== key) return this.fail('开战清单不一致，请重新建房。');
    this.conn.send(['start',key,this.roomRevision]);
    this.matchGen = this.roomRevision - 1;
    this.start();
  }
  status(text,warn=false) {
    $('netStats').textContent = text;
    $('netStats').classList.toggle('warn',warn);
  }
  start() {
    this.matchGen = (this.matchGen || 0) + 1;
    this.highestSeen=0;
    this.lastReliableReq=null;
    this.lastRepair=null;
    this.redraft=this.remoteDraft=this.pendingDraft=false;
    this.peerEnded=false;
    this.pendingAgain=null;
    this.frame = this.enqueuedFrame = this.seq = this.ack = this.previous = 0;
    this.lastHeld=this.lastKeys=this.guestAccum=0;
    this.directStallAt=null;
    this.lastReqAt=this.lastKeyResend=-Infinity;
    this.history = [];
    this.fullHistory = [];
    this.keyHistory = [];
    this.reliableSeq=0;
    this.futureKeys.clear();
    this.keyQueue.length=0;this.lastEdge=null;
    this.usedSeq=this.keyTick=0;
    this.gapSince=null;
    this.stepQueue = [];
    this.futureSteps.clear();
    this.pending = [];
    this.lastPair = this.enqueuedPair = null;
    this.hadP2p = this.p2pActive;
    this.wantsAgain = this.otherAgain = false;
    $('btnResultSelect').disabled=false;
    $('btnResultRematch').disabled = false;
    $('btnResultRematch').textContent = '再来一局';
    this.game.arena?.close();
    this.game.startMatch();
  }
  rematch(draft=false) {
    if (!this.conn?.open || this.recovering || this.wantsAgain || !this.game.match.matchOver) return;
    this.wantsAgain = true;
    this.redraft=!!draft||!!this.game.features?.flags;
    $('btnResultSelect').disabled=true;
    $('btnResultRematch').disabled = true;
    $('btnResultRematch').textContent = '等待好友确认';
    this.sendEndState();
    this.tryAgain();
  }
  scoreKey(){
    const a=this.game.arena;
    return a&&a.best>1?JSON.stringify([a.best,a.history.length,a.wins,a.draws,this.game.stageId]):null;
  }
  sendEndState() {
    if (!this.game.match.matchOver || !this.conn?.open || this.recovering) return;
    if (this.guest) this.conn.send(['again',this.matchGen,this.frame,'ended',this.scoreKey()]);
    if (this.wantsAgain) this.conn.send(['again',this.matchGen,this.frame,'want',this.scoreKey(),this.redraft]);
  }
  tryAgain() {
    if (!this.guest && this.game.match.matchOver && this.peerEnded && this.wantsAgain &&
        this.otherAgain && this.conn?.open && !this.recovering) {
      const draft=this.redraft||this.remoteDraft;
      this.conn.send(['restart',this.matchGen,this.frame,this.scoreKey(),draft]);
      this.nextDuel(draft);
    }
  }
  nextDuel(draft){
    if(!draft)return this.start();
    this.peerPick=null;
    this.roomRevision=this.guest?null:this.matchGen+1;
    this.peerEnded=this.otherAgain=this.wantsAgain=false;
    this.game.goSelect(this.game.mode);
    this.unlockSelection();
    this.share();
  }
  _requestMissingFrames() {
    const now = performance.now();
    if (this.recovering || !this.conn?.open) return;
    if (this.gapSince == null) this.gapSince=now;
    if (now-this.gapSince>5000) return this.fail('补帧超时，请重新建房。');
    if (now - this.lastReqAt < 60) return;
    this.lastReqAt = now;
    const reliable=this.canSig && this.conn?.open;
    if ((!reliable || now-this.gapSince<120) && this.p2pActive && this.dc?.readyState==='open') {
      try { this.dc.send(JSON.stringify(['req',this.matchGen,this.enqueuedFrame])); return; } catch {}
    }
    if (!reliable) return;
    const last=this.lastReliableReq;
    if (last?.frame===this.enqueuedFrame && now-last.time<250) return;
    this.lastReliableReq={frame:this.enqueuedFrame,time:now};
    this.conn.send(['req',this.enqueuedFrame,this.matchGen]);
  }
  _sendStepBatch(fromFrame, viaWs = false) {
    // A delayed retry can arrive while an ordered replay is still in flight.
    const prev = this.lastRepair;
    if (prev && prev.conn === this.conn && fromFrame >= prev.from && fromFrame < prev.through) return;
    if (fromFrame < this.frame-this.fullHistory.length) return this.fail('缺失帧过多，请重新建房。');
    // A 24-step limit on the reliable path can't keep up above 400 ms RTT.
    const reliable = viaWs || this.game.match.matchOver;
    const slice = this.fullHistory.filter(h => h.frame > fromFrame).slice(0, reliable ? 300 : 24);
    if (!slice.length) return;
    if (reliable) {
      this.lastRepair = {conn:this.conn, from:fromFrame, through:this.frame};
      for (let i = 0; i < slice.length; i++) {
        const h = slice[i];
        this.conn?.send(i === 0 ? ['step', h.frame, h.ack, h.pair[0], h.pair[1], h.digest] : h.msg);
      }
      return;
    }
    if (!this.p2pActive || this.dc?.readyState !== 'open') return;
    const batch = slice.map((h, i) => i === 0
      ? [h.frame, h.ack, h.pair[0], h.pair[1], h.digest]
      : [h.frame, h.ack, h.msg[3], h.msg[4], h.digest]);
    try { this.dc.send(JSON.stringify(['sb', this.matchGen, batch])); } catch {}
  }
  _enqueueStep(frame, ack, c, d, digest, allowGap) {
    if (this.game.match.matchOver) return;
    if (!Number.isInteger(frame) || frame < 1) throw Error('invalid step');
    if (frame <= this.enqueuedFrame) return;
    if (!Number.isInteger(ack) || ack < this.ack || ack > this.seq) throw Error('frame gap');
    if (c !== null && (!checkFrame(c) || !checkFrame(d))) throw Error('invalid step');
    // Even a full out-of-order buffer must remember how far to repair.
    if (frame-this.enqueuedFrame>300) return this.fail('缺失帧过多，请重新建房。');
    this.highestSeen=Math.max(this.highestSeen,frame);
    if (frame > this.enqueuedFrame + 1) {
      if (!allowGap && !this.hadP2p) throw Error('frame gap');
      if (this.futureSteps.size < 90) this.futureSteps.set(frame, { frame, ack, c, d, digest });
      this._requestMissingFrames();
      return;
    }
    let cur = { frame, ack, c, d, digest };
    while (cur) {
      const pair = cur.c === null ? this.enqueuedPair : [cur.c, cur.d];
      if (!pair) throw Error('missing frame');
      this.gapSince=null;
      this.enqueuedFrame = cur.frame;
      this.enqueuedPair = pair;
      if (cur.ack > this.ack) this.ack = cur.ack;
      while (this.pending.length && this.pending[0].seq <= this.ack) this.pending.shift();
      while (this.keyHistory.length && this.keyHistory[0][0] <= this.ack) this.keyHistory.shift();
      this.stepQueue.push({ frame: cur.frame, pair, digest: cur.digest });
      const nextNum = this.enqueuedFrame + 1;
      cur = this.futureSteps.get(nextNum) || null;
      if (cur) this.futureSteps.delete(nextNum);
    }
  }
  _applyQueuedStep(item) {
    const g = this.game;
    if (!item || g.match.matchOver) { this.stepQueue.length = 0; return false; }
    this.frame = item.frame;
    this.lastPair = item.pair;
    g._fixedStep(WORLD.FIXED_DT, item.pair.map(unpackInput));
    if (item.digest && item.digest !== battleDigest(g)) {
      this.lastDesync={matchGen:this.matchGen,frame:this.frame,round:g.match.round,
        expected:item.digest,actual:battleDigest(g),inputs:item.pair};
      this.fail('第 '+this.frame+' 帧状态不同步，请重新建房。');
      return false;
    }
    if (g.match.matchOver) {
      if (this.pendingAgain===this.frame){
        if(this.scoreKey()&&this.pendingScore!==this.scoreKey())return this.fail('系列赛比分不同，请重新建房。');
        this.remoteDraft=this.pendingDraft;this.otherAgain=true;
      }
      if (this.otherAgain) $('btnResultRematch').textContent='好友邀你再战';
      this.sendEndState();
    }
    return true;
  }
  flushStepQueue() {
    while (this.stepQueue.length) {
      if (!this._applyQueuedStep(this.stepQueue.shift())) break;
    }
  }
  guestTick(dt) {
    if (!this.guest || !this.connected || this.recovering || this.game.match.matchOver) return;
    const q = this.stepQueue;
    // Only the guest expects a continuous stream. Detect a silent channel
    // here instead of waiting several one-second heartbeat intervals.
    if (!q.length && this.p2pActive && this.canSig && this.conn?.open && this.dropP2p) {
      const now=performance.now();
      this.directStallAt ??= now;
      if (now-this.directStallAt>=500 && Date.now()-this.lastDirect>=500) {
        this.dropP2p();
        this.conn.send(['req',this.enqueuedFrame,this.matchGen]);
      }
    } else this.directStallAt=null;
    if (!q.length) {
      this.guestAccum = 0;
      if (this.highestSeen>this.enqueuedFrame) this._requestMissingFrames();
      return;
    }
    if (q.length === 1) {
      this.guestAccum = 0;
      this._applyQueuedStep(q.shift());
      return;
    }
    this.guestAccum = Math.min((this.guestAccum || 0) + dt, WORLD.FIXED_DT * 4);
    // Leave catch-up capacity at 30 and 20 Hz, without skipping simulation steps.
    const cadence = Math.round(dt / WORLD.FIXED_DT);
    const maxBurst = Math.min(5, Math.max(cadence+1, q.length > 12 ? 4 : q.length > 5 ? 3 : 2));
    let ran = 0;
    while (q.length && ran < maxBurst && (ran === 0 || this.guestAccum >= WORLD.FIXED_DT || q.length >= 2)) {
      if (this.guestAccum >= WORLD.FIXED_DT) this.guestAccum -= WORLD.FIXED_DT;
      if (!this._applyQueuedStep(q.shift())) break;
      ran++;
    }
  }
  receive([op,a,b,c,d,e], fromP2p = false) {
    const g = this.game;
    if(op==='ready'&&a==='emote'){
      if(this.connected)g.features?.receive(b,c);
      return;
    }
    if (op === 'bye') return this.fail('好友已离开房间。');
    if (op === 'mode' && this.guest && !this.connected) {
      this.select(a);
      if (this.canSig && this.conn?.open) this.startP2P(m => this.conn.send(m));
      return;
    }
    if (!this.connected) return;
    if (op==='resume' && !this.guest && this.recovering) {
      if (!Number.isInteger(a) || a>this.frame || a<this.frame-this.fullHistory.length)
        return this.fail('缺失帧过多，请重新建房。');
      const missing = this.fullHistory.filter(h => h.frame > a);
      for (let i = 0; i < missing.length; i++) {
        const h = missing[i];
        this.conn.send(i === 0 ? ['step', h.frame, h.ack, h.pair[0], h.pair[1], h.digest] : h.msg);
      }
      this.conn.send(['resumed',this.frame,battleDigest(g)]);
      this.recovering=false;
      if(this.canSig)this.startP2P(m=>this.conn.send(m));
      this.sendEndState();
      this.status('已恢复连接');
      return;
    }
    if (op==='resumed' && this.guest && this.recovering) {
      this.flushStepQueue();
      if (this.frame!==a || b!==battleDigest(g)) return this.fail('恢复校验失败，请重新建房。');
      this.recovering=false;
      if(this.canSig)this.startP2P(m=>this.conn.send(m));
      this._replayKeys();
      this.pending=[];
      this.futureSteps.clear();
      this.gapSince=null;
      this.sendEndState();
      this.status('已恢复连接');
      return;
    }
    if (op==='ping' && Number.isFinite(a)) {
      if (a === 0) { this.conn?.send(['pong', 0, 'ka']); return; }
      if (fromP2p && this.dc?.readyState === 'open') {
        try { this.dc.send(JSON.stringify(['pong', a, 'p2p'])); return; } catch {}
      }
      return this.conn.send(['pong', a, b || 'relay']);
    }
    if (op==='pong' && Number.isFinite(a)) {
      if (a === 0) return;
      const rtt = Math.max(0, Math.round(performance.now()-a));
      this.lastRtt=rtt;
      const tag = this.lan?'局域网':(fromP2p || b === 'p2p') ? 'P2P直连' : this.peer?.hk ? '香港中继' : '中继';
      this.status((this.guest?'2P':'1P')+' · '+tag+' · '+rtt+' ms',rtt>120);
      return;
    }
    if (g.screen === 'select') {
      if (op === 'pick' && !this.otherReady) {
        const r = g.rosterData, side = this.guest ? 'p1' : 'p2';
        const valid = (list,rows,key) => Array.isArray(list) && list.length===3 &&
          new Set(list).size===3 && list.every(v=>rows.some(row=>row[key]===v));
        if (!valid(a,r.characters,'id') || !valid(c,r.summons,'key')) throw Error();
        if (!Array.isArray(e) || e[0] !== DUEL_RULES) return this.fail('对战版本不同，请双方刷新后重新建房。');
        if (!r.stages.some(stage => stage.id === e[1])) return this.fail('地图版本不同，请刷新后重试。');
        this.peerRules=e[0];
        if (this.guest){
          g.stageId=e[1];
          if(g.features)g.features.flags=Number.isInteger(e[3])&&e[3]>=0&&e[3]<=31?e[3]:0;
          if(g.arena&&[1,3,5].includes(e[2]))g.arena.best=e[2];
        }
        const keys = d;
        if (!Array.isArray(keys) || keys.length !== a.length ||
            keys[0] !== b || !keys.every((key,i) => g.canEquipScroll(a[i],key))) throw Error();
        const scrolls = Object.fromEntries(keys.map((key,i) => [a[i],key]));
        Object.assign(g.selection,{[side+'Squad']:a,[side+'Scrolls']:scrolls,[side+'SummonQueue']:c,[side+'SummonKey']:c[0]});
        this.peerPick = JSON.stringify(this.lineup(side));
        g.ui._renderSelectScreen(g);
        this.label();
      }
      if(op==='ready'&&a==='withdraw'){this.unlockSelection();return}
      if (op === 'ready' && a === 'loaded') {
        if (this.guest || !this.locked || !this.otherReady || b !== this.roomRevision || typeof c !== 'string') return;
        this.loadedKey = c;
        return this.begin();
      }
      if (op === 'ready' && !this.otherReady) {
        if (this.guest) {
          if (!Number.isInteger(c) || c < 1 || c > 4294967296) return this.fail('房间版本异常，请重新建房。');
          this.roomRevision = c;
        }
        if (a !== DUEL_RULES || !this.peerPick || b !== this.peerPick) return this.fail('阵容或版本不一致，请双方刷新后重试。');
        this.otherReady = true; this.label(); this.begin();
      }
      if (op === 'start' && this.guest && this.locked && this.otherReady) {
        if (b !== this.roomRevision) return;
        if (!this.assetsReady() || a !== this.loadedKey || a !== this.matchKey()) return this.fail('开战清单不一致，请重新建房。');
        this.matchGen = b - 1;
        this.start();
      }
      return;
    }
    if (op==='again'&&g.screen!=='select') {
      if (a!==this.matchGen || !Number.isSafeInteger(b) || b<1) return;
      if (!g.match.matchOver) {
        if (this.guest && c==='want' && b===this.highestSeen) {this.pendingAgain=b;this.pendingScore=d;this.pendingDraft=e===true}
        return;
      }
      if (b!==this.frame) return;
      if(this.scoreKey()&&d!==this.scoreKey())return this.fail('系列赛比分不同，请重新建房。');
      if (!this.guest && c==='ended') this.peerEnded=true;
      else if (c==='want') {
        this.remoteDraft=e===true;this.otherAgain=true;
        if (!this.wantsAgain) $('btnResultRematch').textContent=this.remoteDraft?'同意换阵':'好友邀你再战';
      } else return;
      return this.tryAgain();
    }
    if (op==='restart' && this.guest && a===this.matchGen && b===this.frame &&
        g.match.matchOver && this.wantsAgain && this.otherAgain){
      if(this.scoreKey()&&c!==this.scoreKey())return this.fail('系列赛比分不同，请重新建房。');
      return this.nextDuel(d===true);
    }
    if (op==='keys' && !this.guest && Number.isSafeInteger(a) && a>this.ack) {
      this._acceptKeys(a,b,c,d);
      return;
    }
    if (op==='kb' && !this.guest && fromP2p && a===this.matchGen && Array.isArray(b) && b.length<=12) {
      for (const item of b) {
        if (!Array.isArray(item) || (item.length!==3&&item.length!==4)) continue;
        const [seq, held, ev] = item;
        if (Number.isSafeInteger(seq) && seq>this.ack) {
          this._acceptKeys(seq,held,ev,item[3]);
        }
      }
      return;
    }
    if (op==='req' && !this.guest) {
      if (fromP2p && a===this.matchGen && Number.isInteger(b)) this._sendStepBatch(b, false);
      else if (!fromP2p && (b===undefined || b===this.matchGen) && Number.isInteger(a)) this._sendStepBatch(a, true);
      return;
    }
    if (op==='sb' && this.guest && fromP2p && a===this.matchGen && Array.isArray(b) && b.length<=32 && !g.match.matchOver) {
      for (const item of b) {
        if (!Array.isArray(item) || item.length!==5) continue;
        this._enqueueStep(item[0], item[1], item[2], item[3], item[4], true);
      }
      return;
    }
    if (op==='step' && this.guest && !g.match.matchOver) {
      this._enqueueStep(a, b, c, d, e, this.recovering);
      if (this.recovering) this.flushStepQueue();
    }
  }
  signature() {
    const g = this.game;
    return JSON.stringify([g.match.round,g.p1.hp,g.p2.hp,Math.round(g.p1.baseX*100),Math.round(g.p2.baseX*100)]);
  }
  _consumeKeys() {
    const next=this.keyQueue[0];
    if(next && next.due<=this.keyTick){
      this.keyQueue.shift();
      applyRemoteKeys(this.game.input,next.held,next.events);
      this.usedSeq=next.seq;
      this.lastEdge=next;
      this.lastKeys=performance.now();
    }
    this.keyTick++;
  }
  _acceptKeys(seq,held,events,stamp=null) {
    if (this.game.match.matchOver || this.recovering) return;
    if(seq<=this.ack)return;
    if(stamp!==null&&(!Number.isSafeInteger(stamp)||stamp<0))throw Error('invalid input tick');
    validateRemoteKeys(held,events);
    if (seq-this.ack>128) return this.fail('按键缺失过多，请重新建房。');
    if (!this.futureKeys.has(seq)) this.futureKeys.set(seq,[held,events,stamp]);
    while (this.futureKeys.has(this.ack+1)) {
      const next=this.ack+1;
      const [mask,presses,at]=this.futureKeys.get(next);
      const tail=this.keyQueue.at(-1);
      // Ack contiguous delivery. Polling owns edge consumption, including after a gap.
      if(tail && tail.held===mask && !presses.length){
        tail.seq=next; // keepalive
      }else{
        // A burst can drain just before the next press of the same chain.
        // Keep the sender cadence through that window, then drop the offset on idle.
        const prev=tail || this.lastEdge;
        const gap=prev&&at!=null&&prev.at!=null?Math.max(1,at-prev.at):1;
        // Do not replay a network freeze as continued walking. Preserve the
        // original cadence for attack chains, slides and charged releases.
        const motionOnly=prev && ((prev.held|mask) & ~15)===0 &&
          prev.events.every(i=>i<4) && presses.every(i=>i<4);
        const due=motionOnly ? (tail ? tail.due+1 : this.keyTick) : prev&&(tail||gap<=120)
          ?Math.max(this.keyTick,prev.due+1,Math.min(this.keyTick+90,prev.due+gap))
          :this.keyTick;
        if(this.keyQueue.length>=32)return this.fail('按键积压过多，请重新建房。');
        this.keyQueue.push({seq:next,held:mask,events:presses,at,due});
        // Expose the leading held snapshot to the HUD, never the tail of a burst.
        if(!tail&&due===this.keyTick)applyRemoteKeys(this.game.input,mask,[]);
      }
      this.futureKeys.delete(next);
      this.ack=next;
      this.lastKeys=performance.now();
    }
  }
  _replayKeys() {
    this.previous=-1;
    for (const item of this.keyHistory) this.conn.send(['keys',...item]);
    this.reliableSeq=this.seq;
  }
  sendControls() {
    if (this.recovering || !this.conn?.open || this.game.match.matchOver) return;
    const p = this.game.input.pollPlayer('p1');
    const packet = packInput(p), held = packet[0], now = performance.now();
    const useUdp = this.p2pActive && this.dc?.readyState === 'open';
    const keepaliveMs = useUdp ? 120 : 180;
    if (held!==this.previous || this.events.length || (held && now-this.lastHeld>keepaliveMs)) {
      this.lastHeld=now;
      const ev = this.events.splice(0);
      const seq = ++this.seq;
      this.previous=held;
      const stamp=Math.round(now*60/1000);
      this.keyHistory.push([seq, held, ev, stamp]);
      if (this.keyHistory.length>128) return this.fail('按键确认超时，请重新建房。');
      // Send each edge reliably as it leaves the redundant UDP window.
      const oldest=this.keyHistory[this.keyHistory.length-7];
      if (useUdp && oldest && oldest[0]>this.reliableSeq) {
        this.conn.send(['keys',...oldest]);
        this.reliableSeq=oldest[0];
      }
      if (useUdp) {
        this.lastKeyResend=now;
        try { this.dc.send(JSON.stringify(['kb', this.matchGen, this.keyHistory.slice(-6)])); }
        catch { this._replayKeys(); }
      } else {
        this.conn.send(['keys', seq, held, ev, stamp]);
        this.reliableSeq=seq;
      }
    } else if (useUdp && this.keyHistory.length && now-this.lastKeyResend>30) {
      this.lastKeyResend=now;
      // A held direction sends keepalives, so time since the last send can
      // stay small forever. Measure the age of the first unconfirmed input.
      const first=this.keyHistory.find(item=>item[0]>this.reliableSeq);
      if (first && now-first[3]*1000/60>=150) {
        for (const item of this.keyHistory)
          if (item[0]>this.reliableSeq) this.conn.send(['keys',...item]);
        this.reliableSeq=this.seq;
      }
      try { this.dc.send(JSON.stringify(['kb', this.matchGen, this.keyHistory.slice(-6)])); } catch {}
    }
    if (this.seq>this.ack) {
      this.pending.push({seq:this.seq,packet,time:now});
      if (this.pending.length>8) this.pending.shift();
    }
  }
  preview() {
    const w=this.game.world;
    if (!this.pending.length || !w.isFighting || this.recovering || !this.lastPair ||
        this.game.match.matchOver || this.game.match.roundEndingTimer>0) return w;
    // Rebase a short prediction window on every confirmed frame. Never commit
    // guessed damage, timers, sound or results to the live world.
    // Effect event handlers can capture live fighter references. Avoid
    // executing those callbacks speculatively, even on a cloned effect.
    if (w.effects.length || w.hitboxes.length || w.battleTimeStop) return w;
    const sim=cloneBattle(w);
    sim.rng=createRng(w.rng.state());
    sim.playSfxCb=()=>{};
    sim.onDeathCb=null;
    const idle=unpackInput([this.lastPair[0][0],0,0,0,0,null]);
    const now=performance.now();
    let lastTime=-Infinity;
    for (const sample of this.pending) {
      if (now-sample.time>100) continue;
      if (sample.time-lastTime<14 && !sample.packet[1] && !sample.packet[4]) continue;
      lastTime=sample.time;
      sim.step(WORLD.FIXED_DT,{p1:idle,p2:unpackInput(sample.packet)});
    }
    // Replaying pending input must not advance camera easing a second time.
    sim.camera=w.camera;
    return sim;
  }
  hostTick() {
    const g = this.game;
    if (g.match.matchOver || this.recovering || !this.conn?.open || Date.now()-this.last>1800) return;
    if (performance.now()-this.lastKeys>600) g.input.virtualHeld.p2.clear();
    const useUdp = this.p2pActive && this.dc?.readyState === 'open';
    const activeCh = useUdp ? this.dc : this.conn.dataChannel;
    if (activeCh?.bufferedAmount>65536) return;
    const inputs = ['p1','p2'].map(side=>g.input.pollPlayer(side));
    const pair = inputs.map(packInput);
    const same=this.lastPair && pair.every((row,i)=>row.every((v,j)=>v===this.lastPair[i][j]));
    this.lastPair=pair;
    g._fixedStep(WORLD.FIXED_DT, inputs);
    ++this.frame;
    const digest=this.frame%60===0 || g.match.matchOver ? battleDigest(g) : null;
    const delta=same && !g.match.matchOver;
    const msg=['step',this.frame,this.ack,delta?null:pair[0],delta?null:pair[1],digest];
    this.history.push(msg);
    if (this.history.length>300) this.history.shift();
    this.fullHistory.push({ frame: this.frame, ack: this.ack, pair, digest, msg });
    if (this.fullHistory.length>300) this.fullHistory.shift();
    // No following UDP batch can make up for a lost final frame.
    if (g.match.matchOver) return this.conn.send(msg);
    if (useUdp) {
      const recent = this.fullHistory.slice(-5);
      const batch = recent.map((h, i) => i === 0
        ? [h.frame, h.ack, h.pair[0], h.pair[1], h.digest]
        : [h.frame, h.ack, h.msg[3], h.msg[4], h.digest]);
      try { this.dc.send(JSON.stringify(['sb', this.matchGen, batch])); }
      catch { this.conn.send(msg); }
    } else {
      this.conn.send(msg);
    }
  }
}


  /* ===== src/ui.js ===== */
/* src/ui.js */

/**
 * 《HTML火影1.0》UI 管理器
 * 支持 PC 键鼠与触控轮盘双布局、无 <input> UGC 合规设置面板与多点触控摇杆。
 */

const $ = (id) => document.getElementById(id);

function getRankInfoUi(score) {
  const s = Math.max(0, Math.min(4000, Math.round(Number(score) || 0)));
  if (s >= 3900) return { score: s, title: '传说超影' };
  if (s >= 3500) return { score: s, title: '无双影' };
  if (s >= 2900) return { score: s, title: '绝影' };
  if (s >= 2400) return { score: s, title: '超影' };
  if (s >= 2000) return { score: s, title: '影级' };
  return { score: s, title: '暗部' };
}

class UIManager {
  constructor({ rosterData, assets, input }) {
    this.rosterData = rosterData;
    this.assets = assets;
    this.input = input;
    this.game = null;
  }

  attachGame(game) {
    this.game = game;
    this._bindTitle();
    this._bindSelect();
    this._bindBattleControls();
    this._bindModals();
    this._bindOrientationLock();
    this._bindJoystick();
    this._bindMoves();
    this.applyHudMode(game.settings.gameplay.hudMode || 'pc');
  }

  pushError(msg) {
    const b = $('assetErrorBanner');
    const t = $('assetErrorText');
    if (b && t) {
      b.classList.remove('hidden');
      t.textContent = msg;
    }
  }

  setLoadingProgress(done, total) {
    const el = $('loadingStatus');
    if (!el) return;
    el.classList.toggle('ready', done >= total);
    if (done >= total) {
      el.textContent = '资源就绪';
    } else {
      el.textContent = `正在加载资源 ${Math.round((done / Math.max(1, total)) * 100)}%...`;
    }
  }

  async prepareBattle(mode = this.game.mode, background = false) {
    const plan = this.game.battlePlan(mode);
    const key = JSON.stringify(plan);
    const ticket = this.loadTicket = {};
    const start = $('btnStartDuel');
    if (this.assets.battleKey === key && this.assets.battleReport) {
      if(!this.game.online.locked)start.disabled=false;
      this._updateStartLabel(this.game);
      return true;
    }
    if(!background)start.disabled = true;
    // Repeated pick updates can share an in-flight load and its progress.
    const progress=this.assets.battleKey===key && this.assets.battleTask && this.loadProgress ||
      {done:0,total:0,last:performance.now(),bytes:0};
    this.loadProgress=progress;
    const show=()=>{
      if(this.loadTicket!==ticket)return;
      const {done,total}=progress,config=this.assets.configProgress;
      const bytes=config?config.loaded:this.assets.textureBytes;
      if(bytes!==progress.bytes){
        progress.bytes=bytes;
        progress.last=performance.now();
      }
      const secs=Math.floor((performance.now()-progress.last)/1000);
      let label;
      if(!total){
        const pct=config?Math.min(99,Math.floor(config.loaded/config.total*100)):0;
        label=(config?.retry?'配置重试 ':'对战配置 ')+pct+'%'+(secs>=4?' · '+secs+'秒':'');
      }else if(this.assets.retrying.size){
        label='重试中 · 余 '+(total-done)+' 张';
      }else if(secs>=4){
        label='剩余 '+(total-done)+' 张 · '+secs+'秒';
      }else{
        label='贴图 '+Math.floor(done/total*100)+'% · 余 '+(total-done)+' 张';
      }
      if(this.game.screen==='select' && start.textContent!==label)start.textContent=label;
      if(this.game.screen==='title'){
        const status=$('loadingStatus');
        if(background)label='预载 · '+label;
        else status.classList.remove('ready');
        if(status.textContent!==label)status.textContent=label;
      }
    };
    show();
    const timer=setInterval(show,250);
    if (this.battleError && $('assetErrorText').textContent === this.battleError) {
      $('assetErrorBanner').classList.add('hidden');
    }
    this.battleError = null;
    try {
      await this.assets.prepareBattle(this.rosterData, (done,total) => {
        if(this.loadProgress!==progress||!this.assets.battleTask)return;
        Object.assign(progress,{done,total,last:performance.now()});
      },plan);
      if (this.loadTicket !== ticket) return false;
      this.setLoadingProgress(1, 1);
      // A remote pick or map change may finish loading after both ready packets.
      if (this.game.online.connected && this.game.screen === 'select') this.game.online.begin();
      return true;
    } catch (err) {
      if (this.loadTicket !== ticket) return false;
      if(background){
        $('loadingStatus').textContent='预载暂停 · 选模式重试';
        return false;
      }
      this.battleError = err.message;
      this.pushError(err.message);
      $('loadingStatus').textContent = '战斗资源未就绪，点击模式重试';
      return false;
    } finally {
      clearInterval(timer);
      if (this.loadTicket === ticket) {
        if(!this.game.online.locked || this.battleError)start.disabled = false;
        if (this.game.screen === 'select') this._updateStartLabel(this.game);
      }
    }
  }

  _bindMoves(){
    const game=this.game, book=$('moveBook'), chars=game.rosterData.characters;
    let idx=0, resume=false;
    const draw=()=>{
      const ch=chars[idx], [title,...lines]=game.rosterData.moves[ch.id];
      $('moveName').textContent=ch.name;$('moveName').dataset.hero=ch.id;$('practicePick').hidden=!!game.online.connected;
      const line=(text,tag='p')=>{const el=document.createElement(tag);el.textContent=text;return el};
      const keys=side=>['attack','skill1','skill2','subSkill','ultimate'].map(k=>formatKeyCode(this.input.keybinds[side][k])).join(' / ');
      $('moveBody').replaceChildren(line(title,'h3'),...lines.map(x=>line(x)),
        line('谱记 J / U / I / Q / O　普攻 / 一技 / 二技 / 子技 / 奥义（4 点）','small'),
        line('1P　'+keys('p1')+'　　2P　'+keys('p2'),'small'),
        line('触屏按对应图标，Q 是轮盘旁文字键。滑技按住起手键移向目标键。','small'));
    };
    const open=()=>{
      resume=game.screen==='battle' && game.mode==='training' && !game.paused;
      if(resume)game.paused=true;
      game._accum=0;
      this.input.clearAll();this.resetJoystick();
      const id=resume?game.p1.charId:game.selection[game.online.guest?'p2Squad':'p1Squad'][0];
      idx=Math.max(0,chars.findIndex(c=>c.id===id));draw();book.classList.remove('hidden');
    };
    $('trainMoves').onclick=$('selectMoves').onclick=open;
    $('moveNext').onclick=()=>{idx=(idx+1)%chars.length;draw()};
    $('movePrev').onclick=()=>{idx=(idx+chars.length-1)%chars.length;draw()};
    $('moveClose').onclick=()=>{
      if(resume && game.mode==='training')game.paused=false;
      game._accum=0;resume=false;this.input.clearAll();book.classList.add('hidden');
    };
    window.addEventListener('keydown',e=>{
      if(!$('arenaPanel').hidden){
        if(e.code==='Escape'){e.stopImmediatePropagation();game.arena.close()}
        return;
      }
      if(book.classList.contains('hidden'))return;
      e.stopImmediatePropagation();if(e.code==='Escape')$('moveClose').click();
    },true);
  }

  showScreen(screen, game) {
    if(!$('arenaPanel').hidden)game.arena?.close();
    $('moveBook').classList.add('hidden');
    this.loadTicket=null;
    $('labPanel').hidden=true;
    $('labOpen').setAttribute('aria-expanded','false');
    this.trainingPending = false;
    this.replaceSlot = {};
    $('titleScreen').classList.toggle('hidden', screen !== 'title');
    $('selectScreen').classList.toggle('hidden', screen !== 'select');
    $('battleHud').classList.toggle('hidden', screen !== 'battle');
    $('pauseOverlay').classList.add('hidden');
    $('resultOverlay').classList.add('hidden');
    if (screen === 'title') {
      if(!this.assets.isFileProtocol && window.__HTML_NARUTO__){
        this.setLoadingProgress(1,1);
        $('loadingStatus').textContent='大厅就绪';
      }
      const r = getRankInfoUi(game.ranked?.score ?? 2400);
      if ($('titleRankedBadge')) $('titleRankedBadge').textContent = `${r.title} · ${r.score}分`;
    }
    if (screen === 'select') {
      this._renderSelectScreen(game);
    }
    if (screen === 'battle') {
      $('trainingDock').classList.toggle('hidden', game.mode !== 'training');
      this.syncKeyHints(game);
    }
  }

  applyHudMode(mode) {
    const hud = $('battleHud');
    if (!hud) return;
    const isMobile = mode === 'mobile';
    if(hud.classList.contains('hud-mobile')!==isMobile){
      this.input.clearAll();this.resetJoystick?.();
    }
    hud.classList.toggle('hud-pc', !isMobile);
    hud.classList.toggle('hud-mobile', isMobile);
    const btn = $('btnToggleHudMode');
    if (btn) btn.textContent = isMobile ? '触控轮盘' : 'PC键鼠';
  }

  setPauseVisible(visible) {
    $('pauseOverlay').classList.toggle('hidden', !visible);
  }


  // ==================== BINDINGS ====================
  _bindTitle() {
    $('btnTitleRanked')?.addEventListener('click', () => {
      this.assets.unlockAudio();
      this.game.goSelect('ranked');
    });
    for (const id of ['netOpen', 'btnTitleSettings']) {
      $(id)?.addEventListener('click', () => { this.trainingPending = false; });
    }
    $('btnTitleTrain')?.addEventListener('click', async () => {
      this.assets.unlockAudio();
      if (this.trainingPending) return;
      this.trainingPending = true;
      const loaded = await this.prepareBattle('training');
      if (!this.trainingPending) return;
      this.trainingPending = false;
      if (loaded && this.game.screen === 'title') this.game.startMatch('training');
    });
    $('btnTitle3v3')?.addEventListener('click', () => {
      this.assets.unlockAudio();
      this.game.goSelect('3v3_ai');
    });
    $('btnTitle1v1')?.addEventListener('click', () => {
      this.assets.unlockAudio();
      this.game.goSelect('1v1_ai');
    });
    $('btnTitleSettings')?.addEventListener('click', () => {
      this.assets.unlockAudio();
      this._openSettings();
    });
  }

  _updateStartLabel(game) {
    const start = $('btnStartDuel');
    if (!this.assets.battleReport) {
      start.textContent = this.assets.battleTask ? '加载中…' : '重试加载';
      return;
    }
    start.textContent = game.online?.connected
      ? (game.online.locked ? '等待开战…' : '准备就绪')
      : (game.mode === 'training' ? '开始演练' : '开战');
  }

  async restartOffline() {
    const g = this.game, screen = g.screen, match = g.match;
    if(g.features?.flags && !g.online.connected)g.features.draw(crypto.getRandomValues(new Uint32Array(1))[0]);
    if (await this.prepareBattle() && g.screen === screen && g.match === match && !g.online.connected) g.startMatch();
  }

  _bindSelect() {
    document.querySelectorAll('[data-mode-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.game.mode = btn.dataset.modeBtn;
        this._renderSelectScreen(this.game);
      });
    });
    $('selectAiDiff')?.addEventListener('change', (e) => {
      this.game.setAiDifficulty(Number(e.target.value));
    });
    $('btnSelectBack')?.addEventListener('click', () => this.game.goTitle());
    $('btnStartDuel')?.addEventListener('click', () => {
      if (!this.assets.battleReport) return this.prepareBattle();
      if (this.game.online.connected) this.game.online.ready();
      else if(this.game.features?.flags)this.restartOffline();
      else this.game.startMatch();
    });
  }

  _bindBattleControls() {
    $('btnPause')?.addEventListener('click', () => this.game.togglePause());
    $('gameCanvas')?.addEventListener('pointerdown', () => {
      this.assets.unlockAudio();
      if (!this.game?.online?.connected && this.game?.world?.ultFinisher && this.game.world.ultFinisher.elapsed >= 0.85) {
        this.game.world.skipUltFinisher();
        if (this.game.match.roundEndingTimer > 0.1) this.game.match.roundEndingTimer = 0.08;
      }
    });
    $('btnToggleHudMode')?.addEventListener('click', () => {
      this._userToggledHud = true;
      const next = this.game.settings.gameplay.hudMode === 'mobile' ? 'pc' : 'mobile';
      this.game.setHudMode(next);
    });
    $('btnQuickHitbox')?.addEventListener('click', () => {
      this.game.settings.gameplay.showHitboxes = !this.game.settings.gameplay.showHitboxes;
      this.game.saveSettings();
      this.syncQuickButtons(this.game);
    });
    $('btnQuickMute')?.addEventListener('click', () => {
      this.game.settings.audio.muted = !this.game.settings.audio.muted;
      this.assets.updateAudioSettings(this.game.settings.audio);
      this.game.saveSettings();
      this.syncQuickButtons(this.game);
    });

    // 演练模式控制栏
    $('btnTrainSavePos')?.addEventListener('click', () => this.game.trainingSavePositions());
    const lab=()=>this.game.mode==='training'&&this.game.screen==='battle'&&!this.game.online.connected;
    $('labOpen').onclick=()=>{
      if(!lab())return;
      const panel=$('labPanel');
      if(!panel.hidden&&this.game.reviewPaused)this.game.freezeReview(false);
      panel.hidden=!panel.hidden;
      $('labOpen').setAttribute('aria-expanded',String(!panel.hidden));
      this.game.drawReview();
    };
    $('labPause').onclick=()=>{if(lab())this.game.freezeReview(!this.game.reviewPaused)};
    $('labStep').onclick=()=>{
      const g=this.game;
      if(!lab()||!g.reviewPaused||g.paused||!$('moveBook').classList.contains('hidden'))return;
      g._fixedStep(WORLD.FIXED_DT);
      g._accum=0;g.drawReview();
    };
    $('labBoxes').onclick=()=>{
      if(!lab())return;
      const s=this.game.settings.gameplay;
      s.showHitboxes=!s.showHitboxes;
      this.game.drawReview();
    };
    const away=()=>{if(lab()){this.game._accum=0;this.input.clearAll();this.resetJoystick?.()}};
    window.addEventListener('blur',away);
    document.addEventListener('visibilitychange',away);
    $('btnTrainHeal')?.addEventListener('click', () => this.game.trainingHealAndResetCd());
    $('btnTrainResetPos')?.addEventListener('click', () => this.game.trainingResetPositions());
    $('btnTrainInfFire')?.addEventListener('click', () => this.game.trainingToggleInfiniteFire());
    $('btnTrainToggleAi')?.addEventListener('click', () => this.game.trainingToggleAi());
    $('btnTrainNoProt')?.addEventListener('click', () => this.game.trainingToggleNoProt());

    // Multi-touch safe virtual action buttons + slide-to-combo
    const activeActionPointers = this.input.actionPointers;
    const releaseAction = (id) => {
      const action = activeActionPointers.get(id);
      activeActionPointers.delete(id);
      if (action && ![...activeActionPointers.values()].includes(action)) this.input.releaseVirtual('p1', action);
    };
    document.querySelectorAll('[data-vaction]').forEach((btn) => {
      const act = btn.dataset.vaction;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.assets.unlockAudio();
        if(![...activeActionPointers.values()].includes(act))this.input.pressVirtual('p1', act);
        activeActionPointers.set(e.pointerId, act);
      });
    });

    window.addEventListener('pointermove', (e) => {
      if (!activeActionPointers.has(e.pointerId)) return;
      const prevAct = activeActionPointers.get(e.pointerId);
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-vaction]');
      const nextAct = el?.dataset?.vaction;
      if (nextAct !== prevAct) {
        // A thumb can drift over the edge of a held button. Still allow a
        // deliberate slide onto another action, a large drag away, or lift.
        if (!nextAct && e.pointerType==='touch' && (prevAct==='ultimate'||prevAct==='skill2')) {
          const r=document.querySelectorAll('[data-vaction="'+prevAct+'"]');
          for(const button of r){
            const b=button.getBoundingClientRect();
            if(b.width && e.clientX>=b.left-16 && e.clientX<=b.right+16 &&
               e.clientY>=b.top-16 && e.clientY<=b.bottom+16)return;
          }
        }
        releaseAction(e.pointerId);
        if(nextAct && ![...activeActionPointers.values()].includes(nextAct))this.input.pressVirtual('p1', nextAct);
        activeActionPointers.set(e.pointerId, nextAct);
      }
    });

    const releasePointer = (e) => {
      if (!activeActionPointers.has(e.pointerId)) return;
      releaseAction(e.pointerId);
    };
    window.addEventListener('pointerup', releasePointer);
    window.addEventListener('pointercancel', releasePointer);
  }

  _bindOrientationLock() {
    const updateOrientationMode = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const shortSide = Math.min(w, h);
      const isTouch = (navigator.maxTouchPoints || 0) > 0;
      const forceLandscape = h > w && (isTouch || shortSide <= 560);
      const isMobileCompact = forceLandscape || shortSide <= 560 || (isTouch && shortSide <= 760);
      document.body.classList.toggle('force-landscape', forceLandscape);
      document.body.classList.toggle('mobile-compact', isMobileCompact);
      if (isMobileCompact && this.game && this.game.settings?.gameplay?.hudMode !== 'mobile' && !this._userToggledHud) {
        this.applyHudMode('mobile');
      }
    };
    this.updateOrientationMode = updateOrientationMode;
    updateOrientationMode();
    window.addEventListener('resize', updateOrientationMode);
    window.addEventListener('orientationchange', () => setTimeout(updateOrientationMode, 80));

    // Attempt native landscape lock on first mobile user gesture (silently falls back to CSS 90deg lock)
    const tryNativeLock = () => {
      if ((navigator.maxTouchPoints || 0) > 0 || window.innerHeight > window.innerWidth) {
        try {
          if (screen.orientation && typeof screen.orientation.lock === 'function') {
            screen.orientation.lock('landscape').catch(() => {});
          }
        } catch {}
      }
    };
    window.addEventListener('pointerdown', tryNativeLock, { once: true, passive: true });
  }

  _bindJoystick() {
    const joy = $('virtualJoystick');
    const knob = $('joystickKnob');
    if (!joy || !knob) return;
    let activeId = null;

    const update = (clientX, clientY) => {
      const rect = joy.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxR = Math.max(24, Math.min(rect.width, rect.height) * 0.36);
      const sx = clientX - cx;
      const sy = clientY - cy;
      const rotated = document.body.classList.contains('force-landscape');
      let dx = rotated ? sy : sx;
      let dy = rotated ? -sx : sy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      this.input.setJoystickVector(dx / maxR, dy / maxR, true);
    };

    const reset = () => {
      activeId = null;
      knob.style.transform = 'translate(-50%, -50%)';
      this.input.setJoystickVector(0, 0, false);
    };

    this.resetJoystick=reset;
    window.addEventListener('blur',reset);
    joy.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.assets.unlockAudio();
      if(activeId!==null)return;
      activeId = e.pointerId;
      try { joy.setPointerCapture(e.pointerId); } catch {}
      update(e.clientX, e.clientY);
    });
    joy.addEventListener('pointermove', (e) => {
      if (activeId === e.pointerId) {
        e.preventDefault();
        update(e.clientX, e.clientY);
      }
    });
    joy.addEventListener('pointerup', (e) => { if (activeId === e.pointerId) reset(); });
    joy.addEventListener('pointercancel', (e) => { if (activeId === e.pointerId) reset(); });
  }

  _bindModals() {
    // Pause
    $('btnResume')?.addEventListener('click', () => this.game.togglePause());
    $('btnPauseRestart')?.addEventListener('click', () => this.restartOffline());
    $('btnPauseSelect')?.addEventListener('click', () => this.game.goSelect());
    $('btnPauseSettings')?.addEventListener('click', () => this._openSettings());
    $('btnPauseTitle')?.addEventListener('click', () => this.game.goTitle());

    // Result
    $('btnResultTitle')?.addEventListener('click', () => this.game.goTitle());
    $('btnResultSelect')?.addEventListener('click', () => this.game.online.connected?this.game.online.rematch(true):this.game.goSelect());
    $('btnResultRematch')?.addEventListener('click', () => this.game.online.connected ? this.game.online.rematch() : this.restartOffline());

    // Settings tabs
    $('btnCloseSettings')?.addEventListener('click', () => {
      this.input.cancelRemap();
      $('settingsModal').classList.add('hidden');
    });
    document.querySelectorAll('[data-settings-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const name = tab.dataset.settingsTab;
        document.querySelectorAll('[data-settings-tab]').forEach((t) => t.classList.toggle('active', t === tab));
        document.querySelectorAll('[data-settings-panel]').forEach((p) => p.classList.toggle('hidden', p.dataset.settingsPanel !== name));
      });
    });

    // UGC-safe volume steppers (no <input>!)
    document.querySelectorAll('[data-vol-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.volKey;
        const delta = Number(btn.dataset.volStep);
        const cur = Number(this.game.settings.audio[key] ?? 0.8);
        const next = Math.round(Math.max(0, Math.min(1, cur + delta)) * 20) / 20;
        this.game.settings.audio[key] = next;
        this.assets.updateAudioSettings(this.game.settings.audio);
        this.game.saveSettings();
        this._syncSettingsDisplay();
      });
    });

    $('btnToggleMuted')?.addEventListener('click', () => {
      this.game.settings.audio.muted = !this.game.settings.audio.muted;
      this.assets.updateAudioSettings(this.game.settings.audio);
      this.game.saveSettings();
      this._syncSettingsDisplay();
      this.syncQuickButtons(this.game);
    });

    $('btnTestSfx')?.addEventListener('click', () => {
      this.assets.unlockAudio();
      this.assets.playAudio('assets/audio/sfx_sub.mp3', 'sfx');
    });
    $('btnFullscreen')?.addEventListener('click', () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });

    // P2 keybind presets
    $('btnP2Numpad')?.addEventListener('click', () => {
      this.game.settings.keybinds.p2 = { ...this.game.defaultSettings.keybinds.p2 };
      this.input.setKeybinds(this.game.settings.keybinds);
      this.game.saveSettings();
      this._renderKeybindGrid();
    });
    $('btnP2Laptop')?.addEventListener('click', () => {
      this.game.settings.keybinds.p2 = {
        up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight',
        attack: 'Comma', skill1: 'Period', skill2: 'Slash', ultimate: 'Semicolon',
        scroll: 'Quote', summon: 'BracketRight', sub: 'Enter', subAlt: 'ShiftRight', subSkill:'Numpad9', combo: 'Numpad7',
      };
      this.input.setKeybinds(this.game.settings.keybinds);
      this.game.saveSettings();
      this._renderKeybindGrid();
    });

    // Gameplay params (UGC-safe selects & chips)
    $('selHudMode')?.addEventListener('change', (e) => this.game.setHudMode(e.target.value));
    $('selAiDiff')?.addEventListener('change', (e) => this.game.setAiDifficulty(Number(e.target.value)));
    document.querySelectorAll('[data-hp-mult]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.game.settings.gameplay.hpMultiplier = Number(btn.dataset.hpMult) || 1.0;
        this.game.saveSettings();
        this._syncSettingsDisplay();
      });
    });
    $('btnToggleHitboxSet')?.addEventListener('click', () => {
      this.game.settings.gameplay.showHitboxes = !this.game.settings.gameplay.showHitboxes;
      this.game.saveSettings();
      this._syncSettingsDisplay();
      this.syncQuickButtons(this.game);
    });
    $('btnResetSettings')?.addEventListener('click', () => {
      this.game.resetSettings();
      this._openSettings();
    });
  }

  // ==================== SELECT SCREEN RENDER ====================
  _renderSelectScreen(game) {
    $('arenaOpen').textContent=game.features?.flags&&!['training','ranked'].includes(game.mode)?(game.features.flags===16?'镜像':'随机'):game.arena?.best>1?game.arena.best+'局制':'擂台';
    const stages = this.rosterData.stages;
    const picker = document.getElementById('stagePick');
    const showMap = () => {
      picker.textContent = '地图 · ' + stages.find(s => s.id === game.stageId).name + ' ›';
    };
    picker.disabled = game.online.connected && (game.online.guest || game.online.locked);
    picker.onclick = () => {
      if (picker.disabled) return;
      game.stageId = stages[(stages.findIndex(s => s.id === game.stageId) + 1) % stages.length].id;
      showMap();
      if (game.online.connected) game.online.share();
      this.prepareBattle();
    };
    showMap();
    document.querySelectorAll('[data-mode-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.modeBtn === game.mode);
    });
    const isRanked = game.mode === 'ranked';
    const rInfo = getRankInfoUi(game.ranked?.score ?? 2400);
    if ($('selectAiDiff')) $('selectAiDiff').value = String(game.settings.gameplay.aiDifficulty ?? 4);
    $('selectAiDiffWrap')?.classList.toggle('hidden', isRanked || game.mode.endsWith('_pvp'));
    this._updateStartLabel(game);
    if ($('selectRankedBadge')) {
      $('selectRankedBadge').classList.toggle('hidden', !isRanked);
      $('selectRankedBadge').textContent = `${rInfo.title} · ${rInfo.score} 分　胜 +100 / 负 −50`;
    }
    if(isRanked){
      const practice=game.practiceScore!=null;
      $('p2RankedTierTitle').textContent=practice?'练习 · '+game.practiceScore+' 分':'系统匹配';
      if(practice)$('selectRankedBadge').textContent='自定义对手 · 不计分';
    }
    $('p2SelectNormal')?.classList.toggle('hidden', isRanked);
    $('p2RankedLocked')?.classList.toggle('hidden', !isRanked);
    if ($('p2ColTitle')) $('p2ColTitle').textContent = isRanked ? '排位对手' : game.mode.endsWith('_pvp') ? '2P' : '电脑';
    if ($('p2ColTip')) $('p2ColTip').textContent = isRanked
      ? game.practiceScore!=null ? '自定义人机 · 本局不计分' : `${rInfo.title} ${rInfo.score}分 · 系统匹配阵容`
      : '纯反应控距拉扯 · 秘卷顶技 · 控资源';
    if ($('p2RankedTierSub')) $('p2RankedTierSub').textContent = `战绩　${game.ranked?.wins || 0} 胜　${game.ranked?.losses || 0} 负`;

    const renderSquad = (gridId, descId, squadKey) => {
      const grid = $(gridId);
      const squad = game.selection[squadKey];
      const heading = grid.closest('.select-col').querySelector('h3');
      heading.querySelector('.slot-target')?.remove();
      const bar = document.createElement('span');
      bar.className = 'slot-target';
      if (game.mode.startsWith('3v3') || (isRanked && squadKey === 'p1Squad')) {
        bar.textContent = '配置';
        squad.forEach((id, i) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = String(i + 1);
          button.title = '配置第' + (i + 1) + '位的忍者、秘卷与通灵顺序';
          button.setAttribute('aria-label', button.title);
          button.setAttribute('aria-pressed', String(this.replaceSlot[squadKey] === i));
          button.onclick = () => {
            this.replaceSlot[squadKey] = this.replaceSlot[squadKey] === i ? null : i;
            this._renderSelectScreen(game);
          };
          bar.appendChild(button);
        });
      } else delete this.replaceSlot[squadKey];
      const slot = this.replaceSlot[squadKey] ?? 0;
      const roll = document.createElement('button');
      roll.type = 'button';
      roll.className = 'roll-slot';
      roll.textContent = this.replaceSlot[squadKey] == null ? '随机首发' : '随机' + (slot+1) + '号';
      roll.title = '随机替换第' + (slot+1) + '位，保留其他队员';
      roll.onclick = () => {
        if (heading.closest('[inert]') || (isRanked && squadKey === 'p2Squad')) return;
        // Resolve once on the selecting device. Peers receive a normal, concrete pick.
        const pool = this.rosterData.characters.filter(ch => !squad.includes(ch.id));
        if (!pool.length) return;
        const next = squad.slice();
        next[slot] = pool[Math.floor(Math.random() * pool.length)].id;
        game.selection[squadKey] = next;
        delete this.replaceSlot[squadKey];
        this._renderSelectScreen(game);
      };
      bar.appendChild(roll);
      heading.appendChild(bar);
      grid.innerHTML = '';
      for (const ch of this.rosterData.characters) {
        const order = squad.indexOf(ch.id);
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `char-card ${order === 0 ? 'lead' : ''} `;
        const side = squadKey.slice(0, 2);
        const scroll = this.rosterData.scrolls.find(item => item.key === game.scrollFor(side, ch.id));
        const badgeText = order === 0 ? '首发' : order > 0 ? String(order + 1) : '候补';
        card.innerHTML = `<span class="char-order">${badgeText}</span><img src="${ch.portrait}" alt="${ch.shortName}"/><span>${ch.shortName}</span><img class="equipped-scroll" src="${scroll.icon}" title="${scroll.name}" alt="${scroll.name}"/>`;
        card.classList.toggle('reserve', order < 0);
        card.setAttribute('aria-pressed', String(order === 0));
        card.title = ch.name + ' · ' + scroll.name + ' · ' + ch.summary;
        card.onclick = () => {
          const target = this.replaceSlot[squadKey];
          if (target == null) {
            game.selection[squadKey] = [ch.id, ...squad.filter(id => id !== ch.id)].slice(0, 3);
          } else {
            const next = [...squad];
            if (order >= 0) next[order] = squad[target];
            next[target] = ch.id;
            game.selection[squadKey] = next;
            delete this.replaceSlot[squadKey];
          }
          this._renderSelectScreen(game);
        };
        grid.appendChild(card);
      }
      const lead = this.rosterData.characters.find((c) => c.id === squad[0]);
      $(descId).textContent = lead ? `${lead.name}：${lead.summary}` : '';
    };

    const renderScrolls = (gridId, side) => {
      const index=this.replaceSlot[side+'Squad']??0;
      const id = game.selection[side + 'Squad'][index];
      const lead = this.rosterData.characters.find(c => c.id === id);
      const equipped = game.scrollFor(side, id);
      const grid = $(gridId);
      grid.innerHTML = '';
      const active = this.rosterData.scrolls.find(s => s.key === equipped);
      grid.previousElementSibling.textContent = '秘卷　' + (index+1)+'位 '+lead.shortName + ' · ' + active.name + '　' + active.cd + 's';
      for (const item of this.rosterData.scrolls) {
        if (!game.canEquipScroll(id, item.key)) continue;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mini-card ${equipped === item.key ? 'selected' : ''} `;
        btn.innerHTML = `<img src="${item.icon}" alt="${item.name}"/><div><strong>${item.name}</strong><small>${`${item.cd}s`}</small></div>`;
        if (document.body.classList.contains('mobile-compact')) {
          if (item.key === '反') btn.querySelector('strong').textContent = '反弹';
          if (item.key === '散') btn.querySelector('strong').textContent = '散';
        }
        btn.setAttribute('aria-pressed', String(equipped === item.key));
        btn.title = item.desc;
        btn.setAttribute('aria-label', item.name + ' · ' + item.cd + '秒');
        btn.onclick = () => {
          game.selection[side + 'Scrolls'][id] = item.key;
          this._renderSelectScreen(game);
        };
        grid.appendChild(btn);
      }
    };

    renderSquad('p1CharGrid', 'p1LeadDesc', 'p1Squad');
    renderSquad('p2CharGrid', 'p2LeadDesc', 'p2Squad');
    renderScrolls('p1ScrollGrid', 'p1');
    renderScrolls('p2ScrollGrid', 'p2');
    const renderSummonQueue = (gridId, queueField, keyField) => {
      const grid = $(gridId);
      grid.innerHTML = '';
      const queue = game.selection[queueField] || [];
      const slot=this.replaceSlot[queueField.slice(0,2)+'Squad'];
      grid.previousElementSibling.textContent = '通灵　' + queue.map(k =>
        this.rosterData.summons.find(s => s.key === k).name.split('(')[0]).join(' → ') +
        (queue[0] === '蛞蝓' ? ' · 回血10%' : '');
      for (const item of this.rosterData.summons) {
        const orderIdx = queue.indexOf(item.key);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mini-card ${orderIdx === (slot??0) ? 'selected' : ''} `;
        const orderBadge = orderIdx >= 0 ? `<span class="slot-order-badge">${orderIdx + 1}</span>` : '';
        btn.innerHTML = `${orderBadge}<img src="${item.icon}" alt="${item.name}"/><div><strong>${item.name}</strong><small>${`${item.cd}s · ${orderIdx < 0 ? "候补" : "第" + (orderIdx + 1) + "只"}`}</small></div>`;
        btn.setAttribute('aria-label', item.name + (orderIdx < 0 ? ' 候补' : ' 第' + (orderIdx + 1) + '只'));
        btn.title = `${item.desc}（每局最多3次，不可重复选择同一通灵兽）`;
        btn.onclick = () => {
          const nextQueue = slot==null ? [item.key, ...queue.filter(k=>k!==item.key)].slice(0,3) : [...queue];
          if(slot!=null){
            if(orderIdx>=0)nextQueue[orderIdx]=queue[slot];
            nextQueue[slot]=item.key;
          }
          game.selection[queueField] = nextQueue;
          game.selection[keyField] = nextQueue[0];
          this._renderSelectScreen(game);
        };
        grid.appendChild(btn);
      }
    };

    renderSummonQueue('p1SummonGrid', 'p1SummonQueue', 'p1SummonKey');
    renderSummonQueue('p2SummonGrid', 'p2SummonQueue', 'p2SummonKey');
    this.prepareBattle();
  }

  // ==================== BATTLE HUD SYNC ====================
  syncBattleIcons(game) {
    const p1 = game.p1;
    const p2 = game.p2;
    if (!p1 || !p2) return;

    const findScroll = (k) => this.rosterData.scrolls.find((s) => s.key === k) || this.rosterData.scrolls[0];
    const findSummon = (k) => this.rosterData.summons.find((s) => s.key === k) || this.rosterData.summons[0];

    $('p1Portrait').src = p1.config.portrait;
    $('p2Portrait').src = p2.config.portrait;
    $('p1Name').textContent = p1.config.name;
    $('p2Name').textContent = p2.config.name;

    const p1Sc = findScroll(p1.scrollKey);
    const p2Sc = findScroll(p2.scrollKey);
    const p1Sm = findSummon(p1.summonKey);
    const p2Sm = findSummon(p2.summonKey);

    $('pcP1ScrollImg').src = p1.uiIcons.scroll || p1Sc.icon;
    $('pcP1SummonImg').src = p1Sm.icon;
    $('pcP1S1Img').src = p1.uiIcons.s1;
    $('pcP1S2Img').src = p1.uiIcons.s2;
    $('pcP1UltImg').src = p1.uiIcons.ult;

    $('pcP2ScrollImg').src = p2.uiIcons.scroll || p2Sc.icon;
    $('pcP2SummonImg').src = p2Sm.icon;
    $('pcP2S1Img').src = p2.uiIcons.s1;
    $('pcP2S2Img').src = p2.uiIcons.s2;
    $('pcP2UltImg').src = p2.uiIcons.ult;

    const local = game.online.guest ? p2 : p1;
    $('wheelScrollImg').src = local.uiIcons.scroll || findScroll(local.scrollKey).icon;
    $('wheelSummonImg').src = findSummon(local.summonKey).icon;
    $('wheelS1Img').src = local.uiIcons.s1;
    $('wheelS2Img').src = local.uiIcons.s2;
    $('wheelUltImg').src = local.uiIcons.ult;

    const is3v3 = game.mode === '3v3_ai' || game.mode === '3v3_pvp' || game.mode === 'ranked';
    const p2Squad = game.mode === 'ranked' && game.match.rankedOpp ? game.match.rankedOpp.squad : game.selection.p2Squad;
    const renderBench = (rowId, squad, curIdx) => {
      const row = $(rowId);
      row.innerHTML = '';
      if (!is3v3) return;
      squad.forEach((cid, i) => {
        if (i === curIdx) return;
        const c = this.rosterData.characters.find((x) => x.id === cid);
        if (!c) return;
        const div = document.createElement('div');
        div.className = `bench-mini ${i < curIdx ? 'dead' : ''}`;
        div.innerHTML = `<img src="${c.portrait}" alt="${c.shortName}"/>`;
        row.appendChild(div);
      });
    };
    renderBench('p1BenchRow', game.selection.p1Squad, game.match.p1Idx);
    renderBench('p2BenchRow', p2Squad, game.match.p2Idx);
  }

  syncKeyHints(game) {
    const k1 = game.settings.keybinds.p1;
    const f = (c) => formatKeyCode(c);
    $('pcKbSummon').textContent = f(k1.summon);
    $('pcKbScroll').textContent = f(k1.scroll);
    $('pcKbSub').textContent = f(k1.sub) === 'Space' ? 'Sp' : f(k1.sub);
    $('pcKbS1').textContent = f(k1.skill1);
    $('pcKbS2').textContent = f(k1.skill2);
    $('pcKbUlt').textContent = f(k1.ultimate);

    $('kbAttack').textContent = f(k1.attack);
    $('kbS1').textContent = f(k1.skill1);
    $('kbS2').textContent = f(k1.skill2);
    $('kbUlt').textContent = f(k1.ultimate);
    $('kbScroll').textContent = f(k1.scroll);
    $('kbSummon').textContent = f(k1.summon);
    $('kbSub').textContent = f(k1.sub);

    $('battleKeyStrip').textContent =
      `${game.online.guest ? '2P' : '1P'}: ${f(k1.up)}${f(k1.left)}${f(k1.down)}${f(k1.right)}移动 · ${f(k1.attack)}按住连A · ${f(k1.skill1)}一技能 · ${f(k1.skill2)}二技能 · ${f(k1.ultimate)}奥义 · ${f(k1.scroll)}秘卷 · ${f(k1.summon)}通灵 · ${f(k1.sub)}替身`;
  }

  syncQuickButtons(game) {
    $('btnQuickHitbox')?.classList.toggle('active', Boolean(game.settings.gameplay.showHitboxes));
    if ($('btnQuickMute')) $('btnQuickMute').textContent = game.settings.audio.muted ? '静音' : '音效开';
    $('btnTrainInfFire')?.classList.toggle('active', Boolean(game.training.infiniteFire));
    $('btnTrainToggleAi')?.classList.toggle('active', Boolean(game.training.aiActive));
    $('btnTrainNoProt')?.classList.toggle('active', Boolean(game.training.noProt));
  }

  updateBattleHud(game) {
    const { world, p1, p2 } = game;
    if (!world || !p1 || !p2) return;

    const setText=(el,value)=>{if(el.textContent!==String(value))el.textContent=value};
    const inFinisher = Boolean(world.ultFinisher && !world.ultFinisher.done);
    const hudEl = $('battleHud');
    const local=game.online.guest?p2:p1, s=local.kitState;
    const available=c=>world.isFighting&&!c.isDead&&!c.isFrozen&&c.hitState==='无';
    const foxWindow=c=>c.charId==='kurama'&&c.kitState.follow>0&&available(c)&&c.kit.canFollowFox(c,world);
    let action='', note='';
    if(local.charId==='lee'){
      const l=s.lee;
      action=l.route===1?'莲华':l.link===3?'连踢':l.cd3?String(Math.ceil(l.cd3/60))+'s':'旋风';
      note=(l.boost?'八门 '+Math.ceil(l.boost/60)+'s':'能量 '+Math.floor(local.energy))+' · 瞬风 '+(l.boost?'∞':l.charges);
      if(!l.charges&&!l.boost)note+=' ('+Math.ceil(l.reload/60)+'s)';
      if(l.route&&local.ultPoints<4)note+=' · 缺奥义点';
      else if(l.route)note+=' · 接'+(l.route===1?'三':'一')+'技';
      else if(l.windEnd)note+=l.air?' · A接4段':' · A接3段';
      else if(l.link)note+=' · 续'+(l.link===1?'一':'三')+'技';
    } else if(local.charId==='jf_naruto' && s.clone?.alive && ['无','一技能1段'].includes(local.attackState)){
      note=local.attackState==='一技能1段'&&local.cancel.attack?'普攻换位 · 一技能续段':'一技能续段';
    } else if(local.charId==='jf_naruto' && s.chain?.fx.alive && s.chain.queued<3){
      note='一技能续段 · '+s.chain.queued+'/3';
    } else if(local.charId==='minato'){
      note='飞雷神 '+s.charge+'/3'+(s.markTime>0?' · 插标 '+Math.min(10,Math.ceil(s.markTime))+'s':s.kunaiTarget?' · 已锁定':'');
      if(s.markTime>0 && s.mark){
        const a=s.action,t=local.animTime+1e-5;
        if(a && t>=a.swapLate)note+=' · 普攻换位收招';
        else if(a && !a.resumed && t>=a.swapStart && t<a.swapEnd)note+=' · 普攻换位续招';
        else if(local.attackState==='无')note+=' · 技能滑普攻';
      }
      if(local.attackState==='一技能命中连段' && local.cancel.attack && !(s.mark && local.animTime>=s.action?.swapLate))
        note=local.cancel.s2 && s.kunaiTarget && local.cd.s2<=0 && s.charge<3?'普攻取消 · 二技能盖帽':'普攻取消连段';
      else if(s.kunaiTarget && local.attackState==='无' && local.cd.s2<=0 && s.charge<3)
        note='长按二技能盖帽 · '+s.kunaiTarget.time.toFixed(1)+'s';
    } else if(local.charId==='madara'){
      if(s.finisher)note='须佐终结';
      else if(local.attackState==='须佐结束')note=local.cancel.s1?'可接技能或普攻':'须佐解除';
      else if(['僵直','浮空'].includes(local.hitState)&&local.ultPoints>=4&&!local.lastHitByUlt)note='四豆 · 奥义开须佐';
      else if(local.attackState==='奥义')note=s.action?.finish?'须佐终结':
        local.command?.held.ultimate?'按住终结 · '+Math.max(0,2.2-local.animTime).toFixed(1)+'s':'须佐变身';
      else if(s.susano)note=s.boost>0?'须佐 '+Math.ceil(s.boost)+'s':'收招后解除';
      else note=local.s1Stage2Timer>0?'一技能续段 · 风卷':s.fire>0?'木龙联动':'短按奥义变身';
      if(s.action?.riding&&local.cancel.combo)note=local.ultPoints>=2?'奥义下砸 · 普攻落地':'普攻落地';
    } else if(local.charId==='jiraiya'){
      note=(s.normal?'常态':'仙人')+' · 5A长按切换';
      if(s.normal && s.markTime>0)note='常态 · 长按一技能回仙 '+Math.ceil(s.markTime)+'s';
      if(local.attackState==='二技能荡' && s.action?.victim)note='抓取命中 · 自动喷水';
      if(local.attackState==='二技能荡秋千命中' && local.cancel.s1 && local.airHeight>.1 && local.cd.s1<=0)note='一技能 · 空中超大玉';
      if(local.attackState==='一技能丸跑')note='蓄丸 · 普攻出招';
      if(local.attackState==='二技能针普')note='针地藏 · 普攻提前解除';
    } else if(foxWindow(local)){
      action='狐头'; note=local.cd.s1<=0?'一技尾兽玉 · 二技爪击':'二技爪击';
    } else if(local.charId==='kurama'){
      if(local.attackState==='奥义长按')note='连炮 '+s.action.shots.length+'/4 · 左下右选区';
      else if(local.attackState==='一技能1段'&&local.animTime<.267)note='滑普攻 · 尾兽玉';
    } else if(local.charId==='white_mask'){
      if(s.inKamuiSpace)note='神威空间 '+Math.ceil(world.kamuiTime)+'s';
      else if(s.spaceEligible && s.kamuiGrabTimer>0 && !world.kamuiSpaceActive &&
          !local.attackState.includes('奥义') && s.kamuiTargets.some(t=>!t.isDead&&t.hitState==='抓取'&&t.grabTag==='白面具抓取')){
        if(local.ultPoints>=2)action='神威';
        else note='神威需 2 点';
      }
    }
    if(s.lock>0 || local.isDead || (local.charId!=='lee'&&!available(local)))action='';
    const btn=$('wheelBtnExtra'), hint=$('kitHint');
    if(!action&&!btn.classList.contains('hidden')){
      for(const [id,key] of game.input.actionPointers)if(key==='subSkill'){
        game.input.actionPointers.delete(id);game.input.releaseVirtual('p1','subSkill');
      }
    }
    btn.classList.toggle('hidden',!action);
    if(action && btn.textContent!==action)btn.textContent=action;
    if(action && btn.title!==action)btn.title=action;
    const key=game.input.keybinds.p1.subSkill?.replace(/^Key/,'')||'子技';
    const label=[note,action && (hudEl.classList.contains('hud-pc')?key+' ':'')+action].filter(Boolean).join(' · ');
    if(hint.textContent!==label)hint.textContent=label;
    hint.classList.toggle('hidden',!label);
    if (hudEl && game.screen === 'battle') {
      hudEl.classList.toggle('hidden', inFinisher);
    }
    if (inFinisher) return;

    if (game.mode === 'ranked') {
      const r = getRankInfoUi(game.match.rankedOpp?.score ?? 2400);
      setText($('roundLabel'), `${game.match.rankedOpp?.practice?'练习':'排位'} ${r.title}${r.score} · R${game.match.round}`);
    } else {
      setText($('roundLabel'), game.mode === 'training' ? '演练模式' : `第 ${game.match.round} 回合`);
    }
    setText($('roundTimer'), game.mode === 'training' ? '∞' : String(Math.ceil(world.roundTimer)));

    const updateSide = (ch, prefix) => {
      const hpPct = (ch.hp / ch.maxHp) * 100;
      const trailPct = (ch.hpTrail / ch.maxHp) * 100;
      setText($(`${prefix}HpNum`), `${ch.hp}/${ch.maxHp}`);
      const fill = $(`${prefix}HpFill`);
      fill.style.width = `${hpPct}%`;
      fill.classList.toggle('low', hpPct < 26);
      $(`${prefix}HpTrail`).style.width = `${trailPct}%`;
      $(`${prefix}EnergyFill`).style.width = `${(ch.energy / ch.maxEnergy) * 100}%`;

      const orbs = $(`${prefix}EnergyRow`).children;
      for (let i = 0; i < orbs.length; i++) {
        orbs[i].classList.toggle('filled', i < ch.ultPoints);
      }

      const badge = $(`${prefix}ProtBadge`);
      if (ch.airProtLevel >= 5) {
        setText(badge, `红保 -${Math.round(ch.protDr * 100)}%`);
        if(badge.className!=='prot-badge red')badge.className = 'prot-badge red';
      } else if (ch.airProtLevel >= 2) {
        setText(badge, ch.airProtLevel >= 3 ? `黄保 -${Math.round(ch.protDr * 100)}%` : '黄保');
        if(badge.className!=='prot-badge')badge.className = 'prot-badge';
      } else {
        if(badge.className!=='prot-badge hidden')badge.className = 'prot-badge hidden';
      }

      const tags = [];
      if (ch.isShield) tags.push('防反护盾');
      else if (ch.isSuperArmor) tags.push(`霸体 ${ch.superArmorTimer.toFixed(1)}s`);
      if (ch.specialForm === '虚化') tags.push('神威虚化');
      if (ch.kitState?.markTimer > 0) tags.push('飞雷神印记');
      setText($(`${prefix}StatusTag`), tags.join(' · '));

      const pcP = prefix === 'p1' ? 'pcP1' : 'pcP2';
      if ($(`${pcP}S2Img`) && ch.uiIcons.s2 && !$(`${pcP}S2Img`).src.endsWith(ch.uiIcons.s2)) {
        $(`${pcP}S2Img`).src = ch.uiIcons.s2;
        if (prefix === (game.online.guest ? 'p2' : 'p1')) $('wheelS2Img').src = ch.uiIcons.s2;
      }

      const setCd = (elId, val, hideForYellow = false) => {
        const el = $(elId);
        if (!el) return;
        if (val > 0.05 && !hideForYellow) {
          el.classList.toggle('hidden', false);
          setText(el, val >= 1 ? Math.ceil(val) : val.toFixed(1));
        } else {
          el.classList.toggle('hidden', true);
        }
      };

      const CIRC = 125.66;
      const setYellowRing = (ringId, txtId, ratio, secs) => {
        const ring = $(ringId);
        const btn = ring?.parentElement?.parentElement;
        if (ring) {
          const clamped = Math.max(0, Math.min(1, ratio || 0));
          ring.style.strokeDashoffset = (CIRC * (1 - clamped)).toFixed(1);
          btn?.classList.toggle('has-yellow', clamped > 0.01);
        }
        const txt = $(txtId);
        if (txt) {
          if (secs > 0.05) {
            txt.classList.toggle('hidden', false);
            setText(txt, `${secs.toFixed(1)}s`);
          } else {
            txt.classList.toggle('hidden', true);
          }
        }
      };

      const s1MultiActive = ch.s1Stage2Timer > 0 || ch.s1Stage3Timer > 0;
      const fox=foxWindow(ch);
      const s2MultiActive = fox || ch.s2Stage2Timer > 0 || ch.s2Stage3Timer > 0;
      const s2Secs=fox?ch.kitState.follow:ch.yellowSecs?.s2||0;
      const s2Ratio=fox?s2Secs/.8:ch.yellowBars.s2;

      setCd(`${pcP}CdS1`, ch.cd.s1, s1MultiActive);
      setCd(`${pcP}CdS2`, ch.cd.s2, s2MultiActive);
      setCd(`${pcP}CdSub`, ch.cd.sub);
      setCd(`${pcP}CdScroll`, ch.cd.scroll);
      setCd(`${pcP}CdSummon`, ch.cd.summon);
      const smLeft = ch.summonUsesLeft ?? 0;
      const smMeta = this.rosterData.summons.find((s) => s.key === ch.summonKey);
      if (smMeta && $(`${pcP}SummonImg`) && !$(`${pcP}SummonImg`).src.endsWith(smMeta.icon)) {
        $(`${pcP}SummonImg`).src = smMeta.icon;
        if (prefix === (game.online.guest ? 'p2' : 'p1') && $('wheelSummonImg')) $('wheelSummonImg').src = smMeta.icon;
      }
      const cntEl = $(`${pcP}SummonCount`);
      if (cntEl) {
        setText(cntEl, smLeft > 0 ? `x${smLeft}` : '0');
        cntEl.classList.toggle('empty', smLeft <= 0);
      }
      $(`${pcP}SummonSlot`)?.classList.toggle('exhausted', smLeft <= 0);
      if (prefix === (game.online.guest ? 'p2' : 'p1')) {
        const wCnt = $('wheelSummonCount');
        if (wCnt) {
          setText(wCnt, smLeft > 0 ? `x${smLeft}` : '0');
          wCnt.classList.toggle('empty', smLeft <= 0);
        }
        $('wheelBtnSummon')?.classList.toggle('exhausted', smLeft <= 0);
      }

      $(`${pcP}YelS1`).style.width = `${Math.round(ch.yellowBars.s1 * 100)}%`;
      $(`${pcP}YelS2`).style.width = `${Math.round(s2Ratio * 100)}%`;
      setYellowRing(`${pcP}YelRingS1`, `${pcP}YelTxtS1`, ch.yellowBars.s1, ch.yellowSecs?.s1 || 0);
      setYellowRing(`${pcP}YelRingS2`, `${pcP}YelTxtS2`, s2Ratio, s2Secs);

      if (prefix === (game.online.guest ? 'p2' : 'p1')) {
        const ultBtn = $(pcP + 'UltImg').parentElement;
        ultBtn.classList.toggle('ready', ch.ultPoints >= ch.ultUnlockPoints && !ch.kitState.susano);

        setCd('cdS1', ch.cd.s1, s1MultiActive);
        setCd('cdS2', ch.cd.s2, s2MultiActive);
        setCd('cdSub', ch.cd.sub);
        setCd('cdScroll', ch.cd.scroll);
        setCd('cdSummon', ch.cd.summon);
        setYellowRing('wheelYelRingS1', 'wheelYelTxtS1', ch.yellowBars.s1, ch.yellowSecs?.s1 || 0);
        setYellowRing('wheelYelRingS2', 'wheelYelTxtS2', s2Ratio, s2Secs);
        $('wheelUltWater').style.height = `${(ch.ultPoints / ch.maxUltPoints) * 100}%`;
      }
    };

    updateSide(p1, 'p1');
    updateSide(p2, 'p2');

    for (const slot of ['p1', 'p2']) {
      const c = world.combos[slot];
      const el = $(`${slot}Combo`);
      if (c.count >= 2) {
        el.classList.toggle('hidden', false);
        setText(el, `${c.count} HIT`);
      } else {
        el.classList.toggle('hidden', true);
      }
    }
  }

  // ==================== RESULT & SETTINGS ====================
  showResult(game, winnerSlot, winChar) {
    $('resultOverlay').classList.remove('hidden');
    $('resultTitle').textContent = winnerSlot==='draw'?'平局 · '+game.match.result.reason:winnerSlot === 'p1' ? '1P 胜利！' : game.online.connected ? '2P 胜利！' : '2P / 人机 胜利！';
    $('resultMeta').textContent = `总耗时 ${game.match.matchDuration.toFixed(1)}s · 共 ${game.match.round} 回合`;

    const rBanner = $('resultRankedBanner');
    if (rBanner) {
      const rr = game.match.rankedResult;
      if (game.mode === 'ranked' && rr) {
        const sign = rr.rawDelta > 0 ? `+${rr.rawDelta}` : `${rr.rawDelta}`;
        rBanner.textContent = `排位赛结算：${rr.oldScore} → ${rr.newScore} 分 (${sign}) · 当前段位【${rr.rankInfo.title}】`;
        rBanner.className = `ranked-result-banner ${rr.rawDelta > 0 ? 'win' : 'loss'}`;
      } else {
        rBanner.className = 'ranked-result-banner hidden';
      }
    }

    const splash = $('resultSplash');
    if (winChar?.config?.finisherArt) {
      splash.src = winChar.config.finisherArt;
      splash.classList.remove('hidden');
    } else {
      splash.classList.add('hidden');
    }

    const s1 = game.match.p1TotalStats;
    const s2 = game.match.p2TotalStats;
    $('resultStatsBody').innerHTML = `
      <tr><td>实扣伤害</td><td>${s1.actualDamage}</td><td>${s2.actualDamage}</td></tr>
      <tr><td>有效扣血次数</td><td>${s1.damagingHits}</td><td>${s2.damagingHits}</td></tr>
      <tr><td>理论伤害（含溢出）</td><td>${s1.damageDealt}</td><td>${s2.damageDealt}</td></tr>
      <tr><td>总接触次数（含零伤）</td><td>${s1.hitsLanded}</td><td>${s2.hitsLanded}</td></tr>
      <tr><td>最高连击</td><td>${s1.maxCombo} HIT</td><td>${s2.maxCombo} HIT</td></tr>
      <tr><td>替身使用</td><td>${s1.subsUsed}</td><td>${s2.subsUsed}</td></tr>
      <tr><td>奥义释放</td><td>${s1.ultsUsed}</td><td>${s2.ultsUsed}</td></tr>
    `;
  }

  _syncSettingsDisplay() {
    const s = this.game.settings;
    if ($('valMaster')) $('valMaster').textContent = `${Math.round(s.audio.masterVolume * 100)}%`;
    if ($('valBgm')) $('valBgm').textContent = `${Math.round(s.audio.bgmVolume * 100)}%`;
    if ($('valSfx')) $('valSfx').textContent = `${Math.round(s.audio.sfxVolume * 100)}%`;
    if ($('valVoice')) $('valVoice').textContent = `${Math.round(s.audio.voiceVolume * 100)}%`;
    if ($('btnToggleMuted')) {
      $('btnToggleMuted').textContent = s.audio.muted ? '已静音' : '开启中';
      $('btnToggleMuted').classList.toggle('active', Boolean(s.audio.muted));
    }
    if ($('selHudMode')) $('selHudMode').value = s.gameplay.hudMode || 'pc';
    if ($('selAiDiff')) $('selAiDiff').value = String(s.gameplay.aiDifficulty ?? 4);
    document.querySelectorAll('[data-hp-mult]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.hpMult) === Number(s.gameplay.hpMultiplier ?? 1));
    });
    if ($('btnToggleHitboxSet')) {
      $('btnToggleHitboxSet').textContent = s.gameplay.showHitboxes ? '已开启' : '已关闭';
      $('btnToggleHitboxSet').classList.toggle('active', Boolean(s.gameplay.showHitboxes));
    }
  }

  _openSettings() {
    $('settingsModal').classList.remove('hidden');
    this._syncSettingsDisplay();
    this._renderKeybindGrid();
  }

  _renderKeybindGrid() {
    const grid = $('keybindGrid');
    grid.innerHTML = '';
    const kb = this.game.settings.keybinds;

    for (const [act, label] of Object.entries(ACTION_LABELS)) {
      if (act === 'combo') continue;
      const row = document.createElement('div');
      row.className = 'kb-row';
      row.innerHTML = `<span>${label}</span>`;
      for (const pl of ['p1', 'p2']) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kb-btn';
        btn.textContent = formatKeyCode(kb[pl][act]);
        btn.onclick = async () => {
          btn.classList.add('listening');
          btn.textContent = '请按新键...';
          const code = await this.input.startRemap(pl, act);
          btn.classList.remove('listening');
          if (code) {
            this.game.settings.keybinds[pl][act] = code;
            this.game.saveSettings();
            this.syncKeyHints(this.game);
          }
          this._renderKeybindGrid();
        };
        row.appendChild(btn);
      }
      grid.appendChild(row);
    }

    const conflicts = this.input.getConflicts();
    const banner = $('keyConflictBanner');
    if (conflicts.length > 0) {
      banner.classList.remove('hidden');
      banner.textContent = `键位冲突警告：${conflicts.map((c) => `${formatKeyCode(c.code)} (${c.owners.map((o) => `${o.player.toUpperCase()}.${ACTION_LABELS[o.action]}`).join(' / ')})`).join('；')}`;
    } else {
      banner.classList.add('hidden');
    }
  }
}


  /* ===== src/engine/characters/jf_naruto.js ===== */
// Animation and event times come from the supplied clips. Direct events use APK boxes. Extra effect hits use web tuning.
const JfNarutoKit = {
  init(ch) {
    ch.kitState = { clone: null, boost: 0 };
  },

  update(ch, dt, world) {
    if (world.roundIntro?.phase === 'countdown' && ch.attackState === '无') {
      ch.enterAttackStage('出场', '出场', 0, false, world);
    } else if (ch.attackState === '出场' && world.isFighting) {
      ch.endAttack();
      ch.playAnim('待机', 0);
    }
    const state = ch.kitState;
    if(ch.attackState==='普攻5段')ch.stopAtOpponent(world,1.5);
    if (state.clone && !state.clone.alive) state.clone = null;
    const chain=state.chain;
    if(chain){
      if(ch.hitState!=='无'||ch.isDead||chain.life!==ch.lifeEpoch){
        chain.fx.alive=false;
        state.chain=null;
      }else if(chain.hit && chain.queued>chain.stage){
        this.cloneStrike(ch,world,chain);
      }else if(!chain.fx.alive)state.chain=null;
      else if(!chain.hit)chain.fx.y=clamp(chain.fx.y+ch.inputDir.y*dt*6,WORLD.MAP_Y_MIN,WORLD.MAP_Y_MAX);
    }
    state.boost = Math.max(0, state.boost - dt);
    ch.s1Stage2Timer = state.clone ? Math.max(0, 0.8 - state.clone.animTime) : 0;
    if(state.chain?.stage && state.chain.queued<3)ch.s1Stage2Timer=Math.max(0,.8-state.chain.fx.animTime);
    ch.yellowBars.s1 = ch.s1Stage2Timer / 0.8;
    ch.yellowSecs.s1 = ch.s1Stage2Timer;
    ch.uiIcons.s1 = state.clone ? ch.config.icons.sub : ch.config.icons.skill1;
  },

  useAttack(ch, world) {
    let next;
    if (ch.attackState === '无') {
      next = ch.kitState.boost > 0 ? '强化普攻' : '普攻1段';
      ch.kitState.boost = 0;
    } else if (ch.cancel.attack && ch.attackState === '一技能1段') {
      return this.swap(ch, world);
    } else if (ch.cancel.attack && /^普攻[1-4]段$/.test(ch.attackState)) {
      next = '普攻' + (Number(ch.attackState[2]) + 1) + '段';
    } else return false;
    ch.enterAttackStage(next, next, 0, true, world);
    return true;
  },

  swap(ch, world) {
    const clone = ch.kitState.clone;
    if (!clone?.alive || ch.attackState !== '一技能1段' || !ch.cancel.attack) return false;
    ch.kitState.chain=null;
    [ch.baseY,clone.y]=[clone.y,ch.baseY];
    [ch.baseX, clone.x] = [clone.x, ch.baseX];
    clone.stopMoving();
    ch.kitState.clone = null;
    ch.kitState.boost = 2.5;
    ch.enterAttackStage('一技能滑普攻', '一技能滑普攻', 0, false, world);
    return true;
  },

  cloneStrike(ch,w,chain){
    const {x,y,facing}=chain.fx;
    chain.fx.alive=false;
    ch.kitState.clone=null;
    const stage=++chain.stage;
    chain.hit=false;
    const target=w.findNearestEnemy(ch);
    const dir=Math.sign((target?.baseX??x)-x)||facing;
    chain.fx=this.effect(ch,w,'分身一技能攻击'+stage,x,dir,(body,_,f)=>{
      if(f!==(stage===3?4:5)||ch.isDead||chain!==ch.kitState.chain||chain.hit)return;
      chain.hit=true;
      this.hit(ch,w,'一技能',stage===3?285:360,1.5,5,[0,0,9,12][stage],body);
    });
    chain.fx.y=y;
  },

  useSkill1(ch, world, ctx) {
    const chain=ch.kitState.chain;
    if (ctx.justPressed && chain?.fx.alive && chain.queued<3 &&
        ['一技能1段','子技能','无'].includes(ch.attackState)){
      chain.queued++;
      if(!chain.stage)this.cloneStrike(ch,world,chain);
      ch.enterAttackStage('子技能','子技能',0,false,world);
      return true;
    }
    if (ch.attackState === '一技能1段' || ch.cd.s1 > 0 || (ch.attackState !== '无' && !ch.cancel.s1)) return false;
    ch.s1Hit = false;
    ch.setCooldown('一技能', 10);
    ch.enterAttackStage('一技能1段', '一技能1段', 0, true, world);
    world.playSfx(ch.config.audio.s1);
    return true;
  },

  useSkill2(ch, world, ctx) {
    if (ch.attackState === '二技能1段') {
      if (!ctx.held || ch.animTime < 0.29 || ch.animTime > 0.36) return false;
      ch.enterAttackStage('二技能长按', '二技能长按', 6, false, world);
      return true;
    }
    if (ch.attackState === '二技能长按' || ch.cd.s2 > 0 || (ch.attackState !== '无' && !ch.cancel.s2)) return false;
    ch.s2Hit = false;
    ch.setCooldown('二技能', 12);
    ch.enterAttackStage('二技能1段', '二技能1段', 0, true, world);
    world.playSfx(ch.config.audio.s2);
    return true;
  },

  effect(ch, w, anim, x, facing = ch.facing, onEvent = null) {
    return w.spawnEffect({
      owner: ch, x, y: ch.baseY, facing, animName: anim,
      atlasId: ch.charId, spriteAnimKey: anim, unitySceneKey: 'jf:' + anim,
      timeline: w.getVfxTimeline('jf:' + anim), onEvent,
      onUpdate(fx) { if (ch.isDead) fx.alive = false; },
    });
  },

  hit(ch, w, type, dmg, offset, width, lift = 0, source = null) {
    const dir = source ? source.facing : ch.facing;
    const heavy = dmg >= 300;
    const launch = { eff: '击飞', param: lift || 5, anim: '空中受击1' };
    w.spawnAttackBox({
      owner: ch, ownerVfx: source, label: source?.animName || ch.currentAnim,
      x: (source ? source.x : ch.baseX) + offset * dir, y: source ? source.y : ch.baseY,
      w: width, h: type === '奥义' ? 3.5 : 2, airRange: [0, 8], duration: 0.1,
      dmg, power: type === '奥义' ? 3 : type === '普攻' ? 0 : 1, orbType: type,
      vsStand: lift ? launch : { eff: '僵直', param: 0.64, anim: '地面受击1' },
      vsAir: launch, vsGround: launch,
      hitstop: heavy ? 0.14 : 0.045, selfHitstop: source || type === '奥义' ? 0 : 0.025,
      shakeType: '单次', shakeParam: heavy ? 2 : 1,
      hitVfxType: '打击', hitVfxParam: heavy ? 4 : 2, hitFilter: '闪白',
    });
  },

  onAnimEvent(ch, anim, f, w) {
    const dir = ch.facing;
    const at = d => clamp(ch.baseX + d * dir, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
    const hit = (...args) => this.hit(ch, w, ...args);
    const play = key => w.playSfx(ch.config.audio[key]);
    // Event numbers repeat within a clip. Use the dispatched ordinal, including non-attack events.
    const direct=ch.timelines[anim]?.direct?.[ch.firedEventIdx-1];
    if(direct)sourceStrike(ch,w,direct);
    if (anim === '出场') play('intro');
    if (anim === '子技能') play('s1');
    if (/^普攻[1-3]段$/.test(anim) && direct) {
      play('a' + anim[2]);

    } else if (anim === '普攻4段') {
      const name = f === 2 ? '分身4a1' : '分身4a2';
      this.effect(ch, w, name, at(f === 2 ? 1 : 3), f === 2 ? dir : -dir,
        (fx, _, n) => { if (n === 5 && !ch.isDead) hit('普攻', 105, 1, 4, 7, fx); });
    } else if (anim === '普攻5段') {
      if (f === 1) play('a5');
      if (f === 4) hit('普攻', 100, 1.8, 4, 6);
      if (f === 11) hit('普攻', 310, 2, 4.8, 12);
    } else if (anim === '一技能1段' && f === 4) {
      const clone = this.effect(ch, w, '分身一技能1', at(0.8), dir, (fx, _, n) => {
        if (n !== 12 || ch.isDead) return;
        if(ch.kitState.chain?.fx===fx)this.cloneStrike(ch,w,ch.kitState.chain);
        else fx.alive=false;
      });
      ch.kitState.clone = clone;
      ch.kitState.chain={stage:0,queued:1,fx:clone,life:ch.lifeEpoch,hit:false};
      const target = w.findNearestEnemy(ch);
      const dist = target ? (target.baseX - clone.x) * dir - 0.8 : 6;
      clone.moveHorizontal(clamp(dist, 0.1, 6), 12);
      clone.clampBounds = true;

    } else if (anim === '强化普攻' && (f === 2 || f === 5)) {
      hit('普攻', 190, 1.8, 4.6, f === 5 ? 9 : 0);
    } else if (anim === '二技能1段' || anim === '二技能长按') {
      const charged = anim === '二技能长按';
      if (!charged && f === 2) this.effect(ch, w, '分身二技能', at(-1.3));
      if (f === (charged ? 25 : 9)) {
        hit('二技能', charged ? 480 : 355, 3, 6, charged ? 14 : 10);
        this.effect(ch, w, '二技能螺旋丸爆炸', at(3));
      }
    } else if (anim === '奥义') {
      if (f === 2) {
        play('ult');
        this.effect(ch, w, '分身奥义中', at(-1.5));
        this.effect(ch, w, '分身奥义右', at(1.5), -dir);
      }
      if ([10,16,20,25,38,74].includes(f)) {
        hit('奥义', 115, 3, 8, 6);
      }
      if (f === 78) {
        hit('奥义', 1050, 3.6, 10, 16);
        this.effect(ch, w, '二技能螺旋丸爆炸', at(3.6));
      }
    }
  },
};


  /* ===== src/engine/characters/lee.js ===== */
// 1.43 names/times and source boxes: work/ten10/source.json. All other
// values below are local rules: existing 7s wind CD, 8s dance, 100 energy.
// Durations in ticks use confirmed 60 Hz steps excluding freeze/stop.
function makeLeeKit(base,{begin,skill,sourceStrike,valid}) {
  const rules={stock:2,wind:420,windLock:17,third:480,burst:480,hpPerBar:3000,
    combo:16,derive:23,chain:39,turn:.16,wrap:.43333334,range:9,grab:.69,
    // start/end in clip seconds. U2 opens after the sixth punch.
    links:{'一技能1段':[.38,.84],'一技能2段':[.75,.96],'三技能1段':[.25,.62],'三技能2段':[.34,.75]},
    pre:{'一技能1段':.25,'一技能2段':.13,'一技能3段':.42,'三技能1段':.12,'三技能2段':.1,'三技能3段':.23},
    moves:{
      '三技能1段':[[.13333334],250,5,{dash:3,follow:true}],
      '三技能2段':[[.13333334,.33333334],310,6],
      '三技能3段':[[.23,.32,.45],312,7],
      '三技能3段2':[[.217,.317,.666],450,6,{slam:22}],
      '一技能4段':[[.20],440,5],
      '三技能4段':[[.16667],440,6],
      '二技能2':[[.13333],270,5],
      '二技能3':[[.13],270,5]
    }};
  const make=()=>({tick:0,charges:rules.stock,reload:0,lock:0,cd3:0,boost:0,
    route:0,until:0,link:0,expires:0,air:false,windEnd:0,token:null,entered:0,event:0,source:''});
  const state=c=>c.kitState.lee;
  const remember=t=>({slot:t.slot,life:t.lifeEpoch,subs:t.stats.subsUsed});
  function target(c,w){
    const k=state(c).token;
    return k && w.characters.find(t=>t.slot===k.slot && t.lifeEpoch===k.life &&
      t.stats.subsUsed===k.subs && valid(t) && t.team!==c.team);
  }
  function clear(c){
    const s=state(c);
    s.event=0;s.link=s.route=s.windEnd=s.expires=s.until=0;s.token=null;s.source='';s.air=false;
    c.yellowBars.s1=c.yellowBars.sub1=0;
  }
  function enter(c,w,name,type,from){
    const s=state(c),m=rules.moves[name];
    begin(c,w,m?skill(name,0,...m):skill(name,0,[],0,0),type,type==='奥义'?null:c.config.audio[type==='三技能'?'a3':'s1']);
    s.entered=s.tick;s.event=0;s.source=from;
  }
  function lotus(c,w,from){
    const s=state(c);
    if(c.ultPoints<c.ultUnlockPoints || c.hitState!=='无'||c.isFrozen)return false;
    const name=s.boost?'奥义2':'奥义1';
    clear(c);enter(c,w,name,'奥义',from);c.land();c.hardStop();
    c.ultPoints=0;c.stats.ultsUsed++;c.armorLevel=3;
    w.triggerUltCutin(c,name==='奥义2'?'里莲华':'表莲华');
    if(c.config.audio.ult)w.playSfx(c.config.audio.ult);
    return true;
  }
  function press(c,w,k,ctx){
    const s=state(c),a=c.attackState,act=c.kitState.action;
    if(!ctx.justPressed)return false;
    if(s.route && s.route!==k && s.tick>s.entered && s.tick<s.until && lotus(c,w,'瞬风'+s.route))return true;
    const type=k===1?'一技能':'三技能',link=rules.links[a],t=c.animTime;
    if(link && a.startsWith(type) && t>=link[0] && t<link[1] && act?.move.anim===a){
      const hit=target(c,w);
      if(k===1 && (!hit || !act.locked || (a==='一技能1段'&&!base.canFollow(c,w,1))))return false;
      if(k===1 && a==='一技能1段'){
        if(!base.useSkill1(c,w,ctx))return false;
        s.source=a;s.entered=s.tick;s.event=0;
      }else{
        const name=k===1?'一技能3段':a==='三技能1段'?'三技能2段':'三技能3段';
        enter(c,w,name,type,a);
        if(name==='三技能2段')c.jump(3.4,14,6);
      }
      s.link=0;return true;
    }
    if(a!=='无' && !(k===1?c.cancel.s1:c.cancel.s2))return false;
    if(k===1 ? c.cd.s1>0 : s.cd3>0)return false;
    clear(c);
    if(k===1){
      s.entered=s.tick;s.event=0;s.source='U';
      return base.useSkill1(c,w,ctx);
    }
    s.cd3=rules.third;
    enter(c,w,c.airHeight>.1?'三技能3段2':'三技能1段',type,'Q');
    return true;
  }
  function wind(c,w,ctx){
    const s=state(c),a=c.attackState;
    if(!ctx.justPressed || s.lock || (!s.boost&&!s.charges))return false;
    const pre=c.animTime<(rules.pre[a]||0);
    const inChain=!!rules.links[a] || a==='一技能3段'||a.startsWith('三技能3');
    const air=c.airHeight>.1||/^普攻[45]段/.test(a)||a==='三技能2段';
    if(a!=='无'&&!inChain&&!air&&!c.cancel.s2)return false;
    if(a.includes('奥义')||a==='替身')return false;
    clear(c);
    if(!s.boost){s.charges--;if(!s.reload)s.reload=rules.wind}
    s.lock=rules.windLock;
    s.route=pre?(a.startsWith('一')?1:3):0;
    s.until=s.tick+rules.combo;s.windEnd=s.tick+rules.derive;s.air=air;
    const foe=w.findNearestEnemy(c);
    if(c.inputDir.x)c.facing=c.inputDir.x;
    const dir=c.facing;
    c.hardStop();c.baseY=clamp(c.baseY+c.inputDir.y*2,WORLD.MAP_Y_MIN,WORLD.MAP_Y_MAX);
    if(pre || air || c.inputDir.x || c.inputDir.y){
      const behind=s.route===1 && valid(foe) && (foe.baseX-c.baseX)*dir>=0 &&
        (foe.baseX-c.baseX)*dir<=rules.range && Math.abs(foe.baseY-c.baseY)<1.8;
      const dx=foe?(foe.baseX-c.baseX)*dir:99;
      const travel=dx>0 && Math.abs(foe.baseY-c.baseY)<2?clamp(dx-1.6,0,5):5;
      c.baseX=clamp(behind?foe.baseX+1.6*dir:c.baseX+travel*dir,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX);
      enter(c,w,pre?(s.route===1?'一技能4段':'三技能4段'):air?'二技能2':'二技能3','二技能',a);
      if(behind)c.facing=Math.sign(foe.baseX-c.baseX)||-dir;
    }else{
      begin(c,w,skill('二技能',0,[.1,.18],540,4,{dash:5}),'二技能',c.config.audio.s2);
      s.entered=s.tick;s.source=a;s.event=0;
    }
    c.s2Hit=false;
    return true;
  }
  function tick(c,w,dt){
    const s=state(c);
    if(c.hitState!=='无'||!w.isFighting)clear(c);
    if(c.isFrozen||w.battleTimeStop||!w.isFighting)return;
    s.tick++;
    for(const k of ['boost','cd3','lock'])if(s[k])s[k]--;
    if(s.reload && !--s.reload){
      s.charges++;if(s.charges<rules.stock)s.reload=rules.wind;
    }
    if(w.trainingInfiniteFire){s.cd3=s.reload=0;s.charges=rules.stock}
    c.cd.s2=!s.charges&&!s.boost?s.reload/60:0;c.cdMax.s2=rules.wind/60;
    if(s.tick>=s.until)s.route=0;
    if(s.tick>=s.windEnd)s.windEnd=0;
    const a=c.attackState,link=rules.links[a];
    s.link=link && c.animTime>=link[0] && c.animTime<link[1] &&
      (a.startsWith('三')||(c.kitState.action?.locked&&target(c,w)&&(a!=='一技能1段'||base.canFollow(c,w,1))))?(a.startsWith('三')?3:1):0;
    s.expires=s.link?Math.ceil((link[1]-c.animTime)*60/(c.timelines[a].speed||1)):0;
    c.yellowBars.s1=s.link===1?s.expires/rules.chain:0;
    c.yellowBars.sub1=s.link===3?s.expires/rules.chain:0;
    if(a==='三技能1段' && c.animTime<rules.turn)
      c.baseY=clamp(c.baseY+c.inputDir.y*dt*6,WORLD.MAP_Y_MIN,WORLD.MAP_Y_MAX);
    if((a==='三技能3段'||a==='三技能3段2') && c.animTime>=c.kitState.action.move.times.at(-1))c.land();
    if(a==='无' && !s.windEnd)clear(c);
    if(s.token && !target(c,w))s.token=null;
  }
  function special(c,w,act){
    const s=state(c),name=c.attackState,t=c.animTime;
    const knee=name==='一技能3段',ult=name==='奥义1'||name==='奥义2';
    if(!knee&&!ult)return false;
    const spec=w.timelines.lee10[name];
    if(ult && !s.event && t>=spec.t){
      act.contacts.push(sourceStrike(c,w,spec).hitTargets);s.event=1;
    }
    if(ult && s.event===1 && t>=.73 && t<.9){
      const victim=w.findNearestEnemy(c);
      if(valid(victim)&&act.contacts[0].has(victim)&&victim.hitState==='浮空'){
        s.token=remember(victim);
        const duration=((name==='奥义1'?7.58:8.47)-t)/c.timelines[name].speed+.24;
        victim.grabFollow(c,null,'抓取受击1',duration,'李莲华',c.facing,1.6*c.facing,2);
        if(victim.followGrabOwner===c)s.event=2;
      }
    }
    if(ult && t>=.9 && s.event===1){
      c.armorLevel=0;enter(c,w,'奥义取消','奥义','未抓中');return true;
    }
    const foe=target(c,w);
    if(knee && !s.event && t>=rules.wrap){
      s.event=1;
      if(foe && Math.abs(foe.baseY-c.baseY)<1.7 && Math.abs(foe.baseX-c.baseX)<=rules.range &&
          foe.airHeight<=8 && ['浮空','僵直'].includes(foe.hitState)){
        c.facing=Math.sign(foe.baseX-c.baseX)||c.facing;
        w.spawnGrabBox({owner:c,label:name,x:foe.baseX,y:c.baseY,w:2,h:2,airRange:[0,8],
          duration:1/60,dmg:0,power:2,orbType:'一技能',grabTag:'忍战李一技能抓取',
          grabEff:'跟随抓取',grabOffsetX:c.facing*1.8,grabHeight:1.5,grabTime:rules.grab,grabAnim:'抓取受击1'});
      }
    }
    if(!foe || foe.hitState!=='抓取'||foe.followGrabOwner!==c)return true;
    if(knee && s.event===1 && t>=spec.t && foe.grabTag==='忍战李一技能抓取'){
      sourceStrike(c,w,spec);s.event=2;
    }
    if(ult && s.event>=2 && foe.grabTag==='李莲华'){
      const times=name==='奥义1'?[1.07,1.5,6.95,7.58]:[1.07,1.5,3,6,8.47];
      if(t>=times[s.event-2]){
        const last=s.event-2===times.length-1;
        w.spawnAttackBox({owner:c,label:name,x:foe.baseX,y:foe.baseY,w:3,h:2,airRange:[0,8],
          duration:1/60,dmg:last?900:260,orbType:'奥义',power:3,hitVfxType:'打击',
          breakGrabTag:last?'李莲华':'',vsGrab:{eff:'击落',param:22,anim:'空中受击1'},
          shakeType:'单次',shakeParam:last?3:1,hitVfxParam:last?5:2});
        s.event++;
      }
    }
    return true;
  }
  return {...base,hpPerBar:rules.hpPerBar,
    init(c){base.init(c);c.kitState.lee=make()},
    tickReserve(c,dt,reset){if(reset){const s=state(c);s.charges=rules.stock;s.reload=s.cd3=0}},
    onOwnerDeath(c){c.kitState.lee=make();c.energy=0;c.kitState.action=null},
    onHealthLoss(c,loss){
      const s=state(c);
      if(s.boost||loss<=0||c.isDead||c.hp<=0)return;
      c.meterUnits+=loss;
      if(c.meterUnits>=rules.hpPerBar){s.boost=rules.burst;c.energy=0}
    },
    onHitCallback(c,tag,t,w){base.onHitCallback(c,tag,t,w)},
    useSkill1(c,w,ctx){return press(c,w,1,ctx)},
    useSubSkill1(c,w,ctx){return press(c,w,3,ctx)},
    useSkill2:wind,
    useUlt(c,w){return c.attackState==='无'||c.cancel.ult?lotus(c,w,'O'):false},
    useAttack(c,w,ctx){
      const s=state(c);
      if(s.windEnd>s.tick && ctx.justPressed && (c.attackState==='无'||c.kitState.action?.type==='二技能')){
        const name=s.air?'普攻4段':'普攻3段';
        clear(c);enter(c,w,name,'普攻','瞬风');return true;
      }
      return base.useAttack(c,w,ctx);
    },
    update(c,dt,w){
      tick(c,w,dt);
      const a=c.kitState.action,s=state(c);
      if(a && a.move.anim===c.attackState && c.hitState==='无'){
        if(c.isFrozen||w.battleTimeStop)return;
        if(c.attackState.startsWith('三技能'))c.stopAtOpponent(w,1.6);
        if(special(c,w,a))return;
        if(/^一技能[12]段$/.test(c.attackState)&&!a.locked){
          const victim=w.findNearestEnemy(c);
          if(valid(victim)&&a.contacts.some(set=>set.has(victim))){s.token=remember(victim);a.locked=true}
        }
      }
      base.update(c,dt,w);
    }
  };
}


  /* ===== src/engine/characters/six.js ===== */
function sourceStrike(ch,w,{box,reverse}) {
  const dir = ch.facing;
  const [x,kbDir,pullX] = dir < 0 ? reverse : [box.x,box.kbDir,box.pullX];

  const release=ch.charId==='kurama' && ch.currentAnim.startsWith('普攻5段')
    ? {breakGrabTag:'九尾抓取',vsGrab:box.vsAir}
    : ch.charId==='pain' && ch.currentAnim==='一技能3段' && box.dmg===100
      ? {breakGrabTag:'天引穿刺',vsGrab:box.vsAir}
    : ch.charId==='madara' && ch.currentAnim==='普攻6段'
      ? {breakGrabTag:'解斑普攻抓取',vsGrab:box.vsStand} : {};
  return w.spawnAttackBox({...box,...release, oncePerTarget:ch.charId==='minato' && ch.currentAnim==='普攻6段', label:ch.currentAnim, owner:ch, x:ch.baseX+x, y:ch.baseY+box.y, kbDir, pullX});
}
// Times use the source clip clock. Damage, reach and cancel windows use web rules.
const expansionKits = (() => {
  const skill = (anim, cd, times, damage, reach, extra = {}) =>
    ({anim, cd, times, damage, reach, ...extra});
  const kits = {
    minato: [
      skill('一技能1段', 8, [], 0, 0),
      skill('二技能1段', 11, [.3,.57,.87,1.1,1.32], 790, 5, {dash: 7}),
      [6,[.3,1.07,2.4,2.7,6.53]]],
    pain: [
      skill('一技能1段', 15, [], 0, 0),
      skill('二技能1段', 12, [.22], 750, 7, {repel: true}),
      [5,[1.33,6,12.8]]],
    madara: [
      skill('一技能1段', 12, [], 0, 0),
      skill('二技能1段', 12, [], 0, 0),
      [6,[]]],
    kurama: [
      skill('一技能1段', 9, [.27,.53,.8,1.13], 730, 7),
      skill('二技能1段', 10, [.2,.4], 480, 5, {dash: 8, follow: skill('子技能二1段',0,[.27,.61,1.35],420,7)}),
      [4,[]]],
    lee: [
      skill('一技能1段', 8, [.25,.37], 440, 4, {dash: 6, follow: skill('一技能2段',0,[.17,.37,.67],390,5)}),
      skill('二技能', 7, [.1,.18], 540, 4, {dash: 5}),
      [6,[.3,1.07,1.5,6.95,7.33,7.58]]],
    jiraiya: [
      skill('一技能火', 10, [.43,.65,.86,1.07], 740, 12),
      skill('二技能荡', 11, [], 0, 0),
      [6,[.28,.6,1,1.4,1.8,2.2]]],
  };
  function begin(ch, w, move, type, sound, startFrame=0) {
    if(type==='普攻' && ch.hitState==='无' && ch.airHeight>0 && ['minato','jiraiya','kurama'].includes(ch.charId))ch.land();
    ch.enterAttackStage(move.anim, move.anim, startFrame, true, w);
    const timeline = ch.timelines[move.anim];
    const sourceWindow = (ch.charId === 'madara' || ch.charId === 'minato' || (ch.charId==='kurama' && /^普攻[123]段$/.test(move.anim))) && type === '普攻' &&
      (timeline.events.some(e => e.fn === '普攻下一段可接') || ch.charId==='minato' && move.anim==='普攻1段');
    const fourth = ch.charId === 'lee' && move.anim === '普攻4段' ? [] : null;
    ch.kitState.action = {move, type, contacts:[], index:0, strikes:timeline?.strikes, dashIndex:0, sourceWindow, fourth};
    if(ch.charId==='minato' && (type==='一技能'||type==='二技能')){
      const act=ch.kitState.action;
      act.swapEnd=timeline.events.find(e=>e.fn==='死水取消换位前摇可接')?.t;
      act.swapLate=timeline.events.find(e=>e.fn==='死水换位后摇可接')?.t;
      const gold=timeline.events.find(e=>e.fn==='死水换位前摇可接');
      if(gold){act.swapStart=gold.t;act.resumeFrame=gold.int}
    }
    if(ch.charId==='jiraiya')partnerAction(ch,move.anim);
    if (sound) w.playSfx(sound);
  }
  const clip = anim => skill(anim,0,[],0,0);
  const valid = t => t && !t.isDead && t.hp > 0 && !t.isInvuln && t.attackState !== '替身';
  function faceAt(ch,t,side=-1) {
    // Minato chases during update, after the opponent may already have moved.
    const chase=ch.charId==='minato', x=chase?t.stepStartX:t.baseX;
    ch.baseX=clamp(x+side*ch.facing*1.6,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX);
    ch.baseY=chase?t.stepStartY:t.baseY;
    ch.facing=Math.sign(x-ch.baseX)||ch.facing;
  }
  function mark(ch,x,y) {
    ch.kitState.mark={x:clamp(x,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX),y};
    ch.kitState.markTime=10.2;
  }
  function markedEnemy(ch,w){
    const m=ch.kitState.kunaiTarget,t=w.findNearestEnemy(ch);
    return m && m.time>0 && valid(t) && m.slot===t.slot && m.life===t.lifeEpoch &&
      m.subs===t.stats.subsUsed ? t : null;
  }
  function capStrike(ch,w){
    ch.land();
    begin(ch,w,clip('二技能盖帽'),'二技能');
  }
  function swap(ch,protection=.18) {
    const {x,y}=ch.kitState.mark, oldX=ch.baseX, oldY=ch.baseY;
    ch.baseX=x; ch.baseY=y;
    mark(ch,oldX,oldY);
    ch.setInvuln(protection);
  }
  // A normal Minato exchanges places with a planted kunai through attack input.
  // Only startup resumes the casting animation. Recovery cancels the move.
  function minatoSwap(ch,w,a){
    const s=ch.kitState, name=a.move.anim, t=ch.animTime+1e-5;
    if(!s.mark || s.markTime<=0 || (!a.swapEnd && !a.swapLate))return false;
    const late=t>=a.swapLate;
    if(!late && (a.resumed || a.swapEnd==null || t>=a.swapEnd))return false;
    if(!ch.command?.jp.attack && !a.earlySlide)return false;
    if(!late && (a.swapStart==null || t<a.swapStart)){
      // Retain the first few ticks of a fast swipe only until this cast opens.
      a.earlySlide=true;
      return true;
    }
    a.earlySlide=false;
    for(const box of w.hitboxes)if(box.owner===ch && box.isFollowOwnerBox)box.alive=false;
    ch.hardStop();
    swap(ch,.15);
    const foe=w.findNearestEnemy(ch);
    if(foe && !ch.inputDir.x)ch.setFacing(foe.stepStartX-ch.baseX);
    const slot=a.type==='一技能'?'s1':'s2';
    if(!name.includes('金身') && s.charge<3 && !(late && name==='一技能命中连段')){
      ch.cd[slot]+=2;
      ch.cdMax[slot]=Math.max(ch.cdMax[slot],ch.cd[slot]);
    }
    if(late){
      ch.land();
      begin(ch,w,clip('技能换位后摇'),a.type);
    }else{
      // Keep the original cast and its meter. Seeking must not repeat its startup.
      ch.enterAttackStage(name,name,a.resumeFrame,true,w);
      a.resumed=true;
      a.released=true;
      a.goldGround=false;
    }
    s.action.swapAt=ch.animTime;
    return true;
  }
  // Follow-ups are permissions from one action, independent of orb credit and cooldown.
  function canFollow(ch,w,slot){
    const a=ch.kitState.action,m=kits[ch.charId][slot-1],t=w.findNearestEnemy(ch);
    if(!m.follow||!a||a.move.anim!==m.anim||ch.attackState!==m.anim||
        ch.hitState!=='无'||ch.isDead||!valid(t)||ch.animTime<m.times[0])return false;
    return a.contacts.some(set=>set.has(t)) && a.victim?.slot===t.slot &&
      a.victim.life===t.lifeEpoch && a.victim.subs===t.stats.subsUsed;
  }
  function enterSusano(ch){
    const s=ch.kitState;
    if(s.susano)return;
    s.susano={moveSpeed:ch.moveSpeed,colliderW:ch.colliderW,colliderH:ch.colliderH};
    s.boost=8.8;
    ch.s1Stage2Timer=0;
    ch.moveSpeed*=.58;
    ch.colliderW=12;
    ch.colliderH=3;
    ch.armorLevel=3;
  }
  function leaveSusano(ch){
    const s=ch.kitState;
    if(!s.susano)return;
    Object.assign(ch,s.susano);
    s.susano=null;
    s.boost=ch.energy=0;
    if(!ch.isShield && ch.attackState!=='奥义')ch.armorLevel=ch.isSuperArmor?2:0;
  }
  function tickMadara(ch,w,dt){
    const s=ch.kitState;
    s.fire=w.effects.some(f=>f.owner===ch && activeFire(f))?1:0;
    ch.yellowBars.s1=ch.s1Stage2Timer/3;
    ch.yellowSecs.s1=ch.s1Stage2Timer;
    if(s.susano && !ch.isFrozen){
      s.boost=Math.max(0,s.boost-dt);
      ch.energy=Math.min(100,s.boost*100/7);
      if(s.boost<1e-6 && ch.attackState==='无' && ch.hitState==='无'){
        leaveSusano(ch);
        begin(ch,w,clip('须佐结束'),'退场');
        s.action.fromSusano=true;
      }
    }
    // The owner disappears during the separate finisher timeline. Resume
    // the original recovery on B6. Interruption must not leave a paused actor.
    const fx=s.finisher;
    if(fx){
      if(ch.attackState!=='奥义'||ch.hitState!=='无'||!fx.alive){
        fx.alive=false;
        s.finisher=null;
      }else ch.animTime=3.15;
    }
  }
  // BoxCollider2D curves are separate from the damage boxes. The collider
  // switches off before the final hit and stays off during the spread.
  function activeFire(f){
    return f.alive && f.unitySceneKey==='madara:一技能火' &&
      f.animTime>=2/15-1e-5 && f.animTime<14/15-1e-5;
  }
  function touchingFire(w,f,x,width,depth){
    return w.effects.find(flame=>{
      if(flame.owner!==f.owner || !activeFire(flame))return false;
      const early=flame.animTime<4/15-1e-5;
      const center=flame.x+flame.facing*(early?3.6913042:6.262441);
      return Math.abs(flame.y-f.y)<=(depth+(early?2.5:3))/2 &&
        Math.abs(x-center)<=(width+(early?8.258654:13.400928))/2;
    });
  }
  function windContact(f,dt,w){
    if(f.ignited || f.animTime<.1-1e-5 || f.animTime>=.45-1e-5)return;
    const flame=touchingFire(w,f,f.x,6.3,2.5);
    if(!flame)return;
    // OnTriggerEnter2D: wind frame 20 at 20 Hz and fire frame 22 at 15 Hz.
    f.ignited=true;
    f.switchStage(f.animName,20,{...f.timeline,sampleRate:20});
    flame.ignited=true;
    flame.state.loops=0;
    flame.switchStage('一技能火',22,{...w.getVfxTimeline('madara:一技能火'),sampleRate:15},null,'madara:一技能火');
  }
  function madaraEffect(ch,w,name){
    const key='madara:'+name,timeline=w.getVfxTimeline(key),dir=ch.facing;
    const ult=name==='奥义特效',s=ch.kitState;
    const fx=w.spawnEffect({
      owner:ch,animName:name,unitySceneKey:key,timeline,facing:dir,
      x:ch.baseX+dir*(ult?5:3.5),y:ch.baseY,
      onUpdate:ult?null:windContact,
      onEvent(f,anim,n,world){
        const ch=f.owner,dir=f.facing;
        if(ult && n===6){ch.kitState.finisher=null;return;}
        if(!ult && n===1){f.moveHorizontal(16,45);return;}
        if(ult && (n===12||n===3)){
          const first=n===12;
          world.spawnGrabBox({owner:ch,ownerVfx:f,label:'奥义',x:f.x,y:f.y,w:first?40:35,h:6,
            followType:'不跟随',airRange:[0,14],duration:.2,dmg:first?200:300,power:2,orbType:'奥义',
            canGrabGround:true,grabTag:'解斑奥义抓取',breakGrabTag:'解斑奥义抓取',grabEff:'固定抓取',
            grabHeight:first?3:.3,grabAnim:'空中受击1',grabTime:4,kbDir:1,shakeType:'单次',shakeParam:3,hitFilter:'闪白'});
          return;
        }
        const b=timeline.boxes[n];
        if(!b)return;
        world.spawnAttackBox({...b,owner:ch,ownerVfx:f,oncePerTarget:!ult,label:ult?'奥义':'一技能2段',
          x:f.x+dir*b.x,y:f.y+b.y,kbDir:b.kbDir,pullX:dir*b.pullX});
      }
    });
    fx.animTime=-WORLD.FIXED_DT;
    if(ult)s.finisher=fx;
  }
  function pullStage(ch,w,stage){
    const name='万象天引'+stage,key='pain:'+name,act=ch.kitState.action,dir=ch.facing;
    const fx=w.spawnEffect({owner:ch,animName:name,unitySceneKey:key,timeline:w.getVfxTimeline(key),
      x:ch.baseX,y:ch.baseY,facing:dir,
      onEvent(f,anim,n,world){
        if(ch.hitState!=='无'||ch.kitState.action!==act){f.alive=false;return;}
        const label=act.move.anim;
        const hit=impactFromClip(world,f,n,label);
        if(hit){act.contacts.push(hit.hitTargets);return;}
        if(stage===3 && n===2){
          const grab=world.spawnGrabBox({owner:ch,ownerVfx:f,label,x:f.x+dir*3,y:f.y,
            w:9,h:2.2,airRange:[0,7],duration:.15,oncePerTarget:true,followType:'不跟随',
            dmg:0,power:2,orbType:'一技能',canGrabGround:true,grabTag:'天引穿刺',
            breakGrabTag:'天引',grabEff:'固定抓取',grabAnim:'抓取受击1',grabOffsetX:-1.5*dir,
            grabHeight:1,grabTime:1.55,kbDir:1});
          act.contacts.push(grab.hitTargets);
        }
        if(stage===1 && n===2 || stage===2 && (n===1||n===3)){
          const first=stage===1,slam=n===3;
          const grab=world.spawnGrabBox({owner:ch,ownerVfx:f,label,x:f.x+dir*(first?2.77:4.6),y:f.y,
            w:first?8:11,h:2.2,airRange:[0,7],duration:.2,oncePerTarget:true,followType:'不跟随',
            dmg:first?250:slam?150:70,power:2,orbType:'一技能',canGrabGround:true,
            grabTag:'天引',breakGrabTag:'天引',grabEff:'固定抓取',grabAnim:slam?'空中受击1':'抓取受击1',
            grabHeight:first?1:slam?.1:5,grabTime:first?.42:slam?.25:.45,kbDir:1,shakeType:'单次',shakeParam:slam?3:1});
          act.contacts.push(grab.hitTargets);
        }
      }
    });
    fx.animTime=-WORLD.FIXED_DT;
  }
  function dragonContact(f,dt,w){
    if(f.ignited)return;
    const dive=f.animName.endsWith('2段');
    if(dive ? f.animTime<.6-1e-5 || f.animTime>2.5 : f.animTime<1/7-1e-5 || f.animTime>1+1/7)return;
    if(!touchingFire(w,f,f.x+f.facing*(dive?0:.23),dive?18:27.5,5))return;
    f.ignited=true;
    const name='解斑火木龙'+(dive?'2段':''),key='madara:'+name;
    if(dive)f.switchStage(name,20,w.getVfxTimeline(key),null,key);
    else{
      f.animName=name;f.unitySceneKey=key;
      f.timeline=w.getVfxTimeline(key);
    }
  }
  function fieldEffect(ch,w,name,offset,label,free=false){
    const key='madara:'+name,dir=ch.facing;
    const dragon=name==='解斑木龙',fire=name==='一技能火'||name==='一技能强化火';
    const fx=w.spawnEffect({owner:ch,animName:name,unitySceneKey:key,timeline:w.getVfxTimeline(key),
      x:clamp(ch.baseX+dir*offset,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX),y:ch.baseY,facing:dir,
      state:{loops:0},onUpdate:dragon?dragonContact:null,
      onEvent(f,anim,n,world){
        const ch=f.owner;
        // 1.43 B3 and B61 jump inside their own clips. B5 starts a fresh counter.
        if(fire){
          if(n===5)f.state.loops=0;
          if((n===3||n===61) && f.state.loops<(anim==='一技能强化火'?4:2)){
            f.state.loops++;
            f.switchStage(anim,n===3?7:26,{...f.timeline,sampleRate:15});
            return;
          }
        }else if(anim==='一技能分身' && n===2 && f.state.loops<4){
          f.state.loops++;
          f.switchStage(anim,14);
          return;
        }
        if(dragon && !anim.endsWith('2段')){
          if(n===1)dragonContact(f,0,world);
          if(n===5&&free){
            const next=f.animName+'2段',scene='madara:'+next;
            f.x=clamp(f.x+dir*17,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX);
            f.switchStage(next,0,world.getVfxTimeline(scene),null,scene);
            return;
          }
        }else if(dragon && (n>=3 && n<=5 || n===52)){
          const tag='解斑木龙2段抓取',hot=anim==='解斑火木龙2段';
          world.spawnGrabBox({owner:ch,ownerVfx:f,label,x:f.x,y:f.y,w:n===52?15:16,h:2,airRange:[0,10],
            followType:'跟随底座',duration:.15,oncePerTarget:true,dmg:n===52?40:hot?70:n===5?100:50,power:2,orbType:'二技能',
            canGrabGround:true,grabTag:tag,breakGrabTag:tag,grabEff:'固定抓取',grabHeight:n===4?.1:1.5,
            grabTime:3,grabAnim:n>=5?'抓取受击1':'空中受击1',kbDir:1});
        }
        impactFromClip(world,f,n,fire&&f.ignited?'一技能2段':label);
      }
    });
    fx.animTime=-WORLD.FIXED_DT;
  }
  function madaraEvent(ch,name,code,w){
    if(ch.hitState!=='无'||ch.attackState!==name)return;
    const a=ch.kitState.action;
    if(name==='须佐结束' && code===3 && a?.fromSusano){
      ch.cancel.s1=ch.cancel.s2=ch.cancel.attack=true;
    }
    if(name==='组合技'){
      const tag='解斑组合技抓取';
      if(code===11){
        w.spawnGrabBox({owner:ch,label:name,x:ch.baseX,y:ch.baseY,w:25,h:3,airRange:[0,13],
          followType:'不跟随底座',duration:.25,oncePerTarget:true,dmg:600,power:2,orbType:'奥义',
          canGrabGround:true,grabTag:tag,breakGrabTag:tag,grabEff:'固定抓取',grabHeight:.1,
          grabTime:2.5,grabAnim:'空中受击1',kbEff:'停止',kbPower:2,kbDir:1,grabCallback:'组合技抓取命中检测',
          shakeType:'单次',shakeParam:2,hitFilter:'闪白'});
      }
      if(code===12 && (!valid(a.caught)||a.caught.hitState!=='抓取'||a.caught.grabTag!==tag)){
        begin(ch,w,clip('须佐结束'),'退场');
        return;
      }
      if(code===3)w.triggerTimeStop(ch,1.4);
    }
    if(name==='二技能1段'){
      if(code===11)a.canRelease=true;
      if(code===2)a.canRelease=false;
      if(code===3){
        a.riding=true;
        ch.dashHorizontal(18,18,30);
        ch.jump(13,25,20);
      }
      if(code===4)ch.setInvuln(.5);
      if(code===41)ch.teleport4Way(0,4.5,2);
      if(code===5)ch.jump(10,-35,30);
      if(code===7){ch.land();a.riding=false;}
    }
    if(name==='二技能2段' && code===1)ch.dashHorizontal(1,25,20);
    if(name==='一技能1段' && code===2)ch.dashHorizontal(.5,25,20);
    const direct=ch.timelines[name]?.direct?.[ch.firedEventIdx-1];
    if(direct && ['组合技','二技能1段','一技能1段','一技能长按'].includes(name))sourceStrike(ch,w,direct);
    if(name==='奥义'){
      if(code===3)enterSusano(ch);
      if(code===4 && ch.kitState.susano)ch.endAttack();
      if(code===5 && ch.kitState.action?.finish)madaraEffect(ch,w,'奥义特效');
    }
    if(name==='一技能1段' && code===3)fieldEffect(ch,w,'一技能火',5.5,name);
    if(name==='一技能长按'){
      if(code===2)fieldEffect(ch,w,'一技能分身',0,name);
      if(code===3)fieldEffect(ch,w,'一技能强化火',5.5,name);
    }
    if(code===2 && (name==='二技能1段'||name==='二技能2段')){
      const free=name==='二技能2段';
      fieldEffect(ch,w,'解斑木龙',free?5:1,name,free);
    }
    if(name==='一技能2段' && code===3)madaraEffect(ch,w,'一技能火风');
    if(name==='普攻5段' && code===3){
      const dir=ch.facing;
      w.spawnGrabBox({owner:ch,label:name,x:ch.baseX+5*dir,y:ch.baseY,w:16,h:2,airRange:[0,10],
        followType:'不跟随底座',duration:.2,dmg:180,power:2,orbType:'普攻',canGrabGround:true,
        grabTag:'解斑普攻抓取',breakGrabTag:'解斑普攻抓取',grabEff:'固定抓取',grabHeight:3.5,
        grabAnim:'抓取受击1',grabTime:1.2,grabOffsetX:.5*dir,kbEff:'水平击退',kbPower:2,
        kbDir:1,kbSpd:1,kbDrag:10,selfHitstop:.1,shakeType:'单次',shakeParam:2,hitFilter:'闪白'});
    }
  }
  function cast(ch,w,slot,ctx) {
    const key='s'+slot, type=slot===1?'一技能':'二技能';
    const id=ch.charId, s=ch.kitState, a=s.action;
    const air=ch.airHeight>.1 || ch.isJumping;
    let move=kits[id][slot-1];
    if (id==='kurama' && ctx.justPressed && s.follow>0 && (slot===2||ch.cd.s1<=0))
      return followFox(ch,w,slot===1?3:2);
    if (id!=='kurama' && ctx.justPressed && canFollow(ch,w,slot)) {
      begin(ch,w,move.follow,type,ch.config.audio.a3);
      return true;
    }
    if(id==='pain' && slot===1 && ctx.justPressed && (ch.s1Stage2Timer>0||ch.s1Stage3Timer>0) &&
       (ch.attackState==='无'||ch.cancel.s1)){
      const third=ch.s1Stage3Timer>0;
      ch.land();
      ch.s1Stage2Timer=0;ch.s1Stage3Timer=third?0:3;
      ch.setCooldown(type,third?12:15);
      begin(ch,w,clip(third?'一技能3段':'一技能2段'),type,ch.config.audio.s1);
      return true;
    }
    if(id==='madara' && slot===1 && !s.susano && ch.s1Stage2Timer>0 && ctx.isFresh &&
       (ch.attackState==='无'||ch.cancel.s1)){
      ch.s1Stage2Timer=0;
      ch.setCooldown(type,12);
      begin(ch,w,clip('一技能2段'),type,ch.config.audio.s1);
      return true;
    }
    const target=id==='pain' && slot===2 && a?.confirmed && ch.attackState==='普攻4段' && w.findNearestEnemy(ch);
    const heldGrab=valid(target) && target.hitState==='抓取' && target.followGrabOwner===ch && target.grabTag==='超哥普攻1';
    if (ch.cd[key]>0 || (ch.attackState!=='无' && !ch.cancel[key] && !heldGrab)) return false;
    if(id==='minato') {
      if(slot===2 && ch.attackState==='一技能命中连段' && !markedEnemy(ch,w))return false;
      if(s.charge>=3) {
        s.charge=0;
        move=clip(slot===1?'一技能金身飞雷神':'二技能金身螺旋丸');
      } else {
        s.charge++;
        if(slot===2 && ch.attackState==='一技能命中连段'){
          ch.setCooldown(type,move.cd);
          capStrike(ch,w);
          return true;
        }
      }
    }
    if(id==='pain' && slot===2) {
      ch.setInvuln(.24);
      if(heldGrab){
        ch.land();
        move={...move,anim:'二技能3段',times:[.9166667],damage:650,breakTag:'超哥二技能'};
      }
    }
    if(id==='kurama' && slot===2 && air)
      move=skill('二技能空中',10,[.21,.46],510,6,{dash:7});
    if((id==='pain'||id==='madara'&&!s.susano)&&slot===1)ch.s1Stage2Timer=3;
    if(id==='madara' && s.susano)
      move=slot===1?skill('一技能1段（须佐）',10,[.36,.72,1.1],960,15):
        skill('二技能1段（须佐）',13,[.25,.55],1050,9,{repel:true});
    if(id==='jiraiya' && !s.normal && slot===1 && air)move=clip('一技能超大玉');
    if(id==='jiraiya' && s.normal) {
      move=slot===1?clip(air?'一技能超大玉':'一技能丸跑'):
        skill('二技能针普',11,[.25,.55],590,5,{repel:true});
      if(slot===2)ch.setInvuln(.23);
    }
    ch[key+'Hit']=false;
    ch.setCooldown(type,kits[id][slot-1].cd);
    begin(ch,w,move,type,ch.config.audio[key]);
    if(move.anim==='一技能丸跑')ch.startSpeedOverride(ch.moveSpeed*.7);
    if(move.anim==='二技能金身螺旋丸'&&!air)s.action.goldGround=true;
    return true;
  }
  function canFollowFox(ch,w) {
    const s=ch.kitState;
    const foe=w.findNearestEnemy(ch);
    if(!valid(foe)||s.foxSlot!==foe.slot||s.foxEpoch!==foe.lifeEpoch||s.foxSubs!==foe.stats.subsUsed)return false;
    if (!s.follow || (ch.attackState!=='无' && !['二技能1段','二技能空中'].includes(ch.attackState))) return false;
    return true;
  }
  function followFox(ch,w,slot) {
    if(!canFollowFox(ch,w))return false;
    const s=ch.kitState;
    s.follow=0;
    if(slot===3){
      ch.setCooldown('一技能',kits.kurama[0].cd);
      begin(ch,w,skill('组合技一',0,[.25],kits.kurama[0].damage,7),'一技能',ch.config.audio.s1);
      s.action.combo=true;
      return true;
    }
    begin(ch,w,slot===1?clip('子技能一1段'):kits.kurama[1].follow,
      '二技能',ch.config.audio.a3);
    return true;
  }
  function sub(ch,w,ctx) {
    return ch.charId==='kurama' && ctx.justPressed && ch.kitState.lock<=0 && followFox(ch,w,1);
  }
  function foxEffect(ch,w,name,x,duration,scale=1){
    w.spawnPureVfx(name,x,ch.baseY,ch.facing,{unitySceneKey:'kurama:'+name,duration,scale});
  }
  function foxBlast(ch,w,x,width,dmg,last,extra={}){
    const reaction=last?{eff:'击飞',param:10,anim:'空中受击1'}:
      {eff:'僵直',param:.45,anim:'地面受击1'};
    return w.spawnAttackBox({owner:ch,label:ch.attackState,x,y:ch.baseY,w:width,h:12,airRange:[0,15],
      duration:.06,oncePerTarget:true,dmg,orbType:'奥义',power:3,vsStand:reaction,vsAir:reaction,
      vsGround:reaction,hitstop:last?.1:.025,shakeType:'单次',shakeParam:last?3:1,
      hitVfxType:'打击',hitVfxParam:last?4:1,hitFilter:'闪白',...extra});
  }
  // The first three shots lock a world-space lane when fired. The separate
  // explosion clips land later, so changing direction cannot steer old shots.
  function foxBarrage(ch,w,a,t){
    const width=(WORLD.MAP_X_MAX-WORLD.MAP_X_MIN)/3;
    const i=a.shots.length;
    if(t+1e-5>=[.267,1,1.733,2.533][i]){
      const zone=ch.inputDir.y<0?0:Math.sign(ch.inputDir.x);
      const last=i===3,x=last?0:width*zone;
      const n=last?4:zone+2;
      foxEffect(ch,w,'奥义长按爆炸'+n,x,last?3.05:2.05,last?.8:.6);
      a.shots.push({x,n,t,index:0});
    }
    for(const shot of a.shots){
      const last=shot.n===4;
      const beats=last?[.5,.66,.82,1,1.15,1.3]:shot.n===3?[.6,.85,1.1]:[.6,.8,1];
      if(t-shot.t+1e-5>=beats[shot.index]){
        const end=++shot.index===beats.length;
        foxBlast(ch,w,shot.x,last?width*3:width,last?(end?300:105):(end?155:110),end&&last);
      }
    }
  }
  function foxEvent(ch,w,name,code){
    const a=ch.kitState.action,dir=ch.facing;
    if(!a||a.move.anim!==name)return;
    if(name==='仙人模式' && code===2){
      foxBlast(ch,w,ch.baseX,12,300,true,{orbType:'秘卷',power:2,h:6,hitCallback:'清除霸体'});
      w.playSfx('assets/audio/scroll_dispel.mp3');
    }
    if(name==='子技能一1段'){
      const tag='九鸣子技能抓取';
      if(code===2)w.spawnGrabBox({owner:ch,label:name,x:ch.baseX+dir*4,y:ch.baseY,w:10,h:2,
        airRange:[0,10],duration:.15,dmg:150,power:2,orbType:'二技能',canGrabGround:true,
        grabTag:tag,grabEff:'跟随抓取',grabHeight:1,grabAnim:'抓取受击1',grabTime:1.1,
        grabOffsetX:dir*3,kbEff:'停止',kbPower:2,kbDir:1});
      if(code===5)foxBlast(ch,w,ch.baseX+dir*3,8,400,true,{h:2.8,power:2,orbType:'二技能',
        breakGrabTag:tag,vsGrab:{eff:'击飞',param:10,anim:'空中受击1'}});
    }
    if(name==='组合技二'&&code===3)foxEffect(ch,w,a.slideBomb?'组合技2':'组合技1',ch.baseX+dir*4,1.4);
    if(name==='一技能1段'){
      if(code===5)foxEffect(ch,w,'手里剑飞行',ch.baseX+dir*3,.55,.65);
      if(code===6)foxEffect(ch,w,'手里剑爆炸',ch.baseX+dir*4,2.7,.7);
    }
    if(name==='奥义'&&code===3){
      a.impact=clamp(ch.baseX+dir*5,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX);
      foxBlast(ch,w,a.impact,13,250,false,{h:4});
    }
  }
  // Partner clips run on simulation time. A new cue replaces any pending beats.
  function cuePartner(ch,name,recall=false) {
    const s=ch.kitState, old=s.partner;
    const x=clamp(ch.baseX-1.7*ch.facing,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX);
    const stay=old && !recall;
    s.partner={name:'蛤蟆'+name,x:stay?old.x:x,y:stay?old.y:ch.baseY,
      dir:ch.facing,time:0,index:0};
  }
  function snapPartner(ch) {
    const p=ch.kitState.partner;
    p.x=ch.baseX;p.y=ch.baseY;
  }
  function partnerAction(ch,name) {
    if(!ch.kitState.normal)return;
    const cue={'普攻1段普':'1a','普攻2段普':'2a','普攻4段普':'4a',
      '一技能丸跑':'喷水','二技能针普':'吐舌'}[name];
    if(cue)cuePartner(ch,cue);
    if (name==='普攻3段普'||name==='普攻5段普'){
      cuePartner(ch,'出场',name==='普攻5段普'||ch.inputDir.y<0);
      if(name==='普攻3段普' && ch.inputDir.y<0)snapPartner(ch);
      ch.kitState.partner.song=true;
    }
  }
  function partnerBeat(ch,w,p,ev) {
    const water=p.name==='蛤蟆喷水', tongue=p.name==='蛤蟆吐舌';
    const offsets={'蛤蟆1a':[1],'蛤蟆2a':[1,2,3],'蛤蟆4a':[1,2],'蛤蟆喷水':[1],'蛤蟆吐舌':[2]};
    if(!(p.song && ev.int===1) && !offsets[p.name]?.includes(ev.int))return;
    // Front extents from the staff sprites, in world units at their event frames.
    const reach=tongue?11:water?11:p.song?8:p.name==='蛤蟆1a'?5.1:
      p.name==='蛤蟆2a'?[0,3.5,2.6,4.4][ev.int]:4.1;
    const box={owner:ch,label:p.name,x:p.x+(p.song?0:reach*.5*p.dir),y:p.y,
      w:reach,h:2,airRange:[0,5],duration:.065,power:1,kbDir:p.dir,
      orbType:water?'一技能':tongue?'二技能':'普攻',dmg:water?42:tongue?65:36,
      hitVfxType:'打击',hitVfxParam:1,hitstop:.025,selfHitstop:0};
    if(tongue) {
      w.spawnGrabBox({...box,grabTag:'蛤蟆吐舌抓取',grabEff:'固定抓取',grabAnim:'抓取受击1',
        grabTime:.65,grabHeight:1,grabOffsetX:-1.2*p.dir,canGrabGround:false});
      return;
    }
    const up={eff:'击飞',param:water?8:5,anim:'空中受击1'};
    w.spawnAttackBox({...box,vsStand:water?up:{eff:'僵直',param:.27,anim:'地面受击1'},
      vsAir:up,vsGround:{eff:'暂无'}});
  }
  function updatePartner(ch,w,dt) {
    const s=ch.kitState;
    if(s.normal && !s.partner)cuePartner(ch,'待机');
    const p=s.partner;
    if(!p || ch.isFrozen || w.battleTimeStop || !w.isFighting)return;
    if(ch.hitState!=='无' && p.name!=='蛤蟆退场' && p.name!=='蛤蟆待机'){
      cuePartner(ch,'待机');
      return;
    }
    const clip=w.timelines.jiraiyaPartner?.[p.name];
    if(!clip)return;
    p.time+=dt;
    while(p.index<clip.events.length && clip.events[p.index].t<=p.time+1e-6)
      partnerBeat(ch,w,p,clip.events[p.index++]);
    if(p.time>=clip.duration){
      if(s.normal)cuePartner(ch,'待机');
      else s.partner=null;
    }
  }
  // The two forms share items and ultimate points, but not skill cooldowns.
  function changeJiraiya(ch) {
    const s=ch.kitState;
    for(const key of ['s1','s2']){
      const other=s.reserve[key];
      s.reserve[key]={left:ch.cd[key],max:ch.cdMax[key],hit:ch[key+'Hit']};
      ch.cd[key]=other.left;
      ch.cdMax[key]=other.max;
      ch[key+'Hit']=other.hit;
    }
    s.normal=!s.normal;
    cuePartner(ch,s.normal?'出场':'退场',s.normal);
  }
  function jiraiyaBranch(ch,w,a,next) {
    const s=ch.kitState, name=a.move.anim, t=ch.animTime;
    const input=ch.command;
    if(name==='普攻5段'||name==='普攻5段普'){
      if(!a.arrived && t>=.38){
        const target=w.findNearestEnemy(ch);
        if(s.markTime>0 && valid(target) && target.slot===s.markSlot && target.lifeEpoch===s.markEpoch){
          faceAt(ch,target);
        }
        if(s.partner?.song)snapPartner(ch);
        a.arrived=true;
      }
      // Check uninterrupted A from entry through the fourth animation event.
      if(!input?.held.attack)a.tap=true;
      if(!a.tap && !a.changed && t>=.45){
        changeJiraiya(ch);
        a.changed=true;
      }
    }
    if(!s.normal && name==='普攻4段' && t>=.32){
      if(!a.jumped){a.jumped=true;ch.jump(2.6,12,8);}
      ch.cancel.s1=true;
    }
    if(name==='一技能丸跑'){
      const foe=w.findNearestEnemy(ch);
      const marked=s.markTime>0 && valid(foe) && s.markSlot===foe.slot && s.markEpoch===foe.lifeEpoch;
      if(input?.jp.attack || t>=1.3){
        ch.stopSpeedOverride();
        next(clip('一技能丸冲'));
        const distance=foe?(foe.baseX-ch.baseX)*ch.facing:6;
        if(distance>2)ch.dashHorizontal(Math.min(5,distance-2),25,25);
        return true;
      }
      if(!a.released && marked && t>=.3 && t<.4){
        ch.stopSpeedOverride();
        changeJiraiya(ch);
        s.markTime=0;
        return next(clip('一技能超大玉'));
      }
    }
    if(name==='二技能针普' && input?.jp.attack && t<.73)
      return next(skill('二技能扎普',0,[.25,.56],730,7,{dash:4}));
    return false;
  }
  function branch(ch,w,a) {
    const s=ch.kitState,id=ch.charId,t=ch.animTime,name=a.move.anim;
    const foe=w.findNearestEnemy(ch),input=ch.command;
    const key=a.type==='一技能'?'skill1':a.type==='二技能'?'skill2':'ultimate';
    if(!input?.held[key])a.released=true;
    const hold=!a.released;
    const slide=input?.jp.attack && (input.slidePair===key+'->attack'||hold);
    const next=move=>{begin(ch,w,move,a.type);return true;};
    const hit=valid(foe) && a.contacts?.some(set=>set.has(foe));
    if(hit && !a.confirmed){
      a.confirmed=true;
      if(id==='kurama' && ['二技能1段','二技能空中'].includes(name)){
        s.follow=.8;s.foxSlot=foe.slot;s.foxEpoch=foe.lifeEpoch;s.foxSubs=foe.stats.subsUsed;
      }
      if(id==='pain' && name==='普攻4段' && foe.hitState!=='抓取'){
        const tag='超哥普攻1';
        foe.grabFollow(ch,null,'抓取受击1',2.1,tag,ch.facing,1.6*ch.facing,1);
        a.confirmed=foe.hitState==='抓取' && foe.followGrabOwner===ch;
        if(a.confirmed)ch.jump(1.8,12,8);
      }
    }
    if(id==='minato'){
      if(name==='普攻5段' && t<.5 && ch.airHeight>4.5)ch.hover(4.5);
      if(minatoSwap(ch,w,a))return true;
      if(a.goldGround && hold && t>=.2)return next(clip('二技能金身抓取'));
      if(name==='一技能1段'){
        if(hold && t>=.2 && !a.index){
          next(clip('一技能高跳'));ch.jump(4,15,10);return true;
        }
        if(hit){faceAt(ch,foe,1);return next(clip('一技能命中连段'));}
      }
      if(name==='一技能高跳' && input?.jp.skill2 && ch.cd.s2<=0 && ch.airHeight>.1){
        s.charge=s.charge>=3?0:s.charge+1;
        ch.setCooldown('二技能',11); ch.s2Hit=false;
        begin(ch,w,clip('二技能金身螺旋丸'),'二技能',ch.config.audio.s2);
        return true;
      }
      if(name==='一技能高跳' && hit && markedEnemy(ch,w)){
        ch.land();faceAt(ch,foe,1);
        // The planted hit joins the combo at frame 17, skipping the opening slash.
        begin(ch,w,clip('一技能命中连段'),a.type,null,17);
        while(s.action.strikes[s.action.index]?.t<ch.animTime)s.action.index++;
        ch.cancel.s2=true;
        return true;
      }
      if(name==='二技能1段' && t>=.2 && !a.index && hold && markedEnemy(ch,w)){
        capStrike(ch,w);return true;
      }
      if(name==='一技能金身飞雷神' && a.confirmed && !a.broken){
        if(!valid(foe) || !a.contacts[0].has(foe) || Math.abs(foe.baseY-ch.baseY)>2)a.broken=true;
        else if(t>=[.62,1.05,1.49,1.94,2.39,2.75][a.warps||0]){
          a.warps=(a.warps||0)+1;
          faceAt(ch,foe,1);
          if(a.warps===6)ch.facing*=-1;
          else {
            const cut=skill(name,0,[0],175,4,{pull:true});
            strike(ch,w,{move:cut,index:0,type:a.type});
          }
        }
      }
    }
    if (id==='pain'){
      if(a.type==='一技能' && slide && (name==='一技能1段'||name==='一技能2段')){
        a.shortcut=true;input.consume('attack');
      }
      if(name==='一技能1段' && (hold||a.shortcut) && hit && t>=.46 &&
         (foe.hitState==='抓取'&&foe.grabTag==='天引'||foe.hitState==='僵直'||foe.hitState==='浮空')){
        ch.s1Stage2Timer=0;ch.s1Stage3Timer=a.shortcut?0:3;
        ch.setCooldown('一技能',a.shortcut?12:15);
        return next(clip(a.shortcut?'一技能3段':'一技能2段'));
      }
      if(name==='一技能2段' && (hold||a.shortcut) && hit && t>=1.12 && foe.hitState==='抓取'&&foe.grabTag==='天引'){
        ch.s1Stage3Timer=0;ch.setCooldown('一技能',12);
        return next(clip('一技能3段'));
      }
      if(name==='一技能3段' && hit && hold && t>1.91 && foe.hitState==='浮空')
        return next(skill('一技能4段',0,[.63],350,9,{pull:true}));
      if(name==='二技能1段' && !a.index && (slide || hold && t>=.19)){
        const tag=a.breakTag;
        next(skill('二技能2段',0,[.18,.42,.68,1.12,1.55],900,9,{repel:true,breakTag:tag}));
        ch.setInvuln(.35);return true;
      }
      if(name==='奥义' && hit && a.index<3 && foe.hitState==='僵直' && a.caught!==a.index){
        a.caught=a.index;
        foe.grabFollow(ch,null,'抓取受击1',(a.move.times[a.index]-t)/Math.max(.1,ch.animSpeed*ch.timelines[name].speed)+.25,'地爆',ch.facing,3*ch.facing,3);
        a.breakTag='地爆';
      }
    }
    if(id==='kurama' && name==='二技能1段' && hold && t>=.16 && !a.index && !a.charged){
      a.charged=true;
      a.move={...a.move,times:[.34,.54],damage:620,dash:12};
    }
    if(id==='kurama' && name==='奥义' && hold && ch.cancel.combo){
      ch.enterAttackStage('奥义长按','奥义长按',0,false,w);
      a.move=clip('奥义长按');
      a.shots=[];
      return true;
    }
    if(id==='kurama' && name==='奥义长按')foxBarrage(ch,w,a,t);
    if(id==='kurama' && name==='奥义' && a.impact!=null && a.index<15 && t+1e-5>=2.77+a.index*.15){
      const last=++a.index===15;
      foxBlast(ch,w,a.impact,16,last?300:100,last,{h:7});
    }
    if(id==='kurama' && name==='一技能1段'){
      // The recorded variant also permits this shortcut in normal duels.
      if(t<.267 && slide){
        ch.land();
        next(skill('组合技二',0,[.5,1.05,1.2],kits.kurama[0].damage,9));
        s.action.slideBomb=true;
        return true;
      }
      if(!a.jumped && hold && t>.2){
        ch.jump(3,14,10);a.jumped=true;
      }
      if(a.jumped && ch.airHeight>.1 && ch.cd.s2<=0)ch.cancel.s2=true;
    }
    if(id==='madara' && name==='一技能1段' && t<.30 && slide){
      ch.s1Stage2Timer=0;
      ch.setCooldown('一技能',12);
      return next(clip('一技能长按'));
    }
    if(id==='madara' && name==='二技能1段' && a.canRelease && hold)
      return next(clip('二技能2段'));
    if(name==='秘卷反弹'&&ch.isShield){
      if(input?.jp.attack){
        ch.endShield();
        begin(ch,w,clip('普攻5段'),'普攻',ch.config.audio.a5);
        return true;
      }
      if(t>=1.5769231){ch.endShield();ch.endAttack();return true}
    }
    if((name==='组合技一'||name==='组合技二'&&!a.slideBomb)&&
       (!valid(foe)||foe.lifeEpoch!==s.foxEpoch||foe.stats.subsUsed!==s.foxSubs||foe.slot!==s.foxSlot)){
      ch.endAttack();return true;
    }
    if(id==='kurama' && a.combo && a.index){
      if(!a.confirmed && t>a.move.times[0]+.1){ch.endAttack();return true}
      if(a.confirmed && name==='组合技一' && !a.gripped){
        if(!valid(foe)||foe.hitState!=='僵直'){ch.endAttack();return true}
        foe.grabFollow(ch,null,'抓取受击1',1.6,'微型尾兽玉',ch.facing,2*ch.facing,1);
        a.gripped=true;
      }
      if(a.confirmed && name==='组合技一' && t>=.95){
        if(foe.followGrabOwner!==ch||foe.hitState!=='抓取'){
          ch.endAttack();return true;
        }
        return next(skill('组合技二',0,[.5,1.05,1.2],kits.kurama[1].follow.damage,7,{breakTag:'微型尾兽玉'}));
      }
    }
    if(id==='jiraiya')return jiraiyaBranch(ch,w,a,next);
    return false;
  }
  function strike(ch,w,act) {
    const {move,type,index}=act;
    const direct=ch.timelines[ch.currentAnim]?.direct;
    if(direct){
      const spec=Object.values(direct).find(row=>Math.abs(row.t-move.times[index])<1e-5);
      if(spec){
        // The web Q key is independent of I's once-per-cast orb flag.
        return sourceStrike(ch,w,ch.charId==='lee'?{...spec,box:{...spec.box,orbType:type}}:spec);
      }
    }
    const enemy=w.findNearestEnemy(ch);
    const last=index===move.times.length-1;
    const ult=type==='奥义', basic=type==='普攻';
    if (!index && enemy && (move.dash || move.blink)) {
      const d=(enemy.baseX-ch.baseX)*ch.facing;
      if (move.blink && d>=0 && d<=move.blink && Math.abs(enemy.baseY-ch.baseY)<2) {
        ch.baseX=clamp(enemy.baseX+1.7*ch.facing,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX);
        ch.facing=enemy.baseX>=ch.baseX?1:-1;
      } else if (move.dash && d>2) {
        ch.baseX+=Math.min(move.dash,d-2)*ch.facing;
      }
    }
    const dir=ch.facing;
    const offset=move.repel?0:move.reach*.45;
    const ceiling=type==='组合技'&&index>1?25:10;
    const lift=last && (!act.combo||type==='组合技') && !move.pull && !move.follow && (!basic || move.finisher);
    const launch=last&&move.slam?{eff:'击落',param:move.slam,anim:'空中受击1'}:{eff:'击飞',param:lift?10:5,anim:'空中受击1'};
    const heavy=lift || (last && move.damage>600);
    let x=ch.baseX+offset*dir,width=move.reach*(move.repel?2:1);
    return w.spawnAttackBox({
      breakGrabTag:act.breakTag||move.breakTag||'',vsGrab:lift?launch:{eff:'僵直',param:.65,anim:'地面受击1'},
      owner:ch,label:ch.currentAnim,x,y:ch.baseY,
      w:width,h:ult?4:move.repel?3:2,airRange:[0,ceiling],duration:.075,
      dmg:Math.round(move.damage/move.times.length),orbType:type==='组合技'?'暂无':type,power:ult?3:basic?0:1,
      vsStand:lift?launch:{eff:'僵直',param:ult ? .95 : .68,anim:'地面受击1'},vsAir:launch,vsGround:launch,
      pullEff:move.pull?'水平吸附':'暂无',pullX:(2-offset)*dir,pullTime:.4,pullSpd:30,
      kbEff:move.repel?'水平击退':'暂无',kbDir:move.repel && enemy ? (Math.sign(enemy.baseX-ch.baseX)||dir)*dir : 1,kbSpd:24,kbDrag:36,
      hitstop:heavy ? .12 : .045,selfHitstop:ult?0:.02,shakeType:'单次',shakeParam:heavy?2:1,
      hitVfxType:ch.charId==='minato'?'斩击':'打击',hitVfxParam:heavy?4:2,hitFilter:'闪白'
    });
  }
  // Dispatch the attached effect independently of the owner's next animation.
  // Effects update after characters in the same step. Start their clock one
  // tick behind so B0 at 1/60 cannot hit on the A launch tick.
  function throwMinato(ch,w,act,animName,offset){
    const timeline=w.getVfxTimeline('死水技能特效:'+animName);
    const dir=ch.facing, label=act.move.anim;
    act.index++;
    const fx=w.spawnEffect({
      owner:ch,animName,timeline,facing:dir,x:ch.baseX+offset*dir,y:ch.baseY,
      proceduralType:'minato_kunai',
      onUpdate(fx){
        if(fx.moveDist && fx.stopMove)fx.x=fx.startX+dir*fx.moveDist;
      },
      onEvent(fx,anim,code,world){
        const e=timeline.events[fx.firedEventIdx-1];
        if(e.mark){
          mark(ch,fx.x+dir*e.mark[0],clamp(fx.y+e.mark[1],WORLD.MAP_Y_MIN,WORLD.MAP_Y_MAX));
          fx.plantedMark=ch.kitState.mark;
          return;
        }
        if(e.motion){
          fx.moveHorizontal(...e.motion);
          fx.isProjectile=true;
        }
        const b=e.box;
        const hitCallback=label==='一技能高跳'?'一技能插标':b.hitCallback;
        const h=world.spawnAttackBox({...b,hitCallback,label,owner:ch,ownerVfx:fx,x:fx.x+dir*b.x,y:fx.y+b.y});
        act.contacts.push(h.hitTargets);
      },
      onHitCallback(tag,owner,target){
        if(tag!=='普攻苦无标记' && tag!=='一技能苦无标记' && tag!=='一技能插标')return;
        // A tagged fighter and a planted kunai are independent in 1.43.
        owner.kitState.kunaiTarget={slot:target.slot,life:target.lifeEpoch,subs:target.stats.subsUsed,time:5.5};
      }
    });
    fx.animTime=-WORLD.FIXED_DT;
  }
  function minatoEvent(ch,name,code,w){
    const s=ch.kitState,act=s.action;
    if(!act || act.move.anim!==name || ch.hitState!=='无')return;
    if(name==='普攻1段'){
      if(code===22)ch.cancel.attack=true;
      if(code===2)act.pinBranch=true;
    }else if((name==='一技能1段'||name==='一技能高跳') && code===1){
      act.swapStart=ch.animTime;act.resumeFrame=10;
    }else if(name==='二技能1段' && code===11){
      act.swapStart=ch.animTime;act.resumeFrame=24;
    }else if(name==='一技能命中连段' && code===1){
      ch.cancel.s2=true;
    }else if(name==='二技能盖帽'){
      if(code===1){
        const t=markedEnemy(ch,w);
        if(!t){begin(ch,w,clip('技能换位后摇'),'二技能');return}
        ch.baseX=t.stepStartX;ch.baseY=t.stepStartY;
        ch.hover(t.stepStartHeight+2);
        ch.setInvuln(.15);
        w.spawnAttackBox({owner:ch,label:name,x:ch.baseX,y:ch.baseY,w:8,h:2,airRange:[0,10],
          duration:.1,dmg:150,power:1,orbType:'二技能',vsStand:{eff:'击飞',param:9,anim:'空中受击1'},
          vsAir:{eff:'浮空',param:10,anim:'空中受击1'},vsGround:{eff:'击飞',param:10,anim:'空中受击1'}});
      }else if(code===2)ch.jump(2,-30,10);
      else if(code===5){ch.jump(1,20,10);ch.dashHorizontal(2,-20,15)}
      else if(code===7)ch.land();
    }else if(name==='普攻3段' && code===2){
      throwMinato(ch,w,act,'死水3a苦无',0);
    }else if(name==='普攻4段' && code===1){
      ch.land();ch.setInvuln(.3);
    }else if(name==='普攻4段' && code===0){
      const t=markedEnemy(ch,w),x=ch.inputDir.x;
      ch.teleport4Way(4,6.5,1.3);
      if(t && (!x || (t.stepStartX-ch.baseX)*x>=0)){
        ch.baseX=clamp(t.stepStartX-4*ch.facing,WORLD.MAP_X_MIN,WORLD.MAP_X_MAX);
        ch.baseY=t.stepStartY;
      }
    }else if(name==='普攻5段' && code===1){
      ch.jump(4.5,50,10);
    }else if(name==='普攻5段' && code===3 && ch.airHeight>0){
      ch.jump(4.5,-35,10);
    }else if(name==='普攻5段' && code===4){
      ch.land();
    }else if((name==='普攻5段'||name==='一技能高跳') && code===2){
      const y=ch.inputDir.y;
      throwMinato(ch,w,act,y>0?'死水标上':y<0?'死水标下':'死水标中',0);
    }else if(name==='普攻6段' && code===0){
      ch.land();ch.teleportX(-2);
    }else if(name==='一技能1段' && code===2){
      throwMinato(ch,w,act,'死水一技能苦无',2);
    }
  }
  function swingEvent(ch,w,name,code){
    const a=ch.kitState.action;
    if(!a || a.move.anim!==name || ch.hitState!=='无' || ch.attackState!==name)return;
    if(name==='二技能荡'){
      if(code===1){
        ch.jump(3,35,10);ch.dashHorizontal(8,60,45);
        w.spawnGrabBox({owner:ch,label:name,x:ch.baseX-.5*ch.facing,y:ch.baseY,w:14,h:2.5,
          followType:'跟随底座',airRange:[0,10],duration:.2,dmg:120,power:2,orbType:'二技能',
          canGrabGround:true,grabTag:'荡秋千抓取',grabEff:'跟随抓取',grabHeight:1,grabTime:1,
          grabAnim:'空中受击1',grabOffsetX:1.2*ch.facing,grabCallback:'二技能抓取命中检测'});
      }else if(code===2){
        ch.hover(3);ch.facing*=-1;ch.dashHorizontal(4,-30,15);
      }else if(code===3){
        const target=w.findNearestEnemy(ch);
        if(valid(target) && a.victim?.slot===target.slot && target.hitState==='抓取' && target.followGrabOwner===ch &&
           target.grabTag==='荡秋千抓取' && target.lifeEpoch===a.victim.life && target.stats.subsUsed===a.victim.subs){
          target.followGrabOffsetX=1.2*ch.facing;
          begin(ch,w,clip('二技能荡秋千命中'),'二技能');
        }else ch.cancel.s1=true;
      }else if(code===5)ch.land();
    }else if(name==='二技能荡秋千命中'){
      if(code===1)ch.jump(2,12,10);
      if(code===2){ch.jump(5,-35,10);ch.cancel.s1=true}
      if(code===3)ch.land();
    }
  }
  const kit = {
    onAnimEvent(ch,name,code,w){
      if(ch.charId==='madara')madaraEvent(ch,name,code,w);
      if(ch.charId==='pain' && code===0 && /^一技能[123]段$/.test(name) && ch.attackState===name)
        pullStage(ch,w,Number(name[3]));
      if(ch.charId==='pain' && name==='二技能3段' && code===1){
        w.spawnGrabBox({owner:ch,label:name,x:ch.baseX+.3*ch.facing,y:ch.baseY,w:9,h:1.5,
          followType:'跟随底座',airRange:[0,10],duration:.1,dmg:100,power:2,orbType:'二技能',
          canGrabGround:true,grabTag:'超哥二技能',grabEff:'固定抓取',grabAnim:'躺地',grabHeight:0,
          grabOffsetX:.2*ch.facing,grabTime:2,breakGrabTag:'超哥普攻1'});
      }
      if(ch.charId==='minato')minatoEvent(ch,name,code,w);
      if(ch.charId==='jiraiya')swingEvent(ch,w,name,code);
      if(ch.charId!=='kurama' || ch.hitState!=='无' || ch.attackState!==name)return;
      foxEvent(ch,w,name,code);
      if(name==='普攻1段' && code===1)w.spawnDust('dash',ch.baseX+ch.facing,ch.baseY,ch.facing);
      if(name==='普攻2段'){
        if(code===2){
          w.spawnDust('dash',ch.baseX+2*ch.facing,ch.baseY,ch.facing);
          ch.setInvuln(.2);
          ch.jump(6,40,10);
        }else if(code===13)ch.jump(10,-25,10);
        else if(code===3)ch.land();
      }
      if(name==='普攻3段'){
        if(code===1){ch.setVanish(.35);ch.hardStop()}
        else if(code===3)ch.teleportX(7.3);
        else if(code===5)ch.land();
      }
      if(name==='普攻4段' && code===3){
        // The last active tick resolves after kit.update. Check the grab
        // itself here, before branch() can latch that final contact.
        const foe=w.findNearestEnemy(ch);
        if(foe?.hitState!=='抓取' || foe.followGrabOwner!==ch || foe.grabTag!=='九尾抓取'){
          begin(ch,w,clip('普攻4段后摇'),'普攻');
        }
      }
      if(name==='普攻4段' && code===2){
        const act=ch.kitState.action;
        if(act?.move.anim!==name)return;
        // Use the first grab's original bounds. Retain the web follow hold
        // so interruption releases the victim and both finishers can connect.
        const h=w.spawnGrabBox({owner:ch,label:name,x:ch.baseX+1.5*ch.facing,y:ch.baseY,
          followType:'跟随底座',w:12,h:2,airRange:[0,10],duration:.2,dmg:150,power:2,orbType:'普攻',
          canGrabGround:true,grabTag:'九尾抓取',grabEff:'跟随抓取',grabHeight:1,grabAnim:'抓取受击1',
          grabTime:2.1,grabOffsetX:1.6*ch.facing,kbEff:'停止',kbPower:2,kbDir:1,
          shakeType:'单次',shakeParam:3,hitVfxType:'自定义',hitVfxParam:3,hitFilter:'闪白'});
        act.contacts.push(h.hitTargets);
      }
    },
    canFollow, canFollowFox,
    onGrabCallback(ch,tag,target){
      if(ch.charId==='jiraiya' && tag==='二技能抓取命中检测' && ch.attackState==='二技能荡'){
        const s=ch.kitState;
        s.action.victim={slot:target.slot,life:target.lifeEpoch,subs:target.stats.subsUsed};
        s.markSlot=target.slot;s.markEpoch=target.lifeEpoch;s.markTime=1.5;
      }
      if(ch.charId==='madara' && tag==='组合技抓取命中检测' && ch.attackState==='组合技')
        ch.kitState.action.caught=target;
    },
    onHitCallback(ch, tag, target) {
      if(ch.charId==='jiraiya' && tag==='仙自普攻标记' && valid(target)){
        ch.kitState.markSlot=target.slot;
        ch.kitState.markEpoch=target.lifeEpoch;
        ch.kitState.markTime=5;
      }
      if (ch.charId === 'lee' && tag === '忍战李一技能' && ch.attackState === '一技能1段') {
        // Follow the first launch through the second contact.
        ch.dashHorizontal(4, 42, 40);
      }
    },
    init(ch) {
      ch.kitState={action:null,boost:0,charge:0,markTime:0,follow:0,lock:0,fire:0};
      if(ch.charId==='jiraiya'){
        ch.kitState.normal=false;
        ch.kitState.reserve={s1:{left:0,max:10,hit:false},s2:{left:0,max:11,hit:false}};
      }
    },
    tickReserve(ch,step,reset) {
      if(!ch.kitState.reserve)return;
      for(const cd of Object.values(ch.kitState.reserve)){
        cd.left=reset?0:Math.max(0,cd.left-step);
        if(!cd.left)cd.hit=false;
      }
    },
    onOwnerDeath(ch) {
      if(ch.charId==='jiraiya')ch.kitState.partner=null;
      if(ch.charId==='madara'){
        leaveSusano(ch);
        if(ch.kitState.finisher)ch.kitState.finisher.alive=false;
        ch.kitState.finisher=null;
      }
    },
    updateArmor(ch){
      if(ch.charId!=='madara')return;
      const s=ch.kitState;
      if(s.susano || ch.attackState==='奥义')ch.armorLevel=3;
    },
    useScroll(ch,w){
      const fan=ch.charId==='madara'&&ch.scrollKey==='反';
      if(!fan&&!(ch.charId==='kurama'&&ch.scrollKey==='复'))return null;
      if(ch.hitState!=='无'||ch.cd.scroll>0||ch.isFrozen||(ch.attackState!=='无'&&!ch.cancel.item))return false;
      ch.land();
      if(fan){
        begin(ch,w,clip('秘卷反弹'),'秘卷');
        ch.setCooldown('秘卷',25);
        ch.startShield(.5);
      }else{
        begin(ch,w,clip('仙人模式'),'秘卷');
        for(const k of ['s1','s2'])ch.cd[k]=Math.max(0,ch.cd[k]-6);
        ch.cd.sub=Math.max(0,ch.cd.sub-3);
        ch.setCooldown('秘卷',25);
        ch.armorLevel=3;
      }
      return true;
    },
    onDamaged(ch,w){
      if(ch.attackState!=='秘卷反弹'||!ch.isShield||ch.isDead)return;
      ch.endShield();
      ch.changeUltPoints(1);
      ch.setCooldown('秘卷',18);
      ch.animTime=1.5769231;
      const act=ch.kitState.action;
      act.strikes=Object.values(ch.timelines['秘卷反弹'].direct);
    },
    dragonUlt(ch,w,ctx){
      if(ch.charId==='madara' && ch.kitState.susano && ch.attackState==='奥义' && ch.kitState.action &&
         ch.cancel.combo && !ch.isFrozen && ch.hitState==='无'){
        leaveSusano(ch);
        ch.kitState.action.finish=true;
        ch.enterAttackStage('奥义','奥义',60,false,w);
        return true;
      }
      if(ch.charId!=='madara'||!ctx.isFresh||!ch.cancel.combo||ch.isFrozen||ch.ultPoints<2||ch.hitState!=='无'||
         !ch.kitState.action?.riding||ch.attackState!=='二技能1段'||ch.airHeight<=.1)return false;
      ch.ultPoints-=2;
      ch.land();
      begin(ch,w,clip('组合技'),'组合技',ch.config.audio.ult);
      ch.dashHorizontal(.1,20,20);
      return true;
    },
    useSubSkill1:sub,
    useSkill1(ch,w,ctx) { return cast(ch,w,1,ctx); },
    useSkill2(ch,w,ctx) { return cast(ch,w,2,ctx); },
    useAttack(ch,w,ctx) {
      if(ch.charId==='minato' && ch.attackState==='一技能命中连段' && ctx.isFresh && ch.cancel.attack){
        const a=ch.kitState.action;
        if(ch.kitState.mark && ch.animTime+1e-5>=a.swapLate)return false;
        for(const box of w.hitboxes)if(box.owner===ch && box.isFollowOwnerBox)box.alive=false;
        ch.hardStop();ch.land();
        begin(ch,w,clip('一技能取消后摇'),'一技能');
        return true;
      }
      if(ch.charId==='madara' && ch.attackState==='二技能1段' && ch.kitState.action?.riding &&
         ch.cancel.combo && ctx.isFresh){
        ch.enterAttackStage('二技能1段','二技能1段',45,false,w);
        ch.dashHorizontal(.1,20,20);
        return true;
      }
      const count=ch.charId==='madara' && ch.kitState.susano?4:ch.charId==='kurama'?5:kits[ch.charId][2][0];
      const prev=Number(ch.attackState.match(/^普攻(\d)段/)?.[1]||0);
      const act=ch.kitState.action;
      const recovery=ch.charId==='jiraiya' && ctx.isFresh && act?.move.anim===ch.attackState &&
        ['一技能','二技能'].includes(act.type) && (ch.cancel.s2 ||
          (ch.attackState==='一技能超大玉' && ch.animTime>=1.65));
      const exitAttack=ch.charId==='madara' && ch.cancel.attack &&
        (ch.attackState==='须佐结束'||ch.kitState.susano&&ch.attackState==='一技能1段（须佐）');
      if (ch.attackState!=='无' && !recovery && !exitAttack && (!prev || prev>=count || !ch.cancel.attack)) return false;
      if (ch.charId==='lee' && prev===4 && !ch.kitState.action?.confirmed) return false;
      const gated=prev===4 && ['pain','kurama'].includes(ch.charId);
      const target=gated && w.findNearestEnemy(ch);
      if(gated && (!ch.kitState.action?.confirmed || !valid(target) || target.hitState!=='抓取' || target.followGrabOwner!==ch))return false;
      const pinBranch=ch.charId==='minato' && prev===1 && act?.pinBranch;
      const n=recovery||pinBranch?5:prev+1;
      const boosted=!!ch.kitState.susano && n<=4;
      let anim='普攻'+n+'段'+(boosted?'（须佐）':'');
      if(ch.charId==='jiraiya')anim+=ch.kitState.normal?(n===6?'火':'普'):(n===6?'刺':'');
      if(gated && ch.charId==='kurama') {
        anim+=ch.inputDir.x? '3':'2';
        if(ch.inputDir.x){faceAt(ch,target,1);target.followGrabOffsetX=1.6*ch.facing;}
      }
      const tl=ch.timelines[anim];
      const t=tl.events.find(e=>e.fn==='A动画事件' && e.t>=.09 && e.t<tl.duration*.5)?.t || tl.duration*.28;
      const eventOnly=ch.charId==='madara' && n===5 || ch.charId==='minato' && (n===3||n===5) || ch.charId==='kurama' && n===4;
      const move=eventOnly?clip(anim):skill(anim,0,[t],(n===count?245:155)*(boosted?1.4:1),boosted?7:4.5,{dash:1,finisher:n===count});
      begin(ch,w,move,'普攻',ch.config.audio['a'+n]);
      return true;
    },
    update(ch,dt,w) {
      const state=ch.kitState;
      if(ch.charId==='jiraiya')updatePartner(ch,w,dt);
      if(ch.charId==='madara')tickMadara(ch,w,dt);
      if(ch.charId==='pain'){
        ch.yellowSecs.s1=ch.s1Stage3Timer||ch.s1Stage2Timer;
        ch.yellowBars.s1=ch.yellowSecs.s1/3;
      }
      if(!ch.isFrozen)for(const k of ['markTime','follow','lock'])state[k]=Math.max(0,state[k]-dt);
      if(ch.charId==='minato' && !ch.isFrozen){
        const m=state.kunaiTarget;
        if(m){
          const t=w.findNearestEnemy(ch);
          m.time-=dt;
          if(m.time<=0 || !t || t.isDead || t.slot!==m.slot || t.lifeEpoch!==m.life || t.stats.subsUsed!==m.subs)state.kunaiTarget=null;
        }
        if(!state.markTime)state.mark=null;
      }
      if(ch.charId==='madara'&&ch.isShield&&ch.attackState!=='秘卷反弹')ch.endShield();
      if(ch.hitState!=='无')state.follow=0;
      if(state.follow>0){
        const t=w.findNearestEnemy(ch);
        if(!valid(t)||t.slot!==state.foxSlot||t.lifeEpoch!==state.foxEpoch||t.stats.subsUsed!==state.foxSubs)state.follow=0;
      }
      if(state.reserve && ch.isSpeedOverride && ch.attackState!=='一技能丸跑')ch.stopSpeedOverride();
      // Reaching the apex clears isJumping but leaves the actor above the floor.
      // Resolve the landing before held inputs can start the next grounded action.
      if(ch.attackState==='无' && state.action && ch.hitState==='无' && (ch.airHeight>0||ch.isJumping||state.action.riding))ch.land();
      if(w.roundIntro?.phase==='countdown' && ch.attackState==='无') {
        ch.enterAttackStage('出场','出场',0,false,w);
      } else if(ch.attackState==='出场' && w.isFighting) {
        ch.endAttack(); ch.playAnim('待机',0);
      }
      if(ch.attackState==='奥义' && state.action?.type!=='奥义') {
        const times=kits[ch.charId][2][1];
        state.action={type:'奥义',contacts:[],dashIndex:0,strikes:ch.timelines['奥义'].strikes,move:skill('奥义',0,times,1950,13),index:0};
        if(ch.config.audio.ult)w.playSfx(ch.config.audio.ult);
      }
      const act=state.action;
      if(!act || act.move.anim!==ch.currentAnim || ch.attackState!==ch.currentAnim || ch.hitState!=='无') {
        state.action=null;
        return;
      }
      if(ch.isFrozen)return;
      if(ch.charId==='pain'&&ch.attackState==='二技能2段'&&ch.animTime<=act.move.times.at(-1)&&!ch.isInvuln)ch.setInvuln(dt*2);
      if(branch(ch,w,act)){
        if(ch.command?.jp.attack)ch.command.consume('attack');
        return;
      }
      if(act.move.follow&&!act.victim){
        const t=w.findNearestEnemy(ch);
        if(t)act.victim={slot:t.slot,life:t.lifeEpoch,subs:t.stats.subsUsed};
      }
      if (act.strikes) {
        // Do not run past a close opponent during the windup.
        if (ch.charId === 'lee' && !act.index && act.type === '一技能' && ch.isDashing) {
          const foe = w.findNearestEnemy(ch);
          if (foe && Math.abs(foe.baseY - ch.baseY) <= 1.6 &&
              (foe.baseX - ch.baseX) * ch.facing <= 1.5 &&
              (foe.baseX - ch.dashStartX) * ch.facing >= 0) {
            ch.baseX = clamp(foe.baseX - ch.facing * 1.5, WORLD.MAP_X_MIN, WORLD.MAP_X_MAX);
            ch.hardStop();
          }
        }
        const {dashes=[]} = ch.timelines[ch.currentAnim];
        while (act.dashIndex < dashes.length && ch.animTime + 1e-5 >= dashes[act.dashIndex].t) {
          ch.dashHorizontal(...dashes[act.dashIndex++].dash);
        }
        while (act.index < act.strikes.length && ch.animTime + 1e-5 >= act.strikes[act.index].t) {
          if (ch.currentAnim==='一技能命中连段' && act.index && act.contacts.at(-1)?.size) {
            const foe=w.findNearestEnemy(ch);
            if(valid(foe) && foe.hitState!=='无' && act.contacts.at(-1).has(foe)) {
              faceAt(ch,foe,act.strikes[act.index].box.x<0?1:-1);
              if(act.strikes[act.index].box.x<0)ch.facing*=-1;
            }
          }
          const box = sourceStrike(ch,w,act.strikes[act.index++]);
          act.contacts.push(box.hitTargets);
          act.fourth?.push(box.hitTargets);
        }
        if (act.type === '普攻' && !act.sourceWindow) {
          // Collision runs after kit.update. Latch only this 4A's contacts before boxes expire.
          if (act.fourth?.some(targets => targets.size)) act.confirmed = true;
          ch.cancel.attack = (!act.fourth || !!act.confirmed) && act.index === act.strikes.length &&
            ch.animTime >= ch.timelines[ch.currentAnim].duration * .56;
        }
        return;
      }
      while(ch.animTime>=act.move.times[act.index]){
        act.contacts.push(strike(ch,w,act).hitTargets);
        act.index++;
      }
      if(act.type==='普攻' && !act.sourceWindow && ch.animTime>=ch.timelines[ch.currentAnim].duration*.56) ch.cancel.attack=true;
    }
  };
  return Object.fromEntries(Object.keys(kits).map(id=>[id,id==='lee'?makeLeeKit(kit,{begin,skill,sourceStrike,valid}):kit]));
})();


  /* ===== src/arena.js ===== */
// Fixed-step training recipes. Timing is for this web build, not APK measurements.
const drillKeys={J:'attack',U:'skill1',I:'skill2',O:'ultimate',Q:'subSkill',H:'combo',K:'scroll',L:'summon',R:'right'};
const drills={
 white_mask:[['二技抓中','I','抓取'],['神威奥义','I Q53 K122 O177','奥义'],['神威入场','I Q53','空间']],
 edo_tobirama:[['分身连斩','U0/100','一技能3段长按'],['换位合击','I U9','组合技'],['苦无起手','I','二技能']],
 taka_sasuke:[['一技滑攻','U J12','滑普攻'],['插刀接雷球','I I60 I160','雷球'],['组合快捷键','H','组合技']],
 jf_naruto:[['分身三拳','U U25 U50','攻击3'],['换位追击','U J26/8 I92','二技能1段'],['长按螺旋丸','I0/45','二技能长按']],
 minato:[['飞雷神标记','U','标记'],['高跳命中接盖帽','U0/25 I75/26','盖帽'],['取消连段再换位','U0/25 J62 I90 J96','二技能1段'],['取消后追标盖帽','U J42 I86/45','盖帽']],
 pain:[['长按吸抓','U0/275','一技能4段'],['天引三段','U U60 U163','一技能3段'],['四段抓取','J0/185','普攻4段'],['持续神罗','I0/90','二技能2段']],
 madara:[['火海木龙','U I64/50','二技能2段'],['木龙下砸','I O35','组合技'],['火遁接风卷','U U65','一技能2段']],
 kurama:[['四段抓取','J0/190','普攻4段'],['尾兽玉','I U23','组合技二'],['狐头','I Q23','子技能一'],['爪击','I I23','子技能二'],['滑普攻','U J8','组合技二']],
 lee:[['百裂拳接膝击','U U33 U72','一技能3段'],['三连踢','Q Q18 Q42','三技能3段'],['表莲华','U I4 Q8','奥义']],
 jiraiya:[['五段转常态','J0/165','常态'],['蓄丸回仙','J0/165 U225/60','超大玉'],['伙伴吐舌','J0/170 I225','蛤蟆吐舌'],['荡秋千抓取喷水','I','荡秋千命中']]
};
function drillInputs(recipe){
 return recipe[1].split(' ').map(x=>{const [t,d]=x.slice(1).split('/');return [+t,drillKeys[x[0]],Number(d||3)]});
}
function drillObserve(g,r){
 const a=g.p1,b=g.p2,s=a.kitState,w=g.world;
 if(!r.started)return;
 const names=[a.currentAnim,a.attackState,b.hitState,...w.effects.map(x=>x.animName),s.partner?.name];
 if(s.normal)names.push('常态');
 if(s.markTime>0||s.kunaiTarget)names.push('标记');
 if(s.inKamuiSpace)names.push('空间');
 if(s.inKamuiSpace)r.space=true;
 if(a.currentAnim.includes('滑普攻'))r.swap=true;
 if(r.id==='minato' && a.attackState==='二技能1段' && s.action?.resumed && r.swapHp==null)r.swapHp=b.hp;
 if(names.some(n=>n?.includes(r.recipe[2]))){
  r.seen=true;
  if(r.id==='madara' && r.recipe[0]!=='木龙下砸')r.followHp??=b.hp;
  if(r.recipe[2]==='雷球')r.ball ||= w.effects.some(f=>f.state?.detonated);
 }
 const valid=r.recipe[2]==='雷球'?r.ball:r.recipe[0]==='神威奥义'?r.space&&a.ultPoints<4:r.recipe[0]==='换位追击'?r.swap:r.id==='minato'&&r.recipe[2]==='二技能1段'?b.hp<r.swapHp:true;
 const lost=r.hp-b.hp;
 if(valid&&r.seen&&(r.followHp==null||b.hp<r.followHp)&&lost>0&&r.presses>=r.keys.length){r.status='达成 · 实扣 '+lost;r.done=true}
 else if(r.t>r.limit||a.isDead||b.isDead){r.status=lost<=0?'未命中 · 检查距离和纵深':r.presses<r.keys.length?'缺少输入 · 再试':'派生未接上 · 检查节奏和点数';r.done=true}
}
class Arena {
 constructor(g){
  this.g=g;this.recipes=drills;this.best=1;this.tape=[];this.mode='';this.records=[];this.side='p1';
  this.resetSeries();
  this.defaults={p1:this.lineup('p1'),p2:this.lineup('p2')};
  const stored=this.read('reports',[]);if(Array.isArray(stored))this.records=stored.slice(0,20);
  this.bind();
  this.wheel(this.read('wheel',null));
 }
 wheel(p){
  this.layout={left:p?.left===true,scale:[.9,.95,1].includes(p?.scale)?p.scale:1};
  document.body.classList.toggle('arenaLeft',this.layout.left);
  document.body.style.setProperty('--arena-scale',this.layout.scale);
 }
 controls(){
  const set=p=>{this.wheel(p);this.save('wheel',this.layout);this.controls()};
  this.panel('触屏布局','技能轮盘 · '+(this.layout.left?'左侧':'右侧')+' · '+Math.round(this.layout.scale*100)+'%');
  this.button('切换左右手',()=>set({...this.layout,left:!this.layout.left}));
  for(const scale of [.9,.95,1])this.button(scale*100+'%',()=>set({...this.layout,scale}));
  this.button('恢复默认',()=>set(null));
 }
 bind(){
  const g=this.g;
  $('practicePick').onclick=()=>this.routes($('moveName').dataset.hero);
  $('labTools').onclick=()=>this.tools();
  $('arenaOpen').onclick=()=>this.setup();
  $('arenaClose').onclick=()=>this.close();
  $('arenaPanel').addEventListener('keydown',e=>e.stopPropagation());
  $('netStats').onclick=()=>this.diagnostics();
  $('reportOpen').onclick=()=>this.reports();
  $('arenaPanel').addEventListener('pointerdown',e=>e.stopPropagation());
 }
 close(){
  this.pendingPractice=null;
  $('arenaPanel').hidden=true;
  if(this.resume){this.g.paused=false;this.resume=false}
  this.g.input.clearAll();this.g._accum=0;
 }
 panel(title,info=''){
  const g=this.g;
  if(g.screen==='battle'&&!g.online.connected&&!g.match.matchOver&&!g.paused){this.resume=true;g.paused=true}
  g.input.clearAll();g._accum=0;
  $('arenaPanel').hidden=false;$('arenaTitle').textContent=title;
  $('arenaContent').replaceChildren();$('arenaContent').scrollTop=0;
  if(info)this.line(info);
 }
 line(text){const el=document.createElement('p');el.textContent=text;$('arenaContent').append(el);return el}
 button(text,fn){
  const el=document.createElement('button');el.type='button';el.textContent=text;
  el.onclick=async()=>{try{await fn()}catch(e){this.line(e.message)}};
  $('arenaContent').append(el);return el;
 }
 routes(id){
  if(this.g.online.connected)return;
  this.panel('专项练习 · '+this.g.rosterData.characters.find(x=>x.id===id).name,'木桩同线 · 4 点 · 每 60 步约一秒。数字是按下步，斜线后为按住步数。');
  for(const recipe of drills[id]){
   const hint=drillInputs(recipe).map(([t,k,d])=>formatKeyCode(this.g.input.keybinds.p1[k])+t+(d>3?'/'+d:'')).join(' → ');
   this.line(recipe[0]+'　'+hint);
   this.button('去练这招',()=>this.practice(id,recipe,false));
   this.button('示范',()=>this.practice(id,recipe,true));
  }
 }
 async practice(id,recipe,demo){
  const g=this.g;if(g.online.connected)return;
  const before=g.selection,ticket=this.pendingPractice={};
  g.selection=structuredClone(before);
  g.selection.p1Squad=[id,...before.p1Squad.filter(x=>x!==id)].slice(0,3);
  g.selection.p2Squad=['jf_naruto','pain','lee'];
  const plan=g.selection,load=g.ui.prepareBattle('training');
  g.selection=before;
  if(!await load||this.pendingPractice!==ticket||g.online.connected)return;
  this.close();$('moveClose').click();
  g.selection=plan;
  try{g.startMatch('training')}finally{g.selection=before}
  const dist=recipe[2]==='雷球'?1.5:2.4;
  g.world.isFighting=true;g.world.roundIntro=null;
  g.p1.baseX=dist===1.5?2:-dist/2;g.p2.baseX=g.p1.baseX+dist;
  if(recipe[1].includes('K'))g.p1.scrollKey='查克拉';
    g.p1.baseY=g.p2.baseY=0;g.p1.facing=1;g.p2.facing=-1;g.p1.ultPoints=4;
  const keys=drillInputs(recipe);
  this.drill={id,recipe,keys,demo,started:demo,t:0,hp:g.p2.hp,limit:keys.at(-1)[0]+350,presses:0};
  this.last=[id,recipe];$('drillTip').hidden=false;
  $('drillTip').textContent=recipe[0]+' · '+recipe[1]+' · '+(demo?'示范':'请出招');
 }
 stop(){
  this.mode='';this.index=0;this.drill=null;
  $('drillTip').hidden=true;
 }
 tools(){
  const g=this.g;
  this.panel('木桩与练习','选定行为后返回演练。录制 1P 的操作，最多 15 秒。镜像会反转左右方向。');
  this.button('触屏布局',()=>this.controls());
  if(this.last){
   this.button('重试',()=>this.practice(...this.last,false));
   this.button('再看示范',()=>this.practice(...this.last,true));
  }
  this.button('选练习',()=>{this.close();$('trainMoves').click();this.routes(g.p1.charId)});
  this.line('木桩行为');
  for(const [k,v] of Object.entries({stand:'站立',walk_y:'纵向走位',sub_counter:'替身反击',ai:'对练',left:'向左',right:'向右',counter:'起身反打',delay:'受击 12 步替身'})){
   this.button(v,()=>{this.stop();g.training.aiActive=k==='ai';g.training.dummyMode=k;this.hurt=0;this.close()});
  }
  this.button(g.training.noCrit?'开启暴击':'关闭暴击',()=>{g.world.trainingNoCrit=g.training.noCrit=!g.training.noCrit;this.close()});
  this.line('输入录像 · '+this.tape.length+' / 900 步');
  for(const [mode,name] of Object.entries({record:'录制',stop:'停止',play:'播放',loop:'循环',mirror:'镜像播放',clear:'清除'})){
   this.button(name,()=>{
    this.stop();
    if(mode==='record'||mode==='clear'){this.tape=[];this.tapeFacing=g.p1.facing}
    if(!['clear','stop'].includes(mode))this.mode=mode;
    this.close();
   });
  }
 }
 beforePoll(){
  const r=this.drill;if(!r?.demo)return;
  for(const [t,k,d] of r.keys){
   if(t===r.t)this.g.input.pressVirtual('p1',k);
   if(t+d===r.t)this.g.input.releaseVirtual('p1',k);
  }
 }
 dummy(input,base){
  const g=this.g,r=this.drill;
  if(r&&!r.done){
   if(input.justPressed[r.keys[r.presses]?.[1]]){r.started=true;r.presses++}
   else if(!r.started&&COMBAT_ACTIONS.some(k=>input.justPressed[k])){
    $('drillTip').textContent='起手不符 · '+r.recipe[1]+' · 请重试';r.done=true;
   }
  }
  if(this.mode==='record'){
   $('drillTip').hidden=false;$('drillTip').textContent='录制 '+(this.tape.length+1)+' / 900';
   this.tape.push(packInput(input));if(this.tape.length>=900){this.mode='';$('drillTip').textContent='录像已保存 · 15 秒'}
  }else if(this.mode&&this.tape.length){
   const p=unpackInput(this.tape[this.index++]);
   if(this.mode==='mirror'){
    [p.left,p.right]=[p.right,p.left];p.dirBufferX*=-1;p.dirJustPressedX*=-1;
   }
   if(this.index>=this.tape.length){this.index=0;if(this.mode!=='loop')this.mode=''}
   return p;
  }
  const k=g.training.dummyMode,b=g.p2;
  if(!g.training.aiActive&&['left','right','counter','delay'].includes(k)){
   const p=unpackInput([0,0,0,0,0,null]);
   if(k==='left'||k==='right')p[k]=true;
   else if(b.hitState!=='无'){
    this.hurt=(this.hurt||0)+1;
    if(k==='delay'&&this.hurt>=12)p.justPressed.sub=true;
   }else if(this.hurt){if(k==='counter')p.justPressed.attack=true;this.hurt=0}
   return p;
  }
  return base;
 }
 afterStep(){
  const r=this.drill;if(!r?.started)return;
  r.t++;
  if(!r.done){drillObserve(this.g,r);if(r.done)$('drillTip').textContent=r.recipe[0]+' · '+r.status+' · 复盘内重试'}
 }
 read(k,fallback){
  try{return JSON.parse(localStorage.getItem('arena14.'+k))??fallback}catch{return fallback}
 }
 save(k,v){
  try{localStorage.setItem('arena14.'+k,JSON.stringify(v))}catch{this.temporary=true}
 }
 resetSeries(best=1){
  this.best=best;this.wins=[0,0];this.draws=0;this.history=[];this.finished=false;this.swapped=false;
 }
 lineup(side){
  const g=this.g,s=g.selection,ids=s[side+'Squad'];
  return {ids:[...ids],scrolls:ids.map(id=>g.scrollFor(side,id)),pets:[...s[side+'SummonQueue']],map:g.stageId};
 }
 apply(side,p){
  const g=this.g,o=g.online,r=g.rosterData;
  if(o.connected&&(o.locked||o.otherReady||side!==(o.guest?'p2':'p1')))throw Error('双方未准备时才可修改本方阵容');
  const valid=(a,rows,k)=>Array.isArray(a)&&a.length===3&&new Set(a).size===3&&a.every(x=>rows.some(v=>v[k]===x));
  if(!p||!valid(p.ids,r.characters,'id')||!valid(p.pets,r.summons,'key')||!Array.isArray(p.scrolls)||
   !p.ids.every((id,i)=>g.canEquipScroll(id,p.scrolls[i]))||!r.stages.some(x=>x.id===p.map))throw Error('阵容缺失、重复或专属秘卷不匹配');
  g.selection[side+'Squad']=[...p.ids];g.selection[side+'SummonQueue']=[...p.pets];
  p.ids.forEach((id,i)=>g.selection[side+'Scrolls'][id]=p.scrolls[i]);
  if(!o.guest)g.stageId=p.map;
  g.normalizeSelection();g.ui._renderSelectScreen(g);if(o.connected)o.share();
  g.ui.prepareBattle();this.close();
 }
 setup(side){
  const g=this.g,o=g.online,r=g.rosterData;
  side=o.connected?(o.guest?'p2':'p1'):side||'p1';
  this.panel('宿舍擂台 · '+side.toUpperCase(),'同血或双倒平局，双方退场。3v3 打完整队才记一胜。');
  if(o.connected && (o.locked||o.otherReady)){
   this.line('已准备 · 需双方撤回再调整');
   if(o.locked)this.button('撤回准备',()=>{o.withdraw();this.close()});
   return;
  }
  g.features?.randomMenu(side);
  const p=this.lineup(side),names=ids=>ids.map(id=>r.characters.find(x=>x.id===id)?.name||'?').join(' / ');
  if(!o.guest){
   if(!['ranked','training'].includes(g.mode))for(const n of [1,3,5])this.button((this.best===n?'◆ ':'')+({1:'单场',3:'三局两胜',5:'五局三胜'})[n],()=>{
    if(this.history.length&&!this.finished&&this.best!==n)throw Error('系列赛中，请打完或退出后再改变赛制');
    if(this.best===n&&!this.queue)return;
    this.queue=null;this.resetSeries(n);if(o.connected)o.share();g.ui._renderSelectScreen(g);this.setup(side);
   });
   const stages=r.stages,idx=stages.findIndex(x=>x.id===g.stageId);
   this.line('地点 · '+stages[idx].name);
   const preview=document.createElement('div');preview.className='arenaPreview';
   preview.style.backgroundImage='url("'+(stages[idx].layers.scene||stages[idx].layers.sky)+'")';
   preview.style.backgroundPosition=stages[idx].rects?'center bottom':'center';
   $('arenaContent').append(preview);
   for(const [title,i] of [['‹ 上一张',idx-1],['下一张 ›',idx+1],['随机地图',null]])this.button(title,()=>{
    p.map=stages[i===null?Math.floor(Math.random()*stages.length):(i+stages.length)%stages.length].id;this.apply(side,p);
   });
  }else this.line('房主选择 · '+this.best+' 局制');
  this.line('当前顺序 · '+names(p.ids));
  if(!o.connected)this.button('切至 '+(side==='p1'?'2P':'1P'),()=>this.setup(side==='p1'?'p2':'p1'));
  this.button('轮换首发',()=>{for(const k of ['ids','scrolls'])p[k].push(p[k].shift());this.apply(side,p)});
  this.button('随机阵容',()=>{
   const pool=r.characters.slice();p.ids=Array.from({length:3},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0].id);
   p.scrolls=p.ids.map(id=>g.scrollFor(side,id));this.apply(side,p);
  });
  this.button('默认阵容',()=>this.apply(side,this.defaults[side]));
  for(let n=1;n<=3;n++){
   const k=side+n,saved=this.read(k,null);
   this.line(n+' · '+(Array.isArray(saved?.ids)?names(saved.ids)+' · '+saved.pets?.join?.(' / '):'未保存'));
   this.button('保存 '+n,()=>{this.save(k,p);this.setup(side)});
   if(saved)this.button('套用 '+n,()=>this.apply(side,saved));
  }
  if(!o.connected&&g.mode.endsWith('_pvp')){
   this.line('胜者守擂 · 2 至 6 人，逗号分隔，空白默认两人');
   const field=document.createElement('input');field.placeholder='甲，乙，丙';field.maxLength=72;$('arenaContent').append(field);
   this.button('开始守擂',()=>{
    const ids=(field.value||'选手一,选手二').split(/[,，]/).map(x=>x.trim());
    if(ids.length<2||ids.length>6||ids.some(x=>!x)||new Set(ids).size!==ids.length)throw Error('请填 2 至 6 个不同昵称');
    this.resetSeries();this.queue=ids;this.save('queue',ids);this.close();
   });
   const old=this.read('queue',[]);
   if(Array.isArray(old)&&old.length>=2&&old.length<=6&&old.every(x=>typeof x==='string'))this.button('续接 '+old.join(' → '),()=>{this.resetSeries();this.queue=old;this.close()});
   this.button('清空守擂',()=>{this.queue=null;this.save('queue',null);this.setup(side)});
  }
  this.button('触屏布局',()=>this.controls());
  this.button('最近战报',()=>this.reports());
 }
 begin(){
  const g=this.g;
  if(['ranked','training'].includes(g.mode)){this.record=null;return}
  if(this.finished||this.seriesMode!==g.mode&&this.history.length)this.resetSeries(this.best);
  this.seriesMode=g.mode;
  if(g.online.connected||!g.mode.endsWith('_pvp'))this.queue=null;
  this.record={rules:DUEL_RULES,mode:g.mode,stage:g.stageId,selection:structuredClone(g.selection),
   online:g.online.connected,seed:g.settings.gameplay.seed,hp:g.settings.gameplay.hpMultiplier,steps:[],checks:[],ai:[]};
  if(this.queue)g.world.showSubtitle(this.queue.slice(0,2).join(' 对阵 '),2);
 }
 capture(pair){
  const r=this.record;if(!r||r.overflow)return;
  if(r.steps.length>=36000){r.overflow=true;r.steps=[];return}
  if(r.mode.endsWith('_ai')&&!this.g.match.roundEndingTimer){
   // Thinking consumes random draws and can request a facing lock. Neither is a button.
   r.ai[r.steps.length]=[this.g.world.rng.state(),!!this.g.p2.aiFaceLockTarget,!!pair[1].held];
  }
  r.steps.push(pair.map(p=>packInput({held:{},buffered:{},justPressed:{},dirBufferX:0,dirJustPressedX:0,slidePair:null,...p})));
 }
 checkpoint(){
  const r=this.record;
  if(r&&!r.overflow&&r.steps.length%60===0)r.checks.push([r.steps.length,battleDigest(this.g)]);
 }
 settle(slot){
  const g=this.g,m=g.match;
  if(!this.record||m.logged)return;
  m.logged=true;
  const result=slot==='draw'?-1:Number(slot==='p2')^Number(this.swapped);
  if(result<0)this.draws++;else this.wins[result]++;
  this.finished=Math.max(...this.wins)>this.best/2;
  const stats=[m.p1TotalStats,m.p2TotalStats];
  const row={rules:DUEL_RULES,hands:[this.lineup('p1'),this.lineup('p2')],slot,reason:m.result.reason,stage:g.stageId,stats:structuredClone(stats),players:this.queue?.slice(0,2),ids:[g.selection.p1Squad,g.selection.p2Squad].map(x=>x.slice(0,g.mode.startsWith('3')?3:1))};
  this.history.push(row);
  if(this.queue){this.previous=[...this.queue];if(result>=0)this.queue.push(this.queue.splice(1-result,1)[0]);this.save('queue',this.queue)}
  this.records=[row,...this.records].slice(0,20);this.save('reports',this.records);
  this.lastReplay=this.record;this.lastReplay.end=battleDigest(g);this.record=null;
  const labels=g.online.connected?(g.online.guest?'对方 / 我方 2P':'我方 1P / 对方'):(this.swapped?'原 1P 在右':'1P / 2P');
  const score=this.queue?'下场 '+this.queue.slice(0,2).join(' / '):this.best>1?labels+'　'+this.wins.join(' : ')+' · '+this.draws+' 平':'';
  $('resultMeta').textContent=score||$('resultMeta').textContent;
  $('btnResultRematch').textContent=this.queue?'下一组':this.best===1?'再来一局':this.finished?'整组重开':'下一局';
 }
 reports(){
  const g=this.g;
  this.panel('最近对局 · 本机',this.temporary?'存储空间不足 · 本次临时保存':'仅保存最近 20 场，输入回放只保留本次最近一局。');
  if(this.lastReplay&&!this.lastReplay.overflow&&!g.online.connected&&g.match.matchOver)this.button('播放上一局',()=>this.replay());
  if(!g.online.connected&&g.match.matchOver&&g.mode.endsWith('_pvp')&&!this.queue)this.button('交换左右阵容',()=>{
   const s=g.selection;
   for(const key of ['Squad','Scrolls','SummonQueue','SummonKey'])[s['p1'+key],s['p2'+key]]=[s['p2'+key],s['p1'+key]];
   this.swapped=!this.swapped;this.line('已换边，下一局生效，比分仍按原顺序。');
  });
  if(this.queue&&this.previous&&!g.online.connected)this.button('撤销上场轮换',()=>{this.queue=this.previous;this.previous=null;this.resetSeries();this.save('queue',this.queue);this.records.shift();this.lastReplay=null;$('resultMeta').textContent='已撤销 · '+this.queue.slice(0,2).join(' / ');this.save('reports',this.records);this.reports()});
  if(g.online.connected)this.line('换房主请退出重新建房。');
  for(const r of this.records){
   if(!Array.isArray(r?.stats)||!r.stats[1]||!r.stats[0]||!Array.isArray(r.ids))continue;
   this.line((Array.isArray(r.players)?r.players:[]).join(' / ')+'　'+(r.slot==='draw'?'平局':r.slot+' 胜')+' · '+r.reason+' · '+r.stage+'\n'+r.stats.map((x,i)=>r.ids[i]?.map?.(id=>g.rosterData.characters.find(c=>c.id===id)?.name).join('、')+'　实扣 '+x.actualDamage+' · 命中 '+x.hitsLanded+' · 连击 '+x.maxCombo+' · 替身 '+x.subsUsed+' · 奥义 '+x.ultsUsed).join('\n'));
  }
 }
 replay(){
  const g=this.g,r=this.lastReplay;
  if(!r||r.rules!==DUEL_RULES||g.online.connected||!g.match.matchOver||!r.steps.length)return;
  const noop=()=>{},ui=new Proxy({},{get:()=>noop});
  const sim=Object.assign(Object.create(Object.getPrototypeOf(g)),g,{arena:null,ui,selection:structuredClone(r.selection),online:{connected:r.online},stageId:r.stage,
    input:{clearAll:noop},renderer:{},assets:{playAudio:noop,playBgm:noop},settings:{...g.settings,gameplay:{...g.settings.gameplay,seed:r.seed,hpMultiplier:r.hp}},p1:null,p2:null,world:null});
  sim.startMatch(r.mode);
  this.panel('输入回放 · '+r.stage);
  const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;canvas.style.width='100%';
  const ctx=canvas.getContext('2d'),label=this.line('');
  let t=0,speed=1,paused=false,next=0;
  this.button('暂停 / 继续',()=>paused=!paused);
  this.button('倍速',()=>speed=speed===1?2:1);
  this.button('重播',()=>this.replay());
  $('arenaContent').append(canvas);
  const renderer=new GameRenderer(canvas,g.assets,g.settings,g.rosterData);
  let stamp=performance.now(),acc=0;
  const loop=now=>{
   if(!canvas.isConnected||$('arenaPanel').hidden)return;
   if(!paused)acc+=Math.min(100,now-stamp)*speed;stamp=now;
   while(!paused&&acc>=1000/60&&t<r.steps.length){
    acc-=1000/60;
    const pair=r.steps[t].map(unpackInput),ai=r.ai[t];
    if(ai){
      if(sim.world.rng.state()!==ai[0])sim.world.rng=createRng(ai[0]);
      sim.p2.aiFaceLockTarget=ai[1]?sim.p1:null;
      if(!ai[2])delete pair[1].held;
    }
    t++;sim._fixedStep(1/60,pair);
    if((r.checks[next]?.[0]===t&&r.checks[next++][1]!==battleDigest(sim))||(t===r.steps.length&&r.end!==battleDigest(sim))){
      label.textContent='第 '+t+' 步校验不一致，已停止';return;
    }
   }
   renderer.renderBattle(sim.world,paused?0:1/60);
   label.textContent=t+' / '+r.steps.length+' 步 · '+speed+'×'+(t===r.steps.length?' · 校验完成':'');
   if(t<r.steps.length)requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
 }
 diagnostics(){
  const o=this.g.online;
  if(!o.connected)return;
  const brief={rules:DUEL_RULES,peer:o.peerRules,route:o.lan?'局域网':o.p2pActive?'直连':'中继',rtt:o.lastRtt,
   frame:o.frame,lag:o.guest?o.seq-o.ack:o.ack-o.usedSeq,queue:o.guest?o.stepQueue.length:o.keyQueue.length,recovering:!!o.recovering,
   stage:this.g.stageId,round:this.g.match.round,teams:['p1','p2'].map(s=>this.lineup(s).ids)};
  this.panel('联机诊断',brief.route+' · '+(brief.rtt??'—')+' ms · 第 '+brief.frame+' 步\n确认差 '+brief.lag+' · 队列 '+brief.queue+' · '+(brief.recovering?'恢复中':'已连接')+'\n'+brief.rules+' / '+(brief.peer||'待确认'));
  this.button('下载本地简报',()=>{
   const link=document.createElement('a');link.download='arena-diagnostic.json';
   link.href=URL.createObjectURL(new Blob([JSON.stringify(brief,null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  });
 }
}


  /* ===== src/game.js ===== */
/* src/game.js */

/**
 * 《HTML火影1.0》主控引擎
 * 驱动 60Hz 固定步长战斗模拟、3v3 / 1v1 / 演练模式、智能人机、手机端自适应布局。
 */







const KITS = {
  ...expansionKits,
  jf_naruto: JfNarutoKit,
  white_mask: WhiteMaskKit,
  edo_tobirama: EdoTobiramaKit,
  taka_sasuke: TakaSasukeKit,
};

const STORAGE_KEY = 'html_naruto_v1_settings';
const RANKED_STORAGE_KEY = 'html_naruto_v1_ranked';

function getRankInfo(score) {
  const s = Math.max(0, Math.min(4000, Math.round(Number(score) || 0)));
  if (s >= 3900) return { score: s, title: '传说超影', color: '#f43f5e' };
  if (s >= 3500) return { score: s, title: '无双影', color: '#f97316' };
  if (s >= 2900) return { score: s, title: '绝影', color: '#eab308' };
  if (s >= 2400) return { score: s, title: '超影', color: '#fde047' };
  if (s >= 2000) return { score: s, title: '影级', color: '#38bdf8' };
  return { score: s, title: '暗部', color: '#94a3b8' };
}

function detectMobileViewport() {
  if (typeof window === 'undefined') return false;
  return (
    window.innerWidth <= 920 ||
    window.innerHeight <= 540 ||
    'ontouchstart' in window ||
    (navigator.maxTouchPoints || 0) > 0
  );
}

class GameController {
  constructor({ rosterData, defaultSettings, animTimelines, assets, input, renderer, ui }) {
    this.rosterData = rosterData;
    this.defaultSettings = JSON.parse(JSON.stringify(defaultSettings));
    this.settings = this._loadSettings(defaultSettings);
    this.animTimelines = animTimelines;
    this.assets = assets;
    this.input = input;
    this.renderer = renderer;
    this.ui = ui;

    this.screen = 'title'; // 'title' | 'select' | 'battle'
    this.paused = false;
    this.mode = 'training'; // 'training' | '3v3_ai' | '3v3_pvp' | '1v1_ai' | '1v1_pvp'
    this.stageId = 'konoha';

    // 默认 1P 仅使用鹰佐（解锁后可切换白面具/死二与熊猫）
    this.ranked = this._loadRanked();
    this.selection = {
      p1Squad: ['taka_sasuke', 'white_mask', 'edo_tobirama'],
      p2Squad: ['edo_tobirama', 'white_mask', 'taka_sasuke'],
      p1Scrolls: {},
      p2Scrolls: {},
      p1SummonKey: '熊猫',
      p2SummonKey: '贝壳',
      p1SummonQueue: ['熊猫', '大象', '贝壳'],
      p2SummonQueue: ['贝壳', '熊猫', '大象'],
      enhanceMode: '暂无',
    };

    // Match state
    this.world = null;
    this.p1 = null;
    this.p2 = null;
    this.aiP2 = new AIController(this.settings.gameplay.aiDifficulty ?? 4);
    this.pendingRanked = null;
    this.match = {
      round: 1,
      p1Idx: 0,
      p2Idx: 0,
      p1SummonUsed: 0,
      p2SummonUsed: 0,
      rankedOpp: null,
      rankedResult: null,
      p1TotalStats: { actualDamage: 0, damagingHits: 0, damageDealt: 0, hitsLanded: 0, maxCombo: 0, subsUsed: 0, ultsUsed: 0 },
      p2TotalStats: { actualDamage: 0, damagingHits: 0, damageDealt: 0, hitsLanded: 0, maxCombo: 0, subsUsed: 0, ultsUsed: 0 },
      matchOver: false,
      roundEndingTimer: 0,
      pendingWinnerSlot: null,
      matchDuration: 0,
    };

    // Training mode state (演练模式)
    this.training = {
      dummyMode: 'stand', // 'stand' | 'walk_y' | 'sub_counter' | 'ai'
      infiniteFire: false,
      noProt: false,
      noCrit: false,
      aiActive: false,
      savedP1Pos: null,
      savedP2Pos: null,
    };

    this._raf = null;
    this._lastTs = 0;
    this._accum = 0;

    // Sync settings to subsystems
    this.assets.updateAudioSettings(this.settings.audio);
    this.input.setKeybinds(this.settings.keybinds);
    this.renderer.settings = this.settings;

    this.input.setHandler('anyGesture', () => this.assets.unlockAudio());
    this.input.setHandler('pause', () => {
      if (this.screen === 'battle' && !this.match.matchOver) {
        this.togglePause();
      }
    });
    this.input.setHandler('toggleHitboxes', () => {
      this.settings.gameplay.showHitboxes = !this.settings.gameplay.showHitboxes;
      this.saveSettings();
      this.ui.syncQuickButtons(this);
    });

  }

  _loadRanked() {
    try {
      const raw = localStorage.getItem(RANKED_STORAGE_KEY);
      if (!raw) return { score: 2400, wins: 0, losses: 0, streak: 0 };
      const p = JSON.parse(raw);
      return {
        score: Math.max(0, Math.min(4000, Number.isFinite(Number(p.score)) ? Number(p.score) : 2400)),
        wins: Math.max(0, Number(p.wins) || 0),
        losses: Math.max(0, Number(p.losses) || 0),
        streak: Number(p.streak) || 0,
      };
    } catch {
      return { score: 2400, wins: 0, losses: 0, streak: 0 };
    }
  }

  saveRanked() {
    try {
      localStorage.setItem(RANKED_STORAGE_KEY, JSON.stringify(this.ranked));
    } catch {
      // ignore
    }
  }

  canEquipScroll(id, key) {
    return (key !== '反' || id === 'white_mask' || id === 'madara') && (key !== '复' || id === 'kurama') && this.rosterData.scrolls.some(s => s.key === key);
  }

  scrollFor(side, id) {
    const key = this.selection[side + 'Scrolls'][id];
    if (this.canEquipScroll(id, key)) return key;
    return this.rosterData.characters.find(c => c.id === id)?.defaultScrollKey || '霸体';
  }

  _normalizeDistinctSummons(queue) {
    const allowed = this.rosterData.summons.map(item => item.key);
    const out = [];
    for (const k of queue || []) {
      if (allowed.includes(k) && !out.includes(k)) out.push(k);
    }
    for (const k of allowed) {
      if (!out.includes(k)) out.push(k);
    }
    return out.slice(0, Math.min(3, allowed.length));
  }

  _generateRankedOpponent() {
    // Shuffled 3-ninja squad (player cannot choose!)
    const chars = this.rosterData.characters.map(ch => ch.id);
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    chars.length = 3;
    // AI IS allowed to use duplicate summons (max 3 uses per match!)
    const pool = (this.practiceScore??this.ranked.score) >= 2900
      ? ['熊猫', '鲨鱼', '大象', '蛤蟆仙人', '贝壳']
      : ['熊猫', '大象', '贝壳', '熊猫'];
    const aiSummons = [
      pool[Math.floor(Math.random() * pool.length)],
      pool[Math.floor(Math.random() * pool.length)],
      pool[Math.floor(Math.random() * pool.length)],
    ];
    // Per-character scrolls: White Mask ALWAYS fixed to 宇智波反弹 ('反')!
    const nonWmScrolls = (this.practiceScore??this.ranked.score) >= 2900 ? ['霸体', '散', '豪火矢', '风杀阵', '八连臭火'] : ['霸体', '散', '八连臭火'];
    const aiScrolls = chars.map((cid) =>
      cid === 'white_mask' ? '反' : nonWmScrolls[Math.floor(Math.random() * nonWmScrolls.length)]
    );
    return { squad: chars, summonQueue: aiSummons, scrolls: aiScrolls };
  }

  prepareOpponent(mode = this.mode) {
    if (mode !== 'ranked') return this.pendingRanked = null;
    if (!this.pendingRanked) {
      const opponent = this._generateRankedOpponent();
      this.pendingRanked = Object.freeze({
        score: this.practiceScore??this.ranked.score, practice:this.practiceScore!=null, squad: Object.freeze(opponent.squad),
        scrolls: Object.freeze(opponent.scrolls), summonQueue: Object.freeze(opponent.summonQueue)
      });
    }
    return this.pendingRanked;
  }

  battlePlan(mode = this.mode) {
    const opponent = this.prepareOpponent(mode);
    // Keep offline QR pairing fully playable once the page loses internet.
    if ((this.online.lan && !this.online.peer?.byCode) || this.assets.isFileProtocol) return null;
    const count = mode === 'ranked' || mode.startsWith('3v3') ? 3 : 1;
    const ids = [...new Set([this.selection.p1Squad, opponent?.squad || this.selection.p2Squad]
      .flatMap(team => team.slice(0, count)))].sort();
    return { ids, stage: this.stageId };
  }

  normalizeSelection() {
    const ids = this.rosterData.characters.map(c => c.id);
    for (const side of ['p1Squad','p2Squad']) {
      const valid = this.selection[side].filter(id => ids.includes(id));
      this.selection[side] = [...new Set([...valid, ...ids])].slice(0, 3);
    }
    this.selection.p1SummonQueue = this._normalizeDistinctSummons(this.selection.p1SummonQueue);
    this.selection.p1SummonKey = this.selection.p1SummonQueue[0];
    this.selection.p2SummonQueue = this._normalizeDistinctSummons(this.selection.p2SummonQueue);
    this.selection.p2SummonKey = this.selection.p2SummonQueue[0];

  }

  _loadSettings(defaults) {
    const autoHud = detectMobileViewport() ? 'mobile' : 'pc';
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = JSON.parse(JSON.stringify(defaults));
        fresh.gameplay.hudMode = autoHud;
        return fresh;
      }
      const parsed = JSON.parse(raw);
      return {
        ...defaults,
        audio: { ...defaults.audio, ...(parsed.audio || {}) },
        gameplay: {
          ...defaults.gameplay,
          ...(parsed.gameplay || {}),
          hudMode: parsed.gameplay?.hudMode || autoHud,
        },
        keybinds: {
          p1: { ...defaults.keybinds.p1, ...(parsed.keybinds?.p1 || {}) },
          p2: { ...defaults.keybinds.p2, ...(parsed.keybinds?.p2 || {}) },
        },
      };
    } catch {
      const fresh = JSON.parse(JSON.stringify(defaults));
      fresh.gameplay.hudMode = autoHud;
      return fresh;
    }
  }

  saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      // ignore
    }
  }

  resetSettings() {
    this.settings = JSON.parse(JSON.stringify(this.defaultSettings));
    this.settings.gameplay.hudMode = detectMobileViewport() ? 'mobile' : 'pc';
    this.assets.updateAudioSettings(this.settings.audio);
    this.input.setKeybinds(this.settings.keybinds);
    this.renderer.settings = this.settings;
    this.aiP2.setDifficulty(this.settings.gameplay.aiDifficulty ?? 4);
    this.saveSettings();
    this.ui.applyHudMode(this.settings.gameplay.hudMode);
    this.ui.syncQuickButtons(this);
  }

  setHudMode(mode) {
    this.settings.gameplay.hudMode = mode === 'mobile' ? 'mobile' : 'pc';
    this.saveSettings();
    this.ui.applyHudMode(this.settings.gameplay.hudMode);
    this.ui.syncQuickButtons(this);
  }

  setAiDifficulty(level) {
    this.settings.gameplay.aiDifficulty = Number(level);
    this.aiP2.setDifficulty(this.settings.gameplay.aiDifficulty);
    this.saveSettings();
  }

  start() {
    this.goTitle();
    this._lastTs = performance.now();
    const tick = (ts) => {
      const rawDt = (ts - this._lastTs) / 1000;
      this._lastTs = ts;
      const dt = Math.min(this.online.connected ? 0.033 : 3 * WORLD.FIXED_DT, Math.max(0, rawDt));
      this._update(dt);
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }

  freezeReview(on) {
    this.reviewPaused=on;
    this._accum=0;
    this.input.clearAll();
    this.ui.resetJoystick?.();
    this.drawReview();
  }

  drawReview() {
    const panel=document.getElementById('labPanel');
    if(!panel||panel.hidden||this.mode!=='training'||!this.world)return;
    const row=this.review;
    const data=row?
      row.keys.join(' → ')+'　'+row.move+'\n首中 '+(row.first??'—')+' 步 · 首扣 '+(row.firstDamage??'—')+' · 有效 '+row.count+' 段 · 实扣 '+row.damage+'\n'+(row.source||'')+' '+row.note:'等待出招';
    const text=(this.reviewPaused?'第 '+this.world.stepIndex+' 步 · ':'')+data;
    const output=document.getElementById('labReadout');
    if(output.textContent!==text)output.textContent=text;
    const pause=document.getElementById('labPause');
    const state=String(!!this.reviewPaused);
    if(pause.getAttribute('aria-pressed')!==state)pause.textContent=this.reviewPaused?'继续':'暂停';
    if(pause.getAttribute('aria-pressed')!==state)pause.setAttribute('aria-pressed',state);
    const step=document.getElementById('labStep'), boxes=document.getElementById('labBoxes');
    if(step.disabled===!!this.reviewPaused)step.disabled=!this.reviewPaused;
    const label=this.settings.gameplay.showHitboxes?'收框':'判定框';
    if(boxes.textContent!==label)boxes.textContent=label;
  }

  reviewStep(input,before,wasBusy) {
    const c=this.p1, t=this.world.stepIndex;
    const names={combo:'组合技',attack:'普攻',skill1:'一技',skill2:'二技',subSkill:'子技',ultimate:'奥义',scroll:'秘卷',summon:'通灵',sub:'替身'};
    const keys=Object.keys(names).filter(k=>input.justPressed[k]);
    if(before.start){
      this.review={keys:[],start:t,last:t,move:'未确认',first:null,count:0,damage:0,note:'未确认',subs:this.p2.stats.subsUsed};
    }
    const row=this.review;
    if(!row)return;
    if(keys.length){
      row.keys.push(...keys.map(k=>names[k]));row.keys=row.keys.slice(-6);
      row.last=t;
      if(keys.includes('combo')&&!c.kit.useComboShortcut)row.note='该角色无组合快捷技';
      else if(c.attackState===before.anim){
        row.note=c.hitState!=='无'?'受击中断':keys.includes('ultimate')&&c.ultPoints<c.ultUnlockPoints?'奥义点不足':
          wasBusy&&row.first==null&&c.kitState.action?.move.follow?'需要上一段打中':
          wasBusy?'还在后摇或错过窗口':keys.some(k=>c.cd[({skill1:'s1',skill2:'s2',sub:'sub'})[k]]>0)?'冷却中或未按到窗口':'未确认';
      }
    }
    if(c.attackState!=='无'&&c.attackState!==before.anim){
      row.move=c.attackState;row.note='已出招';row.last=t;
    }
    if(before.events.length){
      row.first??=t-row.start;
      for(const [label,kind,hp] of before.events){
        row.source=label+' · '+kind;
        if(hp<0){row.firstDamage??=t-row.start;row.damage-=hp;row.count++}
      }
      row.note='已接触';row.last=t;
    }
    if(this.p2.stats.subsUsed>row.subs)row.note='对手已替身';
    else if(c.hitState!=='无'&&wasBusy)row.note='受击中断';
    else if(!keys.length && c.attackState!=='无'){
      const s=c.kitState;
      const next=s.lee?.link===3?'三技':s.lee?.link===1?'一技':
        c.charId==='jiraiya'&&c.kit.canFollow(c,this.world,2)?'二技':
        s.follow>0?'子技或二技':c.cancel.attack?'普攻':'';
      if(next)row.note='可接 '+next;
      else if(row.note.startsWith('可接'))row.note='接招窗口已过';
    }else if(!keys.length&&wasBusy&&c.attackState==='无'&&row.note.startsWith('可接'))row.note='已收招';
    if(!document.getElementById('labPanel').hidden)this.drawReview();
  }

  releaseBattle() {
    this.arena?.stop();
    this.review=null;this.reviewPaused=false;
    this.renderer?.particleRunner?.clear?.();
    this.renderer?._activeEmitterKeys?.clear();
    this.world = this.p1 = this.p2 = null;
  }

  goTitle() {
    this.practiceScore=null;
    if(this.features)this.features.flags=0;
    if(this.arena){this.arena.resetSeries();this.arena.queue=null;this.arena.close()}
    this.releaseBattle();
    this.pendingRanked = null;
    this.online?.leave();
    this.screen = 'title';
    this.paused = false;
    this.input.clearAll();
    this.assets.playBgm(this.rosterData.titleScene?.bgm);
    this.ui.showScreen('title', this);
  }

  goSelect(mode = null) {
    this.releaseBattle();
    this.pendingRanked = null;
    if (mode) this.mode = mode;
    this.normalizeSelection();
    this.screen = 'select';
    this.paused = false;
    this.input.clearAll();
    this.ui.showScreen('select', this);
  }

  startMatch(mode = null) {
    this.arena?.stop();
    this.features?.reset();
    if (mode) this.mode = mode;
    this.normalizeSelection();
    const rankedOpp = this.prepareOpponent();
    this.pendingRanked = null;
    // Don't carry reaction timers or decisions across rematches.
    this.aiP2 = new AIController(this.settings.gameplay.aiDifficulty ?? 4);
    if (rankedOpp) this.aiP2.setRankedScore(rankedOpp.score);
    this.review=null;this.reviewPaused=false;
    this.screen = 'battle';
    this._accum = 0;
    this.paused = false;
    this.input.clearAll();

    this.match = {
      rankedOpp,
      round: 1,
      p1Idx: 0,
      p2Idx: 0,
      p1TotalStats: { actualDamage: 0, damagingHits: 0, damageDealt: 0, hitsLanded: 0, maxCombo: 0, subsUsed: 0, ultsUsed: 0 },
      p2TotalStats: { actualDamage: 0, damagingHits: 0, damageDealt: 0, hitsLanded: 0, maxCombo: 0, subsUsed: 0, ultsUsed: 0 },
      matchOver: false,
      roundEndingTimer: 0,
      pendingWinnerSlot: null,
      matchDuration: 0,
    };

    if (this.mode === 'training') {
      this.training.aiActive = false;
      this.training.dummyMode = 'stand';
    }

    const stage = this.rosterData.stages.find(s => s.id === this.stageId);
    this.assets.playBgm(stage?.bgm);

    this._initRound();
    this.arena?.begin();
    this.ui.showScreen('battle', this);
    this.ui.applyHudMode(this.settings.gameplay.hudMode);
    this.ui.syncBattleIcons(this);
    this.ui.syncQuickButtons(this);
  }

  _initRound(keepP1 = false, keepP2 = false) {
    const prevP1 = this.p1;
    const prevP2 = this.p2;

    this.renderer?.particleRunner?.clear?.();
    this.world = new BattleWorld({
      timelines: this.animTimelines,
      mode: this.mode,
      stageId: this.stageId,
      seed: (this.online.connected ? 20261215 : this.settings.gameplay.seed || 20261215) + this.match.round * 997,
      playSfx: (path, ch) => this.assets.playAudio(path, ch),
      onDeath: (ch) => this._handleCharacterDeath(ch),
      trainingInfiniteFire: this.mode === 'training' && this.training.infiniteFire,
      trainingNoProt: this.mode === 'training' && this.training.noProt,
      trainingNoCrit: this.mode === 'training' && this.training.noCrit,
      trainingAiEnabled: this.mode === 'training' && this.training.aiActive,
    });

    this.world.arenaItems=Object.fromEntries([...this.rosterData.summons,...this.rosterData.scrolls].filter(x=>x.frames).map(x=>[x.key,x]));
    this.world.onlineMatch = this.online.connected;
    if (this.match.round > 1 && prevP1) this.match.p1SummonUsed = prevP1.summonUsedCount || 0;
    if (this.match.round > 1 && prevP2) this.match.p2SummonUsed = prevP2.summonUsedCount || 0;

    const isRanked = this.mode === 'ranked';
    const p1Id = this.selection.p1Squad[this.match.p1Idx] || 'taka_sasuke';
    const p2Squad = isRanked && this.match.rankedOpp ? this.match.rankedOpp.squad : this.selection.p2Squad;
    const p2Id = p2Squad[this.match.p2Idx] || 'edo_tobirama';
    const p1Cfg = this.rosterData.characters.find((c) => c.id === p1Id) || this.rosterData.characters[2];
    const p2Cfg = this.rosterData.characters.find((c) => c.id === p2Id) || this.rosterData.characters[1];

    const p2ScrollKey = isRanked
      ? (p2Id === 'white_mask' ? '反' : (this.match.rankedOpp?.scrolls?.[this.match.p2Idx] || '霸体'))
      : this.scrollFor('p2', p2Id);
    const p2SummonQueue = isRanked && this.match.rankedOpp
      ? this.match.rankedOpp.summonQueue
      : this.selection.p2SummonQueue;

    // Secret Ranked AI high-score perks: 2900+ CD -1s; 3900+ zero ult recovery & all skills ground-sweep!
    const rankedCdBonus = isRanked && this.match.rankedOpp.score >= 2900 ? 1.0 : 0.0;
    const rankedUltNoRecovery = isRanked && this.match.rankedOpp.score >= 3900;
    const rankedSkillGroundSweep = isRanked && this.match.rankedOpp.score >= 3900;

    this.p1 = new CharacterEntity({
      slot: 'p1',
      charId: p1Id,
      config: p1Cfg,
      timelines: this.animTimelines.characters?.[p1Id] || {},
      kit: KITS[p1Id],
      scrollKey: this.scrollFor('p1', p1Id),
      summonKey: this.selection.p1SummonQueue[0] || this.selection.p1SummonKey,
      summonQueue: this.selection.p1SummonQueue,
      summonUsedCount: this.match.p1SummonUsed,
      enhanceMode: '暂无',
      hpMultiplier: this.online.connected ? 1 : this.settings.gameplay.hpMultiplier || 1.0,
      spawnX: WORLD.P1_SPAWN_X,
      spawnY: WORLD.SPAWN_Y,
    });

    this.p2 = new CharacterEntity({
      slot: 'p2',
      charId: p2Id,
      config: p2Cfg,
      timelines: this.animTimelines.characters?.[p2Id] || {},
      kit: KITS[p2Id],
      scrollKey: p2ScrollKey,
      summonKey: p2SummonQueue[0] || this.selection.p2SummonKey,
      summonQueue: p2SummonQueue,
      summonUsedCount: this.match.p2SummonUsed,
      rankedCdBonus,
      rankedUltNoRecovery,
      rankedSkillGroundSweep,
      enhanceMode: '暂无',
      hpMultiplier: this.online.connected ? 1 : this.settings.gameplay.hpMultiplier || 1.0,
      spawnX: WORLD.P2_SPAWN_X,
      spawnY: WORLD.SPAWN_Y,
    });

    if (this.match.round > 1 && prevP1) {
      this.p1.ultPoints = prevP1.ultPoints;
      if (keepP1 && !prevP1.isDead) {
        this.p1.hp = Math.max(1, prevP1.hp);
        this.p1.hpTrail = this.p1.hp;
      }
    }
    if (this.match.round > 1 && prevP2) {
      this.p2.ultPoints = prevP2.ultPoints;
      if (keepP2 && !prevP2.isDead) {
        this.p2.hp = Math.max(1, prevP2.hp);
        this.p2.hpTrail = this.p2.hp;
      }
    }

    this.world.addCharacter(this.p1);
    this.world.addCharacter(this.p2);
    if (this.online.connected) {
      this.world.camera.followSlot = this.online.guest ? 'p2' : 'p1';
      this.world._updateCamera(0, true);
    }
    this.input.clearAll();
    if (this.mode === 'training') {
      this.world.showSubtitle('演练模式 · 决斗场自由连招练习', 1.6);
    } else {
      this.world.startRoundIntro(this.match.round, 1.0);
    }
    this.ui.syncBattleIcons(this);
  }

  // ==================== 演练模式 (TRAINING DOCK) CONTROLS ====================
  trainingSavePositions() {
    if (!this.p1 || !this.p2) return;
    this.training.savedP1Pos = { x: this.p1.baseX, y: this.p1.baseY, f: this.p1.facing };
    this.training.savedP2Pos = { x: this.p2.baseX, y: this.p2.baseY, f: this.p2.facing };
    this.world?.showSubtitle('已保存双方当前位置！', 1.3);
  }

  trainingHealAndResetCd() {
    if (!this.p1 || !this.p2) return;
    this.input.clearAll();this._accum=0;this.review=null;this.drawReview();
    this.p1.resetCooldownsAndHeal();
    this.p2.resetCooldownsAndHeal();
    this.world?.showSubtitle('血量/冷却/奥义点已全部回复！', 1.3);
  }

  trainingResetPositions() {
    if(this.mode==='training')this.arena?.stop();
    if (this.mode !== 'training' || !this.world || !this.p1 || !this.p2) return;
    const sp1 = this.training.savedP1Pos || { x: WORLD.P1_SPAWN_X, y: WORLD.SPAWN_Y, f: 1 };
    const sp2 = this.training.savedP2Pos || { x: WORLD.P2_SPAWN_X, y: WORLD.SPAWN_Y, f: -1 };
    this.input.clearAll();
    this._accum=0;this.review=null;this.drawReview();
    this.world.invalidateTrainingEntities();
    for (const [ch, sp] of [[this.p1, sp1], [this.p2, sp2]]) {
      ch.resetTrainingLife(sp.x, sp.y, sp.f);
    }
    this.renderer?.particleRunner?.clear?.();
    this.ui.syncBattleIcons(this);
    this.world.showSubtitle('双方站位已复位！', 1.2);
  }

  trainingToggleInfiniteFire() {
    this.training.infiniteFire = !this.training.infiniteFire;
    if (this.world) {
      this.world.trainingInfiniteFire = this.training.infiniteFire;
      if (this.training.infiniteFire) {
        this.p1?.resetCooldownsAndHeal();
        this.p2?.resetCooldownsAndHeal();
      }
      this.world.showSubtitle(this.training.infiniteFire ? '无限火力已开启 (无CD+满豆)' : '无限火力已关闭', 1.3);
    }
    this.ui.syncQuickButtons(this);
  }

  trainingToggleAi() {
    this.training.aiActive = !this.training.aiActive;
    this.training.dummyMode = this.training.aiActive ? 'ai' : 'stand';
    if (this.world) {
      this.world.trainingAiEnabled = this.training.aiActive;
      this.world.showSubtitle(this.training.aiActive ? `人机已启动 (${this.aiP2.cfg.name})` : '人机已关闭 (木桩站立)', 1.3);
    }
    this.ui.syncQuickButtons(this);
  }

  trainingToggleNoProt() {
    this.training.noProt = !this.training.noProt;
    if (this.world) {
      this.world.trainingNoProt = this.training.noProt;
      this.world.showSubtitle(this.training.noProt ? '已关闭浮空保护' : '已恢复黄/红保护', 1.3);
    }
    this.ui.syncQuickButtons(this);
  }

  togglePause() {
    if (this.online.connected) return;
    this._accum=0;
    this.paused = !this.paused;
    this.input.clearAll();
    this.ui.setPauseVisible(this.paused);
  }

  _accumulateStats() {
    if (!this.p1 || !this.p2) return;
    for (const [src, dst] of [
      [this.p1.stats, this.match.p1TotalStats],
      [this.p2.stats, this.match.p2TotalStats],
    ]) {
      dst.actualDamage += src.actualDamage;
      dst.damagingHits += src.damagingHits;
      dst.damageDealt += src.damageDealt;
      dst.hitsLanded += src.hitsLanded;
      dst.maxCombo = Math.max(dst.maxCombo, src.maxCombo);
      dst.subsUsed += src.subsUsed;
      dst.ultsUsed += src.ultsUsed;
    }
  }

  _handleCharacterDeath(deadChar) {
    if (deadChar !== this.p1 && deadChar !== this.p2) return;
    if (this.match.roundEndingTimer > 0 || this.match.matchOver) return;
    const killer = deadChar.slot === 'p1' ? this.p2 : this.p1;
    const isUltKo = Boolean(deadChar.lastHitByUlt || (killer && killer.attackState.includes('奥义')));

    if (isUltKo && killer && !killer.isDead) {
      killer.changeUltPoints(1);
    }

    if (this.mode === 'training') {
      this.arena?.stop();
      // Don't let persistent summons strike while the owner waits to respawn.
      this.world.invalidateTrainingEntities(deadChar);
      if (isUltKo && killer) {
        this.world.triggerUltFinisher(killer, deadChar);
        this.world.ultFinisher.duration = 2.6;
        this.world.showSubtitle('奥义终结！（木桩即将自动复活）', 2.4);
      } else {
        this.world.showSubtitle('木桩阵亡 · 自动回血复活！', 1.2);
      }
      const world = this.world;
      const finisher = world.ultFinisher;
      const life = deadChar.lifeEpoch;
      const revive=()=>{
        if (this.world !== world || this.screen !== 'battle' || this.mode !== 'training' ||
            !deadChar.isDead || deadChar.lifeEpoch !== life) return;
        if(this.paused||this.reviewPaused){setTimeout(revive,100);return}
        world.invalidateTrainingEntities(deadChar);
        deadChar.resetTrainingLife(deadChar.baseX, deadChar.baseY, deadChar.facing);
        if (world.ultFinisher === finisher) world.ultFinisher = null;
      };
      setTimeout(revive,isUltKo ? 2700 : 900);
      return;
    }

    this.world.isFighting = false;
    const both=this.p1.isDead&&this.p2.isDead;
    this.setOutcome(both?'draw':deadChar.slot==='p1'?'p2':'p1',both?'双方倒地':'击倒');
    if(both){
      this.match.roundEndingTimer=1.65;
      this.world.triggerKoBanner('双方倒地');
      return;
    }
    if (isUltKo && killer) {
      this.world.triggerUltFinisher(killer, deadChar);
      this.match.roundEndingTimer = 4.0;
    } else {
      this.assets.playAudio('assets/audio/sfx_start.mp3', 'sfx');
      this.match.roundEndingTimer = 1.65;
      this.world.triggerKoBanner(deadChar.slot === 'p2' ? '1P 胜出！' : '2P 胜出！');
      this.world.showSubtitle(deadChar.slot === 'p2' ? 'K.O. · 1P 胜出！' : 'K.O. · 2P 胜出！', 1.6);
    }
  }

  setOutcome(outcome,reason){
    const m=this.match;
    m.pendingWinnerSlot=outcome;
    m.result={roundId:m.round,outcome,reason,remainingHp:[this.p1.hp,this.p2.hp],
      defeatedSlots:['p1','p2'].filter(x=>x!==outcome),settled:false};
  }

  _finishRound() {
    if(this.match.matchOver||this.match.result?.settled||!this.match.pendingWinnerSlot)return;
    if(!this.match.result)this.setOutcome(this.match.pendingWinnerSlot,'击倒');
    this.match.result.settled=true;
    this._accumulateStats();
    const is3v3 = this.mode === '3v3_ai' || this.mode === '3v3_pvp' || this.mode === 'ranked';
    let winnerSlot = this.match.pendingWinnerSlot;

    if (is3v3) {
      if (winnerSlot !== 'p2') this.match.p2Idx += 1;
      if (winnerSlot !== 'p1') this.match.p1Idx += 1;
      if(winnerSlot==='draw'&&this.match.p1Idx!==this.match.p2Idx&&Math.max(this.match.p1Idx,this.match.p2Idx)>=3){
        winnerSlot=this.match.p1Idx<3?'p1':'p2';
        this.match.result.outcome=this.match.pendingWinnerSlot=winnerSlot;
      }

      if (this.match.p1Idx < 3 && this.match.p2Idx < 3) {
        this.match.round += 1;
        this.match.pendingWinnerSlot = null;this.match.result=null;
        this._initRound(winnerSlot === 'p1', winnerSlot === 'p2');
        return;
      }
    }

    if (this.mode === 'ranked' && !this.match.rankedOpp?.practice && winnerSlot!=='draw') {
      const oldScore = this.ranked.score;
      const won = winnerSlot === 'p1';
      const delta = won ? 100 : -50;
      const newScore = Math.max(0, Math.min(4000, oldScore + delta));
      this.ranked.score = newScore;
      if (won) {
        this.ranked.wins += 1;
        this.ranked.streak = Math.max(1, (this.ranked.streak || 0) + 1);
      } else {
        this.ranked.losses += 1;
        this.ranked.streak = 0;
      }
      this.saveRanked();
      this.match.rankedResult = {
        oldScore,
        newScore,
        delta: newScore - oldScore,
        rawDelta: delta,
        rankInfo: getRankInfo(newScore),
      };
    }

    this.match.matchOver = true;
    const winChar = winnerSlot==='draw'?null:winnerSlot === 'p1' ? this.p1 : this.p2;
    this.ui.showResult(this, winnerSlot, winChar);
    this.arena?.settle(winnerSlot);
  }

  _update(dt) {
    if (this.screen === 'title') {
      this.renderer.renderTitle(dt);
      return;
    }
    if (this.screen !== 'battle' || !this.world) return;

    if (this.online.guest) {
      this.online.sendControls();
      this.online.guestTick(dt);
    } else if (!this.paused && !this.reviewPaused) {
      this._accum += dt;
      // On high-refresh displays, don't redraw an identical offline battle state.
      if(!this.online.connected){
        if(this._accum<WORLD.FIXED_DT)return;
        dt=0;
      }
      while (this._accum >= WORLD.FIXED_DT) {
        this._accum -= WORLD.FIXED_DT;
        if (this.online.connected) this.online.hostTick();
        else {this._fixedStep(WORLD.FIXED_DT);dt+=WORLD.FIXED_DT}
      }
    }

    // A sync failure during guestTick may already have returned to the lobby.
    if (this.screen !== 'battle' || !this.world) return;
    const view = this.online.guest ? this.online.preview() : this.world;
    this.renderer.renderBattle(view, this.paused || this.reviewPaused ? 0 : dt);
    this.ui.updateBattleHud(this);
  }

  _fixedStep(dt, inputs = null) {
    if(this.match.matchOver)return;
    this.match.matchDuration += dt;

    if (this.match.roundEndingTimer > 0) {
      const p1Peek = inputs?.[0] ?? this.input.pollPlayer('p1');
      this.arena?.capture([p1Peek,inputs?.[1]||{justPressed:{},held:{},buffered:{},dirBufferX:0,dirJustPressedX:0,slidePair:null}]);
      if (this.world.ultFinisher && this.world.ultFinisher.elapsed >= 0.85 && (p1Peek.justPressed.sub || p1Peek.justPressed.attack)) {
        this.world.skipUltFinisher();
        this.match.roundEndingTimer = Math.min(this.match.roundEndingTimer, 0.08);
      }
      this.match.roundEndingTimer -= dt;
      this.world.step(dt, {});
      if (this.match.roundEndingTimer <= 0) {
        this.world.ultFinisher = null;
        this._finishRound();
      }
      return;
    }

    if(this.mode==='training')this.arena?.beforePoll();
    const p1Input = inputs?.[0] ?? this.input.pollPlayer('p1');
    let p2Input;
    if (inputs || this.mode === '1v1_pvp' || this.mode === '3v3_pvp') {
      p2Input = inputs?.[1] ?? this.input.pollPlayer('p2');
    } else if (this.mode === 'training') {
      const dummyMode = this.training.aiActive ? 'ai' : this.training.dummyMode;
      p2Input = this.aiP2.think(this.p2, dt, this.world, dummyMode);
      if(this.arena)p2Input=this.arena.dummy(p1Input,p2Input);
    } else {
      p2Input = this.aiP2.think(this.p2, dt, this.world, null);
    }

    const w=this.world;
    if(this.mode==='training'){
      const on=this.settings.gameplay.showHitboxes;
      if(on && !w.traceHit)w.traceHit=w.reviewTrace=e=>{if(e.reason!=='already-hit')w.lastContact=e};
      if(!on&&w.reviewTrace){if(w.traceHit===w.reviewTrace)w.traceHit=null;w.reviewTrace=null;w.lastContact=null}
    }
    const prior=this.mode==='training'?{anim:this.p1.attackState,events:[]}:null;
    if(prior){
      prior.start=COMBAT_ACTIONS.some(k=>p1Input.justPressed[k])&&(!this.review||prior.anim==='无'&&w.stepIndex+1-this.review.last>24);
      if(prior.start)this.p1.reviewId=(this.p1.reviewId||0)+1;
      w.reviewHit=(box,result)=>{
        if(box.owner===this.p1&&box.sourceId===this.p1.reviewId)prior.events.push([box.label,result.kind,result.hpDelta]);
      };
    }
    this.arena?.capture([p1Input,p2Input]);
    this.world.step(dt, { p1: p1Input, p2: p2Input });
    if(prior){w.reviewHit=null;this.arena?.afterStep()}
    if(prior)this.reviewStep(p1Input,prior,prior.anim!=='无');

    if (this.mode !== 'training' && this.world.isFighting && this.world.roundTimer <= 0) {
      this.world.isFighting = false;
      this.setOutcome(this.p1.hp===this.p2.hp?'draw':this.p1.hp>this.p2.hp?'p1':'p2','时间到');
      this.match.roundEndingTimer = 1.4;
      this.world.showSubtitle(this.match.pendingWinnerSlot==='draw'?'同血平局 · 双方退场':'时间到！按剩余血量判定胜负', 1.4);
    }
    this.arena?.checkpoint();
  }
}


  /* ===== src/duel-features.js ===== */
class DuelFeatures {
  // IDs 0–5 are the existing saved quick messages, independent of the pat.
  static PAT=6;
  static cooldown(id){return id===DuelFeatures.PAT?300:2000}
  constructor(g){
    this.g=g;
    this.flags=0;
    this.faces=['( •̀ᴗ•́ )و 加油','(≧▽≦) 漂亮','(￣▽￣)ゞ 承让','(⊙o⊙) 哇','(╥﹏╥) 痛','( •̀ω•́ ) 再来'];
    const saved=g.arena.read('faces',[]);
    this.binds=Array.isArray(saved)&&saved.length===6&&new Set(saved).size===6&&saved.every(i=>Number.isInteger(i)&&this.faces[i])?saved:[0,1,2,3,4,5];
    this.muted=g.arena.read('muteFaces',false)===true;
    this.hud=$('duelFaces');
    this.menu=$('faceMenu');
    this.hud.onpointerdown=e=>e.stopPropagation();
    const button=$('faceToggle');
    button.oncontextmenu=e=>e.preventDefault();
    button.onpointerdown=e=>{
      if(e.button!==0)return;
      this.longPress=false;
      clearTimeout(this.holdTimer);
      this.holdTimer=setTimeout(()=>{this.longPress=true;this.toggle()},450);
    };
    button.onpointerup=button.onpointerleave=button.onpointercancel=()=>clearTimeout(this.holdTimer);
    button.onclick=e=>{
      if(e.detail && this.longPress)return;
      if(!this.menu.hidden)this.toggle();
      else this.sendFace(DuelFeatures.PAT);
    };
    $('rankPractice').onclick=()=>this.rankMenu();
    window.addEventListener('keydown',e=>{
      if(!this.active()||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable]'))return;
      if(Object.values(g.input.keybinds).some(keys=>Object.values(keys).includes(e.code)))return;
      if(e.code==='KeyT'){
        if(e.shiftKey||!this.menu.hidden)this.toggle();
        else this.sendFace(DuelFeatures.PAT);
      }
      else if(/^Digit[1-6]$/.test(e.code))this.choose(Number(e.code[5])-1);
      else return;
      e.preventDefault();e.stopImmediatePropagation();
    },true);
  }
  rankMenu(){
    const g=this.g,a=g.arena,score=g.practiceScore??g.ranked.score;
    const set=value=>{
      if(g.screen!=='select'||g.mode!=='ranked')return;
      g.practiceScore=value;g.pendingRanked=null;
      g.ui._renderSelectScreen(g);
      if(value==null)a.close();else this.rankMenu();
    };
    a.panel('人机段位 · '+score+' 分','自定义对局不计分，不影响战绩和连胜。');
    for(const n of [1200,2000,2400,3200])a.button(n+' 分',()=>set(n));
    a.line('微调对手强度');
    for(const n of [-500,-100,100,500])a.button((n>0?'+':'')+n,()=>set(clamp(score+n,0,4000)));
    a.line(g.practiceScore==null?'当前按排位分匹配':'练习对手 · '+getRankInfoUi(score).title);
    a.button('恢复排位计分',()=>set(null));
    a.button('用此分数练习',()=>{set(score);a.close()});
  }
  randomMenu(side){
    const g=this.g,a=g.arena,o=g.online;
    if(['ranked','training'].includes(g.mode))return;
    const flags=this.flags,guest=o.connected&&o.guest;
    a.line('随机大战 · '+(guest?'跟随房主':o.connected?'双方准备后抽取':'开战时抽取')+'，镜像让双方使用同一套阵容。');
    const button=(name,value,on)=>{
      const el=a.button((on?'✓ ':'')+name,()=>{
        if(o.connected&&(o.guest||o.locked||o.otherReady))return;
        this.flags=value;
        if(o.connected)o.share();
        g.ui._renderSelectScreen(g);a.setup(side);
      });
      el.disabled=guest;el.setAttribute('aria-pressed',String(on));
    };
    button('全随机',15,flags===15);
    ['忍者','秘卷','通灵','地图','镜像'].forEach((name,i)=>button(name,flags^(1<<i),!!(flags&(1<<i))));
    button('取消随机',0,!flags);
  }
  draw(seed){
    if(!this.flags||['training','ranked'].includes(this.g.mode))return false;
    const g=this.g,s=g.selection,r=g.rosterData,mask=this.flags;
    let state=(seed^0xa53ca00d)>>>0;
    const pick=list=>{
      state=(Math.imul(state,1664525)+1013904223)>>>0;
      return list.splice(Math.floor(state/4294967296*list.length),1)[0];
    };
    const three=(list,key)=>{
      const pool=list.map(x=>x[key]);
      return [pick(pool),pick(pool),pick(pool)];
    };
    if(mask&8)g.stageId=pick([...r.stages]).id;
    for(const side of ['p1','p2']){
      const mirror=side==='p2'&&(mask&16);
      const prior=s[side+'Squad'].map(id=>g.scrollFor(side,id));
      const ids=s[side+'Squad']=mirror?[...s.p1Squad]:mask&1?three(r.characters,'id'):s[side+'Squad'];
      ids.forEach((id,i)=>{
        const choices=r.scrolls.filter(item=>g.canEquipScroll(id,item.key));
        s[side+'Scrolls'][id]=mirror?g.scrollFor('p1',id):mask&2?pick(choices).key:
          g.canEquipScroll(id,prior[i])?prior[i]:choices[0].key;
      });
      s[side+'SummonQueue']=mirror?[...s.p1SummonQueue]:mask&4?three(r.summons,'key'):s[side+'SummonQueue'];
      s[side+'SummonKey']=s[side+'SummonQueue'][0];
    }
    g.normalizeSelection();
    return true;
  }
  reset(){
    clearTimeout(this.holdTimer);this.longPress=false;
    this.menu.hidden=true;this.swap=null;
    this.hud.querySelectorAll('.faceBubble').forEach(el=>el.remove());
    this.nextSend=this.nextReceive=-Infinity;
  }
  active(){
    const g=this.g;
    return g.screen==='battle'&&g.online.connected&&!g.paused&&!g.match.matchOver&&$('arenaPanel').hidden;
  }
  toggle(){
    if(!this.active())return;
    this.swap=null;this.menu.hidden=!this.menu.hidden;
    if(!this.menu.hidden)this.render();
  }
  render(){
    const add=(label,fn)=>{
      const b=document.createElement('button');b.textContent=label;b.onclick=fn;this.menu.append(b);
    };
    this.menu.replaceChildren();
    this.binds.forEach((id,i)=>add((i+1)+' '+this.faces[id],()=>this.choose(i)));
    add(this.swap==null?'换快捷键':this.swap<0?'选一个表情':'选择新位置',()=>{this.swap=this.swap==null?-1:null;this.render()});
    add(this.muted?'接收表情':'屏蔽对方',()=>{
      this.muted=!this.muted;this.g.arena.save('muteFaces',this.muted);this.render();
      this.hud.querySelector('.remote')?.remove();
    });
  }
  choose(i){
    if(!this.active())return;
    if(this.swap!=null){
      if(this.swap===-1)this.swap=i;
      else {
        const j=this.swap;
        [this.binds[i],this.binds[j]]=[this.binds[j],this.binds[i]];
        this.g.arena.save('faces',this.binds);this.swap=null;
      }
      this.render();return;
    }
    this.sendFace(this.binds[i]);
  }
  sendFace(id){
    const o=this.g.online;
    if(!this.active()||!o.conn?.open||o.recovering||performance.now()<this.nextSend)return;
    o.conn.send(['ready','emote',o.matchGen,id]);
    this.nextSend=performance.now()+DuelFeatures.cooldown(id);
    this.menu.hidden=true;this.bubble(id,false);
  }
  receive(gen,id){
    if(!this.active()||gen!==this.g.online.matchGen||this.muted||!Number.isInteger(id)||
       (id!==DuelFeatures.PAT&&!this.faces[id])||performance.now()<this.nextReceive)return;
    this.nextReceive=performance.now()+DuelFeatures.cooldown(id);
    this.bubble(id,true);
  }
  bubble(id,remote){
    const pat=id===DuelFeatures.PAT,side=this.g.online.guest!==remote?'p2':'p1';
    const el=document.createElement(pat?'img':'span');
    this.hud.querySelector('.faceBubble.'+side)?.remove();
    el.className='faceBubble '+side+(remote?' remote':'');
    if(pat){
      el.classList.add('pat');el.alt='摸头';el.src='assets/ui/emote-pat.png';
      el.onanimationend=el.onanimationcancel=()=>el.remove();
    }else{
      el.textContent=this.faces[id];
      setTimeout(()=>el.remove(),1800);
    }
    this.hud.append(el);
  }
}


  /* ===== src/main.js ===== */
/* src/main.js */

// Scripts are shared by overlapping selections. A stalled transfer must
// release its slot so a retry can start even if the browser never errors.
const scriptTasks=new Map();
function loadComponent(path,available,label){
  if(available())return Promise.resolve();
  if(scriptTasks.has(path))return scriptTasks.get(path);
  const task=(async()=>{
    for(let attempt=0;attempt<2;attempt++){
      const ok=await new Promise(resolve=>{
        const el=document.createElement('script');
        const finish=ok=>{
          clearTimeout(timer);
          el.onload=el.onerror=null;
          el.remove();
          resolve(ok);
        };
        const timer=setTimeout(()=>finish(false),attempt?24000:12000);
        el.onload=()=>finish(available());
        el.onerror=()=>finish(false);
        const url=new URL(path,document.baseURI);
        if(attempt)url.searchParams.set('retry',String(Date.now()));
        el.src=url.href;
        document.head.appendChild(el);
      });
      if(ok||available())return;
    }
    throw Error(label+'加载失败，请重试');
  })().finally(()=>scriptTasks.delete(path));
  scriptTasks.set(path,task);
  return task;
}

async function boot() {
  if(window.__HTML_NARUTO_BOOTED__)return;
  window.__HTML_NARUTO_BOOTED__ = true;
  try {
    const {settings:defaultSettings,roster:rosterData,moves10:moves}=lobbyData;
    rosterData.moves=moves;
    const animTimelines={};
    const canvas = document.getElementById('gameCanvas');
    const assets = new AssetManager(defaultSettings.audio);
    const input = new InputManager(defaultSettings.keybinds);
    input.attach();

    const renderer = new GameRenderer(canvas, assets, defaultSettings, rosterData);
    const ui = new UIManager({ rosterData, assets, input });
    assets.setErrorListener((msg) => ui.pushError(msg));

    const game = new GameController({
      rosterData,
      defaultSettings,
      animTimelines,
      assets,
      input,
      renderer,
      ui,
    });

    ui.attachGame(game);
    game.online = new OnlineDuel(game);
    game.arena=new Arena(game);
    game.features=new DuelFeatures(game);
    // Auto-switch to mobile wheel HUD if resized into mobile portrait/landscape
    const onResize = () => {
      if (window.innerWidth <= 900 && game.settings.gameplay.hudMode !== 'mobile') {
        game.setHudMode('mobile');
      }
    };
    window.addEventListener('resize', onResize);

    assets.prepareData=async()=>{
      if(animTimelines.characters)return;
      if(!window.__EMBEDDED_JSON__){
        if(assets.isFileProtocol || !window.fetch || !window.AbortController || !window.Blob?.prototype.text){
          await loadComponent('dist/game_data.js?v='+DUEL_RULES,()=>!!window.__EMBEDDED_JSON__,'对战配置');
        }else{
          await assets.loadBattleData(battleData);
        }
      }
      if(animTimelines.characters)return;
      const data=window.__EMBEDDED_JSON__;
      const timelines=data['data/anim_timelines.json'];
      timelines.lee10=data['data/lee10.json'];
      timelines.jiraiyaPartner=data['data/jiraiya_partner.json'];
      for(const [id,actions] of Object.entries(data['data/extra_strikes.json'])){
        for(const [name,strikes] of Object.entries(actions))timelines.characters[id][name].strikes=strikes;
      }
      if(!assets.isFileProtocol)assets.configureDownloads(data['data/http-images.json']);
      Object.assign(animTimelines,timelines);
    };
    window.__HTML_NARUTO__ = {
      game, assets, input, renderer, ui,
      get preloadReport() { return assets.battleReport; },
    };
    game.start();
    game.online.openInvite();
    if(assets.isFileProtocol){
      await ui.prepareBattle();
    }else{
      // A missing backdrop leaves the renderer's gradient in place.
      void assets.loadImage(rosterData.titleScene.bg,false);
      // Let the lobby paint first. An early mode choice owns the download instead.
      const warm=()=>setTimeout(()=>{
        if(game.screen!=='title'||ui.loadTicket||assets.battleTask||game.pendingRanked||
          game.online.lan||document.hidden||navigator.connection?.saveData)return;
        void ui.prepareBattle('1v1_ai',true);
      },350);
      if(document.getElementById('bootNotice')){
        window.addEventListener('lobby-visible',warm,{once:true});
      }else warm();
    }
  } catch (err) {
    console.error('[HtmlNaruto1.0] Boot error:', err);
    const banner = document.getElementById('assetErrorBanner');
    const txt = document.getElementById('assetErrorText');
    if (banner && txt) {
      banner.classList.remove('hidden');
      txt.textContent = `启动失败：${err.message}`;
    }
  }
}

boot();


})();
