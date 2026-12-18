import type { KnowledgePoint } from '../types';

export const KNOWLEDGE_PART_1: KnowledgePoint[] = [
  // =========================================================
  // Teacher 1: Phonetics & Phonology (4 KPs)
  // =========================================================
  {
    id: 'kp-t1-vowel',
    teacherId: 't1-phonetics',
    branchId: 'phonetics',
    titleEn: 'Cardinal Vowel System & Why [i] Marks the Highest Front Limit',
    titleZh: '基本元音系统与 [i] 作为前高极限参考点的原理',
    importance: 'core',
    sourceLabel: '考纲示例重点',
    oneLiner: '元音以气流无阻塞为界；Daniel Jones 以极限舌位标定 [i]，再高则产生摩擦转为辅音。',
    examTypes: ['简答题', '论述题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '01_语音学_02_元音系统_Vowel_System.pptx',
        slides: 'Slides 4, 6–13, 23–28',
        note: '元音定义、Daniel Jones (1917) 极限舌位与基本元音图、/i/ 共振峰数据',
      },
      {
        file: '01_语音学_01_辅音系统_Consonant_System.pptx',
        slides: 'Slide 4',
        note: '辅音“气流受阻”定义，界定元音与辅音的生理分界线',
      },
    ],
    pptCore: [
      {
        heading: '1. 元音的本质定义 (Vowel Definition)',
        en: 'A vowel is a sound in which the airflow is not obstructed in articulation (in contrast to consonants, where airflow is obstructed).',
        zh: '元音是发音时呼出气流在声道中不受阻塞的语音；相对地，辅音发音时气流受到阻塞。',
        slideRef: 'Vowel Slide 4 / Consonant Slide 4',
      },
      {
        heading: '2. 极限舌位思想与基本元音系统 (Vowel Limits & Cardinal Vowels)',
        en: 'Daniel Jones (1917) used articulatory "vowel limits" to anchor 8 Primary Cardinal Vowels ([i, e, ɛ, a, ɑ, ɔ, o, u]), with [i] set at the extreme front-close, unrounded corner.',
        zh: 'Daniel Jones（1917）依据“极限舌位思想”确定四个生理边界角点（前闭[i]、前开[a]、后开[ɑ]、后闭[u]）并等分出8个基本元音，其中 [i] 位于最前、最高、开口最小、不圆唇的极限参考点。',
        slideRef: 'Vowel Slides 6–13',
      },
      {
        heading: '3. 共振峰佐证 (Acoustic Formants)',
        en: 'Acoustically, /i/ exhibits a very low F1 (260 Hz, reflecting minimal mouth opening) and a very high F2 (2300 Hz, reflecting the furthest-front tongue body), contrasting with /a/ (F1 = 720 Hz) and /u/ (F1 = 300 Hz, F2 = 880 Hz).',
        zh: '声学上 /i/ 的第一共振峰 F1 极低（260 Hz，对应开口最小、舌位最高）、第二共振峰 F2 极高（2300 Hz，对应舌位最前），从声学-舌位图印证其左上角极限位置。',
        slideRef: 'Vowel Slides 23–28',
      },
    ],
    comparisonTable: {
      headers: ['基准参数', '[i]（前闭不圆唇极限）', '[a]（前开参考点）', '[ɑ]（后开参考点）', '[u]（后闭圆唇极限）'],
      rows: [
        ['舌位高低 / 开口度', '最高 / 开口最小 (Close)', '最低 / 开口最大 (Open)', '最低 / 开口最大 (Open)', '最高 / 开口最小 (Close)'],
        ['舌位前后 / 唇形', '最前 / 不圆唇', '前 / 不圆唇', '后 / 不圆唇', '最后 / 圆唇'],
        ['典型共振峰 (Slides 23–24)', 'F1=260Hz, F2=2300Hz', 'F1=720Hz, F2=1100Hz (/a/)', '高 F1 低元音区', 'F1=300Hz, F2=880Hz'],
      ],
    },
    supplement: [
      {
        heading: '核心推理：为什么在元音空间内 [i] 不能再“更高”？',
        content:
          '若舌前部在 [i] 的极限高度基础上继续抬升靠近硬腭，声道通道会变得过窄，气流通过窄缝将引发可听见的湍流摩擦或闭塞。一旦出现阻塞或摩擦，该音便违反了元音“airflow is not obstructed”的定义，越界转化为硬腭擦音（如 [ʝ] / [ç]）或近音（[j]）。因此 [i] 是维持“元音属性”的前高生理上限。',
      },
    ],
    examStrategy:
      '答题三步走：① 给出元音无阻定义 + Daniel Jones（1917）“极限舌位”理论；② 点破“舌位再高→声道窄缝摩擦→变成硬腭擦音/近音（辅音）”的生理上限因果；③ 补一句 /i/ 的 F1=260Hz, F2=2300Hz 声学极值拿满分。',
    relatedQuestionIds: ['q-t1-1'],
  },
  {
    id: 'kp-t1-consonant',
    teacherId: 't1-phonetics',
    branchId: 'phonetics',
    titleEn: 'Basic Dimensions of Consonants & the "Possible Consonant Space"',
    titleZh: '辅音描写的四大基本维度与“可能辅音空间”的矩阵构建',
    importance: 'core',
    sourceLabel: '考纲示例重点',
    oneLiner: '用部位（11）、方法（9）、清浊与气流机制正交构建 IPA 辅音矩阵，从而推演人类可能辅音空间。',
    examTypes: ['论述题', '简答题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '01_语音学_01_辅音系统_Consonant_System.pptx',
        slides: 'Slides 4–5, 7–25',
        note: '辅音定义、11 个发音部位、9 种发音方法、清浊对立及肺部/非肺部气流机制',
      },
    ],
    pptCore: [
      {
        heading: '1. 辅音定义与音节功能 (Definition & Syllable Function)',
        en: 'A consonant is a sound in which the airflow is obstructed in articulation, functioning as the syllable onset or coda around the vowel peak.',
        zh: '辅音是发音时呼出气流受阻的语音，在音节结构中承担节首（Onset）或节尾（Coda）功能。',
        slideRef: 'Slides 4–5',
      },
      {
        heading: '2. 维度一：11 个发音部位 (11 Places of Articulation)',
        en: 'Ordered along the vocal tract from lips to glottis: (1) Bilabial, (2) Labial-dental, (3) Dental, (4) Alveolar, (5) Post-alveolar, (6) Retroflex, (7) Palatal, (8) Velar, (9) Uvular, (10) Pharyngeal, (11) Glottal.',
        zh: '由外向内依次为 11 处：双唇 /p,b/、唇齿 /f,v/、齿间 /θ,ð/、齿龈 /t,d/、后齿龈 /tʃ,dʒ/、卷舌 /ɹ/、硬腭 /ʃ,ʒ/（及/c,ɟ/）、软腭 /k,g,ŋ/、小舌 /ʀ/、咽腔 /ћ/、声门 /h/。',
        slideRef: 'Slides 7–19',
      },
      {
        heading: '3. 维度二：9 种肺部发音方法 (9 Manners of Articulation)',
        en: 'Ordered by degree and mode of constriction: (1) Plosive, (2) Nasal, (3) Trill, (4) Flap, (5) Fricative, (6) Affricate, (7) Lateral fricative, (8) Approximant, (9) Lateral.',
        zh: '按阻塞程度依次为 9 类：塞音、鼻音、颤音、闪音 /ɾ/、擦音、塞擦音、边擦音 /ɬ,ɮ/、近音（无擦通音）与边音。',
        slideRef: 'Slides 20–23',
      },
      {
        heading: '4. 维度三、四：清浊对立与气流机制 (Voicing & Airstream)',
        en: 'Each Place × Manner cell pairs voiceless (left) vs. voiced (right) consonants, supplemented by non-pulmonic airstream mechanisms (clicks, implosives, ejectives).',
        zh: '在“部位 × 方法”每格内再分左清（voiceless）右浊（voiced），并在肺部气流外单列非肺部气流音（咂嘴音 Click、内爆音 Implosive、挤喉音 Ejective）。',
        slideRef: 'Slides 22–25',
      },
    ],
    comparisonTable: {
      headers: ['构建维度', '具体划分数量/类型', '矩阵定位作用'],
      rows: [
        ['1. 发音部位 Place', '11 个部位（Bilabial → Glottal）', '构成 IPA 表横轴：定位阻碍发生的口腔部位'],
        ['2. 发音方法 Manner', '9 种肺部方法（Plosive → Lateral）', '构成 IPA 表纵轴：规定气流受阻与释放方式'],
        ['3. 清浊 Voicing', 'Voiceless（左）vs Voiced（右）', '区分同一交点内声带是否振动'],
        ['4. 气流机制 Airstream', 'Pulmonic vs Non-pulmonic (Click/Implosive/Ejective)', '划定非肺部呼吸驱动的特殊辅音子空间'],
      ],
    },
    supplement: [
      {
        heading: '如何由此矩阵推演“人类可能辅音空间”？',
        content:
          '正交组合“部位 × 方法 × 清浊”生成了一个封闭的理论预测空间（Possible Consonant Space）。每种语言仅选用其中一部分（如英语 24 辅音）；灰白空白格一方面标示生理发音极限，另一方面能预见并描写跨语言罕见辅音（如麻窝羌语、日语与吴语中的清双唇擦音 /ɸ/、浊双唇擦音 /β/）。',
      },
    ],
    examStrategy:
      '不仅要背清 11 部位 + 9 方法 + 清浊 + 非肺部气流四维度，更要明确写出“横纵正交形成组合矩阵 → 具体语言是子集 → 空白格区分生理不可能与潜在可实现音（如 /ɸ, β/）”的推演逻辑。',
    relatedQuestionIds: ['q-t1-2'],
  },
  {
    id: 'kp-t1-acoustic',
    teacherId: 't1-phonetics',
    branchId: 'phonetics',
    titleEn: 'Acoustic System of Vowels (F1/F2 Formants) & Cross-Linguistic Vowel Inventories',
    titleZh: '元音声学共振峰系统（F1/F2）与跨语言元音数量分布',
    importance: 'high',
    sourceLabel: '课件核心延伸',
    oneLiner: '共振峰 F1 反比于舌高（正比于开口度），F2 正比于舌前伸度；人类语言元音数多在 3–15 之间。',
    examTypes: ['简答题', '论述题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '01_语音学_02_元音系统_Vowel_System.pptx',
        slides: 'Slides 2, 14–28',
        note: '3/4/5/6/7/12 元音系统实例（Maddieson 1984）、英汉 /ɑ:/ 对比及 F1/F2 共振峰测量',
      },
    ],
    pptCore: [
      {
        heading: '1. 元音最重要的声学参数：共振峰 (Formants F1 & F2)',
        en: 'Formants are the most crucial acoustic parameters of vowels: F1 corresponds inversely to tongue height (higher F1 = larger opening), while F2 corresponds to tongue frontness (higher F2 = more fronted).',
        zh: '共振峰（Formant）是描写元音的核心声学参数：F1 与舌位高低负相关（开口越大 F1 越高，/a/ 为 720 Hz vs /i/ 为 260 Hz）；F2 与舌位前后正相关（舌位越前 F2 越高，/i/ 为 2300 Hz vs /u/ 为 880 Hz）。',
        slideRef: 'Slides 23–28',
      },
      {
        heading: '2. 声学-舌位图的对应原理 (Acoustic–Articulatory Mapping)',
        en: 'Plotting F1 vertically (downward) and F2 horizontally (right-to-left) yields a triangle/quadrilateral closely mirroring Daniel Jones’s articulatory tongue-position chart.',
        zh: '将 F1（纵轴向下增大）与 F2（横轴向左增大）作图得到的“声学-舌位图”，与生理发音舌位图（[i]-[a]-[u] 三角/四边形）高度吻合，是语音合成与音色分析的依据。',
        slideRef: 'Slides 24–28',
      },
      {
        heading: '3. 跨语言元音数量分布规律 (Maddieson 1984 & 15-Vowel Cap)',
        en: 'Human vowel inventories range typically from 3 (Eskimo: i, a, u) and 5 (Spanish: i, e, a, o, u) to 7 (Chinese) and 12 (English), up to a maximum of 15 vowel positions (Norwegian and German).',
        zh: '跨语言对比（Slides 14–20）显示：元音常优先占据声学空间外缘角点以保持最大区别度，从爱斯基摩语（3 元音 i, a, u）、西班牙语（5）、汉语（7）到英语（12），人类语言元音最多占 15 个舌位（挪威语、德语）；且汉语“卡 a [A]”比英语“car /ɑ:/”舌位更靠前。',
        slideRef: 'Slides 14–20',
      },
    ],
    examStrategy:
      '如果教师 1 从《元音系统》第二大重点“声学系统（课件标注为难点）”出题，核心就是“F1 ↔ 开口度/舌高，F2 ↔ 前后伸”加 /i, a, u/ 典型频率值及声学空间如何解释不同语言（3/5/7/12 元音）的分布最大化原则。',
    relatedQuestionIds: ['q-t1-3'],
  },
  {
    id: 'kp-t1-ipa-func',
    teacherId: 't1-phonetics',
    branchId: 'phonetics',
    titleEn: 'Functions of the IPA Consonant Chart in Typology & Foreign Language Learning',
    titleZh: '国际音标辅音表的两大实践用途：语言研究与外语正音',
    importance: 'high',
    sourceLabel: '课件核心延伸',
    oneLiner: 'IPA 辅音表不仅用于描写方言/少数民族语罕见音位（如 /ɸ, β/），更可精准诊断二语发音偏误（[x] vs [h]）。',
    examTypes: ['简答题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '01_语音学_01_辅音系统_Consonant_System.pptx',
        slides: 'Slides 5, 26–31',
        note: '§4 国际音标辅音表用途：4.1 辅音研究（羌语/汉语990方言/日语 /ɸ, β/）、4.2 外语学习（拼音 <h> [x] vs 英语 [h]）',
      },
    ],
    pptCore: [
      {
        heading: '1. 用途一：方言与跨语言辅音田野描写 (Consonant Study, §4.1)',
        en: 'The IPA chart serves as a universal reference grid to document non-English phonemes across languages and dialects, such as bilabial fricatives /ɸ/ and /β/ in Mawo Qiang, Japanese (財布 /saiɸ/), and Chinese dialects (Shanghai, Jiangxi, Fujian, etc.).',
        zh: '作为跨语言统一参照系，精确定位母语之外的音位，如麻窝羌语、日语“財布 /sa i ɸ/”及中国音系数据库（990 个方言中上海、都昌、文昌等 16 处方言）中的清双唇擦音 /ɸ/ 与浊双唇擦音 /β/。',
        slideRef: 'Slides 27–29',
      },
      {
        heading: '2. 用途二：外语习得中的对比与纠音 (Foreign Language Learning, §4.2)',
        en: 'Superimposing a learner’s L1 and L2 consonant inventories on the same IPA grid diagnoses negative transfer—for example, Chinese learners substituting Mandarin velar fricative [x] (pinyin <h>, as in 喝水) for English glottal fricative [h] (as in Help!).',
        zh: '将母语与外语辅音并置在同一张 IPA 图上可快速锁定发音迁移误差：例如汉语拼音 <h>（“喝水”）是舌根后缩的软腭清擦音 [x]，而英语 <h>（“Help!”）是发音部位退至声门的声门清擦音 [h]。',
        slideRef: 'Slides 30–31',
      },
    ],
    examStrategy:
      '注意课件目录明确把“国际音标辅音表的用途”列为第 4 节独立板块（Slide 2 & Slides 26–31），答简答题时务必“跨语言描写（/ɸ, β/）+ 二语正音（[x] vs [h]）”两手齐抓。',
    relatedQuestionIds: ['q-t1-4'],
  },

  // =========================================================
  // Teacher 2: Historical-Comparative Linguistics (5 KPs)
  // =========================================================
  {
    id: 'kp-t2-correspondence',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    titleEn: 'Mere Similarity vs. Systematic Sound Correspondence',
    titleZh: '表面相似与系统语音对应的区分及亲属关系论证',
    importance: 'core',
    sourceLabel: '考纲示例重点',
    oneLiner: '任意性导致孤立表面相像不可靠（如 diēs ≠ day）；跨语可重复的规则对应才是共同祖语铁证。',
    examTypes: ['论述题', '简答题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '02_比较语言学_历史比较与重构_Chapter7.pdf',
        slides: 'Slides 5, 9–12, 18, 22',
        note: '7.2.2.1 观察阶段、Grimm’s Law 实例、Latin diēs ≠ English day 非同源反例',
      },
    ],
    pptCore: [
      {
        heading: '1. 表面相似的不可靠性 (Why Mere Similarity Fails)',
        en: 'Because linguistic signs are arbitrary, isolated phonetic look-alikes across languages can stem from coincidence or borrowing—and misleadingly resemble cognates, as with Latin diēs and English day (not cognates, since regular correspondence is Lat /d/ ↔ Eng /t/ as in duo ↔ two).',
        zh: '音义联系具有任意性，孤立词汇“长得像”可能是巧合或借词。Slide 18 给出经典反例：拉丁语 diēs 与英语 day 音义近似却并非同源词，因为真正的规则对应是拉丁语 /d/ ↔ 英语 /t/（如 duo ↔ two）。',
        slideRef: 'Slides 9, 18',
      },
      {
        heading: '2. 系统语音对应的证明力 (Evidential Force of Regular Correspondence)',
        en: 'A systematic sound correspondence is a replicable phoneme-to-phoneme alignment across numerous basic cognates (e.g., Italian /p/ ↔ English /f/ in piede/foot, pesce/fish, padre/father), explicable only by regular divergence from a shared proto-language.',
        zh: '系统对应是指成批基本核心词在相同语音环境下稳定复现的音段对齐（如 *p > f 贯穿 father/foot/fish 与拉丁、梵语、罗曼语），排除了巧合和随机借词，只能用“同源分化自同一祖语”来解释。',
        slideRef: 'Slides 9, 12, 22',
      },
    ],
    comparisonTable: {
      headers: ['语义', '梵语 Sanskrit', '拉丁语 Latin', '法语 French (罗曼语)', '英语 English (日耳曼语)', '对应规则'],
      rows: [
        ['父亲', 'pitā', 'pater', 'père', 'father', '*p- → Skt/Lat/Fr /p-/ ↔ Eng /f-/'],
        ['脚', 'pād-', 'pēs (pedis)', 'pied', 'foot', '*p- → /p-/ ↔ /f-/；*d → /t/'],
        ['鱼', '—', 'piscis', 'poisson', 'fish', '*p- → /p-/ ↔ /f-/'],
        ['三', 'tráyas', 'trēs', 'trois', 'three', '*t- → /t-/ ↔ /θ-/ (Grimm)'],
        ['兄弟', 'bhrātā', 'frāter', 'frère', 'brother', '*bh- → Skt /bh-/ ↔ Lat/Fr /f-/ ↔ Eng /b-/'],
      ],
    },
    examStrategy:
      '核心结构：区分定义 → 用任意性 + diēs/day 反例否定表面相似 → 用规律可复现 + 共同祖语论证系统对应 → 列出覆盖梵、拉、法、英四语的格林定律实证表。',
    relatedQuestionIds: ['q-t2-1'],
  },
  {
    id: 'kp-t2-reconstruction',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    titleEn: 'Comparative Reconstruction, the Asterisk (*), and Reconstructing "Father"',
    titleZh: '比较重构七步法、星号 (*) 意义与 *pətḗr 祖语推导',
    importance: 'core',
    sourceLabel: '考纲示例重点',
    oneLiner: '星号 (*) 标示理论推演的未见于文献之祖语；结合多数决与自然音变可由四语推出 *pətḗr / *ph₂tḗr。',
    examTypes: ['论述题', '简答题'],
    difficulty: '压轴难点',
    citations: [
      {
        file: '02_比较语言学_历史比较与重构_Chapter7.pdf',
        slides: 'Slides 14–16, 22',
        note: '星号形式 *p/*septm、Rask 三原则与比较法 7 步骤、Proto-Western-Romance 重构演练',
      },
    ],
    pptCore: [
      {
        heading: '1. 比较重构方法与星号 (*) 定义 (Method & Starred Forms)',
        en: 'Following Rask’s principles (inflections, systematic basic-word correspondences, lexical similarity), linguists align cognates, chart regular correspondences, and posit proto-sounds via majority rule and phonetic plausibility. An asterisk (*) indicates an unattested, hypothetically reconstructed ancestral form—not an actual ancient spelling.',
        zh: '依据 Rask（1814）三原则与七步法（确立同源→并列同义词→列对应表→拟定祖语音段与音系），通过“多数决”与“音变自然方向性”构拟祖语。星号（*）表明该词并非古代文献真实拼写，而是基于跨语言规则对应推导出的假定共同祖先形式。',
        slideRef: 'Slides 14–16',
      },
      {
        heading: '2. 课件原示：*p 与 Proto-Western-Romance 重构',
        en: 'Chapter 7 Slide 14 uses *p to represent the correspondence set for "father" (Sanskrit pitā, Latin pater, Greek patēr, English father, German Vater), and Slide 16 reconstructs *p and *pl from Portuguese/Spanish/Catalan/French.',
        zh: '课件 Slide 14 以 *p 统括 pitā/pater/patēr/father/Vater 词首对应集；Slide 16 演示如何从葡萄牙语 /ʃũbu/ 与西/加/法语 /pl-/ 构拟原始西罗曼语词首 *pl-。',
        slideRef: 'Slides 14, 16',
      },
    ],
    comparisonTable: {
      headers: ['音段位置', 'Latin pater', 'Sanskrit pitā', 'English father', 'French père', '构拟音段与演变规则'],
      rows: [
        ['词首辅音', 'p-', 'p-', 'f-', 'p-', '*p-（三语作 p，英语经格林定律 *p > f）'],
        ['第一元音', '-a-', '-i-', '-a-', '-e- (< a)', '*ə / *h₂（梵语作 i，欧美支作 a，法语前移为 e）'],
        ['词中辅音', '-t-', '-t-', '-ð- (th)', 'Ø（脱落）', '*-t-（英语 *t > θ 后浊化为 ð；法语元音间脱落）'],
        ['词尾音段', '-er', '-ā (主格脱落 r)', '-er [-ə]', '-re', '*-ēr（梵语主格单数脱落词尾 r）'],
      ],
    },
    supplement: [
      {
        heading: '考纲全词推导补全：Latin pater, Sanskrit pitā, English father, French père → *pətḗr / *ph₂tḗr',
        content:
          '由于 PPT Slide 14 仅写了 *p，完整回答考纲题需逐位推演四个音段（见上表）：词首定 *p-，首元音定 *ə/*h₂，词中定 *-t-（说明英语格林+维尔纳浊化及法语元音间 -t- 弱化脱落），词尾定 *-ēr，最终合并写作原始印欧语 *pətḗr（或喉音理论写法 *ph₂tḗr）。',
      },
    ],
    examStrategy:
      '既要写出 Slide 15 的比较法操作流程和 Slide 14 星号定义，又要展开 *pətḗr 四个音段的逐位音变推理，两者缺一不可。',
    relatedQuestionIds: ['q-t2-2'],
  },
  {
    id: 'kp-t2-soundlaws',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    titleEn: 'Grimm’s Law, Great Vowel Shift, Internal Reconstruction & Family-Tree vs. Wave Model',
    titleZh: '历史音变三大核心：格林定律、元音大推移、内部重构与谱系树/波浪模型',
    importance: 'high',
    sourceLabel: '课件核心延伸',
    oneLiner: '涵盖第一日耳曼辅音推移、英语长元音链移、无亲属语言时的内部重构，以及树形层级 vs 波浪接触模型互补。',
    examTypes: ['论述题', '简答题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '02_比较语言学_历史比较与重构_Chapter7.pdf',
        slides: 'Slides 12–13, 17–20',
        note: 'Grimm’s Law 三排演变表、Great English Vowel Shift、拉丁语内部重构与树/波浪模型',
      },
    ],
    pptCore: [
      {
        heading: '1. 格林定律与英语元音大推移 (Grimm’s Law & Great Vowel Shift)',
        en: 'Grimm’s Law (1822) captures three systematic consonant shifts in Proto-Germanic: voiceless stops → fricatives (p/t/k → f/θ/x), voiced stops → voiceless stops (b/d/g → p/t/k), and aspirated voiced stops → voiced stops (bh/dh/gh → b/d/g). The 15th-century Great English Vowel Shift raised long vowels (aː→ɛː→eː→iː; ɔː→oː→uː) and diphthongized top high vowels (iː→aɪ; uː→aʊ, e.g., /naːmə/→/neɪm/, /huːs/→/haʊs/).',
        zh: '格林定律（1822）揭示日耳曼语三排辅音系统推移（p/t/k→f/θ/x；b/d/g→p/t/k；bh/dh/gh→b/d/g）。15 世纪英语元音大推移推动长元音链式高化（/naːmə/→/neɪm/），顶部高元音复元音化（/huːs/→/haʊs/）。',
        slideRef: 'Slides 12–13',
      },
      {
        heading: '2. 内部重构 (Internal Reconstruction)',
        en: 'When a language has no known relatives, linguists infer earlier stages from internal morphophonemic "exceptions"—e.g., Latin perfects fīxī (< *figsī from figō) and nūpsī (< *nubsī from nūbō) reveal a rule devoicing voiced stops /b, g/ before voiceless /s/.',
        zh: '当语言无亲属语可资比较时，可从语言内部的形态音位“例外”倒推早期形式：如拉丁语完成时 fīxī（词根 fig-）与 nūpsī（词根 nūb-）证明拉丁语存在“浊塞音在清音 /s, t/ 前清化同化”规律。',
        slideRef: 'Slides 15, 17',
      },
      {
        heading: '3. 谱系树模型 vs. 波浪模型 (Family-Tree vs. Wave Model)',
        en: 'Schleicher’s Family-Tree Model clearly shows divergence hierarchy (e.g., Proto-Germanic → North/East/West) but assumes abrupt splits without further contact; Schmidt’s (1856) Wave Model represents continuous diffusion of sound changes via overlapping curves (isogloss-like waves) but cannot display chronological stages simultaneously. The two models complement each other.',
        zh: 'Schleicher 谱系树直观展现亲缘层级与分化早晚，但假定语言分裂后彻底断联；Schmidt（1856）波浪模型以扩散波纹刻画分化后的持续接触，但难以同时体现历时先后且绘制定量繁琐。两者“一讲层级、一讲接触”，互为补充。',
        slideRef: 'Slides 19–20',
      },
    ],
    examStrategy:
      '如果第 2 题不考重构 *pater，极可能考“比较语言学两个模型（Tree vs Wave）的优缺点对比”或“结合格林定律/拉丁内部重构说明历史音变规律”，此卡直接覆盖这两类备选大题。',
    relatedQuestionIds: ['q-t2-3'],
  },
  {
    id: 'kp-t2-typology',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    titleEn: 'Morphological Typology, English Analyticization & Implicational Universals',
    titleZh: '语言类型学：四类形态类型、英语分析化演变与蕴含共性',
    importance: 'high',
    sourceLabel: '课件核心延伸',
    oneLiner: '区分孤立/黏着/屈折/多式综合四型与古今英语分析化路径，掌握无限制共性与蕴含共性（Hawkins XI）。',
    examTypes: ['简答题', '论述题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '02_比较语言学_历史比较与重构_Chapter7.pdf',
        slides: 'Slides 23–42',
        note: '7.3 语言类型学：词序关联、形态分类、古今英语分析化对照、无限制 vs 蕴含共性四格表',
      },
    ],
    pptCore: [
      {
        heading: '1. 形态类型四分法 (Morphological Typology)',
        en: 'Languages are classified by word-internal structure into Isolating (no affixes, grammar by word order: Chinese, Vietnamese), Agglutinating (one affix per category, clean boundaries: Turkish, Japanese), Inflectional/Fusional (one affix fuses case/number/gender: Latin, Russian, German), and Polysynthetic (verb incorporates object: North American indigenous languages).',
        zh: '按词的形态结构分四型：孤立语（无词缀靠词序：现代汉语、越南语）、黏着语（一缀一义界限清晰：土耳其语、日语）、屈折语（一缀融合性数格多范畴：拉丁语、俄语）、多式综合语（动词与宾语并入一词）。',
        slideRef: 'Slide 28',
      },
      {
        heading: '2. 英语的“分析化”历时 Specimen (English Analyticization)',
        en: 'Old English (Se gōda mann gifeð þǣm wīfe bēc) relied on case/number/gender inflections allowing free word order; Modern English outsourced nearly all grammatical relations to fixed SVO word order and function words (articles, prepositions, auxiliaries, modals), leaving only plural -s and pronominal case (he/him/his).',
        zh: '古英语靠丰富屈折词尾标记主宾与格位，语序自由；现代英语词尾大幅脱落（仅余复数 -s 与代词 he/him/his），将语法功能全面外包给固定词序与虚词（冠词、介词、助动词），成为典型的“分析化倾向屈折语”。',
        slideRef: 'Slides 29–33',
      },
      {
        heading: '3. 无限制共性 vs. 蕴含共性 (Unrestricted vs. Implicational Universals)',
        en: 'Unrestricted universals apply to all languages uniformly (e.g., all languages distinguish vowels/consonants and nouns/verbs). Implicational universals express cross-parameter dependencies restricting possible combinations—e.g., Hawkins’ (1983) Universal XI: NDem → NRel (if demonstrative follows noun, relative clause follows noun, excluding the RelN + NDem cell).',
        zh: '无限制共性指全人类语言共有特征（均分元辅音与名动词）；蕴含共性则限定两个独立参数间的制约依存（现代类型学核心），如 Hawkins 共性 XI：`NDem → NRel`（指示词后置则关系从句必后置，如西班牙语），由此解释为何“关系从句前置 + 指示词后置（RelN + NDem）”在自然语言中几乎是空白缺口。',
        slideRef: 'Slides 34–41',
      },
    ],
    examStrategy:
      'Chapter 7 第二大板块（7.3 类型学）内容极为详实，尤其是“英语由综合转向分析化的机制”与“蕴含共性 NDem → NRel 逻辑四格表”是最标准的研究生简答/论述题材。',
    relatedQuestionIds: ['q-t2-4'],
  },
  {
    id: 'kp-t2-contrastive',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    titleEn: 'Contrastive Linguistics: Tertium Comparationis (TC) & English-Chinese Contrasts',
    titleZh: '对比语言学：对比基准（TC）、英汉意合/形合及礼貌原则冲突',
    importance: 'supplement',
    sourceLabel: '拓展深化',
    oneLiner: '以 Halliday 三大元功能确立对比基准 TC；把握汉语意合（parataxis）vs 英语形合（hypotaxis）及礼貌/合作原则排序差异。',
    examTypes: ['论述题', '实例分析'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '02_比较语言学_历史比较与重构_Chapter7.pdf',
        slides: 'Slides 54–99',
        note: '7.4 对比语言学：强弱假说、TC 与三大元功能、微/宏观对比及英汉篇章语用对比',
      },
    ],
    pptCore: [
      {
        heading: '1. 对比分析强弱假说与对比基准 (Strong/Weak CA & Tertium Comparationis)',
        en: 'Contrastive analysis shifted from predicting all L2 errors (strong hypothesis) to diagnosing observed errors (weak hypothesis). Reliable contrast requires a common yardstick—Tertium Comparationis (TC)—tested across Halliday’s three metafunctions: ideational, interpersonal, and textual (e.g., "吃了吗？" matches "How are you?" interpersonally, not "Have you eaten?").',
        zh: '对比分析从试图预测一切二语错误的“强假说”退守到解释已知偏误的“弱假说”。对比必须借助共同的对比基准（TC），并从概念、人际、语篇三大元功能检验等值（如“吃了吗？”概念上对应 eat，人际功能却等值于“How are you?”）。',
        slideRef: 'Slides 73–79',
      },
      {
        heading: '2. 篇章对比：汉语意合 vs. 英语形合 (Parataxis vs. Hypotaxis)',
        en: 'Chinese favors parataxis (juxtaposition, implicit logic, lexical repetition, subject ellipsis: "下雨了，不去了"), whereas English favors hypotaxis (explicit conjunctions, relative clauses, pronominal reference/substitution: "Because it is raining, we will not go").',
        zh: '在 Halliday & Hasan（1976）五种衔接手段上，汉语倾向意合（无连词并置、隐含逻辑、词汇复现与零主语），英语倾向形合（显性连词与从句、代词照应与替代），折射出螺旋综合型 vs 线性分析型思维模式。',
        slideRef: 'Slides 84, 92–98',
      },
      {
        heading: '3. 语用对比：合作原则 vs. 礼貌原则优先序',
        en: 'When Grice’s Cooperative Principle conflicts with Leech’s Politeness Principle, Chinese tends to prioritize politeness (sacrificing Quantity/Quality via indirect refusals and self-deprecating modesty), whereas English tends to preserve CP directness and soften face threats with modal expressions ("I’m afraid I can’t make it").',
        zh: '当交际出现利益或面子冲突时，汉语常让“礼貌原则”压倒数量/质量准则（婉拒“再说吧”、受赞谦辞“哪里哪里”）；英语倾向保留“合作原则”的直接度（直接致谢“Thank you.”或直言不能去），再用情态软化词“I’m afraid”补足礼貌。',
        slideRef: 'Slides 85–91',
      },
    ],
    examStrategy:
      'Chapter 7 后半部分（7.4 对比语言学）偏重翻译与话语分析，既可独立成题，也是回应英汉翻译/跨文化交际案例的绝佳理论资源。',
    relatedQuestionIds: ['q-t2-5'],
  },

  // =========================================================
  // Teacher 3: Computational Linguistics (4 KPs)
  // =========================================================
  {
    id: 'kp-t3-def',
    teacherId: 't3-computational',
    branchId: 'computational',
    titleEn: 'Definition of Computational Linguistics & Its Interdisciplinary Nature',
    titleZh: '计算语言学的定义、跨学科属性及与 NLP 的关系',
    importance: 'core',
    sourceLabel: '考纲示例重点',
    oneLiner: '兼具“自然语言计算建模”与“语言学问题的计算求解”双重使命，横跨文理认知十余学科。',
    examTypes: ['简答题', '论述题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '03_计算语言学_01_计算语言学导论_Chap12.pdf',
        slides: 'Pages 11–13',
        note: '§12.1.2 定义、支撑学科列表与 §12.1.3 CL vs NLP 关系',
      },
    ],
    pptCore: [
      {
        heading: '1. 权威定义 (Definition, Page 11)',
        en: 'Computational linguistics is an interdisciplinary field concerned with the computational modelling of natural language, as well as the study of appropriate computational approaches to linguistic questions.',
        zh: '计算语言学是一门关注自然语言的计算建模（computational modelling of natural language），以及研究针对语言学问题的恰当计算方法的交叉学科。',
        slideRef: 'Chap 12 Page 11',
      },
      {
        heading: '2. 为什么被称为交叉学科 (Interdisciplinary Network)',
        en: 'CL draws upon and contributes to linguistics, computer science, artificial intelligence, mathematics, logic, philosophy, cognitive science, cognitive psychology, psycholinguistics, anthropology, and neuroscience.',
        zh: '它既吸收又反哺多学科知识：语言学/人类学提供语法规则与语料标注，计算机/AI 提供算法与神经网络架构，数学/逻辑学提供概率统计与形式推理，认知科学/心理学/神经科学/哲学提供大脑加工机制与意义理论。',
        slideRef: 'Chap 12 Page 11',
      },
      {
        heading: '3. CL 与 NLP 的联系与区分 (CL vs. NLP, Page 13)',
        en: 'CL and NLP share the goal of enabling computers to understand and generate human language and are often used interchangeably; specifically, CL emphasizes understanding how human language works via computational models, whereas NLP focuses on engineering computational techniques to process language.',
        zh: '学术讨论中 CL 与 NLP 常可互换；细分而言，CL 偏重“通过计算模型探索人类语言如何运作（科学机理）”，NLP 偏重“应用计算技术使计算机高效处理语言（工程应用）”。',
        slideRef: 'Chap 12 Page 13',
      },
    ],
    examStrategy:
      '背下 Page 11 英文定义原句作首段，紧接着按“语言人文—数理逻辑—计算与认知神经”三组架构说明为何必须跨学科融合，再补一句 CL 与 NLP 侧重区分即十分饱满。',
    relatedQuestionIds: ['q-t3-1'],
  },
  {
    id: 'kp-t3-questions',
    teacherId: 't3-computational',
    branchId: 'computational',
    titleEn: 'Fundamental Questions of CL across Understanding, Generation & Application',
    titleZh: '计算语言学在“理解、生成、应用”三大层面试图解答的基本问题',
    importance: 'core',
    sourceLabel: '考纲示例重点',
    oneLiner: '紧扣 Chap 12 开篇三大发问：礼貌理解（语法 vs 真诚）、数据生成与防幻觉、真假新闻识别与行业系统。',
    examTypes: ['论述题', '简答题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '03_计算语言学_01_计算语言学导论_Chap12.pdf',
        slides: 'Pages 5–10, 14–15',
        note: '§12.1.1 三个核心导向问题与 §12.1.4 四类 CL/NLP 任务',
      },
      {
        file: '03_计算语言学_02_大语言模型导论_LLMs.pdf',
        slides: 'Pages 4, 37–40',
        note: 'NLU/NLG 定义与 G2LDetect 幻觉检测案例',
      },
    ],
    pptCore: [
      {
        heading: '1. 语言理解层面 (Language Understanding / NLU)',
        en: 'Foundational NLU spans phonetics (ASR), morphology (POS tagging/lemmatization), syntax (parsing), semantics (SRL/NER), and pragmatics (intent/commonsense). As §12.1.1 asks ("Can a computer understand politeness?"), a central question is whether AI can decode directness, positive/negative politeness, and FTAs—and distinguish grammatical politeness from genuine consideration.',
        zh: '基础理解覆盖语音识别→词法→句法→语义→语用意图五级解析。课件开篇追问“计算机能否理解礼貌？”（Pages 7–8）：模型如何识别直接/间接性、正负礼貌策略及面子威胁行为，并区分“语法形式礼貌”与“真诚体贴”？',
        slideRef: 'Chap 12 Pages 7–8, 14',
      },
      {
        heading: '2. 语言生成层面 (Language Generation / NLG)',
        en: 'Beyond speech synthesis, §12.1.1 asks ("Can a computer turn data into a human-readable explanation?") how systems verbalize structured data (e.g., weather metrics) with factual consistency—preserving numbers without unsupported assumptions, correlation-causation confusion, or hallucinations (addressed by methods like G2LDetect).',
        zh: '生成层面探索如何把非语言结构化数据或意图转化为流畅文本与语音（语音合成）。核心科学问题是“事实一致性与抑制幻觉”（Pages 9–10）：能否精准保留数值、不做无依据臆测、不混因果与相关、不捏造原文不存在的信息（对应 G2LDetect 幻觉检测）。',
        slideRef: 'Chap 12 Pages 9–10 / LLMs Pages 37–40',
      },
      {
        heading: '3. 语言应用层面 (Language Application)',
        en: 'Applied CL investigates how linguistic features serve real-world tasks—e.g., "Can AI distinguish fake news from real news?" via emotional vocabulary, exaggeration, certainty cues, and sentiment—alongside corpus/knowledge-base development, MT, QA, IR, summarization, chatbots, and domain systems (digital libraries, e-government, education).',
        zh: '应用层面探究语言特征如何赋能现实社会任务，如“AI 能否甄别真假新闻”（Pages 5–6：分析情绪词汇、夸张修辞、确定性标记与情感倾向揭示信息操控），并涵盖语料库建设、机器翻译、自动问答、信息检索、情感分析与智慧教育等应用系统（Page 15）。',
        slideRef: 'Chap 12 Pages 5–6, 15',
      },
    ],
    examStrategy:
      '作答务必亮出李宪博老师 Chap 12 开篇（Pages 5–10）的三个原装研究问题实例（礼貌识别、气象数据解释与防幻觉、假新闻检测），再结合 Page 14–15 的基础与工程任务展开。',
    relatedQuestionIds: ['q-t3-2'],
  },
  {
    id: 'kp-t3-approaches',
    teacherId: 't3-computational',
    branchId: 'computational',
    titleEn: 'Four Main Approaches of CL/NLP: Rule-Based, Statistical, Transformer & LLMs',
    titleZh: '计算语言学四代技术范式：规则/PCFG、统计、Transformer 与大模型对齐',
    importance: 'high',
    sourceLabel: '课件核心延伸',
    oneLiner: '梳理手写规则(PCFG) → 统计向量(TF-IDF/N-gram/NB) → 神经网络(Firth分布与Q/K/V注意力) → LLM(SFT/RM/PPO)的演进逻辑。',
    examTypes: ['论述题', '简答题'],
    difficulty: '压轴难点',
    citations: [
      {
        file: '03_计算语言学_01_计算语言学导论_Chap12.pdf',
        slides: 'Pages 17, 33–78',
        note: '四阶段历史演进、PCFG 歧义消解、TF-IDF/K-Means/Naive Bayes 及 Transformer Q/K/V 逐层消歧实例',
      },
      {
        file: '03_计算语言学_02_大语言模型导论_LLMs.pdf',
        slides: 'Pages 8–27',
        note: 'N-gram 缺陷、Pre-train/Fine-tune vs ICL/MaaS、SFT→Reward Model→PPO 构建三阶段',
      },
    ],
    pptCore: [
      {
        heading: '1. 规则与统计范式 (Rule-Based PCFG & Statistical NLP)',
        en: 'Rule-based models use expert grammars and PCFGs to rank parse trees (e.g., "Book the flight through Houston"). Statistical NLP converts texts via TF-IDF, clusters via K-Means, classifies via Naive Bayes, or predicts via N-grams—yet N-grams suffer from fixed context windows n, exponential data sparsity, and discrete representation ignoring word similarity.',
        zh: '早期规则模型用形式语法与 PCFG 概率树消解句法歧义；统计革命引入 TF-IDF 向量化、K-Means 聚类、朴素贝叶斯与 N-gram 模型，但 N-gram 受限于历史窗口长度 n、参数爆炸稀疏及离散符号忽略词义相似性（LLMs Page 11）。',
        slideRef: 'Chap 12 Pages 47–66 / LLMs Page 11',
      },
      {
        heading: '2. 深度学习与 Transformer 自注意力 (Deep Learning & Q/K/V)',
        en: 'Inspired by Firth (1957) ("You shall know a word by the company it keeps"), neural models encode words as dense vectors. In Transformers, Input Embeddings + Positional Encodings feed Query (Q), Key (K), and Value (V) self-attention—amplifying contextual differentiation layer by layer (e.g., separating fruit "apple", "Apple iPhone", and friend "Apple" in semantic space).',
        zh: '基于 Firth 分布式语义观，深度网络将词表征为稠密向量。Transformer 通过位置编码与 Q/K/V 自注意力计算（Query 找什么、Key 有何特征、Value 提供信息），逐层放大上下文差异，使同一篇话中的水果 apple、Apple iPhone 与人名 Apple 在语义空间逐渐分离。',
        slideRef: 'Chap 12 Pages 40–41, 67–77',
      },
      {
        heading: '3. 大语言模型三步对齐流程 (LLM Construction: SFT → RM → PPO)',
        en: 'Modern generative LLMs (e.g., GPT-3/4, DeepSeek-R1) shift from task-specific fine-tuning to In-Context Learning (ICL) and alignment via (1) Supervised Fine-Tuning (SFT) for intent and format, (2) Reward Model (RM) ranking human preferences/safety, and (3) Proximal Policy Optimization (PPO) reinforcement learning.',
        zh: '大规模预训练模型以提示工程与上下文学习（ICL）取代逐任务微调，并通过三阶段对齐构建对话能力：① SFT（有监督微调塑造回答习惯与意图理解）→ ② RM（人工偏好排序训练奖励模型）→ ③ PPO（强化学习自主迭代优化）。',
        slideRef: 'LLMs Pages 16–27',
      },
    ],
    examStrategy:
      'Chap 12 全书近半篇幅在讲 §12.3 四类方法（尤其 PCFG、TF-IDF 和 Transformer 用 Q/K/V 消歧三个 apple）。若教师 3 另一道候选考题考“技术方法或大模型原理”，此卡内容完全对应课件原文。',
    relatedQuestionIds: ['q-t3-3'],
  },
  {
    id: 'kp-t3-llm',
    teacherId: 't3-computational',
    branchId: 'computational',
    titleEn: 'Why NLP Relies on Linguistics & Three Big Questions in the LLM Era',
    titleZh: '大模型时代 NLP 为何依然依赖语言学，以及三大元理论追问',
    importance: 'supplement',
    sourceLabel: '拓展深化',
    oneLiner: '归纳 NLP 依赖语言学的五大支撑维度，以及概率 vs 语言能力、语言使用者边界与“什么是意义”三大哲学追问。',
    examTypes: ['论述题', '简答题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '03_计算语言学_02_大语言模型导论_LLMs.pdf',
        slides: 'Pages 30–35, 45–48',
        note: '§IV NLP RELIES on Linguistics 五条核心论据 & §V Big Questions in LLM and Linguistics',
      },
    ],
    pptCore: [
      {
        heading: '1. 为何大模型时代 NLP 依然依赖语言学 (5 Pillars, Pages 31–35)',
        en: 'Even in the LLM era, NLP depends on linguistics for: (1) Resources (curated lexicons/corpora capturing dialect, genre, style and gold system annotations), (2) Evaluation (designing human benchmarks and diagnosing phenomena like anaphora), (3) Low-resource settings (inductive linguistic biases for Swahili/Arapaho), (4) Interpretability (metalanguage to probe black-box LLMs), and (5) Core scholarly study (parsing, entailment, endangered language documentation).',
        zh: '五大不可替代支柱：① 资源建设（兼顾方言/体裁的词典语料与金标标注）；② 评测设计（质检自动指标、定位回指等语言难点）；③ 低资源语言（为数据匮乏语言提供结构归纳偏置）；④ 可解释性（提供剖析黑盒模型的元语言）；⑤ 语言学本体使命（句法分析、文本蕴涵与濒危语言抢救记录）。',
        slideRef: 'LLMs Pages 31–35',
      },
      {
        heading: '2. LLM 向语言学提出的三大元问题 (Big Questions, Pages 46–48)',
        en: '(1) Is linguistic knowledge reducible to P(Word|History)? Probability aligns closer to performance than Chomsky’s competence. (2) Do LLMs redefine "language user"? Disembodied LLMs without social life or acquisition history still simulate registers and pragmatics. (3) What is meaning? Beyond referentialism, ideationalism, and use theory, do distributional vectors capture meaning itself or merely its shadow?',
        zh: '三大根本追问：① 语言知识能否还原为概率分布？（概率模型更贴近“语言行为”而非“语言能力”）；② 无肉身、无社会经历的 LLM 是否改写了“语言使用者”定义？③ 仅靠向量空间共现统计完成语义任务的 LLM，捕捉到的究竟是“意义本身”还是“意义的影子”？',
        slideRef: 'LLMs Pages 46–48',
      },
    ],
    examStrategy:
      '适合作为解答“CL 跨学科性”或单独探讨“AI/LLM 与语言学理论关系”的满分加分材料。',
    relatedQuestionIds: ['q-t3-4'],
  },

  // =========================================================
  // Teacher 4: Applied Linguistics / SLA (4 KPs)
  // =========================================================
  {
    id: 'kp-t4-id',
    teacherId: 't4-sla',
    branchId: 'sla',
    titleEn: 'Individual Differences in SLA: Three Families & Trainable Traits',
    titleZh: '二语习得个体差异三大类别与“可塑特质” 150 词短文策略',
    importance: 'core',
    sourceLabel: '考纲示例重点',
    oneLiner: '精准掌握情感/性格/认知与传记三大家族分类，重点围绕高可塑性特质结合 SLA 机制写 150 词个人论述。',
    examTypes: ['150词短文', '简答题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '04_应用语言学_02_情境中的学习者_SLA_Session2.pptx',
        slides: 'Slides 18–21, 23–24',
        note: 'Individual Differences 三大家族分类、“What can be changed?” 及增强 SLA 的干预杠杆',
      },
      {
        file: '04_应用语言学_01_二语习得内在机制_SLA_Session1.pptx',
        slides: 'Slides 21–29',
        note: 'Noticing、Controlled→Automatic 自动化加工',
      },
    ],
    pptCore: [
      {
        heading: '1. 个体差异三大类别 (Three Families, Session 2 Slide 19)',
        en: 'Learner traits explaining variable rate, route, and final level divide into: (1) Affective (motivation, attitude, confidence, self-concept), (2) Personality (extroversion, anxiety, risk-taking, field independence), and (3) Cognitive/Biographical (strategies, working memory, aptitude; age, gender).',
        zh: '相同输入产生不同学习结果的三大个体差异家族：① 情感类（动机、态度、自信心、自我概念）；② 性格类（外向性、焦虑、冒险意愿、场独立性）；③ 认知与传记类（学习策略、工作记忆、语言学能；年龄与性别）。',
        slideRef: 'Session 2 Slide 19',
      },
      {
        heading: '2. 哪些特质是可改变、可训练的脚手架？(Trainable Scaffolds)',
        en: 'Unlike fixed traits (age, aptitude), anxiety, risk-taking, self-concept, and learning strategies can be intentionally trained—directly unlocking Output, Interaction (negotiation/recasts), Noticing, and Automaticity.',
        zh: '年龄与学能难以人为改变，而**降低外语焦虑、提升冒险意愿、重塑积极自我概念及优化元认知策略**属于高度可塑的特质；改善它们能直接推动输出（Swain）、意义协商（Long）与受控到自动加工转化。',
        slideRef: 'Session 2 Slides 19, 24',
      },
    ],
    comparisonTable: {
      headers: ['差异类别', '课件原列具体特质', '可塑性', '推荐写入 150 词短文的理论机制关联'],
      rows: [
        ['Affective 情感类', 'motivation, attitude, confidence, self-concept', '高', '打破“我不适合学语言”消极自我概念，增加主动练习频次'],
        ['Personality 性格类', 'extroversion, anxiety, risk-taking, field independence', '中高', '降焦虑+敢冒险 → 激活 Output（发现缺口）与 Interaction（获 recast 纠偏）'],
        ['Cognitive / Bio 认知传记', 'strategies, working memory, aptitude; age, gender', '策略高 / 生理不可逆', '用策略（主动标注、预留计划时间）突破工作记忆容量限制'],
      ],
    },
    examStrategy:
      '写 150 词英文短文黄金四句式：① 第一句亮明所选特质（如 reducing anxiety / increasing risk-taking）；② 第二句结合研究生读强说弱现状说明痛点；③ 三、四句分别挂钩 Output / Interaction (recast) / Automaticity 等课内理论；④ 控制在 140–165 词之间，不堆废话。',
    relatedQuestionIds: ['q-t4-1'],
  },
  {
    id: 'kp-t4-ug',
    teacherId: 't4-sla',
    branchId: 'sla',
    titleEn: 'Universal Grammar (Principles & Parameters) & Adult L2 Accessibility Hypotheses',
    titleZh: '普遍语法（原则与参数）及成人二语习得“四类可及性假说”',
    importance: 'core',
    sourceLabel: '考纲示例重点',
    oneLiner: '先厘清“刺激贫乏”、原则（结构依赖）与参数（中心语参数），再客观站队辩护 Full/No/Indirect/Partial 之一。',
    examTypes: ['150词短文', '论述题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '04_应用语言学_01_二语习得内在机制_SLA_Session1.pptx',
        slides: 'Slides 4–15 (pp. 430–434)',
        note: 'Interlanguage、Poverty of the Stimulus、结构依赖、中心语参数与 UG 四大假说',
      },
      {
        file: '04_应用语言学_02_情境中的学习者_SLA_Session2.pptx',
        slides: 'Slides 20–21',
        note: '关键期论证：语音极度敏感，成人语法并非注定失败',
      },
    ],
    pptCore: [
      {
        heading: '1. UG 逻辑问题、原则与参数 (Poverty of Stimulus, Principles & Parameters)',
        en: 'Because input is impoverished and rarely corrected ("Poverty of the Stimulus"), Chomsky posits an innate biological blueprint—Universal Grammar—comprising universal Principles needing no learning (e.g., structure-dependency in "Is [the man who is tall] a basketball player?") and two-way Parameters triggered by input (e.g., Head Parameter: English head-first, Japanese head-last, Chinese mixed VP head-first / NP head-last).',
        zh: '面对零碎输入（刺激贫乏论证），UG 提供先天蓝图：全人类通用且无需学习的**原则（Principles，如结构依赖）**，以及靠输入触发拨动的两向开关**参数（Parameters，如汉语动词短语头前而名词短语头后）**。',
        slideRef: 'Session 1 Slides 5–12',
      },
      {
        heading: '2. 成人 L2 对 UG 可及性的四种假说 (Four Hypotheses, Slide 15)',
        en: '(1) Full Access: UG remains intact and L2 parameters can be reset. (2) No Access: UG shuts off after childhood; adults rely on L1 and general problem-solving. (3) Indirect Access: Adults access UG only through L1 parameter settings. (4) Partial Access: Some UG principles still work while certain L2 parameters are frozen.',
        zh: '学界分歧在于成人学习者：① Full Access（完全可及，可重设 L2 参数）；② No Access（完全不可及，仅靠 L1 与一般认知解题）；③ Indirect Access（仅经由 L1 已设参数间接接触）；④ Partial Access（原则仍运作，部分参数已冻结）。',
        slideRef: 'Session 1 Slides 13–15',
      },
    ],
    comparisonTable: {
      headers: ['假说立场', '核心主张', '主要支持依据（可用于写 150 词短文）'],
      rows: [
        ['Full Access', 'UG 完好，参数可重新拨动', '成人可掌握 L1 所没有的 L2 句法特征与结构依赖，存在近母语语法习得者'],
        ['No Access', 'UG 失效，退化为一般认知学习', '成人需显性教学、普遍停滞于中介语并出现广泛化石化（fossilization）'],
        ['Indirect Access', '只继承 L1 既定选项', '解释了顽固的母语迁移特征（如汉语头后名词特征迁移）'],
        ['Partial Access (推荐)', '普遍原则仍在，部分参数冻结', '最平衡：既承认成人语法并未注定失败（Session 2 Slide 21），又正视局部石化与关键期约束'],
      ],
    },
    examStrategy:
      '推荐在 150 词作答中选用 **Partial Access（部分可及）**作为最容易站稳脚跟的立场：先用一个正例（成人能习得 L1 不存在的英语 head-first 关系从句、遵守结构依赖）反驳 No/Indirect Access，再以一个反例（局部形态石化与关键期效应）修正 Full Access 的绝对化。',
    relatedQuestionIds: ['q-t4-2'],
  },
  {
    id: 'kp-t4-internal',
    teacherId: 't4-sla',
    branchId: 'sla',
    titleEn: 'Connectionism ("Grammar Leaks") & Information-Processing Approach in SLA',
    titleZh: '二语内在机制另两大学派：联结主义（语法渗漏）与信息加工（化石化/U形/注意）',
    importance: 'high',
    sourceLabel: '课件核心延伸',
    oneLiner: '理解联结主义的概率网络、“语法渗漏”，以及信息加工中的受控→自动、化石化、U形曲线与 Schmidt 注意门槛。',
    examTypes: ['论述题', '简答题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '04_应用语言学_01_二语习得内在机制_SLA_Session1.pptx',
        slides: 'Slides 5, 16–32',
        note: 'Interlanguage (Selinker 1972)、Connectionism、Controlled/Automatic、Fossilization、U-shaped curve、Noticing & Chunks',
      },
    ],
    pptCore: [
      {
        heading: '1. 联结主义视角与“语法渗漏” (Connectionism & Grammar Leaks)',
        en: 'Connectionism views language learning not as storing rules, but as strengthening probabilistic associations among nodes through frequency and repetition. Because rules cover most—but not all—data (e.g., plural -s works for cats/buses/photos but fails on children/sheep/mice), "grammar leaks," making contextual exposure essential.',
        zh: '联结主义主张大脑通过高频接触强化节点联结权重而非存储硬规则；所谓“规则”只是输出结果的统计描述（如复数 -s 对多数词成立却漏掉 children/sheep/mice，即“grammar leaks”），必须靠语境补漏。',
        slideRef: 'Session 1 Slides 16–19',
      },
      {
        heading: '2. 信息加工、自动化与化石化 (Information Processing & Fossilization)',
        en: 'As a limited-capacity processor (Shiffrin & Schneider 1977), the mind moves from effortful Controlled processing to effortless Automatic processing via practice. However, when a non-native form (e.g., "She work") becomes automatic, the learner stops attending to it—causing Fossilization ("the price of fluency").',
        zh: '人脑注意力容量有限，技能习得即通过练习把慢速耗能的**受控加工（Controlled）**转化为快速无意识的**自动加工（Automatic）**。但若非地道形式过早自动化，学习者便不再关注它，导致**化石化（Fossilization）**——即“流利度的代价”。',
        slideRef: 'Session 1 Slides 20–23',
      },
      {
        heading: '3. U 形发展曲线、注意门槛与语块 (U-Shaped Curve, Noticing & Chunks)',
        en: 'The U-shaped pattern (went → goed → went) shows that Stage-2 overgeneralization is cognitive restructuring rather than regression. Input becomes intake only through Noticing (Schmidt’s 6 factors: frequency, salience, instruction, task demands vs. individual differences and readiness), while chunks buy fluency now and rules buy creativity later.',
        zh: 'U形曲线（went→goed→went）证明第二阶段规则泛化偏误实质是体系重构的进步；注意（Noticing）是输入转化为内化的唯一大门（教学可通过提高频率、凸显度 salience 与显性指导调控）；语块（chunks）换取即时流利，规则换取后续创造力。',
        slideRef: 'Session 1 Slides 24–32',
      },
    ],
    examStrategy:
      '如果教师 4 不止考 150 词短文或另抽其他机制大题，Session 1 下半部分的“联结主义 vs 信息加工（尤其 Fossilization 与 Noticing）”是重中之重。',
    relatedQuestionIds: ['q-t4-3'],
  },
  {
    id: 'kp-t4-context',
    teacherId: 't4-sla',
    branchId: 'sla',
    titleEn: 'L1 Transfer (Psychotypology), Input–Interaction–Output & Critical Period',
    titleZh: '母语迁移心理类型学、输入–互动–输出三假说与关键期实证共识',
    importance: 'high',
    sourceLabel: '课件核心延伸',
    oneLiner: '理解“输入是燃料、互动是引擎、输出是路测”，以及关键期“仅语音最受限、语法词汇非绝境”的实证结论。',
    examTypes: ['简答题', '论述题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '04_应用语言学_02_情境中的学习者_SLA_Session2.pptx',
        slides: 'Slides 5–17, 20–21, 23',
        note: 'Contrastive Analysis→Creative Construction→Psychotypology、Krashen/Long/Swain 三假说与年龄实证',
      },
    ],
    pptCore: [
      {
        heading: '1. 母语迁移的钟摆与心理类型学 (L1 Transfer & Psychotypology)',
        en: 'Transfer swung from 1950s Contrastive Analysis to 1960s Creative Construction, and returned in the 1980s as filtered by Psychotypology (learners’ perceived L1–L2 distance and L1 structural constraints)—operating bidirectionally (L2 also affects L1).',
        zh: '迁移研究经历“对比分析全盛→创造性建构否定→80年代后回归”：学习者并非机械搬运母语，而是依据“心理类型学”（感知到的语言距离与母语结构约束，如汉语无冠词）有选择地双向迁移。',
        slideRef: 'Session 2 Slides 5–10',
      },
      {
        heading: '2. 输入、互动与输出三假说 (Input, Interaction, Output)',
        en: 'Krashen’s Input Hypothesis (i+1) is necessary but insufficient because comprehension can bypass syntax. Long’s (1996) Interaction Hypothesis connects input to processing via negotiation for meaning (confirmation check, clarification request, recast). Swain’s Output Hypothesis argues that producing forces grammatical processing, triggers noticing the gap, and tests hypotheses ("Input is fuel; interaction is engine; output is road test").',
        zh: 'Krashen 的可理解输入（i+1）是必要非充分条件（看懂剧情可绕过语法）；Long（1996）强调通过确认核实、澄清请求与重铸（recast）进行意义协商以提供负证据；Swain 指出输出逼迫学习者进行全套句法决策并发现知识缺口。',
        slideRef: 'Session 2 Slides 11–17',
      },
      {
        heading: '3. Lenneberg 关键期与实证修正 (Age & Plasticity Consensus)',
        en: 'Lenneberg claimed plasticity loss at puberty closes native-like attainment, yet empirical SLA shows older learners start faster and can attain high grammar/vocabulary—making pronunciation (accent) the only genuinely age-sensitive consensus.',
        zh: 'Lenneberg 提出青春期大脑可塑性下降导致关键期关闭；但实证表明成人起跑更快，且语法与词汇在青春期后仍可达到极高水平——唯一真正的年龄敏感共识在于**语音/口音（accent）**。',
        slideRef: 'Session 2 Slides 20–21',
      },
    ],
    examStrategy:
      '本卡为解释“500 小时英文电视仍不会说”或“输入充分性/成人年龄限制”考题的标准模板。',
    relatedQuestionIds: ['q-t4-4'],
  },
];
