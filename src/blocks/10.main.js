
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
let sb = null, me = null, photos = [], tab = "home", lbItem = null, sheetResolve = null;
let animeState = { q:"", type:"all", year:"all", sort:"rank", shown:60, mark:"all" };
let quizState = { i:-1, right:0, total:0, answered:false, streak:0, best:0, points:0 };
let people = [], scores = {}, marks = new Map(), markPeople = {}, cmtCount = {}, myCommentCount = 0;
let socialReady = false, socialBroken = false, scoresBroken = false, wallBroken = false;
let activeAnime = null, showAllRatings = false, boardMode = "rate";
/* 站内评分 */
let ratings = [], myRatings = new Map(), ratingAgg = new Map(), ratingBroken = false, ratingsReady = false;


const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $ = s => document.querySelector(s);
const colorOf = name => {
  const pal = ["#e2607b","#7b8cff","#2f9e6f","#c9822a","#8f7ad6","#3f9fb0","#c46a8a"];
  let h = 0; for (const ch of String(name)) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return pal[h % pal.length];
};
const missingTable = e => !!e && (e.code === "42P01" || e.code === "PGRST205" || e.code === "42703" || e.code === "PGRST204" || /does not exist|Could not find the table|relation .* not exist/i.test(e.message || ""));
const skRow = (n = 4) => Array.from({length:n}, () => '<div class="sk-row"></div>').join("");
const errBox = (title, msg, retry) =>
  `<div class="err-box"><b>${esc(title)}</b>${esc(msg || "")}${retry ? `<button data-retry="${retry}">重试</button>` : ""}</div>`;
function bindRetry(host){
  if (!host) return;
  host.querySelectorAll("[data-retry]").forEach(b => {
    b.onclick = () => { const t = b.dataset.retry; if (t === "album") renderAlbum(); else if (t === "members") renderMembers(); else if (t === "topics") { topicStatsReady = false; renderTopics(); } };
  });
}

function toast(t){ const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 1900); }

(function keepTitle(){
  const want = "soyorin · 相册 · 动漫";
  const fix = () => { if (document.title !== want) document.title = want; };
  fix(); setTimeout(fix, 300); setTimeout(fix, 1200);
  new MutationObserver(fix).observe(document.head, { childList:true, subtree:true, characterData:true });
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
    goLabel = watchC ? "▶ 继续上次放映" : "🎬 开一场放映";
    extra = (watchC ? `<button type="button" class="home-live-btn" data-hl-act="openCinema">＋ 新开一场</button>` : "") + `<button type="button" class="home-live-btn" data-hl-act="music">🎧 去点歌/一起听</button>`;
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
    ["https://aka.doubaocdn.com/s/iQDxKnHd24", 1200, 626, "Oblivionis · 忘却", "红丝绒王座与烛火"],
    ["https://aka.doubaocdn.com/s/2MzV5EhXBb", 1200, 800, "Ave Mujica · 假面舞会", "五幕人偶剧开幕"],
    ["https://aka.doubaocdn.com/s/b7UMzCStBr", 554, 1200, "Oblivionis × Doloris", "镜前 · 假面妆造"],
    ["https://aka.doubaocdn.com/s/U0pVDKKw52", 1080, 1920, "Doloris · 星瞳", "假面之下的凝视"],
    ["https://aka.doubaocdn.com/s/iGvGlExVo4", 2622, 1530, "Oblivionis · 晴空", "假面之外的白昼"],
    ["https://aka.doubaocdn.com/s/86zQhAOofu", 1241, 1555, "Doloris · 悲湖", "黑礼帽与玫瑰"],
    ["https://aka.doubaocdn.com/s/XXMTNV0zUE", 895, 1080, "Timoris × Amoris", "提线人偶的夜谈"],
    ["https://aka.doubaocdn.com/s/OHchMKkUxP", 896, 1152, "Timoris · 恐惧", "红幕前的剑誓"]
  ];
  window.__muDolls = muDolls;
  const mygoArts = [
    ["https://aka.doubaocdn.com/s/xr2TExY50K", 1200, 813, "五人的餐桌", "MyGO!!!!! 全员 · 暖光午后", "group"],
    ["https://aka.doubaocdn.com/s/8n7lhDenDW", 1765, 1000, "星海之下", "爱音 × 素世 · 蓝色星光", "duo"],
    ["https://aka.doubaocdn.com/s/CzVvM8aYCz", 1260, 709, "五人社员名册", "Soyo / Tomori / Anon / Taki / Rana", "group"],
    ["https://aka.doubaocdn.com/s/aoRtZkxPwO", 1088, 608, "家庭餐厅的日常", "动画名场面 · 五个人，一桌甜点", "group"],
    ["https://aka.doubaocdn.com/s/SSAbenbY6v", 1200, 794, "樱花树下", "千早爱音 · Pink Season", "solo"],
    ["https://aka.doubaocdn.com/s/RzJJNiPgV4", 1200, 689, "羽翼与白裙", "长崎素世 · Feather Heaven", "solo"],
    ["https://aka.doubaocdn.com/s/YbxteUsc72", 1216, 832, "水中的心形", "爱音 × 素世 · 白纱与晴空", "duo"],
    ["https://aka.doubaocdn.com/s/1garCiONzm", 1920, 1629, "一生的约定", "爱音 × 素世 · 和服拼贴", "duo"],
    ["https://aka.doubaocdn.com/s/8UYMmjcobL", 972, 665, "凑近一点", "五人合照 · 镜头里的笑脸", "group"],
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
  const mygoCard = i => {
    const [src, w, h, n, c, cat] = mygoArts[i];
    return `
        <figure class="mygo-card" data-mygo-i="${i}" data-cat="${cat}" style="--ar:${(w / h).toFixed(4)}" tabindex="0" role="button" aria-label="查看原图：${esc(n)}">
          <div class="mygo-pic">
            <img src="${src}" width="${w}" height="${h}" alt="${esc(n)}" loading="lazy" decoding="async">
            <span class="mygo-zoom" aria-hidden="true">⤢ 原图</span>
          </div>
          <figcaption><span class="mygo-no">${String(i + 1).padStart(2, "0")}</span><span class="mygo-tx"><b>${esc(n)}</b><span>${esc(c)}</span></span></figcaption>
        </figure>`;
  };
  const mygoHeroIdx = [0, 8, 2, 3];
  const mygoHeroSlides = mygoHeroIdx.map((ai, k) => {
    const [src, w, h, n, c] = mygoArts[ai];
    return `<figure class="mygo-hero-slide${k === 0 ? " on" : ""}" data-mygo-i="${ai}"><img src="${src}" width="${w}" height="${h}" alt="${esc(n)} · ${esc(c)}" loading="lazy" decoding="async"></figure>`;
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
      <div class="home-stats">
        <div><b id="hsPhoto">—</b><span>张照片</span></div>
        <div><b>${ANIME.length}</b><span>部番剧</span></div>
        <div><b id="hsDay">—</b><span>人已签</span></div>
      </div>
      <div class="home-hero-art">
        <img class="hero-art-mj" src="https://aka.doubaocdn.com/s/2MzV5EhXBb" width="1200" height="800" alt="Ave Mujica 假面舞会" decoding="async">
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
      <div class="hd-cover"><span>✿</span>${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy" onerror="this.style.display='none'">` : ""}</div>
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
      <div class="hp-i" data-pid="${p.id}"><img src="${esc(p.url)}" alt="" loading="lazy">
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
      <div class="hm-covers">${pick.map(a => a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : `<span></span>`).join("")}</div>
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
      <img src="${esc(x.p.url)}" alt="" loading="lazy">
      <span class="t3-no">NO.${i+1}</span>
      <span class="t3-lk">❤ ${x.lk}</span>
      <div class="t3-info"><b>${esc(name(x.p))}</b><span>${esc(x.p.title || "未命名")}</span></div>
    </div>`).join("");
  const rest = top.slice(3).map((x, i) => `<div class="mini" data-pid="${x.p.id}">
      <img src="${esc(x.p.url)}" alt="" loading="lazy">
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
        <img src="${esc(p.url)}" alt="" loading="lazy">${heart(p)}</div>`).join("")}</div>`;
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
        <img src="${esc(p.url)}" alt="" loading="lazy">${heart(p)}</div>`).join("");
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
  let ok = 0;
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
      const msg = (err && err.message) || String(err);
      toast(/Failed to fetch|network/i.test(msg) ? "网络不稳，这张没传上去" : "上传失败：" + msg.slice(0, 40));
      break;
    }
  }
  if (btn){ btn.disabled = false; btn.textContent = label; }
  e.target.value = "";
  if (ok){
    toast(`已上传 ${ok} 张`);
    if (topic) openTopic(topic); else renderAlbum();
  } else if (files.length){
    toast("一张都没上传成功");
  }
}

function compress(file, maxSide = 1600, quality = .85){
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width:w, height:h } = img;
      const scale = Math.min(1, maxSide / Math.max(w, h));
      w = Math.round(w * scale); h = Math.round(h * scale);
      const cv = document.createElement("canvas");
      cv.width = w; cv.height = h;
      cv.getContext("2d").drawImage(img, 0, 0, w, h);
      cv.toBlob(b => b ? resolve(b) : reject(new Error("压缩失败")), "image/jpeg", quality);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("无法读取图片")); };
    img.src = url;
  });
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

function when(iso){
  const d = new Date(iso), now = Date.now(), diff = (now - d.getTime()) / 1000;
  if (diff < 60) return "刚刚";
  if (diff < 3600) return Math.floor(diff / 60) + " 分钟前";
  if (diff < 86400) return Math.floor(diff / 3600) + " 小时前";
  if (diff < 86400 * 7) return Math.floor(diff / 86400) + " 天前";
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

/* 抽卡 */
function rarityOf(s){
  if (s >= 8.90) return "SSR";
  if (s >= 8.60) return "SR";
  if (s >= 8.30) return "R";
  return "N";
}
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

function fmtBody(text){
  return esc(text).replace(/@([^\s@，。,.!?！？:：]{1,12})/g, '<span class="mention">@$1</span>');
}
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

  input.oninput = () => {
    counter.textContent = `${input.value.length} / 300`;
    send.disabled = !input.value.trim();
  };
  box._setReply = (id, name) => {
    replyId = id;
    bar.style.display = "flex";
    bar.querySelector("[data-replyname]").textContent = `正在回复 ${name}`;
    input.placeholder = `回复 ${name}…`;
    input.focus();
  };
  box.querySelector("[data-replyx]").onclick = () => {
    replyId = null;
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
    input.value = ""; counter.textContent = "0 / 300"; send.disabled = true;
    replyId = null; bar.style.display = "none";
    input.placeholder = "说点什么…";
    toast(wasReply ? "已回复" : "已发布");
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
    .eq("topic", topic).order("created_at", { ascending:false }).limit(200);
  if (error && replyColOk !== false && /reply_to|42703/i.test(error.message || "")){
    replyColOk = false;
    ({ data, error } = await sb.from("guestbook").select(base)
      .eq("topic", topic).order("created_at", { ascending:false }).limit(200));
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
      box._setReply(+b.dataset.reply, (m.profiles && m.profiles.username) || "成员");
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
        <div class="t10f-art">${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : `<span>${esc((a.zh || a.t).slice(0, 1))}</span>`}</div>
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
        <div class="t10-art">${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : `<span>${esc((a.zh || a.t).slice(0, 1))}</span>`}</div>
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
        <div class="aw-art">${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : ""}</div>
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
          <div class="awv-art">${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : ""}</div>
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
      <div class="tp-art">${t.cover ? `<img src="${t.cover}" alt="" loading="lazy">` : `<span>${esc(t.zh.slice(0,1))}</span>`}</div>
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
        <div class="t10c-stack">${top10Pick().slice(0, 4).map(a => a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : `<span></span>`).join("")}</div>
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
        ${t.cover ? `<img class="tp-poster" src="${t.cover}" alt="" loading="lazy">` : ""}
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
      <div class="shot-grid">${t.shots.map((u, i) => `<div class="shot" data-shot="${i}"><img src="${u}" alt="" loading="lazy"></div>`).join("")}</div>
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
        <img src="${esc(p.url)}" alt="" loading="lazy">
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
  }
  body.innerHTML = html;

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
        <img src="${esc(p.url)}" loading="lazy" alt="">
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
        `<div class="ph" data-id="${p.id}"><img src="${esc(p.url)}" alt="" loading="lazy">${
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

async function notify(uid, kind, body, target){
  if (!uid || uid === me.id) return;
  try{ await sb.from("notices").insert({ user_id:uid, actor:me.username, kind, body, target: target || null }); }catch(e){}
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
      const t = b.dataset.nt;
      el.classList.remove("on");
      if (t.startsWith("photo:")){
        goTab("album");
        setTimeout(() => { openPhoto(t.slice(6)); }, 500);
      } else if (t.startsWith("scene:")){
        xTab = "scene"; goTab("wall");
      } else {
        goTab("wall");
      }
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
  const xTabs = [["wall", "留言墙"], ["req", "求片板"], ["scene", "名场面"], ["file", "共享文件"], ["lucky", "🎲 幸运番"], ["watch", "🍿 一起看"]];
  $("#main").innerHTML = `
    <div class="topbar"><div><h2>聊动漫</h2><p class="cnt" id="xcnt">留言 · 求片 · 名场面 · 文件 · 幸运番 · 一起看</p></div>
      <button class="copy-btn" id="xRefresh">刷新</button></div>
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
          <img src="${esc(s.url)}" alt="" loading="lazy" data-sc="${esc(s.url)}" data-sid="${s.id}">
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

/* --- 双主题：Ave Mujica · 暗黑假面人偶 / MyGO!!!!! · 春日乐队日志 --- */
const THEME_KEY = "xz-theme";
const SKIN_KEY = "xz-skin";
const SKIN_ORDER = ["mujica", "mygo"];
const SKINS = {
  mujica: { name:"Ave Mujica", sub:"暗黑假面人偶", sym:"❦", tag:"MUJICA", colors:["#edd29a","#a31f3c","#14070d"], themeDark:"#080407", darkOnly:true, desc:"暗夜假面舞会 · 8 幅人偶剧场" },
  mygo: { name:"MyGO!!!!!", sub:"春日乐队日志", sym:"♪", tag:"MYGO!!!!!", colors:["#ffa8c8","#7b6cf6","#0b1c33"], themeDark:"#07101f", darkOnly:true, desc:"粉蓝春日 · 20 幅全员手账" }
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
let siteSkin = "mujica";
function themePref(){ return "dark"; }
function skinPref(){
  try{ var s = localStorage.getItem(SKIN_KEY); return (s === "mygo" || s === "mujica") ? s : "mujica"; }catch(e){ return "mujica"; }
}
function sysDark(){ return true; }
function themeBtnHtml(sk){ return XZ_SKIN_SVG[sk || siteSkin] || XZ_SKIN_SVG.dark; }
function applyTheme(){
  siteTheme = "dark";
  if (siteSkin !== "mygo" && siteSkin !== "mujica") siteSkin = skinPref();
  try{ localStorage.setItem(SKIN_KEY, siteSkin); localStorage.setItem(THEME_KEY, "dark"); }catch(e){}
  const de = document.documentElement, cur = SKINS[siteSkin] || SKINS.mujica;
  // data-skin 保留 Mujica 桌面布局基座；data-look 决定实际主题皮肤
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
  var ts = document.querySelector("#themeSheet .tskin-sub"); if (ts) ts.textContent = "Ave Mujica 暗黑假面人偶 / MyGO!!!!! 春日乐队日志 · 点击切换，立即生效";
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
  if (SKIN_ORDER.indexOf(skin) < 0) skin = "mujica";
  if (xzSkinLocked && !force && skin !== siteSkin){
    toast("🔒 主题已锁定，先在主题面板底部点「解锁」再切换");
    xzApplyPerf();
    return;
  }
  var changed = siteSkin !== skin;
  siteSkin = skin; siteTheme = "dark";
  applyTheme();
  if (typeof drawLook === "function" && document.getElementById("lookSec")){ try{ drawLook(); }catch(e){} }
  if (document.getElementById("fortuneSec") && typeof drawFortune === "function"){ try{ drawFortune(); }catch(e){} }
  if (!silent && changed){
    toast(skin === "mygo" ? "已切换到 MyGO!!!!! · 春日乐队日志" : "已切换到 Ave Mujica · 暗黑假面人偶");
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
      ${a.cover ? `<img src="${a.cover}" alt="">` : `<img alt="">`}
      <div class="t"><b>${esc(a.zh || a.t)}</b><span>${esc(a.t)} · ${a.y} · ${esc(a.f || "TV")}</span></div>
      <span style="font-size:11px;color:var(--faint)">#${a.b || "-"}</span></div>`).join("");
  }
  if (phs.length){
    html += xsGroup(`照片 ${phs.length}`);
    html += phs.map(p => `<div class="xs-item" data-k="photo" data-v="${p.id}">
      <img src="${p.url}" loading="lazy" alt=""><div class="t"><b>${esc(p.title || "无标题")}</b><span>${esc(userName(p.owner))}</span></div></div>`).join("");
  }
  if (pes.length){
    html += xsGroup(`成员 ${pes.length}`);
    html += pes.map(p => `<div class="xs-item" data-k="member" data-v="${p.id}">
      <img alt="" style="width:28px;height:28px;border-radius:50%;background:${colorOf(p.username)}">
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
      ${a.cover ? `<img src="${a.cover}" alt="">` : `<img alt="">`}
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
  if (me){ loadXT(); if (tab === "anime") injectWantChip(); muLiveStart(); ciStart(); }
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
        <div class="cw-art">${a.cover ? `<img src="${a.cover}" alt="" loading="lazy">` : `<span>${esc((a.zh || a.t).slice(0,1))}</span>`}</div>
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
  const cur = SKINS[siteSkin] || SKINS.mujica;
  host.innerHTML = `<div class="look-wrap">
    <div class="dy-hd"><b>主题装扮</b><span>${esc(cur.name)} · ${esc(cur.sub)}</span></div>
    <div class="look-skins">${SKIN_ORDER.map(function(k){
      const s = SKINS[k];
      return `<button type="button" data-lskin="${k}" class="${k === siteSkin ? "on" : ""}" style="--c1:${s.colors[0]};--c2:${s.colors[1]}"><i>${s.sym}</i><span>${esc(s.name)}</span></button>`;
    }).join("")}</div>
    <p class="look-note">两套主题随时切换：Ave Mujica 暗黑假面人偶 / MyGO!!!!! 春日乐队日志。切换只换装扮，站内功能保持一致。</p>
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
        <div class="wy-art">${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : `<span>${esc((a.zh || a.t || "?").slice(0, 1))}</span>`}</div>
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
      <div class="dy-art">${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : `<span>${esc(title.slice(0, 1))}</span>`}</div>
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



/* ===================== 动漫音乐 · 点歌台 v4（搜索即整首） ===================== */
let muAudio = null, muQ = [], muI = -1;
const MU_AUDIO_POOL = new Set();
let muAuto = localStorage.getItem("muAuto") !== "0";
let muLoop = localStorage.getItem("muLoop") === "1";
let muView = (() => { const v = localStorage.getItem("muView"); return v === "library" || v === "rank" ? v : "radio"; })();
let muLib = [], muLibReady = false, muLibLoading = false, muLibBroken = false;
let muLiked = [], muFavSyncT = null, muFavSyncing = false, muFavPending = false;
let muOpen = null, muImportSrc = "netease";
let muFrom = "queue", muPl = null, muPlI = -1;
const MU_PL_KIND = "mu_playlist";
const MU_SRC = { netease:"网易云", tencent:"QQ音乐", kugou:"酷狗", liked:"喜欢" };
const MU_LIVE_KIND = "mu_live";
const MU_STAT_KIND = "mu_stat";
let muSongPlays = {}, muStatRowId = 0, muStatLoaded = false, muCurReqId = 0;
let muStatDirty = {}, muStatInflight = {}, muStatFlushRunning = false, muStatFlushTimer = null;
let muQueueSeq = 0, muDoneIds = new Set();
let muPlaySeq = 0, muResolveFails = 0, muSearchSeq = 0;
let muSearchHist = (() => { try{ const a = JSON.parse(localStorage.getItem("muSearchHist") || "[]"); return Array.isArray(a) ? a.filter(x => typeof x === "string").slice(0, 12) : []; }catch(e){ return []; } })();
let muSearchCache = (() => { try{ const o = JSON.parse(localStorage.getItem("muSearchCache") || "{}"); return (o && typeof o === "object") ? o : {}; }catch(e){ return {}; } })();
function muCachePut(q, data, src){
  muSearchCache[String(q).toLowerCase()] = { data: data, src: src, at: Date.now() };
  const keys = Object.keys(muSearchCache);
  if (keys.length > 36){ keys.sort((a,b) => (muSearchCache[a].at || 0) - (muSearchCache[b].at || 0)); keys.slice(0, keys.length - 30).forEach(k => { delete muSearchCache[k]; }); }
  try{ localStorage.setItem("muSearchCache", JSON.stringify(muSearchCache)); }catch(e){}
}
function muHistPush(q){
  q = String(q || "").trim(); if (!q) return;
  muSearchHist = [q].concat((muSearchHist || []).filter(x => x.toLowerCase() !== q.toLowerCase())).slice(0, 10);
  try{ localStorage.setItem("muSearchHist", JSON.stringify(muSearchHist)); }catch(e){}
}
function muSugPool(){
  const seen = new Set(), out = [];
  const add = (s) => {
    if (!s || !s.t) return;
    const n = muSongNorm(s); if (!n || !n.t) return;
    const k = muSongKey(n); if (seen.has(k)) return;
    seen.add(k); out.push(n);
  };
  (muQ || []).forEach(add); (muLiked || []).forEach(add);
  (muLib || []).forEach(pl => (pl.songs || []).forEach(add));
  return out;
}
function muSugPaint(){
  const host = document.getElementById("muSug"), inp = document.getElementById("muQ");
  if (!host || !inp) return;
  const q = String(inp.value || "").trim().toLowerCase();
  const hist = (muSearchHist || []).filter(x => !q || x.toLowerCase().indexOf(q) >= 0).slice(0, 4);
  const songs = muSugPool().filter(x => !q || ((x.t || "") + " " + (x.a || "")).toLowerCase().indexOf(q) >= 0).slice(0, 8);
  if (!hist.length && !songs.length){ host.classList.remove("on"); host.innerHTML = ""; return; }
  host.innerHTML = hist.map(x => `<button type="button" class="mu-sug-row" data-sug-hist="${esc(x)}"><span>🕘</span><b>${esc(x)}</b><i>搜索</i></button>`).join("") +
    songs.map((x, i) => `<button type="button" class="mu-sug-row" data-sug-song="${i}"><span>♪</span><b>${esc(x.t || "未知歌曲")}</b><i>${esc(x.a || "")} · 直接点歌</i></button>`).join("");
  host._songs = songs;
  host.classList.add("on");
  host.querySelectorAll("[data-sug-hist]").forEach(b => b.onmousedown = (e) => {
    e.preventDefault(); inp.value = b.dataset.sugHist; host.classList.remove("on"); muSearch(b.dataset.sugHist);
  });
  host.querySelectorAll("[data-sug-song]").forEach(b => b.onmousedown = (e) => {
    e.preventDefault();
    const s = host._songs && host._songs[+b.dataset.sugSong];
    if (s){ inp.value = s.t || ""; host.classList.remove("on"); muAdd(s); }
  });
}
const MU_LISTEN_KIND = "mu_listen";
let muListenDev = "", muListenRowId = 0, muListenTotalMs = 0, muListenPendingMs = 0, muListenSaving = false, muListenLoaded = false, muListenLoading = false, muListenLastTick = 0, muListenTimer = null, muListenHooked = false;
let muRankData = { songs:[], users:[], loaded:false, loading:false, at:0, error:"" }, muRankT = null;
let muNowT = null, muRoomT = null;
let muAudioRole = "idle"; // lead 主持人 | follow 跟随 | idle
let muLive = null, muLiveRowId = 0, muLivePollT = null, muLivePollBusy = false, muLivePollCoolUntil = 0, muLiveVisHooked = false;
let muLiveSid = "", muLiveSong = null, muLiveLastBody = "";
let muLiveClosedSid = "";
let muLiveAppliedSid = "", muLiveAppliedKey = "";
let muLiveFollow = (() => { try{ return localStorage.getItem("muLiveFollow") !== "0"; }catch(e){ return true; } })();
const MU_PRESENCE_KIND = "mu_presence";
const MU_LIVE_CHANNEL = "xz:listen";
let muLiveDev = "", muLiveOnline = { count:0, people:[] }, muLivePresenceRows = [];
let muLivePresenceRowId = 0, muLivePresenceT = null, muLivePresenceBusy = false, muLivePresenceFetchBusy = false, muLivePresenceLast = 0;
let muLiveChannel = null, muLiveChannelReady = false, muLiveChannelStatus = "", muLiveChannelHasCh = false, muLiveChannelRetryAt = 0;
let muLiveAutoNotifiedSid = "", muLiveUnlockHooked = false, muLiveTrackLast = 0;
let muLivePlayBlocked = false, muLiveBlockedNotified = "";
let muLivePubChain = Promise.resolve();
let muLiveRev = 0, muLiveAnchor = { sid:"", rev:0, pos:0, t:0 }, muLiveLastRefresh = 0;
let muVol  = Math.min(1, Math.max(0, parseFloat(localStorage.getItem("muVol") || "0.9")));
let muLastVol = muVol > 0 ? muVol : 0.9;

const MU_PX = ["https://api.qijieya.cn/meting/", "https://api.injahow.cn/meting/"];
const MU_PROXY = "https://meting.noome.cn/api";
function ncUrl(id, i){ const b = MU_PX[i || 0] || MU_PX[0]; return b + "?server=netease&type=url&id=" + id + "&br=320"; }
function muHardStopAudio(a, keep){
  if (!a || a === keep) return;
  try{ a.onended = null; a.onerror = null; a.onpause = null; a.onplaying = null; a.onwaiting = null; a.ontimeupdate = null; a.onloadedmetadata = null; }catch(e){}
  try{ a.pause(); }catch(e){}
  try{ a.removeAttribute("src"); a.src = ""; a.load(); }catch(e){}
  MU_AUDIO_POOL.delete(a);
}
function muStopAllMusicAudios(keep){
  Array.from(MU_AUDIO_POOL).forEach(a => { if (a !== keep) muHardStopAudio(a, keep); });
  if (muAudio && muAudio !== keep) muHardStopAudio(muAudio, keep);
}

function muBar(){
  let b = document.getElementById("mu3Bar");
  if (!b){ b = document.createElement("div"); b.id = "mu3Bar"; b.className = "mu3-bar"; document.body.appendChild(b); }
  return b;
}
function hideAudioBar(){
  muStopAllMusicAudios(null);
  muAudio = null;
  const b = document.getElementById("mu3Bar"); if (b){ b.classList.remove("on"); b.innerHTML = ""; }
}

function muJsonp(url){
  return new Promise((resolve, reject) => {
    const cb = "__mu" + Math.floor(Math.random() * 1e7);
    let s = null, done = false;
    const timer = setTimeout(() => { if (!done){ done = true; cleanup(); reject(new Error("timeout")); } }, 9000);
    function cleanup(){ clearTimeout(timer); try{ delete window[cb]; }catch(e){}; if (s && s.parentNode) s.parentNode.removeChild(s); }
    window[cb] = d => { if (done) return; done = true; resolve(d); cleanup(); };
    s = document.createElement("script");
    s.src = url + (url.indexOf("?") >= 0 ? "&" : "?") + "callback=" + cb;
    s.onerror = () => { if (done) return; done = true; cleanup(); reject(new Error("jsonp failed")); };
    document.body.appendChild(s);
  });
}

/* ---------- B 站链接识别（搜索框 / 高级贴链接共用） ---------- */
function biliInfoOf(str){
  const t = String(str || "").trim();
  if (!t) return null;
  let m = t.match(/BV[0-9A-Za-z]{10}/);
  if (!m) m = t.match(/[?&]bvid=(BV[0-9A-Za-z]{10})/i);
  let bv = m ? ("BV" + (m[1] || m[0]).slice(2)) : "";
  if (!bv){
    const a = t.match(/\/video\/av(\d{3,})/i) || t.match(/[?&]aid=(\d{3,})/i) || t.match(/\bav(\d{3,})\b/i);
    if (a) bv = "av" + a[1];
  }
  if (bv){
    const pm = t.match(/[?&](?:p|page)=(\d+)/i);
    const page = pm ? Math.max(1, Math.min(999, parseInt(pm[1], 10) || 1)) : 1;
    return { bv, page, short: false };
  }
  if (/(?:b23\.tv|bili2233\.cn)\/[0-9A-Za-z]+/i.test(t)) return { bv:"", page:1, short:true };
  return null;
}
function bvOf(str){ const b = biliInfoOf(str); return b && b.bv ? b.bv : null; }
function biliShareTitle(str){
  const m = String(str || "").match(/【([^】]{1,90})】/);
  return m ? m[1].trim() : "";
}
let BILI_HD_REV = 0;
// v51：B站双引擎。vol = 官方外链播放器（自带音量滑块 + 192K 高码率音源，匿名画面360P）；hd = html5移动播放器（免登录720P画面，仅静音/系统音量）
let biliEngine = "vol";
function biliEngineInit(){
  try{ const e = localStorage.getItem("xzBiliEngine"); if (e === "vol" || e === "hd") biliEngine = e; }catch(e){}
}
biliEngineInit();
function biliEngineSet(eng, silent){
  if (eng !== "vol" && eng !== "hd") return;
  if (biliEngine === eng) return;
  biliEngine = eng;
  try{ localStorage.setItem("xzBiliEngine", eng); }catch(e){}
  try{ if (typeof muBiliStageActive === "function" && muBiliStageActive() && typeof muBiliReloadCurrent === "function") muBiliReloadCurrent(); }catch(e){}
  try{
    if (typeof ciStageActive === "function" && ciStageActive() && ciUiBv && typeof ciLoadFrame === "function"){
      const live = ciLiveOf();
      const pos = ciTargetPos(live);
      if (ciUiPaused){ try{ if (typeof ciFrameBlank === "function") ciFrameBlank(document.getElementById("ciFrame")); }catch(e){} }
      else ciLoadFrame(pos, true);
    }
  }catch(e){}
  try{ if (typeof muBiliPaintHeader === "function") muBiliPaintHeader(); }catch(e){}
  try{ if (typeof ciStageActive === "function" && ciStageActive() && typeof ciBindStageControls === "function") ciBindStageControls(document.getElementById("ciStage")); }catch(e){}
  if (!silent){
    toast(eng === "hd" ? "🖼 已切到 720P 高清：免登录 720P 画面；移动源只有静音/系统音量" : "🔊 已切到可调音量：拖播放器右下角 🔊 调音量；音源 192K，画面 360P");
  }
}
let muBiliViewMode = "audio", muBiliMuted = false, muBiliState = null;
function muBiliInitMode(){
  try{
    const m = localStorage.getItem("xzMuBiliMode");
    if (m === "audio" || m === "video" || m === "mini") muBiliViewMode = m;
    muBiliMuted = localStorage.getItem("xzMuBiliMuted") === "1";
  }catch(e){}
}
muBiliInitMode();
function biliHdRefreshPlayers(){
  BILI_HD_REV++;
  try{ if (typeof muBiliStageActive === "function" && muBiliStageActive() && typeof muBiliReloadCurrent === "function") muBiliReloadCurrent(); }catch(e){}
  try{
    if (typeof ciStageActive === "function" && ciStageActive() && ciUiBv && typeof ciLoadFrame === "function"){
      const live = ciLiveOf();
      const pos = ciTargetPos(live);
      ciLoadFrame(pos, true);
    }
  }catch(e){}
  toast(biliEngine === "hd" ? "🔄 已刷新 720P 站内播放器；要 1080P / 4K 请点「原页看高清」" : "🔄 已刷新可调音量播放器；音量在播放器右下角 🔊");
}
function biliCurrentVideo(){
  let bv = "", page = 1;
  try{ if (typeof muBiliState !== "undefined" && muBiliState && muBiliState.bv){ bv = String(muBiliState.bv); page = Math.max(1, parseInt(muBiliState.page, 10) || 1); } }catch(e){}
  try{ if (!bv && typeof ciLive !== "undefined" && ciLive && ciLive.bv){ bv = String(ciLive.bv); page = Math.max(1, parseInt(ciLive.page, 10) || 1); } }catch(e){}
  try{ if (!bv && typeof ciUiBv !== "undefined" && ciUiBv){ bv = String(ciUiBv); page = Math.max(1, parseInt(ciUiPage, 10) || 1); } }catch(e){}
  if (!bv) return null;
  const isBv = bv.indexOf("BV") === 0;
  const url = "https://www.bilibili.com/video/" + (isBv ? encodeURIComponent(bv) : encodeURIComponent("av" + bv.replace(/^av/i, ""))) + (page > 1 ? ("?p=" + page) : "");
  return { bv, page, url };
}
function biliHdSyncModal(){
  const m = document.getElementById("biliHdMask"); if (!m) return;
  const cur = biliCurrentVideo();
  const curEl = m.querySelector("#biliHdCur"), org = m.querySelector("#biliHdOrigin");
  if (org) org.dataset.url = cur ? cur.url : "https://www.bilibili.com/";
  if (org) org.textContent = cur ? ("▶ 原页看高清 " + cur.bv + (cur.page > 1 ? (" P" + cur.page) : "") + " ↗") : "去 B 站首页 ↗";
  const engTx = biliEngine === "hd" ? "720P 高清（免登录画面，仅静音/系统音量）" : "可调音量（音源 192K / 画面 360P，播放器右下角调音量）";
  if (curEl) curEl.innerHTML = cur ? ("当前播放：<b>" + esc(cur.bv) + (cur.page > 1 ? (" · P" + cur.page) : "") + "</b> · 当前模式：<b>" + engTx + "</b>；要 1080P / 4K 点左侧到原页。") : "当前没有正在播放的 B 站视频；点下方按钮可先去 B 站登录 / 确认账号。";
}
function openBiliHdHelp(){
  let m = document.getElementById("biliHdMask");
  if (!m){
    m = document.createElement("div");
    m.id = "biliHdMask";
    m.className = "bili-hd-mask";
    m.innerHTML = `<div class="bili-hd-card" role="dialog" aria-modal="true" aria-label="B站画质与登录说明">
      <button type="button" class="bili-hd-x" id="biliHdX" aria-label="关闭">✕</button>
      <div class="bili-hd-kicker">BILIBILI · HD QUALITY</div>
      <h3>B 站画质与登录说明</h3>
      <p class="bili-hd-lead">站内现在有两套 B 站官方播放引擎，在播放器右上角可一键切换：<b>「🔊 可调音量」</b>使用官方外链播放器，自带完整控制条，<b>直接拖播放器右下角 🔊 即可调音量</b>，音源为 B 站高码率 DASH（实测 192K），免登录画面最高 360P（B 站已把 480P 也设为登录即享）。<b>「🖼 720P 高清」</b>使用 B 站官方 html5 移动播放器页并携带 <code>quality=64</code> + <code>high_quality=1</code>，<b>未登录实测也能拿到 720P</b>；但该移动源没有音量滑块，只能静音或用系统音量。<br>B 站登录 Cookie 是 SameSite=Lax，<b>跨站 iframe 不会携带登录态</b>——所以 1080P / 1080P+ / 4K 仍需到 B 站原页用你的账号看；<b>这不是登录失败，是浏览器与 B 站的跨站限制。</b></p>
      <div class="bili-hd-steps">
        <div><b>1</b><span><b>🔊 可调音量（默认，推荐听歌 / 一起看）：</b>官方外链播放器自带完整控制条，直接在播放器右下角拖音量滑块；音源是 B 站高码率 DASH（实测 192K）。免登录画面最高 360P，因为 B 站把 480P 也设为登录即享。</span></div>
        <div><b>2</b><span><b>🖼 720P 高清（推荐看画面）：</b>官方 html5 移动播放器页携带 <code>quality=64</code>，未登录实测 1280×720；但移动源没有音量滑块，只能用右上角静音或系统音量。与「可调音量」切换时会按当前进度自动重载。</span></div>
        <div><b>3</b><span><b>不能直接在本页登录 B 站账号：</b>B 站官方登录页禁止被 iframe 嵌入（X-Frame-Options），且跨站 iframe 不会携带登录态；1080P / 4K 请点「原页看高清」用账号看。本站不会收集你的 B 站账号密码。</span></div>
      </div>
      <p class="bili-hd-tip" id="biliHdCur"></p>
      <p class="bili-hd-tip">为什么不能直接在本页输入账号？B 站官方登录页禁止被 iframe 嵌入（X-Frame-Options），本站也不会收集你的 B 站账号密码。</p>
      <div class="bili-hd-btns">
        <button type="button" class="bili-hd-go" id="biliHdOrigin">▶ 原页看高清 ↗</button>
        <button type="button" class="bili-hd-ok" id="biliHdLogin">去 B 站登录 / 确认账号 ↗</button>
        <button type="button" class="bili-hd-ok" id="biliHdRefresh">刷新站内播放器</button>
        <button type="button" class="bili-hd-close" id="biliHdClose">关闭</button>
      </div>
    </div>`;
    document.body.appendChild(m);
    const close = () => m.classList.remove("on");
    document.getElementById("biliHdX").onclick = close;
    document.getElementById("biliHdClose").onclick = close;
    m.onclick = (e) => { if (e.target === m) close(); };
    document.getElementById("biliHdOrigin").onclick = () => {
      const cur = biliCurrentVideo();
      const url = cur ? cur.url : "https://www.bilibili.com/";
      try{ window.open(url, "_blank", "noopener"); }catch(e){}
      toast(cur ? ("已在 B 站原页打开 " + cur.bv + "；原页会使用你的登录账号") : "已打开 B 站首页；登录后可在原页看最高画质");
    };
    document.getElementById("biliHdLogin").onclick = () => {
      try{ window.open("https://passport.bilibili.com/login", "_blank", "noopener"); }catch(e){}
      toast("已打开 B 站官方登录页；登录后点「原页看高清」用账号看高清（站内 iframe 无法读取登录态）");
    };
    document.getElementById("biliHdRefresh").onclick = () => { close(); biliHdRefreshPlayers(); };
  }
  biliHdSyncModal();
  m.classList.add("on");
}
function biliEmbed(bv, page, opts){
  opts = opts || {};
  const pg = Math.max(1, parseInt(page, 10) || 1);
  const autoplay = opts.autoplay === false ? 0 : 1;
  const muted = !!opts.muted;
  const start = Math.max(0, Math.floor(Number(opts.start) || 0));
  const eng = (opts.engine === "hd" || opts.engine === "vol") ? opts.engine : biliEngine;
  const isBv = String(bv).indexOf("BV") === 0;
  const idParam = isBv ? ("bvid=" + encodeURIComponent(bv)) : ("aid=" + encodeURIComponent(String(bv).replace(/^av/i, "")));
  if (eng === "vol"){
    // v51：可调音量模式走官方外链播放器（NANO）。完整控制条带音量滑块/清晰度/进度；匿名音源为 B 站 DASH 最高 192K，匿名画面最高 360P（480P 以上 B 站要求登录）。
    let vq = "&page=" + pg + "&p=" + pg + "&danmaku=0&high_quality=1&as_wide=1";
    vq += autoplay ? "&autoplay=1" : "&autoplay=0";
    if (muted) vq += "&muted=1";
    if (start > 0) vq += "&t=" + start;
    if (BILI_HD_REV > 0) vq += "&_hdr=" + BILI_HD_REV;
    return "https://player.bilibili.com/player.html?" + idParam + vq;
  }
  // v50：720P 高清模式走官方 html5 移动播放器，quality=64 明确请求 720P（匿名实测 1280×720；无音量滑块）
  let q = "&quality=64&high_quality=1&danmaku=0&as_wide=1&page=" + pg + "&p=" + pg;
  if (autoplay) q += "&autoplay=1";
  if (muted) q += "&muted=1";
  if (start > 0) q += "&t=" + start;
  if (BILI_HD_REV > 0) q += "&_hdr=" + BILI_HD_REV;
  return "https://www.bilibili.com/blackboard/html5mobileplayer.html?" + idParam + q;
}
function muStage(title, sub, inner, cls, meta){
  let host = document.getElementById("muStage");
  if (!host){ host = document.createElement("div"); host.id = "muStage"; host.className = "mu-stage"; document.body.appendChild(host); }
  meta = meta || {};
  host.dataset.kind = meta.kind || "";
  host.dataset.sid = meta.sid || "";
  host.dataset.bv = meta.bv || "";
  const openLink = meta.openUrl ? `<a class="mu-bili-open" href="${esc(meta.openUrl)}" target="_blank" rel="noopener" title="去 B 站原页看 1080P / 4K（登录账号）">原页高清↗</a>` : "";
  host.innerHTML = `<div class="mu-bili-hd"><b>${esc(title)}</b><span id="muBiliSub">${esc(sub)}</span>${openLink}${meta.extraBtns || ""}
      <button id="muNextB" title="下一首">⏭</button><button id="muStageX" title="关闭">✕</button></div>
    <div class="mu-stage-body ${cls || ""}">${inner}</div>`;
  host.classList.add("on");
  document.getElementById("muStageX").onclick = () => { if (host.dataset.kind === "bili") muBiliStageClose(); else muCloseStage(); };
  document.getElementById("muNextB").onclick = muNext;
  muMarkPlaying();
  return host;
}
function muBiliApproxPos(){
  if (!muBiliState) return 0;
  if (muBiliState.paused) return Math.max(0, Number(muBiliState.startPos) || 0);
  return Math.max(0, (Number(muBiliState.startPos) || 0) + (Date.now() - (Number(muBiliState.startedAt) || Date.now())) / 1000);
}
function muBiliPaintHeader(){
  const h = document.getElementById("muStage");
  if (!h || h.dataset.kind !== "bili") return;
  h.classList.remove("bili-audio", "bili-video", "bili-mini", "engine-vol", "engine-hd");
  h.classList.add("bili-" + muBiliViewMode, "engine-" + biliEngine);
  const paused = !!(muBiliState && muBiliState.paused);
  h.classList.toggle("bili-paused", paused);
  h.querySelectorAll("[data-bili-mode]").forEach(b => {
    const on = b.dataset.biliMode === muBiliViewMode;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  h.querySelectorAll("[data-bili-engine]").forEach(b => {
    const on = b.dataset.biliEngine === biliEngine;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const sub = document.getElementById("muBiliSub");
  if (sub && muBiliState){
    const modeTx = muBiliViewMode === "audio" ? "仅音源" : (muBiliViewMode === "mini" ? "小窗播放" : "视频播放");
    const engTx = biliEngine === "hd" ? "720P 高清 · 仅静音" : "可调音量 · 高码率音源";
    sub.textContent = "B 站 · " + modeTx + " · " + engTx + ((muBiliState.page || 1) > 1 ? (" · P" + muBiliState.page) : "") + (paused ? " · 已暂停" : "");
  }
  const tg = document.getElementById("muBiliTog"); if (tg) tg.textContent = paused ? "▶" : "⏸";
  const mt = document.getElementById("muBiliMute");
  if (mt){
    mt.style.display = "";
    mt.textContent = muBiliMuted ? "🔇" : "🔊";
    mt.classList.toggle("on", muBiliMuted);
    mt.title = muBiliMuted ? "取消静音（仅自己）" : "静音（仅自己）";
  }
  const pv = document.getElementById("muBiliPauseVeil");
  if (pv) pv.classList.toggle("on", paused);
}
function muBiliSetMode(mode){
  if (mode !== "audio" && mode !== "video" && mode !== "mini") return;
  muBiliViewMode = mode;
  try{ localStorage.setItem("xzMuBiliMode", mode); }catch(e){}
  muBiliPaintHeader();
  if (mode === "audio") toast(biliEngine === "hd" ? "🎵 音源模式：视频已隐藏，音频继续播放（720P 移动源无音量滑块）" : "🎵 音源模式：底部控制条可直接拖音量 / 进度（音源 192K）");
  else if (mode === "video") toast(biliEngine === "hd" ? "🎬 已展开视频（720P 画面；音量用系统音量或切 🔊 可调音量）" : "🎬 已展开视频（360P 画面 + 可调音量；要 720P 画面切 🖼 720P）");
  else toast("⧉ 已最小化为小窗，可边听边逛");
}
function muBiliReloadCurrent(){
  const h = document.getElementById("muStage");
  if (!h || h.dataset.kind !== "bili" || !muBiliState) return;
  const fr = h.querySelector("iframe");
  if (!fr) return;
  const pos = muBiliApproxPos();
  muBiliState.startPos = pos;
  muBiliState.startedAt = Date.now();
  if (muBiliState.paused){ try{ fr.src = "about:blank"; }catch(e){} return; }
  try{ fr.src = biliEmbed(muBiliState.bv, muBiliState.page, { start:pos, autoplay:true, muted:muBiliMuted }); }catch(e){}
}
function muBiliSetPaused(paused, pos){
  const h = document.getElementById("muStage");
  if (!h || h.dataset.kind !== "bili" || !muBiliState) return;
  muBiliState.paused = !!paused;
  muBiliState.startPos = Math.max(0, Number(pos) || 0);
  muBiliState.startedAt = Date.now();
  const fr = h.querySelector("iframe");
  if (paused){
    if (fr){ try{ fr.src = "about:blank"; }catch(e){} }
  } else if (fr){
    try{ fr.src = biliEmbed(muBiliState.bv, muBiliState.page, { start:muBiliState.startPos, autoplay:true, muted:muBiliMuted }); }catch(e){}
  }
  muBiliPaintHeader();
}
function muBiliToggleMute(){
  muBiliMuted = !muBiliMuted;
  try{ localStorage.setItem("xzMuBiliMuted", muBiliMuted ? "1" : "0"); }catch(e){}
  if (muBiliState){
    const pos = muBiliApproxPos();
    muBiliState.startPos = pos;
    muBiliState.startedAt = Date.now();
    const h = document.getElementById("muStage");
    const fr = h && h.dataset.kind === "bili" ? h.querySelector("iframe") : null;
    if (fr && !muBiliState.paused){
      try{ fr.src = biliEmbed(muBiliState.bv, muBiliState.page, { start:pos, autoplay:true, muted:muBiliMuted }); }catch(e){}
    }
  }
  muBiliPaintHeader();
  toast(muBiliMuted ? "🔇 已静音（仅自己，不影响别人）" : ("🔊 已取消静音（仅自己）" + (biliEngine === "vol" ? "；音量大小可拖播放器右下角 🔊 滑块" : "")));
}
function muBiliTogglePlay(){
  const live = muLive;
  if (!live || live.state === "stop") return;
  if (live.state === "pause") muLiveResumeControl(); else muLivePauseControl();
}
function muOpenBiliStage(it, liveSt){
  const bv = it.bv || bvOf(it.t);
  if (!bv) return null;
  muBiliInitMode();
  const page = Math.max(1, parseInt(it.page, 10) || 1);
  const openUrl = "https://www.bilibili.com/video/" + encodeURIComponent(bv) + (page > 1 ? ("?p=" + page) : "");
  const title = it.t || ("B站视频 · " + bv);
  const paused = !!(liveSt && liveSt.state === "pause");
  let pos = 0;
  if (liveSt && liveSt.state !== "pause" && typeof muLiveTargetPos === "function"){
    try{ pos = Math.max(0, Math.floor(muLiveTargetPos(liveSt) || 0)); }catch(e){}
  } else if (liveSt && liveSt.pos){ pos = Math.max(0, Math.floor(Number(liveSt.pos) || 0)); }
  const mutedNow = muBiliMuted;
  muBiliState = { sid:(liveSt && liveSt.sid) || "", bv, page, startPos:pos, startedAt:Date.now(), paused, muted:mutedNow };
  const initSrc = paused ? "about:blank" : biliEmbed(bv, page, { start:pos, autoplay:true, muted:mutedNow });
  const inner = `<iframe id="muBiliFrame" src="${esc(initSrc)}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen frameborder="0" scrolling="no" referrerpolicy="no-referrer-when-downgrade" title="${esc(title)}"></iframe>
    <div class="mu-vol-deck" aria-hidden="true"><span class="mu-vol-eq"><i></i><i></i><i></i><i></i><i></i></span><div class="mu-vol-tx"><b>${esc(title)}<em>音源模式 · 高码率 192K</em></b><span>悬停右下角 <kbd>🔊</kbd> 拖动滑块调音量 · 也可切「🖼 720P」看高清画面</span></div></div>
    <span class="mu-vol-slot" aria-hidden="true"></span>
    <div class="mu-bili-veil" id="muBiliPauseVeil"><b>⏸ 全场已暂停</b><span>任何人点 ▶ 继续播放</span></div>`;
  const extraBtns = `<span class="mu-mode-seg mu-engine-seg" role="group" aria-label="B站播放引擎">
      <button type="button" class="mu-mode-b" data-bili-engine="vol" title="可调音量：官方外链播放器（音源 192K，画面 360P）">🔊<i>可调音量</i></button>
      <button type="button" class="mu-mode-b" data-bili-engine="hd" title="720P 高清：免登录 720P 画面（移动源仅静音/系统音量）">🖼<i>720P</i></button>
    </span><span class="mu-mode-seg" role="group" aria-label="B站播放视图">
      <button type="button" class="mu-mode-b" data-bili-mode="audio" title="仅音源：隐藏视频，音频继续">🎵<i>音源</i></button>
      <button type="button" class="mu-mode-b" data-bili-mode="video" title="展开视频画面">🎬<i>视频</i></button>
      <button type="button" class="mu-mode-b" data-bili-mode="mini" title="最小化为悬浮小窗">⧉<i>小窗</i></button>
    </span><button type="button" id="muBiliTog" title="暂停 / 继续全场">${paused ? "▶" : "⏸"}</button><button type="button" id="muBiliMute" title="静音（仅自己）">${muBiliMuted ? "🔇" : "🔊"}</button>`;
  const host = muStage(title, "B 站 · 完整播放" + (page > 1 ? (" · P" + page) : ""), inner, "v16", { kind:"bili", sid:(liveSt && liveSt.sid) || "", bv, openUrl, extraBtns });
  host.querySelectorAll("[data-bili-mode]").forEach(b => { b.onclick = () => muBiliSetMode(b.dataset.biliMode); });
  host.querySelectorAll("[data-bili-engine]").forEach(b => { b.onclick = () => { if (biliEngine !== b.dataset.biliEngine){ biliEngineSet(b.dataset.biliEngine); } }; });
  const tg = document.getElementById("muBiliTog"); if (tg) tg.onclick = muBiliTogglePlay;
  const mt = document.getElementById("muBiliMute"); if (mt) mt.onclick = muBiliToggleMute;
  muBiliPaintHeader();
  muMarkPlaying();
  return host;
}
function muBiliStageActive(){
  const h = document.getElementById("muStage");
  return !!(h && h.classList.contains("on") && h.dataset.kind === "bili");
}
function muCloseStage(){
  const h = document.getElementById("muStage");
  if (h){ h.classList.remove("on", "bili-audio", "bili-video", "bili-mini", "bili-paused", "engine-vol", "engine-hd"); h.removeAttribute("data-kind"); h.removeAttribute("data-sid"); h.removeAttribute("data-bv"); h.innerHTML = ""; }
  muBiliState = null;
}
function muBiliStageClose(){
  const h = document.getElementById("muStage");
  const sid = h ? h.dataset.sid : "";
  if (muAudioRole === "lead" && muLiveSong && muLiveSong.kind === "bili"){
    const reqId = muCurReqId;
    muCloseStage();
    if (reqId){ muCurReqId = 0; try{ muFinishRequest(reqId, muLiveSong); }catch(e){} }
    try{ muLiveEndLocal(0); }catch(e){}
  } else if (muAudioRole === "follow" && sid && sid === muLiveAppliedSid && muLiveFollow){
    muLiveLeave();
    muLiveRenderBanner();
    return;
  } else {
    muCloseStage();
  }
}

/* ---------- 播放条 ---------- */
function fmtT(s){ if (!isFinite(s) || s < 0) s = 0; s = Math.floor(s); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

function muAudioPlay(a, live){
  if (!a || !a.url) return toast("这首没有可播放的地址");
  const follow = !!(live && live.follow);
  const reqId = (!follow && a._reqId && muFrom === "queue") ? a._reqId : 0;
  const startPaused = !!(follow && live.paused);
  try{ muListenFlush(true); }catch(e){}
  muCloseStage();
  const audio = new Audio();
  MU_AUDIO_POOL.add(audio);
  muStopAllMusicAudios(audio);
  muAudio = audio; audio.preload = "auto"; audio.volume = muVol; audio.src = a.url;
  try{ xzUpdateMediaSession(a); }catch(e){}
  const bar = muBar(); bar.classList.add("on");
  const bad = a.kind === "itunes";
  const subTitle = () => {
    if (follow){
      const st = (live && live.state) || {};
      const who = st.by ? " · " + st.by + " 发起" : "";
      return (a.a || "") + (st.state === "pause" ? " · 一起听 · 已暂停" : " · 一起听" + who);
    }
    if (muAudioRole === "lead") return (a.a || "") + " · 一起听 · 你发起";
    return (a.a || "") + (bad ? " · 30 秒试听" : " · 完整版");
  };
  bar.innerHTML = `<div class="mu3-top">
      <div class="mu-art">${a.art ? `<img src="${esc(a.art)}" alt="">` : "♪"}</div>
      <div class="mu-t"><b>${esc(a.t || "播放中")}</b><span id="muSub2">${esc(subTitle())}</span></div>
      <button id="muTog">${startPaused ? "▶" : "⏸"}</button><button id="muVolB" title="静音">${muVol > 0 ? "🔊" : "🔇"}</button>
      <button id="muLoopB" title="单曲循环" style="${muLoop ? "background:rgba(226,96,123,.55)" : ""}">🔁</button>
      <button id="muX">✕</button>
    </div>
    <div class="mu3-bot">
      <span id="muTC">0:00</span>
      <i class="mu3-seek" id="muSeek"><i id="muProg"></i></i>
      <span id="muTD">--:--</span>
      <button id="muNextA" class="mu3-nx">⏭</button>
    </div>
    <div class="mu3-vol">
      <span class="mu3-vl">音量</span>
      <input type="range" id="muVolR" min="0" max="100" step="1" value="${Math.round(muVol * 100)}" style="--p:${Math.round(muVol * 100)}%" aria-label="音量">
      <span id="muVolP">${Math.round(muVol * 100)}%</span>
    </div>`;
  const prog = document.getElementById("muProg"), tc = document.getElementById("muTC"), td = document.getElementById("muTD"), sub = document.getElementById("muSub2");
  audio.ontimeupdate = () => {
    if (muAudio !== audio) return;
    const d = audio.duration;
    if (prog && isFinite(d) && d > 0) prog.style.width = (audio.currentTime / d * 100) + "%";
    if (tc) tc.textContent = fmtT(audio.currentTime);
    if (td) td.textContent = isFinite(d) ? fmtT(d) : "--:--";
  };
  audio.onloadedmetadata = () => {
    if (muAudio !== audio) return;
    if (td) td.textContent = fmtT(audio.duration);
    const liveStillCurrent = !live || !muLive || (muLive.sid === live.sid && Number(muLive.rev) === Number(live.rev));
    if (live && live.pos > 0 && liveStillCurrent){
      const d = audio.duration;
      if (follow && isFinite(d) && d > 0 && live.pos >= d - 0.25){
        try{ audio.pause(); audio.currentTime = d; }catch(e){}
        const tg = document.getElementById("muTog"); if (tg) tg.textContent = "▶";
        if (sub) sub.textContent = (a.a ? a.a + " · " : "") + "一起听 · 等待下一首…";
      } else if (Math.abs((audio.currentTime || 0) - live.pos) > 1.2){ try{ audio.currentTime = live.pos; }catch(e){} }
    }
  };
  audio.onwaiting = () => { if (muAudio !== audio) return; if (sub) sub.textContent = (a.a || "") + " · 加载中…"; };
  audio.onplaying = () => { if (muAudio !== audio) return; if (sub) sub.textContent = subTitle(); try{ muLiveTrack(); }catch(e){} try{ if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "playing"; }catch(e){} };
  audio.onpause = () => { if (muAudio !== audio) return; try{ muListenFlush(true); }catch(e){} try{ if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused"; }catch(e){} };
  audio.onerror = () => {
    if (muAudio !== audio) return;
    if (a.kind === "nc"){
      const pi = (a.pi || 0) + 1;
      if (pi < MU_PX.length){ a.pi = pi; audio.src = ncUrl(a.id, pi); audio.play().catch(() => {}); return; }
    }
    if (reqId){
      toast("《" + (a.t || "这首") + "》放不出来，已从点歌台跳过");
      muQueueDropFailed(reqId);
      return;
    }
    toast("这首放不出来（可能没版权），换一首");
    if (muFrom === "pl" && muAuto && muPl && muPl.length > 1){
      setTimeout(() => { try{ muNext(); }catch(e){} }, 250);
      return;
    }
    hideAudioBar();
  };
  audio.onended = () => {
    if (muAudio !== audio) return;
    try{ muListenFlush(true); }catch(e){}
    if (muLoop){ audio.currentTime = 0; audio.play().catch(() => {}); return; }
    if (follow){ if (sub) sub.textContent = (a.a || "") + " · 一起听 · 等待下一首…"; return; }
    const finishedSong = a._song || a;
    const wasQueue = !!(reqId && muFrom === "queue");
    if (wasQueue){
      const ok = muAdvanceQueueAfterFinish(reqId, finishedSong, !!(muAuto && !muLoop));
      if (!ok){
        if (muAudioRole === "lead") muLiveEndLocal(0, { doneReq: reqId });
        hideAudioBar();
      }
      return;
    }
    if (reqId) muFinishRequest(reqId, finishedSong);
    if (muAuto){
      const ok = muNext();
      if (ok === false){
        if (muAudioRole === "lead") muLiveEndLocal(0);
        hideAudioBar();
      }
    } else {
      if (muAudioRole === "lead") muLiveEndLocal(audio.currentTime || 0);
      hideAudioBar();
    }
  };
  document.getElementById("muTog").onclick = () => {
    if (follow || muAudioRole === "follow"){
      // v46：音乐区强制全场一起听，跟随者点暂停/继续也会同步给所有人（接管为新会话）
      if (audio.paused){
        if (muLive && muLive.state === "pause"){ muLiveResumeControl(); return; }
        muLivePlayBlocked = false;
        if (muLive && muLive.sid === muLiveAppliedSid){
          const pos = muLiveTargetPos(muLive);
          const dur = (isFinite(audio.duration) && audio.duration > 0) ? audio.duration : 0;
          if (dur && pos >= dur - 0.2 && (audio.ended || (audio.currentTime || 0) >= dur - 0.25)){
            if (sub) sub.textContent = (a.a ? a.a + " · " : "") + "一起听 · 等待下一首…";
            return;
          }
          try{ audio.currentTime = pos; }catch(e){}
        }
        const p = audio.play();
        if (p && p.catch) p.catch(() => toast("点一下播放键试试"));
        document.getElementById("muTog").textContent = "⏸";
        if (sub) sub.textContent = subTitle();
      } else {
        muLivePauseControl(); return;
      }
      muLiveRenderBanner();
      muLiveDockPaint();
      try{ muLiveTrack(true); }catch(e){}
      return;
    }
    if (audio.paused){
      const p = audio.play(); if (p && p.catch) p.catch(() => {});
      document.getElementById("muTog").textContent = "⏸";
      if (muAudioRole === "lead") muLivePublish("play", audio.currentTime || 0);
    } else {
      audio.pause(); document.getElementById("muTog").textContent = "▶";
      if (muAudioRole === "lead") muLivePublish("pause", audio.currentTime || 0);
    }
  };
  document.getElementById("muX").onclick = () => {
    if (muAudioRole === "follow" && muLiveFollow && muLive && muLive.state !== "stop"){ muLiveLeave(); return; }
    hideAudioBar();
    toast("已收起播放栏，音乐继续播放；进音乐厅可重新控制");
  };
  document.getElementById("muNextA").onclick = muNext;
  document.getElementById("muLoopB").onclick = (e) => {
    muLoop = !muLoop; localStorage.setItem("muLoop", muLoop ? "1" : "0");
    e.currentTarget.style.background = muLoop ? "rgba(226,96,123,.55)" : "";
    toast(muLoop ? "单曲循环开" : "单曲循环关");
  };
  const setVol = (v) => {
    v = Math.min(1, Math.max(0, Math.round(v * 100) / 100));
    if (v > 0) muLastVol = v;
    muVol = v;
    audio.volume = v;
    try{ localStorage.setItem("muVol", String(v)); }catch(e){}
    const ico = document.getElementById("muVolB"); if (ico){ ico.textContent = v > 0 ? "🔊" : "🔇"; ico.title = v > 0 ? "静音" : "取消静音"; }
    const rg = document.getElementById("muVolR"), pct = document.getElementById("muVolP");
    if (rg){ rg.value = Math.round(v * 100); rg.style.setProperty("--p", Math.round(v * 100) + "%"); }
    if (pct) pct.textContent = Math.round(v * 100) + "%";
  };
  document.getElementById("muVolB").onclick = () => {
    setVol(audio.volume > 0 ? 0 : (muLastVol || 0.9));
    toast(muVol > 0 ? "音量 " + Math.round(muVol * 100) + "%" : "已静音");
  };
  const volR = document.getElementById("muVolR");
  if (volR){
    volR.oninput = () => setVol(+volR.value / 100);
    volR.onchange = () => { try{ volR.blur(); }catch(e){} };
  }
  const seek = document.getElementById("muSeek");
  if (seek) seek.onclick = (ev) => {
    ev.stopPropagation();
    if (follow) return toast("一起听中，进度跟着主持人走");
    const r = seek.getBoundingClientRect();
    if (!isFinite(audio.duration) || !audio.duration) return;
    const k = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
    audio.currentTime = k * audio.duration;
    if (muAudioRole === "lead") muLivePublish(audio.paused ? "pause" : "play", audio.currentTime);
  };
  if (live && live.pos > 0){ try{ audio.currentTime = live.pos; }catch(e){} }
  const bgHold = !!(muBgOff && follow && !onMusicTab());
  if (bgHold) muBgPausedByLeave = true;
  if (startPaused || bgHold){
    const t = document.getElementById("muTog"); if (t) t.textContent = "▶";
  } else {
    audio.play().then(() => {
      if (muAudio !== audio) return;
      const t = document.getElementById("muTog"); if (t) t.textContent = "⏸";
      if (sub) sub.textContent = subTitle();
    }).catch(() => {
      if (muAudio !== audio) return;
      if (follow){
        muLivePlayBlocked = true;
        const t = document.getElementById("muTog"); if (t) t.textContent = "▶";
        muLiveBlocked(live && live.state);
      } else {
        toast("浏览器拦了自动播放，点一下播放键");
        if (muAudioRole === "lead") muLivePublish("pause", audio.currentTime || 0);
      }
    });
  }
  muMarkPlaying();
  if (!follow && muAudioRole === "lead"){
    muLivePublish("play", (live && live.pos) || 0);
  }
}

function muMetingParams(url){
  try{
    const u = new URL(String(url || ""), location.href);
    if (!/meting|noome/i.test(u.hostname + u.pathname)) return null;
    return { host:u.hostname, server:u.searchParams.get("server") || "", type:u.searchParams.get("type") || "", id:u.searchParams.get("id") || "" };
  }catch(e){ return null; }
}
function muNeedsResolve(it){
  if (!it) return false;
  const p = muMetingParams(it.url);
  if (p && p.type === "url") return true;
  if (it.kind === "url" && !it.url && it.id) return true;
  return false;
}
function muMatchNorm(v){
  return String(v || "").toLowerCase()
    .replace(/[（(【\[].*?[）)】\]]/g, "")
    .replace(/[\s\-—_·.,，、\/&?？！!：:'"“”‘’]/g, "");
}
function muMatchTokens(v){
  return String(v || "").toLowerCase().split(/[\/,，、&;；|]+/).map(muMatchNorm).filter(Boolean);
}
function muPickSearchMatch(arr, titleKey, artistKey, it){
  const wt = muMatchNorm(it && it.t), wa = muMatchTokens(it && it.a);
  let best = null, bestScore = -1;
  (arr || []).forEach(x => {
    if (!x || typeof x !== "object") return;
    const xt = muMatchNorm(x[titleKey]);
    if (!xt || !wt) return;
    let score = 0;
    if (xt === wt) score += 100;
    else if (xt.length >= 2 && wt.length >= 2 && (xt.includes(wt) || wt.includes(xt))) score += 60;
    else return;
    const xa = muMatchTokens(x[artistKey]);
    if (wa.length && xa.length && wa.some(a => xa.some(b => a === b || a.includes(b) || b.includes(a)))) score += 50;
    else score += 5;
    if (score > bestScore){ bestScore = score; best = x; }
  });
  return best;
}
async function muAudioProbe(u){
  const opts = [{ method:"HEAD" }, { method:"GET", headers:{ Range:"bytes=0-2047" } }];
  for (let i = 0; i < opts.length; i++){
    const ctrl = new AbortController();
    const tm = setTimeout(() => { try{ ctrl.abort(); }catch(e){} }, 7500);
    try{
      const r = await fetch(u, Object.assign({ cache:"no-store", signal:ctrl.signal }, opts[i]));
      clearTimeout(tm);
      const ct = String(r.headers.get("content-type") || "").toLowerCase();
      if ((r.ok || r.status === 206) && (/audio|octet-stream|mpegurl/i.test(ct) || !ct)) return true;
      if (i === 0 && (r.status === 405 || r.status === 400)) continue;
      return false;
    }catch(e){ clearTimeout(tm); }
  }
  return false;
}
async function muVkeysSearch(server, word){
  const r = await fetch("https://api.vkeys.cn/v2/music/" + server + "?word=" + encodeURIComponent(word), { cache:"no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const arr = d && d.data;
  if (Array.isArray(arr)) return arr;
  return arr && typeof arr === "object" ? [arr] : [];
}
async function muResolveImported(it){
  const p = muMetingParams(it && it.url);
  const server = p && p.server;
  const sid = (p && p.id) || (it && it.id) || "";
  if (server === "tencent" && sid){
    const u = "https://meting.noome.cn/api?server=tencent&type=url&id=" + encodeURIComponent(sid);
    if (await muAudioProbe(u)) return { kind:"url", url:u };
  }
  // 酷狗或 QQ 原链解析失败：按歌名 + 歌手匹配 QQ 曲库，再用 noome 取可播地址
  const word = [it && it.t, it && it.a].filter(Boolean).join(" ").trim();
  if (word){
    try{
      const arr = await muVkeysSearch("tencent", word);
      const best = muPickSearchMatch(arr, "song", "singer", it);
      if (best && best.mid){
        const u2 = "https://meting.noome.cn/api?server=tencent&type=url&id=" + encodeURIComponent(best.mid);
        if (await muAudioProbe(u2)) return { kind:"url", url:u2, matched:[best.song || "", best.singer || ""] };
      }
    }catch(e){}
    try{
      const arr = await muVkeysSearch("netease", word);
      const best = muPickSearchMatch(arr, "song", "singer", it);
      if (best && best.id) return { kind:"nc", id:String(best.id), pi:0, url:ncUrl(best.id, 0), matched:[best.song || "", best.singer || ""] };
    }catch(e){}
  }
  return null;
}
async function muPlayItem(it, idx, from){
  if (!it) return;
  const seq = ++muPlaySeq;
  muLivePlayBlocked = false;
  muCurReqId = from === "pl" ? 0 : (it._reqId || 0);
  muFrom = from === "pl" ? "pl" : "queue";
  try{ localStorage.setItem("muLast", JSON.stringify({ kind: it.kind, id: it.id, bv: it.bv, page: it.page || 1, t: it.t, a: it.a, art: it.art, url: it.url })); }catch(e){}
  if (from !== "pl"){
    if (typeof idx === "number" && idx >= 0) muI = idx;
    else if (!it._reqId) muI = -1;
  }
  try{ muListenFlush(true); }catch(e){}
  muStopAllMusicAudios(null);
  muAudio = null;
  if (it.kind === "bili"){
    muResolveFails = 0;
    const bv = it.bv || bvOf(it.t);
    if (!bv) return toast("这条没有 B 站号");
    const page = Math.max(1, parseInt(it.page, 10) || 1);
    it = Object.assign({}, it, { bv, page });
    muStopAllMusicAudios(null);
    muAudio = null;
    hideAudioBar();
    muCloseStage();
    muLiveNewSession(it);
    muOpenBiliStage(it, null);
    muLivePublish("play", 0);
  } else if (it.kind === "nc"){
    muResolveFails = 0;
    muLiveNewSession(it);
    muAudioPlay({ kind: "nc", id: it.id, pi: 0, t: it.t, a: it.a || "网易云", art: it.art || "", url: ncUrl(it.id, 0), _reqId: muCurReqId, _song: { kind: "nc", id: it.id, url: it.url || "", t: it.t, a: it.a || "", bv: it.bv || "" } });
  } else {
    const origin = { kind: it.kind, id: it.id, url: it.url || "", t: it.t || "", a: it.a || "", bv: it.bv || "" };
    let play = Object.assign({}, it);
    if (from === "pl") play._reqId = 0;
    if (muNeedsResolve(it)){
      toast("正在解析《" + (it.t || "歌曲") + "》…");
      let res = null;
      try{ res = await muResolveImported(it); }catch(e){}
      if (seq !== muPlaySeq) return;
      if (!res || !res.url){
        muResolveFails++;
        hideAudioBar();
        if (muAudioRole === "lead") muLiveEndLocal(0);
        const canSkip = (muFrom === "pl" && muPl && muPl.length > 1) || (muFrom === "queue" && muQ && muQ.length > 1);
        if (canSkip && muResolveFails < 6){
          toast("《" + (it.t || "这首") + "》暂时没找到可播源，自动跳下一首");
          setTimeout(() => { if (seq === muPlaySeq) muNext(); }, 350);
        } else {
          toast("这首暂时没找到可播版本，换一首试试");
        }
        return;
      }
      muResolveFails = 0;
      play = Object.assign({}, it, res);
    } else {
      muResolveFails = 0;
    }
    const audioSong = Object.assign({}, play, { _song: origin });
    muLiveNewSession(play);
    muAudioPlay(audioSong);
    if (play.matched && play.matched.length){
      const mt = play.matched[0] || it.t || "歌曲", ma = play.matched[1] || "";
      setTimeout(() => toast("已匹配可播版本：" + mt + (ma ? " - " + ma : "")), 60);
    }
  }
}

function muMarkPlaying(){
  document.querySelectorAll("#muQ2 .mu-q").forEach((el, i) => el.classList.toggle("on", i === muI));
  // v51：起播瞬间立刻刷新全局播放条，不等 450ms ticker（手感瞬发）
  try{ if (typeof muPaintNowBar === "function") muPaintNowBar(); }catch(e){}
}

function muNext(){
  if (muFrom === "pl" && muPl && muPl.length){
    let n = muPlI + 1;
    if (n >= muPl.length){
      if (muLoop) n = 0;
      else if (muQ && muQ.length){
        muFrom = "queue"; muCurReqId = 0; muI = 0;
        toast("歌单放完，接着放点歌台");
        muPlayItem(muQ[0], 0);
        return true;
      } else { toast("歌单放完了"); return false; }
    }
    muPlI = n;
    muPlayItem(muPl[n], -1, "pl");
    return true;
  }
  if (!muQ.length){ toast("点歌台还是空的"); return false; }
  let cur = -1;
  if (muCurReqId) cur = muQ.findIndex(x => String(x._reqId) === String(muCurReqId));
  else if (muI >= 0 && muI < muQ.length) cur = muI;
  let n;
  if (cur >= 0){
    n = cur + 1;
    if (n >= muQ.length){
      if (muQ.length <= 1 && !muLoop){ toast("点歌台没有下一首了"); return false; }
      n = 0;
    }
  } else n = 0;
  muI = n;
  muPlayItem(muQ[n], n);
  return true;
}

/* ---------- 搜索：vkeys（网易云 ID） → meting → iTunes 试听 ---------- */
async function muSearchVkeys(q){
  const r = await fetch("https://api.vkeys.cn/v2/music/netease?word=" + encodeURIComponent(q), { cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const arr = (d.data || []).filter(x => x && x.id);
  if (!arr.length) throw new Error("empty");
  return arr.map(x => ({ kind: "nc", id: String(x.id), t: x.song || "", a: x.singer || "", art: String(x.cover || x.pic || "").replace(/^http:\/\//i, "https://"), alb: x.album || "" }));
}
async function muSearchMeting(q){
  const r = await fetch(MU_PROXY + "?server=netease&type=search&id=" + encodeURIComponent(q), { cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const arr = (Array.isArray(d) ? d : []).filter(x => x && x.url);
  if (!arr.length) throw new Error("empty");
  return arr.map(x => {
    const m = String(x.url).match(/[?&]id=(\d+)/);
    const id = m ? m[1] : "";
    if (!id) return null;
    return { kind: "nc", id, t: x.name || x.title || "", a: x.artist || x.author || "", art: String(x.pic || "").replace(/^http:\/\//i, "https://"), raw: x.url };
  }).filter(x => x && x.t);
}
async function muSearchItunes(q){
  const u = "https://itunes.apple.com/search?term=" + encodeURIComponent(q) + "&country=jp&media=music&limit=12";
  let d = null;
  try{ const r = await fetch(u, { cache: "no-store" }); d = await r.json(); }
  catch(e){ d = await muJsonp(u); }
  const list = (d.results || []).filter(x => x.previewUrl && x.kind === "song");
  if (!list.length) throw new Error("empty");
  return list.map(x => ({ kind: "itunes", t: x.trackName, a: x.artistName, art: (x.artworkUrl100 || "").replace("100x100", "200x200"), url: x.previewUrl }));
}

async function muAddBili(bi, raw, title, btn){
  if (!bi || !bi.bv) return false;
  const item = { kind:"bili", bv:bi.bv, page:bi.page || 1, t:(title || "").trim() || biliShareTitle(raw) || ("B站视频 · " + bi.bv), a:"哔哩哔哩", art:"", url:"" };
  await muAdd(item, btn);
  return true;
}

async function muSearch(q){
  const box = document.getElementById("muRes");
  if (!box) return;
  q = String(q || "").trim();
  if (!q){ box.innerHTML = `<div class="mu-hint">输入歌名/歌手，或直接贴 B 站链接 / BV 号。</div>`; return; }
  // 直接贴链接：B 站链接 / BV / av 直接进点歌台并打开播放；普通 http 链接按直链音频处理
  if (/^https?:\/\//i.test(q) || /BV[0-9A-Za-z]{10}/.test(q) || /\bav\d{3,}\b/i.test(q) || /(?:b23\.tv|bilibili\.com)/i.test(q)){
    const bi = biliInfoOf(q);
    if (bi && bi.short){
      box.innerHTML = `<div class="mu-hint">这是 b23.tv 短码链接，网页里读不到对应的 BV 号。请先在浏览器打开一次后复制完整链接（含 <b>BV…</b>），或直接粘贴 BV 号，就能站内直开播放。</div>`;
      return;
    }
    if (bi){
      box.innerHTML = `<div class="mu-hint">识别到 B 站视频 <b>${esc(bi.bv)}</b>，正在直接点歌并打开播放…</div>`;
      await muAddBili(bi, q, "", null);
      return;
    }
    if (/^https?:\/\//i.test(q)){
      box.innerHTML = `<div class="mu-hint">识别到直链，正在直接点歌播放…</div>`;
      await muAdd({ kind:"url", url:q, t:"直链音频" }, null);
      return;
    }
  }
  const ck = q.toLowerCase();
  const cached = muSearchCache[ck];
  if (cached && cached.data && Date.now() - (cached.at || 0) < 10 * 60 * 1000){
    muRenderSearchResults(cached.data, cached.src || "完整", true);
    return;
  }
  const seq = ++muSearchSeq;
  box.innerHTML = `<div class="mu-hint">搜索中…<small>（搜索过一次会缓存，下次瞬发）</small></div>`;
  let data = null, src = "";
  try{ data = await muSearchVkeys(q); src = "完整"; }catch(e1){}
  if (seq !== muSearchSeq) return;
  if (!data){ try{ data = await muSearchMeting(q); src = "完整"; }catch(e2){} }
  if (seq !== muSearchSeq) return;
  if (!data){ try{ data = await muSearchItunes(q); src = "试听"; }catch(e3){} }
  if (seq !== muSearchSeq) return;
  if (!data){
    box.innerHTML = `<div class="mu-hint">没搜到，或者搜索服务暂时不通。换个关键词（日文原名/罗马音）再试，稍后再点一次搜索。</div>`;
    return;
  }
  muCachePut(q, data, src);
  muHistPush(q);
  muRenderSearchResults(data, src, false);
}
function muRenderSearchResults(data, src, cached){
  const box = document.getElementById("muRes");
  if (!box || !data) return;
  window.__muData = data;
  box.innerHTML = `<div class="mu3-tip">${cached ? "⚡ 缓存结果 · " : ""}${src === "完整" ? "点「点歌」直接放<b>整首</b>" : "点歌放 30 秒试听（搜索源降级了）"}</div>` +
    data.map((x, i) => `<div class="mu-row">
        <div class="mu-art">${x.art ? `<img src="${esc(x.art)}" alt="" loading="lazy">` : "♪"}</div>
        <div class="mu-t"><b>${esc(x.t)}</b><span>${esc(x.a)}${muCountChip(x)}</span></div>
        ${muLikeBtn(x)}
        <button class="mu-play" data-i="${i}">▶</button>
        <button class="mu-add" data-i="${i}">点歌</button>
      </div>`).join("");
  box.querySelectorAll(".mu-play").forEach(b => b.onclick = () => muPlayItem(data[+b.dataset.i]));
  box.querySelectorAll(".mu-add").forEach(b => b.onclick = () => muAdd(data[+b.dataset.i], b));
  muBindLikes(box);
}

/* ---------- 点歌 ---------- */
async function muAdd(item, btn){
  if (!item) return;
  if (!me) return toast("请先登录");
  if (btn){ btn.disabled = true; btn.textContent = "…"; }
  const payload = { kind: item.kind, id: item.id, bv: item.bv || "", page: item.page || 1, t: item.t, a: item.a, art: item.art, url: item.url, by: me && me.username };
  const tmpId = "tmp-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  const qItem = Object.assign({}, item, { _reqId: tmpId, _uid: me && me.id, by: me && me.username, _pending: true });
  // v48：先乐观入队并立刻开播，不等数据库往返，手感瞬发
  muQ = (muQ || []).filter(x => String(x._reqId) !== tmpId);
  muQ.push(qItem);
  muI = muQ.length - 1;
  muQueuePaint();
  muPlayItem(qItem, -1);
  toast("已进点歌台，开始播");
  if (btn){ btn.disabled = false; btn.textContent = btn.id === "muLinkGo" ? "点歌" : "✓ 已点"; }
  try{
    const r = await muTimeout(sb.from("requests").insert({ user_id: me.id, kind: "song", body: JSON.stringify(payload), status: "open" }).select("id"), 9000);
    if (r && r.error) throw r.error;
    const rid = (r && r.data && r.data[0] && r.data[0].id) || 0;
    if (rid){
      const cur = (muQ || []).find(x => String(x._reqId) === tmpId);
      if (cur){ cur._reqId = rid; cur._pending = true; setTimeout(() => { try{ cur._pending = false; }catch(e){} }, 2500); }
      if (String(muCurReqId) === tmpId) muCurReqId = rid;
      // 把最新的真实点歌 id 同步进直播状态，避免跟随者拿到临时 id
      try{
        if (muLive && muAudioRole === "lead" && String(muLive.uid) === String(me.id) && muLive.state !== "stop"){
          const pos = (muAudio && muAudio.currentTime && isFinite(muAudio.currentTime)) ? muAudio.currentTime : (typeof muBiliApproxPos === "function" ? muBiliApproxPos() : 0);
          muLivePublish(muLive.state, pos);
        }
      }catch(e){}
      muQueuePaint();
    }
    muQueue();
  }catch(e){
    const cur = (muQ || []).find(x => String(x._reqId) === tmpId);
    if (cur) cur._pending = false;
    muQueuePaint();
    toast("点歌已在本机播放，服务器同步稍后重试");
  }
  if (onMusicTab() && muView === "rank") muRankFetch(false);
}

async function muAddLink(btn){
  const raw = (document.getElementById("muLink") || {}).value || "";
  const title = (document.getElementById("muTitle") || {}).value || "";
  const s = raw.trim();
  if (!s) return toast("先贴个链接或 BV 号");
  const bi = biliInfoOf(s);
  if (bi && bi.short){
    toast("这是 b23.tv 短码链接，站内读不到 BV 号；请在浏览器打开后复制完整链接或 BV 号");
    return;
  }
  if (bi){
    await muAddBili(bi, s, title, btn);
  } else if (/^https?:\/\//i.test(s)){
    await muAdd({ kind: "url", url: s, t: title.trim() || "直链音频" }, btn);
  } else {
    return toast("认不出：贴 B 站链接 / BV 号 / mp3 直链");
  }
  const l = document.getElementById("muLink"); if (l) l.value = "";
  const t = document.getElementById("muTitle"); if (t) t.value = "";
}

/* ---------- 点歌台 ---------- */
function muTimeout(p, ms){
  return new Promise((resolve, reject) => {
    let done = false;
    const t = setTimeout(() => { if (done) return; done = true; reject(new Error("timeout")); }, ms || 8000);
    Promise.resolve(p).then(v => { if (done) return; done = true; clearTimeout(t); resolve(v); },
      e => { if (done) return; done = true; clearTimeout(t); reject(e); });
  });
}
function muKindTag(k){
  if (k === "nc") return `<span class="mu-kind">网易云</span>`;
  if (k === "bili") return `<span class="mu-kind">B站</span>`;
  if (k === "url") return `<span class="mu-kind">直链</span>`;
  return `<span class="mu-kind tr">试听</span>`;
}

function muQueuePaint(){
  const host = document.getElementById("muQ2");
  if (!host) return;
  const cnt = document.getElementById("muCnt");
  if (cnt) cnt.textContent = muQ.length ? `${muQ.length} 首排队中` : "还没有人点歌";
  if (!muQ.length){
    host.innerHTML = `<div class="empty">还没人点歌。上面搜一首，点「点歌」就开始放；也可以在歌单里点「点歌」加入。</div>`;
    return;
  }
  host.innerHTML = muQ.map((s2, i) => {
    const mine = me && (String(s2._uid) === String(me.id) || me.role === "admin");
    return `<div class="mu-q${i === muI ? " on" : ""}">
      <span class="mu-no">${i + 1}</span>
      <div class="mu-art">${s2.art ? `<img src="${esc(s2.art)}" alt="" loading="lazy">` : "♪"}</div>
      <div class="mu-t"><b>${esc(s2.t || "未知歌曲")}</b><span>${esc(s2.a || "")}${s2.a ? " · " : ""}${esc(s2.by || userName(s2._uid))} 点的</span>${muCountChip(s2)}</div>
      ${muLikeBtn(s2)}
      ${muKindTag(s2.kind)}
      <button class="mu-qp" data-i="${i}" title="播放">▶</button>
      ${mine ? `<button class="mu-done" data-id="${s2._reqId}" title="标记已播">✓</button>` : ""}
    </div>`;
  }).join("");
  host.querySelectorAll(".mu-qp").forEach(b => b.onclick = () => { const i = +b.dataset.i; muI = i; muPlayItem(muQ[i], i); });
  host.querySelectorAll(".mu-done").forEach(b => b.onclick = () => muManualDone(b.dataset.id));
  muBindLikes(host);
}
async function muQueue(){
  const host = document.getElementById("muQ2");
  const seq = ++muQueueSeq;
  let data = null, error = null;
  try{
    const r = await muTimeout(sb.from("requests").select("id,user_id,body,status,created_at")
      .eq("kind", "song").neq("status", "done").order("created_at", { ascending: true }).limit(80), 9000);
    data = r && r.data; error = r && r.error;
  }catch(e){ error = { message: (e && e.message) === "timeout" ? "读取超时" : ((e && e.message) || "网络错误") }; }
  if (seq !== muQueueSeq) return;
  if (error){ if (host) host.innerHTML = `<div class="mu-hint">读取点歌台失败：${esc(error.message)}</div>`; return; }
  const parsed = (data || []).filter(r => r.status !== "done" && !muDoneIds.has(String(r.id))).map(r => {
    let o = {}; try{ o = JSON.parse(r.body || "{}"); }catch(e){}
    o._reqId = r.id; o._uid = r.user_id; return o;
  }).filter(o => o && o.t);
  // 保留尚未写入服务器的乐观点歌项，避免刷新时掉歌
  (muQ || []).forEach(p => {
    if (p && p._pending && !parsed.some(x => String(x._reqId) === String(p._reqId))) parsed.push(p);
  });
  muQ = parsed;
  if (muCurReqId){
    const ci = muQ.findIndex(x => String(x._reqId) === String(muCurReqId));
    muI = ci;
  } else if (muI >= muQ.length) muI = -1;
  muQueuePaint();
}
function muMarkDoneServer(rid, cb){
  if (!rid || !me || !/^\d+$/.test(String(rid))) return;
  let tries = 0, told = false;
  const run = async () => {
    tries++;
    try{
      const r = await muTimeout(sb.from("requests").update({ status:"done" }).eq("id", rid), 9000);
      if (r && r.error) throw r.error;
      if (typeof cb === "function") cb(true);
      if (document.getElementById("muQ2")) muQueue();
      return;
    }catch(e){
      // 本地保持已移除，不把歌放回队列；后台继续重试，直到服务器同步成功
      if (tries <= 30){
        if (tries >= 6 && !told){ told = true; toast("网络有点慢，正在后台同步点歌台…"); }
        setTimeout(run, tries < 6 ? 600 * tries : 5000);
      } else if (typeof cb === "function") cb(false);
    }
  };
  run();
}
function muPublishQueueChange(){
  if (!me || !muLiveSid || !muLiveSong) return;
  if (muAudioRole === "follow") return;
  try{
    if (muAudio && !muAudio.paused && !muAudio.ended) muLivePublish("play", muAudio.currentTime || 0);
    else if (muAudio && !muAudio.paused) muLivePublish("pause", muAudio.currentTime || 0);
    else muLivePublish("stop", 0);
  }catch(e){}
}
function muManualDone(rid){
  if (!rid) return;
  const ridKey = String(rid);
  if (muDoneIds.has(ridKey)) return;
  const idx = muQ.findIndex(x => String(x._reqId) === ridKey);
  const song = idx >= 0 ? muQ[idx] : null;
  muDoneIds.add(ridKey);
  if (idx >= 0) muQ.splice(idx, 1);
  if (muCurReqId && String(muCurReqId) === ridKey) muCurReqId = 0;
  if (muCurReqId){
    muI = muQ.findIndex(x => String(x._reqId) === String(muCurReqId));
  } else if (muI >= muQ.length) muI = -1;
  muQueuePaint();
  if (song) muStatBump(song);
  muPublishQueueChange();
  muMarkDoneServer(rid, null);
}
function muAdvanceQueueAfterFinish(rid, song, autoNext){
  const ridKey = String(rid);
  const idx = muQ.findIndex(x => String(x._reqId) === ridKey);
  if (idx >= 0) muQ.splice(idx, 1);
  const firstDone = !muDoneIds.has(ridKey);
  muDoneIds.add(ridKey);
  if (firstDone){
    muStatBump(song);
    muMarkDoneServer(rid, null);
  }
  let nextItem = null, n = -1;
  if (autoNext && muQ.length){
    n = idx >= 0 ? (idx < muQ.length ? idx : 0) : 0;
    nextItem = muQ[n];
  }
  if (nextItem){
    muI = n;
    muQueuePaint();
    muPlayItem(nextItem, n);
    return true;
  }
  muI = -1; muCurReqId = 0;
  muQueuePaint();
  return false;
}
function muFinishRequest(rid, song){
  if (!rid) return;
  return muAdvanceQueueAfterFinish(rid, song, false);
}
function muQueueDropFailed(rid){
  const ridKey = String(rid || "");
  if (!ridKey) return;
  const idx = muQ.findIndex(x => String(x._reqId) === ridKey);
  muDoneIds.add(ridKey);
  if (idx >= 0) muQ.splice(idx, 1);
  if (String(muCurReqId) === ridKey) muCurReqId = 0;
  const autoNext = !!(muAuto && !muLoop);
  let nextItem = null, n = -1;
  if (autoNext && muQ.length){
    n = idx >= 0 ? (idx < muQ.length ? idx : 0) : 0;
    nextItem = muQ[n];
  }
  if (nextItem){ muI = n; muQueuePaint(); muPlayItem(nextItem, n); }
  else {
    muI = -1; muCurReqId = 0;
    muQueuePaint(); hideAudioBar();
    if (muAudioRole === "lead"){ try{ muLiveEndLocal(0); }catch(e){} }
  }
  muMarkDoneServer(rid, null);
}
function muLastChip(){
  const host = document.getElementById("muLastBox");
  if (!host) return;
  let L = null;
  try{ L = JSON.parse(localStorage.getItem("muLast") || "null"); }catch(e){}
  if (!L || !L.t){ host.innerHTML = ""; return; }
  host.innerHTML = `<div class="mu-chip" id="muChip"><span>上次听到</span><b>${esc(L.t)}</b><i>▶ 继续</i></div>`;
  document.getElementById("muChip").onclick = () => muPlayItem(L, -1);
}

/* ---------- 音乐收藏：喜欢 / 导入歌单 / 互相查看 ---------- */
function muIsMe(uid){ return !!me && String(uid) === String(me.id); }
function muSongKey(s){
  s = s || {};
  return [s.kind || "url", s.id || "", s.url || "", s.t || "", s.a || "", s.bv || "", s.page || 1].join("|");
}
function muSongNorm(s){
  if (!s) return null;
  return {
    kind: s.kind || (s.url ? "url" : "nc"),
    id: s.id ? String(s.id) : "",
    t: String(s.t || s.name || "").trim(),
    a: String(s.a || s.artist || "").trim(),
    art: s.art || s.pic || "",
    url: s.url || "",
    bv: s.bv ? String(s.bv) : "",
    page: Math.max(1, parseInt(s.page, 10) || 1)
  };
}
function muLibParse(r){
  let o = {};
  try{ o = JSON.parse(r.body || "{}"); }catch(e){}
  return {
    rowId: r.id, uid: r.user_id, pid: o.pid || ("row-" + r.id),
    name: o.name || "未命名歌单", source: o.source || "netease", desc: o.desc || "",
    songs: (Array.isArray(o.songs) ? o.songs : []).map(muSongNorm).filter(x => x && x.t),
    updated: o.updated || r.created_at, createdAt: r.created_at || ""
  };
}
async function muLibFetch(force){
  if (!me) return;
  if (muLibReady && !force) return;
  if (muLibLoading) return;
  muLibLoading = true;
  try{
    await ensurePeople().catch(() => {});
    const r = await sb.from("requests").select("id,user_id,kind,body,status,created_at")
      .eq("kind", MU_PL_KIND).order("created_at", { ascending:false }).limit(500);
    if (r.error){ muLibBroken = true; return; }
    muLibBroken = false;
    const pending = !!muFavSyncT || muFavSyncing;
    muLib = (r.data || []).map(muLibParse);
    const ownFav = muLib.filter(x => muIsMe(x.uid) && x.pid === "fav")[0];
    if (pending){
      if (ownFav) ownFav.songs = muLiked.slice();
      else muLib.unshift({ rowId:0, uid:me.id, pid:"fav", name:"我喜欢的音乐", source:"liked", desc:"", songs:muLiked.slice(), updated:new Date().toISOString(), createdAt:"" });
    } else {
      muLiked = ownFav ? ownFav.songs.slice() : [];
    }
    muLibReady = true;
  }catch(e){ muLibBroken = true; }
  finally{ muLibLoading = false; }
}
async function muSyncFavNow(){
  if (!me) return;
  if (muFavSyncing){ muFavPending = true; return; }
  muFavSyncing = true;
  try{
    let own = muLib.filter(x => muIsMe(x.uid) && x.pid === "fav")[0];
    if (!own){
      own = { rowId:0, uid:me.id, pid:"fav", name:"我喜欢的音乐", source:"liked", desc:"", songs:[], updated:new Date().toISOString(), createdAt:"" };
      muLib.unshift(own);
    }
    own.songs = muLiked.slice();
    own.updated = new Date().toISOString();
    const body = JSON.stringify({ pid:"fav", name:"我喜欢的音乐", source:"liked", songs:own.songs, updated:own.updated });
    if (own.rowId){
      const r = await sb.from("requests").update({ body }).eq("id", own.rowId).eq("user_id", me.id);
      if (r.error) throw r.error;
    } else {
      const r = await sb.from("requests").insert({ user_id:me.id, kind:MU_PL_KIND, body, status:"open" }).select("id");
      if (r.error) throw r.error;
      if (r.data && r.data[0]) own.rowId = r.data[0].id;
    }
  }catch(e){ toast("喜欢同步失败：" + (e.message || e)); }
  finally{
    muFavSyncing = false;
    if (muFavPending){ muFavPending = false; muFavSchedule(); }
  }
}
function muFavSchedule(){
  clearTimeout(muFavSyncT);
  muFavSyncT = setTimeout(muSyncFavNow, 450);
}
function muIsLiked(s){
  const k = muSongKey(muSongNorm(s));
  return muLiked.some(x => muSongKey(x) === k);
}
function muLikeBtn(s){
  const n = muSongNorm(s);
  if (!n) return "";
  return `<button class="mu-heart ${muIsLiked(n) ? "on" : ""}" data-msong="${esc(encodeURIComponent(JSON.stringify(n)))}" title="喜欢 / 取消喜欢" aria-label="喜欢">${muIsLiked(n) ? "♥" : "♡"}</button>`;
}
function muBindLikes(host){
  if (!host) return;
  host.querySelectorAll("[data-msong]").forEach(b => {
    b.onclick = async (e) => {
      e.stopPropagation();
      let s = null;
      try{ s = muSongNorm(JSON.parse(decodeURIComponent(b.dataset.msong))); }catch(err){}
      if (!s) return;
      await muLibFetch();
      const k = muSongKey(s);
      const i = muLiked.findIndex(x => muSongKey(x) === k);
      if (i >= 0){ muLiked.splice(i, 1); toast("已取消喜欢"); }
      else { muLiked.unshift(s); toast("已加入我的喜欢"); }
      muFavSchedule();
      document.querySelectorAll("[data-msong]").forEach(x => {
        try{
          const ss = muSongNorm(JSON.parse(decodeURIComponent(x.dataset.msong)));
          const on = muLiked.some(y => muSongKey(y) === muSongKey(ss));
          x.classList.toggle("on", on); x.textContent = on ? "♥" : "♡";
        }catch(err){}
      });
      if (muView === "library") renderMusic();
    };
  });
}
async function muSavePlaylist(pl, existing){
  existing = existing || muLib.filter(x => muIsMe(x.uid) && x.pid === pl.pid)[0];
  const now = new Date().toISOString();
  pl.updated = now;
  const body = JSON.stringify({ pid:pl.pid, name:pl.name, source:pl.source, desc:pl.desc || "", songs:pl.songs, updated:now });
  if (existing){
    const r = await sb.from("requests").update({ body }).eq("id", existing.rowId).eq("user_id", me.id);
    if (r.error) throw r.error;
    Object.assign(existing, pl, { songs:pl.songs.slice(), updated:now });
    return existing;
  }
  const r = await sb.from("requests").insert({ user_id:me.id, kind:MU_PL_KIND, body, status:"open" }).select("id");
  if (r.error) throw r.error;
  const row = Object.assign({ rowId:(r.data && r.data[0] && r.data[0].id) || 0, uid:me.id, createdAt:now }, pl, { songs:pl.songs.slice(), updated:now });
  muLib.unshift(row);
  return row;
}
function muFavSongsOf(uid){
  if (muIsMe(uid)) return muLiked;
  const row = muLib.filter(x => String(x.uid) === String(uid) && x.pid === "fav")[0];
  return row ? row.songs : [];
}
function muFindPl(open){
  if (!open) return null;
  const uid = String(open.uid);
  if (open.pid === "fav"){
    let row = muLib.filter(x => String(x.uid) === uid && x.pid === "fav")[0];
    if (row) return row;
    if (muIsMe(uid)) return { rowId:0, uid:me.id, pid:"fav", name:"我喜欢的音乐", source:"liked", songs:muLiked, updated:"" };
    return { rowId:0, uid:uid, pid:"fav", name:userName(open.uid) + " 的喜欢", source:"liked", songs:[], updated:"" };
  }
  return muLib.filter(x => String(x.uid) === uid && x.pid === open.pid)[0] || null;
}
function muPlayList(pl, start){
  if (!pl || !pl.songs || !pl.songs.length) return toast("歌单里还没有歌");
  muPl = pl.songs.slice();
  muPlI = Math.max(0, Math.min(muPl.length - 1, start || 0));
  muFrom = "pl";
  muPlayItem(muPl[muPlI], -1, "pl");
  toast("正在播放：" + pl.name);
}
function muDetectPlaylist(raw, fallback){
  const str = String(raw || "").trim();
  if (!str) return null;
  const get = re => { const m = str.match(re); return m ? m[1] : ""; };
  let source = "", id = "";
  if (/music\.163\.com|163cn\.tv|163\.com|网易云/i.test(str)){
    source = "netease";
    id = get(/[?&#]id=(\d+)/i) || get(/playlist\/(\d+)/i) || get(/discover\/toplist\/(\d+)/i) || get(/toplist\/(\d+)/i);
  } else if (/y\.qq\.com|i\.y\.qq\.com|qq\.com|QQ音乐/i.test(str)){
    source = "tencent";
    id = get(/playlist\/(\d+)/i) || get(/[?&#](?:id|dissid)=(\d+)/i) || get(/taoge\.html\?id=(\d+)/i) || get(/[?&]id=(\d+)/i);
    if (!id && /(?:fcgi-bin\/u|__=)/i.test(str)) return { source, id:"", short:true };
  } else if (/kugou\.com|酷狗/i.test(str)){
    source = "kugou";
    id = get(/special\/single\/(\d+)/i) || get(/[?&#](?:specialid|listid|list_id|id)=(\d+)/i) || get(/playlist\/(\d+)/i) || get(/plist\/list\/(\d+)/i);
    if (!id && /(?:t\d?\.kugou\.com|m3ws\.kugou\.com|__=)/i.test(str)) return { source, id:"", short:true };
  } else if (/^\d{5,}$/.test(str)){
    source = fallback || muImportSrc || "netease";
    id = str;
  } else {
    if (/网易|netease|163/i.test(str)) source = "netease";
    else if (/QQ音乐|qq音乐|qq/i.test(str)) source = "tencent";
    else if (/酷狗|kugou/i.test(str)) source = "kugou";
    else source = fallback || muImportSrc || "netease";
    id = get(/(?:playlist|special\/single|specialid|listid|dissid)[=\/](\d{5,})/i);
    if (!id && /^\d{5,}$/.test(str)) id = str;
  }
  return { source, id };
}
function muNormMetingSong(x, source){
  const url = String(x.url || "");
  const sidm = url.match(/[?&]id=([^&]+)/);
  const sid = sidm ? decodeURIComponent(sidm[1]) : "";
  const isNc = source === "netease" && /^\d+$/.test(sid);
  let outUrl = url;
  if (source === "tencent" && sid) outUrl = "https://meting.noome.cn/api?server=tencent&type=url&id=" + encodeURIComponent(sid);
  return { kind:isNc ? "nc" : "url", id:sid, t:String(x.name || "").trim(), a:String(x.artist || "").trim(), art:x.pic || "", url:isNc ? "" : outUrl };
}
async function muFetchPlaylist(source, id){
  const bases = ["https://api.qijieya.cn/meting/", "https://api.injahow.cn/meting/"];
  const errs = [];
  for (let i = 0; i < bases.length; i++){
    if (i > 0 && source === "kugou") continue;
    try{
      const u = bases[i] + "?server=" + encodeURIComponent(source) + "&type=playlist&id=" + encodeURIComponent(id);
      const r = await fetch(u, { cache:"no-store" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      const arr = Array.isArray(d) ? d : [];
      const songs = arr.filter(x => x && x.name).slice(0, 150).map(x => muNormMetingSong(x, source)).filter(x => x.t && (x.kind === "nc" ? x.id : x.url));
      if (!songs.length) throw new Error("歌单是空的或平台限制了访问");
      return songs;
    }catch(e){ errs.push(e.message || "失败"); }
  }
  throw new Error(errs.join("；"));
}
async function muDoImport(btn){
  const inp = document.getElementById("muImportIn"), nm = document.getElementById("muImportName"), st = document.getElementById("muImportSt");
  const raw = inp ? inp.value.trim() : "";
  if (!raw){ toast("先粘贴歌单链接或 ID"); return; }
  const det = muDetectPlaylist(raw, muImportSrc);
  if (!det || !det.id){
    if (st){
      st.className = "mu-imp-st err";
      st.innerHTML = det && det.short
        ? "这是平台短链接，网页里读不到歌单 ID。请用浏览器打开分享链接，复制地址栏里带 <b>id=数字</b> 的完整链接；或直接填歌单 ID 并选平台。"
        : "没认出歌单 ID。可以粘贴带 playlist/数字 或 special/single/数字 的链接；或直接填数字 ID 并选上面的平台。";
    }
    return;
  }
  if (det.source) muImportSrc = det.source;
  if (btn){ btn.disabled = true; btn.textContent = "读取中…"; }
  if (st){ st.className = "mu-imp-st"; st.textContent = "正在读取 " + (MU_SRC[det.source] || "") + " 歌单 " + det.id + "…"; }
  try{
    const songs = await muFetchPlaylist(det.source, det.id);
    const pid = "pl_" + det.source + "_" + det.id;
    const existing = muLib.filter(x => muIsMe(x.uid) && x.pid === pid)[0];
    const name = (nm && nm.value.trim()) || (existing && existing.name) || ((MU_SRC[det.source] || "音乐") + "歌单 · " + det.id);
    await muSavePlaylist({ pid, name, source:det.source, desc:"", songs }, existing);
    muView = "library"; try{ localStorage.setItem("muView", "library"); }catch(e){}
    muOpen = { uid:String(me.id), pid };
    toast("已导入「" + name + "」" + songs.length + " 首");
    if (tab === "musiclib") renderMusic(); else goTab("musiclib");
  }catch(e){
    if (st){ st.className = "mu-imp-st err"; st.textContent = "导入失败：" + (e.message || "网络或平台接口暂时不可用") + "。可以稍后重试，或换一个歌单链接 / ID。"; }
    if (btn){ btn.disabled = false; btn.textContent = "导入"; }
  }
}
async function muRenameOpenPl(){
  if (!muOpen) return;
  const pl = muFindPl(muOpen);
  if (!pl || !muIsMe(pl.uid) || pl.pid === "fav") return;
  const v = prompt("歌单名称", pl.name);
  if (!v || !v.trim()) return;
  const name = v.trim().slice(0, 40);
  try{
    await muSavePlaylist(Object.assign({}, pl, { name }), pl);
    toast("已改名"); renderMusic();
  }catch(e){ toast("改名失败：" + (e.message || e)); }
}
async function muDeleteOpenPl(){
  if (!muOpen) return;
  const pl = muFindPl(muOpen);
  if (!pl || !muIsMe(pl.uid) || pl.pid === "fav") return;
  if (!confirm("删除歌单「" + pl.name + "」？")) return;
  try{
    if (pl.rowId){
      const r = await sb.from("requests").delete().eq("id", pl.rowId).eq("user_id", me.id);
      if (r.error) throw r.error;
    }
    muLib = muLib.filter(x => x !== pl);
    muOpen = null; toast("已删除"); renderMusic();
  }catch(e){ toast("删除失败：" + (e.message || e)); }
}
function muSourceTag(src){
  return `<span class="mu-src ${esc(src || "")}">${esc(MU_SRC[src] || src || "歌单")}</span>`;
}
function muViewFromTab(){
  if (tab === "musiclib") muView = "library";
  else if (tab === "musicrank") muView = "rank";
  else if (tab === "musicroom") muView = "room";
  else if (tab === "music") muView = "radio";
  return muView;
}
function muTabForView(v){ return v === "library" ? "musiclib" : (v === "rank" ? "musicrank" : (v === "room" ? "musicroom" : "music")); }
function muSetView(v){
  v = (v === "library" || v === "rank" || v === "room") ? v : "radio";
  muView = v;
  try{ localStorage.setItem("muView", v); }catch(e){}
  const t = muTabForView(v);
  if (tab === t) renderMusic(); else goTab(t);
}
function muSetVol(v){
  v = Math.min(1, Math.max(0, Math.round((Number(v) || 0) * 100) / 100));
  if (v > 0) muLastVol = v;
  muVol = v;
  if (muAudio){ try{ muAudio.volume = v; }catch(e){} }
  try{ localStorage.setItem("muVol", String(v)); }catch(e){}
  const ico = document.getElementById("muVolB"); if (ico){ ico.textContent = v > 0 ? "🔊" : "🔇"; ico.title = v > 0 ? "静音" : "取消静音"; }
  const rg = document.getElementById("muVolR"), pct = document.getElementById("muVolP");
  if (rg){ rg.value = Math.round(v * 100); rg.style.setProperty("--p", Math.round(v * 100) + "%"); }
  if (pct) pct.textContent = Math.round(v * 100) + "%";
  muPaintNowBar(true);
  const rr = document.getElementById("muRoomVol"); if (rr) rr.value = String(Math.round(v * 100));
}
function muNowModel(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  let song = live && live.song ? live.song : null;
  let kind = (song && song.kind === "bili") ? "bili" : "audio";
  const hasAudio = !!(muAudio && muAudio.src && !muAudio.ended);
  const biliOn = !!(typeof muBiliStageActive === "function" && muBiliStageActive() && muBiliState);
  if (!song && !hasAudio && !biliOn) return null;
  if (!song){
    if (biliOn) kind = "bili";
    let lastSong = null;
    try{ const L = JSON.parse(localStorage.getItem("muLast") || "null"); if (L && L.t) lastSong = L; }catch(e){}
    song = lastSong || { t: "正在播放", a: "", art: "", kind: kind };
  }
  let paused = true, pos = 0, dur = 0;
  if (kind === "bili" && biliOn){
    paused = !!muBiliState.paused || (live && live.state === "pause");
    pos = (typeof muBiliApproxPos === "function") ? muBiliApproxPos() : 0;
    dur = Math.max(0, Number(song.dur) || 0);
  } else if (hasAudio){
    paused = !!muAudio.paused;
    if (live && live.state === "pause" && muAudioRole === "follow") paused = true;
    pos = Math.max(0, Number(muAudio.currentTime) || 0);
    dur = (isFinite(muAudio.duration) && muAudio.duration > 0) ? Number(muAudio.duration) : Math.max(0, Number(song.dur) || 0);
  } else if (live){
    paused = live.state === "pause";
    pos = Math.max(0, Number(live.pos) || 0);
    dur = Math.max(0, Number(song.dur) || 0);
  } else return null;
  if (live && !muLiveFollow && muAudioRole !== "lead") paused = true;
  return { live: live, song: song, kind: kind, paused: paused, pos: pos, dur: dur,
    following: muLiveFollow, role: muAudioRole, muted: kind === "bili" ? !!muBiliMuted : muVol <= 0.001, vol: muVol };
}
function muNowStatus(md){
  if (!md || !md.live) return (md && md.kind === "bili") ? "B 站音源" : "自由听";
  if (md.role === "lead") return "你正在带大家一起听";
  if (!md.following) return "已退出跟随 · 仅自己静音";
  return md.paused ? "已暂停 · 全场同步" : (md.kind === "bili" ? "B 站音源 · 同步中" : "同步播放中");
}
function muPaintNowBar(updateOnly){
  const el = document.getElementById("muNowBar");
  if (!el) return;
  const md = muNowModel();
  if (!md){
    if (el.dataset.key !== "none"){ el.dataset.key = "none"; el.innerHTML = ""; el.classList.remove("on"); }
    return;
  }
  const song = md.song || {};
  const t = song.t || "正在播放";
  const a = song.a || (md.kind === "bili" ? "哔哩哔哩" : "");
  const art = song.art || song.cover || "";
  const liveKey = md.live ? (md.live.sid + "|" + md.live.state) : "";
  const key = [md.kind, t, a, art, liveKey, md.paused ? "1" : "0", md.following ? "1" : "0", md.role, md.muted ? "1" : "0"].join("|");
  if (!updateOnly || el.dataset.key !== key){
    el.classList.add("on");
    el.dataset.key = key;
    el.innerHTML = `<div class="mu-nowbar-in">
      <div class="mu-nowbar-art">${art ? `<img src="${esc(art)}" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : "♪"}</div>
      <div class="mu-nowbar-t"><b>${esc(t)}</b><span>${esc(a)}${a ? " · " : ""}<i id="muNowStatus">${esc(muNowStatus(md))}</i></span></div>
      <div class="mu-nowbar-prog" id="muNowProgWrap" title="点击跳转进度"><i id="muNowProg"></i></div>
      <span class="mu-nowbar-time" id="muNowTime"></span>
      <div class="mu-nowbar-acts">
        ${md.kind === "audio" ? `<input type="range" id="muNowVol" min="0" max="100" step="1" value="${Math.round(muVol * 100)}" aria-label="音量">` : ""}
        <button type="button" id="muNowMute" title="静音 / 取消静音">${md.muted ? "🔇" : "🔊"}</button>
        <button type="button" id="muNowTog" title="暂停 / 继续（全場同步）">${md.paused ? "▶" : "⏸"}</button>
        <button type="button" id="muNowNext" title="下一首">⏭</button>
        <button type="button" id="muNowRoom" data-mutab="musicroom" title="进入一起听">🎧 一起听</button>
      </div>
    </div>`;
    const tg = el.querySelector("#muNowTog"); if (tg) tg.onclick = (e) => { e.stopPropagation(); muNowToggle(); };
    const mt = el.querySelector("#muNowMute"); if (mt) mt.onclick = (e) => {
      e.stopPropagation();
      if (md.kind === "bili") muBiliToggleMute(); else muSetVol(muVol > 0 ? 0 : (muLastVol || 0.9));
      muPaintNowBar();
    };
    const nx = el.querySelector("#muNowNext"); if (nx) nx.onclick = (e) => { e.stopPropagation(); muNext(); };
    const rm = el.querySelector("#muNowRoom"); if (rm) rm.onclick = (e) => { e.stopPropagation(); goTab("musicroom"); };
    const vr = el.querySelector("#muNowVol"); if (vr){
      vr.oninput = () => muSetVol((Number(vr.value) || 0) / 100);
      vr.onchange = () => { try{ vr.blur(); }catch(e){} };
    }
    const pw = el.querySelector("#muNowProgWrap");
    if (pw) pw.onclick = (e) => {
      const mdNow = muNowModel();
      if (!mdNow || mdNow.kind !== "audio" || !(mdNow.dur > 0)) return;
      const r = pw.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width)));
      muSeekTo(ratio * mdNow.dur);
    };
  }
  const pEl = el.querySelector("#muNowProg"), tEl = el.querySelector("#muNowTime");
  const pct = md.dur > 0 ? Math.max(0, Math.min(100, md.pos / md.dur * 100)) : (md.kind === "bili" && !md.paused ? 100 : 0);
  if (pEl) pEl.style.width = pct.toFixed(2) + "%";
  if (tEl) tEl.textContent = md.dur > 0 ? (fmtT(md.pos) + " / " + fmtT(md.dur)) : (md.kind === "bili" ? ("B站 " + fmtT(md.pos)) : fmtT(md.pos));
  const stEl = el.querySelector("#muNowStatus"); if (stEl) stEl.textContent = muNowStatus(md);
}
function muSeekTo(pos){
  const md = muNowModel();
  if (!md) return;
  pos = Math.max(0, Number(pos) || 0);
  if (md.live){
    if (!muLiveFollow && md.role !== "lead") return toast("你已退出跟随，点「一起听」重新加入");
    muLiveSeekControl(pos);
  } else if (muAudio){
    try{ muAudio.currentTime = pos; }catch(e){}
  }
  muPaintNowBar(true);
  const box = document.getElementById("muRoomBox"); if (box) muRoomTick();
}
function muNowToggle(){
  const md = muNowModel();
  if (!md) return;
  if (md.live){
    if (!muLiveFollow && md.role !== "lead"){ toast("你已退出跟随，点「一起听」重新加入"); return; }
    if (md.live.state === "pause") muLiveResumeControl(); else muLivePauseControl();
  } else if (muAudio){
    if (muAudio.paused){ const p = muAudio.play(); if (p && p.catch) p.catch(() => {}); }
    else muAudio.pause();
  }
  muPaintNowBar();
}
function muStartNowTicker(){
  if (muNowT){ clearInterval(muNowT); muNowT = null; }
  if (muView === "room") return;
  muNowT = setInterval(() => {
    if (onMusicTab()) muPaintNowBar(true);
    else { clearInterval(muNowT); muNowT = null; }
  }, 450);
}
/* v55：一起听 · 切歌投票 / 同步歌词 / 后台播放 */
const MU_VOTE_KIND = "xz_music_vote";
let muLyricLoading = {};
let muLyricCache = {};
let muVoteRows = [], muVoteSid = "", muVoteAt = 0, muVoteBusy = false, muVoteDoneSid = {};
let muBgOff = false;
try{ muBgOff = localStorage.getItem("xzMuBgOff") === "1"; }catch(e){}
let muBgPausedByLeave = false;

function muLyricKey(song){
  if (!song) return "";
  let s = song;
  try{ if (typeof muSongNorm === "function") s = muSongNorm(song) || song; }catch(e){}
  const raw = song || {}, norm = s || {};
  if ((norm.kind === "nc" || raw.kind === "nc") && (norm.id || raw.id)) return "nc:" + String(norm.id || raw.id);
  return "";
}
function muLrcParse(raw){
  const lines = [];
  String(raw || "").split(/\r?\n/).forEach(line => {
    const re = /\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
    const times = [];
    let m;
    while ((m = re.exec(line))){
      const frac = m[3] ? Number(m[3]) / Math.pow(10, String(m[3]).length) : 0;
      times.push({ t: Number(m[1]) * 60 + Number(m[2]) + frac });
    }
    const text = line.replace(/\[[^\]]*\]/g, "").replace(/\r/g, "").trim();
    if (!text || !times.length) return;
    times.forEach(x => lines.push({ t: x.t, text }));
  });
  lines.sort((a, b) => a.t - b.t);
  return lines;
}
async function muLyricEnsure(song){
  const key = muLyricKey(song);
  if (!key || muLyricCache[key] || muLyricLoading[key]) return;
  const id = key.slice(3);
  muLyricLoading[key] = true;
  try{
    const r = await muTimeout(fetch("https://api.vkeys.cn/v2/music/netease/lyric?id=" + encodeURIComponent(id), { cache:"no-store" }), 8000);
    if (!r || !r.ok) throw new Error("HTTP " + (r ? r.status : "?"));
    const d = await r.json();
    const raw = (d && d.data && (d.data.lrc || d.data.lyric)) || "";
    muLyricCache[key] = { lines: muLrcParse(raw), raw: raw, err: false };
  }catch(e){
    muLyricCache[key] = { lines: [], raw: "", err: true };
  }finally{
    muLyricLoading[key] = false;
  }
  if (tab === "musicroom"){
    try{ muLyricPaint(song); }catch(e){}
  }
}
function muLyricPaint(song){
  const host = document.getElementById("muRoomLyric"); if (!host) return;
  const key = muLyricKey(song);
  if (!key){
    host.removeAttribute("data-key"); host.removeAttribute("data-idx");
    host.innerHTML = `<div class="mu-lrc-empty">🎵 这首歌没有匹配歌词 · 试试在点歌台搜同名歌曲点歌，会自动显示同步歌词</div>`;
    return;
  }
  const c = muLyricCache[key];
  if (!c){
    host.removeAttribute("data-key"); host.removeAttribute("data-idx");
    host.innerHTML = `<div class="mu-lrc-empty">歌词加载中…</div>`;
    try{ muLyricEnsure(song); }catch(e){}
    return;
  }
  if (!c.lines || !c.lines.length){
    host.removeAttribute("data-key"); host.removeAttribute("data-idx");
    host.innerHTML = `<div class="mu-lrc-empty">${c.err ? "歌词没加载出来，稍后再试一次" : "暂无歌词（可能是纯音乐或未收录）"}</div>`;
    return;
  }
  host.dataset.key = key; host.dataset.idx = "";
  host.innerHTML = c.lines.map(l => `<div class="mu-lrc-line" data-t="${l.t}">${esc(l.text)}</div>`).join("");
  const md = muNowModel();
  muLyricTick(md ? md.pos : 0, true);
}
function muLyricTick(pos, force){
  const host = document.getElementById("muRoomLyric");
  if (!host || !host.dataset.key) return;
  const c = muLyricCache[host.dataset.key];
  if (!c || !c.lines || !c.lines.length) return;
  const p = Number(pos) || 0;
  let idx = -1;
  for (let i = 0; i < c.lines.length; i++){ if (c.lines[i].t <= p + 0.18) idx = i; else break; }
  if (idx < 0) idx = 0;
  if (!force && host.dataset.idx === String(idx)) return;
  host.dataset.idx = String(idx);
  const rows = host.querySelectorAll(".mu-lrc-line");
  rows.forEach((el, i) => el.classList.toggle("on", i === idx));
  const on = rows[idx];
  if (on){ try{ host.scrollTop = Math.max(0, on.offsetTop - host.clientHeight / 2 + on.clientHeight / 2); }catch(e){} }
}

function muVoteThreshold(){
  let n = 1;
  try{ n = Math.max(1, Number(muLiveOnlineCompute().count) || 1); }catch(e){}
  return Math.max(1, Math.ceil(n / 2));
}
function muVoteSend(p){
  if (muLiveChannelReady && muLiveChannel && typeof muLiveChannel.send === "function"){
    try{ muLiveChannel.send({ type:"broadcast", event:"vote", payload:p }); return true; }catch(e){}
  }
  return false;
}
function muVoteAccept(p){
  if (!p || !p.sid || !p.uid) return;
  if (!muLive || muLive.state === "stop" || String(muLive.sid) !== String(p.sid)) return;
  const sid = String(p.sid);
  if (muVoteSid !== sid){ muVoteSid = sid; muVoteRows = []; }
  if (!muVoteRows.some(x => String(x.uid) === String(p.uid))){
    muVoteRows.push({ uid:String(p.uid), name:String(p.name || "某成员"), at:Number(p.at) || Date.now() });
  }
  muVotePaint();
  muVoteMaybeSkip();
}
function muVoteMergeDb(rows){
  if (!muLive || muLive.state === "stop") return;
  const sid = String(muLive.sid);
  if (muVoteSid !== sid){ muVoteSid = sid; muVoteRows = []; }
  (rows || []).forEach(p => {
    if (!p || String(p.sid) !== sid || !p.uid) return;
    if (!muVoteRows.some(x => String(x.uid) === String(p.uid))){
      muVoteRows.push({ uid:String(p.uid), name:String(p.name || "某成员"), at:Number(p.at) || 0 });
    }
  });
}
async function muVotePoll(force){
  if (!muLive || muLive.state === "stop"){ return; }
  if (!force && Date.now() - (muVoteAt || 0) < 1600) return;
  if (muVoteBusy) return;
  muVoteAt = Date.now(); muVoteBusy = true;
  try{
    const sid = String(muLive.sid);
    const r = await muTimeout(sb.from("requests").select("id,user_id,body").eq("kind", MU_VOTE_KIND).order("created_at", { ascending:false }).limit(40), 7000);
    if (r && !r.error && Array.isArray(r.data)){
      const rows = [];
      r.data.forEach(row => {
        let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
        if (o && String(o.sid) === sid) rows.push(o);
      });
      if (muLive && muLive.state !== "stop" && String(muLive.sid) === sid) muVoteMergeDb(rows);
    }
  }catch(e){}
  finally{ muVoteBusy = false; }
  muVotePaint();
  muVoteMaybeSkip();
}
function muVoteMaybeSkip(){
  if (!muLive || muLive.state === "stop" || muAudioRole !== "lead" || !muLiveFollow) return;
  const sid = String(muLive.sid);
  if (muVoteSid !== sid) return;
  const need = muVoteThreshold();
  if (muVoteRows.length < need || muVoteDoneSid[sid]) return;
  muVoteDoneSid[sid] = true;
  const names = muVoteRows.map(x => x.name).join("、");
  toast("🗳 " + muVoteRows.length + "/" + need + " 人投票切歌（" + names + "），自动跳到下一首");
  try{
    const ok = muNext();
    if (!ok) muVoteDoneSid[sid] = false;
  }catch(e){ muVoteDoneSid[sid] = false; }
}
function muVoteClick(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  if (!me || !live) return toast("现在没有正在进行的直播，先一起听一首吧");
  if (muAudioRole === "lead") return toast("你是当前发起人，直接点「⏭ 下一首」就行");
  if (!muLiveFollow) return toast("先点「重新一起听」跟上当前歌曲再投票");
  const sid = String(live.sid);
  if (muVoteSid === sid && muVoteRows.some(x => String(x.uid) === String(me.id))) return;
  const p = { sid, uid:String(me.id), name:me.username || "某成员", at:Date.now() };
  muVoteAccept(p);
  muVoteSend(p);
  (async () => { try{ await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:MU_VOTE_KIND, body:JSON.stringify(p), status:"open" }), 8000); }catch(e){} })();
  toast("🗳 已投票切歌，人数够了自动跳下一首");
}
function muVotePaint(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  const btn = document.getElementById("muRoomVote");
  const info = document.getElementById("muVoteInfo");
  if (!live || !muLiveFollow || !me){
    if (btn) btn.style.display = "none";
    if (info) info.textContent = "";
    return;
  }
  const sid = String(live.sid);
  if (muVoteSid !== sid){ muVoteSid = sid; muVoteRows = []; }
  const need = muVoteThreshold();
  const voted = muVoteRows.some(x => String(x.uid) === String(me.id));
  if (btn){
    btn.style.display = muAudioRole === "lead" ? "none" : "";
    btn.disabled = voted;
    const tx = voted ? ("已投票 ✓ " + muVoteRows.length + "/" + need) : ("🗳 投票切歌 " + muVoteRows.length + "/" + need);
    if (btn.textContent !== tx) btn.textContent = tx;
  }
  if (info){
    const tx = muVoteRows.length
      ? ("🗳 " + muVoteRows.length + "/" + need + " 人想切歌：" + muVoteRows.map(x => x.name).join("、"))
      : ("🗳 想切歌？集齐 " + need + " 票自动跳下一首");
    if (info.textContent !== tx) info.textContent = tx;
  }
}
let xzMediaBound = false;
function xzBindMediaSession(){
  if (xzMediaBound || !("mediaSession" in navigator)) return;
  xzMediaBound = true;
  try{
    navigator.mediaSession.setActionHandler("play", () => { try{ muNowToggle(); }catch(e){} });
    navigator.mediaSession.setActionHandler("pause", () => { try{ muNowToggle(); }catch(e){} });
    navigator.mediaSession.setActionHandler("nexttrack", () => { try{ muNext(); }catch(e){} });
  }catch(e){}
}
function xzUpdateMediaSession(a){
  if (!("mediaSession" in navigator)) return;
  xzBindMediaSession();
  try{
    const art = a.art || a.cover || "";
    navigator.mediaSession.metadata = new MediaMetadata({
      title:a.t || "soyorin 音乐",
      artist:a.a || "",
      album:a.alb || "",
      artwork:art ? [{ src:art, sizes:"512x512", type:"image/jpeg" }] : []
    });
    navigator.mediaSession.playbackState = a.paused ? "paused" : "playing";
  }catch(e){}
}
function muBgToggle(){
  muBgOff = !muBgOff;
  try{ localStorage.setItem("xzMuBgOff", muBgOff ? "1" : "0"); }catch(e){}
  if (!muBgOff) muBgPausedByLeave = false;
  muPaintRoom();
  toast(muBgOff ? "🎧 后台播放已关闭：切到别的页面时，跟随会自动暂停" : "🎧 后台播放已开启：切到别的页面也会继续一起听");
}
function muBgSyncTab(){
  if (!muBgOff){
    if (muBgPausedByLeave && onMusicTab() && muAudioRole === "follow" && muLiveFollow && muAudio && muAudio.paused && muLive && muLive.state !== "pause"){
      muBgPausedByLeave = false;
      try{
        const md = (typeof muNowModel === "function") ? muNowModel() : null;
        if (md && md.kind === "audio" && md.dur > 0 && md.pos < md.dur - 1 && Math.abs((muAudio.currentTime || 0) - md.pos) > 1.5) muAudio.currentTime = md.pos;
        const p = muAudio.play(); if (p && p.catch) p.catch(() => {});
      }catch(e){}
    }
    return;
  }
  if (!onMusicTab()){
    if (muAudioRole === "follow" && muAudio && !muAudio.paused){
      try{ muAudio.pause(); }catch(e){}
      muBgPausedByLeave = true;
    }
  } else if (muBgPausedByLeave && muLiveFollow && muAudio && muAudio.paused && muLive && muLive.state !== "pause"){
    muBgPausedByLeave = false;
    try{
      const md = (typeof muNowModel === "function") ? muNowModel() : null;
      if (md && md.kind === "audio" && md.dur > 0 && md.pos < md.dur - 1 && Math.abs((muAudio.currentTime || 0) - md.pos) > 1.5) muAudio.currentTime = md.pos;
      const p = muAudio.play(); if (p && p.catch) p.catch(() => {});
    }catch(e){}
  }
}
function muRoomKey(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  const md = muNowModel();
  const on = muLiveOnlineCompute();
  return [tab, live ? live.sid : "", live ? live.rev : "", live ? live.state : "", muLiveFollow ? "1" : "0", muAudioRole,
    md ? (md.kind + "|" + (md.song && md.song.t) + "|" + (md.song && md.song.a) + "|" + (md.paused ? "1" : "0")) : "",
    (muQ || []).length, on.count, (on.people || []).map(p => String(p.uid)).join(","), muBiliViewMode, muBgOff ? "1" : "0"].join("#");
}
function muPaintRoom(){
  const box = document.getElementById("muRoomBox");
  if (!box) return;
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  const md = muNowModel();
  const on = muLiveOnlineCompute();
  const song = md ? md.song : null;
  const art = song ? (song.art || song.cover || "") : "";
  const title = song ? esc(song.t || "未知歌曲") : "还没有正在播放的歌";
  const artist = song ? esc(song.a || (md.kind === "bili" ? "哔哩哔哩" : "未知歌手")) : "去点歌台搜一首，或点开下面的歌单";
  const by = live ? esc(live.by || userName(live.uid) || "某成员") : "";
  const paused = md ? md.paused : true;
  const status = !live ? (muLiveFollow ? "等待点歌 · 自动开启一起听" : "自由听歌") : (!muLiveFollow ? "已退出跟随" : (live.state === "pause" ? "已暂停" : "同步播放中"));
  const people = (on.people || []).slice(0, 16);
  const queue = (muQ || []).slice(0, 6);
  const mode = md ? md.kind : "audio";
  box.dataset.key = muRoomKey();
  box.innerHTML = `<div class="mu-room-box${live ? " on" : ""}">
    <section class="mu-room-stage">
      <div class="mu-room-cover">${art ? `<img src="${esc(art)}" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : `<span class="mu-room-note">♪</span>`}<span class="mu-room-eq${paused ? " paused" : ""}"><i></i><i></i><i></i><i></i></span></div>
      <div class="mu-room-info">
        <div class="mu-room-k"><i class="mu-room-dot${paused ? " paused" : ""}"></i>${live ? (live.state === "pause" ? "PAUSED · 一起听" : "LIVE · 一起听") : "NOW PLAYING"}<i class="mu-room-conn" id="muRoomConn">● 同步在线</i><span>${esc(status)}</span></div>
        <h2>${title}</h2>
        <p class="mu-room-artist">${artist}${by ? ` · ${by} 点歌` : ""}</p>
        <div class="mu-room-progress" id="muRoomProgWrap" title="${md && md.kind === "bili" ? "B站音源不可拖动" : "点击跳转进度，全场同步"}"><i id="muRoomProg"></i></div>
        <div class="mu-room-time"><span id="muRoomPos">${fmtT(md ? md.pos : 0)}</span><span id="muRoomDur">${md && md.dur > 0 ? fmtT(md.dur) : (md && md.kind === "bili" ? "B站音源" : "--:--")}</span></div>
        <div class="mu-room-ctl">
          <button type="button" id="muRoomTog" class="mu-room-big${paused ? "" : " on"}" title="暂停 / 继续（全场同步）">${paused ? "▶" : "⏸"}</button>
          <button type="button" id="muRoomNext" title="下一首">⏭</button>
          <button type="button" id="muRoomMute" title="静音 / 取消静音">${md && md.muted ? "🔇" : "🔊"}</button>
          ${md && md.kind === "audio" ? `<input type="range" id="muRoomVol" min="0" max="100" step="1" value="${Math.round(muVol * 100)}" aria-label="音量">` : ""}
          ${live ? (muAudioRole === "lead" ? `<button type="button" id="muRoomFollow" class="mu-room-follow on">⏹ 停止一起听</button>` : `<button type="button" id="muRoomFollow" class="mu-room-follow${muLiveFollow ? " on" : ""}">${muLiveFollow ? "退出跟随" : "▶ 重新一起听"}</button>`) : ""}
          ${live ? `<button type="button" id="muRoomShare" class="mu-room-share" title="复制房间链接，好友点开自动加入一起听">🔗 分享房间</button>` : ""}
          ${live && muAudioRole !== "lead" ? `<button type="button" id="muRoomVote" class="mu-room-vote" title="投一票切歌，人数够了自动下一首">🗳 投票切歌</button>` : ""}
          <button type="button" id="muRoomBg" class="mu-room-bg${muBgOff ? " off" : ""}" title="切到别的页面时是否继续一起听">${muBgOff ? "🎧 后台：关" : "🎧 后台：开"}</button>
        </div>
        <div class="mu-room-sync">${live ? (muLiveFollow ? (muAudioRole === "lead" ? "你是当前发起人，暂停 / 切歌全员同步；本地可静音调音量" : `已和 ${by} 同步，暂停 / 切歌所有人一起；想安静听可以退出跟随`) : "你已退出跟随，当前仅自己安静听；其他人不受影响") : "一个人点歌，全场自动进入并同步；也可以直接贴 B 站链接开播"}</div>
        <div class="mu-vote-info" id="muVoteInfo"></div>
        ${md && md.kind === "bili" ? `<div class="mu-room-modes"><span>B站视图</span><button type="button" data-room-mode="audio" class="${muBiliViewMode === "audio" ? "on" : ""}">仅音源</button><button type="button" data-room-mode="video" class="${muBiliViewMode === "video" ? "on" : ""}">视频</button><button type="button" data-room-mode="mini" class="${muBiliViewMode === "mini" ? "on" : ""}">小窗</button></div>` : ""}
      </div>
    </section>
    <div class="mu-room-grid">
      <section class="mu-room-card">
        <div class="mu-room-card-hd"><h3>🎧 在线听众</h3><b><span data-xz-online-n>${on.count}</span> 人</b></div>
        <div class="mu-room-people">${people.length ? people.map(p => `<button type="button" class="mu-room-person" data-mu-uid="${esc(p.uid || "")}" data-mu-name="${esc(p.name || "某成员")}" title="查看 ${esc(p.name || "某成员")} 的主页"><i style="background:${colorOf(p.name || "某")}">${esc(String(p.name || "某").slice(0, 1))}</i>${esc(p.name || "某成员")}${String(p.uid) === String(me && me.id) ? " · 我" : ""}</button>`).join("") : `<span class="mu-room-empty">只有你在线</span>`}</div>
        <p class="mu-room-tip">在线人数与听众实时更新；退出跟随不会影响其他人。</p>
      </section>
      <section class="mu-room-card">
        <div class="mu-room-card-hd"><h3>📜 接下来</h3><span>${(muQ || []).length} 首</span></div>
        <div class="mu-room-q">${queue.length ? queue.map((x, i) => `<button type="button" class="mu-room-qrow${i === muI ? " on" : ""}" data-mu-qi="${i}"><b>${esc(x.t || "未知歌曲")}</b><span>${esc(x.a || "")}${x.by ? ` · ${esc(x.by)}` : ""}</span></button>`).join("") : `<div class="mu-room-empty">点歌台还没有歌，去加一首吧</div>`}</div>
        <button type="button" class="mu-room-add" data-mutab="music">＋ 去点歌台加歌</button>
      </section>
      <section class="mu-room-card mu-room-lyrics">
        <div class="mu-room-card-hd"><h3>🎤 歌词</h3><span>随进度同步</span></div>
        <div class="mu-room-lyric" id="muRoomLyric"><div class="mu-lrc-empty">歌词加载中…</div></div>
      </section>
    </div>
  </div>`;
  const tg = box.querySelector("#muRoomTog"); if (tg) tg.onclick = () => muNowToggle();
  const nx = box.querySelector("#muRoomNext"); if (nx) nx.onclick = () => muNext();
  const mt = box.querySelector("#muRoomMute"); if (mt) mt.onclick = () => {
    if (md && md.kind === "bili") muBiliToggleMute(); else muSetVol(muVol > 0 ? 0 : (muLastVol || 0.9));
    muPaintRoom();
  };
  const vr = box.querySelector("#muRoomVol"); if (vr){
    vr.oninput = () => muSetVol((Number(vr.value) || 0) / 100);
    vr.onchange = () => { try{ vr.blur(); }catch(e){} };
  }
  const rpw = box.querySelector("#muRoomProgWrap");
  if (rpw) rpw.onclick = (e) => {
    const mdNow = muNowModel();
    if (!mdNow || mdNow.kind !== "audio" || !(mdNow.dur > 0)) return;
    const r = rpw.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width)));
    muSeekTo(ratio * mdNow.dur);
  };
  const fl = box.querySelector("#muRoomFollow"); if (fl) fl.onclick = () => {
    if (live && muAudioRole === "lead") muLiveStopSession();
    else if (muLiveFollow) muLiveLeave(); else muLiveJoin();
    muPaintRoom();
  };
  const mshr = box.querySelector("#muRoomShare"); if (mshr) mshr.onclick = () => xzShareRoom("music");
  box.querySelectorAll("[data-mu-uid]").forEach(b => b.onclick = () => {
    try{ openMember({ id:b.dataset.muUid, username:b.dataset.muName || "成员" }); }catch(err){ toast("成员主页暂时打不开"); }
  });
  const mvt = box.querySelector("#muRoomVote"); if (mvt) mvt.onclick = () => muVoteClick();
  const mbg = box.querySelector("#muRoomBg"); if (mbg) mbg.onclick = () => muBgToggle();
  box.querySelectorAll("[data-room-mode]").forEach(b => b.onclick = () => { muBiliSetMode(b.dataset.roomMode); muPaintRoom(); });
  box.querySelectorAll("[data-mu-qi]").forEach(b => b.onclick = () => {
    const i = Number(b.dataset.muQi) || 0;
    const it = (muQ || [])[i];
    if (it) muPlayItem(it, i);
  });
  box.querySelectorAll("[data-mutab]").forEach(b => b.onclick = () => goTab(b.dataset.mutab));
  try{ muLyricPaint(song); }catch(e){}
  try{ muVotePaint(); }catch(e){}
  muRoomTick();
}
function muRoomTick(){
  const box = document.getElementById("muRoomBox");
  if (!box || !box.dataset.key) return;
  if (box.dataset.key !== muRoomKey()){ muPaintRoom(); return; }
  const md = muNowModel();
  if (!md) return;
  const prog = box.querySelector("#muRoomProg");
  const posEl = box.querySelector("#muRoomPos"), durEl = box.querySelector("#muRoomDur");
  const pct = md.dur > 0 ? Math.max(0, Math.min(100, md.pos / md.dur * 100)) : (md.kind === "bili" && !md.paused ? 100 : 0);
  if (prog) prog.style.width = pct.toFixed(2) + "%";
  if (posEl) posEl.textContent = fmtT(md.pos);
  if (durEl) durEl.textContent = md.dur > 0 ? fmtT(md.dur) : (md.kind === "bili" ? "B站音源" : "--:--");
  try{ muLyricTick(md.pos); }catch(e){}
  const mc = box.querySelector("#muRoomConn");
  if (mc){
    const ok = !!(typeof muLiveChannelReady !== "undefined" && muLiveChannelReady && muLiveChannel && muLiveChannel.state === "joined");
    const tx = ok ? "● 同步在线" : "◌ 正在重连…";
    if (mc.textContent !== tx) mc.textContent = tx;
    mc.classList.toggle("off", !ok);
  }
  try{ muVotePaint(); if (Date.now() - (muVoteAt || 0) > 1800) muVotePoll(); }catch(e){}
}
function muRoomRefresh(){
  if (tab !== "musicroom") return;
  const box = document.getElementById("muRoomBox");
  if (!box || !box.dataset.key) return;
  if (box.dataset.key !== muRoomKey()) muPaintRoom();
}
function renderMusicRoom(){
  const m = $("#main");
  if (!m) return;
  if (muRoomT){ clearInterval(muRoomT); muRoomT = null; }
  if (muNowT){ clearInterval(muNowT); muNowT = null; }
  m.innerHTML = muTopHtml() + `<div id="muRoomBox" class="mu-room-wrap"><div class="mu-hint">正在进入一起听…</div></div>`;
  bindMuTabs(m);
  muPaintRoom();
  muRoomT = setInterval(() => {
    if (tab === "musicroom") muRoomTick();
    else { clearInterval(muRoomT); muRoomT = null; }
  }, 400);
  muLiveRefreshOnline();
}
function muTopHtml(){
  const metaMap = {
    radio: ["音乐厅", "搜歌名 / 歌手，或直接贴 B 站链接；点歌即刻开播"],
    library: ["歌单", "每个人的喜欢和歌单，都能互相查看"],
    rank: ["音乐榜单", "点歌最多的人气歌曲与每个人的听歌记录"],
    room: ["一起听", "同一个节拍 · 实时同步播放"]
  };
  const meta = metaMap[muView] || metaMap.radio;
  const onlineN = (muLiveOnline && muLiveOnline.count) || (me ? 1 : 0);
  return `<div class="topbar mu-topbar"><div><h2>${meta[0]}</h2><p class="cnt">${meta[1]} · <span class="mu-top-on"><i></i><b data-xz-online-n>${onlineN}</b> 人在线</span></p></div>
    <div class="mu-top-acts">${muView === "room" ? "" : `<button type="button" class="mu-top-join" data-mutab="musicroom">🎧 进一起听</button>`}<button type="button" class="mu-top-hd" id="muTopHd">B站高清</button></div></div>
    ${muView === "room" ? "" : `<div id="muNowBar" class="mu-nowbar"></div>`}
    <div id="muLiveBanner"></div>`;
}
function bindMuTabs(m){
  m.querySelectorAll("[data-mutab]").forEach(b => b.onclick = () => goTab(b.dataset.mutab));
  const hd = m.querySelector("#muTopHd");
  if (hd) hd.onclick = () => { if (typeof openBiliHdHelp === "function") openBiliHdHelp(); };
  muLiveRenderBanner();
  muPaintNowBar();
}

/* ---------- 点歌播完：移出点歌台 + 按歌曲计数 ---------- */
function muStatKey(s){
  const n = muSongNorm(s) || {};
  if (n.kind === "bili") return ["bili", (s && s.bv) || "", n.t || ""].join("|");
  return [n.kind || "", n.id || "", n.url || "", n.t || "", n.a || ""].join("|");
}
function muPlayCount(s){
  const k = muStatKey(s);
  const v = muSongPlays[k];
  const n = Number(v && (v.n != null ? v.n : v)) || 0;
  return n > 0 ? n : 0;
}
function muCountChip(s){
  let raw = "";
  try{ raw = encodeURIComponent(JSON.stringify({ kind: s && s.kind, id: s && s.id, url: s && s.url, t: s && s.t, a: s && s.a, bv: s && s.bv })); }catch(e){}
  return `<span class="mu-plays" data-mu-pcount="${raw}">已播 ${muPlayCount(s)} 次</span>`;
}
function muStatHistRender(){
  const host = document.getElementById("muStatHist");
  if (!host) return;
  const items = Object.keys(muSongPlays).map(k => Object.assign({ k }, muSongPlays[k])).filter(x => x && Number(x.n) > 0 && x.t);
  items.sort((a, b) => (Number(b.n) || 0) - (Number(a.n) || 0) || String(a.t).localeCompare(String(b.t), "zh"));
  if (!items.length){ host.innerHTML = ""; return; }
  host.innerHTML = `<div class="mu-stat-hist">
      <div class="mu-sh-hd"><b>已播计数 · 按歌曲</b><span>${items.length} 首</span></div>
      <div class="mu-sh-list">${items.map(x => `<div class="mu-sh-row"><span class="mu-sh-t">${esc(x.t)}${x.a ? ` <i>${esc(x.a)}</i>` : ""}</span><b>已播 ${Number(x.n) || 0} 次</b></div>`).join("")}</div>
    </div>`;
}
function muStatRender(){
  document.querySelectorAll("[data-mu-pcount]").forEach(el => {
    let s = null;
    try{ s = JSON.parse(decodeURIComponent(el.dataset.muPcount)); }catch(e){}
    if (s) el.textContent = "已播 " + muPlayCount(s) + " 次";
  });
  muStatHistRender();
}
function muStatAddPending(clean){
  const apply = (src) => {
    Object.keys(src).forEach(k => {
      const add = Number(src[k]) || 0; if (!add) return;
      const cur = clean[k] || { n:0, t:"", a:"" };
      cur.n = (Number(cur.n) || 0) + add;
      if (!cur.t && muSongPlays[k] && muSongPlays[k].t) cur.t = muSongPlays[k].t;
      if (!cur.a && muSongPlays[k] && muSongPlays[k].a) cur.a = muSongPlays[k].a;
      clean[k] = cur;
    });
  };
  apply(muStatDirty);
  apply(muStatInflight);
  return clean;
}
async function muStatFetch(force){
  if (!me) return;
  if (muStatLoaded && !force) return;
  try{
    const r = await muTimeout(sb.from("requests").select("id,body").eq("kind", MU_STAT_KIND).order("created_at", { ascending:false }).limit(1), 9000);
    if (r && !r.error){
      let clean = {};
      if (r.data && r.data[0]){
        muStatRowId = r.data[0].id;
        let songs = {};
        try{ const b = JSON.parse(r.data[0].body || "{}"); if (b && b.songs && typeof b.songs === "object") songs = b.songs; }catch(e){}
        Object.keys(songs).forEach(k => {
          const v = songs[k];
          const n = Number(v && (v.n != null ? v.n : v)) || 0;
          if (n > 0) clean[k] = { n, t: String((v && v.t) || ""), a: String((v && v.a) || "") };
        });
      } else { muStatRowId = 0; }
      muStatAddPending(clean);
      muSongPlays = clean;
      muStatLoaded = true;
    }
  }catch(e){}
  muStatRender();
}
function muStatScheduleFlush(delay){
  if (muStatFlushTimer) clearTimeout(muStatFlushTimer);
  muStatFlushTimer = setTimeout(() => { muStatFlushTimer = null; muStatFlush(); }, delay == null ? 120 : delay);
}
function muStatBump(song){
  if (!song) return;
  const k = muStatKey(song);
  const cur = Object.assign({ n:0, t:"", a:"" }, muSongPlays[k] || {});
  cur.n = Math.max(0, Number(cur.n) || 0) + 1;
  if (song.t) cur.t = String(song.t);
  if (song.a) cur.a = String(song.a);
  muSongPlays[k] = cur;
  muStatDirty[k] = (Number(muStatDirty[k]) || 0) + 1;
  muStatLoaded = true;
  muStatRender();
  muStatScheduleFlush(120);
}
async function muStatFlush(){
  if (muStatFlushRunning || !me) return;
  if (!Object.keys(muStatDirty).length) return;
  muStatFlushRunning = true;
  try{
    while (Object.keys(muStatDirty).length){
      const delta = muStatDirty; muStatDirty = {}; muStatInflight = delta;
      let baseSongs = {}, baseOk = false, rowId = 0;
      try{
        const r = await muTimeout(sb.from("requests").select("id,body").eq("kind", MU_STAT_KIND).order("created_at", { ascending:false }).limit(1), 9000);
        if (r && r.error) throw r.error;
        baseOk = true;
        if (r && r.data && r.data[0]){
          rowId = r.data[0].id;
          let b = {};
          try{ b = JSON.parse(r.data[0].body || "{}"); }catch(e){}
          if (b && b.songs && typeof b.songs === "object") baseSongs = b.songs;
        }
      }catch(e){ baseOk = false; }
      if (!baseOk){
        Object.keys(delta).forEach(k => { muStatDirty[k] = (Number(muStatDirty[k]) || 0) + (Number(delta[k]) || 0); });
        muStatInflight = {};
        muStatFlushRunning = false;
        muStatScheduleFlush(2200);
        return;
      }
      const merged = {};
      Object.keys(baseSongs).forEach(k => {
        const v = baseSongs[k];
        const n = Number(v && (v.n != null ? v.n : v)) || 0;
        if (n > 0) merged[k] = { n, t: String((v && v.t) || ""), a: String((v && v.a) || "") };
      });
      Object.keys(delta).forEach(k => {
        const add = Number(delta[k]) || 0; if (!add) return;
        const cur = merged[k] || { n:0, t:"", a:"" };
        cur.n += add;
        if (!cur.t && muSongPlays[k] && muSongPlays[k].t) cur.t = muSongPlays[k].t;
        if (!cur.a && muSongPlays[k] && muSongPlays[k].a) cur.a = muSongPlays[k].a;
        merged[k] = cur;
      });
      const body = JSON.stringify({ songs: merged });
      try{
        if (rowId){
          muStatRowId = rowId;
          const r = await muTimeout(sb.from("requests").update({ body }).eq("id", rowId), 9000);
          if (r && r.error) throw r.error;
        } else {
          const ir = await muTimeout(sb.from("requests").insert({ user_id: me.id, kind: MU_STAT_KIND, body, status:"open" }).select("id"), 9000);
          if (ir && ir.error) throw ir.error;
          if (ir && ir.data && ir.data[0]){ muStatRowId = ir.data[0].id; }
        }
      }catch(e){
        Object.keys(delta).forEach(k => { muStatDirty[k] = (Number(muStatDirty[k]) || 0) + (Number(delta[k]) || 0); });
        muStatInflight = {};
        muStatFlushRunning = false;
        muStatScheduleFlush(2000);
        return;
      }
      muStatInflight = {};
      const local = {};
      Object.keys(merged).forEach(k => { local[k] = { n: merged[k].n, t: merged[k].t, a: merged[k].a }; });
      Object.keys(muStatDirty).forEach(k => {
        const add = Number(muStatDirty[k]) || 0; if (!add) return;
        const cur = local[k] || { n:0, t:(muSongPlays[k] && muSongPlays[k].t) || "", a:(muSongPlays[k] && muSongPlays[k].a) || "" };
        cur.n += add;
        if (!cur.t && muSongPlays[k] && muSongPlays[k].t) cur.t = muSongPlays[k].t;
        if (!cur.a && muSongPlays[k] && muSongPlays[k].a) cur.a = muSongPlays[k].a;
        local[k] = cur;
      });
      muSongPlays = local;
      muStatLoaded = true;
      muStatRender();
    }
  } finally {
    muStatFlushRunning = false;
    if (Object.keys(muStatDirty).length && !muStatFlushTimer) muStatScheduleFlush(120);
  }
}

/* ---------- 听歌时间（每个设备一行，榜单按人汇总） ---------- */
function fmtListen(ms){
  ms = Math.max(0, Number(ms) || 0);
  const sec = Math.floor(ms / 1000);
  if (sec >= 3600) return Math.floor(sec / 3600) + " 小时 " + Math.floor((sec % 3600) / 60) + " 分";
  if (sec >= 60) return Math.floor(sec / 60) + " 分 " + (sec % 60) + " 秒";
  return sec + " 秒";
}
function muListenLocalMs(){ return Math.max(0, muListenTotalMs) + Math.max(0, muListenPendingMs); }
function muListenInit(){
  if (!me) return;
  if (!muListenDev){
    try{ muListenDev = localStorage.getItem("muListenDev") || ""; }catch(e){}
    if (!muListenDev){
      muListenDev = "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      try{ localStorage.setItem("muListenDev", muListenDev); }catch(e){}
    }
  }
  if (!muListenTimer){
    muListenLastTick = Date.now();
    muListenTimer = setInterval(muListenTick, 1000);
  }
  if (!muListenHooked){
    muListenHooked = true;
    document.addEventListener("visibilitychange", function(){ if (document.hidden) muListenFlush(true); });
    window.addEventListener("pagehide", function(){ muListenFlush(true); });
  }
  if (!muListenLoaded && !muListenLoading){
    muListenLoading = true;
    const myId = me.id, dev = muListenDev;
    (async () => {
      try{
        const r = await muTimeout(sb.from("requests").select("id,body").eq("kind", MU_LISTEN_KIND).eq("user_id", myId).limit(50), 9000);
        if (r && !r.error && r.data){
          let best = null, bestMs = -1;
          r.data.forEach(row => {
            let o = {}; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
            if (o.dev === dev){ const ms = Number(o.ms) || 0; if (ms > bestMs){ best = row; bestMs = ms; } }
          });
          if (best){ muListenRowId = best.id; muListenTotalMs = Math.max(muListenTotalMs, bestMs); }
        }
      }catch(e){}
      muListenLoading = false;
      muListenLoaded = true;
      if (onMusicTab() && muView === "rank") muRankRender();
    })();
  }
}
function muListenTick(){
  const now = Date.now();
  const dt = Math.min(5000, Math.max(0, now - (muListenLastTick || now)));
  muListenLastTick = now;
  if (!me || !muAudio || muAudio.paused || muAudio.ended) return;
  const played = (muAudio.currentTime || 0) > 0 || (typeof muAudio.readyState === "number" && muAudio.readyState >= 2);
  if (!played) return;
  muListenPendingMs += dt;
  if (muListenPendingMs >= 5000) muListenFlush(false);
  if (onMusicTab() && muView === "rank") muRankRender();
}
function muListenFlush(force){
  if (!me || !muListenDev || muListenSaving) return;
  const pending = muListenPendingMs;
  if (pending <= 0) return;
  if (!force && pending < 1000) return;
  muListenPendingMs = 0;
  muListenTotalMs += pending;
  muListenSaving = true;
  const dev = muListenDev, myId = me.id, myName = me.username || "";
  (async () => {
    let ok = false;
    try{
      const body = JSON.stringify({ ms: muListenTotalMs, dev, name: myName, updated: new Date().toISOString() });
      let rowId = muListenRowId;
      if (!rowId){
        const q = await muTimeout(sb.from("requests").select("id,body").eq("kind", MU_LISTEN_KIND).eq("user_id", myId).limit(50), 9000);
        if (q && q.error) throw q.error;
        (q && q.data || []).forEach(rr => {
          let o = {}; try{ o = JSON.parse(rr.body || "{}"); }catch(e){}
          if (o.dev === dev) rowId = rr.id;
        });
      }
      if (rowId){
        const r = await muTimeout(sb.from("requests").update({ body }).eq("id", rowId), 9000);
        if (r && r.error) throw r.error;
        muListenRowId = rowId;
      } else {
        const ir = await muTimeout(sb.from("requests").insert({ user_id: myId, kind: MU_LISTEN_KIND, body, status:"open" }).select("id"), 9000);
        if (ir && ir.error) throw ir.error;
        if (ir && ir.data && ir.data[0]) muListenRowId = ir.data[0].id;
      }
      ok = true;
    }catch(e){ ok = false; }
    if (!me || !muListenTimer || muListenDev !== dev){
      muListenSaving = false;
      return;
    }
    if (ok){
      muListenSaving = false;
      muListenLoaded = true;
      if (muListenPendingMs >= 1000) muListenFlush(false);
    } else {
      muListenTotalMs = Math.max(0, muListenTotalMs - pending);
      muListenPendingMs += pending;
      muListenSaving = false;
    }
  })();
}
function muListenStop(){
  try{ muListenFlush(true); }catch(e){}
  if (muListenTimer){ clearInterval(muListenTimer); muListenTimer = null; }
  muListenTotalMs = 0; muListenPendingMs = 0; muListenRowId = 0;
  muListenSaving = false; muListenLoading = false; muListenLoaded = false;
}

/* ---------- 音乐榜单：点歌 Top 10 + 每个人的点歌次数与听歌时间 ---------- */
function muRankRender(){
  const host = document.getElementById("muRankBox");
  if (!host) return;
  const d = muRankData;
  if (!d.loaded && d.loading){ host.innerHTML = `<div class="mu-hint">正在读取音乐榜单…</div>`; return; }
  if (!d.loaded && d.error){ host.innerHTML = `<div class="mu-hint">榜单读取失败：${esc(d.error)}，稍后再试。</div>`; return; }
  const songs = (d.songs || []).slice();
  const users = (d.users || []).map(u => Object.assign({}, u, { listenMs: muIsMe(u.uid) ? Math.max(Number(u.listenMs) || 0, muListenLocalMs()) : (Number(u.listenMs) || 0) }));
  users.sort((a, b) => (b.listenMs || 0) - (a.listenMs || 0) || (b.reqs || 0) - (a.reqs || 0) || String(a.name).localeCompare(String(b.name), "zh"));
  host.innerHTML = `<div class="mu-rk">
    <div class="mu-box mu-rk-sec">
      <div class="mu-lib-hd"><b>🏆 点歌最多的 10 首</b><span>按被点次数排行</span></div>
      ${songs.length ? `<div class="mu-rk-list">${songs.map((x, i) => `<div class="mu-rk-row">
        <span class="mu-rk-no${i < 3 ? " top" : ""}">${i + 1}</span>
        <div class="mu-rk-t"><b>${esc(x.t || "未知歌曲")}</b><span>${esc(x.a || "")}</span></div>
        <div class="mu-rk-b"><b>点歌 ${Number(x.req) || 0} 次</b><span>已播 ${Number(x.play) || 0} 次</span></div>
      </div>`).join("")}</div>` : `<div class="mu-imp-st">还没有人点歌，去点歌台点一首就能上榜。</div>`}
    </div>
    <div class="mu-box mu-rk-sec">
      <div class="mu-lib-hd"><b>🎤 每个人的点歌与听歌</b><span>${users.length} 位成员</span></div>
      ${users.length ? `<div class="mu-rk-users">${users.map(u => `<div class="mu-rk-u">
        <span class="mu-ava" style="background:${colorOf(u.name)}">${esc((u.name || "某").slice(0, 1))}</span>
        <div class="mu-rk-t"><b>${esc(u.name || "某成员")}${muIsMe(u.uid) ? "（我）" : ""}</b><span>点歌 ${Number(u.reqs) || 0} 次</span></div>
        <div class="mu-rk-b"><b>${esc(fmtListen(u.listenMs))}</b><span>听歌时间</span></div>
      </div>`).join("")}</div>` : `<div class="mu-imp-st">还没有成员记录，播放音乐后会自动累计听歌时间。</div>`}
    </div>
    <div class="mu-rk-note">听歌时间按实际播放的音乐自动累计；点歌次数按点歌台里的每一次点歌统计（含已播完的歌）。</div>
  </div>`;
}
async function muRankFetch(force){
  if (!me) return;
  if (muRankData.loading && Date.now() - (muRankData.loadingAt || 0) < 15000) return;
  if (!force && muRankData.loaded && Date.now() - (muRankData.at || 0) < 1500) return;
  muRankData.loading = true; muRankData.loadingAt = Date.now();
  if (onMusicTab() && muView === "rank") muRankRender();
  let errMsg = "";
  try{
    await Promise.race([ensurePeople().catch(() => {}), new Promise(res => setTimeout(res, 5000))]);
    await muTimeout(muStatFetch(true), 9000).catch(() => {});
    const [songRes, listenRes] = await muTimeout(Promise.all([
      sb.from("requests").select("id,user_id,kind,status,body,created_at").eq("kind", "song").order("created_at", { ascending: true }).limit(1000),
      sb.from("requests").select("id,user_id,kind,body,created_at").eq("kind", MU_LISTEN_KIND).limit(1000)
    ]), 12000);
    if (songRes && songRes.error) throw songRes.error;
    if (listenRes && listenRes.error) throw listenRes.error;
    const songRows = (songRes && songRes.data) || [];
    const listenRows = (listenRes && listenRes.data) || [];
    const songMap = {}, userMap = {};
    const touchUser = (uid, name) => {
      const k = String(uid || "");
      if (!k) return null;
      let u = userMap[k];
      if (!u) u = userMap[k] = { uid:k, name:"", reqs:0, listenMs:0 };
      const real = (people || []).find(x => String(x.id) === k);
      const rn = real && real.username ? real.username : "";
      const given = String(name || "");
      if (!u.name || u.name === "某成员") u.name = rn || given || (me && k === String(me.id) ? me.username : "某成员");
      if (rn) u.name = rn;
      return u;
    };
    songRows.forEach(r => {
      let o = {}; try{ o = JSON.parse(r.body || "{}"); }catch(e){}
      if (!o || !o.t) return;
      const key = muStatKey(o);
      let cur = songMap[key];
      if (!cur) cur = songMap[key] = { key, t:String(o.t), a:String(o.a || ""), req:0, play:0 };
      cur.req++;
      if (!cur.a && o.a) cur.a = String(o.a);
      const u = touchUser(r.user_id, o.by || "");
      if (u) u.reqs++;
    });
    Object.keys(muSongPlays).forEach(k => {
      const v = muSongPlays[k] || {};
      const n = Number(v.n) || 0;
      if (n <= 0) return;
      let cur = songMap[k];
      if (!cur) cur = songMap[k] = { key:k, t:String(v.t || ""), a:String(v.a || ""), req:0, play:0 };
      if (n > cur.play) cur.play = n;
      if (!cur.t && v.t) cur.t = String(v.t);
      if (!cur.a && v.a) cur.a = String(v.a);
    });
    (people || []).forEach(p => { if (p && p.id && p.status !== "banned") touchUser(p.id, p.username || ""); });
    listenRows.forEach(r => {
      let o = {}; try{ o = JSON.parse(r.body || "{}"); }catch(e){}
      const ms = Math.max(0, Number(o.ms) || 0);
      const u = touchUser(r.user_id, o.name || "");
      if (u) u.listenMs += ms;
    });
    if (me) touchUser(me.id, me.username);
    const own = userMap[String(me.id)];
    if (own) own.listenMs = Math.max(own.listenMs, muListenLocalMs());
    const songs = Object.keys(songMap).map(k => songMap[k]).filter(x => x.t && (x.req > 0 || x.play > 0))
      .sort((a, b) => (b.req - a.req) || (b.play - a.play) || String(a.t).localeCompare(String(b.t), "zh")).slice(0, 10);
    const users = Object.keys(userMap).map(k => userMap[k]);
    users.sort((a, b) => (b.listenMs || 0) - (a.listenMs || 0) || (b.reqs || 0) - (a.reqs || 0) || String(a.name).localeCompare(String(b.name), "zh"));
    muRankData = { songs, users, loaded:true, loading:false, at:Date.now(), error:"" };
  }catch(e){
    errMsg = (e && e.message) || "网络错误";
    muRankData.loading = false;
    muRankData.error = errMsg;
  }
  if (onMusicTab() && muView === "rank") muRankRender();
}
function muRefreshRadioSoon(){
  if (onMusicTab() && muView === "radio" && document.getElementById("muQ2")){
    muQueue();
    muStatFetch(true);
  } else if (onMusicTab() && muView === "rank" && document.getElementById("muRankBox")){
    muStatFetch(true).then(() => { if (onMusicTab() && muView === "rank") muRankFetch(true); });
  }
}

/* ===================== v43 · 多人同步听歌房：自动跟随 / Realtime Presence + 心跳在线人数 / 全局浮条 ===================== */
/* ---------- 一起听：多人同步听歌房 v43（自动跟随 / 在线人数 / Realtime Presence + 心跳兜底 / 全局浮条） ---------- */
function muLiveEnsureDev(){
  if (muLiveDev) return muLiveDev;
  try{ muLiveDev = sessionStorage.getItem("muLiveDev") || ""; }catch(e){}
  if (!muLiveDev){
    muLiveDev = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    try{ sessionStorage.setItem("muLiveDev", muLiveDev); }catch(e){}
  }
  return muLiveDev;
}
function muLiveNowListening(){
  if (!me || muAudioRole === "idle") return false;
  if (muAudio && !muAudio.paused && !muAudio.ended) return true;
  return !!(typeof muBiliStageActive === "function" && muBiliStageActive());
}
function muLivePresenceMeta(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  return {
    uid: String(me.id), name: me.username || "某成员", dev: muLiveEnsureDev(),
    listening: muLiveNowListening(),
    song: (live && live.song && live.song.t) || "",
    state: live ? live.state : "idle",
    online_at: new Date().toISOString()
  };
}
function muLiveOnlineCompute(){
  const map = {};
  const now = Date.now();
  const rtOk = !!(muLiveChannelReady && muLiveChannel && typeof muLiveChannel.presenceState === "function");
  if (rtOk){
    let ps = {};
    try{ ps = muLiveChannel.presenceState() || {}; }catch(e){}
    Object.keys(ps || {}).forEach(k => {
      const list = Array.isArray(ps[k]) ? ps[k] : [ps[k]];
      list.forEach(p => {
        if (!p) return;
        const m = p.meta || p;
        const uid = String(m.uid || k || "").trim();
        if (!uid) return;
        map[uid] = { uid, name: m.name || userName(uid) || "某成员", listening: !!m.listening, song: m.song || "", via: "rt" };
      });
    });
  } else {
    (muLivePresenceRows || []).forEach(r => {
      if (!r || !r.uid) return;
      if (now - (Number(r.ts) || 0) > 32000) return;
      const uid = String(r.uid);
      if (!map[uid]) map[uid] = { uid, name: r.name || userName(uid) || "某成员", listening: !!r.listening, song: r.song || "", via: "db" };
    });
  }
  if (me){
    const uid = String(me.id);
    if (!map[uid]) map[uid] = { uid, name: me.username || "我", listening: muLiveNowListening(), song: (muLive && muLive.song && muLive.song.t) || "", self: true, via: "self" };
    else { map[uid].name = me.username || map[uid].name; map[uid].self = true; }
  }
  const people = Object.keys(map).map(k => map[k]).sort((a, b) => (!!b.self - !!a.self) || String(a.name).localeCompare(String(b.name), "zh"));
  return { count: people.length, people };
}
function muLiveOnlineHtml(){
  const c = muLiveOnlineCompute();
  muLiveOnline = c;
  const names = c.people.map(p => (p.name || "某成员") + (String(p.uid) === String(me && me.id) ? "（我）" : "")).join("、");
  return { n: c.count, names: names, people: c.people };
}
function muLiveRenderOnline(){
  if (!me) return;
  const on = muLiveOnlineHtml();
  document.querySelectorAll("[data-xz-online-n]").forEach(el => { el.textContent = String(on.n); });
  document.querySelectorAll("[data-xz-online-names]").forEach(el => { el.textContent = on.names || "只有你在线"; el.title = on.names || ""; });
  const strip = document.getElementById("muOnlineStrip");
  if (strip && !strip.querySelector("[data-xz-online-n]")){
    strip.innerHTML = `<i class="mu-on-dot"></i><b><span data-xz-online-n>${on.n}</span> 人在线</b><span data-xz-online-names>${esc(on.names || "只有你在线")}</span>`;
  }
  muLiveDockPaint();
}
function muLiveRefreshOnline(){
  if (!me) return;
  muLiveOnline = muLiveOnlineCompute();
  muLiveRenderOnline();
}
function muLiveDockEnsure(){
  let d = document.getElementById("muLiveDock");
  if (!d){
    d = document.createElement("div");
    d.id = "muLiveDock"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "同步听歌房");
    document.body.appendChild(d);
  }
  return d;
}
function muLiveDockPaint(){
  const host = muLiveDockEnsure();
  if (!host) return;
  const live = (me && muLive && muLive.state !== "stop") ? muLive : null;
  // v48：音乐板块自带直播条/播放器，其它页面才显示同步浮条
  const show = !!(me && live && !onMusicTab());
  host.classList.toggle("on", show);
  // 内容未变时不重建 DOM，避免 Presence 心跳反复替换按钮导致点击抖动
  if (!show){ if (host.innerHTML){ host.innerHTML = ""; host._xzHtml = ""; } return; }
  const on = muLiveOnlineHtml();
  const by = live.by || userName(live.uid) || "有人";
  const t = (live.song && live.song.t) || "播放中";
  const mine = (muAudioRole === "lead" && live.sid === muLiveSid);
  const isBili = !!(live.song && live.song.kind === "bili");
  const status = !muLiveFollow ? "已退出跟随" : (muLivePlayBlocked ? "点任意处播放" : (live.state === "pause" ? "已暂停 · 点击进入" : (isBili ? (mine ? "你正在带大家一起看 B 站" : "正在同步看 B 站") : (mine ? "你正在带大家一起听" : "正在同步播放"))));
  const btnTx = (!muLiveFollow || muLivePlayBlocked) ? "🎧 重新一起听" : "进音乐厅";
  const html = `<div class="mu-dock-live">
      <span class="mu-dock-eq"><i></i><i></i><i></i></span>
      <div class="mu-dock-t"><b>🎧 ${esc(t)}</b><span>${esc(by)} 发起 · ${esc(status)}</span></div>
      <span class="mu-dock-online"><i></i><b>${on.n}</b> 人在线</span>
      <button type="button" class="mu-dock-go" id="muDockGo">${btnTx}</button>
    </div>`;
  if (host._xzHtml === html && host.firstChild) return;
  host._xzHtml = html;
  host.innerHTML = html;
  const go = document.getElementById("muDockGo");
  if (go) go.onclick = (e) => {
    e.stopPropagation();
    if (muLivePlayBlocked || !muLiveFollow){ muLiveJoin(); goTab("musicroom"); return; }
    goTab("musicroom");
  };
  host.onclick = (e) => {
    if (e.target && e.target.closest && e.target.closest("#muDockGo")) return;
    if (muLivePlayBlocked || !muLiveFollow){ muLiveJoin(); goTab("musicroom"); return; }
    goTab("musicroom");
  };
}
function muLiveTrack(force){
  if (!me) return;
  if (!force && Date.now() - (muLiveTrackLast || 0) < 900){ muLiveDockPaint(); return; }
  muLiveTrackLast = Date.now();
  const meta = muLivePresenceMeta();
  if (muLiveChannelReady && muLiveChannel && typeof muLiveChannel.track === "function"){
    try{ muLiveChannel.track(meta); }catch(e){}
  }
  muLiveDockPaint();
}
function muLiveBroadcast(st){
  if (!st) return;
  if (muLiveChannelReady && muLiveChannel && typeof muLiveChannel.send === "function"){
    try{ muLiveChannel.send({ type: "broadcast", event: "live", payload: st }); }catch(e){}
  }
}
function muLiveSendHello(){
  if (muLiveChannelReady && muLiveChannel && typeof muLiveChannel.send === "function"){
    try{ muLiveChannel.send({ type: "broadcast", event: "hello", payload: { uid: me && me.id } }); }catch(e){}
  }
}
function muLiveChannelStart(){
  if (!me || muLiveChannel || !muLiveChannelHasCh || typeof sb.channel !== "function") return;
  try{
    const ch = sb.channel(MU_LIVE_CHANNEL, { config: { presence: { key: String(me.id) } } });
    muLiveChannel = ch;
    if (ch.on){
      ch.on("broadcast", { event: "live" }, e => {
        const p = e && (e.payload || e);
        if (p && p.sid && p.song) muLiveHandleIncoming(p, "rt");
      });
      ch.on("broadcast", { event: "vote" }, e => {
        const p = e && (e.payload || e);
        if (p) muVoteAccept(p);
      });
      ch.on("broadcast", { event: "hello" }, e => {
        const p = e && (e.payload || e);
        if (p && String(p.uid) === String(me.id)) return;
        if (muAudioRole === "lead" && muLive && muLive.state !== "stop") muLiveBroadcast(muLive);
        muLiveTrack(true);
      });
      const onPresence = () => { muLiveRefreshOnline(); };
      ch.on("presence", { event: "sync" }, onPresence);
      ch.on("presence", { event: "join" }, onPresence);
      ch.on("presence", { event: "leave" }, onPresence);
    }
    ch.subscribe(status => {
      if (muLiveChannel !== ch) return;
      muLiveChannelStatus = String(status || "");
      if (status === "SUBSCRIBED"){
        muLiveChannelReady = true;
        muLiveChannelRetryAt = 0;
        muLiveTrack(true);
        muLiveSendHello();
        muLivePresenceFetch();
        muLiveRefreshOnline();
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED"){
        muLiveChannelReady = false;
        muLiveRefreshOnline();
      }
    });
  }catch(e){ muLiveChannel = null; muLiveChannelReady = false; muLiveChannelStatus = "ERROR"; }
}
function muLiveChannelStop(){
  if (muLiveChannel){
    try{ if (typeof muLiveChannel.untrack === "function") muLiveChannel.untrack(); }catch(e){}
    try{
      if (sb && typeof sb.removeChannel === "function") sb.removeChannel(muLiveChannel);
      else if (typeof muLiveChannel.unsubscribe === "function") muLiveChannel.unsubscribe();
    }catch(e){}
  }
  muLiveChannel = null; muLiveChannelReady = false; muLiveChannelStatus = "";
}
function muLiveEnsureChannel(){
  // Realtime 频道偶发 CLOSED（休眠/切换网络/后台节流）时自动重建；失败期间有 1.5s 轮询与 DB 在线兜底
  if (!me || !muLiveChannelHasCh || muLiveChannelReady) return;
  const st = muLiveChannel && muLiveChannel.state;
  if (muLiveChannel && st && st !== "closed" && st !== "errored") return;
  if (Date.now() < (muLiveChannelRetryAt || 0)) return;
  muLiveChannelRetryAt = Date.now() + 6000;
  try{ muLiveChannelStop(); }catch(e){}
  try{ muLiveChannelStart(); }catch(e){}
}
function muLivePresenceBody(leave){
  const m = muLivePresenceMeta();
  m.seen = leave ? 0 : Date.now();
  return m;
}
async function muLivePresenceWrite(leave){
  if (!me) return;
  const body = JSON.stringify(muLivePresenceBody(leave));
  let rowId = muLivePresenceRowId;
  if (!rowId){
    const rr = await muTimeout(sb.from("requests").select("id").eq("kind", MU_PRESENCE_KIND).eq("user_id", me.id).order("created_at", { ascending: false }).limit(1), 8000);
    if (rr && rr.error) throw rr.error;
    rowId = (rr && rr.data && rr.data[0] && rr.data[0].id) || 0;
    muLivePresenceRowId = rowId || 0;
  }
  if (rowId){
    const ur = await muTimeout(sb.from("requests").update({ body }).eq("id", rowId), 8000);
    if (ur && ur.error) throw ur.error;
    return;
  }
  if (leave) return;
  const ir = await muTimeout(sb.from("requests").insert({ user_id: me.id, kind: MU_PRESENCE_KIND, body, status: "open" }).select("id"), 8000);
  if (ir && ir.error) throw ir.error;
  if (ir && ir.data && ir.data[0]) muLivePresenceRowId = ir.data[0].id;
}
async function muLivePresenceFlush(leave){
  if (!me || muLivePresenceBusy) return;
  muLivePresenceBusy = true;
  muLivePresenceLast = Date.now();
  try{ await muLivePresenceWrite(leave); }
  catch(e){ muLivePresenceRowId = 0; }
  finally{ muLivePresenceBusy = false; }
}
async function muLivePresenceFetch(){
  if (!me || muLivePresenceFetchBusy) return;
  muLivePresenceFetchBusy = true;
  let tm = null;
  try{
    const r = await Promise.race([
      sb.from("requests").select("id,user_id,body").eq("kind", MU_PRESENCE_KIND).order("created_at", { ascending: false }).limit(200).then(x => x, e => ({ error: true })),
      new Promise(res => { tm = setTimeout(() => res({ timeout: true }), 5000); })
    ]);
    if (tm){ clearTimeout(tm); tm = null; }
    if (r && !r.error && !r.timeout && r.data){
      const now = Date.now(), rows = [];
      r.data.forEach(row => {
        let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
        if (!o || !o.uid) return;
        const seen = Number(o.seen) || 0;
        if (!seen || now - seen > 30000 || seen > now + 60000) return;
        rows.push({ uid: String(o.uid), name: o.name || "", dev: o.dev || "", listening: !!o.listening, song: o.song || "", ts: seen });
      });
      muLivePresenceRows = rows;
    }
  }catch(e){}
  finally{
    if (tm) clearTimeout(tm);
    muLivePresenceFetchBusy = false;
    muLiveRefreshOnline();
  }
}
function muLiveHookUnlock(){
  if (muLiveUnlockHooked) return;
  muLiveUnlockHooked = true;
  const retry = () => {
    if (!me || !muLivePlayBlocked || !muLive || muLive.state === "stop") return;
    muLivePlayBlocked = false;
    muLiveApply(muLive, true);
    muLiveTrack(true);
  };
  ["pointerdown", "keydown", "touchstart"].forEach(ev => {
    try{ document.addEventListener(ev, retry, ev === "touchstart" ? { capture: true, passive: true } : true); }catch(e){}
  });
}
function muLiveNewSession(it){
  muAudioRole = "lead";
  muLiveSid = String(me ? me.id : "u") + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
  muLiveSong = muSongNorm(it);
  muLiveAppliedSid = "";
  muLiveAppliedKey = "";
  muLivePlayBlocked = false;
}
function muLiveMakeItem(s){
  const n = muSongNorm(s);
  if (!n || !n.t) return null;
  if (n.kind === "bili"){
    if (!n.bv) return null;
    return { kind:"bili", bv:n.bv, page:n.page || 1, t:n.t, a:n.a || "哔哩哔哩", art:n.art || "", url:"" };
  }
  if (n.kind === "nc"){
    if (!n.id) return null;
    return { kind:"nc", id:n.id, pi:0, t:n.t, a:n.a || "网易云", art:n.art || "", url:ncUrl(n.id, 0) };
  }
  if (!n.url) return null;
  return n;
}
function muLiveTargetPos(st){
  if (!st) return 0;
  const base = Math.max(0, Number(st.pos) || 0);
  if (st.state === "pause") return base;
  if (muLiveAnchor && muLiveAnchor.sid === st.sid && Number(muLiveAnchor.rev) === Number(st.rev)){
    return Math.max(0, muLiveAnchor.pos + (Date.now() - muLiveAnchor.t) / 1000);
  }
  return Math.max(0, base + (Date.now() - (Number(st.at) || Date.now())) / 1000);
}
function muSyncQFromLive(st){
  if (!st || !Array.isArray(st.qids)) return;
  const set = new Set(st.qids.map(String));
  const keep = [];
  let removed = false;
  (muQ || []).forEach(x => {
    const id = String(x._reqId || "");
    // v43 fix：接手的会话可能来自本地队列尚未加载的成员，qids 只是提示；只做本地视图裁剪，绝不据此把歌永久标记为 done
    if (id && !set.has(id)) removed = true;
    else keep.push(x);
  });
  if (!removed) return;
  muQ = keep;
  if (muCurReqId && !set.has(String(muCurReqId))) muCurReqId = 0;
  if (muI >= muQ.length) muI = -1;
  muQueuePaint();
}
function muLiveSubText(st){
  if (!st || !st.song) return "";
  const a = st.song.a ? st.song.a + " · " : "";
  if (st.state === "pause") return a + "一起听 · 已暂停";
  return a + "一起听 · " + (st.by || "有人") + " 发起";
}
function muLiveWrite(st){
  const body = JSON.stringify(st);
  return (async () => {
    if (!me) return;
    if (muLiveRowId){
      const r = await sb.from("requests").update({ body }).eq("id", muLiveRowId);
      if (r && r.error) throw r.error;
      return;
    }
    const rr = await sb.from("requests").select("id").eq("kind", MU_LIVE_KIND).order("created_at", { ascending:false }).limit(1);
    if (rr && rr.error) throw rr.error;
    if (rr && rr.data && rr.data[0]) muLiveRowId = rr.data[0].id;
    if (muLiveRowId){
      const ur = await sb.from("requests").update({ body }).eq("id", muLiveRowId);
      if (ur && ur.error) throw ur.error;
    } else {
      const ir = await sb.from("requests").insert({ user_id:me.id, kind:MU_LIVE_KIND, body, status:"open" }).select("id");
      if (ir && ir.error) throw ir.error;
      if (ir && ir.data && ir.data[0]) muLiveRowId = ir.data[0].id;
    }
  })();
}
function muLiveEndLocal(pos, extra){
  if (muLiveSid) muLiveClosedSid = muLiveSid;
  try{ muLivePublish("stop", pos || 0, extra || null); }catch(e){}
  muAudioRole = "idle"; muLiveAppliedSid = ""; muLiveAppliedKey = "";
  muLive = null;
  try{ muLiveRenderBanner(); }catch(e){}
  try{ muLiveDockPaint(); }catch(e){}
  try{ muLiveTrack(true); }catch(e){}
  try{ muLiveRefreshOnline(); }catch(e){}
}
function muLivePublish(state, pos, extra){
  if (!me || !muLiveSid || !muLiveSong) return null;
  muLiveRev = Math.max(Date.now(), muLiveRev + 1, ((muLive && Number(muLive.rev)) || 0) + 1);
  const qids = (muQ || []).map(x => String(x._reqId || "")).filter(Boolean);
  const st = Object.assign({ sid:muLiveSid, rev:muLiveRev, state, song:muLiveSong, pos:Math.max(0, Number(pos) || 0), at:Date.now(), by:me.username, uid:me.id, reqId: muCurReqId || 0, qids }, extra || {});
  muLive = st;
  muLiveLastBody = st.sid + "|" + st.rev;
  muLiveRenderBanner();
  muLiveBroadcast(st);
  muLiveTrack(true);
  muLiveDockPaint();
  muLiveRefreshOnline();
  muLivePubChain = muLivePubChain.then(async () => {
    if (!me) return;
    try{
      await muTimeout(muLiveWrite(st), 9000);
    }catch(e){
      muLiveRowId = 0;
      if (muLive && muLive.sid === st.sid && muLive.rev === st.rev){
        try{
          await new Promise(res => setTimeout(res, 600));
          if (me && muLive && muLive.sid === st.sid && muLive.rev === st.rev) await muTimeout(muLiveWrite(st), 9000);
        }catch(e2){ muLiveRowId = 0; }
      }
    }
  }).catch(() => { muLiveRowId = 0; });
  return st;
}
function muLiveBlocked(st){
  muLivePlayBlocked = true;
  const sid = (st && st.sid) || "";
  if (sid && muLiveBlockedNotified !== sid){
    muLiveBlockedNotified = sid;
    const who = (st && st.by) || "有人";
    const t = (st && st.song && st.song.t) || "新歌";
    toast("🔇 " + who + " 点了《" + t + "》，点任意处立即一起听");
  }
  muLiveRenderBanner();
  muLiveDockPaint();
}
function muLivePauseControl(){
  const live = muLive;
  if (!me || !live || live.state === "stop") return;
  if (live.song && live.song.kind === "bili"){
    const pos = muBiliStageActive() ? muBiliApproxPos() : muLiveTargetPos(live);
    muLiveNewSession(live.song);
    muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
    muBiliSetPaused(true, pos);
    muLivePublish("pause", pos);
    muLiveRenderBanner(); muLiveDockPaint();
    toast("⏸ 已暂停，全场同步");
    return;
  }
  const pos = muLiveTargetPos(live);
  muLiveNewSession(live.song);
  muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
  if (muAudio){ try{ muAudio.pause(); muAudio.currentTime = pos; }catch(e){} }
  const tg = document.getElementById("muTog"); if (tg) tg.textContent = "▶";
  muLivePublish("pause", pos);
  muLiveRenderBanner(); muLiveDockPaint();
  toast("⏸ 已暂停，全场同步");
}
function muLiveSeekControl(pos){
  const live = muLive;
  if (!me || !live || live.state === "stop") return;
  if (!muLiveFollow && muAudioRole !== "lead") return toast("你已退出跟随，点「一起听」重新加入");
  pos = Math.max(0, Number(pos) || 0);
  if (live.song && live.song.kind === "bili") return toast("B 站音源暂不支持精确拖动进度");
  muLiveNewSession(live.song);
  muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
  if (muAudio){
    try{ muAudio.currentTime = pos; }catch(e){}
    if (live.state !== "pause" && muAudio.paused){ const p = muAudio.play(); if (p && p.catch) p.catch(() => {}); }
  }
  if (muLiveFollow || muAudioRole === "lead") muAudioRole = "lead";
  muLivePublish(live.state === "pause" ? "pause" : "play", pos, { seek:true, forceSync:true });
  if (muAudio){ try{ muAudio.currentTime = pos; }catch(e){} }
  muLiveRenderBanner(); muLiveDockPaint();
  toast("已跳转到 " + fmtT(pos) + "，全场同步");
}
function muLiveResumeControl(){
  const live = muLive;
  if (!me || !live || live.state === "stop") return;
  const pos = live.state === "pause" ? Math.max(0, Number(live.pos) || 0) : muLiveTargetPos(live);
  if (live.song && live.song.kind === "bili"){
    muLivePlayBlocked = false;
    muLiveNewSession(live.song);
    muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
    if (muBiliStageActive() && muBiliState){
      muBiliSetPaused(false, pos);
    } else {
      const it = muLiveMakeItem(muLiveSong);
      if (it) muOpenBiliStage(it, Object.assign({}, live, { state:"play", pos:pos }));
    }
    muLivePublish("play", pos, { syncSeq:Date.now() });
    muLiveRenderBanner(); muLiveDockPaint();
    toast("▶ 已继续播放，全场同步");
    return;
  }
  muLivePlayBlocked = false;
  muLiveNewSession(live.song);
  muLiveAnchor = { sid:muLiveSid, rev:muLiveRev, pos:pos, t:Date.now() };
  if (muAudio){
    try{ muAudio.currentTime = pos; }catch(e){}
    if (muBgOff && muAudioRole === "follow" && !onMusicTab()){
      try{ muAudio.pause(); }catch(e){}
      muBgPausedByLeave = true;
    } else {
      const p = muAudio.play();
      if (p && p.catch) p.catch(() => { muLivePlayBlocked = true; muLiveBlocked(live); });
    }
  } else if (muLiveSong && muLiveSong.kind === "bili"){
    const it = muLiveMakeItem(muLiveSong);
    if (it) muOpenBiliStage(it, live);
  }
  const tg = document.getElementById("muTog"); if (tg) tg.textContent = "⏸";
  muLivePublish("play", pos, { syncSeq:Date.now() });
  muLiveRenderBanner(); muLiveDockPaint();
  toast("▶ 已继续播放，全场同步");
}
function muLiveSetBar(playing, st){
  const tg = document.getElementById("muTog"); if (tg) tg.textContent = playing ? "⏸" : "▶";
  const sub = document.getElementById("muSub2"); if (sub && st) sub.textContent = muLiveSubText(st);
}
function muLiveApply(st, userGesture){
  if (!st || !st.song || !me) return;
  if (!userGesture && !muLiveFollow) return;
  if (!userGesture && st.state !== "stop" && typeof ciLiveOf === "function" && ciLiveOf()) return;
  if (st.state === "stop"){
    if (st.sid) muLiveClosedSid = st.sid;
    if (muAudioRole === "follow" && muAudio){ try{ muAudio.pause(); }catch(e){} hideAudioBar(); }
    if (muAudioRole === "follow" && typeof muBiliStageActive === "function" && muBiliStageActive()) muCloseStage();
    muAudioRole = "idle"; muLiveAppliedSid = ""; muLiveAppliedKey = "";
    muLiveRenderBanner();
    muLiveDockPaint();
    muLiveTrack(true);
    return;
  }
  if (muAudioRole === "lead" && st.sid === muLiveSid && String(st.uid) === String(me.id)) return;
  const song = muSongNorm(st.song);
  const item = muLiveMakeItem(song);
  if (!song || !item) return;
  const key = muSongKey(song);
  if (userGesture) muLivePlayBlocked = false;
  if (item.kind === "bili"){
    muAudioRole = "follow";
    muLiveAppliedSid = st.sid; muLiveAppliedKey = key; muLiveSong = st.song;
    const h = document.getElementById("muStage");
    const same = !!(h && h.classList.contains("on") && h.dataset.kind === "bili" && h.dataset.sid === st.sid && h.dataset.bv === item.bv);
    if (!same){
      muStopAllMusicAudios(null); muAudio = null; hideAudioBar(); muCloseStage();
      muOpenBiliStage(item, st);
    } else if (muBiliState){
      const wantPause = st.state === "pause";
      if (!!muBiliState.paused !== wantPause){
        const spos = wantPause ? muBiliApproxPos() : muLiveTargetPos(st);
        muBiliSetPaused(wantPause, spos);
      }
    }
    muLiveRenderBanner(); muLiveDockPaint(); muLiveTrack();
    return;
  }
  if (muAudio && muAudioRole === "follow" && muLiveAppliedSid === st.sid && muLiveAppliedKey === key){
    if (muLivePlayBlocked && !userGesture){ muLiveRenderBanner(); return; }
    const pos = muLiveTargetPos(st);
    const dur = (isFinite(muAudio.duration) && muAudio.duration > 0) ? muAudio.duration : 0;
    const atEnd = !!(muAudio.ended || (dur && (muAudio.currentTime || 0) >= dur - 0.12));
    // 主持人侧播完末曲但停止状态尚未写入（或已离线）时，旧状态里的 pos 会继续增长。
    // 此时不能 seek 回结尾再 play，否则浏览器会从头放约一秒又结束，形成“卡在末尾”的一秒循环。
    if (st.state === "play" && atEnd && !(dur && pos < dur - 2)){
      if (!muAudio.paused){ try{ muAudio.pause(); }catch(e){} }
      muLiveSetBar(false, st);
      const subEl = document.getElementById("muSub2");
      if (subEl) subEl.textContent = (song.a ? song.a + " · " : "") + "一起听 · 等待下一首…";
      muLiveRenderBanner();
      return;
    }
    try{
      if (st.state === "pause"){
        if (!muAudio.paused) muAudio.pause();
        if (Math.abs((muAudio.currentTime || 0) - pos) > 1.2 || userGesture){ try{ muAudio.currentTime = pos; }catch(e){} }
        muLiveSetBar(false, st);
      } else {
        if (Math.abs((muAudio.currentTime || 0) - pos) > 1.8 || userGesture){ try{ muAudio.currentTime = pos; }catch(e){} }
        if (muAudio.paused){
          if (muBgOff && muAudioRole === "follow" && !onMusicTab()){
            muBgPausedByLeave = true;
          } else {
            const p = muAudio.play();
            if (p && p.catch) p.catch(() => muLiveBlocked(st));
          }
        }
        muLiveSetBar(true, st);
      }
    }catch(e){}
    muLiveRenderBanner();
    muLiveDockPaint();
    return;
  }
  muAudioRole = "follow";
  muLiveAppliedSid = st.sid;
  muLiveAppliedKey = key;
  muLiveSong = st.song;
  try{
    muAudioPlay(item, { follow:true, pos: muLiveTargetPos(st), paused: st.state === "pause", state: st });
  }catch(e){}
  muLiveRenderBanner();
  muLiveDockPaint();
  muLiveTrack();
}
function muLiveMaybeRefresh(){
  if (!onMusicTab()) return;
  if (muView === "radio" && document.getElementById("muQ2")){
    if (Date.now() - (muLiveLastRefresh || 0) < 6000) return;
    muLiveLastRefresh = Date.now();
    muQueue();
    muStatFetch(true);
  } else if (muView === "rank" && document.getElementById("muRankBox")){
    if (Date.now() - (muLiveLastRefresh || 0) < 6000) return;
    muLiveLastRefresh = Date.now();
    muRankFetch(false);
  }
}
function muLiveHandleIncoming(best, source){
  if (!me || !best || !best.sid || !best.song) return false;
  if (String(best.uid) === String(me.id)) return false;
  if (best.sid === muLiveClosedSid && best.state !== "stop") return false;
  // v43 fix：任何来源的旧状态（不同 sid 或同 sid）只要 rev 更小都不能覆盖当前会话，避免快速轮换点歌时被旧广播拉回上一首
  if (muLive && (Number(best.rev) || 0) < (Number(muLive.rev) || 0)) return false;
  const bodyKey = best.sid + "|" + (best.rev || 0);
  if (bodyKey === muLiveLastBody){
    muLive = best;
    // v43 fix：同一 rev 的重复轮询不再按主持人本地的 qids 裁剪队列，避免把尚未加载该成员本地队列时的歌反复裁掉；队列以服务端 muQueue 为准
    if (best.state !== "stop" && muLiveFollow && muAudioRole === "follow" && muLiveAppliedSid === best.sid) muLiveApply(best, false);
    muLiveDockPaint();
    return false;
  }
  muLiveLastBody = bodyKey;
  muLive = best;
  // v43 fix：同步收到的 rev 水位，跨设备时钟有偏差时本地再点歌仍能拿到更大的 rev
  muLiveRev = Math.max(muLiveRev, Number(best.rev) || 0);
  muSyncQFromLive(best);
  if (best.state === "stop"){
    muLiveAnchor = { sid:"", rev:0, pos:0, t:0 };
  } else {
    muLiveAnchor = { sid:best.sid, rev:Number(best.rev) || 0, pos:Math.max(0, Number(best.pos) || 0), t:Date.now() };
  }
  muLiveRenderBanner();
  muRefreshRadioSoon();
  // v43 fix：新会话可能来自尚未拉过队列的成员（例如在别的页直接点歌），这里在音乐页立即按服务端队列校正一次
  if (onMusicTab() && document.getElementById("muQ2")) muQueue();
  setTimeout(() => {
    if (onMusicTab() && document.getElementById("muQ2")) muQueue();
    if (onMusicTab() && (muView === "radio" || muView === "rank")) muRefreshRadioSoon();
  }, 1500);
  if (best.state === "stop"){
    muLiveApply(best, false);
  // v43 fix：上一任主持人收到另一位成员的新会话时，也必须让出 lead 自动转为跟随
  } else if (muLiveFollow){
    if (muLiveAutoNotifiedSid !== best.sid){
      muLiveAutoNotifiedSid = best.sid;
      try{ toast("🎧 " + (best.by || userName(best.uid) || "有人") + " 点了《" + ((best.song && best.song.t) || "新歌") + "》，已自动进入一起听"); }catch(e){}
    }
    muLiveApply(best, false);
  }
  muLiveTrack(true);
  muLiveDockPaint();
  muLiveRefreshOnline();
  return true;
}
async function muLivePoll(){
  if (!me || muLivePollBusy) return;
  muLiveEnsureChannel();
  // v43：一次 5s 超时后短暂冷却，避免下一拍定时轮询立刻再次打满挂起请求
  if (Date.now() < (muLivePollCoolUntil || 0)) return;
  muLivePollBusy = true;
  let tm = null;
  try{
    const r = await Promise.race([
      sb.from("requests").select("id,body").eq("kind", MU_LIVE_KIND).order("created_at", { ascending:false }).limit(5).then(x => x, e => ({ error:true, message:(e && e.message) || "网络错误" })),
      new Promise(res => { tm = setTimeout(() => res({ error:true, timeout:true }), 5000); })
    ]);
    if (tm){ clearTimeout(tm); tm = null; }
    if (!r || r.error || !r.data || !r.data.length){
      if (r && r.timeout) muLivePollCoolUntil = Date.now() + 900;
      muLiveMaybeRefresh(); return;
    }
    let best = null, bestRowId = 0;
    r.data.forEach(row => {
      let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
      if (!o || !o.sid || !o.song) return;
      if (!best || (Number(o.rev) || 0) > (Number(best.rev) || 0)){ best = o; bestRowId = row.id; }
    });
    if (!best){ muLiveMaybeRefresh(); return; }
    if (muAudioRole === "lead" && best.sid === muLiveSid && String(best.uid) === String(me.id)){
      muLiveRowId = bestRowId;
      muLiveMaybeRefresh();
      return;
    }
    if (String(best.uid) === String(me.id)){ muLiveMaybeRefresh(); return; }
    muLiveHandleIncoming(best, "poll");
    muLiveMaybeRefresh();
  }catch(e){}
  finally{
    if (tm) clearTimeout(tm);
    muLivePollBusy = false;
  }
}
function muLiveStart(){
  if (!me) return;
  try{ muListenInit(); }catch(e){}
  muLiveEnsureDev();
  muLiveHookUnlock();
  muLiveChannelHasCh = !!(sb && typeof sb.channel === "function");
  muLiveChannelStart();
  muLiveEnsureChannel();
  muLiveRefreshOnline();
  muLiveTrack(true);
  muLivePresenceFlush();
  muLivePresenceFetch();
  setTimeout(() => { if (me) muLivePresenceFetch(); }, 700);
  if (!muLivePollT){
    muLivePoll();
    muLivePollT = setInterval(muLivePoll, 1500);
  }
  if (!muLivePresenceT){
    muLivePresenceT = setInterval(() => {
      if (!me) return;
      muLiveEnsureChannel();
      if (!document.hidden) muLivePresenceFetch();
      const now = Date.now();
      if (now - (muLivePresenceLast || 0) >= 12000){ muLivePresenceLast = now; muLivePresenceFlush(); }
    }, 5000);
  }
  if (!muLiveVisHooked){
    muLiveVisHooked = true;
    document.addEventListener("visibilitychange", function(){
      if (!me) return;
      if (!document.hidden){
        muLiveEnsureChannel();
        muLivePoll(); muLivePresenceFetch(); muLivePresenceFlush(); muLiveTrack(true); muLiveDockPaint();
      } else {
        muLivePresenceFlush();
      }
    });
    window.addEventListener("pageshow", function(){ if (me) muLiveStart(); });
    window.addEventListener("pagehide", function(){
      if (!me) return;
      try{ muLivePresenceFlush(true); }catch(e){}
      try{ if (muLiveChannel && typeof muLiveChannel.untrack === "function") muLiveChannel.untrack(); }catch(e){}
    });
  }
  muLiveTrack();
  muLiveDockPaint();
  muLiveRenderOnline();
}
function muLiveStop(){
  try{ if (me) muLivePresenceFlush(true); }catch(e){}
  if (muLivePollT){ clearInterval(muLivePollT); muLivePollT = null; }
  if (muRankT){ clearInterval(muRankT); muRankT = null; }
  if (muLivePresenceT){ clearInterval(muLivePresenceT); muLivePresenceT = null; }
  try{ muLiveChannelStop(); }catch(e){}
  try{ muListenStop(); }catch(e){}
  muLive = null; muLiveRowId = 0; muLivePollCoolUntil = 0; muAudioRole = "idle"; muLiveSid = ""; muLiveSong = null;
  muLiveAppliedSid = ""; muLiveAppliedKey = ""; muLiveLastBody = ""; muLiveClosedSid = ""; muLivePlayBlocked = false; muLiveBlockedNotified = "";
  muLiveRev = 0; muLiveAnchor = { sid:"", rev:0, pos:0, t:0 }; muLiveLastRefresh = 0;
  muLiveChannelReady = false; muLiveChannelStatus = ""; muLiveChannelRetryAt = 0; muLivePresenceRows = []; muLiveOnline = { count: me ? 1 : 0, people: [] };
  muLivePresenceRowId = 0; muLivePresenceBusy = false; muLivePresenceFetchBusy = false; muLivePresenceLast = 0;
  muLiveAutoNotifiedSid = ""; muLiveTrackLast = 0;
  try{ if (muAudio) muAudio.pause(); }catch(e){}
  hideAudioBar();
  muLiveRenderBanner();
  muLiveRenderOnline();
  muLiveDockPaint();
}
function muLiveJoin(){
  muLiveFollow = true;
  try{ localStorage.setItem("muLiveFollow", "1"); }catch(e){}
  muLivePlayBlocked = false;
  if (muLive && muLive.state !== "stop") muLiveApply(muLive, true);
  else muLivePoll();
  muLiveRenderBanner();
  muLiveDockPaint();
  muLiveTrack(true);
  muLiveRefreshOnline();
}
function muLiveStopSession(){
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  if (!me || !live) return;
  if (muAudioRole !== "lead" && String(live.uid) !== String(me.id)) return toast("只有发起人可以停止本次一起听");
  let endPos = 0;
  try{ endPos = (typeof muBiliApproxPos === "function" && typeof muBiliStageActive === "function" && muBiliStageActive()) ? muBiliApproxPos() : ((muAudio && muAudio.currentTime) || 0); }catch(e){}
  try{ if (muAudio) muAudio.pause(); }catch(e){}
  hideAudioBar();
  try{ if (typeof muBiliStageActive === "function" && muBiliStageActive()) muCloseStage(); }catch(e){}
  muStopAllMusicAudios(null); muAudio = null;
  muLiveEndLocal(endPos);
  muLive = null;
  muLiveRenderBanner(); muLiveDockPaint(); muLiveRefreshOnline();
  toast("⏹ 已结束本次一起听，大家转为自由听歌");
}
function muLiveLeave(){
  if (!muLiveFollow) return muLiveJoin();
  muLiveFollow = false;
  try{ localStorage.setItem("muLiveFollow", "0"); }catch(e){}
  if (muAudioRole === "lead"){
    muLiveFollow = true; try{ localStorage.setItem("muLiveFollow", "1"); }catch(e){}
    return toast("你是当前发起人，正在带大家一起听；可点「停止」结束本次一起听");
  }
  if (muAudioRole === "follow"){
    try{ if (muAudio) muAudio.pause(); }catch(e){}
    try{ if (typeof muBiliStageActive === "function" && muBiliStageActive()) muCloseStage(); }catch(e){}
    hideAudioBar();
    muAudioRole = "idle"; muLiveAppliedSid = ""; muLiveAppliedKey = "";
  }
  muLiveRenderBanner(); muLiveDockPaint(); muLiveTrack(true); muLiveRefreshOnline();
  toast("🎧 已退出跟随，可随时点「重新一起听」；其他人不受影响");
}
function muLiveToggleFollow(){
  if (muLiveFollow) muLiveLeave(); else muLiveJoin();
}
function muLiveRenderBanner(){
  const host = document.getElementById("muLiveBanner");
  if (!host) return;
  if (typeof ciLiveOf === "function" && ciLiveOf()){ host.innerHTML = ""; return; }
  const live = (muLive && muLive.state !== "stop") ? muLive : null;
  const on = muLiveOnlineHtml();
  const strip = `<div class="mu-online-strip" id="muOnlineStrip"><i class="mu-on-dot"></i><b><span data-xz-online-n>${on.n}</span> 人在线</b><span data-xz-online-names>${esc(on.names || "只有你在线")}</span></div>`;
  let html = "";
  if (!live){
    html = `<div class="mu-live on">
      <span class="mu-live-ic">🎧</span>
      <div class="mu-live-t"><b>一起听 · 自由开合</b><span>有人点歌自动同步全场；想自己安静听也可以随时退出跟随，随时重新加入</span></div>
      <button class="mu-live-btn" id="muLiveToggle" type="button">${muLiveFollow ? "跟随中 ✓" : "已退出 · 重新跟随"}</button>
    </div>`;
  } else {
    const mineLead = (muAudioRole === "lead" && live.sid === muLiveSid);
    const byHtml = esc(live.by || userName(live.uid) || "有人");
    const songHtml = esc((live.song && live.song.t) || "");
    const isFollow = (muLiveFollow && muAudioRole === "follow");
    const isBili = !!(live.song && live.song.kind === "bili");
    let cls = "mu-live", ic = "🔴", title = "", sub = "", btns = "";
    if (mineLead){
      cls += " on"; title = isBili ? "你正在带大家一起看 B 站" : "你正在带大家一起听"; sub = "《" + songHtml + "》 · " + (isBili ? "其他人会自动同步打开播放" : "其他人会自动同步") + " · 可本地静音调音量";
      btns = `<button class="mu-live-btn danger" id="muLiveStop" type="button">⏹ 停止</button>`;
    } else if (!muLiveFollow){
      cls += " off"; ic = "🎧";
      title = byHtml + " 正在一起听";
      sub = "《" + songHtml + "》" + (live.state === "pause" ? " · 已暂停" : " · 正在播放") + " · 你已退出跟随";
      btns = `<button class="mu-live-btn go" id="muLiveJoin" type="button">▶ 重新一起听</button>`;
    } else if (isFollow && !muLivePlayBlocked){
      cls += " on"; ic = live.state === "pause" ? "⏸" : "👥";
      title = "和 " + byHtml + " 一起听";
      sub = "《" + songHtml + "》" + (live.state === "pause" ? " · 已暂停" : (isBili ? " · 同步看 B 站" : " · 同步播放中"));
      btns = `<button class="mu-live-btn" id="muLiveLeave" type="button">退出跟随</button>`;
    } else if (muLiveFollow && (isFollow || muAudioRole === "follow")){
      cls += " on"; ic = "🔇";
      title = byHtml + " 正在一起听";
      sub = "《" + songHtml + "》 · 浏览器拦了自动播放，点任意处继续";
      btns = `<button class="mu-live-btn go" id="muLiveJoin" type="button">▶ 一起听</button><button class="mu-live-btn" id="muLiveLeave" type="button">退出跟随</button>`;
    } else {
      cls += " off";
      title = byHtml + " 正在一起听";
      sub = "《" + songHtml + "》" + (live.state === "pause" ? " · 已暂停" : " · 正在同步等待播放");
      btns = `<button class="mu-live-btn go" id="muLiveJoin" type="button">▶ 一起听</button>`;
    }
    html = `<div class="${cls}">
      <span class="mu-live-ic">${ic}</span>
      <div class="mu-live-t"><b>${title}</b><span>${sub}</span></div>
      ${btns}
    </div>`;
  }
  host.innerHTML = html + strip;
  const tg = document.getElementById("muLiveToggle"); if (tg) tg.onclick = () => muLiveToggleFollow();
  const jn = document.getElementById("muLiveJoin"); if (jn) jn.onclick = () => muLiveJoin();
  const lv = document.getElementById("muLiveLeave"); if (lv) lv.onclick = () => muLiveLeave();
  const stp = document.getElementById("muLiveStop"); if (stp) stp.onclick = () => muLiveStopSession();
  muLiveDockPaint();
  if (typeof muRoomRefresh === "function") muRoomRefresh();
}

function muDetailHtml(pl){
  const owner = muIsMe(pl.uid) ? me.username : (pl.uid && muLib.some(x => String(x.uid) === String(pl.uid)) ? userName(pl.uid) : userName(pl.uid));
  const isFav = pl.pid === "fav", own = muIsMe(pl.uid);
  return `<div class="mu-lib">
    <div class="mu-detail-top">
      <button class="mu-back" id="muBack">← 返回收藏</button>
      <div class="mu-detail-acts">
        ${(!isFav && own) ? `<button class="mu-btn-link" id="muRename">改名</button><button class="mu-btn-link danger" id="muDel">删除</button>` : ""}
      </div>
    </div>
    <div class="mu-box mu-detail-hd">
      <div class="mu-detail-ic">${isFav ? "❤" : "♪"}</div>
      <div class="mu-detail-t"><h3>${esc(pl.name)}${isFav ? "" : " " + muSourceTag(pl.source)}</h3>
        <p>${esc(owner)}${isFav ? " 的喜欢" : " 的歌单"} · ${pl.songs.length} 首${pl.updated ? " · 更新于 " + esc(String(pl.updated).slice(0, 10)) : ""}</p></div>
      <button class="mu-playall" id="muPlPlayAll" ${pl.songs.length ? "" : "disabled"}>▶ 播放全部</button>
    </div>
    <div class="mu-pl-songs" id="muPlSongs">
      ${pl.songs.length ? pl.songs.map((song, i) => `<div class="mu-q mu-plsong">
        <span class="mu-no">${i + 1}</span>
        <div class="mu-art">${song.art ? `<img src="${esc(song.art)}" alt="" loading="lazy">` : "♪"}</div>
        <div class="mu-t"><b>${esc(song.t)}</b><span>${esc(song.a || "")}</span></div>
        ${muLikeBtn(song)}
        <button class="mu-qp" data-plsong="${i}" title="播放">▶</button>
        <button class="mu-pladd" data-pladd="${i}" title="加入点歌台并播放">＋点歌</button>
      </div>`).join("") : `<div class="hint">这里还没有歌曲。</div>`}
    </div>
    ${(!isFav && own) ? `<div class="mu-imp-st">重新导入同一个链接会更新这个歌单的歌曲；也可以在上面改名或删除。</div>` : ""}
  </div>`;
}
function bindMuDetail(m, pl){
  const back = m.querySelector("#muBack"); if (back) back.onclick = () => { muOpen = null; renderMusic(); };
  const playAll = m.querySelector("#muPlPlayAll"); if (playAll) playAll.onclick = () => muPlayList(pl, 0);
  m.querySelectorAll("[data-plsong]").forEach(b => b.onclick = () => muPlayList(pl, +b.dataset.plsong));
  m.querySelectorAll("[data-pladd]").forEach(b => b.onclick = async () => {
    if (b.disabled) return;
    const song = pl.songs[+b.dataset.pladd];
    if (!song) return;
    await muAdd(song, b);
    setTimeout(() => { if (b.isConnected){ b.disabled = false; b.textContent = "＋点歌"; } }, 1500);
  });
  const ren = m.querySelector("#muRename"); if (ren) ren.onclick = () => muRenameOpenPl();
  const del = m.querySelector("#muDel"); if (del) del.onclick = () => muDeleteOpenPl();
  muBindLikes(m);
}
function muPlCardHtml(pl, showOwner){
  const owner = muIsMe(pl.uid) ? me.username : userName(pl.uid);
  return `<div class="mu-plc" data-plcard="1" data-uid="${esc(String(pl.uid))}" data-pid="${esc(pl.pid)}">
    <div class="mu-plc-ic">${pl.pid === "fav" ? "❤" : "♪"}</div>
    <div class="mu-plc-t"><b>${esc(pl.name)}</b><span>${showOwner ? esc(owner) + " · " : ""}${pl.songs.length} 首</span></div>
    ${muSourceTag(pl.source)}
    <button class="mu-plc-play" data-plplay="1" data-uid="${esc(String(pl.uid))}" data-pid="${esc(pl.pid)}" title="播放">▶</button>
  </div>`;
}
function muLibMainHtml(){
  const map = new Map();
  const getU = (uid, name) => {
    const k = String(uid);
    if (!map.has(k)) map.set(k, { uid:k, name:name || userName(uid), favs:[], pls:[] });
    return map.get(k);
  };
  const myU = getU(me.id, me.username);
  myU.favs = muLiked.slice();
  muLib.forEach(r => {
    const u = getU(r.uid, muIsMe(r.uid) ? me.username : userName(r.uid));
    if (r.pid === "fav"){ if (!muIsMe(r.uid)) u.favs = r.songs.slice(); }
    else u.pls.push(r);
  });
  const users = Array.from(map.values());
  const myPls = muLib.filter(r => muIsMe(r.uid) && r.pid !== "fav");
  const otherPls = muLib.filter(r => !muIsMe(r.uid) && r.pid !== "fav");
  const myFavCount = muLiked.length;
  return `<div class="mu-lib">
    <div class="mu-box">
      <div class="mu-lib-hd"><b>导入音乐平台歌单</b><span>QQ音乐 / 网易云 / 酷狗</span></div>
      <div class="mu-src-chips" id="muSrcChips">
        ${["netease", "tencent", "kugou"].map(k => `<button class="mu-src-chip ${muImportSrc === k ? "on" : ""}" data-msrc="${k}">${MU_SRC[k]}</button>`).join("")}
      </div>
      <div class="mu-imp-row"><input id="muImportIn" placeholder="粘贴歌单链接或数字 ID…" autocomplete="off"><button id="muImportGo">导入</button></div>
      <div class="mu-imp-row"><input id="muImportName" placeholder="给歌单起个名字（可留空）" maxlength="40" autocomplete="off"></div>
      <div class="mu-imp-st" id="muImportSt">粘贴 QQ音乐 / 网易云 / 酷狗 的歌单分享链接会自动识别平台；只填数字 ID 时按上面选中的平台读取。</div>
    </div>

    <div class="mu-box">
      <div class="mu-lib-hd"><b>我的喜欢</b><span>${myFavCount} 首</span></div>
      <div class="mu-myfav">
        <button class="mu-myfav-play" id="muPlayMyFav" ${myFavCount ? "" : "disabled"}>▶ 播放我的喜欢</button>
        <button class="mu-btn-link" id="muOpenMyFav">查看列表 →</button>
      </div>
    </div>

    <div class="mu-box">
      <div class="mu-lib-hd"><b>我的歌单</b><span>${myPls.length} 个</span></div>
      ${myPls.length ? myPls.map(pl => muPlCardHtml(pl, false)).join("") : `<div class="mu-imp-st">还没有导入歌单，上面粘贴一个链接试试。</div>`}
    </div>

    <div class="mu-box">
      <div class="mu-lib-hd"><b>每个人的喜欢</b><span>${users.length} 位成员</span></div>
      <div class="mu-user-grid">${users.map(u => `<div class="mu-ucard" data-userfav="${esc(u.uid)}">
        <span class="mu-ava" style="background:${colorOf(u.name)}">${esc((u.name || "某").slice(0, 1))}</span>
        <div class="mu-uc-t"><b>${esc(u.name)}${muIsMe(u.uid) ? "（我）" : ""}</b><span>❤ ${u.favs.length} 首 · ${u.pls.length} 个歌单</span></div>
        <i>${u.favs.length ? "▶" : ""}</i>
      </div>`).join("")}</div>
    </div>

    <div class="mu-box">
      <div class="mu-lib-hd"><b>大家的歌单</b><span>${otherPls.length} 个</span></div>
      ${otherPls.length ? otherPls.map(pl => muPlCardHtml(pl, true)).join("") : `<div class="mu-imp-st">其他成员还没有导入歌单。等 TA 们导入后，这里就能直接点开听、看到 TA 们的喜欢的歌。</div>`}
    </div>
  </div>`;
}
function bindMuLibrary(m){
  m.querySelectorAll("[data-msrc]").forEach(b => b.onclick = () => {
    muImportSrc = b.dataset.msrc;
    m.querySelectorAll("[data-msrc]").forEach(x => x.classList.toggle("on", x === b));
  });
  const go = m.querySelector("#muImportGo"); if (go) go.onclick = () => muDoImport(go);
  const inp = m.querySelector("#muImportIn"); if (inp) inp.onkeydown = e => { if (e.key === "Enter") muDoImport(go); };
  const nm = m.querySelector("#muImportName"); if (nm) nm.onkeydown = e => { if (e.key === "Enter") muDoImport(go); };
  const playMyFav = m.querySelector("#muPlayMyFav"); if (playMyFav) playMyFav.onclick = () => muPlayList({ name:"我喜欢的音乐", songs:muLiked }, 0);
  const openMyFav = m.querySelector("#muOpenMyFav"); if (openMyFav) openMyFav.onclick = () => { muOpen = { uid:String(me.id), pid:"fav" }; renderMusic(); };
  m.querySelectorAll("[data-plcard]").forEach(el => {
    el.onclick = e => {
      if (e.target.closest("[data-plplay]")) return;
      muOpen = { uid:el.dataset.uid, pid:el.dataset.pid }; renderMusic();
    };
  });
  m.querySelectorAll("[data-plplay]").forEach(el => el.onclick = e => {
    e.stopPropagation();
    const pl = muFindPl({ uid:el.dataset.uid, pid:el.dataset.pid });
    if (pl) muPlayList(pl, 0);
  });
  m.querySelectorAll("[data-userfav]").forEach(el => el.onclick = () => {
    muOpen = { uid:el.dataset.userfav, pid:"fav" }; renderMusic();
  });
  muBindLikes(m);
}


/* ==================== v46 假面放映厅 · 一起看 B 站（片单 / 收藏 / 协同控制） ==================== */
const CI_CHANNEL = "xz-cinema-live-v1";
const CI_LIVE_KIND = "xz_cinema_live";
const CI_ITEM_KIND = "xz_cinema_item";
const CI_DEL_KIND = "xz_cinema_del";
const CI_FAV_KIND = "xz_cinema_fav";
const CI_FAV_DEL_KIND = "xz_cinema_favdel";
const CI_PRESENCE_KIND = "xz_cinema_presence";
const CI_CHAT_KIND = "xz_cinema_chat";
const CI_LIVE_TTL = 180 * 1000;
let ciLive = null, ciRole = "idle", ciSid = "";
let ciWatchLast = 0, ciLibFilterQ = "", ciFavFilterQ = "", ciKeysHooked = false;
function ciAutoNextOn(){ try{ return localStorage.getItem("ciAutoNext") === "1"; }catch(e){ return false; } }
function ciSaveWatch(live, pos){
  if (!live || !live.bv) return;
  try{ localStorage.setItem("ciLastWatch", JSON.stringify({ bv:live.bv, page:live.page || 1, t:live.t || ("B站视频 · " + live.bv), cover:live.cover || "", pos:Math.max(0, Number(pos) || 0), at:Date.now() })); }catch(e){}
}
function ciClearWatch(bv, page){
  try{
    const w = JSON.parse(localStorage.getItem("ciLastWatch") || "null");
    if (w && String(w.bv) === String(bv) && Number(w.page || 1) === Number(page || 1)) localStorage.removeItem("ciLastWatch");
  }catch(e){}
}
function ciGetWatch(){
  try{ const w = JSON.parse(localStorage.getItem("ciLastWatch") || "null"); return (w && w.bv && Number(w.pos) > 3) ? w : null; }catch(e){ return null; }
}
let ciFollow = true;
let ciSeenSid = "", ciFinishingSid = "";
let ciLiveRowId = 0, ciPollT = null, ciPollBusy = false, ciPollCoolUntil = 0;
let ciLiveLastBody = "", ciClosedSid = "", ciNotifiedSid = "", ciBlocked = false, ciBlockedSid = "";
let ciRev = 0, ciAnchor = { sid:"", rev:0, pos:0, t:0 }, ciPubChain = Promise.resolve();
let ciChannel = null, ciChannelReady = false, ciChannelHasCh = false, ciChannelRetryAt = 0;
let ciOnline = { count:0, watching:0, people:[], watchers:[] };
let ciPresenceRows = [], ciPresenceRowId = 0, ciPresenceT = null, ciPresenceBusy = false, ciPresenceFetchBusy = false, ciPresenceLast = 0;
let ciTrackLast = 0, ciVisHooked = false, ciHbAt = 0, ciHbBusy = false;
let ciList = [], ciListReady = false, ciListBroken = false, ciListBusy = false, ciListWant = false, ciListAt = 0, ciListMut = 0;
let ciDelList = [];
let ciFav = [], ciFavDelList = [], ciFavReady = false, ciFavBroken = false;
let ciMetaCache = {};
let ciChat = [], ciChatUnread = 0;
let ciUiSid = "", ciUiBv = "", ciUiPage = 0, ciUiPaused = false, ciUiHost = false, ciUiLoadTimer = null, ciStageTickT = null, ciGlobalT = null, ciLayoutHooked = false, ciBarSig = "";

function ciFmtClock(sec){ sec = Math.max(0, Math.floor(Number(sec) || 0)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return (h ? h + ":" + ("0" + m).slice(-2) : ("0" + m).slice(-2)) + ":" + ("0" + s).slice(-2); }
function ciDate(v){ if (!v) return ""; const d = new Date(typeof v === "number" ? v : v); if (isNaN(d.getTime())) return ""; return ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
function ciPosterStyle(bv){ let h = 0; const t = String(bv || "BV"); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 360; return "background:linear-gradient(145deg,hsl(" + h + " 44% 27%),hsl(" + ((h + 42) % 360) + " 52% 11%))"; }
function ciOpenUrl(bv, page){ const p = Math.max(1, parseInt(page, 10) || 1); return "https://www.bilibili.com/video/" + encodeURIComponent(bv) + (p > 1 ? ("?p=" + p) : ""); }
function ciEmbed(bv, page, pos){
  return biliEmbed(bv, page, { start: Math.max(0, Math.floor(Number(pos) || 0)) });
}
function ciDecodeEnt(s){ return String(s || "").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&#x27;/g,"'").trim(); }
function ciParseLink(str, note){
  const raw = String(str || "").trim();
  if (!raw) return { error:"先贴一个 B 站链接或 BV 号" };
  const info = biliInfoOf(raw);
  if (!info){
    if (/^https?:\/\//i.test(raw)) return { error:"只支持 B 站视频链接；其他网站暂不能投屏" };
    return { error:"没认出 B 站视频：请贴 bilibili.com/video/BV… 链接、BV 号或分享文案" };
  }
  if (info.short || !info.bv) return { error:"这是 b23.tv 短码，网页里读不到对应 BV 号；请先在浏览器打开短链，复制完整链接或 BV 号再贴进来", short:true };
  const nt = String(note || "").trim();
  const share = biliShareTitle(raw);
  const t = (nt || share || ("B站视频 · " + info.bv)).slice(0, 90);
  return { item:{ bv:info.bv, page:info.page || 1, t, a:"哔哩哔哩", cover:"", dur:0, note:nt, shareTitle:share || "" } };
}
function ciPreviewPaint(errMsg){
  const q = document.getElementById("ciQ"), note = document.getElementById("ciNote"), el = document.getElementById("ciPrev");
  if (!el) return;
  const raw = q ? q.value.trim() : "";
  if (!raw){ el.className = "ci-prev"; el.textContent = errMsg || "支持 bilibili.com/video/BV… / BV 号 / av 号 / 分享文案 · 加入片单后不会自动播放"; return; }
  const res = ciParseLink(raw, note ? note.value : "");
  if (res.error){ el.className = "ci-prev warn"; el.textContent = "⚠ " + (errMsg || res.error); }
  else { el.className = "ci-prev ok"; el.textContent = "🎞 已识别：《" + res.item.t + "》· " + res.item.bv + (res.item.page > 1 ? " · P" + res.item.page : "") + " · 加入片单不自动播放"; }
}
function ciEnsureDev(){ return (typeof muLiveEnsureDev === "function" ? muLiveEnsureDev() : ("c" + String(me && me.id))); }
function ciLiveOf(){ return (ciLive && ciLive.state !== "stop") ? ciLive : null; }
/* ---------- v52：音乐让位、同页内嵌/小窗定位、顶部全局横幅 ---------- */
function ciStopLocalMusic(){
  try{ if (typeof muBiliStageActive === "function" && muBiliStageActive()) muCloseStage(); else { const mh = document.getElementById("muStage"); if (mh && mh.classList.contains("on")) muCloseStage(); } }catch(e){}
  try{ if (typeof muStopAllMusicAudios === "function") muStopAllMusicAudios(null); }catch(e){}
  try{ if (typeof muAudio !== "undefined" && muAudio){ try{ muAudio.pause(); }catch(e){} muAudio = null; } }catch(e){}
  try{ hideAudioBar(); }catch(e){}
}
function ciStopMusicForCinema(videoState){
  if (!me) return;
  const wasLead = !!(muLive && muLive.state !== "stop" && (muAudioRole === "lead" || String(muLive.uid) === String(me.id)));
  const leadSid = wasLead ? (muLiveSid || muLive.sid) : "";
  const leadSong = wasLead ? (muLiveSong || muLive.song) : null;
  const anyLive = (muLive && muLive.state !== "stop") ? muLive : null;
  ciStopLocalMusic();
  if (wasLead && leadSid && leadSong){
    try{
      muLiveSid = leadSid; muLiveSong = leadSong;
      if (!muLive) muLive = { sid:leadSid, rev:muLiveRev || Date.now(), state:"play", song:leadSong, uid:me.id, by:me.username };
      muLiveEndLocal(0, { reason:"cinema", cinemaBy:(videoState && videoState.by) || me.username });
      muLive = null;
    }catch(e){}
  } else {
    try{ if (anyLive && anyLive.sid) muLiveClosedSid = anyLive.sid; }catch(e){}
    muLive = null; muAudioRole = "idle"; muLiveAppliedSid = ""; muLiveAppliedKey = "";
  }
  try{ muLiveRenderBanner(); muLiveDockPaint(); muLiveRefreshOnline(); }catch(e){}
}
function ciHeaderBottom(){
  try{
    const h = document.querySelector("header");
    const r = h ? h.getBoundingClientRect() : null;
    const top = Math.max(0, Math.round((r && r.height) ? r.height : 52));
    document.documentElement.style.setProperty("--ci-top", top + "px");
  }catch(e){}
}
function ciEnsureGlobalBar(){
  let b = document.getElementById("ciGlobalBar");
  if (!b){ b = document.createElement("div"); b.id = "ciGlobalBar"; b.setAttribute("role", "status"); document.body.appendChild(b); }
  return b;
}
function ciRenderGlobalBar(){
  if (!me) return;
  const live = ciLiveOf();
  const bar = ciEnsureGlobalBar();
  const h = document.getElementById("ciStage");
  const inlineShown = !!(live && tab === "cinema" && h && h.classList.contains("on") && h.dataset.mode === "inline" && ciUiSid === String(live.sid));
  if (!live || inlineShown){ bar.classList.remove("on"); bar.innerHTML = ""; ciBarSig = ""; document.documentElement.classList.toggle("ci-has-live", !!live); return; }
  const on = ciOnlineCompute();
  const by = live.ownerBy || live.by || userName(live.uid) || "某成员";
  const watching = on.watching || 1;
  const sig = [live.sid, live.state, live.t, live.bv, by, String(watching)].join("|");
  document.documentElement.classList.toggle("ci-has-live", true);
  if (sig === ciBarSig && bar.classList.contains("on")) return;
  ciBarSig = sig;
  bar.innerHTML = `<i class="cig-dot"></i><div class="cig-tx"><b><em>${esc(by)}</em> 正在看视频：《${esc(live.t || live.bv)}》</b><span>${live.state === "pause" ? "⏸ 已暂停" : "● 同步放映中"} · ${watching} 人正在看 · 点右边一起去看，别人的音乐会自动停下</span></div><button type="button" class="cig-share" id="ciGlobalShare">🔗 分享房间</button><button type="button" class="cig-go" id="ciGlobalGo">一起去看 →</button>`;
  bar.classList.add("on");
  const go = document.getElementById("ciGlobalGo"); if (go) go.onclick = () => ciGoWatch();
  const gsh = document.getElementById("ciGlobalShare"); if (gsh) gsh.onclick = () => xzShareRoom("cinema");
}
function ciGoWatch(){
  const live = ciLiveOf();
  if (!live){ toast("当前没有正在进行的放映"); return; }
  if (tab === "cinema"){ ciJoinShow(); return; }
  goTab("cinema");
  setTimeout(() => { if (ciLiveOf()) ciJoinShow(); }, 70);
}
function ciPositionStage(){
  const h = document.getElementById("ciStage");
  if (!h || !h.classList.contains("on")) return;
  const slot = document.getElementById("ciInlineSlot");
  if (tab === "cinema" && slot){
    slot.classList.add("on");
    h.classList.add("ci-inline"); h.classList.remove("ci-dock"); h.dataset.mode = "inline";
    const r = slot.getBoundingClientRect();
    const main = document.getElementById("main");
    const maxW = main ? Math.max(300, Math.min(940, main.clientWidth - 28)) : 940;
    const w = Math.max(300, Math.min(r.width || maxW, maxW));
    const left = Math.round((r.left || 0) + Math.max(0, ((r.width || w) - w) / 2));
    h.style.width = Math.round(w) + "px";
    h.style.left = Math.round(left + (window.scrollX || 0)) + "px";
    h.style.top = Math.round((r.top || 0) + (window.scrollY || 0)) + "px";
    h.style.right = "auto"; h.style.bottom = "auto";
    const hh = h.offsetHeight;
    if (hh > 0) slot.style.height = (hh + 10) + "px";
  } else {
    h.classList.add("ci-dock"); h.classList.remove("ci-inline"); h.dataset.mode = "dock";
    h.style.left = ""; h.style.top = ""; h.style.width = ""; h.style.right = ""; h.style.bottom = "";
    if (slot){ slot.classList.remove("on"); slot.style.height = ""; }
  }
}
function ciAfterRender(){
  ciHeaderBottom();
  if (ciStageActive()) ciPositionStage();
  else { const slot = document.getElementById("ciInlineSlot"); if (slot){ slot.classList.remove("on"); slot.style.height = ""; } }
  ciRenderGlobalBar();
}
function ciHeartbeat(){
  // 发起人/当前控制者每 20 秒给放映状态续一次心跳；若发起人直接关掉页面，其他人在 TTL 后自动收尾，避免“幽灵放映”
  const live = ciLiveOf(); if (!live || !me || ciHbBusy) return;
  const now = Date.now();
  if (now - (ciHbAt || 0) < 20000) return;
  const uid = String(me.id);
  const can = (uid === String(live.ctrlUid || live.uid)) || (uid === String(live.ownerUid || live.uid));
  if (!can) return;
  ciHbAt = now; ciHbBusy = true;
  const lv = ciLiveOf();
  if (!lv){ ciHbBusy = false; return; }
  lv.hb = now; ciLive = lv;
  const snap = JSON.parse(JSON.stringify(lv));
  ciPubChain = ciPubChain.then(async () => {
    if (!me) return;
    try{ await muTimeout(ciWrite(snap), 9000); }catch(e){}
  }).then(() => { ciHbBusy = false; }, () => { ciHbBusy = false; });
}
function ciGlobalTick(){
  if (!me) return;
  try{ xzRoomConsume(); }catch(e){}
  if (tab === "home"){ try{ xzHomeLivePaint(); }catch(e){} }
  // 即使当前没有放映，也要保持影视频道在线：在线人数、共享片单/收藏和弹幕同步都依赖它
  try{ ciEnsureChannel(); }catch(e){}
  const live = ciLiveOf();
  if (!live){
    const bar = document.getElementById("ciGlobalBar");
    if (bar && bar.classList.contains("on")){ bar.classList.remove("on"); bar.innerHTML = ""; ciBarSig = ""; }
    document.documentElement.classList.remove("ci-has-live");
    return;
  }
  try{ ciHeartbeat(); }catch(e){}
  if (tab === "cinema" && ciStageActive()) ciPositionStage();
  const pos = ciTargetPos(live);
  const dur = Math.max(0, Number(live.dur) || 0);
  if (live.state === "play" && dur > 0 && pos >= dur - 0.25){
    ciEndShow(true);
    return;
  }
  if (ciStageActive()){
    // 不重建 DOM，只刷新轻量文本，避免拖动进度条时被轮询打断
    const so = document.getElementById("ciStageOnline");
    if (so){ const on = ciOnlineCompute(); so.textContent = (on.watching || 1) + " 人正在看 · " + (on.count || 1) + " 人在线"; }
  }
}

/* ---------- B 站元数据：封面 / 标题 / 时长（多策略并行，失败优雅回退） ---------- */
function ciNormCover(u){
  u = String(u || "").trim();
  if (!u) return "";
  if (u.indexOf("//") === 0) u = "https:" + u;
  if (/^http:\/\//i.test(u)) u = "https://" + u.slice(7);
  return u;
}
function ciParseViewJson(o, page){
  if (!o || typeof o !== "object") return null;
  const d = o.data || o;
  if (!d || !d.bvid) return null;
  const pages = Array.isArray(d.pages) ? d.pages : [];
  const pg = pages.find(x => Number(x && x.page) === Number(page)) || pages[0] || {};
  const dur = Number(pg.duration || d.duration || 0);
  return { title:String(d.title || "").trim(), cover:ciNormCover(d.pic || ""), dur:isFinite(dur) && dur > 0 ? dur : 0, author:String((d.owner && d.owner.name) || "") };
}
function ciParseOgHtml(html, page){
  html = String(html || "");
  const pick = (prop) => {
    let m = html.match(new RegExp('<meta[^>]+(?:property|name)=["\']' + prop + '["\'][^>]*content=["\']([^"\']+)', "i"));
    if (!m) m = html.match(new RegExp('<meta[^>]+content=["\']([^"\']+)["\'][^>]*(?:property|name)=["\']' + prop + '["\']', "i"));
    return m ? ciDecodeEnt(m[1]) : "";
  };
  const title = pick("og:title") || pick("title") || "";
  const cover = ciNormCover(pick("og:image"));
  let dur = 0;
  try{
    const dm = html.match(/"duration"\s*:\s*"?(\d+)"?/);
    if (dm) dur = parseInt(dm[1], 10) || 0;
  }catch(e){}
  if (!title && !cover) return null;
  return { title, cover, dur, author:"" };
}
async function ciFetchText(url, ms){
  const ctrl = new AbortController();
  const tm = setTimeout(() => { try{ ctrl.abort(); }catch(e){} }, ms || 6500);
  try{
    const r = await fetch(url, { cache:"no-store", signal:ctrl.signal, credentials:"omit" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.text();
  } finally { clearTimeout(tm); }
}
function ciJsonpView(bv, page, ms){
  // B站 view 接口支持 JSONP：<script> 不受 CORS 限制，且比公共 CORS 代理稳定得多（时长/封面/标题都能拿到，播完自动删依赖真实时长）
  return new Promise(resolve => {
    const cb = "__xz_bv_cb_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const sc = document.createElement("script");
    let done = false, tm = null;
    const fin = (v, keepCb) => {
      if (done) return; done = true;
      try{ clearTimeout(tm); }catch(e){}
      try{ sc.onload = sc.onerror = null; }catch(e){}
      if (keepCb){
        // 超时不代表请求失败：B站 JSONP 偶尔要 7~10 秒才回来。保留空回调直到脚本返回，避免迟到的响应报 ReferenceError
        window[cb] = () => {};
        try{ sc.remove(); }catch(e){}
        setTimeout(() => { try{ delete window[cb]; }catch(e){ window[cb] = undefined; } }, 45000);
      } else {
        try{ delete window[cb]; }catch(e){ window[cb] = undefined; }
        try{ sc.remove(); }catch(e){}
      }
      resolve(v || null);
    };
    window[cb] = (json) => {
      let m = null;
      try{ m = ciParseViewJson(json, page); }catch(e){}
      fin((m && (m.title || m.cover || m.dur)) ? m : null, false);
    };
    sc.async = true;
    sc.onerror = () => fin(null, false);
    tm = setTimeout(() => fin(null, true), ms || 12000);
    sc.src = "https://api.bilibili.com/x/web-interface/view?bvid=" + encodeURIComponent(bv) + "&jsonp=jsonp&callback=" + encodeURIComponent(cb);
    (document.head || document.documentElement).appendChild(sc);
  });
}
async function ciFetchMeta(bv, page){
  page = Math.max(1, parseInt(page, 10) || 1);
  const key = bv + "|" + page;
  const hit = ciMetaCache[key];
  if (hit && (hit.meta || Date.now() - hit.at < 180000)) return hit.meta || null;
  const viewUrl = "https://api.bilibili.com/x/web-interface/view?bvid=" + encodeURIComponent(bv);
  const encView = encodeURIComponent(viewUrl);
  const encMobile = encodeURIComponent("https://m.bilibili.com/video/" + bv);
  let jsonpDone = false;
  const tasks = [
    async () => { const r = await ciFetchText(viewUrl, 4500); const m = ciParseViewJson(JSON.parse(r), page); if (m && (m.title || m.cover || m.dur)) return m; throw new Error("bad-view"); },
    // 直连在 GitHub Pages 上会被 CORS/防盗链拦住；150ms 后无果就走 JSONP（script 标签不受 CORS 限制）
    async () => { await new Promise(r => setTimeout(r, 150)); if (jsonpDone) return null; return ciJsonpView(bv, page, 12000); },
    async () => { const t = await ciFetchText("https://api.allorigins.win/get?url=" + encView, 7500); const j = JSON.parse(t); const c = j && j.contents; return ciParseViewJson(typeof c === "string" ? JSON.parse(c) : c, page); },
    async () => { const t = await ciFetchText("https://api.allorigins.win/raw?url=" + encView, 7500); return ciParseViewJson(JSON.parse(t), page); },
    async () => { const t = await ciFetchText("https://api.codetabs.com/v1/proxy?quest=" + encView, 7500); return ciParseViewJson(JSON.parse(t), page); },
    async () => { const t = await ciFetchText("https://api.allorigins.win/get?url=" + encMobile, 7500); const j = JSON.parse(t); return ciParseOgHtml(j && j.contents, page); },
    async () => { const t = await ciFetchText("https://api.allorigins.win/get?url=" + encodeURIComponent("https://www.bilibili.com/video/" + bv), 7500); const j = JSON.parse(t); return ciParseOgHtml(j && j.contents, page); }
  ];
  const meta = await new Promise(resolve => {
    let done = false, left = tasks.length, partial = null;
    const finish = (m) => {
      if (done || !m) return;
      if (m.title && Number(m.dur) > 0){
        done = true; jsonpDone = true;
        resolve(Object.assign({ }, m, { title:m.title || ("B站视频 · " + bv) }));
        return;
      }
      if (m.title || m.cover){
        partial = Object.assign({ }, partial || {}, m, {
          title:(m.title || (partial && partial.title) || ""),
          cover:(m.cover || (partial && partial.cover) || ""),
          dur:Number(m.dur) || Number(partial && partial.dur) || 0
        });
      }
    };
    tasks.forEach(fn => {
      Promise.resolve().then(fn).then(finish).catch(() => {}).finally(() => { if (--left <= 0 && !done){ done = true; jsonpDone = true; resolve(partial); } });
    });
    setTimeout(() => { if (!done){ done = true; jsonpDone = true; resolve(partial); } }, 14000);
  });
  ciMetaCache[key] = { meta, at:Date.now() };
  return meta;
}

/* ---------- 在线人数（Realtime Presence + DB 心跳降级） ---------- */
function ciPresenceMeta(){
  const live = ciLiveOf();
  return { uid:String(me.id), name:me.username || "某成员", dev:ciEnsureDev(), watching:!!(live && ciRole !== "idle"), role:ciRole, title:(live && live.t) || "", bv:(live && live.bv) || "", online_at:new Date().toISOString() };
}
function ciOnlineCompute(){
  const map = {}, now = Date.now();
  const rtOk = !!(ciChannelReady && ciChannel && typeof ciChannel.presenceState === "function");
  if (rtOk){
    let ps = {};
    try{ ps = ciChannel.presenceState() || {}; }catch(e){}
    Object.keys(ps || {}).forEach(k => {
      const list = Array.isArray(ps[k]) ? ps[k] : [ps[k]];
      list.forEach(p => {
        if (!p) return;
        const m = p.meta || p;
        const uid = String(m.uid || k || "").trim();
        if (!uid) return;
        map[uid] = { uid, name:m.name || userName(uid) || "某成员", watching:!!m.watching, title:m.title || "", bv:m.bv || "", via:"rt" };
      });
    });
  } else {
    (ciPresenceRows || []).forEach(r => {
      if (!r || !r.uid) return;
      if (now - (Number(r.ts) || 0) > 32000) return;
      const uid = String(r.uid);
      if (!map[uid]) map[uid] = { uid, name:r.name || userName(uid) || "某成员", watching:!!r.watching, title:r.title || "", bv:r.bv || "", via:"db" };
    });
  }
  if (me){
    const uid = String(me.id), live = ciLiveOf();
    const self = { uid, name:me.username || "我", watching:!!(live && ciRole !== "idle"), title:(live && live.t) || "", bv:(live && live.bv) || "", self:true, via:"self" };
    if (!map[uid]) map[uid] = self;
    else Object.assign(map[uid], { name:me.username || map[uid].name, watching:self.watching, title:self.title, bv:self.bv, self:true });
  }
  const people = Object.keys(map).map(k => map[k]).sort((a, b) => (!!b.self - !!a.self) || String(a.name).localeCompare(String(b.name), "zh"));
  const watchers = people.filter(p => p.watching);
  return { count:people.length, watching:watchers.length, people, watchers };
}
function ciRenderOnline(){
  const on = ciOnlineCompute();
  ciOnline = on;
  document.querySelectorAll("[data-ci-online-n]").forEach(el => { el.textContent = String(on.count); });
  document.querySelectorAll("[data-ci-watch-n]").forEach(el => { el.textContent = String(on.watching); });
  const so = document.getElementById("ciStageOnline");
  if (so) so.textContent = (on.watching || 1) + " 人正在看 · " + (on.count || 1) + " 人在线";
  return on;
}
function ciRefreshOnline(){ if (!me) return; ciRenderOnline(); }
function ciPresenceBody(leave){ const m = ciPresenceMeta(); m.seen = leave ? 0 : Date.now(); return m; }
async function ciPresenceWrite(leave){
  if (!me) return;
  const body = JSON.stringify(ciPresenceBody(leave));
  let rowId = ciPresenceRowId;
  if (!rowId){
    const rr = await muTimeout(sb.from("requests").select("id").eq("kind", CI_PRESENCE_KIND).eq("user_id", me.id).order("created_at", { ascending:false }).limit(1), 8000);
    if (rr && rr.error) throw rr.error;
    rowId = (rr && rr.data && rr.data[0] && rr.data[0].id) || 0;
    ciPresenceRowId = rowId || 0;
  }
  if (rowId){
    const ur = await muTimeout(sb.from("requests").update({ body }).eq("id", rowId), 8000);
    if (ur && ur.error) throw ur.error;
    return;
  }
  if (leave) return;
  const ir = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_PRESENCE_KIND, body, status:"open" }).select("id"), 8000);
  if (ir && ir.error) throw ir.error;
  if (ir && ir.data && ir.data[0]) ciPresenceRowId = ir.data[0].id;
}
async function ciPresenceFlush(leave){
  if (!me || ciPresenceBusy) return;
  ciPresenceBusy = true; ciPresenceLast = Date.now();
  try{ await ciPresenceWrite(leave); }
  catch(e){ ciPresenceRowId = 0; }
  finally{ ciPresenceBusy = false; }
}
async function ciPresenceFetch(){
  if (!me || ciPresenceFetchBusy) return;
  ciPresenceFetchBusy = true;
  let tm = null;
  try{
    const r = await Promise.race([
      sb.from("requests").select("id,user_id,body").eq("kind", CI_PRESENCE_KIND).order("created_at", { ascending:false }).limit(200).then(x => x, e => ({ error:true })),
      new Promise(res => { tm = setTimeout(() => res({ timeout:true }), 5000); })
    ]);
    if (tm){ clearTimeout(tm); tm = null; }
    if (r && !r.error && !r.timeout && r.data){
      const now = Date.now(), rows = [];
      r.data.forEach(row => {
        let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
        if (!o || !o.uid) return;
        const seen = Number(o.seen) || 0;
        if (!seen || now - seen > 30000 || seen > now + 60000) return;
        rows.push({ uid:String(o.uid), name:o.name || "", dev:o.dev || "", watching:!!o.watching, title:o.title || "", bv:o.bv || "", ts:seen });
      });
      ciPresenceRows = rows;
    }
  }catch(e){}
  finally{
    if (tm) clearTimeout(tm);
    ciPresenceFetchBusy = false;
    ciRefreshOnline();
  }
}
function ciTrack(force){
  if (!me) return;
  if (!force && Date.now() - (ciTrackLast || 0) < 900){ ciRenderOnline(); return; }
  ciTrackLast = Date.now();
  const meta = ciPresenceMeta();
  if (ciChannelReady && ciChannel && typeof ciChannel.track === "function"){
    try{ ciChannel.track(meta); }catch(e){}
  }
  ciRenderOnline();
}
function ciSend(event, payload){
  if (ciChannelReady && ciChannel && typeof ciChannel.send === "function"){
    try{ ciChannel.send({ type:"broadcast", event:event, payload:payload }); }catch(e){}
  } else {
    // 发送时发现频道已掉线：立刻尝试重建，重连后的 hello 会让其他人刷新共享片单/收藏
    try{ ciChannelRetryAt = 0; ciEnsureChannel(); }catch(e){}
  }
}
function ciBroadcastLive(st){ if (st) ciSend("live", st); }
function ciSendHello(){ ciSend("hello", { uid:me && String(me.id) }); }
function ciChannelStart(){
  if (!me || ciChannel || !ciChannelHasCh || typeof sb.channel !== "function") return;
  try{
    const ch = sb.channel(CI_CHANNEL, { config:{ presence:{ key:String(me.id) } } });
    ciChannel = ch;
    if (ch.on){
      ch.on("broadcast", { event:"live" }, e => { const p = e && (e.payload || e); if (p && p.sid && p.bv) ciHandleIncoming(p, "rt"); });
      ch.on("broadcast", { event:"hello" }, e => {
        const p = e && (e.payload || e);
        if (p && String(p.uid) === String(me.id)) return;
        if (ciRole === "lead" && ciLiveOf()) ciBroadcastLive(ciLive);
        ciTrack(true);
        // 有人（重新）连上频道时，无论当前在哪个页都刷新一次共享片单/收藏，补偿断线期间漏掉的广播
        ciListFetch(true);
        try{ if (ciStageActive()){ const lvC = ciLiveOf(); if (lvC) ciChatLoadHistory(lvC.sid, true); } }catch(e){}
      });
      ch.on("broadcast", { event:"list" }, () => { ciListFetch(true); });
      ch.on("broadcast", { event:"fav" }, () => { ciListFetch(true); });
      ch.on("broadcast", { event:"chat" }, e => { ciHandleChat(e && (e.payload || e)); });
      const onP = () => ciRefreshOnline();
      ch.on("presence", { event:"sync" }, onP);
      ch.on("presence", { event:"join" }, onP);
      ch.on("presence", { event:"leave" }, onP);
    }
    ch.subscribe(status => {
      if (ciChannel !== ch) return;
      if (status === "SUBSCRIBED"){
        ciChannelReady = true; ciChannelRetryAt = 0;
        ciTrack(true); ciSendHello(); ciPresenceFetch(); ciRefreshOnline();
        try{ if (ciStageActive()){ const lvC = ciLiveOf(); if (lvC) ciChatLoadHistory(lvC.sid, true); } }catch(e){}
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED"){
        ciChannelReady = false; ciRefreshOnline();
      }
    });
  }catch(e){ ciChannel = null; ciChannelReady = false; }
}
function ciChannelStop(){
  if (ciChannel){
    try{ if (typeof ciChannel.untrack === "function") ciChannel.untrack(); }catch(e){}
    try{
      if (sb && typeof sb.removeChannel === "function") sb.removeChannel(ciChannel);
      else if (typeof ciChannel.unsubscribe === "function") ciChannel.unsubscribe();
    }catch(e){}
  }
  ciChannel = null; ciChannelReady = false;
}
function ciEnsureChannel(){
  // Realtime 频道偶发 CLOSED（休眠/切换网络/令牌刷新）时自动重建；失败期间有 1.5s 轮询兜底
  if (!me || !ciChannelHasCh || ciChannelReady) return;
  const st = ciChannel && ciChannel.state;
  if (ciChannel && st && st !== "closed" && st !== "errored") return;
  if (Date.now() < (ciChannelRetryAt || 0)) return;
  ciChannelRetryAt = Date.now() + 6000;
  try{ ciChannelStop(); }catch(e){}
  try{ ciChannelStart(); }catch(e){}
}

/* ---------- 共享片单 / 收藏区 ---------- */
function ciListFind(bv, page){ return (ciList || []).find(x => x.bv === bv && (x.page || 1) === (page || 1) && !ciIsDeleted(ciDelList, x)); }
function ciFavFind(bv, page){ return (ciFav || []).find(x => x.bv === bv && (x.page || 1) === (page || 1) && !ciIsDeleted(ciFavDelList, x)); }
function ciIsDeleted(delList, x){
  return (delList || []).some(d => {
    if (d.rid && x.rid && String(d.rid) === String(x.rid)) return true;
    if (d.bv !== x.bv || (d.page || 1) !== (x.page || 1)) return false;
    const da = Number(d.at) || 0, xa = Number(x.at) || 0;
    // 同 bv+page 的旧删除标记只屏蔽删除前加入的旧行；删除后重新加入（x.at 更新）应正常显示
    return !da || !xa || xa <= da;
  });
}
function ciFmtDur(sec){ sec = Math.max(0, Math.floor(Number(sec) || 0)); if (!sec) return ""; const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return (h ? h + ":" + ("0" + m).slice(-2) : m) + ":" + ("0" + s).slice(-2); }
async function ciListFetch(force){
  if (!me) return;
  if (ciListBusy){ ciListWant = true; return; }
  if (!force && Date.now() - ciListAt < 2500) return;
  ciListBusy = true; ciListAt = Date.now();
  const mutAt = ciListMut;
  try{
    const [rt, dt, rf, df] = await Promise.all([
      muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_ITEM_KIND).order("created_at", { ascending:false }).limit(150), 8000),
      muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_DEL_KIND).order("created_at", { ascending:false }).limit(150), 8000).catch(() => ({ data:[] })),
      muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_FAV_KIND).order("created_at", { ascending:false }).limit(150), 8000).catch(() => ({ data:[] })),
      muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_FAV_DEL_KIND).order("created_at", { ascending:false }).limit(150), 8000).catch(() => ({ data:[] }))
    ]);
    if (rt && rt.error) throw rt.error;
    // 拉取期间本页有新增/删除时丢弃旧快照并立即重拉，避免旧列表回填把刚删的条目又顶回来
    if (mutAt !== ciListMut){ ciListWant = true; return; }
    const rows = (rt && rt.data) || [];
    const dels = ((dt && dt.data) || []).map(row => { let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){} return o && o.bv ? Object.assign({}, o, { rid:String(o.rid || row.id || "") }) : null; }).filter(Boolean);
    ciDelList = dels;
    const seen = new Set();
    const list = [];
    rows.forEach(row => {
      let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
      if (!o || !o.bv) return;
      const x = { rid:String(row.id || ""), uid:String(row.user_id || o.uid || ""), bv:o.bv, page:Math.max(1, parseInt(o.page, 10) || 1), t:o.t || ("B站视频 · " + o.bv), a:o.a || "哔哩哔哩", cover:ciNormCover(o.cover || ""), dur:Math.max(0, Number(o.dur) || 0), by:o.by || userName(o.uid) || "某成员", at:o.at || row.created_at || 0 };
      const k = x.bv + "|" + x.page;
      if (seen.has(k) || ciIsDeleted(dels, x)) return;
      seen.add(k); list.push(x);
    });
    ciList = list;
    ciListReady = true; ciListBroken = false;
    const fdels = ((df && df.data) || []).map(row => { let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){} return o && o.bv ? Object.assign({}, o, { rid:String(o.rid || row.id || "") }) : null; }).filter(Boolean);
    ciFavDelList = fdels;
    if (rf && !rf.error && rf.data){
      const fseen = new Set(), favs = [];
      rf.data.forEach(row => {
        let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
        if (!o || !o.bv) return;
        const x = { rid:String(row.id || ""), uid:String(row.user_id || o.uid || ""), bv:o.bv, page:Math.max(1, parseInt(o.page, 10) || 1), t:o.t || ("B站视频 · " + o.bv), a:o.a || "哔哩哔哩", cover:ciNormCover(o.cover || ""), dur:Math.max(0, Number(o.dur) || 0), by:o.by || userName(o.uid) || "某成员", at:o.at || row.created_at || 0 };
        const k = x.bv + "|" + x.page;
        if (fseen.has(k) || ciIsDeleted(fdels, x)) return;
        fseen.add(k); favs.push(x);
      });
      ciFav = favs; ciFavReady = true; ciFavBroken = false;
    }
  }catch(e){
    if (!ciListReady) ciListBroken = true;
    if (!ciFavReady) ciFavBroken = true;
  }finally{
    ciListBusy = false;
    ciPaintListSlots();
    if (ciListWant){ ciListWant = false; setTimeout(() => { if (me) ciListFetch(true); }, 0); }
  }
}
async function ciPersistListRow(row){
  if (!me || !row || !row.rid || String(row.rid).indexOf("local-") === 0) return;
  try{
    const payload = { bv:row.bv, page:row.page || 1, t:row.t, a:row.a || "哔哩哔哩", cover:row.cover || "", dur:row.dur || 0, by:row.by || (me.username || "某成员"), uid:row.uid || String(me.id), at:row.at || Date.now() };
    const r = await muTimeout(sb.from("requests").update({ body:JSON.stringify(payload) }).eq("id", row.rid).eq("kind", CI_ITEM_KIND), 8000);
    if (r && r.error) return;
  }catch(e){}
}
async function ciPersistFavRow(row){
  if (!me || !row || !row.rid || String(row.rid).indexOf("local-") === 0) return;
  try{
    const payload = { bv:row.bv, page:row.page || 1, t:row.t, a:row.a || "哔哩哔哩", cover:row.cover || "", dur:row.dur || 0, by:row.by || (me.username || "某成员"), uid:row.uid || String(me.id), at:row.at || Date.now() };
    const r = await muTimeout(sb.from("requests").update({ body:JSON.stringify(payload) }).eq("id", row.rid).eq("kind", CI_FAV_KIND), 8000);
    if (r && r.error) return;
  }catch(e){}
}
async function ciHydrateItem(item, kind){
  if (!item || !item.bv) return item;
  if (item.cover && item.dur) return item;
  const meta = await ciFetchMeta(item.bv, item.page || 1);
  if (!meta) return item;
  if (meta.title) item.t = meta.title;
  if (meta.cover && !item.cover) item.cover = meta.cover;
  if (meta.dur && !item.dur) item.dur = meta.dur;
  if (meta.author) item.a = meta.author;
  if (kind === "list"){ await ciPersistListRow(item); ciSend("list", { action:"update", rid:item.rid }); }
  else if (kind === "fav"){ await ciPersistFavRow(item); ciSend("fav", { action:"update", rid:item.rid }); }
  ciPaintListSlots();
  return item;
}
async function ciAddToList(item, opts){
  if (!me || !item || !item.bv) return null;
  opts = opts || {};
  const old = ciListFind(item.bv, item.page);
  if (old){ if (!opts.silent) toast("已在片单里：《" + old.t + "》"); return old; }
  const payload = { bv:item.bv, page:item.page || 1, t:item.t || ("B站视频 · " + item.bv), a:item.a || "哔哩哔哩", cover:ciNormCover(item.cover || ""), dur:Math.max(0, Number(item.dur) || 0), by:me.username || "某成员", uid:String(me.id), at:Date.now() };
  let rid = "";
  try{
    const r = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_ITEM_KIND, body:JSON.stringify(payload), status:"open" }).select("id"), 8000);
    if (r && r.error) throw r.error;
    rid = String((r && r.data && r.data[0] && r.data[0].id) || "");
  }catch(e){
    if (!opts.silent) toast("加入片单失败，请稍后重试");
    return null;
  }
  if (!rid) rid = "local-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  ciListMut++;
  const row = Object.assign({ rid }, payload);
  if (!ciListFind(row.bv, row.page)) ciList.unshift(row);
  ciListReady = true; ciListBroken = false;
  ciSend("list", { action:"add", rid, bv:row.bv });
  if (!opts.silent) toast("已加入片单（不会自动播放），点「▶ 开始放映」才开场");
  ciPaintListSlots();
  if (!row.cover || !row.dur) ciHydrateItem(row, "list").catch(() => {});
  return row;
}
async function ciListSoftDel(row){
  if (!me || !row) return false;
  const marker = { rid:String(row.rid || ""), bv:row.bv, page:row.page || 1, by:me.username || "某成员", uid:String(me.id), at:Date.now() };
  ciListMut++;
  ciDelList.unshift(marker);
  ciList = ciList.filter(x => !((marker.rid && String(x.rid) === marker.rid) || (x.bv === marker.bv && (x.page || 1) === (marker.page || 1))));
  // 本地立即消失，但先落库再广播，避免别人收到广播后抢在落库前拉到旧片单又出现
  ciPaintListSlots();
  let ok = false;
  for (let attempt = 0; attempt < 2 && !ok; attempt++){
    try{
      const r = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_DEL_KIND, body:JSON.stringify(marker), status:"open" }), 8000);
      if (!r || !r.error) ok = true;
    }catch(e){}
  }
  ciSend("list", { action:"del", rid:marker.rid, bv:marker.bv, page:marker.page });
  return true;
}
async function ciListDel(rid){
  const row = ciList.find(x => String(x.rid) === String(rid));
  if (!row) return false;
  await ciListSoftDel(row);
  toast("已从片单移除");
  return true;
}
function ciListRemoveLocalBy(item, toastMsg){
  if (!item) return;
  const rid = String(item.rid || "");
  ciListMut++;
  const before = ciList.length;
  ciList = ciList.filter(x => !((rid && String(x.rid) === rid) || (x.bv === item.bv && (x.page || 1) === (Number(item.page) || 1))));
  if (ciList.length !== before) ciPaintListSlots();
  if (toastMsg) toast(toastMsg);
}
async function ciRemovePlaylistForLive(live, auto){
  if (!live || !me) return;
  const row = (ciList || []).find(x => (live.rid && String(x.rid) === String(live.rid)) || (x.bv === live.bv && (x.page || 1) === (Number(live.page) || 1)));
  const target = row || { rid:String(live.rid || ""), bv:live.bv, page:live.page || 1 };
  await ciListSoftDel(target);
}
function ciFavCardHtml(x){
  const cover = x.cover ? `<img src="${esc(x.cover)}" loading="lazy" referrerpolicy="no-referrer" alt="${esc(x.t)}" onerror="this.style.display='none'">` : "";
  const dur = ciFmtDur(x.dur);
  return `<div class="ci-fav-card" data-frid="${esc(x.rid)}">
    <div class="ci-fav-thumb" style="${x.cover ? "" : ciPosterStyle(x.bv)}">${cover}<span>${x.cover ? "" : "🎬"}</span>${dur ? `<i>${esc(dur)}</i>` : ""}</div>
    <div class="ci-fav-body">
      <b title="${esc(x.t)}">${esc(x.t)}</b>
      <div class="ci-fav-meta">${esc(x.by || "某成员")} 收藏${x.at ? " · " + esc(ciDate(x.at)) : ""} · ${esc(x.bv)}${(x.page || 1) > 1 ? " · P" + (x.page || 1) : ""}</div>
      <div class="ci-fav-acts">
        <button type="button" class="ci-fav-add" data-ci-fav-add="${esc(x.rid)}" title="加入共享片单（不会自动播放）">＋ 加入片单</button>
        ${!x.cover ? `<button type="button" data-ci-fav-refetch="${esc(x.rid)}" title="重新抓取封面标题">🔄</button>` : ""}
        <button type="button" class="ci-fav-rm" data-ci-fav-rm="${esc(x.rid)}" title="从收藏移除">✕</button>
      </div>
    </div>
  </div>`;
}
function ciBindFavActions(root){
  if (!root) return;
  root.querySelectorAll("[data-ci-fav-add]").forEach(b => b.onclick = async () => {
    const f = (ciFav || []).find(x => String(x.rid) === String(b.dataset.ciFavAdd));
    if (!f) return;
    b.disabled = true;
    const row = await ciAddToList(f, {});
    b.disabled = false;
    if (row) toast("已从收藏加入片单，点「开始放映」才开场");
  });
  root.querySelectorAll("[data-ci-fav-rm]").forEach(b => b.onclick = async () => {
    if (b.disabled) return; b.disabled = true;
    await ciFavDel(b.dataset.ciFavRm);
  });
  root.querySelectorAll("[data-ci-fav-refetch]").forEach(b => b.onclick = async () => {
    const f = (ciFav || []).find(x => String(x.rid) === String(b.dataset.ciFavRefetch));
    if (!f) return;
    b.disabled = true; b.textContent = "…";
    ciMetaCache = {};
    const meta = await ciFetchMeta(f.bv, f.page || 1);
    if (meta){ if (meta.title) f.t = meta.title; if (meta.cover) f.cover = meta.cover; if (meta.dur) f.dur = meta.dur; await ciPersistFavRow(f); ciSend("fav", { action:"update", rid:f.rid }); ciPaintListSlots(); toast(meta.cover || meta.title ? "已更新封面与标题" : "这个视频暂时抓不到元数据"); }
    else { b.disabled = false; b.textContent = "🔄"; toast("抓取失败，可能是 B 站风控或网络限制，稍后再试"); }
  });
}
async function ciFavAddFromItem(item, opts){
  if (!me || !item || !item.bv) return null;
  opts = opts || {};
  const old = ciFavFind(item.bv, item.page);
  if (old){ if (!opts.silent) toast("已在收藏区：《" + old.t + "》"); return old; }
  const it = Object.assign({}, item);
  if (!it.cover || !it.dur){
    if (opts.onStatus) try{ opts.onStatus("正在抓取 B 站封面与标题…"); }catch(e){}
    const meta = await ciFetchMeta(it.bv, it.page || 1);
    if (meta){
      if (meta.title) it.t = meta.title;
      if (meta.cover) it.cover = meta.cover;
      if (meta.dur) it.dur = meta.dur;
      if (meta.author) it.a = meta.author;
    }
  }
  const payload = { bv:it.bv, page:it.page || 1, t:it.t || ("B站视频 · " + it.bv), a:it.a || "哔哩哔哩", cover:ciNormCover(it.cover || ""), dur:Math.max(0, Number(it.dur) || 0), by:me.username || "某成员", uid:String(me.id), at:Date.now() };
  let rid = "";
  try{
    const r = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_FAV_KIND, body:JSON.stringify(payload), status:"open" }).select("id"), 8000);
    if (r && r.error) throw r.error;
    rid = String((r && r.data && r.data[0] && r.data[0].id) || "");
  }catch(e){
    if (!opts.silent) toast("收藏失败，请稍后重试");
    return null;
  }
  if (!rid) rid = "local-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  ciListMut++;
  const row = Object.assign({ rid }, payload);
  if (!ciFavFind(row.bv, row.page)) ciFav.unshift(row);
  ciFavReady = true; ciFavBroken = false;
  ciSend("fav", { action:"add", rid, bv:row.bv });
  if (!opts.silent) toast(payload.cover ? "已收藏，封面与标题已抓取" : "已加入收藏区（暂未抓到封面，可点 🔄 重试）");
  ciPaintListSlots();
  return row;
}
async function ciFavDel(rid){
  if (!me || !rid) return false;
  const row = (ciFav || []).find(x => String(x.rid) === String(rid));
  if (!row) return false;
  const marker = { rid:String(row.rid), bv:row.bv, page:row.page || 1, by:me.username || "某成员", uid:String(me.id), at:Date.now() };
  ciListMut++;
  ciFavDelList.unshift(marker);
  ciFav = ciFav.filter(x => String(x.rid) !== String(rid));
  ciPaintListSlots();
  // 先落库再广播，避免别人收到广播后抢在落库前拉到旧收藏又出现
  let ok = false;
  for (let attempt = 0; attempt < 2 && !ok; attempt++){
    try{
      const r = await muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_FAV_DEL_KIND, body:JSON.stringify(marker), status:"open" }), 8000);
      if (!r || !r.error) ok = true;
    }catch(e){}
  }
  ciSend("fav", { action:"del", rid:marker.rid, bv:marker.bv, page:marker.page });
  toast("已从收藏移除");
  return true;
}
function ciListCardHtml(x){
  const mine = me && String(x.uid) === String(me.id);
  const cover = x.cover ? `<img src="${esc(x.cover)}" loading="lazy" referrerpolicy="no-referrer" alt="${esc(x.t)}" onerror="this.style.display='none'">` : "";
  const dur = ciFmtDur(x.dur);
  return `<div class="ci-card" data-rid="${esc(x.rid)}">
    <div class="ci-cover" style="${x.cover ? "" : ciPosterStyle(x.bv)}">${cover}<span>${x.cover ? "" : "🎬"}</span><b>${dur ? esc(dur) : ((x.page || 1) > 1 ? "P" + (x.page || 1) : "B站")}</b></div>
    <div class="ci-card-t"><b title="${esc(x.t)}">${esc(x.t)}</b><span>${esc(x.by || "某成员")} 添加${x.at ? " · " + esc(ciDate(x.at)) : ""} · ${esc(String(x.bv))}</span></div>
    <div class="ci-card-act"><button type="button" class="ci-play-item" data-rid="${esc(x.rid)}" title="由你开始放映，全场同步观看">▶ 开始放映</button><button type="button" class="ci-fav-btn" data-fav-add="${esc(x.rid)}" title="收藏（抓取封面标题）">☆</button><button type="button" class="ci-del-item" data-rid="${esc(x.rid)}" title="从片单删除（所有人可删）">✕</button></div>
  </div>`;
}
function ciBindListActions(root){
  if (!root) return;
  root.querySelectorAll(".ci-play-item").forEach(b => b.onclick = () => {
    const it = ciList.find(x => String(x.rid) === String(b.dataset.rid));
    if (it) ciStartShow(it, {});
  });
  root.querySelectorAll("[data-fav-add]").forEach(b => b.onclick = async () => {
    const it = ciList.find(x => String(x.rid) === String(b.dataset.favAdd));
    if (!it) return;
    b.disabled = true;
    await ciFavAddFromItem(it, {});
    b.disabled = false;
  });
  root.querySelectorAll(".ci-del-item").forEach(b => b.onclick = async () => {
    if (b.disabled) return; b.disabled = true;
    await ciListDel(b.dataset.rid);
  });
}
function ciPaintListSlots(){
  document.querySelectorAll("[data-ci-list-n]").forEach(el => { el.textContent = String((ciList || []).length); });
  document.querySelectorAll("[data-ci-fav-n]").forEach(el => { el.textContent = String((ciFav || []).length); });
  const lobby = document.getElementById("ciLobbyList");
  if (lobby){
    if (!ciListReady && !ciList.length) lobby.innerHTML = `<div class="ci-empty">片单同步中…</div>`;
    else if (!ciList.length) lobby.innerHTML = `<div class="ci-empty">片单还是空的，贴第一条 B 站链接加入吧（不会自动播放）。</div>`;
    else { lobby.innerHTML = ciList.slice(0, 6).map(ciListCardHtml).join(""); ciBindListActions(lobby); }
  }
  const lq = String(ciLibFilterQ || "").trim().toLowerCase();
  const listView = lq ? ciList.filter(x => ((x.t || "") + " " + (x.bv || "") + " " + (x.by || "")).toLowerCase().indexOf(lq) >= 0) : ciList;
  const lfN = document.getElementById("ciLibFilterN"); if (lfN) lfN.textContent = lq ? (listView.length + " / " + ciList.length + " 条") : "";
  const full = document.getElementById("ciLibList");
  if (full){
    if (ciListBroken && !ciListReady) full.innerHTML = `<div class="ci-empty">片单读取失败，请稍后重新进入本页再试。</div>`;
    else if (!ciList.length) full.innerHTML = `<div class="ci-empty">还没有影片，先贴一条 B 站链接加入片单吧。加入后不会自动播放，点「▶ 开始放映」才开场。</div>`;
    else if (!listView.length) full.innerHTML = `<div class="ci-empty">没有匹配「${esc(ciLibFilterQ)}」的影片。</div>`;
    else { full.innerHTML = listView.map(ciListCardHtml).join(""); ciBindListActions(full); }
  }
  const fq = String(ciFavFilterQ || "").trim().toLowerCase();
  const favView = fq ? ciFav.filter(x => ((x.t || "") + " " + (x.bv || "") + " " + (x.by || "")).toLowerCase().indexOf(fq) >= 0) : ciFav;
  const ffN = document.getElementById("ciFavFilterN"); if (ffN) ffN.textContent = fq ? (favView.length + " / " + ciFav.length + " 条") : "";
  const favGrid = document.getElementById("ciFavGrid");
  if (favGrid){
    if (ciFavBroken && !ciFavReady) favGrid.innerHTML = `<div class="ci-empty">收藏读取失败，请稍后重新进入本页再试。</div>`;
    else if (!ciFav.length) favGrid.innerHTML = `<div class="ci-empty">收藏区还是空的。贴一条 B 站链接收藏，自动抓取封面和标题；之后随时可加入片单。</div>`;
    else if (!favView.length) favGrid.innerHTML = `<div class="ci-empty">没有匹配「${esc(ciFavFilterQ)}」的收藏。</div>`;
    else { favGrid.innerHTML = favView.map(ciFavCardHtml).join(""); ciBindFavActions(favGrid); }
  }
  ciPaintSideList();
}

/* ---------- 实时弹幕 ---------- */
/* v55：影厅弹幕本机屏蔽 + 快捷表情 + 房间连接状态 */
let ciChatMuted = false;
try{ ciChatMuted = localStorage.getItem("ciChatMuted") === "1"; }catch(e){}
let ciChatNoEmoji = false;
try{ ciChatNoEmoji = localStorage.getItem("ciChatNoEmoji") === "1"; }catch(e){}
function ciChatIsEmojiOnly(text){
  const s = String(text || "");
  const stripped = s.replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, "").replace(/[\s\p{P}\p{S}]/gu, "");
  return stripped.length === 0;
}
function ciChatEmojiToggle(){
  ciChatNoEmoji = !ciChatNoEmoji;
  try{ localStorage.setItem("ciChatNoEmoji", ciChatNoEmoji ? "1" : "0"); }catch(e){}
  ciPaintChat();
  toast(ciChatNoEmoji ? "😵 已隐藏纯表情弹幕（文字弹幕保留）" : "😆 已恢复纯表情弹幕");
}
function ciChatMuteApply(){
  const btn = document.getElementById("ciChatMute");
  if (btn){ btn.textContent = ciChatMuted ? "💬 显示" : "🙈 屏蔽"; btn.classList.toggle("on", !!ciChatMuted); }
  ciPaintChat();
}
function ciChatMuteToggle(){
  ciChatMuted = !ciChatMuted;
  try{ localStorage.setItem("ciChatMuted", ciChatMuted ? "1" : "0"); }catch(e){}
  ciChatMuteApply();
  toast(ciChatMuted ? "🙈 已屏蔽本场弹幕（仅本机隐藏，可随时恢复）" : "💬 已恢复显示弹幕");
}
function ciQuickEmoji(em){
  const inp = document.getElementById("ciChatInput");
  if (!inp) return;
  inp.value = (inp.value || "") + em;
  try{ inp.focus(); }catch(e){}
}
let ciChatHistorySid = "";
async function ciChatLoadHistory(sid, force){
  sid = String(sid || "");
  if (!me || !sid || (!force && ciChatHistorySid === sid)) return false;
  try{
    const r = await muTimeout(sb.from("requests").select("id,user_id,body,created_at").eq("kind", CI_CHAT_KIND).order("created_at", { ascending:false }).limit(60), 8000);
    if (!r || r.error || !Array.isArray(r.data)) throw (r && r.error) || new Error("chat history fail");
    const live = ciLiveOf();
    if (!live || String(live.sid) !== sid) return false;
    const rows = r.data.slice().reverse();
    const map = new Map();
    rows.forEach(row => {
      let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
      if (!o || !o.mid || !o.text) return;
      if (o.sid && String(o.sid) !== sid) return;
      map.set(String(o.mid), { mid:String(o.mid), uid:String(o.uid || row.user_id || ""), name:o.name || "某成员", text:String(o.text).slice(0, 120), at:Number(o.at) || Date.parse(row.created_at) || Date.now() });
    });
    ciChat.forEach(x => map.set(String(x.mid), x));
    const merged = Array.from(map.values()).sort((a, b) => (a.at || 0) - (b.at || 0)).slice(-80);
    ciChat = merged;
    ciChatHistorySid = sid;
    ciPaintChat();
    return true;
  }catch(e){ return false; }
}
function ciHandleChat(m){
  if (!m || !m.mid || !m.text) return;
  if (!ciStageActive()) return;
  const liveC = (typeof ciLiveOf === "function") ? ciLiveOf() : null;
  if (liveC && m.sid && String(m.sid) !== String(liveC.sid)) return;
  if (ciChatMuted) return;
  if (ciChat.some(x => x.mid === String(m.mid))) return;
  ciChat.push({ mid:String(m.mid), uid:String(m.uid || ""), name:m.name || "某成员", text:String(m.text).slice(0, 120), at:Number(m.at) || Date.now() });
  if (ciChat.length > 80) ciChat = ciChat.slice(-80);
  ciChatUnread++;
  ciPaintChat();
}
function ciSendChat(text){
  if (!me) return;
  const t = String(text || "").trim().slice(0, 120);
  if (!t) return;
  if (ciChatMuted){ ciChatMuted = false; try{ localStorage.setItem("ciChatMuted", "0"); }catch(e){} }
  const live = (typeof ciLiveOf === "function") ? ciLiveOf() : null;
  const msg = { mid:String(me.id) + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 5), uid:String(me.id), sid:live ? String(live.sid) : "", name:me.username || "我", text:t, at:Date.now() };
  ciChat.push(msg);
  if (ciChat.length > 80) ciChat = ciChat.slice(-80);
  ciSend("chat", msg);
  ciPaintChat();
  // v54：弹幕落库，断线/收起重开/新成员加入时能补拉最近记录
  try{
    if (live) muTimeout(sb.from("requests").insert({ user_id:me.id, kind:CI_CHAT_KIND, body:JSON.stringify(msg), status:"open" }), 8000).catch(() => {});
  }catch(e){}
}
function ciPaintChat(){
  const list = document.getElementById("ciChatList"); if (!list) return;
  const cnt = document.getElementById("ciChatCnt");
  const muteBtn = document.getElementById("ciChatMute");
  if (muteBtn){ muteBtn.textContent = ciChatMuted ? "💬 显示" : "🙈 屏蔽"; muteBtn.classList.toggle("on", !!ciChatMuted); }
  const emojiBtn = document.getElementById("ciEmojiFilter");
  if (emojiBtn){ emojiBtn.textContent = ciChatNoEmoji ? "😵 表情已隐" : "😆 表情"; emojiBtn.classList.toggle("on", !!ciChatNoEmoji); }
  if (ciChatMuted){
    if (cnt) cnt.textContent = "已屏蔽";
    list.innerHTML = `<div class="ci-chat-muted-note">🙈 弹幕已屏蔽<br><small>仅本机隐藏，不影响其他人；点右上角「显示」恢复</small></div>`;
    return;
  }
  const visible = ciChat.filter(m => !ciChatNoEmoji || !ciChatIsEmojiOnly(m.text));
  if (cnt) cnt.textContent = visible.length + " 条" + (ciChatNoEmoji && visible.length !== ciChat.length ? ` / ${ciChat.length}` : "");
  if (!visible.length){ list.innerHTML = `<div class="ci-chat-empty">${ciChatNoEmoji ? "纯表情弹幕已隐藏<br>发一条文字弹幕，和大家一起看吧" : "影厅里还没有弹幕<br>发一条，和大家一起看吧"}</div>`; return; }
  const nearBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 80;
  list.innerHTML = visible.map(m => `<div class="ci-msg${me && String(m.uid) === String(me.id) ? " mine" : ""}"><b>${esc(m.name || "某成员")}</b><span>${esc(m.text)}</span></div>`).join("");
  if (nearBottom) list.scrollTop = list.scrollHeight;
}

/* ---------- 同步状态锚点与写入（任意成员都能控制） ---------- */
function ciTargetPos(st){
  if (!st) return 0;
  const base = Math.max(0, Number(st.pos) || 0);
  if (st.state === "pause") return base;
  if (ciAnchor && ciAnchor.sid === st.sid && Number(ciAnchor.rev) === Number(st.rev)){
    return Math.max(0, ciAnchor.pos + (Date.now() - ciAnchor.t) / 1000);
  }
  return Math.max(0, base + (Date.now() - (Number(st.at) || Date.now())) / 1000);
}
function ciEstPos(){ return ciTargetPos(ciLive); }
function ciWrite(st){
  const body = JSON.stringify(st);
  return (async () => {
    if (!me) return;
    if (ciLiveRowId){
      const r = await sb.from("requests").update({ body }).eq("id", ciLiveRowId);
      if (r && r.error) throw r.error;
      return;
    }
    const rr = await sb.from("requests").select("id").eq("kind", CI_LIVE_KIND).order("created_at", { ascending:false }).limit(1);
    if (rr && rr.error) throw rr.error;
    if (rr && rr.data && rr.data[0]) ciLiveRowId = rr.data[0].id;
    if (ciLiveRowId){
      const ur = await sb.from("requests").update({ body }).eq("id", ciLiveRowId);
      if (ur && ur.error) throw ur.error;
    } else {
      const ir = await sb.from("requests").insert({ user_id:me.id, kind:CI_LIVE_KIND, body, status:"open" }).select("id");
      if (ir && ir.error) throw ir.error;
      if (ir && ir.data && ir.data[0]) ciLiveRowId = ir.data[0].id;
    }
  })();
}
function ciPublish(state, pos, extra){
  const base = ciLive;
  if (!me || !base || !base.bv) return null;
  const sid = base.sid || ciSid;
  if (!sid) return null;
  ciRev = Math.max(Date.now(), ciRev + 1, Number(base.rev || 0) + 1);
  const ownerUid = String(base.ownerUid || base.uid || me.id);
  const ownerBy = base.ownerBy || base.by || me.username || "某成员";
  const st = Object.assign({
    sid:sid, rev:ciRev, state:state, bv:base.bv, page:base.page || 1, rid:base.rid || "",
    t:base.t || ("B站视频 · " + base.bv), a:base.a || "哔哩哔哩", cover:base.cover || "", dur:Math.max(0, Number(base.dur) || 0),
    pos:Math.max(0, Number(pos) || 0), at:Date.now(), by:me.username || "某成员", ctrlBy:me.username || "某成员",
    uid:ownerUid, ownerUid:ownerUid, ownerBy:ownerBy, ctrlUid:String(me.id)
  }, extra || {});
  ciLive = st; ciLiveLastBody = st.sid + "|" + st.rev;
  ciAnchor = { sid:st.sid, rev:st.rev, pos:st.pos, t:Date.now() };
  ciBroadcastLive(st); ciTrack(true); ciPaintNow();
  try{ ciRenderGlobalBar(); }catch(e){}
  if (ciStageActive() && st.state !== "stop") ciStagePaint(st, true, { force: !!(extra && (extra.seek || extra.forceResync)) });
  ciPubChain = ciPubChain.then(async () => {
    if (!me) return;
    try{
      await muTimeout(ciWrite(st), 9000);
    }catch(e){
      ciLiveRowId = 0;
      if (ciLive && ciLive.sid === st.sid && ciLive.rev === st.rev){
        try{
          await new Promise(res => setTimeout(res, 600));
          if (me && ciLive && ciLive.sid === st.sid && ciLive.rev === st.rev) await muTimeout(ciWrite(st), 9000);
        }catch(e2){ ciLiveRowId = 0; }
      }
    }
  }).catch(() => { ciLiveRowId = 0; });
  return st;
}
function ciStartShow(item, opts){
  if (!me) return toast("请先登录");
  if (!item || !item.bv) return;
  opts = opts || {};
  ciRole = "lead"; ciFollow = true;
  ciSid = String(me.id) + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
  ciClosedSid = ""; ciBlocked = false; ciNotifiedSid = ciSid; ciSeenSid = ciSid; ciFinishingSid = "";
  ciRev = Math.max(Date.now(), ciRev + 1);
  const page = Math.max(1, parseInt(item.page, 10) || 1);
  const by = me.username || "某成员";
  const startPos = Math.max(0, Number(opts.pos) || 0);
  const st = {
    sid:ciSid, rev:ciRev, state:"play", bv:item.bv, page:page, rid:item.rid || "",
    t:item.t || ("B站视频 · " + item.bv), a:item.a || "哔哩哔哩", cover:ciNormCover(item.cover || ""), dur:Math.max(0, Number(item.dur) || 0),
    pos:startPos, at:Date.now(), by:by, ctrlBy:by, uid:String(me.id), ownerUid:String(me.id), ownerBy:by, ctrlUid:String(me.id)
  };
  ciLive = st; ciLiveLastBody = st.sid + "|" + st.rev;
  ciAnchor = { sid:st.sid, rev:st.rev, pos:startPos, t:Date.now() };
  ciChat = []; ciChatUnread = 0; ciChatHistorySid = "";
  try{ localStorage.removeItem("ciLastWatch"); }catch(e){}
  // 有人开始放视频：本机音乐立刻停；若本机是音乐发起人，同时广播停止，让所有人的音乐一起结束
  ciStopMusicForCinema(st);
  ciOpenStage(st, true, { force:true });
  ciPublish("play", startPos);
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  setTimeout(() => { try{ const s = document.getElementById("ciInlineSlot"); if (s && s.classList.contains("on")) s.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){} }, 40);
  toast((startPos > 0 ? ("▶ 从 " + ciFmtClock(startPos) + " 继续放映：" ) : "🎬 开始放映：") + "《" + st.t + "》" + (startPos > 0 ? "" : " · 全场同步开始 · 音乐已自动暂停"));
  if (!st.dur || !st.cover){
    ciHydrateItem(st, "live").then(() => {
      const lv = ciLiveOf();
      if (!lv || lv.sid !== st.sid) return;
      if (lv.cover || lv.dur){
        lv.cover = lv.cover || st.cover; lv.dur = lv.dur || st.dur;
        ciLive = lv;
        try{ ciWrite(lv); }catch(e){}
        ciBroadcastLive(lv);
        if (ciStageActive()) ciStagePaint(lv, true, {});
        ciGlobalTick();
      }
    }).catch(() => {});
  }
}
function ciControl(kind, value){
  const live = ciLiveOf();
  if (!me || !live) return;
  if (!ciSid) ciSid = live.sid;
  if (kind === "pause"){
    if (live.state === "pause") return;
    ciPublish("pause", ciEstPos(), {});
    toast("⏸ 已暂停，全场同步");
  } else if (kind === "play"){
    if (live.state !== "pause") return;
    const pos = Math.max(0, Number(live.pos) || 0);
    ciPublish("play", pos, { forceResync:true });
    toast("▶ 继续放映，全场同步");
  } else if (kind === "seek"){
    const p = Math.max(0, Number(value) || 0);
    ciPublish(live.state === "pause" ? "pause" : "play", p, { seek:true, forceResync:true });
    toast("已跳转到 " + ciFmtClock(p) + "，全场同步");
  } else if (kind === "recal"){
    ciPublish(live.state === "pause" ? "pause" : "play", ciEstPos(), { seek:true, forceResync:true });
    toast("🔁 已校准全场进度");
  }
}
function ciPauseShow(){ ciControl("pause"); }
function ciResumeShow(){ ciControl("play"); }
function ciRecalibrateShow(){ ciControl("recal"); }
function ciEndShow(auto){
  const live = ciLiveOf();
  if (!me || !live) return;
  const sid = live.sid;
  if (auto){
    if (ciFinishingSid === sid) return;
    ciFinishingSid = sid;
  }
  const endPos = ciEstPos();
  ciSid = sid;
  if (auto) ciRemovePlaylistForLive(live, true).catch(() => {});
  else ciSaveWatch(live, endPos);
  ciPublish("stop", 0, { auto:!!auto });
  ciClosedSid = sid;
  ciLive = null; ciRole = "idle"; ciSid = "";
  ciAnchor = { sid:"", rev:0, pos:0, t:0 };
  ciStageCloseUi();
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  try{ if (typeof ciPaintResume === "function") ciPaintResume(); }catch(e){}
  try{ if (typeof muLiveRenderBanner === "function") muLiveRenderBanner(); }catch(e){}
  if (auto){
    ciClearWatch(live.bv, live.page);
    ciListRemoveLocalBy(live, null);
  }
  toast(auto ? "🎬 放映结束，已自动从片单移除" : "放映结束");
  if (auto && ciAutoNextOn()){
    setTimeout(() => {
      if (!me || ciLiveOf()) return;
      const next = (ciList || [])[0];
      if (next){ toast("⏭ 自动连播下一部：《" + (next.t || next.bv) + "》"); ciStartShow(next, {}); }
    }, 420);
  }
}
function ciLeaveShow(){
  if (ciRole === "follow"){
    ciFollow = false;
    ciRole = "idle";
  }
  // 发起人/观看者收起画面都不结束放映；发起人身份保留，只是把播放器收起来
  ciStageCloseUi();
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  try{ if (typeof ciPaintResume === "function") ciPaintResume(); }catch(e){}
  toast("已收起播放画面，可在顶部横幅或「现在放映」重新进入；放映仍在继续");
}
function ciJoinShow(){
  const live = ciLiveOf();
  if (!me || !live){ ciPoll(); return toast("当前没有正在进行的放映"); }
  ciFollow = true; ciBlocked = false;
  if (!ciSid) ciSid = live.sid;
  const owner = String(live.ownerUid || live.uid) === String(me.id);
  ciRole = owner ? "lead" : "follow";
  if (tab !== "cinema"){
    goTab("cinema");
    setTimeout(() => { const l = ciLiveOf(); if (l) ciJoinShow(); else { ciPaintNow(); } }, 70);
    return;
  }
  const h = document.getElementById("ciStage");
  const already = !!(h && h.classList.contains("on") && ciUiSid === String(live.sid));
  if (already){ ciPositionStage(); }
  else ciOpenStage(live, owner, { force:true });
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  setTimeout(() => { try{ const s = document.getElementById("ciInlineSlot"); if (s && s.classList.contains("on")) s.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){} }, 40);
}
function ciNextItem(){
  const cur = ciLiveOf();
  if (!cur) return;
  let idx = (ciList || []).findIndex(x => x.bv === cur.bv && (x.page || 1) === (cur.page || 1));
  let next = null;
  if (ciList && ciList.length > 1) next = ciList[(idx + 1 + ciList.length) % ciList.length];
  if (!next || (next.bv === cur.bv && (next.page || 1) === (cur.page || 1))){
    if (idx < 0 && ciList.length) next = ciList[0]; else { toast("片单里只有这一部，先加点别的吧"); return; }
  }
  ciStartShow(next, {});
}

/* ---------- 放映厅舞台 UI ---------- */
function ciToggleFullscreen(){
  const el = document.querySelector("#ciStage .ci-theater") || document.getElementById("ciStage");
  if (!el) return;
  try{
    if (document.fullscreenElement || document.webkitFullscreenElement){
      const ex = document.exitFullscreen || document.webkitExitFullscreen;
      if (ex) ex.call(document);
    } else {
      const rq = el.requestFullscreen || el.webkitRequestFullscreen;
      if (rq){ const p = rq.call(el); if (p && p.catch) p.catch(() => toast("全屏被浏览器拦截了")); }
      else toast("当前浏览器不支持全屏");
    }
  }catch(e){ toast("全屏切换失败"); }
}
function ciHookKeys(){
  if (ciKeysHooked) return;
  ciKeysHooked = true;
  window.addEventListener("keydown", (e) => {
    if (!ciStageActive() || !me) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target || {};
    const tag = String(t.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || t.isContentEditable) return;
    const live = ciLiveOf();
    if (!live) return;
    if (e.code === "Space"){ e.preventDefault(); if (live.state === "pause") ciResumeShow(); else ciPauseShow(); }
    else if (e.key === "ArrowLeft"){ e.preventDefault(); ciControl("seek", Math.max(0, ciEstPos() - 10)); }
    else if (e.key === "ArrowRight"){ e.preventDefault(); ciControl("seek", ciEstPos() + 10); }
    else if (e.key === "f" || e.key === "F"){ e.preventDefault(); ciToggleFullscreen(); }
    else if (e.key === "n" || e.key === "N"){ e.preventDefault(); ciNextItem(); }
  });
}
function ciStageActive(){ const h = document.getElementById("ciStage"); return !!(h && h.classList.contains("on")); }
function ciStageEl(){ let h = document.getElementById("ciStage"); if (!h){ h = document.createElement("div"); h.id = "ciStage"; h.className = "ci-stage"; document.body.appendChild(h); } return h; }
function ciFrameBlank(frame){
  if (!frame) return;
  frame.dataset.src = "about:blank"; frame.dataset.loaded = "";
  try{ frame.onload = null; frame.src = "about:blank"; }catch(e){}
  try{ ciFailShow(false); }catch(e){}
  const w = document.getElementById("ciWaitMask"); if (w) w.classList.remove("on");
}
/* v55：播放器加载失败占位（超时/错误时给重试、切换引擎、去原页） */
function ciFailShow(on){
  const el = document.getElementById("ciLoadFail"); if (!el) return;
  el.classList.toggle("on", !!on);
  if (on){ const w = document.getElementById("ciWaitMask"); if (w) w.classList.remove("on"); }
}
function ciFailRetry(){
  const lv = ciLiveOf(); if (!lv) return;
  ciFailShow(false);
  const frame = document.getElementById("ciFrame");
  if (frame){ frame.dataset.src = ""; frame.dataset.loaded = ""; try{ frame.src = "about:blank"; }catch(e){} }
  ciLoadFrame(ciTargetPos(lv), true);
}
function ciLoadFrame(pos, showWait){
  const frame = document.getElementById("ciFrame"); if (!frame) return;
  try{ ciFailShow(false); }catch(e){}
  const src = ciEmbed(ciUiBv, ciUiPage, pos);
  frame.dataset.src = src; frame.dataset.loaded = "";
  const wait = document.getElementById("ciWaitMask");
  if (wait){ if (showWait && !ciUiPaused) wait.classList.add("on"); else wait.classList.remove("on"); }
  clearTimeout(ciUiLoadTimer);
  frame.onload = function(){
    if (frame.dataset.src !== src) return;
    frame.dataset.loaded = "1";
    try{ ciFailShow(false); }catch(e){}
    if (!ciUiPaused){ const w = document.getElementById("ciWaitMask"); if (w) w.classList.remove("on"); }
  };
  try{ frame.src = src; }catch(e){}
  ciUiLoadTimer = setTimeout(() => {
    if (frame.dataset.src === src && !frame.dataset.loaded && !ciUiPaused){
      const w = document.getElementById("ciWaitMask"); if (w) w.classList.remove("on");
      try{ ciFailShow(true); }catch(e){}
    }
  }, 9500);
}
function ciStageTick(){
  if (!ciStageActive()) return;
  const live = ciLiveOf();
  if (!live) return;
  const connEl = document.getElementById("ciStageConn");
  if (connEl){
    const ok = !!(typeof ciChannelReady !== "undefined" && ciChannelReady && ciChannel && ciChannel.state === "joined");
    const tx = ok ? "● 同步在线" : "◌ 正在重连…";
    if (connEl.textContent !== tx) connEl.textContent = tx;
    connEl.classList.toggle("off", !ok);
  }
  const pos = ciTargetPos(live);
  const el = document.getElementById("ciClock");
  if (el) el.textContent = ciFmtClock(pos);
  const slider = document.getElementById("ciSeek");
  if (slider && document.activeElement !== slider){
    const max = Math.max(1, Math.round(Number(live.dur) || 3600));
    slider.max = String(max);
    slider.value = String(Math.min(max, Math.round(pos)));
    const lab = document.getElementById("ciSeekT");
    if (lab) lab.textContent = ciFmtClock(pos) + " / " + (live.dur ? ciFmtClock(live.dur) : "时长未知");
  }
  const sub = document.getElementById("ciStageSub");
  if (sub){
    const p = live.page || 1;
    sub.textContent = (live.ownerBy || live.by || "某成员") + " 发起 · 由 " + (live.ctrlBy || live.by || "某成员") + " 控制 · " + (live.state === "pause" ? "暂停中" : "同步放映中") + (p > 1 ? " · P" + p : "") + " · " + (biliEngine === "hd" ? "720P 画面（仅静音）" : "可调音量（360P）");
  }
  if (live.state === "play" && pos > 1 && Date.now() - ciWatchLast > 1200 && !(live.dur > 0 && pos >= live.dur - 0.6)){
    ciWatchLast = Date.now();
    ciSaveWatch(live, pos);
  }
  if (live.state === "play" && live.dur > 0 && pos >= live.dur - 0.25){
    ciEndShow(true);
  }
}
function ciStageTickStart(){ if (ciStageTickT) return; ciStageTickT = setInterval(ciStageTick, 500); }
function ciStageTickStop(){ if (ciStageTickT){ clearInterval(ciStageTickT); ciStageTickT = null; } }
function ciStageCloseUi(){
  const h = document.getElementById("ciStage");
  if (h){ h.classList.remove("on", "ci-inline", "ci-dock"); h.innerHTML = ""; h.removeAttribute("data-sid"); h.removeAttribute("data-bv"); h.removeAttribute("data-page"); h.removeAttribute("data-mode"); h.style.left = ""; h.style.top = ""; h.style.width = ""; h.style.right = ""; h.style.bottom = ""; }
  document.documentElement.classList.remove("ci-lock");
  const slot = document.getElementById("ciInlineSlot"); if (slot){ slot.classList.remove("on"); slot.style.height = ""; }
  ciStageTickStop();
  ciUiSid = ""; ciUiBv = ""; ciUiPage = 0; ciUiPaused = false; ciUiHost = false;
  clearTimeout(ciUiLoadTimer); ciUiLoadTimer = null;
  try{ ciRenderGlobalBar(); }catch(e){}
}
function ciBindStageControls(host){
  const ctl = document.getElementById("ciCtl"); if (!ctl) return;
  const live = ciLiveOf(); if (!live) return;
  const state = live.state || "play";
  const pos = Math.round(ciTargetPos(live));
  const max = Math.max(1, Math.round(Number(live.dur) || 3600));
  ctl.innerHTML = `<div class="ci-ctl-row">
      <span class="ci-clock" id="ciClock">${ciFmtClock(pos)}</span>
      ${state === "pause" ? `<button type="button" class="ci-btn go" id="ciCtlResume">▶ 继续放映</button>` : `<button type="button" class="ci-btn" id="ciCtlPause">⏸ 暂停全场</button>`}
      <button type="button" class="ci-btn" id="ciCtlBack10" title="全场后退 10 秒">⏪ 10s</button>
      <button type="button" class="ci-btn" id="ciCtlFwd10" title="全场前进 10 秒">⏩ 10s</button>
      <div class="ci-seek"><input type="range" id="ciSeek" min="0" max="${max}" step="1" value="${Math.min(max, pos)}" aria-label="全场进度"><span class="ci-seek-t" id="ciSeekT">${ciFmtClock(pos)} / ${live.dur ? ciFmtClock(live.dur) : "时长未知"}</span></div>
      <button type="button" class="ci-btn" id="ciCtlRecal" title="把所有人重新对齐到当前进度">🔁 校准</button>
      <button type="button" class="ci-btn" id="ciCtlNext" title="下一部（N）">⏭ 下一部</button>
      <button type="button" class="ci-btn" id="ciCtlFull" title="全屏放映（F）">⛶ 全屏</button>
      <span class="ci-engine-seg" role="group" aria-label="B站播放引擎"><button type="button" class="ci-engine-b${biliEngine==='vol'?' on':''}" data-ci-engine="vol" title="可调音量：官方外链播放器（音源 192K，画面 360P）">🔊 <i>可调音量</i></button><button type="button" class="ci-engine-b${biliEngine==='hd'?' on':''}" data-ci-engine="hd" title="720P 高清：免登录 720P 画面（移动源仅静音/系统音量）">🖼 <i>720P</i></button></span>
      <button type="button" class="ci-btn danger" id="ciCtlEnd">■ 结束放映</button>
    </div>
    <div class="ci-ctl-row ci-ctl-tips"><span class="ci-ctl-tip">👑 ${esc(live.ownerBy || live.by || "某成员")} 发起 · 由 ${esc(live.ctrlBy || live.by || "某成员")} 控制 · 任何人都能暂停 / 调进度，全场实时同步；放完自动移出片单</span><label class="ci-auto-ck" title="放完当前视频后自动接着放映片单下一部"><input type="checkbox" id="ciCtlAuto" ${ciAutoNextOn() ? "checked" : ""}> 自动连播</label></div>`;
  const bP = document.getElementById("ciCtlPause"); if (bP) bP.onclick = () => ciPauseShow();
  const bR = document.getElementById("ciCtlResume"); if (bR) bR.onclick = () => ciResumeShow();
  const bC = document.getElementById("ciCtlRecal"); if (bC) bC.onclick = () => ciRecalibrateShow();
  const bN = document.getElementById("ciCtlNext"); if (bN) bN.onclick = () => ciNextItem();
  const bE = document.getElementById("ciCtlEnd"); if (bE) bE.onclick = () => ciEndShow(false);
  const bFull = document.getElementById("ciCtlFull"); if (bFull) bFull.onclick = () => ciToggleFullscreen();
  ctl.querySelectorAll("[data-ci-engine]").forEach(b => b.onclick = () => { if (biliEngine !== b.dataset.ciEngine) biliEngineSet(b.dataset.ciEngine); });
  const ack = document.getElementById("ciCtlAuto"); if (ack) ack.onchange = () => {
    try{ localStorage.setItem("ciAutoNext", ack.checked ? "1" : "0"); }catch(e){}
    toast(ack.checked ? "▶ 自动连播已开启：放完自动接片单下一部" : "自动连播已关闭");
    const lk = document.getElementById("ciAutoNext"); if (lk) lk.checked = ack.checked;
  };
  const bB = document.getElementById("ciCtlBack10"); if (bB) bB.onclick = () => ciControl("seek", Math.max(0, ciEstPos() - 10));
  const bF = document.getElementById("ciCtlFwd10"); if (bF) bF.onclick = () => ciControl("seek", ciEstPos() + 10);
  const sk = document.getElementById("ciSeek");
  if (sk){
    sk.oninput = () => { const lab = document.getElementById("ciSeekT"); if (lab) lab.textContent = ciFmtClock(Number(sk.value)) + " / " + (live.dur ? ciFmtClock(live.dur) : "时长未知"); };
    sk.onchange = () => ciControl("seek", Number(sk.value) || 0);
  }
}
function ciStagePaint(st, host, opts){
  if (!st || st.state === "stop" || !ciStageActive()) return;
  opts = opts || {};
  const h = document.getElementById("ciStage"); if (!h) return;
  ciUiHost = !!host;
  const page = Math.max(1, parseInt(st.page, 10) || 1);
  h.dataset.bv = String(st.bv); h.dataset.page = String(page);
  const ti = document.getElementById("ciStageTitle"); if (ti) ti.textContent = st.t || ("B站视频 · " + st.bv);
  const org = document.getElementById("ciStageOrigin"); if (org) org.href = ciOpenUrl(st.bv, page);
  const fo0 = document.getElementById("ciFailOrigin"); if (fo0) fo0.href = ciOpenUrl(st.bv, page);
  const changed = ciUiSid !== String(st.sid) || ciUiBv !== String(st.bv) || ciUiPage !== page;
  ciUiSid = String(st.sid); ciUiBv = String(st.bv); ciUiPage = page;
  const frame = document.getElementById("ciFrame");
  const pausedMask = document.getElementById("ciPausedMask");
  const waitMask = document.getElementById("ciWaitMask");
  if (st.state === "pause"){
    if (!ciUiPaused || changed || opts.force){
      ciUiPaused = true;
      ciFrameBlank(frame);
      if (pausedMask) pausedMask.classList.add("on");
      if (waitMask) waitMask.classList.remove("on");
      try{ ciFailShow(false); }catch(e){}
      const byEl = document.getElementById("ciPausedBy");
      if (byEl) byEl.textContent = (st.ctrlBy || st.by || "某成员") + " 暂停了全场 · 任何人点下方「继续放映」即可恢复（当前 " + ciFmtClock(ciTargetPos(st)) + "）";
    }
  } else {
    const wasPaused = ciUiPaused;
    ciUiPaused = false;
    if (pausedMask) pausedMask.classList.remove("on");
    const srcNow = frame ? (frame.dataset.src || "") : "";
    const need = wasPaused || changed || opts.force || opts.seek || !srcNow || srcNow === "about:blank";
    if (need) ciLoadFrame(ciTargetPos(st), true);
    else if (waitMask) waitMask.classList.remove("on");
  }
  ciRenderOnline();
  ciBindStageControls(host);
  ciPaintChat();
  ciPaintSideList();
  ciPositionStage();
  ciStageTick();
}
function ciOpenStage(st, host, opts){
  if (!st || !st.bv || st.state === "stop" || !me) return;
  const h = ciStageEl();
  const same = !!(h.classList.contains("on") && h.dataset.bv === String(st.bv) && Number(h.dataset.page || 1) === Math.max(1, parseInt(st.page, 10) || 1) && h.dataset.sid === String(st.sid));
  if (!same){
    ciUiSid = ""; ciUiBv = ""; ciUiPage = 0; ciUiPaused = false;
    ciChat = []; ciChatUnread = 0; ciChatHistorySid = "";
    h.dataset.sid = String(st.sid); h.dataset.bv = String(st.bv);
    h.innerHTML = `<div class="ci-theater">
      <div class="ci-theater-bar">
        <span class="ci-live-tag"><i></i>LIVE</span>
        <div class="ci-theater-tt"><b id="ciStageTitle"></b><span id="ciStageSub"></span></div>
        <span class="ci-stage-online" id="ciStageOnline"></span>
        <button type="button" class="ci-stage-share" id="ciStageShare" title="复制放映厅链接，好友点开自动加入">🔗 分享</button>
        <button type="button" class="ci-stage-reload" id="ciStageReload" title="重新加载播放器（不影响房间同步）">🔄 重载</button>
        <a class="ci-stage-origin" id="ciStageOrigin" target="_blank" rel="noopener" title="去 B 站原页看 1080P / 4K（登录账号）">原页高清 ↗</a>
        <button type="button" class="ci-stage-x" id="ciStageX" title="收起播放画面（放映继续，可随时从顶部横幅重新进入）">✕</button>
      </div>
      <div class="ci-theater-body">
        <div class="ci-screen-wrap">
          <div class="ci-screen">
            <iframe id="ciFrame" class="ci-frame" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen frameborder="0" scrolling="no" referrerpolicy="no-referrer-when-downgrade" title="B 站一起看播放器"></iframe>
            <div class="ci-mask ci-wait" id="ciWaitMask"><span class="ci-spin"></span>正在接入 B 站放映机…<small>首次加载稍等几秒；若未自动播放，点一下画面</small></div>
            <div class="ci-mask ci-paused" id="ciPausedMask"><b>⏸ 全场已暂停</b><span id="ciPausedBy">等待任何人继续放映…</span></div>
            <div class="ci-mask ci-fail" id="ciLoadFail"><b>⏳ 播放器加载有点慢</b><span>可能被网络或浏览器插件拦住了：可以重新加载、切换引擎，或直接去 B 站原页看</span><div class="ci-fail-acts"><button type="button" id="ciFailRetry">🔄 重新加载</button><button type="button" id="ciFailEngine">切换引擎</button><a id="ciFailOrigin" href="#" target="_blank" rel="noopener">去原页看 ↗</a></div></div>
          </div>
          <div class="ci-ctl" id="ciCtl"></div>
        </div>
        <aside class="ci-side">
          <div class="ci-side-hd"><b>💬 影厅弹幕 <i class="ci-conn" id="ciStageConn">● 同步在线</i></b><span id="ciChatCnt">0 条</span><button type="button" class="ci-chat-emoji-filter" id="ciEmojiFilter" title="只隐藏纯表情弹幕，文字弹幕保留">😆 表情</button><button type="button" class="ci-chat-mute" id="ciChatMute" title="本机屏蔽 / 显示弹幕">🙈 屏蔽</button></div>
          <div class="ci-chat-list" id="ciChatList"></div>
          <div class="ci-emoji-row" id="ciEmojiRow"><button type="button" data-ci-emoji="😂">😂</button><button type="button" data-ci-emoji="😭">😭</button><button type="button" data-ci-emoji="😍">😍</button><button type="button" data-ci-emoji="🔥">🔥</button><button type="button" data-ci-emoji="👍">👍</button><button type="button" data-ci-emoji="❤️">❤️</button><button type="button" data-ci-emoji="🎉">🎉</button><button type="button" data-ci-emoji="👀">👀</button></div>
          <form class="ci-chat-form" id="ciChatForm"><input id="ciChatInput" maxlength="80" placeholder="发条弹幕，和大家一起看…" autocomplete="off"><button type="submit">发送</button></form>
          <div class="ci-side-q"><div class="ci-side-qh"><b>放映片单 · 点选开始放映</b></div><div class="ci-side-list" id="ciSideList"></div></div>
        </aside>
      </div>
    </div>`;
    h.classList.add("on");
    const x = document.getElementById("ciStageX");
    if (x) x.onclick = () => ciLeaveShow();
    const ssh = document.getElementById("ciStageShare");
    if (ssh) ssh.onclick = () => xzShareRoom("cinema");
    const srl = document.getElementById("ciStageReload");
    if (srl) srl.onclick = () => { try{ ciFailRetry(); }catch(e){} };
    const cm = document.getElementById("ciChatMute");
    if (cm) cm.onclick = () => ciChatMuteToggle();
    const ef = document.getElementById("ciEmojiFilter");
    if (ef) ef.onclick = () => ciChatEmojiToggle();
    const emoRow = document.getElementById("ciEmojiRow");
    if (emoRow) emoRow.querySelectorAll("[data-ci-emoji]").forEach(b => { b.onclick = () => ciQuickEmoji(b.dataset.ciEmoji); });
    const fr = document.getElementById("ciFailRetry");
    if (fr) fr.onclick = () => ciFailRetry();
    const fe = document.getElementById("ciFailEngine");
    if (fe) fe.onclick = () => { try{ biliEngineSet(biliEngine === "hd" ? "vol" : "hd"); }catch(e){} };
    const form = document.getElementById("ciChatForm");
    if (form) form.onsubmit = (e) => { e.preventDefault(); const inp = document.getElementById("ciChatInput"); if (inp){ ciSendChat(inp.value); inp.value = ""; } };
    ciStagePaint(st, host, Object.assign({ force:true }, opts || {}));
    try{ ciChatMuteApply(); }catch(e){}
    try{ ciChatLoadHistory(st.sid); }catch(e){}
  } else {
    h.dataset.sid = String(st.sid);
    h.dataset.bv = String(st.bv);
    ciStagePaint(st, host, opts || {});
  }
  ciHookKeys();
  ciStageTickStart();
  ciStageTick();
  ciPositionStage();
  ciRenderGlobalBar();
}
function ciPaintSideList(){
  const el = document.getElementById("ciSideList"); if (!el) return;
  const cur = ciLiveOf();
  let rows = (ciList || []).slice(0, 8);
  if (!rows.length && cur) rows = [{ rid:"cur", bv:cur.bv, page:cur.page, t:cur.t, by:cur.by }];
  if (!rows.length){ el.innerHTML = `<div class="ci-side-empty">片单里还没有影片</div>`; return; }
  el.innerHTML = rows.map(x => `<button type="button" class="ci-side-item${cur && cur.bv === x.bv && (cur.page || 1) === (x.page || 1) ? " on" : ""}" data-ci-side="${esc(x.rid || "")}"><span>${cur && cur.bv === x.bv && (cur.page || 1) === (x.page || 1) ? "▶" : "🎬"}</span><b>${esc(x.t || ("B站视频 · " + x.bv))}</b></button>`).join("");
  el.querySelectorAll("[data-ci-side]").forEach(b => b.onclick = () => {
    const it = (ciList || []).find(x => String(x.rid) === String(b.dataset.ciSide)) || (cur ? { bv:cur.bv, page:cur.page, t:cur.t } : null);
    if (it) ciStartShow(it, {});
  });
}

/* ---------- 放映厅页 / 片单页 / 收藏页 ---------- */
function ciPaintNow(){
  const box = document.getElementById("ciNowBox"); if (!box) return;
  const on = ciRenderOnline();
  const live = ciLiveOf();
  if (!live){
    box.innerHTML = `<div class="ci-now-empty"><div class="ci-now-ico">🎞</div><div><b>现在没有正在进行的放映</b><span>先把想看的 B 站视频加入片单（不会自动播放）；片单里有人点「▶ 开始放映」后，全场同步开始，这里会直接内嵌播放，不用离开当前页面。</span></div></div>`;
    try{ ciRenderGlobalBar(); }catch(err){}
    return;
  }
  const owner = String(live.ownerUid || live.uid) === String(me.id);
  const watching = on.watching || 1;
  const dur = ciFmtDur(live.dur);
  box.innerHTML = `<div class="ci-now-live">
    <div class="ci-now-poster" style="${live.cover ? "" : ciPosterStyle(live.bv)}">${live.cover ? `<img src="${esc(live.cover)}" referrerpolicy="no-referrer" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'"><i style="position:relative;z-index:2">${live.state === "pause" ? "⏸ PAUSE" : "● LIVE"}</i>` : `<span>🎬</span><i>${live.state === "pause" ? "⏸ PAUSE" : "● LIVE"}</i>`}</div>
    <div class="ci-now-t">
      <span class="ci-now-kicker">${owner ? "你发起的放映" : "正在放映"} · ${esc(live.ownerBy || live.by || userName(live.uid) || "某成员")} 发起${live.ctrlBy && live.ctrlBy !== live.ownerBy ? " · 由 " + esc(live.ctrlBy) + " 控制" : ""}</span>
      <b title="${esc(live.t)}">${esc(live.t || "B站视频")}</b>
      <span>${esc(live.bv)}${(live.page || 1) > 1 ? " · P" + (live.page || 1) : ""}${dur ? " · " + esc(dur) : ""} · ${live.state === "pause" ? "已暂停" : "同步播放中"} · <i data-ci-watch-n>${watching}</i> 人正在看</span>
      <div class="ci-now-people">${(on.watchers || []).slice(0, 10).map(p => `<button type="button" class="ci-person-btn" data-ci-uid="${esc(p.uid || "")}" data-ci-name="${esc(p.name || "成员")}" title="查看 ${esc(p.name || "成员")} 的主页"><i style="background:${colorOf((p.name || "某").slice(0, 1))}">${esc((p.name || "某").slice(0, 1))}</i>${esc(p.name || "成员")}</button>`).join("")}</div>
    </div>
    <div class="ci-now-acts">
      <button type="button" class="ci-now-join" id="ciNowJoin">${(ciStageActive() && ciUiSid === String(live.sid)) ? "放映画面已展开 ✓" : "进入一起看 · 同页播放"}</button>
      <button type="button" class="ci-now-share" id="ciNowShare">🔗 分享房间</button>
      <button type="button" class="ci-now-end" id="ciNowEnd">■ 结束放映</button>
    </div>
  </div>`;
  const j = document.getElementById("ciNowJoin");
  if (j) j.onclick = () => ciJoinShow();
  const nsh = document.getElementById("ciNowShare"); if (nsh) nsh.onclick = () => xzShareRoom("cinema");
  const e = document.getElementById("ciNowEnd"); if (e) e.onclick = () => ciEndShow(false);
  box.querySelectorAll("[data-ci-uid]").forEach(b => {
    b.onclick = () => { try{ openMember({ id:b.dataset.ciUid, username:b.dataset.ciName || "成员" }); }catch(err){ toast("成员主页暂时打不开"); } };
  });
  try{ ciRenderGlobalBar(); }catch(err){}
}
function renderCinema(){
  const m = $("#main"); if (!m) return;
  if (me){ ciStart(); try{ ciListFetch(); }catch(e){} }
  m.innerHTML = `<div class="ci-page">
    <section class="ci-hero">
      <div class="ci-hero-deco"><i>✦</i><i>❖</i><i>✦</i></div>
      <div class="ci-hero-in">
        <div class="ci-hero-k">
          <span class="ci-hero-tag">${siteSkin === "mygo" ? "CINEMA · MyGO 放映厅" : "CINEMA · 假面放映厅"}</span>
          <h1>一起看 B 站</h1>
          <p>把链接加入片单（不会自动播放）→ 任何人在片单点「开始放映」全场同步开始 → 任何人在当前页面直接内嵌一起看（可收起成小窗边看边逛）→ 暂停 / 调进度实时同步 → 放完自动从片单删除；有人开始看视频时，全场正在放的音乐会自动停下。</p>
        </div>
        <div class="ci-hero-on"><span class="ci-pulse"></span><b><span data-ci-online-n>1</span></b> 人在线<span class="ci-hero-sep">·</span><b><span data-ci-watch-n>0</span></b> 人正在看</div>
      </div>
    </section>
    <section class="ci-now" id="ciNowBox"></section>
    <div id="ciInlineSlot"></div>
    <div id="ciResumeBox"></div>
    <section class="ci-start">
      <div class="ci-start-hd"><b>🎬 投链接入片单</b><span>先加入片单，不会立即播放；点「开始放映」才开场 · 也可一键收藏</span></div>
      <div class="ci-start-row">
        <input id="ciQ" class="ci-q" placeholder="例如：https://www.bilibili.com/video/BV… 或分享文案【标题】+ 链接" autocomplete="off" spellcheck="false">
        <button type="button" class="ci-paste" id="ciPasteBtn" title="从剪贴板读取 B 站链接">📋 粘贴</button>
        <button type="button" class="ci-add" id="ciAddOnly">＋ 加入片单</button>
        <button type="button" class="ci-go ci-go-now" id="ciPlayNow" title="加入片单后立即开始全场放映">⚡ 立即放映</button>
        <button type="button" class="ci-go" id="ciFavQuick">☆ 收藏并抓封面</button>
      </div>
      <div class="ci-start-row2">
        <input id="ciNote" class="ci-note" placeholder="给这部起个名字（可选）" maxlength="60" autocomplete="off">
        <div class="ci-prev" id="ciPrev">支持 bilibili.com/video/BV… / BV 号 / av 号 / 分享文案 · 加入片单后不会自动播放</div>
      </div>
    </section>
    <section class="ci-lobby">
      <div class="ci-lobby-hd"><b>📼 共享片单</b><span><i data-ci-list-n>0</i> 部 · 点「▶ 开始放映」才开场，放完自动删除</span><label class="ci-auto-ck ci-auto-lobby" title="放完当前视频后自动接着放映片单下一部"><input type="checkbox" id="ciAutoNext" ${ciAutoNextOn() ? "checked" : ""}> 自动连播</label><button type="button" class="ci-more" id="ciMoreFav">收藏区 →</button><button type="button" class="ci-more" id="ciMoreLib">管理片单 →</button></div>
      <div class="ci-lobby-list" id="ciLobbyList"></div>
    </section>
    <section class="ci-guide">
      <div class="ci-guide-item"><b>① 投链接入片单</b><span>任何人贴出 B 站链接只能「加入片单」，不会立即播放；想放时由任意一人在片单里点「▶ 开始放映」。</span></div>
      <div class="ci-guide-item"><b>② 全场同步开始 / 暂停 / 调进度</b><span>有人点开始放映，所有人同步开始；放映中任何人暂停、继续、拖动进度或跳转，全场实时同步。</span></div>
      <div class="ci-guide-item"><b>③ 放完立即移出片单</b><span>视频播放结束会自动从片单删除；想反复看的视频先收藏到「收藏区」，收藏卡片旁可随时一键加入片单。</span></div>
    </section>
  </div>`;
  const q = document.getElementById("ciQ"), note = document.getElementById("ciNote");
  if (q){ q.addEventListener("input", () => ciPreviewPaint()); q.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); ciLobbyGo("add"); } }); }
  if (note) note.addEventListener("input", () => ciPreviewPaint());
  const pasteBtn = document.getElementById("ciPasteBtn");
  if (pasteBtn) pasteBtn.onclick = async () => {
    try{
      const txt = await navigator.clipboard.readText();
      if (!txt || !txt.trim()) return toast("剪贴板是空的，先复制一个 B 站链接");
      if (q){ q.value = txt.trim(); ciPreviewPaint(); try{ q.focus(); }catch(e){} }
      toast("📋 已粘贴，选择「加入片单」或「立即放映」");
    }catch(e){
      toast("浏览器没给剪贴板权限，点一下输入框按 Ctrl+V 粘贴");
      if (q){ try{ q.focus(); }catch(err){} }
    }
  };
  const add = document.getElementById("ciAddOnly"); if (add) add.onclick = () => ciLobbyGo("add");
  const playNow = document.getElementById("ciPlayNow"); if (playNow) playNow.onclick = () => ciLobbyGo("play");
  const fav = document.getElementById("ciFavQuick"); if (fav) fav.onclick = () => ciLobbyGo("fav");
  const ack = document.getElementById("ciAutoNext"); if (ack) ack.onchange = () => {
    try{ localStorage.setItem("ciAutoNext", ack.checked ? "1" : "0"); }catch(e){}
    const ck = document.getElementById("ciCtlAuto"); if (ck) ck.checked = ack.checked;
    toast(ack.checked ? "▶ 自动连播已开启：放完自动接片单下一部" : "自动连播已关闭");
  };
  const more = document.getElementById("ciMoreLib"); if (more) more.onclick = () => goTab("cinelib");
  const moreFav = document.getElementById("ciMoreFav"); if (moreFav) moreFav.onclick = () => goTab("cinefav");
  ciPaintNow(); ciPaintListSlots(); ciPreviewPaint(); ciRenderOnline(); ciPaintResume();
  try{ ciHeaderBottom(); if (ciStageActive()) ciPositionStage(); ciRenderGlobalBar(); }catch(e){}
}
function ciPaintResume(){
  const host = document.getElementById("ciResumeBox"); if (!host) return;
  const w = ciGetWatch(); const live = ciLiveOf();
  if (!w || (live && live.bv === w.bv && Number(live.page || 1) === Number(w.page || 1))){ host.innerHTML = ""; return; }
  const cover = w.cover ? `<img src="${esc(w.cover)}" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">` : `<span>🎞</span>`;
  host.innerHTML = `<div class="ci-resume"><div class="ci-resume-cover">${cover}</div>
    <div class="ci-resume-t"><b>继续看《${esc(w.t || w.bv)}》</b><span>上次看到 ${ciFmtClock(w.pos)} · 点一下从上次进度继续，全场同步</span></div>
    <button type="button" class="ci-resume-go" id="ciResumeGo">▶ 继续放映</button>
    <button type="button" class="ci-resume-x" id="ciResumeX" title="清除观看记录">✕</button></div>`;
  const go = document.getElementById("ciResumeGo"); if (go) go.onclick = () => { ciStartShow(w, { pos:w.pos }); ciPaintResume(); };
  const x = document.getElementById("ciResumeX"); if (x) x.onclick = () => { ciClearWatch(w.bv, w.page); ciPaintResume(); };
}
async function ciLobbyGo(mode){
  const q = document.getElementById("ciQ"), note = document.getElementById("ciNote");
  const res = ciParseLink(q ? q.value : "", note ? note.value : "");
  if (res.error){ toast("🎬 " + res.error); ciPreviewPaint(res.error); return; }
  const item = res.item;
  if (mode === "fav"){
    const btn = document.getElementById("ciFavQuick");
    const old = btn ? btn.textContent : "";
    if (btn){ btn.disabled = true; btn.textContent = "抓取封面中…"; }
    const row = await ciFavAddFromItem(item, { onStatus: (s) => { if (btn) btn.textContent = "抓取封面中…"; } });
    if (btn){ btn.disabled = false; btn.textContent = old || "☆ 收藏并抓封面"; }
    if (row && q){ q.value = ""; if (note) note.value = ""; ciPreviewPaint(); }
  } else if (mode === "play"){
    const btn = document.getElementById("ciPlayNow");
    const old = btn ? btn.textContent : "";
    if (btn){ btn.disabled = true; btn.textContent = "接入中…"; }
    const row = await ciAddToList(item, { silent:true });
    if (btn){ btn.disabled = false; btn.textContent = old || "⚡ 立即放映"; }
    if (row){ if (q) q.value = ""; if (note) note.value = ""; ciPreviewPaint(); ciStartShow(row, {}); }
  } else {
    const row = await ciAddToList(item, {});
    if (row){ if (q) q.value = ""; if (note) note.value = ""; ciPreviewPaint(); }
  }
}
function renderCinemaLib(){
  const m = $("#main"); if (!m) return;
  if (me){ ciStart(); try{ ciListFetch(true); }catch(e){} }
  m.innerHTML = `<div class="ci-page ci-libpage">
    <section class="ci-lib-top">
      <div>
        <span class="ci-hero-tag">PLAYLIST · 放映片单</span>
        <h1>想一起看的，都放在这里</h1>
        <p>全站共享片单：任何人都能添加 B 站视频，但加入不会自动播放；有人点「▶ 开始放映」才全场同步开始。放映中任何人都能暂停 / 调进度；放完立即从片单删除。</p>
      </div>
      <button type="button" class="ci-back-lobby" id="ciBackLobby">← 回放映厅</button>
    </section>
    <section class="ci-start ci-libadd">
      <div class="ci-start-row">
        <input id="ciQ2" class="ci-q" placeholder="粘贴 B 站链接 / BV 号 / 分享文案，加入共享片单（不自动播放）" autocomplete="off" spellcheck="false">
        <button type="button" class="ci-add" id="ciAdd2">＋ 加入片单</button>
        <button type="button" class="ci-go" id="ciFav2">☆ 收藏</button>
      </div>
      <div class="ci-start-row2">
        <input id="ciNote2" class="ci-note" placeholder="给这部起个名字（可选）" maxlength="60" autocomplete="off">
        <div class="ci-prev" id="ciPrev2">加入片单后所有人都能看到；不会立即播放，点「开始放映」才开场</div>
      </div>
    </section>
    <div class="ci-libfilter"><input id="ciLibFilter" placeholder="筛选片单：标题 / BV / 添加人" value="${esc(ciLibFilterQ)}" autocomplete="off"><span id="ciLibFilterN"></span><button type="button" id="ciLibFilterX">清除</button></div>
    <section class="ci-lib-list" id="ciLibList"></section>
  </div>`;
  const back = document.getElementById("ciBackLobby"); if (back) back.onclick = () => goTab("cinema");
  const lf = document.getElementById("ciLibFilter");
  if (lf){ lf.oninput = () => { ciLibFilterQ = lf.value || ""; ciPaintListSlots(); }; }
  const lfx = document.getElementById("ciLibFilterX"); if (lfx) lfx.onclick = () => { ciLibFilterQ = ""; if (lf) lf.value = ""; ciPaintListSlots(); };
  const q2 = document.getElementById("ciQ2"), note2 = document.getElementById("ciNote2"), prev2 = document.getElementById("ciPrev2");
  const paint = () => {
    if (!prev2) return;
    const raw = q2 ? q2.value.trim() : "";
    if (!raw){ prev2.className = "ci-prev"; prev2.textContent = "加入片单后所有人都能看到；不会立即播放，点「开始放映」才开场"; return; }
    const res = ciParseLink(raw, note2 ? note2.value : "");
    if (res.error){ prev2.className = "ci-prev warn"; prev2.textContent = "⚠ " + res.error; }
    else { prev2.className = "ci-prev ok"; prev2.textContent = "🎞 已识别：《" + res.item.t + "》· " + res.item.bv + (res.item.page > 1 ? " · P" + res.item.page : "") + " · 加入片单不自动播放"; }
  };
  if (q2){ q2.addEventListener("input", paint); q2.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); add2(false); } }); }
  if (note2) note2.addEventListener("input", paint);
  const add2 = async (favMode) => {
    const res = ciParseLink(q2 ? q2.value : "", note2 ? note2.value : "");
    if (res.error){ toast("🎬 " + res.error); paint(); return; }
    let row = null;
    if (favMode){
      const btn = document.getElementById("ciFav2"); const old = btn ? btn.textContent : "";
      if (btn){ btn.disabled = true; btn.textContent = "抓取中…"; }
      row = await ciFavAddFromItem(res.item, {});
      if (btn){ btn.disabled = false; btn.textContent = old || "☆ 收藏"; }
    } else row = await ciAddToList(res.item, {});
    if (row && q2){ q2.value = ""; if (note2) note2.value = ""; paint(); }
  };
  const b2 = document.getElementById("ciAdd2"); if (b2) b2.onclick = () => add2(false);
  const f2 = document.getElementById("ciFav2"); if (f2) f2.onclick = () => add2(true);
  ciPaintListSlots(); ciRenderOnline();
  try{ ciHeaderBottom(); if (ciStageActive()) ciPositionStage(); ciRenderGlobalBar(); }catch(e){}
}
function renderCinemaFav(){
  const m = $("#main"); if (!m) return;
  if (me){ ciStart(); try{ ciListFetch(true); }catch(e){} }
  m.innerHTML = `<div class="ci-page ci-libpage">
    <section class="ci-lib-top">
      <div>
        <span class="ci-hero-tag">FAVORITES · 视频收藏区</span>
        <h1>收藏想反复看的 B 站视频</h1>
        <p>贴 B 站链接收藏，自动抓取封面与标题并展示在这里；收藏卡片旁可随时「＋ 加入片单」，加入片单不会自动播放，仍需在片单点「开始放映」。收藏不会因放映结束被删除。</p>
      </div>
      <button type="button" class="ci-back-lobby" id="ciBackLobbyFav">← 回放映厅</button>
    </section>
    <section class="ci-start ci-libadd">
      <div class="ci-start-row">
        <input id="ciFavQ" class="ci-q" placeholder="粘贴 B 站链接 / BV 号 / 分享文案，收藏并抓取封面标题" autocomplete="off" spellcheck="false">
        <button type="button" class="ci-go" id="ciFavGo">☆ 收藏</button>
        <button type="button" class="ci-add" id="ciFavGoPl">＋ 收藏并加入片单</button>
      </div>
      <div class="ci-start-row2">
        <input id="ciFavNote" class="ci-note" placeholder="自定义标题（可选；默认抓取 B 站真实标题）" maxlength="60" autocomplete="off">
        <div class="ci-prev" id="ciFavPrev">收藏时自动抓取 B 站封面、标题与时长；若网络受限抓取失败可点卡片上的 🔄 重试</div>
      </div>
    </section>
    <div class="ci-libfilter"><input id="ciFavFilter" placeholder="筛选收藏：标题 / BV / 收藏人" value="${esc(ciFavFilterQ)}" autocomplete="off"><span id="ciFavFilterN"></span><button type="button" id="ciFavFilterX">清除</button></div>
    <section class="ci-lib-list ci-fav-list" id="ciFavWrap"><div class="ci-fav-grid" id="ciFavGrid"></div></section>
  </div>`;
  const back = document.getElementById("ciBackLobbyFav"); if (back) back.onclick = () => goTab("cinema");
  const ff = document.getElementById("ciFavFilter");
  if (ff){ ff.oninput = () => { ciFavFilterQ = ff.value || ""; ciPaintListSlots(); }; }
  const ffx = document.getElementById("ciFavFilterX"); if (ffx) ffx.onclick = () => { ciFavFilterQ = ""; if (ff) ff.value = ""; ciPaintListSlots(); };
  const q = document.getElementById("ciFavQ"), note = document.getElementById("ciFavNote"), prev = document.getElementById("ciFavPrev");
  const paint = () => {
    if (!prev) return;
    const raw = q ? q.value.trim() : "";
    if (!raw){ prev.className = "ci-prev"; prev.textContent = "收藏时自动抓取 B 站封面、标题与时长；若网络受限抓取失败可点卡片上的 🔄 重试"; return; }
    const res = ciParseLink(raw, note ? note.value : "");
    if (res.error){ prev.className = "ci-prev warn"; prev.textContent = "⚠ " + res.error; }
    else { prev.className = "ci-prev ok"; prev.textContent = "🎞 已识别：《" + res.item.t + "》· " + res.item.bv + " · 点击收藏后抓取封面与真实标题"; }
  };
  if (q){ q.addEventListener("input", paint); q.addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); go(false); } }); }
  if (note) note.addEventListener("input", paint);
  const go = async (alsoList) => {
    const res = ciParseLink(q ? q.value : "", note ? note.value : "");
    if (res.error){ toast("🎬 " + res.error); paint(); return; }
    const btn = document.getElementById(alsoList ? "ciFavGoPl" : "ciFavGo");
    const old = btn ? btn.textContent : "";
    if (btn){ btn.disabled = true; btn.textContent = "抓取中…"; }
    const row = await ciFavAddFromItem(res.item, {});
    if (row && alsoList) await ciAddToList(row, { silent:false });
    if (btn){ btn.disabled = false; btn.textContent = old; }
    if (row && q){ q.value = ""; if (note) note.value = ""; paint(); }
  };
  const b1 = document.getElementById("ciFavGo"); if (b1) b1.onclick = () => go(false);
  const b2 = document.getElementById("ciFavGoPl"); if (b2) b2.onclick = () => go(true);
  ciPaintListSlots(); ciRenderOnline();
  try{ ciHeaderBottom(); if (ciStageActive()) ciPositionStage(); ciRenderGlobalBar(); }catch(e){}
}

/* ---------- 实时同步：广播 + DB 轮询 ---------- */
function ciHandleIncoming(best, source){
  if (!me || !best || !best.sid || !best.bv) return false;
  if (String(best.ctrlUid || best.uid) === String(me.id)) return false;
  if (best.sid === ciClosedSid && best.state !== "stop") return false;
  if (ciLive && (Number(best.rev) || 0) < (Number(ciLive.rev) || 0)) return false;
  const key = best.sid + "|" + (Number(best.rev) || 0);
  if (key === ciLiveLastBody){
    ciLive = best;
    if (best.state !== "stop"){
      // 轮询重复拿到同一状态：只更新在线人数/横幅，绝不重绘播放器控件，避免打断拖动和闪退
      if (typeof ciStopMusicForCinema === "function"){ try{ ciStopMusicForCinema(best); }catch(e){} }
      ciRefreshOnline();
      ciRenderGlobalBar();
    }
    return false;
  }
  ciLiveLastBody = key;
  ciLive = best;
  ciRev = Math.max(ciRev, Number(best.rev) || 0);
  if (best.state === "stop"){
    const wasSid = String(best.sid);
    ciClosedSid = best.sid;
    ciAnchor = { sid:"", rev:0, pos:0, t:0 };
    if (best.auto){
      ciListRemoveLocalBy(best, null);
      ciRemovePlaylistForLive(best, true).catch(() => {});
    }
    const h = document.getElementById("ciStage");
    const stageWasThis = !!(h && h.classList.contains("on") && (!ciUiSid || ciUiSid === wasSid));
    const wasMine = (ciRole === "follow") || (ciRole === "lead" && best.sid === ciSid) || stageWasThis;
    if (wasMine){
      ciRole = "idle"; ciSid = ""; ciStageCloseUi();
      try{ toast(best.auto ? "🎬 放映结束，已自动从片单移除" : "🎬 放映结束"); }catch(e){}
    }
    ciLive = null;
    ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
    try{ if (typeof ciPaintResume === "function") ciPaintResume(); }catch(e){}
    try{ if (typeof muLiveRenderBanner === "function") muLiveRenderBanner(); }catch(e){}
    return true;
  }
  if (!ciSid || ciRole !== "lead") ciSid = best.sid;
  // v52 关键修复：把“收到状态的瞬间”作为锚点，并把主持人 at→现在 的已播放时间算进去；
  // 之前直接存 best.pos（通常是 0），导致后来加入的人进度条和画面都从 0 开始。
  const now = Date.now();
  const basePos = Math.max(0, Number(best.pos) || 0);
  const elapsed = best.state === "pause" ? 0 : Math.max(0, (now - (Number(best.at) || now)) / 1000);
  ciAnchor = { sid:best.sid, rev:Number(best.rev) || 0, pos:basePos + elapsed, t:now };
  const isNewSid = best.sid !== ciSeenSid;
  if (isNewSid){ ciSeenSid = best.sid; ciFollow = true; ciBlocked = false; ciFinishingSid = ""; }
  // 有人开始/进行视频放映：任何客户端收到后都立即结束本地音乐；若本机是音乐发起人会把停止广播给所有人
  try{ ciStopMusicForCinema(best); }catch(e){}
  const hStage = document.getElementById("ciStage");
  const watching = !!(hStage && hStage.classList.contains("on"));
  const wasHost = (ciRole === "lead" && best.sid === ciSid);
  if (ciRole === "lead" && best.sid !== ciSid){ ciRole = "idle"; ciStageCloseUi(); ciSid = best.sid; }
  if (wasHost){
    // 原发起人收到别人的暂停/继续/调进度，保留 lead 身份并立即跟随
    ciLive = best; ciSid = best.sid;
    if (ciStageActive()) ciStagePaint(best, true, { force: best.state === "play" || !!best.seek, seek:!!best.seek });
  } else if (ciFollow){
    ciRole = "follow";
    if (watching){
      // 已经在看（同页内嵌或小窗）：自动切到新状态/新片，不打断页面浏览
      ciOpenStage(best, false, { force: best.state === "play" || !!best.seek, seek:!!best.seek });
    } else if (ciNotifiedSid !== best.sid){
      ciNotifiedSid = best.sid;
      try{ toast("🎬 " + (best.ownerBy || best.by || userName(best.uid) || "有人") + " 正在看视频：《" + (best.t || "B站视频") + "》· 点顶部横幅一起去看"); }catch(e){}
    }
  }
  ciPaintNow(); ciTrack(true); ciRefreshOnline(); ciRenderGlobalBar();
  ciGlobalTick();
  return true;
}
async function ciPoll(){
  if (!me || ciPollBusy) return;
  if (Date.now() < (ciPollCoolUntil || 0)) return;
  ciPollBusy = true;
  let tm = null;
  try{
    const r = await Promise.race([
      sb.from("requests").select("id,body").eq("kind", CI_LIVE_KIND).order("created_at", { ascending:false }).limit(6).then(x => x, e => ({ error:true, message:(e && e.message) || "网络错误" })),
      new Promise(res => { tm = setTimeout(() => res({ error:true, timeout:true }), 5000); })
    ]);
    if (tm){ clearTimeout(tm); tm = null; }
    if (!r || r.error || !r.data || !r.data.length){
      if (r && r.timeout) ciPollCoolUntil = Date.now() + 900;
      return;
    }
    let best = null, bestRowId = 0;
    r.data.forEach(row => {
      let o = null; try{ o = JSON.parse(row.body || "{}"); }catch(e){}
      if (!o || !o.sid || !o.bv) return;
      if (o.state !== "stop" && Date.now() - (Number(o.hb) || Number(o.at) || 0) > CI_LIVE_TTL) o.state = "stop";
      if (!best || (Number(o.rev) || 0) > (Number(best.rev) || 0)){ best = o; bestRowId = row.id; }
    });
    if (!best) return;
    const actor = String(best.ctrlUid || best.uid);
    // 自己发出的最新状态：维持行号；如果本地没有 live（刷新 / 重连），恢复自己的放映
    if (actor === String(me.id) && ciRole === "lead" && best.sid === ciSid){ ciLiveRowId = bestRowId; return; }
    if (String(best.uid) === String(me.id) && best.sid !== ciSid){
      if (best.state !== "stop" && !ciLiveOf() && best.sid !== ciClosedSid){
        ciLiveRowId = bestRowId;
        ciLiveLastBody = best.sid + "|" + best.rev;
        ciLive = best; ciSid = best.sid; ciRole = "lead";
        ciRev = Math.max(ciRev, Number(best.rev) || 0);
        ciClosedSid = ""; ciNotifiedSid = best.sid; ciSeenSid = best.sid;
        const nowR = Date.now();
        const elR = best.state === "pause" ? 0 : Math.max(0, (nowR - (Number(best.at) || nowR)) / 1000);
        ciAnchor = { sid:best.sid, rev:Number(best.rev) || 0, pos:Math.max(0, Number(best.pos) || 0) + elR, t:nowR };
        ciPaintNow(); ciTrack(true); ciRefreshOnline();
        if (ciStageActive()) ciStagePaint(best, true, {});
        ciRenderGlobalBar(); ciGlobalTick();
      }
      return;
    }
    if (actor === String(me.id)) return;
    ciHandleIncoming(best, "poll");
  }catch(e){}
  finally{
    if (tm) clearTimeout(tm);
    ciPollBusy = false;
    if ((tab === "cinema" || tab === "cinelib" || tab === "cinefav") && !document.hidden) ciListFetch(false);
  }
}
function ciStart(){
  if (!me) return;
  ciEnsureDev();
  ciChannelHasCh = !!(sb && typeof sb.channel === "function");
  ciChannelStart();
  ciRefreshOnline(); ciTrack(true);
  ciPresenceFlush(); ciPresenceFetch();
  setTimeout(() => { if (me) ciPresenceFetch(); }, 700);
  if (!ciPollT){
    ciPoll();
    ciPollT = setInterval(ciPoll, 1500);
  }
  if (!ciGlobalT){
    ciGlobalTick();
    ciGlobalT = setInterval(ciGlobalTick, 1000);
  }
  if (!ciLayoutHooked){
    ciLayoutHooked = true;
    window.addEventListener("scroll", () => { try{ if (ciStageActive() && tab === "cinema") ciPositionStage(); }catch(e){} }, { passive:true });
    window.addEventListener("resize", () => { try{ ciHeaderBottom(); if (ciStageActive()) ciPositionStage(); ciRenderGlobalBar(); }catch(e){} });
  }
  if (!ciPresenceT){
    ciPresenceT = setInterval(() => {
      if (!me) return;
      try{ ciEnsureChannel(); }catch(e){}
      if (!document.hidden) ciPresenceFetch();
      const now = Date.now();
      if (now - (ciPresenceLast || 0) >= 12000){ ciPresenceLast = now; ciPresenceFlush(); }
      if ((tab === "cinema" || tab === "cinelib" || tab === "cinefav") && !document.hidden) ciListFetch(false);
    }, 5000);
  }
  if (!ciVisHooked){
    ciVisHooked = true;
    document.addEventListener("visibilitychange", function(){
      if (!me) return;
      if (!document.hidden){ try{ ciEnsureChannel(); }catch(e){} ciPoll(); ciPresenceFetch(); ciPresenceFlush(); ciTrack(true); if (tab === "cinema" || tab === "cinelib" || tab === "cinefav") ciListFetch(true); }
      else ciPresenceFlush();
    });
    window.addEventListener("pageshow", function(){ if (me) ciStart(); });
    window.addEventListener("pagehide", function(){
      if (!me) return;
      try{ ciPresenceFlush(true); }catch(e){}
      try{ if (ciChannel && typeof ciChannel.untrack === "function") ciChannel.untrack(); }catch(e){}
    });
  }
  ciTrack(); ciRenderOnline();
}
function ciStop(){
  try{ if (me) ciPresenceFlush(true); }catch(e){}
  if (ciGlobalT){ clearInterval(ciGlobalT); ciGlobalT = null; }
  if (ciPollT){ clearInterval(ciPollT); ciPollT = null; }
  if (ciPresenceT){ clearInterval(ciPresenceT); ciPresenceT = null; }
  try{ ciChannelStop(); }catch(e){}
  try{ ciStageCloseUi(); }catch(e){}
  ciLive = null; ciRole = "idle"; ciSid = ""; ciLiveRowId = 0; ciPollBusy = false; ciPollCoolUntil = 0;
  ciLiveLastBody = ""; ciClosedSid = ""; ciNotifiedSid = ""; ciBlocked = false; ciBlockedSid = ""; ciSeenSid = ""; ciFinishingSid = "";
  ciRev = 0; ciAnchor = { sid:"", rev:0, pos:0, t:0 }; ciPubChain = Promise.resolve();
  ciList = []; ciListReady = false; ciListBroken = false; ciListBusy = false; ciListWant = false; ciListAt = 0; ciListMut++; ciDelList = [];
  ciFav = []; ciFavDelList = []; ciFavReady = false; ciFavBroken = false;
  ciChat = []; ciChatUnread = 0; ciChatHistorySid = ""; ciOnline = { count:me ? 1 : 0, watching:0, people:[], watchers:[] };
  ciPresenceRows = []; ciPresenceRowId = 0; ciPresenceBusy = false; ciPresenceFetchBusy = false; ciPresenceLast = 0; ciTrackLast = 0;
  ciChannelReady = false; ciChannelHasCh = false;
  ciGlobalT = null; ciBarSig = "";
  const gb = document.getElementById("ciGlobalBar"); if (gb){ gb.classList.remove("on"); gb.innerHTML = ""; }
  document.documentElement.classList.remove("ci-has-live");
  const sl = document.getElementById("ciInlineSlot"); if (sl){ sl.classList.remove("on"); sl.style.height = ""; }
  try{ ciPaintNow(); ciRenderOnline(); }catch(e){}
}

function renderMusic(){
  const m = $("#main");
  if (!m) return;
  muViewFromTab();
  if (muRankT){ clearInterval(muRankT); muRankT = null; }
  if (muRoomT){ clearInterval(muRoomT); muRoomT = null; }
  if (me) muListenInit();
  if (muView === "room"){ renderMusicRoom(); return; }
  if (muView === "rank"){
    m.innerHTML = muTopHtml() + `<div id="muRankBox"><div class="mu-hint">正在读取音乐榜单…</div></div>`;
    bindMuTabs(m);
    muRankRender();
    muRankFetch(true);
    muRankT = setInterval(() => { if (onMusicTab() && muView === "rank") muRankFetch(false); }, 8000);
    muStartNowTicker();
    return;
  }
  if (muView === "library"){
    if (!muLibReady && !muLibBroken){
      m.innerHTML = muTopHtml() + `<div class="mu-hint">正在读取大家的音乐收藏…</div>`;
      bindMuTabs(m);
      muStartNowTicker();
      muLibFetch().then(() => { if (onMusicTab() && muView === "library") renderMusic(); });
      return;
    }
    if (muLibBroken && !muLibReady){
      m.innerHTML = muTopHtml() + `<div class="mu-hint">音乐收藏读取失败：它和求片板共用 <b>requests</b> 表，请确认表已启用，或稍后重新进入音乐区再试。</div>`;
      bindMuTabs(m);
      muStartNowTicker();
      return;
    }
    if (muOpen){
      const pl = muFindPl(muOpen);
      if (pl){
        m.innerHTML = muTopHtml() + muDetailHtml(pl);
        bindMuTabs(m); bindMuDetail(m, pl); muStartNowTicker();
        return;
      }
      muOpen = null;
    }
    m.innerHTML = muTopHtml() + muLibMainHtml();
    bindMuTabs(m); bindMuLibrary(m); muStartNowTicker();
    return;
  }

  const chips = ["LiSA", "Aimer", "YOASOBI", "結束バンド", "MYGO", "米津玄師", "宇多田ヒカル", "Ado"];
  m.innerHTML = muTopHtml() + `
    <div id="muLastBox"></div>
    <div class="mu-search"><input id="muQ" placeholder="搜歌名或歌手，或直接贴 B 站链接 / BV 号" autocomplete="off"><button id="muGo">搜索</button><div id="muSug" class="mu-sug" role="listbox"></div></div>
    <div class="mu3-chips" id="muChips">${chips.map(x => `<button data-q="${x}">${x}</button>`).join("")}</div>
    <div id="muRes" class="mu-res"><div class="mu-hint">搜歌名/歌手点「点歌」即可整首播放；也可以<b>直接粘贴 B 站链接 / BV 号</b>，识别后直接打开播放；点 ♡ 收藏。</div></div>
    <div class="mu-sec"><div class="mu-hd"><b>点歌台</b><span id="muCnt">加载中…</span></div>
      <div class="mu3-qbar">
        <button id="muPlayAll">▶ 从头连播</button>
        <label class="mu3-ck"><input type="checkbox" id="muAutoCk" ${muAuto ? "checked" : ""}>自动下一首</label>
      </div>
      <div id="muQ2"></div>
      <div id="muStatHist"></div>
    </div>
    <details class="mu3-adv"><summary>高级：贴链接放（B 站 / 直链）</summary>
      <div class="mu-link" style="margin-top:9px">
        <input id="muLink" placeholder="B 站视频链接 / BV 号 / .mp3 直链（粘贴后直接播放）">
        <div style="display:flex;gap:8px">
          <input id="muTitle" placeholder="歌名（可留空）" style="flex:1;min-width:0">
          <button id="muLinkGo">点歌</button>
        </div>
      </div>
    </details>`;
  bindMuTabs(m);
  muLastChip();
  muStatFetch(true);
  const muQInput = document.getElementById("muQ");
  document.getElementById("muGo").onclick = () => { const sg = document.getElementById("muSug"); if (sg) sg.classList.remove("on"); muSearch(muQInput.value); };
  muQInput.onkeydown = e => { if (e.key === "Enter"){ const sg = document.getElementById("muSug"); if (sg) sg.classList.remove("on"); muSearch(e.target.value); } };
  muQInput.oninput = () => muSugPaint();
  muQInput.onfocus = () => muSugPaint();
  muQInput.onblur = () => setTimeout(() => { const sg = document.getElementById("muSug"); if (sg) sg.classList.remove("on"); }, 130);
  document.getElementById("muChips").querySelectorAll("button").forEach(b => b.onclick = () => {
    document.getElementById("muQ").value = b.dataset.q; muSearch(b.dataset.q);
  });
  document.getElementById("muLinkGo").onclick = e => muAddLink(e.target);
  document.getElementById("muLink").onkeydown = e => { if (e.key === "Enter") muAddLink(document.getElementById("muLinkGo")); };
  document.getElementById("muPlayAll").onclick = () => { if (!muQ.length) return toast("点歌台还是空的"); muI = -1; muNext(); };
  document.getElementById("muAutoCk").onchange = e => { muAuto = e.target.checked; localStorage.setItem("muAuto", muAuto ? "1" : "0"); };
  muStartNowTicker();
  muQueue();
}
/* ===================== 二次元英语学习区 ===================== */
const EN_CATS = [["all","全部"],["band","乐队"],["school","校园"],["feel","情绪"],["life","人生"],["battle","战斗"]];

let EN_WORDS = [];
let EN_PHRASES = [];
let EN_MYGO = [];
let enSub = "checkin", enCat = "all", enQ = "", enLearned = new Set(), enQuiz = null;
let enW6 = "all";
let enZone = "home", enReadSub = "reading", enShowList = false, enShowPhr = false, enShowFav = false, enShowBooks = false;
/* ---- 每日一句 · 动漫口语 ---- */
const EN_DAILY_SAY = [
 {
  "en": "Long time no see! How have you been?",
  "zh": "好久不见！你最近怎么样？",
  "note": "How have you been? 是问近况的常用问候，比 How are you 更关心「这段时间过得怎样」。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "Don't worry. Take your time.",
  "zh": "别着急，慢慢来。",
  "note": "take one's time：从容地慢慢做，用来安慰催促中的人。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I'm not sure whether I can make it.",
  "zh": "我不确定自己能不能赶到 / 能不能做到。",
  "note": "make it：赶上；做到；成功，口语超高频。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "It's up to you.",
  "zh": "由你决定。",
  "note": "be up to sb.：由某人决定，例：The choice is up to you.",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I can't help laughing when I watch this scene.",
  "zh": "看到这一幕我忍不住笑了。",
  "note": "can't help doing sth.：忍不住做某事；注意后面接 doing。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "What do you think of the ending?",
  "zh": "你觉得这个结局怎么样？",
  "note": "What do you think of ...? 问看法最常用的句型，of 后接名词或 doing。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "Let's give it a try!",
  "zh": "我们试一试吧！",
  "note": "give it a try 比 try 更口语化，语气轻松。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I've been looking forward to this concert for months.",
  "zh": "我期待这场演唱会好几个月了。",
  "note": "have been doing：现在完成进行时，表示从过去一直持续到现在；look forward to 后接名词或 doing。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "No wonder everyone loves her.",
  "zh": "难怪大家都喜欢她。",
  "note": "No wonder + 陈述句：难怪……（wonder 后不加 that 也可以）。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "It reminds me of my first live.",
  "zh": "这让我想起我的第一场 live。",
  "note": "remind sb. of sth.：使某人想起某事。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I'm really into this song lately.",
  "zh": "我最近真的很迷这首歌。",
  "note": "be into sth.：对……很感兴趣、很着迷（口语）。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "Never mind. It's not a big deal.",
  "zh": "没关系，没什么大不了的。",
  "note": "It's not a big deal：没什么大不了；Never mind 用来回应道歉。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "Could you say that again a little slower?",
  "zh": "你能再慢一点说一遍吗？",
  "note": "请对方重复时用 Could you ...? 比 Can you 更礼貌；a little slower 更委婉。",
  "src": "日常口语 · 二次元例句"
 },
 {
  "en": "I couldn't agree more.",
  "zh": "我再同意不过了。",
  "note": "couldn't agree more：用否定形式表达「最同意」，语气很强。",
  "src": "日常口语 · 二次元例句"
 }
];

/* ---- 收藏夹（localStorage: xzEngFav） ---- */
let enFav = new Set();
try{ enFav = new Set(JSON.parse(localStorage.getItem("xzEngFav") || "[]")); }catch(e){ enFav = new Set(); }
function enFavSave(){ try{ localStorage.setItem("xzEngFav", JSON.stringify([...enFav])); }catch(e){} }
function enFavToggle(w){ if (enFav.has(w)) enFav.delete(w); else enFav.add(w); enFavSave(); }
function enDailySay(){
  const d = new Date();
  const seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
  return EN_DAILY_SAY[seed % EN_DAILY_SAY.length];
}

try{ enLearned = new Set(JSON.parse(localStorage.getItem("xzEngLearned") || "[]")); }catch(e){ enLearned = new Set(); }

function enSaveLearned(){ try{ localStorage.setItem("xzEngLearned", JSON.stringify([...enLearned])); }catch(e){} }

let enSayAudio = null;
function enSpeakSystem(txt){
  try{
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return toast("这个浏览器不支持朗读");
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = "en-US"; u.rate = 0.9;
    try{
      const vs = window.speechSynthesis.getVoices ? (window.speechSynthesis.getVoices() || []) : [];
      const en = vs.find(v => /^en([-_]|$)/i.test(v.lang || ""));
      if (en) u.voice = en;
    }catch(e){}
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }catch(e){ toast("朗读失败"); }
}
function enSpeakOnline(txt, fallback){
  try{
    if (!enSayAudio){
      enSayAudio = new Audio();
      enSayAudio.preload = "auto";
      enSayAudio.onerror = () => {
        if (enSayAudio && enSayAudio._fb){
          enSayAudio._fb = false;
          enSpeakSystem(enSayAudio._txt || "");
        }
      };
    }
    enSayAudio._txt = txt;
    enSayAudio._fb = !!fallback;
    try{ if (window.speechSynthesis) window.speechSynthesis.cancel(); }catch(e){}
    enSayAudio.pause();
    enSayAudio.src = "https://dict.youdao.com/dictvoice?type=2&audio=" + encodeURIComponent(txt);
    const pr = enSayAudio.play();
    if (pr && pr.catch) pr.catch(() => {
      if (enSayAudio._fb){ enSayAudio._fb = false; if (fallback) enSpeakSystem(txt); }
    });
  }catch(e){ if (fallback) enSpeakSystem(txt); }
}
function enSpeak(txt){
  txt = String(txt == null ? "" : txt).trim();
  if (!txt) return;
  const plain = txt.replace(/[.!?。！？]+$/g, "");
  const words = plain.split(/\s+/).filter(Boolean).length;
  const canOnline = txt.length <= 36 && words <= 6 && !/[.!?。！？]/.test(txt.slice(0, -1));
  // 单词/短语优先走在线真人发音（夸克等国产浏览器 Web Speech 常常没有英文语音）；长句用系统朗读，失败再回退
  if (canOnline){ enSpeakOnline(txt, true); return; }
  if (window.speechSynthesis && window.SpeechSynthesisUtterance){ enSpeakSystem(txt); return; }
  enSpeakOnline(txt, false);
}

function enDaily(){
  const all = EN_WORDS.concat(EN_PHRASES.map(p => Object.assign({}, p, { w: p.p, pos: "" })), EN_CET6.filter(c => c.work && c.work !== "other"));
  const d = new Date();
  const seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
  return all[seed % all.length];
}

function enTagCls(t){ return t === "官方" ? " o" : t === "名句" ? " m" : ""; }

/* ---- 英语区 v21：学习大厅 · 等级 / 成就 / 阅读进度 ---- */
function enHubWordN(){ return Math.max(enSrsCount(), enLearned.size); }
function enHubLevel(){
  const n = enHubWordN();
  const L = [
    { min: 0, t: "围观路人" },
    { min: 10, t: "番剧萌新" },
    { min: 60, t: "台词学徒" },
    { min: 200, t: "生肉勇者" },
    { min: 450, t: "台词猎人" },
    { min: 900, t: "字幕组候补" },
    { min: 2000, t: "二次元英语大师" }
  ];
  let i = 0; for (let j = 0; j < L.length; j++) if (n >= L[j].min) i = j;
  const cur = L[i], next = L[i + 1];
  const pct = next ? Math.min(100, Math.max(0, Math.round((n - cur.min) / (next.min - cur.min) * 100))) : 100;
  return { n: n, idx: i, cur: cur, next: next, pct: pct, remain: next ? Math.max(0, next.min - n) : 0 };
}
function enHubReadN(){ const rd = enRdDoneSet(); return EN_READING.filter(x => rd[x.id]).length; }
function enHubCultureN(){ const rd = enRdDoneSet(); return EN_CULTURE.filter(x => rd[x.id]).length; }
function enHubBadges(){
  const srsN = enSrsCount(), streak = enStreak(), doneDays = enDoneDays();
  const readN = enHubReadN(), cultN = enHubCultureN();
  const best = Math.max(enQuizBest(), enListenBest(), enSpellBest());
  return [
    { i: "🌱", t: "第一次打卡", d: "完成 1 天学习", ok: doneDays >= 1 },
    { i: "🔥", t: "连续 3 天", d: "连续打卡 3 天", ok: streak >= 3 },
    { i: "📚", t: "连续 7 天", d: "连续打卡 7 天", ok: streak >= 7 },
    { i: "💯", t: "百词斩", d: "学会 100 词", ok: srsN >= 100 },
    { i: "🏆", t: "五百词", d: "学会 500 词", ok: srsN >= 500 },
    { i: "📖", t: "阅读新星", d: "读完 5 篇文章", ok: readN >= 5 },
    { i: "📺", t: "番剧考古", d: "读完 3 篇季度档案", ok: cultN >= 3 },
    { i: "🎯", t: "小测达人", d: "任意测验答对 8 题", ok: best >= 8 }
  ];
}

let enKyWeek = 0, enKyFilter = "all", enKyBlur = true, enKyShuffle = false, enKyPage = 1, enKySearch = "", enKyQuiz = null;
try{
  enKyWeek = Math.max(0, parseInt(localStorage.getItem("xzEngKyWeek") || "0", 10) || 0);
  const f = localStorage.getItem("xzEngKyFilter"); if (f === "unlearned" || f === "learned" || f === "all") enKyFilter = f;
  enKyBlur = localStorage.getItem("xzEngKyBlur") !== "0";
  enKyShuffle = localStorage.getItem("xzEngKyShuffle") === "1";
}catch(e){}

function enKyList(){ return EN_BOOKS.kaoyan.list; }
function enKyWeeks(){ const L = enKyList(), out = []; for (let i = 0; i < L.length; i += 200) out.push(L.slice(i, i + 200)); return out; }
function enKyWeekNo(){ const n = enKyWeeks().length; return Math.min(Math.max(0, enKyWeek || 0), Math.max(0, n - 1)); }
function enKyHash(s){ let h = 2166136261; s = String(s || ""); for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function enKyEx2(it){
  /* v60: 优先用真实双语例句（词库里的 en2 / zh2，来自词典语料，按考研阅读风格挑选）；只有缺失时才退回模板 */
  if (it && it.en2) return { en: it.en2, zh: it.zh2 || "", real: true };
  const w = it.w || "", cn = it.cn || "";
  const templates = [
    ["The passage uses the word \"" + w + "\" to support its main argument.", "这篇文章用“" + w + "”一词来支持它的中心论点。"],
    ["Our teacher asked us to explain \"" + w + "\" in our own words after class.", "老师让我们课后用自己的话解释“" + w + "”。"],
    ["In the reading comprehension test, \"" + w + "\" appeared in the second paragraph.", "在阅读理解测试中，“" + w + "”出现在第二段。"],
    ["Try to use \"" + w + "\" in a sentence about your own study plan.", "试着用“" + w + "”造一个关于你学习计划的句子。"],
    ["The word \"" + w + "\" is marked as an important item in the exam outline.", "“" + w + "”一词在考试大纲中被标注为重点。"],
    ["After class, she wrote \"" + w + "\" in her vocabulary notebook and reviewed it twice.", "课后，她把“" + w + "”写进单词本并复习了两遍。"],
    ["The word \"" + w + "\" often appears in reading passages about education and technology.", "“" + w + "”常出现在有关教育与科技的阅读文章中。"],
    ["When you meet \"" + w + "\" in an exam, try to guess its meaning from the context first.", "考试中遇到“" + w + "”时，先试着根据上下文猜测词义。"]
  ];
  const t = templates[enKyHash(w + "|" + cn) % templates.length];
  return { en:t[0], zh:t[1] };
}
/* v61: 例句里的目标词高亮（真实例句 ② 位用；词形含 s/es/ed/d/ing/ly 屈折，找不到时退回词干前缀） */
function enHlWord(text, word){
  const w = String(word || "").trim().toLowerCase();
  const src = esc(text || "");
  if (w.length < 3) return src;
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let hit = null;
  try {
    const base = escRe(w);
    let re = new RegExp("\\b" + base + "(?:s|es|ed|d|ing|ly)?\\b", "i");
    let m = src.match(re);
    if (!m && w.length >= 5) { re = new RegExp("\\b" + escRe(w.slice(0, Math.max(4, w.length - 3))) + "[a-z]*\\b", "i"); m = src.match(re); }
    if (m) hit = m[0];
  } catch (e) { hit = null; }
  if (!hit) return src;
  let n = 0;
  const gre = new RegExp("\\b" + escRe(hit) + "\\b", "gi");
  return src.replace(gre, function (s, off, whole) { n++; return n <= 2 ? '<em class="ky-hl">' + s + "</em>" : s; });
}
function enKyExampleHtml(en, zh, word, isFirst){
  const enHtml = isFirst ? esc(en || "") : enHlWord(en || "", word);
  return `<div class="ky-ex"><button type="button" class="ky-ex-say" data-ky-say="${esc(en)}" title="朗读例句">🔊</button><div><b>${isFirst ? "① " : "② "}${enHtml}</b><span>${esc(zh || "")}</span></div></div>`;
}
function enKyCardHtml(it){
  const w = it.w || "", learned = enLearned.has(w);
  const ex2 = enKyEx2(it);
  const cnHtml = `<div class="ky-cn${enKyBlur ? " blur" : ""}" data-ky-cn title="${enKyBlur ? "点击显示中文释义" : "中文释义"}">${esc(it.cn || "")}</div>`;
  return `<div class="ky-card${learned ? " learned" : ""}" data-ky-word="${esc(w)}">
    <div class="ky-head">
      <span class="ky-word">${esc(w)}</span>
      <span class="ky-ipa">${esc(it.ipa || "")}</span>
      <span class="ky-pos">${esc(it.pos || "")}</span>
      ${it.freq ? `<span class="ky-freq">${esc(it.freq)}</span>` : ""}
    </div>
    ${cnHtml}
    ${enKyExampleHtml(it.en || "The word \"" + w + "\" is an important word in the postgraduate exam.", it.zh || "“" + w + "”是考研英语中的重要词汇。", w, true)}
    ${enKyExampleHtml(ex2.en, ex2.zh, w, false)}
    <div class="ky-acts">
      <button type="button" class="ky-learn${learned ? " on" : ""}" data-ky-learn="${esc(w)}">${learned ? "已学会 ✓" : "学会了"}</button>
      <button type="button" class="ky-say" data-ky-say="${esc(w)}">🔊 读单词</button>
      ${it.src ? `<span class="ky-freq" title="${esc(it.src)}">${esc(String(it.src).slice(0, 16))}</span>` : ""}
    </div>
  </div>`;
}
function enKyQuizPick(week){
  const pool = week.filter(it => !enLearned.has(it.w));
  const rest = week.filter(it => enLearned.has(it.w));
  const all = pool.concat(rest).slice().sort((a, b) => enKyHash(a.w + "q" + Date.now()) - enKyHash(b.w + "q" + Date.now()));
  return all.slice(0, Math.min(10, all.length));
}
function enKyQuizHtml(){
  const q = enKyQuiz; if (!q || !q.items || !q.items.length) return "";
  const it = q.items[q.idx];
  if (!it) return "";
  return `<div class="ky-quiz" id="kyQuizBox">
    <div class="ky-quiz-hd"><b>🎲 本周随机抽查 · 第 ${q.idx + 1} / ${q.items.length} 词</b><button type="button" class="ky-toolbtn" id="kyQuizExit">退出抽查</button></div>
    <div class="ky-quiz-word">${esc(it.w)} <span class="ky-ipa" style="font-size:12px">${esc(it.ipa || "")}</span></div>
    <div class="ky-quiz-cn">${q.show ? esc((it.pos ? it.pos + " " : "") + (it.cn || "")) : "先在心里想一想它的中文意思，再点「显示释义」"}</div>
    <div class="ky-quiz-acts">
      ${q.show ? "" : `<button type="button" class="ky-toolbtn solid" id="kyQuizShow">👁 显示释义</button>`}
      ${q.show ? `<button type="button" class="ky-toolbtn" id="kyQuizLearned">${enLearned.has(it.w) ? "已学会 ✓" : "标记学会了"}</button><button type="button" class="ky-toolbtn solid" id="kyQuizNext">${q.idx + 1 >= q.items.length ? "完成抽查 ✓" : "下一个 →"}</button>` : ""}
    </div>
  </div>`;
}
function drawEnKyBook(host){
  if (!host) return;
  const weeks = enKyWeeks();
  let wi = enKyWeekNo(); enKyWeek = wi;
  /* v60: 考研词库按周拆块懒加载 —— 当前周还没下载时先出占位，load 完 enMergeKyWeek 再重画 */
  const fullWeek = (EN_KY_WEEKS && EN_KY_WEEKS[wi]) || null;
  if (!fullWeek){
    if (!window.xzLoadData){ host.innerHTML = ""; return; }
    host.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in"><b>正在加载第 ' + (wi + 1) + ' 周词库…</b><span>每周约 200 词（含 2 条例句），下载一次后会缓存在浏览器里</span></div></div>';
    window.xzLoadData("ky:" + wi).then(function () {
      if (typeof tab === "undefined" || tab !== "english" || enZone !== "words") return;
      const h = document.getElementById("enBody"); if (h) drawEnKyBook(h);
    }, function () {
      if (typeof tab === "undefined" || tab !== "english" || enZone !== "words") return;
      const h = document.getElementById("enBody"); if (!h) return;
      h.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in xz-en-err"><b>第 ' + (wi + 1) + ' 周词库没加载出来</b><span>可能是网络波动，点一下重试</span><button type="button" class="xz-en-retry" id="xzKyRetry">重试</button></div></div>';
      const b = document.getElementById("xzKyRetry"); if (b) b.onclick = function () { drawEnKyBook(h); };
    });
    return;
  }
  const week = fullWeek;
  const total = enKyList().length;
  const totalLearned = enKyList().filter(it => enLearned.has(it.w)).length;
  const weekLearned = week.filter(it => enLearned.has(it.w)).length;
  const weekStart = wi * 200 + 1, weekEnd = wi * 200 + week.length;
  let list = week.slice();
  if (enKyFilter === "unlearned") list = list.filter(it => !enLearned.has(it.w));
  else if (enKyFilter === "learned") list = list.filter(it => enLearned.has(it.w));
  const kw = String(enKySearch || "").trim().toLowerCase();
  if (kw) list = list.filter(it => ((it.w || "") + " " + (it.cn || "") + " " + (it.pos || "")).toLowerCase().indexOf(kw) >= 0);
  if (enKyShuffle) list = list.slice().sort((a, b) => enKyHash(a.w + "|" + wi) - enKyHash(b.w + "|" + wi));
  const perPage = 24;
  const pages = Math.max(1, Math.ceil(list.length / perPage));
  if (enKyPage > pages) enKyPage = pages;
  if (enKyPage < 1) enKyPage = 1;
  const pageList = list.slice((enKyPage - 1) * perPage, enKyPage * perPage);
  const weekBtns = weeks.map((arr, i) => {
    const l = arr.filter(it => enLearned.has(it.w)).length;
    return `<button type="button" class="ky-week${i === wi ? " on" : ""}" data-ky-week="${i}"><b>第 ${i + 1} 周</b><span>${i * 200 + 1}–${i * 200 + arr.length} · 已学 ${l}/${arr.length}</span></button>`;
  }).join("");
  const pct = Math.round((weekLearned / Math.max(1, week.length)) * 100);
  const quizHtml = enKyQuizHtml();
  const gridHtml = pageList.length ? pageList.map(enKyCardHtml).join("") : `<div class="ky-empty">${kw ? "本周没有匹配「" + esc(kw) + "」的单词，试试清空搜索或切换筛选。" : (enKyFilter === "learned" ? "本周还没有标记为「学会了」的单词。" : enKyFilter === "unlearned" ? "本周单词已全部标记为「学会了」，太强了 🎉" : "本周暂无单词。")}</div>`;
  host.innerHTML = `<div class="ky-wrap">
    <div class="ky-top">
      <div><h3 class="serif">考研英语单词本</h3><p>每周 200 词一组，共 ${weeks.length} 周 · 共 ${total} 词 · 可模糊中文释义、标记学会并筛选 · 每词 2 个例句</p></div>
      <div class="ky-stat"><span>总学会 <b>${totalLearned}</b> / ${total}</span><span>本周学会 <b>${weekLearned}</b> / ${week.length}</span></div>
    </div>
    <div class="ky-bar"><i style="width:${pct}%"></i></div>
    <div class="ky-weeks" id="kyWeeks">${weekBtns}</div>
    <div class="ky-toolbar">
      <span class="ky-week on" style="cursor:default;padding:6px 11px"><b>第 ${wi + 1} 周</b><span>${weekStart}–${weekEnd} · ${week.length} 词</span></span>
      <input id="kySearch" class="ky-search" value="${esc(enKySearch)}" placeholder="在本周搜索单词 / 中文 / 词性…" autocomplete="off" spellcheck="false">
      <button type="button" class="ky-chip${enKyFilter === "all" ? " on" : ""}" data-ky-filter="all">全部</button>
      <button type="button" class="ky-chip${enKyFilter === "unlearned" ? " on" : ""}" data-ky-filter="unlearned">未学会</button>
      <button type="button" class="ky-chip${enKyFilter === "learned" ? " on" : ""}" data-ky-filter="learned">已学会</button>
      <button type="button" class="ky-chip${enKyBlur ? " on" : ""}" id="kyBlurBtn">${enKyBlur ? "🙈 中文已模糊" : "👁 中文已显示"}</button>
      <button type="button" class="ky-chip${enKyShuffle ? " on" : ""}" id="kyShuffleBtn">${enKyShuffle ? "🔀 乱序中" : "🔀 乱序"}</button>
      <button type="button" class="ky-toolbtn" id="kyQuizBtn">🎲 随机抽查 10 词</button>
      <button type="button" class="ky-toolbtn" id="kyLearnPage" ${pageList.length ? "" : "disabled"}>✓ 本页全标学会</button>
    </div>
    ${quizHtml}
    <div class="ky-grid" id="kyGrid">${gridHtml}</div>
    <div class="ky-pager">
      <button type="button" id="kyPrev" ${enKyPage <= 1 ? "disabled" : ""}>← 上一页</button>
      <span>第 ${enKyPage} / ${pages} 页 · 当前筛选 ${list.length} 词</span>
      <button type="button" id="kyNext" ${enKyPage >= pages ? "disabled" : ""}>下一页 →</button>
    </div>
  </div>`;
  const redraw = () => drawEnKyBook(host);
  host.querySelectorAll("[data-ky-week]").forEach(b => b.onclick = () => {
    enKyWeek = parseInt(b.dataset.kyWeek, 10) || 0; enKyPage = 1; enKyQuiz = null; enKySearch = "";
    try{ localStorage.setItem("xzEngKyWeek", String(enKyWeek)); }catch(e){}
    redraw();
  });
  const inp = document.getElementById("kySearch");
  if (inp){
    inp.oninput = () => { const v = inp.value; enKySearch = v; enKyPage = 1; redraw(); const ni = document.getElementById("kySearch"); if (ni){ ni.focus(); try{ ni.setSelectionRange(v.length, v.length); }catch(e){} } };
  }
  host.querySelectorAll("[data-ky-filter]").forEach(b => b.onclick = () => {
    enKyFilter = b.dataset.kyFilter || "all"; enKyPage = 1;
    try{ localStorage.setItem("xzEngKyFilter", enKyFilter); }catch(e){}
    redraw();
  });
  const bb = document.getElementById("kyBlurBtn"); if (bb) bb.onclick = () => { enKyBlur = !enKyBlur; try{ localStorage.setItem("xzEngKyBlur", enKyBlur ? "1" : "0"); }catch(e){} redraw(); };
  const sb = document.getElementById("kyShuffleBtn"); if (sb) sb.onclick = () => { enKyShuffle = !enKyShuffle; enKyPage = 1; try{ localStorage.setItem("xzEngKyShuffle", enKyShuffle ? "1" : "0"); }catch(e){} redraw(); };
  const qb = document.getElementById("kyQuizBtn"); if (qb) qb.onclick = () => { enKyQuiz = { items:enKyQuizPick(week), idx:0, show:false }; if (!enKyQuiz.items.length){ enKyQuiz = null; toast("本周没有可抽查的单词"); } redraw(); };
  const qs = document.getElementById("kyQuizShow"); if (qs) qs.onclick = () => { if (enKyQuiz){ enKyQuiz.show = true; redraw(); } };
  const ql = document.getElementById("kyQuizLearned"); if (ql) ql.onclick = () => { const it = enKyQuiz && enKyQuiz.items[enKyQuiz.idx]; if (it){ enLearned.add(it.w); enSaveLearned(); enKyQuiz.show = true; redraw(); } };
  const qn = document.getElementById("kyQuizNext"); if (qn) qn.onclick = () => { if (!enKyQuiz) return; if (enKyQuiz.idx + 1 >= enKyQuiz.items.length){ enKyQuiz = null; toast("抽查完成 ✓"); redraw(); } else { enKyQuiz.idx++; enKyQuiz.show = false; redraw(); } };
  const qx = document.getElementById("kyQuizExit"); if (qx) qx.onclick = () => { enKyQuiz = null; redraw(); };
  const lp = document.getElementById("kyLearnPage"); if (lp) lp.onclick = () => { pageList.forEach(it => enLearned.add(it.w)); enSaveLearned(); toast("本页 " + pageList.length + " 词已标记为学会"); redraw(); };
  const pv = document.getElementById("kyPrev"); if (pv) pv.onclick = () => { if (enKyPage > 1){ enKyPage--; redraw(); host.scrollIntoView({ behavior:"smooth", block:"start" }); } };
  const nx = document.getElementById("kyNext"); if (nx) nx.onclick = () => { if (enKyPage < pages){ enKyPage++; redraw(); host.scrollIntoView({ behavior:"smooth", block:"start" }); } };
  host.querySelectorAll("[data-ky-learn]").forEach(b => b.onclick = () => {
    const w = b.dataset.kyLearn || "";
    if (enLearned.has(w)) enLearned.delete(w); else enLearned.add(w);
    enSaveLearned(); redraw();
  });
  host.querySelectorAll("[data-ky-cn]").forEach(el => el.onclick = () => {
    if (el.classList.contains("blur")){ el.classList.remove("blur"); el.title = "中文释义"; }
  });
  host.querySelectorAll("[data-ky-say]").forEach(b => b.onclick = () => { try{ enSpeak(b.dataset.kySay || ""); }catch(e){} });
}

function renderEnglish(){
  const main = document.getElementById("main");
  if (!main) return;
  if (enZone !== "words" && enZone !== "read") enZone = "words";
  /* v60: 阅读拓展（文章 / 番剧文化 / 原话台词 / 专区指南 + 六级词库）整块按需加载，不进首屏 */
  if (enZone === "read" && !window.__xzEnReadReady && window.xzLoadData){
    main.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in"><b>正在加载阅读拓展…</b><span>作品专区 · 番剧文化 · 原话台词 · 小测验（首次约 0.9MB / gzip 约 220KB，之后走浏览器缓存）</span></div></div>';
    window.xzLoadData("en:read").then(function () {
      if (typeof tab === "undefined" || tab === "english") renderEnglish();
    }, function () {
      if (typeof tab !== "undefined" && tab !== "english") return;
      main.innerHTML = '<div class="xz-en-loading" role="status" aria-live="polite"><div class="xz-en-loading-in xz-en-err"><b>阅读拓展没加载出来</b><span>可能是网络波动，点一下重试</span><button type="button" class="xz-en-retry" id="xzEnReadRetry">重试</button></div></div>';
      var b = document.getElementById("xzEnReadRetry"); if (b) b.onclick = function () { renderEnglish(); };
    });
    return;
  }
  const now = new Date();
  const weeks = enKyWeeks();
  const total = enKyList().length;
  const learnedN = enKyList().filter(it => enLearned.has(it.w)).length;
  const subGroups = [
    ["作品专区", [["mono", "物语专区", "gw-monogatari"], ["mygo", "MyGO 专区", "gw-mygo"], ["kaguya", "辉夜专区", "gw-kaguya"]]],
    ["文化阅读", [["culture", "📺 番剧文化", ""], ["reading", "阅读区", ""]]],
    ["练习", [["quotes", "🎤 原话台词", ""], ["quiz", "小测验", ""]]]
  ];
  main.innerHTML = `
    <div class="en-hero">
      <div class="en-glow"></div>
      <div class="en-hero-top"><span class="hh-crest">POSTGRAD ENGLISH</span><span class="en-date">${now.getMonth() + 1}月${now.getDate()}日 · 考研英语单词本</span></div>
      <h2 class="serif">考研英语 · 单词本</h2>
      <p>按综合词频从高到低排（最高频在第 1 周）· 每周 200 词一组 · 可模糊中文 / 回想模式 / 标记学会与筛选 · 每个单词 2 条例句（① 二次元语境 + ② 真实例句）</p>
      <div class="en-stats">
        <div><b>${total}</b><span>考研词库</span></div>
        <div><b>${weeks.length}</b><span>周分组</span></div>
        <div><b id="enLearnedN">${learnedN}</b><span>已学会</span></div>
        <div><b>${enContentCount("reading", EN_READING)}</b><span>精读文章</span></div>
        <div><b>${enContentCount("culture", EN_CULTURE)}</b><span>番剧档案</span></div>
      </div>
    </div>
    <div class="en-zones two">
      <button class="en-zone${enZone === "words" ? " on" : ""}" data-ezone="words"><b>📚 考研单词本</b><span>每周 200 词 · 模糊释义 · 两条例句 · 学会筛选</span></button>
      <button class="en-zone${enZone === "read" ? " on" : ""}" data-ezone="read"><b>📖 阅读拓展</b><span>作品专区 · 番剧文化 · 原话台词 · 小测验</span></button>
    </div>
    ${enZone === "read" ? `<div class="en-navgroups">${subGroups.map(([label, arr]) => `<div class="en-navgroup"><span>${label}</span><div class="en-tabs en-subtabs">${arr.map(([k, t, c]) => `<button data-er="${k}" class="${c} ${enReadSub === k ? "on" : ""}">${t}</button>`).join("")}</div></div>`).join("")}</div>` : ""}
    <div class="en-flow">
      <div id="enDaily"></div>
      <div id="enBody"></div>
    </div>`;
  main.querySelectorAll("[data-ezone]").forEach(b => b.onclick = () => {
    if (enZone === b.dataset.ezone) return;
    enZone = b.dataset.ezone; enQuiz = null; enQ = ""; enRdId = null; enCultId = null; enStudy = null; enRdWork = "all"; enRdKind = "all";
    renderEnglish();
  });
  main.querySelectorAll("[data-er]").forEach(b => b.onclick = () => {
    enReadSub = b.dataset.er; enQuiz = null; enRdId = null; enCultId = null;
    main.querySelectorAll("[data-er]").forEach(x => x.classList.toggle("on", x === b));
    drawEnBody();
  });
  if (enZone === "read") drawEnDaily(); else { const d = document.getElementById("enDaily"); if (d) d.style.display = "none"; }
  drawEnBody();
}

function drawEnDaily(){
  const host = document.getElementById("enDaily");
  if (!host) return;
  const d = enDaily(), q = enDailySay();
  host.innerHTML = `<div class="en-dcard">
    <div class="en-dhd"><span class="en-dtag">每日一词</span><span>${d.tag === "官方" ? "官方英文" : d.tag === "名句" ? "名台词" : d.work ? (EN_WORK_META[d.work] || EN_WORK_META.other)[0] + " · 词库" : "二次元例句"}</span></div>
    <div class="en-dw"><b class="serif">${esc(d.w)}</b><span>${esc(d.ipa || "")}</span><button class="en-say" data-say="${esc(d.w)}" title="朗读">🔊</button></div>
    <div class="en-dcn">${esc(d.pos || "")} ${esc(d.cn)}</div>
    <div class="en-den">“${esc(d.en)}”</div>
    <div class="en-dzh">${esc(d.zh)}</div>
    <div class="en-src">—— ${esc(d.src)}${d.who ? " · " + esc(d.who) : ""}</div>
  </div>
  <div class="en-dcard en-saycard">
    <div class="en-dhd"><span class="en-dtag q">每日一句</span><span>动漫口语 · 今天这样说</span></div>
    <div class="en-den" style="margin-top:7px">“${esc(q.en)}”</div>
    <div class="en-dzh">${esc(q.zh)}</div>
    <div class="en-q-note"><b>口语点</b>${esc(q.note)}</div>
    <div class="en-q-sayrow"><button class="en-btn" id="enSayPlay">🔊 跟读一遍</button><span class="en-src">${esc(q.src)}</span></div>
  </div>`;
  host.querySelector("[data-say]").onclick = () => enSpeak(d.w);
  const qb = host.querySelector("#enSayPlay"); if (qb) qb.onclick = () => enSpeak(q.en);
}

function drawEnBody(){
  const host = document.getElementById("enBody");
  if (!host) return;
  const dcard = document.getElementById("enDaily");
  if (enZone === "words" || enZone === "home" || enZone === "study"){
    if (dcard) dcard.style.display = "none";
    drawEnKyBook(host);
    return;
  }
  if (dcard) dcard.style.display = (enReadSub === "reading" || enReadSub === "culture") ? "none" : "";
  if (enReadSub === "mono"){ drawEnGuide(host, "monogatari"); return; }
  if (enReadSub === "kaguya"){ drawEnGuide(host, "kaguya"); return; }
  if (enReadSub === "mygo"){ drawEnMygo(host); return; }
  if (enReadSub === "quotes"){ drawEnQuotes(host); return; }
  if (enReadSub === "quiz"){ drawEnQuiz(host); return; }
  if (enReadSub === "culture"){ drawEnCulture(host); return; }
  drawEnReading(host);
}

function enListKey(it){ return it.w || it.p; }

function enCard(it, isW){
  const k = enListKey(it);
  const on = enLearned.has(k);
  return `<div class="en-card">
    <div class="en-c-top">
      <div class="en-c-w"><b class="serif">${esc(k)}</b><span>${esc(it.ipa || "")}</span></div>
      ${isW ? `<button class="en-fav${enFav.has(k) ? " on" : ""}" data-fav="${esc(k)}" title="收藏到收藏夹">${enFav.has(k) ? "★" : "☆"}</button>` : ""}
      <button class="en-say" data-say="${esc(k)}" title="朗读">🔊</button>
      <button class="en-learn${on ? " on" : ""}" data-learn="${esc(k)}">${on ? "已学会 ✓" : "学会了"}</button>
    </div>
    <div class="en-c-cn">${it.pos ? `<i>${esc(it.pos)}</i>` : ""}${esc(it.cn)}</div>
    <div class="en-c-en"><span class="en-quote">“</span>${esc(it.en)}</div>
    <div class="en-c-zh">${esc(it.zh)}</div>
    <div class="en-c-src"><span>—— ${esc(it.src)}${it.who ? " · " + esc(it.who) : ""}<span class="en-tag${enTagCls(it.tag)}">${esc(it.tag || "例句")}</span></span><button class="en-exsay" data-say="${esc(it.en || "")}" title="朗读例句">🔊 例句</button></div>
  </div>`;
}

function drawEnList(){
  const wrap = document.getElementById("enList");
  if (!wrap) return;
  const isW = enSub === "words";
  const list = isW ? EN_WORDS : EN_PHRASES;
  const q = enQ.trim().toLowerCase();
  let items = list.filter(it => isW ? (enCat === "all" || it.cat === enCat) : true);
  if (q) items = items.filter(it => (enListKey(it) + " " + it.cn + " " + it.en + " " + it.zh + " " + (it.src || "")).toLowerCase().includes(q));
  wrap.innerHTML = `<div class="en-count">共 ${items.length} 条${q ? " · 搜索「" + esc(enQ) + "」" : ""}</div>` +
    (items.length ? items.map(it => enCard(it, isW)).join("") : `<div class="hint">没有找到匹配的内容，换个关键词试试</div>`);
  wrap.querySelectorAll("[data-say]").forEach(b => b.onclick = e => { e.stopPropagation(); enSpeak(b.dataset.say); });
  wrap.querySelectorAll("[data-learn]").forEach(b => b.onclick = e => {
    e.stopPropagation();
    const k = b.dataset.learn;
    if (enLearned.has(k)) enLearned.delete(k); else enLearned.add(k);
    enSaveLearned();
    const on = enLearned.has(k);
    b.classList.toggle("on", on);
    b.textContent = on ? "已学会 ✓" : "学会了";
    const n = document.getElementById("enLearnedN");
    if (n) n.textContent = enLearned.size;
    if (typeof enRefreshBookProgress === "function") enRefreshBookProgress();
  });
}

/* ---- 英语角 · 单词打卡 ---- */
let enCheck = {};
try{ enCheck = JSON.parse(localStorage.getItem("xzEngCheckin") || "{}") || {}; }catch(e){ enCheck = {}; }
function enSaveCheck(){ try{ localStorage.setItem("xzEngCheckin", JSON.stringify(enCheck)); }catch(e){} }
function enDateStr(d){ d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function enCk(){
  const ds = enDateStr();
  if (!enCheck[ds] || typeof enCheck[ds] !== "object") enCheck[ds] = { words:{}, done:false };
  if (!enCheck[ds].words) enCheck[ds].words = {};
  if (!enCheck[ds].read) enCheck[ds].read = {};
  if (!enCheck[ds].study) enCheck[ds].study = {};
  return enCheck[ds];
}
function enHash(s){ let h = 0; for (let i = 0; i < s.length; i++){ h = (h * 31 + s.charCodeAt(i)) | 0; } return Math.abs(h); }
function enPlanPool(){ const p = enBookList(enGetBook()); return p.length >= 12 ? p : EN_CET6; }
function enTodayPlan(){
  const base = enDateStr();
  return enPlanPool().map(w => ({ w: w, k: enHash(base + "|" + w.w) })).sort((x, y) => x.k - y.k).slice(0, 12).map(o => o.w);
}
function enStreak(){
  let n = 0; const d = new Date();
  if (!(enCheck[enDateStr(d)] && enCheck[enDateStr(d)].done)) d.setDate(d.getDate() - 1);
  while (enCheck[enDateStr(d)] && enCheck[enDateStr(d)].done){ n++; d.setDate(d.getDate() - 1); }
  return n;
}
function enDoneDays(){ return Object.keys(enCheck).filter(k => enCheck[k] && enCheck[k].done).length; }
const EN_CK_GOAL = 10;

/* ---- 英语角 · 文章阅读 ---- */
let enRdWork = "all", enRdId = null, enRdZh = true, enRdKind = "all", enRdSize = 1;
try{ const _rdraw = localStorage.getItem("xzEngRdSize"); if (_rdraw !== null){ const _rds = +_rdraw; if (_rds === 0 || _rds === 1 || _rds === 2) enRdSize = _rds; } }catch(e){}
function enRdKindOf(x){ return (x && x.kind) || "精读"; }
function enRdKindCls(k){ return k === "采访" ? "k-itv" : k === "杂谈" ? "k-ess" : "k-rd"; }
function enRdUpdateProg(){
  const bar = document.getElementById("enRdProg");
  if (!bar) return;
  const art = document.querySelector(".en-rd-article");
  if (!art) return;
  const r = art.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const total = Math.max(1, r.height - vh * 0.45);
  let p = (vh * 0.62 - r.top) / total;
  p = Math.max(0, Math.min(1, p));
  bar.style.width = Math.round(p * 100) + "%";
}
if (typeof window !== "undefined" && !window.__enRdProgBound){
  window.__enRdProgBound = true;
  window.addEventListener("scroll", enRdUpdateProg, { passive: true, capture: true });
  window.addEventListener("resize", enRdUpdateProg);
}
function enRdApplySize(host){
  const art = host && host.querySelector(".en-rd-article");
  if (!art) return;
  art.classList.remove("sz-0", "sz-1", "sz-2");
  art.classList.add("sz-" + enRdSize);
  const d = host.querySelector("#enRdFsDown"), u = host.querySelector("#enRdFsUp");
  if (d) d.disabled = enRdSize <= 0;
  if (u) u.disabled = enRdSize >= 2;
}
function enWordPopClose(){ const p = document.getElementById("enWordPop"); if (p) p.remove(); }
function enWordPop(w){
  if (!w) return;
  enWordPopClose();
  const it = enFindWord(w) || { w: w, cn: "（词库暂未收录）", pos: "", ipa: "", en: "", zh: "" };
  const fav = typeof enFav !== "undefined" && enFav.has(it.w);
  const el = document.createElement("div");
  el.id = "enWordPop"; el.className = "en-wordpop";
  el.innerHTML = `<div class="en-wp-in">
    <div class="en-wp-top"><b>${esc(it.w)}</b>${it.ipa ? `<span>${esc(it.ipa)}</span>` : ""}${it.pos ? `<i>${esc(it.pos)}</i>` : ""}<button class="en-wp-x" id="enWpX" title="关闭">✕</button></div>
    <div class="en-wp-cn">${esc(it.cn || "")}</div>
    ${it.en ? `<div class="en-wp-ex">“${esc(it.en)}”<i>${esc(it.zh || "")}</i></div>` : ""}
    <div class="en-wp-btns"><button id="enWpSay">🔊 朗读单词</button><button id="enWpFav" class="${fav ? "on" : ""}">${fav ? "★ 已收藏" : "☆ 收藏生词"}</button></div>
  </div>`;
  document.body.appendChild(el);
  el.querySelector("#enWpX").onclick = e => { e.stopPropagation(); el.remove(); };
  el.querySelector("#enWpSay").onclick = e => { e.stopPropagation(); enSpeak(it.w); };
  el.querySelector("#enWpFav").onclick = e => {
    e.stopPropagation();
    if (typeof enFavToggle !== "function") return;
    enFavToggle(it.w);
    const on = enFav.has(it.w);
    const b = e.currentTarget;
    b.classList.toggle("on", on);
    b.textContent = on ? "★ 已收藏" : "☆ 收藏生词";
    toast(on ? "已收藏「" + it.w + "」到生词本 ★" : "已取消收藏「" + it.w + "」");
  };
  el.addEventListener("click", ev => { if (ev.target === el) el.remove(); });
}
let enReadDone = {};
try{
  enReadDone = JSON.parse(localStorage.getItem("xzEngReadDone") || "{}") || {};
  Object.keys(enCheck).forEach(k => { const rr = enCheck[k]; if (rr && rr.read) Object.keys(rr.read).forEach(id => { if (!enReadDone[id]) enReadDone[id] = 1; }); });
}catch(e){ enReadDone = {}; }
function enRdSaveDone(){ try{ localStorage.setItem("xzEngReadDone", JSON.stringify(enReadDone)); }catch(e){} }
function enRdDoneSet(){ return enReadDone; }
function enRdPlain(t){ return String(t).replace(/\{([^{}|]+)\|[^{}|]+\}/g, "$1"); }
function enRdMark(text){
  return esc(text).replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (m, s, k) => `<b class="en-hl" data-hw="${k}">${s}</b>`);
}
function enBindSayLearn(wrap){
  if (!wrap) return;
  wrap.querySelectorAll("[data-say]").forEach(b => b.onclick = e => { e.stopPropagation(); enSpeak(b.dataset.say); });
  wrap.querySelectorAll("[data-learn]").forEach(b => b.onclick = e => {
    e.stopPropagation();
    const k = b.dataset.learn;
    if (enLearned.has(k)) enLearned.delete(k); else enLearned.add(k);
    enSaveLearned();
    const on = enLearned.has(k);
    b.classList.toggle("on", on);
    b.textContent = on ? "已学会 ✓" : "学会了";
    const n = document.getElementById("enLearnedN");
    if (n) n.textContent = enLearned.size;
    if (typeof enRefreshBookProgress === "function") enRefreshBookProgress();
  });
  wrap.querySelectorAll("[data-fav]").forEach(b => b.onclick = e => {
    e.stopPropagation();
    const w = b.dataset.fav;
    enFavToggle(w);
    const on = enFav.has(w);
    b.classList.toggle("on", on);
    b.textContent = on ? "★" : "☆";
    const n = document.getElementById("enFavN"); if (n) n.textContent = enFav.size;
    toast(on ? "已收藏「" + w + "」到收藏夹 ★" : "已取消收藏「" + w + "」");
  });
}

/* drawEnReading / enRdCardHtml / drawEnGuide 见文件后部「阅读区重构」段 */

function enGoStudyWord(w){
  enSetBook("cet6"); enZone = "study"; enStudy = null; enShowList = true; enShowPhr = false;
  enQ6 = w; enF6 = "all"; enW6 = "all";
  renderEnglish();
  setTimeout(() => {
    const c = document.querySelector('#enC6List .en-card');
    if (c){ c.scrollIntoView({ behavior:"smooth", block:"center" }); c.classList.add("flash"); }
  }, 150);
}

function drawEnArticle(host, a){
  const m = EN_WORK_META[a.work] || EN_WORK_META.other;
  const rd = enRdDoneSet();
  const done = !!rd[a.id];
  const kind = enRdKindOf(a);
  const gwArt = a.work === "monogatari" ? "gw-monogatari" : a.work === "mygo" ? "gw-mygo" : a.work === "kaguya" ? "gw-kaguya" : "";
  const voc = (a.words || []).map(k => EN_CET6.filter(x => x.w === k)[0]).filter(Boolean);
  host.innerHTML = `
    <div class="en-rd-head">
      <button class="en-btn" id="enRdBack">← 返回列表</button>
      <span class="en-rd-sp"></span>
      <button class="en-btn" id="enRdZh">译文：${enRdZh ? "开" : "关"}</button>
      <button class="en-btn" id="enRdSay">🔊 读全文</button>
    </div>
    <div class="en-rd-tools">
      <span>阅读进度</span>
      <span class="en-rd-prog"><i id="enRdProg"></i></span>
      <button class="en-rd-fs" id="enRdFsDown" title="缩小字号">A−</button>
      <button class="en-rd-fs" id="enRdFsUp" title="放大字号">A＋</button>
    </div>
    <div class="en-rd-article gw-art ${gwArt} sz-${enRdSize}">
      <div class="en-rd-badges"><span class="en-wb ${m[1]}">${m[0]}</span><span class="en-tag en-rd-kind ${enRdKindCls(kind)}">${esc(kind)}</span><span class="en-tag">${esc(a.level)}</span><span class="en-tag">${a.mins} 分钟</span>${done ? `<span class="en-tag o">✓ 已读完</span>` : ""}</div>
      <h3>${esc(a.title)}</h3>
      <div class="en-rd-zt">${esc(a.zt)}</div>
      ${a.eval ? `<div class="en-rd-eval"><span>一句话评价</span><p><b>“${esc(a.eval.en)}”</b><i>${esc(a.eval.zh)}</i></p></div>` : ""}
      ${a.paras.map(p => `<div class="en-rd-p"><div class="en-rd-en">${enRdMark(p.en)}</div>${enRdZh && p.zh ? `<div class="en-rd-zh">${esc(p.zh)}</div>` : ""}</div>`).join("")}
      ${a.fans && a.fans.length ? `<div class="en-rd-fans"><b>💬 粉丝怎么看</b>${a.fans.map(f => `<div class="en-rd-fan">“${esc(f.en)}”<i>${esc(f.zh)}</i></div>`).join("")}</div>` : ""}
      <div class="en-rd-src">依据：${esc(a.frm)}</div>
      <button class="en-rd-done${done ? " on" : ""}" id="enRdDone">${done ? "✓ 已读完这篇" : "读完了 ✓"}</button>
    </div>
    <div class="en-rd-voc-hd"><b>本文生词</b><span>${voc.length} 词 · 点文中高亮查词 · 点 🔊 听发音</span></div>
    <div id="enRdVoc">${voc.map(enC6Card).join("")}</div>`;
  host.querySelector("#enRdBack").onclick = () => { enRdId = null; drawEnReading(host); };
  host.querySelector("#enRdZh").onclick = () => { enRdZh = !enRdZh; const y0 = window.scrollY; drawEnArticle(host, a); window.scrollTo(0, y0); };
  host.querySelector("#enRdSay").onclick = () => enSpeak(a.paras.map(p => enRdPlain(p.en)).join(" "));
  const fsD = host.querySelector("#enRdFsDown"), fsU = host.querySelector("#enRdFsUp");
  if (fsD) fsD.onclick = () => { if (enRdSize > 0){ enRdSize--; try{ localStorage.setItem("xzEngRdSize", String(enRdSize)); }catch(e){} enRdApplySize(host); } };
  if (fsU) fsU.onclick = () => { if (enRdSize < 2){ enRdSize++; try{ localStorage.setItem("xzEngRdSize", String(enRdSize)); }catch(e){} enRdApplySize(host); } };
  host.querySelector("#enRdDone").onclick = () => {
    const r = enRdDoneSet(), t = enCk();
    if (r[a.id]){ delete r[a.id]; if (t.read) delete t.read[a.id]; }
    else { r[a.id] = 1; t.read[a.id] = 1; toast("读完一篇！已记入今日阅读"); }
    enRdSaveDone(); enSaveCheck();
    const y0 = window.scrollY;
    drawEnArticle(host, a);
    window.scrollTo(0, y0);
  };
  enBindSayLearn(host);
  host.querySelectorAll(".en-hl").forEach(b => b.onclick = () => enWordPop(b.dataset.hw));
  enRdApplySize(host);
  setTimeout(enRdUpdateProg, 60);
}

function drawEnMygo(host){
  const M = EN_MYGO;
  const arts = EN_READING.filter(a => a.work === "mygo");
  host.innerHTML = `
    <div class="en-m-intro gw-hero-mygo">
      <span class="en-m-badge">BanG Dream! It's MyGO!!!!!</span>
      <h3 class="serif">MyGO!!!!! · 作品专区</h3>
      <p>官方英文资料：简介逐句拆解 · 官方标语 · 13 集英文标题 · 五名成员 · 故事梗概 · 粉丝英文表达 · 乐队词汇 · 官方原文精读</p>
    </div>

    <div class="en-m-hd"><b>① 官方英文简介</b><span>一句一句读</span></div>
    ${M.intro.map((s, i) => `
      <div class="en-sent">
        <div class="en-s-en"><span>${esc(s.en)}</span><button class="en-say" data-mygo="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
        <ul class="en-s-tips">${s.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`).join("")}

    <div class="en-m-hd"><b>② 官方标语</b><span>MyGO 的两句灵魂台词</span></div>
    <div class="en-slogans">${M.slogans.map((s, i) => `
      <div class="en-slogan">
        <div class="en-s-en"><span>“${esc(s.en)}”</span><button class="en-say" data-mygo="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>③ 13 集英文标题</b><span>Crunchyroll 官方英文字幕</span></div>
    <div class="en-eps">${M.eps.map(e => `
      <div class="en-ep"><span class="en-ep-n">EP${e[0]}</span>
        <div><b>${esc(e[1])}</b><span>${esc(e[2])}</span></div></div>`).join("")}</div>

    <div class="en-m-hd"><b>④ 五个人，五个英文名</b><span>角色 / 声部 / 一句话</span></div>
    <div class="en-roles">${M.roles.map(r => `
      <div class="en-role">
        <div class="en-role-av">${esc(r[1].slice(0, 1))}</div>
        <div class="en-role-b"><b>${esc(r[0])} <i>${esc(r[1])}</i></b>
          <span>${esc(r[2])}</span><p>${esc(r[3])}</p></div>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>⑤ 故事梗概 · Story in Five Lines</b><span>用五句英文讲完 MyGO · 点 🔊 听读</span></div>
    <div class="en-sents">${M.story.map(s => `
      <div class="en-sent">
        <div class="en-s-en"><span>${esc(s.en)}</span><button class="en-say" data-mygo="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
        <ul class="en-s-tips">${s.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>⑥ 读懂粉丝怎么说</b><span>同人讨论观点 → 英文表达 · 附语言点</span></div>
    <div class="en-sents">${M.fanviews.map(s => `
      <div class="en-sent">
        <div class="en-s-en"><span>${esc(s.en)}</span><button class="en-say" data-mygo="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
        <ul class="en-s-tips">${s.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>⑦ 乐队的十个英文词</b><span>看番前先学会</span></div>
    <div class="en-gloss">${M.glossary.map(g => `
      <div class="en-gloss-it">
        <div class="en-gloss-b"><b>${esc(g[0])}</b><button class="en-say" data-mygo="${esc(g[0])}" title="朗读">🔊</button></div>
        <i>${esc(g[1])}</i>
        <p>${esc(g[2])}</p>
      </div>`).join("")}</div>

    <div class="en-m-hd"><b>⑧ 官方原文精读</b><span>点高亮的词 → 查词卡</span></div>
    <div class="en-c6-reads">${EN_CET6_READ.map(r => `<div class="en-c6-read"><div class="en-c6-src">${esc(r.src)}</div><div class="en-c6-txt">${enC6Mark(r.txt)}</div></div>`).join("")}</div>

    <div class="en-m-hd"><b>📚 专区精读 · ${arts.length} 篇</b><span>角色介绍 · 评价 · 粉丝看法</span></div>
    <div class="en-rd-list">${arts.map(enRdCardHtml).join("")}</div>

    <div class="en-m-note">${esc(M.wordnote)}</div>`;
  host.querySelectorAll("[data-mygo]").forEach(b => b.onclick = () => enSpeak(b.dataset.mygo));
  host.querySelectorAll(".en-hl").forEach(b => b.onclick = () => enWordPop(b.dataset.hw));
  host.querySelectorAll("[data-rd]").forEach(c => c.onclick = () => enOpenArticle(c.dataset.rd, "mygo"));
}

function enQuizShuffle(a){ return a.slice().sort(() => Math.random() - 0.5); }
function enQuizBlank(en, w){
  try{
    const src = String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return esc(String(en).replace(new RegExp("\\b" + src + "[a-z]*", "i"), "______"));
  }catch(e){ return esc(en); }
}
function enQuizBest(){
  try{ return +(localStorage.getItem("xzEngQuizBest") || 0) || 0; }catch(e){ return 0; }
}
function enSpellBest(){
  try{ return +(localStorage.getItem("xzEngSpellBest") || 0) || 0; }catch(e){ return 0; }
}
function enListenBest(){
  try{ return +(localStorage.getItem("xzEngListenBest") || 0) || 0; }catch(e){ return 0; }
}
const EN_QUIZ_TYPE = { cn2en: "看中文 · 选单词", en2cn: "看单词 · 选释义", cloze: "例句填空 · 选单词", listen: "听音 · 选释义" };

/* ---- 错题本（localStorage: xzEngQuizWrong） ---- */
function enWrongGet(){
  try{ const a = JSON.parse(localStorage.getItem("xzEngQuizWrong") || "[]"); return Array.isArray(a) ? a.filter(x => typeof x === "string") : []; }catch(e){ return []; }
}
function enWrongSave(a){ try{ localStorage.setItem("xzEngQuizWrong", JSON.stringify(a)); }catch(e){} }
function enFindWord(w){
  const all = EN_WORDS.concat(EN_BOOKS.cet4.list, EN_BOOKS.cet6.list, EN_BOOKS.kaoyan.list);
  return all.filter(x => x.w === w && !x.stub)[0] || null; /* v60: 跳过考研索引占位对象 */
}
function enQuizCommitWrong(){
  const Q = enQuiz; if (!Q || Q.wrongCommitted) return;
  Q.wrongCommitted = true;
  const wrongSet = new Set(Q.wrong || []);
  let a = enWrongGet();
  wrongSet.forEach(w => { if (w && a.indexOf(w) < 0) a.push(w); });
  Q.list.forEach(it => { if (it.w && !wrongSet.has(it.w)) a = a.filter(x => x !== it.w); });
  enWrongSave(a);
}

function enQuizStart(mode){
  mode = mode === "basic" ? "basic" : mode === "wrong" ? "wrong" : mode === "listen" ? "listen" : "book";
  /* v60: 词书数据按块懒加载（cet4 单独一块；cet6 在阅读拓展块里），没到位先补拉再开局 */
  if (mode !== "basic" && mode !== "wrong" && window.xzLoadData){
    const bkq = enGetBook();
    const need = (bkq === "cet4" && !EN_CET4_NEW.length) ? "en:cet4" : (bkq === "cet6" && !EN_CET6.length) ? "en:read" : null;
    if (need){ window.xzLoadData(need).then(() => enQuizStart(mode), () => toast("词库没加载出来，稍后再试")); return; }
  }
  let bank;
  if (mode === "wrong"){
    bank = enWrongGet().map(enFindWord).filter(Boolean);
    if (!bank.length){ toast("错题本是空的，先做一组测验吧"); return; }
  } else bank = mode === "basic" ? EN_WORDS : enBookList(enGetBook());
  const pool = mode === "basic" ? EN_WORDS : enBookList(enGetBook());
  const picked = enQuizShuffle(bank).slice(0, 10);
  const wordRe = w => new RegExp("\\b" + String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z]*\\b", "i");
  const list = picked.map(w => {
    const wrongCn = enQuizShuffle(pool).filter(o => o.w !== w.w && o.cn && o.cn !== w.cn).slice(0, 3).map(o => o.cn);
    const wrongW = enQuizShuffle(pool).filter(o => o.w !== w.w).slice(0, 3).map(o => o.w);
    let types;
    if (mode === "listen") types = ["listen"];
    else {
      types = ["cn2en", "en2cn", "listen"];
      if (w.en && wordRe(w.w).test(w.en)) types.push("cloze");
    }
    const type = types[Math.floor(Math.random() * types.length)];
    if (type === "listen"){
      return { type: "listen", w: w.w, ans: w.cn, opts: enQuizShuffle([w.cn].concat(wrongCn)),
        qHtml: `<button class="en-btn en-q-play" id="enQuizPlay">🔊 播放发音</button><div class="en-q-lhint">听发音，选出正确的中文释义</div>`, en: w.en, zh: w.zh };
    }
    if (type === "en2cn"){
      return { type: type, w: w.w, ans: w.cn, opts: enQuizShuffle([w.cn].concat(wrongCn)),
        qHtml: `单词 <b class="serif en-q-word">${esc(w.w)}</b> 的中文意思是？`, en: w.en, zh: w.zh };
    }
    if (type === "cloze"){
      return { type: type, w: w.w, ans: w.w, opts: enQuizShuffle([w.w].concat(wrongW)),
        qHtml: `选词填空：<b class="en-q-blank">${enQuizBlank(w.en, w.w)}</b>`, en: w.en, zh: w.zh };
    }
    return { type: "cn2en", w: w.w, ans: w.w, opts: enQuizShuffle([w.w].concat(wrongW)),
      qHtml: `哪个单词的意思是：<b>${esc(w.cn)}</b>？`, en: w.en, zh: w.zh };
  });
  enQuiz = { mode: mode, i: 0, score: 0, list: list, picked: null, done: false, wrong: [] };
  drawEnQuiz(document.getElementById("enBody"));
}

/* ---- 拼写挑战：听发音 + 看中文 + 例句挖空 → 输入单词 ---- */
function enSpellStart(bkMode){
  bkMode = bkMode === "basic" ? "basic" : "book";
  if (bkMode === "book" && window.xzLoadData){
    const bkq = enGetBook();
    const need = (bkq === "cet4" && !EN_CET4_NEW.length) ? "en:cet4" : (bkq === "cet6" && !EN_CET6.length) ? "en:read" : null;
    if (need){ window.xzLoadData(need).then(() => enSpellStart(bkMode), () => toast("词库没加载出来，稍后再试")); return; }
  }
  const bank = bkMode === "basic" ? EN_WORDS : enBookList(enGetBook());
  const picked = enQuizShuffle(bank).slice(0, 10);
  const list = picked.map(w => ({ type: "spell", w: w.w, ans: w.w, cn: w.cn, pos: w.pos || "", ipa: w.ipa || "", en: w.en || "", zh: w.zh || "" }));
  enQuiz = { mode: "spell", bkMode: bkMode, i: 0, score: 0, list: list, picked: null, pickedOk: false, val: "", done: false, wrong: [] };
  drawEnQuiz(document.getElementById("enBody"));
  if (list[0]) enSpeak(list[0].ans);
  try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
}

function enQuizIntro(host){
  const best = enQuizBest(), lBest = enListenBest(), sBest = enSpellBest(), wn = enWrongGet().length;
  const bkName = esc(EN_BOOKS[enGetBook()].name);
  host.innerHTML = `
    <div class="en-quiz-intro">
      <div class="en-q-ico">✎</div>
      <b>单词小测验</b>
      <p>每次 10 题 · 五种玩法：看中文选单词 / 看单词选释义 / 例句填空 / 听音选义 / 听音拼写</p>
      <div class="en-q-btns">
        <button class="en-btn primary" id="enQuizGo">综合测验 · 当前词书《${bkName}》</button>
        <button class="en-btn" id="enQuizListen">🎧 纯听力 · 听音辨词</button>
        <button class="en-btn" id="enQuizSpell">✍️ 拼写挑战 · 听发音写单词</button>
        <button class="en-btn" id="enQuizGo6">入门词 ${EN_WORDS.length}</button>
        <button class="en-btn" id="enQuizWrong"${wn ? "" : " disabled"}>📕 错题重练 ${wn}</button>
      </div>
      <p class="en-q-tip">${best ? `🏅 综合最佳：<b>${best} / 10</b> · ` : ""}${lBest ? `🎧 听力最佳：<b>${lBest} / 10</b> · ` : ""}${sBest ? `✍️ 拼写最佳：<b>${sBest} / 10</b> · ` : ""}${wn ? `📕 错题本 ${wn} 词 · ` : ""}题目从当前所选词书里随机抽</p>
    </div>`;
  host.querySelector("#enQuizGo").onclick = () => enQuizStart("book");
  host.querySelector("#enQuizListen").onclick = () => enQuizStart("listen");
  host.querySelector("#enQuizGo6").onclick = () => enQuizStart("basic");
  host.querySelector("#enQuizSpell").onclick = () => enSpellStart("book");
  host.querySelector("#enQuizWrong").onclick = () => enQuizStart("wrong");
}

function drawEnQuiz(host){
  if (!host) return;
  if (!enQuiz){ enQuizIntro(host); return; }
  if (enQuiz.mode === "spell") return drawEnSpell(host);
  if (enQuiz.done){
    const n = enQuiz.list.length, sc = enQuiz.score;
    const isListen = enQuiz.mode === "listen";
    const bKey = isListen ? "xzEngListenBest" : "xzEngQuizBest";
    let best = isListen ? enListenBest() : enQuizBest(), isNew = false;
    if (sc > best){ best = sc; isNew = true; try{ localStorage.setItem(bKey, String(sc)); }catch(e){} }
    const wn = enWrongGet().length;
    host.innerHTML = `<div class="en-quiz-intro">
        <div class="en-q-ico">${sc === n ? "🏆" : sc >= n * 0.6 ? "🎉" : "💪"}</div>
        <b>答对 ${sc} / ${n} 题</b>
        <p>${sc === n ? "全对！soyorin 英语角的高手就是你" : sc >= n * 0.6 ? "不错，再刷一遍会记得更牢" : "别急，回去翻翻单词本再来"}</p>
        <p class="en-q-tip">${isNew ? "🎊 刷新历史最佳！" : (isListen ? "🎧 听力最佳：" : "🏅 历史最佳：") + best + " / " + n}${(enQuiz.wrong || []).length ? " · 本轮错题已收录 📕" : " · 本轮全对"}${wn ? " · 错题本共 " + wn + " 词" : ""}</p>
        ${(() => { const wl = [...new Set(enQuiz.wrong || [])].map(enFindWord).filter(Boolean); return wl.length ? `<div class="en-q-wrongs"><b>本轮错题 · 点单词再听一遍</b>${wl.map(w => `<button class="en-q-ww" data-qplay="${esc(w.w)}"><b>${esc(w.w)}</b><i>${esc(w.cn)}</i>🔊</button>`).join("")}</div>` : ""; })()}
        <div class="en-q-btns"><button class="en-btn primary" id="enQuizAgain">再来一组</button>${wn ? `<button class="en-btn" id="enQuizWrong2">📕 错题重练</button>` : ""}<button class="en-btn" id="enQuizBack">回学习大厅</button></div>
      </div>`;
    host.querySelector("#enQuizAgain").onclick = () => enQuizStart(enQuiz.mode);
    host.querySelectorAll("[data-qplay]").forEach(b => b.onclick = () => enSpeak(b.dataset.qplay));
    const w2 = host.querySelector("#enQuizWrong2"); if (w2) w2.onclick = () => enQuizStart("wrong");
    host.querySelector("#enQuizBack").onclick = () => { enQuiz = null; enZone = "home"; enQ = ""; enReadSub = "quiz"; renderEnglish(); };
    return;
  }
  const cur = enQuiz.list[enQuiz.i];
  const picked = enQuiz.picked;
  host.innerHTML = `<div class="en-quiz">
    <div class="en-q-top"><span>第 ${enQuiz.i + 1} / ${enQuiz.list.length} 题 · ${EN_QUIZ_TYPE[cur.type] || ""}</span><span>得分 <b>${enQuiz.score}</b></span></div>
    <div class="en-q-bar"><i style="width:${Math.round(enQuiz.i / enQuiz.list.length * 100)}%"></i></div>
    <div class="en-q-q">${cur.qHtml}</div>
    <div class="en-q-opts${(cur.type === "en2cn" || cur.type === "listen") ? " cn" : ""}">${cur.opts.map((o, j) => {
      let cls = "";
      if (picked !== null){ if (o === cur.ans) cls = " right"; else if (j === picked) cls = " wrong"; }
      return `<button class="en-opt${cls}" data-idx="${j}"${picked !== null ? " disabled" : ""}>${esc(o)}</button>`;
    }).join("")}</div>
    <div class="en-q-kb">⌨️ 键盘：1–4 或 A–D 选答案 · Enter 下一题</div>
    ${picked !== null ? `<div class="en-q-fb ${cur.opts[picked] === cur.ans ? "ok" : "no"}">
      <b>${cur.opts[picked] === cur.ans ? "✓ 回答正确" : "✗ 正确答案：" + esc(cur.ans)}</b>
      <div class="en-q-ex">“${esc(cur.en)}”</div>
      <div class="en-q-zh">${esc(cur.zh)}</div>
      <button class="en-btn primary" id="enQuizNext">${enQuiz.i + 1 >= enQuiz.list.length ? "看成绩" : "下一题 →"}</button>
    </div>` : ""}
  </div>`;
  host.querySelectorAll(".en-opt").forEach(b => b.onclick = () => {
    if (enQuiz.picked !== null) return;
    enQuiz.picked = +b.dataset.idx;
    if (cur.opts[enQuiz.picked] === cur.ans) enQuiz.score++; else enQuiz.wrong.push(cur.w);
    drawEnQuiz(host);
  });
  const playQ = host.querySelector("#enQuizPlay");
  if (playQ) playQ.onclick = e => { e.stopPropagation(); enSpeak(cur.w); };
  if (cur.type === "listen" && picked === null) setTimeout(() => enSpeak(cur.w), 160);
  const nx = host.querySelector("#enQuizNext");
  if (nx) nx.onclick = () => {
    enQuiz.i++; enQuiz.picked = null;
    if (enQuiz.i >= enQuiz.list.length){ enQuiz.done = true; enQuizCommitWrong(); }
    drawEnQuiz(host);
  };
}

function drawEnSpell(host){
  if (!host || !enQuiz) return;
  if (enQuiz.done){
    const n = enQuiz.list.length, sc = enQuiz.score;
    let best = enSpellBest(), isNew = false;
    if (sc > best){ best = sc; isNew = true; try{ localStorage.setItem("xzEngSpellBest", String(sc)); }catch(e){} }
    const wn = enWrongGet().length;
    host.innerHTML = `<div class="en-quiz-intro">
        <div class="en-q-ico">${sc === n ? "🏆" : sc >= n * 0.6 ? "🎉" : "💪"}</div>
        <b>拼写正确 ${sc} / ${n} 题</b>
        <p>${sc === n ? "全拼对了！听音拼写满分" : sc >= n * 0.6 ? "不错，错的词已经收进错题本，回头再拼一遍" : "听不清没关系，点 🔊 多听几遍再来"}</p>
        <p class="en-q-tip">${isNew ? "🎊 刷新拼写最佳！" : "🏅 拼写最佳：" + best + " / " + n}${(enQuiz.wrong || []).length ? " · 错词已存入错题本 📕" : " · 本轮全对"}${wn ? " · 错题本共 " + wn + " 词" : ""}</p>
        ${(() => { const wl = [...new Set(enQuiz.wrong || [])].map(enFindWord).filter(Boolean); return wl.length ? `<div class="en-q-wrongs"><b>本轮错题 · 点单词再听一遍</b>${wl.map(w => `<button class="en-q-ww" data-qplay="${esc(w.w)}"><b>${esc(w.w)}</b><i>${esc(w.cn)}</i>🔊</button>`).join("")}</div>` : ""; })()}
        <div class="en-q-btns"><button class="en-btn primary" id="enQuizAgain">再拼一组</button>${wn ? `<button class="en-btn" id="enQuizWrong2">📕 错题重练</button>` : ""}<button class="en-btn" id="enQuizBack">回学习大厅</button></div>
      </div>`;
    host.querySelector("#enQuizAgain").onclick = () => enSpellStart(enQuiz.bkMode);
    host.querySelectorAll("[data-qplay]").forEach(b => b.onclick = () => enSpeak(b.dataset.qplay));
    const w2 = host.querySelector("#enQuizWrong2"); if (w2) w2.onclick = () => enQuizStart("wrong");
    host.querySelector("#enQuizBack").onclick = () => { enQuiz = null; enZone = "home"; enQ = ""; enReadSub = "quiz"; renderEnglish(); };
    return;
  }
  const cur = enQuiz.list[enQuiz.i], total = enQuiz.list.length;
  const checked = enQuiz.picked !== null;
  const pattern = cur.ans[0] + " " + Array(Math.max(0, cur.ans.length - 1)).fill("·").join(" ");
  host.innerHTML = `<div class="en-quiz en-quiz-spell">
    <div class="en-q-top"><span>第 ${enQuiz.i + 1} / ${total} 题 · 听音拼写</span><span>得分 <b>${enQuiz.score}</b></span></div>
    <div class="en-q-bar"><i style="width:${Math.round(enQuiz.i / total * 100)}%"></i></div>
    <div class="en-sp-box">
      <button class="en-sp-play" id="enSpPlay">🔊 播放发音</button>
      <div class="en-sp-pos">${cur.pos ? `<i>${esc(cur.pos)}</i>` : ""}${esc(cur.cn)}</div>
      <div class="en-sp-hint">${cur.ans.length} 个字母 · 首字母 <b>${esc(cur.ans[0])}</b> · ${esc(pattern)}</div>
      ${cur.en ? `<div class="en-sp-ex">例句：${enQuizBlank(cur.en, cur.w)}</div>` : ""}
      <input class="en-sp-input${checked ? (enQuiz.pickedOk ? " ok" : " no") : ""}" id="enSpInput" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="听发音，输入这个单词…" value="${esc(enQuiz.val || "")}"${checked ? " disabled" : ""}>
      ${!checked ? `<button class="en-btn primary en-sp-go" id="enSpGo">提交检查</button>` : ""}
    </div>
    ${checked ? `<div class="en-q-fb ${enQuiz.pickedOk ? "ok" : "no"}">
      <b>${enQuiz.pickedOk ? "✓ 拼写正确" : "✗ 正确答案：" + esc(cur.ans)}</b>
      <div class="en-q-ex">“${esc(cur.en)}”</div>
      <div class="en-q-zh">${esc(cur.zh)}</div>
      <button class="en-btn primary" id="enQuizNext">${enQuiz.i + 1 >= total ? "看成绩" : "下一题 →"}</button>
    </div>` : ""}
  </div>`;
  host.querySelector("#enSpPlay").onclick = () => enSpeak(cur.ans);
  const inp = host.querySelector("#enSpInput");
  if (inp){
    inp.oninput = e => { enQuiz.val = e.target.value; };
    inp.onkeydown = e => {
      if (e.key === "Enter"){
        e.preventDefault();
        const g = host.querySelector("#enSpGo");
        if (g) g.click();
        else { const n2 = host.querySelector("#enQuizNext"); if (n2) n2.click(); }
      }
    };
    if (!checked){ try{ inp.focus(); }catch(e){} }
  }
  const go = host.querySelector("#enSpGo");
  if (go) go.onclick = () => {
    const val = String(enQuiz.val || "").trim();
    if (!val){ toast("先输入你听到的单词吧"); return; }
    const ok = val.toLowerCase() === String(cur.ans).toLowerCase();
    enQuiz.picked = ok ? 1 : 0; enQuiz.pickedOk = ok;
    if (ok) enQuiz.score++; else enQuiz.wrong.push(cur.w);
    drawEnSpell(host);
  };
  const nx = host.querySelector("#enQuizNext");
  if (nx) nx.onclick = () => {
    enQuiz.i++; enQuiz.picked = null; enQuiz.pickedOk = false; enQuiz.val = "";
    if (enQuiz.i >= total){ enQuiz.done = true; enQuizCommitWrong(); drawEnSpell(host); return; }
    drawEnSpell(host);
    enSpeak(enQuiz.list[enQuiz.i].ans);
  };
}

/* ---- 六级词汇：取材自 MyGO!!!!! 官方英文资料 ---- */
let EN_CET6 = [];
const EN_CET6_READ = [
  { src:"Crunchyroll 官方英文简介", txt:"The best way to fit in at a new school? Start a band! Anon has just transferred to Haneoka Girls' Academy where girl bands are all the rage. But she started school late, so there aren't many girls left to recruit. Then she meets her first friend and Haneoka's misfit, Tomori, who's hesitant to join. Still, Anon is determined to persuade Tomori and experience the true power of friendship and music." },
  { src:"MyGO 官方英文剧情简介", txt:"「Will you be in a band with me, forever?」 It's the end of spring in the first year of high school. Everyone is already in a band at Haneoka Girls' Academy. Anon, who entered the school late, also rushes to find band members to quickly get along with her class. Meanwhile, she finds out that Tomori, Haneoka's quirky girl, is not in a band yet. Anon somehow talks to her, but…… This is our song — scratched and awkward. It's fine to be lost, go on even if you are lost." },
  { src:"Apple TV 官方分集介绍 · EP1", txt:"Anon transfers into Haneoka Girls Academy late, just before Golden Week; she soon realizes that almost everyone at school is in a band and hurriedly begins building one of her own; she tries inviting Haneoka's quirky girl, Tomori, to join her." },
  { src:"Apple TV 官方分集介绍 · EP3", txt:"Tomori is awkward, unable to fit in with those around her; in her third year of middle school, a blossom from a fragrant snowbell tree leads her to a chance encounter that changes everything." },
  { src:"Apple TV 官方分集介绍 · EP6", txt:"Band rehearsals aren't going well, making Taki more and more annoyed; RiNG's stray cat, Rāna, appears to say she'll do the band, but she leaves as unexpectedly as she arrived, increasing Taki's frustration." },
  { src:"Crunchyroll 官方分集介绍 · EP13", txt:"After successfully concluding their live performance, the members of MyGO!!!!! gather at RiNG for an after party. But not everyone is happy for them." },
  { src:"官方英文分集标题 · EP2 / EP7 / EP9 / EP13", txt:"I Won't Invite You Anymore · Even after Today's Concert Ends · Disbanding · The Only One I Can Trust Is Myself" },
  { src:"Ave Mujica 官方英文剧情简介（续作 · 同一世界观）", txt:"After losing everything in a single night, Sakiko Togawa reaches out toward an even deeper abyss, one that will drag everyone around her down as well. Gathering the lives of girls burdened with their own troubles and desires, Sakiko raises the curtain on a perfect masquerade. 「Welcome to the world of Ave Mujica.」 On a stage where sorrow, death, fear, love—even the solace of forgetting—are stripped away, will their masks be torn off and shatter into oblivion, or will they..." }
];

/* ---- 六级词扩展包（122 词） ---- */
function enC6Pack(rows){
  return rows.map(r => ({ w:r[0], ipa:r[1], pos:r[2], cn:r[3], freq:r[4], en:r[5], zh:r[6], frm:r[7], src:r[7], alt:r[8] ? r[8].split("|").filter(Boolean) : [], note:r[9] }));
}

/* ---- 三部作品词库归属：物语系列 / MyGO / 超时空辉夜姬 / 综合 ---- */
const EN_WORK_META = { monogatari:["物语系列","w-mono"], mygo:["MyGO!!!!!","w-mygo"], kaguya:["超时空辉夜姬","w-kaguya"], other:["综合词汇","w-other"] };
const EN_WORK_FILTERS = [["all","全部作品"],["monogatari","物语系列"],["mygo","MyGO!!!!!"],["kaguya","超时空辉夜姬"],["other","综合词汇"]];
function enWorkBadge(it){ if (!it || !it.work) return ""; const m = EN_WORK_META[it.work] || EN_WORK_META.other; return `<span class="en-wb ${m[1]}">${m[0]}</span>`; }

/* ---- 物语系列词条（Wikipedia 剧情梗概 / Vertical 官方英文书名） ---- */

/* ---- 超时空辉夜姬词条（Netflix 官方英文简介 / 官方英文一句话简介） ---- */


/* ---- 文章阅读：物语系列 / MyGO!!!!! / 超时空辉夜姬（{surface|key} 标记高亮词） ---- */
let EN_READING = [];

/* ===== 四六级 · 考研 词书（动漫语境例句） ===== */
let EN_CET4_NEW = [];
let EN_KAOYAN_NEW = [];

/* ===== v60: 英语词库拆块懒加载（索引 / 周块 / 阅读拓展 / 四级）=====
   data/en-meta.js    → EN_KY_INDEX(3845 个考研词，按周顺序) + EN_EN_COUNTS(各块条数)；考研词表先以占位对象放进 EN_BOOKS.kaoyan.list
   data/en-ky-XX.js   → EN_KY_WEEKS[wi]（enRowPack 解包后的 200 个完整词条），onload 后 enMergeKyWeek(wi) 合并进 EN_BOOKS.kaoyan.list
   data/en-read.js    → 阅读拓展 + 六级词库（EN_CET6 / EN_CET6_MAP / EN_CET6_RE）
   data/en-cet4.js    → 四级词库（仅 cet4 词书测验时加载） */
let EN_KY_INDEX = [];
let EN_KY_STUB = {};
let EN_KY_BY_WORD = {};
let EN_KY_WEEKS = [];
let EN_EN_COUNTS = null;
/* 紧凑行格式解包：w, ipa, pos, cn, freq, en, zh, frm/src, alt(|分隔), note, book, work, en2, zh2 */
function enRowPack(rows){
  return rows.map(function (r) {
    var o = { w: r[0], ipa: r[1], pos: r[2], cn: r[3], freq: r[4], en: r[5], zh: r[6], frm: r[7], src: r[7], alt: (r[8] ? String(r[8]).split("|").filter(Boolean) : []), note: r[9], book: r[10] };
    if (r[11]) o.work = r[11];
    if (r[12]) { o.en2 = r[12]; o.zh2 = r[13] || ""; }
    return o;
  });
}
function enMergeKyWeek(wi){
  var wk = EN_KY_WEEKS[wi]; if (!wk) return false;
  wk.forEach(function (it) { EN_KY_BY_WORD[it.w] = it; });
  EN_KAOYAN_NEW = EN_KY_INDEX.map(function (w) { return EN_KY_BY_WORD[w] || EN_KY_STUB[w]; });
  EN_BOOKS.kaoyan.list = EN_KAOYAN_NEW;
  try { enUpgradeExamples(); } catch (e) {}
  return true;
}
function enContentCount(k, arr){ return (arr && arr.length) ? arr.length : ((EN_EN_COUNTS && EN_EN_COUNTS[k]) || 0); }


/* ===== 词库扩充：四六级 / 考研常见重点词（官方原片 · 官方资料 · 同人讨论语境） ===== */


/* ===== 词书暴力扩容：CET-4 / CET-6 / 考研考纲词（已去除初高中基础词）· 二次元作品语境例句 ===== */

const EN_BOOKS = {
  basic: { name:"二次元入门", sub:"零基础 · " + EN_WORDS.length + " 词", desc:"官方简介里的高频基础词，先热热身", list: EN_WORDS, basic: true },
  cet4: { name:"四级核心", sub:"CET-4 · " + EN_CET4_NEW.length + " 词", desc:"四级阅读 / 听力常考词 · 动漫语境例句", list: EN_CET4_NEW },
  cet6: { name:"六级核心", sub:"CET-6 · " + EN_CET6.length + " 词", desc:"六级考纲核心 + 物语系列 / MyGO / 超时空辉夜姬 作品词库", list: EN_CET6 },
  kaoyan: { name:"考研高频", sub:"考研 · " + EN_KAOYAN_NEW.length + " 词", desc:"考研英语一 / 二高频词 · 动漫语境例句", list: EN_KAOYAN_NEW }
};
const EN_BOOK_KEYS = ["basic", "cet4", "cet6", "kaoyan"];
let EN_QUOTES = [];
/* ===== 物语系列 · 全部作品（动画 + 小说篇章） ===== */
const EN_MONO_INSTALLMENTS = [
 { zh:"化物语", en:"Bakemonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"],["Hanekawa","羽川"],["Shinobu","忍"],["Kanbaru","神原"],["Mayoi","八九寺"]] },
 { zh:"伤物语", en:"Kizumonogatari", chars:[["Koyomi","历"],["Shinobu","忍"],["Hanekawa","羽川"]] },
 { zh:"伪物语", en:"Nisemonogatari", chars:[["Koyomi","历"],["Shinobu","忍"],["Karen","火怜"],["Tsukihi","月火"]] },
 { zh:"猫物语·黑", en:"Nekomonogatari (Black)", chars:[["Hanekawa","羽川"],["Koyomi","历"],["Shinobu","忍"]] },
 { zh:"猫物语·白", en:"Nekomonogatari (White)", chars:[["Hanekawa","羽川"],["Koyomi","历"],["Shinobu","忍"]] },
 { zh:"倾物语", en:"Kabukimonogatari", chars:[["Koyomi","历"],["Shinobu","忍"],["Mayoi","八九寺"]] },
 { zh:"囮物语", en:"Otorimonogatari", chars:[["Nadeko","抚子"],["Koyomi","历"]] },
 { zh:"鬼物语", en:"Onimonogatari", chars:[["Shinobu","忍"],["Koyomi","历"],["Mayoi","八九寺"]] },
 { zh:"恋物语", en:"Koimonogatari", chars:[["Kaiki","贝木"],["Hitagi","战场原"]] },
 { zh:"花物语", en:"Hanamonogatari", chars:[["Kanbaru","神原"]] },
 { zh:"凭物语", en:"Tsukimonogatari", chars:[["Koyomi","历"],["Ononoki","余接"],["Shinobu","忍"]] },
 { zh:"历物语", en:"Koyomimonogatari", chars:[["Koyomi","历"],["Shinobu","忍"]] },
 { zh:"终物语", en:"Owarimonogatari", chars:[["Koyomi","历"],["Ougi","扇"],["Hitagi","战场原"],["Hanekawa","羽川"]] },
 { zh:"续·终物语", en:"Zoku Owarimonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"],["Hanekawa","羽川"],["Ougi","扇"]] },
 { zh:"愚物语", en:"Orokamonogatari", chars:[["Yotsugi","余接"],["Nadeko","抚子"],["Kanbaru","神原"]] },
 { zh:"业物语", en:"Wazamonogatari", chars:[["Shinobu","忍"],["Kaiki","贝木"]] },
 { zh:"抚物语", en:"Nademonogatari", chars:[["Nadeko","抚子"],["Koyomi","历"]] },
 { zh:"结物语", en:"Musubimonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"],["Hanekawa","羽川"]] },
 { zh:"忍物语", en:"Shinobumonogatari", chars:[["Shinobu","忍"],["Koyomi","历"]] },
 { zh:"宵物语", en:"Yoimonogatari", chars:[["Koyomi","历"],["Shinobu","忍"]] },
 { zh:"余物语", en:"Amarimonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"],["Shinobu","忍"]] },
 { zh:"扇物语", en:"Ougimonogatari", chars:[["Ougi","扇"],["Koyomi","历"]] },
 { zh:"死物语", en:"Shinimonogatari", chars:[["Koyomi","历"],["Hitagi","战场原"]] }
];
const EN_OLD_CHARS = [["Koyomi","历"],["Hitagi","战场原"],["Hanekawa","羽川"],["Shinobu","忍"],["Kanbaru","神原"],["Mayoi","八九寺"]];

/* ===== 例句升级：① 物语系列扩展到全部篇章 ② 角色原话覆盖 ③ 其余标注为角色语气 ===== */
function enUpgradeExamples(){ /* v59: 改为具名函数，词库懒加载完成后由 en-banks.js 调用一次 */
  const books = ["cet4", "cet6", "kaoyan"];
  let monoIdx = 0;
  books.forEach(bk => {
    EN_BOOKS[bk].list.forEach(it => {
      const s0 = it.src || "";
      if (s0.indexOf("二次元语境") !== 0) return;
      if (/物语/.test(s0) || it.work === "monogatari"){
        const ins = EN_MONO_INSTALLMENTS[monoIdx++ % EN_MONO_INSTALLMENTS.length];
        const seed = enHash ? enHash(it.w) : (it.w.charCodeAt(0) + it.w.length);
        const nc = ins.chars[seed % ins.chars.length];
        it.en = String(it.en || "").replace(/the Monogatari series/g, ins.en);
        it.zh = String(it.zh || "").replace(/《物语系列》/g, "《" + ins.zh + "》");
        // 把原角色名替换成该篇章出场角色
        for (let i = 0; i < EN_OLD_CHARS.length; i++){
          const oe = EN_OLD_CHARS[i][0], oz = EN_OLD_CHARS[i][1];
          if (nc[0] !== oe && new RegExp("\\b" + oe + "\\b").test(it.en)) it.en = it.en.replace(new RegExp("\\b" + oe + "\\b"), nc[0]);
          if (nc[1] !== oz && it.zh.indexOf(oz) >= 0) it.zh = it.zh.replace(oz, nc[1]);
        }
        it.src = "角色语气 · 《" + ins.zh + "》";
        it.who = ins.en;
        it.work = "monogatari";
      } else {
        it.src = s0.replace("二次元语境", "角色语气");
        if (/MyGO/.test(s0)) it.work = "mygo";
        else if (/辉夜/.test(s0)) it.work = "kaguya";
      }
    });
  });
  // 角色原话覆盖：把最贴合的原话写进单词例句
  const qmap = {};
  EN_QUOTES.forEach(q => { (q.words || []).forEach(w => { if (!qmap[w]) qmap[w] = q; }); });
  books.forEach(bk => {
    EN_BOOKS[bk].list.forEach(it => {
      const q = qmap[String(it.w).toLowerCase()];
      if (!q) return;
      const s0 = it.src || "";
      if (s0.indexOf("角色语气") !== 0 && s0.indexOf("二次元语境") !== 0) return;
      it.en = q.en; it.zh = q.zh;
      it.src = "角色原话 · 《" + q.install + "》";
      it.who = q.installEn;
      it.tag = "原话"; it.orig = true;
      it.work = q.work;
    });
  });
}
window.__xzEnUpgradeExamples = enUpgradeExamples;

/* ===== 角色原话台词墙（阅读区 → 🎤 原话台词） ===== */
let enQuoteWork = "all";
function enQuoteHl(q){
  let out = esc(q.en);
  (q.words || []).slice().sort((a, b) => b.length - a.length).forEach(w => {
    try{ out = out.replace(new RegExp("\\b(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z]*)\\b", "gi"), m => `<b class="en-hl">${m}</b>`); }catch(e){}
  });
  return out;
}
function drawEnQuotes(host){
  if (!host) return;
  const W = [["monogatari", "物语系列 · 全篇章", "gw-monogatari", "物"], ["mygo", "MyGO!!!!!", "gw-mygo", "♪"], ["kaguya", "超时空辉夜姬", "gw-kaguya", "月"]];
  const list = EN_QUOTES.filter(q => enQuoteWork === "all" || q.work === enQuoteWork);
  const groups = W.filter(([k]) => enQuoteWork === "all" || k === enQuoteWork);
  const cls = k => k === "monogatari" ? "monogatari" : k === "mygo" ? "mygo" : "kaguya";
  host.innerHTML = `
    <div class="en-quotes-hero">
      <span class="en-qh-tag">CHARACTER QUOTES · 角色原话</span>
      <b>把名台词变成你的词汇量</b>
      <p>收录 ${EN_QUOTES.length} 句来自《物语系列》全篇章、MyGO!!!!! 与《超时空辉夜姬》的经典台词（英文译文）。高亮词可以直接在词库里找到，例句卡片也优先用这些原话。</p>
    </div>
    <div class="en-cats en-q-filters">${[["all", "全部 " + EN_QUOTES.length]].concat(W.map(([k, t]) => [k, t.split(" · ")[0] + " " + EN_QUOTES.filter(q => q.work === k).length])).map(([k, t]) => `<button class="chip ${enQuoteWork === k ? "on" : ""}" data-qw="${k}">${t}</button>`).join("")}</div>
    ${groups.map(([wk, wn, wc, crest]) => {
      const qs = list.filter(q => q.work === wk);
      if (!qs.length) return "";
      return `<div class="en-q-group gq-${cls(wk)}"><div class="en-q-group-hd"><span class="en-q-crest">${crest}</span><b>${wn}</b><i>${qs.length} 句</i></div>` +
        qs.map(q => `<div class="en-qcard qc-${cls(wk)}">
          <div class="en-qcard-top"><span class="en-qwho">🎤 ${esc(q.speaker)}</span><span class="en-qwork">《${esc(q.install)}》</span><button class="en-qsay" data-qs="${esc(q.en)}" title="朗读台词">🔊</button></div>
          <div class="en-q-en">“${enQuoteHl(q)}”</div>
          <div class="en-q-zh">${esc(q.zh)}</div>
          <div class="en-qcard-ft"><span class="en-q-ien">${esc(q.installEn)}</span><span class="en-q-words">${(q.words || []).map(w => `<em>${esc(w)}</em>`).join("")}</span></div>
        </div>`).join("") + `</div>`;
    }).join("")}`;
  host.querySelectorAll("[data-qw]").forEach(b => b.onclick = () => { enQuoteWork = b.dataset.qw; drawEnQuotes(host); });
  host.querySelectorAll("[data-qs]").forEach(b => b.onclick = () => enSpeak(b.dataset.qs));
}


let enBook = "";
function enGetBook(){
  if (!enBook || !EN_BOOKS[enBook]){
    let b = "cet6";
    try{ b = localStorage.getItem("xzEngBook") || "cet6"; }catch(e){}
    enBook = EN_BOOKS[b] ? b : "cet6";
  }
  /* v60: 考研词库按周拆块后，旧「词书测验」路径用 cet6（考研单词本自己有周内抽查 + 模糊释义） */
  if (enBook === "kaoyan") enBook = "cet6";
  return enBook;
}
function enSetBook(b){ if (EN_BOOKS[b]){ enBook = b; try{ localStorage.setItem("xzEngBook", b); }catch(e){} } }
function enBookList(bk){ bk = bk || enGetBook(); return (EN_BOOKS[bk] || EN_BOOKS.cet6).list; }
function enWordKey(it, bk){ bk = bk || enGetBook(); return bk === "basic" ? it.w : "c6:" + it.w; }
function enQuizPool(){ return EN_BOOKS.cet4.list.concat(EN_BOOKS.cet6.list, EN_BOOKS.kaoyan.list); }
function enTotalWords(){ return EN_BOOK_KEYS.reduce((n, k) => n + EN_BOOKS[k].list.length, 0); }

/* ===== 阅读区扩充：物语系列 / MyGO!!!!! / 超时空辉夜姬 精读文章 ===== */

/* ===== 阅读区重构：12 篇角色精读（介绍 + 评价 + 粉丝看法）+ 三作品专区官方资料 ===== */
/* ===== 英语区 v16：采访与杂谈（soyorin 编辑部 · 同人访谈与作品杂谈，围绕三部作品多元展开） ===== */

let EN_GUIDES = [];
function enRdCardHtml(x){
  const m = EN_WORK_META[x.work] || EN_WORK_META.other;
  const rd = enRdDoneSet();
  const done = !!rd[x.id];
  const kind = enRdKindOf(x);
  return `<div class="en-rd-card" data-rd="${x.id}">
      <div class="en-rd-badges"><span class="en-wb ${m[1]}">${m[0]}</span><span class="en-tag en-rd-kind ${enRdKindCls(kind)}">${esc(kind)}</span><span class="en-tag">${esc(x.level)}</span><span class="en-tag">${x.mins} 分钟</span>${x.eval ? `<span class="en-tag">角色评价</span>` : ""}${done ? `<span class="en-tag o">✓ 已读完</span>` : ""}</div>
      <h4>${esc(x.title)}</h4>
      <div class="en-rd-zt">${esc(x.zt)}</div>
      <div class="en-rd-meta"><span>${esc(x.desc)}</span><span style="flex:none">阅读 →</span></div>
    </div>`;
}

function enOpenArticle(id, work){
  enReadSub = "reading"; enRdId = id; enRdWork = work || "all"; enQuiz = null;
  document.querySelectorAll("[data-er]").forEach(x => x.classList.toggle("on", x.dataset.er === "reading"));
  drawEnBody();
  try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
}

function drawEnGuide(host, work){
  const G = EN_GUIDES[work];
  if (!G) return;
  const arts = EN_READING.filter(a => a.work === work);
  const gshort = work === "monogatari" ? "mono" : work;
  host.innerHTML = `
    <div class="en-m-intro gw-hero-${gshort}">
      <span class="en-m-badge">${esc(G.badge)}</span>
      <h3 class="serif">${esc(G.title)} · 作品专区</h3>
      <p>${esc(G.sub)}</p>
    </div>
    <div class="en-m-hd"><b>📁 官方档案</b><span>${esc(G.profileSrc)}</span></div>
    <div class="en-prof">${G.profile.map(p => `<div><i>${esc(p[0])}</i><b>${esc(p[1])}</b></div>`).join("")}</div>
    <div class="en-m-hd"><b>📖 官方英文资料</b><span>逐句读 · 点 🔊 听读</span></div>
    <div class="en-sents">${G.intro.map(s => `
      <div class="en-sent">
        <div class="en-s-en"><span>${esc(s.en)}</span><button class="en-say" data-gsay="${esc(s.en)}" title="朗读">🔊</button></div>
        <div class="en-s-zh">${esc(s.zh)}</div>
        <ul class="en-s-tips">${s.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`).join("")}</div>
    <div class="en-m-hd"><b>🔑 作品关键词</b><span>看番前先学会</span></div>
    <div class="en-gloss">${G.glossary.map(g => `
      <div class="en-gloss-it">
        <div class="en-gloss-b"><b>${esc(g[0])}</b><button class="en-say" data-gsay="${esc(g[0])}" title="朗读">🔊</button></div>
        <i>${esc(g[1])}</i>
        <p>${esc(g[2])}</p>
      </div>`).join("")}</div>
    <div class="en-m-hd"><b>👥 主要角色</b><span>点角色卡 → 直达角色介绍与评价</span></div>
    <div class="en-g-chars">${G.chars.map(c => `<button class="en-g-char"${c[3] ? ` data-gchar="${c[3]}"` : " disabled"}><b>${esc(c[0])}</b><i>${esc(c[1])}</i><span>${esc(c[2])}</span></button>`).join("")}</div>
    <div class="en-m-hd"><b>📚 专区精读 · ${arts.length} 篇</b><span>角色介绍 · 评价 · 粉丝看法</span></div>
    <div class="en-rd-list">${arts.map(enRdCardHtml).join("")}</div>`;
  host.querySelectorAll("[data-gsay]").forEach(b => b.onclick = () => enSpeak(b.dataset.gsay));
  host.querySelectorAll("[data-gchar]").forEach(b => b.onclick = () => { if (b.dataset.gchar) enOpenArticle(b.dataset.gchar, work); });
  host.querySelectorAll("[data-grd]").forEach(c => c.onclick = () => enOpenArticle(c.dataset.grd, work));
  host.querySelectorAll("[data-rd]").forEach(c => c.onclick = () => { enRdId = c.dataset.rd; enRdWork = "all"; drawEnReading(host); try{ host.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){} });
}

function drawEnReading(host){
  if (!host) return;
  const a = enRdId ? EN_READING.filter(x => x.id === enRdId)[0] : null;
  if (a) return drawEnArticle(host, a);
  const GROUPS = [
    { k:"monogatari", gw:"gw-monogatari", crest:"物", title:"物语系列", en:"MONOGATARI SERIES", sub:"怪异 × 少女心事 · 西尾维新 × SHAFT", tab:"mono" },
    { k:"mygo", gw:"gw-mygo", crest:"♪", title:"MyGO!!!!!", en:"BANG DREAM! IT'S MYGO!!!!!", sub:"迷路也没关系，继续往前走 · 乐队 × 青春", tab:"mygo" },
    { k:"kaguya", gw:"gw-kaguya", crest:"月", title:"超时空辉夜姬", en:"COSMIC PRINCESS KAGUYA!", sub:"竹取物语 × 虚拟主播 × 音乐 · Netflix", tab:"kaguya" }
  ];
  const KINDS = [["all", "全部体裁"], ["精读", "精读"], ["采访", "🎙 采访"], ["杂谈", "💭 杂谈"]];
  const rd = enRdDoneSet();
  const readN = arr => arr.filter(x => rd[x.id]).length;
  const workItems = EN_READING.filter(x => enRdWork === "all" || x.work === enRdWork);
  const items = workItems.filter(x => enRdKind === "all" || enRdKindOf(x) === enRdKind);
  const show = enRdWork === "all" ? GROUPS : GROUPS.filter(g => g.k === enRdWork);
  const groupsHtml = show.map(g => {
    const list = EN_READING.filter(x => x.work === g.k && (enRdKind === "all" || enRdKindOf(x) === enRdKind));
    if (!list.length) return "";
    const dn = readN(list), pct = Math.round(dn / list.length * 100);
    return `<div class="en-rd-group ${g.gw}">
        <div class="en-gw-head">
          <div class="en-gw-crest">${g.crest}</div>
          <div class="en-gw-t"><b>${g.title}</b><i>${g.en}</i><span>${g.sub} · ${list.length} 篇${dn ? ` · 已读 ${dn}/${list.length}` : ""}</span><span class="en-rd-pb"><i style="width:${pct}%"></i></span></div>
          <button class="en-gw-go" data-gwgo="${g.tab}">专区 →</button>
        </div>
        <div class="en-rd-list">${list.map(enRdCardHtml).join("")}</div>
      </div>`;
  }).join("");
  host.innerHTML = `
    <div class="en-rd-banner">
      <b>阅读区 · 三个作品分开读</b>
      <p><i class="en-gw-dot d-mono"></i>物语系列（紫）· <i class="en-gw-dot d-mygo"></i>MyGO!!!!!（粉）· <i class="en-gw-dot d-kaguya"></i>超时空辉夜姬（蓝）各自一个分区：角色介绍、一句话评价、粉丝看法，还有新增的 🎙 同人采访 与 💭 作品杂谈。点分区右上角「专区 →」看该作品的官方资料。</p>
    </div>
    <div class="en-cats">${[["all","全部"],["monogatari","物语系列"],["mygo","MyGO!!!!!"],["kaguya","超时空辉夜姬"]].map(([k, t]) => {
      const g = GROUPS.filter(x => x.k === k)[0];
      return `<button class="chip ${g ? g.gw : ""} ${enRdWork === k ? "on" : ""}" data-rw="${k}">${g ? g.crest + " " : ""}${t}</button>`;
    }).join("")}</div>
    <div class="en-rd-kinds">${KINDS.map(([k, t]) => {
      const n = k === "all" ? workItems.length : workItems.filter(x => enRdKindOf(x) === k).length;
      return `<button class="chip ${enRdKind === k ? "on" : ""}" data-rk="${k}">${t} ${n}</button>`;
    }).join("")}</div>
    <div class="en-count">共 ${items.length} 篇 · 已读完 ${readN(items)} 篇${enRdKind !== "all" ? ` · 当前只看「${enRdKind}」` : ""}</div>
    ${groupsHtml || `<div class="en-count">这类文章暂时还没有，换个体裁或作品看看吧～</div>`}`;
  host.querySelectorAll("[data-rw]").forEach(b => b.onclick = () => {
    enRdWork = b.dataset.rw;
    drawEnReading(host);
  });
  host.querySelectorAll("[data-rk]").forEach(b => b.onclick = () => {
    enRdKind = b.dataset.rk;
    drawEnReading(host);
  });
  host.querySelectorAll("[data-gwgo]").forEach(b => b.onclick = () => {
    enReadSub = b.dataset.gwgo; enRdId = null; enRdWork = "all"; enRdKind = "all"; enQuiz = null;
    document.querySelectorAll("[data-er]").forEach(x => x.classList.toggle("on", x.dataset.er === enReadSub));
    drawEnBody();
    try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
  host.querySelectorAll("[data-rd]").forEach(c => c.onclick = () => {
    enRdId = c.dataset.rd;
    drawEnReading(host);
    try{ host.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
}


let EN_CET6_MAP = (function(){ /* v59: let，数据加载后重算 */
  const m = {};
  EN_CET6.forEach(it => { ((it.alt && it.alt.length ? it.alt : [it.w]).filter(Boolean)).forEach(f => { m[String(f).toLowerCase()] = it.w; }); });
  return m;
})();
let EN_CET6_RE = new RegExp("\\b(" + Object.keys(EN_CET6_MAP).sort((a, b) => b.length - a.length).join("|") + ")\\b", "gi");

function enC6Mark(text){
  return esc(text).replace(EN_CET6_RE, m => `<b class="en-hl" data-hw="${EN_CET6_MAP[m.toLowerCase()]}">${m}</b>`);
}

let enQ6 = "", enF6 = "all", enListCap = 80;
const EN_C6_FILTERS = [["all","全部"],["official","官方原文"],["high","六级高频"],["core","六级核心"],["ext","拓展词"],["eg","例句补充"]];
function enC6Official(it){ return !it.frm || it.frm.indexOf("官方") >= 0; }

/* ---- 英语区 · 艾宾浩斯复习调度（类扇贝 / 不背单词） ---- */
let EN_NEW_GOAL = 20, EN_REV_GOAL = 20, EN_AUTO_SPEAK = true;
try{
  const g0 = JSON.parse(localStorage.getItem("xzEngGoals") || "null");
  if (g0 && g0.n && g0.r){ EN_NEW_GOAL = Math.max(5, Math.min(100, g0.n | 0)); EN_REV_GOAL = Math.max(5, Math.min(200, g0.r | 0)); }
  if (localStorage.getItem("xzEngAutoSpeak") === "0") EN_AUTO_SPEAK = false;
}catch(e){}
function enSaveGoals(){ try{ localStorage.setItem("xzEngGoals", JSON.stringify({ n: EN_NEW_GOAL, r: EN_REV_GOAL })); }catch(e){} }
const EN_IV_DAYS = [0, 1, 2, 4, 7, 15, 30];
const EN_MIN = 60000, EN_DAY = 86400000;
let enSrs = {};
try{ enSrs = JSON.parse(localStorage.getItem("xzEngSrs") || "{}") || {}; }catch(e){ enSrs = {}; }
function enSrsSave(){ try{ localStorage.setItem("xzEngSrs", JSON.stringify(enSrs)); }catch(e){} }
function enSrsGet(w){ return enSrs[w] || null; }
function enSrsCount(){ return Object.keys(enSrs).length; }
function enBookLearned(bk){
  const b = EN_BOOKS[bk];
  if (!b) return 0;
  return b.list.filter(it => !!enSrs[it.w]).length;
}
function enDueList(bk){
  bk = bk || enGetBook();
  const now = Date.now();
  return enBookList(bk).filter(it => { const r = enSrs[it.w]; return r && r.due <= now; }).sort((a, b) => enSrs[a.w].due - enSrs[b.w].due);
}
function enNewList(bk){
  bk = bk || enGetBook();
  return enBookList(bk).filter(it => !enSrs[it.w]);
}
function enTodayStats(){
  const bk = enGetBook(), rec = enCk();
  const newDone = (rec.newIds || []).length, revDone = (rec.revIds || []).length;
  const newLeft = enNewList(bk).length;
  const due = enDueList(bk).length;
  const newRemain = Math.max(0, Math.min(EN_NEW_GOAL - newDone, newLeft));
  const revRemain = Math.max(0, Math.min(EN_REV_GOAL - revDone, due));
  const noNew = (EN_NEW_GOAL - newDone <= 0) || newLeft === 0;
  const noRev = (EN_REV_GOAL - revDone <= 0) || due === 0;
  const complete = !!rec.done || (noNew && noRev);
  return { bk, rec, newDone, revDone, newLeft, due, newRemain, revRemain, complete, noNew, noRev };
}

function enRefreshBookProgress(){
  document.querySelectorAll("[data-bk]").forEach(b => {
    const k = b.dataset.bk, bb = EN_BOOKS[k]; if (!bb) return;
    const n = bb.list.length, d = enBookLearned(k);
    const p = b.querySelector(".en-bk-p"); if (p) p.textContent = "已学 " + d + " / " + n;
    const bar = b.querySelector(".en-bk-bar i"); if (bar) bar.style.width = (n ? Math.round(d / n * 100) : 0) + "%";
  });
  const wrap = document.getElementById("enC6List"), cnt = document.getElementById("enC6Count");
  if (wrap && cnt){
    const bk = enGetBook(), list = enBookList(bk);
    cnt.textContent = "共 " + wrap.dataset.n + " 词 · 已学 " + enBookLearned(bk) + " / " + list.length + (wrap.dataset.q ? " · 搜索「" + wrap.dataset.q + "」" : "");
  }
}

function enStudyTag(it){
  return it.book === "cet4" ? "四级核心" : it.book === "kaoyan" ? "考研高频" : it.freq === "高频" ? "六级高频" : it.freq === "核心" ? "六级核心" : "六级拓展";
}

function drawEnHub(host){
  if (!host) return;
  const bk = enGetBook(), book = EN_BOOKS[bk];
  let st = enTodayStats(), rec = st.rec, justDone = false;
  if (!rec.done && st.noNew && st.noRev && (st.newDone + st.revDone) > 0){
    rec.done = true; rec.ts = Date.now(); enSaveCheck(); justDone = true;
    toast("今日任务完成，打卡成功！已连续打卡 " + enStreak() + " 天");
  }
  if (justDone){ st = enTodayStats(); rec = st.rec; }
  const now = new Date();
  const streak = enStreak(), totalDays = enDoneDays();
  const pctN = Math.min(100, Math.round(st.newDone / EN_NEW_GOAL * 100));
  const pctR = Math.min(100, Math.round(st.revDone / EN_REV_GOAL * 100));
  const srsN = enSrsCount();
  const mastered = Object.values(enSrs).filter(r => r && r.s >= 4).length;
  const readN = enHubReadN(), cultN = enHubCultureN(), wrongN = enWrongGet().length;
  const lv = enHubLevel(), badges = enHubBadges();
  const rd = enRdDoneSet();
  const nextC = EN_CULTURE.filter(x => !rd[x.id])[0] || EN_CULTURE[0];
  const nextR = EN_READING.filter(x => !rd[x.id])[0] || EN_READING[0];
  const todayReadN = Object.keys(rec.read || {}).length;
  const parts = [];
  if (st.revRemain > 0) parts.push("复习 " + st.revRemain);
  if (st.newRemain > 0) parts.push("新学 " + st.newRemain);
  const ctaText = st.complete ? (st.newLeft ? "✓ 今日已打卡 · 自由加练" : "✓ 今日已打卡 · 新词学完")
    : (parts.length ? "开始今日学习 · " + parts.join(" + ") : "开始今日学习");
  const bkShort = { basic: "入门", cet4: "四级", cet6: "六级", kaoyan: "考研" };
  const workName = w => (EN_WORK_META[w] || EN_WORK_META.other)[0];
  host.innerHTML = `<div class="en-hub">
    <div class="en-hub-card en-hub-plan">
      <div class="en-hub-top"><span class="en-hub-k">TODAY · 今日学习台</span><span class="en-hub-date">${now.getMonth() + 1}月${now.getDate()}日${st.rec.done ? " · 已打卡 ✓" : ""}</span></div>
      <div class="en-hub-title serif">${st.rec.done ? "今天的学习已经打卡啦" : "今天，从 " + EN_NEW_GOAL + " 新词 + " + EN_REV_GOAL + " 复习开始"}</div>
      <p class="en-hub-sub">当前词书《${esc(book.name)}》· 已学 ${enBookLearned(bk)} / ${book.list.length} 词 · 连续打卡 ${streak} 天 · 今日已读 ${todayReadN} 篇</p>
      <div class="en-hub-bars">
        <div class="en-hub-bar"><span>＋ 新学</span><span class="bar"><i style="width:${pctN}%"></i></span><b>${st.newDone} / ${EN_NEW_GOAL}</b></div>
        <div class="en-hub-bar"><span>↻ 复习</span><span class="bar r"><i style="width:${pctR}%"></i></span><b>${st.revDone} / ${EN_REV_GOAL}</b></div>
      </div>
      <div class="en-hub-cta">
        <button class="primary" id="enHubGo">${ctaText} →</button>
        <button class="ghost" id="enHubStudy">背单词页 →</button>
      </div>
      <div class="en-hub-books">${EN_BOOK_KEYS.map(k => `<button class="en-hub-bk${k === bk ? " on" : ""}" data-hub-bk="${k}"><b>${bkShort[k] || esc(EN_BOOKS[k].name)}</b><i>已学 ${enBookLearned(k)}</i></button>`).join("")}</div>
    </div>
    <div class="en-hub-grid">
      <button class="en-hub-tile" data-hub-go="study" style="--tc:#e2607b"><span class="ico">🔤</span><b>背单词</b><p>词书 · 艾宾浩斯复习 · 今日打卡</p><div class="meta"><span>已学 ${srsN} 词</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="reading" style="--tc:#7a5cc4"><span class="ico">📖</span><b>作品专区</b><p>物语 / MyGO / 辉夜 · 角色与粉丝看法</p><div class="meta"><span>${EN_READING.length} 篇 · 已读 ${readN}</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="culture" style="--tc:#b65f9a"><span class="ico">📺</span><b>番剧文化</b><p>季度爆款档案 · 当时引起了什么</p><div class="meta"><span>${EN_CULTURE.length} 份 · 已读 ${cultN}</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="quotes" style="--tc:#3d7fc4"><span class="ico">🎤</span><b>原话台词</b><p>三部作品角色台词 · 点 🔊 听</p><div class="meta"><span>${EN_QUOTES.length} 句台词</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="quiz" style="--tc:#c58a34"><span class="ico">✎</span><b>小测验</b><p>综合 / 听力 / 拼写 · 错题重练</p><div class="meta"><span>错题本 ${wrongN} 词</span><em>进入 →</em></div></button>
      <button class="en-hub-tile" data-hub-go="phrases" style="--tc:#4f93b5"><span class="ico">💬</span><b>短语 · 收藏</b><p>常用口语短语和生词本</p><div class="meta"><span>${EN_PHRASES.length} 短语 · 收藏 ${enFav.size}</span><em>进入 →</em></div></button>
    </div>
    <div class="en-hub-card">
      <div class="en-hub-hd"><b>今天读点什么</b><span>优先推荐还没读完的</span></div>
      <div class="en-hub-rec">
        ${nextC ? `<button class="en-hub-rec-card" data-hub-cult="${nextC.id}" style="--rc:${nextC.color}">
          <span class="en-hub-rec-k">${nextC.year} ${esc(nextC.season)} · 番剧文化${rd[nextC.id] ? " · 已读" : ""}</span>
          <b>${esc(nextC.title)}</b>
          <i>${esc(nextC.tag)} · 约 ${enCultMins(nextC)} 分钟</i>
          <em>打开档案 →</em>
        </button>` : ""}
        ${nextR ? `<button class="en-hub-rec-card" data-hub-read="${nextR.id}" style="--rc:#4f93b5">
          <span class="en-hub-rec-k">${esc(workName(nextR.work))} · ${esc(enRdKindOf(nextR))}${rd[nextR.id] ? " · 已读" : ""}</span>
          <b>${esc(nextR.title)}</b>
          <i>${esc(nextR.level)} · 约 ${nextR.mins} 分钟</i>
          <em>开始阅读 →</em>
        </button>` : ""}
      </div>
    </div>
    <div class="en-hub-card">
      <div class="en-hub-hd"><b>学习档案</b><span>进度保存在当前浏览器</span></div>
      <div class="en-hub-stats">
        <div><b>${lv.n}</b><span>已学单词</span></div>
        <div><b>${mastered}</b><span>已掌握</span></div>
        <div><b>${st.due}</b><span>待复习</span></div>
        <div><b>${totalDays}</b><span>累计打卡</span></div>
        <div><b>${readN}/${EN_READING.length}</b><span>读完文章</span></div>
        <div><b>${cultN}/${EN_CULTURE.length}</b><span>番剧档案</span></div>
      </div>
      <div class="en-hub-badges-hd"><b>成就徽章</b><span>已解锁 ${badges.filter(x => x.ok).length} / ${badges.length}</span></div>
      <div class="en-badges">${badges.map(b => `<div class="en-badge${b.ok ? " on" : ""}" title="${esc(b.d)}"><span class="bi">${b.i}</span><b>${esc(b.t)}</b><i>${esc(b.d)}</i></div>`).join("")}</div>
    </div>
  </div>`;
  const go = host.querySelector("#enHubGo"); if (go) go.onclick = () => { enZone = "study"; enStudy = null; renderEnglish(); enStartTodaySession(); };
  const stBtn = host.querySelector("#enHubStudy"); if (stBtn) stBtn.onclick = () => { enZone = "study"; enStudy = null; renderEnglish(); };
  host.querySelectorAll("[data-hub-bk]").forEach(b => b.onclick = () => {
    const nb = b.dataset.hubBk; if (nb === bk) return;
    enSetBook(nb); toast("已切换到《" + EN_BOOKS[nb].name + "》"); drawEnBody();
  });
  host.querySelectorAll("[data-hub-go]").forEach(b => b.onclick = () => {
    const go2 = b.dataset.hubGo;
    if (go2 === "study"){ enZone = "study"; enStudy = null; renderEnglish(); }
    else if (go2 === "phrases"){ enZone = "study"; enStudy = null; enShowPhr = true; enShowList = false; enShowFav = false; renderEnglish(); }
    else { enZone = "read"; enReadSub = go2; enQuiz = null; enRdId = null; enCultId = null; enRdWork = "all"; enRdKind = "all"; renderEnglish(); }
    try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
  host.querySelectorAll("[data-hub-cult]").forEach(b => b.onclick = () => {
    enZone = "read"; enReadSub = "culture"; enCultId = b.dataset.hubCult; enQuiz = null; enRdId = null;
    renderEnglish();
    try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
  host.querySelectorAll("[data-hub-read]").forEach(b => b.onclick = () => {
    enZone = "read"; enReadSub = "reading"; enRdId = b.dataset.hubRead; enRdWork = "all"; enRdKind = "all"; enQuiz = null;
    renderEnglish();
    try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
}

function drawEnStudyHome(host){
  if (!host) return;
  const bk = enGetBook(), book = EN_BOOKS[bk];
  const ds = enDateStr(), now = new Date();
  let st = enTodayStats(), rec = st.rec;
  let justDone = false;
  if (!rec.done && st.noNew && st.noRev && (st.newDone + st.revDone) > 0){
    rec.done = true; rec.ts = Date.now(); enSaveCheck(); justDone = true;
    toast("今日任务完成，打卡成功！已连续打卡 " + enStreak() + " 天");
  }
  if (justDone){ st = enTodayStats(); rec = st.rec; }
  const streak = enStreak(), total = enDoneDays();
  const pctN = Math.min(100, Math.round(st.newDone / EN_NEW_GOAL * 100));
  const pctR = Math.min(100, Math.round(st.revDone / EN_REV_GOAL * 100));
  const mastered = Object.values(enSrs).filter(r => r && r.s >= 4).length;
  const sn = document.getElementById("enStreakN"); if (sn) sn.textContent = streak;
  let cells = "";
  for (let i = 27; i >= 0; i--){
    const dd = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const k = enDateStr(dd), rr = enCheck[k];
    let lv = 0;
    if (rr){
      const c = Math.max((rr.newIds || []).length + (rr.revIds || []).length, Object.keys(rr.words || {}).length, Object.keys(rr.study || {}).length);
      lv = rr.done ? (c >= 30 ? 4 : 3) : (c > 0 ? 1 : 0);
    }
    cells += `<span class="en-ck-cell l${lv}${k === ds ? " today" : ""}" title="${k}${rr && rr.done ? " 已打卡" : ""}"></span>`;
  }
  let btn;
  if (st.revRemain > 0 || st.newRemain > 0){
    const parts = [];
    if (st.revRemain > 0) parts.push("复习 " + st.revRemain);
    if (st.newRemain > 0) parts.push("新学 " + st.newRemain);
    btn = `<button class="en-task-btn" id="enTaskGo">开始今日学习 · ${parts.join(" + ")} 词 →</button>`;
  } else if (st.complete){
    const extra = Math.min(20, st.newLeft);
    btn = `<button class="en-task-btn done" id="enTaskGo"${extra ? "" : " disabled"}>${extra ? "✓ 今日已打卡 · 自由加练 " + extra + " 词" : "✓ 今日已打卡 · 本词书新词已学完"}</button>`;
  } else {
    btn = `<button class="en-task-btn" id="enTaskGo">开始今日学习 →</button>`;
  }
  host.innerHTML = `
    <div class="en-study-top">
      <button class="en-mini-btn" id="enStudyHomeBack">← 学习大厅</button>
      <span class="en-mini-note">每日任务 · 词书 · 词表 · 短语 · 收藏</span>
    </div>
    <div class="en-task">
      <div class="en-task-glow"></div>
      <div class="en-task-top">
        <div><span class="en-ck-tt">DAILY PLAN · ${now.getMonth() + 1}月${now.getDate()}日</span>
          <div class="en-ck-h">今日任务 · ${esc(book.name)}</div></div>
        <div class="en-ck-streak"><b>${streak}</b><span>连续打卡（天）</span></div>
      </div>
      <div class="en-tr">
        <span class="en-tr-k">＋ 新学</span>
        <div class="en-tr-bar"><i style="width:${pctN}%"></i></div>
        <b>${st.newDone} / ${EN_NEW_GOAL}</b>
      </div>
      <div class="en-tr">
        <span class="en-tr-k">↻ 复习</span>
        <div class="en-tr-bar r"><i style="width:${pctR}%"></i></div>
        <b>${st.revDone} / ${EN_REV_GOAL}</b>
      </div>
      ${btn}
      <div class="en-ck-grid">${cells}</div>
      <div class="en-ck-legend"><span>近 28 天${justDone ? " · 今日已打卡 ✓" : st.rec.done ? " · 今日已打卡 ✓" : ""}</span><span>少<i></i><i class="l1"></i><i class="l3"></i><i class="l4"></i>多</span></div>
      <div class="en-task-tip">复习按艾宾浩斯间隔：1 → 2 → 4 → 7 → 15 → 30 天；选「认识」进入下一间隔，选「忘记」5 分钟后重新复习。累计打卡 ${total} 天。</div>
      <div class="en-goal-grid">
        <div class="en-goal-row"><span class="en-goal-k">新学目标</span>${[10, 20, 30, 50].map(n => `<button class="en-gchip${EN_NEW_GOAL === n ? " on" : ""}" data-goal="n:${n}">${n} 词</button>`).join("")}</div>
        <div class="en-goal-row"><span class="en-goal-k">复习目标</span>${[20, 40, 60, 100].map(n => `<button class="en-gchip${EN_REV_GOAL === n ? " on" : ""}" data-goal="r:${n}">${n} 词</button>`).join("")}</div>
        <div class="en-goal-row"><span class="en-goal-k">学习辅助</span><button class="en-gchip${EN_AUTO_SPEAK ? " on" : ""}" id="enAutoSpeak">🔊 自动朗读 ${EN_AUTO_SPEAK ? "开" : "关"}</button><span class="en-goal-tip">切换卡片时自动读单词</span></div>
      </div>
    </div>
    <div class="en-bk-cur">
      <div class="en-bk-cur-main">
        <b>当前词书 · ${esc(book.name)}</b>
        <span>${esc(book.desc)}</span>
        <span class="en-bk-bar"><i style="width:${book.list.length ? Math.round(enBookLearned(bk) / book.list.length * 100) : 0}%"></i></span>
      </div>
      <button id="enBkToggle">${enShowBooks ? "收起词书" : "切换词书"}</button>
    </div>
    <div class="en-bk-hd" id="enBkPanel" style="display:${enShowBooks ? "block" : "none"}">
      <div class="en-bk-tt"><b>选择词书</b><span>四选一 · 选好后今日任务和复习都按这本词书来</span></div>
      <div class="en-bks">${EN_BOOK_KEYS.map(k => {
        const b = EN_BOOKS[k], n = b.list.length, d = enBookLearned(k);
        return `<button class="en-bk${k === bk ? " on" : ""}" data-bk="${k}">
          <span class="en-bk-n">${esc(b.name)}</span>
          <span class="en-bk-s">${esc(b.sub)}</span>
          <span class="en-bk-bar"><i style="width:${n ? Math.round(d / n * 100) : 0}%"></i></span>
          <span class="en-bk-p">已学 ${d} / ${n}</span>
        </button>`;
      }).join("")}</div>
    </div>
    <div class="en-report">
      <span class="en-rp-t">LEARNING REPORT · 学习报告</span>
      <div class="en-rp-g">
        <div><b>${enSrsCount()}</b><i>已学单词</i></div>
        <div><b>${mastered}</b><i>已掌握（4 阶+）</i></div>
        <div><b>${st.due}</b><i>当前待复习</i></div>
        <div><b>${total}</b><i>累计打卡天</i></div>
      </div>
    </div>
    <div class="en-folds">
      <button class="en-fold-btn${enShowList ? " on" : ""}" id="enFoldList">📖 本词书词表 <i>${book.list.length} 词</i></button>
      <button class="en-fold-btn${enShowPhr ? " on" : ""}" id="enFoldPhr">💬 短语卡片 <i>${EN_PHRASES.length} 条</i></button>
      <button class="en-fold-btn${enShowFav ? " on" : ""}" id="enFoldFav">⭐ 收藏夹 <i><span id="enFavN">${enFav.size}</span> 词</i></button>
    </div>
    <div id="enListPanel" style="display:${enShowList ? "block" : "none"}">
      <div class="en-bar"><input class="en-search" id="enQ6" placeholder="${bk === "basic" ? "搜单词 / 中文 / 例句" : "搜单词 / 中文 / 释义 / 例句 / 考点"}" value="${esc(enQ6)}"></div>
      <div class="en-cats" id="enC6Cats">${[["all","全部"],["todo","未学会"],["done","已学会"],["fav","⭐ 收藏"]].map(([k, t]) => `<button class="chip ${enF6 === k ? "on" : ""}" data-f6="${k}">${t}</button>`).join("")}</div>
      ${bk === "cet6" ? `<div class="en-cats" id="enC6Works">${EN_WORK_FILTERS.map(([k, t]) => `<button class="chip ${enW6 === k ? "on" : ""}" data-w6="${k}">${t}</button>`).join("")}</div>` : ""}
      <div id="enC6List"></div>
    </div>
    <div id="enPhrPanel" style="display:${enShowPhr ? "block" : "none"}">
      <div class="en-count">共 ${EN_PHRASES.length} 条 · 点 🔊 听发音 · 点「学会了」标记</div>
      <div id="enPhrList"></div>
    </div>
    <div id="enFavPanel" style="display:${enShowFav ? "block" : "none"}">
      <div id="enFavList"></div>
    </div>`;
  const homeBack = host.querySelector("#enStudyHomeBack");
  if (homeBack) homeBack.onclick = () => { enZone = "home"; enStudy = null; renderEnglish(); };
  const bkToggle = host.querySelector("#enBkToggle"), bkPanel = host.querySelector("#enBkPanel");
  if (bkToggle && bkPanel) bkToggle.onclick = () => {
    enShowBooks = !enShowBooks;
    bkPanel.style.display = enShowBooks ? "block" : "none";
    bkToggle.textContent = enShowBooks ? "收起词书" : "切换词书";
  };
  // 词书切换
  host.querySelectorAll("[data-bk]").forEach(b => b.onclick = () => {
    const nb = b.dataset.bk;
    if (nb === bk) return;
    enSetBook(nb); enQ6 = ""; enF6 = "all"; enW6 = "all"; enListCap = 80; enShowBooks = false;
    toast("已切换到《" + EN_BOOKS[nb].name + "》");
    drawEnStudyHome(host);
    try{ host.scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
  });
  // 开始今日学习
  const go = host.querySelector("#enTaskGo");
  if (go) go.onclick = () => enStartTodaySession();
  // 每日目标 & 自动朗读
  host.querySelectorAll("[data-goal]").forEach(b => b.onclick = () => {
    const p2 = b.dataset.goal.split(":"), k2 = p2[0], n2 = +p2[1];
    if (k2 === "n") EN_NEW_GOAL = n2; else EN_REV_GOAL = n2;
    enSaveGoals();
    toast((k2 === "n" ? "每日新学目标：" : "每日复习目标：") + n2 + " 词");
    drawEnStudyHome(host);
  });
  const asp = host.querySelector("#enAutoSpeak");
  if (asp) asp.onclick = () => {
    EN_AUTO_SPEAK = !EN_AUTO_SPEAK;
    try{ localStorage.setItem("xzEngAutoSpeak", EN_AUTO_SPEAK ? "1" : "0"); }catch(e){}
    toast("自动朗读已" + (EN_AUTO_SPEAK ? "开启" : "关闭"));
    drawEnStudyHome(host);
  };
  // 折叠面板（互斥：一次只展开一个）
  const foldL = host.querySelector("#enFoldList"), foldP = host.querySelector("#enFoldPhr"), foldF = host.querySelector("#enFoldFav");
  const panelL = host.querySelector("#enListPanel"), panelP = host.querySelector("#enPhrPanel"), panelF = host.querySelector("#enFavPanel");
  const qi = host.querySelector("#enQ6");
  if (qi) qi.oninput = e => { enQ6 = e.target.value; enListCap = 80; drawEnC6List(); };
  const drawPhr = () => {
    const pw = host.querySelector("#enPhrList");
    if (!pw) return;
    pw.innerHTML = EN_PHRASES.map(p => enCard(p, false)).join("");
    enBindSayLearn(pw);
  };
  host.querySelectorAll("[data-f6]").forEach(b => b.onclick = () => {
    enListCap = 80;
    enF6 = b.dataset.f6;
    host.querySelectorAll("[data-f6]").forEach(x => x.classList.toggle("on", x === b));
    drawEnC6List();
  });
  host.querySelectorAll("[data-w6]").forEach(b => b.onclick = () => {
    enW6 = b.dataset.w6;
    host.querySelectorAll("[data-w6]").forEach(x => x.classList.toggle("on", x === b));
    drawEnC6List();
  });
  const drawFav = () => {
    const pw = host.querySelector("#enFavList");
    if (!pw) return;
    const all = [];
    EN_WORDS.concat(EN_BOOKS.cet4.list, EN_BOOKS.cet6.list, EN_BOOKS.kaoyan.list).forEach(it => { if (enFav.has(it.w) && !all.some(x => x.w === it.w)) all.push(it); });
    pw.innerHTML = all.length
      ? `<div class="en-count">共 ${all.length} 词 · 点 ★ 取消收藏 · 点 🔊 听发音</div>` + all.map(it => it.book ? enBookCard(it) : enCard(it, true)).join("")
      : `<div class="hint">收藏夹还是空的：在任意词卡或背单词卡片上点 ☆，就会出现在这里</div>`;
    enBindSayLearn(pw);
    pw.querySelectorAll("[data-fav]").forEach(b => b.onclick = e => {
      e.stopPropagation();
      enFavToggle(b.dataset.fav);
      const n = document.getElementById("enFavN"); if (n) n.textContent = enFav.size;
      toast("已取消收藏「" + b.dataset.fav + "」");
      drawFav();
    });
  };
  const syncFolds = () => {
    if (panelL) panelL.style.display = enShowList ? "block" : "none";
    if (panelP) panelP.style.display = enShowPhr ? "block" : "none";
    if (panelF) panelF.style.display = enShowFav ? "block" : "none";
    if (foldL) foldL.classList.toggle("on", enShowList);
    if (foldP) foldP.classList.toggle("on", enShowPhr);
    if (foldF) foldF.classList.toggle("on", enShowFav);
    if (enShowList) drawEnC6List();
    if (enShowPhr) drawPhr();
    if (enShowFav) drawFav();
  };
  if (foldL) foldL.onclick = () => { enShowList = !enShowList; if (enShowList){ enShowPhr = false; enShowFav = false; } syncFolds(); };
  if (foldP) foldP.onclick = () => { enShowPhr = !enShowPhr; if (enShowPhr){ enShowList = false; enShowFav = false; } syncFolds(); };
  if (foldF) foldF.onclick = () => { enShowFav = !enShowFav; if (enShowFav){ enShowList = false; enShowPhr = false; } syncFolds(); };
  syncFolds();
}

function enBookCard(it){
  const k = "c6:" + it.w;
  const on = enLearned.has(k);
  const tag = enStudyTag(it);
  const srcLine = it.frm || it.src || "";
  return `<div class="en-card" data-cw="${esc(it.w)}">
    <div class="en-c-top">
      <div class="en-c-w"><b class="serif">${esc(it.w)}</b><span>${esc(it.ipa || "")}</span>${enWorkBadge(it)}</div>
      <button class="en-fav${enFav.has(it.w) ? " on" : ""}" data-fav="${esc(it.w)}" title="收藏到收藏夹">${enFav.has(it.w) ? "★" : "☆"}</button>
      <button class="en-say" data-say="${esc(it.w)}" title="朗读">🔊</button>
      <button class="en-learn${on ? " on" : ""}" data-learn="${esc(k)}">${on ? "已学会 ✓" : "学会了"}</button>
    </div>
    <div class="en-c-cn"><i>${esc(it.pos)}</i>${esc(it.cn)}<span class="en-c6-freq${(it.book !== "cet4" && it.book !== "kaoyan" && it.freq !== "高频") ? " mid" : ""}">${tag}</span></div>
    <div class="en-c-en"><span class="en-quote">“</span>${esc(it.en)}</div>
    <div class="en-c-zh">${esc(it.zh)}</div>
    <div class="en-c-src"><span>—— ${esc(srcLine)}</span><button class="en-exsay" data-say="${esc(it.en || "")}" title="朗读例句">🔊 例句</button></div>
    ${it.note ? `<div class="en-c6-note"><b>考点</b>${esc(it.note)}</div>` : ""}
  </div>`;
}
function enC6Card(it){ return enBookCard(it); }

function drawEnC6List(){
  const wrap = document.getElementById("enC6List");
  if (!wrap) return;
  const bk = enGetBook(), list = enBookList(bk);
  const q = enQ6.trim().toLowerCase();
  let items = list.filter(it => {
    const kk = bk === "basic" ? it.w : "c6:" + it.w;
    const okSt = enF6 === "all" || (enF6 === "fav" ? enFav.has(it.w) : enF6 === "todo" ? !enLearned.has(kk) : enF6 === "done" ? enLearned.has(kk) : true);
    const okW = bk !== "cet6" || enW6 === "all" || (it.work || "other") === enW6;
    return okSt && okW;
  });
  if (q) items = items.filter(it => (it.w + " " + it.cn + " " + it.en + " " + it.zh + " " + (it.note || "") + " " + (it.src || "") + " " + (it.frm || "")).toLowerCase().includes(q));
  wrap.dataset.n = items.length; wrap.dataset.q = q ? enQ6 : "";
  const cap = q ? Math.max(200, enListCap) : enListCap;
  const shown = items.slice(0, cap);
  wrap.innerHTML = `<div class="en-count" id="enC6Count">共 ${items.length} 词 · 已学 ${enBookLearned(bk)} / ${list.length}${q ? " · 搜索「" + esc(enQ6) + "」" : ""}${items.length > cap ? " · 先显示前 " + cap + " 词" : ""}</div>` +
    (items.length ? shown.map(it => bk === "basic" ? enCard(it, true) : enBookCard(it)).join("") +
      (items.length > cap ? `<button class="en-btn en-more" id="enMoreBtn">加载更多（还有 ${items.length - cap} 词）</button>` : "")
      : `<div class="hint">没有找到匹配的词，换个关键词试试</div>`);
  enBindSayLearn(wrap);
  const mb = wrap.querySelector("#enMoreBtn");
  if (mb) mb.onclick = () => { enListCap += 160; drawEnC6List(); };
}

/* ---- 背单词 · 学习会话（新学 / 复习 卡片） ---- */
let enStudy = null;

function enStartTodaySession(){
  const bk = enGetBook();
  const st = enTodayStats();
  const queue = [];
  enDueList(bk).slice(0, Math.max(st.revRemain, 0)).forEach(it => queue.push({ it, kind: "review" }));
  enNewList(bk).slice(0, Math.max(st.newRemain, 0)).forEach(it => queue.push({ it, kind: "new" }));
  let extra = false;
  if (!queue.length){
    const more = enNewList(bk).slice(0, 20);
    if (!more.length){ toast("本词书的新词已经学完啦，可以换一本词书，或等明天复习"); return; }
    more.forEach(it => queue.push({ it, kind: "new" }));
    extra = true;
  }
  enStudy = { bk: bk, queue: queue, i: 0, ok: 0, fog: 0, again: 0, easy: 0, wrong: 0, show: false, chosen: null, done: false, extra: extra, busy: false };
  drawEnStudy(document.getElementById("enBody"));
  if (queue[0] && EN_AUTO_SPEAK) enSpeak(queue[0].it.w);
  try{ document.getElementById("enBody").scrollIntoView({ behavior:"smooth", block:"start" }); }catch(e){}
}

function enStudyNext(){
  const S = enStudy; if (!S) return;
  if (!document.getElementById("enBody")) return;
  S.i++; S.show = false; S.chosen = null;
  const host = document.getElementById("enBody");
  if (S.i >= S.queue.length){ S.done = true; drawEnStudy(host); return; }
  drawEnStudy(host);
  if (EN_AUTO_SPEAK) enSpeak(S.queue[S.i].it.w);
}

function enAnswerStudy(it, kind, ans){
  const now = Date.now();
  const old = enSrs[it.w] || null;
  const prevS = old ? old.s : 0;
  let s, due, easy = false;
  if (ans === "ok"){ s = Math.min(6, prevS + 1); due = now + EN_IV_DAYS[s] * EN_DAY; }
  else if (ans === "easy"){ s = 6; due = now + 21 * EN_DAY; easy = true; }
  else if (ans === "fog"){ s = Math.max(1, prevS); due = now + 15 * EN_MIN; }
  else { s = 0; due = now + 5 * EN_MIN; }
  enSrs[it.w] = { s: s, due: due, ts: now, n: (old ? old.n : 0) + 1, lapse: (old ? old.lapse : 0) + ((ans === "again" || ans === "wrong") ? 1 : 0), easy: easy };
  enSrsSave();
  const rec = enCk();
  if (kind === "review"){ if (!rec.revIds) rec.revIds = []; if (rec.revIds.indexOf(it.w) < 0) rec.revIds.push(it.w); }
  else { if (!rec.newIds) rec.newIds = []; if (rec.newIds.indexOf(it.w) < 0) rec.newIds.push(it.w); }
  enSaveCheck();
  if (ans === "ok" || ans === "easy"){
    enLearned.add("c6:" + it.w);
    if (enStudy && enStudy.bk === "basic") enLearned.add(it.w);
    enSaveLearned();
  } else if (ans === "again" || ans === "wrong"){
    enLearned.delete("c6:" + it.w);
    enLearned.delete(it.w);
    enSaveLearned();
  }
  const n = document.getElementById("enLearnedN"); if (n) n.textContent = enLearned.size;
}

function enHiWord(text, w){
  const s = esc(text);
  try{
    const re = new RegExp("(" + String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z]*)", "ig");
    return s.replace(re, '<b class="en-st-hw">$1</b>');
  }catch(e){ return s; }
}

function enStageDots(s){
  let out = "";
  for (let i = 1; i <= 6; i++) out += `<i class="${s >= i ? "on" : ""}"></i>`;
  return `<span class="en-st-dots" title="记忆阶段">${out}</span>`;
}

function drawEnStudy(host){
  host = host || document.getElementById("enBody");
  if (!host || !enStudy) return;
  const dc = document.getElementById("enDaily"); if (dc) dc.style.display = "none";
  const S = enStudy, book = EN_BOOKS[S.bk] || EN_BOOKS.cet6;
  if (S.done){
    const n = S.queue.filter(q => !q.re).length;
    const st = enTodayStats();
    let justDone = false;
    if (!st.rec.done){
      const noNew = st.newDone >= EN_NEW_GOAL || st.newLeft === 0;
      const noRev = st.revDone >= EN_REV_GOAL || st.due === 0;
      if (noNew && noRev && (st.newDone + st.revDone) > 0){
        st.rec.done = true; st.rec.ts = Date.now(); enSaveCheck(); justDone = true;
        toast("今日任务完成，打卡成功！已连续打卡 " + enStreak() + " 天");
      }
    }
    const st2 = enTodayStats();
    const sn = document.getElementById("enStreakN"); if (sn) sn.textContent = enStreak();
    const needMore = !st2.complete && (st2.revRemain > 0 || st2.newRemain > 0);
    const moreNew = Math.min(20, st2.newLeft);
    const pctBook = book.list.length ? Math.round(enBookLearned(S.bk) / book.list.length * 100) : 0;
    host.innerHTML = `
      <div class="en-st">
        <div class="en-st-done">
          <div class="en-st-ico">${(justDone || st2.rec.done) ? "🏆" : "🎉"}</div>
          <b class="serif">${justDone ? "今日任务完成，打卡成功！" : (st2.rec.done ? "这一组学完了 · 今日已打卡" : "这一组学完了")}</b>
          <p>本次 ${n} 词 · 认识 ${S.ok} · 模糊 ${S.fog} · 忘记 ${S.again}${S.wrong ? " · 记错 " + S.wrong : ""}${S.easy ? " · 太简单 " + S.easy : ""}<br>
          今日新学 ${st2.newDone}/${EN_NEW_GOAL} · 复习 ${st2.revDone}/${EN_REV_GOAL} · 连续打卡 ${enStreak()} 天</p>
          <div class="en-st-bookprog"><span>《${esc(book.name)}》进度 ${enBookLearned(S.bk)} / ${book.list.length} 词</span><div class="en-bk-bar"><i style="width:${pctBook}%"></i></div></div>
          <div class="en-st-done-btns">
            ${needMore ? `<button class="en-btn primary" id="enStMore">继续今日任务</button>`
              : (moreNew ? `<button class="en-btn primary" id="enStMore">自由加练 ${moreNew} 词</button>` : "")}
            <button class="en-btn" id="enStBack">回今日任务</button>
          </div>
        </div>
      </div>`;
    const more = host.querySelector("#enStMore");
    if (more) more.onclick = () => { enStudy = null; enStartTodaySession(); };
    host.querySelector("#enStBack").onclick = () => { enStudy = null; drawEnStudyHome(host); };
    return;
  }
  const cur = S.queue[S.i], it = cur.it, kind = cur.kind;
  const total = S.queue.length;
  const pct = Math.round(S.i / total * 100);
  const srcLine = it.frm || it.src || "";
  const basic = S.bk === "basic";
  const old = enSrs[it.w] || null;
  const prevS = old ? old.s : 0;
  const nextDays = EN_IV_DAYS[Math.min(6, prevS + 1)];
  const stNow = enTodayStats();
  host.innerHTML = `
    <div class="en-st">
      <div class="en-st-top">
        <button class="en-btn" id="enStQuit">← 退出</button>
        <div class="en-st-prog"><i style="width:${pct}%"></i></div>
        <span class="en-st-n">${S.i + 1} / ${total}</span>
      </div>
      <div class="en-st-book">
        <span class="en-st-kind${kind === "review" ? " rev" : ""}">${kind === "review" ? "↻ 复习" : "＋ 新学"}${cur.re ? " · 再来一遍" : ""}</span>
        <span>新学 ${stNow.newDone}/${EN_NEW_GOAL}</span><span class="sep">·</span><span>复习 ${stNow.revDone}/${EN_REV_GOAL}</span>
        <span class="sep">·</span><span class="ok">✓ ${S.ok}</span><span class="no">✗ ${S.again + S.fog + (S.wrong || 0)}</span>${S.easy ? `<span class="sep">·</span><span class="ok">⚡ ${S.easy}</span>` : ""}
      </div>
      <div class="en-st-card${S.show ? " show" : ""}" id="enStCard">
        <div class="en-st-tags">
          <button class="en-fav en-st-fav${enFav.has(it.w) ? " on" : ""}" data-stfav="${esc(it.w)}" title="收藏到收藏夹">${enFav.has(it.w) ? "★" : "☆"}</button>
          ${it.work && EN_WORK_META[it.work] ? enWorkBadge(it) : ""}
          ${basic && it.tag ? `<span class="en-tag${enTagCls(it.tag)}">${esc(it.tag)}</span>` : ""}
          ${kind === "review" ? `${enStageDots(Math.min(6, prevS))}<span class="en-st-lv">已掌握 ${Math.min(6, prevS)}/6</span>` : `<span class="en-st-new">NEW · ${esc(book.name)}</span>`}
        </div>
        <div class="en-st-w serif">${esc(it.w)}</div>
        <div class="en-st-ipa">${esc(it.ipa || "")}<button class="en-say" data-say="${esc(it.w)}" title="朗读单词">🔊</button></div>
        ${S.show ? `
          <div class="en-st-def">
            <div class="en-st-cn">${it.pos ? `<i>${esc(it.pos)}</i>` : ""}${esc(it.cn)}<span class="en-c6-freq${(it.book !== "cet4" && it.book !== "kaoyan" && it.freq !== "高频") ? " mid" : ""}">${basic ? "入门" : enStudyTag(it)}</span></div>
            <div class="en-st-en"><span class="en-st-quote">“</span>${enHiWord(it.en, it.w)}<span class="en-st-quote">”</span><button class="en-st-esay" data-saylong="${esc(it.en)}" title="朗读例句">🔊</button></div>
            <div class="en-st-zh">${esc(it.zh)}</div>
            <div class="en-st-src">—— ${esc(srcLine)}${it.who ? " · " + esc(it.who) : ""}</div>
            ${it.note ? `<div class="en-c6-note"><b>考点</b>${esc(it.note)}</div>` : ""}
          </div>
          <div class="en-st-chosen"><span>你选择了</span><b>${S.chosen === "ok" ? "认识 ✓" : S.chosen === "fog" ? "模糊" : "忘记"}</b><span>看完释义后可以改判 ↓</span></div>`
        : `<div class="en-st-reveal" id="enStReveal"><span>先自己回想一下，再选下方按钮</span></div>`}
      </div>
      ${S.show ? `<div class="en-st-acts en-st-acts3">
          <button class="en-st-btn again" id="enStWrong">记错了<small>还没学会 · 稍后重来</small></button>
          <button class="en-st-btn easy" id="enStEasy">太简单 ⚡<small>21 天内不再复习</small></button>
          <button class="en-st-btn ok" id="enStNext">继续 →<small>按「${S.chosen === "ok" ? "认识" : S.chosen === "fog" ? "模糊" : "忘记"}」记录</small></button>
        </div>
        <div class="en-st-keys"><kbd>空格</kbd> 继续 · <kbd>X</kbd> 记错了 · <kbd>E</kbd> 太简单</div>`
        : `<div class="en-st-acts en-st-acts3">
          <button class="en-st-btn again" id="enStAgain">忘记<small>按 1 · 5 分钟后再来</small></button>
          <button class="en-st-btn fog" id="enStFog">模糊<small>按 2 · 15 分钟后</small></button>
          <button class="en-st-btn ok" id="enStOk">认识 ✓<small>按 3 · ${nextDays} 天后复习</small></button>
        </div>
        <div class="en-st-keys"><kbd>1</kbd> 忘记 · <kbd>2</kbd> 模糊 · <kbd>3</kbd> 认识 · 选择后才显示释义</div>`}
    </div>`;
  const sayW = host.querySelector(".en-st-ipa [data-say]");
  if (sayW) sayW.onclick = e => { e.stopPropagation(); enSpeak(sayW.dataset.say); };
  const sayS = host.querySelector(".en-st-esay");
  if (sayS) sayS.onclick = e => { e.stopPropagation(); enSpeak(sayS.dataset.saylong); };
  const favB = host.querySelector("[data-stfav]");
  if (favB) favB.onclick = e => {
    e.stopPropagation();
    const w = favB.dataset.stfav;
    enFavToggle(w);
    const on = enFav.has(w);
    favB.classList.toggle("on", on);
    favB.textContent = on ? "★" : "☆";
    const n = document.getElementById("enFavN"); if (n) n.textContent = enFav.size;
    toast(on ? "已收藏「" + w + "」到收藏夹 ★" : "已取消收藏「" + w + "」");
  };
  host.querySelector("#enStQuit").onclick = () => { enStudy = null; drawEnStudyHome(host); };
  const choose = ans => {
    if (S.busy || S.show) return;
    S.chosen = ans; S.show = true;
    drawEnStudy(host);
  };
  if (!S.show){
    const bindChoose = (id, ans) => { const b = host.querySelector(id); if (b) b.onclick = e => { e.stopPropagation(); choose(ans); }; };
    bindChoose("#enStOk", "ok"); bindChoose("#enStFog", "fog"); bindChoose("#enStAgain", "again");
  } else {
    const commit = (ans, stat) => {
      if (S.busy) return;
      S.busy = true;
      const cur2 = S.queue[S.i];
      enAnswerStudy(cur2.it, cur2.kind, ans);
      S[stat] = (S[stat] || 0) + 1;
      if ((ans === "again" || ans === "fog" || ans === "wrong") && !cur2.re) S.queue.push({ it: cur2.it, kind: cur2.kind, re: true });
      const ce = host.querySelector("#enStCard");
      if (ce) ce.classList.add((ans === "ok" || ans === "easy") ? "out-ok" : "out-no");
      const act = host.querySelector(".en-st-acts");
      if (act) act.style.pointerEvents = "none";
      setTimeout(() => { S.busy = false; enStudyNext(); }, 230);
    };
    const nb = host.querySelector("#enStNext");
    if (nb) nb.onclick = () => commit(S.chosen || "ok", S.chosen || "ok");
    const wb = host.querySelector("#enStWrong"); if (wb) wb.onclick = () => commit("wrong", "wrong");
    const eb = host.querySelector("#enStEasy"); if (eb) eb.onclick = () => commit("easy", "easy");
  }
}

/* 背单词卡片键盘快捷键 */
document.addEventListener("keydown", function(e){
  if (!enStudy || enZone !== "study") return;
  const host = document.getElementById("enBody");
  if (!host || !host.querySelector(".en-st-card")) return;
  const tg = (e.target && e.target.tagName || "").toLowerCase();
  if (tg === "input" || tg === "textarea") return;
  const S = enStudy;
  if (S.done || S.busy) return;
  if (!S.show){
    if (e.key === "1" || e.key === "j" || e.key === "J"){ const b = host.querySelector("#enStAgain"); if (b){ e.preventDefault(); b.click(); } }
    else if (e.key === "2" || e.key === "k" || e.key === "K"){ const b = host.querySelector("#enStFog"); if (b){ e.preventDefault(); b.click(); } }
    else if (e.key === "3" || e.key === "l" || e.key === "L"){ const b = host.querySelector("#enStOk"); if (b){ e.preventDefault(); b.click(); } }
    return;
  }
  if (e.code === "Space" || e.key === " " || e.key === "Enter"){ e.preventDefault(); const b = host.querySelector("#enStNext"); if (b) b.click(); }
  else if (e.key === "x" || e.key === "X"){ const b = host.querySelector("#enStWrong"); if (b){ e.preventDefault(); b.click(); } }
  else if (e.key === "e" || e.key === "E"){ const b = host.querySelector("#enStEasy"); if (b){ e.preventDefault(); b.click(); } }
});


/* ===== 爱素 CP 文区 · 数据（原创为soyorin 编辑部创作，外部文单仅作链接索引） ===== */
const ANSY_ORIGINALS = [
 {
  "id": "o1",
  "title": "素世的第二杯红茶",
  "tags": [
   "甜饼",
   "日常",
   "红茶"
  ],
  "mins": 3,
  "chars": 720,
  "summary": "练习结束后的录音室只剩两个人。爱音嫌素世泡的红茶太苦，却发现素世自己那杯早就凉透了。",
  "quote": "凉了更苦。加了糖，至少能喝完。",
  "paras": [
   "练习结束，录音室里只剩收拾器材的两个人。爱音把吉他背带一甩，整个人陷进沙发：“Soyorin～喉咙好干～”",
   "“不要用那种撒娇的语气叫我。”素世把贝斯放进琴盒，扣好锁扣，语气和平时一样不紧不慢，“还有，把沙发上的靠垫放好。”",
   "话虽这么说，十分钟后，桌上还是多了一只白瓷杯。热气从杯沿升起来，红茶香混着录音室旧木头的味道。爱音捧起来喝了一大口，立刻皱起脸：“好苦！Soyorin，你是不是忘了放糖？”",
   "“红茶本来就该是这个味道。”素世坐在对面，低头擦着杯沿，“不喜欢的话，可以倒掉。”",
   "“才不要。”爱音小声嘟囔，双手却把杯子捧得更紧。她瞄了一眼素世面前那只杯子——从刚才起就没动过，茶面上已经结了一层薄薄的膜。",
   "“Soyorin，你怎么不喝？” “不渴。” “骗人。”爱音伸手把那只凉掉的杯子拿过来，倒掉一半，又往里面加了一小勺糖，轻轻推回去，“凉了更苦。加了糖，至少能喝完。”",
   "素世看着杯子，好一会儿才端起来，抿了一口。甜味在舌尖化开，她垂下眼睛，轻轻地“嗯”了一声。",
   "“怎么样？”爱音凑过去，眼睛亮亮的。 “……多管闲事。”素世把杯子往怀里收了收，耳尖却有一点红，“明天要是还这么闲，就再给你泡一杯。”",
   "“真的？那约好了！”爱音举起手，像是要和她击掌。素世没有拍上去，只是用杯沿碰了碰她的指尖。叮的一声，很轻。窗外天已经黑了，杯子里的热气却刚刚好。"
  ]
 },
 {
  "id": "o2",
  "title": "爱音忘记带伞的那天",
  "tags": [
   "甜饼",
   "雨天",
   "接送"
  ],
  "mins": 3,
  "chars": 760,
  "summary": "放学突然下雨，爱音在鞋柜前发愁，素世撑着一把透明伞出现：“顺路，一起走吧。”——可她家明明在反方向。",
  "quote": "因为下雨天，Soyorin会变得特别温柔。",
  "paras": [
   "放学时突然下起雨，爱音站在鞋柜前看着窗外的雨幕，书包侧袋空空如也。“不是吧……天气预报明明说今天晴的。”",
   "身后传来不紧不慢的脚步声。素世撑着一把透明的伞站在台阶下，歪了歪头：“爱音酱，你在等雨停吗？”",
   "“Soyorin！”爱音像看到救星，“你有多余的伞吗？” “没有。”素世回答得很干脆，却把伞往前递了一点，“不过，可以一起走。反正顺路。”",
   "“顺路？”爱音愣了一下。素世的家和她家明明在反方向。但她没有拆穿，只是钻进伞下：“那我不客气啦！”",
   "雨点落在透明伞面上，噼里啪啦。爱音肩膀挨着素世的肩，怕淋湿，不由自主往中间挤。素世看了她一眼，把伞柄往她那边偏了偏，自己的半边肩膀却露在了雨里。",
   "“Soyorin，你那边湿了。”爱音伸手把伞抢过来，举高：“我来撑吧，我比较高！” “你只高一点点。” “一点点也是高！”",
   "两个人挤在一把伞下，走得很慢。路边的水洼映着便利店的灯，爱音忽然说：“其实我挺喜欢下雨天的。” “为什么？” “因为下雨天，Soyorin会变得特别温柔。”",
   "素世没说话。过了几秒，才轻轻开口：“我平时不温柔吗？” “平时也温柔，但是平时会装作不温柔。”爱音笑着往前跑了两步，又退回来把伞举回她头顶，“你看，现在这样就很好了。”",
   "到了路口，雨小了一些。素世把伞收起来，塞到爱音手里：“拿着吧，我家就在前面。” “可是你……” “明天练习的时候还给我。”她转身走了两步，又回头补了一句，“别弄丢了。”",
   "爱音抱着还带着余温的伞柄，对着她的背影喊：“Soyorin——明天见！” 雨声里，她好像看见素世抬起手，很轻地挥了一下。"
  ]
 },
 {
  "id": "o3",
  "title": "凌晨两点的便利店",
  "tags": [
   "日常",
   "关东煮",
   "夜谈"
  ],
  "mins": 3,
  "chars": 780,
  "summary": "过了零点的街角便利店，两碗关东煮，一个关于“组一辈子乐队”的问题，和一个只属于今晚的回答。",
  "quote": "但今天晚上，这碗关东煮很好吃。",
  "paras": [
   "MyGO 的练习结束时已经过了午夜。RING 的灯一盏盏熄灭，爱音拉着素世拐进街角亮着白光的便利店：“饿着肚子睡觉会做噩梦的，Soyorin！”",
   "“我只是陪你进来，并不代表我要吃。”素世站在门口，和货架上的饭团保持礼貌距离。五分钟后，她面前多了一碗热气腾腾的关东煮。",
   "“喏，萝卜和魔芋。”爱音把一次性筷子掰开递过去，“我请客！” “你上次也是这么说的，结果钱包里只有硬币。” “……这次是真的啦。”",
   "凌晨两点，店里只有她们两个人。爱音咬着鱼丸，说话含糊不清：“素世，你说 MyGO 能一直、一直走下去吗？”",
   "素世夹起一块萝卜，吹了吹热气：“谁知道呢。乐队又不是结婚。” “可是你说过要组一辈子的乐队吧？” “那是灯说的。” “Soyorin也答应了！”",
   "素世安静了一会儿，把萝卜放回碗里：“我不知道以后会怎样。但今天晚上，这碗关东煮很好吃。”",
   "爱音眨了眨眼，随即笑得眼睛都弯起来：“那就是好答案！” “哪里好了。” “因为说明你也在想‘今天晚上’的事啊。”",
   "素世没有反驳，只是把最后一块魔芋夹到爱音碗里：“快吃。吃完我送你到楼下。” “诶，顺路吗？” “不顺路。”素世站起身，端起托盘，“但这么晚了，总不能让你一个人走。”",
   "便利店的自动门在身后合上，夜风带着一点凉意。爱音提着装饮料的塑料袋，走在素世半步之后，忽然觉得凌晨两点也没有那么冷了。"
  ]
 },
 {
  "id": "o4",
  "title": "断了的那根弦",
  "tags": [
   "微涩",
   "吉他",
   "练习室"
  ],
  "mins": 3,
  "chars": 790,
  "summary": "live 前一天，爱音的吉他弦断了，信心也跟着断了。素世没有说“加油”，只是留了下来，听她弹完。",
  "quote": "你弹得很好，爱音酱。至少，我从来没觉得你只是个爱出风头的人。",
  "paras": [
   "“又断了？！”爱音看着垂在琴弦钮上的细弦，整个人像被抽掉了骨头，“明天就要 live 了……”",
   "练习室里其他人已经走了，只有素世还在整理谱架。她走过来，低头看了看：“只是第一弦，换一根就好。”",
   "“我是不是真的不适合弹吉他啊。”爱音坐在地上，难得没有笑，“成绩普普通通，吉他也不算天才，还总爱说大话……素世也是这么觉得的吧？觉得我就是个爱出风头的人。”",
   "素世没有马上回答。她把备用的琴弦包装拆开，放在爱音手边：“你觉得我为什么会留在这里？”",
   "“诶？” “我可以说，‘顺路’，或者‘怕灯担心’。”素世顿了顿，“但真正的原因是，我想听你弹完。你弹得很好，爱音酱。至少，我从来没觉得你只是个爱出风头的人。”",
   "爱音抬头看她，眼眶有点热：“Soyorin……你刚才是不是夸我了？” “只是陈述事实。” “你夸我了！我要记下来，发到群里！” “不准发。”",
   "素世把琴弦往她怀里一塞，语气恢复成平时那样淡淡的样子：“快换。换完弹给我听。弹错也没关系。” “那弹对了有奖励吗？” “没有。” “小气。”",
   "话虽如此，当爱音低头把新弦穿好，调好音，轻轻拨响第一个和弦时，素世还是靠在了窗边，没有走。练习室的灯把两个人的影子拉得很长。琴弦在指尖下震动，那声音又清又亮，像把什么断了的东西重新接上了。"
  ]
 },
 {
  "id": "o5",
  "title": "素世观察日记·第101条",
  "tags": [
   "甜饼",
   "日记",
   "反差"
  ],
  "mins": 3,
  "chars": 780,
  "summary": "爱音的手机备忘录里藏着一本《素世观察日记》。第101条写到一半，被本人当场抓包。",
  "quote": "因为素世太好了，不记下来会忘记的。",
  "paras": [
   "爱音的手机里有一个备忘录，名字很不起眼：《今天也是努力的素世观察日记》。翻到最下面，正好写到第 100 条。",
   "“第 100 条：素世今天也说了‘我没事’。但是她说这句话的时候，捏着手机壳的边角。其实她每次口是心非都会这样。”",
   "练习间隙，爱音坐在角落里写得起劲，完全没注意到素世已经站到了身后。“爱音酱，你在写什么？” “哇啊！没、没什么！”",
   "手机在两个人之间差点飞出去。素世接住，垂下眼，屏幕上那行字清清楚楚：“第101条：素世今天喝了我买的奶茶，虽然嘴上说太甜，但是喝完了。开心。”",
   "练习室安静了三秒。素世把手机递回去，脸上看不出什么表情：“删掉。” “不要！”爱音把手机抱在胸前，“这是我的宝物！”",
   "“哪里算宝物了。” “因为素世太好了，不记下来会忘记的。”爱音理直气壮，“而且你看，第98条是你帮我留了最后一个饭团，第99条是你说我写的歌词很好。全都记得清清楚楚！”",
   "素世叹了口气，伸手点了点她的额头：“写这种东西，不如多练会儿吉他。” “那素世下次做了让我开心的事，我还要记哦。” “随便你。”",
   "她转身走了两步，又停下，声音小得几乎听不见：“写的时候……别加那么多奇怪的形容词。” 爱音低头在新的一行敲下：“第102条：素世今天也没让我删掉。她只是不好意思。♡”",
   "练习开始，素世低头调着贝斯弦，嘴角却有一点没藏好的弧度。爱音把手机收进口袋，觉得今天的第 101 条，可以改成——“素世今天很开心。”"
  ]
 }
];
const ANSY_WORKS = [
 {
  "id": "w1",
  "plat": "jjwxc",
  "platName": "晋江文学城",
  "title": "【mygo!!!!!】【爱素】情愫",
  "author": "錵生",
  "date": "",
  "status": "连载",
  "url": "https://www.jjwxc.net/onebook.php?novelid=9133376",
  "tags": [
   "甜文",
   "日常",
   "救赎",
   "OOC预警"
  ],
  "desc": "在 RING 的 livehouse 门口，千早爱音和长崎素世相遇了。如果素世和爱音真的碰撞出爱情火花会怎样？作者自标 OOC 预警，走甜文、日常与救赎路线。"
 },
 {
  "id": "w2",
  "plat": "nga",
  "platName": "NGA",
  "title": "[爱素]长崎大小姐想让我告白",
  "author": "NGA 玩家社区",
  "date": "2024-03-14",
  "status": "短篇",
  "url": "https://nga.178.com/read.php?tid=39314314",
  "tags": [
   "恋爱喜剧",
   "吃醋",
   "告白"
  ],
  "desc": "素世为了让爱音吃醋，轻描淡写地说自己周末要去相亲，结果玩脱了；迟钝的爱音一路追上去，把藏在心里的话全都喊了出来。"
 },
 {
  "id": "w3",
  "plat": "nga",
  "platName": "NGA",
  "title": "[同人][MyGO][爱素]之后的两人",
  "author": "NGA 玩家社区",
  "date": "2023-10-06",
  "status": "短篇",
  "url": "https://bbs.nga.cn/read.php?tid=37651959",
  "tags": [
   "探病",
   "细腻",
   "温柔"
  ],
  "desc": "素世生病后，爱音带着探病的东西去她家。安静的房间里，两个人把平时说不出口的温柔一点点说开，也终于正面回应了彼此的心意。"
 },
 {
  "id": "w4",
  "plat": "nga",
  "platName": "NGA",
  "title": "[同人][MyGO!!!!!][爱素]银叶与春之歌",
  "author": "NGA 玩家社区",
  "date": "2023-10-16",
  "status": "长文",
  "url": "https://bbs.nga.cn/read.php?tid=38026325",
  "tags": [
   "治愈",
   "陪伴",
   "情感"
  ],
  "desc": "关于“迷失”与陪伴的故事：素世握住爱音的手，说这只手不会松开——我能够一直陪在你的身边，也愿意与你一起承担苦痛与悲伤。"
 },
 {
  "id": "w5",
  "plat": "nga",
  "platName": "NGA",
  "title": "[MyGO][爱素文][完结]爱音只是在帮soyorin忘记一切",
  "author": "NGA 玩家社区",
  "date": "2023-09-11",
  "status": "已完结",
  "url": "https://ngabbs.com/read.php?tid=37675120",
  "tags": [
   "完结",
   "情感",
   "虐甜"
  ],
  "desc": "从素世逃避的那条新闻开始，爱音用自己的方式陪她面对无法忘记的过去。一篇已经完结的爱素情感向作品。"
 },
 {
  "id": "w6",
  "plat": "nga",
  "platName": "NGA",
  "title": "[同人][Mygo][爱素无差]一念之差",
  "author": "NGA 玩家社区",
  "date": "2024-05-15",
  "status": "AU",
  "url": "https://ngabbs.com/read.php?forder_by=postdatedesc&page=e&tid=40175728",
  "tags": [
   "AU",
   "初中同校",
   "爱素无差",
   "理性爱音"
  ],
  "desc": "假如素世和爱音读同一所初中会怎么样？换一个时间相遇：理性到近乎冷酷的爱音，遇上渴望被爱的素世，一切会不会不一样？"
 },
 {
  "id": "w7",
  "plat": "nga",
  "platName": "NGA",
  "title": "[同人][爱素][MyGO x 博德之门3]砂星舟·浮生梦",
  "author": "NGA 玩家社区",
  "date": "2024-09-02",
  "status": "已完结",
  "url": "https://nga.178.com/read.php?page=e&rand=582&tid=40764701",
  "tags": [
   "博德之门3",
   "奇幻",
   "跨世界观",
   "完结"
  ],
  "desc": "MyGO × 博德之门3 的跨世界观长篇：星云之下，素世小心地为爱音戴上戒指，把练习过几十次的誓词一字一句念给她听。"
 },
 {
  "id": "w8",
  "plat": "jjwxc",
  "platName": "晋江文学城",
  "title": "《爱素合集》沿途的风（HP AU）",
  "author": "沿途的风",
  "date": "",
  "status": "连载",
  "url": "https://wap.jjwxc.net/book2/9523387/2",
  "tags": [
   "HP AU",
   "魔法",
   "校园",
   "合集"
  ],
  "desc": "霍格沃茨设定：斯莱特林级长爱音在走廊撞上素世，洒落的纸张像蝴蝶一样飞回手里，魔法与小心思一起飞了起来。"
 },
 {
  "id": "w9",
  "plat": "lofter",
  "platName": "LOFTER",
  "title": "【2026爱素左右固定情人节接力】请为我落泪",
  "author": "寒凌",
  "date": "",
  "status": "1.5万字",
  "url": "https://www.lofter.com/app/hanling0111",
  "tags": [
   "幽灵设",
   "冬日",
   "情人节接力",
   "长文"
  ],
  "desc": "东京的雪夜，素世隔着印着圣诞花纹的玻璃看爱音手舞足蹈，推门时风铃晃荡作响。soyo 幽灵设，全文约 1.5 万字。"
 },
 {
  "id": "w10",
  "plat": "lofter",
  "platName": "LOFTER",
  "title": "【ansy】醉酒化妆挑战？！",
  "author": "寒凌",
  "date": "",
  "status": "已交往",
  "url": "https://www.lofter.com/app/hanling0111",
  "tags": [
   "已交往",
   "日常",
   "小甜饼"
  ],
  "desc": "已交往前提：素世回家，沙发上的粉色后脑勺摇摇晃晃，一场醉酒化妆挑战就此开始。轻松黏糊的日常小甜饼。"
 },
 {
  "id": "w11",
  "plat": "lofter",
  "platName": "LOFTER",
  "title": "【爱吃疯狂星期素】一觉起来变成猫猫了？！",
  "author": "寒凌",
  "date": "",
  "status": "短篇",
  "url": "https://www.lofter.com/app/hanling0111",
  "tags": [
   "猫化",
   "短篇",
   "甜饼"
  ],
  "desc": "女朋友一觉醒来长出猫耳猫尾——爱音的“求摸摸”作战能否大成功？篇幅很短的小甜饼，适合睡前吃糖。"
 },
 {
  "id": "w12",
  "plat": "lofter",
  "platName": "LOFTER",
  "title": "【爱素/ansy】未接来电",
  "author": "Perfect Blue",
  "date": "2025-03-01",
  "status": "现代情感",
  "url": "https://www.lofter.com/app/perfectblue452",
  "tags": [
   "大学",
   "分手",
   "雨夜",
   "破镜重圆向"
  ],
  "desc": "大学时在一起的两个人，纪念日的一通未接来电，一句隔着屏幕发出的“素世，我们分手吧”。雨夜里，谁都没有真正放下。"
 },
 {
  "id": "w13",
  "plat": "fanqie",
  "platName": "番茄小说",
  "title": "AnSy：凋零往事",
  "author": "独一无二的香酥鸭",
  "date": "2025-06-17",
  "status": "连载 · 19.6万字",
  "url": "https://fanqienovel.com/t/6VLPPJ1PG8k/",
  "tags": [
   "科幻",
   "悬疑",
   "救赎",
   "长篇原创设定"
  ],
  "desc": "以第三人称“我”的视角听来的“凋零”故事：梦境、轮回与救赎交织，爱素仍是中心视角；含大量原创设定，适合想啃长篇的读者。"
 },
 {
  "id": "w14",
  "plat": "site",
  "platName": "爱素资料站",
  "title": "素年锦音 · 非官方爱素同人爱好者网站",
  "author": "anon-soyo.love",
  "date": "",
  "status": "考据 / 资料",
  "url": "https://anon-soyo.love/",
  "tags": [
   "CP考据",
   "关系线",
   "糖点"
  ],
  "desc": "专注爱素关系线的民间考据站：从“爱素追逐战”到第十集《诗超绊》的坦诚相见，拆解两个人为什么能看透彼此的脆弱并选择接纳。"
 },
 {
  "id": "w15",
  "plat": "site",
  "platName": "AO3",
  "title": "AO3 · Chihaya Anon/Nagasaki Soyo 作品库",
  "author": "Archive of Our Own",
  "date": "",
  "status": "作品库",
  "url": "https://archiveofourown.org/tags/Chihaya%20Anon%2FNagasaki%20Soyo/works",
  "tags": [
   "英文/中文",
   "作品合集",
   "需代理"
  ],
  "desc": "AO3 上爱素 tag 的作品合集，包含中英文创作；国内网络可能需要代理才能打开，适合想继续淘文的读者。"
 }
];
const ANSY_VIDEOS = [
 {
  "id": "v1",
  "title": "【爱素/ansy】长崎素世数不过来了 #1",
  "date": "2025-08-14",
  "url": "https://www.bilibili.com/video/BV19DbrzhEJH/",
  "tags": [
   "原作改编",
   "系列视频"
  ],
  "desc": "改编自 LOFTER 颂歌原作《长崎素世数不过来了》：六个超喜欢 Soyorin 的千早爱音，会发生什么新故事？"
 },
 {
  "id": "v2",
  "title": "【mygo/爱素/小甜饼】恋爱加急",
  "date": "2025-06-26",
  "url": "https://www.bilibili.com/video/BV1oKKdz7EGu/",
  "tags": [
   "小甜饼",
   "原作改编"
  ],
  "desc": "原作：屋脊大师《恋爱加急》。小两口互相试探、拉拉扯扯的恋爱加急小甜饼。"
 },
 {
  "id": "v3",
  "title": "【mygo/爱素】只是前任",
  "date": "2025-03-09",
  "url": "https://www.bilibili.com/video/BV1ZCR8Y4ELw/",
  "tags": [
   "WebGAL",
   "轻剧情"
  ],
  "desc": "“她们，注定是做不了前任的哦。”使用 WebGAL 制作的 MyGO 爱素剧情二创。"
 },
 {
  "id": "v4",
  "title": "『爱素』愚人节小故事一篇",
  "date": "2025-04-02",
  "url": "https://www.bilibili.com/video/BV124fFYhE3u/",
  "tags": [
   "愚人节",
   "短篇"
  ],
  "desc": "改编自 LOFTER E·M·T 老师的愚人节情侣小故事，新人 UP 的二创视频化。"
 },
 {
  "id": "v5",
  "title": "【爱素】在soyo家中长期素食的anon酱【AI 配音】",
  "date": "2024-09-14",
  "url": "https://www.bilibili.com/video/BV1oCtPeTEC9/",
  "tags": [
   "AI配音",
   "玩梗"
  ],
  "desc": "AI 配音二创，标题玩“长期素食 / soyo”的谐音梗，适合下饭。"
 },
 {
  "id": "v6",
  "title": "【爱素TV】soyo爱堕了",
  "date": "2024-11-24",
  "url": "https://www.bilibili.com/video/BV1AMB2YBEzY/",
  "tags": [
   "MMD",
   "二创"
  ],
  "desc": "B站爱素标签下的 MMD 向二创，配曲《What Makes You Beautiful》，甜度超标。"
 }
];
const ANSY_LINES = [
 "Soyorin～今天也一起回家吧。",
 "“顺路”的话，其实可以每天都顺路。",
 "红茶要加糖，吉他断了要换弦，素世不开心的时候，要有人留下。",
 "我们都在迷路，但至少可以并排走。",
 "爱音是嘴上说“交给我”其实比谁都紧张的人；素世是唯一会替她收好拨片的人。",
 "你负责把心事藏好，我负责找到它。",
 "不是每一场雨都要一起淋，但一把透明伞里可以挤下两个人。",
 "“我不是什么都知道，但我知道，素世笑起来的时候，眼睛会稍微弯一点。”"
];

/* ===== 爱素 CP 文区（千早爱音 × 长崎素世） ===== */
let ansySub = "orig", ansyReadId = null, ansyFavOnly = false, ansySearch = "", ansyPlat = "all", ansyReadSize = 1;
try{ const _asf = localStorage.getItem("xzAnsyFont"); if (_asf !== null){ const _n = +_asf; if (_n === 0 || _n === 1 || _n === 2) ansyReadSize = _n; } }catch(e){}
let ANSY_FAV = new Set();
try{ const _af = JSON.parse(localStorage.getItem("xzAnsyFav") || "[]"); if (Array.isArray(_af)) ANSY_FAV = new Set(_af.filter(x => typeof x === "string")); }catch(e){}
let ANSY_READ = new Set();
try{ const _ar = JSON.parse(localStorage.getItem("xzAnsyRead") || "[]"); if (Array.isArray(_ar)) ANSY_READ = new Set(_ar.filter(x => typeof x === "string")); }catch(e){}
function ansySaveSet(key, set){ try{ localStorage.setItem(key, JSON.stringify([...set])); }catch(e){} }
/* ===== 爱素漫画 · 数据（外部同人漫画仅作公开来源索引） ===== */
const ANSY_COMICS = [
 {
  "id": "c1",
  "plat": "nga",
  "platName": "NGA",
  "kind": "8页短漫 · 个人汉化",
  "title": "[个人汉化] ちょくじょう老师小漫画：队内负责方向",
  "author": "作者 ちょくじょう / NGA 个人汉化",
  "date": "2025-07-05",
  "url": "https://nga.178.com/read.php?page=e&tid=44532331",
  "cover": "https://aka.doubaocdn.com/l/HaYchTBbP1",
  "tags": [
   "爱素",
   "日常",
   "搞笑",
   "汉化"
  ],
  "desc": "「队内负责方向」小故事：爱音追问素世在队里到底负责什么，被素世一句话噎了回去；爱希也在旁边凑热闹。共 8 页个人汉化，原作者赞在文末。"
 },
 {
  "id": "c2",
  "plat": "nga",
  "platName": "NGA",
  "kind": "10页短漫 · 个人汉化",
  "title": "[个人汉化] ちょくじょう老师：今日爱素大学习！",
  "author": "作者 ちょくじょう / NGA 个人汉化",
  "date": "2025-04-29",
  "url": "https://nga.178.com/read.php?tid=43956278",
  "cover": "https://aka.doubaocdn.com/l/sXYMRWZDKN",
  "tags": [
   "日常",
   "雨天",
   "汉化"
  ],
  "desc": "雨天打乱了原本的约定，素世与爱音临时改成室内‘大学习’？ちょくじょう老师的爱素短漫个人汉化，看素世如何用她的方式接住爱音的小情绪。"
 },
 {
  "id": "c3",
  "plat": "nga",
  "platName": "NGA",
  "kind": "8页短篇 · 汉化",
  "title": "[mygo同人漫画][爱素糖] 最好的礼物",
  "author": "NGA 搬运 · 汉化同人",
  "date": "2023-11-02",
  "url": "https://nga.178.com/read.php?tid=38237578",
  "cover": "https://aka.doubaocdn.com/l/P1q4vV6Frj",
  "tags": [
   "交往",
   "礼物",
   "糖分超标",
   "汉化"
  ],
  "desc": "爱音纠结‘交往第一步该送什么礼物’，素世嘴上嫌弃，转头却把一个包装好的盒子塞到她手里——‘只是顺便，不喜欢就还我。’阅读顺序：从右到左、从上到下。"
 },
 {
  "id": "c4",
  "plat": "bili",
  "platName": "B站",
  "kind": "短漫 · 个人翻译",
  "title": "【MyGO!!!!!】[爱素] 学习会（ちょくじょう）",
  "author": "作者 ちょくじょう / 翻译嵌字 Sinogi",
  "date": "2023-10",
  "url": "https://www.bilibili.com/opus/854612927570771976",
  "cover": "https://aka.doubaocdn.com/l/dwksG1VhVg",
  "tags": [
   "学习会",
   "甜向",
   "汉化"
  ],
  "desc": "爱音和素世凑在一起开学习会，结果某人根本静不下心来……ちょくじょう老师的短漫个人翻译嵌字版，可在 B 站专栏直接翻图阅读。"
 },
 {
  "id": "c5",
  "plat": "nga",
  "platName": "NGA",
  "kind": "全彩短漫",
  "title": "[MyGO][lyy] anon大抵也得了看见soyo的脸就想笑的病吧？",
  "author": "作者 Lyy / NGA 搬运",
  "date": "2024",
  "url": "https://bbs.nga.cn/read.php?tid=40329360",
  "cover": "https://aka.doubaocdn.com/l/6EzSgT5xjU",
  "tags": [
   "Lyy",
   "全彩",
   "Q版",
   "喜剧"
  ],
  "desc": "Lyy 老师的全彩 Q 版短漫：爱音一看到素世的脸就忍不住笑出声，素世一脸无语——甜度和笑点都很密，还有 Lyy 标志性的软萌画风。"
 },
 {
  "id": "c6",
  "plat": "nga",
  "platName": "NGA",
  "kind": "图楼 · 多作者合集",
  "title": "[mygo氵] 屯了好久的爱素",
  "author": "NGA 玩家社区图楼",
  "date": "2023-12-24",
  "url": "https://bbs.nga.cn/read.php?tid=38786266",
  "cover": "https://aka.doubaocdn.com/l/rTO9NcVD86",
  "tags": [
   "图楼",
   "插画",
   "短漫",
   "合集"
  ],
  "desc": "楼主把攒了很久的爱素插画与短漫一次性放出来，一张接一张的双人糖图，适合存下来当壁纸；图楼形式，持续翻页慢慢磕。"
 },
 {
  "id": "c7",
  "plat": "weibo",
  "platName": "微博",
  "kind": "全彩短漫 · WEB再录",
  "title": "【WEB再录/ansy】记仇狐狸心机狗",
  "author": "周大帕里",
  "date": "2026-08-19",
  "url": "https://www.sina.cn/news/detail/5333739360227106.html",
  "cover": "https://aka.doubaocdn.com/l/YGtVO0vnpv",
  "tags": [
   "全彩",
   "狐狸与狗",
   "七夕再录",
   "喜剧"
  ],
  "desc": "周大帕里老师七夕解禁的 WEB 再录：记仇的狐狸素世与心机的小狗爱音，一场关于‘MyGO!!!!! 203X’的可爱拉扯。"
 },
 {
  "id": "c8",
  "plat": "weibo",
  "platName": "微博",
  "kind": "授权汉化 · 短篇",
  "title": "（授权汉化）爱素小短篇",
  "author": "原作者 YUU（X@YRK_ev）",
  "date": "2025-06-15",
  "url": "https://sina.cn/news/detail/5177856679478540.html",
  "cover": "https://aka.doubaocdn.com/l/rUEtRSqGxt",
  "tags": [
   "授权汉化",
   "直球",
   "小甜饼"
  ],
  "desc": "原作者 YUU 的授权汉化短篇：素世不小心看到爱音手机里的秘密，被一句直球‘最喜欢你’击中，整篇甜度超标。"
 },
 {
  "id": "c9",
  "plat": "bili",
  "platName": "B站",
  "kind": "原创小漫画 · 47秒",
  "title": "[Mygo／爱素同人小漫画] 愚人节的告白也算数？",
  "author": "UP主 半杯水158",
  "date": "2025-04-01",
  "url": "https://www.bilibili.com/video/BV16qZxYdEaz/",
  "cover": "https://aka.doubaocdn.com/s/GCMlJiMECf",
  "tags": [
   "愚人节",
   "告白",
   "自制手绘"
  ],
  "desc": "4 月 1 日的告白到底算不算数？UP 主从晚上 7 点画到凌晨 4 点的自制爱素同人小漫画，幼幼画风但意外很甜。"
 },
 {
  "id": "c10",
  "plat": "bili",
  "platName": "B站",
  "kind": "全彩小甜漫 · 26秒",
  "title": "画了爱素的小甜漫…——是你擅自变成太阳照亮我的全世界",
  "author": "UP主 预兆zzz",
  "date": "2026-01-14",
  "url": "https://www.bilibili.com/video/BV1K8rWBLEHF/",
  "cover": "https://aka.doubaocdn.com/s/S370K3esgW",
  "tags": [
   "全彩",
   "小甜漫",
   "治愈"
  ],
  "desc": "「是你擅自变成太阳，照亮我的全世界。」UP 预兆zzz 画的全彩爱素小甜漫，画风温柔，半分钟就能被暖到。"
 },
 {
  "id": "c11",
  "plat": "bili",
  "platName": "B站",
  "kind": "短漫汉化 · ちょくじょう",
  "title": "[mygo短漫汉化] 空闲时间",
  "author": "作者 ちょくじょう / UP主 猫猫糕汉化",
  "date": "2026-02-07",
  "url": "https://www.bilibili.com/video/BV1rbFWzDEoa/",
  "cover": "https://aka.doubaocdn.com/s/tpB4YSFLQ2",
  "tags": [
   "汉化",
   "日常",
   "短漫"
  ],
  "desc": "ちょくじょう老师短漫汉化：练习室里难得的空闲时间，爱音和素世凑在一起消磨时光的小日常。"
 },
 {
  "id": "c12",
  "plat": "bili",
  "platName": "B站",
  "kind": "短漫汉化 · ちょくじょう",
  "title": "[mygo短漫汉化] 看流星",
  "author": "作者 ちょくじょう / UP主 猫猫糕汉化",
  "date": "2026-02-07",
  "url": "https://www.bilibili.com/video/BV18GFWzaEnw/",
  "cover": "https://aka.doubaocdn.com/s/b1LrIDBisg",
  "tags": [
   "汉化",
   "星夜",
   "短漫"
  ],
  "desc": "ちょくじょう老师短漫汉化：一起看流星的夜晚，爱音和素世之间安安静静的小片段，许下的愿望里一定有对方。"
 },
 {
  "id": "c13",
  "plat": "bili",
  "platName": "B站",
  "kind": "短漫汉化 · ちょくじょう",
  "title": "[mygo短漫汉化] 早饭",
  "author": "作者 ちょくじょう / UP主 猫猫糕汉化",
  "date": "2026-02-07",
  "url": "https://www.bilibili.com/video/BV1h3FWzAE31/",
  "cover": "https://aka.doubaocdn.com/s/TnHif8uqVM",
  "tags": [
   "汉化",
   "早饭",
   "日常"
  ],
  "desc": "ちょくじょう老师短漫汉化：从一顿早饭开始的爱素日常，平平淡淡的小甜饼，适合早上配早餐看。"
 },
 {
  "id": "c14",
  "plat": "bili",
  "platName": "B站",
  "kind": "改编短漫 · 25秒",
  "title": "【爱素/短漫】小拖油瓶（依据倒带老师的文改编）",
  "author": "UP主 一颗西蓝花dish",
  "date": "2025-09-24",
  "url": "https://www.bilibili.com/video/BV1zZnpzeEpd/",
  "cover": "https://aka.doubaocdn.com/s/uUqJmxbNS9",
  "tags": [
   "改编",
   "催泪",
   "短漫"
  ],
  "desc": "改编自倒带老师《去世三年的妻子给我留下了小拖油瓶！？》的爱素短漫：带一点催泪的‘假如’故事，眼泪警告。"
 },
 {
  "id": "c15",
  "plat": "bili",
  "platName": "B站",
  "kind": "个人汉化 · 交谊舞",
  "title": "【yuri/短篇】敬，爱素",
  "author": "作者 tyokujou / UP主 鹫见若叶",
  "date": "2026-10-19",
  "url": "https://www.bilibili.com/video/BV17Hnn63Eur/",
  "cover": "https://aka.doubaocdn.com/s/G7b4vFG0Gi",
  "tags": [
   "交谊舞",
   "个人汉化",
   "短篇"
  ],
  "desc": "ちょくじょう老师《MyGO 漫画 交谊舞》个人汉化：一支交谊舞，让两个人的距离近得能听见彼此的心跳。"
 },
 {
  "id": "c16",
  "plat": "bili",
  "platName": "B站",
  "kind": "汉化 · 电影梗",
  "title": "漫画分享：shika_CkA（Cヵ）爱素漫画汉化版",
  "author": "作者 shika_CkA / UP主 三角初华爱玩嘎拉game",
  "date": "2026-11-05",
  "url": "https://www.bilibili.com/video/BV1Dn4h6VEdx/",
  "cover": "https://aka.doubaocdn.com/s/vvU2IHvRRc",
  "tags": [
   "汉化",
   "电影梗",
   "情感"
  ],
  "desc": "shika_CkA（Cヵ）老师的爱素漫画汉化：用电影台词串联起素世与爱音的故事——‘珍惜现在的 soyo 和爱着她的 anon’。"
 },
 {
  "id": "c17",
  "plat": "dynasty",
  "platName": "Dynasty",
  "kind": "作品索引 · 英文站",
  "title": "Anon x Soyo 标签页 · Anon Soyo 同人作品库",
  "author": "Dynasty Scans",
  "date": "持续更新",
  "url": "https://dynasty-scans.com/pairings/anon_x_soyo",
  "cover": "",
  "tags": [
   "英文站",
   "持续更新",
   "需代理"
  ],
  "desc": "Dynasty Scans 的 Anon x Soyo 标签页，持续收录英文同人漫画与全彩短漫；部分作品带 NSFW 标记，请自行留意标签。国内访问可能需要代理。"
 },
 {
  "id": "c18",
  "plat": "dynasty",
  "platName": "Dynasty",
  "kind": "全彩无字 · 合集",
  "title": "AveMYGO Comics Compilation（by Lyy）",
  "author": "Lyy",
  "date": "持续更新",
  "url": "https://dynasty-scans.com/series/avemygo_comics_compilation",
  "cover": "https://aka.doubaocdn.com/l/IGMJTFaMUJ",
  "tags": [
   "全彩",
   "无字",
   "Lyy",
   "需代理"
  ],
  "desc": "Lyy 老师的爱素全彩无字短漫合集：Dreaming、Date、Phone Wallpaper、Rabbit Costume、Anon Birthday 2025 等篇，不靠文字也能看懂糖点。国内可能需要代理。"
 },
 {
  "id": "c19",
  "plat": "dynasty",
  "platName": "Dynasty",
  "kind": "系列喜剧 · 多章",
  "title": "Maigo Days（by Drasdr7513）",
  "author": "Drasdr7513",
  "date": "连载中",
  "url": "https://dynasty-scans.com/series/maigo_days",
  "cover": "",
  "tags": [
   "喜剧",
   "假戏真做",
   "英文站",
   "需代理"
  ],
  "desc": "Drasdr7513 的迷子日常喜剧：从‘Couple?’开始，爱音与素世在一连串误会里假戏真做；系列含其他 CP 章节，部分章节带 NSFW 标签，请按标签挑选。"
 },
 {
  "id": "c20",
  "plat": "dynasty",
  "platName": "Dynasty",
  "kind": "全彩无字 · 生日篇",
  "title": "Anon Birthday 2025（by Lyy）",
  "author": "Lyy",
  "date": "2026-09-08",
  "url": "https://dynasty-scans.com/chapters/anon_birthday_2025",
  "cover": "https://aka.doubaocdn.com/l/WQqr3JfFVh",
  "tags": [
   "全彩",
   "无字",
   "生日",
   "需代理"
  ],
  "desc": "Lyy 老师的全彩无字生日短漫：爱音生日这天，素世准备了蛋糕，结果出了点小意外……全篇没有台词，甜度却快溢出屏幕。"
 }
];
/* ===== 爱素漫画 · v19 画风精选追加（龙龙 / 伯爵茶与方糖 / 喜雨） ===== */
ANSY_COMICS.push(
 {id:"c21", plat:"bili", platName:"B站", kind:"1日女友 · 解说版", title:"《1日女友》第 1 话 · 素世软糯、爱音硬来？！", author:"原作 Drasdr龍龍 · 解说 某二两", date:"2025-07-24", url:"https://www.bilibili.com/video/BV1iX8KzKEPD/", cover:"https://aka.doubaocdn.com/s/MIyNeN8C4G", tags:["Drasdr龍龍","1日女友","解说版"], desc:"龙龙老师（Drasdr龍龍）的《1日女友》第 1 话：长崎素世软糯、千早爱音硬来？！二两逐格解说，约 16 分钟，黑白漫画画工极细，神态和分镜都很有电影感。", art:true},
 {id:"c22", plat:"bili", platName:"B站", kind:"短篇神作 · 解说版", title:"《MyGO短篇神作！爱音帅到飞起！素世后悔傲娇！》", author:"原作 Drasdr龍龍 · 解说 某二两", date:"2026-11-18", url:"https://www.bilibili.com/video/BV18vs16VERB/", cover:"https://aka.doubaocdn.com/s/2UC3x6Fyab", tags:["Drasdr龍龍","短篇","解说版"], desc:"眼镜与侧马尾的细致黑白线稿、强烈的眼神特写、带点占有欲的素世内心独白——龙龙老师神画风的代表作，正片为二两解说版，短小但后劲十足。", art:true},
 {id:"c23", plat:"bili", platName:"B站", kind:"爱素同居 · 解说版", title:"《MyGO短篇神作！爱素开启同居？！》", author:"原作 Drasdr龍龍 · 解说 某二两", date:"2026-12-09", url:"https://www.bilibili.com/video/BV1phCazWEXB/", cover:"https://aka.doubaocdn.com/s/mxxMeuVSgm", tags:["Drasdr龍龍","同居","解说版"], desc:"龙龙老师的爱素短篇：如果爱音和素世开启同居生活……依然是精致黑白漫，糖里带点日常烟火气，二两解说版约 4 分半。", art:true},
 {id:"c24", plat:"nga", platName:"NGA", kind:"93页长篇 · 二创", title:"《龙龙老师的 93 页 MyGO 二创》讨论帖", author:"Drasdr龍龍 · NGA 粉丝整理", date:"2024-12-19", url:"https://bbs.nga.cn/read.php?tid=42786725", cover:"https://aka.doubaocdn.com/l/sknT5Sg92I", tags:["Drasdr龍龍","长篇","剧情"], desc:"被 NGA 坛友称作「顶级」的龙龙老师 93 页 MyGO 二创，讨论帖里有开篇预览与读者长评：人物不 OOC，结尾祥子破防更是神来之笔。想追完整篇可去龙龙老师 B 站主页。", art:true},
 {id:"c25", plat:"nga", platName:"NGA", kind:"情侣问答 · 短漫", title:"《爱素情侣问答也太香了》短漫", author:"Drasdr龍龍 · NGA 转载", date:"2025-03-24", url:"https://bbs.nga.cn/read.php?tid=43623242&to=1", cover:"", tags:["Drasdr龍龍","情侣问答","搞笑"], desc:"龙龙老师的爱素情侣问答：立希被迫吃狗粮、全程嘴角压不住；原帖是多页短漫，含成人向玩笑，请按自己接受度点开。", art:true},
 {id:"c26", plat:"nga", platName:"NGA", kind:"25话系列 · 第1话", title:"《伯爵茶与方糖》1/25 · 第一话「桂花」", author:"wtnk（伯爵茶与方糖）· NGA 搬运", date:"2025-03-23", url:"https://bbs.nga.cn/read.php?tid=43613566", cover:"https://aka.doubaocdn.com/l/oftgeU14xw", tags:["wtnk","伯爵茶与方糖","系列","全年龄"], desc:"wtnk 老师 25 话爱素长系列的第一话：从高中暧昧期一路画到成年同居，第 1 话《桂花》里爱音循着桂花香凑近素世，画风干净、对白灵动，被 NGA 坛友称为爱素同人本小漫画的代表。", art:true},
 {id:"c27", plat:"bili", platName:"B站", kind:"夏日祭典 · 全彩", title:"《爱素夏日祭典漫画》", author:"原作 wtnk（伯爵茶与方糖）· 转载 战天暴龙酱", date:"2025-04-05", url:"https://www.bilibili.com/video/BV1YpRoYdE5Z/", cover:"https://aka.doubaocdn.com/s/qdXFUOlaKO", tags:["wtnk","伯爵茶与方糖","夏日祭","全彩"], desc:"wtnk 老师（伯爵茶与方糖）的爱素夏日祭典：浴衣、烟花与并肩的背影，76 秒翻阅整篇，夏祭氛围拉满。", art:true},
 {id:"c28", plat:"weibo", platName:"微博", kind:"同人志公开 · 全彩", title:"《喜雨》", author:"雨点王中王", date:"2025-12-21", url:"https://www.sina.cn/news/detail/5246317861277540.html", cover:"https://aka.doubaocdn.com/l/FpIaKR0Jwp", tags:["雨点王中王","全彩","同人志","水彩"], desc:"雨点王中王老师公开的同人志《喜雨》：用细腻温柔的水彩笔触揣摩素世的内心，以及爱素与 MyGO 更进一步的关系；封面是花束与透明伞下的两人，非常治愈。", art:true},
 {id:"c29", plat:"bili", platName:"B站", kind:"原创手绘 · 30秒", title:"《爱素小漫画》", author:"熬夜画画的夜猫子", date:"2025-09-07", url:"https://www.bilibili.com/video/BV1jNYVzAEZN/", cover:"https://aka.doubaocdn.com/s/ngXQBU461s", tags:["原创手绘","小甜饼"], desc:"UP 熬夜画画的夜猫子自绘的爱素小漫画，30 秒的短小甜饼，手绘线条干净可爱，适合随手刷一部回血。", art:false},
 {id:"c30", plat:"bili", platName:"B站", kind:"画师主页", title:"Drasdr龍龍 老师的 B 站主页", author:"Drasdr龍龍（X @Drasdr7513）", date:"持续更新", url:"https://space.bilibili.com/382699791", cover:"", tags:["画师","持续更新","Drasdr龍龍"], desc:"龙龙老师（X @Drasdr7513）的 B 站主页：爱素同人漫画、女仆祥子系列与绘画过程都在这里；喜欢他的画风可以点进去关注蹲新作。", art:false}
);
["c3","c5","c7","c8","c10","c19","c20"].forEach(id => { const c = ANSY_COMICS.filter(x => x.id === id)[0]; if (c) c.art = true; });
const ANSY_ART_PICKS = ["c22","c28","c21","c26","c3","c27","c23","c7"];

function ansyFavLabel(k){
  if (k.indexOf("orig:") === 0){ const o = ANSY_ORIGINALS.filter(x => "orig:" + x.id === k)[0]; return o ? o.title : k; }
  if (k.indexOf("work:") === 0){ const w = ANSY_WORKS.filter(x => "work:" + x.id === k)[0]; return w ? w.title : k; }
  if (k.indexOf("video:") === 0){ const v = ANSY_VIDEOS.filter(x => "video:" + x.id === k)[0]; return v ? v.title : k; }
  if (k.indexOf("comic:") === 0){ const c = ANSY_COMICS.filter(x => "comic:" + x.id === k)[0]; return c ? c.title : k; }
  return k;
}
function ansyFavToggle(k, ev){
  if (ev) ev.stopPropagation();
  const on = !ANSY_FAV.has(k);
  if (on) ANSY_FAV.add(k); else ANSY_FAV.delete(k);
  ansySaveSet("xzAnsyFav", ANSY_FAV);
  toast(on ? "已收藏「" + ansyFavLabel(k) + "」♡" : "已取消收藏");
  document.querySelectorAll("[data-ansyfav]").forEach(b => {
    if (b.dataset.ansyfav === k){ b.classList.toggle("on", on); b.textContent = on ? "♥ 已收藏" : "♡ 收藏"; }
  });
  const n = document.getElementById("ansyFavN"); if (n) n.textContent = ANSY_FAV.size;
  const n2 = document.getElementById("ansyWorkFavChip"); if (n2) n2.textContent = "♥ 收藏 " + ANSY_FAV.size;
  const n3 = document.getElementById("ansyComicFavChip"); if (n3) n3.textContent = "♥ 收藏 " + ANSY_FAV.size;
  if (ansyFavOnly && !on && !(ansySub === "orig" && ansyReadId)) drawAnsyBody();
}
function ansyBindFavs(root){
  if (!root) return;
  root.querySelectorAll("[data-ansyfav]").forEach(b => { b.onclick = ev => ansyFavToggle(b.dataset.ansyfav, ev); });
}
function ansyUpdateProg(){
  const bar = document.getElementById("ansyProg");
  if (!bar) return;
  const art = document.querySelector(".ansy-article");
  if (!art) return;
  const r = art.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const total = Math.max(1, r.height - vh * 0.45);
  let p = (vh * 0.62 - r.top) / total;
  p = Math.max(0, Math.min(1, p));
  bar.style.width = Math.round(p * 100) + "%";
}
if (typeof window !== "undefined" && !window.__ansyProgBound){
  window.__ansyProgBound = true;
  window.addEventListener("scroll", ansyUpdateProg, { passive: true, capture: true });
  window.addEventListener("resize", ansyUpdateProg);
}

let ansyComicPlat = "all", ansyComicQ = "";
function ansyComicCard(c){
  const k = "comic:" + c.id, on = ANSY_FAV.has(k);
  const ph = `<div class="ansy-comic-ph"><b>♡</b><span>${esc(c.title)}</span></div>`;
  return `<div class="ansy-comic">
    <a class="ansy-comic-cover" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(c.title)}">${ph}${c.cover ? `<img src="${esc(c.cover)}" alt="${esc(c.title)}" loading="lazy" onerror="this.style.display='none'">` : ""}</a>
    <div class="ansy-comic-main">
      <div class="ansy-badges"><span class="ansy-plat p-${esc(c.plat)}">${esc(c.platName)}</span>${c.art ? `<span class="ansy-tag art">🎨 画风精选</span>` : ""}${c.kind ? `<span class="ansy-tag gold">${esc(c.kind)}</span>` : ""}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
      <h3><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.title)}</a></h3>
      <div class="ansy-author">${esc(c.author)}${c.date ? " · " + esc(c.date) : ""}</div>
      <p class="ansy-sum">${esc(c.desc)}</p>
      <div class="ansy-comic-bot">${c.tags.slice(0, 4).map(t => `<span class="ansy-tag${/[A-Za-z]/.test(t) ? " blue" : ""}">${esc(t)}</span>`).join("")}<a class="ansy-go" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">去漫画页 →</a></div>
    </div>
  </div>`;
}
function ansyComicFiltered(){
  const q = ansyComicQ.trim().toLowerCase();
  return ANSY_COMICS.filter(c => (ansyComicPlat === "all" || (ansyComicPlat === "art" ? !!c.art : c.plat === ansyComicPlat)) && (!ansyFavOnly || ANSY_FAV.has("comic:" + c.id)) && (!q || [c.title, c.author, c.desc, c.kind || "", c.tags.join(" "), c.platName].join(" ").toLowerCase().indexOf(q) >= 0));
}
function drawAnsyComics(host){
  const plats = [["all", "全部平台"], ["art", "🎨 画风精选"]];
  ANSY_COMICS.forEach(c => { if (!plats.some(p => p[0] === c.plat)) plats.push([c.plat, c.platName]); });
  const picks = ANSY_ART_PICKS.map(id => ANSY_COMICS.filter(c => c.id === id)[0]).filter(Boolean);
  const artStrip = picks.length ? `<div class="ansy-art-sec"><div class="ansy-art-strip-hd"><b>🎨 画风精选</b><span>龙龙老师同款 · 精致黑白漫 / 全彩 · 左右滑动 →</span></div><div class="ansy-art-strip">${picks.map(c => `<a class="ansy-art-card" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${c.cover ? `<img src="${esc(c.cover)}" alt="${esc(c.title)}" loading="lazy" onerror="this.style.display='none'">` : `<span class="ansy-art-blank">♡</span>`}<div class="ansy-art-info"><span class="ansy-art-badge">${esc(c.kind || "画风精选")}</span><b>${esc(c.title)}</b><span class="ansy-art-author">${esc(c.author)}</span></div></a>`).join("")}</div></div>` : "";
  host.innerHTML = `
    ${artStrip}
    <div class="ansy-note">📖 爱素漫画 · 从 NGA、B站、微博和 Dynasty Scans 搜罗来的 ${ANSY_COMICS.length} 部公开同人漫画与短漫，点『去漫画页』直接跳原帖阅读。画风精选优先挑出龙龙（Drasdr龍龍）等精致黑白漫与全彩作品；版权归原作者与汉化者所有，soyorin只做导航索引，喜欢请去原帖点赞支持～</div>
    <div class="ansy-comic-tip"><b>💡 读漫提示</b><span>NGA 原帖若提示风控/验证，用浏览器打开或换网络即可；Dynasty / Pixiv 为海外站点，国内可能需要代理；标注「需代理」或「NSFW」的条目请按自己情况选择。</span></div>
    <div class="ansy-tools"><input class="ansy-search" id="ansyCQ" placeholder="搜标题 / 作者 / 标签，如：Lyy、汉化、全彩…" value="${esc(ansyComicQ)}"><button class="ansy-chip ${ansyFavOnly ? "on" : ""}" id="ansyComicFavChip">♥ 收藏 ${ANSY_FAV.size}</button></div>
    <div class="ansy-chips" id="ansyCPlats">${plats.map(([k, t]) => { const n = k === "all" ? ANSY_COMICS.length : k === "art" ? ANSY_COMICS.filter(c => c.art).length : ANSY_COMICS.filter(c => c.plat === k).length; return `<button class="ansy-chip ${ansyComicPlat === k ? "on" : ""}" data-ansycplat="${k}">${esc(t)} ${n}</button>`; }).join("")}</div>
    <div class="ansy-subhd"><b>📖 爱素漫画图鉴</b><span id="ansyComicCount"></span><button class="ansy-random" id="ansyRandomComic">🎲 随机翻一部</button></div>
    <div id="ansyComicsList"></div>`;
  const inp = host.querySelector("#ansyCQ");
  inp.oninput = () => { ansyComicQ = inp.value; drawAnsyComicsList(); };
  host.querySelectorAll("[data-ansycplat]").forEach(b => b.onclick = () => { ansyComicPlat = b.dataset.ansycplat; drawAnsyComics(host); });
  const fc = host.querySelector("#ansyComicFavChip");
  if (fc) fc.onclick = () => { ansyFavOnly = !ansyFavOnly; drawAnsyComics(host); };
  const rb = host.querySelector("#ansyRandomComic");
  if (rb) rb.onclick = () => {
    const list = ansyComicFiltered();
    if (!list.length){ toast("当前筛选下没有漫画可翻～"); return; }
    const pick = list[Math.floor(Math.random() * list.length)];
    toast("🎲 随机翻开：「" + pick.title + "」");
    const a = document.createElement("a");
    a.href = pick.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    document.body.appendChild(a); a.click(); a.remove();
  };
  drawAnsyComicsList();
}
function drawAnsyComicsList(){
  const box = document.getElementById("ansyComicsList");
  if (!box) return;
  const list = ansyComicFiltered();
  const cnt = document.getElementById("ansyComicCount");
  if (cnt) cnt.textContent = `共 ${list.length} 部 · 已收藏 ${ANSY_FAV.size}`;
  box.innerHTML = list.length ? list.map(ansyComicCard).join("") : `<div class="ansy-empty">没有找到匹配的漫画～<br>换个关键词，或点「全部平台」看看。</div>`;
  ansyBindFavs(box);
}

function renderAnsy(){
  const host = document.getElementById("main");
  if (!host) return;
  host.innerHTML = `<div class="ansy-wrap">
    <div class="ansy-hero">
      <div class="ansy-hero-top"><span>ANON ♡ SOYO</span><span>FANFIC &amp; COMICS</span></div>
      <h2>爱音 <em>×</em> 素世 · CP 文区</h2>
      <p class="ansy-sub">千早爱音 × 长崎素世 · 粉毛小狗与温柔大小姐的同人自留地：站内原创短篇、全网精选漫画与文单、CP 档案与二创视频，都在这里。</p>
      <div class="ansy-hero-tags"><span>♡ Soyorin～</span><span>♡ 爱素 / AnSy</span><span>♡ 假笑与假面</span><span>♡ 迷路也要并排走</span></div>
      <div class="ansy-stats five">
        <div><b>${ANSY_ORIGINALS.length}</b><span>原创短篇</span></div>
        <div><b>${ANSY_COMICS.length}</b><span>爱素漫画</span></div>
        <div><b>${ANSY_WORKS.length}</b><span>精选文单</span></div>
        <div><b>${ANSY_VIDEOS.length}</b><span>二创视频</span></div>
        <div><b id="ansyFavN">${ANSY_FAV.size}</b><span>我的收藏</span></div>
      </div>
    </div>
    <div class="ansy-tabs">
      ${[["orig","📚 原创短篇"],["comics","📖 爱素漫画"],["works","✨ 精选文单"],["profile","♡ CP 档案"],["videos","🎬 二创视频"]].map(([k,t]) => `<button class="ansy-tab ${ansySub === k ? "on" : ""}" data-ansy-sub="${k}">${t}</button>`).join("")}
    </div>
    <div id="ansyBody"></div>
  </div>`;
  host.querySelectorAll("[data-ansy-sub]").forEach(b => b.onclick = () => {
    ansySub = b.dataset.ansySub; ansyReadId = null; ansyFavOnly = false;
    host.querySelectorAll("[data-ansy-sub]").forEach(x => x.classList.toggle("on", x.dataset.ansySub === ansySub));
    drawAnsyBody();
    try{ window.scrollTo({ top: 0, behavior: "smooth" }); }catch(e){}
  });
  drawAnsyBody();
}
function drawAnsyBody(){
  const host = document.getElementById("ansyBody");
  if (!host) return;
  if (ansySub === "orig"){ if (ansyReadId) drawAnsyReader(host); else drawAnsyOrig(host); }
  else if (ansySub === "comics") drawAnsyComics(host);
  else if (ansySub === "works") drawAnsyWorks(host);
  else if (ansySub === "profile") drawAnsyProfile(host);
  else if (ansySub === "videos") drawAnsyVideos(host);
}
function ansyStoryCard(o){
  const k = "orig:" + o.id, on = ANSY_FAV.has(k), rd = ANSY_READ.has(o.id);
  return `<div class="ansy-story" data-ansy-open="${o.id}">
    <div class="ansy-badges"><span class="ansy-tag">站内原创</span>${o.tags.map(t => `<span class="ansy-tag blue">${esc(t)}</span>`).join("")}${rd ? `<span class="ansy-tag gold">✓ 已读</span>` : ""}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
    <h3>${esc(o.title)}</h3>
    <p class="ansy-sum">${esc(o.summary)}</p>
    <div class="ansy-meta"><span>${o.chars} 字 · 约 ${o.mins} 分钟</span><span class="go">开始阅读 →</span></div>
  </div>`;
}
function drawAnsyOrig(host){
  const list = ANSY_ORIGINALS.filter(o => !ansyFavOnly || ANSY_FAV.has("orig:" + o.id));
  const readN = ANSY_ORIGINALS.filter(o => ANSY_READ.has(o.id)).length;
  host.innerHTML = `
    <div class="ansy-note">✍️ 站内原创 · soyorin 编辑部写给你的五篇爱素小短篇，点开就能读；全年龄甜饼，无虐心刀。收藏与已读记录保存在本机。</div>
    <div class="ansy-subhd"><b>📚 站内原创短篇</b><span>${ANSY_ORIGINALS.length} 篇 · 已读 ${readN} 篇</span></div>
    <div class="ansy-chips"><button class="ansy-chip ${!ansyFavOnly ? "on" : ""}" data-origfav="all">全部 ${ANSY_ORIGINALS.length}</button><button class="ansy-chip ${ansyFavOnly ? "on" : ""}" data-origfav="fav">♥ 我的收藏</button></div>
    <div id="ansyOrigList">${list.length ? list.map(ansyStoryCard).join("") : `<div class="ansy-empty">还没有收藏原创短篇～<br>点开任意一篇，点右上角「♡ 收藏」就会出现在这里。</div>`}</div>`;
  host.querySelectorAll("[data-origfav]").forEach(b => b.onclick = () => { ansyFavOnly = b.dataset.origfav === "fav"; drawAnsyOrig(host); });
  ansyBindFavs(host);
  host.querySelectorAll("[data-ansy-open]").forEach(c => c.onclick = () => {
    ansyReadId = c.dataset.ansyOpen;
    drawAnsyReader(host);
    try{ window.scrollTo({ top: 0, behavior: "smooth" }); }catch(e){}
  });
}
function ansyApplySize(host){
  const art = host && host.querySelector(".ansy-article");
  if (!art) return;
  art.classList.remove("sz-0", "sz-1", "sz-2");
  art.classList.add("sz-" + ansyReadSize);
  const d = host.querySelector("#ansyFsD"), u = host.querySelector("#ansyFsU");
  if (d) d.disabled = ansyReadSize <= 0;
  if (u) u.disabled = ansyReadSize >= 2;
}
function drawAnsyReader(host){
  const o = ANSY_ORIGINALS.filter(x => x.id === ansyReadId)[0];
  if (!o){ ansyReadId = null; return drawAnsyOrig(host); }
  const idx = ANSY_ORIGINALS.indexOf(o), prev = ANSY_ORIGINALS[idx - 1], next = ANSY_ORIGINALS[idx + 1];
  const k = "orig:" + o.id, on = ANSY_FAV.has(k), done = ANSY_READ.has(o.id);
  host.innerHTML = `
    <div class="ansy-reader-top"><button class="ansy-btn" id="ansyBack">← 返回文区</button><span style="flex:1"></span><button class="ansy-btn" id="ansyFsD" title="缩小字号">A−</button><button class="ansy-btn" id="ansyFsU" title="放大字号">A＋</button></div>
    <div class="ansy-reader-prog-row"><span>阅读进度</span><span class="ansy-prog"><i id="ansyProg"></i></span></div>
    <article class="ansy-article sz-${ansyReadSize}">
      <div class="ansy-badges"><span class="ansy-tag">站内原创</span>${o.tags.map(t => `<span class="ansy-tag blue">${esc(t)}</span>`).join("")}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
      <h3>${esc(o.title)}</h3>
      <div class="ansy-art-meta">soyorin 编辑部 · ${o.chars} 字 · 约 ${o.mins} 分钟 · ${esc(o.tags.join(" / "))}</div>
      ${o.paras.map(p => `<p>${esc(p)}</p>`).join("")}
      <div class="ansy-quote">“${esc(o.quote)}”</div>
      <div class="ansy-end">— 完 —</div>
      <button class="ansy-done ${done ? "on" : ""}" id="ansyDone">${done ? "✓ 已读完这篇" : "读完了 ✓"}</button>
    </article>
    <div class="ansy-reader-nav">${prev ? `<button class="ansy-btn" data-ansyprev="${prev.id}">← 上一篇：${esc(prev.title)}</button>` : `<button class="ansy-btn" disabled>← 已经是第一篇</button>`}${next ? `<button class="ansy-btn" data-ansynext="${next.id}">下一篇：${esc(next.title)} →</button>` : `<button class="ansy-btn" disabled>已经是最后一篇 →</button>`}</div>`;
  host.querySelector("#ansyBack").onclick = () => { ansyReadId = null; ansyFavOnly = false; drawAnsyOrig(host); };
  const d = host.querySelector("#ansyFsD"), u = host.querySelector("#ansyFsU");
  if (d) d.onclick = () => { if (ansyReadSize > 0){ ansyReadSize--; try{ localStorage.setItem("xzAnsyFont", String(ansyReadSize)); }catch(e){} ansyApplySize(host); } };
  if (u) u.onclick = () => { if (ansyReadSize < 2){ ansyReadSize++; try{ localStorage.setItem("xzAnsyFont", String(ansyReadSize)); }catch(e){} ansyApplySize(host); } };
  host.querySelector("#ansyDone").onclick = () => {
    if (ANSY_READ.has(o.id)) ANSY_READ.delete(o.id); else { ANSY_READ.add(o.id); toast("读完《" + o.title + "》！已记入已读 ♡"); }
    ansySaveSet("xzAnsyRead", ANSY_READ);
    const y0 = window.scrollY; drawAnsyReader(host); window.scrollTo(0, y0);
  };
  ansyBindFavs(host);
  host.querySelectorAll("[data-ansyprev],[data-ansynext]").forEach(b => b.onclick = () => {
    ansyReadId = b.dataset.ansyprev || b.dataset.ansynext;
    drawAnsyReader(host);
    try{ window.scrollTo({ top: 0, behavior: "smooth" }); }catch(e){}
  });
  ansyApplySize(host);
  setTimeout(ansyUpdateProg, 60);
}
function ansyWorkCard(w){
  const k = "work:" + w.id, on = ANSY_FAV.has(k);
  return `<div class="ansy-work">
    <div class="ansy-work-top"><span class="ansy-plat p-${esc(w.plat)}">${esc(w.platName)}</span>${w.status ? `<span class="ansy-tag gold">${esc(w.status)}</span>` : ""}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
    <h3>${esc(w.title)}</h3>
    <div class="ansy-author">作者：${esc(w.author)}${w.date ? " · " + esc(w.date) : ""}</div>
    <p class="ansy-sum">${esc(w.desc)}</p>
    <div class="ansy-work-bot">${w.tags.map(t => `<span class="ansy-tag">${esc(t)}</span>`).join("")}<a class="ansy-go" href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">去原文 →</a></div>
  </div>`;
}
function drawAnsyWorks(host){
  const plats = [["all", "全部平台"]];
  ANSY_WORKS.forEach(w => { if (!plats.some(p => p[0] === w.plat)) plats.push([w.plat, w.platName]); });
  host.innerHTML = `
    <div class="ansy-note">✨ 精选文单 · 链接均来自公开同人社区（NGA / LOFTER / 晋江 / 番茄 / B站等），版权归原作者所有；soyorin只做推荐索引，点「去原文」跳转阅读。喜欢的话记得给原作者点赞评论支持～</div>
    <div class="ansy-tools"><input class="ansy-search" id="ansyQ" placeholder="搜标题 / 作者 / 标签，如：甜、NGA、猫化…" value="${esc(ansySearch)}"><button class="ansy-chip ${ansyFavOnly ? "on" : ""}" id="ansyWorkFavChip">♥ 收藏 ${ANSY_FAV.size}</button></div>
    <div class="ansy-chips" id="ansyPlats">${plats.map(([k, t]) => { const n = k === "all" ? ANSY_WORKS.length : ANSY_WORKS.filter(w => w.plat === k).length; return `<button class="ansy-chip ${ansyPlat === k ? "on" : ""}" data-ansyplat="${k}">${esc(t)} ${n}</button>`; }).join("")}</div>
    <div class="ansy-subhd"><b>📖 精选文单</b><span id="ansyWorkCount"></span></div>
    <div id="ansyWorksList"></div>`;
  const inp = host.querySelector("#ansyQ");
  inp.oninput = () => { ansySearch = inp.value; drawAnsyWorksList(); };
  host.querySelectorAll("[data-ansyplat]").forEach(b => b.onclick = () => { ansyPlat = b.dataset.ansyplat; drawAnsyWorks(host); });
  const fc = host.querySelector("#ansyWorkFavChip");
  if (fc) fc.onclick = () => { ansyFavOnly = !ansyFavOnly; drawAnsyWorks(host); };
  drawAnsyWorksList();
}
function drawAnsyWorksList(){
  const box = document.getElementById("ansyWorksList");
  if (!box) return;
  const q = ansySearch.trim().toLowerCase();
  const list = ANSY_WORKS.filter(w => (ansyPlat === "all" || w.plat === ansyPlat) && (!ansyFavOnly || ANSY_FAV.has("work:" + w.id)) && (!q || [w.title, w.author, w.desc, w.tags.join(" "), w.platName].join(" ").toLowerCase().indexOf(q) >= 0));
  const cnt = document.getElementById("ansyWorkCount");
  if (cnt) cnt.textContent = `共 ${list.length} 篇 · 已收藏 ${ANSY_FAV.size}`;
  box.innerHTML = list.length ? list.map(ansyWorkCard).join("") : `<div class="ansy-empty">没有找到匹配的作品～<br>换个关键词，或点「全部平台」看看。</div>`;
  ansyBindFavs(box);
}
function ansyVideoCard(v){
  const k = "video:" + v.id, on = ANSY_FAV.has(k);
  return `<div class="ansy-video">
    <div class="ansy-play">▶</div>
    <div class="ansy-video-main">
      <div class="ansy-badges" style="margin-bottom:4px"><span class="ansy-plat p-bili">B站</span>${v.tags.map(t => `<span class="ansy-tag blue">${esc(t)}</span>`).join("")}<button class="ansy-fav ${on ? "on" : ""}" data-ansyfav="${k}">${on ? "♥ 已收藏" : "♡ 收藏"}</button></div>
      <h3>${esc(v.title)}</h3>
      <p class="ansy-sum">${esc(v.desc)}</p>
      <div class="ansy-video-meta"><span>${esc(v.date)}</span><span>·</span><span>B站二创视频</span><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" style="margin-left:auto">去 B 站观看 →</a></div>
    </div>
  </div>`;
}
function drawAnsyVideos(host){
  const list = ANSY_VIDEOS.filter(v => !ansyFavOnly || ANSY_FAV.has("video:" + v.id));
  host.innerHTML = `
    <div class="ansy-note">🎬 二创视频 · 收集自 Bilibili 公开投稿的爱素二创（手书、剧情、MMD、AI 配音等），点卡片右下角跳转 B 站观看，记得给 UP 主三连支持～</div>
    <div class="ansy-subhd"><b>🎬 爱素二创视频</b><span>${ANSY_VIDEOS.length} 个视频</span></div>
    <div class="ansy-chips"><button class="ansy-chip ${!ansyFavOnly ? "on" : ""}" data-vidfav="all">全部 ${ANSY_VIDEOS.length}</button><button class="ansy-chip ${ansyFavOnly ? "on" : ""}" data-vidfav="fav">♥ 我的收藏</button></div>
    <div>${list.length ? list.map(ansyVideoCard).join("") : `<div class="ansy-empty">还没有收藏视频～<br>点视频卡片上的「♡ 收藏」就会出现在这里。</div>`}</div>`;
  host.querySelectorAll("[data-vidfav]").forEach(b => b.onclick = () => { ansyFavOnly = b.dataset.vidfav === "fav"; drawAnsyVideos(host); });
  ansyBindFavs(host);
}
function drawAnsyProfile(host){
  const line = ANSY_LINES[Math.floor(Math.random() * ANSY_LINES.length)];
  host.innerHTML = `
    <div class="ansy-line"><b>今日爱素签 · 点一下换一句</b><p id="ansyLineTxt">「${esc(line)}」</p><button id="ansyLineBtn">换一句 ♡</button></div>
    <div class="ansy-subhd"><b>👥 角色档案</b><span>MyGO!!!!! · 千早爱音 × 长崎素世</span></div>
    <div class="ansy-prof-card">
      <div class="ansy-prof-head"><div class="ansy-ava a">爱</div><div><b>千早爱音</b><i>CHIHAYA ANON · 节奏吉他 / 和声</i></div></div>
      <p>粉色头发的 V 字刘海少女，爱漂亮、爱面子、超在意别人的评价。嘴上总说“交给我吧”，其实比谁都怕被讨厌；但每一次乐队快要散掉时，她都是第一个把手伸出去的人。</p>
      <div class="ansy-prof-tags"><span class="ansy-tag">粉毛狗狗</span><span class="ansy-tag">渴望被认可</span><span class="ansy-tag blue">行动派</span><span class="ansy-tag blue">嘴硬心软</span></div>
    </div>
    <div class="ansy-prof-card">
      <div class="ansy-prof-head"><div class="ansy-ava s">素</div><div><b>长崎素世</b><i>NAGASAKI SOYO · 贝斯</i></div></div>
      <p>月之森的大小姐，永远温柔、礼貌、无懈可击。可那层完美外壳下，是一个害怕失去“容身之处”的女孩。她用谎言和计划藏起不舍，直到有人看穿她的假笑，却仍然愿意留在她身边。</p>
      <div class="ansy-prof-tags"><span class="ansy-tag">温柔大小姐</span><span class="ansy-tag">假笑与假面</span><span class="ansy-tag gold">红茶</span><span class="ansy-tag gold">口是心非</span></div>
    </div>
    <div class="ansy-subhd"><b>💞 关系线 · 轻度剧透</b><span>从各怀心事到互相接住</span></div>
    <div class="ansy-tl">
      <div class="ansy-tl-item"><b>最初 · 同一条船<span>组乐队</span></b><p>为了证明自己而加入的爱音，和为了找回旧日影子而组乐队的素世，在同一支新乐队里各怀心事；两人的关系从一开始就带着“利用”与“被需要”。</p></div>
      <div class="ansy-tl-item"><b>《春日影》· 裂痕<span>名场面</span></b><p>旧乐队的旋律在舞台上响起，素世的伪装被撕开，乐队一度分崩离析。爱音第一次看见那个不再温柔得体的素世。</p></div>
      <div class="ansy-tl-item"><b>第 10 话 · 诗超绊<span>追回</span></b><p>爱音和灯一起去追素世，爱音拉住她、替她理好头发，把她带回舞台。两个人重新站到了同一侧——《诗超绊》因此有了不一样的分量。</p></div>
      <div class="ansy-tl-item"><b>之后 · 重新认识<span>破后而立</span></b><p>素世承认自己的留恋与虚伪，爱音选择理解。她们成了 MyGO 里最爱互相拆台、也最懂彼此伪装的一对——会一起喝茶，也会一起迷路。</p></div>
    </div>
    <div class="ansy-subhd"><b>♡ 爱素关键词</b><span>CP 入坑暗号</span></div>
    <div class="ansy-prof-card">
      <div class="ansy-prof-tags" style="margin-top:0"><span class="ansy-tag">AnSy / 爱素</span><span class="ansy-tag">Soyorin</span><span class="ansy-tag">粉毛小狗 × 大小姐</span><span class="ansy-tag blue">假笑与假面</span><span class="ansy-tag blue">互怼日常</span><span class="ansy-tag gold">红茶与甜点</span><span class="ansy-tag gold">迷路的孩子互相牵住</span></div>
      <p>🔗 延伸阅读：<a href="https://anon-soyo.love/" target="_blank" rel="noopener noreferrer" style="color:var(--accent);font-weight:700">素年锦音 · 爱素同人爱好者网站</a>（民间考据站，非官方）</p>
    </div>
    <div class="ansy-subhd"><b>🎬 入坑指南</b><span>轻度剧透 · 补番顺序</span></div>
    <div class="ansy-prof-card">
      <p style="margin-top:0">先看《BanG Dream! It's MyGO!!!!!》TV 动画第 1 季：重点留意爱音与素世的初遇、第 7 话《春日影》的舞台变局、第 9 话乐队动荡，以及第 10 话《诗超绊》前后的追回与和解。看完再回来看文单，会更容易懂那些“没说出口”的糖和刀。动画可在站内「资源导航」的 B 站入口观看。</p>
    </div>`;
  const btn = host.querySelector("#ansyLineBtn"), txt = host.querySelector("#ansyLineTxt");
  if (btn) btn.onclick = () => {
    let n = Math.floor(Math.random() * ANSY_LINES.length);
    if (ANSY_LINES.length > 1 && ("「" + ANSY_LINES[n] + "」") === txt.textContent) n = (n + 1) % ANSY_LINES.length;
    txt.textContent = "「" + ANSY_LINES[n] + "」";
  };
}

/* 小测验键盘快捷键：1–4 / A–D 选答案，Enter / 空格 下一题 */
document.addEventListener("keydown", function(e){
  if (!enQuiz || enZone !== "read") return;
  const host = document.getElementById("enBody");
  if (!host || !host.querySelector(".en-quiz") || enQuiz.mode === "spell" || enQuiz.done) return;
  const tg = (e.target && e.target.tagName || "").toLowerCase();
  if (tg === "input" || tg === "textarea") return;
  const opts = host.querySelectorAll(".en-opt");
  if (enQuiz.picked === null){
    const k = String(e.key || "").toLowerCase();
    let idx = -1;
    if (/^[1-4]$/.test(k)) idx = +k - 1;
    else if (k.length === 1 && "abcd".indexOf(k) >= 0) idx = "abcd".indexOf(k);
    if (idx >= 0 && idx < opts.length){ e.preventDefault(); opts[idx].click(); }
  } else if (e.key === "Enter" || e.code === "Space" || e.key === " "){
    e.preventDefault();
    const nx = host.querySelector("#enQuizNext");
    if (nx) nx.click();
  }
});
/* ===== 英语区 v20：番剧文化（季度热门番 × 二次元记忆） ===== */
let EN_CULTURE = [];
let enCultYear = "all";
let enCultQ = "";
let enCultId = null;
let enCultZh = true;

function enCultPlain(t){ return String(t || "").replace(/\{([^{}|]+)\|[^{}|]+\}/g, "$1"); }
function enCultMark(text){
  return esc(text).replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (m, s, k) => `<b class="en-cult-hl" data-cw="${esc(k)}">${esc(s)}</b>`);
}
function enCultMins(c){
  const words = c.paras.reduce((n, p) => n + enCultPlain(p.en).split(/\s+/).length, 0);
  return Math.max(2, Math.round(words / 75));
}
function enCultWordPop(w, c){
  const it = (c.vocab || []).filter(v => v.w.toLowerCase() === String(w).toLowerCase())[0];
  if (!it) return;
  enWordPopClose();
  const el = document.createElement("div");
  el.id = "enWordPop"; el.className = "en-wordpop";
  el.innerHTML = `<div class="en-wp-in">
    <div class="en-wp-top"><b>${esc(it.w)}</b>${it.pos ? `<i>${esc(it.pos)}</i>` : ""}<button class="en-wp-x" id="enWpX" title="关闭">✕</button></div>
    <div class="en-wp-cn">${esc(it.cn || "")}</div>
    ${it.en ? `<div class="en-wp-ex">“${esc(it.en)}”<i>${esc(it.zh || "")}</i></div>` : ""}
    <div class="en-wp-btns"><button id="enWpSay">🔊 朗读单词</button></div>
  </div>`;
  document.body.appendChild(el);
  el.querySelector("#enWpX").onclick = e => { e.stopPropagation(); el.remove(); };
  el.querySelector("#enWpSay").onclick = e => { e.stopPropagation(); enSpeak(it.w); };
  el.addEventListener("click", ev => { if (ev.target === el) el.remove(); });
}

function enCultCard(c, done){
  return `<div class="enc-card" data-encid="${c.id}" style="--ec:${c.color}">
    <div class="enc-card-top">
      <span class="enc-season">${c.year} ${c.season}</span>
      <span class="enc-tag">${esc(c.tag)}</span>
      ${done ? `<span class="en-tag o">✓ 已读</span>` : ""}
    </div>
    <h4>${esc(c.title)}</h4>
    <div class="enc-en">${esc(c.en)}</div>
    <p class="enc-hook">${esc(c.hook)}</p>
    <div class="enc-causes">${(c.tags || []).map(t => `<span class="enc-cause-chip"># ${esc(t)}</span>`).join("")}</div>
    <div class="enc-card-bot"><span>${esc(c.studio)}</span><b>双语档案 · 读它 →</b></div>
  </div>`;
}

function drawEnCultureList(){
  const box = document.getElementById("encList");
  if (!box) return;
  const q = enCultQ.trim().toLowerCase();
  const rd = enRdDoneSet();
  const items = EN_CULTURE.filter(c => (enCultYear === "all" || c.year === enCultYear) && (!q || [c.title, c.en, c.hook, c.tag, (c.tags || []).join(" "), c.studio].join(" ").toLowerCase().includes(q)));
  const cnt = document.getElementById("encCount");
  if (cnt) cnt.textContent = `当前显示 ${items.length} / ${EN_CULTURE.length} 个季度档案`;
  if (!items.length){ box.innerHTML = `<div class="enc-empty">没有找到匹配的档案，换个关键词或年份试试。</div>`; return; }
  const years = Array.from(new Set(items.map(c => c.year))).sort((a, b) => b - a);
  box.innerHTML = years.map(y => {
    const list = items.filter(x => x.year === y);
    return `<div class="enc-group"><div class="enc-ghd"><b>${y} 年</b><span>${list.length} 个季度档案</span></div>${list.map(c => enCultCard(c, !!rd[c.id])).join("")}</div>`;
  }).join("");
  box.querySelectorAll(".enc-card").forEach(el => el.onclick = () => {
    enCultId = el.dataset.encid;
    drawEnBody();
    const host = document.getElementById("enBody");
    if (host) host.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function drawEnCulture(host){
  if (enCultId){
    const c = EN_CULTURE.filter(x => x.id === enCultId)[0];
    if (c) return drawEnCultureArticle(host, c);
    enCultId = null;
  }
  const years = Array.from(new Set(EN_CULTURE.map(c => c.year))).sort((a, b) => b - a);
  const rd = enRdDoneSet();
  const readN = EN_CULTURE.filter(x => rd[x.id]).length;
  const totalWords = EN_CULTURE.reduce((n, c) => n + c.vocab.length, 0);
  host.innerHTML = `<div class="enc-wrap">
    <div class="enc-hero">
      <div class="enc-hero-deco">ARCHIVE</div>
      <span class="enc-kicker">ANIME CULTURE ARCHIVE</span>
      <h3>番剧文化 · 季度热门番档案</h3>
      <p>不只背单词，也看懂每一季爆款为什么成为话题：它们播出时引发了什么、留下了哪些梗、争议与行业影响。每份档案 = 双语精读 + 当时事件 + 本季热词 + 口语讨论题。</p>
      <div class="enc-hero-stats">
        <div><b>${EN_CULTURE.length}</b><span>季度档案</span></div>
        <div><b>${years.length}</b><span>覆盖年份</span></div>
        <div><b>${totalWords}</b><span>核心热词</span></div>
        <div><b>${readN}</b><span>已读档案</span></div>
      </div>
    </div>
    <div class="enc-tip"><b>怎么逛</b>按年份挑一季 → 点开卡片看「当时引起了什么」→ 精读双语段落 → 点高亮词查词，最后用英语回答讨论题。想补番也可以直接收藏档案。</div>
    <div class="enc-tools">
      <input class="enc-search" id="encQ" type="search" placeholder="搜索作品 / 英文名 / 关键词，如 MyGO、原创、乐队…" value="${esc(enCultQ)}">
    </div>
    <div class="enc-yearbar" id="encYears">
      <button class="enc-year${enCultYear === "all" ? " on" : ""}" data-eny="all">全部年份 ${EN_CULTURE.length}</button>
      ${years.map(y => `<button class="enc-year${enCultYear === y ? " on" : ""}" data-eny="${y}">${y}</button>`).join("")}
    </div>
    <div class="enc-count" id="encCount"></div>
    <div id="encList"></div>
    <div class="enc-note">内容为公开播出信息与中文社区讨论的整理，供英语泛读与文化交流使用；评价与争议部分不代表唯一观点。想补充某部作品，可在评论区留言。</div>
  </div>`;
  const inp = host.querySelector("#encQ");
  if (inp) inp.oninput = () => { enCultQ = inp.value || ""; drawEnCultureList(); };
  host.querySelectorAll("[data-eny]").forEach(b => b.onclick = () => {
    const y = b.dataset.eny;
    enCultYear = y === "all" ? "all" : +y;
    drawEnCulture(host);
  });
  drawEnCultureList();
}

function drawEnCultureArticle(host, c){
  const rd = enRdDoneSet(), done = !!rd[c.id];
  const mins = enCultMins(c);
  host.innerHTML = `<div class="enc-art-wrap">
    <div class="en-rd-tools">
      <button class="en-btn" id="encBack">← 返回季度档案</button>
      <span class="en-rd-sp"></span>
      <button class="en-btn" id="encZh">译文：${enCultZh ? "开" : "关"}</button>
      <button class="en-btn enc-primary" id="encSay">🔊 读全文</button>
    </div>
    <div class="en-rd-article enc-art sz-1">
      <div class="enc-art-hero" style="--ec:${c.color}">
        <div class="enc-card-top">
          <span class="enc-season">${c.year} ${c.season}</span>
          <span class="enc-tag">${esc(c.tag)}</span>
          ${done ? `<span class="en-tag o">✓ 已读</span>` : ""}
        </div>
        <h3>${esc(c.title)}</h3>
        <div class="enc-art-en">${esc(c.en)}</div>
        <div class="enc-art-meta">${esc(c.studio)}</div>
        <p class="enc-art-hook">${esc(c.hook)}</p>
      </div>
      <div class="enc-why">
        <b>为什么值得回看</b>${esc(c.why)}
      </div>
      <div class="enc-facts-hd"><b>当时引起了什么</b><span>${c.cause.length} 个出圈点</span></div>
      <div class="enc-facts">${c.cause.map((t, i) => `<div class="enc-fact"><i>${i + 1}</i><p>${esc(t)}</p></div>`).join("")}</div>
      <div class="enc-badges"><span class="en-wb w-culture">番剧文化</span><span class="en-tag">双语精读</span><span class="en-tag">约 ${mins} 分钟</span><span class="en-tag">${c.vocab.length} 个热词</span></div>
      ${c.paras.map(p => `<div class="en-rd-p"><div class="en-rd-en">${enCultMark(p.en)}</div><div class="en-rd-zh"${enCultZh ? "" : ` style="display:none"`}>${esc(enCultPlain(p.zh))}</div></div>`).join("")}
      <div class="en-rd-src">依据：公开播出信息与中文社区讨论整理；观点部分仅供英语阅读与文化交流参考。</div>
      <button class="en-rd-done${done ? " on" : ""}" id="encDone">${done ? "✓ 已读完" : "读完了 ✓"}</button>
    </div>
    <div class="enc-voc-hd"><b>本季热词</b><span>${c.vocab.length} 词 · 点文中高亮查词 · 点 🔊 听发音</span></div>
    <div class="enc-voc">${c.vocab.map(v => `<div class="enc-v-item" id="encv-${esc(v.w).replace(/\s+/g, "-")}">
      <div class="enc-v-top"><b>${esc(v.w)}</b><i>${esc(v.pos || "")}</i><button class="en-say" data-vsay="${esc(v.w)}" title="朗读">🔊</button></div>
      <div class="enc-v-cn">${esc(v.cn)}</div>
      <div class="enc-v-ex">“${esc(v.en)}”<span>${esc(v.zh)}</span></div>
    </div>`).join("")}</div>
    <div class="enc-prompt">
      <b>🗣 用英语聊一聊</b>
      <p class="enc-pq">${esc(c.prompt.q)}</p>
      <details><summary>看看参考回答</summary><p>${esc(c.prompt.a)}</p></details>
    </div>
    <div class="enc-note">想看原作或补番，可以在站内「资源导航」查找正版渠道；档案内容仅作文化背景与英语学习之用。</div>
  </div>`;
  const back = host.querySelector("#encBack"); if (back) back.onclick = () => { enCultId = null; drawEnBody(); };
  const zh = host.querySelector("#encZh");
  if (zh) zh.onclick = () => {
    enCultZh = !enCultZh;
    zh.textContent = "译文：" + (enCultZh ? "开" : "关");
    host.querySelectorAll(".enc-art .en-rd-zh").forEach(el => { el.style.display = enCultZh ? "" : "none"; });
  };
  const say = host.querySelector("#encSay");
  if (say) say.onclick = () => enSpeak(c.title + ". " + c.paras.map(p => enCultPlain(p.en)).join(" "));
  host.querySelectorAll(".en-cult-hl").forEach(b => b.onclick = () => enCultWordPop(b.dataset.cw, c));
  host.querySelectorAll("[data-vsay]").forEach(b => b.onclick = () => enSpeak(b.dataset.vsay));
  const doneBtn = host.querySelector("#encDone");
  if (doneBtn) doneBtn.onclick = () => {
    const r = enRdDoneSet(), t = enCk();
    if (r[c.id]){ toast("这篇已经读过啦 ✓"); return; }
    r[c.id] = true; t.read[c.id] = 1;
    enRdSaveDone(); enSaveCheck();
    doneBtn.classList.add("on"); doneBtn.textContent = "✓ 已读完";
    toast("已读完《" + c.title + "》 ✓ 英语文化档案 +1");
  };
}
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
