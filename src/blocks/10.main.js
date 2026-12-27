
/* =========================================================
   配置
   ========================================================= */
const SB_URL = "https://whwfzfavquzywviodtpt.supabase.co";
const SB_KEY = "sb_publishable_Icw86x0AfsF3R4D_gqgchA_CPh0auWG";

const ANIME_RAW = `1001|CLANNAD 〜AFTER STORY〜|9.20|TV|24|2008||1|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/67/d1/876_dCfrd.jpg
1002|攻殻機動隊 S.A.C. 2nd GIG|9.20|TV|26|2004|攻壳机动队 S.A.C. 2nd GIG|2|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a6/66/326_D8wjw.jpg
1003|Tom and Jerry|9.10|TV|0|1965|猫和老鼠（1965电视版）|3|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fd/60/25961_WDKz6.jpg
1004|カウボーイビバップ|9.10|TV|26|1998|星际牛仔|4|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c2/4c/253_jJJj9.jpg
1005|攻殻機動隊 STAND ALONE COMPLEX|9.10|TV|26|2002|攻壳机动队 STAND ALONE COMPLEX|5|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f2/fc/324_psuXk.jpg
1006|るろうに剣心 -明治剣客浪漫譚- 追憶編|8.90|TV|4|1999|浪客剑心 追忆篇|6|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/71/37/1728_HLsCr.jpg
1007|STEINS;GATE|8.80|TV|25|2011|命运石之门|7|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a9/79/10380_YwP4R.jpg
1008|新世紀エヴァンゲリオン劇場版 Air/まごころを、君に|8.80|Movie|2|1997|新世纪福音战士剧场版 Air/真心为你|8|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fe/45/6049_zy52O.jpg
1009|GHOST IN THE SHELL / 攻殻機動隊|8.80|TV|1|1995|攻壳机动队|9|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/53/9f/237_78UdL.jpg
1010|3月のライオン 第2シリーズ|8.80|TV|22|2017|3月的狮子 第二季|10|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5c/49/211567_pGm5Q.jpg
1011|機動警察パトレイバー 2 the Movie|8.80|Movie|1|1993|机动警察剧场版2 和平保卫战|11|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ca/f1/321_j3YWy.jpg
1012|鋼の錬金術師 FULLMETAL ALCHEMIST|8.80|TV|64|2009|钢之炼金术师 FULLMETAL ALCHEMIST|12|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/06/63/1428_xwkMI.jpg
1013|SHIROBAKO|8.70|TV|24|2014|白箱|13|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/73/26/110467_Fx9tT.jpg
1014|PERFECT BLUE|8.70|TV|1|1998|蓝色恐惧|14|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8f/7d/839_0uIrU.jpg
1015|進撃の巨人 Season 3 Part.2|8.70|TV|10|2019|进击的巨人 第三季 Part.2|15|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c2/56/263750_56TBs.jpg
1016|涼宮ハルヒの消失|8.70|TV|1|2010|凉宫春日的消失|16|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9b/9b/3375_33BCV.jpg
1017|銀河英雄伝説|8.80|TV|110|1988|银河英雄传说|17|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c7/55/2907_8xX82.jpg
1018|千年女優|8.70|TV|1|2002|千年女优|18|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fa/83/840_JRk3Z.jpg
1019|銀魂'|8.70|TV|51|2011|银魂'|19|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e1/36/11834_fEZvv.jpg
1020|ARIA The ORIGINATION|8.70|TV|14|2008|水星领航员 第三季|20|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c8/50/1270_Yo7p2.jpg
1021|蟲師|8.70|TV|26|2005|虫师|21|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/40/00/340_J14Mj.jpg
1022|イノセンス|8.70|TV|1|2004|攻壳机动队2 无罪|22|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ac/1d/238_jJONA.jpg
1023|ピンポン THE ANIMATION|8.70|TV|11|2014|乒乓|23|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1e/63/93739_TZ9dS.jpg
1024|ドラえもん|8.70|TV|1787|1979|哆啦A梦 大山版|24|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/64/b3/37460_gtg0V.jpg
1025|新世紀エヴァンゲリオン|8.70|TV|26|1995|新世纪福音战士|25|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e5/69/265_Z5Uou.jpg
1026|銀魂|8.70|TV|201|2006|银魂|26|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3c/ec/247_MnPPU.jpg
1027|リズと青い鳥|8.60|TV|1|2018|莉兹与青鸟|27|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1d/35/216371_5926R.jpg
1028|千と千尋の神隠し|8.60|TV|1|2001|千与千寻|28|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9d/fc/311_GAg3x.jpg
1029|あしたのジョー2|8.70|TV|47|1980|明日之丈2|29|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e5/34/67753_OYWBt.jpg
1030|機動戦士ガンダム0080 ポケットの中の戦争|8.60|TV|6|1989|机动战士高达0080 口袋里的战争|30|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/29/89/1015_Z2xoh.jpg
1031|スラムダンク|8.60|TV|101|1993|灌篮高手|31|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fa/af/1608_3I59P.jpg
1032|四畳半神話大系|8.60|TV|11|2010|四叠半神话大系|32|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7f/c6/4019_f34f4.jpg
1033|大闹天宫|8.60|TV|1|1961||33|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/95/f6/1962_qPd3y.jpg
1034|劇場版 魔法少女まどか☆マギカ [新編] 叛逆の物語|8.60|Movie|1|2013|剧场版 魔法少女小圆 [新篇] 叛逆的物语|34|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/31/1c/44693_YS9kU.jpg
1035|魔法少女まどか☆マギカ|8.60|TV|12|2011|魔法少女小圆|35|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cb/57/9717_sAVag.jpg
1036|蟲師 続章 第2クール|8.60|TV|10|2014|虫师 续章 第2部分|36|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9c/c7/106207_z8288.jpg
1037|サムライチャンプルー|8.50|TV|26|2004|混沌武士|37|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/2f/254_PLvyV.jpg
1038|ONE PIECE FAN LETTER|8.60|TV|1|2024|航海王：粉丝来信|38|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/be/42/518519_DMDo8.jpg
1039|ドラえもん|8.50|TV|0|2005|哆啦A梦|39|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b4/4f/18692_Gilpl.jpg
1040|天元突破グレンラガン|8.50|TV|27|2007|天元突破 红莲螺岩|40|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4e/a0/770_EvrMq.jpg
1041|オッドタクシー|8.50|TV|13|2021|奇巧计程车|41|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/65/90/325285_4688X.jpg
1042|劇場版 少女☆歌劇 レヴュースタァライト|8.50|Movie|1|2021|剧场版 少女☆歌剧 Revue Starlight|42|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1e/41/294135_OGgCz.jpg
1043|葬送のフリーレン|8.50|TV|28|2023|葬送的芙莉莲|43|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/13/c5/400602_ZI8Y9.jpg
1044|機動戦士ガンダム 逆襲のシャア|8.50|TV|1|1988|机动战士高达 逆袭的夏亚|44|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/33/80/4583_RvVeE.jpg
1045|機動戦士Ζガンダム|8.50|TV|50|1985|机动战士Z高达|45|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/97/c8/9622_2P229.jpg
1046|蟲師 続章|8.50|TV|11|2014|虫师 续章|46|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a6/33/92705_P0yq4.jpg
1047|The Cat Concerto|8.60|TV|1|1947|猫的协奏曲|47|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/08/21/132373_6x532.jpg
1048|天空の城ラピュタ|8.50|TV|1|1986|天空之城|48|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/26/e3/298_WFVhX.jpg
1049|日常|8.50|TV|26|2011||49|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0e/14/9912_vHEd6.jpg
1050|Rick and Morty Season 3|8.50|TV|10|2017|瑞克和莫蒂 第三季|50|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c0/a7/146457_G7nNG.jpg
1051|響け！ユーフォニアム2|8.50|TV|13|2016|吹响吧！上低音号 第二季|51|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/69/28/152091_Bg7Hc.jpg
1052|パプリカ|8.50|TV|1|2006|红辣椒|52|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/02/a3/841_P6wS5.jpg
1053|REVIVAL OF EVANGELION 新世紀エヴァンゲリオン劇場版 DEATH (TRUE)² / Air / まごころを、君に|8.50|Movie|3|1998|新世纪福音战士剧场版 DEATH (TRUE)²/Air/真心为你|53|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f5/a0/39923_k7338.jpg
1054|ハチミツとクローバー II|8.50|TV|12|2006|蜂蜜与四叶草II|54|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/36/2e/848_RC9L8.jpg
1055|けいおん！！|8.40|TV|26|2010|轻音少女 第二季|55|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/73/f1/3774_hs9Fr.jpg
1056|劇場版 空の境界 第五章 矛盾螺旋|8.40|Movie|1|2008|剧场版 空之境界 第五章 矛盾螺旋|56|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ff/49/1333_0Dn08.jpg
1057|HUNTER×HUNTER|8.40|TV|62|1999|猎人|57|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a5/88/1704_kwXKE.jpg
1058|Rick and Morty Season 1|8.40|TV|11|2013|瑞克和莫蒂 第一季|58|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/db/e4/93377_TEzAK.jpg
1059|化物語|8.40|TV|15|2009|化物语|59|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/64/7c/1671_vQ2W9.jpg
1060|映画けいおん！|8.40|Movie|1|2011|轻音少女 剧场版|60|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9e/3c/12426_vt490.jpg
1061|少女革命ウテナ|8.40|TV|39|1997|少女革命|61|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/53/6a/1453_iZIOZ.jpg
1062|ヱヴァンゲリヲン新劇場版:破|8.40|Movie|1|2009|福音战士新剧场版：破|62|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6f/ab/3302_rEfZV.jpg
1063|ハチミツとクローバー|8.40|TV|24|2005|蜂蜜与四叶草|63|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f4/55/847_xHHqh.jpg
1064|ハイキュー!! 烏野高校 VS 白鳥沢学園高校|8.40|TV|10|2016|排球少年 乌野高校 VS 白鸟泽学园高校|64|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1c/c6/173849_R21bS.jpg
1065|違国日記|8.40|TV|13|2026|异国日记|65|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fe/bf/493016_Qqmf5.jpg
1066|DEATH NOTE|8.40|TV|37|2006|死亡笔记|66|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4a/be/1773_rldoC.jpg
1067|Rick and Morty Season 2|8.40|TV|10|2015|瑞克和莫蒂 第二季|67|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/63/28/141530_HCCpE.jpg
1068|GHOST IN THE SHELL / 攻殻機動隊2.0|8.40|TV|1|2008|攻壳机动队2.0|68|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ef/18/10291_4dGhK.jpg
1069|Arcane|8.40|TV|9|2021|英雄联盟：双城之战|69|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cd/dd/335036_e2Kg2.jpg
1070|∀ガンダム|8.40|TV|50|1999|∀高达|70|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e2/50/3553_FIw4I.jpg
1071|ウマ娘 プリティーダービー Season 2|8.40|TV|13|2021|赛马娘 Pretty Derby 第二季|71|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1c/6b/315574_7778r.jpg
1072|シン・エヴァンゲリオン劇場版:│▌|8.40|Movie|1|2021|新・福音战士剧场版：终|72|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/04/dc/29883_jQ4Hz.jpg
1073|ぼっち・ざ・ろっく！|8.40|TV|12|2022|孤独摇滚！|73|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e2/e7/328609_2EHLJ.jpg
1074|CLANNAD -クラナド-|8.40|TV|23|2007|CLANNAD|74|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/28/38/51_6PN42.jpg
1075|風が強く吹いている|8.40|TV|23|2018|强风吹拂|75|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d0/e0/248154_D8z6D.jpg
1076|もののけ姫|8.30|TV|1|1997|幽灵公主|76|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/06/eb/310_C0oq0.jpg
1077|攻殻機動隊 STAND ALONE COMPLEX Solid State Society|8.40|TV|1|2006|攻壳机动队 S.A.C. Solid State Society|77|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/32/07/320_IyhUt.jpg
1078|劇場版 チェンソーマン レゼ篇|8.30|Movie|1|2025|剧场版 链锯人 蕾塞篇|78|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e0/d8/470660_uLY5M.jpg
1079|ヴィンランド・サガ|8.30|TV|24|2019|冰海战记|79|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/31/8f/240386_6Q62q.jpg
1080|コードギアス 反逆のルルーシュ|8.30|TV|25|2006|Code Geass 反叛的鲁路修|80|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/da/8c/793_3y432.jpg
1081|風の谷のナウシカ|8.30|TV|1|1984|风之谷|81|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/49/18/295_W0vZv.jpg
1082|かぐや様は告らせたい-ウルトラロマンティック-|8.30|TV|13|2022|辉夜大小姐想让我告白-超级浪漫-|82|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cf/9c/317613_bpGX4.jpg
1083|THE IDOLM@STER|8.30|TV|26|2011|偶像大师|83|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a8/6a/11577_5U5G1.jpg
1084|コードギアス 反逆のルルーシュR2|8.30|TV|25|2008|Code Geass 反叛的鲁路修R2|84|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c9/f0/8_wK0z3.jpg
1085|無職転生 ～異世界行ったら本気だす～ 第2クール|8.30|TV|12|2021|无职转生～到了异世界就拿出真本事～ 第2部分|85|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/60/4d/325585_tfU01.jpg
1086|3月のライオン|8.30|TV|22|2016|3月的狮子|86|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a7/86/147068_60GJJ.jpg
1087|進撃の巨人 Season 3|8.30|TV|12|2018|进击的巨人 第三季|87|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/18/86/217300_WGgTy.jpg
1088|ゆるキャン△ SEASON 2|8.30|TV|13|2021|摇曳露营△ 第二季|88|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0f/50/262897_d3555.jpg
1089|デジモンアドベンチャー|8.30|TV|54|1999|数码宝贝大冒险|89|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/df/f8/3128_4QNAH.jpg
1090|クレヨンしんちゃん 嵐を呼ぶ モーレツ!オトナ帝国の逆襲|8.30|TV|1|2001|蜡笔小新：大人王国的反击|90|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0c/2b/8986_o00u5.jpg
1091|らき☆すた|8.30|TV|24|2007|幸运星|91|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/db/8e/276_1Cr5K.jpg
1092|フリクリ|8.30|TV|6|2000|FLCL|92|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/af/da/822_9y55j.jpg
1093|ガールズ＆パンツァー 劇場版|8.30|Movie|1|2015|少女与战车 剧场版|93|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/76/f3/72266_p0Nxo.jpg
1094|メイドインアビス 烈日の黄金郷|8.30|ONA|12|2022|来自深渊 烈日的黄金乡|94|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ae/18/298477_eBaQ8.jpg
1095|響け！ユーフォニアム|8.30|TV|14|2015|吹响吧！上低音号|95|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/37/df/115908_c0uQj.jpg
1096|ARIA The AVVENIRE|8.30|TV|3|2015|水星领航员 The AVVENIRE|96|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/10/a1/124341_5oSro.jpg
1097|Cyberpunk: Edgerunners|8.30|TV|10|2022|赛博朋克：边缘行者|97|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/39/83/309311_dJU58.jpg
1098|伝説巨神イデオン 発動篇|8.30|TV|1|1982|传说巨神伊迪安 发动篇|98|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3a/d6/23304_ijJx5.jpg
1099|ヒカルの碁|8.30|TV|75|2001|棋魂|99|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c3/61/605_Jg0W8.jpg
1100|けいおん！|8.30|TV|14|2009|轻音少女|100|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/48/9d/1424_q8FMQ.jpg
1101|我的三体 章北海传|8.30|TV|9|2020||101|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ae/c8/246001_RmCfM.jpg
1102|昭和元禄落語心中 -助六再び篇-|8.30|TV|12|2017|昭和元禄落语心中 -助六再临篇-|102|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d2/ab/176615_W4d9D.jpg
1103|かぐや様は告らせたい 大人への階段|8.30|TV|2|2025|辉夜大小姐想让我告白 通往大人的阶梯|103|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9b/f5/565802_PRfRL.jpg
1104|僕の心のヤバイやつ 第2期|8.30|TV|13|2024|我心里危险的东西 第二季|104|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ba/7e/441795_q6Sc3.jpg
1105|ONE PIECE|8.30|TV|1155|1999|航海王|105|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/92/97/975_GFGYI.jpg
1106|ARIA The NATURAL|8.30|TV|26|2006|水星领航员 第二季|106|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e0/04/1269_8hpU3.jpg
1107|銀魂' 延長戦|8.30|TV|13|2012|银魂' 延长战|107|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5a/dc/47576_5gU11.jpg
1108|東京ゴッドファーザーズ|8.30|TV|1|2003|东京教父|108|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fc/3c/842_clVl2.jpg
1109|〈物語〉シリーズ セカンドシーズン|8.20|TV|26|2013|物语系列 第二季|109|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a1/67/68812_QUpB2.jpg
1110|バクマン。3|8.20|TV|25|2012|爆漫王。3|110|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/eb/09/33352_J6F40.jpg
1111|銀魂°|8.20|TV|51|2015|银魂°|111|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/92/f6/120791_0Sfdz.jpg
1112|進撃の巨人|8.20|TV|25|2013|进击的巨人|112|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/78/c9/55770_HsJfh.jpg
1113|シュタインズ・ゲート ゼロ|8.20|TV|24|2018|命运石之门 0|113|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f6/91/129807_9VAi4.jpg
1114|ハイキュー!! セカンドシーズン|8.20|TV|25|2015|排球少年 第二季|114|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/04/3d/120236_AffBR.jpg
1115|傷物語〈Ⅲ 冷血篇〉|8.20|TV|1|2017|伤物语〈Ⅲ 冷血篇〉|115|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b6/15/148037_RGxYY.jpg
1116|ゆるキャン△|8.20|TV|12|2018|摇曳露营△|116|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/18/bc/207195_2Cp3o.jpg
1117|ジョジョの奇妙な冒険 スターダストクルセイダース エジプト編|8.20|TV|24|2015|JOJO的奇妙冒险 星尘斗士 埃及篇|117|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1b/e9/113292_z4z21.jpg
1118|メイドインアビス|8.20|ONA|13|2017|来自深渊|118|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f7/bf/203526_q2P6P.jpg
1119|ドラゴンボール|8.20|TV|153|1986|龙珠|119|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/84/45/9565_s98m3.jpg
1120|Gravity Falls Season 2|8.30|TV|20|2014|怪诞小镇 第二季|120|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d5/63/110148_3PT02.jpg
1121|カレイドスター|8.30|TV|51|2003|百变之星|121|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/60/49/4163_E22Se.jpg
1122|十二国記|8.20|TV|45|2002|十二国记|122|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3c/94/1856_7Q7i9.jpg
1123|MONSTER|8.20|TV|74|2004|怪物|123|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e4/dd/1959_W3w23.jpg
1124|少女革命ウテナ アドゥレセンス黙示録|8.20|TV|1|1999|少女革命 思春期默示录|124|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/13/16/1891_qDgl0.jpg
1125|〈物語〉シリーズ オフ&モンスターシーズン|8.20|TV|15|2024|物语系列 外传季&怪物季|125|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/85/c1/475354_QyO6r.jpg
1126|Wall·E|8.20|TV|1|2008|机器人总动员|126|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4d/a0/1104_15bXc.jpg
1127|カードキャプターさくら|8.20|TV|70|1998|魔卡少女樱|127|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/95/e6/1940_o9Lto.jpg
1128|となりのトトロ|8.20|TV|1|1988|龙猫|128|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/57/7b/302_VYbvw.jpg
1129|HUNTER×HUNTER OVA 第1期 ヨークシンシティー完結編|8.20|OVA|8|2002|猎人 OVA1 友客鑫市完结篇|129|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c7/c3/10356_yokKO.jpg
1130|タッチ|8.20|TV|101|1985|棒球英豪|130|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cd/cb/2741_GPGN2.jpg
1131|のんのんびより のんすとっぷ|8.20|TV|12|2021|悠哉日常大王 Nonstop|131|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ac/b7/282684_5lN9Z.jpg
1132|蟲師 特別篇 日蝕む翳|8.20|TV|1|2014|虫师 特別篇 蚀日之翳|132|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/26/f1/88473_e7hEE.jpg
1133|ドラゴンボールZ|8.20|TV|291|1989|龙珠Z|133|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/68/72/9005_XZmlL.jpg
1134|HUNTER×HUNTER|8.20|TV|148|2011|猎人|134|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fb/a6/21032_3I1I9.jpg
1135|モブサイコ100 Ⅲ|8.20|TV|12|2022|灵能百分百 第三季|135|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ac/c4/353605_t8jsh.jpg
1136|鋼の錬金術師|8.20|TV|51|2003|钢之炼金术师|136|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ad/13/315_fVFaf.jpg
1137|蟲師 特別編「鈴の雫」|8.20|Special|1|2015|虫师 特别篇 铃之雫|137|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3d/55/120700_899iQ.jpg
1138|ARIA The ANIMATION|8.20|TV|13|2005|水星领航员|138|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0f/cb/531_lhSVh.jpg
1139|モノノ怪|8.20|TV|12|2007|物怪|139|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/12/ff/2496_XYtR8.jpg
1140|カウボーイビバップ 天国の扉|8.20|TV|1|2001|星际牛仔 天国之扉|140|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fc/49/860_gtiyS.jpg
1141|うる星やつら2 ビューティフル・ドリーマー|8.20|TV|1|1984|福星小子2 绮丽梦中人|141|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/51/54/40003_d2Egm.jpg
1142|攻殻機動隊 STAND ALONE COMPLEX the Laughing Man|8.20|TV|1|2005|攻壳机动队 STAND ALONE COMPLEX 笑面男|142|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/19/9a/48745_X6qN3.jpg
1143|スペース☆ダンディ シーズン2|8.20|TV|13|2014|太空丹迪 第二季|143|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8e/30/100501_M7o32.jpg
1144|N・H・Kにようこそ！|8.20|TV|24|2006|欢迎加入NHK！|144|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2b/ca/995_1FUkm.jpg
1145|BACCANO! -バッカーノ!-|8.20|TV|16|2007|永生之酒|145|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ee/b6/965_2E7l6.jpg
1146|ノーゲーム・ノーライフ ゼロ|8.20|TV|1|2017|游戏人生 零|146|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2b/93/187276_3TRqx.jpg
1147|アポカリプスホテル|8.20|TV|12|2025|末日后酒店|147|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6e/1a/509986_99qsc.jpg
1148|宇宙よりも遠い場所|8.20|TV|13|2018|比宇宙更远的地方|148|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/16/de/218708_jhZHz.jpg
1149|劇場版 天元突破グレンラガン 螺巌篇|8.20|Movie|1|2009|天元突破红莲螺岩 螺岩篇|149|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/43/e0/3996_YC2Qp.jpg
1150|日常 Eテレ版|8.20|TV|12|2012|日常 ETV版|150|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/19/6b/28205_AAqG1.jpg
1151|涼宮ハルヒの憂鬱|8.20|TV|14|2006|凉宫春日的忧郁|151|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/21/8a/485_Et062.jpg
1152|氷菓|8.10|TV|22|2012|冰菓|152|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cd/38/27364_1ZFmr.jpg
1153|HELLSING OVA|8.10|OVA|10|2006|皇家国教骑士团 OVA|153|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2f/55/493_zK3f5.jpg
1154|ちはやふる2|8.20|TV|25|2013|歌牌情缘 第二季|154|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/09/9c/41568_LhL6X.jpg
1155|ハイスコアガールⅡ|8.10|TV|9|2019|高分少女 第二季|155|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bc/f7/278569_XOcJU.jpg
1156|夏目友人帳 参|8.10|TV|13|2011|夏目友人帐 叁|156|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/35/94/12536_8KsS8.jpg
1157|バトルスピリッツ ブレイヴ|8.30|TV|50|2010|战斗之魂Brave|157|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/64/51/8621_MPPls.jpg
1158|進撃の巨人 Season 2|8.10|TV|12|2017|进击的巨人 第二季|158|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0e/ca/212293_J3Bv5.jpg
1159|新世界より|8.10|TV|25|2012|来自新世界|159|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9a/64/37785_aBBEd.jpg
1160|クレヨンしんちゃん|8.10|TV|0|1992|蜡笔小新|160|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/65/b8/24823_0a06k.jpg
1161|少女終末旅行|8.10|TV|12|2017|少女终末旅行|161|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/8b/218707_DBmO2.jpg
1162|夜は短し歩けよ乙女|8.10|TV|1|2017|春宵苦短，少女前进吧！|162|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f3/59/202240_KKkZm.jpg
1163|フルメタル・パニック? ふもっふ|8.10|TV|12|2003|全金属狂潮 校园篇|163|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/81/9f/338_W81CE.jpg
1164|プラネテス|8.10|TV|26|2003|星空清理者|164|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7f/7c/2734_QoV4j.jpg
1165|モブサイコ100 Ⅱ|8.10|TV|13|2019|灵能百分百 第二季|165|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8e/c7/240760_xB0VY.jpg
1166|終物語(下)|8.10|TV|7|2017|终物语（下）|166|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/53/29/175596_Dp6j4.jpg
1167|かぐや姫の物語|8.10|TV|1|2013|辉夜姬物语|167|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8d/ed/56847_Z5GY5.jpg
1168|新世紀エヴァンゲリオン劇場版 シト新生|8.10|Movie|2|1997|新世纪福音战士剧场版 死与新生|168|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/66/46/6048_MJqSM.jpg
1169|ARIA The OVA ～ARIETTA～|8.10|OVA|1|2007|水星领航员 OVA ～ARIETTA～|169|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b1/37/750_21A6l.jpg
1170|六样情|8.10|TV|6|2024||170|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3b/66/512876_ZV2x7.jpg
1171|昭和元禄落語心中|8.10|TV|13|2016|昭和元禄落语心中|171|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/10/10/119394_06TrB.jpg
1172|正反対な君と僕 第2期|8.10|TV|13|2026|相反的你和我 第二季|172|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fa/9b/638497_85455.jpg
1173|ハイキュー!!|8.10|TV|25|2014|排球少年|173|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/91/d8/84171_5KpYZ.jpg
1174|おジャ魔女どれみドッカ～ン!|8.20|TV|51|2002|小魔女DoReMi 大合奏|174|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0e/e8/14878_1hWbu.jpg
1175|機動警察パトレイバー NEW OVA|8.20|OVA|16|1990|机动警察 NEW OVA|175|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cd/ad/13552_80asQ.jpg
1176|Fate/Zero|8.10|TV|25|2011||176|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/86/1f/10639_w4sHs.jpg
1177|太陽の牙ダグラム|8.30|TV|75|1981|太阳之牙达格拉姆|177|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d7/1b/37183_TT9yf.jpg
1178|ゴールデンカムイ 第3期|8.10|TV|12|2020|黄金神威 第三季|178|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/72/f9/285901_94tQr.jpg
1179|攻殻機動隊 S.A.C. 2nd GIG Individual Eleven|8.10|TV|1|2006|攻壳机动队 S.A.C. 2nd GIG 个别的十一人|179|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/31/79/48746_aq1Hh.jpg
1180|Adventure Time season 9|8.40|TV|13|2017|探险活宝 第九季|180|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/82/58/211269_WLl3n.jpg
1181|あしたのジョー|8.10|TV|79|1970|明日之丈|181|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0a/50/10404_8L2Zd.jpg
1182|ひぐらしのなく頃に解|8.10|TV|24|2007|寒蝉鸣泣之时 解|182|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/48/ae/288_HvHm5.jpg
1183|トップをねらえ!|8.10|TV|6|1988|飞跃巅峰！|183|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/28/8c/769_oP9Vs.jpg
1184|君の名は。|8.10|TV|1|2016|你的名字。|184|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/20/15/160209_2UzU8.jpg
1185|キルラキル|8.10|TV|24|2013|斩服少女|185|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d5/d7/72941_q1DiW.jpg
1186|おジャ魔女どれみナ・イ・ショ|8.20|TV|13|2004|小魔女DoReMi 童年秘密篇|186|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e9/85/14879_4kRqu.jpg
1187|バクマン。2|8.10|TV|25|2011|爆漫王。2|187|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/45/8c/22588_xECYm.jpg
1188|ヴィンランド・サガ SEASON 2|8.10|TV|24|2023|冰海战记 第二季|188|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a4/16/296739_6U6Hg.jpg
1189|劇場版 魔法少女まどか☆マギカ [後編] 永遠の物語|8.10|Movie|1|2012|剧场版 魔法少女小圆 [后篇] 永远的物语|189|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/df/9a/44692_4L88z.jpg
1190|ef - a tale of melodies.|8.10|TV|12|2008|悠久之翼2|190|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/84/d2/1029_Zc2U6.jpg
1191|電脳コイル|8.10|TV|26|2007|电脑线圈|191|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/82/48/794_f6jdH.jpg
1192|クロスゲーム|8.10|TV|50|2009|四叶游戏|192|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8f/b5/1443_fn2vz.jpg
1193|ブラック・ジャック OVA|8.10|OVA|10|1993|怪医黑杰克 OVA|193|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/67/05/52787_wC3v7.jpg
1194|SpongeBob SquarePants (Season 1)|8.10|TV|20|1999|海绵宝宝 第一季|194|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d7/9c/7777_7ppTV.jpg
1195|映像研には手を出すな！|8.10|TV|12|2020|别对映像研出手！|195|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5f/18/282433_9wDx9.jpg
1196|キノの旅 -the Beautiful World-|8.10|TV|13|2003|奇诺之旅|196|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7c/a5/1948_uvj4u.jpg
1197|瑠璃の宝石|8.10|TV|13|2025|琉璃的宝石|197|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/27/d7/512190_3FtCT.jpg
1198|攻殻機動隊 S.A.C. SOLID STATE SOCIETY 3D|8.10|TV|1|2011|攻壳机动队 S.A.C. SSS 3D|198|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ec/88/12885_NVyWs.jpg
1199|ヤマノススメ Next Summit|8.10|TV|12|2022|向山进发 Next Summit|199|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/64/5a/290980_Jju6q.jpg
1200|劇場版 響け！ユーフォニアム～誓いのフィナーレ～|8.10|Movie|1|2019|剧场版 吹响吧！上低音号～誓言的终章～|200|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2c/ca/216372_QR0Wp.jpg
1201|超かぐや姫！|8.00|TV|1|2026|超辉夜姬！|201|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f6/0f/604826_2XWRN.jpg
1202|凡人修仙传 第四季|8.10|TV|52|2025||202|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c0/20/518425_GT998.jpg
1203|ハートキャッチプリキュア!|8.10|TV|49|2010|Heart Catch 光之美少女！|203|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7d/c3/4124_pPP9r.jpg
1204|劇場版 響け！ユーフォニアム～届けたいメロディ～|8.10|Movie|1|2017|剧场版 吹响吧！上低音号～想要传达的旋律～|204|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/47/72/211089_mX7yK.jpg
1205|山水情|8.10|TV|1|1988||205|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/35/7f/45089_NVNps.jpg
1206|のんのんびより りぴーと|8.10|TV|12|2015|悠哉日常大王 Repeat|206|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8b/6b/101442_EM1Vg.jpg
1207|宇宙兄弟|8.10|TV|99|2012||207|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3b/0d/28533_unUBN.jpg
1208|おおきく振りかぶって～夏の大会編～|8.10|TV|14|2010|王牌投手 振臂高挥～夏日大会篇～|208|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ec/0f/4077_R6tHA.jpg
1209|ワンパンマン|8.00|TV|12|2015|一拳超人|209|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8c/a2/127563_nl66u.jpg
1210|からかい上手の高木さん③|8.00|TV|12|2022|擅长捉弄的高木同学 第三季|210|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2d/ad/347887_j0DFj.jpg
1211|剣風伝奇ベルセルク|8.10|TV|25|1997|剑风传奇|211|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0c/b9/696_tdp05.jpg
1212|これ描いて死ね|8.00|TV|12|2026|画完这个再去死|212|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8b/c0/545917_GoNvI.jpg
1213|Avatar:The Last Airbender Season 3|8.10|TV|21|2007|降世神通：最后的气宗 第三季|213|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3c/fa/4608_Gu0u2.jpg
1214|MEMORIES|8.00|TV|3|1995|回忆三部曲|214|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2b/f2/3627_Ie2lp.jpg
1215|マインド・ゲーム|8.00|TV|1|2004|心灵游戏|215|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3c/e6/3324_y2yg1.jpg
1216|めぞん一刻|8.10|TV|96|1986|相聚一刻|216|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/17/d8/2921_Po9M8.jpg
1217|メダリスト|8.00|TV|13|2025|金牌得主|217|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ce/3c/430699_hsj90.jpg
1218|輪るピングドラム|8.00|TV|24|2011|回转企鹅罐|218|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/92/f6/18624_ZFj5M.jpg
1219|ジョジョの奇妙な冒険 スターダストクルセイダース|8.00|TV|24|2014|JOJO的奇妙冒险 星尘斗士|219|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6b/c7/85631_Gi7oH.jpg
1220|ヱヴァンゲリヲン新劇場版:序|8.00|Movie|1|2007|福音战士新剧场版：序|220|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e5/7c/772_yFW6i.jpg
1221|おおきく振りかぶって|8.00|TV|26|2007|王牌投手 振臂高挥|221|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b5/1a/1267_tRnJz.jpg
1222|傷物語〈Ⅱ 熱血篇〉|8.00|TV|1|2016|伤物语〈Ⅱ 热血篇〉|222|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/24/19/148036_2rP88.jpg
1223|The Old Man and the Sea|8.10|TV|1|1999|老人与海|223|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1b/36/1984_t8H1q.jpg
1224|妄想代理人|8.00|TV|13|2004||224|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3d/8e/843_6wj9L.jpg
1225|涼宮ハルヒの憂鬱|8.00|TV|28|2009|凉宫春日的忧郁 2009|225|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/49/5d/1606_64k44.jpg
1226|人狼 JIN-ROH|8.00|TV|1|1999|人狼|226|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e9/7e/844_Z2u77.jpg
1227|かぐや様は告らせたい-ファーストキッスは終わらない- 映画|8.00|TV|1|2022|辉夜大小姐想让我告白-初吻不会结束- 电影|227|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ca/b6/389474_tzbrl.jpg
1228|のんのんびより|8.00|TV|12|2013|悠哉日常大王|228|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/47/fa/78405_dodKZ.jpg
1229|日本アニメ（ーター）見本市|8.00|TV|35|2014|日本动画（人）博览会|229|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/38/f8/116370_mOhOD.jpg
1230|続 夏目友人帳|8.00|TV|13|2009|续 夏目友人帐|230|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cf/bc/891_d5mwr.jpg
1231|ひぐらしのなく頃に|8.00|TV|26|2006|寒蝉鸣泣之时|231|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/83/9a/289_h0nz0.jpg
1232|劇場版 のんのんびより ばけーしょん|8.00|Movie|1|2018|剧场版 悠哉日常大王 Vacation|232|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/dd/2a/215618_8847X.jpg
1233|紅の豚|8.00|TV|1|1992|红猪|233|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8e/98/307_GyFJg.jpg
1234|トップをねらえ2!|8.00|TV|6|2004|飞跃巅峰2！|234|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3a/83/768_2E3Rm.jpg
1235|Krtek|8.00|TV|63|1957|鼹鼠的故事|235|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e5/8a/47665_Khg1f.jpg
1236|My Little Pony Friendship is Magic Season 1|8.00|TV|26|2010|小马宝莉：友谊就是魔法 第一季|236|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4d/61/29870_l5RTL.jpg
1237|銀の匙 Silver Spoon 第2期|8.00|TV|11|2014|银之匙 Silver Spoon 第二季|237|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cd/7b/77480_xuCK5.jpg
1238|Rick and Morty Season 4|8.00|TV|10|2019|瑞克和莫蒂 第四季|238|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ee/f5/246238_OeEk7.jpg
1239|小明和王猫|8.10|TV|13|2000||239|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ff/b7/14508_7Aa9r.jpg
1240|超時空要塞マクロス 愛・おぼえていますか|8.00|TV|1|1984|超时空要塞 可曾记得爱|240|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e2/5c/3172_F4mZ6.jpg
1241|勇者王ガオガイガーFINAL|8.10|TV|8|2000|勇者王GaoGaiGar Final|241|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2d/71/2979_VygjJ.jpg
1242|夏目友人帳|8.00|TV|13|2008|夏目友人帐|242|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cf/a0/259_7C5D9.jpg
1243|THE IDOLM@STER MOVIE 輝きの向こう側へ！|8.00|Movie|1|2014|偶像大师 剧场版 向着光辉的彼岸！|243|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f8/45/64172_8MujB.jpg
1244|交響詩篇エウレカセブン|8.00|TV|50|2005|交响诗篇|244|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8e/2c/1266_h6m69.jpg
1245|ジョジョの奇妙な冒険 黄金の風|8.00|TV|39|2018|JOJO的奇妙冒险 黄金之风|245|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/42/29/235128_RYOcp.jpg
1246|四月は君の嘘|8.00|TV|22|2014|四月是你的谎言|246|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ec/c7/100444_yGsJZ.jpg
1247|夏目友人帳 肆|8.00|TV|13|2012|夏目友人帐 肆|247|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/65/82/23495_GEgun.jpg
1248|寄生獣 セイの格率|8.00|TV|24|2014|寄生兽 生命的准则|248|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e3/14/88433_5Jl4M.jpg
1249|NOMAD メガロボクス2|8.00|TV|13|2021|NOMAD MEGALO BOX 2|249|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/28/0b/294836_U1HD5.jpg
1250|カレイドスター Legend of phoenix 〜レイラ・ハミルトン物語〜|8.00|TV|1|2006|百变之星 不死鸟传说 ～蕾拉・汉密尔顿物语～|250|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d7/cb/37063_2qQoN.jpg
1251|VOY@GER|8.00|TV|1|2021||251|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/04/14/343607_XRvUF.jpg
1252|スクールランブル|8.00|TV|26|2004|校园迷糊大王|252|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a8/ab/440_u01nF.jpg
1253|バクマン。|8.00|TV|25|2010|爆漫王。|253|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/45/00/3428_NPdDd.jpg
1254|とらドラ！|8.00|TV|25|2008|龙与虎|254|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a4/30/909_e5zhk.jpg
1255|86―エイティシックス― 第2クール|8.00|TV|12|2021|86 -不存在的战区- 第2部分|255|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/85/0e/331887_rZdb9.jpg
1256|劇場版 空の境界 第七章 殺人考察(後)|8.00|Movie|1|2009|剧场版 空之境界 第七章 杀人考察（后）|256|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3d/32/3423_ZNaov.jpg
1257|うさぎドロップ|8.00|TV|11|2011|白兔糖|257|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/75/96/10843_WM4xX.jpg
1258|ちはやふる|8.00|TV|25|2011|歌牌情缘|258|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b1/b2/18294_be4AB.jpg
1259|デジモンテイマーズ|8.00|TV|51|2001|数码宝贝驯兽师之王|259|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c9/22/3130_cGKH5.jpg
1260|装甲騎兵ボトムズ|8.00|TV|52|1983|装甲骑兵VOTOMS|260|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c1/ba/10379_y3cGG.jpg
1261|Panty & Stocking with Garterbelt|8.00|TV|13|2010|吊带袜天使|261|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a7/49/8402_Q9mLv.jpg
1262|おおかみこどもの雨と雪|8.00|TV|1|2012|狼的孩子雨和雪|262|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d7/9a/28440_IfcS4.jpg
1263|無職転生Ⅲ ～異世界行ったら本気だす～|8.00|TV|14|2026|无职转生 第三季 ～到了异世界就拿出真本事～|263|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1f/9e/501963_bXlEP.jpg
1264|負けヒロインが多すぎる！|8.00|TV|12|2024|败犬女主太多了！|264|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e4/dc/464376_NsZRw.jpg
1265|無職転生 ～異世界行ったら本気だす～|8.00|TV|11|2021|无职转生～到了异世界就拿出真本事～|265|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8b/00/277554_z999u.jpg
1266|Avatar:The Last Airbender Season 2|8.00|TV|20|2006|降世神通：最后的气宗 第二季|266|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f2/70/4607_zzEOq.jpg
1267|カイバ|8.00|TV|12|2008|海马|267|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a9/81/1625_59HVn.jpg
1268|かぐや様は告らせたい-ファーストキッスは終わらない-|8.00|TV|4|2023|辉夜大小姐想让我告白-初吻不会结束-|268|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ca/79/425211_bPbra.jpg
1269|Vampire Hunter D: Bloodlust|8.00|TV|1|2000|吸血鬼猎人D：妖杀行|269|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/95/97/1607_RA0G0.jpg
1270|The Animatrix|8.00|TV|9|2003|黑客帝国动画版|270|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b5/34/496_1D61r.jpg
1271|傷物語〈Ⅰ 鉄血篇〉|7.90|TV|1|2016|伤物语〈Ⅰ 铁血篇〉|271|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bf/9c/7707_4370B.jpg
1272|Gravity Falls Season 1|8.00|TV|20|2012|怪诞小镇 第一季|272|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a4/34/45336_VgOVf.jpg
1273|ワールドトリガー 3rdシーズン|8.00|TV|14|2021|境界触发者 第三季|273|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3b/92/322967_I7iiz.jpg
1274|〈物語〉シリーズ オフ&モンスターシーズン：業物語 かれんオウガ|8.60|TV|0|2026|物语系列 外传季&怪物季：业物语 火怜逢我|274|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2d/00/567936_vPsvZ.jpg
1275|Coco|7.90|TV|1|2017|寻梦环游记|275|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a5/c2/209925_jg62r.jpg
1276|ひだまりスケッチ 沙英・ヒロ 卒業編|8.00|TV|2|2013|向阳素描 沙英・寻 毕业篇|276|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/34/fb/82233_b1889.jpg
1277|遊☆戯☆王5D's|8.00|TV|154|2008|游戏王5D's|277|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a2/cc/1609_g4R4R.jpg
1278|メイドインアビス 深き魂の黎明|7.90|ONA|1|2020|来自深渊 深沉灵魂的黎明|278|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e2/fd/230914_689H6.jpg
1279|こちら葛飾区亀有公園前派出所|8.00|TV|344|1996|乌龙派出所|279|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/32/e0/2166_4LT8O.jpg
1280|AIR|7.90|TV|13|2005||280|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/28/9d/234_hIMht.jpg
1281|のだめカンタービレ|7.90|TV|23|2007|交响情人梦|281|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/13/f3/443_8yZla.jpg
1282|天幕のジャードゥーガル|7.90|TV|12|2026|穹庐下的魔女|282|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/28/41/552533_E9DF9.jpg
1283|DARKER THAN BLACK -黒の契約者-|7.90|TV|26|2007|DARKER THAN BLACK -黑之契约者-|283|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/17/00/292_86ZrF.jpg
1284|PSYCHO-PASS サイコパス|7.90|TV|22|2012|心理测量者|284|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bb/0a/37685_JLl2k.jpg
1285|BanG Dream! It's MyGO!!!!!|7.90|TV|13|2023||285|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e7/a7/428735_1v11n.jpg
1286|銀の匙 Silver Spoon|7.90|TV|11|2013|银之匙 Silver Spoon|286|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3a/0d/59664_xK3y7.jpg
1287|母をたずねて三千里|8.10|TV|52|1976|三千里寻母记|287|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ea/11/18254_cUrYm.jpg
1288|機動戦士ガンダム THE ORIGIN|7.90|TV|6|2015|机动战士高达 THE ORIGIN|288|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f4/f1/62680_2GgGy.jpg
1289|BLACK LAGOON The Second Barrage|7.90|TV|12|2006|黑礁 The Second Barrage|289|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d7/9a/980_b715Q.jpg
1290|たまこラブストーリー|7.90|TV|1|2014|玉子爱情故事|290|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/59/8d/90880_NYUDd.jpg
1291|劇場版 魔法少女まどか☆マギカ [前編] 始まりの物語|7.90|Movie|1|2012|剧场版 魔法少女小圆 [前篇] 起始的物语|291|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fa/1d/25833_kZIjD.jpg
1292|男子高校生の日常|7.90|TV|12|2012|男子高中生的日常|292|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/73/24790_4wdXB.jpg
1293|スペース☆ダンディ|7.90|TV|13|2014|太空丹迪|293|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/61/62/80864_refoz.jpg
1294|ef - a tale of memories.|7.90|TV|12|2007|悠久之翼|294|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/28/26/799_C3Ypp.jpg
1295|プリンセスチュチュ|8.00|TV|26|2002|萩萩公主|295|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b0/d6/5694_MdZo5.jpg
1296|星游记|7.90|TV|26|2011||296|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c1/33/4884_20aA0.jpg
1297|傷物語-こよみヴァンプ-|8.00|TV|1|2024|伤物语-历吸血鬼-|297|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ea/d6/454045_ici23.jpg
1298|少女☆歌劇 レヴュースタァライト|7.90|TV|12|2018|少女☆歌剧 Revue Starlight|298|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ca/48/214265_uHAIG.jpg
1299|逆境無頼カイジ Ultimate Survivor|7.90|TV|26|2007|赌博默示录|299|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fb/06/3892_xe6z2.jpg
1300|続・終物語|7.90|TV|6|2018|续・终物语|300|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3a/7f/233926_V09ek.jpg
1301|サクラダリセット|7.90|TV|24|2017|重启咲良田|301|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b1/c7/193378_KgztF.jpg
1302|機動戦士ガンダム 第08MS小隊|7.90|TV|11|1996|机动战士高达 第08MS小队|302|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/da/aa/2664_S3lsS.jpg
1303|らき☆すた OVA|7.90|OVA|1|2008|幸运星 OVA|303|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b6/95/13557_11122.jpg
1304|劇場版 天元突破グレンラガン 紅蓮篇|7.90|Movie|1|2008|天元突破红莲螺岩 红莲篇|304|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d4/64/3995_Y2SXy.jpg
1305|GTO|7.90|TV|43|1999|麻辣教师GTO|305|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/01/89/2045_rRj3a.jpg
1306|マリア様がみてる 3rdシーズン|7.90|TV|5|2006|圣母在上 第3季|306|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bd/85/4216_qvJdp.jpg
1307|Fantasia 2000|8.00|TV|1|1999|幻想曲2000|307|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cc/5b/66244_qleLz.jpg
1308|御先祖様万々歳!|7.90|TV|6|1989|祖先大人万万岁|308|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d3/f5/4042_y7ztR.jpg
1309|劇場版総集編 メイドインアビス【後編】 放浪する黄昏|7.90|Movie|1|2019|来自深渊 漂泊之黄昏|309|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2c/34/240799_Q3XyO.jpg
1310|The Lion King|7.90|TV|1|1994|狮子王|310|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f7/2b/22985_uoFW6.jpg
1311|かぐや様は告らせたい?～天才たちの恋愛頭脳戦～|7.90|TV|12|2020|辉夜大小姐想让我告白?～天才们的恋爱头脑战～|311|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/36/16/293049_0e0re.jpg
1312|精霊の守り人|7.90|TV|26|2007|精灵守护者|312|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/dd/05/1976_2u2H8.jpg
1313|たまゆら～卒業写真～|7.90|TV|4|2015|玉响～毕业写真～|313|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2b/30/109869_w5vOo.jpg
1314|秒速5センチメートル|7.90|TV|3|2007|秒速5厘米|314|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1f/44/927_J2Q9a.jpg
1315|ハイスコアガール|7.90|TV|12|2018|高分少女|315|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/79/bb/91205_WzBkF.jpg
1316|機動戦士ガンダム 閃光のハサウェイ|7.90|TV|1|2021|机动战士高达 闪光的哈萨维|316|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/46/243429_l49P7.jpg
1317|呪術廻戦 死滅回游 前編|7.90|TV|12|2026|咒术回战 死灭回游 前篇|317|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ab/77/472741_MqsB8.jpg
1318|Bojack Horseman Season 6 (Part II)|8.10|TV|8|2020|马男波杰克6 下|318|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/89/23/299277_8Xhv8.jpg
1319|GOTCHA！|7.90|TV|1|2020||319|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/79/84/316007_KkQOZ.jpg
1320|劇場版 銀魂 完結篇 万事屋よ永遠なれ|7.90|Movie|1|2013|银魂剧场版 完结篇 万事屋永不落|320|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/03/3c/67217_Jdg2z.jpg
1321|×××HOLiC◆継|7.90|TV|13|2008|×××HOLiC◆继|321|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e8/f2/2896_Lhk5E.jpg
1322|月がきれい|7.90|TV|12|2017|月色真美|322|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a8/41/207573_95N29.jpg
1323|ぐらんぶる|7.90|TV|12|2018|碧蓝之海|323|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1f/13/235130_suy3s.jpg
1324|機動戦艦ナデシコ|7.90|TV|26|1996|机动战舰抚子号|324|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2b/8a/515_WDLV4.jpg
1325|画江湖之不良人Ⅵ|7.90|TV|12|2023|画江湖之不良人 第六季|325|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/99/5d/367712_NSJaG.jpg
1326|REDLINE|7.90|TV|1|2010|红线|326|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d6/f8/8726_C8wW0.jpg
1327|デュラララ!!|7.90|TV|26|2010|无头骑士异闻录|327|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/18/43/2463_FGJkn.jpg
1328|Fate/Grand Order Memorial Movie 2023|7.90|TV|1|2023||328|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f8/2e/432404_C5ksQ.jpg
1329|劇場版 空の境界 第一章 俯瞰風景|7.90|Movie|1|2007|剧场版 空之境界 第一章 俯瞰风景|329|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e1/65/233_x22mT.jpg
1330|忘却バッテリー|7.90|TV|12|2024|失忆投捕|330|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/70/80/448478_47IsZ.jpg
1331|勇者王ガオガイガーFINAL GRAND GLORIOUS GATHERING|8.00|TV|12|2005|勇者王GaoGaiGar Final Grand Glorious Gathering|331|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9f/f0/2981_QGdCY.jpg
1332|ARIA The BENEDIZIONE|7.90|TV|1|2021|水星领航员 The BENEDIZIONE|332|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/47/80/329948_R8LC8.jpg
1333|宇宙戦艦ヤマト2199|7.90|TV|26|2013|宇宙战舰大和号2199|333|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4e/b1/54552_3aP51.jpg
1334|偽物語|7.90|TV|11|2012|伪物语|334|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8e/28/23161_y2AEb.jpg
1335|つみきのいえ|7.90|TV|1|2008|回忆积木小屋|335|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5f/df/11658_89hgY.jpg
1336|STEINS;GATE 負荷領域のデジャヴ|7.90|TV|1|2013|命运石之门 负荷领域的既视感|336|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b2/b8/23119_9qxMO.jpg
1337|Bojack Horseman Season 3|8.00|TV|12|2016|马男波杰克3|337|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7c/7b/186881_mzn3N.jpg
1338|ハクメイとミコチ|7.90|TV|13|2018|妖精森林的小不点|338|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7f/25/221726_3J2ko.jpg
1339|劇場版 空の境界 第三章 痛覚残留|7.90|Movie|1|2008|剧场版 空之境界 第三章 痛觉残留|339|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f2/20/767_T9VD9.jpg
1340|BLEACH 千年血戦篇|7.90|TV|13|2022|死神 千年血战篇|340|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b7/58/302286_s3o3E.jpg
1341|ポケットモンスター|7.90|TV|276|1997|宝可梦|341|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a7/4c/3019_FfZq3.jpg
1342|ルパン三世 カリオストロの城|7.90|TV|1|1979|鲁邦三世 卡里奥斯特罗之城|342|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/75/88/314_b5NVD.jpg
1343|Futurama (Season 6)|8.10|TV|26|2010|飞出个未来 第6季|343|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/23/f0/5753_ffsql.jpg
1344|ベルセルク 黄金時代篇III 降臨|7.90|TV|1|2013|剑风传奇 黄金时代篇III 降临|344|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/29/b9/45241_cgE6R.jpg
1345|君と僕。2|7.90|TV|13|2012|少年同盟 2|345|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/be/0b/29421_5R1KO.jpg
1346|RWBY Trailers|7.90|TV|4|2012|RWBY预告片|346|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9e/9e/57995_RfxZQ.jpg
1347|耳をすませば|7.90|TV|1|1995|侧耳倾听|347|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ce/e6/500_22CDB.jpg
1348|かぐや様は告らせたい～天才たちの恋愛頭脳戦～|7.90|TV|12|2019|辉夜大小姐想让我告白～天才们的恋爱头脑战～|348|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2a/f7/248175_2w4zT.jpg
1349|ハイスコアガール EXTRA STAGE|7.90|TV|3|2019|高分少女 EXTRA STAGE|349|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1a/82/262277_JHzXs.jpg
1350|遊☆戯☆王デュエルモンスターズ|7.90|TV|224|2000|游戏王－怪兽之决斗|350|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/72/98/6390_uU96Z.jpg
1351|My Little Pony Friendship is Magic Season 2|7.90|TV|26|2011|小马宝莉：友谊就是魔法 第二季|351|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3d/ff/35858_3hPZO.jpg
1352|ダンジョン飯|7.90|TV|24|2024|迷宫饭|352|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/88/395378_jztpO.jpg
1353|劇場版カードキャプターさくら 封印されたカード|7.90|Movie|1|2000|魔卡少女樱 被封印的卡片|353|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/51/9c/1942_Mo1rw.jpg
1354|機動戦艦ナデシコ -The prince of darkness-|7.90|TV|1|1998|机动战舰抚子号 暗黑王子|354|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f3/f2/516_y6oyO.jpg
1355|L'homme qui plantait des arbres|7.90|TV|1|0|种树的牧羊人|355|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bd/83/112419_2JaKH.jpg
1356|Spider-Man: Into the Spider-Verse|7.90|TV|1|2018|蜘蛛侠：平行宇宙|356|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/51/80/232067_h3t8A.jpg
1357|Sonny Boy|7.90|TV|12|2021|漂流少年|357|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/30/fb/332649_32TAQ.jpg
1358|人類は衰退しました|7.90|TV|12|2012|人类衰退之后|358|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/41/39/26449_G0Xzx.jpg
1359|Spider-Man: Across the Spider-Verse|7.90|TV|1|2023|蜘蛛侠：纵横宇宙|359|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/82/57/282413_pHipo.jpg
1360|のんのんびより のんすとっぷ OAD|7.90|OVA|1|2022|悠哉日常大王 Nonstop OAD|360|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/93/19/343176_YLeRR.jpg
1361|無限のリヴァイアス|7.90|TV|26|1999|无限的未知|361|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/13/6f/1937_F2s22.jpg
1362|あずまんが大王 THE ANIMATION|7.90|TV|26|2002|笑园漫画大王|362|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cc/1a/977_5rRBg.jpg
1363|ルックバック|7.80|TV|1|2024|蓦然回首|363|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fa/a8/480441_6o9oX.jpg
1364|ハウルの動く城|7.80|TV|1|2004|哈尔的移动城堡|364|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/95/0a/312_LmAan.jpg
1365|劇場版 Fate/stay night [Heaven's Feel] III.spring song|7.80|Movie|1|2020|剧场版 Fate/stay night [Heaven's Feel] III.spring song|365|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2c/bf/175600_4wcTq.jpg
1366|プリティーリズム・レインボーライブ|8.00|TV|51|2013|美妙旋律 Rainbow Live|366|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/da/39/62285_zcb5F.jpg
1367|宇宙の騎士テッカマンブレード|7.90|TV|49|1992|宇宙骑士BLADE|367|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6b/57/2481_msJP0.jpg
1368|映画 スター☆トゥインクルプリキュア 星のうたに想いをこめて|7.90|TV|1|2019|电影 Star☆Twinkle 光之美少女 向星之歌倾注思念|368|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/38/a6/282759_PMVrV.jpg
1369|狼と香辛料|7.80|TV|13|2008|狼与香辛料|369|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6a/9a/282_yTm70.jpg
1370|Mary and Max|7.90|TV|1|2009|玛丽和马克思|370|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/05/c0/41189_HVAi6.jpg
1371|ストレンヂア 無皇刃譚|7.80|TV|1|2007|异邦人 无皇刃谭|371|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1c/df/4014_e6u34.jpg
1372|のだめカンタービレ フィナーレ|7.90|TV|11|2010|交响情人梦Finale|372|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b0/71/3478_1LJKF.jpg
1373|NANA－ナナ－|7.80|TV|50|2006|娜娜|373|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7d/04/486_Pk550.jpg
1374|であいもん|7.80|TV|12|2022|相合之物|374|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/41/49/333664_d4Py9.jpg
1375|Jackie Chan Adventures Season 2|7.80|TV|39|2001|成龙历险记 第二季|375|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a0/aa/334399_S02Ho.jpg
1376|モブサイコ100|7.80|TV|12|2016|灵能百分百|376|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2b/85/158316_gz1mM.jpg
1377|はじめの一歩|7.90|TV|76|2000|第一神拳|377|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4c/fb/10419_9Z98T.jpg
1378|Futurama (Season 1)|7.90|TV|13|1999|飞出个未来 第1季|378|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ad/01/28065_rkZF3.jpg
1379|蒼穹のファフナー EXODUS|7.80|TV|13|2015|苍穹之法芙娜 EXODUS|379|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c0/98/60901_X9O9i.jpg
1380|スレイヤーズNEXT|7.90|TV|26|1996|秀逗魔导士NEXT|380|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/19/4c/2096_H4T11.jpg
1381|名探偵コナン ベイカー街の亡霊|7.80|TV|1|2002|名侦探柯南 贝克街的亡灵|381|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0f/21/2972_bBpub.jpg
1382|天体戦士サンレッド|7.90|TV|26|2008|天体战士|382|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8f/46/968_k8lyP.jpg
1383|Bojack Horseman Season 2|7.90|TV|12|2015|马男波杰克2|383|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4c/8f/144087_TwhtS.jpg
1384|天体戦士サンレッド 第2期|7.90|TV|26|2009|天体战士 第2期|384|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/32/1c/2611_vIR1N.jpg
1385|クレヨンしんちゃん ガチンコ!逆襲のロボとーちゃん|7.80|TV|1|2014|蜡笔小新：决一胜负！逆袭的机器人爸爸|385|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f7/61/92412_byHBI.jpg
1386|Bojack Horseman Season 4|8.00|TV|12|2017|马男波杰克4|386|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/89/23/219654_7QMLX.jpg
1387|South Park Season 16|7.90|TV|14|2012|南方公园 第16季|387|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b0/20/33491_3L5So.jpg
1388|へうげもの|7.90|TV|39|2011|战国鬼才传|388|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/52/9e/10436_7vesV.jpg
1389|僕の心のヤバイやつ|7.80|TV|12|2023|我心里危险的东西|389|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/01/ee/394260_VMqvV.jpg
1390|ゾンビランドサガ リベンジ|7.80|TV|12|2021|佐贺偶像是传奇 复仇|390|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/02/c7/287488_1FJYC.jpg
1391|Animation vs. Math|7.90|TV|1|2023|火柴人 VS 数学|391|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7f/7b/448689_WnW5l.jpg
1392|ゾンビランドサガ ゆめぎんがパラダイス|7.80|TV|1|2025|佐贺偶像是传奇 梦想银河乐园|392|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/65/6e/353181_3ksLx.jpg
1393|ルパン三世|7.80|TV|26|2015|鲁邦三世|393|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b5/50/115661_f2yzy.jpg
1394|生徒会にも穴はある！|7.80|TV|12|2026|学生会也有洞！|394|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/17/c7/554779_oPitO.jpg
1395|やがて君になる|7.80|TV|13|2018|终将成为你|395|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bc/72/243981_J20I2.jpg
1396|劇場版 進撃の巨人 完結編 THE LAST ATTACK|7.80|Movie|1|2024|剧场版 进击的巨人 完结篇 THE LAST ATTACK|396|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/07/1e/508708_Z8Za5.jpg
1397|狼と香辛料Ⅱ|7.80|TV|12|2009|狼与香辛料 第二季|397|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0f/3d/1512_1HCN1.jpg
1398|有頂天家族|7.80|TV|13|2013|有顶天家族|398|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c1/0e/68035_252p4.jpg
1399|グリッドマン ユニバース|7.80|TV|1|2023|古立特宇宙|399|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/76/b8/362335_VhtRE.jpg
1400|それでも町は廻っている|7.80|TV|12|2010|即使如此小镇依然转动|400|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3f/8e/7883_NLYr5.jpg
1401|俗・さよなら絶望先生|7.80|TV|13|2008|俗・再见绝望先生|401|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/94/f6/300_2tyI5.jpg
1402|ジョジョの奇妙な冒険 ダイヤモンドは砕けない|7.80|TV|39|2016|JOJO的奇妙冒险 不灭钻石|402|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d0/d5/150490_h8ffV.jpg
1403|夏目友人帳 漆|7.80|TV|12|2024|夏目友人帐 柒|403|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/05/aa/443676_6GFsu.jpg
1404|ガールズ＆パンツァー 最終章 第4話|7.80|TV|1|2023|少女与战车 最终章 第4话|404|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/be/28/208827_KZk6h.jpg
1405|蒼穹のファフナー EXODUS 第2クール|7.80|TV|13|2015|苍穹之法芙娜 EXODUS 第2部分|405|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e9/4e/130230_L1SIp.jpg
1406|THE ビッグオー|7.80|TV|26|1999|THE BIG-O|406|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8a/0e/697_7hDJH.jpg
1407|まちカドまぞく 2丁目|7.80|TV|12|2022|街角魔族 2丁目|407|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ef/d3/313852_550li.jpg
1408|シグルイ|7.80|TV|12|2007|剑豪生死斗|408|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/66/93/4010_4IYa1.jpg
1409|My Little Pony Friendship is Magic Season 4|7.90|TV|26|2013|小马宝莉：友谊就是魔法 第四季|409|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/11/a0/89536_VOtPt.jpg
1410|ギャグマンガ日和|7.80|TV|12|2005|搞笑漫画日和|410|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cf/05/2461_1cE1d.jpg
1411|ゾンビランドサガ|7.80|TV|12|2018|佐贺偶像是传奇|411|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a4/ef/252655_8X396.jpg
1412|赤毛のアン|8.00|TV|50|1979|红发少女安妮|412|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/70/e5/18256_wtP2r.jpg
1413|魔法少女リリカルなのは The MOVIE 2nd A's|7.80|TV|1|2012|魔法少女奈叶 The MOVIE 2nd A’s|413|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2e/e5/35679_r1c11.jpg
1414|げんしけん2|7.80|TV|12|2007|现视研2|414|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/27/15/1219_6W5mx.jpg
1415|Go! プリンセスプリキュア|7.80|TV|50|2015|Go! Princess 光之美少女|415|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f5/72/119279_5v8yG.jpg
1416|South Park Season 17|7.90|TV|10|2013|南方公园 第17季|416|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1d/16/76319_tPhki.jpg
1417|罗小黑战记 众生之门篇|7.80|TV|12|2021||417|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/dd/f5/294880_0Pevc.jpg
1418|劇場版 銀魂 新訳紅桜篇|7.80|Movie|1|2010|银魂剧场版 新译红樱篇|418|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/60/dc/4475_ZATYj.jpg
1419|機動警察パトレイバー|7.80|TV|47|1989|机动警察|419|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d7/c1/8484_K4VAE.jpg
1420|Les triplettes de Belleville|7.80|TV|1|0|疯狂约会美丽都|420|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/56/57/4038_Uju6f.jpg
1421|クレヨンしんちゃん 嵐を呼ぶ アッパレ!戦国大合戦|7.80|TV|1|2002|蜡笔小新：风起云涌 壮烈！战国大会战|421|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/74/88/8987_943Id.jpg
1422|ひだまりスケッチ×ハニカム|7.80|TV|12|2012|向阳素描×蜂窝|422|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ac/b4/37819_PwcEd.jpg
1423|リトルバスターズ! 〜Refrain〜|7.80|TV|13|2013|Little Busters! 〜Refrain〜|423|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e8/98/69484_47lg4.jpg
1424|Bojack Horseman Season 5|8.00|TV|12|2018|马男波杰克5|424|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/71/2a/254470_tWa4P.jpg
1425|serial experiments lain|7.80|TV|13|1998|玲音|425|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7e/83/2582_9JJ3u.jpg
1426|凡人修仙传 新年番|7.80|TV|48|2023||426|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9b/65/406306_ggR7l.jpg
1427|レベルE|7.80|TV|13|2011|灵异E接触|427|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a8/69/9853_RFMwS.jpg
1428|SpongeBob SquarePants (Season 2)|7.80|TV|20|2000|海绵宝宝 第二季|428|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/78/98/110783_ctCT3.jpg
1429|月刊少女野崎くん|7.80|TV|12|2014|月刊少女野崎君|429|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a0/20/100449_d101j.jpg
1430|ブラッククローバー 2nd Season|7.90|TV|13|2026|黑色五叶草 第二季|430|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/be/e7/567896_RWffW.jpg
1431|マリア様がみてる 4thシーズン|7.80|TV|13|2009|圣母在上 第4季|431|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f9/be/1321_wMmWM.jpg
1432|哪吒闹海|7.80|TV|1|1979||432|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d4/e8/13012_v9QuO.jpg
1433|South Park Season 15|7.90|TV|14|2011|南方公园 第15季|433|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1a/5e/16621_a4ZJW.jpg
1434|葫芦兄弟|7.80|TV|13|1986||434|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/91/2d/751_zzyQs.jpg
1435|フルメタル・パニック! The Second Raid|7.80|TV|13|2005|全金属狂潮 The Second Raid|435|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/35/7a/337_WzSea.jpg
1436|Adventure Time season 8|8.10|TV|28|2016|探险活宝 第八季|436|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9c/fb/194300_giyyx.jpg
1437|新世紀GPXサイバーフォーミュラSIN|7.80|TV|5|1998|高智能方程式：SIN|437|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d7/7f/1958_WZ4Zp.jpg
1438|劇場版 空の境界 俯瞰風景3D|7.80|Movie|1|2013|剧场版 空之境界 俯瞰风景3D|438|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/50/10/336522_gCSDY.jpg
1439|Usavich|7.80|TV|13|2006|监狱兔 第一季|439|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e5/6b/1373_zdYZ5.jpg
1440|GUNSLINGER GIRL|7.80|TV|13|2003|神枪少女|440|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0e/9d/3304_JvL9C.jpg
1441|スクールランブル 二学期|7.80|TV|26|2006|校园迷糊大王 二学期|441|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/dc/5d/1878_bO9qG.jpg
1442|シドニアの騎士 第九惑星戦役|7.80|TV|12|2015|希德尼娅的骑士 第九惑星战役|442|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e8/a6/105255_Ldl25.jpg
1443|劇場版 空の境界 未来福音|7.80|Movie|1|2013|剧场版 空之境界 未来福音|443|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2f/ef/43581_gmR7D.jpg
1444|DEVILMAN crybaby|7.80|TV|10|2018|恶魔人 crybaby|444|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c2/c7/211311_778A7.jpg
1445|魔女の宅急便|7.80|TV|1|1989|魔女宅急便|445|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/49/6e/305_BuvwV.jpg
1446|我的三体 罗辑传|7.80|TV|11|2016||446|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d8/a6/221227_3zJ4G.jpg
1447|海がきこえる|7.80|TV|1|1993|听到涛声|447|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3d/c4/513_Any5s.jpg
1448|AKIRA|7.80|TV|1|1988|阿基拉|448|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4f/fb/5118_bhfEM.jpg
1449|Star Wars The Clone Wars Season 7|8.30|TV|12|2020|星球大战：克隆人战争 第七季|449|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/78/86/295039_NgNNx.jpg
1450|君と僕。|7.80|TV|13|2011|少年同盟|450|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9e/6b/14220_4i0Mg.jpg
1451|終物語|7.80|TV|13|2015|终物语|451|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b0/4d/138829_QtBqr.jpg
1452|機動戦士ガンダム|7.80|TV|43|1979|机动战士高达|452|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c0/c7/50_8rPUO.jpg
1453|ノーゲーム・ノーライフ|7.80|TV|12|2014|游戏人生|453|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/54/bd/79227_052R3.jpg
1454|げんしけん|7.80|TV|12|2004|现视研|454|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d0/45/928_qRa5b.jpg
1455|BLACK LAGOON|7.80|TV|12|2006|黑礁|455|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c3/2d/979_Pw5W0.jpg
1456|逆境無頼カイジ 破戒録篇|7.80|TV|26|2011|赌博默示录 破戒录篇|456|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ba/ca/12317_Qqy2H.jpg
1457|さよなら絶望先生|7.80|TV|12|2007|再见绝望先生|457|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ef/0d/299_0srrf.jpg
1458|「ray 超かぐや姫！Version」MV|7.80|TV|1|2026||458|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6f/da/623179_ww0Wi.jpg
1459|罗小黑战记|7.80|TV|28|2011||459|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9d/51/13603_hwDMr.jpg
1460|ONE OUTS -ワンナウツ-|7.80|TV|25|2008|超智游戏|460|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6d/70/1038_f4e4F.jpg
1461|懺・さよなら絶望先生|7.80|TV|13|2009|忏・再见绝望先生|461|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6e/62/1742_NoLLg.jpg
1462|闘牌伝説アカギ 〜闇に舞い降りた天才〜|7.80|TV|26|2005|斗牌传说|462|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2e/ac/2059_zqhRa.jpg
1463|銀魂 〜何事も最初が肝心なので多少背伸びするくらいが丁度良い〜|7.80|TV|1|2005|银魂 〜无论什么事开始虽然重要但伸个懒腰的话也不错〜|463|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9a/ea/3153_Z9s63.jpg
1464|劇場版 Fate/stay night [Heaven's Feel] II.lost butterfly|7.80|Movie|1|2019|剧场版 Fate/stay night [Heaven's Feel] II.lost butterfly|464|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/59/28/175599_HfD3G.jpg
1465|苺ましまろ|7.80|TV|12|2005|草莓棉花糖|465|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/46/ba/284_jxx7R.jpg
1466|からかい上手の高木さん②|7.80|TV|12|2019|擅长捉弄的高木同学 第二季|466|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f5/c8/271151_UB2n6.jpg
1467|Rick and Morty Season 9|7.80|TV|10|2026|瑞克和莫蒂 第九季|467|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/87/a0/451757_qpMMi.jpg
1468|ヴァイオレット・エヴァーガーデン特別編集版|7.80|TV|1|2021|紫罗兰永恒花园 特别编集版|468|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3c/c3/355109_Ny6R8.jpg
1469|メダリスト 第2期|7.80|TV|9|2026|金牌得主 第二季|469|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0c/08/548818_iLSG6.jpg
1470|斉木楠雄のΨ難|7.80|TV|24|2016|齐木楠雄的灾难|470|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b3/28/181354_smUU3.jpg
1471|Batman: The Dark Knight Returns, Part 2|7.80|TV|1|0|蝙蝠侠：黑暗骑士归来（下）|471|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ea/87/61275_mWWqC.jpg
1472|機動警察パトレイバー the Movie|7.80|Movie|1|1989|机动警察剧场版1 东京毁灭战|472|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/12/99/9979_BK8B4.jpg
1473|戦闘妖精雪風|7.80|TV|5|2002|战斗妖精雪风|473|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/38/12/2842_3559S.jpg
1474|ゆるゆり♪♪|7.80|TV|12|2012|摇曳百合♪♪|474|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f2/9f/28900_PB3pC.jpg
1475|Adventure Time season 5|7.90|TV|52|2012|探险活宝 第五季|475|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/69/06/85316_aW8c9.jpg
1476|ガールズ＆パンツァー 最終章 第1話|7.80|TV|1|2017|少女与战车 最终章 第1话|476|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/be/64/191302_RybiD.jpg
1477|マリア様がみてる 〜春〜|7.80|TV|13|2004|圣母在上 春|477|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1d/54/4215_ZH066.jpg
1478|マクロスプラス|7.80|TV|4|1994|超时空要塞Plus|478|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ce/39/3168_5p5XX.jpg
1479|劇場版 空の境界 第二章 殺人考察(前)|7.70|Movie|1|2007|剧场版 空之境界 第二章 杀人考察（前）|479|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/81/e7/812_511mm.jpg
1480|時をかける少女|7.70|TV|1|2006|穿越时空的少女|480|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e4/a6/242_BmDGk.jpg
1481|×××HOLiC|7.80|TV|24|2006||481|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fc/79/2439_9R0oU.jpg
1482|Adventure Time season 7|8.00|TV|39|2015|探险活宝 第七季|482|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c8/1f/152691_LkBrZ.jpg
1483|The Owl House season 2|8.10|TV|21|2021|猫头鹰魔法社 第二季|483|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1e/3f/343589_5sWeZ.jpg
1484|Yellow Submarine|7.90|TV|1|0|黄色潜水艇|484|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c0/b4/112397_Az5ym.jpg
1485|進撃の巨人 The Final Season|7.70|TV|16|2020|进击的巨人 最终季|485|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/88/6b/285666_bS9Sw.jpg
1486|ベルサイユのばら|7.80|TV|40|1979|凡尔赛玫瑰|486|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/33/53/12579_6gAdB.jpg
1487|AIR IN SUMMER|7.70|TV|2|2005|AIR 夏季篇|487|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/52/27/2127_5usse.jpg
1488|Over the Garden Wall|7.80|TV|10|2014|花园墙外|488|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/86/bc/118262_dOJO0.jpg
1489|Mouse in Manhattan|8.00|TV|1|1945|老鼠在曼哈顿|489|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/57/3e/262704_c0MNm.jpg
1490|王立宇宙軍 オネアミスの翼|7.70|TV|1|1987|王立宇宙军 欧尼亚米斯之翼|490|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/38/75/2046_2rKHV.jpg
1491|銀河漂流バイファム|8.00|TV|46|1983|银河漂流VIFAM|491|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bd/59/37295_400in.jpg
1492|四畳半タイムマシンブルース|7.70|TV|6|2022|四叠半时光机布鲁斯|492|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/39/06/345980_zE5aQ.jpg
1493|冴えない彼女の育てかた Fine|7.70|TV|1|2019|路人女主的养成方法 Fine|493|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8b/4c/231497_tZxtU.jpg
1494|のんのんびより りぴーと OAD|7.70|OVA|1|2016|悠哉日常大王 Repeat OAD|494|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/04/21/165738_ynYUr.jpg
1495|My Little Pony Friendship is Magic Season 5|7.80|TV|26|2015|小马宝莉：友谊就是魔法 第五季|495|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fa/ca/129224_wKI0P.jpg
1496|HUNTER×HUNTER OVA 第3期 G・I Final|7.80|OVA|14|2004|猎人 OVA3 贪婪之岛 完结篇|496|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/44/e5/10358_EKYxz.jpg
1497|機動戦士ガンダム 閃光のハサウェイ TVエディション|7.90|TV|4|2023|机动战士高达 闪光的哈撒韦 TV剪辑版|497|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4b/f8/417020_70J02.jpg
1498|も〜っと!おジャ魔女どれみ|7.80|TV|50|2001|大～集合！小魔女DoReMi|498|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/20/1e/14877_KJDyO.jpg
1499|有頂天家族2|7.70|TV|12|2017|有顶天家族 第二季|499|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0d/e4/193042_So0pa.jpg
1500|HUNTER×HUNTER OVA 第2期 GREED ISLAND|7.70|OVA|8|2003|猎人 OVA2 贪婪之岛|500|r|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f5/21/10357_ly3FJ.jpg
2218|BanG Dream! Ave Mujica|4.10|TV|13|2025||501|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/77/c3/454684_ZH5tU.jpg
1501|あの日見た花の名前を僕達はまだ知らない。|7.50|TV|11|2011|我们仍未知道那天所看见的花的名字。|502|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6c/e8/10440_8HP6O.jpg
1502|中二病でも恋がしたい！|7.40|TV|13|2012|中二病也要谈恋爱！|503|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3d/fd/29648_LOcOx.jpg
1503|ソードアート・オンライン|7.40|TV|25|2012|刀剑神域|504|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2e/c8/23686_e36x9.jpg
1504|青春ブタ野郎はバニーガール先輩の夢を見ない|7.40|TV|13|2018|青春猪头少年不会梦到兔女郎学姐|505|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b9/45/240038_b5j7g.jpg
1505|Re:ゼロから始める異世界生活|7.50|TV|25|2016|Re：从零开始的异世界生活|506|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cb/78/140001_Ew1mo.jpg
1506|ガールズバンドクライ|7.60|TV|13|2024|少女乐队的呐喊|507|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/75/c1/431767_bX7FZ.jpg
1507|やはり俺の青春ラブコメはまちがっている。|7.50|TV|13|2013|我的青春恋爱物语果然有问题|508|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1e/f1/54433_JZ99l.jpg
1508|この素晴らしい世界に祝福を！|7.70|TV|10|2016|为美好的世界献上祝福！|509|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/56/de/135275_G3liq.jpg
1509|SPY×FAMILY|7.20|TV|12|2022|间谍过家家|510|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/de/4a/329906_hmtVD.jpg
1510|Angel Beats!|7.60|TV|13|2010|天使的心跳！|511|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ff/14/1851_ZFEg7.jpg
1511|とある科学の超電磁砲|7.50|TV|24|2009|某科学的超电磁炮|512|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/36/e7/2585_pn2eP.jpg
1512|小林さんちのメイドラゴン|7.40|TV|14|2017|小林家的龙女仆|513|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e9/15/179949_c2j50.jpg
1513|ヴァイオレット・エヴァーガーデン|7.60|TV|13|2018|紫罗兰永恒花园|514|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1e/e2/183878_Fef1o.jpg
1514|鬼滅の刃|7.30|TV|26|2019|鬼灭之刃|515|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9d/d1/245665_5an54.jpg
1515|【推しの子】|7.40|TV|11|2023|【我推的孩子】|516|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx150672-WqmmwZ4nMzAy.png
1516|サマータイムレンダ|7.50|TV|25|2022|夏日重现|517|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d9/f5/326895_j1S2n.jpg
1517|冴えない彼女の育てかた|7.20|TV|13|2015|路人女主的养成方法|518|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6b/01/100403_R8KN2.jpg
1518|Fate/stay night [Unlimited Blade Works]|7.50|TV|13|2014||519|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e1/5a/95225_nuqNt.jpg
1519|異世界おじさん|7.60|TV|13|2022|异世界舅舅|520|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1a/75/339326_v466V.jpg
1520|エロマンガ先生|6.60|TV|12|2017|埃罗芒阿老师|521|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/87/bf/172498_wfm40.jpg
1521|やはり俺の青春ラブコメはまちがっている。続|7.40|TV|13|2015|我的青春恋爱物语果然有问题 续|522|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1e/ef/102134_luzUc.jpg
1522|この素晴らしい世界に祝福を！2|7.70|TV|10|2017|为美好的世界献上祝福！ 第二季|523|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/53/e6/174043_Mt8Xb.jpg
1523|天気の子|7.20|TV|1|2019|天气之子|524|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/00/e8/269235_Dg6gZ.jpg
1524|お兄ちゃんはおしまい！|7.60|TV|12|2023|别当欧尼酱了！|525|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7e/ca/378862_24TnR.jpg
1525|さくら荘のペットな彼女|7.40|TV|24|2012|樱花庄的宠物女孩|526|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/01/a2/41488_qw09G.jpg
1526|チェンソーマン|6.90|TV|12|2022|链锯人|527|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/26/b4/321885_92uzU.jpg
1527|Fate/stay night [Unlimited Blade Works] 2ndシーズン|7.50|TV|13|2015|Fate/stay night [Unlimited Blade Works] 第二季|528|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b2/e7/109386_q20wy.jpg
1528|ジョジョの奇妙な冒険|7.70|TV|26|2012|JOJO的奇妙冒险|529|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/23/5d/43558_ECoSc.jpg
1529|とある科学の超電磁砲S|7.60|TV|24|2013|某科学的超电磁炮S|530|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/99/8c/51928_wuG5D.jpg
1530|俺の妹がこんなに可愛いわけがない|7.10|TV|15|2010|我的妹妹哪有这么可爱！|531|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cf/8c/5436_MNxnb.jpg
1531|呪術廻戦|7.10|TV|24|2020|咒术回战|532|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/60/fe/294993_JrrzK.jpg
1532|無職転生Ⅱ ～異世界行ったら本気だす～|7.30|TV|13|2023|无职转生 第二季 ～到了异世界就拿出真本事～|533|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cf/55/373247_aBFR1.jpg
1533|魔女の旅々|7.20|TV|12|2020|魔女之旅|534|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/99/17/292970_mxMxx.jpg
1534|ギルティクラウン|6.50|TV|22|2011|罪恶王冠|535|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7d/4c/18635_71IIr.jpg
1535|その着せ替え人形は恋をする|7.20|TV|12|2022|更衣人偶坠入爱河|536|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9c/4d/333158_PA0F4.jpg
1536|干物妹! うまるちゃん|6.80|TV|12|2015|干物妹！小埋|537|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/41/2c/120187_nXjYb.jpg
1537|86―エイティシックス―|7.60|TV|11|2021|86 -不存在的战区-|538|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a4/b3/302189_1034v.jpg
1538|言の葉の庭|7.40|TV|1|2013|言叶之庭|539|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16782-qpFGk18UqaHn.jpg
1539|ダンダダン|7.50|TV|12|2024|胆大党|540|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/44/7d/467461_HHw4K.jpg
1540|中二病でも恋がしたい！戀|7.00|TV|13|2014|中二病也要谈恋爱！恋|541|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c8/e4/72942_VniXv.jpg
1541|Re:ゼロから始める異世界生活 2nd season|7.40|TV|13|2020|Re：从零开始的异世界生活 第二季|542|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/16/79/278826_w85gd.jpg
1542|デート・ア・ライブ|6.70|TV|12|2013|约会大作战|543|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/99/08/49131_CIPjC.jpg
1543|とある魔術の禁書目録|6.70|TV|24|2008|魔法禁书目录|544|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/76/6d/1014_nqAH8.jpg
1544|ID:INVADED イド：インヴェイデッド|7.50|TV|13|2020|异度侵入|545|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/73/90/285776_57c5p.jpg
1545|甘城ブリリアントパーク|7.00|TV|14|2014|甘城光辉游乐园|546|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/69/e5/93545_zYRKK.jpg
1546|冴えない彼女の育てかた ♭|7.30|TV|12|2017|路人女主的养成方法 ♭|547|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6b/01/100403_R8KN2.jpg
1547|未来日記|7.20|TV|26|2011|未来日记|548|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0a/3d/16235_5GJQH.jpg
1548|無職転生Ⅱ ～異世界行ったら本気だす～ 第2クール|7.60|TV|12|2024|无职转生 第二季 ～到了异世界就拿出真本事～ 第2部分|549|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ad/25/444557_e4hPO.jpg
1549|たまこまーけっと|7.30|TV|12|2013|玉子市场|550|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f8/7f/55113_TR5Is.jpg
1550|天国大魔境|7.70|TV|13|2023||551|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ba/c9/404804_1sTp8.jpg
1551|ヨスガノソラ|6.60|TV|12|2010|缘之空|552|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6e/01/7157_hF46A.jpg
1552|オーバーロード|6.90|TV|13|2015|OVERLORD|553|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cd/a9/112146_qr9m3.jpg
1553|SPY×FAMILY 第2クール|7.30|TV|13|2022|间谍过家家 第2部分|554|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3c/82/373267_ffBO8.jpg
1554|転生したらスライムだった件|6.70|TV|24|2018|关于我转生变成史莱姆这档事|555|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7b/d6/239816_BbNdb.jpg
1555|ソードアート・オンラインII|6.90|TV|24|2014|刀剑神域 第二季|556|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/eb/9f/92382_zJ0gB.jpg
1556|僕だけがいない街|7.60|TV|12|2016|只有我不存在的城市|557|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/39/2f/137722_Iid43.jpg
1557|東京喰種トーキョーグール|6.80|TV|12|2014|东京喰种|558|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/12/ab/93714_r1U22.jpg
1558|異種族レビュアーズ|7.70|TV|12|2020|异种族风俗娘评鉴指南|559|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/dc/8a/285482_c5RRj.jpg
1559|小林さんちのメイドラゴンS|7.50|TV|13|2021|小林家的龙女仆S|560|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/17/ed/274234_iZ22k.jpg
1560|Another|6.90|TV|12|2012||561|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d3/39/20851_V4eXe.jpg
1561|境界の彼方|6.80|TV|13|2013|境界的彼方|562|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0e/32/49278_mo7EP.jpg
1562|坂本ですが？|6.50|TV|13|2016|在下坂本，有何贵干？|563|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7c/01/165829_cwSZV.jpg
1563|Re:ゼロから始める異世界生活 2nd season 後半クール|7.60|TV|12|2021|Re：从零开始的异世界生活 第二季 后半部分|564|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/aa/64/316247_Yd3F5.jpg
1564|この素晴らしい世界に祝福を！3|7.70|TV|11|2024|为美好的世界献上祝福！第三季|565|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4c/8a/342667_0RfU8.jpg
1565|バカとテストと召喚獣|7.40|TV|13|2010|笨蛋，测验，召唤兽|566|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/db/a1/3326_lwy94.jpg
1566|Fate/stay night|7.10|TV|24|2006||567|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e1/5a/95225_nuqNt.jpg
1567|陰の実力者になりたくて！|7.10|TV|20|2022|想要成为影之实力者！|568|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/39/96/329114_mB55b.jpg
1568|Engage Kiss|6.90|TV|13|2022|契约之吻|569|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/25/cd/375817_O7LGk.jpg
1569|終末なにしてますか？ 忙しいですか？ 救ってもらっていいですか？|7.60|TV|12|2017|末日时在做什么？有没有空？可以来拯救吗？|570|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a0/5f/185943_VDh22.jpg
1570|ホリミヤ|6.80|TV|13|2021|堀与宫村|571|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/23/a2/315069_2zYW6.jpg
1571|俺の妹がこんなに可愛いわけがない。|6.90|TV|16|2013|我的妹妹哪有这么可爱。|572|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cf/8c/5436_MNxnb.jpg
1572|進撃の巨人 The Final Season Part.2|7.70|TV|12|2022|进击的巨人 最终季 Part.2|573|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/61/0c/331752_iRPHK.jpg
1573|はたらく細胞|6.90|TV|14|2018|工作细胞|574|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/84/fc/235612_EHO4Q.jpg
1574|魔法少女にあこがれて|7.00|TV|13|2024|梦想成为魔法少女|575|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/96/d1/424663_mM5GN.jpg
1575|青春ブタ野郎はゆめみる少女の夢を見ない|7.40|TV|1|2019|青春猪头少年不会梦到怀梦美少女|576|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/10/19/260680_Sx2HP.jpg
1576|とある科学の超電磁砲T|7.60|TV|25|2020|某科学的超电磁炮T|577|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/aa/db/262940_z2mQQ.jpg
1577|プラスティック・メモリーズ|7.00|TV|13|2015|可塑性记忆|578|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1d/08/114685_Ege3l.jpg
1578|慎重勇者 ～この勇者が俺TUEEEくせに慎重すぎる～|6.90|TV|12|2019|慎重勇者 ～这个勇者明明超强却过分慎重～|579|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/02/3c/266157_1FVwV.jpg
1579|葬送のフリーレン 第2期|7.50|TV|10|2026|葬送的芙莉莲 第二季|580|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0b/24/515759_qA1Zc.jpg
1580|劇場版 Fate/stay night [Heaven's Feel] I.presage flower|7.60|Movie|1|2017|剧场版 Fate/stay night [Heaven's Feel] I.presage flower|581|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/34/9f/109375_o2NnF.jpg
1581|ReLIFE|7.70|TV|13|2016||582|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e0/a2/126173_II0Y1.jpg
1582|【推しの子】 第2期|7.20|TV|13|2024|【我推的孩子】 第二季|583|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d1/1c/443428_FIhFu.jpg
1583|映画 この素晴らしい世界に祝福を！紅伝説|7.70|TV|1|2019|电影 为美好的世界献上祝福！红传说|584|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d0/61/220631_2nNMt.jpg
1584|はたらく魔王さま!|7.10|TV|13|2013|打工吧！魔王大人|585|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4a/9f/50814_B44q8.jpg
1585|とある魔術の禁書目録Ⅱ|6.60|TV|24|2010|魔法禁书目录 第二季|586|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8d/91/7843_KPkpp.jpg
1586|花咲くいろは|7.50|TV|26|2011|花开伊吕波|587|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/56/2d/22759_A5N6H.jpg
1587|SSSS.DYNAZENON|7.50|TV|12|2021|SSSS.电光机王|588|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a1/11/296367_yPic1.jpg
1588|ヱヴァンゲリヲン新劇場版:Q|7.40|Movie|1|2012|福音战士新剧场版：Q|589|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a6/bb/22505_O197k.jpg
1589|鬼滅の刃 遊郭編|7.30|TV|11|2021|鬼灭之刃 游郭篇|590|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx142329-kET1PIXJv2eW.jpg
1590|ガヴリールドロップアウト|7.10|TV|12|2017|珈百璃的堕落|591|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/39/3d/188091_diaJ7.jpg
1591|やはり俺の青春ラブコメはまちがっている。完|6.70|TV|12|2020|我的青春恋爱物语果然有问题 完|592|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ba/69/277954_s8qHA.jpg
1592|ノラガミ|7.10|TV|12|2014|野良神|593|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ee/de/82572_PNW44.jpg
1593|約束のネバーランド|7.60|TV|12|2019|约定的梦幻岛|594|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ff/49/243916_XXJsd.jpg
1594|私に天使が舞い降りた！|7.30|TV|13|2019|天使降临到了我身边！|595|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f3/2d/249637_2r3gw.jpg
1595|女子高生の無駄づかい|7.60|TV|12|2019|女高中生的无所事事|596|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f3/d0/265708_QDkDe.jpg
1596|わたしが恋人になれるわけないじゃん、ムリムリ！（※ムリじゃなかった!?）|7.40|TV|12|2025|我们不可能成为恋人！绝对不行。 (※似乎可行？)|597|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ae/03/524707_1quxk.jpg
1597|SSSS.GRIDMAN|7.10|TV|12|2018|SSSS.古立特|598|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d1/78/218712_c2Db6.jpg
1598|薬屋のひとりごと|7.50|TV|24|2023|药屋少女的呢喃|599|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fe/31/420628_2ZEz0.jpg
1599|斉木楠雄のΨ難 第2期|7.70|TV|24|2018|齐木楠雄的灾难 第二季|600|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/37/08/204027_irnYl.jpg
1600|からかい上手の高木さん|7.50|TV|12|2018|擅长捉弄的高木同学|601|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/09/16/219200_wFT9i.jpg
1601|ウマ娘 プリティーダービー|7.00|TV|16|2018|赛马娘 Pretty Derby|602|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/91/c0/212003_pPk1M.jpg
1602|この美術部には問題がある！|7.30|TV|12|2016|这个美术社大有问题！|603|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b6/fb/150746_AAL5A.jpg
1603|宝石の国|7.60|TV|12|2017|宝石之国|604|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2f/07/214799_tGQ11.jpg
1604|義妹生活|7.40|TV|12|2024|义妹生活|605|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/40/01/393037_I7mvN.jpg
1605|まちカドまぞく|7.50|TV|12|2019|街角魔族|606|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/af/22/272510_BZ00p.jpg
1606|ニセコイ|7.10|TV|20|2014|伪恋|607|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/22/cd/114758_27XTt.jpg
1607|アカメが斬る!|6.60|TV|24|2014|斩·赤红之瞳！|608|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5e/e3/94244_aCTut.jpg
1608|日々は過ぎれど飯うまし|7.70|TV|12|2025|时光流逝，饭菜依旧美味|609|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d3/5d/531159_BayD9.jpg
1609|名探偵コナン|7.50|TV|0|1996|名侦探柯南|610|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/01/88/899_REwVW.jpg
1610|パリピ孔明|7.00|TV|12|2022|派对浪客诸葛孔明|611|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/93/98/356756_ro03P.jpg
1611|バカとテストと召喚獣にっ!|7.50|TV|13|2011|笨蛋，测验，召唤兽2！|612|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7e/8d/11145_6s6G6.jpg
1612|暗殺教室|7.40|TV|22|2015|暗杀教室|613|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f4/91/106818_YJ4JT.jpg
1613|スキップとローファー|7.70|TV|12|2023|跃动青春|614|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/63/4e/357961_RtPiz.jpg
1614|猫物語（黒）|7.70|TV|4|2012|猫物语（黑）|615|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f1/d6/56117_o7a7a.jpg
1615|よふかしのうた|7.40|TV|13|2022|彻夜之歌|616|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/dd/cd/356774_zOW55.jpg
1616|SPY×FAMILY Season 2|7.20|TV|12|2023|间谍过家家 第二季|617|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/69/5b/411427_1Bw95.jpg
1617|進撃の巨人 The Final Season 完結編 後編|7.60|TV|1|2023|进击的巨人 最终季 完结篇 后篇|618|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d3/dc/415779_6TeGp.jpg
1618|進撃の巨人 The Final Season 完結編 前編|7.70|TV|1|2023|进击的巨人 最终季 完结篇 前篇|619|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4f/33/376739_KMN9x.jpg
1619|呪術廻戦 懐玉・玉折／渋谷事変|7.20|TV|23|2023|咒术回战 怀玉･玉折 / 涩谷事变|620|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4b/85/369304_gC7HZ.jpg
1620|君のことが大大大大大好きな100人の彼女|7.30|TV|12|2023|超超超超超喜欢你的100个女朋友|621|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/37/03/424379_UfMuk.jpg
1621|ワンダーエッグ・プライオリティ|6.70|TV|12|2021|奇蛋物语|622|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/dd/60/316607_2mvjv.jpg
1622|ヴァイオレット・エヴァーガーデン 外伝 - 永遠と自動手記人形 -|7.50|TV|1|2019|紫罗兰永恒花园 外传 - 永远与自动手记人偶 -|623|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx109190-e8mv1qdmpjLW.jpg
1623|生徒会役員共|7.60|TV|13|2010|妄想学生会|624|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/33/7c/5649_r9s6i.jpg
1624|タコピーの原罪|6.80|TV|6|2025|章鱼哔的原罪|625|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/57/d4/527620_SBgdi.jpg
1625|陰の実力者になりたくて！ 2nd season|7.30|TV|12|2023|想要成为影之实力者！ 第二季|626|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/86/5a/419846_UWUv4.jpg
1626|徒然チルドレン|7.10|TV|12|2017|徒然喜欢你|627|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/79/ae/208754_JyZ00.jpg
1627|僕は友達が少ない|6.80|TV|12|2011|我的朋友很少|628|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/80/d1/17883_58mrm.jpg
1628|アホガール|6.60|TV|12|2017|笨女孩|629|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bf/83/208450_0l5MJ.jpg
1629|俺だけレベルアップな件|6.50|TV|12|2024|我独自升级|630|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f5/2e/390353_07vz7.jpg
1630|鬼滅の刃 無限列車編|7.30|TV|7|2021|鬼灭之刃 无限列车篇|631|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/65/8e/350764_Aibau.jpg
1631|鬼滅の刃 刀鍛冶の里編|6.60|TV|11|2023|鬼灭之刃 刀匠村篇|632|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c9/bb/369768_F05zh.jpg
1632|ジョジョの奇妙な冒険 ストーンオーシャン|7.20|TV|12|2022|JOJO的奇妙冒险 石之海|633|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d6/4f/332261_szZEK.jpg
1633|この素晴らしい世界に爆焔を！|7.00|TV|12|2023|为美好的世界献上爆焰！|634|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c7/89/385209_hWE7n.jpg
1634|ラブライブ!|7.20|TV|13|2013|Love Live!|635|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/75/74/49294_ISOI2.jpg
1635|変態王子と笑わない猫。|6.90|TV|12|2013|变态王子与不笑猫。|636|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9c/1e/45842_ZF94F.jpg
1636|ご注文はうさぎですか？|7.30|TV|12|2014|请问您今天要来点兔子吗？|637|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9f/2f/88287_h4xKo.jpg
1637|Fate/strange Fake|7.30|TV|13|2026||638|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f0/51/443831_84ZQs.jpg
1638|リトルウィッチアカデミア|7.70|TV|25|2017|小魔女学园|639|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/09/185792_YmcaM.jpg
1639|GOSICK -ゴシック-|7.40|TV|24|2011|GOSICK|640|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9d/3d/9781_Kkik8.jpg
1640|ヤニねこ|7.50|TV|12|2026|尼古喵喵|641|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6a/b3/622206_dpWcC.jpg
1641|ぬきたし THE ANIMATION|6.70|TV|11|2025|拔作岛|642|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ee/a3/477825_5H55M.jpg
1642|さんかれあ|6.80|TV|13|2012|散华礼弥|643|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b3/f7/28230_hnla8.jpg
1643|俺だけレベルアップな件 Season 2 -Arise from the Shadow-|7.30|TV|13|2025|我独自升级 第二季 -起于暗影-|644|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d8/5d/487630_5YZQ6.jpg
1644|蛍火の杜へ|7.30|TV|1|2011|萤火之森|645|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10408-PlKJ6DAyvMk2.png
1645|映画 中二病でも恋がしたい！ -Take On Me-|7.50|TV|1|2018|电影 中二病也要谈恋爱！ -Take On Me-|646|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d4/3b/215425_i1V31.jpg
1646|劇場版 空の境界 第四章 伽藍の洞|7.70|Movie|1|2008|剧场版 空之境界 第四章 伽蓝之洞|647|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/95/9a/766_PoB2l.jpg
1647|血界戦線|7.40|TV|12|2015|血界战线|648|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f9/2c/105075_iNy58.jpg
1648|ヒナまつり|7.20|TV|12|2018|黑社会的超能力女儿|649|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/11/f9/225631_0p0sS.jpg
1649|ぐらんぶる Season 2|7.30|TV|12|2025|碧蓝之海 第二季|650|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d6/29/515880_96Oxr.jpg
1650|WHITE ALBUM2|7.30|TV|13|2013|白色相簿2|651|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/01/35/69496_xMBm7.jpg
1651|ダンジョンに出会いを求めるのは間違っているだろうか|6.80|TV|13|2015|在地下城寻求邂逅是否搞错了什么|652|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3e/74/116287_EqO1e.jpg
1652|灼眼のシャナ|7.20|TV|24|2005|灼眼的夏娜|653|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c4/10/490_qBPB7.jpg
1653|NEW GAME!|7.40|TV|13|2016||654|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0f/79/150775_rRSAT.jpg
1654|電波女と青春男|7.10|TV|13|2011|电波女与青春男|655|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/29/4e/10377_2xnN5.jpg
1655|君の膵臓をたべたい|6.90|TV|1|2018|我想吃掉你的胰脏|656|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/23/17/221736_hm0HO.jpg
1656|上伊那ぼたん、酔へる姿は百合の花|7.10|TV|12|2026|上伊那牡丹，酒醉身姿似百合花般|657|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/30/1b/543360_Ru78k.jpg
1657|Re:ゼロから始める異世界生活 3rd season 襲擊編|7.10|TV|8|2024|Re：从零开始的异世界生活 第三季 袭击篇|658|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/26/d6/425998_dnzr8.jpg
1658|メガロボクス|7.60|TV|13|2018|MEGALO BOX|659|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b100298-A5VQUcw7ZC64.jpg
1659|その着せ替え人形は恋をする Season 2|7.60|TV|12|2025|更衣人偶坠入爱河 第二季|660|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/38/44/398951_M97dM.jpg
1660|がっこうぐらし！|6.90|TV|12|2015|学园孤岛|661|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e9/a7/106693_68MDM.jpg
1661|劇場版 ヴァイオレット・エヴァーガーデン|7.50|Movie|1|2020|剧场版 紫罗兰永恒花园|662|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/52/7b/242216_kNqWl.jpg
1662|さよならの朝に約束の花をかざろう|7.50|TV|1|2018|朝花夕誓——于离别之朝束起约定之花|663|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0e/1e/218971_PC00Z.jpg
1663|Dr.STONE|7.20|TV|24|2019|石纪元|664|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/08/3a/266794_imVve.jpg
1664|ReLIFE 完結編|7.70|TV|4|2018|ReLIFE 完结篇|665|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/55/63/213816_y91Nb.jpg
1665|NARUTO -ナルト-|7.60|TV|220|2002|火影忍者|666|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/07/21/3425_9PQ1L.jpg
1666|Zootopia|7.70|TV|1|2016|疯狂动物城|667|h|
1667|ダンダダン 第2期|7.30|TV|12|2025|胆大党 第二季|668|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4a/2b/529431_a7joa.jpg
1668|ゆるゆり|7.70|TV|12|2011|摇曳百合|669|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/43/d9/14588_bDB2r.jpg
1669|ワンパンマン 第2期|6.50|TV|12|2019|一拳超人 第二季|670|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/63/0f/193619_MLNLZ.jpg
1670|食戟のソーマ|7.20|TV|24|2015|食戟之灵|671|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/96/99/116461_zl6M2.jpg
1671|となりの怪物くん|7.20|TV|13|2012|邻座的怪同学|672|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a0/ab/40533_SkUil.jpg
1672|BEASTARS|7.30|TV|12|2019|动物狂想曲|673|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx107660-hgknnyaLchJW.png
1673|凪のあすから|7.50|TV|26|2013|来自风平浪静的明天|674|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/16/29/47889_gZy58.jpg
1674|正反対な君と僕|7.70|TV|12|2026|相反的你和我|675|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/71/50/525565_OxOv7.jpg
1675|ウマ娘 シンデレラグレイ|7.50|TV|13|2025|赛马娘 芦毛灰姑娘|676|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9e/fa/509297_VQ3P9.jpg
1676|そらのおとしもの|7.30|TV|14|2009|天降之物|677|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/75/e3/2617_TM8mX.jpg
1677|衛宮さんちの今日のごはん|7.40|TV|13|2017|卫宫家今天的饭|678|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bb/27/234349_7G58b.jpg
1678|神無き世界のカミサマ活動|6.80|TV|12|2023|无神世界的神明活动|679|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e5/59/377607_8w26i.jpg
1679|這いよれ! ニャル子さん|7.00|TV|12|2012|潜行吧！奈亚子|680|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f8/c0/24508_GalOa.jpg
1680|ゼロの使い魔|7.00|TV|13|2006|零之使魔|681|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/32/14/1880_fsmcg.jpg
1681|賭ケグルイ|7.00|TV|12|2017|狂赌之渊|682|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/41/1f/209408_IMIAi.jpg
1682|灰と幻想のグリムガル|7.50|TV|12|2016|灰与幻想的格林姆迦尔|683|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0c/20/148726_nj2ww.jpg
1683|生徒会の一存|7.40|TV|12|2009|学生会的一己之见|684|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/dd/a0/2567_090zo.jpg
1684|ゴブリンスレイヤー|6.70|TV|12|2018|哥布林杀手|685|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c7/2a/238006_OJZy1.jpg
1685|CLANNAD 〜AFTER STORY〜もうひとつの世界 杏編|7.60|TV|1|2009|CLANNAD ～AFTER STORY～另一个世界 杏篇|686|h|
1686|ニセコイ:|7.00|TV|12|2015|伪恋:|687|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/22/cd/114758_27XTt.jpg
1687|監獄学園|7.30|TV|12|2015|监狱学园|688|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1c/0b/110048_JHz0j.jpg
1688|HELLO WORLD|6.80|TV|1|2019|你好 世界|689|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/14/a6/269090_600EK.jpg
1689|神のみぞ知るセカイ|7.20|TV|12|2010|只有神知道的世界|690|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e1/05/5976_irRRH.jpg
1690|CITY THE ANIMATION|7.50|TV|13|2025|小城日常|691|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b2/c2/514358_oRoZH.jpg
1691|生徒会役員共*|7.60|TV|13|2014|妄想学生会＊|692|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/33/7c/5649_r9s6i.jpg
1692|カーニバル・ファンタズム|7.60|TV|12|2011|幻想嘉年华|693|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/38/0c/18882_5i2nO.jpg
1693|ご注文はうさぎですか？？|7.50|TV|12|2015|请问您今天要来点兔子吗？？|694|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9f/2f/88287_h4xKo.jpg
1694|プロメア|7.30|TV|1|2019|普罗米亚|695|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx99425-CQ500X23zp4i.png
1695|ブレンド・S|6.80|TV|12|2017|调教咖啡厅|696|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f4/fe/204145_mbsLs.jpg
1696|劇場版 空の境界 第六章 忘却録音|7.30|Movie|1|2008|剧场版 空之境界 第六章 忘却录音|697|h|
1697|荒川アンダー ザ ブリッジ|7.50|TV|13|2010|荒川爆笑团|698|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/70/c4/2464_ZwB1N.jpg
1698|ガールズ＆パンツァー|7.70|TV|12|2012|少女与战车|699|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a3/af/40310_suEF6.jpg
1699|クズの本懐|6.60|TV|12|2017|人渣的本愿|700|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2c/9c/174143_77j72.jpg
1700|ココロコネクト|7.40|TV|17|2012|恋爱随意链接|701|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/07/2e/37154_69Axl.jpg
1701|NARUTO -ナルト- 疾風伝|7.60|TV|500|2007|火影忍者疾风传|702|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/60/24/2782_z3jWE.jpg
1702|mono|7.10|TV|12|2025|mono女孩|703|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a6/39/485936_y0bX8.jpg
1703|憑物語|7.50|TV|4|2014|凭物语|704|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6c/68/115932_iPZ50.jpg
1704|Summer Pockets|7.20|TV|26|2025|夏日口袋|705|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/23/ce/363957_pgptl.jpg
1705|斉木楠雄のΨ難 完結編|7.60|TV|2|2018|齐木楠雄的灾难 完结篇|706|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/10/70/251831_9b63Y.jpg
1706|劇場版 呪術廻戦 0|7.00|Movie|1|2021|剧场版 咒术回战 0|707|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/14/be/331559_Cib1m.jpg
1707|Re:ゼロから始める異世界生活 3rd season 反擊編|7.00|TV|8|2025|Re：从零开始的异世界生活 第三季 反击篇|708|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2e/d7/510728_P22GO.jpg
1708|終末トレインどこへいく？|6.60|TV|12|2024|末日列车去哪里？|709|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/96/6c/404809_H2HnH.jpg
1709|乙女ゲームの破滅フラグしかない悪役令嬢に転生してしまった…|6.60|TV|12|2020|转生成为了只有乙女游戏破灭Flag的邪恶大小姐|710|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/12/db/264089_1EkJP.jpg
1710|Re:ゼロから始める異世界生活 新編集版|7.70|TV|25|2020|Re：从零开始的异世界生活 新编集版|711|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/72/ef/296195_n0KqL.jpg
1711|鬼滅の刃 柱稽古編|6.70|TV|8|2024|鬼灭之刃 柱训练篇|712|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0a/ee/441939_LvDdz.jpg
1712|【推しの子】 第3期|7.20|TV|11|2026|【我推的孩子】 第三季|713|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/92/95/517057_257ad.jpg
1713|幼女戦記|7.20|TV|12|2017|幼女战记|714|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/dd/e3/167655_O0npY.jpg
1714|ウマ娘 プリティーダービー ROAD TO THE TOP|7.50|TV|4|2023|赛马娘 Pretty Derby 巅峰之路|715|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx148370-db0LjJfaOCg9.jpg
1715|NEW GAME!!|7.40|TV|12|2017||716|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0f/79/150775_rRSAT.jpg
1716|花物語|7.30|TV|5|2014|花物语|717|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/24/f3/82322_pUPLZ.jpg
1717|ブラック・ブレット|6.50|TV|13|2014|漆黑的子弹|718|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b3/32/84873_8NvN2.jpg
1718|落第騎士の英雄譚|6.50|TV|12|2015|落第骑士英雄谭|719|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/56/1a/127724_DSo0K.jpg
1719|これはゾンビですか?|6.80|TV|12|2011|这个是僵尸吗？|720|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d2/36/9774_pWnwE.jpg
1720|学園黙示録 HIGHSCHOOL OF THE DEAD|6.70|TV|12|2010|学园默示录 HIGHSCHOOL OF THE DEAD|721|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/06/56/5647_E0U53.jpg
1721|ラブライブ! 第2期|7.30|TV|13|2014|Love Live! 第二季|722|h|
1722|薬屋のひとりごと 第2期|7.50|TV|24|2025|药屋少女的呢喃 第二季|723|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9e/b3/486347_jKVqi.jpg
1723|私がモテないのはどう考えてもお前らが悪い!|6.90|TV|12|2013|我不受欢迎，怎么想都是你们的错！|724|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/05/6c/69214_qB7Wi.jpg
1724|アイドルマスター シンデレラガールズ U149|7.70|TV|12|2023|偶像大师 灰姑娘女孩 U149|725|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/58/c1/376703_g5559.jpg
1725|明日ちゃんのセーラー服|7.50|TV|12|2022|明日酱的水手服|726|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/07/95/331480_c2aq9.jpg
1726|オーバーロードIV|6.60|TV|13|2022|OVERLORD 第四季|727|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/69/c7/335389_Z8WRS.jpg
1727|Just Because!|7.40|TV|12|2017||728|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cf/9d/212278_zwYLL.jpg
1728|Kanon|7.70|TV|24|2006||729|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d9/47/274_jNWMv.jpg
1729|劇場版 鬼滅の刃 無限城編 第一章 猗窩座再来|7.40|Movie|1|2025|剧场版 鬼灭之刃 无限城篇 第一章 猗窝座再袭|730|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f6/0b/501958_VZs4W.jpg
1730|恋愛フロップス|6.70|TV|12|2022|恋爱FLOPS|731|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ac/ba/375735_AR8Al.jpg
1731|安達としまむら|7.30|TV|12|2020|安达与岛村|732|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0f/a4/282372_pqp0S.jpg
1732|サイレント・ウィッチ 沈黙の魔女の隠しごと|6.60|TV|13|2025|Silent Witch 沉默魔女的秘密|733|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a0/60/506677_B74d5.jpg
1733|Fate/strange Fake -Whispers of Dawn-|7.30|TV|1|2023|命运-奇异赝品 黎明低语|734|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/90/01/402128_ppPaA.jpg
1734|【推しの子】Mother and Children|7.70|TV|1|2023|【我推的孩子】Mother and Children|735|h|
1735|ゲーマーズ!|7.00|TV|12|2017|GAMERS电玩咖|736|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c9/f3/195816_oXlKL.jpg
1736|true tears|7.40|TV|13|2008|真实之泪|737|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ed/de/309_958Es.jpg
1737|君のことが大大大大大好きな100人の彼女 第2期|7.40|TV|12|2025|超超超超超喜欢你的100个女朋友 第二季|738|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1d/bd/471793_nQ5TT.jpg
1738|To LOVEる -とらぶる-|7.00|TV|26|2008|出包王女|739|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fe/8c/849_9xbj1.jpg
1739|真夜中ぱんチ|7.30|TV|12|2024|深夜重拳|740|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0c/cf/477207_0lA1U.jpg
1740|Re:ゼロから始める異世界生活 4th season 喪失編|7.70|TV|11|2026|Re：从零开始的异世界生活 第四季 丧失篇|741|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8e/70/547888_46dnk.jpg
1741|妹さえいればいい。|6.70|TV|12|2017|如果有妹妹就好了。|742|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d0/59/213076_J5y9R.jpg
1742|迷宮ブラックカンパニー|6.70|TV|12|2021|异世界迷宫黑心企业|743|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cd/25/309668_i1qWh.jpg
1743|僕は友達が少ないNEXT|6.70|TV|12|2013|我的朋友很少NEXT|744|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1e/5f/46011_XH74c.jpg
1744|かくしごと|7.60|TV|12|2020|隐瞒之事|745|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8b/91/294713_MwaxY.jpg
1745|WORKING!!|7.50|TV|13|2010|迷糊餐厅|746|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/87/db/4255_jm37v.jpg
1746|New PANTY & STOCKING with GARTERBELT|7.50|TV|13|2025|新 吊带袜天使|747|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/52/88/390555_11QS3.jpg
1747|フードコートで、また明日。|7.50|TV|6|2025|明天，美食广场见。|748|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0d/5b/528438_cyCPQ.jpg
1748|五等分の花嫁∬|6.60|TV|12|2021|五等分的新娘∬|749|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6c/00/282000_6HHwK.jpg
1749|咲-Saki-|7.50|TV|25|2009|天才麻将少女|750|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/af/e4/1444_m7Ti7.jpg
1750|みなみけ|7.60|TV|13|2007|南家三姐妹|751|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0f/49/283_qtWfz.jpg
1751|ログ・ホライズン|7.40|TV|25|2013|记录的地平线|752|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/82/3d/64140_t3Qq3.jpg
1752|ジョジョの奇妙な冒険 ストーンオーシャン 第2クール|7.00|TV|12|2022|JOJO的奇妙冒险 石之海 第2部分|753|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/84/a6/375913_ApBCz.jpg
1753|One Room|6.70|TV|13|2017||754|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/40/69/198395_zRIuN.jpg
1754|刺客伍六七|7.30|TV|14|2018||755|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx107912-pLrOL1AzEIEt.jpg
1755|血界戦線 & BEYOND|7.50|TV|12|2017|血界战线 & BEYOND|756|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx97886-iArtYIxZzGcR.jpg
1756|無能なナナ|7.00|TV|13|2020|无能的奈奈|757|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/02/7e/302418_0sZ4N.jpg
1757|特別編 響け！ユーフォニアム～アンサンブルコンテスト～|7.50|Special|1|2023|特别篇 吹响吧！上低音号～合奏比赛～|758|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d0/d0/386195_E67b7.jpg
1758|そらのおとしものf|7.30|TV|12|2010|天降之物f|759|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c2/0b/7150_5EEG1.jpg
1759|古見さんは、コミュ症です。|7.00|TV|12|2021|古见同学有交流障碍症|760|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e4/44/335225_UmKwl.jpg
1760|邪神ちゃんドロップキック|7.00|TV|12|2018|邪神与厨二病少女|761|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/49/c0/231722_1DDIx.jpg
1761|わたしが恋人になれるわけないじゃん、ムリムリ!（※ムリじゃなかった!?）〜ネクストシャイン！〜|7.30|TV|5|2026|我们不可能成为恋人！绝对不行。 (※似乎可行？) 〜再次闪耀！〜|762|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a1/ea/587454_1KdKJ.jpg
1762|魔王城でおやすみ|7.00|TV|12|2020|在魔王城说晚安|763|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b1/c3/290426_165P5.jpg
1763|アオのハコ|6.80|TV|25|2024|青之箱|764|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ab/e5/460306_s7Y8n.jpg
1764|俺の脳内選択肢が、学園ラブコメを全力で邪魔している|6.60|TV|10|2013|我的脑内选项正在全力妨碍学园恋爱喜剧|765|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7a/47/77570_hjy2A.jpg
1765|劇場版 空の境界 終章 空の境界|7.40|Movie|1|2010|剧场版 空之境界 终章 空之境界|766|h|
1766|不徳のギルド|7.10|TV|12|2022|不道德公会|767|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c3/52/373712_WAhb0.jpg
1767|ウィッチウォッチ|6.90|TV|25|2025|魔女与使魔|768|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5e/4f/506672_K9EQT.jpg
1768|亜人|7.30|TV|13|2016|亚人|769|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21341-Pyc7SkMEuGsl.jpg
1769|変人のサラダボウル|7.10|TV|12|2024|怪人的沙拉碗|770|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b8/0b/444403_u441B.jpg
1770|Fate/Grand Order -絶対魔獣戦線バビロニア-|6.80|TV|21|2019|Fate/Grand Order -绝对魔兽战线巴比伦尼亚-|771|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b3/ad/255526_b1o55.jpg
1771|薫る花は凛と咲く|6.90|TV|13|2025|薰香花朵凛然绽放|772|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b8/0d/513345_jv4wM.jpg
1772|ジョジョの奇妙な冒険 ストーンオーシャン 第3クール|7.10|TV|14|2023|JOJO的奇妙冒险 石之海 第3部分|773|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f7/40/395782_2KxQx.jpg
1773|プリンセスコネクト！Re:Dive|6.50|TV|13|2020|公主连结 Re:Dive|774|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b0/09/274646_yTEYw.jpg
1774|機動戦士ガンダム00|7.60|TV|25|2007|机动战士高达00|775|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx2581-MLEf00dNAfqY.jpg
1775|TARI TARI|7.30|TV|13|2012||776|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/de/a5/37137_2F57F.jpg
1776|神のみぞ知るセカイII|7.30|TV|12|2011|只有神知道的世界 第二季|777|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ff/68/10739_Ktz9a.jpg
1777|あそびあそばせ|7.60|TV|12|2018|来玩游戏吧|778|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fb/c2/236020_6wt6b.jpg
1778|やはり俺の青春ラブコメはまちがっている。続 OVA|7.30|OVA|1|2016|我的青春恋爱物语果然有问题 续 OVA|779|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20698-YZIYor2zW3Ta.png
1779|スーパーの裏でヤニ吸うふたり|6.80|TV|12|2026|在超市后门吸烟的二人|780|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6f/42/571784_leRlL.jpg
1780|劇場版 SPY×FAMILY CODE: White|6.70|Movie|1|2023|剧场版 间谍过家家 代号：白|781|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ec/82/411428_xwKKP.jpg
1781|この素晴らしい世界に祝福を！ OAD|7.30|OVA|2|2016|为美好的世界献上祝福！ OAD|782|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/93/62/162771_hND9M.jpg
1782|一週間フレンズ。|7.10|TV|12|2014|一周的朋友。|783|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/98/a3/88493_tKAht.jpg
1783|劇場版 SHIROBAKO|7.50|Movie|1|2020|剧场版 白箱|784|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/12/f3/244761_tGK1D.jpg
1784|Fate/kaleid liner プリズマ☆イリヤ|6.90|TV|10|2013|Fate/kaleid liner 魔法少女☆伊莉雅|785|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1f/c3/43951_TJfCH.jpg
1785|神様のメモ帳|6.70|TV|12|2011|神的记事本|786|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/60/eb/15237_y1hzw.jpg
1786|エルフェンリート|7.30|TV|14|2004|妖精的旋律|787|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx226-MibyRKhIrnTe.png
1787|斉木楠雄のΨ難 Ψ始動編|7.50|TV|6|2019|齐木楠雄的灾难 再始动篇|788|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c8/e0/278899_zYS01.jpg
1788|全修。|6.70|TV|12|2025||789|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/40/cc/486039_0S1ar.jpg
1789|平穏世代の韋駄天達|7.50|TV|11|2021|平稳世代的韦驮天们|790|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/15/af/312723_5SGC6.jpg
1790|ダンジョンに出会いを求めるのは間違っているだろうかⅡ|6.60|TV|12|2019|在地下城寻求邂逅是否搞错了什么 第二季|791|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8e/d1/238004_F9Hgn.jpg
1791|ハイスクールD×D|6.90|TV|12|2012|恶魔高校 D×D|792|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/03/9b/15910_5XjQ5.jpg
1792|よふかしのうた Season 2|7.70|TV|12|2025|彻夜之歌 第二季|793|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/15/5f/484623_6EWej.jpg
1793|まおゆう魔王勇者|6.90|TV|12|2013|魔王勇者|794|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ad/6b/43197_0bLWN.jpg
1794|ブギーポップは笑わない|7.30|TV|18|2019|不吉波普不笑|795|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/41/2a/240039_DSzs2.jpg
1795|SPY×FAMILY Season 3|7.30|TV|13|2025|间谍过家家 第三季|796|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3d/79/498378_3ycrL.jpg
1796|ゼロの使い魔 双月の騎士|6.90|TV|12|2007|零之使魔 双月骑士|797|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/aa/ce/1103_Gc1uq.jpg
1797|楽園追放 -Expelled From Paradise-|7.50|TV|1|2014|乐园追放 -Expelled From Paradise-|798|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7b/92/37395_lY65E.jpg
1798|リトルバスターズ！|7.20|TV|26|2012|Little Busters!|799|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/46/ea/38040_KFMP9.jpg
1799|To LOVEる-とらぶる-ダークネス|7.50|TV|12|2012|出包王女Darkness|800|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/46/3e/37694_M7zzE.jpg
1800|らんま1/2|7.50|TV|12|2024|乱马1/2|801|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/13/a3/489820_Hre3R.jpg
1801|暦物語|7.20|TV|12|2016|历物语|802|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/23/f8/146104_lFg3g.jpg
1802|忍者と殺し屋のふたりぐらし|7.20|TV|12|2025|忍者与杀手二人组的日常生活|803|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/15/a3/491569_R42i0.jpg
1803|ラブライブ！虹ヶ咲学園スクールアイドル同好会|7.50|TV|13|2020|Love Live! 虹咲学园校园偶像同好会|804|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113970-peyHsjypxse0.jpg
1804|君に届け|7.60|TV|25|2009|好想告诉你|805|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ec/0b/2790_gng9Z.jpg
1805|グノーシア|7.50|TV|21|2025|古诺希亚|806|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/17/82/526448_ssr71.jpg
1806|ヤマノススメ|7.10|TV|13|2013|向山进发|807|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f3/b2/41658_Gsis2.jpg
1807|這いよれ! ニャル子さんW|7.00|TV|12|2013|潜行吧！奈亚子W|808|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5a/69/58015_P8711.jpg
1808|フルメタル・パニック!|7.60|TV|24|2002|全金属狂潮|809|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2f/2b/334_MWQMC.jpg
1809|DARKER THAN BLACK -流星の双子-|7.40|TV|12|2009|DARKER THAN BLACK -流星的双子-|810|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx6573-8D21dF6qwXQ2.png
1810|WORKING'!!|7.60|TV|13|2011|迷糊餐厅 第二季|811|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/87/db/4255_jm37v.jpg
1811|桜蘭高校ホスト部|7.70|TV|26|2006|樱兰高校男公关部|812|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6d/3a/1487_LWPqQ.jpg
1812|荒川アンダー ザ ブリッジ×ブリッジ|7.50|TV|13|2010|荒川爆笑团2|813|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9074-5T2wyJAGyQXw.png
1813|グリザイアの果実|7.10|TV|13|2014|灰色的果实|814|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fc/b4/67376_WkW5k.jpg
1814|ヲタクに恋は難しい|6.60|TV|11|2018|宅男腐女恋爱真难|815|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/65/a5/220312_ErRl1.jpg
1815|planetarian～ちいさなほしのゆめ～|7.30|TV|5|2016|星之梦|816|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx21732-uOgNB5Y4FH5h.jpg
1816|異能バトルは日常系のなかで|6.60|TV|12|2014|日常系的异能战斗|817|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e2/1e/99538_khe3t.jpg
1817|雾山五行|7.60|TV|3|2020||818|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx127099-15z6aQLNkzV2.png
1818|かぐや様は告らせたい？～天才たちの恋愛頭脳戦～ OVA|7.30|OVA|1|2021|辉夜大小姐想让我告白？～天才们的恋爱头脑战～ OVA|819|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/18/a5/317614_eBkp0.jpg
1819|邪神ちゃんドロップキック’|7.30|TV|12|2020|邪神与厨二病少女’|820|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/49/c0/231722_1DDIx.jpg
1820|デュラララ!!×2 承|7.40|TV|12|2015|无头骑士异闻录×2 承|821|h|
1821|罗小黑战记|7.60|TV|1|2019||822|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9d/51/13603_hwDMr.jpg
1822|ハヤテのごとく!|7.40|TV|52|2007|旋风管家|823|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a8/ec/808_wmqKJ.jpg
1823|名探偵コナン 天国へのカウントダウン|7.50|TV|1|2001|名侦探柯南 通往天国的倒数计时|824|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1364-tlZLDeDo8W0z.jpg
1824|BLEACH|7.30|TV|366|2004|死神|825|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9e/98/1600_dLcNL.jpg
1825|機動戦士ガンダム00 セカンドシーズン|7.50|TV|25|2008|机动战士高达00 第二季|826|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx3927-PtFPKRrcDFeM.png
1826|プリンセス・プリンシパル|7.40|TV|12|2017|Princess Principal|827|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx98505-uxUXC7fQ9lMk.jpg
1827|ガーリッシュ ナンバー|6.60|TV|12|2016|少女编号|828|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9a/31/167434_B0BSn.jpg
1828|イエスタデイをうたって|7.20|TV|12|2020|昨日之歌|829|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/13/da/280516_TvEE7.jpg
1829|kiss×sis|6.70|TV|12|2010|亲吻姐姐|830|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/41/b0/4284_wf3UE.jpg
1830|ちょびっツ|7.50|TV|27|2002|人形电脑天使心|831|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c2/0a/12_q23bZ.jpg
1831|デート・ア・ライブⅣ|6.50|TV|12|2022|约会大作战 第四季|832|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6c/2a/302128_82c5B.jpg
1832|ネガポジアングラー|7.30|TV|12|2024|悲喜渔生|833|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/06/f9/505895_OvNf1.jpg
1833|青春ブタ野郎はおでかけシスターの夢を見ない|6.60|TV|1|2023|青春猪头少年不会梦到娇怜外出妹|834|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c4/bf/402656_SXThf.jpg
1834|妖狐×僕SS|6.70|TV|13|2012|妖狐×仆SS|835|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d9/7d/20582_6vGg9.jpg
1835|マンガ家さんとアシスタントさんと|6.80|TV|12|2014|漫画家和助手|836|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4b/e0/89751_4IvUa.jpg
1836|ゆるキャン△ SEASON３|6.90|TV|12|2024|摇曳露营△ 第三季|837|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/19/1a/405785_u9it9.jpg
1837|だがしかし|6.60|TV|12|2016|粗点心战争|838|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a9/23/146994_7SYIy.jpg
1838|侵略!イカ娘|7.30|TV|12|2010|侵略!乌贼娘|839|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx8557-S9DplekRj7mo.png
1839|のうりん|6.60|TV|12|2014|农林|840|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ed/7e/68756_cCQbM.jpg
1840|ストライク・ザ・ブラッド|6.60|TV|24|2013|噬血狂袭|841|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c0/f7/67826_oa7Xa.jpg
1841|Occultic;Nine -オカルティック・ナイン-|7.00|TV|12|2016|超自然9人组|842|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/23/21/174544_wMupg.jpg
1842|瀬戸の花嫁|7.40|TV|26|2007|濑户的花嫁|843|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/84/6c/805_p6Jf6.jpg
1843|勇者刑に処す 懲罰勇者9004隊刑務記録|6.70|TV|12|2026|判处勇者刑 惩罚勇者9004队刑务纪录|844|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7f/9b/445905_M0j2M.jpg
1844|ペンギン・ハイウェイ|7.40|TV|1|2018|企鹅公路|845|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b101249-GN52PNw4RiM6.jpg
1845|進撃の巨人 悔いなき選択 OAD|7.60|OVA|2|2014|进击的巨人 无悔的选择 OAD|846|h|
1846|Re:ゼロから始める異世界生活 4th season 奪還編|7.20|TV|8|2026|Re：从零开始的异世界生活 第四季 夺还篇|847|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/43/ca/633836_ql0f3.jpg
1847|白聖女と黒牧師|6.70|TV|12|2023|白圣女与黑牧师|848|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0f/0b/387822_nHUhn.jpg
1848|宇宙パトロールルル子|7.40|TV|13|2016|宇宙巡警露露子|849|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21637-6SulVMOqv77m.jpg
1849|ご注文はうさぎですか？ BLOOM|7.60|TV|12|2020|请问您今天要来点兔子吗？BLOOM|850|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0a/16/260770_x4N8v.jpg
1850|結城友奈は勇者である|7.10|TV|12|2014|结城友奈是勇者|851|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2f/0c/109328_MXDN2.jpg
1851|犬夜叉|7.70|TV|167|2000||852|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ae/ef/2784_DiZ0d.jpg
1852|アマガミSS|7.30|TV|26|2010|圣诞之吻SS|853|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ae/5e/5656_WUY5N.jpg
1853|コードギアス 復活のルルーシュ|7.40|TV|1|2019|Code Geass 复活的鲁路修|854|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx97880-sZWHViJfrvXm.jpg
1854|東のエデン|7.50|TV|11|2009|东之伊甸|855|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx5630-l1YM9YDO8tpt.png
1855|恋は雨上がりのように|7.50|TV|12|2018|恋如雨止|856|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/15/36/210458_Cn1uz.jpg
1856|劇場版 空の境界 未来福音 extra chorus|7.60|Movie|1|2013|剧场版 空之境界 未来福音 extra chorus|857|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20697-ALO3Ek7gHvX9.jpg
1857|バック・アロウ|7.60|TV|24|2021|巴克·亚罗|858|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx114307-7ON0DNyETBRk.jpg
1858|リトルウィッチアカデミア|7.60|TV|1|2013|小魔女学园|859|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/09/185792_YmcaM.jpg
1859|となりの吸血鬼さん|7.00|TV|12|2018|邻家的吸血鬼小妹|860|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b7/12/241158_H3b25.jpg
1860|かつて魔法少女と悪は敵対していた。|7.10|TV|12|2024|魔法少女与邪恶曾经敌对。|861|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c9/4f/465884_fqZbB.jpg
1861|地獄少女|7.20|TV|26|2005|地狱少女|862|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f4/57/1260_8HbNR.jpg
1862|見える子ちゃん|6.80|TV|12|2021|看得见的女孩|863|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bc/6b/330973_HpbMw.jpg
1863|ふつつかな悪女ではございますが ～雛宮蝶鼠とりかえ伝～|7.00|TV|11|2026|恶女不才，请多关照 ～雏宫蝶鼠换身传～|864|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/14/a1/545008_pNnzQ.jpg
1864|先輩がうざい後輩の話|6.80|TV|12|2021|关于前辈很烦人的事|865|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/68/a5/309670_SCMw3.jpg
1865|神のみぞ知るセカイ 女神篇|7.30|TV|12|2013|只有神知道的世界 女神篇|866|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16706-qMfhkWuHkWhX.jpg
1866|風立ちぬ|7.60|TV|1|2013|起风了|867|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16662-HUI8irtoTdOJ.jpg
1867|恋する小惑星|6.90|TV|12|2020|恋爱小行星|868|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/eb/9f/276150_tJJGx.jpg
1868|悪役令嬢転生おじさん|6.70|TV|12|2025|中年上班族转生恶役|869|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/4f/473497_xuDG1.jpg
1869|ふらいんぐうぃっち|7.50|TV|12|2016|飞翔的魔女|870|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a5/25/141799_81ZfO.jpg
1870|このはな綺譚|7.50|TV|12|2017|此花绮谭|871|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ab/fd/211934_HHeOH.jpg
1871|君は放課後インソムニア|7.20|TV|13|2023|放学后失眠的你|872|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0e/c3/365437_CCAFu.jpg
1872|Fate/kaleid liner プリズマ☆イリヤ ツヴァイ!|7.10|TV|10|2014|Fate/kaleid liner 魔法少女☆伊莉雅 2wei!|873|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f8/d7/83402_BBeb9.jpg
1873|青春ブタ野郎はサンタクロースの夢を見ない|6.90|TV|13|2025|青春猪头少年不会梦到圣诞服女郎|874|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d3/a3/467930_jH4s4.jpg
1874|これはゾンビですか? オブ・ザ・デッド|6.90|TV|10|2012|这个是僵尸吗？OF THE DEAD|875|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7f/2e/18797_XZ7R7.jpg
1875|異世界美少女受肉おじさんと|6.50|TV|12|2022|与成为异世界美少女的大叔一起|876|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/35/19/336458_k6K0q.jpg
1876|青春ブタ野郎はランドセルガールの夢を見ない|6.90|TV|1|2023|青春猪头少年不会梦到红书包女孩|877|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/37/af/426239_1D3s9.jpg
1877|あっちこっち|7.00|TV|13|2012|一起一起这里那里|878|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/29/6d/28431_8a1pw.jpg
1878|桜Trick|7.10|TV|12|2014|樱Trick|879|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1c/2f/80838_pAzJ7.jpg
1879|涼宮ハルヒちゃんの憂鬱|7.40|TV|25|2009|小凉宫春日的忧郁|880|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx5118-aYzs5cWmGCVJ.png
1880|キルミーベイベー|7.10|TV|13|2012|爱杀宝贝|881|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/66/c2/20799_f93pe.jpg
1881|Frozen|7.30|TV|1|2013|冰雪奇缘|882|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx190668-8r3mK40eIm3E.png
1882|グリザイアの楽園|7.30|TV|10|2015|灰色的乐园|883|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21006-nJI2WD4PoUUL.jpg
1883|ハッピーシュガーライフ|6.60|TV|12|2018|Happy Sugar Life|884|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e2/68/240828_H4uLo.jpg
1884|喰霊-零-|7.60|TV|12|2008|食灵-零-|885|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx4725-LWoB14AbUyaA.jpg
1885|荒ぶる季節の乙女どもよ。|7.00|TV|12|2019|骚动时节的少女们啊|886|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/22/ad/268070_UEueQ.jpg
1886|氷菓 持つべきものは|7.30|TV|1|2013|冰菓 应该持有之物|887|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx13469-bbRQoSUgmf4T.png
1887|リコリス・リコイル Friends are thieves of time.|7.10|TV|6|2025|莉可丽丝：友谊是时间的窃贼|888|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/01/d5/504950_WmdZx.jpg
1888|UP|7.70|TV|1|2009|飞屋环游记|889|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/5160.jpg
1889|小市民シリーズ 第2期|7.30|TV|12|2025|小市民系列 第二季|890|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx181182-lnlfAByYD7X6.png
1890|Do It Yourself!! -どぅー・いっと・ゆあせるふ-|7.20|TV|12|2022|少女手工|891|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx131516-kLB37ISBeOX0.jpg
1891|GJ部|7.00|TV|12|2013||892|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8e/a4/48031_31K3k.jpg
1892|平家物語|7.60|TV|11|2022|平家物语|893|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3f/f3/348335_OPwHW.jpg
1893|虚構推理 Season2|6.60|TV|12|2023|虚构推理 第二季|894|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/44/09/320839_3sL1e.jpg
1894|魔王2099|6.50|TV|12|2024||895|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/31/d7/425991_JFQel.jpg
1895|女神『異世界転生何になりたいですか』俺「勇者の肋骨で」|7.10|TV|12|2026|女神“异世界转生想成为什么”我“勇者的肋骨”|896|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c4/47/623854_02HSu.jpg
1896|ローゼンメイデン|7.30|TV|12|2004|蔷薇少女|897|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx64-JsxXAcf3ZKo1.png
1897|FAIRY TAIL|7.40|TV|175|2009|妖精的尾巴|898|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/33/9a/2609_3ak4F.jpg
1898|ゆるゆり さん☆ハイ！|7.70|TV|12|2015|摇曳百合 3☆High!|899|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/3e/f2/127573_HfPRJ.jpg
1899|2.5次元の誘惑|6.70|TV|24|2024|2.5次元的诱惑|900|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/53/13/410346_MmQCm.jpg
1900|ドロヘドロ|7.60|TV|12|2020|异兽魔都|901|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8c/2b/266301_1A1qq.jpg
1901|ホリミヤ -piece-|6.80|TV|13|2023|堀与宫村 -piece-|902|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/75/b2/425992_kV5CF.jpg
1902|機動戦士ガンダムSEED|7.40|TV|50|2002|机动战士高达SEED|903|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx93-pp8SI0zpA8EJ.jpg
1903|この素晴らしい世界に祝福を！３ーBONUS STAGEー|7.50|TV|2|2025|为美好的世界献上祝福！第三季 ーBONUS STAGEー|904|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/17/96/513089_EUq63.jpg
1904|グロウアップショウ ～ひまわりのサーカス団～|7.20|TV|13|2026|Grow Up Show ～向日葵马戏团～|905|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0c/cf/570583_d3QZD.jpg
1905|よんでますよ、アザゼルさん。|7.50|TV|13|2011|恶魔阿萨谢尔在召唤你|906|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx7762-1UhSLygPfTdA.jpg
1906|とらドラ! OVA「弁当の極意」|7.30|OVA|1|2011|龙与虎OVA 便当的精髓|907|h|
1907|映画 ゆるキャン△|7.20|TV|1|2022|电影 摇曳露营△|908|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/40/19/262898_NSwWq.jpg
1908|ぐらんぶる Season 3|7.00|TV|12|2026|碧蓝之海 第三季|909|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f1/bf/569116_n6dPq.jpg
1909|バカとテストと召喚獣 〜祭〜|7.30|TV|2|2011|笨蛋，测验，召唤兽 ～祭～|910|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b9471-9OD9AGXNbdmq.jpg
1910|デュラララ!!×2 転|7.20|TV|12|2015|无头骑士异闻录×2 转|911|h|
1911|劇場版 からかい上手の高木さん|7.70|Movie|1|2022|擅长捉弄的高木同学 剧场版|912|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fd/00/347888_fBpdB.jpg
1912|WHITE ALBUM|7.40|TV|13|2009|白色相簿|913|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7b/13/993_6PQ58.jpg
1913|DARKER THAN BLACK -黒の契約者- 外伝|7.60|TV|4|2010|DARKER THAN BLACK -黑之契约者- 外传|914|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx7338-c6Uq5DmlEPVs.png
1914|咲-Saki- 全国編|7.40|TV|13|2014|天才麻将少女 全国篇|915|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16123-75d67lQpU80z.png
1915|ゴールデンカムイ|7.50|TV|12|2018|黄金神威|916|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0d/59/221127_v6nv6.jpg
1916|生徒会役員共 OAD|7.60|OVA|5|2011|妄想学生会 OAD|917|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f4/20/17160_o3KW4.jpg
1917|境界線上のホライゾン|7.20|TV|13|2011|境界线上的地平线|918|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c7/49/12703_aJh82.jpg
1918|BanG Dream! 2nd Season|7.30|TV|13|2019|BanG Dream! 第二季|919|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d9/f3/246429_L8TbT.jpg
1919|君に届け 2ND SEASON|7.60|TV|13|2011|好想告诉你 第二季|920|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9656-vckh2wNj3FwY.jpg
1920|劇場版 花咲くいろは HOME SWEET HOME|7.60|Movie|1|2013|剧场版 花开伊吕波 HOME SWEET HOME|921|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx14175-hgHwxgRcMYij.png
1921|銀河特急 ミルキー☆サブウェイ|7.50|TV|12|2025|银河特急 银河☆地铁|922|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx189069-mDKZPNUNKFOD.jpg
1922|きんいろモザイク|7.30|TV|12|2013|黄金拼图|923|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9b/42/57978_NK1n4.jpg
1923|異世界のんびり農家|6.50|TV|12|2023|异世界悠闲农家|924|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/09/1a/376137_OjCOB.jpg
1924|グリザイアの迷宮|7.20|TV|1|2015|灰色的迷宫|925|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/97/b5/121187_8uDwu.jpg
1925|生徒会の一存 Lv.2|6.80|TV|10|2013|学生会的一己之见 Lv.2|926|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0d/81/48289_E717e.jpg
1926|上野さんは不器用|6.60|TV|12|2019|笨拙之极的上野|927|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1f/3f/247417_O2YP9.jpg
1927|ヤマノススメ セカンドシーズン|7.60|TV|24|2014|向山进发 第二季|928|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx21003-PzoNo7cztKPJ.jpg
1928|もっとTo LOVEる -とらぶる-|7.20|TV|12|2010|更多 出包王女|929|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2f/40/8546_gBpmI.jpg
1929|対ありでした。 ～お嬢さまは格闘ゲームなんてしない～|7.40|TV|12|2026|感谢对战。 ～大小姐才不玩格斗游戏～|930|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a1/d3/325767_u3pvR.jpg
1930|炎炎ノ消防隊|6.50|TV|24|2019|炎炎消防队|931|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e5/f5/266372_2E8SA.jpg
1931|ラブライブ！虹ヶ咲学園スクールアイドル同好会 2期|7.40|TV|13|2022|Love Live! 虹咲学园校园偶像同好会 第二季|932|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx133891-VzjX5rquZqd0.png
1932|みなみけ ただいま|7.60|TV|13|2013|南家三姐妹 我回来了|933|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6e/1b/47685_QC42y.jpg
1933|刀語|7.60|TV|12|2010|刀语|934|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx6594-xrrFyCacxUle.png
1934|狼と香辛料 MERCHANT MEETS THE WISE WOLF|7.30|TV|25|2024|狼与香辛料 行商邂逅贤狼|935|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/08/df/372010_KBWk9.jpg
1935|きみが死ぬまで恋をしたい|6.60|TV|13|2026|与你相恋到生命尽头|936|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b3/26/541285_CYBZc.jpg
1936|フリップフラッパーズ|7.40|TV|13|2016|轻拍翻转小魔女|937|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a4/cb/174584_7tQO4.jpg
1937|かんなぎ|7.10|TV|14|2008|神薙|938|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b6/a1/902_PAkZx.jpg
1938|家庭教師ヒットマンREBORN!|7.60|TV|203|2006|家庭教师HITMAN REBORN!|939|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1604-W2q38L4OCGLI.png
1939|火垂るの墓|7.50|TV|1|1988|萤火虫之墓|940|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx578-vU6XcOlb1XFU.jpg
1940|藤本タツキ17-26|7.30|TV|8|2025|藤本树17-26|941|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/fb/2b/582501_A5ytA.jpg
1941|古見さんは、コミュ症です。2期|7.30|TV|12|2022|古见同学有交流障碍症 第二季|942|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bc/0d/363242_0tZ06.jpg
1942|恋愛ラボ|7.20|TV|13|2013|恋爱研究所|943|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/80/69/58850_eZLEn.jpg
1943|私を喰べたい、ひとでなし|6.80|TV|13|2025|对我垂涎欲滴的非人少女|944|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2c/af/520842_J06fL.jpg
1944|To LOVEる -とらぶる- ダークネス 2nd|7.40|TV|14|2015|出包王女Darkness 第二季|945|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/38/c9/120763_Tz4Xl.jpg
1945|WORKING!!!|7.50|TV|13|2015|迷糊餐厅 第三季|946|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/87/db/4255_jm37v.jpg
1946|借りぐらしのアリエッティ|7.50|TV|1|2010|借东西的小人阿丽埃蒂|947|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx7711-IDDzqp6d3tQz.jpg
1947|スティール・ボール・ラン ジョジョの奇妙な冒険 1st STAGE|7.50|TV|1|2026|飙马野郎 JOJO的奇妙冒险 第一赛段|948|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/31/06/551918_k5ppS.jpg
1948|ウマ娘 シンデレラグレイ 第2クール|6.80|TV|10|2025|赛马娘 芦毛灰姑娘 第2部分|949|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f8/ee/530377_sLCN8.jpg
1949|Dr.STONE NEW WORLD 第2クール|7.40|TV|11|2023|石纪元 新世界 第2部分|950|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx162670-07XrFq2hreTx.jpg
1950|中華一番!|7.50|TV|52|1997|中华小当家|951|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx110-KB2VJ8Qp3WD6.jpg
1951|sola|7.20|TV|13|2007||952|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9e/3c/798_Tsgqf.jpg
1952|前橋ウィッチーズ|7.20|TV|12|2025|前桥魔女|953|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a8/e1/511207_gAoK3.jpg
1953|ウマ娘 プリティーダービー 新時代の扉|7.50|TV|1|2024|赛马娘 Pretty Derby 新时代之门|954|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx172420-4LjhmwpNMHti.jpg
1954|クレバテス-魔獣の王と赤子と屍の勇者-|6.90|TV|12|2025|Clevatess-魔兽之王与婴儿与尸之勇者-|955|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5c/49/502142_XG5pA.jpg
1955|岸辺露伴は動かない OVA|7.30|OVA|2|2020|岸边露伴一动不动 OVA|956|h|
1956|機動戦士ガンダムUC|7.40|TV|7|2010|机动战士高达UC|957|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx6336-jdAs058XtObM.jpg
1957|マクロスFrontier|7.40|TV|25|2008|超时空要塞Frontier|958|h|
1958|リトルウィッチアカデミア 魔法仕掛けのパレード|7.50|TV|1|2015|小魔女学园 魔法游行|959|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx19489-jOPAElIhmwmB.jpg
1959|CLAYMORE|7.40|TV|26|2007|大剑|960|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1818-KieLJv0qo3mO.jpg
1960|ハコヅメ～交番女子の逆襲～|7.30|TV|13|2022|秘密内幕～女子警察的逆袭～|961|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx137312-hlWRtCt25oMg.jpg
1961|エロマンガ先生 OVA|6.80|OVA|2|2019|埃罗芒阿老师 OVA|962|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c2/e5/229795_Ilnu1.jpg
1962|劇場版 空の境界|7.70|Movie|13|2013|剧场版 空之境界|963|h|
1963|planetarian～星の人～|7.50|TV|1|2016|星之梦～星之人～|964|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21771-z6TmqixjGJrU.png
1964|鉄鍋のジャン！|7.40|TV|12|2026|炒翻天|965|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/27/b5/615835_kEUex.jpg
1965|时光代理人|7.30|TV|11|2021||966|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx126403-BfVSRzWUtVFW.png
1966|ハイスクールD×D NEW|6.90|TV|12|2013|恶魔高校 D×D NEW|967|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/08/a7/48700_zh99x.jpg
1967|みなみけ おかえり|7.20|TV|13|2009|南家三姐妹 欢迎回来|968|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/07/87/889_qF2Qq.jpg
1968|生徒会役員共 OVA|7.60|OVA|3|2012|妄想学生会 OVA|969|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8d/c5/39118_37TMq.jpg
1969|Fate/kaleid liner プリズマ☆イリヤ ドライ!!|6.90|TV|12|2016|Fate/kaleid liner 魔法少女☆伊莉雅 3rei!!|970|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/66/eb/147466_3vEo1.jpg
1970|白い砂のアクアトープ|6.60|TV|24|2021|白沙的水族馆|971|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d4/a3/325281_CZa9A.jpg
1971|寄宿学校のジュリエット|6.60|TV|12|2018|寄宿学校的朱丽叶|972|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5a/b7/240346_LDL3v.jpg
1972|みなみけ おかわり|7.00|TV|13|2008|南家三姐妹 再来一碗|973|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/02/4d/890_dbMzz.jpg
1973|BanG Dream! 3rd Season|7.40|TV|13|2020|BanG Dream! 第三季|974|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/42/9f/246430_BpvBB.jpg
1974|SOUL EATER|7.40|TV|51|2008|噬魂师|975|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx3588-fSMggQoFSbUI.png
1975|龍の歯医者|7.30|TV|2|2017|龙的牙医|976|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx87539-TF4agdQizKrh.jpg
1976|ばっどがーる|6.70|TV|12|2025|不良少女|977|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/df/1b/501614_SzXy2.jpg
1977|僕らはみんな河合荘|7.10|TV|13|2014|我们大家的河合庄|978|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/0b/80/89216_ZQFLX.jpg
1978|STAND BY ME ドラえもん|7.30|TV|1|2014|哆啦A梦：伴我同行|979|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/20515.jpg
1979|魔法少女リリカルなのは|7.40|TV|13|2004|魔法少女奈叶|980|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx76-wRwZobrx9MPj.jpg
1980|A KITE|7.30|TV|2|1998|风筝|981|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx320-uoswyrIq31bG.png
1981|小林さんちのメイドラゴン さみしがりやの竜|6.60|TV|1|2025|小林家的龙女仆 怕寂寞的龙|982|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f1/22/514353_21EQD.jpg
1982|ACCA13区監察課|7.30|TV|12|2017|ACCA13区监察课|983|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx100979-Dhu0EU3MQmmx.jpg
1983|STEINS;GATE 聡明叡智のコグニティブ・コンピューティング|7.00|TV|4|2014|命运石之门 聪明睿智的认知计算|984|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/71/98/115660_QBb6z.jpg
1984|FINAL FANTASY VII ADVENT CHILDREN|7.70|TV|1|2005|最终幻想7：降临之子|985|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b317-ay0Rw7kxgLVD.jpg
1985|アマガミSS+ plus|7.30|TV|13|2012|圣诞之吻SS+ plus|986|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx12669-YhoBBg5SRGzr.jpg
1986|じょしらく|7.40|TV|13|2012|女子落语|987|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx12679-b7caRVFG2qkk.png
1987|犬王|7.60|TV|1|2022||988|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx109928-DWUN0zrDJfuv.jpg
1988|キノの旅 -the Beautiful World- the Animated Series|7.40|TV|12|2017|奇诺之旅|989|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx98448-OdfxrjAhkYvp.jpg
1989|へやキャン△|7.20|TV|12|2020|房间露营△|990|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/17/64/266070_ptQWq.jpg
1990|ゴールデンタイム|6.50|TV|24|2013|青春纪行|991|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6a/05/68031_kz04Q.jpg
1991|光が死んだ夏|6.80|TV|12|2025|光死去的夏天|992|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c6/a6/496086_2tPPi.jpg
1992|RWBY|7.50|TV|16|2013|红白黑黄|993|h|
1993|ラブライブ! The School Idol Movie|7.30|TV|1|2015|Love Live! 学园偶像 电影|994|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20766-9A9Z6hawqdLe.png
1994|デート・ア・ライブV|6.60|TV|12|2024|约会大作战 第五季|995|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/2f/86/389466_2K1dH.jpg
1995|ゴールデンカムイ 第2期|7.70|TV|12|2018|黄金神威 第二季|996|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/82/b2/251547_QG80O.jpg
1996|ニンジャスレイヤー フロムアニメイシヨン|7.50|TV|26|2015|忍者杀手|997|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e0/c6/101437_mb1Qo.jpg
1997|ハイキュー!! TO THE TOP|7.50|TV|13|2020|排球少年 TO THE TOP|998|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx106625-UR22wB2NuNVi.png
1998|罗小黑战记2|7.70|TV|1|2025||999|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/86/e5/442114_nSSO1.jpg
1999|サカサマのパテマ|7.30|TV|1|2013|颠倒的帕特玛|1000|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx12477-KtZm8BuvrPYo.jpg
2000|デッドデッドデーモンズデデデデデストラクション|7.60|TV|18|2024|DDDD 恶魔的破坏|1001|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f5/85/495562_onpMR.jpg
2001|劇場版 生徒会役員共|7.50|Movie|2|2017|剧场版 妄想学生会|1002|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b2/dc/200887_lRczc.jpg
2002|波よ聞いてくれ|7.40|TV|12|2020|听着这电波|1003|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx112353-hAtUOoapou7V.png
2003|マナリアフレンズ|7.30|TV|10|2019|玛纳利亚的密友|1004|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b1/66/145354_v6n1Q.jpg
2004|氷の城壁|7.30|TV|14|2026|冰之城墙|1005|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/93/8f/535669_4zoHG.jpg
2005|猫の恩返し|7.40|TV|1|2002|猫的报恩|1006|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx597-Prw5pUyYwcFO.png
2006|ハヤテのごとく!!|7.30|TV|25|2009|旋风管家 第二季|1007|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a8/ec/808_wmqKJ.jpg
2007|夏目友人帳 陸|7.70|TV|11|2017|夏目友人帐 陆|1008|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx97983-Uqn04SR6hVW9.jpg
2008|君のことが大大大大大好きな100人の彼女 第3期|7.50|TV|12|2026|超超超超超喜欢你的100个女朋友 第三季|1009|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/96/f8/598058_R7dl3.jpg
2009|ご注文はうさぎですか？？～Dear My Sister～|7.40|TV|1|2017|请问您今天要来点兔子吗？？～Dear My Sister～|1010|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21813-hdHHU5PCF2V5.jpg
2010|彼方のアストラ|7.40|TV|12|2019|彼方的阿斯特拉|1011|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx107663-gfIpy1h36kUL.jpg
2011|劇場版 幼女戦記|7.10|Movie|1|2019|剧场版 幼女战记|1012|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e4/0d/234771_b2WaR.jpg
2012|ユリ熊嵐|7.20|TV|12|2015|百合熊风暴|1013|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/71/4a/59825_uK55k.jpg
2013|ケムリクサ|7.40|TV|12|2019|烟草|1014|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx101123-3SzWQNaV6PTi.jpg
2014|BLEACH 千年血戦篇-訣別譚-|7.50|TV|13|2023|死神 千年血战篇-诀别谭-|1015|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6d/31/412916_20nTM.jpg
2015|ゆるゆり なちゅやちゅみ!|7.50|TV|1|2014|摇曳百合 夏日时光！|1016|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cb/c2/99796_NV7tq.jpg
2016|ジョジョの奇妙な冒険 ファントムブラッド|7.50|TV|1|2007|JOJO的奇妙冒险 幻影血脉|1017|h|
2017|Dr.STONE SCIENCE FUTURE|7.30|TV|12|2025|石纪元 科学与未来|1018|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9f/d7/471578_wzPi0.jpg
2018|コンクリート・レボルティオ～超人幻想～|7.40|TV|13|2015|Concrete Revolutio 超人幻想|1019|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21249-CoKfTRixRUis.jpg
2019|ダンジョンに出会いを求めるのは間違っているだろうかⅤ 豊穣の女神篇|7.20|TV|15|2024|在地下城寻求邂逅是否搞错了什么 第五季 丰饶的女神篇|1020|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bc/42/463778_AEsHA.jpg
2020|一人之下 the outcast|6.70|TV|12|2016|一人之下|1021|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e4/6d/175457_rNBX8.jpg
2021|ギャグマンガ日和2|7.70|TV|12|2006|搞笑漫画日和2|1022|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/2518.jpg
2022|境界線上のホライゾンII|7.50|TV|13|2012|境界线上的地平线 第二季|1023|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx12487-oCAnVYvqngdj.jpg
2023|坂道のアポロン|7.50|TV|12|2012|坂道上的阿波罗|1024|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx12531-m8q2U1lA6V90.jpg
2024|BanG Dream! ガルパ☆ピコ|7.50|TV|26|2018|BanG Dream! 少女乐团派对！☆PICO|1025|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx101632-5OU4PENKC8CV.jpg
2025|シャングリラ・フロンティア～クソゲーハンター、神ゲーに挑まんとす～ 2nd Season|6.50|TV|25|2024|香格里拉边境 第二季|1026|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e0/24/487684_nwsBN.jpg
2026|三ツ星カラーズ|7.40|TV|12|2018|三颗星彩色冒险|1027|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/83/52/211066_6cuj1.jpg
2027|ディーふらぐ!|6.90|TV|12|2014|属性同好会|1028|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bd/63/80548_2Hjhy.jpg
2028|東島丹三郎は仮面ライダーになりたい|6.80|TV|24|2025|东岛丹三郎想成为假面骑士|1029|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/58/51/542203_YYfsF.jpg
2029|ハイキュー!! TO THE TOP 第2クール|7.70|TV|12|2020|排球少年 TO THE TOP 第二期|1030|h|
2030|花織さんは転生しても喧嘩がしたい|6.80|TV|12|2026|花织即使是转生也想打架|1031|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/59/84/587109_uryz6.jpg
2031|Persona4 the ANIMATION|7.30|TV|26|2011|女神异闻录4|1032|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10588-44oPKE7GRXA2.png
2032|日本三國|6.70|TV|12|2026|日本三国|1033|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e7/cf/623851_sSVfH.jpg
2033|舟を編む|7.60|TV|11|2016|编舟记|1034|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21703-rXiXsRgiIO12.jpg
2034|WHITE ALBUM-後半|7.40|TV|13|2009|白色相簿-后半|1035|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/71/2586_TKsEE.jpg
2035|魔都精兵のスレイブ2|6.50|TV|12|2026|魔都精兵的奴隶 第二季|1036|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d9/61/486054_Hl0Cx.jpg
2036|進撃の巨人 LOST GIRLS|7.30|TV|3|2017|进击的巨人 LOST GIRLS|1037|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx99634-9u4hdvWwmC2s.png
2037|黄泉のツガイ|6.90|TV|24|2026|黄泉使者|1038|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f4/19/568572_z7obB.jpg
2038|田中くんはいつもけだるげ|6.90|TV|12|2016|田中君总是如此慵懒|1039|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cc/1d/155704_uU755.jpg
2039|みるタイツ|6.50|TV|12|2019|裤袜视界|1040|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f1/7d/270294_YhOH8.jpg
2040|Jackie Chan Adventures Season 1|7.60|TV|13|2000|成龙历险记 第一季|1041|h|
2041|ましろ色シンフォニー -The color of lovers-|6.50|TV|12|2011|纯白交响曲|1042|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/00/5f/12557_MLQQE.jpg
2042|よんでますよ、アザゼルさん。Z|7.50|TV|13|2013|恶魔阿萨谢尔在召唤你Z|1043|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/16241.jpg
2043|アウトブレイク・カンパニー|6.50|TV|12|2013|萌萌侵略者|1044|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f8/a8/78406_SP9j3.jpg
2044|その花びらにくちづけを 「あなたと恋人つなぎ」|7.40|TV|1|2010|亲吻那片花瓣 「恋人的羁绊」|1045|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/7748.jpg
2045|男子高校生の日常 特典映像|7.50|TV|6|2012|男子高中生的日常 特典|1046|h|
2046|ハロー!!きんいろモザイク|7.30|TV|12|2015|HELLO!! 黄金拼图|1047|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20654-mXuY0nxLV96O.png
2047|STAR DRIVER 輝きのタクト|7.50|TV|25|2010|驭星者 闪亮的拓人|1048|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx8934-mfuWBKMTWeJK.jpg
2048|攻殻機動隊 THE GHOST IN THE SHELL|7.10|TV|10|2026|攻壳机动队 THE GHOST IN THE SHELL|1049|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7e/10/496276_Qeu06.jpg
2049|鋼の錬金術師 シャンバラを征く者|7.30|TV|1|2005|钢之炼金术师 香巴拉的征服者|1050|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx430-Fx7lVxpcwArH.jpg
2050|らんま1/2 第2期|7.20|TV|12|2025|乱马1/2 第二季|1051|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a3/5e/529966_uzkZd.jpg
2051|アオアシ|7.40|TV|24|2022|青之芦苇|1052|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/66/d2/337459_OPT8c.jpg
2052|こわれかけのオルゴール|7.20|TV|1|2009|快要坏掉的八音盒|1053|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/10918.jpg
2053|How to Train Your Dragon|7.40|TV|1|2010|驯龙高手|1054|h|
2054|Dr.STONE SCIENCE FUTURE 第2クール|7.60|TV|12|2025|石纪元 科学与未来 第2部分|1055|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d3/c4/508003_6A6w4.jpg
2055|野生のラスボスが現れた！|6.50|TV|12|2025|野生的大魔王出现了！|1056|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7f/7f/509355_pL64P.jpg
2056|SHELTER|7.50|TV|1|2016|避难所|1057|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx148076-p8JqUNXMOrQt.png
2057|地獄少女 二籠|7.40|TV|26|2006|地狱少女 二笼|1058|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b1594-bFUqsv7hu3La.png
2058|ガールズ＆パンツァー これが本当のアンツィオ戦です!|7.40|TV|1|2014|少女与战车 这次是真正的安齐奥战！|1059|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx18619-HLJObts9x0rp.jpg
2059|ローゼンメイデン・トロイメント|7.20|TV|12|2005|蔷薇少女 梦之终结|1060|h|
2060|えんどろ〜！|7.20|TV|12|2019|Endro~！|1061|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/02/9d/254895_tq0Vx.jpg
2061|映画大好きポンポさん|7.30|TV|1|2021|酷爱电影的庞波小姐|1062|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx99900-YpWbTgc4wr7A.jpg
2062|まったく最近の探偵ときたら|6.60|TV|12|2025|最近的侦探真没用|1063|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/24/61/509216_2s20b.jpg
2063|透明な夜に駆ける君と、目に見えない恋をした。|7.30|TV|12|2026|与奔驰于透明之夜的你，谈一场看不见的恋爱。|1064|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/71/44/607340_n8Rrl.jpg
2064|ラグナクリムゾン|6.50|TV|24|2023|狩龙人拉格纳|1065|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/12/9a/374648_GOxE2.jpg
2065|東京マグニチュード8.0|7.30|TV|11|2009|东京地震8.0|1066|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx6211-2MCqBUXvmBdB.png
2066|幻想万華鏡 春雪異変の章 ～『東方妖々夢』より～|7.50|TV|1|2011|幻想万华镜 春雪异变之章|1067|h|
2067|機動戦士ガンダムSEED HDリマスター|7.40|TV|48|2012|机动战士高达SEED HD重制版|1068|h|
2068|うたわれるもの|7.20|TV|26|2006|传颂之物|1069|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx856-lawtNdvqvgwd.png
2069|生徒会役員共* OAD|7.60|OVA|9|2014|妄想学生会＊ OAD|1070|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f4/20/17160_o3KW4.jpg
2070|おまえうまそうだな|7.60|TV|1|2010|你看起来很好吃|1071|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9204-3mUQHY46RZp7.jpg
2071|リトルバスターズ! EX|7.50|TV|8|2014|Little Busters! EX|1072|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/20481.jpg
2072|ゆるゆり なちゅやちゅみ!+|7.50|TV|2|2015|摇曳百合 夏日时光！+|1073|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/cb/c2/99796_NV7tq.jpg
2073|かげきしょうじょ!!|7.50|TV|13|2021|歌剧少女!!|1074|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx125446-EXB91ho7ffCn.jpg
2074|犬夜叉 完結編|7.60|TV|26|2009|犬夜叉 完结篇|1075|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx6811-DUsNLwQAOB7o.png
2075|To LOVEる-とらぶる-ダークネス OAD|7.40|OVA|9|2012|出包王女Darkness OAD|1076|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx13663-kpsCFSRAutWM.jpg
2076|からかい上手の高木さん OVA|7.30|OVA|1|2018|擅长捉弄的高木同学 OVA|1077|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx99468-XayCplkIL3Gf.png
2077|沖縄で好きになった子が方言すぎてツラすぎる|7.00|TV|12|2025|在冲绳喜欢上的女孩方言讲得太过令人困扰|1078|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/76/82/443930_Jku1A.jpg
2078|結城友奈は勇者である -鷲尾須美の章-/-勇者の章-|7.30|TV|12|2017|结城友奈是勇者 -鹫尾须美之章-/-勇者之章-|1079|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx100791-FBirQqF1Szo3.png
2079|FX戦士くるみちゃん|6.70|TV|12|2026|FX战士久留美|1080|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d3/99/622288_nmbC3.jpg
2080|あかね噺|7.00|TV|12|2026|落语朱音|1081|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/71/03/576121_sqqIH.jpg
2081|THE FIRST SLAM DUNK|7.70|TV|1|2022|灌篮高手|1082|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx128207-SWpfVJMRfQ9X.jpg
2082|おそ松さん|7.40|TV|25|2015|阿松|1083|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21261-jLm2IGonsEzU.jpg
2083|ローリング☆ガールズ|7.30|TV|12|2015|旋转少女|1084|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20815-3WdfuLDYATPg.jpg
2084|ポンコツ風紀委員とスカート丈が不適切なJKの話|7.10|TV|12|2026|木头风纪委员和迷你裙JK的故事|1085|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/68/ba/551123_IkXfk.jpg
2085|サーバント×サービス|7.30|TV|13|2013|跟班×服务|1086|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b0/46/69944_FZmY2.jpg
2086|るろうに剣心 -明治剣客浪漫譚-|7.60|TV|95|1996|浪客剑心|1087|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx45-DEFgZRCxiGmF.png
2087|淡島百景|7.70|TV|12|2026|淡岛百景|1088|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/bd/33/493724_V6lXx.jpg
2088|劇場版ハイキュー!! ゴミ捨て場の決戦|7.50|Movie|1|2024|排球少年！！垃圾场决战|1089|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx153658-KVnjW77cQw3y.jpg
2089|ギャグマンガ日和＋|7.60|TV|26|2010|搞笑漫画日和＋|1090|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/7761.jpg
2090|劇場版 カードキャプターさくら|7.50|Movie|1|1999|魔卡少女樱 香港之旅|1091|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx371-sdrIzrI5qXl3.jpg
2091|世界一初恋|7.40|TV|12|2011|世界第一初恋|1092|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx11123-USoFLDMkQXT2.png
2092|生徒会役員共* OVA|7.50|OVA|1|2014|妄想学生会＊ OVA|1093|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/8d/c5/39118_37TMq.jpg
2093|私に天使が舞い降りた！プレシャス・フレンズ|6.90|TV|1|2022|天使降临到了我身边！Precious Friends|1094|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/16/73/320493_mMG4Z.jpg
2094|しろくまカフェ|7.50|TV|50|2012|白熊咖啡馆|1095|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/12815.jpg
2095|カーニバル・ファンタズム Special Season|7.30|TV|1|2013|幻想嘉年华 Special Season|1096|h|
2096|ぼくらの|7.40|TV|24|2007|地球防卫少年|1097|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1690-ubEOKbAzWO9C.jpg
2097|ご注文はうさぎですか？？～Sing For You～|7.30|TV|1|2019|请问您今天要来点兔子吗？？～Sing for You～|1098|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx104199-s5wsdWvBPvBp.jpg
2098|劇場総集編ぼっち・ざ・ろっく！ Re:|7.40|Special|1|2024|剧场总集篇孤独摇滚！ Re:|1099|h|
2099|スカイ・クロラ The Sky Crawlers|7.70|TV|1|2008|空中杀手|1100|h|
2100|モブサイコ100 REIGEN ～知られざる奇跡の霊能力者～|7.30|TV|1|2018|灵能百分百 REIGEN ～不为人知的奇迹的灵能力者～|1101|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx100353-6dM62JCho2Yg.png
2101|みつどもえ|7.40|TV|14|2010|超元气三姐妹|1102|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx7627-cSjDaGpufSgP.jpg
2102|雾山五行 犀川幻紫林|7.60|TV|4|2023||1103|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx122585-y2uQETSGj66X.png
2103|本好きの下剋上 〜司書になるためには手段を選んでいられません〜|6.80|TV|14|2019|小书痴的下克上 〜为了成为图书管理员而不择手段〜|1104|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/93/3b/276788_YQ9Zv.jpg
2104|凸变英雄|7.40|TV|12|2016||1105|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx156092-yHqgQZOF2mbg.jpg
2105|Phantom -Requiem for the Phantom-|7.30|TV|26|2009|幻灵镇魂曲|1106|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx5682-13S0UNmJInAE.png
2106|Soul|7.60|TV|1|2020|心灵奇旅|1107|h|
2107|京騒戯画|7.30|TV|13|2013|京骚戏画|1108|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10893-B511LX2N4aYm.jpg
2108|東方夢想夏郷|7.70|TV|4|2008|东方梦想夏乡|1109|h|
2109|Inside Out|7.50|TV|1|2015|头脑特工队|1110|h|
2110|BLEACH 千年血戦篇-相剋譚-|7.30|TV|14|2024|死神 千年血战篇-相克谭-|1111|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/6d/1e/457326_0ElE0.jpg
2111|ねこぢる草|7.50|TV|1|2001|猫汤|1112|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b601-ti6XlGiU2tUA.jpg
2112|コンクリート・レボルティオ～超人幻想～THE LAST SONG|7.40|TV|11|2016|Concrete Revolutio 超人幻想 THE LAST SONG|1113|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21540-k5bSyi43BJ38.jpg
2113|フルーツバスケット|7.50|TV|26|2001|水果篮子|1114|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx120-Z5i1sw1xboQP.jpg
2114|黑猫警长|7.40|TV|5|1984||1115|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx121181-BhWGCU9PE1n4.png
2115|地獄楽 第二期|6.60|TV|12|2026|地狱乐 第二季|1116|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f9/83/443446_S2n61.jpg
2116|嘆きの亡霊は引退したい 第2クール|6.80|TV|11|2025|叹气的亡灵想隐退 第2部分|1117|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/d1/0f/530290_9B7P5.jpg
2117|青い文学シリーズ|7.50|TV|12|2009|青之文学|1118|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx7193-gC4ULfgsznxh.png
2118|虹猫蓝兔七侠传|7.50|TV|108|2006||1119|h|
2119|ぷにるはかわいいスライム 第2期|7.40|TV|12|2025|噗妮露是可爱史莱姆 第二季|1120|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx185755-xMle6RCAPwA6.png
2120|謎の彼女X|7.00|TV|13|2012|谜样女友X|1121|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4a/48/29323_aBaT9.jpg
2121|ゆるゆり、|7.50|TV|1|2019|摇曳百合、|1122|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/43/d9/14588_bDB2r.jpg
2122|宝莲灯|7.30|TV|1|1999||1123|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/7752.jpg
2123|灰羽連盟|7.60|TV|13|2002|灰羽联盟|1124|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx387-dS4aJivu0zPB.png
2124|ベルセルク 黄金時代篇I 覇王の卵|7.60|TV|1|2012|剑风传奇 黄金时代篇I 霸王之卵|1125|h|
2125|魔法少女リリカルなのはStrikerS|7.30|TV|26|2007|魔法少女奈叶StrikerS|1126|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1915-IKthftm6s36b.png
2126|げんしけん 二代目|7.40|TV|13|2013|现视研 二代目|1127|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/de/2a/71802_k0v3u.jpg
2127|愛してるゲームを終わらせたい|6.50|TV|12|2026|想结束这场“我爱你”的游戏|1128|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5d/5a/564289_b6sb7.jpg
2128|バジリスク ～甲賀忍法帖～|7.60|TV|24|2005|甲贺忍法帖|1129|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx67-aBz3s2hBTtdH.jpg
2129|マルドゥック・スクランブル 圧縮|7.40|TV|1|2010|壳中少女 压缩|1130|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx8100-ta0O3nZxySqe.jpg
2130|Candy boy|7.50|TV|7|2008|糖果男孩|1131|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/46/b2/2829_m02t0.jpg
2131|姫様“拷問”の時間です 第2期|7.30|TV|12|2026|公主大人“拷问”的时间到了 第二季|1132|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/13/79/486763_s49V9.jpg
2132|劇場版 生徒会役員共2|7.50|Movie|1|2021|剧场版 妄想学生会2|1133|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/71/27/295918_x6V11.jpg
2133|Toy Story|7.30|TV|1|1995|玩具总动员|1134|h|
2134|RWBY Volume 2|7.60|TV|12|2014|红白黑黄 第二季|1135|h|
2135|彼女×彼女×彼女～三姉妹とのドキドキ共同生活～|7.30|TV|3|2009|彼女×彼女×彼女～和三姐妹心跳的共同生活～|1136|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx7411-wnaz1hKfzjYf.png
2136|劇場総集編ぼっち・ざ・ろっく！ Re:Re:|7.50|Special|1|2024|剧场总集篇孤独摇滚！ Re:Re:|1137|h|
2137|花とアリス殺人事件|7.30|TV|1|2015|花与爱丽丝杀人事件|1138|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b20908-Vnhqcpfg7LES.png
2138|世話やきキツネの仙狐さん|6.80|TV|12|2019|贤惠幼妻仙狐小姐|1139|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/57/96/268165_qOQsQ.jpg
2139|Usavich Season 4|7.60|TV|13|2011|监狱兔 第四季|1140|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/3737.jpg
2140|ガールズ＆パンツァー 最終章 第3話|7.60|TV|1|2021|少女与战车 最终章 第3话|1141|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx124115-Rob17qmn3tBP.jpg
2141|ガンダムビルドファイターズ|7.50|TV|25|2013|高达创战者|1142|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx19319-0YuU672PSgix.jpg
2142|群れなせ！シートン学園|6.80|TV|12|2020|群聚一堂！西顿学园|1143|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9a/6e/291821_9sG3Z.jpg
2143|たまゆら～hitotose～|7.40|TV|13|2011|玉响～hitotose～|1144|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10232-inIllgXxoMqC.png
2144|ブラッククローバー|6.70|TV|170|2017|黑色五叶草|1145|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e5/a5/202880_f45cZ.jpg
2145|ドラゴンボール超 ブロリー|7.50|TV|1|2018|龙珠超 布罗利|1146|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101302-7L0lcwYeFQQM.jpg
2146|ベルセルク 黄金時代篇II ドルドレイ攻略|7.70|TV|1|2012|剑风传奇 黄金时代篇II 多尔多雷攻略|1147|h|
2147|カーニバル・ファンタズム EX Season|7.30|TV|1|2011|幻想嘉年华 EX Season|1148|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx12187-OBPQmrTNC6eY.png
2148|ジョジョの奇妙な冒険|7.40|TV|13|1993|JOJO的奇妙冒险|1149|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/23/5d/43558_ECoSc.jpg
2149|BanG Dream! ガルパ☆ピコ～大盛り～|7.40|TV|26|2020|BanG Dream! 少女乐团派对！☆PICO～大份～|1150|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113906-XWfukSUYMS5K.png
2150|フルメタル・パニック! The Second Raid 特別版OVA「わりとヒマな戦隊長の一日」|7.40|OVA|1|2006|全金属狂潮 The Second Raid OVA 战队长悠闲的一天|1151|h|
2151|GOLDEN BOY さすらいのお勉強野郎|7.40|TV|6|1995|黄金宝贝|1152|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx268-0T6bdW9CzVvz.png
2152|そらのいろ、みずのいろ|7.30|TV|2|2006|空之色，水之色|1153|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/2135.jpg
2153|Dr.STONE SCIENCE FUTURE 第3クール|7.30|TV|13|2026|石纪元 科学与未来 第3部分|1154|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f3/8d/508004_def4E.jpg
2154|ひだまりスケッチ|7.60|TV|12|2007|向阳素描|1155|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/06/14/896_sipL4.jpg
2155|幼女戦記Ⅱ|7.10|TV|12|2026|幼女战记 第二季|1156|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/45/a6/339515_OTG2O.jpg
2156|ゴールデンカムイ 第4期|7.70|TV|13|2022|黄金神威 第四季|1157|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx142343-o8gkjIF434qZ.jpg
2157|风灵玉秀|7.30|TV|12|2017||1158|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101843-mh2pT7wP4fw6.jpg
2158|ガッチャマン クラウズ|7.30|TV|13|2013|科学小飞侠Crowds|1159|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx18229-KanFYQps8XGS.jpg
2159|機動戦士ガンダム サンダーボルト|7.50|TV|4|2015|机动战士高达 雷霆宙域|1160|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx21458-ZsdVYYdDiGAF.jpg
2160|BANANA FISH|7.30|TV|24|2018|战栗杀机|1161|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx100388-hjkg1AnlJR5z.jpg
2161|夏目友人帳 いつかゆきのひに|7.60|TV|1|2014|夏目友人帐 曾几何时下雪之日|1162|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx20478-CLBOf5ao3dWK.jpg
2162|ヤマノススメ おもいでプレゼント|7.60|TV|2|2017|向山进发 回忆的礼物|1163|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx98868-65Vw0ZWuQ3J4.png
2163|大室家 dear sisters|7.60|TV|1|2024|大室家 亲爱的姐妹们|1164|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/17/1e/448655_YoOso.jpg
2164|アニ＊クリ15|7.40|TV|15|2007|NHK15个动画短片|1165|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/2832-XXrQ4JlYsX0f.png
2165|西游记|7.60|TV|52|1999||1166|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx168259-ThKs8cKh95Pl.jpg
2166|ヘタリア Axis Powers 第2期|7.40|TV|26|2009|黑塔利亚 第2期|1167|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/b5060-0k5IpCD3zoqs.jpg
2167|帰宅部活動記録|6.80|TV|12|2013|归宅部活动记录|1168|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/12/e0/75702_1RxLZ.jpg
2168|魔神英雄伝ワタル|7.50|TV|45|1988|魔神英雄传|1169|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx3837-ndUUnFPysgM3.jpg
2169|LUPIN the Third -峰不二子という女-|7.60|TV|13|2012|鲁邦三世 -名为峰不二子的女人-|1170|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx13203-O4B5Ug60vKG0.png
2170|蒼穹のファフナー|7.50|TV|26|2004|苍穹之法芙娜|1171|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx75-j5QtzskLdNry.jpg
2171|Rick and Morty Season 5|7.50|TV|10|2021|瑞克和莫蒂 第五季|1172|h|
2172|Wreck-It Ralph|7.50|TV|1|2012|无敌破坏王|1173|h|
2173|ボールルームへようこそ|7.30|TV|24|2017|舞动青春|1174|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx98005-kwoBQIEeXa8J.png
2174|マルドゥック・スクランブル 燃焼|7.40|TV|1|2011|壳中少女 燃烧|1175|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx10624-T1BA3M26ZfsE.jpg
2175|スティール・ボール・ラン ジョジョの奇妙な冒険 2nd & 3rd STAGE|7.20|TV|11|2026|飙马野郎 JOJO的奇妙冒险 第二&第三赛段|1176|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ab/4f/639938_2JKQ7.jpg
2176|D.Gray-man|7.30|TV|103|2006|驱魔少年|1177|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1482-6jc8ZVSmHuLo.jpg
2177|イクシオン サーガ DT|7.30|TV|25|2012|伊克西翁传说DT|1178|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx14765-znJDLKWjr0j9.jpg
2178|たまゆら|7.30|TV|4|2010|玉响|1179|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9055-6pfufpCEvRgs.png
2179|みつどもえ 増量中!|7.50|TV|8|2011|超元气三姐妹 增量中！|1180|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9510-RRAZDoMjI5wV.jpg
2180|ポケットモンスターXY|7.40|TV|92|2013|宝可梦XY|1181|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx19291-jwGqfWIXPtGA.png
2181|げんしけん OVA|7.50|OVA|3|2006|现视研 OVA|1182|h|https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/1813.jpg
2182|ザ・ファブル|7.00|TV|25|2024|杀手寓言|1183|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4c/ce/444339_2vcUB.jpg
2183|クレバテスⅡ-魔獣の王と偽りの勇者伝承-|6.90|TV|13|2026|Clevatess II-魔兽之王与虚假的勇者传承-|1184|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1a/a0/585820_NpfLN.jpg
2184|彼氏彼女の事情|7.50|TV|26|1998|他和她的故事|1185|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/06/b1/2049_3tnSs.jpg
2185|フールナイト|7.10|TV|12|2026|愚者之夜|1186|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/98/2b/661692_pb2g9.jpg
2186|機動戦士ガンダム 閃光のハサウェイ キルケーの魔女|7.40|TV|1|2026|机动战士高达 闪光的哈萨维 喀耳刻的魔女|1187|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a0/6f/243430_ntVVy.jpg
2187|猫と竜|6.80|TV|12|2026|猫与龙|1188|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c5/16/538760_T0rxN.jpg
2188|BLEACH 千年血戦篇-禍進譚-|6.90|TV|10|2026|死神 千年血战篇-祸进谭-|1189|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ad/f9/530725_CAqWC.jpg
2189|とんでもスキルで異世界放浪メシ2|6.60|TV|12|2025|拥有超常技能的异世界流浪美食家 第二季|1190|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ea/94/462459_B9dob.jpg
2190|ドロヘドロ Season 2|7.60|TV|11|2026|异兽魔都 第二季|1191|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/46/1d/474371_147kq.jpg
2191|オタクに優しいギャルはいない!?|6.50|TV|12|2026|没有辣妹会对阿宅温柔!?|1192|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/50/b9/590393_4so3z.jpg
2192|フタコイ オルタナティブ|7.50|TV|13|2005|双恋 Alternative|1193|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/38/18/2643_IiIUQ.jpg
2193|逃げ上手の若君 第二期|6.80|TV|12|2026|擅长逃跑的殿下 第二季|1194|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/5d/00/517106_Il9mk.jpg
2194|元祖！バンドリちゃん|6.70|TV|52|2025|元祖！BanG Dream Chan|1195|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/07/4f/540449_rP1Cp.jpg
2195|记忆管理局|7.20|TV|7|2026||1196|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4c/1d/358568_qNj44.jpg
2196|劇場版 魔法少女まどか☆マギカ〈ワルプルギスの廻天〉|7.10|Movie|1|2026|剧场版 魔法少女小圆〈瓦尔普吉斯的回天〉|1197|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/df/56/334105_0Yb0c.jpg
2197|自称悪役令嬢な婚約者の観察記録。|6.50|TV|12|2026|自称恶役大小姐的婚约者观察记录。|1198|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/61/04/558088_BrFF1.jpg
2198|凶乱令嬢ニア・リストン 病弱令嬢に転生した神殺しの武人の華麗なる無双録|6.80|TV|25|2026|乱世千金倪亚‧利斯顿转生为娇弱千金的弑神武人华丽无双录|1199|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/c6/8d/624085_5dXDL.jpg
2199|名探偵プリキュア！|6.70|TV|51|2026|名侦探光之美少女！|1200|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/9a/85/611077_P5Pi5.jpg
2200|とある暗部の少女共棲|6.90|TV|11|2026|某暗部的少女共栖|1201|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1c/9b/537738_6rr67.jpg
2201|氷の城壁 第2期|7.50|TV|0|2026|冰之城墙 第二季|1202|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e4/41/665390_UCHPM.jpg
2202|薬屋のひとりごと 第3期|7.30|TV|12|2026|药屋少女的呢喃 第三季|1203|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/55/e2/568244_e64dA.jpg
2203|八仙！|7.10|TV|1|2026||1204|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7b/6e/492481_JWdNk.jpg
2204|本好きの下剋上～司書になるためには手段を選んでいられません～ 領主の養女|6.70|TV|24|2026|小书痴的下克上 〜为了成为图书管理员而不择手段〜 领主的养女|1205|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ed/e6/469104_SMf0k.jpg
2205|どうも、好きな人に惚れ薬を依頼された魔女です。|6.70|TV|12|2026|你好，我是受心上人所托来做恋爱药的魔女。|1206|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/73/99/624923_4u99L.jpg
2206|放开那个女巫|7.30|TV|8|2026||1207|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/1f/91/250224_7ZUS7.jpg
2207|魔入りました！入間くん 第4シリーズ|6.60|TV|24|2026|入间同学入魔了 第四季|1208|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4d/eb/524486_5vyCJ.jpg
2208|凡人修仙传 第五季|7.10|TV|52|2026||1209|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ac/c9/607915_RBL8u.jpg
2209|映画 ブラッククローバー 魔法帝の剣|6.90|TV|1|2023|电影 黑色五叶草 魔法帝之剑|1210|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/b7/7e/331759_00z6z.jpg
2210|らんま1/2 第3期|7.50|TV|0|2026|乱马1/2 第三季|1211|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/7a/49/637802_YVTam.jpg
2211|仙逆|6.70|TV|24|2023||1212|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/4c/12/345802_d9vBf.jpg
2212|劇場版 僕の心のヤバイやつ|6.70|Movie|1|2026|剧场版 我心里危险的东西|1213|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/e5/b8/515869_H3Z1N.jpg
2213|牧神记|6.60|TV|26|2024||1214|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/a8/a9/456159_423P3.jpg
2214|野生のラスボスが現れた！第2期|6.50|TV|0|2026|野生的大魔王出现了！第二季|1215|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/f9/ae/616808_F80Sl.jpg
2215|罗小黑战记 学前篇|7.70|TV|6|2026||1216|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/86/cd/593863_7u0XX.jpg
2216|一人之下 第6季|6.60|TV|26|2026|一人之下 第六季|1217|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ee/ae/507819_OD5zd.jpg
2217|転生したら剣でしたII|6.60|TV|12|2026|转生就是剑 第二季|1218|h|https://bgmimg.sakuraspark.fun/r/400/pic/cover/l/ee/ed/412008_2PmNb.jpg`;

const dec = s => String(s || "")
  .replace(/&#0?39;/g, "'").replace(/&quot;/g, '"')
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&amp;/g, "&");
let ADESC = {};
const ANIME = ANIME_RAW.trim().split("\n").map(l => {
  const p = l.split("|");
  return { r:+p[0], t:dec(p[1]), s:+p[2], f:dec(p[3]), e:+p[4], y:+p[5], zh:dec(p[6]), b:+(p[7]||0), src:(p[8]||"r"), cover:(p[9]||"").trim() };
});
const ANIME_YEARS = (() => {
  const m = {};
  ANIME.forEach(a => { const y = Number(a.y) || 0; m[y] = (m[y] || 0) + 1; });
  return Object.keys(m).map(Number).sort((a, b) => b - a).map(y => ({ y, n: m[y] }));
})();

/* 资源站 */
const SITES = [
  /* 观看 · 国内网络实测可直连（2026-12 用联通/移动线路逐站打开过） */
  {n:"D站 · 五弹幕", u:"https://www.5dm.link/", t:"观看", tag:"第三方", ok:true, d:"D站（5dm），弹幕干净、番剧全，老入口换域名了。"},
  {n:"樱之空动漫", u:"https://skr.skrcc.cc:666/", t:"观看", tag:"第三方", ok:true, d:"原迷子樱舞，日漫日剧都放，无广告、多线路。"},
  {n:"橘子动漫", u:"https://www.mgnacg.com/", t:"观看", tag:"第三方", ok:true, d:"橘子动漫，新番更新快，支持弹幕与倍速。"},
  {n:"bilibili 番剧", u:"https://www.bilibili.com/anime/", t:"观看", tag:"国内", ok:true, d:"国内正版主入口：新番最多、弹幕氛围最好。"},
  {n:"AcFun 番剧", u:"https://www.acfun.cn", t:"观看", tag:"国内", ok:true, d:"A 站，正版老番与独家番不少，页面轻。"},
  {n:"风车动漫", u:"https://www.dm530.com", t:"观看", tag:"第三方", ok:true, d:"第三方资源站，新番更新快，片源多线路。"},
  {n:"AGE 动漫", u:"https://www.agedm.io", t:"观看", tag:"第三方", ok:true, d:"第三方资源站，界面干净、番剧索引全。"},
  {n:"HIDIVE", u:"https://www.hidive.com", t:"观看", tag:"海外", ok:true, d:"欧美正版，国内可直连，需订阅。"},
  /* 观看 · 国内打不开，要代理 */
  {n:"巴哈姆特动画疯", u:"https://ani.gamer.com.tw", t:"观看", tag:"第三方", ok:false, d:"台湾正版同步新番，免费+广告，需台湾网络。"},
  {n:"Muse木棉花", u:"https://www.youtube.com/@MuseTW", t:"观看", tag:"第三方", ok:false, d:"代理商官方频道，整季免费、中文字幕，YouTube。"},
  {n:"ANi-One Asia", u:"https://www.youtube.com/@AniOneAsia", t:"观看", tag:"第三方", ok:false, d:"东南亚正版频道，多语字幕，部分新番同步。"},
  {n:"Crunchyroll", u:"https://www.crunchyroll.com", t:"观看", tag:"海外", ok:false, d:"海外最大正版库，英文字幕。"},
  {n:"Netflix 动画", u:"https://www.netflix.com/browse/genre/7424", t:"观看", tag:"海外", ok:false, d:"独占剧场版与原创番。"},
  {n:"Prime Video", u:"https://www.amazon.com/gp/video/storefront", t:"观看", tag:"海外", ok:false, d:"部分旧番与独占作品。"},
  {n:"Abema 动画", u:"https://abema.tv/anime", t:"观看", tag:"海外", ok:false, d:"日本国内免费直播与回看。"},
  /* 评分 / 资料 / 工具 */
  {n:"Bangumi 番组计划", u:"https://bgm.tv", t:"评分", tag:"需代理", ok:false, d:"中文圈最公认的资料库，本站评分来源。"},
  {n:"AniList", u:"https://anilist.co", t:"评分", tag:"可直连", ok:true, d:"界面现代的追番记录与统计站。"},
  {n:"MyAnimeList", u:"https://myanimelist.net/topanime.php", t:"评分", tag:"可直连", ok:true, d:"全球最大动漫数据库。"},
  {n:"豆瓣 · 动画", u:"https://movie.douban.com/tag/动画", t:"评分", tag:"可直连", ok:true, d:"中文短评集中地，先看口碑再追。"},
  {n:"萌娘百科", u:"https://zh.moegirl.org.cn", t:"资料", tag:"可直连", ok:true, d:"角色、设定、梗与作品年表。"},
  {n:"Sakugabooru", u:"https://www.sakugabooru.com", t:"资料", tag:"可直连", ok:true, d:"作画片段库，看原画师怎么画。"},
  {n:"弹弹play", u:"https://www.dandanplay.com", t:"工具", tag:"国内", ok:true, d:"给本地视频挂弹幕的全能播放器。"},
  {n:"新番时间表", u:"https://yuc.wiki", t:"工具", tag:"国内", ok:true, d:"每季新番播出时间与平台一览。"},
  {n:"Trace.moe", u:"https://trace.moe", t:"工具", tag:"可直连", ok:true, d:"上传截图找番，认不出的画面用它。"},
  {n:"Anime News Network", u:"https://www.animenewsnetwork.com", t:"资讯", tag:"需代理", ok:false, d:"英文业界新闻、销量与评分。"}
];

/* 角色数据集（供旧数据兼容保留） */
const CHARS = [
  ["忍野忍","物语系列"],["阿良良木历","物语系列"],["战场原黑仪","物语系列"],["八九寺真宵","物语系列"],
  ["绫波丽","新世纪福音战士"],["明日香","新世纪福音战士"],["碇真嗣","新世纪福音战士"],
  ["蕾姆","Re:从零开始的异世界生活"],["爱蜜莉雅","Re:从零开始的异世界生活"],
  ["御坂美琴","某科学的超电磁炮"],["白井黑子","某科学的超电磁炮"],
  ["亚丝娜","刀剑神域"],["桐谷和人","刀剑神域"],
  ["三笠·阿克曼","进击的巨人"],["利威尔","进击的巨人"],["艾伦·耶格尔","进击的巨人"],
  ["薇尔莉特","紫罗兰永恒花园"],["芙莉莲","葬送的芙莉莲"],["菲伦","葬送的芙莉莲"],
  ["阿尼亚","间谍过家家"],["劳埃德·福杰","间谍过家家"],
  ["灶门炭治郎","鬼灭之刃"],["灶门祢豆子","鬼灭之刃"],
  ["五条悟","咒术回战"],["虎杖悠仁","咒术回战"],
  ["蒙奇·D·路飞","海贼王"],["漩涡鸣人","火影忍者"],["黑崎一护","死神"],
  ["坂田银时","银魂"],["冈部伦太郎","命运石之门"],["爱德华·艾尔利克","钢之炼金术师"],
  ["鲁路修","反叛的鲁路修"],["千反田爱瑠","冰菓"],["折木奉太郎","冰菓"],
  ["雪之下雪乃","我的青春恋爱物语果然有问题"],["比企谷八幡","我的青春恋爱物语果然有问题"],
  ["加藤惠","路人女主的养成方法"],["宫园薰","四月是你的谎言"],
  ["凉宫春日","凉宫春日的忧郁"],["长门有希","凉宫春日的忧郁"],
  ["埼玉","一拳超人"],["阿库娅","为美好的世界献上祝福"],["惠惠","为美好的世界献上祝福"],
  ["后藤一里","孤独摇滚！"],["安兹·乌尔·恭","OVERLORD"],["木之本樱","魔卡少女樱"]
];


/* =========================================================
   基础
   ========================================================= */
const root = document.getElementById("root");
/* v65：sb / me 不再在这里声明——它们是 window 上的访问器，值存在 XZ.core.state（见 09b.core.js） */
let photos = [], tab = "home", lbItem = null, sheetResolve = null;
let animeState = { q:"", type:"all", year:"all", sort:"rank", shown:60, mark:"all" };
let quizState = { i:-1, right:0, total:0, answered:false, streak:0, best:0, points:0 };
let people = [], scores = {}, marks = new Map(), markPeople = {}, cmtCount = {}, myCommentCount = 0;
let socialReady = false, socialBroken = false, scoresBroken = false, wallBroken = false;
let activeAnime = null, showAllRatings = false, boardMode = "rate";
/* 站内评分 */
let ratings = [], myRatings = new Map(), ratingAgg = new Map(), ratingBroken = false, ratingsReady = false;


/* v65：esc/$/colorOf/missingTable/skRow/errBox/toast/when/rarityOf/fmtBody/compress/notify/notifyPeer
   的实现都已经搬进 XZ.core（src/blocks/09b.core.js）。下面只是同名薄引用：
   旧代码和 HTML 内联 onclick 继续用原来的名字，新代码请直接写 XZ.core.xxx */
var esc = XZ.core.esc, $ = XZ.core.$, colorOf = XZ.core.colorOf, missingTable = XZ.core.missingTable,
    skRow = XZ.core.skRow, errBox = XZ.core.errBox, toast = XZ.core.toast, when = XZ.core.when,
    rarityOf = XZ.core.rarityOf, fmtBody = XZ.core.fmtBody, compress = XZ.core.compress,
    notify = XZ.core.notify, notifyPeer = XZ.core.notifyPeer;
function bindRetry(host){
  if (!host) return;
  host.querySelectorAll("[data-retry]").forEach(b => {
    b.onclick = () => { const t = b.dataset.retry; if (t === "album") renderAlbum(); else if (t === "members") renderMembers(); else if (t === "topics") { topicStatsReady = false; renderTopics(); } };
  });
}


(function keepTitle(){
  /* v64：标题跟着未读消息数走（(n) soyorin），没有未读就是原名 */
  const want = () => {
    try{ const n = (typeof XT !== "undefined" && XT && XT.notices) ? XT.notices.filter(x => !x.is_read).length : 0; return n > 0 ? "(" + n + ") soyorin" : "soyorin · 相册 · 动漫"; }
    catch(e){ return "soyorin · 相册 · 动漫"; }
  };
  const fix = () => { const w = want(); if (document.title !== w) document.title = w; };
  fix(); setTimeout(fix, 300); setTimeout(fix, 1200);
  new MutationObserver(fix).observe(document.head, { childList:true, subtree:true, characterData:true });
  window.__xzTitleFix = fix;
})();

const SB_CDNS = [
  "https://fastly.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js",
  "https://unpkg.com/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"
];
function loadSupabase(i){
  i = i || 0;
  if (window.supabase && window.supabase.createClient) return Promise.resolve(true);
  if (i >= SB_CDNS.length) return Promise.resolve(false);
  return new Promise(resolve => {
    const sc = document.createElement("script");
    let done = false;
    const finish = ok => { if (done) return; done = true; clearTimeout(tm); sc.onload = sc.onerror = null; resolve(ok); };
    const tm = setTimeout(() => { try{ sc.remove(); }catch(e){} finish(false); }, 4500);
    sc.src = SB_CDNS[i]; sc.async = true;
    sc.onload = () => finish(!!(window.supabase && window.supabase.createClient));
    sc.onerror = () => finish(false);
    document.head.appendChild(sc);
  }).then(ok => ok || loadSupabase(i + 1));
}
function bootFail(){
  if (me) return;
  root.innerHTML = `<div class="setup"><h1>连接暂时走丢了</h1><p>登录服务没有加载出来，可能是网络波动。请检查网络后再试一次。</p><button onclick="location.reload()" style="margin-top:14px;padding:10px 22px;border:none;border-radius:99px;background:linear-gradient(120deg,#ff8aae,#a98cff);color:#fff;font-size:14px;font-weight:600;cursor:pointer">重新加载</button></div>`;
}
async function boot(){
  if (me) return;
  if (!SB_URL.startsWith("http") || SB_KEY.startsWith("YOUR_")){
    root.innerHTML = `<div class="setup"><h1>未配置</h1><p>请先填写 Supabase 地址与 publishable key。</p></div>`;
    return;
  }
  if (!(window.supabase && window.supabase.createClient)){
    const ok = await loadSupabase(0);
    if (me) return;
    if (!ok) return bootFail();
  }
  if (me) return;
  try{
    sb = window.supabase.createClient(SB_URL, SB_KEY, {
      auth:{ persistSession:true, autoRefreshToken:true, detectSessionInUrl:false }
    });
  }catch(e){ return bootFail(); }
  start();
}

async function start(){
  if (me) return;
  let session = null;
  try{
    const res = await sb.auth.getSession();
    session = res && res.data && res.data.session;
  }catch(e){}
  if (me) return;
  if (!session) return renderAuth();
  await loadMe();
}

async function loadMe(){
  const { data:{ session } } = await sb.auth.getSession();
  const user = session && session.user;
  if (!user) return renderAuth();
  // 资料与积分并行取，少一次往返
  const [pRes, sRes] = await Promise.all([
    sb.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    sb.from("scores").select("*").eq("user_id", user.id).maybeSingle()
  ]);
  if (pRes.error || !pRes.data){
    root.innerHTML = `<div class="state"><div class="ico">⚠️</div><h2>读取资料失败</h2>
      <p>${esc(pRes.error ? pRes.error.message : "找不到用户资料")}</p>
      <button class="ghost" onclick="signOut()">退出登录</button></div>`;
    return;
  }
  me = pRes.data;
  if (sRes.error && missingTable(sRes.error)) scoresBroken = true;
  if (sRes.data) quizState = { ...quizState, points:sRes.data.quiz_points || 0, right:sRes.data.quiz_right || 0,
    total:sRes.data.quiz_total || 0, best:sRes.data.best_streak || 0, streak:0 };
  if (me.status === "banned") return renderBanned();
  if (me.status === "pending") return renderPending();
  xzInitHistory();
  renderApp();
}

/* 登录 */
let authMode = "in";
function renderAuth(){
  root.innerHTML = `<div class="auth-wrap"><div class="auth">
    <h1>soyorin</h1>
    <p class="sub">相册 · 动漫 · 仅供受邀成员</p>
    <div class="seg"><button id="segIn" class="${authMode==="in"?"on":""}">登录</button><button id="segUp" class="${authMode==="up"?"on":""}">注册</button></div>
    <div id="fields"></div>
    <button class="primary" id="go">${authMode==="in"?"登 录":"注 册"}</button>
    <div class="msg" id="msg"></div>
  </div></div>`;
  $("#fields").innerHTML = (authMode === "up"
      ? `<div class="field"><label>昵称</label><input type="text" id="username" placeholder="显示在照片和榜单上的名字" maxlength="16"></div>` : "") +
    `<div class="field"><label>邮箱</label><input type="email" id="email" placeholder="you@example.com"></div>
     <div class="field"><label>密码</label><input type="password" id="pwd" placeholder="至少 6 位"></div>`;
  $("#segIn").onclick = () => { authMode = "in"; renderAuth(); };
  $("#segUp").onclick = () => { authMode = "up"; renderAuth(); };
  $("#go").onclick = submitAuth;
  $("#pwd").addEventListener("keydown", e => { if (e.key === "Enter") submitAuth(); });
}
function msg(t, ok){ const m = $("#msg"); if (m){ m.textContent = t || ""; m.className = "msg" + (ok ? " ok" : ""); } }

async function submitAuth(){
  const email = ($("#email").value || "").trim();
  const pwd = ($("#pwd").value || "").trim();
  const btn = $("#go");
  if (!email || !pwd) return msg("请填写邮箱和密码");
  if (pwd.length < 6) return msg("密码至少 6 位");
  btn.disabled = true; btn.textContent = "请稍候…";
  try{
    if (authMode === "up"){
      const username = ($("#username").value || "").trim() || email.split("@")[0];
      const { data, error } = await sb.auth.signUp({ email, password:pwd, options:{ data:{ username } } });
      if (error) throw error;
      if (!data.session){ msg("注册成功，请用该账号登录", true); btn.disabled = false; btn.textContent = "注 册"; return; }
      await loadMe();
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password:pwd });
      if (error) throw error;
      await loadMe();
    }
  }catch(e){
    const m = (e && e.message) || "操作失败";
    msg(/Invalid login/i.test(m) ? "邮箱或密码不正确" : (/already registered/i.test(m) ? "这个邮箱已注册，直接登录" : m));
    btn.disabled = false; btn.textContent = authMode === "in" ? "登 录" : "注 册";
  }
}
async function signOut(){
  try{ ciStop(); }catch(e){}
  try{ muLiveStop(); }catch(e){}
  try{ await sb.auth.signOut(); }catch(e){}
  me = null; photos = []; marks = new Map(); xzHistReady = false;
  try{ history.replaceState(null, "", location.pathname + location.search); }catch(e){}
  renderAuth();
}

function renderPending(){
  root.innerHTML = `<div class="state"><div class="ico">⏳</div><h2>等待管理员通过</h2>
    <p>账号（${esc(me.username)}）已提交，通过后即可进入。<br>通过后点下面按钮刷新。</p>
    <button class="ghost" onclick="loadMe()">刷新状态</button>
    <div style="margin-top:12px"><button class="quit" onclick="signOut()">退出登录</button></div></div>`;
}
function renderBanned(){
  root.innerHTML = `<div class="state"><div class="ico">🚫</div><h2>账号已被封禁</h2>
    <p>${me.reason ? "原因：" + esc(me.reason) : "如有疑问请联系管理员。"}</p>
    <button class="ghost" onclick="signOut()">退出登录</button></div>`;
}

/* 主框架 */
function renderApp(){
  if (document.getElementById("adSheet")) closeAnimeSheet();
  root.innerHTML = `<header><div class="hd">
      <div class="logo"><i></i>soyorin</div>
      <nav>
        <button class="nav-btn ${tab==="album"?"on":""}" data-tab="album">相册</button>
        <button class="nav-btn ${tab==="anime"?"on":""}" data-tab="anime">动漫</button>
        <button class="nav-btn ${tab==="rating"?"on":""}" data-tab="rating">榜单</button>
        <button class="nav-btn ${tab==="topics"?"on":""}" data-tab="topics">专题</button>
        <button class="nav-btn ${tab==="wall"?"on":""}" data-tab="wall">聊动漫</button>
        <button class="nav-btn ${tab==="members"?"on":""}" data-tab="members">成员</button>
      </nav>
      <button class="me-chip" data-tab="members"><span class="dot" style="background:${colorOf(me.username)}">${esc(me.username.slice(0,1))}</span><b>${esc(me.username)}</b></button>
      <button class="quit" onclick="signOut()">退出</button>
    </div></header>
    <main id="main"></main>`;
  document.querySelectorAll(".nav-btn").forEach(b => {
    b.onclick = () => { goTab(b.dataset.tab); };
  });
  const chip = document.querySelector(".me-chip");
  if (chip) chip.onclick = () => { goTab("members"); };
  if (tab === "album") renderAlbum();
  else if (tab === "anime") renderAnime();
  else if (tab === "rating") renderRatingPage();
  else if (tab === "topics") renderTopics();
  else if (tab === "wall") renderWall();
  else renderMembers();
}

/* =========================================================
   相册
   ========================================================= */
/* 主相册只取「不属于任何专题」的照片；老库没有 topic 列时自动回退 */
async function albumPhotos(){
  let q = sb.from("photos")
    .select("id,url,title,owner,created_at,profiles(username)")
    .order("created_at", { ascending:false }).limit(500);
  if (topicColOk !== false) q = q.is("topic", null);
  const r = await q;
  if (r.error && /topic|42703/i.test(r.error.message || "") && topicColOk !== false){
    topicColOk = false;
    return albumPhotos();
  }
  return r;
}

/* ===================== 进站首页 ===================== */
function xzHomeLivePaint(){
  const host = document.getElementById("homeLiveCard"); if (!host) return;
  const cLive = (typeof ciLiveOf === "function") ? ciLiveOf() : null;
  const mLive = (typeof muLive !== "undefined" && muLive && muLive.state !== "stop") ? muLive : null;
  const cOn = (typeof ciOnlineCompute === "function") ? ciOnlineCompute() : { watchers:[], people:[] };
  const mOn = (typeof muLiveOnlineCompute === "function") ? muLiveOnlineCompute() : { count:1, people:[] };
  const rawPeople = (cLive && cOn.watchers && cOn.watchers.length) ? cOn.watchers : ((mOn.people && mOn.people.length) ? mOn.people : (cOn.people || []));
  const people = rawPeople.slice(0, 5);
  let kind = "idle", k = "", title = "", sub = "", goLabel = "", extra = "", shareKind = "";
  let watchC = null;
  try{ watchC = (typeof ciGetWatch === "function") ? ciGetWatch() : null; }catch(e){}
  host._xzWatchC = null;
  if (cLive){
    kind = "cinema"; k = "🎬 正在放映"; shareKind = "cinema";
    const by = cLive.ownerBy || cLive.by || userName(cLive.uid) || "某成员";
    const watching = cOn.watching || 1;
    let pos = 0; try{ pos = (typeof ciTargetPos === "function") ? ciTargetPos(cLive) : (cLive.pos || 0); }catch(e){}
    const clock = (typeof ciFmtClock === "function") ? ciFmtClock(pos) : "";
    const dur = cLive.dur ? (" / " + ciFmtClock(cLive.dur)) : "";
    title = cLive.t || cLive.bv;
    sub = by + " 发起 · " + watching + " 人正在看 · " + (cLive.state === "pause" ? "⏸ 已暂停" : ("▶ " + clock + dur));
    goLabel = "▶ 立即加入放映";
    extra = `<button type="button" class="home-live-btn" data-hl-act="cinelib">看片单</button><button type="button" class="home-live-btn share" data-hl-act="share">🔗 分享</button>`;
  } else if (mLive){
    kind = "music"; k = "🎧 正在一起听"; shareKind = "music";
    const by = mLive.by || userName(mLive.uid) || "某成员";
    const song = (mLive.song && mLive.song.t) || "当前歌曲";
    const artist = (mLive.song && mLive.song.a) || "";
    title = song;
    sub = by + " 点歌" + (artist ? " · " + artist : "") + " · " + (mLive.state === "pause" ? "⏸ 已暂停" : "同步播放中") + " · " + (mOn.count || 1) + " 人在线";
    goLabel = "▶ 立即加入一起听";
    extra = `<button type="button" class="home-live-btn" data-hl-act="music">去点歌台</button><button type="button" class="home-live-btn share" data-hl-act="share">🔗 分享</button>`;
  } else {
    k = "现在还没有人开场";
    title = watchC ? ("接着上次看《" + (watchC.t || watchC.bv) + "》") : "要不……你来开第一场？";
    sub = watchC
      ? ("上次看到 " + ((typeof ciFmtClock === "function") ? ciFmtClock(watchC.pos || 0) : "—") + " · 当前 " + (cOn.count || 1) + " 人在线，点一下继续放映")
      : ("当前 " + (cOn.count || 1) + " 人在线 · 可以开一场 B 站放映，或者放首歌大家一起听");
    goLabel = watchC ? "继续上次放映" : "开一场放映";
    extra = (watchC ? `<button type="button" class="home-live-btn" data-hl-act="openCinema">＋ 新开一场</button>` : "") + `<button type="button" class="home-live-btn" data-hl-act="music">去点歌/一起听</button>`;
    host._xzWatchC = watchC || null;
  }
  const sig = [kind, cLive && cLive.sid, cLive && cLive.rev, cLive && cLive.state, mLive && mLive.sid, mLive && mLive.state, title, sub, watchC && watchC.bv, watchC && watchC.pos, people.map(p => (p && (p.name || p.username)) || "").join(",")].join("|");
  if (host.dataset.sig === sig && host.innerHTML) return;
  host.dataset.sig = sig;
  host.className = "home-live-card" + (kind !== "idle" ? " liveon" : "");
  const ppl = people.length ? `<span class="home-live-people">${people.map(p => { const nm = String((p && (p.name || p.username)) || "某成员"); const uid = String((p && p.uid) || ""); return `<button type="button" class="home-live-person" data-hl-uid="${esc(uid)}" data-hl-name="${esc(nm)}" title="查看 ${esc(nm)} 的主页"><i style="background:${colorOf(nm.slice(0, 1))}">${esc(nm.slice(0, 1))}</i></button>`; }).join("")}</span>` : "";
  host.innerHTML = `<i class="home-live-dot"></i><div class="home-live-body"><span class="home-live-k">${k}</span><b class="home-live-t">${esc(title)}</b><span class="home-live-sub">${esc(sub)}</span></div><div class="home-live-acts">${ppl}<button type="button" class="home-live-btn go" data-hl-act="join">${goLabel}</button>${extra}</div>`;
  host.querySelectorAll("[data-hl-act]").forEach(b => {
    b.onclick = () => {
      const act = b.dataset.hlAct;
      if (act === "join"){
        if (kind === "cinema" && ciLiveOf()){ ciGoWatch(); }
        else if (kind === "music" && muLive && muLive.state !== "stop"){
          if (!muLiveFollow) muLiveJoin();
          goTab("musicroom");
        } else if (kind === "idle" && host._xzWatchC){
          const w = host._xzWatchC;
          goTab("cinema");
          setTimeout(() => { try{ ciStartShow({ bv:w.bv, page:w.page || 1, t:w.t || ("B站视频 · " + w.bv), a:"哔哩哔哩", cover:w.cover || "", dur:0 }, { pos:w.pos || 0 }); }catch(e){} }, 260);
        } else {
          goTab("cinema");
          setTimeout(() => { const q = document.getElementById("ciQ"); if (q) q.focus(); }, 220);
        }
      } else if (act === "openCinema"){
        goTab("cinema");
        setTimeout(() => { const q = document.getElementById("ciQ"); if (q) q.focus(); }, 220);
      } else if (act === "cinelib"){ goTab("cinelib"); }
      else if (act === "music"){ goTab("music"); }
      else if (act === "share" && shareKind){ try{ xzShareRoom(shareKind); }catch(e){} }
    };
  });
  host.querySelectorAll("[data-hl-uid]").forEach(b => {
    b.onclick = (e) => {
      e.stopPropagation();
      const uid = b.dataset.hlUid, name = b.dataset.hlName || "成员";
      if (!uid) return;
      try{ openMember({ id:uid, username:name }); }catch(err){ toast("成员主页暂时打不开"); }
    };
  });
}

async function renderHome(){
  const now = new Date();
  const wk = "日一二三四五六"[now.getDay()];
  const hm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const h = now.getHours();
  const greet = h < 5 ? "还没睡吗" : h < 9 ? "早上好" : h < 12 ? "上午好" : h < 14 ? "午安" : h < 19 ? "下午好" : "晚上好";
  const tiles = [
    ["album", "相册", "社交 · 照片墙", "相册"],
    ["anime", "动漫库", `${ANIME.length} 部 · 追番与评分`, "动漫"],
    ["topics", "殿堂", "动漫 · TOP10 名人堂年度奖", "殿堂"],
    ["music", "音乐", "点歌台 · 一起听", "音乐"],
    ["english", "英语", "学习 · 单词本 · 六级词 · MyGO 专区", "学习"],
    ["ansy", "爱素文区", "千早爱音 × 长崎素世 · 小说漫画同人", "爱素"]
  ];
  const tileIcon = { "相册":"album", "动漫":"anime", "殿堂":"topics", "音乐":"music", "学习":"english", "爱素":"ansy" };
  const muDolls = [
    ["assets/img/mj-oblivionis.webp", 1200, 626, "Oblivionis · 忘却", "红丝绒王座与烛火"],
    ["assets/img/mj-masquerade.webp", 1200, 800, "Ave Mujica · 假面舞会", "五幕人偶剧开幕"],
    ["assets/img/mj-mirror.webp", 554, 1200, "Oblivionis × Doloris", "镜前 · 假面妆造"],
    ["assets/img/mj-doloris-star.webp", 1080, 1920, "Doloris · 星瞳", "假面之下的凝视"],
    ["assets/img/mj-oblivionis-day.webp", 2622, 1530, "Oblivionis · 晴空", "假面之外的白昼"],
    ["assets/img/mj-doloris-lake.webp", 1241, 1555, "Doloris · 悲湖", "黑礼帽与玫瑰"],
    ["assets/img/mj-timoris-amoris.webp", 895, 1080, "Timoris × Amoris", "提线人偶的夜谈"],
    ["assets/img/mj-timoris-oath.webp", 896, 1152, "Timoris · 恐惧", "红幕前的剑誓"]
  ];
  window.__muDolls = muDolls;
  const mygoArts = [
    ["assets/img/mygo-gallery-01.webp", 1200, 813, "五人的餐桌", "MyGO!!!!! 全员 · 暖光午后", "group"],
    ["assets/img/mygo-gallery-02.webp", 1765, 1000, "星海之下", "爱音 × 素世 · 蓝色星光", "duo"],
    ["assets/img/mygo-gallery-03.webp", 1260, 709, "五人社员名册", "Soyo / Tomori / Anon / Taki / Rana", "group"],
    ["assets/img/mygo-gallery-04.webp", 1088, 608, "家庭餐厅的日常", "动画名场面 · 五个人，一桌甜点", "group"],
    ["assets/img/mygo-gallery-05.webp", 1200, 794, "樱花树下", "千早爱音 · Pink Season", "solo"],
    ["assets/img/mygo-gallery-06.webp", 1200, 689, "羽翼与白裙", "长崎素世 · Feather Heaven", "solo"],
    ["https://aka.doubaocdn.com/s/YbxteUsc72", 1216, 832, "水中的心形", "爱音 × 素世 · 白纱与晴空", "duo"],
    ["https://aka.doubaocdn.com/s/1garCiONzm", 1920, 1629, "一生的约定", "爱音 × 素世 · 和服拼贴", "duo"],
    ["assets/img/mygo-gallery-09.webp", 972, 665, "凑近一点", "五人合照 · 镜头里的笑脸", "group"],
    ["https://aka.doubaocdn.com/s/jn1YYRWM7j", 1664, 1920, "新年快乐", "爱音 × 素世 · 冬日围巾", "duo"],
    ["https://aka.doubaocdn.com/s/4m2l8kOX61", 1522, 2288, "蓝天与阶梯", "千早爱音 · 晴空独照", "solo"],
    ["https://aka.doubaocdn.com/s/9AbPNVnM6p", 832, 1216, "靠得太近", "黑发与白发 · 午后小憩", "duo"],
    ["https://aka.doubaocdn.com/s/mxOaZ05Wcl", 832, 1216, "一起看书", "爱音 × 素世 · 眼镜与电脑", "duo"],
    ["https://aka.doubaocdn.com/s/tkFfE8ZRjo", 832, 1216, "蝶与花冠", "双人侧颜 · 蝶翼与白玫瑰", "duo"],
    ["https://aka.doubaocdn.com/s/cbkCcDwohj", 1200, 822, "女仆与爱心", "长崎素世 · 「また来てね♡」", "solo"],
    ["https://aka.doubaocdn.com/s/bcUJSXUk6k", 1314, 2600, "雪地张开双臂", "千早爱音 · 雪国晴日", "solo"],
    ["https://aka.doubaocdn.com/s/gBos97jg2H", 1064, 1555, "猫系女仆", "长崎素世 · 自拍时刻", "solo"],
    ["https://aka.doubaocdn.com/s/MnYz2pbvRo", 960, 1358, "生日快乐", "爱音 × 素世 · 生日贺图", "duo"],
    ["https://aka.doubaocdn.com/s/AIZZgdkTPi", 1969, 2690, "万圣节涂鸦", "魔女与猫耳 · 手绘草稿", "duo"],
    ["https://aka.doubaocdn.com/s/yfhU6mFdlY", 1324, 1649, "雪地里的雪人", "爱音 × 素世 · 冬日参拜", "duo"]
  ];
  window.__mygoArts = mygoArts;
  const mygoCatDefs = [["all", "全部"], ["group", "全员"], ["duo", "双人回忆"], ["solo", "个人写真"]];
  const mygoCatCount = k => k === "all" ? mygoArts.length : mygoArts.filter(a => a[5] === k).length;
  const MYGO_FB = "assets/img/mygo-fallback.webp";
  const mygoCard = i => {
    const [src, w, h, n, c, cat] = mygoArts[i];
    return `
        <figure class="mygo-card" data-mygo-i="${i}" data-cat="${cat}" style="--ar:${(w / h).toFixed(4)}" tabindex="0" role="button" aria-label="查看原图：${esc(n)}">
          <div class="mygo-pic">
            <img src="${src}" width="${w}" height="${h}" alt="${esc(n)}" loading="lazy" decoding="async" data-xz-fb="1" onerror="this.onerror=null;this.src='${MYGO_FB}'">
            <span class="mygo-zoom" aria-hidden="true">⤢ 原图</span>
          </div>
          <figcaption><span class="mygo-no">${String(i + 1).padStart(2, "0")}</span><span class="mygo-tx"><b>${esc(n)}</b><span>${esc(c)}</span></span></figcaption>
        </figure>`;
  };
  const mygoHeroIdx = [0, 8, 2, 3];
  const mygoHeroSlides = mygoHeroIdx.map((ai, k) => {
    const [src, w, h, n, c] = mygoArts[ai];
    return `<figure class="mygo-hero-slide${k === 0 ? " on" : ""}" data-mygo-i="${ai}"><img src="${src}" width="${w}" height="${h}" alt="${esc(n)} · ${esc(c)}" loading="lazy" decoding="async" data-xz-fb="1" onerror="this.onerror=null;this.src='${MYGO_FB}'"></figure>`;
  }).join("");
  const mygoHeroDots = mygoHeroIdx.map((_, k) => `<button type="button" class="mygo-hero-dot${k === 0 ? " on" : ""}" data-mygo-dot="${k}" aria-label="第 ${k + 1} 张主视觉"></button>`).join("");
  const muCard = i => {
    const [src, w, h, n, c] = muDolls[i];
    return `
        <figure class="mu-doll-card" data-mu-i="${i}" style="--ar:${(w / h).toFixed(4)}" tabindex="0" role="button" aria-label="查看原图：${esc(n)}">
          <div class="mu-doll-pic">
            <img src="${src}" width="${w}" height="${h}" alt="${esc(n)}" loading="${i < 2 ? "eager" : "lazy"}" decoding="async">
            <span class="mu-doll-zoom" aria-hidden="true">⤢ 原图</span>
          </div>
          <figcaption><span class="mu-doll-no">${String(i + 1).padStart(2, "0")}</span><span class="mu-doll-tx"><b>${esc(n)}</b><span>${esc(c)}</span></span></figcaption>
        </figure>`;
  };
  $("#main").innerHTML = `
    <div class="home-hero">
      <div class="home-glow"></div>
      <div class="home-hero-top"><span class="hh-crest">${siteSkin === "mygo" ? "MYGO!!!!!" : "SOYORIN"}</span><span class="home-date">${now.getMonth() + 1}月${now.getDate()}日 周${wk} · ${hm}</span></div>
      <h2 class="serif">${greet}，${esc(me.username)}</h2>
      <p class="home-sub">${siteSkin === "mygo" ? "迷子でも、一緒に奏でよう · 社交 / 动漫 / 音乐 / 学习都在这里" : "社交 · 动漫 · 音乐 · 学习，四个板块都在这里"}</p>
      ${siteSkin === "mygo" ? `<div class="home-cta" role="group" aria-label="今晚怎么玩"><button type="button" class="home-cta-btn home-cta-primary" data-go="cinema">▶ 开一场</button><button type="button" class="home-cta-btn" data-go="music">♪ 去点歌</button></div>` : ""}
      <div class="home-stats">
        <div><b id="hsPhoto">—</b><span>张照片</span></div>
        <div><b>${ANIME.length}</b><span>部番剧</span></div>
        <div><b id="hsDay">—</b><span>人已签</span></div>
      </div>
      <div class="home-hero-art">
        <img class="hero-art-mj" src="assets/img/mj-masquerade.webp" width="1200" height="800" alt="Ave Mujica 假面舞会" decoding="async">
        <div class="hero-art-mygo" id="mygoHero" aria-label="MyGO!!!!! 春日相册主视觉">
          ${mygoHeroSlides}
          <div class="mygo-hero-dots">${mygoHeroDots}</div>
        </div>
      </div>
    </div>
    <div id="homeLiveCard" class="home-live-card"></div>
        <div id="homeAnimeCard" class="home-anime-card"></div>
    <div class="home-tiles">${tiles.map(([k, t, d, ic, wide]) => `
      <div class="ht${wide ? " ht-wide" : ""}" data-go="${k}"><span class="ht-ic">${XZ_ICONS[tileIcon[ic]] || ""}</span><b>${t}</b><span class="ht-d">${d}</span></div>`).join("")}
    </div>
    <section class="mu-doll-gallery" aria-label="Ave Mujica 假面人偶剧场">
      <div class="mu-doll-hd">
        <div class="mu-doll-hd-l"><b>假面人偶剧场</b><span>暗夜美术馆 · 8 幅全幅展陈 · 不裁剪</span></div>
        <button class="mu-doll-play" id="muDollPlay" type="button">⛶ 全屏看展</button>
      </div>
      <div class="mu-doll-grid" id="muDollGrid">${muDolls.map((_, i) => muCard(i)).join("")}</div>
    </section>
    <section class="mygo-gallery" aria-label="MyGO!!!!! 春日相册">
      <div class="mygo-hd">
        <div class="mygo-hd-l"><b>MyGO!!!!! 春日相册</b><span>迷子们的乐队手账 · 20 幅全幅展陈 · 不裁剪 · 点击看原图</span></div>
        <div class="mygo-cats" id="mygoCats" role="tablist" aria-label="相册分类">
          ${mygoCatDefs.map(([k, t]) => `<button type="button" data-mygo-cat="${k}" class="${k === "all" ? "on" : ""}" role="tab" aria-selected="${k === "all"}">${t}<em>${mygoCatCount(k)}</em></button>`).join("")}
        </div>
        <button class="mygo-play" id="mygoPlay" type="button">⛶ 全屏看展</button>
      </div>
      <div class="mygo-grid" id="mygoGrid">${mygoArts.map((_, i) => mygoCard(i)).join("")}</div>
    </section>
    <div class="home-desktop-cols">
      <div class="home-col home-col-a"><div id="dailySec"></div><div id="siteSec"></div></div>
      <div class="home-col home-col-b"><div id="fortuneSec"></div><div id="ckSec"></div><div id="photoSec"></div><div id="hallMini"></div></div>
    </div>
    <div class="home-foot">${siteSkin === "mygo" ? "soyorin · 五个迷子与她们的春日乐队" : "soyorin · 只给这几个人看的地方"}</div>`;

  if (typeof arrangeMuGallery === "function") arrangeMuGallery();
  if (typeof window.initMygoHome === "function") window.initMygoHome();
  $("#main").querySelectorAll("[data-go]").forEach(el => el.onclick = () => {
    goTab(el.dataset.go);
  });

  drawHomeDaily();
  drawHomeSites();
  if (typeof drawFortune === "function") drawFortune();
  drawCheckin();
  drawHomeHall();
  xzHomeLivePaint();
  if (window.__xzHomeLiveT){ clearInterval(window.__xzHomeLiveT); window.__xzHomeLiveT = null; }
  window.__xzHomeLiveT = setInterval(() => {
    if (tab === "home" && document.getElementById("homeLiveCard")) xzHomeLivePaint();
    else { clearInterval(window.__xzHomeLiveT); window.__xzHomeLiveT = null; }
  }, (typeof xzPerfLite !== "undefined" && xzPerfLite) ? 4000 : 1500);

  const r = await albumPhotos().catch(() => ({ data:null }));
  if (!document.getElementById("photoSec")) return;
  photos = (r && r.data) || photos || [];
  drawHomePhotos();
  const c = document.getElementById("hsPhoto"); if (c) c.textContent = photos.length;
}

let homeDailyIdx = 0;
function homeDailyPool(){
  return ANIME.filter(a => a.cover && a.s && a.b > 0 && a.b <= 220 && a.y >= 1990);
}
function drawHomeDaily(shuffle){
  const host = document.getElementById("dailySec");
  if (!host) return;
  const pool = homeDailyPool();
  if (!pool.length){ host.innerHTML = ""; return; }
  const now = new Date();
  if (shuffle){
    const step = 1 + Math.floor(Math.random() * Math.max(1, pool.length - 1));
    homeDailyIdx = (homeDailyIdx + step) % pool.length;
  } else {
    const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    homeDailyIdx = seed % pool.length;
  }
  const a = pool[homeDailyIdx % pool.length];
  const typeName = a.f === "Movie" ? "剧场版" : a.f === "Special" ? "特别篇" : a.f;
  const sub = `${a.y || "年份未知"} · ${typeName || "动画"}${a.e ? " · " + a.e + " 集" : ""}`;
  host.innerHTML = `<div class="home-sec"><div class="dy-hd"><b>今日一番</b><span class="more" id="dailyShuffle">换一部 ↻</span></div>
    <div class="home-daily" id="dailyCard" role="button" tabindex="0" aria-label="查看今日推荐：${esc(a.zh || a.t)}">
      <div class="hd-cover"><span>✿</span>${a.cover ? `<img src="${esc(a.cover)}" width="70" height="98" alt="" loading="lazy" onerror="this.style.display='none'">` : ""}</div>
      <div class="hd-info"><span class="hd-eyebrow">TODAY'S PICK · ${now.getMonth() + 1}月${now.getDate()}日</span>
        <b>${esc(a.zh || a.t)}</b><p>${esc(a.t)}</p>
        <div class="hd-tags"><span>★ ${a.s.toFixed(2)}</span><span>${esc(sub)}</span></div>
        <span class="hd-go">查看详情 →</span></div>
      <div class="hd-side"><b>#${a.b || "—"}</b><span>BANGUMI RANK</span></div>
    </div></div>`;
  const card = document.getElementById("dailyCard");
  if (card){
    card.onclick = () => openAnimeSheet(a.r);
    card.onkeydown = e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); openAnimeSheet(a.r); } };
  }
  const sh = document.getElementById("dailyShuffle");
  if (sh) sh.onclick = e => { e.stopPropagation(); drawHomeDaily(true); };
}

let homeSiteAll = false;

function drawHomeSites(){
  const host = document.getElementById("siteSec");
  if (!host) return;
  const watchOk = SITES.filter(s => s.t === "观看" && s.ok);
  const watchNo = SITES.filter(s => s.t === "观看" && !s.ok);
  const info = SITES.filter(s => s.t !== "观看");
  const shown = homeSiteAll ? watchOk.concat(watchNo) : watchOk;
  const shownInfo = homeSiteAll ? info : info.filter(s => s.ok);
  host.innerHTML = `<div class="home-sec">
    <div class="dy-hd"><b>资源导航</b><span class="more" id="siteToggle">${homeSiteAll ? "收起" : "展开全部"}</span></div>
    <div class="st-legend">✓ 国内网络实测可直连 · 其余需代理 · 第三方站仅作索引，版权归原方</div>
    <div class="st-grid">${shown.map(s => `
      <a class="st${s.ok ? "" : " off"}" href="${esc(s.u)}" target="_blank" rel="noopener">
        <div class="st-top"><b>${esc(s.n)}</b><span class="st-tag${s.ok ? " ok" : ""}">${esc(s.tag || "")}</span></div>
        <p>${esc(s.d)}</p>
      </a>`).join("")}</div>
    <div class="st-row">${shownInfo.map(s => `<a class="st-pill" href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.n)}</a>`).join("")}</div>
  </div>`;
  const tg = document.getElementById("siteToggle");
  if (tg) tg.onclick = () => { homeSiteAll = !homeSiteAll; drawHomeSites(); };
}

function drawHomePhotos(){
  const host = document.getElementById("photoSec");
  if (!host) return;
  const list = photos.slice().sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || ""))).slice(0, 6);
  if (!list.length){
    host.innerHTML = `<div class="home-sec"><div class="dy-hd"><b>最近照片</b><span>还没有上传</span></div>
      <div class="hint" style="margin:0">相册还空着，去「相册」传第一张。</div></div>`;
    return;
  }
  host.innerHTML = `<div class="home-sec">
    <div class="dy-hd"><b>最近照片</b><span class="more" id="goAlbum">全部 ${photos.length} 张 →</span></div>
    <div class="hp-grid">${list.map(p => `
      <div class="hp-i" data-pid="${p.id}"><img src="${esc(p.url)}" width="300" height="300" alt="" loading="lazy">
        <span class="hp-m">${esc(((p.profiles && p.profiles.username) || "成员").slice(0, 1))}</span></div>`).join("")}
    </div></div>`;
  const go = document.getElementById("goAlbum");
  if (go) go.onclick = () => { goTab("album"); };
  host.querySelectorAll("[data-pid]").forEach(el => el.onclick = () => openPhoto(el.dataset.pid));
}

function drawHomeHall(){
  const host = document.getElementById("hallMini");
  if (!host || !ANIME.length) return;
  const pick = top10Pick().slice(0, 3);
  host.innerHTML = `<div class="home-sec">
    <div class="dy-hd"><b>殿堂</b><span class="more" id="goHall">TOP10 · 名人堂 →</span></div>
    <div class="hm-card" id="hallCard">
      <div class="hm-covers">${pick.map(a => a.cover ? `<img src="${esc(a.cover)}" width="24" height="34" alt="" loading="lazy">` : `<span></span>`).join("")}</div>
      <div class="hm-b"><b class="serif">最伟大的十部</b><span>${esc(pick[0].zh || pick[0].t)} · ${pick[0].s.toFixed(2)} 分领衔</span></div>
    </div>
    <div class="hm-row">
      <div class="hm-pill" data-hall="t10">🏆 十部榜单</div>
      <div class="hm-pill" data-hall="award">🎬 年度评选</div>
      <div class="hm-pill" data-hall="hof">✦ 名人堂</div>
    </div></div>`;
  const go = () => { goTab("topics"); };
  const gc = document.getElementById("goHall"); if (gc) gc.onclick = go;
  const hc = document.getElementById("hallCard"); if (hc) hc.onclick = go;
  host.querySelectorAll("[data-hall]").forEach(el => el.onclick = go);
}

let albumMode = "group";   // group 按成员 / hot 人气 / mine 我的
let albumQ = "";

async function renderAlbum(){
  $("#main").innerHTML = `<div class="topbar">
      <div><h2>相册</h2><p class="cnt" id="cnt">加载中…</p></div>
      <button class="upload-btn" id="upBtn">上传照片</button>
      <input type="file" id="file" accept="image/*" multiple style="display:none">
    </div>
    <div id="ckSec"></div>
    <div id="hotSec"></div>
    <div class="album-bar">
      ${[["group","按成员"],["hot","人气"],["mine","我的"]].map(([k,t]) =>
        `<button class="chip ${albumMode===k?"on":""}" data-mode="${k}">${t}</button>`).join("")}
      <input class="album-search" id="aqq" placeholder="搜标题 / 成员" value="${esc(albumQ)}">
    </div>
    <div id="albumBody">${'<div class="skeleton" style="aspect-ratio:2.2/1;border-radius:16px;margin-bottom:10px"></div>'.repeat(2)}</div>`;

  const [{ data, error }] = await Promise.all([albumPhotos(), ensureLikes()]);

  if (!document.getElementById("albumBody")) return;
  if (error){
    $("#albumBody").innerHTML = errBox("照片没加载出来", error.message, "album");
    bindRetry($("#albumBody"));
    return;
  }
  photos = data || [];
  const cntEl = $("#cnt"); if (!cntEl) return;
  cntEl.textContent = photos.length ? `共 ${photos.length} 张 · ${new Set(photos.map(p => p.owner)).size} 位成员` : "";
  drawRank(); drawCheckin();
  drawAlbum();
  $("#upBtn").onclick = () => $("#file").click();
  $("#file").onchange = handleFiles;
  document.querySelectorAll("[data-mode]").forEach(b => {
    b.onclick = () => { albumMode = b.dataset.mode; renderAlbum(); };
  });
  const qq = $("#aqq");
  if (qq){
    let qTimer = null;
    qq.oninput = () => {
      clearTimeout(qTimer);
      qTimer = setTimeout(() => { albumQ = qq.value; drawAlbum(); }, 130);
    };
  }
}

/* 照片人气榜 TOP10 */
function rankList(){
  return photos
    .map(p => ({ p, lk: likeCnt.get("photo:" + p.id) || 0 }))
    .filter(x => x.lk > 0)
    .sort((a, b) => b.lk - a.lk || String(b.p.created_at || "").localeCompare(String(a.p.created_at || "")))
    .slice(0, 10);
}

function drawRank(){
  const host = $("#hotSec");
  if (!host) return;
  const top = rankList();
  if (!top.length){
    host.innerHTML = likesBroken
      ? `<div class="hint" style="margin:0">照片爱心榜还没启用：去 Supabase 跑一次建 <b>likes</b> 表的脚本就会出现。</div>`
      : `<div class="hint" style="margin:0"><b>照片人气榜</b>还空着。点开任意一张照片，按一下 ♡，这里就会排出大家最喜欢的前十张。</div>`;
    return;
  }
  const name = p => (p.profiles && p.profiles.username) || "成员";
  const top3 = top.slice(0, 3).map((x, i) => `<div class="t3 g${i+1}" data-pid="${x.p.id}">
      <img src="${esc(x.p.url)}" width="300" height="336" alt="" loading="lazy">
      <span class="t3-no">NO.${i+1}</span>
      <span class="t3-lk">❤ ${x.lk}</span>
      <div class="t3-info"><b>${esc(name(x.p))}</b><span>${esc(x.p.title || "未命名")}</span></div>
    </div>`).join("");
  const rest = top.slice(3).map((x, i) => `<div class="mini" data-pid="${x.p.id}">
      <img src="${esc(x.p.url)}" width="300" height="300" alt="" loading="lazy">
      <span>${i+4}</span><i>❤ ${x.lk}</i></div>`).join("");
  host.innerHTML = `<div class="hot-sec">
      <div class="hot-hd"><h3>照片人气榜</h3><p>按爱心数 · 前十</p></div>
      <div class="top3">${top3}</div>
      ${rest ? `<div class="mini-strip">${rest}</div>` : ""}
    </div>`;
  host.querySelectorAll("[data-pid]").forEach(n => n.onclick = () => openPhoto(n.dataset.pid));
}

/* 按成员分组，每人先显示 8 张 */
let albumOpen = {};

function drawAlbum(){
  const body = $("#albumBody");
  if (!body) return;
  const kw = albumQ.trim().toLowerCase();
  const list = photos.filter(p => {
    const nm = (p.profiles && p.profiles.username) || "成员";
    const okQ = !kw || String(p.title || "").toLowerCase().includes(kw) || nm.toLowerCase().includes(kw);
    const okM = albumMode !== "mine" || p.owner === me.id;
    return okQ && okM;
  });

  if (!list.length){
    body.innerHTML = `<div class="empty">${photos.length
      ? "没有匹配的照片"
      : "还没有照片<br>点右上角「上传照片」放第一张"}</div>`;
    return;
  }

  const heart = p => { const n = likeCnt.get("photo:" + p.id) || 0; return n ? `<span class="ph-like">❤ ${n}</span>` : ""; };

  // 人气 / 我的：平铺网格
  if (albumMode !== "group"){
    const sorted = albumMode === "hot"
      ? list.slice().sort((a, b) => (likeCnt.get("photo:" + b.id) || 0) - (likeCnt.get("photo:" + a.id) || 0))
      : list;
    body.innerHTML = `<div class="grid g4">${sorted.map(p => `<div class="ph" data-id="${p.id}">
        <img src="${esc(p.url)}" width="300" height="300" alt="" loading="lazy">${heart(p)}</div>`).join("")}</div>`;
    body.querySelectorAll(".ph").forEach(n => n.onclick = () => openPhoto(n.dataset.id));
    return;
  }

  const map = new Map();
  list.forEach(p => {
    if (!map.has(p.owner)) map.set(p.owner, { id:p.owner, name:(p.profiles && p.profiles.username) || "成员", list:[] });
    map.get(p.owner).list.push(p);
  });
  const groups = [...map.values()].sort((a, b) =>
    (b.id === me.id) - (a.id === me.id) ||
    (b.list[0].created_at || "").localeCompare(a.list[0].created_at || ""));

  body.innerHTML = groups.map(g => {
    const open = !!albumOpen[g.id];
    const show = open ? g.list : g.list.slice(0, 8);
    const cells = show.map(p => `<div class="ph" data-id="${p.id}">
        <img src="${esc(p.url)}" width="300" height="300" alt="" loading="lazy">${heart(p)}</div>`).join("");
    return `<div class="who-sec">
      <div class="who-hd">
        <div class="avatar" style="background:${colorOf(g.name)}">${esc(g.name.slice(0,1))}</div>
        <div class="who-t">
          <b>${esc(g.name)}</b>${g.id === me.id ? '<span class="badge active">我</span>' : ""}
          <span class="who-sub">${g.list.length} 张 · 最近 ${when(g.list[0].created_at)}</span>
        </div>
      </div>
      <div class="grid g4">${cells}</div>
      ${g.list.length > 8 ? `<button class="more-btn" data-more="${g.id}">${open ? "收起" : `展开全部 ${g.list.length} 张`}</button>` : ""}
    </div>`;
  }).join("");

  body.querySelectorAll(".ph").forEach(n => n.onclick = () => openPhoto(n.dataset.id));
  body.querySelectorAll("[data-more]").forEach(b => {
    b.onclick = () => { albumOpen[b.dataset.more] = !albumOpen[b.dataset.more]; drawAlbum(); };
  });
}

async function handleFiles(e, topic){
  const files = [...(e.target.files || [])];
  if (!files.length) return;
  const btn = $("#upBtn") || $("#tpUp");
  const label = topic ? "往这个专题传照片" : "上传照片";
  if (btn){ btn.disabled = true; btn.textContent = `上传中 0/${files.length}`; }
  let ok = 0, fail = 0, lastErr = "";
  for (let i = 0; i < files.length; i++){
    if (btn) btn.textContent = `上传中 ${i+1}/${files.length}`;
    try{
      const blob = await compress(files[i]);
      const path = `${me.id}/${Date.now()}-${Math.random().toString(36).slice(2,7)}.jpg`;
      const up = await sb.storage.from("photos").upload(path, blob, { contentType:"image/jpeg" });
      if (up.error) throw up.error;
      const pub = sb.storage.from("photos").getPublicUrl(path);
      const row = {
        owner: me.id, storage_path: path, url: pub.data.publicUrl,
        title: files[i].name.replace(/\.[^.]+$/, "")
      };
      if (topic) row.topic = topic;
      const ins = await sb.from("photos").insert(row);
      if (ins.error) throw ins.error;
      ok++;
    }catch(err){
      // v73：批量上传里某一张失败（弱网/坏图）不打断整批，接着传下一张，最后一起报数
      fail++; lastErr = (err && err.message) || String(err);
    }
  }
  if (btn){ btn.disabled = false; btn.textContent = label; }
  e.target.value = "";
  if (ok){
    toast(fail ? `已上传 ${ok} 张 · 失败 ${fail} 张${/Failed to fetch|network/i.test(lastErr) ? "（网络不稳，可再选一次补传剩下的）" : ""}` : `已上传 ${ok} 张`);
    if (topic) openTopic(topic); else renderAlbum();
  } else if (files.length){
    toast(/Failed to fetch|network/i.test(lastErr) ? "网络不稳，这次一张都没传上去，稍后再试" : "上传失败：" + (lastErr || "未知原因").slice(0, 40));
  }
}

/* =========================================================
   社交数据：看过标记 / 留言 / 积分
   ========================================================= */
function ratingOf(rank){ return ratingAgg.get(rank) || null; }
function myRating(rank){ return myRatings.get(rank) || 0; }

async function loadRatings(force){
  if (ratingsReady && !force) return;
  const { data, error } = await sb.from("ratings")
    .select("user_id,anime_rank,score,profiles(username)").limit(20000);
  if (error){ if (missingTable(error)) ratingBroken = true; return; }
  ratings = data || [];
  myRatings = new Map(); ratingAgg = new Map();
  ratings.forEach(r => {
    if (r.user_id === me.id) myRatings.set(r.anime_rank, r.score);
    const g = ratingAgg.get(r.anime_rank) || { sum:0, n:0, list:[] };
    g.sum += r.score; g.n += 1;
    g.list.push({ name:(r.profiles && r.profiles.username) || "成员", score: r.score });
    ratingAgg.set(r.anime_rank, g);
  });
  ratingsReady = true;
}

async function setRating(rank, score){
  if (ratingBroken) return toast("评分功能还没启用（需要跑一次 SQL）");
  const prev = myRatings.get(rank) || 0;
  myRatings.set(rank, score);
  // 本地聚合同步
  const g = ratingAgg.get(rank) || { sum:0, n:0, list:[] };
  const idx = g.list.findIndex(x => x.name === me.username);
  if (prev){ g.sum += score - prev; if (idx >= 0) g.list[idx].score = score; }
  else { g.sum += score; g.n += 1; g.list.push({ name: me.username, score }); }
  ratingAgg.set(rank, g);

  const { error } = await sb.from("ratings")
    .upsert({ user_id: me.id, anime_rank: rank, score, updated_at: new Date().toISOString() },
            { onConflict:"user_id,anime_rank" });
  if (error){
    if (missingTable(error)){ ratingBroken = true; toast("评分功能还没启用"); }
    else toast("评分失败：" + error.message);
    if (prev) myRatings.set(rank, prev); else myRatings.delete(rank);
    return;
  }
  toast(prev ? `改成 ${score} 分了` : `打了 ${score} 分`);
}

async function loadSocial(force){
  if (socialReady && !force) return;
  const [m, c] = await Promise.all([
    sb.from("marks").select("anime_rank,user_id,profiles(username)").limit(5000),
    sb.from("comments").select("anime_rank").limit(8000)
  ]);
  if (m.error && missingTable(m.error)) socialBroken = true;
  if (!socialBroken){
    marks = new Map(); markPeople = {}; cmtCount = {};
    (m.data || []).forEach(x => {
      if (x.user_id === me.id) marks.set(x.anime_rank, true);
      (markPeople[x.anime_rank] = markPeople[x.anime_rank] || []).push((x.profiles && x.profiles.username) || "成员");
    });
    (c.data || []).forEach(x => { cmtCount[x.anime_rank] = (cmtCount[x.anime_rank] || 0) + 1; });
    socialReady = true;
  }
}

async function saveScore(){
  if (scoresBroken || !me) return;
  const payload = {
    user_id: me.id, quiz_points: quizState.points, quiz_right: quizState.right,
    quiz_total: quizState.total, best_streak: quizState.best, updated_at: new Date().toISOString()
  };
  const { error } = await sb.from("scores").upsert(payload);
  if (error && missingTable(error)) scoresBroken = true;
}

async function toggleMark(rank, force){
  if (socialBroken) return toast("标记功能还没初始化");
  const on = marks.get(rank) === true;
  const next = force === undefined ? !on : force;
  if (next === on) return;
  if (next){
    marks.set(rank, true);
    if (!markPeople[rank]) markPeople[rank] = [];
    markPeople[rank].push(me.username);
    const { error } = await sb.from("marks").insert({ user_id: me.id, anime_rank: rank });
    if (error && !/duplicate/i.test(error.message || "")) { marks.delete(rank); toast("标记失败：" + error.message); if (missingTable(error)) socialBroken = true; return; }
  } else {
    marks.delete(rank);
    markPeople[rank] = (markPeople[rank] || []).filter(n => n !== me.username);
    const { error } = await sb.from("marks").delete().eq("user_id", me.id).eq("anime_rank", rank);
    if (error && missingTable(error)) socialBroken = true;
  }
  drawAnime();
  if (activeAnime && activeAnime.r === rank) openAnimeSheet(rank);
}

/* =========================================================
   动漫
   ========================================================= */
function renderAnime(){
  $("#main").innerHTML = `
    <div class="sec">
      <div class="sec-hd"><h3>动画资料库</h3><p>Bangumi 评分前 500 + 热门人气补充 · 共 ${ANIME.length} 部 · 可按具体年份筛选</p></div>
      <div class="toolbar">
        <div class="tb-row">
          <div class="anime-search"><span class="as-ic">${XZ_SEARCH_SVG}</span><input class="input" id="aq" placeholder="搜索片名（中文 / 日文原名）" value="${esc(animeState.q)}"></div>
          <div class="anime-filters">
            <label class="af"><span>年份</span><select class="input" id="ayear">
              <option value="all" ${animeState.year==="all"?"selected":""}>全部年份</option>
              ${ANIME_YEARS.map(it => `<option value="${it.y}" ${String(animeState.year)===String(it.y)?"selected":""}>${it.y ? it.y + " 年" : "年份未知"}（${it.n} 部）</option>`).join("")}
            </select></label>
            <label class="af"><span>类型</span><select class="input" id="atype">
              <option value="all">全部类型</option>
              ${["TV","Movie","OVA","ONA","Special"].map(t => `<option value="${t}" ${animeState.type===t?"selected":""}>${t==="Movie"?"剧场版":t==="Special"?"特别篇":t}</option>`).join("")}
            </select></label>
            <label class="af"><span>排序</span><select class="input" id="asort">
              <option value="rank" ${animeState.sort==="rank"?"selected":""}>按排名</option>
              <option value="score" ${animeState.sort==="score"?"selected":""}>按评分</option>
              <option value="year" ${animeState.sort==="year"?"selected":""}>按年份</option>
              <option value="rscore" ${animeState.sort==="rscore"?"selected":""}>按站内评分</option>
            </select></label>
          </div>
        </div>
        <div class="ayear-quick" id="ayearQuick"></div>
        <div class="chips" id="amarks">
          ${[["all","全部"],["seen","我看过"],["unseen","还没看"],["mine","我留言过"],["rated","我评过"],["fav","我收藏"]].map(([k,t]) =>
            `<button class="chip ${animeState.mark===k?"on":""}" data-mark="${k}">${t}</button>`).join("")}
          <span class="pill" id="acount" style="margin-left:auto"></span>
        </div>
      </div>
      <div class="rank-list" id="alist"></div>
      <button class="more-btn" id="amore">加载更多</button>
    </div>

    <div class="sec">
      <div class="sec-hd"><h3>站内评分</h3><p id="rbSub">我们自己打的分</p></div>
      <div id="rboard"></div>
      <button class="more-btn" id="rbGo" style="display:none">查看完整榜单</button>
    </div>

    <div class="sec">
      <div class="sec-hd"><h3>抽卡</h3><p>从资料库里抽一部，评分决定稀有度</p></div>
      <div class="gacha">
        <div class="gacha-stage" id="stage">
          <div class="gs-eyebrow">ANIME GACHA</div>
          <div class="gs-title">今日运势未定</div>
          <div class="gs-sub">点下面的按钮，抽一部动画开始看</div>
        </div>
        <div class="gacha-btns">
          <button class="g-btn main" id="draw1">单 抽</button>
          <button class="g-btn" id="draw10">十 连</button>
        </div>
        <div class="ten" id="tenWrap"></div>
      </div>
    </div>

    `;

  let aqTimer = null;
  $("#aq").oninput = e => {
    clearTimeout(aqTimer);
    const v = e.target.value;
    aqTimer = setTimeout(() => { animeState.q = v; animeState.shown = 60; drawAnime(); }, 120);
  };
  const drawYearQuick = () => {
    const box = $("#ayearQuick");
    if (!box) return;
    const rec = ANIME_YEARS.filter(it => it.y > 0);
    let list = rec.slice(0, 9);
    if (animeState.year !== "all" && !list.some(it => String(it.y) === String(animeState.year))){
      const hit = ANIME_YEARS.find(it => String(it.y) === String(animeState.year));
      if (hit) list = [hit].concat(list.slice(0, 8));
    }
    box.innerHTML = `<button class="chip ${animeState.year==="all"?"on":""}" data-year="all">全部年份</button>`
      + list.map(it => `<button class="chip ${String(animeState.year)===String(it.y)?"on":""}" data-year="${it.y}">${it.y}</button>`).join("");
    box.querySelectorAll(".chip").forEach(c => { c.onclick = () => applyAnimeYear(c.dataset.year); });
  };
  const applyAnimeYear = y => {
    animeState.year = String(y || "all"); animeState.shown = 60;
    const sel = $("#ayear"); if (sel) sel.value = animeState.year;
    drawYearQuick();
    drawAnime();
  };
  $("#ayear").onchange = e => applyAnimeYear(e.target.value);
  drawYearQuick();
  $("#atype").onchange = e => { animeState.type = e.target.value; animeState.shown = 60; drawAnime(); };
  $("#asort").onchange = e => { animeState.sort = e.target.value; animeState.shown = 60; drawAnime(); };
  $("#amore").onclick = () => { animeState.shown += 60; drawAnime(); };
  document.querySelectorAll("#amarks .chip").forEach(c => {
    c.onclick = () => { animeState.mark = c.dataset.mark; document.querySelectorAll("#amarks .chip").forEach(x => x.classList.toggle("on", x === c)); drawAnime(); };
  });
  $("#draw1").onclick = () => drawCards(1);
  $("#draw10").onclick = () => drawCards(10);

  drawAnime();
  Promise.all([loadSocial(), loadRatings()]).then(() => {
    if (!document.getElementById("alist")) return;
    drawAnime();
    drawRatingBoard();
    if (socialBroken) markStatusHint();
  });
}

function markStatusHint(){
  const list = document.getElementById("alist");
  if (!list) return;
  const h = document.createElement("div");
  h.className = "hint";
  h.style.margin = "0 0 10px";
  h.innerHTML = "<b>看过 / 留言功能还没启用。</b>在 Supabase SQL Editor 跑一次初始化脚本就有了（脚本我已经发你）。";
  document.querySelector(".toolbar").after(h);
}

function filteredAnime(){
  const norm = x => String(x || "").toLowerCase().replace(/[\s·・:：!！?？\-—_/、,，.。'"“”()（）]/g, "");
  const kw = norm(animeState.q);
  const kwRaw = animeState.q.trim();
  const parts = kwRaw ? kwRaw.toLowerCase().split(/\s+/).map(norm).filter(Boolean) : [];
  let rows = ANIME.filter(a => {
    const hay = norm(a.zh) + norm(a.t);
    const okText = !kw || parts.every(p => hay.includes(p) || (p.length >= 3 && (function(h, n){ let i = 0; for (const ch of h){ if (ch === n[i]) i++; if (i >= n.length) return true; } return false; })(hay, p)));
    const okQ = okText
      || (kwRaw.length >= 4 && String(a.y) === kwRaw)
      || (kwRaw.length >= 2 && String(a.b) === kwRaw);
    const okT = animeState.type === "all" || a.f === animeState.type;
    const okY = animeState.year === "all" || String(a.y) === String(animeState.year);
    let okM = true;
    if (animeState.mark === "seen") okM = marks.get(a.r) === true;
    if (animeState.mark === "unseen") okM = marks.get(a.r) !== true;
    if (animeState.mark === "mine") okM = (cmtCount[a.r] || 0) > 0;
    if (animeState.mark === "rated") okM = myRatings.has(a.r);
    if (animeState.mark === "fav") okM = myLikes.has("anime:" + a.r);
    return okQ && okT && okY && okM;
  });
  if (animeState.sort === "rank") rows = rows.slice().sort((a,b) => (a.b||99999) - (b.b||99999) || a.r - b.r);
  if (animeState.sort === "score") rows = rows.slice().sort((a,b) => b.s - a.s || (a.b||99999) - (b.b||99999));
  if (animeState.sort === "year") rows = rows.slice().sort((a,b) => b.y - a.y || a.r - b.r);
  if (animeState.sort === "rscore") rows = rows.slice().sort((a,b) => {
    const ga = ratingAgg.get(a.r), gb = ratingAgg.get(b.r);
    const ma = ga ? ga.sum / ga.n : -1, mb = gb ? gb.sum / gb.n : -1;
    return mb - ma || (gb ? gb.n : 0) - (ga ? ga.n : 0) || a.r - b.r;
  });
  return rows;
}

function drawAnime(){
  const rows = filteredAnime();
  const list = $("#alist");
  if (!list) return;
  const show = rows.slice(0, animeState.shown);
  const cnt = $("#acount");
  if (cnt) cnt.textContent = `${rows.length} 部 · 已看 ${marks.size} · 评过 ${myRatings.size}`;
  list.innerHTML = show.map(a => {
    const eps = a.e ? a.e + " 集" : "连载中";
    const sub = a.zh ? `${a.t} · ${a.y} · ${a.f} ${eps}` : `${a.y} · ${a.f} ${eps}`;
    const seen = marks.get(a.r) === true;
    const cc = cmtCount[a.r] || 0;
    const g = ratingAgg.get(a.r);
    const avg = g ? (g.sum / g.n) : 0;
    const mine = myRatings.get(a.r) || 0;
    const cls = `rank-row${seen ? " seen" : ""}${a.b === 1 ? " top1" : a.b === 2 ? " top2" : a.b === 3 ? " top3" : ""}`;
    return `<div class="${cls}" data-r="${a.r}">
      <span class="rank-no">${String(a.b||0).padStart(3,"0")}</span>
      <div class="rank-info">
        <div class="rank-cn">${esc(a.zh || a.t)}</div>
        <div class="rank-en">${esc(sub)}</div>
      </div>
      <div class="rank-right">
        <button class="fav-b${myLikes.has("anime:" + a.r) ? " on" : ""}" data-fav="${a.r}" title="收藏">♥</button>
        ${mine ? `<span class="r-mine" title="我的评分">${mine}</span>` : ""}
        ${g ? `<span class="r-avg" title="${g.n} 人评分">${avg.toFixed(1)}<i>/${g.n}</i></span>` : ""}
        ${cc ? `<span class="cmt">💬${cc}</span>` : ""}
        <span class="rank-score">${a.s.toFixed(2)}</span>
        <button class="eye ${seen ? "on" : ""}" data-eye="${a.r}" title="${seen ? "取消标记" : "标记看过"}">${seen ? "✓" : "＋"}</button>
      </div>
    </div>`;
  }).join("") || `<div class="empty">没有匹配的作品</div>`;
  const more = $("#amore");
  if (more) more.style.display = rows.length > animeState.shown ? "block" : "none";

  list.querySelectorAll(".rank-row").forEach(row => {
    row.onclick = e => {
      if (e.target.closest("[data-eye]")) return;
      openAnimeSheet(+row.dataset.r);
    };
  });
  list.querySelectorAll("[data-eye]").forEach(btn => {
    btn.onclick = e => { e.stopPropagation(); toggleMark(+btn.dataset.eye); };
  });
  list.querySelectorAll("[data-fav]").forEach(btn => {
    btn.onclick = async e => {
      e.stopPropagation();
      const key = "anime:" + btn.dataset.fav;
      await toggleLike(key);
      const on = myLikes.has(key);
      btn.classList.toggle("on", on);
      toast(on ? "已收藏，可在「我收藏」里找" : "已取消收藏");
    };
  });
}

/* 站内评分榜 */
function ratedRows(){
  return [...ratingAgg.entries()]
    .map(([r, g]) => {
      const a = ANIME.find(x => x.r === r);
      if (!a) return null;
      return { a, avg: g.sum / g.n, n: g.n, sum: g.sum,
               mine: myRatings.get(r) || 0,
               list: g.list.slice().sort((x, y) => y.score - x.score) };
    })
    .filter(Boolean);
}

function drawRatingBoard(){
  const host = document.getElementById("rboard");
  if (!host) return;
  const sub = document.getElementById("rbSub");
  const go = document.getElementById("rbGo");
  if (ratingBroken){
    host.innerHTML = `<div class="hint" style="margin:0">我们的评分还没启用：在 Supabase 跑一次含 <b>ratings</b> 表的脚本就会出现。</div>`;
    if (sub) sub.textContent = "待启用";
    if (go) go.style.display = "none";
    return;
  }
  const rows = ratedRows().sort((x, y) => y.avg - x.avg || y.n - x.n || x.a.r - y.a.r);
  if (sub) sub.textContent = rows.length ? `${rows.length} 部有人评分` : "我们自己打的分";
  if (go){
    go.style.display = rows.length ? "block" : "none";
    go.onclick = () => { goTab("rating"); };
  }
  if (!rows.length){
    host.innerHTML = `<div class="hint" style="margin:0"><b>还没有人评分。</b>点开任意一部作品，在「我们的评分」里点 1–10 分，这里就会排出大家的口味榜。</div>`;
    return;
  }
  const top = rows.slice(0, 5);
  host.innerHTML = `<div class="rb-list">${top.map((x, i) => `<div class="rb-card ${i===0?"g1":i===1?"g2":i===2?"g3":""}" data-r="${x.a.r}">
      <span class="rb-no">${i+1}</span>
      <div class="rb-t"><b>${esc(x.a.zh || x.a.t)}</b><span>${x.a.y} · ${esc(x.a.f || "TV")} · ${x.n} 人评${x.mine ? " · 我 " + x.mine + " 分" : ""}</span></div>
      <div class="rb-bar"><i style="width:${Math.max(4, (x.avg / 10) * 100)}%"></i></div>
      <span class="rb-score">${x.avg.toFixed(1)}<small>/10</small></span>
    </div>`).join("")}</div>`;
  host.querySelectorAll(".rb-card").forEach(n => n.onclick = () => openAnimeSheet(+n.dataset.r));
}

/* ===== 榜单页：只显示打了分的作品 ===== */
let ratePageSort = "avg";

function renderRatingPage(){
  $("#main").innerHTML = `<div class="topbar">
      <div><h2>站内榜单</h2><p class="cnt" id="rpCnt">加载中…</p></div>
    </div>
    <div id="rpBody">${skRow(5)}</div>`;
  Promise.all([loadRatings(), loadSocial()]).then(() => {
    if (!document.getElementById("rpBody")) return;
    drawRatingPage();
  });
}

function drawRatingPage(){
  const body = $("#rpBody");
  if (!body) return;
  const cnt = $("#rpCnt");
  if (ratingBroken){
    body.innerHTML = `<div class="hint" style="margin:0">我们的评分还没启用：在 Supabase 跑一次含 <b>ratings</b> 表的脚本就会出现。</div>`;
    if (cnt) cnt.textContent = "待启用";
    return;
  }
  let rows = ratedRows();
  if (cnt) cnt.textContent = rows.length
    ? `${rows.length} 部有评分 · ${ratings.length} 次打分`
    : "还没有人打分";

  const sorts = [["avg","平均分"],["n","评分人数"],["mine","我的高分"],["year","年份"]];
  const sortBar = `<div class="chips" style="margin-bottom:12px">
    ${sorts.map(([k, t]) => `<button class="chip ${ratePageSort===k?"on":""}" data-rsort="${k}">${t}</button>`).join("")}
  </div>`;

  if (ratePageSort === "n") rows.sort((x, y) => y.n - x.n || y.avg - x.avg);
  else if (ratePageSort === "mine") rows.sort((x, y) => (y.mine || 0) - (x.mine || 0) || y.avg - x.avg);
  else if (ratePageSort === "year") rows.sort((x, y) => y.a.y - x.a.y || y.avg - x.avg);
  else rows.sort((x, y) => y.avg - x.avg || y.n - x.n || x.a.r - y.a.r);

  if (!rows.length){
    body.innerHTML = `<div class="empty">还没有任何评分<br>去「动漫」点开一部作品，在「我们的评分」里点 1–10 分</div>`;
    return;
  }

  body.innerHTML = sortBar + `<div class="rp-list">${rows.map((x, i) => {
    const mineTag = x.mine ? `<span class="r-mine" style="margin-right:6px">我 ${x.mine}</span>` : "";
    const who = x.list.slice(0, 3).map(p => `${esc(p.name)} ${p.score}`).join(" · ");
    return `<div class="rp-card ${i===0?"g1":i===1?"g2":i===2?"g3":""}" data-r="${x.a.r}">
      <div class="rp-l">
        <span class="rp-no">${i + 1}</span>
        <div class="rp-t">
          <b>${esc(x.a.zh || x.a.t)}</b>
          <span>${x.a.y} · ${esc(x.a.f || "TV")} · ${esc(x.a.t)}</span>
          <em>${mineTag}${who}${x.n > 3 ? ` 等 ${x.n} 人` : ""}</em>
        </div>
      </div>
      <div class="rp-r">
        <span class="rp-score">${x.avg.toFixed(1)}<small>/10</small></span>
        <div class="rp-bar"><i style="width:${Math.max(4, x.avg * 10)}%"></i></div>
        <span class="rp-n">${x.n} 人</span>
      </div>
    </div>`;
  }).join("")}</div>`;

  body.querySelectorAll("[data-rsort]").forEach(b => {
    b.onclick = () => { ratePageSort = b.dataset.rsort; drawRatingPage(); };
  });
  body.querySelectorAll("[data-r]").forEach(n => n.onclick = () => openAnimeSheet(+n.dataset.r));
}

/* 番剧详情 + 留言 */
function paintRate(rank){
  const g = ratingAgg.get(rank);
  const mine = myRatings.get(rank) || 0;
  const info = document.getElementById("adRateInfo");
  if (info) info.textContent = ratingBroken
    ? "未启用"
    : (g ? `${(g.sum / g.n).toFixed(1)} / 10 · ${g.n} 人评` : "还没有人评，你来当第一个");
  document.querySelectorAll("#adRateBtns [data-score]").forEach(b => {
    b.classList.toggle("on", +b.dataset.score === mine);
  });
  const who = document.getElementById("adRateWho");
  if (who){
    if (ratingBroken) who.textContent = "在 Supabase 跑一次含 ratings 表的脚本就能用。";
    else if (!g || !g.n) who.textContent = "1 分看不下去，10 分封神——点了立刻记上，随时能改。";
    else who.textContent = g.list.slice(0, 8).map(x => `${x.name} ${x.score}分`).join(" · ")
      + (g.n > 8 ? ` 等 ${g.n} 人` : "");
  }
}

async function openAnimeSheet(rank){
  const a = ANIME.find(x => x.r === rank);
  if (!a) return;
  activeAnime = a;
  const seen = marks.get(a.r) === true;
  const eps = a.e ? a.e + " 集" : "连载中";
  $("#adBox").innerHTML = `<div class="grab"></div><div class="ad-head">
      <div class="ad-rank">${String(a.b||0).padStart(3,"0")}</div>
      <div class="ad-t"><h4>${esc(a.zh || a.t)}</h4><div class="en">${esc(a.t)}</div></div>
      <div class="ad-score">${a.s.toFixed(2)}</div>
    </div>
    <div class="ad-meta">
      <span class="pill">${esc(a.f || "TV")}</span>
      <span class="pill">${a.y} 年</span>
      <span class="pill">${eps}</span>
      <span class="pill">${a.src === "h" ? "热门补充 · 近期热度上榜" : a.src === "n" ? "新番 · Bangumi 榜暂未收录" : `Bangumi 评分排名第 ${a.b} 名`}</span>
    </div>
    <div class="ad-acts">
      <button class="mark ${seen ? "on" : ""}" data-admark="1">${seen ? "✓ 看过了" : "标记为看过"}</button>
      <a class="go" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="https://search.bilibili.com/all?keyword=${encodeURIComponent(a.zh || a.t)}" target="_blank" rel="noopener">去 B 站搜</a>
    </div>
    <div class="rate-wrap">
      <div class="rate-top"><b>我们的评分</b><span id="adRateInfo"></span></div>
      <div class="rate-btns" id="adRateBtns">${Array.from({length:10}, (_, i) => `<button data-score="${i+1}">${i+1}</button>`).join("")}</div>
      <div class="rate-who" id="adRateWho"></div>
    </div>
    <div class="sec-hd" style="margin-bottom:7px"><h3 style="font-size:12.5px">谁看过</h3><p id="adSeenCnt">${(markPeople[a.r] || []).length} 人</p></div>
    <div class="seen-list" id="adSeen">${(markPeople[a.r] || []).map(n => `<span>${esc(n)}</span>`).join("") || `<span style="background:none;padding:0;color:var(--faint)">还没人标记</span>`}</div>
    <div class="sec-hd" style="margin-bottom:7px"><h3 style="font-size:12.5px">留言</h3><p id="adCmtCnt">0 条</p></div>
    <div class="cmt-list" id="adCmts"><div class="hint" style="margin:0">加载中…</div></div>
    <div class="cmt-form">
      <textarea id="adInput" maxlength="300" placeholder="说点什么，比如观后感、推荐理由…"></textarea>
      <button class="cmt-send" id="adSend">发送</button>
    </div>`;
  $("#adSheet").classList.add("on");

  $("#adBox [data-admark]").onclick = () => toggleMark(a.r);
  paintRate(a.r);
  $("#adRateBtns").querySelectorAll("[data-score]").forEach(b => {
    b.onclick = async () => {
      await setRating(a.r, +b.dataset.score);
      paintRate(a.r);
      drawAnime();
      drawRatingBoard();
    };
  });
  $("#adSend").onclick = () => sendComment(a.r);
  const input = $("#adInput");
  input.addEventListener("keydown", e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) sendComment(a.r); });
  loadComments(a.r);
}

function closeAnimeSheet(){ $("#adSheet").classList.remove("on"); activeAnime = null; }
$("#adSheet").onclick = e => { if (e.target.id === "adSheet") closeAnimeSheet(); };

async function loadComments(rank){
  const box = $("#adCmts");
  if (!box) return;
  const { data, error } = await sb.from("comments")
    .select("id,body,created_at,user_id,profiles(username)")
    .eq("anime_rank", rank).order("created_at", { ascending:false }).limit(100);
  if (error){
    box.innerHTML = `<div class="hint" style="margin:0">${missingTable(error) ? "留言功能还没初始化（需要在 Supabase 跑一次脚本）" : "加载失败：" + esc(error.message)}</div>`;
    return;
  }
  const list = data || [];
  const cc = $("#adCmtCnt"); if (cc) cc.textContent = list.length + " 条";
  if (!list.length){ box.innerHTML = `<div class="hint" style="margin:0">还没有留言，坐下第一位。</div>`; return; }
  box.innerHTML = list.map(c => {
    const name = (c.profiles && c.profiles.username) || "成员";
    const canDel = c.user_id === me.id || me.role === "admin";
    return `<div class="cmt-item">
      <div class="avatar" style="background:${colorOf(name)}">${esc(name.slice(0,1))}</div>
      <div class="cmt-body">
        <div class="cmt-name">${esc(name)} <i>${when(c.created_at)}</i>
          ${canDel ? `<button class="cmt-del" data-del="${c.id}">删除</button>` : ""}</div>
        <div class="cmt-text">${esc(c.body)}</div>
      </div></div>`;
  }).join("");
  box.querySelectorAll("[data-del]").forEach(b => {
    b.onclick = async () => {
      if (!confirm("删除这条留言？")) return;
      await sb.from("comments").delete().eq("id", +b.dataset.del);
      loadComments(rank);
      if (cmtCount[rank]) cmtCount[rank]--;
      drawAnime();
    };
  });
}

async function sendComment(rank){
  const input = $("#adInput");
  const body = (input.value || "").trim();
  if (!body) return;
  const btn = $("#adSend");
  btn.disabled = true; btn.textContent = "发送中";
  const { error } = await sb.from("comments").insert({ user_id: me.id, anime_rank: rank, body });
  btn.disabled = false; btn.textContent = "发送";
  if (error){
    toast(missingTable(error) ? "留言功能还没初始化" : "发送失败：" + error.message);
    return;
  }
  input.value = "";
  cmtCount[rank] = (cmtCount[rank] || 0) + 1;
  loadComments(rank);
  drawAnime();
  toast("留言已发布");
}


/* 抽卡 */
function drawCards(n){
  const picks = [];
  for (let i = 0; i < n; i++){
    const idx = Math.min(ANIME.length - 1, Math.floor(Math.pow(Math.random(), 1.7) * ANIME.length));
    picks.push(ANIME[idx]);
  }
  if (n === 1){
    const a = picks[0], rr = rarityOf(a.s);
    $("#stage").innerHTML = `<span class="gs-rarity r-${rr}">${rr}</span>
      <div class="gs-title">${esc(a.zh || a.t)}</div>
      <div class="gs-sub">${a.zh ? esc(a.t) + " · " : ""}第 ${a.b || "-"} 名 · ${a.s.toFixed(2)} 分 · ${a.y}</div>
      <div class="gs-sub">今晚就看这部吧</div>`;
    $("#tenWrap").innerHTML = "";
    return;
  }
  const best = picks.slice().sort((x,y) => y.s - x.s);
  const top = best[0], rr = rarityOf(top.s);
  $("#stage").innerHTML = `<span class="gs-rarity r-${rr}">${rr}</span>
    <div class="gs-title">十连最高：${esc(top.zh || top.t)}</div>
    <div class="gs-sub">第 ${top.b || "-"} 名 · ${top.s.toFixed(2)} 分 · ${top.y}</div>`;
  $("#tenWrap").innerHTML = picks.map((a, i) => {
    const r = rarityOf(a.s);
    return `<div class="card-mini" style="animation-delay:${i * 40}ms">
      <span class="rr" style="color:${r==="SSR"?"#d98a2b":r==="SR"?"#7b6cc4":r==="R"?"#3f8f6f":"#a8a29a"}">${r}</span>
      <b title="${esc(a.zh||a.t)}">${esc(a.zh || a.t)}</b>
      <span style="color:#b3ada1">#${a.b || "-"}</span>
    </div>`;
  }).join("");
}

/* =========================================================
   互动：点赞（通用）
   ========================================================= */
let likeRows = [], myLikes = new Set(), likeCnt = new Map(), likePeople = new Map();
let likesReady = false, likesBroken = false;

async function ensureLikes(force){
  if (likesReady && !force) return;
  const { data, error } = await sb.from("likes").select("target,user_id,profiles(username)").limit(8000);
  if (error){ if (missingTable(error)) likesBroken = true; return; }
  likeRows = data || [];
  myLikes = new Set(); likeCnt = new Map(); likePeople = new Map();
  likeRows.forEach(r => {
    if (r.user_id === me.id) myLikes.add(r.target);
    likeCnt.set(r.target, (likeCnt.get(r.target) || 0) + 1);
    if (!likePeople.has(r.target)) likePeople.set(r.target, []);
    likePeople.get(r.target).push((r.profiles && r.profiles.username) || "成员");
  });
  likesReady = true;
}

async function toggleLike(target){
  if (likesBroken) return toast("点赞功能还没启用");
  const on = myLikes.has(target);
  if (on){
    myLikes.delete(target);
    likeCnt.set(target, Math.max(0, (likeCnt.get(target) || 1) - 1));
    await sb.from("likes").delete().eq("user_id", me.id).eq("target", target);
  } else {
    myLikes.add(target);
    likeCnt.set(target, (likeCnt.get(target) || 0) + 1);
    const r = await sb.from("likes").insert({ user_id: me.id, target });
    if (r.error && !/duplicate/i.test(r.error.message || "")){ myLikes.delete(target); toast("点赞失败"); }
  }
}

/* =========================================================
   留言 / 讨论（同一套组件，按 topic 分开）
   留言墙 topic='wall'；专题页 topic=专题 slug
   ========================================================= */
let wallShown = 12;

function threadMarkup(topic, placeholder){
  return `<div class="thread" data-topic="${esc(topic)}">
    <div class="composer">
      <div class="reply-bar" data-replybar style="display:none">
        <span data-replyname></span><button class="reply-x" data-replyx>×</button>
      </div>
      <textarea data-input maxlength="300" placeholder="${esc(placeholder)}" data-ph="${esc(placeholder)}"></textarea>
      <div class="composer-foot">
        <span class="counter" data-counter>0 / 300</span>
        <button class="cmt-send" data-send disabled>发布</button>
      </div>
    </div>
    <div class="wall" data-list>${skRow(3)}</div>
    <button class="more-btn" data-more style="display:none">展开更多</button>
  </div>`;
}

function bindThread(host){
  const box = host.querySelector(".thread");
  if (!box) return;
  const topic = box.dataset.topic;
  const input = box.querySelector("[data-input]");
  const send = box.querySelector("[data-send]");
  const counter = box.querySelector("[data-counter]");
  const bar = box.querySelector("[data-replybar]");
  let replyId = null;
  let replyUid = null;

  input.oninput = () => {
    counter.textContent = `${input.value.length} / 300`;
    send.disabled = !input.value.trim();
  };
  box._setReply = (id, name, uid) => {
    replyId = id;
    replyUid = uid || null;
    bar.style.display = "flex";
    bar.querySelector("[data-replyname]").textContent = `正在回复 ${name}`;
    input.placeholder = `回复 ${name}…`;
    input.focus();
  };
  box.querySelector("[data-replyx]").onclick = () => {
    replyId = null; replyUid = null;
    bar.style.display = "none";
    input.placeholder = "说点什么…";
  };
  send.onclick = async () => {
    const body = (input.value || "").trim();
    if (!body) return;
    send.disabled = true; send.textContent = "发布中";
    const payload = { user_id: me.id, body, topic };
    if (replyId && replyColOk !== false) payload.reply_to = replyId;
    const { error } = await sb.from("guestbook").insert(payload);
    send.textContent = "发布";
    if (error){
      toast(missingTable(error) ? "留言功能还没启用" : "发布失败：" + (error.message || "").slice(0, 40));
      send.disabled = false;
      return;
    }
    const wasReply = !!replyId;
    const targetUid = replyUid;
    input.value = ""; counter.textContent = "0 / 300"; send.disabled = true;
    replyId = null; replyUid = null; bar.style.display = "none";
    input.placeholder = "说点什么…";
    toast(wasReply ? "已回复" : "已发布");
    /* v64：被回复的人会收到一条站内消息（+ 系统通知） */
    if (wasReply && targetUid){
      try{
        notifyPeer(targetUid, "reply", "回复了你在「" + (topic === "wall" ? "留言墙" : topic) + "」的留言：" + body.slice(0, 48), "wall");
      }catch(e){}
    }
    loadThread(host, topic, true);
  };
  box.querySelector("[data-more]").onclick = () => { box._shown = (box._shown || 12) + 12; loadThread(host, topic); };
  loadThread(host, topic);
}

async function loadThread(host, topic, reset){
  const box = host.querySelector(".thread");
  if (!box) return;
  const listEl = box.querySelector("[data-list]");
  const moreEl = box.querySelector("[data-more]");
  if (!listEl) return;
  if (reset) box._shown = 12;
  const shown = box._shown || 12;

  const base = "id,body,created_at,user_id,topic,profiles(username)";
  let { data, error } = await sb.from("guestbook")
    .select(replyColOk === false ? base : base.replace("topic,", "topic,reply_to,"))
    .eq("topic", topic).order("created_at", { ascending:false }).limit(400);
  if (error && replyColOk !== false && /reply_to|42703/i.test(error.message || "")){
    replyColOk = false;
    ({ data, error } = await sb.from("guestbook").select(base)
      .eq("topic", topic).order("created_at", { ascending:false }).limit(400));
  }

  if (!listEl.isConnected) return;
  if (error){
    if (missingTable(error)) wallBroken = true;
    listEl.innerHTML = `<div class="hint" style="margin:0">${missingTable(error)
      ? "<b>留言功能还没启用。</b>去 Supabase SQL Editor 跑一次初始化脚本就有了。"
      : "加载失败：" + esc(error.message)}</div>`;
    moreEl.style.display = "none";
    return;
  }
  const all = data || [];
  const byId = new Map(all.map(x => [x.id, x]));
  host.dispatchEvent(new CustomEvent("threadcount", { detail:all.length }));

  if (!all.length){
    listEl.innerHTML = `<div class="hint" style="margin:0">还没有留言，写下第一条吧。</div>`;
    moreEl.style.display = "none";
    return;
  }
  await ensureLikes();
  listEl.innerHTML = all.slice(0, shown).map(m => {
    const name = (m.profiles && m.profiles.username) || "成员";
    const canDel = m.user_id === me.id || me.role === "admin";
    const tgt = "wall:" + m.id;
    const lk = likeCnt.get(tgt) || 0;
    const liked = myLikes.has(tgt);
    const parent = m.reply_to && byId.get(m.reply_to);
    const pName = parent ? ((parent.profiles && parent.profiles.username) || "成员") : "";
    return `<div class="wall-item">
      <div class="avatar" style="background:${colorOf(name)}">${esc(name.slice(0,1))}</div>
      <div class="wall-body">
        <div class="wall-hd"><b>${esc(name)}</b>${m.user_id === me.id ? '<span class="badge">我</span>' : ""}<i>${when(m.created_at)}</i>
          ${canDel ? `<button class="cmt-del" data-wdel="${m.id}">删除</button>` : ""}</div>
        ${parent ? `<div class="quote">回复 <b>${esc(pName)}</b>：${esc(String(parent.body).slice(0, 46))}</div>` : ""}
        <div class="wall-text">${fmtBody(m.body)}</div>
        <div class="wall-acts">
          <button class="like-btn ${liked ? "on" : ""}" data-like="${tgt}">${liked ? "❤" : "♡"} <span>${lk || ""}</span></button>
          ${replyColOk === false ? "" : `<button class="reply-btn" data-reply="${m.id}">回复</button>`}
        </div>
      </div></div>`;
  }).join("");

  moreEl.style.display = all.length > shown ? "block" : "none";
  moreEl.textContent = `展开更多（还有 ${all.length - shown} 条）`;

  listEl.querySelectorAll("[data-wdel]").forEach(b => {
    b.onclick = async () => {
      if (!confirm("删除这条留言？")) return;
      const { error } = await sb.from("guestbook").delete().eq("id", +b.dataset.wdel);
      if (error){ toast("删除失败：" + error.message); return; }
      toast("已删除");
      loadThread(host, topic, true);
    };
  });
  listEl.querySelectorAll("[data-like]").forEach(b => {
    b.onclick = async () => {
      await toggleLike(b.dataset.like);
      b.classList.toggle("on", myLikes.has(b.dataset.like));
      b.innerHTML = `${myLikes.has(b.dataset.like) ? "❤" : "♡"} <span>${likeCnt.get(b.dataset.like) || ""}</span>`;
    };
  });
  listEl.querySelectorAll("[data-reply]").forEach(b => {
    b.onclick = () => {
      const m = byId.get(+b.dataset.reply);
      if (!m) return;
      box._setReply(+b.dataset.reply, (m.profiles && m.profiles.username) || "成员", m.user_id);
    };
  });
}

/* 留言墙页 */
async function renderWall(){
  $("#main").innerHTML = `
    <div class="topbar"><div><h2>聊动漫</h2><p class="cnt" id="wcnt">留言 · 求片 · 幸运番 · 一起看</p></div></div>
    <div id="wallHost">${threadMarkup("wall", "在这里留一句话，所有成员都能看到。比如想看的番、推荐、吐槽…")}</div>
    <input type="file" id="file" accept="image/*" multiple style="display:none">`;
  const host = $("#wallHost");
  host.addEventListener("threadcount", e => {
    const c = $("#wcnt");
    if (c) c.textContent = e.detail ? `共 ${e.detail} 条 · 所有成员可见` : "还没有留言";
  });
  bindThread(host);
}

/* =========================================================
   专题：四部作品
   ========================================================= */
const TOPICS = [
  {
    slug:"mygo",
    cover:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/JIYBbMVQ8oJLj7xXZVZcycGVnhg",
    shots:["https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ASBvb9PJnoaW4Ox0pTWcfMpVn7f","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/PGJObCZysoi2jzxf2TmcHAUjnRd","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/T2RebwliDoFzDlxqxxhcWerznbe","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/FCrHbxAdCoWGvXxG8NscHyihnff","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/L5NybEAVxoJ3vHxrMwncI5wGnlb","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/FsgwbBCtsoWSmvxz0yucI6Shn6e"],
    zh:"迷途之子", jp:"BanG Dream! It's MyGO!!!!!",
    en:"MyGO!!!!!", year:"2023", eps:"13 集", studio:"SANZIGEN", col:"#5b7fb3", soft:"#eef3fa",
    intro:"五个人各自带着说不出口的执念凑到一起：有人只想被需要，有人只想证明自己，有人只想把话说清楚。她们组乐队不是为了热血，是为了不在原地烂掉。前半段慢到发闷，第五集之后一路失控，最后那场 live 把前面所有别扭都兑现了。",
    points:[
      "把“沟通失败”拍成了主线：每句台词都能误解，每次沉默都在推人下水。",
      "春日影一响，全片的情绪账本一次结清——建议戴耳机看。",
      "镜头语言克制，人物经常背对镜头说话，是刻意的疏离感。",
      "适合和《Ave Mujica》连着看，两部是同一场事故的两面。"
    ],
    chars:[["高松灯","主唱"],["千早爱音","吉他"],["要乐奈","主音吉他"],["长崎素世","贝斯"],["椎名立希","鼓"]],
    links:[["BanG Dream! 官网","https://bang-dream.com/"],["B 站 正版","https://www.bilibili.com/bangumi/media/md21055162"],["Bangumi","https://bgm.tv/subject/428737"],["MAL","https://myanimelist.net/anime/54898"],["豆瓣","https://movie.douban.com/subject/36318306/"]]
  },
  {
    slug:"bocchi",
    cover:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/QrwObIhgLoLttixs0A4cOhTynUd",
    shots:["https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/QEFRb14pIoQQDRxPSwGcmUKFn8c","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/HPm6bjaTQonMBxxwtcGcClKRny7","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/R2fsbOjqEocKvmxrFm2cYGJwnqo","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/R1ePbvs35oXtnaxCAvycrqLInwe","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/AMKobRPxBok8GnxknLvcYVIBnBd","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/PEBRbpJGdofXsixtcbEcUNKZngd"],
    zh:"孤独摇滚！", jp:"ぼっち・ざ・ろっく！",
    en:"Bocchi the Rock!", year:"2022", eps:"12 集", studio:"CloverWorks", col:"#d4788f", soft:"#fdeff2",
    intro:"一个在壁橱里弹了三年吉他、连点单都不敢开口的社恐少女，被拽进了一支真的会去 livehouse 演出的乐队。笑点密集在前三集，后面慢慢变成「原来被需要是这种感觉」。演出段落用了大量实验性演出手法，把脑内小剧场直接糊在屏幕上。",
    points:[
      "社恐的心理描写精准到令人坐立难安，很多人第一集就破防。",
      "每场演出画风都不一样，粘土、实拍拼贴、定格轮番上。",
      "結束バンド的歌是真的能单曲循环，不是剧情道具。",
      "看完容易产生「我也可以学吉他」的错觉，慎重。"
    ],
    chars:[["后藤一里","吉他 / 主唱"],["伊地知虹夏","鼓"],["山田凉","贝斯"],["喜多郁代","吉他 / 主唱"]],
    links:[["动画官网","https://bocchi.rocks/"],["B 站 正版","https://www.bilibili.com/bangumi/media/md28235558"],["Bangumi","https://bgm.tv/subject/342612"],["MAL","https://myanimelist.net/anime/47917"],["豆瓣","https://movie.douban.com/subject/35633833/"]]
  },
  {
    slug:"monogatari",
    cover:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/K7THbGygeoqsGlxEbuecAlw2nYd",
    shots:["https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/SbUjbxrZdouf7HxbKVEcz5Yynbf","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/LxsFbFpUWow0tJxglvjcUlEXnqc","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/YnKZbS1icoZ0Wjx2v70cTlJnnbc","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/UaIhb587qoXRwoxxtU4c4UYwnYx","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/NqzMbFGQlorufSxoPndcF9Fxnwh","https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/A1BXb3fTjoGIgEx3jr2cY78Jnne"],
    zh:"物语系列", jp:"〈物語〉シリーズ",
    en:"Monogatari Series", year:"2009 起", eps:"多季连载", studio:"SHAFT", col:"#8b6fb0", soft:"#f4effa",
    intro:"从《化物语》开始，一个话多到欠揍的高中生替身边的女孩解决「怪异」问题，解决的从来不是怪，而是她们不肯承认的心事。全片九成时间是两个人站着说话，画面却用字卡、色块、机位乱切填满，形成了独一无二的 SHAFT 语法。",
    points:[
      "对白密度极高，暂停看字卡是常规操作。",
      "每个篇章都是一次「一个人如何和自己的问题共处」的推演。",
      "忍野忍从第一章的暴力萝莉，一路变成全系列最稳的那根线。",
      "顺序党按播出顺序看即可；想按时间线看，从《伤物语》开始。"
    ],
    chars:[["阿良良木历","主角"],["忍野忍","吸血鬼"],["战场原黑仪","蟹"],["八九寺真宵","蜗牛"],["神原骏河","猿"],["千石抚子","蛇"],["羽川翼","猫"]],
    links:[["SHAFT 官网","https://www.shaft.co.jp/"],["B 站 正版","https://www.bilibili.com/bangumi/media/md28223066"],["Bangumi","https://bgm.tv/subject/876"],["MAL","https://myanimelist.net/anime/5081"],["萌娘百科","https://zh.moegirl.org.cn/物语系列"]]
  },
  {
    slug:"kaguya",
    cover:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/IqCgbWq0Ho3AzQxHgD0cG9sJnfl",
    shots:["https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/YwuHbj3DNo9i3UxhhlPcsQ3Cnne"],
    zh:"超时空辉夜姬！", jp:"超かぐや姫！",
    en:"Cosmic Princess Kaguya!", year:"2026", eps:"剧场版 143 分钟", studio:"Studio Colorido × STUDIO CHROMATO", col:"#c9932f", soft:"#fdf4e3",
    intro:"竹取物语被搬进近未来的东京与虚拟空间「月读」：打工到麻木的高中生酒寄彩叶，从一根发光的电线杆里捡回一个女婴，第二天她就长成了同龄少女。两人一头撞进虚拟直播的世界，边唱边被月球的追兵追。山下清悟的第一部长篇，把 OP 级的作画密度铺满 143 分钟。",
    points:[
      "虚拟空间「月读」的演出设计是最大看点，直播、弹幕、舞台全部重做了一遍。",
      "整部片是一次关于「被看见」的讨论：偶像、观众、算法和数据。",
      "VOCALOID 与 Niconico 黄金期的致敬密度极高，老二次元会当场破防。",
      "配乐与歌曲是叙事的一部分，别跳片头。"
    ],
    chars:[["酒寄彩叶","主角 / 高中生"],["辉夜姬","月之公主"],["月见八千代","虚拟偶像"]],
    links:[["官方站","https://www.cho-kaguyahime.com/"],["Netflix","https://www.netflix.com/"],["Bangumi","https://bgm.tv/subject/469982"],["豆瓣","https://movie.douban.com/subject/37825206/"],["萌娘百科","https://zh.moegirl.org.cn/超辉夜姬！"]]
  }
];

let topicSlug = null;
let topicColOk = null;   // photos.topic 是否已建
let replyColOk = null;   // guestbook.reply_to 是否已建
let topicStatsReady = false;
const topicPhotos = {}, topicNotes = {};
let topicFeed = [];

/* ===================== 殿堂：名人堂 / 年度大奖 / 最伟大的十部 ===================== */
const HOF = [
  { n:"忍野忍", w:"物语系列", t:"吸血鬼 · 六百年的智慧", c:"#e2607b", note:"站长 · 永久荣誉会员", star:true },
  { n:"长崎素世", w:"BanG Dream! It's MyGO!!!!!", t:"春日影 · 重组乐队的人", c:"#7d6fd6", note:"" },
  { n:"后藤一里", w:"孤独摇滚！", t:"吉他英雄 · 社恐天花板", c:"#e0729b", note:"" },
  { n:"鹿目圆", w:"魔法少女小圆", t:"圆神 · 以愿望改写规则", c:"#e78fa8", note:"" },
  { n:"晓美焰", w:"魔法少女小圆", t:"轮回者 · 为一个人重来无数次", c:"#5f6fb4", note:"" },
  { n:"绫波丽", w:"新世纪福音战士", t:"第一适格者 · 沉默的蓝", c:"#6f9fd0", note:"" },
  { n:"明日香", w:"新世纪福音战士", t:"第二适格者 · 傲娇教科书", c:"#d4713f", note:"" },
  { n:"两仪式", w:"空之境界", t:"直死之魔眼 · 万物皆可斩", c:"#8b6fb0", note:"" },
  { n:"Saber", w:"Fate/stay night", t:"骑士王 · 理想之所在", c:"#c9a227", note:"" },
  { n:"远坂凛", w:"Fate/stay night", t:"宝石魔术 · 傲与柔并存", c:"#c94e63", note:"" },
  { n:"赫萝", w:"狼与香辛料", t:"贤狼 · 旅途中的商业头脑", c:"#b98a4f", note:"" },
  { n:"千反田爱瑠", w:"冰菓", t:"我很好奇 · 日常推理引擎", c:"#8fae7c", note:"" },
  { n:"芙莉莲", w:"葬送的芙莉莲", t:"千年魔法使 · 用一生理解人类", c:"#7fa9b8", note:"" },
  { n:"宫园薰", w:"四月是你的谎言", t:"小提琴 · 用余生演奏一次", c:"#d3a2c1", note:"" },
  { n:"三笠·阿克曼", w:"进击的巨人", t:"人类最强 · 围巾的执念", c:"#7c8794", note:"" },
  { n:"阿良良木历", w:"物语系列", t:"吸血鬼眷属 · 什么都想帮", c:"#b0714f", note:"" }
];

const HOF_CREATORS = [
  { n:"手塚治虫", w:"漫画之神 · 动画工业起点", t:"《铁臂阿童木》《火之鸟》", c:"#8a6f5a", works:["铁臂阿童木","火之鸟"], star:true, note:"一切的起点" },
  { n:"宫崎骏", w:"吉卜力工作室", t:"《千与千寻》《风之谷》", c:"#5f9e6e", works:["千与千寻","风之谷","龙猫"] },
  { n:"富野由悠季", w:"高达之父", t:"《机动战士高达》系列", c:"#5f7fb4", works:["机动战士高达"] },
  { n:"庵野秀明", w:"EVA / 特摄复兴者", t:"《新世纪福音战士》", c:"#7b6ad0", works:["新世纪福音战士"] },
  { n:"今敏", w:"现实与梦的剪辑师", t:"《千年女优》《红辣椒》", c:"#c26a6a", works:["红辣椒","千年女优"] },
  { n:"新海诚", w:"光影与距离", t:"《你的名字。》《天气之子》", c:"#5fa0c4", works:["你的名字","天气之子"] },
  { n:"新房昭之", w:"SHAFT · 空间构成", t:"《物语》系列《魔法少女小圆》", c:"#a06fb8", works:["物语","魔法少女小圆"] },
  { n:"山田尚子", w:"京都动画 · 身体与目光", t:"《声之形》《利兹与青鸟》", c:"#d98fa8", works:["声之形","利兹与青鸟"] },
  { n:"岡田麿里", w:"脚本 · 情绪的地形图", t:"《未闻花名》《朝花夕誓》", c:"#8fa06f", works:["未闻花名","朝花夕誓"] },
  { n:"ufotable", w:"制作公司 · 作画天花板", t:"《Fate》系列《鬼灭之刃》", c:"#d4913f", works:["鬼灭之刃","Fate"] }
];

const AWARD_DEF = [
  { k:"best", ico:"🏆", ttl:"年度最佳", why:"Bangumi 评分最高" },
  { k:"impact", ico:"🎬", ttl:"年度影响力", why:"榜内名次最好" },
  { k:"gem", ico:"💎", ttl:"年度遗珠", why:"评分高但排名靠后" }
];

/* 站长钦定的十部（按 r 内部主键固定，不随评分变动） */
const TOP10_FIXED = [
  1012, // 钢之炼金术师 FULLMETAL ALCHEMIST
  1007, // STEINS;GATE 命运石之门
  1025, // 新世纪福音战士
  1001, // CLANNAD 〜AFTER STORY〜
  1066, // DEATH NOTE 死亡笔记
  1059, // 化物语
  1013, // SHIROBAKO 白箱
  1176, // Fate/Zero
  1015, // 进击的巨人 第三季 Part.2
  1051  // 吹响吧！上低音号 第二季
];

const T10_WHY = [
  "六十多集没有一处塌方，结构、作画和情绪全部稳到极限。",
  "前半埋线、后半引爆，时间循环题材至今没有超过它的。",
  "把少年心理摊在机战外壳里，之后二十年的动画都在还它的债。",
  "家庭与告别的长镜头，真正的高潮全堆在后半段。",
  "双雄对弈的节奏教科书，前半几乎没有一个废镜头。",
  "对话即战斗，版面和配色是 SHAFT 独一份的手艺。",
  "把动画制作现场拍成职场剧，看完会重新看一遍片尾名单。",
  "圣杯战争的群像悲剧，动作够硬，台词也够狠。",
  "世界观反转在这里落地，兵长和团长的选择都是顶点。",
  "青春的重量都藏在合奏里，音乐和关系一起往前走。"
];

function openTop10Sheet(){
  let ov = document.getElementById("t10Sheet");
  const items = top10Pick();
  if (!ov){
    ov = document.createElement("div");
    ov.id = "t10Sheet";
    ov.className = "sheet t10-ov";
    ov.innerHTML = `<div class="sheet-box t10-box"><div class="grab"></div><div id="t10Body"></div></div>`;
    document.body.appendChild(ov);
    ov.addEventListener("click", e => { if (e.target === ov) ov.classList.remove("on"); });
  }
  const medal = ["金", "银", "铜"];
  $("#t10Body").innerHTML = `
    <div class="t10-hero">
      <span class="t10-crest">殿堂</span>
      <h4 class="serif">最伟大的十部</h4>
      <p>站长钦定十部 · 顺序即排名 · 每部附一句入选理由</p>
    </div>
    <div class="t10-full">${items.map((a, i) => `
      <div class="t10f${i < 3 ? " m" + i : ""}" data-r="${a.r}">
        <div class="t10f-l"><span class="t10f-no">${i + 1}</span>${i < 3 ? `<span class="t10f-med">${medal[i]}</span>` : ""}</div>
        <div class="t10f-art">${a.cover ? `<img src="${esc(a.cover)}" width="42" height="58" alt="" loading="lazy">` : `<span>${esc((a.zh || a.t).slice(0, 1))}</span>`}</div>
        <div class="t10f-b">
          <b class="serif">${esc(a.zh || a.t)}</b>
          <span class="t10f-sub">${esc(a.t)} · ${a.y}${a.e ? " · " + a.e + " 集" : ""}</span>
          <em>${esc(T10_WHY[i] || "")}</em>
        </div>
        <div class="t10f-sc"><b>${a.s.toFixed(2)}</b><span>${a.b ? "#" + a.b : ""}</span></div>
      </div>`).join("")}</div>
    <div class="t10-foot">顺序由站长排定，与 Bangumi 评分无关 · 评分仅供参考</div>`;
  $("#t10Body").querySelectorAll("[data-r]").forEach(el => el.onclick = () => {
    ov.classList.remove("on");
    setTimeout(() => openAnimeSheet(+el.dataset.r), 120);
  });
  requestAnimationFrame(() => ov.classList.add("on"));
}

function top10Pick(){
  const byR = new Map(ANIME.map(a => [a.r, a]));
  const pick = TOP10_FIXED.map(r => byR.get(r)).filter(Boolean);
  if (pick.length === TOP10_FIXED.length) return pick;
  // 兜底：缺条目时按评分补齐，保证始终十部
  const taken = new Set(pick.map(a => a.r));
  const ranked = ANIME.filter(a => a.s > 0 && !taken.has(a.r)).slice().sort((a, b) => b.s - a.s);
  for (const a of ranked){
    if (pick.length >= 10) break;
    if (String(a.zh || a.t).length < 1) continue;
    pick.push(a);
  }
  return pick;
}

function drawTop10(){
  const host = document.getElementById("t10Sec");
  if (!host || !ANIME.length) return;
  const pick = top10Pick();
  const medal = ["金", "银", "铜"];
  host.innerHTML = `<div class="dy-hd"><b>最伟大的十部</b><span>站长钦定 · 十部不得不看</span></div>
    <div class="t10-list">${pick.map((a, i) => `
      <div class="t10-i${i < 3 ? " m" + i : ""}" data-r="${a.r}">
        <span class="t10-no">${i + 1}</span>
        <div class="t10-art">${a.cover ? `<img src="${esc(a.cover)}" width="44" height="62" alt="" loading="lazy">` : `<span>${esc((a.zh || a.t).slice(0, 1))}</span>`}</div>
        <div class="t10-info"><b class="serif">${esc(a.zh || a.t)}</b><span>${esc(a.t)} · ${a.y}${a.e ? " · " + a.e + " 集" : ""}</span></div>
        <div class="t10-sc"><b>${a.s.toFixed(2)}</b><span>${a.b ? "#" + a.b : ""}</span></div>
      </div>`).join("")}</div>`;
  host.querySelectorAll("[data-r]").forEach(el => el.onclick = () => openAnimeSheet(+el.dataset.r));
}

let awardYear = null;

function drawAward(){
  const host = document.getElementById("awardSec");
  if (!host || !ANIME.length) return;
  const cntBy = {};
  ANIME.forEach(a => { if (a.s > 0 && a.y >= 1990) cntBy[a.y] = (cntBy[a.y] || 0) + 1; });
  const yrs = Object.keys(cntBy).map(Number).filter(y => cntBy[y] >= 8).sort((a, b) => b - a);
  if (!awardYear || !yrs.includes(awardYear)) awardYear = yrs[0];
  const pool = ANIME.filter(a => a.y === awardYear && a.s > 0);
  const best = pool.slice().sort((a, b) => b.s - a.s)[0] || null;
  const impact = pool.filter(a => a.b > 0).slice().sort((a, b) => a.b - b.b)[0] || null;
  const gem = pool.filter(a => a.b > 300).slice().sort((a, b) => b.s - a.s)[0] || null;
  const get = { best, impact, gem };
  const tabs = yrs.slice(0, 8).map(y => `<button data-y="${y}" class="${y === awardYear ? "on" : ""}">${y}</button>`).join("");

  host.innerHTML = `<div class="dy-hd"><b>年度大奖</b><span>${awardYear} 年 · 自动评选</span></div>
    <div class="aw-tabs">${tabs}</div>
    <div class="aw-grid">${AWARD_DEF.map(d => {
      const a = get[d.k];
      if (!a) return `<div class="aw-card empty"><div class="aw-ico">${d.ico}</div><div class="aw-ttl">${d.ttl}</div><div class="aw-none">该年没有可评作品</div></div>`;
      return `<div class="aw-card ${d.k}" data-r="${a.r}">
        <div class="aw-top"><span class="aw-ico">${d.ico}</span><span class="aw-ttl">${d.ttl}</span></div>
        <div class="aw-art">${a.cover ? `<img src="${esc(a.cover)}" width="300" height="400" alt="" loading="lazy">` : ""}</div>
        <div class="aw-name serif">${esc(a.zh || a.t)}</div>
        <div class="aw-meta">Bangumi ${a.s.toFixed(2)}${a.b ? " · 榜内 #" + a.b : ""}</div>
        <div class="aw-why">${d.why}</div>
      </div>`;
    }).join("")}</div>
    <div id="awVote"></div>`;
  host.querySelectorAll(".aw-tabs [data-y]").forEach(b => b.onclick = () => { awardYear = +b.dataset.y; drawAward(); });
  host.querySelectorAll(".aw-card[data-r]").forEach(el => el.onclick = () => openAnimeSheet(+el.dataset.r));
  drawAwardVote();
}

/* ---- 年度大奖 · 成员评选（awards 表） ---- */
const AW_CATS = [
  { k:"best",  ttl:"年度最佳动画", ico:"🏆", why:"这一年的电视动画，你只投一部" },
  { k:"movie", ttl:"年度最佳剧场版", ico:"🎞️", why:"一年一部的电影级体验" },
  { k:"dark",  ttl:"年度最佳黑马", ico:"🌱", why:"榜内 300 名之外、被低估的那部" }
];
let awardVote = {}, awardVoteReady = {}, awardBroken = false, awardLoading = false;

function awardCands(cat, year){
  if (cat === "movie"){
    return ANIME.filter(a => a.y === year && a.s > 0 && /剧场版|劇場版|Movie|电影|劇場/i.test((a.zh || "") + " " + (a.t || ""))).sort((a, b) => b.s - a.s).slice(0, 5);
  }
  if (cat === "dark"){
    return ANIME.filter(a => a.y === year && a.s > 0 && a.b > 300).sort((a, b) => b.s - a.s).slice(0, 5);
  }
  return ANIME.filter(a => a.y === year && a.s > 0 && !(a.e === 1)).sort((a, b) => b.s - a.s).slice(0, 5);
}

async function loadAwardVote(year){
  if (awardBroken || awardVoteReady[year] || awardLoading) return;
  awardLoading = true;
  const { data, error } = await sb.from("awards").select("year,cat,anime_rank,user_id").eq("year", year).limit(4000);
  if (error){
    if (missingTable(error)) awardBroken = true;
  } else {
    awardVote[year] = data || [];
    awardVoteReady[year] = true;
  }
  awardLoading = false;
  if (!awardBroken && document.getElementById("awardSec")) drawAwardVote();
}

function myVote(year, cat){
  return (awardVote[year] || []).find(r => r.cat === cat && r.user_id === me.id);
}

function voteCnt(year, cat, r){
  return (awardVote[year] || []).filter(x => x.cat === cat && x.anime_rank === r).length;
}

function drawAwardVote(){
  const host = document.getElementById("awVote");
  if (!host) return;
  if (awardBroken){
    host.innerHTML = `<div class="dy-hd"><b>大家评的奖</b><span>Supabase</span></div>
      <div class="hint">投票表还没建：把 <b>soyorin-年度评选.sql</b> 粘到 Supabase SQL Editor 跑一次，刷新即可投票。</div>`;
    return;
  }
  if (!awardVoteReady[awardYear]){ loadAwardVote(awardYear); return; }
  const rows = [];
  AW_CATS.forEach(c => {
    const cands = awardCands(c.k, awardYear);
    const mine = myVote(awardYear, c.k);
    const total = (awardVote[awardYear] || []).filter(x => x.cat === c.k).length;
    rows.push(`<div class="awv-cat">
      <div class="awv-hd"><b>${c.ico} ${c.ttl}</b><span>${total} 人已投 · ${c.why}</span></div>
      <div class="awv-list">${cands.map(a => {
        const n = voteCnt(awardYear, c.k, a.r);
        const on = mine && mine.anime_rank === a.r;
        return `<div class="awv-i${on ? " on" : ""}" data-cat="${c.k}" data-r="${a.r}">
          <div class="awv-art">${a.cover ? `<img src="${esc(a.cover)}" width="26" height="36" alt="" loading="lazy">` : ""}</div>
          <div class="awv-info"><b>${esc(a.zh || a.t)}</b><span>Bangumi ${a.s.toFixed(2)}${a.b ? " · #" + a.b : ""}</span><em><i></i><s style="width:${total ? Math.round(n / total * 100) : 0}%"></s></em></div>
          <div class="awv-n"><b>${n}</b><span>${on ? "已投" : "投票"}</span></div>
        </div>`;
      }).join("")}</div>
    </div>`);
  });
  host.innerHTML = `<div class="dy-hd"><b>大家评的奖</b><span>${awardYear} · 一人一票，可改可撤</span></div>${rows.join("")}`;
  host.querySelectorAll(".awv-i").forEach(el => el.onclick = async () => {
    const cat = el.dataset.cat, r = +el.dataset.r;
    const mine = myVote(awardYear, cat);
    if (mine && mine.anime_rank === r){
      awardVote[awardYear] = awardVote[awardYear].filter(x => !(x.user_id === me.id && x.cat === cat));
      const d = await sb.from("awards").delete().eq("year", awardYear).eq("cat", cat).eq("user_id", me.id);
      if (d.error) toast("撤回失败");
    } else {
      awardVote[awardYear] = awardVote[awardYear].filter(x => !(x.user_id === me.id && x.cat === cat));
      awardVote[awardYear].push({ year: awardYear, cat, anime_rank: r, user_id: me.id });
      const up = await sb.from("awards").upsert({ year: awardYear, cat, anime_rank: r, user_id: me.id }, { onConflict: "year,cat,user_id" });
      if (up.error) toast("投票失败：" + up.error.message);
    }
    drawAwardVote();
  });
}

let hofKind = "char";

function drawHall(){
  const host = document.getElementById("hallSec");
  if (!host) return;
  if (!likesReady && typeof ensureLikes === "function") ensureLikes().then(() => { if (document.getElementById("hallSec")) drawHall(); });
  const list = hofKind === "char" ? HOF : HOF_CREATORS;
  const tabs = [["char", "角色殿堂"], ["maker", "创作者殿堂"]];
  host.innerHTML = `<div class="dy-hd"><b>二次元名人堂</b><span>${list.length} 位 · ${hofKind === "char" ? "常驻席位" : "幕后之手"}</span></div>
    <div class="aw-tabs" id="hofTabs">${tabs.map(([k, t]) => `<button data-hk="${k}" class="${hofKind === k ? "on" : ""}">${t}</button>`).join("")}</div>
    <div class="hof-rail">${list.map((h, i) => `
      <div class="hof-card${h.star ? " star" : ""}" style="--hc:${h.c}" data-hk="${i}">
        <div class="hof-no">No.${String(i + 1).padStart(2, "0")}</div>
        <div class="hof-face">${esc(h.n.slice(0, 1))}</div>
        <div class="hof-n">${esc(h.n)}</div>
        <div class="hof-w">${esc(h.w)}</div>
        <div class="hof-t">${esc(h.t)}</div>
        ${h.note ? `<div class="hof-note">${esc(h.note)}</div>` : ""}
        <div class="hof-like" title="致敬"><i>♥</i><b></b></div>
        <div class="hof-line"></div>
      </div>`).join("")}</div>`;
  const rail = host.querySelector(".hof-rail");
  if (rail){
    const drag = { on:false, x:0, l:0 };
    rail.addEventListener("pointerdown", e => { drag.on = true; drag.x = e.clientX; drag.l = rail.scrollLeft; });
    rail.addEventListener("pointermove", e => { if (drag.on) rail.scrollLeft = drag.l - (e.clientX - drag.x); });
    rail.addEventListener("pointerup", () => drag.on = false);
    rail.addEventListener("pointerleave", () => drag.on = false);
  }
  host.querySelectorAll("#hofTabs [data-hk]").forEach(b => b.onclick = () => {
    hofKind = b.dataset.hk; hofKindAt = Date.now(); drawHall();
  });
  host.querySelectorAll(".hof-card").forEach(card => {
    const i = +card.dataset.hk;
    const h = list[i];
    const key = "hof:" + h.n;
    const likeEl = card.querySelector(".hof-like b");
    if (likeEl) likeEl.textContent = likeCnt.get(key) || 0;
    if (myLikes.has(key)) card.classList.add("liked");
    card.onclick = async (e) => {
      if (e.target.closest(".hof-like")){
        e.stopPropagation();
        await toggleLike(key);
        if (likeEl) likeEl.textContent = likeCnt.get(key) || 0;
        card.classList.toggle("liked", myLikes.has(key));
        return;
      }
      hofOpen(h);
    };
  });
}

let hofKindAt = 0;

function hofOpen(h){
  if (hofKind === "char"){
    const a = ANIME.find(x => (x.zh && x.zh.includes(h.w.slice(0, 4))) || x.t === h.w)
      || ANIME.find(x => h.w && (String(x.zh || "").includes(String(h.w).slice(0, 3))));
    if (a && typeof openAnimeSheet === "function") return openAnimeSheet(a.r);
    return toast(h.n + " · " + h.w + "（资料库里没有对应条目）");
  }
  const works = h.works || [];
  for (const w of works){
    const a = ANIME.find(x => String(x.zh || "").includes(w) || String(x.t || "").includes(w));
    if (a && typeof openAnimeSheet === "function") return openAnimeSheet(a.r);
  }
  toast(h.n + " · " + works.join(" / ") + "（资料库里暂时没有）");
}

async function renderTopics(){
  if (!document.getElementById("main")) return;
  if (!topicStatsReady){
    $("#main").innerHTML = `
      <div class="topbar"><div><h2>专题</h2><p class="cnt">四部作品的资料、照片与讨论 · 大家的纪念墙</p></div></div>
      <div class="tp-list">${skRow(4)}</div>`;
  }
  if (!topicStatsReady){ await loadTopicStats(); topicStatsReady = true; }
  if (!$("#main")) return;

  const cards = TOPICS.map(t => {
    const ph = topicPhotos[t.slug] || [];
    const lk = likeCnt.get("topic:" + t.slug) || 0;
    const nt = topicNotes[t.slug] || 0;
    return `<div class="tp-card" data-slug="${t.slug}" style="--tc:${t.col};--ts:${t.soft}">
      <div class="tp-art">${t.cover ? `<img src="${t.cover}" width="74" height="98" alt="" loading="lazy">` : `<span>${esc(t.zh.slice(0,1))}</span>`}</div>
      <div class="tp-body">
        <div class="tp-name">${esc(t.zh)}</div>
        <div class="tp-jp">${esc(t.jp)}</div>
        <div class="tp-line">${esc(t.intro.split("。")[0] + "。")}</div>
        <div class="tp-tags"><span class="pill">${t.year}</span><span class="pill">${esc(t.eps)}</span><span class="pill">照片 ${ph.length}</span><span class="pill">留言 ${nt}</span><span class="pill">❤ ${lk}</span></div>
      </div>
    </div>`;
  }).join("");

  const hofCnt = HOF.length + HOF_CREATORS.length;
  $("#main").innerHTML = `
    <div class="hall-hero">
      <div class="hh-glow"></div>
      <div class="hh-top"><span class="hh-crest">HALL</span><span class="hh-year">${new Date().getFullYear()}</span></div>
      <h2 class="serif">二次元殿堂</h2>
      <p>四部专题 · 名人堂 · 年度评选 · 最伟大的十部</p>
      <div class="hh-stats">
        <div><b>${TOPICS.length}</b><span>专题</span></div>
        <div><b>${hofCnt}</b><span>席名人堂</span></div>
        <div><b>10</b><span>最伟大</span></div>
      </div>
    </div>
    <div id="t10Sec"></div>
    <div id="awardSec"></div>
    <div id="hallSec"></div>
    <div class="dy-hd" style="margin:18px 0 9px"><b>四部专题</b><span>资料、照片与讨论</span></div>
    <div class="tp-list">
      <div class="t10-card" id="t10Card">
        <div class="t10c-l">
          <span class="t10c-tag">殿堂 · 专题</span>
          <b class="serif">最伟大的十部</b>
          <span class="t10c-sub">站长钦定十部 · 每部一句入选理由</span>
        </div>
        <div class="t10c-stack">${top10Pick().slice(0, 4).map(a => a.cover ? `<img src="${esc(a.cover)}" width="26" height="36" alt="" loading="lazy">` : `<span></span>`).join("")}</div>
      </div>
      ${cards}
    </div>
    <div class="hint" style="margin-top:14px">点开任意一部，可以看到简介、看点、角色、相关网站，并且能往里传照片、留感想。这里是给以后回看用的地方。</div>
    ${topicFeed.length ? `<div class="sec" style="margin-top:18px">
      <div class="sec-hd"><h3>最新纪念</h3><p>大家最近写下的</p></div>
      ${topicFeed.map(g => {
        const t = TOPICS.find(x => x.slug === g.topic);
        const nm = (g.profiles && g.profiles.username) || "成员";
        return `<div class="mem-msg" data-go="${esc(g.topic)}">
          <b style="font-weight:600;color:#6f6a60">${esc(nm)}</b> · ${esc(t ? t.zh : g.topic)} · ${when(g.created_at)}<br>
          ${esc(String(g.body).slice(0, 70))}${String(g.body).length > 70 ? "…" : ""}</div>`;
      }).join("")}
    </div>` : ""}`;
  drawTop10(); drawAward(); drawHall();
  const tc = document.getElementById("t10Card");
  if (tc) tc.onclick = openTop10Sheet;
  document.querySelectorAll(".tp-card").forEach(c => c.onclick = () => openTopic(c.dataset.slug));
  document.querySelectorAll("[data-go]").forEach(n => n.onclick = () => openTopic(n.dataset.go));
}

async function loadTopicStats(){
  Object.keys(topicPhotos).forEach(k => delete topicPhotos[k]);
  Object.keys(topicNotes).forEach(k => delete topicNotes[k]);
  const ph = topicColOk === false ? { data:[] } : await sb.from("photos")
    .select("id,url,owner,created_at,topic,profiles(username)").not("topic", "is", null).limit(500);
  if (ph.error && /topic|42703/i.test(ph.error.message || "")) topicColOk = false;
  (ph.data || []).forEach(p => { (topicPhotos[p.topic] = topicPhotos[p.topic] || []).push(p); });

  const nt = await sb.from("guestbook").select("topic").neq("topic", "wall").limit(2000);
  if (!nt.error) (nt.data || []).forEach(g => { topicNotes[g.topic] = (topicNotes[g.topic] || 0) + 1; });

  const fd = await sb.from("guestbook").select("id,body,created_at,topic,profiles(username)")
    .neq("topic", "wall").order("created_at", { ascending:false }).limit(6);
  topicFeed = fd.error ? [] : (fd.data || []);
  await ensureLikes();
}

async function openTopic(slug){
  const t = TOPICS.find(x => x.slug === slug);
  if (!t) return;
  topicSlug = slug;
  const liked = myLikes.has("topic:" + slug);
  $("#main").innerHTML = `
    <button class="back-btn" id="tpBack">← 返回专题</button>
    <div class="tp-hero${t.cover ? " has-cover" : ""}" style="--tc:${t.col};--ts:${t.soft}">
      ${(t.shots && t.shots[0]) ? `<div class="tp-hero-bg" style="background-image:url('${t.shots[0]}')"></div>` : ""}
      <div class="tp-hero-in">
        <div class="tp-hero-txt">
          <div class="tp-hero-zh">${esc(t.zh)}</div>
          <div class="tp-hero-jp">${esc(t.jp)}</div>
          <div class="tp-hero-en">${esc(t.en)}</div>
          <div class="tp-hero-tags">
            <span>${t.year}</span><span>${esc(t.eps)}</span><span>${esc(t.studio)}</span>
            <button class="hero-like inline ${liked ? "on" : ""}" id="tpHeroLike">${liked ? "❤" : "♡"} ${likeCnt.get("topic:" + slug) || 0}</button>
          </div>
        </div>
        ${t.cover ? `<img class="tp-poster" src="${t.cover}" width="96" height="128" alt="" loading="lazy">` : ""}
      </div>
    </div>

    <div class="sec"><div class="sec-hd"><h3>简介</h3><p>梗概 / 看点</p></div>
      <div class="tp-intro">${esc(t.intro)}</div>
      <ul class="tp-points">${t.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    </div>

    <div class="sec"><div class="sec-hd"><h3>主要角色</h3><p>${t.chars.length} 人</p></div>
      <div class="chips-wrap">${t.chars.map(([n, r]) => `<span class="char-chip"><b>${esc(n)}</b><i>${esc(r)}</i></span>`).join("")}</div>
    </div>

    <div class="sec"><div class="sec-hd"><h3>相关网站</h3><p>正版 / 资料 / 评分</p></div>
      <div class="cards">${t.links.map(([n, u]) => `<a class="res" href="${u}" target="_blank" rel="noopener">
        <div class="res-top"><span class="res-name">${esc(n)}</span></div>
        <p class="res-desc">${esc(u.replace(/^https?:\/\//, "").slice(0, 42))}</p></a>`).join("")}</div>
    </div>

    ${(t.shots && t.shots.length) ? `<div class="sec">
      <div class="sec-hd"><h3>官方图</h3><p>B 站正版授权图 · ${t.shots.length} 张</p></div>
      <div class="shot-grid">${t.shots.map((u, i) => `<div class="shot" data-shot="${i}"><img src="${u}" width="320" height="200" alt="" loading="lazy"></div>`).join("")}</div>
    </div>` : ""}

    <div class="sec">
      <div class="sec-hd"><h3>照片墙</h3><p id="tpPhCnt">加载中…</p></div>
      <button class="more-btn" id="tpUp" style="margin:0 0 10px">往这个专题传照片</button>
      <input type="file" id="file" accept="image/*" multiple style="display:none">
      <div class="grid g4" id="tpGrid"></div>
    </div>

    <div class="sec">
      <div class="sec-hd"><h3>讨论与纪念</h3><p id="tpNoteCnt">留言</p></div>
      <div id="tpThread"></div>
    </div>`;

  $("#tpBack").onclick = () => { topicSlug = null; topicStatsReady = false; renderTopics(); };
  $("#tpHeroLike").onclick = async () => {
    await toggleLike("topic:" + slug);
    const b = $("#tpHeroLike");
    b.classList.toggle("on", myLikes.has("topic:" + slug));
    b.innerHTML = `${myLikes.has("topic:" + slug) ? "❤" : "♡"} ${likeCnt.get("topic:" + slug) || 0}`;
  };
  document.querySelectorAll("[data-shot]").forEach(n => n.onclick = () => openExt(t.shots, +n.dataset.shot));
  $("#tpUp").onclick = () => $("#file").click();
  $("#file").onchange = e => handleFiles(e, slug);

  // 照片
  let { data, error: phErr } = await sb.from("photos")
    .select("id,url,title,owner,created_at,profiles(username)")
    .eq("topic", slug).order("created_at", { ascending:false }).limit(200);
  if (phErr && /topic|42703/i.test(phErr.message || "")){ topicColOk = false; data = []; }
  const list = data || [];
  topicPhotos[slug] = list;
  photos = list;
  $("#tpPhCnt").textContent = list.length ? `共 ${list.length} 张 · 大家上传` : "还没有照片";
  $("#tpGrid").innerHTML = list.length
    ? list.map(p => `<div class="ph" data-id="${p.id}" data-lk="${likeCnt.get("photo:" + p.id) || 0}">
        <img src="${esc(p.url)}" width="300" height="300" alt="" loading="lazy">
        ${(likeCnt.get("photo:" + p.id) || 0) ? `<span class="ph-like">❤ ${likeCnt.get("photo:" + p.id)}</span>` : ""}</div>`).join("")
    : `<div class="empty">这里还空着<br>放一张关于这部的截图或手绘吧</div>`;
  $("#tpGrid").querySelectorAll(".ph").forEach(n => n.onclick = () => openPhoto(n.dataset.id));

  // 讨论
  const th = $("#tpThread");
  th.innerHTML = threadMarkup(slug, "说说这部对你意味着什么，或者安利一句话…");
  th.addEventListener("threadcount", e => {
    const c = $("#tpNoteCnt");
    if (c) c.textContent = e.detail ? `${e.detail} 条` : "还没有留言";
    topicNotes[slug] = e.detail;
  });
  bindThread(th);
}

/* =========================================================
   成员
   ========================================================= */

/* =========================================================
   成员
   ========================================================= */
/* v55：轻社交 · 成员在线状态 / 个人页状态 / 动态回应 */
function xzLiveNowMap(){
  const out = {};
  try{
    const cL = (typeof ciLiveOf === "function") ? ciLiveOf() : null;
    if (cL){
      const on = (typeof ciOnlineCompute === "function") ? ciOnlineCompute() : { watchers:[], people:[] };
      const ws = (on.watchers && on.watchers.length) ? on.watchers : (on.people || []);
      ws.forEach(p => { if (p && p.uid) out[String(p.uid)] = { kind:"cinema", online:true, text:"正在看《" + (cL.t || cL.bv || "B站视频") + "》" }; });
    }
    const mL = (typeof muLive !== "undefined" && muLive && muLive.state !== "stop") ? muLive : null;
    if (mL){
      const on = (typeof muLiveOnlineCompute === "function") ? muLiveOnlineCompute() : { people:[] };
      (on.people || []).forEach(p => {
        if (p && p.uid && !out[String(p.uid)]) out[String(p.uid)] = { kind:"music", online:true, text:"正在一起听《" + ((mL.song && mL.song.t) || "歌曲") + "》" };
      });
    }
  }catch(e){}
  return out;
}
function xzPresenceOfUid(uid, map){
  const k = String(uid || "");
  const m = map || xzLiveNowMap();
  if (m[k]) return m[k];
  try{
    const cOn = (typeof ciOnlineCompute === "function") ? ciOnlineCompute() : { people:[], watchers:[] };
    const mOn = (typeof muLiveOnlineCompute === "function") ? muLiveOnlineCompute() : { people:[] };
    const all = [].concat(cOn.people || [], cOn.watchers || [], mOn.people || []);
    if (all.some(p => p && String(p.uid) === k)) return { kind:"online", online:true, text:"在线" };
  }catch(e){}
  return { kind:"offline", online:false, text:"当前离线" };
}
function mOnlineCardsHtml(active, map){
  map = map || xzLiveNowMap();
  const on = (active || []).filter(u => xzPresenceOfUid(u.id, map).online);
  if (!on.length) return `<div class="hint" style="margin:0">大家暂时都不在线，发条留言约看番吧</div>`;
  return `<div class="m-online-list">${on.map(u => {
    const st = xzPresenceOfUid(u.id, map);
    const go = st.kind === "cinema" ? "去看看 →" : (st.kind === "music" ? "去一起听 →" : "在线");
    return `<button type="button" class="m-online-card" data-mgo="${esc(u.id)}"><span class="avatar" style="background:${colorOf(u.username)}">${esc(String(u.username || "某").slice(0, 1))}</span><span class="m-ol-t"><b>${esc(u.username || "某成员")}</b><i>${esc(st.text)}</i></span><span class="m-ol-go">${go}</span></button>`;
  }).join("")}</div>`;
}
function mOnlineSectionHtml(active, map){
  map = map || xzLiveNowMap();
  const n = (active || []).filter(u => xzPresenceOfUid(u.id, map).online).length;
  return `<div class="sec m-online-sec"><div class="sec-hd"><h3>此刻在线</h3><p><span id="mOnlineN">${n}</span> 人</p></div><div id="mOnline">${mOnlineCardsHtml(active, map)}</div></div>`;
}
function xzMembersBindOnline(host){
  if (!host) return;
  host.querySelectorAll("[data-mgo]").forEach(b => {
    b.onclick = () => {
      const list = (typeof people !== "undefined" && people) ? people : [];
      const u = list.find(x => String(x.id) === String(b.dataset.mgo));
      if (!u) return;
      const st = xzPresenceOfUid(u.id);
      if (st.kind === "cinema" && ciLiveOf()){ try{ ciGoWatch(); return; }catch(e){} }
      if (st.kind === "music" && muLive && muLive.state !== "stop"){
        try{ if (!muLiveFollow) muLiveJoin(); goTab("musicroom"); return; }catch(e){}
      }
      try{ openMember(u); }catch(e){}
    };
  });
}
function xzMembersLivePaint(){
  const host = document.getElementById("mOnline");
  if (!host || tab !== "members") return;
  const list = ((typeof people !== "undefined" && people) ? people : []);
  const active = list.filter(u => u.status === "active");
  if (!active.length) return;
  const map = xzLiveNowMap();
  host.innerHTML = mOnlineCardsHtml(active, map);
  const nEl = document.getElementById("mOnlineN");
  if (nEl) nEl.textContent = String(active.filter(u => xzPresenceOfUid(u.id, map).online).length);
  xzMembersBindOnline(host);
  document.querySelectorAll("[data-mpres]").forEach(el => {
    const u = list.find(x => String(x.id) === String(el.dataset.mpres));
    if (!u) return;
    const st = xzPresenceOfUid(u.id, map);
    if (el.textContent !== st.text) el.textContent = st.text;
    el.classList.toggle("on", !!st.online);
  });
  document.querySelectorAll(".m-card").forEach(c => {
    const u = list.find(x => String(x.id) === String(c.dataset.uid));
    if (!u) return;
    const dot = c.querySelector(".m-presence-dot");
    if (dot) dot.classList.toggle("on", !!xzPresenceOfUid(u.id, map).online);
  });
}
const XZ_FEED_EMOJIS = [["♡", "心动"], ["👀", "想看"], ["🎉", "好耶"]];
function xzFeedReactsHtml(tid, reactMap, mineSet){
  const map = reactMap && reactMap[tid] ? reactMap[tid] : {};
  return XZ_FEED_EMOJIS.map(([em, label]) => {
    const n = map[em] || 0;
    const key = tid + "|" + em;
    const mine = !!(mineSet && (typeof mineSet.has === "function" ? mineSet.has(key) : mineSet[key]));
    return `<button type="button" class="xf-react${mine ? " on" : ""}" data-react="${esc(tid)}" data-e="${em}" title="${label}"${mine ? " disabled" : ""}>${em}<b>${n}</b></button>`;
  }).join("");
}
async function renderMembers(){
  if (window.__xzMemLiveT){ try{ clearInterval(window.__xzMemLiveT); }catch(e){} window.__xzMemLiveT = null; }
  $("#main").innerHTML = `<div id="weekSec"></div><div id="lookSec"></div><div id="mBody">${skRow(6)}</div>`;
  drawWeekly();
  drawLook();
  const body = $("#mBody");
  if (!body) return;

  const isAdmin = me.role === "admin";
  await loadRatings();
  const [pRes, phRes, sRes, mkRes, cRes, wRes] = await Promise.all([
    sb.from("profiles").select("*").order("created_at", { ascending:true }),
    sb.from("photos").select("owner").limit(3000),
    sb.from("scores").select("user_id,quiz_points,quiz_right,quiz_total,best_streak"),
    sb.from("marks").select("user_id").limit(5000),
    sb.from("comments").select("user_id").limit(8000),
    sb.from("guestbook").select("user_id").limit(5000)
  ]);
  if (!document.getElementById("mBody")) return;

  if (pRes.error){
    body.innerHTML = errBox("成员列表没加载出来", pRes.error.message, "members");
    bindRetry(body);
    return;
  }
  if (sRes.error && missingTable(sRes.error)) scoresBroken = true;
  if (!people.length){
    people = pRes.data || [];
    scores = {};
    (sRes.data || []).forEach(s => { scores[s.user_id] = s; });
  } else if (sRes.data){
    scores = {}; sRes.data.forEach(s => { scores[s.user_id] = s; });
  }

  const photoCnt = {}, seenCnt = {}, cmtCnt = {};
  memberSeen = {};
  (phRes.data || []).forEach(p => { photoCnt[p.owner] = (photoCnt[p.owner] || 0) + 1; });
  (mkRes.data || []).forEach(m => { seenCnt[m.user_id] = (seenCnt[m.user_id] || 0) + 1; });
  memberSeen = seenCnt;
  (cRes.data || []).forEach(c => { cmtCnt[c.user_id] = (cmtCnt[c.user_id] || 0) + 1; });
  (wRes.data || []).forEach(w => { cmtCnt[w.user_id] = (cmtCnt[w.user_id] || 0) + 1; });

  const active = people.filter(u => u.status === "active");
  const pending = people.filter(u => u.status === "pending");
  const banned = people.filter(u => u.status === "banned");

  const statLine = u => [
    `${photoCnt[u.id] || 0} 张照片`,
    `看过 ${seenCnt[u.id] || 0} 部`,
    `留言 ${cmtCnt[u.id] || 0} 条`
  ].join(" · ");

  // 排行榜：三种口径
  const rateCnt = {}, rateSum = {};
  ratings.forEach(r => {
    rateCnt[r.user_id] = (rateCnt[r.user_id] || 0) + 1;
    rateSum[r.user_id] = (rateSum[r.user_id] || 0) + r.score;
  });

  const metrics = {
    rate: { label:"评分部数", pick:u => rateCnt[u.id] || 0, unit:"部",
            sub:u => rateCnt[u.id] ? `平均给 ${(rateSum[u.id] / rateCnt[u.id]).toFixed(1)} 分` : "还没评过" },
    seen: { label:"看过部数", pick:u => seenCnt[u.id] || 0, unit:"部",
            sub:u => `评过 ${rateCnt[u.id] || 0} 部 · 留言 ${cmtCnt[u.id] || 0} 条` }
  };
  const M = metrics[boardMode] || metrics.rate;
  const board = active.map(u => ({
    u, val:M.pick(u),
    qr:(scores[u.id] && scores[u.id].quiz_right) || 0,
    seen: seenCnt[u.id] || 0,
    rate: rateCnt[u.id] || 0
  })).sort((a,b) => b.val - a.val || b.rate - a.rate || b.seen - a.seen);

  const liveMap = xzLiveNowMap();
  let html = `<div class="topbar">
      <div><h2>成员</h2><p class="cnt">${active.length} 人 · 排行榜与统计</p></div>
      <button class="copy-btn" id="copyLink">复制邀请链接</button>
    </div>
    ${mOnlineSectionHtml(active, liveMap)}
    <div class="sec">
    <div class="sec-hd"><h3>排行榜</h3><p>${M.label} · 同分看评分和看番量</p></div>
    <div class="chips" style="margin-bottom:10px">
      ${[["rate","评分"],["seen","看番"]].map(([k,t]) =>
        `<button class="chip ${boardMode===k?"on":""}" data-board="${k}">${t}</button>`).join("")}
    </div>
    <div class="rank-board">`;
  html += board.map((x, i) => `<div class="lb-row ${x.u.id === me.id ? "me" : ""}">
      <span class="lb-no ${i===0?"g1":i===1?"g2":i===2?"g3":""}">${i+1}</span>
      <div class="avatar" style="background:${colorOf(x.u.username)};width:30px;height:30px;font-size:13px">${esc(x.u.username.slice(0,1))}</div>
      <div style="flex:1;min-width:0">
        <div class="lb-name">${esc(x.u.username)}${x.u.id === me.id ? ' <span class="badge" style="margin-left:2px">我</span>' : ""}</div>
        <div class="lb-sub">${M.sub(x.u)}</div>
      </div>
      <span class="lb-pt">${x.val}<small>${M.unit}</small></span>
    </div>`).join("") || `<div class="hint" style="margin:0">还没有数据，去动漫区玩一轮就有了。</div>`;
  html += `</div></div>`;

  const card = (u, actions) => {
    const st = xzPresenceOfUid(u.id, liveMap);
    return `<div class="m-card" data-uid="${u.id}">
      <div class="avatar" style="background:${colorOf(u.username)}">${esc(u.username.slice(0,1))}<i class="m-presence-dot${st.online ? " on" : ""}"></i></div>
      <div class="m-info">
        <div class="m-name">${esc(u.username)}${u.role === "admin" ? ' <span class="badge admin">管理员</span>' : ""}<span class="m-presence${st.online ? " on" : ""}" data-mpres="${u.id}">${esc(st.text)}</span></div>
        <div class="m-meta">${statLine(u)}</div>
      </div>
      ${actions || ""}
    </div>`;
  };

  html += `<div class="sec"><div class="sec-hd"><h3>成员</h3><p>${active.length} 位</p></div>`;
  html += active.map(u => card(u, u.id === me.id
    ? `<span class="badge active">我</span>`
    : (isAdmin ? `<button class="mini bad" data-act="ban" data-id="${u.id}" data-name="${esc(u.username)}">封禁</button>` : `<span class="badge">成员</span>`))).join("") || `<div class="hint">还没有成员</div>`;
  html += `</div>`;

  if (isAdmin){
    html += `<div class="sec"><div class="sec-hd"><h3>待审核</h3><p>${pending.length} 人</p></div>`;
    html += pending.map(u => card(u, `<button class="mini acc" data-act="approve" data-id="${u.id}">通过</button>
        <button class="mini bad" data-act="ban" data-id="${u.id}" data-name="${esc(u.username)}">拒绝</button>`)).join("") || `<div class="hint">没有待审核的申请</div>`;
    html += `</div>`;

    html += `<div class="sec"><div class="sec-hd"><h3>已封禁</h3><p>${banned.length} 人</p></div>`;
    html += banned.map(u => card(u, `<button class="mini acc" data-act="unban" data-id="${u.id}">解封</button>`)).join("") || `<div class="hint">暂无封禁成员</div>`;
    html += `</div>`;

    html += `<div class="sec"><div class="sec-hd"><h3>全部照片</h3><p>点开可删除</p></div>
      <div class="grid" id="adminGrid"></div></div>`;

    // v73：管理员一键导出全站文字数据（换成 JSON 存档，站点迁移/误删时能对回来）
    html += `<div class="sec"><div class="sec-hd"><h3>数据备份与恢复</h3><p>仅管理员</p></div>
      <div class="xz-bk-row">
        <div class="xz-bk-tx"><b>导出全站数据</b><span>评分、留言、片单、收藏、放映与弹幕、点歌统计、打卡、照片/附件记录等全部业务表打成一个 JSON；不含 Storage 里的图片和文件本体。</span></div>
        <button type="button" class="mini acc" id="xzBackupBtn">导出 JSON</button>
      </div>
      <div class="xz-bk-row">
        <div class="xz-bk-tx"><b>生成恢复 SQL</b><span>把最近一次导出的 JSON 转成可在 Supabase SQL Editor 直接运行的 INSERT 脚本（同 id 已存在则跳过，不覆盖线上新数据）。</span></div>
        <button type="button" class="mini" id="xzRestoreSqlBtn">生成恢复 SQL</button>
      </div>
      <details class="xz-bk-help"><summary>恢复前看这 3 条</summary>
        <ol>
          <li>登录账号（auth.users）不在备份里：同一项目恢复可直接跑；换项目要先把成员账号建好，否则 profiles 外键会失败。</li>
          <li>照片和附件文件不在 SQL 里：需要在 Storage 里单独导出/上传，数据库只保存地址。</li>
          <li>脚本是「只补不覆盖」：重复运行安全；想整库重置后再恢复，先在 SQL Editor 清空业务表（注意保留 auth.users）。</li>
        </ol>
      </details>
      <div class="hint" id="xzBackupSt" role="status"></div></div>`;
  }
  body.innerHTML = html;

  const bkB = document.getElementById("xzBackupBtn");
  if (bkB) bkB.onclick = async () => {
    if (bkB.disabled) return;
    bkB.disabled = true; const t0 = bkB.textContent; bkB.textContent = "导出中…";
    try{ await window.XZ_Backup(); }
    catch(e){ toast("导出失败：" + (((e && e.message) || String(e)).slice(0, 50))); }
    bkB.disabled = false; bkB.textContent = t0;
  };

  const bkS = document.getElementById("xzRestoreSqlBtn");
  if (bkS) bkS.onclick = async () => {
    if (bkS.disabled) return;
    bkS.disabled = true; const t0 = bkS.textContent; bkS.textContent = "生成中…";
    try{
      const r = await window.XZ_BackupSql();
      toast("恢复 SQL 已生成：" + r.tables + " 张表 / " + r.rows + " 行");
    }catch(e){ toast("生成失败：" + (((e && e.message) || String(e)).slice(0, 60))); }
    bkS.disabled = false; bkS.textContent = t0;
  };

  xzMembersBindOnline(document.getElementById("mOnline"));
  const cp = document.getElementById("copyLink");
  if (cp) cp.onclick = async () => {
    const url = location.href.split("#")[0];
    try{
      await navigator.clipboard.writeText(url);
      toast("链接已复制，发给朋友就能进");
    }catch(e){
      const ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
      toast("链接已复制");
    }
  };

  body.querySelectorAll("[data-board]").forEach(b => {
    b.onclick = () => { boardMode = b.dataset.board; renderMembers(); };
  });

  body.querySelectorAll(".m-card").forEach(c => {
    c.onclick = e => {
      if (e.target.closest("[data-act]")) return;
      const u = people.find(x => x.id === c.dataset.uid);
      if (u) openMember(u);
    };
  });

  body.querySelectorAll("[data-act]").forEach(b => {
    b.onclick = async () => {
      const id = b.dataset.id, act = b.dataset.act;
      if (act === "approve" || act === "unban"){
        b.disabled = true;
        await sb.from("profiles").update({ status:"active", reason:null }).eq("id", id);
        people = []; toast(act === "approve" ? "已通过" : "已解封");
      } else if (act === "ban"){
        const reason = await askSheet(`封禁「${b.dataset.name}」`, "填个原因方便以后查，可留空");
        if (reason === null) return;
        await sb.from("profiles").update({ status:"banned", reason: reason || null }).eq("id", id);
        people = []; toast("已封禁");
      }
      renderMembers();
    };
  });

  if (window.__xzMemLiveT){ try{ clearInterval(window.__xzMemLiveT); }catch(e){} window.__xzMemLiveT = null; }
  window.__xzMemLiveT = setInterval(() => {
    if (tab !== "members" || !document.getElementById("mOnline")){
      try{ clearInterval(window.__xzMemLiveT); }catch(e){}
      window.__xzMemLiveT = null; return;
    }
    try{ xzMembersLivePaint(); }catch(e){}
  }, 2500);

  if (isAdmin){
    const all = await sb.from("photos").select("id,url,title,owner,created_at,profiles(username)")
      .order("created_at", { ascending:false }).limit(200);
    photos = all.data || [];
    const g = $("#adminGrid");
    if (!g) return;
    if (!photos.length){ g.innerHTML = `<div class="empty">还没有照片</div>`; return; }
    g.innerHTML = photos.map(p => `<div class="ph" data-id="${p.id}">
        <img src="${esc(p.url)}" width="300" height="300" loading="lazy" alt="">
        <span class="tag">${esc(p.profiles && p.profiles.username || "成员")}</span></div>`).join("");
    g.querySelectorAll(".ph").forEach(n => n.onclick = () => openPhoto(n.dataset.id));
  }
}

/* 成员个人页 */
let memberSeen = {};
async function openMember(u){
  const m = $("#mem"), c = $("#memCard");
  if (!m || !c) return;
  c.innerHTML = `<div class="hint">加载中…</div>`;
  m.classList.add("on");
  const [ph, gb] = await Promise.all([
    sb.from("photos").select("id,url,title,owner,created_at,profiles(username)")
      .eq("owner", u.id).order("created_at", { ascending:false }).limit(40),
    sb.from("guestbook").select("id,body,created_at,topic")
      .eq("user_id", u.id).order("created_at", { ascending:false }).limit(3)
  ]);
  const list = ph.data || [];
  list.forEach(p => { if (!photos.find(x => x.id === p.id)) photos.push(p); });
  const sc = scores[u.id] || {};
  const gbs = gb.data || [];
  const seen = memberSeen[u.id] || 0;
  const memSt = xzPresenceOfUid(u.id);

  c.innerHTML = `
    <div class="mem-hd">
      <div class="avatar" style="background:${colorOf(u.username)}">${esc(u.username.slice(0,1))}</div>
      <div style="flex:1;min-width:0">
        <h3>${esc(u.username)}${u.role === "admin" ? ' <span class="badge admin">管理员</span>' : ""}${u.id === me.id ? ' <span class="badge" >我</span>' : ""}</h3>
        <p><span class="m-presence${memSt.online ? " on" : ""}" style="margin-left:0">${esc(memSt.text)}</span> · ${u.status === "banned" ? "已被封禁" : "成员"}</p>
      </div>
      <button class="mini" id="memClose">关闭</button>
    </div>
    <div class="mem-stats">
      <div class="mem-stat"><b>${list.length}</b><span>张照片</span></div>
      <div class="mem-stat"><b>${seen}</b><span>看过番</span></div>
      <div class="mem-stat"><b>${(function(){const rs = ratings.filter(r => r.user_id === u.id); return rs.length ? (rs.reduce((a,b)=>a+b.score,0)/rs.length).toFixed(1) : "—";})()}</b><span>平均给分</span></div>
      <div class="mem-stat"><b>${gbs.length || 0}</b><span>条发言</span></div>
    </div>
    <div class="mem-sec">
      <h4>TA 的照片 <em>${list.length ? "共 " + list.length + " 张" : "还没有"}</em></h4>
      ${list.length ? `<div class="mem-grid">${list.slice(0,16).map(p =>
        `<div class="ph" data-id="${p.id}"><img src="${esc(p.url)}" width="300" height="300" alt="" loading="lazy">${
          (likeCnt.get("photo:" + p.id) || 0) ? `<span class="ph-like">❤ ${likeCnt.get("photo:" + p.id)}</span>` : ""}</div>`).join("")}</div>`
        : `<div class="hint" style="margin:0">还没有上传照片</div>`}
    </div>
    ${gbs.length ? `<div class="mem-sec">
      <h4>最近发言 <em>留言墙 / 专题</em></h4>
      ${gbs.map(g => `<div class="mem-msg">${esc(g.body.slice(0,90))}${g.body.length > 90 ? "…" : ""}<span>${g.topic === "wall" ? "留言墙" : "专题"} · ${when(g.created_at)}</span></div>`).join("")}
    </div>` : ""}
    <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">${(memSt.kind === "cinema" || memSt.kind === "music") ? `<button class="more-btn" id="memJoinLive">${memSt.kind === "cinema" ? "🎬 去放映厅找 TA" : "🎧 去一起听找 TA"}</button>` : ""}<button class="more-btn" id="memWall">去留言墙找 TA</button></div>`;
  $("#memClose").onclick = () => m.classList.remove("on");
  const mj = $("#memJoinLive");
  if (mj) mj.onclick = () => {
    m.classList.remove("on");
    const stNow = xzPresenceOfUid(u.id);
    if (stNow.kind === "cinema" && ciLiveOf()){ try{ ciGoWatch(); }catch(e){} }
    else if (stNow.kind === "music" && muLive && muLive.state !== "stop"){
      try{ if (!muLiveFollow) muLiveJoin(); }catch(e){}
      goTab("musicroom");
    } else goTab("musicroom");
  };
  $("#memWall").onclick = () => { m.classList.remove("on"); goTab("wall"); };
  c.querySelectorAll(".mem-grid .ph").forEach(n => n.onclick = () => {
    m.classList.remove("on");
    openPhoto(n.dataset.id);
  });
}

/* =========================================================
   灯箱 / 弹层
   ========================================================= */
let lbOverride = null;

function lbPool(){
  // 灯箱左右翻动跟随当前视图：官方图 > 专题 > 相册
  if (lbOverride) return lbOverride;
  if (topicSlug && topicPhotos[topicSlug]) return topicPhotos[topicSlug];
  return photos;
}

function openExt(list, i){
  lbOverride = list.map((u, k) => ({
    id:"ext-" + k, url:u, title:"官方图 " + (k + 1), owner:null,
    created_at:new Date().toISOString(), profiles:null
  }));
  openPhoto("ext-" + i);
}

function openPhoto(id){
  if (!String(id).startsWith("ext-")) lbOverride = null;
  const pool = lbPool();
  const p = pool.find(x => x.id === id) || photos.find(x => x.id === id);
  if (!p) return;
  lbItem = p;
  $("#lbImg").src = p.url;
  $("#lbTitle").textContent = p.title || "未命名";
  const name = p.profiles && p.profiles.username ? p.profiles.username : "成员";
  $("#lbMeta").textContent = p.meta ? p.meta : (p.owner ? `${name} · ${new Date(p.created_at).toLocaleDateString("zh-CN")}`
    : (String(p.id).startsWith("sc-") ? "名场面 · 来自名场面库" : "官方图 · 来自 B 站"));
  $("#lbDel").style.display = (p.owner && (p.owner === me.id || me.role === "admin")) ? "inline-block" : "none";

  const idx = pool.findIndex(x => x.id === p.id);
  $("#lbIdx").textContent = idx >= 0 ? `${idx + 1} / ${pool.length}` : "";
  $("#lbPrev").style.display = pool.length > 1 ? "flex" : "none";
  $("#lbNext").style.display = pool.length > 1 ? "flex" : "none";

  const tgt = "photo:" + p.id;
  const lk = $("#lbLike");
  lk.style.display = p.noSocial ? "none" : "";
  const paint = () => {
    const n = likeCnt.get(tgt) || 0;
    lk.classList.toggle("on", myLikes.has(tgt));
    lk.innerHTML = `${myLikes.has(tgt) ? "❤" : "♡"} ${n || ""}`;
    const who = likePeople.get(tgt) || [];
    $("#lbWho").textContent = p.noSocial ? "" : (who.length ? `${who.slice(0, 6).join("、")}${who.length > 6 ? ` 等 ${who.length} 人` : ""} 点了爱心` : "");
  };
  paint();
  lk.onclick = async () => {
    await toggleLike(tgt);
    paint();
    drawRank();
    drawAlbum();
  };
  $("#lbDown").onclick = () => {
    const a = document.createElement("a");
    a.href = p.url; a.download = (p.title || "photo") + ".jpg";
    a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    toast("开始下载");
  };
  $("#lb").classList.remove("zoomed");
  const zb = $("#lbZoom");
  if (zb){ zb.classList.remove("on"); zb.textContent = "1:1"; }
  $("#lb").classList.toggle("mu-lb", !!p.noSocial);
  $("#lb").classList.toggle("mygo-lb", String(p.id).indexOf("ext-mygo-") === 0);
  $("#lb").classList.add("on");
}

/* 灯箱触摸滑动 */
(function(){
  const lb = document.getElementById("lb");
  if (!lb) return;
  let sx = 0, sy = 0, t0 = 0;
  lb.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; t0 = Date.now();
  }, { passive:true });
  lb.addEventListener("touchend", e => {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Date.now() - t0 > 700) return;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6){
      lbStep(dx > 0 ? -1 : 1);
    }
  }, { passive:true });
})();

function preloadNeighbors(){
  const pool = lbPool();
  if (!lbItem || pool.length < 2) return;
  const i = pool.findIndex(x => x.id === lbItem.id);
  [i - 1, i + 1].forEach(k => {
    const p = pool[(k + pool.length) % pool.length];
    if (p && p.url){ const im = new Image(); im.src = p.url; }
  });
}

function lbStep(dir){
  const pool = lbPool();
  if (!lbItem || pool.length < 2) return;
  const i = pool.findIndex(x => x.id === lbItem.id);
  if (i < 0) return;
  openPhoto(pool[(i + dir + pool.length) % pool.length].id);
}

document.addEventListener("keydown", e => {
  if (!$("#lb") || !$("#lb").classList.contains("on")) return;
  if (e.key === "ArrowLeft") lbStep(-1);
  else if (e.key === "ArrowRight") lbStep(1);
  else if (e.key === "Escape") { $("#lb").classList.remove("on"); lbItem = null; }
});
$("#lbClose").onclick = () => { $("#lb").classList.remove("on"); lbItem = null; };
$("#lbPrev").onclick = e => { e.stopPropagation(); lbStep(-1); };
$("#lbNext").onclick = e => { e.stopPropagation(); lbStep(1); };
$("#lb").onclick = e => { if (e.target.id === "lb"){ $("#lb").classList.remove("on"); lbItem = null; } };
$("#lbDel").onclick = async () => {
  if (!lbItem) return;
  if (!confirm("确定删除这张照片？")) return;
  const p = lbItem;
  try{
    await sb.from("photos").delete().eq("id", p.id);
    if (p.storage_path) await sb.storage.from("photos").remove([p.storage_path]);
  }catch(e){ console.warn(e); }
  $("#lb").classList.remove("on"); lbItem = null;
  toast("已删除");
  if (tab === "album") renderAlbum(); else renderMembers();
};

function askSheet(title, desc){
  return new Promise(resolve => {
    $("#shTitle").textContent = title;
    $("#shDesc").textContent = desc;
    $("#shInput").value = "";
    $("#sheet").classList.add("on");
    setTimeout(() => $("#shInput").focus(), 100);
    sheetResolve = resolve;
  });
}
function closeSheet(val){
  $("#sheet").classList.remove("on");
  if (sheetResolve){ sheetResolve(val); sheetResolve = null; }
}
$("#shCancel").onclick = () => closeSheet(null);
$("#shOk").onclick = () => closeSheet($("#shInput").value.trim());
$("#sheet").onclick = e => { if (e.target.id === "sheet") closeSheet(null); };
$("#mem").onclick = e => { if (e.target.id === "mem") e.currentTarget.classList.remove("on"); };


/* 回到顶部 */
(function(){
  const btn = document.getElementById("totop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("on", window.scrollY > 520);
  }, { passive:true });
  btn.onclick = () => window.scrollTo({ top:0, behavior:"smooth" });
})();

/* 截图粘贴上传：在相册页 / 专题页贴图即可 */
/* v73：弱网/外链失效时图片加载失败 → 统一柔和占位（不出现破图标和 alt 文字） */
document.addEventListener("error", e => {
  const t = e.target;
  if (t && t.tagName === "IMG" && !t.dataset.xzErr){
    t.dataset.xzErr = "1";
    t.classList.add("xz-img-err");
  }
}, true);

document.addEventListener("paste", e => {
  const items = (e.clipboardData && e.clipboardData.items) || [];
  const files = [];
  for (const it of items){
    if (it.kind === "file" && /^image\//.test(it.type)){
      const f = it.getAsFile();
      if (f) files.push(f);
    }
  }
  if (!files.length) return;
  const onAlbum = tab === "album" && document.getElementById("albumBody");
  const onTopic = topicSlug && document.getElementById("tpGrid");
  if (!onAlbum && !onTopic) return;
  e.preventDefault();
  toast("从剪贴板收到 " + files.length + " 张，开始上传");
  handleFiles({ target:{ files, value:"" } }, onTopic ? topicSlug : undefined);
});


/* 拖拽上传 */
(function(){
  const mask = document.getElementById("dropMask");
  let depth = 0;
  const target = () => (tab === "album" && document.getElementById("albumBody")) ? "album"
                      : (topicSlug && document.getElementById("tpGrid")) ? "topic" : null;
  window.addEventListener("dragenter", e => {
    if (!target()) return;
    if (!e.dataTransfer || ![...e.dataTransfer.types].includes("Files")) return;
    depth++; mask.classList.add("on"); e.preventDefault();
  });
  window.addEventListener("dragover", e => { if (target()) e.preventDefault(); });
  window.addEventListener("dragleave", () => { depth = Math.max(0, depth - 1); if (!depth) mask.classList.remove("on"); });
  window.addEventListener("drop", e => {
    const t = target();
    depth = 0; mask.classList.remove("on");
    if (!t || !e.dataTransfer) return;
    const files = [...e.dataTransfer.files].filter(f => /^image\//.test(f.type));
    if (!files.length) return;
    e.preventDefault();
    toast(`拖入 ${files.length} 张，开始上传`);
    handleFiles({ target:{ files, value:"" } }, t === "topic" ? topicSlug : undefined);
  });
})();

/* 离线提示 */
(function(){
  const bar = document.getElementById("offline");
  const sync = () => bar && bar.classList.toggle("on", !navigator.onLine);
  window.addEventListener("online", () => { sync(); toast("网络已恢复"); });
  window.addEventListener("offline", sync);
  sync();
})();

/* 快捷键：/ 聚焦搜索，Esc 关闭弹层 */
document.addEventListener("keydown", e => {
  if ((e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) && !/input|textarea/i.test(document.activeElement.tagName)){
    const box = document.getElementById("aq") || document.getElementById("aqq");
    if (box){ e.preventDefault(); box.focus(); box.select && box.select(); }
  }
  if (e.key === "Escape"){
    const ad = document.getElementById("adSheet");
    if (ad && ad.classList.contains("on")) closeAnimeSheet();
    const mem = document.getElementById("mem");
    if (mem && mem.classList.contains("on")) mem.classList.remove("on");
  }
});

/* =========================================================
   扩展模块：消息 / 交流中心 / 资源 / 追番 / 纪念墙
   ========================================================= */
const XT = { loaded:false, res:[], scenes:[], files:[], reqs:[], notices:[], progAll:[], prog:new Map(), broken:{}, tl:null };
const XKIND = { watch:"在线", pan:"网盘", sub:"字幕", raw:"生肉", other:"其他" };
const XRQK = { res:"求资源", rec:"求推荐", watch:"约一起看" };
const xName = o => (o && o.profiles && o.profiles.username) || "成员";
const xSize = n => !n ? "—" : (n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB");
const xExt = s => (s || "file").slice(0, 4).toUpperCase();

async function xq(table, cols, altCols){
  const run = c => sb.from(table).select(c).order("created_at", { ascending:false }).limit(1000);
  let r = await run(cols);
  if (r.error && altCols){
    const r2 = await run(altCols);
    if (!r2.error) return r2.data || [];
  }
  if (r.error){ if (missingTable(r.error)) XT.broken[table] = true; return []; }
  return r.data || [];
}

async function loadXT(force){
  if (!me) return;
  if (XT.loaded && !force){ paintBell(); return; }
  XT.loaded = true;
  const [res, sc, fl, rq, pr, nt] = await Promise.all([
    xq("resources", "id,anime_rank,kind,title,url,code,note,user_id,created_at,profiles(username)", "id,anime_rank,kind,title,url,code,note,user_id,created_at"),
    xq("scenes", "id,anime_rank,url,line,user_id,created_at,profiles(username)", "id,anime_rank,url,line,user_id,created_at"),
    xq("files", "id,name,url,kind,size,user_id,created_at,profiles(username)", "id,name,url,kind,size,user_id,created_at"),
    xq("requests", "id,kind,body,status,user_id,created_at,profiles(username)", "id,kind,body,status,user_id,created_at"),
    sb.from("progress").select("user_id,anime_rank,state"),
    sb.from("notices").select("id,kind,body,target,actor,is_read,created_at").eq("user_id", me.id).order("created_at", { ascending:false }).limit(80)
  ]);
  XT.res = res; XT.scenes = sc; XT.files = fl; XT.reqs = rq;
  if (!pr.error) XT.progAll = pr.data || [];
  else if (missingTable(pr.error)) XT.broken.progress = true;
  XT.prog = new Map();
  XT.progAll.forEach(p => { if (p.user_id === me.id) XT.prog.set(+p.anime_rank, p.state); });
  if (!nt.error) XT.notices = nt.data || [];
  else if (missingTable(nt.error)) XT.broken.notices = true;
  paintBell();
}

/* v65：notify / notifyPeer 的实现已搬到 XZ.core（见 09b.core.js），这里是同名薄引用（var 声明在「基础」段） */
/* v64：点消息 / 点系统通知统一走这里，按 target 跳到对应页面 */
function xzOpenNoticeTarget(t){
  t = String(t || "");
  try{
    if (t.startsWith("photo:")){ goTab("album"); setTimeout(() => { try{ openPhoto(t.slice(6)); }catch(e){} }, 500); return; }
    if (t.startsWith("scene:")){ xTab = "scene"; goTab("wall"); return; }
    if (t.startsWith("req:")){ xTab = "req"; goTab("wall"); return; }
    if (t === "wall" || t.startsWith("wall:")){ xTab = "wall"; goTab("wall"); return; }
    if (t === "music" || t.startsWith("music:")){ goTab("music"); return; }
    if (t === "cinema" || t.startsWith("cinema:")){ goTab("cinema"); return; }
    if (t === "english"){ goTab("english"); return; }
    if (t === "ansy"){ goTab("ansy"); return; }
    if (t === "album"){ goTab("album"); return; }
    goTab("wall");
  }catch(e){}
}

/* ---------- 消息中心 ---------- */
function paintBell(){
  const b = document.getElementById("bellBtn");
  if (!b) return;
  const n = XT.notices.filter(x => !x.is_read).length;
  b.classList.toggle("has", n > 0);
  const i = b.querySelector("i");
  if (i) i.textContent = n > 9 ? "9+" : (n ? String(n) : "");
  try{ document.title = n > 0 ? "(" + n + ") soyorin" : "soyorin · 相册 · 动漫"; }catch(e){}
}

function injectBell(){
  const hd = document.querySelector("header .hd");
  if (!hd){ return; }
  if (!document.getElementById("bellBtn")){
    const b = document.createElement("button");
    b.className = "bell"; b.id = "bellBtn"; b.title = "消息"; b.type = "button";
    b.setAttribute("aria-label", "消息通知");
    b.innerHTML = `${XZ_IC(`<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>`)}<i></i>`;
    b.onclick = openNotices;
    const chip = hd.querySelector(".me-chip");
    if (chip) chip.parentNode.insertBefore(b, chip); else hd.appendChild(b);
  }
  paintBell();
}

async function openNotices(){
  const el = document.getElementById("notices");
  if (!el) return;
  el.classList.add("on");
  try{ if (typeof window.xzNoticeDecorate === "function") window.xzNoticeDecorate(el); }catch(e){}
  const box = document.getElementById("ntList");
  box.innerHTML = '<div class="hint">加载中…</div>';
  await loadXT(true);
  if (!document.getElementById("ntList")) return;
  if (XT.broken.notices){
    box.innerHTML = '<div class="hint">消息功能还没启用：在 Supabase 跑一次建 <b>notices</b> 表的脚本就有了。</div>';
    return;
  }
  if (!XT.notices.length){
    box.innerHTML = '<div class="hint">还没有消息。别人给你的照片、名场面点爱心，或回复你的留言时会出现在这里。</div>';
    return;
  }
  box.innerHTML = XT.notices.map(n => `<div class="nt-item ${n.is_read ? "" : "new"}">
      <div class="nt-b"><b>${esc(n.actor || "有人")}</b> ${esc(n.body || "")}
        <span>${when(n.created_at)}</span></div>
      ${n.target ? `<button class="x-link" data-nt="${esc(n.target)}">查看</button>` : ""}
    </div>`).join("");
  box.querySelectorAll("[data-nt]").forEach(b => {
    b.onclick = () => {
      el.classList.remove("on");
      xzOpenNoticeTarget(b.dataset.nt);
    };
  });
  try{ await sb.from("notices").update({ is_read:true }).eq("user_id", me.id).eq("is_read", false); }catch(e){}
  XT.notices.forEach(n => { n.is_read = true; });
  paintBell();
}

/* ---------- 番剧抽屉扩展 ---------- */
const _openAnimeSheet = openAnimeSheet;
openAnimeSheet = function(rank){
  const p = _openAnimeSheet(rank);
  Promise.resolve(p).then(() => injectAnimeExtras(rank)).catch(() => {});
  return p;
};

const SERIES_KEYS = ["物语", "Fate", "辉夜大小姐", "BanG Dream", "进击的巨人", "鬼灭之刃", "JOJO", "刀剑神域",
  "Re：从零", "Re:从零", "孤独摇滚", "MyGO", "高达", "新世纪福音战士", "EVA", "排球少年", "航海王", "龙珠",
  "火影忍者", "银魂", "名侦探柯南", "魔法少女小圆", "轻音少女", "赛马娘", "LoveLive", "高木同学", "吹响",
  "凉宫春日", "境界的彼方", "赛博朋克"];
function seriesOf(a){
  const full = a.zh || a.t;
  let pre = SERIES_KEYS.find(k => full.includes(k));
  if (!pre){
    const t = full.replace(/^(剧场版|劇場版|剧场总集篇|总集篇)\s*/, "");
    if (t.length < 3) return [];
    pre = t.slice(0, 4);
  }
  return ANIME.filter(x => {
    if (x.r === a.r) return false;
    return (x.zh || x.t).includes(pre);
  }).slice(0, 10);
}

function rateHist(rank){
  const g = ratingAgg.get(rank);
  if (!g || !g.list || !g.list.length) return null;
  const bins = Array(10).fill(0);
  g.list.forEach(x => { const s = Math.round(x.score); if (s >= 1 && s <= 10) bins[s - 1]++; });
  return bins;
}

function injectAnimeExtras(rank){
  const box = document.getElementById("adBox");
  const a = ANIME.find(x => x.r === rank);
  if (!box || !a || document.getElementById("adExtra")) return;
  const st = XT.prog.get(rank) || "";
  const list = XT.res.filter(r => +r.anime_rank === rank);
  const bins = rateHist(rank);
  const ser = seriesOf(a);
  const stat = { watching:0, done:0, dropped:0 };
  XT.progAll.forEach(p => { if (+p.anime_rank === rank && stat[p.state] != null) stat[p.state]++; });
  const kw = encodeURIComponent(a.zh || a.t);
  const hist = bins ? `<div class="x-sec">
      <div class="x-hd"><b>站内评分分布</b><span>${bins.reduce((x, y) => x + y, 0)} 人打分</span></div>
      <div class="x-hist">${bins.map((v, i) => {
        const mx = Math.max.apply(null, bins) || 1;
        return `<div style="height:${Math.max(2, v / mx * 46)}px" title="${i + 1} 分 · ${v} 人"></div>`;
      }).join("")}</div>
      <div style="height:16px"></div>
      <div class="x-chips" style="font-size:10px;color:var(--faint)">${bins.map((v, i) => `<span style="flex:1;text-align:center">${i + 1}</span>`).join("")}</div>
    </div>` : "";

  const desc = (typeof ADESC !== "undefined" && ADESC[a.r]) || "";
  const html = `<div id="adExtra">
    ${desc ? `<div class="x-sec"><div class="x-hd"><b>简介</b><span>来自 Bangumi</span></div>
      <div class="ad-desc" data-desc>${esc(desc)}</div></div>` : ""}
    <div class="x-sec">
      <div class="x-hd"><b>追番进度</b><span>${stat.watching} 人在看 · ${stat.done} 人看完</span></div>
      <div class="x-chips">
        ${[["watching", "在看"], ["done", "看完"], ["dropped", "弃了"]].map(([k, t]) =>
          `<button class="chip ${st === k ? "on" : ""}" data-prog="${k}">${t}</button>`).join("")}
        ${st ? '<button class="chip" data-prog="">清除</button>' : ""}
      </div>
    </div>
    <div class="x-sec">
      <div class="x-hd"><b>资源</b><span>${list.length ? list.length + " 条共享" : "等你来补"}</span></div>
      <div class="x-res">${list.length ? list.map(r => `<div class="x-res-item">
          <span class="x-res-k">${esc(XKIND[r.kind] || "其他")}</span>
          <div class="x-res-b"><b>${esc(r.title || r.url.replace(/^https?:\/\//, "").slice(0, 46))}</b>
            <span>${esc(xName(r))} · ${when(r.created_at)}</span></div>
          <div class="x-res-a"><a class="x-go" href="${esc(r.url)}" target="_blank" rel="noopener">打开</a>
            ${r.code ? `<button class="x-code" data-code="${esc(r.code)}">提取码</button>` : ""}
            ${(r.user_id === me.id || me.role === "admin") ? `<button class="x-code" data-delres="${r.id}">删</button>` : ""}</div>
        </div>`).join("") : '<div class="x-empty">这一部还没有资源。贴一个在线看或网盘链接，后来的人会谢谢你。</div>'}</div>
      <div class="x-form" data-form style="display:none">
        <select data-f-kind>${Object.keys(XKIND).map(k => `<option value="${k}">${XKIND[k]}</option>`).join("")}</select>
        <input data-f-url placeholder="链接，http(s):// 开头">
        <input data-f-code placeholder="提取码（可留空）">
        <input data-f-title placeholder="标题，比如 BDRip 1080p 字幕包（可留空）">
        <div class="x-row2"><button class="ghost" data-f-cancel>取消</button><button class="primary" data-f-save>保存</button></div>
      </div>
      <button class="x-add" data-addres>＋ 添加资源</button>
    </div>
    ${hist}
    ${ser.length ? `<div class="x-sec"><div class="x-hd"><b>同系列</b><span>点一下切换</span></div>
      <div class="x-chips">${ser.map(s => `<button class="chip" data-goto="${s.r}">${esc(s.zh || s.t)}</button>`).join("")}</div></div>` : ""}
    <div class="x-sec"><div class="x-hd"><b>站外</b></div><div class="x-chips">
      <a class="chip" href="https://search.bilibili.com/all?keyword=${kw}" target="_blank" rel="noopener">B 站搜</a>
      <a class="chip" href="https://bgm.sakuraspark.fun/subject_search?search=${kw}" target="_blank" rel="noopener">Bangumi</a>
      <a class="chip" href="https://www.google.com/search?q=${kw}" target="_blank" rel="noopener">网页</a>
    </div></div>
  </div>`;

  const anchor = box.querySelector(".rate-wrap");
  if (anchor) anchor.insertAdjacentHTML("afterend", html);
  else box.insertAdjacentHTML("beforeend", html);
  bindAnimeExtras(rank);
}

function bindAnimeExtras(rank){
  const box = document.getElementById("adExtra");
  if (!box) return;
  box.querySelectorAll("[data-prog]").forEach(b => {
    b.onclick = async () => {
      const st = b.dataset.prog;
      if (!st){
        const r = await sb.from("progress").delete().eq("user_id", me.id).eq("anime_rank", rank);
        if (r.error && missingTable(r.error)) return toast("追番功能还没启用");
        XT.prog.delete(rank);
        XT.progAll = XT.progAll.filter(p => !(p.user_id === me.id && +p.anime_rank === rank));
        toast("已清除");
      } else {
        const r = await sb.from("progress").upsert({ user_id:me.id, anime_rank:rank, state:st, updated_at:new Date().toISOString() });
        if (r.error) return toast(missingTable(r.error) ? "追番功能还没启用（跑一次脚本）" : "保存失败：" + r.error.message.slice(0, 36));
        XT.prog.set(rank, st);
        XT.progAll = XT.progAll.filter(p => !(p.user_id === me.id && +p.anime_rank === rank));
        XT.progAll.push({ user_id:me.id, anime_rank:rank, state:st });
        toast("已记录");
      }
      closeAnimeSheet();
      openAnimeSheet(rank);
    };
  });
  const ds = box.querySelector("[data-desc]");
  if (ds) ds.onclick = () => ds.classList.toggle("open");
  box.querySelectorAll("[data-code]").forEach(b => {
    b.onclick = async () => {
      try{ await navigator.clipboard.writeText(b.dataset.code); toast("提取码已复制：" + b.dataset.code); }
      catch(e){ toast("提取码：" + b.dataset.code); }
    };
  });
  box.querySelectorAll("[data-delres]").forEach(b => {
    b.onclick = async (e) => {
      e.stopPropagation();
      if (!confirm("删除这条资源？")) return;
      const r = await sb.from("resources").delete().eq("id", +b.dataset.delres);
      if (r.error) return toast("删除失败：" + r.error.message.slice(0, 30));
      toast("已删除");
      XT.loaded = false;
      await loadXT(true);
      closeAnimeSheet();
      openAnimeSheet(rank);
    };
  });
  box.querySelectorAll("[data-goto]").forEach(b => {
    b.onclick = () => { const r = +b.dataset.goto; closeAnimeSheet(); openAnimeSheet(r); };
  });
  const add = box.querySelector("[data-addres]");
  const form = box.querySelector("[data-form]");
  if (add && form){
    add.onclick = () => { form.style.display = form.style.display === "none" ? "flex" : "none"; };
    form.querySelector("[data-f-cancel]").onclick = () => { form.style.display = "none"; };
    form.querySelector("[data-f-save]").onclick = async () => {
      const kind = form.querySelector("[data-f-kind]").value;
      const url = form.querySelector("[data-f-url]").value.trim();
      if (!/^https?:\/\//i.test(url)) return toast("链接要以 http(s):// 开头");
      const code = form.querySelector("[data-f-code]").value.trim();
      const title = form.querySelector("[data-f-title]").value.trim();
      const r = await sb.from("resources").insert({ user_id:me.id, anime_rank:rank, kind, url, code: code || null, title: title || null });
      if (r.error) return toast(missingTable(r.error) ? "资源功能还没启用（跑一次脚本）" : "保存失败：" + r.error.message.slice(0, 36));
      toast("已添加，谢谢你");
      XT.loaded = false;
      await loadXT(true);
      closeAnimeSheet();
      openAnimeSheet(rank);
    };
  }
}

/* ---------- 交流中心 ---------- */
let xTab = "wall";
let xReqOpen = {};

renderWall = function(){ return renderExchange(); };

async function renderExchange(){
  const xTabs = [["wall", "留言墙"], ["req", "求片板"], ["scene", "名场面"], ["file", "共享文件"], ["lucky", "幸运番"], ["watch", "一起看"]];
  $("#main").innerHTML = `
    <div class="topbar"><div><h2>聊动漫</h2><p class="cnt" id="xcnt">留言 · 求片 · 名场面 · 文件 · 幸运番 · 一起看</p></div>
      <button class="copy-btn" id="xRefresh" type="button" aria-label="刷新" title="刷新">刷新</button></div>
    <div class="x-tabs" id="xTabs">
      ${xTabs.map(([k, t]) => `<button class="x-tab ${xTab === k ? "on" : ""}" data-xtab="${k}">${t}</button>`).join("")}
    </div>
    <div id="xBody"></div>
    <input type="file" id="xFile" accept="image/*" multiple style="display:none">
    <input type="file" id="xAny" multiple style="display:none">`;
  document.querySelectorAll("[data-xtab]").forEach(b => {
    b.onclick = () => { xTab = b.dataset.xtab; renderExchange(); };
  });
  $("#xRefresh").onclick = async () => { XT.loaded = false; await loadXT(true); renderExchange(); };
  if (xTab === "lucky"){ drawChatLucky(); return; }
  if (xTab === "watch"){ await drawChatWatch(); return; }
  await loadXT();
  if (xTab === "wall") drawWallPage();
  else if (xTab === "req") drawReqPage();
  else if (xTab === "scene") drawScenePage();
  else drawFilePage();
}

function drawChatLucky(){
  const host = $("#xBody");
  const c = $("#xcnt");
  if (c) c.textContent = "幸运番 · 今天抽到哪一部";
  if (!host) return;
  host.innerHTML = `<div id="doday"></div>`;
  drawDoday();
}

async function drawChatWatch(){
  const host = $("#xBody");
  const c = $("#xcnt");
  if (c) c.textContent = "每周一起看 · 投票选本周要补的番";
  if (!host) return;
  host.innerHTML = `<div id="watchSec"></div>`;
  await drawWatch();
}

function drawWallPage(){
  const host = $("#xBody");
  host.innerHTML = threadMarkup("wall", "在这里留一句话，所有成员都能看到。想看的番、吐槽、安利都行…");
  host.addEventListener("threadcount", e => {
    const c = $("#xcnt");
    if (c) c.textContent = e.detail ? `留言墙 · 共 ${e.detail} 条` : "还没有留言";
  });
  bindThread(host);
}

/* 求片板 */
function drawReqPage(){
  const host = $("#xBody");
  host.innerHTML = `
    <div class="sec">
      <div class="sec-hd"><h3>发一条请求</h3><p>求资源 / 求推荐 / 约一起看</p></div>
      <div class="x-compose">
        <div class="x-chips" id="rqKind">${Object.keys(XRQK).map((k, i) =>
          `<button class="chip ${i === 0 ? "on" : ""}" data-k="${k}">${XRQK[k]}</button>`).join("")}</div>
        <textarea id="rqBody" maxlength="200" placeholder="比如：求《孤独摇滚》的 BDRip 字幕包 / 有没有类似《化物语》的番"></textarea>
        <div class="x-row2"><span class="x-faint" id="rqCnt">0 / 200</span>
          <button class="cmt-send" id="rqSend" disabled>发布</button></div>
      </div>
    </div>
    <div class="sec"><div class="sec-hd"><h3>大家的请求</h3><p id="rqNum"></p></div>
      <div id="rqList"></div></div>`;
  let kind = "res";
  const ta = $("#rqBody"), cnt = $("#rqCnt"), send = $("#rqSend");
  document.querySelectorAll("#rqKind .chip").forEach(b => {
    b.onclick = () => { kind = b.dataset.k; document.querySelectorAll("#rqKind .chip").forEach(x => x.classList.toggle("on", x === b)); };
  });
  ta.oninput = () => { cnt.textContent = `${ta.value.length} / 200`; send.disabled = !ta.value.trim(); };
  send.onclick = async () => {
    const body = ta.value.trim();
    if (!body) return;
    send.disabled = true; send.textContent = "发布中";
    const r = await sb.from("requests").insert({ user_id:me.id, kind, body });
    send.textContent = "发布"; send.disabled = false;
    if (r.error) return toast(missingTable(r.error) ? "求片板还没启用（跑一次脚本）" : "发布失败");
    ta.value = ""; cnt.textContent = "0 / 200";
    toast("已发布");
    XT.loaded = false; await loadXT(true); drawReqPage();
  };
  drawReqList();
}

function reqParsed(r){
  const raw = String(r && r.body != null ? r.body : "").trim();
  let obj = null;
  if (raw && (raw[0] === "{" || raw[0] === "[")){ try{ obj = JSON.parse(raw); }catch(e){} }
  return { raw, obj };
}
function reqIsHidden(r){
  const k = String((r && r.kind) || "");
  if (k === "song" || k === "party" || k.startsWith("mu_")) return true;
  const { obj } = reqParsed(r);
  if (obj && !Array.isArray(obj)){
    if (obj.kind && ["nc", "url", "itunes", "bili"].indexOf(String(obj.kind)) >= 0) return true;
    if ((obj.t || obj.title) && (obj.id || obj.url || obj.a || obj.artist)) return true;
    if (obj.rank && (obj.when || obj.note)) return true;
  }
  return false;
}
function reqText(r){
  const { raw, obj } = reqParsed(r);
  if (raw && (raw[0] === "{" || raw[0] === "[")){
    if (obj) { const t = feedBodyText(raw); if (t) return t; }
    return raw.replace(/[{}"\[\]]/g, " ").replace(/\s+/g, " ").trim();
  }
  return raw;
}

function drawReqList(){
  const box = $("#rqList");
  if (!box) return;
  const num = $("#rqNum");
  if (XT.broken.requests){
    box.innerHTML = '<div class="hint">求片板还没启用：在 Supabase 跑一次建 <b>requests</b> 表的脚本。</div>';
    return;
  }
  const list = XT.reqs.filter(r => !reqIsHidden(r)).slice().sort((a, b) => (a.status === "done" ? 1 : 0) - (b.status === "done" ? 1 : 0));
  if (num) num.textContent = `${list.length} 条 · ${list.filter(r => r.status !== "done").length} 条待解决`;
  if (!list.length){ box.innerHTML = '<div class="hint">还没有人发请求。第一个求资源的人往往收获最多。</div>'; return; }
  box.innerHTML = list.map(r => {
    const can = r.user_id === me.id || me.role === "admin";
    const open = !!xReqOpen[r.id];
    return `<div class="x-req" data-rq="${r.id}">
      <div class="x-req-hd"><span class="x-tag">${XRQK[r.kind] || "请求"}</span><b>${esc(reqText(r))}</b>
        ${r.status === "done" ? '<span class="x-done">已解决</span>' : ""}</div>
      <div class="x-req-sub"><span>${esc(xName(r))} · ${when(r.created_at)}</span>
        <button class="x-link" data-toggle="${r.id}">${open ? "收起" : "回复"}</button>
        ${can ? `<button class="x-link" data-status="${r.id}">${r.status === "done" ? "改回待解决" : "标记已解决"}</button>
          <button class="x-link" data-delreq="${r.id}">删除</button>` : ""}
      </div>
      ${open ? `<div class="x-thread" data-thread="${r.id}">${skRow(2)}</div>` : ""}
    </div>`;
  }).join("");
  box.querySelectorAll("[data-toggle]").forEach(b => {
    b.onclick = () => {
      const id = b.dataset.toggle;
      xReqOpen[id] = !xReqOpen[id];
      drawReqList();
      if (xReqOpen[id]){
        const host = box.querySelector(`[data-thread="${id}"]`);
        const r = XT.reqs.find(x => String(x.id) === id);
        if (host && r) drawReqThread(host, r);
      }
    };
  });
  box.querySelectorAll("[data-delreq]").forEach(b => {
    b.onclick = async () => {
      if (!confirm("删除这条请求？回复也会一起消失。")) return;
      const id = b.dataset.delreq;
      await sb.from("guestbook").delete().eq("topic", "req:" + id);
      const r = await sb.from("requests").delete().eq("id", +id);
      if (r.error) return toast("删除失败");
      toast("已删除");
      XT.loaded = false; await loadXT(true); drawReqPage();
    };
  });
  box.querySelectorAll("[data-status]").forEach(b => {
    b.onclick = async () => {
      const r = XT.reqs.find(x => String(x.id) === b.dataset.status);
      if (!r) return;
      const next = r.status === "done" ? "open" : "done";
      const up = await sb.from("requests").update({ status:next }).eq("id", r.id);
      if (up.error) return toast("操作失败");
      r.status = next; drawReqList();
    };
  });
  Object.keys(xReqOpen).forEach(id => {
    if (!xReqOpen[id]) return;
    const host = box.querySelector(`[data-thread="${id}"]`);
    const r = XT.reqs.find(x => String(x.id) === id);
    if (host && r) drawReqThread(host, r);
  });
}

async function drawReqThread(host, r){
  const { data, error } = await sb.from("guestbook")
    .select("id,body,created_at,user_id,profiles(username)")
    .eq("topic", "req:" + r.id).order("created_at", { ascending:true }).limit(60);
  if (!host.isConnected) return;
  if (error){ host.innerHTML = '<div class="hint" style="margin:0">回复加载失败</div>'; return; }
  const list = data || [];
  host.innerHTML = `${list.length ? list.map(m => `<div class="x-msg"><b>${esc(xName(m))}</b>${esc(m.body)}<i>${when(m.created_at)}</i></div>`).join("")
      : '<div class="x-faint" style="padding:4px 0">还没有回复</div>'}
    <div style="display:flex;gap:6px;margin-top:8px">
      <input class="input" data-rr placeholder="回复这条请求…" style="flex:1;height:34px">
      <button class="cmt-send" data-rs style="height:34px">发送</button>
    </div>`;
  const input = host.querySelector("[data-rr]");
  const btn = host.querySelector("[data-rs]");
  btn.onclick = async () => {
    const body = input.value.trim();
    if (!body) return;
    btn.disabled = true;
    const ins = await sb.from("guestbook").insert({ user_id:me.id, topic:"req:" + r.id, body });
    btn.disabled = false;
    if (ins.error) return toast(missingTable(ins.error) ? "回复功能还没启用" : "发送失败");
    input.value = "";
    notify(r.user_id, "reply", "回复了你的请求", "req:" + r.id);
    drawReqThread(host, r);
  };
  input.addEventListener("keydown", e => { if (e.key === "Enter") btn.click(); });
}

/* 名场面 */
function matchAnime(name){
  const kw = (name || "").trim().toLowerCase();
  if (!kw) return null;
  return ANIME.find(a => (a.zh && a.zh.toLowerCase().includes(kw)) || a.t.toLowerCase().includes(kw)) || null;
}

function drawScenePage(){
  const host = $("#xBody");
  const list = XT.scenes;
  host.innerHTML = `
    <div class="sec">
      <div class="sec-hd"><h3>名场面</h3><p>截图 + 一句台词，攒成我们自己的表情包库</p></div>
      <button class="upload-btn" id="scUp">上传名场面</button>
      ${XT.broken.scenes ? '<div class="hint" style="margin-top:10px">名场面还没启用：去 Supabase 跑一次建 <b>scenes</b> 表的脚本。</div>' : ""}
      <div class="x-grid" id="scGrid">${list.length ? list.map(s => {
        const a = ANIME.find(x => x.r === +s.anime_rank);
        const tgt = "scene:" + s.id;
        const lk = likeCnt.get(tgt) || 0;
        const on = myLikes.has(tgt);
        const canDel = s.user_id === me.id || me.role === "admin";
        return `<div class="x-card">
          <img src="${esc(s.url)}" width="320" height="240" alt="" loading="lazy" data-sc="${esc(s.url)}" data-sid="${s.id}">
          ${canDel ? `<button class="x-del" data-del="${s.id}">删</button>` : ""}
          <button class="x-like ${on ? "on" : ""}" data-sl="${tgt}">❤ ${lk || ""}</button>
          <div class="x-line">${esc(s.line || "……")}<span>${esc(a ? (a.zh || a.t) : "未关联作品")} · ${esc(xName(s))}</span></div>
        </div>`;
      }).join("") : '<div class="x-empty">还没有名场面，上传第一张吧。</div>'}</div>
    </div>`;
  const up = $("#scUp");
  if (up) up.onclick = () => {
    const f = $("#xFile");
    f.onchange = async () => {
      const file = f.files && f.files[0];
      f.value = "";
      if (file) await addScene(file);
    };
    f.click();
  };
  host.querySelectorAll("[data-sl]").forEach(b => {
    b.onclick = async () => {
      await toggleLike(b.dataset.sl);
      const on = myLikes.has(b.dataset.sl);
      b.classList.toggle("on", on);
      b.innerHTML = `❤ ${likeCnt.get(b.dataset.sl) || ""}`;
    };
  });
  host.querySelectorAll("[data-del]").forEach(b => {
    b.onclick = async () => {
      if (!confirm("删除这张名场面？")) return;
      await sb.from("scenes").delete().eq("id", +b.dataset.del);
      toast("已删除");
      XT.loaded = false; await loadXT(true); drawScenePage();
    };
  });
  host.querySelectorAll("[data-sc]").forEach(img => {
    img.onclick = () => {
      lbOverride = XT.scenes.map(x => ({ id:"sc-" + x.id, url:x.url, title:x.line || "名场面", owner:null, created_at:x.created_at, profiles:null }));
      openPhoto("sc-" + img.dataset.sid);
    };
  });
}

async function addScene(file){
  const line = await askSheet("这段台词是什么", "比如：我不做人了，JOJO！");
  if (line === null) return;
  const an = await askSheet("出自哪部番", "填番名，帮你关联资料库（可留空）");
  if (an === null) return;
  toast("上传中…");
  try{
    const blob = await compress(file, 1400, .86);
    const path = `scenes/${me.id}/${Date.now()}-${Math.random().toString(36).slice(2, 6)}.jpg`;
    const up = await sb.storage.from("photos").upload(path, blob, { contentType:"image/jpeg" });
    if (up.error) throw up.error;
    const pub = sb.storage.from("photos").getPublicUrl(path);
    const a = matchAnime(an);
    const ins = await sb.from("scenes").insert({ user_id:me.id, anime_rank: a ? a.r : 0, url: pub.data.publicUrl, line: line || null });
    if (ins.error) throw ins.error;
    toast("已发布");
    XT.loaded = false;
    await loadXT(true);
    drawScenePage();
  }catch(e){
    toast("上传失败：" + String((e && e.message) || e).slice(0, 30));
  }
}

/* 共享文件 */
function drawFilePage(){
  const host = $("#xBody");
  const list = XT.files;
  host.innerHTML = `
    <div class="sec">
      <div class="sec-hd"><h3>共享文件</h3><p>字幕包 / 壁纸 / 清单，单个 50MB 内</p></div>
      <button class="upload-btn" id="flUp">上传文件</button>
      ${XT.broken.files ? '<div class="hint" style="margin-top:10px">共享文件还没启用：去 Supabase 跑一次建 <b>files</b> 表和存储桶的脚本。</div>' : ""}
      <div style="margin-top:12px">${list.length ? list.map(f => `<div class="x-file">
          <div class="x-fi">${esc(xExt(f.kind))}</div>
          <div class="x-fb"><b>${esc(f.name || "未命名")}</b><span>${esc(xName(f))} · ${xSize(f.size)} · ${when(f.created_at)}</span></div>
          <a class="x-go" href="${esc(f.url)}" target="_blank" rel="noopener" download>下载</a>
          ${(f.user_id === me.id || me.role === "admin") ? `<button class="x-go" data-delfile="${f.id}">删</button>` : ""}
        </div>`).join("") : '<div class="x-empty">还没有共享文件。字幕、壁纸、资源清单都可以丢进来。</div>'}</div>
    </div>`;
  host.querySelectorAll("[data-delfile]").forEach(b => {
    b.onclick = async () => {
      if (!confirm("删除这个文件？")) return;
      const r = await sb.from("files").delete().eq("id", +b.dataset.delfile);
      if (r.error) return toast("删除失败");
      toast("已删除");
      XT.loaded = false; await loadXT(true); drawFilePage();
    };
  });
  const up = $("#flUp");
  if (up) up.onclick = () => {
    const f = $("#xAny");
    f.onchange = async () => {
      const file = f.files && f.files[0];
      f.value = "";
      if (file) await addFile(file);
    };
    f.click();
  };
}

async function addFile(file){
  if (file.size > 50 * 1024 * 1024) return toast("单个文件别超过 50MB");
  toast("上传中…");
  try{
    const safe = file.name.replace(/[^\w.\-\u4e00-\u9fa5]+/g, "_").slice(-70);
    const path = `${me.id}/${Date.now()}-${safe}`;
    const up = await sb.storage.from("files").upload(path, file, { contentType: file.type || "application/octet-stream" });
    if (up.error) throw up.error;
    const pub = sb.storage.from("files").getPublicUrl(path);
    const ins = await sb.from("files").insert({ user_id:me.id, name:file.name, url:pub.data.publicUrl, kind:(file.name.split(".").pop() || "").toLowerCase(), size:file.size });
    if (ins.error) throw ins.error;
    toast("已上传");
    XT.loaded = false;
    await loadXT(true);
    drawFilePage();
  }catch(e){
    toast("上传失败：" + String((e && e.message) || e).slice(0, 30));
  }
}

/* ---------- 成员页扩展 ---------- */
const _renderMembers = renderMembers;
renderMembers = async function(){
  await _renderMembers();
  if (!me) return;
  await loadXT();
  const main = $("#main");
  if (!main || !main.querySelector(".m-card")) return;
  main.insertAdjacentHTML("beforeend", await membersExtra());
};

async function membersExtra(){
  const watching = new Map();
  XT.progAll.filter(p => p.state === "watching").forEach(p => {
    const a = ANIME.find(x => x.r === +p.anime_rank);
    if (!a) return;
    if (!watching.has(a.r)) watching.set(a.r, { a, who:[] });
    const u = people.find(x => x.id === p.user_id) || {};
    watching.get(a.r).who.push(u.username || "成员");
  });
  const rows = [...watching.values()].sort((x, y) => y.who.length - x.who.length).slice(0, 8);
  const tl = await loadTimeline();
  const started = people.length ? people[0] : null;
  const days = started && started.created_at ? Math.max(1, Math.round((Date.now() - new Date(started.created_at).getTime()) / 86400000)) : 0;
  const cnt = await sb.from("photos").select("id", { count:"exact", head:true });
  const photoTotal = (cnt && typeof cnt.count === "number" && cnt.count) ? cnt.count : photos.length;

  const watchHtml = rows.length ? rows.map(({ a, who }) => `<div class="x-file">
      <div class="x-fi" style="background:#fdeef1;color:var(--accent)">在看</div>
      <div class="x-fb"><b>${esc(a.zh || a.t)}</b><span>${esc(who.slice(0, 4).join("、"))}${who.length > 4 ? " 等 " + who.length + " 人" : ""}</span></div>
      <button class="x-go" data-watch="${a.r}">打开</button>
    </div>`).join("") : '<div class="x-empty">还没有人在看番。去动漫区标一个「在看」，这里就会亮起来。</div>';

  const tlHtml = `<div class="x-tl">
      ${started ? `<div>${esc(started.username)} 成为第一位成员<span>${when(started.created_at)}</span></div>` : ""}
      ${tl.first ? `<div>上传了第一张照片《${esc(tl.first.title || "未命名")}》<span>${when(tl.first.created_at)}</span></div>` : ""}
      ${tl.last ? `<div>最近一张照片更新<span>${when(tl.last.created_at)}</span></div>` : ""}
      <div>现在：${people.filter(p => p.status === "active").length} 位成员 · ${photoTotal} 张照片 · ${ANIME.length} 部番 · ${ratings.length} 条评分<span>${days ? "一起走过 " + days + " 天" : ""}</span></div>
    </div>`;

  return `<div class="sec"><div class="sec-hd"><h3>大家在看</h3><p>追番进度公开</p></div><div id="watchList">${watchHtml}</div></div>
    <div class="sec"><div class="sec-hd"><h3>纪念墙</h3><p>这条时间线是我们自己的</p></div>${tlHtml}</div>`;
}

async function loadTimeline(){
  if (XT.tl) return XT.tl;
  const [f, l] = await Promise.all([
    sb.from("photos").select("id,url,title,created_at").order("created_at", { ascending:true }).limit(1),
    sb.from("photos").select("id,url,title,created_at").order("created_at", { ascending:false }).limit(1)
  ]);
  XT.tl = { first:(f.data || [])[0], last:(l.data || [])[0] };
  return XT.tl;
}

function badgesOf(u){
  const out = [];
  const uid = u.id;
  const ph = photos.filter(p => p.owner === uid).length;
  if (u.role === "admin") out.push("管理员");
  if (ph >= 20) out.push("摄影师"); else if (ph >= 5) out.push("常驻上传");
  const rs = ratings.filter(r => r.user_id === uid).length;
  if (rs >= 20) out.push("影评人"); else if (rs >= 5) out.push("打分员");
  if ((memberSeen[uid] || 0) >= 30) out.push("看番狂人");
  const sc = scores[uid] || {};
  if (XT.scenes.filter(s => s.user_id === uid).length >= 3) out.push("名场面收藏家");
  if (XT.res.filter(r => r.user_id === uid).length >= 3) out.push("资源分享者");
  if (XT.files.filter(f => f.user_id === uid).length >= 3) out.push("文件管理员");
  if (!out.length) out.push("新面孔");
  return out;
}

const _openMember = openMember;
openMember = async function(u){
  await _openMember(u);
  const c = $("#memCard");
  if (!c) return;
  await loadXT();
  const anchor = c.querySelector(".mem-stats");
  if (!anchor) return;
  const mine = u.id === me.id;
  const badges = badgesOf(u);
  const myProg = XT.progAll.filter(p => p.user_id === u.id && p.state === "watching")
    .map(p => ANIME.find(a => a.r === +p.anime_rank)).filter(Boolean).slice(0, 6);
  const html = `<div class="mem-sec">
      <h4>徽章 <em>${badges.length} 枚</em></h4>
      <div>${badges.map(b => `<span class="x-badge">${esc(b)}</span>`).join("")}</div>
      <h4 style="margin-top:12px">简介 <em>${mine ? "可编辑" : ""}</em></h4>
      <div class="mem-msg" style="margin:0">${esc(u.bio || (mine ? "写一句介绍自己，别人打开你的主页就能看到。" : "这个人还没写简介。"))}</div>
      ${u.fav ? `<h4 style="margin-top:12px">本命番</h4><div class="mem-msg" style="margin:0">${esc(u.fav)}</div>` : ""}
      ${myProg.length ? `<h4 style="margin-top:12px">正在看 <em>${myProg.length} 部</em></h4>
        <div>${myProg.map(a => `<button class="chip" data-mprog="${a.r}" style="margin:0 4px 4px 0">${esc(a.zh || a.t)}</button>`).join("")}</div>` : ""}
      ${mine ? `<div style="margin-top:12px"><button class="mini" id="editProf">编辑我的资料</button></div>` : ""}
    </div>`;
  anchor.insertAdjacentHTML("afterend", html);
  c.querySelectorAll("[data-mprog]").forEach(b => {
    b.onclick = () => { $("#mem").classList.remove("on"); goTab("anime"); setTimeout(() => openAnimeSheet(+b.dataset.mprog), 400); };
  });
  const ep = document.getElementById("editProf");
  if (ep) ep.onclick = () => editProfile();
};

async function editProfile(){
  const bio = await askSheet("我的简介", "一句话介绍自己，可留空");
  if (bio === null) return;
  const fav = await askSheet("我的本命番", "填番名，比如 化物语");
  if (fav === null) return;
  const r = await sb.from("profiles").update({ bio: bio || null, fav: fav || null }).eq("id", me.id);
  if (r.error) return toast(missingTable(r.error) ? "资料字段还没建：跑一次脚本" : "保存失败");
  me.bio = bio; me.fav = fav;
  const target = people.find(p => p.id === me.id);
  if (target){ target.bio = bio; target.fav = fav; }
  toast("已保存");
  $("#mem").classList.remove("on");
  renderMembers();
}

/* ---------- 照片点赞通知 ---------- */
const _toggleLike = toggleLike;
toggleLike = async function(target){
  const had = myLikes.has(target);
  await _toggleLike(target);
  if (had || !myLikes.has(target)) return;
  const parts = String(target).split(":");
  if (parts[0] === "photo"){
    const p = photos.find(x => String(x.id) === parts[1]);
    if (p && p.owner) notify(p.owner, "like", "给你的照片点了爱心", "photo:" + parts[1]);
  } else if (parts[0] === "scene"){
    const s = XT.scenes.find(x => String(x.id) === parts[1]);
    if (s && s.user_id) notify(s.user_id, "like", "给你的名场面点了爱心", "scene:" + parts[1]);
  }
};

/* ---------- 首屏挂载 ---------- */
const _renderAppRoot = renderApp;
renderApp = function(){
  _renderAppRoot();
  injectBell();
  if (me) loadXT();
};

/* 消息弹层 */
(function(){
  const el = document.getElementById("notices");
  if (!el) return;
  el.onclick = e => { if (e.target.id === "notices") el.classList.remove("on"); };
  const c = document.getElementById("ntClose");
  if (c) c.onclick = () => el.classList.remove("on");
})();

/* 二次元氛围：飘落花瓣 */
(function(){
  try{
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var n = window.innerWidth < 600 ? 7 : 12;
    var box = document.createElement("div");
    box.className = "sakura";
    for (var i=0;i<n;i++){
      var p = document.createElement("i");
      p.className = "petal";
      var size = 7 + Math.random()*7;
      p.style.left = (Math.random()*100).toFixed(2) + "vw";
      p.style.width = size.toFixed(1) + "px";
      p.style.height = size.toFixed(1) + "px";
      p.style.opacity = (0.2 + Math.random()*0.3).toFixed(2);
      p.style.animationDuration = (12 + Math.random()*10).toFixed(1) + "s";
      p.style.animationDelay = (-Math.random()*20).toFixed(1) + "s";
      box.appendChild(p);
    }
    document.body.appendChild(box);
  }catch(e){}
})();


/* ---------- 取消评分 ---------- */
const _paintRate0 = paintRate;
paintRate = function(rank){
  _paintRate0(rank);
  const c = document.getElementById("adRateClear");
  if (c) c.style.display = (myRatings.get(rank) || 0) ? "inline-block" : "none";
};

async function clearRating(rank){
  const prev = myRatings.get(rank) || 0;
  if (!prev) return;
  myRatings.delete(rank);
  const g = ratingAgg.get(rank);
  if (g){
    g.sum -= prev; g.n -= 1;
    g.list = g.list.filter(x => x.name !== me.username);
    if (g.n <= 0) ratingAgg.delete(rank); else ratingAgg.set(rank, g);
  }
  paintRate(rank);
  const { error } = await sb.from("ratings").delete().eq("user_id", me.id).eq("anime_rank", rank);
  if (error){
    myRatings.set(rank, prev);
    paintRate(rank);
    toast("取消失败：" + error.message);
    return;
  }
  toast("已取消评分");
  try{ drawAnime(); drawRatingBoard(); }catch(e){}
}

const _openSheet2 = openAnimeSheet;
openAnimeSheet = function(rank){
  const p = _openSheet2(rank);
  Promise.resolve(p).then(() => {
    try{
      const btns = document.getElementById("adRateBtns");
      if (!btns || document.getElementById("adRateClear")) return;
      const b = document.createElement("button");
      b.id = "adRateClear";
      b.type = "button";
      b.className = "rate-clear";
      b.textContent = "取消评分";
      b.onclick = () => clearRating(rank);
      const wrap = btns.closest(".rate-wrap") || btns.parentNode;
      wrap.appendChild(b);
      paintRate(rank);
    }catch(e){}
  }).catch(() => {});
  return p;
};

/* ===================== v3 新增：主题 / 封面 / 搜索 / 动态 / 报告 ===================== */

/* --- 双主题：Ave Mujica · 暗黑假面人偶 / MyGO!!!!! · 雨后天晴 --- */
const THEME_KEY = "xz-theme";
const SKIN_KEY = "xz-skin";
const SKIN_ORDER = ["mygo", "mujica"];
const SKINS = {
  mujica: { name:"Ave Mujica", sub:"暗黑假面人偶", sym:"❦", tag:"MUJICA", colors:["#edd29a","#a31f3c","#14070d"], themeDark:"#080407", darkOnly:true, desc:"暗夜假面舞会 · 8 幅人偶剧场" },
  mygo: { name:"MyGO!!!!!", sub:"雨后天晴", sym:"♪", tag:"MYGO!!!!!", colors:["#ff8fb8","#ffc24d","#5fd0f5"], themeDark:"#eef7fd", darkOnly:false, desc:"雨后天晴 · 20 幅全员手账" }
};
const XZ_SKIN_SVG = {
  light: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 15.2A8.2 8.2 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2z"/></svg>`,
  dark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>`,
  mygo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.4"/><circle cx="16.5" cy="16" r="2.4"/></svg>`,
  mujica: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 15.4A8 8 0 0 1 8.6 4.5 8.3 8.3 0 1 0 19.5 15.4z"/><path d="M18.2 3.8l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z"/></svg>`,
  monogatari: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l2.6 6.2 6.6.5-5 4.3 1.6 6.4L12 16.6l-5.8 3.6 1.6-6.4-5-4.3 6.6-.5z"/><circle cx="19" cy="4" r="1" fill="currentColor" stroke="none"/></svg>`,
  kaguya: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z"/><path d="M12 8l3 4-3 4-3-4z"/></svg>`
};
let siteTheme = "dark";
let siteSkin = "mygo";
function themePref(){ return "dark"; }
function skinPref(){
  try{ var s = localStorage.getItem(SKIN_KEY); return (s === "mygo" || s === "mujica") ? s : "mygo"; }catch(e){ return "mygo"; }
}
function sysDark(){ return true; }
function themeBtnHtml(sk){ return XZ_SKIN_SVG[sk || siteSkin] || XZ_SKIN_SVG.dark; }
function applyTheme(){
  siteTheme = "dark";
  if (siteSkin !== "mygo" && siteSkin !== "mujica") siteSkin = skinPref();
  try{ localStorage.setItem(SKIN_KEY, siteSkin); localStorage.setItem(THEME_KEY, "dark"); }catch(e){}
  const de = document.documentElement, cur = SKINS[siteSkin] || SKINS.mygo;
  // data-skin 保留 Mujica 桌面布局基座；data-look 决定实际主题皮肤（v66：mygo 走浅色雨后天晴覆盖层）
  de.setAttribute("data-skin", "mujica");
  de.setAttribute("data-look", siteSkin);
  de.setAttribute("data-theme", "dark");
  const b = document.getElementById("themeBtn");
  if (b){
    b.innerHTML = themeBtnHtml(siteSkin);
    b.title = "当前主题 · " + cur.name + " " + cur.sub + "（点击切换）";
    b.setAttribute("aria-label", "切换主题");
  }
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", cur.themeDark || "#080407");
  // 动态品牌文案
  document.querySelectorAll(".bnav-brand span").forEach(function(el){ el.textContent = cur.name; });
  document.querySelectorAll(".bnav-foot").forEach(function(el){ el.textContent = siteSkin === "mygo" ? "♪ 迷子でも、一緒に奏でよう" : "❦ 假面舞会永不落幕"; });
  var crest = document.querySelector(".hh-crest"); if (crest) crest.textContent = siteSkin === "mygo" ? "MYGO!!!!!" : "SOYORIN";
  var sub = document.querySelector(".home-sub"); if (sub) sub.textContent = siteSkin === "mygo" ? "迷子でも、一緒に奏でよう · 社交 / 动漫 / 音乐 / 学习都在这里" : "社交 · 动漫 · 音乐 · 学习，四个板块都在这里";
  var foot = document.querySelector(".home-foot"); if (foot) foot.textContent = siteSkin === "mygo" ? "soyorin · 五个迷子与她们的春日乐队" : "soyorin · 只给这几个人看的地方";
  var ts = document.querySelector("#themeSheet .tskin-sub"); if (ts) ts.textContent = "MyGO!!!!! 雨后天晴 / Ave Mujica 暗黑假面人偶 · 点击切换，立即生效";
  document.querySelectorAll(".ci-hero .ci-hero-tag").forEach(function(el){ el.textContent = siteSkin === "mygo" ? "CINEMA · MyGO 放映厅" : "CINEMA · 假面放映厅"; });
}
/* v55：主题锁定 / 轻量模式 / 新手引导 */
let xzSkinLocked = false, xzPerfLite = false;
try{
  xzSkinLocked = localStorage.getItem("xzSkinLocked") === "1";
  xzPerfLite = localStorage.getItem("xzPerfLite") === "1";
}catch(e){}
function xzApplyPerf(){
  try{ document.documentElement.classList.toggle("xz-lite", !!xzPerfLite); }catch(e){}
  const lk = document.getElementById("tskinLock");
  if (lk){
    lk.classList.toggle("on", !!xzSkinLocked);
    const tx = xzSkinLocked ? "🔒 主题已锁定（当前主题不会被误切换）" : "🔓 锁定当前主题（防误触 / 自动切换）";
    if (lk.textContent !== tx) lk.textContent = tx;
  }
  const pf = document.getElementById("tskinPerf");
  if (pf){
    pf.classList.toggle("on", !!xzPerfLite);
    const tx = xzPerfLite ? "⚡ 轻量模式：已开启（隐藏背景装饰并减少动效）" : "⚡ 轻量模式：关闭（完整视觉与动效）";
    if (pf.textContent !== tx) pf.textContent = tx;
  }
}
function xzToggleSkinLock(){
  xzSkinLocked = !xzSkinLocked;
  try{ localStorage.setItem("xzSkinLocked", xzSkinLocked ? "1" : "0"); }catch(e){}
  xzApplyPerf();
  toast(xzSkinLocked ? "🔒 已锁定当前主题，点其他主题不会切换" : "🔓 已解锁主题，可以自由切换了");
}
function xzTogglePerfLite(){
  xzPerfLite = !xzPerfLite;
  try{ localStorage.setItem("xzPerfLite", xzPerfLite ? "1" : "0"); }catch(e){}
  xzApplyPerf();
  toast(xzPerfLite ? "⚡ 轻量模式已开启：隐藏背景装饰并减少动效" : "✨ 已恢复完整视觉与动效");
  if (tab === "home" && window.__xzHomeLiveT){
    try{ clearInterval(window.__xzHomeLiveT); }catch(e){}
    window.__xzHomeLiveT = setInterval(() => {
      if (tab === "home" && document.getElementById("homeLiveCard")) xzHomeLivePaint();
      else { clearInterval(window.__xzHomeLiveT); window.__xzHomeLiveT = null; }
    }, xzPerfLite ? 4000 : 1500);
  }
}
xzApplyPerf();
try{ window.__xzV55 = true; }catch(e){}
const XZ_GUIDE_STEPS = [
  { ic:"🏠", t:"首页「正在发生」", d:"不用翻菜单：首页直接看到谁在放映、谁在一起听，点一下加入；没人开场时可以一键开一场，还能接着上次的进度继续看。" },
  { ic:"🎬", t:"影视：贴链接就能一起看", d:"影视页贴 B 站链接，可以加入片单、立即放映或收藏；放映中所有人能暂停、拖进度、发弹幕，右上角「分享」把链接发给好友，点开自动加入放映厅。" },
  { ic:"🎧", t:"音乐：一起听、歌词和切歌投票", d:"进「一起听」全场同步播放；房间里有同步歌词、点歌排队和切歌投票（够票自动跳下一首），切到别的页面也能后台继续播放。" },
  { ic:"🪞", t:"社交与个性设置", d:"成员页能看到谁在线、正在看什么、正在听什么；动态流里可以给大家的足迹回应。主题面板底部还能锁定主题，或开启轻量模式让页面更省资源。" }
];
let xzGuideIdx = 0;
function xzGuideEnsure(){
  let m = document.getElementById("xzGuideMask");
  if (m) return m;
  m = document.createElement("div");
  m.id = "xzGuideMask"; m.className = "xz-guide-mask";
  m.innerHTML = `<div class="xz-guide-card" role="dialog" aria-modal="true" aria-label="新手引导"><button type="button" class="xz-guide-x" id="xzGuideX" aria-label="关闭">×</button><div class="xz-guide-ic" id="xzGuideIc"></div><h3 id="xzGuideT"></h3><p id="xzGuideD"></p><div class="xz-guide-dots" id="xzGuideDots"></div><div class="xz-guide-acts"><button type="button" class="xz-guide-skip" id="xzGuideSkip">跳过引导</button><button type="button" class="xz-guide-prev" id="xzGuidePrev">上一步</button><button type="button" class="xz-guide-next" id="xzGuideNext">下一步 →</button></div></div>`;
  document.body.appendChild(m);
  m.addEventListener("click", e => { if (e.target === m) xzGuideClose(); });
  document.getElementById("xzGuideX").onclick = xzGuideClose;
  document.getElementById("xzGuideSkip").onclick = xzGuideClose;
  document.getElementById("xzGuidePrev").onclick = () => { if (xzGuideIdx > 0){ xzGuideIdx--; xzGuidePaint(); } };
  document.getElementById("xzGuideNext").onclick = () => { if (xzGuideIdx >= XZ_GUIDE_STEPS.length - 1) xzGuideClose(); else { xzGuideIdx++; xzGuidePaint(); } };
  return m;
}
function xzGuidePaint(){
  xzGuideEnsure();
  const s = XZ_GUIDE_STEPS[xzGuideIdx] || XZ_GUIDE_STEPS[0];
  const ic = document.getElementById("xzGuideIc"), tt = document.getElementById("xzGuideT"), dd = document.getElementById("xzGuideD");
  if (ic) ic.textContent = s.ic;
  if (tt) tt.textContent = s.t;
  if (dd) dd.textContent = s.d;
  const dots = document.getElementById("xzGuideDots");
  if (dots) dots.innerHTML = XZ_GUIDE_STEPS.map((_, i) => `<i class="${i === xzGuideIdx ? "on" : ""}"></i>`).join("");
  const pv = document.getElementById("xzGuidePrev"), nx = document.getElementById("xzGuideNext");
  if (pv) pv.style.visibility = xzGuideIdx === 0 ? "hidden" : "visible";
  if (nx) nx.textContent = xzGuideIdx >= XZ_GUIDE_STEPS.length - 1 ? "开始逛逛 ✓" : "下一步 →";
}
function xzGuideOpen(idx){
  xzGuideIdx = Math.max(0, Math.min(XZ_GUIDE_STEPS.length - 1, Number(idx) || 0));
  xzGuidePaint();
  xzGuideEnsure().classList.add("on");
}
function xzGuideClose(){
  const m = document.getElementById("xzGuideMask");
  if (m) m.classList.remove("on");
  try{ localStorage.setItem("xzGuideDone", "1"); }catch(e){}
}
function xzGuideMaybeAuto(){
  try{ if (localStorage.getItem("xzGuideDone") === "1") return; }catch(e){}
  if (!me) return;
  setTimeout(() => {
    try{
      const m = document.getElementById("xzGuideMask");
      if (!m || !m.classList.contains("on")) xzGuideOpen(0);
    }catch(e){}
  }, 700);
}
function setSkin(skin, silent, force){
  if (SKIN_ORDER.indexOf(skin) < 0) skin = "mygo";
  if (xzSkinLocked && !force && skin !== siteSkin){
    toast("🔒 主题已锁定，先在主题面板底部点「解锁」再切换");
    xzApplyPerf();
    return;
  }
  var changed = siteSkin !== skin;
  siteSkin = skin; siteTheme = "dark";
  try{ localStorage.setItem("xz-skin-choice", "1"); }catch(e){}
  applyTheme();
  if (typeof drawLook === "function" && document.getElementById("lookSec")){ try{ drawLook(); }catch(e){} }
  if (document.getElementById("fortuneSec") && typeof drawFortune === "function"){ try{ drawFortune(); }catch(e){} }
  if (!silent && changed){
    toast(skin === "mygo" ? "已切换到 MyGO!!!!! · 雨后天晴" : "已切换到 Ave Mujica · 暗黑假面人偶");
  }
  try{ window.dispatchEvent(new CustomEvent("xz-skinchange", { detail:{ skin:skin } })); }catch(e){}
}
function toggleTheme(){ setSkin(siteSkin === "mygo" ? "mujica" : "mygo"); }
function renderThemeSheet(){
  const grid = document.getElementById("tskinGrid");
  if (!grid) return;
  grid.innerHTML = SKIN_ORDER.map(function(k){
    const s = SKINS[k], on = (k === siteSkin);
    return `<button class="tskin${on ? " on" : ""}" type="button" data-tskin="${k}" aria-pressed="${on}" style="--c1:${s.colors[0]};--c2:${s.colors[1]};--c3:${s.colors[2]}">
      <span class="tskin-pv"><em>${s.tag}</em><i class="tskin-sym">${s.sym}</i><i class="tskin-bar"></i><i class="tskin-bar s"></i></span>
      <b>${s.name}</b><small>${s.sub}${on ? " · 当前主题" : ""}</small><span class="tskin-ck">✓</span>
    </button>`;
  }).join("");
  grid.querySelectorAll("[data-tskin]").forEach(function(card){
    card.onclick = function(){
      setSkin(card.dataset.tskin);
      renderThemeSheet();
    };
  });
}
function openThemePicker(){
  const el = document.getElementById("themeSheet");
  if (!el) return;
  if (!el._bound){
    el._bound = true;
    el.onclick = e => { if (e.target === el || e.target.id === "tskinClose") closeThemePicker(); };
  }
  applyTheme();
  renderThemeSheet();
  const lk = document.getElementById("tskinLock"); if (lk) lk.onclick = () => xzToggleSkinLock();
  const pf = document.getElementById("tskinPerf"); if (pf) pf.onclick = () => xzTogglePerfLite();
  xzApplyPerf();
  el.classList.add("on");
}
function closeThemePicker(){ const el = document.getElementById("themeSheet"); if (el) el.classList.remove("on"); }
siteSkin = skinPref();
applyTheme();

/* --- 封面缩略图 --- */
function phThumb(){
  const d = document.createElement("div");
  d.className = "rank-thumb ph";
  d.textContent = "✿";
  return d;
}
const _drawAnimeV3 = drawAnime;
drawAnime = function(){
  _drawAnimeV3();
  const list = document.getElementById("alist");
  if (!list) return;
  list.querySelectorAll(".rank-row").forEach(row => {
    if (row.querySelector(".rank-thumb")) return;
    const a = ANIME.find(x => x.r === +row.dataset.r);
    let el;
    if (a && a.cover){
      el = new Image();
      el.className = "rank-thumb"; el.loading = "lazy"; el.alt = ""; el.src = a.cover;
      el.onerror = () => { el.replaceWith(phThumb()); };
    } else el = phThumb();
    const no = row.querySelector(".rank-no");
    if (no) no.insertAdjacentElement("afterend", el);
    else row.insertBefore(el, row.firstChild);
  });
  injectWantChip();
};

/* --- 名字工具 --- */
let peopleBusy = false;
async function ensurePeople(){
  if ((people || []).length) return people;
  if (peopleBusy) return people || [];
  peopleBusy = true;
  try{
    const r = await sb.from("profiles").select("id,username,role,status,created_at,bio,fav").limit(200);
    if (!r.error && (r.data || []).length) people = r.data;
  }catch(e){}
  peopleBusy = false;
  return people || [];
}
function userName(uid){
  const p = (people || []).find(x => x.id === uid);
  return p ? p.username : "某成员";
}
function animeOf(rank){ return ANIME.find(a => a.r === +rank) || null; }
function animeName(rank){ const a = animeOf(rank); return a ? (a.zh || a.t) : "一部作品"; }

/* --- 全站搜索 --- */
let sGB = null, sPhotosReady = false;
async function ensureSearchData(){
  if (!sPhotosReady && !(photos || []).length){
    sPhotosReady = true;
    const r = await sb.from("photos").select("id,url,title,owner,created_at").order("created_at", { ascending:false }).limit(200);
    if (!r.error) photos = r.data || [];
  }
  if (!sGB){
    const r = await sb.from("guestbook").select("id,user_id,body,created_at").order("created_at", { ascending:false }).limit(200);
    sGB = r.error ? [] : (r.data || []);
  }
}
function closeSearch(){
  const m = document.querySelector(".xs-mask");
  if (m) m.remove();
}
function openSearch(){
  if (document.querySelector(".xs-mask")) return;
  const mask = document.createElement("div");
  mask.className = "xs-mask";
  mask.innerHTML = `<div class="xs-box">
    <div class="xs-top"><input class="xs-in" id="xsIn" placeholder="搜番名 / 照片 / 留言 / 成员，或直接跳转…" autocomplete="off">
      <button class="ico-btn" id="xsClose">✕</button></div>
    <div class="xs-list" id="xsList"><div class="xs-none">输入关键词开始搜索</div></div>
  </div>`;
  document.body.appendChild(mask);
  mask.onclick = e => { if (e.target === mask) closeSearch(); };
  document.getElementById("xsClose").onclick = closeSearch;
  const inp = document.getElementById("xsIn");
  inp.focus();
  let timer = null;
  inp.oninput = () => {
    clearTimeout(timer);
    timer = setTimeout(() => runSearch(inp.value.trim()), 70);
  };
  inp.onkeydown = e => { if (e.key === "Escape") closeSearch(); };
  runSearch("");
  ensurePeople().catch(() => {}).then(() => ensureSearchData()).catch(() => {});
}
function xsGroup(title){
  return `<div class="xs-grp">${title}</div>`;
}
function runSearch(q){
  const host = document.getElementById("xsList");
  if (!host) return;
  if (!q){
    const quick = [
      ["home","首页","舞台大厅"],["album","相册","照片墙"],["anime","动漫库",ANIME.length + " 部番剧"],["music","音乐","点歌台 · 一起听"],
      ["english","英语角","单词 · 四六级"],["ansy","爱素文区","爱音 × 素世"],["members","成员","排行榜"],["wall","留言墙","说点什么"],
      ["topics","殿堂","年度名场面"],["rating","榜单","站内评分"]
    ];
    host.innerHTML = `<div class="xs-grp">快捷跳转</div><div class="xs-quick">${quick.map(([k,t,d]) => `<button type="button" class="xs-qbtn" data-xgo="${k}"><span>${t}</span><i>${esc(d)}</i></button>`).join("")}</div><div class="xs-grp">快捷动作</div><div class="xs-acts"><button type="button" class="xs-act" data-xact="random">🎲 随机抽一部番</button><button type="button" class="xs-act" data-xact="fortune">❦ 看今日运势签</button></div><div class="xs-hint">输入关键词搜索番剧 / 照片 / 留言 / 成员<br>Ctrl / ⌘ + K 打开命令面板 · Esc 关闭 · R 随机番剧 · G 后按 H / A / M / E / S / F 跳转</div>`;
    host.querySelectorAll("[data-xgo]").forEach(b => b.onclick = () => { const k = b.dataset.xgo; closeSearch(); goTab(k); });
    host.querySelectorAll("[data-xact]").forEach(b => b.onclick = () => {
      const a = b.dataset.xact; closeSearch();
      if (a === "random"){ if (typeof randomAnime === "function") randomAnime(); }
      else if (typeof focusFortune === "function") focusFortune();
    });
    return;
  }
  const low = q.toLowerCase();
  const hit = s => s && String(s).toLowerCase().includes(low);
  const ans = ANIME.filter(a => hit(a.zh) || hit(a.t)).sort((a, b) => (a.b || 9999) - (b.b || 9999)).slice(0, 10);
  const phs = (photos || []).filter(p => hit(p.title)).slice(0, 6);
  const pes = (people || []).filter(p => hit(p.username) || hit(p.bio)).slice(0, 6);
  const rss = (XT.res || []).filter(x => hit(x.title) || hit(x.note)).slice(0, 5);
  const scs = (XT.scenes || []).filter(x => hit(x.line)).slice(0, 4);
  const gbs = (sGB || []).filter(x => hit(x.body)).slice(0, 6);
  if (!ans.length && !phs.length && !pes.length && !rss.length && !scs.length && !gbs.length){
    host.innerHTML = `<div class="xs-none">没有找到「${esc(q)}」</div>`;
    return;
  }
  let html = "";
  if (ans.length){
    html += xsGroup(`作品 ${ans.length}`);
    html += ans.map(a => `<div class="xs-item" data-k="anime" data-v="${a.r}">
      ${a.cover ? `<img src="${a.cover}" width="28" height="38" loading="lazy" decoding="async" alt="">` : `<img alt="">`}
      <div class="t"><b>${esc(a.zh || a.t)}</b><span>${esc(a.t)} · ${a.y} · ${esc(a.f || "TV")}</span></div>
      <span style="font-size:11px;color:var(--faint)">#${a.b || "-"}</span></div>`).join("");
  }
  if (phs.length){
    html += xsGroup(`照片 ${phs.length}`);
    html += phs.map(p => `<div class="xs-item" data-k="photo" data-v="${p.id}">
      <img src="${p.url}" width="28" height="38" loading="lazy" alt=""><div class="t"><b>${esc(p.title || "无标题")}</b><span>${esc(userName(p.owner))}</span></div></div>`).join("");
  }
  if (pes.length){
    html += xsGroup(`成员 ${pes.length}`);
    html += pes.map(p => `<div class="xs-item" data-k="member" data-v="${p.id}">
      <img alt="" width="28" height="28" loading="lazy" decoding="async" style="width:28px;height:28px;border-radius:50%;background:${colorOf(p.username)}">
      <div class="t"><b>${esc(p.username)}</b><span>${esc(p.bio || "soyorin 的一员")}</span></div></div>`).join("");
  }
  if (gbs.length){
    html += xsGroup(`留言 ${gbs.length}`);
    html += gbs.map(g => `<div class="xs-item" data-k="wall" data-v=""><div class="t"><b>${esc(userName(g.user_id))}</b><span>${esc(g.body)}</span></div></div>`).join("");
  }
  if (rss.length){
    html += xsGroup(`资源 ${rss.length}`);
    html += rss.map(r => `<div class="xs-item" data-k="res" data-v="${esc(r.url)}"><div class="t"><b>${esc(r.title || "资源")}</b><span>${esc(r.note || r.kind || "")}</span></div></div>`).join("");
  }
  if (scs.length){
    html += xsGroup(`名场面 ${scs.length}`);
    html += scs.map(s => `<div class="xs-item" data-k="scene" data-v="${s.anime_rank}"><div class="t"><b>${esc(s.line || "名场面")}</b><span>${esc(animeName(s.anime_rank))}</span></div></div>`).join("");
  }
  host.innerHTML = html;
  host.querySelectorAll(".xs-item").forEach(it => {
    it.onclick = () => {
      const k = it.dataset.k, v = it.dataset.v;
      closeSearch();
      if (k === "anime") openAnimeSheet(+v);
      else if (k === "photo") openPhoto(v);
      else if (k === "member"){ const p = (people || []).find(x => x.id === v); if (p) openMember(p); }
      else if (k === "wall"){ goTab("wall"); }
      else if (k === "res"){ goTab("wall"); if (v) window.open(v, "_blank"); }
      else if (k === "scene") openAnimeSheet(+v);
    };
  });
}

/* --- 动态流 --- */
let feedData = null, feedBusy = false;
async function loadFeed(force){
  if (feedData && !force) return feedData;
  if (feedBusy) return feedData || { ev: [] };
  feedBusy = true;
  try{
    const [mk, rt, gb, ph, rq] = await Promise.all([
      sb.from("marks").select("user_id,anime_rank,created_at").order("created_at", { ascending:false }).limit(70),
      sb.from("ratings").select("user_id,anime_rank,score,created_at").order("created_at", { ascending:false }).limit(70),
      sb.from("guestbook").select("id,user_id,body,created_at").order("created_at", { ascending:false }).limit(40),
      sb.from("photos").select("id,owner,title,url,created_at").order("created_at", { ascending:false }).limit(40),
      sb.from("requests").select("id,user_id,kind,body,status,created_at").order("created_at", { ascending:false }).limit(40)
    ]);
    const ev = [];
    (mk.data || []).forEach(x => ev.push({ t:x.created_at, k:"mark", uid:x.user_id, rank:+x.anime_rank }));
    (rt.data || []).forEach(x => ev.push({ t:x.created_at, k:"rate", uid:x.user_id, rank:+x.anime_rank, score:x.score }));
    (gb.data || []).forEach(x => ev.push({ t:x.created_at, k:"wall", uid:x.user_id, body:x.body }));
    (ph.data || []).forEach(x => ev.push({ t:x.created_at, k:"photo", uid:x.owner, id:x.id, title:x.title }));
    (rq.data || []).forEach(x => {
      const rk0 = String(x.kind || "");
      if (rk0.startsWith("mu_") || rk0.startsWith("xz_")) return;
      if (x.kind === "party"){
        let d = {};
        try{ d = JSON.parse(x.body || "{}"); }catch(err){}
        ev.push({ t:x.created_at, k:"party", uid:x.user_id, body:x.body, id:x.id, status:x.status, rank:d.rank });
      }
      else ev.push({ t:x.created_at, k:"req", rk:x.kind || "req", uid:x.user_id, body:x.body });
    });
    (XT.res || []).forEach(x => ev.push({ t:x.created_at, k:"res", uid:x.user_id, title:x.title }));
    (XT.scenes || []).forEach(x => ev.push({ t:x.created_at, k:"scene", uid:x.user_id, rank:+x.anime_rank, line:x.line }));
    (XT.files || []).forEach(x => ev.push({ t:x.created_at, k:"file", uid:x.user_id, name:x.name }));
    ev.sort((a, b) => String(b.t || "").localeCompare(String(a.t || "")));
    feedData = { ev: ev.slice(0, 90) };
  }finally{ feedBusy = false; }
  return feedData;
}
const FEED_ICO = { mark:"🎬", rate:"⭐", wall:"💬", photo:"📷", party:"🍿", req:"📮", res:"🔗", scene:"🎞", file:"📁" };
function feedBodyText(body){
  const s = String(body == null ? "" : body).trim();
  if (!s) return "";
  if (s[0] === "{" || s[0] === "["){
    try{
      const o = JSON.parse(s);
      if (Array.isArray(o)){
        return o.map(x => (x && typeof x === "object") ? (x.t || x.title || x.name || x.text || "") : String(x)).filter(Boolean).join(" / ");
      }
      if (o && typeof o === "object"){
        const t = o.t || o.title || o.name || o.text || o.msg || o.content || "";
        const a = o.a || o.artist || o.author || "";
        if (t) return String(t) + (a ? " - " + a : "");
        return Object.keys(o).map(k => o[k]).filter(v => typeof v === "string" && v.trim() && !/^https?:\/\//.test(v.trim())).slice(0, 2).join(" · ");
      }
    }catch(err){}
  }
  return s;
}
function feedLine(e){
  const N = `<b class="hl" data-frank="${e.rank || 0}">${esc(animeName(e.rank))}</b>`;
  if (e.k === "mark") return `看过 ${N}`;
  if (e.k === "rate") return `给 ${N} 打了 <b>${e.score}</b> 分`;
  if (e.k === "wall"){
    const text = feedBodyText(e.body);
    return text ? `留言：${esc(text.slice(0, 70))}` : "在留言墙留了一句话";
  }
  if (e.k === "photo") return `上传了照片 <span class="hl" data-fphoto="${e.id}">${esc(e.title || "无标题")}</span>`;
  if (e.k === "party"){
    let d = {};
    try{ d = JSON.parse(e.body || "{}"); }catch(err){}
    return `约大家一起看 ${N} ｜ ${esc(d.when || "时间待定")}${d.note ? " · " + esc(d.note) : ""}`;
  }
  if (e.k === "req"){
    const raw = String(e.body || "");
    let o = null;
    try{ o = JSON.parse(raw); }catch(err){}
    const isSong = e.rk === "song" || (o && typeof o === "object" && ["nc", "itunes", "bili", "url"].indexOf(o.kind) >= 0);
    if (isSong){
      const title = (o && (o.t || o.title || o.name)) || "一首歌";
      const artist = o && (o.a || o.artist);
      return `在点歌台点了《${esc(title)}》${artist ? " · " + esc(artist) : ""}`;
    }
    const text = feedBodyText(raw);
    const label = ({ res: "在求片板求资源", rec: "在求片板求推荐", watch: "在求片板约大家一起看" })[e.rk] || "在求片板留言";
    return text ? `${label}：${esc(text.slice(0, 70))}` : label;
  }
  if (e.k === "res") return `分享了资源 ${esc(e.title || "")}`;
  if (e.k === "scene") return `收藏了 ${N} 的名场面`;
  if (e.k === "file") return `上传了文件 ${esc(e.name || "")}`;
  return "";
}
async function renderFeed(){
  const main = $("#main");
  if (!main) return;
  main.innerHTML = `<div class="topbar">
      <div><h2>动态</h2><p class="cnt">大家的看番足迹</p></div>
      <button class="x-chip" id="repBtn">年度报告</button>
      <button class="x-chip" id="wantBtn">我的想看</button>
    </div>
    <div id="feedBody"><div class="skeleton" style="height:64px;border-radius:14px;margin-bottom:9px"></div>
      <div class="skeleton" style="height:64px;border-radius:14px;margin-bottom:9px"></div>
      <div class="skeleton" style="height:64px;border-radius:14px"></div></div>`;
  const rb = document.getElementById("repBtn");
  if (rb) rb.onclick = () => openReport();
  const wb = document.getElementById("wantBtn");
  if (wb) wb.onclick = () => openWantList();
  await Promise.all([ensurePeople().catch(() => {}), (XT.loaded ? Promise.resolve() : loadXT().catch(() => {}))]);
  const data = await loadFeed(true);
  const body = document.getElementById("feedBody");
  if (!body) return;
  const ev = data.ev || [];
  ev.forEach(e => { if (!e._id) e._id = [e.k, e.uid || "", e.id || "", e.rank || "", String(e.t || "")].join("|"); });
  const reactMap = {}, mineReact = new Set();
  try{
    const rr = await muTimeout(sb.from("requests").select("id,user_id,body").eq("kind", "xz_feed_react").order("created_at", { ascending:false }).limit(300), 8000);
    (rr && !rr.error && Array.isArray(rr.data) ? rr.data : []).forEach(row => {
      let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
      if (!o || !o.tid || !o.e) return;
      const tid = String(o.tid), em = String(o.e);
      const m = reactMap[tid] || (reactMap[tid] = {});
      m[em] = (m[em] || 0) + 1;
      if (me && String(o.uid || row.user_id) === String(me.id)) mineReact.add(tid + "|" + em);
    });
  }catch(e){}
  if (!ev.length){
    body.innerHTML = `<div class="empty">还没有足迹<br>去「动漫」点开一部作品，标记看过或打个分，这里就会长出一条时间线</div>`;
    return;
  }
  let html = "", day = "";
  ev.forEach(e => {
    const d = String(e.t || "").slice(0, 10);
    if (d !== day){ day = d; html += `<div class="feed-day">${d || "更早"}</div>`; }
    const nm = userName(e.uid);
    html += `<div class="xf-item">
      <div class="xf-av" style="background:${colorOf(nm)}">${esc(nm.slice(0, 1))}</div>
      <div class="xf-main"><b>${esc(nm)}</b> <span class="w">${feedLine(e)}</span>
        <div class="xf-time">${FEED_ICO[e.k] || "·"} ${when(e.t)}</div>
        <div class="xf-reacts">${xzFeedReactsHtml(e._id, reactMap, mineReact)}</div></div>
      ${e.k === "party" ? `<button class="xf-act" data-join="${e.id}">${e.status === "joined" ? "已约上" : "我来"}</button>` : ""}
    </div>`;
  });
  body.innerHTML = html;
  body.querySelectorAll("[data-frank]").forEach(b => { if (+b.dataset.frank) b.onclick = () => openAnimeSheet(+b.dataset.frank); });
  body.querySelectorAll("[data-fphoto]").forEach(b => { if (b.dataset.fphoto) b.onclick = () => openPhoto(b.dataset.fphoto); });
  body.querySelectorAll(".xf-react").forEach(b => {
    b.onclick = async () => {
      if (!me || b.disabled) return;
      const tid = b.dataset.react, em = b.dataset.e;
      b.disabled = true; b.classList.add("on");
      const num = b.querySelector("b"); const prev = num ? (+num.textContent || 0) : 0;
      if (num) num.textContent = String(prev + 1);
      const payload = { tid:tid, uid:String(me.id), name:me.username || "某成员", e:em, at:Date.now() };
      try{
        const ir = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:"xz_feed_react", body:JSON.stringify(payload), status:"open" }), 8000);
        if (ir && ir.error) throw ir.error;
        toast("已回应 " + em);
      }catch(err){
        if (num) num.textContent = String(prev);
        b.disabled = false; b.classList.remove("on");
        toast("回应没发出去，稍后再试");
      }
    };
  });
  body.querySelectorAll("[data-join]").forEach(b => {
    b.onclick = async () => {
      b.disabled = true; b.textContent = "…";
      const r = await sb.from("requests").update({ status:"joined" }).eq("id", b.dataset.join);
      if (r.error){ toast("约失败：" + r.error.message.slice(0, 30)); b.disabled = false; b.textContent = "我来"; return; }
      toast("约上了，记得准时开播");
      b.textContent = "已约上";
      feedData = null;
    };
  });
}

/* --- 想看清单 --- */
function wantRanks(){
  if (!me) return [];
  return (XT.progAll || []).filter(p => p.user_id === me.id && p.state === "want").map(p => +p.anime_rank);
}
async function toggleWant(rank){
  if (!me) return;
  const has = wantRanks().includes(+rank);
  if (has){
    const r = await sb.from("progress").delete().eq("user_id", me.id).eq("anime_rank", rank);
    if (r.error) return toast("移出失败：" + r.error.message.slice(0, 30));
    XT.progAll = XT.progAll.filter(p => !(p.user_id === me.id && +p.anime_rank === +rank));
    toast("已移出想看");
  } else {
    const r = await sb.from("progress").upsert({ user_id:me.id, anime_rank:rank, state:"want", updated_at:new Date().toISOString() });
    if (r.error) return toast("加不进去：" + r.error.message.slice(0, 30));
    XT.progAll.push({ user_id:me.id, anime_rank:rank, state:"want" });
    toast("加入想看，之后在「动态 → 我的想看」里能看到");
  }
  paintWantBtn(rank);
}
function paintWantBtn(rank){
  const b = document.getElementById("adWant");
  if (!b) return;
  const has = wantRanks().includes(+rank);
  b.textContent = has ? "✓ 已在想看" : "＋ 想看";
  b.classList.toggle("on", has);
}
function openWantList(){
  const rows = wantRanks().map(r => animeOf(r)).filter(Boolean);
  const m = document.createElement("div");
  m.className = "xs-mask";
  m.innerHTML = `<div class="xs-box"><div class="xs-top"><b style="flex:1;font-size:14px">我的想看 · ${rows.length} 部</b>
      <button class="ico-btn" id="wlClose">✕</button></div>
    <div class="xs-list">${rows.length ? rows.map(a => `<div class="xs-item" data-v="${a.r}">
      ${a.cover ? `<img src="${a.cover}" width="28" height="38" loading="lazy" decoding="async" alt="">` : `<img alt="">`}
      <div class="t"><b>${esc(a.zh || a.t)}</b><span>${a.y} · ${esc(a.f || "TV")}</span></div>
      <span style="font-size:11px;color:var(--faint)">#${a.b || "-"}</span></div>`).join("")
      : `<div class="xs-none">还没有想看的番<br>在任意作品里点「＋ 想看」就会加进来</div>`}</div></div>`;
  document.body.appendChild(m);
  m.onclick = e => { if (e.target === m) m.remove(); };
  document.getElementById("wlClose").onclick = () => m.remove();
  m.querySelectorAll(".xs-item").forEach(it => {
    it.onclick = () => { m.remove(); openAnimeSheet(+it.dataset.v); };
  });
}

/* --- 一起看 --- */
async function inviteParty(rank){
  const when_ = await askSheet("约个时间一起看", "比如 周六晚 8 点，看前 3 集");
  if (!when_) return;
  const note = await askSheet("补一句话（可留空）", "比如 谁先到谁泡茶 / 聊到哪算哪");
  const body = JSON.stringify({ rank, when: when_, note: note || "" });
  const r = await sb.from("requests").insert({ user_id: me.id, kind: "party", body, status: "open" });
  if (r.error) return toast("发不出去：" + r.error.message.slice(0, 40));
  toast("已发到动态，等大家来约");
  feedData = null;
}

/* --- 分享图 --- */
function loadImg(src){
  return new Promise((res, rej) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => res(im);
    im.onerror = () => rej(new Error("封面取不到"));
    im.src = src;
  });
}
async function shareCard(rank){
  const a = animeOf(rank);
  if (!a) return;
  toast("正在生成分享图…");
  const W = 900, H = 1200;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const x = cv.getContext("2d");
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#201a26"); g.addColorStop(.5, "#2b2033"); g.addColorStop(1, "#1a1a20");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const rg = x.createRadialGradient(W * .8, 60, 10, W * .8, 60, 700);
  rg.addColorStop(0, "rgba(242,130,154,.35)"); rg.addColorStop(1, "rgba(242,130,154,0)");
  x.fillStyle = rg; x.fillRect(0, 0, W, H);
  let drew = false;
  if (a.cover){
    try{
      const im = await loadImg(a.cover);
      const bw = 420, bh = 560;
      const sx = Math.max(bw / im.width, bh / im.height);
      const sw = bw / sx, sh = bh / sx;
      x.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, 90, 200, bw, bh);
      drew = true;
    }catch(err){}
  }
  if (!drew){
    x.fillStyle = "rgba(255,255,255,.10)";
    x.fillRect(90, 200, 420, 560);
    x.fillStyle = "rgba(255,255,255,.55)";
    x.font = "600 40px serif";
    x.fillText("soyorin · 动漫", 170, 470);
  }
  x.fillStyle = "#fff";
  x.font = "700 72px serif";
  const title = a.zh || a.t;
  wrapText(x, title, 90, 830, 740, 86);
  x.fillStyle = "rgba(255,255,255,.55)";
  x.font = "400 30px sans-serif";
  wrapText(x, a.t, 90, 900, 740, 40);
  x.fillStyle = "rgba(255,255,255,.75)";
  x.font = "400 30px sans-serif";
  x.fillText([a.y + " 年", a.f || "TV", a.e ? a.e + " 集" : "连载中"].join("  ·  "), 90, 960);
  const avg = ratingAgg.get(a.r);
  x.fillStyle = "#f2829a";
  x.font = "700 68px serif";
  if (avg) x.fillText((avg.sum / avg.n).toFixed(1) + " / 10", 90, 1060);
  else { x.font = "500 34px sans-serif"; x.fillText("还没人打分，等你来", 90, 1050); }
  const mine = myRatings.get(a.r) || 0;
  if (mine){
    x.fillStyle = "rgba(255,255,255,.8)";
    x.font = "500 30px sans-serif";
    x.fillText("我给了 " + mine + " 分", 90, 1110);
  }
  x.fillStyle = "rgba(255,255,255,.35)";
  x.font = "400 26px sans-serif";
  x.fillText("Bangumi 第 " + (a.b || "-") + " 名  ·  soyorin · 我们的私人动漫资料库", 90, H - 60);
  const url = "4mq4tyh4vttea.doubao.link";
  x.textAlign = "right";
  x.fillStyle = "rgba(255,255,255,.28)";
  x.fillText(url, W - 60, H - 60);
  x.textAlign = "left";
  cv.toBlob(b => {
    if (!b) return toast("生成失败");
    const a2 = document.createElement("a");
    a2.href = URL.createObjectURL(b);
    a2.download = "soyorin-" + title.replace(/[\\/:*?"<>|]/g, "") + ".png";
    a2.click();
    setTimeout(() => URL.revokeObjectURL(a2.href), 3000);
    toast("分享图已保存");
  }, "image/png");
}
function wrapText(ctx, text, x0, y0, maxW, lh){
  let line = "", y = y0;
  for (const ch of String(text || "")){
    if (ctx.measureText(line + ch).width > maxW && line){ ctx.fillText(line, x0, y); line = ch; y += lh; }
    else line += ch;
  }
  if (line) ctx.fillText(line, x0, y);
}

/* --- 年度报告 --- */
async function openReport(){
  const main = $("#main");
  if (!main) return;
  main.innerHTML = `<div class="topbar"><div><h2>年度报告</h2><p class="cnt">统计中…</p></div>
    <button class="x-chip" id="repBack">返回动态</button></div>
    <div id="repBody"><div class="skeleton" style="height:120px;border-radius:16px"></div></div>`;
  const back = document.getElementById("repBack");
  if (back) back.onclick = () => renderFeed();
  const rep = await buildReport();
  const cntEl = document.querySelector("#main .cnt");
  if (cntEl) cntEl.textContent = rep.year + " 年 · 我的看番总结";
  const host = document.getElementById("repBody");
  if (!host) return;
  const y = rep.year;
  host.innerHTML = `${rep.empty ? `<div class="hint" style="margin-bottom:12px">${y} 年还没有记录。标记看过、打分、上传照片，明年这里就有内容了。</div>` : ""}
    <div class="xr-grid">
      <div class="xr-cell"><em>看过</em><div class="xr-num">${rep.marks}<small>部</small></div></div>
      <div class="xr-cell"><em>评过</em><div class="xr-num">${rep.rates}<small>部</small></div></div>
      <div class="xr-cell"><em>我的均分</em><div class="xr-num">${rep.avg ? rep.avg.toFixed(2) : "-"}<small>/10</small></div></div>
      <div class="xr-cell"><em>上传照片</em><div class="xr-num">${rep.photos}<small>张</small></div></div>
      <div class="xr-cell xr-wide"><em>${y} 年最爱的作品</em>
        <div class="xr-num" style="font-size:17px">${rep.top ? esc(rep.top) : "-"}</div>
        ${rep.topScore ? `<div style="font-size:11px;color:var(--faint);margin-top:2px">我给了 ${rep.topScore} 分</div>` : ""}
      </div>
      <div class="xr-cell xr-wide"><em>每个月看了几部</em>
        <div class="xr-bars">${rep.month.map((n, i) => `<div class="xr-bar"><span class="n">${i + 1}月</span>
          <span class="b"><i style="width:${rep.mmax ? Math.round(n / rep.mmax * 100) : 0}%"></i></span>
          <span style="width:22px;text-align:right">${n}</span></div>`).join("")}</div>
      </div>
      <div class="xr-cell xr-wide"><em>口味年代</em>
        <div class="xr-bars">${rep.decade.map(d => `<div class="xr-bar"><span class="n">${d[0]}s</span>
          <span class="b"><i style="width:${rep.dmax ? Math.round(d[1] / rep.dmax * 100) : 0}%"></i></span>
          <span style="width:22px;text-align:right">${d[1]}</span></div>`).join("")}</div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-bottom:14px">
      <button class="x-chip" id="repShot">保存成图片</button>
      <button class="x-chip" id="repRefresh">重新统计</button>
    </div>`;
  const shot = document.getElementById("repShot");
  if (shot) shot.onclick = () => reportImage(rep);
  const rf = document.getElementById("repRefresh");
  if (rf) rf.onclick = () => openReport();
}
async function buildReport(){
  const y = new Date().getFullYear();
  const [mk, rt, ph] = await Promise.all([
    sb.from("marks").select("anime_rank,created_at").eq("user_id", me.id),
    sb.from("ratings").select("anime_rank,score,created_at").eq("user_id", me.id),
    sb.from("photos").select("id,created_at").eq("owner", me.id)
  ]);
  const inY = d => String(d || "").slice(0, 4) === String(y);
  const marks = (mk.data || []).filter(x => inY(x.created_at));
  const rates = (rt.data || []).filter(x => inY(x.created_at));
  const photosN = (ph.data || []).filter(x => inY(x.created_at)).length;
  const month = Array.from({ length:12 }, () => 0);
  marks.forEach(x => { const m = +String(x.created_at || "").slice(5, 7); if (m >= 1 && m <= 12) month[m - 1]++; });
  const mmax = Math.max(...month, 0);
  const avg = rates.length ? rates.reduce((s, x) => s + (+x.score || 0), 0) / rates.length : 0;
  let top = null, topScore = 0;
  rates.forEach(x => { if ((+x.score || 0) > topScore){ topScore = +x.score; top = +x.anime_rank; } });
  const decades = [1970, 1980, 1990, 2000, 2010, 2020];
  const dcount = decades.map(() => 0);
  marks.forEach(x => {
    const a = animeOf(x.anime_rank);
    if (!a) return;
    const idx = decades.findIndex((d, i) => a.y >= d && (i === decades.length - 1 || a.y < decades[i + 1]));
    if (idx >= 0) dcount[idx]++;
  });
  const dmax = Math.max(...dcount, 0);
  return {
    year: y, marks: marks.length, rates: rates.length, photos: photosN, avg,
    month, mmax, decade: decades.map((d, i) => [d, dcount[i]]), dmax,
    top: top ? animeName(top) : "", topScore,
    empty: !marks.length && !rates.length && !photosN
  };
}
function reportImage(rep){
  const W = 1080, H = 1500;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const x = cv.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#2a1f2e"); g.addColorStop(1, "#141419");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = "#f2829a";
  x.font = "600 34px serif";
  x.fillText("soyorin · 我的 " + rep.year, 90, 160);
  x.fillStyle = "#fff";
  x.font = "700 96px serif";
  x.fillText(rep.year + " 年度报告", 90, 280);
  const rows = [
    ["看过", rep.marks + " 部"], ["评过", rep.rates + " 部"],
    ["我的均分", rep.avg ? rep.avg.toFixed(2) + " / 10" : "-"], ["上传照片", rep.photos + " 张"],
    ["最爱的作品", rep.top || "-"]
  ];
  let yy = 420;
  rows.forEach(([k, v]) => {
    x.fillStyle = "rgba(255,255,255,.45)"; x.font = "400 30px sans-serif";
    x.fillText(k, 90, yy);
    x.fillStyle = "#fff"; x.font = "600 40px serif";
    x.fillText(v, 400, yy);
    yy += 88;
  });
  x.fillStyle = "rgba(255,255,255,.45)"; x.font = "400 30px sans-serif";
  x.fillText("每月", 90, yy + 20);
  const bw = 78, gap = 12, base = yy + 200;
  rep.month.forEach((n, i) => {
    const h = rep.mmax ? Math.max(4, Math.round(n / rep.mmax * 160)) : 4;
    x.fillStyle = i % 2 ? "#a98bd8" : "#f2829a";
    x.fillRect(90 + i * (bw + gap), base - h, bw, h);
    x.fillStyle = "rgba(255,255,255,.4)"; x.font = "400 20px sans-serif";
    x.fillText(String(i + 1), 90 + i * (bw + gap) + 26, base + 28);
  });
  x.fillStyle = "rgba(255,255,255,.3)"; x.font = "400 26px sans-serif";
  x.fillText("soyorin · 我们的私人动漫资料库", 90, H - 70);
  cv.toBlob(b => {
    if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = "soyorin-" + rep.year + "年度报告.png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    toast("报告图已保存");
  }, "image/png");
}

/* --- 评分短评 --- */
let shortMap = new Map();
async function loadShort(){
  const r = await sb.from("comments").select("user_id,anime_rank,body,created_at").order("created_at", { ascending:false }).limit(400);
  shortMap = new Map();
  (r.data || []).forEach(c => { if (!shortMap.has(+c.anime_rank)) shortMap.set(+c.anime_rank, { uid:c.user_id, body:c.body }); });
}
const _drawRatingPageV3 = drawRatingPage;
drawRatingPage = function(){
  _drawRatingPageV3();
  document.querySelectorAll(".rp-card").forEach(card => {
    if (card.querySelector(".rp-short")) return;
    const s = shortMap.get(+card.dataset.r);
    if (!s || !s.body) return;
    const t = card.querySelector(".rp-t");
    if (!t) return;
    t.insertAdjacentHTML("beforeend", `<span class="rp-short" style="display:block;font-size:11px;color:var(--muted);margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">“${esc(s.body)}” — ${esc(userName(s.uid))}</span>`);
  });
};

/* --- 详情抽屉扩展：封面 / 想看 / 分享 / 一起看 / 短评 --- */
const _openSheetV3 = openAnimeSheet;
openAnimeSheet = function(rank){
  const p = _openSheetV3(rank);
  Promise.resolve(p).then(() => {
    try{
      const a = animeOf(rank);
      const box = document.getElementById("adBox");
      if (!a || !box) return;
      const head = box.querySelector(".ad-head");
      if (head && a.cover && !head.querySelector(".ad-cover")){
        const im = new Image();
        im.className = "ad-cover"; im.alt = ""; im.src = a.cover;
        im.onerror = () => im.remove();
        head.insertBefore(im, head.firstChild);
      }
      const acts = box.querySelector(".ad-acts");
      if (acts && !document.getElementById("adWant")){
        acts.insertAdjacentHTML("beforeend", `<button class="x-chip" id="adWant" style="height:auto">＋ 想看</button>
          <button class="x-chip" id="adParty">🍿 一起看</button>
          <button class="x-chip" id="adShare">分享图</button>`);
      }
      const wb = document.getElementById("adWant");
      if (wb) wb.onclick = () => toggleWant(rank);
      paintWantBtn(rank);
      const pb = document.getElementById("adParty");
      if (pb) pb.onclick = () => inviteParty(rank);
      const sh = document.getElementById("adShare");
      if (sh) sh.onclick = () => shareCard(rank);
      const rw = box.querySelector(".rate-wrap");
      if (rw && !document.getElementById("adShortWrap")){
        rw.insertAdjacentHTML("beforeend", `<div id="adShortWrap" style="display:flex;gap:7px;margin-top:9px">
          <input id="adShort" maxlength="60" placeholder="留一句短评，会显示在榜单里"
            style="flex:1;min-width:0;height:36px;border-radius:9px;border:1px solid var(--line);background:var(--bg);padding:0 10px;font-size:12.5px;color:var(--ink);outline:none;font-family:inherit">
          <button class="x-chip" id="adShortSave">存</button></div>`);
        const sv = document.getElementById("adShortSave");
        if (sv) sv.onclick = async () => {
          const inp = document.getElementById("adShort");
          const body = (inp.value || "").trim();
          if (!body) return toast("先写一句再存");
          sv.disabled = true;
          const r = await sb.from("comments").insert({ user_id: me.id, anime_rank: rank, body });
          sv.disabled = false;
          if (r.error) return toast("存不上：" + r.error.message.slice(0, 40));
          inp.value = "";
          toast("短评已发布，榜单里会显示");
          shortMap.set(+rank, { uid: me.id, body });
          try{ loadComments(rank); }catch(e){}
        };
      }
    }catch(e){}
  }).catch(() => {});
  return p;
};

/* --- 成员口味相似度 --- */
const _openMemberV3 = openMember;
openMember = async function(u){
  await _openMemberV3(u);
  try{
    const c = document.getElementById("memCard");
    if (!c || u.id === me.id) return;
    const mine = ratings.filter(r => r.user_id === me.id);
    const theirs = ratings.filter(r => r.user_id === u.id);
    if (!mine.length || !theirs.length) return;
    const myMap = new Map(mine.map(r => [+r.anime_rank, +r.score]));
    let dot = 0, na = 0, nb = 0, common = 0;
    theirs.forEach(r => {
      const s = +r.score, mr = myMap.get(+r.anime_rank);
      nb += s * s;
      if (mr != null){ dot += s * mr; na += mr * mr; common++; }
    });
    if (!common) return;
    const sim = dot / (Math.sqrt(na) * Math.sqrt(nb)) || 0;
    const pct = Math.max(0, Math.min(100, Math.round(sim * 100)));
    const anchor = c.querySelector(".mem-stats");
    if (!anchor || c.querySelector(".sim-wrap")) return;
    anchor.insertAdjacentHTML("afterend", `<div class="sim-wrap">
      <span>口味相似度</span><span class="sim-bar"><i style="width:${pct}%"></i></span>
      <b style="color:${pct >= 60 ? "var(--accent)" : "var(--muted)"};font-weight:600">${pct}%</b>
    </div><div style="font-size:11px;color:var(--faint);margin-top:3px">你们共同评过 ${common} 部${pct >= 60 ? "，口味挺合拍" : ""}</div>`);
  }catch(e){}
};

/* --- 上传压缩自适应 --- */
const _compressV3 = compress;
compress = function(file, maxSide = 1600, quality = .85){
  const big = file && file.size > 3 * 1024 * 1024;
  return _compressV3(file, big ? 1360 : maxSide, big ? .78 : quality);
};

/* --- 顶部栏：社交 / 动漫 / 音乐 / 英语 四大板块 --- */
const XZ_IC = s => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`;
const XZ_SEARCH_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`;
const XZ_ICONS = {
  home: XZ_IC(`<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>`),
  search: XZ_IC(`<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>`),
  sun: XZ_IC(`<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/>`),
  moon: XZ_IC(`<path d="M20 15.2A8.2 8.2 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2z"/>`),
  social: XZ_IC(`<circle cx="9" cy="8" r="3"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16 14.2c2.6.2 4.5 2 4.5 4.5"/>`),
  anime: XZ_IC(`<rect x="3" y="5" width="18" height="13" rx="3"/><path d="M10 9l4.5 2.5L10 14z" fill="currentColor" stroke="none"/><path d="M8 21h8"/>`),
  study: XZ_IC(`<path d="M4 5.5c2.5-.8 5.5-.8 8 .8 2.5-1.6 5.5-1.6 8-.8v13c-2.5-.8-5.5-.8-8 .8-2.5-1.6-5.5-1.6-8-.8z"/><path d="M12 6.3v13"/>`),
  album: XZ_IC(`<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l4.5-4 3.5 3 3-2.5 5 4"/>`),
  topics: XZ_IC(`<path d="M4 17l1.5-9 4.5 4 2-6 2 6 4.5-4L20 17z"/><path d="M5 20h14"/>`),
  music: XZ_IC(`<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>`),
  english: XZ_IC(`<path d="M4 5.5c2.5-.8 5.5-.8 8 .8 2.5-1.6 5.5-1.6 8-.8v13c-2.5-.8-5.5-.8-8 .8-2.5-1.6-5.5-1.6-8-.8z"/><path d="M12 6.3v13"/>`),
  ansy: XZ_IC(`<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>`),
  cinema: XZ_IC(`<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M7 5.5v13M17 5.5v13M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/><path d="M10.5 10l4 2-4 2z" fill="currentColor" stroke="none"/>`)
};
const XZ_VIEW_HERO = {
  album:"相册 · 把日常装进画框", wall:"聊动漫 · 找到同好", feed:"动态 · 大家都在做什么", members:"成员 · soyorin 的朋友们",
  anime:"动画资料库 · 今晚看哪一部？", rating:"榜单 · 大家心中的神作",
  topics:"殿堂 · 年度名场面", ansy:"爱素文区 · 千早爱音 × 长崎素世", music:"点歌台 · 一起听同一首歌", english:"学习 · 今天也背几个单词",
  cinema:"放映厅 · 一起看 B 站", cinelib:"放映片单 · 想一起看的都在这", cinefav:"收藏片单 · 想珍藏的都在这",
  musiclib:"歌单 · 每个人的私人收藏", musicrank:"榜单 · 最受欢迎的歌与听众", musicroom:"一起听 · 同一个节拍"
};
const BOARDS = [
  { id:"social", name:"社交", icon:"✿", tabs:[["album","相册"],["wall","聊动漫"],["feed","动态"],["members","成员"]] },
  { id:"anime", name:"动漫", icon:"✦", tabs:[["anime","动漫"],["rating","榜单"],["topics","殿堂"],["ansy","爱素文区"]] },
  { id:"cinema", name:"影视", icon:"cinema", tabs:[["cinema","一起看"],["cinelib","片单"],["cinefav","收藏"]] },
  { id:"music", name:"音乐", icon:"music", tabs:[["music","点歌台"],["musiclib","歌单"],["musicrank","榜单"],["musicroom","一起听"]] },
  { id:"english", name:"学习", icon:"✎", tabs:[["english","英语角"]] }
];
const BOTTOM_TABS = [{ id:"home", name:"首页", icon:"home" }].concat(BOARDS.map(b => ({ id:b.id, name:b.name, icon:b.id === "english" ? "study" : b.id })));
const NAV_LIST = [["home","首页"]].concat.apply([], BOARDS.map(b => b.tabs));
function onMusicTab(){ return tab === "music" || tab === "musiclib" || tab === "musicrank" || tab === "musicroom"; }
const BOARD_LAST = {};
function boardOf(tab){
  for (let i = 0; i < BOARDS.length; i++){
    const t = BOARDS[i].tabs;
    for (let j = 0; j < t.length; j++) if (t[j][0] === tab) return BOARDS[i];
  }
  return null;
}
let xzHistReady = false;
function xzValidTab(k){ return k === "home" || NAV_LIST.some(t => t[0] === k); }
function xzUrlFor(k){
  return location.pathname + location.search + (k === "home" ? "" : "#" + k);
}
function xzInitHistory(){
  if (xzHistReady) return;
  let k = "home";
  try{
    const st = history.state;
    const m = String(location.hash || "").match(/^#\/?([a-z]+)/i);
    const hk = m ? m[1].toLowerCase() : "";
    if (st && st.xz && xzValidTab(st.tab)) k = st.tab;
    else if (hk && xzValidTab(hk)) k = hk;
  }catch(e){}
  tab = k;
  xzHistReady = true;
  try{ history.replaceState({ xz:true, tab:k, scrollY:0 }, "", xzUrlFor(k)); }catch(e){}
}
function xzPushTab(prevTab, k){
  if (!xzHistReady) return;
  try{
    const cur = history.state && history.state.xz ? history.state : { xz:true, tab:prevTab };
    const prev = xzValidTab(cur.tab) ? cur.tab : prevTab;
    history.replaceState(Object.assign({}, cur, { xz:true, tab:prev, scrollY: window.scrollY || 0 }), "", xzUrlFor(prev));
    history.pushState({ xz:true, tab:k, scrollY:0 }, "", xzUrlFor(k));
  }catch(e){}
}
function goTab(k, opts){
  opts = opts || {};
  if (!k || !xzValidTab(k)) k = "home";
  const prev = tab, same = prev === k;
  if (!opts.fromHistory && !same) xzPushTab(prev, k);
  tab = k;
  renderApp();
  if (!opts.keepScroll) window.scrollTo({ top:0, behavior:"instant" });
}
window.addEventListener("popstate", function(e){
  if (!me) return;
  const st = e.state || {};
  let k = (st.xz && xzValidTab(st.tab)) ? st.tab : "";
  if (!k){
    const m = String(location.hash || "").match(/^#\/?([a-z]+)/i);
    const hk = m ? m[1].toLowerCase() : "";
    k = (hk && xzValidTab(hk)) ? hk : "home";
  }
  // 切回上一页前先收起残留弹层
  try{
    const lb = document.getElementById("lb");
    if (lb && lb.classList.contains("on")){ lb.classList.remove("on"); lbItem = null; }
    const mem = document.getElementById("mem");
    if (mem && mem.classList.contains("on")) mem.classList.remove("on");
    if (typeof closeSearch === "function") closeSearch();
  }catch(err){}
  goTab(k, { fromHistory:true });
  const y = (st && typeof st.scrollY === "number") ? st.scrollY : 0;
  if (y > 0){
    let tries = 0;
    const restore = () => {
      if (tab !== k) return;
      try{ window.scrollTo(0, y); }catch(err){}
      if (++tries < 5 && Math.abs((window.scrollY || 0) - y) > 4) setTimeout(restore, 90);
    };
    requestAnimationFrame(restore);
  }
});
renderApp = function(){
  if (tab !== "home" && window.__xzHomeLiveT){ try{ clearInterval(window.__xzHomeLiveT); }catch(e){} window.__xzHomeLiveT = null; }
  if (tab !== "members" && window.__xzMemLiveT){ try{ clearInterval(window.__xzMemLiveT); }catch(e){} window.__xzMemLiveT = null; }
  try{ if (typeof muBgSyncTab === "function") muBgSyncTab(); }catch(e){}
  if (document.getElementById("adSheet")) closeAnimeSheet();
  const curBoard = boardOf(tab);
  try{ document.documentElement.classList.toggle("xz-on-music", !!(curBoard && curBoard.id === "music")); }catch(e){}
  try{ document.documentElement.dataset.tab = tab; }catch(e){}
  if (curBoard) BOARD_LAST[curBoard.id] = tab;
  const hero = XZ_VIEW_HERO[tab] || "";
  const crumb = tab === "home" ? "首页 · 舞台大厅" : esc((XZ_VIEW_HERO[tab] || "页面").split(" · ")[0]);
  const quickLinks = [["album","相册"],["anime","动漫库"],["music","点歌台"],["musicroom","一起听"],["cinema","影视"],["english","英语角"],["ansy","爱素文区"]];
  root.innerHTML = `<header><div class="hd">
      <button class="logo" id="logoHome" title="回到首页"><i></i>soyorin</button>
      <button class="ico-btn" id="searchBtn" title="全站搜索（按 / 快速打开）" aria-label="全站搜索">${XZ_ICONS.search}<span class="hd-search-tx">搜索番剧、音乐、成员…</span><kbd class="hd-kbd">/</kbd></button>
      <span class="hd-crumb">${crumb}</span>
      <span class="hd-spacer" style="flex:1"></span>
      <button class="ico-btn bili-hd-btn" id="biliHdBtn" title="B站画质说明：站内 720P；1080P / 4K 请到 B 站原页登录观看" aria-label="B站高清画质说明"><span class="hd-bili-long">B站高清</span><span class="hd-bili-short">HD</span></button>
      <button class="ico-btn" id="xzGuideBtn" title="新手引导：4 步快速上手" aria-label="新手引导">?</button>
      <button class="ico-btn" id="themeBtn" title="唯一主题 · Ave Mujica 暗黑假面人偶" aria-label="查看当前主题">${themeBtnHtml()}</button>
      <button class="me-chip" data-tab="members"><span class="dot" style="background:${colorOf(me.username)}">${esc(me.username.slice(0, 1))}</span><b>${esc(me.username)}</b></button>
      <button class="quit" onclick="signOut()">退出</button>
    </div>${curBoard && curBoard.tabs.length > 1 ? `<div class="subnav"><div class="subnav-in">${curBoard.tabs.map(([k, t]) => `<button class="sub-btn ${tab === k ? "on" : ""}" data-tab="${k}"${tab === k ? ' aria-current="page"' : ''}>${t}</button>`).join("")}</div></div>` : ""}</header>
    <main id="main" class="xz-view xz-view-${tab}" data-hero="${esc(hero)}"></main>
    <nav class="bnav" id="bnav" aria-label="主导航">
      <div class="bnav-brand"><i></i><div><b>soyorin</b><span>Ave Mujica</span></div></div>
      <div class="bnav-in">${BOTTOM_TABS.map(t => {
      const active = t.id === "home" ? tab === "home" : !!(curBoard && curBoard.id === t.id);
      return `<button class="bnav-btn nav-btn${active ? " on" : ""}" ${t.id === "home" ? `data-home="1"` : `data-board="${t.id}"`} aria-label="${t.name}"${active ? ' aria-current="page"' : ''}><span class="bnav-ic">${XZ_ICONS[t.icon] || ""}</span><span class="bnav-tx">${t.name}</span></button>`;
    }).join("")}</div>
      <div class="bnav-quick" aria-label="常去页面"><span class="bnav-quick-t">常去舞台</span>${quickLinks.map(([k, t]) => `<button type="button" class="bnav-quick-btn${tab === k ? " on" : ""}" data-quick="${k}">${t}</button>`).join("")}</div>
      <div class="bnav-foot">❦ 假面舞会永不落幕</div>
    </nav>`;
  document.querySelectorAll(".nav-btn[data-board]").forEach(b => {
    b.onclick = () => {
      const bd = BOARDS.filter(x => x.id === b.dataset.board)[0];
      if (!bd) return;
      if (curBoard && curBoard.id === bd.id) goTab(bd.tabs[0][0]);
      else goTab(BOARD_LAST[bd.id] || bd.tabs[0][0]);
    };
  });
  const homeNb = document.querySelector("#bnav [data-home]");
  if (homeNb) homeNb.onclick = () => goTab("home");
  document.querySelectorAll(".sub-btn[data-tab]").forEach(b => { b.onclick = () => goTab(b.dataset.tab); });
  const lh = document.getElementById("logoHome");
  if (lh) lh.onclick = () => goTab("home");
  const chip = document.querySelector(".me-chip");
  if (chip) chip.onclick = () => { goTab("members"); };
  const sbBtn = document.getElementById("searchBtn");
  if (sbBtn) sbBtn.onclick = () => openSearch();
  document.querySelectorAll(".bnav-quick-btn[data-quick]").forEach(b => {
    b.onclick = () => goTab(b.dataset.quick);
  });
  if (!window.__xzSearchHotkey){
    window.__xzSearchHotkey = true;
    document.addEventListener("keydown", e => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target || {};
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable) return;
      const btn = document.getElementById("searchBtn");
      if (btn){ e.preventDefault(); btn.click(); }
    });
  }
  const thBtn = document.getElementById("themeBtn");
  if (thBtn) thBtn.onclick = () => openThemePicker();
  const gdBtn = document.getElementById("xzGuideBtn");
  if (gdBtn) gdBtn.onclick = () => xzGuideOpen(0);
  const hdBtn = document.getElementById("biliHdBtn");
  if (hdBtn) hdBtn.onclick = () => openBiliHdHelp();
  applyTheme();

  if (tab === "home") renderHome();
  else if (tab === "album") renderAlbum();
  else if (tab === "anime") renderAnime();
  else if (tab === "rating"){
    const go = () => { if (!shortMap.size) loadShort().finally(() => renderRatingPage()); else renderRatingPage(); };
    ensurePeople().then(go).catch(go);
  }
  else if (tab === "topics") renderTopics();
  else if (tab === "wall") renderWall();
  else if (tab === "feed") renderFeed();
  else if (onMusicTab()) renderMusic();
  else if (tab === "cinema") renderCinema();
  else if (tab === "cinelib") renderCinemaLib();
  else if (tab === "cinefav") renderCinemaFav();
  else if (tab === "english") renderEnglish();
  else if (tab === "ansy") renderAnsy();
  else renderMembers();

  injectBell();
  if (me){ loadXT(); if (tab === "anime") injectWantChip(); try{ if (typeof muLiveStart === "function") muLiveStart(); if (typeof ciStart === "function") ciStart(); }catch(e){} }  /* v64: 音视频块懒加载，未加载时先跳过 */
  try{ if (typeof ciAfterRender === "function") ciAfterRender(); }catch(e){}
  try{ if (typeof xzGuideMaybeAuto === "function") xzGuideMaybeAuto(); }catch(e){}
};

/* 动漫页顶部挂「想看 N 部」入口 */
function injectWantChip(){
  if (document.getElementById("wantChip")) return;
  let tries = 0;
  const tick = () => {
    if (document.getElementById("wantChip")) return;
    const bar = document.querySelector("#main .chips") || document.querySelector("#main .topbar");
    if (!bar){ if (++tries < 12) setTimeout(tick, 90); return; }
    const b = document.createElement("button");
    b.id = "wantChip";
    b.className = "chip";
    b.textContent = `想看 ${wantRanks().length} 部`;
    b.onclick = () => openWantList();
    const cnt = document.getElementById("acount");
    if (cnt && cnt.parentNode === bar) bar.insertBefore(b, cnt);
    else bar.appendChild(b);
    if (!document.getElementById("randChip")){
      const rc = document.createElement("button");
      rc.id = "randChip"; rc.className = "chip"; rc.textContent = "🎲 随机一部";
      rc.onclick = () => { if (typeof randomAnime === "function") randomAnime(); };
      if (cnt && cnt.parentNode === bar) bar.insertBefore(rc, cnt);
      else bar.appendChild(rc);
    }
  };
  setTimeout(tick, 40);
}

/* 全局键盘：Esc 关搜索 / Ctrl+K 开搜索 */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeSearch();
  if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")){ e.preventDefault(); openSearch(); }
});

/* ===== 详情抽屉：评分分布柱状图（仿 Bangumi 条目页） ===== */
const _paintRateDist = paintRate;
paintRate = function(rank){
  _paintRateDist(rank);
  try{
    const btns = document.getElementById("adRateBtns");
    if (!btns) return;
    const host = btns.closest(".rate-wrap") || btns.parentNode;
    if (!host) return;
    let box = host.querySelector(".rate-dist");
    if (!box){
      box = document.createElement("div");
      box.className = "rate-dist";
      box.id = "adRateDist";
      host.appendChild(box);
    }
    const g = ratingAgg.get(rank);
    if (!g || !g.n){ box.innerHTML = ""; return; }
    const bins = Array(10).fill(0);
    g.list.forEach(x => { const k = Math.round(+x.score); if (k >= 1 && k <= 10) bins[k-1]++; });
    const max = Math.max.apply(null, bins.concat([1]));
    const mine = Math.round(myRatings.get(rank) || 0);
    const avg = (g.sum / g.n);
    box.innerHTML = `<div class="rd-cap"><span>评分分布</span><span>均分 ${avg.toFixed(1)} · ${g.n} 人</span></div>
      <div class="rd-bars">${bins.map((c, i) => {
        return `<div class="rd-col${mine === i+1 ? " mine" : ""}" title="${i+1} 分 · ${c} 人">
          <i style="height:${Math.max(2, Math.round(c / max * 46))}px"></i><b>${c || ""}</b><span>${i+1}</span></div>`;
      }).join("")}</div>`;
  }catch(e){}
};

/* ===== 图片兜底：加载失败时隐藏裂图，保留渐变底 ===== */
addEventListener("error", function(e){
  const t = e.target;
  if (!t || t.tagName !== "IMG" || t.dataset.failed) return;
  t.dataset.failed = "1";
  t.classList.add("img-fail");
  t.src = "data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E";
}, true);

/* ===== 继续追：我在看的作品（仿 Kitsu / Annict 的 Continue Watching） ===== */
function paintCW(){
  try{
    const list = document.getElementById("alist");
    if (!list) return;
    const old = document.getElementById("xwWrap");
    const watching = [];
    XT.prog.forEach((st, r) => {
      if (st !== "watching") return;
      const a = ANIME.find(x => x.r === r);
      if (a) watching.push(a);
    });
    if (!watching.length){ if (old) old.remove(); return; }
    watching.sort((x, y) => (y.s || 0) - (x.s || 0));
    const box = old || document.createElement("div");
    if (!old){ box.id = "xwWrap"; box.className = "cw-wrap"; list.parentNode.insertBefore(box, list); }
    box.innerHTML = `<div class="cw-hd"><b>继续追</b><span>${watching.length} 部在看</span></div>
      <div class="cw-row">${watching.slice(0, 14).map(a => `<div class="cw-card" data-r="${a.r}">
        <div class="cw-art">${a.cover ? `<img src="${a.cover}" width="300" height="400" alt="" loading="lazy">` : `<span>${esc((a.zh || a.t).slice(0,1))}</span>`}</div>
        <b>${esc(a.zh || a.t)}</b><span>${a.e ? "共 " + a.e + " 集" : esc(a.f || "TV")}</span>
      </div>`).join("")}</div>`;
    box.querySelectorAll(".cw-card").forEach(c => c.onclick = () => openAnimeSheet(+c.dataset.r));
  }catch(e){}
}

const _drawAnimeCW = drawAnime;
drawAnime = function(){
  _drawAnimeCW();
  paintCW();
};

const _loadXTCW = loadXT;
loadXT = async function(force){
  await _loadXTCW(force);
  if (tab === "anime") paintCW();
};

/* ===================== 每日签到 ===================== */
function dstr(d){ const p = n => ("0" + n).slice(-2); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }

async function drawCheckin(){
  const host = document.getElementById("ckSec");
  if (!host) return;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const since = new Date(today); since.setDate(since.getDate() - 60);
  let rows = [], broken = false;
  try{
    const r = await sb.from("checkin").select("day,user_id").gte("day", dstr(since));
    if (r.error){
      const msg = r.error.message || "";
      if (/does not exist|42P01|schema cache|Could not find/i.test(msg)) broken = true;
      else throw r.error;
    } else rows = r.data || [];
  }catch(e){ broken = true; }
  if (!document.getElementById("ckSec")) return;

  const dayOf = x => String(x.day || "").slice(0, 10);
  const mine = new Set(rows.filter(x => me && x.user_id === me.id).map(dayOf));
  const todayS = dstr(today);
  const signed = mine.has(todayS);

  let streak = 0;
  const cur = new Date(today);
  if (!signed) cur.setDate(cur.getDate() - 1);
  let guard = 0;
  while (mine.has(dstr(cur)) && guard++ < 400){ streak++; cur.setDate(cur.getDate() - 1); }
  const todayNum = new Date(todayS + "T00:00:00").getTime();

  const mon = new Date(today);
  mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
  let week = "";
  for (let i = 0; i < 7; i++){
    const d = new Date(mon); d.setDate(mon.getDate() + i);
    const ds = dstr(d), on = mine.has(ds), fu = d.getTime() > todayNum;
    week += `<i class="${on ? "on" : ""}${fu ? " fu" : ""}" title="${ds}"></i>`;
  }
  const allToday = new Set(rows.filter(x => dayOf(x) === todayS).map(x => x.user_id)).size;
  const hsDay = document.getElementById("hsDay"); if (hsDay) hsDay.textContent = allToday;
  const total = mine.size;

  host.innerHTML = `<div class="ck-wrap">
    <div class="ck-top">
      <div class="ck-l">
        <b>${signed ? "今天已签" : "今天还没签到"}</b>
        <span>连续 <em>${streak}</em> 天 · 累计 ${total} 天 · 今天全站 ${allToday} 人</span>
      </div>
      <button class="ck-b" id="ckBtn"${signed ? " disabled" : ""}>${signed ? "已签 ✓" : "签到"}</button>
    </div>
    <div class="ck-w">${week}</div>
  </div>${broken ? `<div class="wy-tip" style="margin:-8px 0 12px">签到表还没建：跑一次「每日签到」的 SQL 就能签了。</div>` : ""}`;

  const btn = document.getElementById("ckBtn");
  if (btn && !signed && !broken) btn.onclick = async () => {
    btn.disabled = true; btn.textContent = "…";
    const { error } = await sb.from("checkin").insert({ user_id: me.id, day: todayS });
    if (error){
      if (/duplicate|23505/i.test(error.message || "")){ toast("今天已经签过了"); drawCheckin(); return; }
      toast("签到失败：" + error.message);
      btn.disabled = false; btn.textContent = "签到";
      return;
    }
    toast("签到成功 · 连续 " + (streak + 1) + " 天");
    drawCheckin();
  };
}

/* ===================== 外观（双主题：Ave Mujica / MyGO!!!!!） ===================== */
function drawLook(){
  const host = document.getElementById("lookSec");
  if (!host) return;
  const cur = SKINS[siteSkin] || SKINS.mygo;
  host.innerHTML = `<div class="look-wrap">
    <div class="dy-hd"><b>主题装扮</b><span>${esc(cur.name)} · ${esc(cur.sub)}</span></div>
    <div class="look-skins">${SKIN_ORDER.map(function(k){
      const s = SKINS[k];
      return `<button type="button" data-lskin="${k}" class="${k === siteSkin ? "on" : ""}" style="--c1:${s.colors[0]};--c2:${s.colors[1]}"><i>${s.sym}</i><span>${esc(s.name)}</span></button>`;
    }).join("")}</div>
    <p class="look-note">两套主题随时切换：Ave Mujica 暗黑假面人偶 / MyGO!!!!! 雨后天晴。切换只换装扮，站内功能保持一致。</p>
  </div>`;
  host.querySelectorAll("[data-lskin]").forEach(b => b.onclick = function(){ setSkin(b.dataset.lskin); });
}

/* ===================== 分享深链 ===================== */
function shareLink(r){
  const u = location.origin + location.pathname + "?a=" + r;
  const done = () => toast("链接已复制，发给朋友点开就是这部");
  try{
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(u).then(done).catch(() => prompt("复制这个链接：", u));
    } else prompt("复制这个链接：", u);
  }catch(e){ prompt("复制这个链接：", u); }
}
function deepLink(){
  try{
    const r = +new URLSearchParams(location.search).get("a");
    if (!r) return;
    if (!ANIME.some(x => x.r === r)) return;
    if (typeof openAnimeSheet === "function") openAnimeSheet(r);
    try{ history.replaceState(history.state, "", location.pathname + location.hash); }catch(e){}
  }catch(e){}
}
setTimeout(deepLink, 2000);

/* ===================== v54 房间分享链接 & 自动加入 ===================== */
function xzRoomUrl(kind){
  const k = kind === "music" ? "music" : "cinema";
  return location.origin + location.pathname + "?room=" + k + "#" + (k === "music" ? "musicroom" : "cinema");
}
function xzCopyText(text, okMsg){
  const done = () => toast(okMsg || "已复制");
  try{
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done).catch(() => { try{ prompt("复制这个链接：", text); }catch(e){} });
    } else { try{ prompt("复制这个链接：", text); }catch(e){} }
  }catch(e){ try{ prompt("复制这个链接：", text); }catch(e2){} }
}
function xzShareRoom(kind){
  const u = xzRoomUrl(kind);
  xzCopyText(u, kind === "music" ? "🎧 一起听房间链接已复制，发给好友点开自动加入" : "🎬 放映厅房间链接已复制，发给好友点开自动加入");
}
let xzRoomPending = "", xzRoomTries = 0;
try{
  const rk = String(new URLSearchParams(location.search).get("room") || "").toLowerCase();
  if (rk === "cinema" || rk === "music") xzRoomPending = rk;
}catch(e){}
function xzRoomClearUrl(kind){
  try{ history.replaceState(history.state, "", location.pathname + "#" + (kind === "music" ? "musicroom" : "cinema")); }catch(e){}
}
function xzRoomConsume(){
  if (!me || !xzRoomPending) return;
  const k = xzRoomPending;
  if (k === "cinema"){
    const liveC = (typeof ciLiveOf === "function") ? ciLiveOf() : null;
    if (!liveC){
      if (xzRoomTries >= 10){
        xzRoomPending = ""; xzRoomTries = 0;
        if (tab !== "cinema") goTab("cinema");
        xzRoomClearUrl("cinema");
        toast("当前没有人正在放映，先看看片单或开一场吧");
      } else xzRoomTries++;
      return;
    }
    xzRoomPending = ""; xzRoomTries = 0;
    xzRoomClearUrl("cinema");
    if (tab !== "cinema") goTab("cinema");
    setTimeout(() => {
      if (ciLiveOf()){
        ciJoinShow();
        toast("🎬 已通过房间链接进入放映：《" + (liveC.t || liveC.bv) + "》");
      }
    }, 160);
  } else {
    const liveM = (typeof muLive !== "undefined" && muLive && muLive.state !== "stop") ? muLive : null;
    if (!liveM){
      if (xzRoomTries >= 10){
        xzRoomPending = ""; xzRoomTries = 0;
        if (tab !== "musicroom") goTab("musicroom");
        xzRoomClearUrl("music");
        toast("当前没有正在进行的「一起听」，去点歌台开一首吧");
      } else xzRoomTries++;
      return;
    }
    xzRoomPending = ""; xzRoomTries = 0;
    xzRoomClearUrl("music");
    if (tab !== "musicroom") goTab("musicroom");
    setTimeout(() => {
      try{
        if (!muLiveFollow) muLiveJoin();
        else if (muLive && muLive.state !== "stop") muLiveApply(muLive, true);
        goTab("musicroom");
        toast("🎧 已通过房间链接进入一起听：《" + ((muLive && muLive.song && muLive.song.t) || "当前歌曲") + "》");
      }catch(e){}
    }, 180);
  }
}
window.__xzV54 = true;

/* ===================== 每周一起看（投票） ===================== */
function weekInfo(d){
  const t = new Date((d || new Date()).getFullYear(), (d || new Date()).getMonth(), (d || new Date()).getDate());
  const shift = (t.getDay() + 6) % 7;
  const mon = new Date(t); mon.setDate(t.getDate() - shift);
  const thu = new Date(mon); thu.setDate(mon.getDate() + 3);
  const y = thu.getFullYear();
  const wn = Math.floor((thu - new Date(y, 0, 1)) / 86400000 / 7) + 1;
  const end = new Date(mon); end.setDate(mon.getDate() + 6); end.setHours(23, 59, 59, 999);
  return { key: y + "-W" + ("0" + wn).slice(-2), mon, end };
}

function weekCand(){
  const w = weekInfo();
  let seed = 7;
  for (const c of w.key) seed = (seed * 131 + c.charCodeAt(0)) % 2147483647;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  let pool = ANIME.filter(a => a.cover && a.b > 0 && a.b <= 800);
  if (pool.length < 12) pool = ANIME.filter(a => a.b > 0);
  const out = [], used = new Set();
  let guard = 0;
  while (out.length < 6 && guard++ < 500){
    const i = Math.floor(rnd() * pool.length);
    if (used.has(i)) continue;
    used.add(i); out.push(pool[i]);
  }
  return { w, list: out };
}

let wyOpen = false;

async function drawWatch(){
  const host = document.getElementById("watchSec");
  if (!host) return;
  const { w, list } = weekCand();
  const left = w.end.getTime() - Date.now();
  const over = left <= 0;
  const days = Math.max(0, Math.ceil(left / 86400000));
  const cd = over ? "本周已截止" : (days <= 1 ? "今天截止" : "还剩 " + days + " 天");

  let rows = [], broken = false;
  try{
    const r = await sb.from("weekly_vote").select("anime_rank,user_id").eq("week", w.key);
    if (r.error){
      const msg = r.error.message || "";
      if (/does not exist|42P01|schema cache|Could not find/i.test(msg)) broken = true;
      else throw r.error;
    } else rows = r.data || [];
  }catch(e){ broken = true; }
  if (!document.getElementById("watchSec")) return;

  const cnt = new Map();
  let myPick = 0;
  rows.forEach(x => {
    const k = +x.anime_rank;
    cnt.set(k, (cnt.get(k) || 0) + 1);
    if (me && x.user_id === me.id) myPick = k;
  });
  const max = Math.max(1, ...list.map(a => cnt.get(a.r) || 0));
  const sorted = [...list].sort((a, b) => (cnt.get(b.r) || 0) - (cnt.get(a.r) || 0) || (a.b || 999) - (b.b || 999));
  const lead = [...list].sort((a, b) => (cnt.get(b.r) || 0) - (cnt.get(a.r) || 0))[0];
  const leadN = lead ? (cnt.get(lead.r) || 0) : 0;
  const head = over
    ? (leadN ? "结果：《" + (lead.zh || lead.t) + "》" : "本周已截止")
    : (leadN ? "领先：" + (lead.zh || lead.t) + " · " + cd : cd);

  host.innerHTML = `<div class="wy-wrap">
    <div class="dy-hd"><b>本周一起看</b><span id="wyLead" style="cursor:pointer">${esc(head)}</span></div>
    ${broken ? `<div class="mu-hint" style="margin-bottom:9px">投票还没开：在 Supabase 跑一次「每周一起看」的 SQL 就有了。</div>` : ""}
    <div class="wy-list">${sorted.slice(0, wyOpen ? sorted.length : 4).map(a => {
      const n = cnt.get(a.r) || 0, on = myPick === a.r;
      return `<div class="wy-i${on ? " on" : ""}" data-r="${a.r}">
        <div class="wy-art">${a.cover ? `<img src="${esc(a.cover)}" width="30" height="42" alt="" loading="lazy">` : `<span>${esc((a.zh || a.t || "?").slice(0, 1))}</span>`}</div>
        <div class="wy-info"><b>${esc(a.zh || a.t)}</b><span>${a.y ? a.y : ""}${a.b ? " · 榜内 #" + a.b : ""}</span>
          <i class="wy-bar"><em style="width:${Math.round(n / max * 100)}%"></em></i></div>
        <div class="wy-n">${n}</div>
      </div>`;
    }).join("")}</div>
    ${sorted.length > 4 ? `<button class="wy-more" id="wyMore">${wyOpen ? "收起" : "展开全部 " + sorted.length + " 部"}</button>` : ""}
    <div class="wy-tip">${broken ? "" : (myPick ? "点别的可以改票，点自己那部取消" : "每人一票，点一下投票")}</div>
  </div>`;
  const leadEl = document.getElementById("wyLead");
  if (leadEl && lead && leadN) leadEl.onclick = () => { if (typeof openAnimeSheet === "function") openAnimeSheet(lead.r); };
  const moreBtn = document.getElementById("wyMore");
  if (moreBtn) moreBtn.onclick = () => { wyOpen = !wyOpen; drawWatch(); };

  host.querySelectorAll(".wy-i").forEach(el => el.onclick = async () => {
    if (broken) return toast("投票表还没建，先跑 SQL");
    if (!me) return toast("先登录");
    const r = +el.dataset.r;
    el.style.opacity = ".55";
    if (myPick === r){
      const { error } = await sb.from("weekly_vote").delete().eq("week", w.key).eq("user_id", me.id);
      if (error){ toast("取消失败：" + error.message); el.style.opacity = "1"; return; }
      toast("已取消这票");
    } else {
      const { error } = await sb.from("weekly_vote").upsert({ week: w.key, anime_rank: r, user_id: me.id }, { onConflict: "week,user_id" });
      if (error){ toast("投票失败：" + error.message); el.style.opacity = "1"; return; }
      toast("投票成功");
    }
    drawWatch();
  });
}

/* ===================== 今日一推 / 本周之星 / 桌面图标 ===================== */
let dayAnime = null;

function drawDoday(){
  const host = document.getElementById("doday");
  if (!host || typeof ANIME === "undefined" || !ANIME || !ANIME.length){ if (host) host.innerHTML = ""; return; }
  const d = new Date();
  const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  let pool = ANIME.filter(a => a.cover && a.b && a.b <= 700);
  if (pool.length < 100) pool = ANIME.filter(a => a.b && a.b <= 1200);
  if (!pool.length) pool = ANIME;
  const a = pool[seed % pool.length];
  dayAnime = a;
  const title = a.zh || a.t || "未命名";
  host.innerHTML = `<div class="dy-wrap">
    <div class="dy-hd"><b>幸运番</b><span>${d.getMonth() + 1} 月 ${d.getDate()} 日</span></div>
    <div class="dy-card" id="dyCard">
      <div class="dy-art">${a.cover ? `<img src="${esc(a.cover)}" width="56" height="76" alt="" loading="lazy">` : `<span>${esc(title.slice(0, 1))}</span>`}</div>
      <div class="dy-info">
        <b class="serif">${esc(title)}</b>
        <span>${a.y ? a.y + " 年" : ""}${a.e ? " · " + a.e + " 集" : ""}${a.b ? " · 榜内 #" + a.b : ""}</span>
        <em>${a.s ? "Bangumi 评分 " + a.s : esc((a.f || "").slice(0, 42))}</em>
      </div>
      <div class="dy-acts">
        <button class="dy-sh" id="dySh" title="复制分享链接">分享</button>
        <button class="dy-go" id="dyGo">看看</button>
      </div>
    </div>
  </div>`;
  const go = () => { if (typeof openAnimeSheet === "function") openAnimeSheet(a.r); };
  document.getElementById("dyGo").onclick = (e) => { e.stopPropagation(); go(); };
  document.getElementById("dySh").onclick = (e) => { e.stopPropagation(); shareLink(a.r); };
  document.getElementById("dyCard").onclick = go;
}

function weekStartISO(){
  const n = new Date();
  const day = (n.getDay() + 6) % 7;
  const m = new Date(n.getFullYear(), n.getMonth(), n.getDate() - day);
  return m.toISOString();
}

async function drawWeekly(){
  const host = document.getElementById("weekSec");
  if (!host) return;
  const since = weekStartISO();
  const sc = new Map();
  const add = (uid, w) => { if (uid) sc.set(uid, (sc.get(uid) || 0) + w); };
  const grab = async (q) => { try{ const r = await q; return (r && r.data) || []; }catch(e){ return []; } };
  const [ph, ra, gb] = await Promise.all([
    grab(sb.from("photos").select("owner").gte("created_at", since)),
    grab(sb.from("ratings").select("user_id").gte("updated_at", since)),
    grab(sb.from("guestbook").select("user_id").gte("created_at", since))
  ]);
  ph.forEach(x => add(x.owner, 5));
  ra.forEach(x => add(x.user_id, 2));
  gb.forEach(x => add(x.user_id, 3));
  const arr = [...sc.entries()].filter(([uid]) => uid).sort((a, b) => b[1] - a[1]).slice(0, 3);
  if (!arr.length){ host.innerHTML = ""; return; }
  if (!document.getElementById("weekSec")) return;
  host.innerHTML = `<div class="dy-hd" style="margin-bottom:8px"><b>本周之星</b><span>周一到现在 · 发照片+5 留言+3 评分+2</span></div>
    <div class="wk-list">${arr.map(([uid, v], i) => `<div class="wk-i">
      <span class="wk-rk">${["🥇", "🥈", "🥉"][i]}</span><b>${esc(userName(uid))}</b><span class="wk-v">${v}</span></div>`).join("")}</div>`;
}




/* v64：muTimeout 从音乐块上提到内联（动态页 / 放映厅懒加载块也共用） */
function muTimeout(p, ms){
  return new Promise((resolve, reject) => {
    let done = false;
    const t = setTimeout(() => { if (done) return; done = true; reject(new Error("timeout")); }, ms || 8000);
    Promise.resolve(p).then(v => { if (done) return; done = true; clearTimeout(t); resolve(v); },
      e => { if (done) return; done = true; clearTimeout(t); reject(e); });
  });
}

/* xzV64-split: 以下为 boot() 与全局监听（原先跟在英语块之后） */
boot();
window.addEventListener("online", () => {
  try{
    if (typeof xzHomeLivePaint === "function" && tab === "home") xzHomeLivePaint();
    if (typeof xzMembersLivePaint === "function" && tab === "members") xzMembersLivePaint();
    if (tab === "cinema" && typeof ciStart === "function") ciStart();
    if (tab === "musicroom"){
      if (typeof muLiveChannelStart === "function") muLiveChannelStart();
      if (typeof muLiveRefreshOnline === "function") muLiveRefreshOnline();
      if (typeof muRoomTick === "function") muRoomTick();
    }
  }catch(e){}
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden){
    try{
      if (typeof muBgSyncTab === "function") muBgSyncTab();
      if (tab === "musicroom" && typeof muRoomTick === "function") muRoomTick();
      if (tab === "cinema" && typeof ciStageTick === "function") ciStageTick();
    }catch(e){}
  }
});


/* ==================== v73 数据备份（管理员）：管理员页「导出全站数据」调用 window.XZ_Backup ==================== */
/* 走 XZ_ 前缀是架构门禁允许的出口；放在文件尾部而非新增顶层 function 声明，避免顶层函数数上涨 */
window.XZ_Backup = async function(opts){
  opts = opts || {};
  const st = document.getElementById("xzBackupSt");
  const say = (msg) => { if (st) st.textContent = msg; };
  const TABLES = ["profiles","ratings","comments","guestbook","likes","marks","checkin","notices","scores","weekly_vote","awards","progress","scenes","resources","photos","files","requests"];
  const out = {
    app:"soyorin", version:"v73", exportedAt:new Date().toISOString(), exportedBy:(me && me.username) || "",
    note:"文字数据全量存档（requests 含片单/收藏/放映记录/弹幕聊天/点歌统计/搜索缓存等；photos、files 只存照片与附件的记录和地址，不含 Storage 里的图片/文件本身）。恢复时用管理员页「生成恢复 SQL」，或按表逐张写回；profiles 含账号资料，恢复前先确认 id 不冲突，且 auth.users 里的登录账号要先存在。",
    tables:{}, counts:{}
  };
  const fetchAll = async (t) => {
    const rows = [];
    for (let from = 0; from < 50000; from += 1000){
      const r = await sb.from(t).select("*").range(from, from + 999);
      if (r && r.error) throw r.error;
      const got = (r && r.data) || [];
      rows.push.apply(rows, got);
      if (got.length < 1000) break;
    }
    return rows;
  };
  let totalRows = 0, okTables = 0;
  for (let i = 0; i < TABLES.length; i++){
    const t = TABLES[i];
    say("正在导出 " + (i + 1) + "/" + TABLES.length + "：" + t + " …");
    try{
      const rows = await fetchAll(t);
      out.tables[t] = rows;
      out.counts[t] = rows.length;
      totalRows += rows.length; okTables++;
    }catch(e){
      out.tables[t] = { error:((e && e.message) || String(e)).slice(0, 120), rows:[] };
      out.counts[t] = -1;
    }
  }
  window.__xzLastBackup = out;
  say("导出完成：" + okTables + "/" + TABLES.length + " 张表，共 " + totalRows + " 行" + (okTables < TABLES.length ? "（有表读取失败，已在该表里标记 error）" : ""));
  if (opts.noDownload) return out;
  try{
    const blob = new Blob([JSON.stringify(out)], { type:"application/json" });
    const a = document.createElement("a");
    const d = new Date();
    a.href = URL.createObjectURL(blob);
    a.download = "soyorin-backup-" + d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + ".json";
    document.body.appendChild(a); a.click();
    setTimeout(() => { try{ URL.revokeObjectURL(a.href); a.remove(); }catch(e){} }, 1500);
    toast("全站数据已导出成 JSON 存档");
  }catch(e){ toast("浏览器拦了下载，请再点一次"); }
  return out;
};

/* v73：把最近一次 JSON 备份转成可在 Supabase SQL Editor 直接运行的恢复脚本。
   - 只生成 INSERT，全部 ON CONFLICT DO NOTHING：已存在的行（同 id）跳过，不会覆盖线上新数据。
   - 对象/数组按 jsonb 写入；字符串里的单引号转义；空值写 NULL。
   - 末尾重置所有 serial/identity 序列，避免之后新增行撞 id。
   - 注意：auth.users 不在备份内；请在同一项目恢复，或先把登录账号建好，否则 profiles 的外键会失败。
   - Storage 里的照片/附件文件不包含在 SQL 内，需要另行从 Storage 导出/上传。 */
window.XZ_BackupSql = async function(opts){
  opts = opts || {};
  let out = window.__xzLastBackup;
  if (!out || !out.tables){
    out = await window.XZ_Backup({ noDownload:true });
  }
  if (!out || !out.tables) throw new Error("没有可用的备份数据");
  const q = (v) => {
    if (v === null || v === undefined) return "NULL";
    if (typeof v === "number") return Number.isFinite(v) ? String(v) : "NULL";
    if (typeof v === "boolean") return v ? "true" : "false";
    if (typeof v === "object") return "'" + JSON.stringify(v).replace(/'/g, "''") + "'::jsonb";
    return "'" + String(v).replace(/'/g, "''") + "'";
  };
  const ident = (s) => '"' + String(s).replace(/"/g, '""') + '"';
  const lines = [
    "-- soyorin 恢复脚本（由站点管理员导出的 JSON 生成）",
    "-- 生成时间：" + new Date().toISOString(),
    "-- 策略：ON CONFLICT DO NOTHING，已存在的同 id 行跳过；建议先在 SQL Editor 里整段运行。",
    "-- 前置：auth.users 中的登录账号需已存在；Storage 文件需另行恢复。",
    "BEGIN;"
  ];
  let total = 0, used = 0;
  const tables = Object.keys(out.tables).filter(t => Array.isArray(out.tables[t]) && out.tables[t].length);
  for (const t of tables){
    const rows = out.tables[t];
    const cols = Object.keys(rows[0]);
    if (!cols.length) continue;
    used++; total += rows.length;
    lines.push("-- " + t + "：" + rows.length + " 行");
    const BATCH = 100;
    for (let i = 0; i < rows.length; i += BATCH){
      const chunk = rows.slice(i, i + BATCH);
      const values = chunk.map(r => "(" + cols.map(c => q(r[c])).join(",") + ")").join(",\n");
      lines.push(
        "INSERT INTO public." + ident(t) + " (" + cols.map(ident).join(",") + ") VALUES\n" +
        values + "\nON CONFLICT DO NOTHING;"
      );
    }
  }
  lines.push(
    "-- 重置自增序列（只处理有 nextval 默认值的列；identity 列无序列时自动跳过）",
    "DO $$",
    "DECLARE r record;",
    "BEGIN",
    "  FOR r IN SELECT table_schema, table_name, column_name",
    "    FROM information_schema.columns",
    "    WHERE table_schema = 'public' AND column_default LIKE 'nextval%' LOOP",
    "    IF pg_get_serial_sequence(format('%I.%I', r.table_schema, r.table_name), r.column_name) IS NOT NULL THEN",
    "      EXECUTE format('SELECT setval(%L, COALESCE((SELECT MAX(%I) FROM %I.%I), 1), true)',",
    "        pg_get_serial_sequence(format('%I.%I', r.table_schema, r.table_name), r.column_name),",
    "        r.column_name, r.table_schema, r.table_name);",
    "    END IF;",
    "  END LOOP;",
    "END $$;",
    "COMMIT;"
  );
  const sql = lines.join("\n");
  if (!opts.noDownload){
    const blob = new Blob([sql], { type:"text/sql;charset=utf-8" });
    const a = document.createElement("a");
    const d = new Date();
    a.href = URL.createObjectURL(blob);
    a.download = "soyorin-restore-" + d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + ".sql";
    document.body.appendChild(a); a.click();
    setTimeout(() => { try{ URL.revokeObjectURL(a.href); a.remove(); }catch(e){} }, 1500);
  }
  return { sql, tables:used, rows:total, bytes:sql.length };
};
