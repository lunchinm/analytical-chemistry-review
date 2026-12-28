window.LESSON_DATA = {
  "id": "ch05-uvvis",
  "title": "共轭红移、四类跃迁、溶剂相反效应、误差谷底与 PDA 光路",
  "subtitle": "分析化学 I-2 · Ch5 紫外-可见吸收光谱法（原课件 p.4–73 直觉重构版）",
  "voice": "zh-CN-XiaoxiaoNeural",
  "sourceNote": "内容核验自课程原课件 Ch5 第 4–73 页与学习指导；互补色轮、溶剂极性能级对比与 U 型相对误差曲线均按原课件理论与算例精确核对绘制。",
  "backUrl": "ch05.html",
  "audioFile": "assets/lessons/ch05-uvvis/lesson.mp3",
  "totalDuration": 291.869,
  "scenes": [
    {
      "id": "u1_box_color",
      "chapter": "01 · 盒子变宽与互补色轮",
      "title": "共轭越长颜色越深？「盒子变宽」直觉与互补色轮",
      "kind": "box_color",
      "start": 0.0,
      "end": 53.498,
      "cues": [
        {
          "id": "u1_c1",
          "sceneId": "u1_box_color",
          "sceneIndex": 0,
          "step": 0,
          "focus": "box",
          "subtitle": "共轭红移的物理直觉「盒子变宽」：共轭 π 电子在更长势箱中活动，能级差 ΔE ∝ 1/L² 变窄，吸收峰一路向长波「红移」且「增色」！",
          "spoken": "先送你一个秒懂共轭红移的直觉——盒子变宽！共轭派电子像在盒子里跑的弹珠，双键越连越长、盒子越宽，能级间隔越窄，轻轻一脚低能长波光子就能激发，所以吸收峰一路红移而且吸收更强！",
          "start": 0.0,
          "end": 18.48,
          "duration": 18.48
        },
        {
          "id": "u1_c2",
          "sceneId": "u1_box_color",
          "sceneIndex": 0,
          "step": 1,
          "focus": "chain",
          "subtitle": "实测三级跳：乙烯 165 nm → 丁二烯 217 nm → 己三烯 258 nm（无色）；并四苯 460 nm（橙）、并五苯 580 nm（紫）踏进可见区显色！",
          "spoken": "看课件实测：乙烯一百六十五纳米，丁二烯两百一十七，己三烯两百五十八，还在紫外区所以无色；连成并四苯四百六十纳米、并五苯五百八十纳米，踏进可见光区就显出鲜艳颜色！",
          "start": 18.782,
          "end": 35.846,
          "duration": 17.064
        },
        {
          "id": "u1_c3",
          "sceneId": "u1_box_color",
          "sceneIndex": 0,
          "step": 2,
          "focus": "wheel",
          "subtitle": "物质呈现吸收光的「互补色」：CuSO₄ 吸黄光显蓝色，KMnO₄ 吸绿光显紫红！因叠加振-转子能级，UV-Vis 呈宽带状光谱。",
          "spoken": "物质显示的是吸收光在色轮正对面的互补色：硫酸铜吃掉黄光显蓝色，高锰酸钾吃掉绿光显紫红。加上分子叠加了密集振转子能级，紫外可见谱图总是宽宽的带状谱。",
          "start": 36.148,
          "end": 52.756,
          "duration": 16.608
        }
      ]
    },
    {
      "id": "u2_transitions_bands",
      "chapter": "02 · 四类跃迁与 R/K/B/E 四带",
      "title": "四条电子跃迁阶梯，一张卡秒辨 R / K / B / E 四大特征带",
      "kind": "transitions",
      "start": 53.498,
      "end": 115.18,
      "cues": [
        {
          "id": "u2_c1",
          "sceneId": "u2_transitions_bands",
          "sceneIndex": 1,
          "step": 0,
          "focus": "mo_diagram",
          "subtitle": "轨道阶梯 σ < π < n < π* < σ*；跃迁能量 σ→σ* (<170 nm) > n→σ* (150–250 nm) > π→π* (强 ε≈10⁴) > n→π* (弱 ε<100)。",
          "spoken": "分子轨道从底到顶排好队：西格玛、派、n、派星、西格玛星。跃迁能量依次递减：西格玛到西格玛星 和 n 到西格玛星 多在两百纳米以下；紫外可见真正的主战场是两百纳米以上的强吸收 派到派星 和弱吸收 n 到派星。",
          "start": 53.498,
          "end": 75.122,
          "duration": 21.624
        },
        {
          "id": "u2_c2",
          "sceneId": "u2_transitions_bands",
          "sceneIndex": 1,
          "step": 1,
          "focus": "rkbe",
          "subtitle": "四带速辨：R 带 = n→π* 弱带 (ε<100，丙酮 279)；K 带 = 共轭 π→π* 强带 (ε>10⁴)；B 带 = 苯环 230–270 nm 精细锯齿；E 带 = 苯环 180/200 nm 强带。",
          "spoken": "四类吸收带秒辨：R 带是 n 到派星 弱带，代表丙酮两百七十九纳米；K 带是共轭 派到派星 强带，定量最常用；B 带是苯环两百三十到两百七十纳米锯齿精细带；E 带是苯环两百纳米附近的两座强峰。",
          "start": 75.424,
          "end": 95.104,
          "duration": 19.68
        },
        {
          "id": "u2_c3",
          "sceneId": "u2_transitions_bands",
          "sceneIndex": 1,
          "step": 2,
          "focus": "traps",
          "subtitle": "三题眼：① 助色团 (—OH/—NH₂) p-π 共轭红移增色；② 环己烷/甲醇可作紫外溶剂，苯不宜！③ 无机定量选 CT 电荷转移 (ε>10⁴)，d-d 很弱。",
          "spoken": "记牢三个题眼：助色团接上生色团靠 p 派 共轭红移增色；环己烷和甲醇两百纳米以上透明是好溶剂，而苯带芳环绝对不宜当紫外溶剂；无机定量靠艾普西隆大于一万的电荷转移带，d d 跃迁太弱。",
          "start": 95.406,
          "end": 114.438,
          "duration": 19.032
        }
      ]
    },
    {
      "id": "u3_solvent_steric",
      "chapter": "03 · 溶剂相反效应与空间位阻",
      "title": "万年选择题坑：极性溶剂下 π→π* 红移 vs n→π* 蓝移！",
      "kind": "solvent",
      "start": 115.18,
      "end": 169.974,
      "cues": [
        {
          "id": "u3_c1",
          "sceneId": "u3_solvent_steric",
          "sceneIndex": 2,
          "step": 0,
          "focus": "pi_shift",
          "subtitle": "极性溶剂 ↑ 先看 π→π*（K 带）：激发态 π* 极性大于基态 π，被极性溶剂稳定拉低得更多 → 能级差 ΔE 变小 → 吸收峰「红移」！",
          "spoken": "消灭本章头号选择题坑！换极性大的溶剂时，先看 派到派星：激发态派星极性比基态更大，极性溶剂把它拉低得比基态更多，上下能级差变小，所以 派到派星 必定红移！",
          "start": 115.18,
          "end": 132.46,
          "duration": 17.28
        },
        {
          "id": "u3_c2",
          "sceneId": "u3_solvent_steric",
          "sceneIndex": 2,
          "step": 1,
          "focus": "n_shift",
          "subtitle": "再看 n→π*（R 带）：基态 n 孤对电子与极性溶剂形成氢键暴降，ΔE 反而变大 →「蓝移」（丙酮水中蓝移），且极性溶剂令精细结构消失！",
          "spoken": "而 n 到派星 彻底相反！基态孤对 n 电子跟水或乙醇形成氢键，能量被狠狠拽低一大截，激发后氢键瓦解，能级差反而变大，所以 n 到派星 必定蓝移！同时极性溶剂还会把苯环的精细锯齿糊成光滑峰。",
          "start": 132.762,
          "end": 153.186,
          "duration": 20.424
        },
        {
          "id": "u3_c3",
          "sceneId": "u3_solvent_steric",
          "sceneIndex": 2,
          "step": 2,
          "focus": "steric",
          "subtitle": "空间位阻效应（p.32）：邻位大基团或顺式异构体把共轭平面拧歪，破坏离域 →「蓝移 + 减色」！（反式共平面更好，λmax 更长、ε 更大）。",
          "spoken": "空间位阻也超常考：邻位大基团或顺式异构体把共轭骨架拧歪、破坏共平面性，立刻引起蓝移加减色！记住口诀：派大星红了，n 氢键蓝了，位阻拧歪蓝又暗。",
          "start": 153.488,
          "end": 169.232,
          "duration": 15.744
        }
      ]
    },
    {
      "id": "u4_beer_error",
      "chapter": "04 · 朗伯-比尔偏离与误差谷底",
      "title": "为什么吸光度不是越大越好？非单色光负偏离与 U 型误差谷底",
      "kind": "beer_error",
      "start": 169.974,
      "end": 230.961,
      "cues": [
        {
          "id": "u4_c1",
          "sceneId": "u4_beer_error",
          "sceneIndex": 3,
          "step": 0,
          "focus": "beer_calc",
          "subtitle": "A = −lg T = εbc。p.41 透光率平方坑：浓度或光程翻倍 → A 变 2A → T 变 T²！例：KMnO₄ 吸光 40% (T=0.6)，浓度加倍后 T' = 36%！",
          "spoken": "定量基石朗伯比尔定律 A 等于负 lg T 等于 ε b c。抓一个秒杀计算坑：高锰酸钾吸收百分之四十的光，透光率零点六，浓度翻倍后吸光度变两倍，透光率是零点六的平方等于百分之三十六！",
          "start": 169.974,
          "end": 188.478,
          "duration": 18.504
        },
        {
          "id": "u4_c2",
          "sceneId": "u4_beer_error",
          "sceneIndex": 3,
          "step": 1,
          "focus": "deviations",
          "subtitle": "偏离三因：① 非单色光 (ε₁≠ε₂) 数学必「负偏离」下弯 → 必选 λmax 峰顶 + 窄缝；② 化学离解/缔合正或负偏离；③ 杂散光与散射 (∝1/λ⁴)。",
          "spoken": "偏离三因记住：最常见是非单色光，只要带宽内吸光系数不等，数学上必然向横轴负偏离，所以必选 拉姆达 max 平坦峰顶加窄狭缝；化学离解缔合可能正偏或负偏；还有杂散光和与波长四次方成反比的散射。",
          "start": 188.78,
          "end": 209.204,
          "duration": 20.424
        },
        {
          "id": "u4_c3",
          "sceneId": "u4_beer_error",
          "sceneIndex": 3,
          "step": 2,
          "focus": "u_curve",
          "subtitle": "相对误差 Δc/c = 0.434 ΔT / (T lg T)：过稀 (T→1) 与过浓 (T→0) 误差均暴涨；理论谷底 T = 0.368、A = 0.434，实战安全区 A = 0.2–0.7！",
          "spoken": "看 U 型相对误差曲线：溶液太稀时 lg T 趋近零放大读数抖动，太浓时透光太弱淹没在暗噪声里。求导极小谷底恰好在透光率百分之三十六点八、吸光度零点四三四！实验务必控在零点二到零点七的安全区。",
          "start": 209.506,
          "end": 230.218,
          "duration": 20.712
        }
      ]
    },
    {
      "id": "u5_apps_instruments",
      "chapter": "05 · pKa / 多组分与双波长 / PDA",
      "title": "硬核实战三件套：测弱酸 pKa、Mn/Cr 联立与 PDA 先过样之谜",
      "kind": "apps",
      "start": 230.961,
      "end": 291.847,
      "cues": [
        {
          "id": "u5_c1",
          "sceneId": "u5_apps_instruments",
          "sceneIndex": 4,
          "step": 0,
          "focus": "pka",
          "subtitle": "测弱酸 pKa（p.68 甲基橙）：酸平台 A_HA=0.890、碱平台 A_A⁻=0.260，pH=3.41 时 A=0.552 → pKa = 3.41 + lg(0.292/0.338) = 3.35！",
          "spoken": "最后打包三道硬核实战！测弱酸 p K a 看六十八页甲基橙：强酸平台零点八九零，强碱平台零点二六零，中间 pH 三点四一测得零点五五二，按比例代公式精准算出 p K a 等于三点三五！",
          "start": 230.961,
          "end": 249.825,
          "duration": 18.864
        },
        {
          "id": "u5_c2",
          "sceneId": "u5_apps_instruments",
          "sceneIndex": 4,
          "step": 1,
          "focus": "multi",
          "subtitle": "多组分联立（p.71 钢样 Mn / Cr）：利用吸光度加和性在 440 / 545 nm 列方程组，解出 Mn 0.10%、Cr 0.24%（Cr₂O₇²⁻ 含 2 个 Cr 别忘 ×2！）。",
          "spoken": "多组分联立靠吸光度加和性：在四百四十和五百四十五纳米列二元方程组，解出高锰酸根和重铬酸根浓度。提醒大坑：一个重铬酸根含两个铬原子，换算质量分数千万别忘乘二！",
          "start": 250.127,
          "end": 267.839,
          "duration": 17.712
        },
        {
          "id": "u5_c3",
          "sceneId": "u5_apps_instruments",
          "sceneIndex": 4,
          "step": 2,
          "focus": "pda_dual",
          "subtitle": "双波长 ΔA=(ε₁−ε₂)bc 扣浑浊；PDA 先过样再分光（p.49 思考题）是为 100 ms 拍全谱（适动力学/HPLC），曝光极短不光解！紫外必用石英池！",
          "spoken": "再破第四十九页思考题：双波长靠两波长相减扣浑浊背景；光电二极管阵列 P D A 之所以先过样品再分光打到一千个像元上，是为了零点一秒极速拍完两百到九百纳米全谱，曝光极短根本来不及光解！紫外必用熔融石英池。第五章五幕通关！",
          "start": 268.141,
          "end": 291.325,
          "duration": 23.184
        }
      ]
    }
  ],
  "cues": [
    {
      "id": "u1_c1",
      "sceneId": "u1_box_color",
      "sceneIndex": 0,
      "step": 0,
      "focus": "box",
      "subtitle": "共轭红移的物理直觉「盒子变宽」：共轭 π 电子在更长势箱中活动，能级差 ΔE ∝ 1/L² 变窄，吸收峰一路向长波「红移」且「增色」！",
      "spoken": "先送你一个秒懂共轭红移的直觉——盒子变宽！共轭派电子像在盒子里跑的弹珠，双键越连越长、盒子越宽，能级间隔越窄，轻轻一脚低能长波光子就能激发，所以吸收峰一路红移而且吸收更强！",
      "start": 0.0,
      "end": 18.48,
      "duration": 18.48
    },
    {
      "id": "u1_c2",
      "sceneId": "u1_box_color",
      "sceneIndex": 0,
      "step": 1,
      "focus": "chain",
      "subtitle": "实测三级跳：乙烯 165 nm → 丁二烯 217 nm → 己三烯 258 nm（无色）；并四苯 460 nm（橙）、并五苯 580 nm（紫）踏进可见区显色！",
      "spoken": "看课件实测：乙烯一百六十五纳米，丁二烯两百一十七，己三烯两百五十八，还在紫外区所以无色；连成并四苯四百六十纳米、并五苯五百八十纳米，踏进可见光区就显出鲜艳颜色！",
      "start": 18.782,
      "end": 35.846,
      "duration": 17.064
    },
    {
      "id": "u1_c3",
      "sceneId": "u1_box_color",
      "sceneIndex": 0,
      "step": 2,
      "focus": "wheel",
      "subtitle": "物质呈现吸收光的「互补色」：CuSO₄ 吸黄光显蓝色，KMnO₄ 吸绿光显紫红！因叠加振-转子能级，UV-Vis 呈宽带状光谱。",
      "spoken": "物质显示的是吸收光在色轮正对面的互补色：硫酸铜吃掉黄光显蓝色，高锰酸钾吃掉绿光显紫红。加上分子叠加了密集振转子能级，紫外可见谱图总是宽宽的带状谱。",
      "start": 36.148,
      "end": 52.756,
      "duration": 16.608
    },
    {
      "id": "u2_c1",
      "sceneId": "u2_transitions_bands",
      "sceneIndex": 1,
      "step": 0,
      "focus": "mo_diagram",
      "subtitle": "轨道阶梯 σ < π < n < π* < σ*；跃迁能量 σ→σ* (<170 nm) > n→σ* (150–250 nm) > π→π* (强 ε≈10⁴) > n→π* (弱 ε<100)。",
      "spoken": "分子轨道从底到顶排好队：西格玛、派、n、派星、西格玛星。跃迁能量依次递减：西格玛到西格玛星 和 n 到西格玛星 多在两百纳米以下；紫外可见真正的主战场是两百纳米以上的强吸收 派到派星 和弱吸收 n 到派星。",
      "start": 53.498,
      "end": 75.122,
      "duration": 21.624
    },
    {
      "id": "u2_c2",
      "sceneId": "u2_transitions_bands",
      "sceneIndex": 1,
      "step": 1,
      "focus": "rkbe",
      "subtitle": "四带速辨：R 带 = n→π* 弱带 (ε<100，丙酮 279)；K 带 = 共轭 π→π* 强带 (ε>10⁴)；B 带 = 苯环 230–270 nm 精细锯齿；E 带 = 苯环 180/200 nm 强带。",
      "spoken": "四类吸收带秒辨：R 带是 n 到派星 弱带，代表丙酮两百七十九纳米；K 带是共轭 派到派星 强带，定量最常用；B 带是苯环两百三十到两百七十纳米锯齿精细带；E 带是苯环两百纳米附近的两座强峰。",
      "start": 75.424,
      "end": 95.104,
      "duration": 19.68
    },
    {
      "id": "u2_c3",
      "sceneId": "u2_transitions_bands",
      "sceneIndex": 1,
      "step": 2,
      "focus": "traps",
      "subtitle": "三题眼：① 助色团 (—OH/—NH₂) p-π 共轭红移增色；② 环己烷/甲醇可作紫外溶剂，苯不宜！③ 无机定量选 CT 电荷转移 (ε>10⁴)，d-d 很弱。",
      "spoken": "记牢三个题眼：助色团接上生色团靠 p 派 共轭红移增色；环己烷和甲醇两百纳米以上透明是好溶剂，而苯带芳环绝对不宜当紫外溶剂；无机定量靠艾普西隆大于一万的电荷转移带，d d 跃迁太弱。",
      "start": 95.406,
      "end": 114.438,
      "duration": 19.032
    },
    {
      "id": "u3_c1",
      "sceneId": "u3_solvent_steric",
      "sceneIndex": 2,
      "step": 0,
      "focus": "pi_shift",
      "subtitle": "极性溶剂 ↑ 先看 π→π*（K 带）：激发态 π* 极性大于基态 π，被极性溶剂稳定拉低得更多 → 能级差 ΔE 变小 → 吸收峰「红移」！",
      "spoken": "消灭本章头号选择题坑！换极性大的溶剂时，先看 派到派星：激发态派星极性比基态更大，极性溶剂把它拉低得比基态更多，上下能级差变小，所以 派到派星 必定红移！",
      "start": 115.18,
      "end": 132.46,
      "duration": 17.28
    },
    {
      "id": "u3_c2",
      "sceneId": "u3_solvent_steric",
      "sceneIndex": 2,
      "step": 1,
      "focus": "n_shift",
      "subtitle": "再看 n→π*（R 带）：基态 n 孤对电子与极性溶剂形成氢键暴降，ΔE 反而变大 →「蓝移」（丙酮水中蓝移），且极性溶剂令精细结构消失！",
      "spoken": "而 n 到派星 彻底相反！基态孤对 n 电子跟水或乙醇形成氢键，能量被狠狠拽低一大截，激发后氢键瓦解，能级差反而变大，所以 n 到派星 必定蓝移！同时极性溶剂还会把苯环的精细锯齿糊成光滑峰。",
      "start": 132.762,
      "end": 153.186,
      "duration": 20.424
    },
    {
      "id": "u3_c3",
      "sceneId": "u3_solvent_steric",
      "sceneIndex": 2,
      "step": 2,
      "focus": "steric",
      "subtitle": "空间位阻效应（p.32）：邻位大基团或顺式异构体把共轭平面拧歪，破坏离域 →「蓝移 + 减色」！（反式共平面更好，λmax 更长、ε 更大）。",
      "spoken": "空间位阻也超常考：邻位大基团或顺式异构体把共轭骨架拧歪、破坏共平面性，立刻引起蓝移加减色！记住口诀：派大星红了，n 氢键蓝了，位阻拧歪蓝又暗。",
      "start": 153.488,
      "end": 169.232,
      "duration": 15.744
    },
    {
      "id": "u4_c1",
      "sceneId": "u4_beer_error",
      "sceneIndex": 3,
      "step": 0,
      "focus": "beer_calc",
      "subtitle": "A = −lg T = εbc。p.41 透光率平方坑：浓度或光程翻倍 → A 变 2A → T 变 T²！例：KMnO₄ 吸光 40% (T=0.6)，浓度加倍后 T' = 36%！",
      "spoken": "定量基石朗伯比尔定律 A 等于负 lg T 等于 ε b c。抓一个秒杀计算坑：高锰酸钾吸收百分之四十的光，透光率零点六，浓度翻倍后吸光度变两倍，透光率是零点六的平方等于百分之三十六！",
      "start": 169.974,
      "end": 188.478,
      "duration": 18.504
    },
    {
      "id": "u4_c2",
      "sceneId": "u4_beer_error",
      "sceneIndex": 3,
      "step": 1,
      "focus": "deviations",
      "subtitle": "偏离三因：① 非单色光 (ε₁≠ε₂) 数学必「负偏离」下弯 → 必选 λmax 峰顶 + 窄缝；② 化学离解/缔合正或负偏离；③ 杂散光与散射 (∝1/λ⁴)。",
      "spoken": "偏离三因记住：最常见是非单色光，只要带宽内吸光系数不等，数学上必然向横轴负偏离，所以必选 拉姆达 max 平坦峰顶加窄狭缝；化学离解缔合可能正偏或负偏；还有杂散光和与波长四次方成反比的散射。",
      "start": 188.78,
      "end": 209.204,
      "duration": 20.424
    },
    {
      "id": "u4_c3",
      "sceneId": "u4_beer_error",
      "sceneIndex": 3,
      "step": 2,
      "focus": "u_curve",
      "subtitle": "相对误差 Δc/c = 0.434 ΔT / (T lg T)：过稀 (T→1) 与过浓 (T→0) 误差均暴涨；理论谷底 T = 0.368、A = 0.434，实战安全区 A = 0.2–0.7！",
      "spoken": "看 U 型相对误差曲线：溶液太稀时 lg T 趋近零放大读数抖动，太浓时透光太弱淹没在暗噪声里。求导极小谷底恰好在透光率百分之三十六点八、吸光度零点四三四！实验务必控在零点二到零点七的安全区。",
      "start": 209.506,
      "end": 230.218,
      "duration": 20.712
    },
    {
      "id": "u5_c1",
      "sceneId": "u5_apps_instruments",
      "sceneIndex": 4,
      "step": 0,
      "focus": "pka",
      "subtitle": "测弱酸 pKa（p.68 甲基橙）：酸平台 A_HA=0.890、碱平台 A_A⁻=0.260，pH=3.41 时 A=0.552 → pKa = 3.41 + lg(0.292/0.338) = 3.35！",
      "spoken": "最后打包三道硬核实战！测弱酸 p K a 看六十八页甲基橙：强酸平台零点八九零，强碱平台零点二六零，中间 pH 三点四一测得零点五五二，按比例代公式精准算出 p K a 等于三点三五！",
      "start": 230.961,
      "end": 249.825,
      "duration": 18.864
    },
    {
      "id": "u5_c2",
      "sceneId": "u5_apps_instruments",
      "sceneIndex": 4,
      "step": 1,
      "focus": "multi",
      "subtitle": "多组分联立（p.71 钢样 Mn / Cr）：利用吸光度加和性在 440 / 545 nm 列方程组，解出 Mn 0.10%、Cr 0.24%（Cr₂O₇²⁻ 含 2 个 Cr 别忘 ×2！）。",
      "spoken": "多组分联立靠吸光度加和性：在四百四十和五百四十五纳米列二元方程组，解出高锰酸根和重铬酸根浓度。提醒大坑：一个重铬酸根含两个铬原子，换算质量分数千万别忘乘二！",
      "start": 250.127,
      "end": 267.839,
      "duration": 17.712
    },
    {
      "id": "u5_c3",
      "sceneId": "u5_apps_instruments",
      "sceneIndex": 4,
      "step": 2,
      "focus": "pda_dual",
      "subtitle": "双波长 ΔA=(ε₁−ε₂)bc 扣浑浊；PDA 先过样再分光（p.49 思考题）是为 100 ms 拍全谱（适动力学/HPLC），曝光极短不光解！紫外必用石英池！",
      "spoken": "再破第四十九页思考题：双波长靠两波长相减扣浑浊背景；光电二极管阵列 P D A 之所以先过样品再分光打到一千个像元上，是为了零点一秒极速拍完两百到九百纳米全谱，曝光极短根本来不及光解！紫外必用熔融石英池。第五章五幕通关！",
      "start": 268.141,
      "end": 291.325,
      "duration": 23.184
    }
  ]
};
