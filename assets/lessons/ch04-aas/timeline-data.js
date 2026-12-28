window.LESSON_DATA = {
  "id": "ch04-aas",
  "title": "锐线光源、控温火焰、石墨炉平台、背景校正与四大原子谱",
  "subtitle": "分析化学 I-2 · Ch4 原子吸收与原子荧光光谱法（原课件 p.5–47 视觉核验版）",
  "voice": "zh-CN-XiaoxiaoNeural",
  "sourceNote": "内容逐页视觉核验自课程原课件 Ch4 第 5–47 页及学习指导；修复了峰值吸收公式 A = 0.434 K₀ L，并精确复核 Pb 0.004 vs 0.936、表 4-1 与 p.28 NaCl 测 K 反转题。",
  "backUrl": "ch04.html",
  "audioFile": "assets/lessons/ch04-aas/lesson.mp3",
  "totalDuration": 348.847,
  "scenes": [
    {
      "id": "a1_sharp_source",
      "chapter": "01 · 0.5% 危机与锐线光源",
      "title": "为什么普通连续灯测不了原子吸收？0.5% 信号危机与峰值吸收",
      "kind": "sharp_source",
      "start": 0.0,
      "end": 61.538,
      "cues": [
        {
          "id": "a1_c1",
          "sceneId": "a1_sharp_source",
          "sceneIndex": 0,
          "step": 0,
          "focus": "crisis",
          "subtitle": "原课件 p.10 震撼算账：连续光源单色器通带约 0.2 nm，而原子吸收线半宽仅 0.001 nm！就算 100% 吸收，总光强也只变 0.5%，几乎全盲！",
          "spoken": "原子吸收为什么不能直接拿氘灯钨灯照过去？看第十页算账：普通单色器通带足有零点二纳米，而原子吸收线只有零点零零一纳米粗！就算全被吃光，总光强也只下降百分之零点五，检测器几乎全盲。",
          "start": 0.0,
          "end": 19.944,
          "duration": 19.944
        },
        {
          "id": "a1_c2",
          "sceneId": "a1_sharp_source",
          "sceneIndex": 0,
          "step": 1,
          "focus": "walsh",
          "subtitle": "硬测积分吸收需分辨率 R = 6×10⁵。Walsh 提出用「空心阴极灯 HCL」锐线光源（Δνₑ ≪ Δνₐ 且中心频率重合），以「峰值吸收」代替积分吸收！",
          "spoken": "硬测积分吸收需要六十万分辨率的天价单色器。沃尔什灵机一动，改用空心阴极灯做锐线光源：只要发射线半宽远小于吸收线半宽、且中心频率完全重合，直接测峰值吸收就能精确定量！",
          "start": 20.246,
          "end": 38.486,
          "duration": 18.24
        },
        {
          "id": "a1_c3",
          "sceneId": "a1_sharp_source",
          "sceneIndex": 0,
          "step": 2,
          "focus": "formula",
          "subtitle": "纠偏必背（p.12）：峰值吸收 A = 0.434 K₀ L = kc（K₀ 已含 N₀，勿重乘勿漏 0.434）！工作曲线下弯三因：化学干扰、高温电离、灯电流高自吸变宽。",
          "spoken": "牢记纠偏公式：峰值吸收 A 等于零点四三四 K 零 L，化简为 A 等于 k c！K 零已经包含基态原子数 N 零，别重乘也别漏零点四三四。工作曲线下弯三大原因：基体化学干扰、高温电离，以及灯电流过高引起自吸变宽。",
          "start": 38.788,
          "end": 60.796,
          "duration": 22.008
        }
      ]
    },
    {
      "id": "a2_temp_flame",
      "chapter": "02 · 控温 <3000 K 与火焰高度",
      "title": "为什么原子吸收要压温 <3000 K？Ag / Cr / Mg 火焰高度三曲线",
      "kind": "flame",
      "start": 61.538,
      "end": 122.428,
      "cues": [
        {
          "id": "a2_c1",
          "sceneId": "a2_temp_flame",
          "sceneIndex": 1,
          "step": 0,
          "focus": "boltzmann",
          "subtitle": "表 4-1（p.13）：T ≤ 3000 K 时，连最易激发的 Na (2950 K) Nᵢ/N₀ 也仅 5.09×10⁻⁴ < 10⁻³！99.9% 稳坐基态，故 AAS 对温度波动远不如 AES 敏感。",
          "spoken": "为什么原子吸收把温度压在三千开尔文以下？看表四杠一：两千九百五十开尔文时，连最易激发的钠，激发态占比也仅万分之五，锌更是十的负十次方！九成九以上稳坐基态，所以原子吸收不怕温度轻微波动。",
          "start": 61.538,
          "end": 81.842,
          "duration": 20.304
        },
        {
          "id": "a2_c2",
          "sceneId": "a2_temp_flame",
          "sceneIndex": 1,
          "step": 1,
          "focus": "height_curve",
          "subtitle": "p.20 火焰高度三曲线（越上氧化越强）：Ag 易解离单调升 ↑；Cr 易氧化，仅底层还原区高，往上急降 ↓；Mg 居中呈「钟形」先升后降！",
          "spoken": "火焰底层富燃偏还原，越往上氧化性越强！看第二十页三曲线：银不怕氧化，越往上解离越充分，吸光度一路上升；铬极易成难解离氧化物，只在底层靠碳还原，往上遇氧直线暴跌；镁呈钟形先升后降，要找最佳高度。",
          "start": 82.144,
          "end": 103.216,
          "duration": 21.072
        },
        {
          "id": "a2_c3",
          "sceneId": "a2_temp_flame",
          "sceneIndex": 1,
          "step": 2,
          "focus": "safety",
          "subtitle": "两项必考操作：① 熄火顺序（p.21）：先关乙炔燃气烧尽熄灭，再关空气，严防回火！② 测 As (193.7 nm) 乙炔焰吸收强，改选「氢-空气火焰」！",
          "spoken": "记住两道送分实操题：熄火必须先关乙炔燃气，待烧尽自动熄灭后再关空气助燃气，严防回火！测一百九十三点七纳米远紫外砷时，乙炔空气焰自身背景吸收强，改用氢空气火焰更干净。",
          "start": 103.518,
          "end": 121.686,
          "duration": 18.168
        }
      ]
    },
    {
      "id": "a3_graphite_lvov",
      "chapter": "03 · 石墨炉 10³ 倍停留与里沃夫平台",
      "title": "灵敏度暴涨 200 倍的秘密：10³ 倍停留时间与里沃夫等温平台",
      "kind": "graphite",
      "start": 122.428,
      "end": 176.334,
      "cues": [
        {
          "id": "a3_c1",
          "sceneId": "a3_graphite_lvov",
          "sceneIndex": 2,
          "step": 0,
          "focus": "pb_compare",
          "subtitle": "p.23 实测（100 μg/L Pb @ 217 nm）：火焰法 A 仅 0.004，石墨炉进 10 μL 竟达 0.936！因自由原子在石墨管停留时间是火焰的 10³ 倍！",
          "spoken": "火焰雾化效率只有百分之五到十，原子一吹即走。看第二十三页铅实测：火焰法吸光度只有零点零零四，换成石墨炉只滴十微升，峰值直接飙到零点九三六！因为自由原子在管里停留时间是火焰的一千倍！",
          "start": 122.428,
          "end": 142.348,
          "duration": 19.92
        },
        {
          "id": "a3_c2",
          "sceneId": "a3_graphite_lvov",
          "sceneIndex": 2,
          "step": 1,
          "focus": "program",
          "subtitle": "四步程序升温：干燥 (~105℃) → 灰化 (~800℃，通 Ar 除基体) → 原子化 (~2500℃，停内气延停留！) → 净化 (+200℃，空烧除残)。",
          "spoken": "四步程序升温必背：先干燥除溶剂，再灰化通氩气吹走基体烟雾，第三步原子化瞬间升温并暂停管内保护气延长原子停留，最后净化高温空烧消除记忆效应。",
          "start": 142.65,
          "end": 158.034,
          "duration": 15.384
        },
        {
          "id": "a3_c3",
          "sceneId": "a3_graphite_lvov",
          "sceneIndex": 2,
          "step": 2,
          "focus": "lvov",
          "subtitle": "石墨管壁热得快、管内气相凉（不等温）导致基体干扰重；「里沃夫平台」靠辐射延迟蒸发，待管内趋于等温后再原子化，大幅减干扰！",
          "spoken": "传统石墨管管壁热、气相凉，样品早蒸出来撞冷气又凝结。里沃夫平台把样品架在悬空小石墨片上靠辐射慢热，延迟到管壁与气相趋于等温后再蒸发，大幅削减基体干扰！",
          "start": 158.336,
          "end": 175.592,
          "duration": 17.256
        }
      ]
    },
    {
      "id": "a4_mod_bg",
      "chapter": "04 · 交流调制与三种扣背景",
      "title": "在耀眼火焰里抓「眨眼」信号：交流调制与三种背景校正法",
      "kind": "background",
      "start": 176.334,
      "end": 232.857,
      "cues": [
        {
          "id": "a4_c1",
          "sceneId": "a4_mod_bg",
          "sceneIndex": 3,
          "step": 0,
          "focus": "modulation",
          "subtitle": "p.26/29 思考题：怎么在耀眼火焰中认出 HCL 光？用「交流调制」！HCL 脉冲眨眼闪烁，交流放大器只认同频交流，一键屏蔽火焰直流发射！",
          "spoken": "火焰自己亮得刺眼，怎么区分光源信号？靠光源交流调制！给空心阴极灯通脉冲电流让它固定频率眨眼，交流放大器只认这个频率的交流信号，恒定直流热发射直接归零屏蔽。",
          "start": 176.334,
          "end": 193.734,
          "duration": 17.4
        },
        {
          "id": "a4_c2",
          "sceneId": "a4_mod_bg",
          "sceneIndex": 3,
          "step": 1,
          "focus": "d2_zeeman",
          "subtitle": "扣背景吸收（分子吸收 + 散射）三法：① 氘灯法：HCL 测总、氘灯测背景，仅 <360 nm 紫外有效；② 塞曼法：磁场分裂 π/±σ，偏振分测，全波段最准！",
          "spoken": "交流调制挡不住分子吸收和光散射背景，必须靠三种背景校正：氘灯连续光源法简单，但只在三百六十纳米以下紫外区有效；塞曼效应法加磁场分裂谱线并用偏振光分测，全波段最准，就是仪器贵。",
          "start": 194.036,
          "end": 213.116,
          "duration": 19.08
        },
        {
          "id": "a4_c3",
          "sceneId": "a4_mod_bg",
          "sceneIndex": 3,
          "step": 2,
          "focus": "smith",
          "subtitle": "③ 自吸效应法（Smith-Hieftje，p.31）：单只 HCL 低电流脉冲发锐线测总吸收，高电流脉冲诱发灯内自吸/自蚀凹空只测背景，单灯全波段！",
          "spoken": "第三招自吸效应法，也就是 史密斯 希夫蒂 法：单只空心阴极灯交替供电，低电流发锐线测总吸收，高电流故意触发自吸自蚀把中心吃空、只测背景，相减即得净信号，单灯覆盖全波段！",
          "start": 213.418,
          "end": 232.114,
          "duration": 18.696
        }
      ]
    },
    {
      "id": "a5_interference_trap",
      "chapter": "05 · 干扰消除与 NaCl 测 K 反转题",
      "title": "释放/保护/消电离分不清？再破 p.28 NaCl 测 K 偏高反转陷阱",
      "kind": "interference",
      "start": 232.857,
      "end": 285.011,
      "cues": [
        {
          "id": "a5_c1",
          "sceneId": "a5_interference_trap",
          "sceneIndex": 4,
          "step": 0,
          "focus": "reagents",
          "subtitle": "试剂一句分清：释放剂 (LaCl₃) 抓干扰物 PO₄³⁻ 放 Ca；保护剂 (EDTA) 抱待测物 Ca；消电离剂 (CsCl) 供 e⁻ 压电离；物理干扰用标准加入法。",
          "spoken": "干扰试剂按对象分清：氯化镧释放剂专门抓走干扰物磷酸根放出钙；E D T A 保护剂专门抱紧待测物钙；氯化铯消电离剂大量供电子压制电离；黏度类物理干扰则靠标准加入法消除。",
          "start": 232.857,
          "end": 250.281,
          "duration": 17.424
        },
        {
          "id": "a5_c2",
          "sceneId": "a5_interference_trap",
          "sceneIndex": 4,
          "step": 1,
          "focus": "nacl_trap",
          "subtitle": "p.28 反转坑：纯 KCl 标曲测 NaCl 中微量 K，结果竟「偏高」！因纯标液里 K 自由电离致标曲偏矮，而样品中海量 Na 充当免费消电离剂护住了基态 K！",
          "spoken": "看第二十八页经典反转坑：用纯氯化钾标曲测氯化钠里的微量钾，结果居然偏高！因为纯标液里钾自由电离，标准曲线偏矮；而样品里海量钠电离释放电子，免费帮钾压回基态，吸光度偏高，一查矮标曲结果就偏高！",
          "start": 250.583,
          "end": 271.487,
          "duration": 20.904
        },
        {
          "id": "a5_c3",
          "sceneId": "a5_interference_trap",
          "sceneIndex": 4,
          "step": 2,
          "focus": "fix",
          "subtitle": "改进正解（p.28）：① 改用「标准加入法」；② 在纯 KCl 标准系列中补加等量 NaCl（基体匹配），或全员加入足量 CsCl 消电离剂！",
          "spoken": "破解方法很简单：直接改用标准加入法，或者在纯氯化钾标液中补加等量氯化钠做基体匹配，也可以统一加入足量氯化铯消电离剂。",
          "start": 271.789,
          "end": 284.269,
          "duration": 12.48
        }
      ]
    },
    {
      "id": "a6_four_atomic",
      "chapter": "06 · 四大原子谱大一统",
      "title": "一图统揽元素分析四天王：AAS · AFS · ICP-AES · ICP-MS",
      "kind": "unify",
      "start": 285.011,
      "end": 348.825,
      "cues": [
        {
          "id": "a6_c1",
          "sceneId": "a6_four_atomic",
          "sceneIndex": 5,
          "step": 0,
          "focus": "afs",
          "subtitle": "原子荧光 AFS（p.41，90° 直角光路）：I_f = φ I₀ k₀ L = Kc！增大激发光强 I₀ 直接提灵敏度，氢化物 HG-AFS 称霸 Hg、As、Sb、Se！",
          "spoken": "收尾大一统！先补原子荧光 A F S：九十度直角光路，共振荧光强度 I 下标 f 等于法伊乘 I 零乘 k 零乘 L 等于 K c。提高激发光强就能直接拉高灵敏度，配合氢化物发生，测汞、砷、锑、硒又省又灵敏。",
          "start": 285.011,
          "end": 306.539,
          "duration": 21.528
        },
        {
          "id": "a6_c2",
          "sceneId": "a6_four_atomic",
          "sceneIndex": 5,
          "step": 1,
          "focus": "table",
          "subtitle": "四天王分工：AAS 基态吸收（火焰 RSD <1% 稳准）；AFS 光致荧光；ICP-AES 激发发射（多元素快但背景复杂）；ICP-MS 直接按质荷比 m/z 称重离子！",
          "spoken": "四位同台对比：原子吸收测基态吸收、选择性好精密度高；原子荧光专攻氢化物痕量元素；I C P 发射多元素同测但背景复杂；终极大佬 I C P 质谱干脆直接把等离子体离子按质荷比 m 比 z 称重！",
          "start": 306.841,
          "end": 325.849,
          "duration": 19.008
        },
        {
          "id": "a6_c3",
          "sceneId": "a6_four_atomic",
          "sceneIndex": 5,
          "step": 2,
          "focus": "icpms",
          "subtitle": "p.46 Ce 对比：ICP-AES 检出限 0.4 ng/mL，ICP-MS 仅 0.004 ng/mL（低 100 倍、可测同位素）！另记 AAS 特征浓度对应 A = 0.0044 (1% 吸收)。",
          "spoken": "看第四十六页铈元素实测：I C P 质谱谱线极简、背景极低，检出限零点零零四纳克每毫升，比 I C P 发射低一百倍，还能测同位素！再牢记特征浓度对应百分之一吸收、即零点零零四四，数值越小越灵敏。第四章全通关！",
          "start": 326.151,
          "end": 348.303,
          "duration": 22.152
        }
      ]
    }
  ],
  "cues": [
    {
      "id": "a1_c1",
      "sceneId": "a1_sharp_source",
      "sceneIndex": 0,
      "step": 0,
      "focus": "crisis",
      "subtitle": "原课件 p.10 震撼算账：连续光源单色器通带约 0.2 nm，而原子吸收线半宽仅 0.001 nm！就算 100% 吸收，总光强也只变 0.5%，几乎全盲！",
      "spoken": "原子吸收为什么不能直接拿氘灯钨灯照过去？看第十页算账：普通单色器通带足有零点二纳米，而原子吸收线只有零点零零一纳米粗！就算全被吃光，总光强也只下降百分之零点五，检测器几乎全盲。",
      "start": 0.0,
      "end": 19.944,
      "duration": 19.944
    },
    {
      "id": "a1_c2",
      "sceneId": "a1_sharp_source",
      "sceneIndex": 0,
      "step": 1,
      "focus": "walsh",
      "subtitle": "硬测积分吸收需分辨率 R = 6×10⁵。Walsh 提出用「空心阴极灯 HCL」锐线光源（Δνₑ ≪ Δνₐ 且中心频率重合），以「峰值吸收」代替积分吸收！",
      "spoken": "硬测积分吸收需要六十万分辨率的天价单色器。沃尔什灵机一动，改用空心阴极灯做锐线光源：只要发射线半宽远小于吸收线半宽、且中心频率完全重合，直接测峰值吸收就能精确定量！",
      "start": 20.246,
      "end": 38.486,
      "duration": 18.24
    },
    {
      "id": "a1_c3",
      "sceneId": "a1_sharp_source",
      "sceneIndex": 0,
      "step": 2,
      "focus": "formula",
      "subtitle": "纠偏必背（p.12）：峰值吸收 A = 0.434 K₀ L = kc（K₀ 已含 N₀，勿重乘勿漏 0.434）！工作曲线下弯三因：化学干扰、高温电离、灯电流高自吸变宽。",
      "spoken": "牢记纠偏公式：峰值吸收 A 等于零点四三四 K 零 L，化简为 A 等于 k c！K 零已经包含基态原子数 N 零，别重乘也别漏零点四三四。工作曲线下弯三大原因：基体化学干扰、高温电离，以及灯电流过高引起自吸变宽。",
      "start": 38.788,
      "end": 60.796,
      "duration": 22.008
    },
    {
      "id": "a2_c1",
      "sceneId": "a2_temp_flame",
      "sceneIndex": 1,
      "step": 0,
      "focus": "boltzmann",
      "subtitle": "表 4-1（p.13）：T ≤ 3000 K 时，连最易激发的 Na (2950 K) Nᵢ/N₀ 也仅 5.09×10⁻⁴ < 10⁻³！99.9% 稳坐基态，故 AAS 对温度波动远不如 AES 敏感。",
      "spoken": "为什么原子吸收把温度压在三千开尔文以下？看表四杠一：两千九百五十开尔文时，连最易激发的钠，激发态占比也仅万分之五，锌更是十的负十次方！九成九以上稳坐基态，所以原子吸收不怕温度轻微波动。",
      "start": 61.538,
      "end": 81.842,
      "duration": 20.304
    },
    {
      "id": "a2_c2",
      "sceneId": "a2_temp_flame",
      "sceneIndex": 1,
      "step": 1,
      "focus": "height_curve",
      "subtitle": "p.20 火焰高度三曲线（越上氧化越强）：Ag 易解离单调升 ↑；Cr 易氧化，仅底层还原区高，往上急降 ↓；Mg 居中呈「钟形」先升后降！",
      "spoken": "火焰底层富燃偏还原，越往上氧化性越强！看第二十页三曲线：银不怕氧化，越往上解离越充分，吸光度一路上升；铬极易成难解离氧化物，只在底层靠碳还原，往上遇氧直线暴跌；镁呈钟形先升后降，要找最佳高度。",
      "start": 82.144,
      "end": 103.216,
      "duration": 21.072
    },
    {
      "id": "a2_c3",
      "sceneId": "a2_temp_flame",
      "sceneIndex": 1,
      "step": 2,
      "focus": "safety",
      "subtitle": "两项必考操作：① 熄火顺序（p.21）：先关乙炔燃气烧尽熄灭，再关空气，严防回火！② 测 As (193.7 nm) 乙炔焰吸收强，改选「氢-空气火焰」！",
      "spoken": "记住两道送分实操题：熄火必须先关乙炔燃气，待烧尽自动熄灭后再关空气助燃气，严防回火！测一百九十三点七纳米远紫外砷时，乙炔空气焰自身背景吸收强，改用氢空气火焰更干净。",
      "start": 103.518,
      "end": 121.686,
      "duration": 18.168
    },
    {
      "id": "a3_c1",
      "sceneId": "a3_graphite_lvov",
      "sceneIndex": 2,
      "step": 0,
      "focus": "pb_compare",
      "subtitle": "p.23 实测（100 μg/L Pb @ 217 nm）：火焰法 A 仅 0.004，石墨炉进 10 μL 竟达 0.936！因自由原子在石墨管停留时间是火焰的 10³ 倍！",
      "spoken": "火焰雾化效率只有百分之五到十，原子一吹即走。看第二十三页铅实测：火焰法吸光度只有零点零零四，换成石墨炉只滴十微升，峰值直接飙到零点九三六！因为自由原子在管里停留时间是火焰的一千倍！",
      "start": 122.428,
      "end": 142.348,
      "duration": 19.92
    },
    {
      "id": "a3_c2",
      "sceneId": "a3_graphite_lvov",
      "sceneIndex": 2,
      "step": 1,
      "focus": "program",
      "subtitle": "四步程序升温：干燥 (~105℃) → 灰化 (~800℃，通 Ar 除基体) → 原子化 (~2500℃，停内气延停留！) → 净化 (+200℃，空烧除残)。",
      "spoken": "四步程序升温必背：先干燥除溶剂，再灰化通氩气吹走基体烟雾，第三步原子化瞬间升温并暂停管内保护气延长原子停留，最后净化高温空烧消除记忆效应。",
      "start": 142.65,
      "end": 158.034,
      "duration": 15.384
    },
    {
      "id": "a3_c3",
      "sceneId": "a3_graphite_lvov",
      "sceneIndex": 2,
      "step": 2,
      "focus": "lvov",
      "subtitle": "石墨管壁热得快、管内气相凉（不等温）导致基体干扰重；「里沃夫平台」靠辐射延迟蒸发，待管内趋于等温后再原子化，大幅减干扰！",
      "spoken": "传统石墨管管壁热、气相凉，样品早蒸出来撞冷气又凝结。里沃夫平台把样品架在悬空小石墨片上靠辐射慢热，延迟到管壁与气相趋于等温后再蒸发，大幅削减基体干扰！",
      "start": 158.336,
      "end": 175.592,
      "duration": 17.256
    },
    {
      "id": "a4_c1",
      "sceneId": "a4_mod_bg",
      "sceneIndex": 3,
      "step": 0,
      "focus": "modulation",
      "subtitle": "p.26/29 思考题：怎么在耀眼火焰中认出 HCL 光？用「交流调制」！HCL 脉冲眨眼闪烁，交流放大器只认同频交流，一键屏蔽火焰直流发射！",
      "spoken": "火焰自己亮得刺眼，怎么区分光源信号？靠光源交流调制！给空心阴极灯通脉冲电流让它固定频率眨眼，交流放大器只认这个频率的交流信号，恒定直流热发射直接归零屏蔽。",
      "start": 176.334,
      "end": 193.734,
      "duration": 17.4
    },
    {
      "id": "a4_c2",
      "sceneId": "a4_mod_bg",
      "sceneIndex": 3,
      "step": 1,
      "focus": "d2_zeeman",
      "subtitle": "扣背景吸收（分子吸收 + 散射）三法：① 氘灯法：HCL 测总、氘灯测背景，仅 <360 nm 紫外有效；② 塞曼法：磁场分裂 π/±σ，偏振分测，全波段最准！",
      "spoken": "交流调制挡不住分子吸收和光散射背景，必须靠三种背景校正：氘灯连续光源法简单，但只在三百六十纳米以下紫外区有效；塞曼效应法加磁场分裂谱线并用偏振光分测，全波段最准，就是仪器贵。",
      "start": 194.036,
      "end": 213.116,
      "duration": 19.08
    },
    {
      "id": "a4_c3",
      "sceneId": "a4_mod_bg",
      "sceneIndex": 3,
      "step": 2,
      "focus": "smith",
      "subtitle": "③ 自吸效应法（Smith-Hieftje，p.31）：单只 HCL 低电流脉冲发锐线测总吸收，高电流脉冲诱发灯内自吸/自蚀凹空只测背景，单灯全波段！",
      "spoken": "第三招自吸效应法，也就是 史密斯 希夫蒂 法：单只空心阴极灯交替供电，低电流发锐线测总吸收，高电流故意触发自吸自蚀把中心吃空、只测背景，相减即得净信号，单灯覆盖全波段！",
      "start": 213.418,
      "end": 232.114,
      "duration": 18.696
    },
    {
      "id": "a5_c1",
      "sceneId": "a5_interference_trap",
      "sceneIndex": 4,
      "step": 0,
      "focus": "reagents",
      "subtitle": "试剂一句分清：释放剂 (LaCl₃) 抓干扰物 PO₄³⁻ 放 Ca；保护剂 (EDTA) 抱待测物 Ca；消电离剂 (CsCl) 供 e⁻ 压电离；物理干扰用标准加入法。",
      "spoken": "干扰试剂按对象分清：氯化镧释放剂专门抓走干扰物磷酸根放出钙；E D T A 保护剂专门抱紧待测物钙；氯化铯消电离剂大量供电子压制电离；黏度类物理干扰则靠标准加入法消除。",
      "start": 232.857,
      "end": 250.281,
      "duration": 17.424
    },
    {
      "id": "a5_c2",
      "sceneId": "a5_interference_trap",
      "sceneIndex": 4,
      "step": 1,
      "focus": "nacl_trap",
      "subtitle": "p.28 反转坑：纯 KCl 标曲测 NaCl 中微量 K，结果竟「偏高」！因纯标液里 K 自由电离致标曲偏矮，而样品中海量 Na 充当免费消电离剂护住了基态 K！",
      "spoken": "看第二十八页经典反转坑：用纯氯化钾标曲测氯化钠里的微量钾，结果居然偏高！因为纯标液里钾自由电离，标准曲线偏矮；而样品里海量钠电离释放电子，免费帮钾压回基态，吸光度偏高，一查矮标曲结果就偏高！",
      "start": 250.583,
      "end": 271.487,
      "duration": 20.904
    },
    {
      "id": "a5_c3",
      "sceneId": "a5_interference_trap",
      "sceneIndex": 4,
      "step": 2,
      "focus": "fix",
      "subtitle": "改进正解（p.28）：① 改用「标准加入法」；② 在纯 KCl 标准系列中补加等量 NaCl（基体匹配），或全员加入足量 CsCl 消电离剂！",
      "spoken": "破解方法很简单：直接改用标准加入法，或者在纯氯化钾标液中补加等量氯化钠做基体匹配，也可以统一加入足量氯化铯消电离剂。",
      "start": 271.789,
      "end": 284.269,
      "duration": 12.48
    },
    {
      "id": "a6_c1",
      "sceneId": "a6_four_atomic",
      "sceneIndex": 5,
      "step": 0,
      "focus": "afs",
      "subtitle": "原子荧光 AFS（p.41，90° 直角光路）：I_f = φ I₀ k₀ L = Kc！增大激发光强 I₀ 直接提灵敏度，氢化物 HG-AFS 称霸 Hg、As、Sb、Se！",
      "spoken": "收尾大一统！先补原子荧光 A F S：九十度直角光路，共振荧光强度 I 下标 f 等于法伊乘 I 零乘 k 零乘 L 等于 K c。提高激发光强就能直接拉高灵敏度，配合氢化物发生，测汞、砷、锑、硒又省又灵敏。",
      "start": 285.011,
      "end": 306.539,
      "duration": 21.528
    },
    {
      "id": "a6_c2",
      "sceneId": "a6_four_atomic",
      "sceneIndex": 5,
      "step": 1,
      "focus": "table",
      "subtitle": "四天王分工：AAS 基态吸收（火焰 RSD <1% 稳准）；AFS 光致荧光；ICP-AES 激发发射（多元素快但背景复杂）；ICP-MS 直接按质荷比 m/z 称重离子！",
      "spoken": "四位同台对比：原子吸收测基态吸收、选择性好精密度高；原子荧光专攻氢化物痕量元素；I C P 发射多元素同测但背景复杂；终极大佬 I C P 质谱干脆直接把等离子体离子按质荷比 m 比 z 称重！",
      "start": 306.841,
      "end": 325.849,
      "duration": 19.008
    },
    {
      "id": "a6_c3",
      "sceneId": "a6_four_atomic",
      "sceneIndex": 5,
      "step": 2,
      "focus": "icpms",
      "subtitle": "p.46 Ce 对比：ICP-AES 检出限 0.4 ng/mL，ICP-MS 仅 0.004 ng/mL（低 100 倍、可测同位素）！另记 AAS 特征浓度对应 A = 0.0044 (1% 吸收)。",
      "spoken": "看第四十六页铈元素实测：I C P 质谱谱线极简、背景极低，检出限零点零零四纳克每毫升，比 I C P 发射低一百倍，还能测同位素！再牢记特征浓度对应百分之一吸收、即零点零零四四，数值越小越灵敏。第四章全通关！",
      "start": 326.151,
      "end": 348.303,
      "duration": 22.152
    }
  ]
};
