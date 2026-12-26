import type { PracticeQuestion } from '../types';

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  // =========================================================
  // Teacher 1: Phonetics & Phonology (4 Candidate Questions)
  // =========================================================
  {
    id: 'q-t1-1',
    teacherId: 't1-phonetics',
    branchId: 'phonetics',
    importance: 'core',
    sourceLabel: '考纲范围示例',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '高频进阶',
    suggestedScore: 8,
    promptEn:
      'In the cardinal vowel system, why is the front, close, unrounded reference vowel [i] regarded as the highest front-vowel reference point (i.e., with the highest tongue position and the smallest opening)? Within the vowel space, why can it not be any higher?',
    promptZh:
      '在基本元音系统（Cardinal Vowel System）中，为什么前、闭、不圆唇参考元音 [i] 被视为最前、最高的元音基准点（即舌位最高、开口度最小）？在元音空间内，为什么它的舌位不能再更高？',
    citations: [
      { file: '01_语音学_02_元音系统_Vowel_System.pptx', slides: 'Slides 4, 6–13, 23–28' },
      { file: '01_语音学_01_辅音系统_Consonant_System.pptx', slides: 'Slide 4' },
    ],
    relatedKnowledgeIds: ['kp-t1-vowel'],
    modelAnswerEn:
      'A vowel is a sound made without blocking the outgoing air. To map all human vowels clearly, Daniel Jones (1917) created the Primary Cardinal Vowel system based on the limits of tongue movement ("vowel limits"). In this system, [i] is the extreme front, close, unrounded reference point: the front of the tongue rises as close to the hard palate as possible, the mouth opening is smallest, and the lips are spread.\n\nIt cannot go any higher inside the vowel space. If the tongue rises further, the passage becomes too narrow, and the air gets blocked or creates audible friction. At that point, the sound breaks the "no obstruction" rule for vowels and becomes a consonant—such as a palatal fricative ([ʝ] / [ç]) or an approximant ([j]). Acoustic data also supports this limit: [i] has the lowest F1 (260 Hz, smallest opening) and the highest F2 (2300 Hz, most front tongue position).',
    modelAnswerZh:
      '元音就是发音时气流不受阻塞的声音（元音课件 Slide 4）。为了把人类所有元音放进一张清楚的图里，Daniel Jones（1917）按舌头活动的极限（"极限舌位"）提出了基本元音系统（Slides 6–13）。在这个系统里，[i] 站在最前、最闭、不圆唇的角落：舌前部尽量靠近硬腭，口腔开口最小，嘴唇自然展开。\n\n在元音空间里，[i] 不能再更高了。因为舌头如果再往上抬，通道就会太窄，气流会被堵住或者摩擦出声——一旦出现阻塞或摩擦，它就不再符合元音“气流无阻”的定义，而是变成辅音，比如硬腭擦音（[ʝ]/[ç]）或近音（[j]）。声学数据也印证了这一点：/i/ 处于 F1 最低（260 Hz，开口最小）、F2 最高（2300 Hz，舌位最前）的极限位置。',
    rubric: [
      { id: 'r-t1-1-a', point: '界定元音本质（气流不受阻）并与辅音受阻定义对照', weight: 2 },
      { id: 'r-t1-1-b', point: '引用 Daniel Jones (1917) 极限舌位与基本元音系统说明 [i] 的基准定位', weight: 2 },
      { id: 'r-t1-1-c', point: '阐明核心因果：继续抬舌将引起窄缝摩擦/阻塞，越界成为硬腭擦音/近音（辅音）', weight: 3 },
      { id: 'r-t1-1-d', point: '补充 F1=260Hz、F2=2300Hz 声学共振峰极值佐证', weight: 1 },
    ],
    pitfalls: '只背诵“front, close, unrounded”而不解释“再高会因窄缝摩擦变成辅音”，将丢掉最核心分数。',
  },
  {
    id: 'q-t1-2',
    teacherId: 't1-phonetics',
    branchId: 'phonetics',
    importance: 'core',
    sourceLabel: '考纲范围示例',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题'],
    difficulty: '高频进阶',
    suggestedScore: 12,
    promptEn:
      'How do phoneticians use several basic dimensions to systematically describe consonants and, on this basis, construct a "possible consonant space" so as to infer what types of consonants may occur in human languages?',
    promptZh:
      '语音学家如何利用几大基本维度系统描写辅音，并在此基础上构建“可能辅音空间（possible consonant space）”，从而推演人类语言中可能出现哪些辅音类型？',
    citations: [{ file: '01_语音学_01_辅音系统_Consonant_System.pptx', slides: 'Slides 4–5, 7–31' }],
    relatedKnowledgeIds: ['kp-t1-consonant', 'kp-t1-ipa-func'],
    modelAnswerEn:
      'A consonant is a sound made with blocked airflow, and it works as a syllable onset or coda (Slides 4–5). Instead of listing sounds randomly, phoneticians describe consonants using four basic dimensions:\n1. Airstream mechanism: pulmonic (lung) air vs. non-pulmonic air (clicks, implosives, ejectives).\n2. Place of articulation (11 spots from front to back): bilabial, labiodental, dental, alveolar, post-alveolar, retroflex, palatal, velar, uvular, pharyngeal, and glottal.\n3. Manner of articulation (9 pulmonic types): plosive, nasal, trill, flap/tap, fricative, affricate, lateral fricative, approximant, and lateral approximant.\n4. Voicing: voiceless (left) vs. voiced (right) in each cell.\n\nPutting Place (across the top) and Manner (down the side) into one table—with voicing pairs and non-pulmonic sounds added—creates the IPA Consonant Chart. This table works as a theoretical "possible consonant space." Each language uses only part of it (e.g., English uses 24 consonants). Empty cells can predict real sounds in other languages (such as /ɸ, β/ in Japanese, Chinese dialects, or Mawo Qiang) and rule out impossible sounds. It also helps find L2 pronunciation errors (e.g., Chinese velar [x] vs. English glottal [h]).',
    modelAnswerZh:
      '辅音是发音时气流受阻的声音，在音节里做开头（onset）或结尾（coda）（Slides 4–5）。语音学家不零散罗列辅音，而是用四个基本维度来描写：\n1. 气流机制：肺部气流 vs 非肺部气流（吸气音 clicks、内爆音 implosives、喷音 ejectives）；\n2. 11 个发音部位（从前到后）：双唇到声门；\n3. 9 种肺部发音方法：塞音到边近音；\n4. 清浊对立：同一格里左边清音、右边浊音。\n\n把“11 个部位作横行 × 9 种方法作竖列 × 左右清浊配对”，再加上非肺部气流，就画出了 IPA 辅音表——也就是“可能辅音空间”。任何具体语言只用到其中一部分（如英语用 24 个）。表里的空格既能标出生理上发不出的音，也能帮我们预测和描写其他语言里真实存在的辅音（如麻窝羌语、日语及上海/江西方言中的 /ɸ, β/），还能查出学外语时的发音偏差（如汉语软腭 [x] vs 英语声门 [h]）。',
    rubric: [
      { id: 'r-t1-2-a', point: '写出辅音定义（气流受阻）与音节功能（onset/coda）', weight: 2 },
      { id: 'r-t1-2-b', point: '列出四大维度：11部位 + 9方法 + 清浊对立 + 肺部/非肺部气流', weight: 5 },
      { id: 'r-t1-2-c', point: '阐明交叉矩阵如何构成“可能辅音空间”及空位/子集逻辑', weight: 3 },
      { id: 'r-t1-2-d', point: '举出跨语言/二语正音例证（如 /ɸ, β/ 或 [x] vs [h]）', weight: 2 },
    ],
    pitfalls: '忌只背诵 11 部位和 9 方法名称而不说明如何由正交组合推出“可能辅音空间”。',
  },
  {
    id: 'q-t1-3',
    teacherId: 't1-phonetics',
    branchId: 'phonetics',
    importance: 'high',
    sourceLabel: '课件高频延伸',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '高频进阶',
    suggestedScore: 8,
    promptEn:
      'What are the most important acoustic parameters of vowels? Explain how F1 and F2 correspond to tongue position and illustrate with the vowels /i/, /a/, and /u/.',
    promptZh: '元音最重要的声学参数是什么？请说明第一、第二共振峰（F1/F2）如何对应舌位，并以 /i, a, u/ 为例说明。',
    citations: [{ file: '01_语音学_02_元音系统_Vowel_System.pptx', slides: 'Slides 2, 14–28' }],
    relatedKnowledgeIds: ['kp-t1-acoustic'],
    modelAnswerEn:
      'The most important acoustic features of vowels are formants—especially the first two, F1 and F2 (Vowel PPT Slides 23–28):\n1. F1 tracks tongue height (and mouth opening): high/close vowels have low F1, and low/open vowels have high F1. (Bigger opening = higher F1.)\n2. F2 tracks how front the tongue is: front vowels have high F2, and back vowels have low F2. (More front = higher F2.)\n\nPPT examples (Slides 23–24):\n• /i/: F1 = 260 Hz (lowest F1, highest tongue / smallest opening), F2 = 2300 Hz (highest F2, most front).\n• /a/: F1 = 720 Hz (highest F1, lowest tongue / largest opening), F2 = 1100 Hz (central/low-front).\n• /u/: F1 = 300 Hz (low F1, high tongue), F2 = 880 Hz (lowest F2, furthest back).\nWhen we flip the axes and plot F1 against F2, the shape matches the tongue-position chart. This also explains why vowel systems (from 3-vowel Eskimo to 12-vowel English) sit along the outer edges—to sound as distinct from each other as possible.',
    modelAnswerZh:
      '元音最重要的声学参数是共振峰（Formant），核心是 F1 和 F2（Slides 23–28）：\n1. F1 看开口大小（和舌位高低相反）：开口越大（低元音）F1 越高；开口越小（高元音）F1 越低。\n2. F2 看舌位前后：舌位越前 F2 越高；舌位越后 F2 越低。\n\n课件实测数据：\n• /i/：F1 = 260 Hz（最低，开口最小），F2 = 2300 Hz（最高，最前）；\n• /a/：F1 = 720 Hz（最高，开口最大），F2 = 1100 Hz（居中偏低）；\n• /u/：F1 = 300 Hz（较低，高元音），F2 = 880 Hz（最低，最后）。\n把 F1 和 F2 坐标倒过来画，得到的图和发音舌位图几乎重合。这也解释了为什么不同语言的元音系统（从 3 个元音到 15 个舌位）都尽量挤在三角/四角边缘——为了听起来更好区分。',
    rubric: [
      { id: 'r-t1-3-a', point: '点出共振峰（Formants F1 & F2）是元音核心声学参数', weight: 2 },
      { id: 'r-t1-3-b', point: '准确写出 F1（反比舌高/正比开口）与 F2（正比前伸度）对应规律', weight: 3 },
      { id: 'r-t1-3-c', point: '结合课件 /i, a, u/ 具体数值及声学-舌位图意义加以说明', weight: 3 },
    ],
    pitfalls: '切勿把 F1 与 F2 的正反比例关系记反（记住高前 /i/ 的 F1 最小 260Hz、F2 最大 2300Hz 即可反推全部规律）。',
  },
  {
    id: 'q-t1-4',
    teacherId: 't1-phonetics',
    branchId: 'phonetics',
    importance: 'high',
    sourceLabel: '课件高频延伸',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn:
      'What functions do consonants perform in syllable structure, and what are the two major practical applications of the IPA consonant chart presented in the course?',
    promptZh: '辅音在音节结构中承担什么功能？课程中重点阐述了国际音标辅音表的哪两大实用价值？',
    citations: [{ file: '01_语音学_01_辅音系统_Consonant_System.pptx', slides: 'Slides 4–5, 26–31' }],
    relatedKnowledgeIds: ['kp-t1-ipa-func', 'kp-t1-consonant'],
    modelAnswerEn:
      'In a syllable, consonants sit before or after the vowel peak and act as the onset or coda (Slide 5).\nThe lecture covers two main practical uses of the IPA Consonant Chart (§4, Slides 26–31):\n1. Studying other languages and dialects (§4.1): It gives one shared grid to record and compare consonants that English does not have. For example, it maps the voiceless bilabial fricative /ɸ/ and voiced /β/ in Mawo Qiang, Japanese (e.g., 財布 /sa i ɸ/), and 16 Chinese dialect sites (such as Shanghai and Jiangxi).\n2. Foreign language learning and error correction (§4.2): Putting L1 and L2 consonants on the same chart makes small pronunciation differences clear. For example, it separates Chinese pinyin <h> (a voiceless velar fricative [x], as in 喝水) from English <h> (a voiceless glottal fricative [h], as in Help!).',
    modelAnswerZh:
      '在音节里，辅音站在元音核心（peak）前面或后面，充当**节首（onset）或节尾（coda）**（Slide 5）。课程重点讲了国际音标辅音表的两大实用价值（Slides 26–31）：\n1. 研究方言和其他语言（§4.1）：用同一套标准图表，准确记录和比较英语里没有的辅音，例如麻窝羌语、日语（財布 /sa i ɸ/）以及上海、江西等 16 处中国方言里的清/浊双唇擦音 /ɸ, β/；\n2. 帮助外语学习和纠音（§4.2）：把母语和外语辅音放在同一张表上对比，就能一眼看出细微差别，比如分清汉语拼音 <h>（软腭清擦音 [x]，“喝水”）和英语 /h/（声门清擦音 [h]，“Help!”）。',
    rubric: [
      { id: 'r-t1-4-a', point: '答出辅音在音节中的 onset 与 coda 功能', weight: 2 },
      { id: 'r-t1-4-b', point: '阐明跨语言与方言研究用途并举 /ɸ, β/（羌语/日语/中国方言）为例', weight: 3 },
      { id: 'r-t1-4-c', point: '阐明外语学习纠音用途并举汉语 [x] vs 英语 [h] 为例', weight: 3 },
    ],
    pitfalls: 'PPT 第 4 节专门用 6 页讲 /ɸ, β/ 与 [x]/[h] 案例，只泛谈“用来标音”会错失课内核心例证分。',
  },

  // =========================================================
  // Teacher 2: Historical-Comparative Linguistics (5 Candidate Questions)
  // =========================================================
  {
    id: 'q-t2-1',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    importance: 'core',
    sourceLabel: '考纲范围示例',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题'],
    difficulty: '高频进阶',
    suggestedScore: 12,
    promptEn:
      'In historical-comparative linguistics, what is the difference between mere similarity and systematic correspondence? Why is regular correspondence, rather than surface resemblance, the evidence used to prove that languages are genetically related? Illustrate your answer with regular sound correspondences among English, Latin, Sanskrit and one Romance language (e.g. French).',
    promptZh:
      '在历史比较语言学中，单纯的“表面相似”与“系统语音对应”有何区别？为什么证明语言亲缘关系要依靠规则对应而非表面相像？请用英语、拉丁语、梵语及一种罗曼语（如法语）之间的规则语音对应加以例证。',
    citations: [{ file: '02_比较语言学_历史比较与重构_Chapter7.pdf', slides: 'Slides 5, 9–12, 14, 18, 22' }],
    relatedKnowledgeIds: ['kp-t2-correspondence'],
    modelAnswerEn:
      'Mere surface similarity means a few isolated words happen to look or sound alike across languages (e.g., Latin diēs and English day, Slide 18). Systematic correspondence means sounds line up in a regular, predictable pattern across many basic words in the same sound positions.\n\nLinguists trust regular correspondence—not surface similarity—for three reasons:\n1. Because language signs are arbitrary, unrelated languages can share accidental look-alikes or loanwords (Slide 9).\n2. Surface look-alikes can be misleading false cognates. Latin diēs and English day are NOT cognates because the regular rule is Latin /d/ ↔ English /t/ (as in duo ↔ two).\n3. Regular sound shifts across whole word sets (such as Grimm’s Law, 1822) cannot happen by chance. They can only be explained by shared descent from one proto-language.\n\nExamples among Sanskrit, Latin, French (Romance), and English:\n• *p- → Skt/Lat/Fr /p-/ ↔ Eng /f-/ (Grimm *p > f): Skt pitā / Lat pater / Fr père ↔ Eng father; Lat pēs / Fr pied ↔ Eng foot; Lat piscis / Fr poisson ↔ Eng fish.\n• *t- → Skt/Lat/Fr /t-/ ↔ Eng /θ-/ (*t > θ): Skt tráyas / Lat trēs / Fr trois ↔ Eng three.\n• *bh- → Skt /bh-/ ↔ Lat/Fr /f-/ ↔ Eng /b-/ (*bh > b): Skt bhrātā / Lat frāter / Fr frère ↔ Eng brother.',
    modelAnswerZh:
      '“表面相似”只是少数孤立词凑巧长得像或读音像（如 Latin diēs 和 English day，Slide 18）；“系统语音对应”则是大批基本词在相同语音位置上，呈现出有规律、可重复的音段对应（Slide 9）。\n\n证明亲缘关系必须靠规则对应，不能靠表面相像，原因有三点：\n1. 语言符号有任意性，毫无关系的语言也会出现偶然巧合或借词；\n2. 表面相似常骗人——Latin diēs 和 English day 其实不是同源词，因为真正的规律是 Latin /d/ ↔ English /t/（如 duo ↔ two）；\n3. 贯穿一大批基本词的规则音变（如格林定律 Grimm’s Law, 1822）不可能是巧合，只能用“源自同一个共同祖语”来解释。\n\n梵语、拉丁语、法语（罗曼语）与英语的四语对应实例：\n• *p- 对应（*p > f）：Skt pitā / Lat pater / Fr père ↔ Eng father；Lat pēs / Fr pied ↔ Eng foot；Lat piscis / Fr poisson ↔ Eng fish；\n• *t- 对应（*t > θ）：Skt tráyas / Lat trēs / Fr trois ↔ Eng three；\n• *bh- 对应（*bh > b）：Skt bhrātā / Lat frāter / Fr frère ↔ Eng brother。',
    rubric: [
      { id: 'r-t2-1-a', point: '清晰对比“孤立表面相似”与“可重复、成系统的音段对应”概念差异', weight: 3 },
      { id: 'r-t2-1-b', point: '论证因果：任意性/巧合借词、假同源反例（Latin diēs ≠ English day）与共同祖语解释力', weight: 4 },
      { id: 'r-t2-1-c', point: '引用格林定律（Grimm’s Law）说明规则音变机制', weight: 2 },
      { id: 'r-t2-1-d', point: '给出英语、拉丁语、梵语、法语四语至少 2 组完整规则对应词例', weight: 3 },
    ],
    pitfalls: '务必同时包含梵语、拉丁语、英语及一种罗曼语（如法语），且不要漏掉 Latin diēs ≠ English day 反例。',
  },
  {
    id: 'q-t2-2',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    importance: 'core',
    sourceLabel: '考纲范围示例',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题'],
    difficulty: '压轴难点',
    suggestedScore: 12,
    promptEn:
      'What is comparative reconstruction in historical-comparative linguistics? Explain how linguists reconstruct a proto-form from regular sound correspondences, and what the asterisk (*) before a reconstructed form indicates. Illustrate with the ancestral form underlying Latin pater, Sanskrit pitā, English father and French père.',
    promptZh:
      '什么是历史比较语言学中的“比较重构”？解释如何据规则语音对应构拟祖语词形以及星号（*）的含义，并以拉丁语 pater、梵语 pitā、英语 father 与法语 père 的祖语形式为例说明。',
    citations: [{ file: '02_比较语言学_历史比较与重构_Chapter7.pdf', slides: 'Slides 14–16, 22' }],
    relatedKnowledgeIds: ['kp-t2-reconstruction'],
    modelAnswerEn:
      'Comparative reconstruction is the method used to figure out the unrecorded sounds and words of a shared proto-language from regular sound matches in related daughter languages (Slides 14–16). Linguists line up cognates, list the regular sound matches, and rebuild each sound position using two rules: majority rule (pick the most common sound) and phonetic naturalness (pick the most likely sound change direction). An asterisk (*) marks a reconstructed, theoretical proto-form—not a real spelling found in any ancient text (Slide 14).\n\nExample: Reconstructing "father" (Lat pater, Skt pitā, Eng father, Fr père → PIE *pətḗr / *ph₂tḗr):\n1. Initial sound: Lat p-, Skt p-, Fr p- vs. Eng f- → *p- (majority rule + Grimm’s Law *p > f).\n2. First vowel: Lat a, Eng a, Fr e (< a) vs. Skt i → *ə (or *h₂), which turned into i in Sanskrit and a in Western IE.\n3. Middle consonant: Lat -t-, Skt -t- vs. Eng -ð- (-th-) and Fr Ø → *-t- (English shifted *t > θ and voiced it to /ð/ by Verner’s Law; French dropped -t- between vowels).\n4. Ending: Lat -er, Eng -er, Fr -re keep *-r (*-ḗr); Sanskrit pitā dropped -r only in the nominative (it stays in the stem pitar-).',
    modelAnswerZh:
      '比较重构就是没有古代录音或文献记录时，靠亲属语言之间有规律的语音对应，倒推出共同祖语的发音和词形（Slides 14–16）。具体做法是把同源词对齐、找出规则对应，再用两条原则逐个位置还原：**多数决原则**（多数语言长什么样优先选什么）和**语音演变自然性**（按更自然合理的音变方向推）。词前的星号（*）表示这是推出来的**假定祖语形式**，不是哪本古书里真出现过的拼写（Slide 14）。\n\n四语“父亲”祖语还原（*pətḗr / *ph₂tḗr）：\n1. 词首：拉丁 p-、梵语 p-、法语 p- 对英语 f- → 定为 *p-（多数决 + 格林定律 *p > f）；\n2. 第一元音：拉丁/英语 a、法语 e（由 a 变来）对梵语 i → 对应原始印欧语 *ə（喉音 *h₂）；\n3. 词中辅音：拉丁和梵语都是 -t- → 定为 *-t-；英语经 *t > θ 再按维尔纳定律在重音前浊化成 /ð/，法语在元音之间弱化脱落；\n4. 词尾：拉丁、英语、法语都保留 *-r（*-ḗr），梵语只在主格掉了 -r（词干 pitar- 里还在）。',
    rubric: [
      { id: 'r-t2-2-a', point: '界定比较重构定义与推演目标', weight: 2 },
      { id: 'r-t2-2-b', point: '说清构拟步骤与多数决/语音演变自然性原则', weight: 3 },
      { id: 'r-t2-2-c', point: '准确解释星号 (*) 含义（理论构拟的假定祖语，非实存古籍拼写）', weight: 2 },
      { id: 'r-t2-2-d', point: '完整逐音段推演 *pətḗr / *ph₂tḗr（含 *p>f、-t->ð 与法语 -t- 脱落）', weight: 5 },
    ],
    pitfalls: 'PPT Slide 14 仅明示了 *p-，答考纲题务必补全整个词 *pətḗr / *ph₂tḗr 的四位置推导与法语 -t- 脱落说明。',
  },
  {
    id: 'q-t2-3',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    importance: 'high',
    sourceLabel: '课件高频延伸',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题'],
    difficulty: '高频进阶',
    suggestedScore: 12,
    promptEn:
      'Explain Grimm’s Law and Internal Reconstruction (with Latin verb examples), and compare Schleicher’s Family-Tree Model with Schmidt’s Wave Model.',
    promptZh: '请阐述格林定律（Grimm’s Law）与内部重构法（附拉丁语动词实例），并比较谱系树模型与波浪模型的优缺点。',
    citations: [{ file: '02_比较语言学_历史比较与重构_Chapter7.pdf', slides: 'Slides 12, 17, 19–20' }],
    relatedKnowledgeIds: ['kp-t2-soundlaws'],
    modelAnswerEn:
      '1. Grimm’s Law (1822, Slide 12): Jacob Grimm found a three-step consonant shift in early Germanic:\n   • Voiceless stops → fricatives (p/t/k → f/θ/x), e.g., Latin piscis → English fish.\n   • Voiced stops → voiceless stops (b/d/g → p/t/k), e.g., Latin ego → Old English ic.\n   • Aspirated voiced stops → plain voiced stops (bh/dh/gh → b/d/g), e.g., Sanskrit bharami → OE beran.\n2. Internal Reconstruction (Slide 17): When no related languages exist, linguists use irregular forms inside one language to guess its past. For example, in Latin perfect verbs, figō becomes fīxī (expected *figsī) and nūbō becomes nūpsī (expected *nubsī). This points to an earlier rule: voiced /b, g/ turned voiceless before /s, t/.\n3. Family-Tree vs. Wave Model (Slides 19–20): Schleicher’s Family-Tree Model clearly shows family branches and split order (e.g., Gothic vs. North/West Germanic), but it wrongly assumes languages stop influencing each other after splitting. Schmidt’s (1856) Wave Model uses overlapping circles on a map to show ongoing contact and gradual spread—yet it is messy to draw and cannot show time depth on the same chart. Therefore, the two models work together.',
    modelAnswerZh:
      '1. 格林定律（1822，Slide 12）：总结了早期日耳曼语的三排辅音规则音变——\n   • 清塞音→擦音（p/t/k→f/θ/x），如 piscis→fish；\n   • 浊塞音→清塞音（b/d/g→p/t/k），如 ego→ic；\n   • 送气浊塞音→不送气浊塞音（bh/dh/gh→b/d/g），如 bharami→beran。\n2. 内部重构（Slide 17）：没有亲属语言时，就靠一种语言内部的不规则变化倒推早年规律。比如拉丁语完成时 fīxī（本应是 *figsī）和 nūpsī（本应是 *nubsī），说明早年有条规则：浊塞音 /b, g/ 碰到清音 /s, t/ 会变清。\n3. 谱系树 vs 波浪模型（Slides 19–20）：Schleicher 谱系树优点是一眼看清亲缘层级和分化先后，缺点是假设分裂后互不来往；Schmidt（1856）波浪模型优点是能画出语言分裂后的持续接触和扩散，缺点是画起来复杂、没法在同一张图上标出历史年代。两者各管一头（层级 vs 接触），互相补充。',
    rubric: [
      { id: 'r-t2-3-a', point: '准确写出 Grimm’s Law 三排演变方向与至少 2 组例词', weight: 4 },
      { id: 'r-t2-3-b', point: '阐述内部重构原理并用拉丁语 figō/fīxī 或 nūbō/nūpsī 说明清化规则', weight: 4 },
      { id: 'r-t2-3-c', point: '全面对比谱系树模型与波浪模型的优劣及互补关系', weight: 4 },
    ],
    pitfalls: '不要将波浪模型说成“已经取代了谱系树”——PPT Slide 20 明确指出两者互补、日常仍以谱系树为主。',
  },
  {
    id: 'q-t2-4',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    importance: 'high',
    sourceLabel: '课件高频延伸',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '高频进阶',
    suggestedScore: 8,
    promptEn:
      'What are the four morphological types of languages, and how does English exemplify "analyticization"? Briefly contrast unrestricted and implicational universals (illustrating with Hawkins’ Universal XI).',
    promptZh: '语言形态类型学分为哪四大类？英语如何体现“分析化（analyticization）”？简述无限制共性与蕴含共性的区别（附 Hawkins 共性 XI）。',
    citations: [{ file: '02_比较语言学_历史比较与重构_Chapter7.pdf', slides: 'Slides 28–41' }],
    relatedKnowledgeIds: ['kp-t2-typology'],
    modelAnswerEn:
      '1. Four morphological types (Slide 28):\n   • Isolating: no affixes; grammar uses word order (Chinese, Vietnamese).\n   • Agglutinating: one affix for one meaning/role (Turkish, Japanese).\n   • Inflectional: one affix packs several meanings together (Latin, Russian).\n   • Polysynthetic: a verb pulls the object inside itself (North American indigenous languages).\n2. English analyticization (Slides 29–33): Old English was inflectional with free word order (Se gōda mann gifeð þǣm wīfe bēc). Modern English lost most case and gender endings—keeping only plural -s and pronouns he/him/his. Now it relies on fixed SVO word order and function words (articles, prepositions, auxiliaries).\n3. Two kinds of universals (Slides 35–41): Unrestricted universals are true for every language (e.g., all languages have vowels and consonants). Implicational universals connect two features in an "if A, then B" rule—for example, Hawkins’ Universal XI (NDem → NRel: if demonstratives come after the noun, relative clauses also come after it, so RelN + NDem almost never occurs).',
    modelAnswerZh:
      '1. 四大形态类型（Slide 28）：\n   • 孤立语：没词缀，靠词序（汉语、越南语）；\n   • 黏着语：一个词缀管一个语法意思（土耳其语、日语）；\n   • 屈折语：一个词缀打包多个语法意思（拉丁语、俄语）；\n   • 多式综合语：把宾语直接并进动词里（北美原住民语言）。\n2. 英语的分析化（Slides 29–33）：古英语词尾变化丰富、词序自由；现代英语几乎丢光了格位和性数词尾（只剩名词复数 -s 和代词 he/him/his），改靠固定 SVO 词序和虚词（冠词、介词、助动词）表达语法关系。\n3. 两类语言共性（Slides 35–41）：无限制共性对所有语言都成立（如都有元音和辅音）；蕴含共性用“如果 A，那么 B”把两个特征绑在一起，例如 Hawkins 共性 XI（`NDem → NRel`：如果指示词放在名词后，关系从句也放在名词后，所以“从句在前 + 指示词在后”几乎不存在）。',
    rubric: [
      { id: 'r-t2-4-a', point: '列出四大形态类型并给出各自代表语言', weight: 3 },
      { id: 'r-t2-4-b', point: '说清古英语屈折→现代英语固定语序+虚词（及残留 -s / he-him-his）的分析化过程', weight: 3 },
      { id: 'r-t2-4-c', point: '区分无限制共性与蕴含共性，写出 Hawkins NDem→NRel 公式', weight: 2 },
    ],
    pitfalls: '勿漏掉现代英语残留的两处仅存屈折（名词复数 -s 与人称代词格 he/him/his）。',
  },
  {
    id: 'q-t2-5',
    teacherId: 't2-comparative',
    branchId: 'comparative',
    importance: 'supplement',
    sourceLabel: '综合拓展演练',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题', '实例分析'],
    difficulty: '高频进阶',
    suggestedScore: 12,
    promptEn:
      'In Contrastive Linguistics, what is Tertium Comparationis (TC), and how is it evaluated through Halliday’s three metafunctions? Illustrate major English–Chinese contrasts in discourse (parataxis vs. hypotaxis) and pragmatics (Politeness Principle vs. Cooperative Principle).',
    promptZh: '在对比语言学中什么是“对比基准（TC）”？如何从 Halliday 三大元功能检验 TC？请以篇章（意合 vs 形合）与语用（礼貌原则 vs 合作原则）为例阐释英汉主要对比差异。',
    citations: [{ file: '02_比较语言学_历史比较与重构_Chapter7.pdf', slides: 'Slides 75–79, 84–98' }],
    relatedKnowledgeIds: ['kp-t2-contrastive'],
    modelAnswerEn:
      'Tertium Comparationis (TC) is the common standard used to compare two languages fairly. Linguists check TC across Halliday’s three metafunctions: ideational (basic fact/content), interpersonal (social status, closeness, politeness), and textual (cohesion, tense-aspect, word order) (Slides 75–79). Full match across all three is rare. For example, Chinese "吃了吗？" mentions eating (ideational), yet its real greeting role (interpersonal TC) equals "How are you?", not "Have you eaten?".\n\n1. Discourse contrast — Parataxis vs. Hypotaxis (Slides 84, 92–98): Chinese favors parataxis. It puts clauses side by side without conjunctions ("下雨了，不去了"), and often repeats nouns or drops subjects. English favors hypotaxis. It uses clear connecting words ("Because it is raining, we will not go") plus pronouns and substitution.\n2. Pragmatic contrast — Politeness vs. Cooperative Principle (Slides 85–90): When saving face clashes with being direct, Chinese puts Leech’s Politeness Principle first. Speakers may bend Quantity/Quality through soft refusals ("再说吧") or modest replies ("哪里哪里"). English usually puts Grice’s Cooperative Principle first, giving direct replies ("Thank you" / "I’m afraid I can’t make it") softened by modal words.',
    modelAnswerZh:
      '对比基准（Tertium Comparationis, TC）就是拿两种语言做对比时共同的“尺子”，要从 Halliday 三大元功能来核对是否等值（Slides 75–79）：概念意义（说了什么事）、人际意义（关系、亲疏、礼貌）和语篇意义（衔接与时体）。三项全相等很少见，比如汉语“吃了吗？”字面说吃饭，但人际交际上的真正等值是“How are you?”，不是“Have you eaten?”。\n\n1. 篇章对比（意合 vs 形合，Slides 84, 92–98）：汉语偏**意合（parataxis）**，句子直接摆在一起靠语序和语境连起来，常用重复词汇和省略主语（“下雨了，不去了”）；英语偏**形合（hypotaxis）**，常用连词、关系词和代词把逻辑写出来（“Because it is raining, we will not go”）。\n2. 语用对比（礼貌原则 vs 合作原则，Slides 85–90）：当面子和直话冲突时，汉语优先顾及 Leech 礼貌原则，宁可少给信息或说得委婉（婉拒“再说吧”、自谦“哪里哪里”）；英语倾向优先顾及 Grice 合作原则，答得更直接（“Thank you.” / “I’m afraid I can’t make it.”），再用情态词缓和语气。',
    rubric: [
      { id: 'r-t2-5-a', point: '界定 TC 并联系 Halliday 三大元功能（概念/人际/语篇）举例说明非对称性', weight: 4 },
      { id: 'r-t2-5-b', point: '阐明汉语意合（parataxis）与英语形合（hypotaxis）及五种衔接手段差异', weight: 4 },
      { id: 'r-t2-5-c', point: '阐明汉语优先礼貌原则 vs 英语优先合作原则（婉拒与受赞案例）', weight: 4 },
    ],
    pitfalls: '不要将 parataxis（意合）与 hypotaxis（形合）的英文对应写混。',
  },

  // =========================================================
  // Teacher 3: Computational Linguistics (4 Candidate Questions)
  // =========================================================
  {
    id: 'q-t3-1',
    teacherId: 't3-computational',
    branchId: 'computational',
    importance: 'core',
    sourceLabel: '考纲范围示例',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn: 'What is computational linguistics? Why is it called an interdisciplinary field?',
    promptZh: '什么是计算语言学（Computational Linguistics）？为什么称它为一门交叉学科？',
    citations: [
      { file: '03_计算语言学_01_计算语言学导论_Chap12.pdf', slides: 'Pages 11–13' },
      { file: '03_计算语言学_02_大语言模型导论_LLMs.pdf', slides: 'Pages 30–35' },
    ],
    relatedKnowledgeIds: ['kp-t3-def', 'kp-t3-llm'],
    modelAnswerEn:
      'Computational linguistics (CL) is an interdisciplinary field focused on two things: building computer models of natural language and finding computer methods to answer linguistic questions (Chap 12, p. 11). It works closely with NLP. NLP builds practical computer systems to process language, while CL uses computer models to understand how human language works (p. 13).\n\nIt is called interdisciplinary because no single subject can solve language on its own. It draws from and gives back to many fields (p. 11):\n1. Linguistics & anthropology: grammar rules, corpora, and cultural/pragmatic labels.\n2. Computer science & AI: algorithms, neural networks, and LLMs.\n3. Math & logic: probability, statistics, and formal semantics.\n4. Philosophy, cognitive science, cognitive psychology, psycholinguistics, and neuroscience: ideas about how the human mind and brain process language.',
    modelAnswerZh:
      '计算语言学（CL）是一门交叉学科，主要做两件事：一是给自然语言建计算模型，二是用恰当的计算方法研究语言学问题（Chap 12, Page 11）。它和自然语言处理（NLP）配合紧密：CL 侧重借计算模型弄懂人类语言怎么运作，NLP 侧重做工程系统让机器真正能处理语言（Page 13）。\n\n之所以叫交叉学科，是因为语言既有规则、又有统计概率、还涉及大脑认知，需要多个学科一起配合（Page 11）：\n1. 语言学与人类学：提供语法规律、语料库和语用标注；\n2. 计算机科学与人工智能：提供算法、神经网络和大模型；\n3. 数学与逻辑学：提供概率统计和形式逻辑；\n4. 哲学、认知科学、认知心理学、心理语言学与神经科学：帮我们理解人的心智和大脑怎么处理语言。',
    rubric: [
      { id: 'r-t3-1-a', point: '完整写出计算语言学双向定义（自然语言计算建模 + 语言学问题计算解法）', weight: 3 },
      { id: 'r-t3-1-b', point: '列出跨学科板块（语言学、CS/AI、数学/逻辑、认知/心理/哲学/神经/人类学等）', weight: 3 },
      { id: 'r-t3-1-c', point: '解释各学科为何必须互补（含 CL 与 NLP 侧重区别）', weight: 2 },
    ],
    pitfalls: '仅说“结合了语言学和计算机”过于单薄，必须涵盖数理逻辑与认知/心理/神经科学维度。',
  },
  {
    id: 'q-t3-2',
    teacherId: 't3-computational',
    branchId: 'computational',
    importance: 'core',
    sourceLabel: '考纲范围示例',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题'],
    difficulty: '高频进阶',
    suggestedScore: 12,
    promptEn:
      'What fundamental questions does Computational Linguistics attempt to answer at the levels of language understanding, generation, and application?',
    promptZh: '计算语言学在“语言理解、语言生成和语言应用”三个层面上试图解答哪些基本问题？',
    citations: [
      { file: '03_计算语言学_01_计算语言学导论_Chap12.pdf', slides: 'Pages 5–10, 14–15' },
      { file: '03_计算语言学_02_大语言模型导论_LLMs.pdf', slides: 'Pages 4, 37–40' },
    ],
    relatedKnowledgeIds: ['kp-t3-questions'],
    modelAnswerEn:
      'Based on Chap 12 (§12.1.1 & §12.1.4), Computational Linguistics tries to answer basic questions at three levels:\n1. Language Understanding (NLU): First, it handles five levels of analysis: speech (ASR), morphology/POS tagging, syntax parsing, semantics (SRL/NER), and pragmatics/intent (p. 14). §12.1.1 also asks: "Can a computer understand politeness?" (pp. 7–8)—checking whether AI can read directness, positive/negative politeness, and face-threatening acts, and tell polite words from real care.\n2. Language Generation (NLG): This covers speech synthesis and data-to-text generation ("Can a computer turn data into a clear human explanation?", pp. 9–10). The key issue is factual accuracy and hallucination control: keeping numbers right, making no guesses without proof, not confusing correlation with cause, and inventing no fake facts (see G2LDetect, LLMs p. 37).\n3. Language Application: It asks how language models solve real problems—like "Can AI tell fake news from real news?" using emotional words, exaggeration, certainty cues, and sentiment (pp. 5–6). It also builds corpora, MT, QA, IR, summarization, chatbots, and tools for digital libraries, e-government, and education (p. 15).',
    modelAnswerZh:
      '按 Chap 12（§12.1.1 与 §12.1.4），计算语言学在三个层面回答以下基本问题：\n1. 语言理解（NLU）：一方面做五级基础分析——语音识别、词法/词性标注、句法分析、语义角色/命名实体识别、语用与意图识别（Page 14）；另一方面提出核心问题：“计算机能不能理解礼貌？”（Pages 7–8），看 AI 能否识别直接/间接表达、正负礼貌与面子威胁，以及分清“客套话”和“真心体贴”。\n2. 语言生成（NLG）：包括语音合成和把数据变成自然话语（如天气数据播报，Pages 9–10）。核心难点是**事实一致性和防幻觉**：数字不能错、不能瞎猜、不能把相关当因果、不能编造数据里没有的内容（对应 LLM 课件 G2LDetect）。\n3. 语言应用：研究怎样用语言线索解决真实问题——例如“AI 能不能分辨真假医疗新闻”（Pages 5–6，看情绪词、夸张、确定度和情感分），并拓展到语料库、机器翻译（MT）、自动问答（QA）、信息检索（IR）、摘要、聊天机器人及教育/政务系统（Page 15）。',
    rubric: [
      { id: 'r-t3-2-a', point: '理解层面：五级基础分析任务 + PPT“计算机能否理解礼貌”关键问题', weight: 4 },
      { id: 'r-t3-2-b', point: '生成层面：数据转自然解释 + 事实一致性与抑制幻觉四大校验维度', weight: 4 },
      { id: 'r-t3-2-c', point: '应用层面：真假新闻识别（语言与情感特征）+ MT/QA/IR 等应用技术与系统', weight: 4 },
    ],
    pitfalls: '切勿丢掉 Chap 12 开篇（Pages 5–10）那三个原汁原味的标志性问题案例（假新闻、礼貌、气象数据防幻觉）。',
  },
  {
    id: 'q-t3-3',
    teacherId: 't3-computational',
    branchId: 'computational',
    importance: 'high',
    sourceLabel: '课件高频延伸',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题'],
    difficulty: '压轴难点',
    suggestedScore: 12,
    promptEn:
      'Trace the four main approaches of CL/NLP (rule-based, statistical, deep learning, and LLMs) and explain how Transformer self-attention (Q, K, V) disambiguates polysemous words such as "apple" in context.',
    promptZh: '请梳理计算语言学四大核心方法流派（规则、统计、深度学习、大语言模型），并结合 Transformer 自注意力机制（Q, K, V）说明其如何消解如“apple”一词的上下文歧义。',
    citations: [
      { file: '03_计算语言学_01_计算语言学导论_Chap12.pdf', slides: 'Pages 47–78' },
      { file: '03_计算语言学_02_大语言模型导论_LLMs.pdf', slides: 'Pages 8–27' },
    ],
    relatedKnowledgeIds: ['kp-t3-approaches'],
    modelAnswerEn:
      'Chap 12 (§12.3) divides CL/NLP methods into four stages:\n1. Rule-Based Approaches: Linguists write grammar rules by hand. PCFGs add probabilities to pick the best parse tree (e.g., "Book the flight through Houston"). They are accurate on known rules, but break easily on new sentences.\n2. Statistical Approaches: Text turns into numbers via TF-IDF for K-Means clustering, Naive Bayes classification, and N-gram models. However, N-grams only see n words at a time, run into data sparsity, and miss word similarity (LLMs p. 11).\n3. Deep Learning & Transformer: Based on Firth’s (1957) distributional hypothesis, models turn words into dense vectors. The Transformer replaces RNN/LSTM.\n   • How Q, K, V disambiguate "apple" (Chap 12 pp. 70–76): Each token (fruit "apple", "Apple iPhone", nickname "Apple") gets a word embedding plus Positional Encoding. Then it creates Query (what I look for), Key (what I offer), and Value (information I pass). Matching Q with every K gives attention weights for nearby words. Adding up weighted Vs updates each word’s vector. Layer by layer, the three "apple" meanings move apart in semantic space.\n4. LLM-Based Approaches: Models use Pre-training plus SFT (following intent), Reward Modeling (ranking quality/safety), and PPO reinforcement learning. They can solve new tasks via In-Context Learning without retraining (LLMs pp. 16–27).',
    modelAnswerZh:
      '计算语言学的四大方法流派按时间演进如下（Chap 12 §12.3；LLMs §I–III）：\n1. 规则方法（Rule-Based）：人工写语法规则，并用 PCFG 概率语法挑出最可能的句法树（Pages 47–51）。优点是清楚准确，缺点是遇到新句型容易出错。\n2. 统计方法（Statistical）：用 TF-IDF 把文本转成数字矩阵，做 K-Means 聚类、朴素贝叶斯分类和 N-gram 概率预测。但 N-gram 只看得见前 n 个词、数据稀疏、也看不出近义词相似性（LLMs Page 11）。\n3. 深度学习与 Transformer（Pages 67–77）：基于 Firth（1957）分布式假设，把词变成稠密向量。**Transformer 自注意力怎么区分三个“apple”（水果 / Apple iPhone / 朋友昵称）**：先给词向量加上**位置编码（Positional Encoding）**；再让每个词算出 **Q（Query：想找什么）、K（Key：有什么特征）、V（Value：能给什么信息）**；拿 Q 去和所有词的 K 对比打分，按权重把 V 加起来更新自己。经过多层计算，三个语境里的“apple”向量就会在语义空间里越拉越远。\n4. 大语言模型（LLM-Based）：先大规模预训练，再走 **SFT（有监督微调）→ RM（奖励模型）→ PPO（强化学习）** 三步对齐人类偏好，不用重新训练就能靠上下文学习（ICL）完成各种任务。',
    rubric: [
      { id: 'r-t3-3-a', point: '完整梳理四代方法特点与局限（规则/PCFG → 统计/TF-IDF/N-gram → 深度学习 → LLM SFT/RM/PPO）', weight: 6 },
      { id: 'r-t3-3-b', point: '准确解释 Transformer 位置编码与 Q/K/V 含义及逐层消歧“apple”的工作机制', weight: 6 },
    ],
    pitfalls: '解释 Transformer 时务必点出 Positional Encoding 与 Q、K、V 三者分工及“逐层放大差异”这一 PPT 精髓。',
  },
  {
    id: 'q-t3-4',
    teacherId: 't3-computational',
    branchId: 'computational',
    importance: 'supplement',
    sourceLabel: '综合拓展演练',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题', '论述题'],
    difficulty: '高频进阶',
    suggestedScore: 8,
    promptEn:
      'In the era of Large Language Models, why does NLP still rely on linguistics? Briefly summarize the three big theoretical questions LLMs pose to linguistics.',
    promptZh: '在大语言模型时代，为什么 NLP 依然离不开语言学？简述大模型向语言学提出的三大基本问题。',
    citations: [{ file: '03_计算语言学_02_大语言模型导论_LLMs.pdf', slides: 'Pages 30–35, 45–48' }],
    relatedKnowledgeIds: ['kp-t3-llm'],
    modelAnswerEn:
      'Even with strong LLMs, NLP still needs linguistics in five areas (LLMs pp. 31–35):\n1. Resources: carefully built corpora and lexicons with dialects, styles, and reliable labels.\n2. Evaluation: designing human tests, checking automatic scores, and diagnosing hard cases like anaphora.\n3. Low-resource settings: providing grammar rules and patterns where big data is missing.\n4. Interpretability: giving clear terms for looking inside black-box models.\n5. Study of language: core tasks like parsing and entailment, plus recording endangered languages.\n\nIn return, LLMs ask linguistic theory three big questions (pp. 46–48):\n1. Is language knowledge just word probability P(Word|History) (closer to performance than competence)?\n2. Do LLMs without a body or social life change what a "language user" is?\n3. If LLMs pass semantic tasks only through word co-occurrence, do they understand real meaning or just its shadow?',
    modelAnswerZh:
      '就算有了大模型，NLP 依然在五个方面离不开语言学（LLMs Pages 31–35）：\n1. 资源：建高质量语料库和词典，涵盖方言、文体和标准标注；\n2. 评估：设计人工评测、检查自动打分靠不靠谱、诊断回指等难题；\n3. 低资源场景：缺大数据时，靠语言学规则给模型指方向；\n4. 可解释性：提供专业术语，帮我们看懂黑盒模型内部在算什么；\n5. 语言研究本身：做好句法分析、蕴涵判断，并记录濒危语言。\n\n反过来，大模型也给语言学提出了三大问题（Pages 46–48）：\n1. 语言知识是不是只是一堆概率 `P(Word|History)`（更像语言行为 performance，而不是能力 competence）？\n2. 没有身体、没有社会经历的 LLM，算不算新的“语言使用者”？\n3. 只靠词一起出现的规律就能做对题，大模型到底懂“意义本身”，还是只抓到了“意义的影子”？',
    rubric: [
      { id: 'r-t3-4-a', point: '完整写出 NLP 依赖语言学的五大方面（资源、评估、低资源、可解释性、语言研究使命）', weight: 4 },
      { id: 'r-t3-4-b', point: '准确概括 LLM 的三大理论追问（概率 vs 能力、语言使用者边界、分布式语义 vs 意义本质）', weight: 4 },
    ],
    pitfalls: '五项依赖维度和三大追问均源自《大语言模型导论》后两章原文小标题，切勿用泛泛常识替代。',
  },

  // =========================================================
  // Teacher 4: Applied Linguistics / SLA (4 Candidate Questions)
  // =========================================================
  {
    id: 'q-t4-1',
    teacherId: 't4-sla',
    branchId: 'sla',
    importance: 'core',
    sourceLabel: '考纲范围示例',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['150词短文', '简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    wordTarget: { min: 135, max: 175, label: '考纲要求约 150 词英文作答' },
    promptEn:
      'Write a 150-word response to the following questions: Drawing from the concept of individual differences, which personal trait do you think you could work on given your current circumstances to enhance your second language acquisition? You may state your chosen trait at the outset and explain why it is particularly relevant to your current learning situation and how developing it could support your language learning.',
    promptZh:
      '请用约 150 个英文单词回答：结合“个体差异（individual differences）”概念，立足当前学习处境，你认为自己可着手改善哪一项个人特质来促进二语习得？可在开头点明特质，并结合现状说明其相关性与促进机制。',
    citations: [
      { file: '04_应用语言学_02_情境中的学习者_SLA_Session2.pptx', slides: 'Slides 12–19, 23–24' },
      { file: '04_应用语言学_01_二语习得内在机制_SLA_Session1.pptx', slides: 'Slides 21–29' },
    ],
    relatedKnowledgeIds: ['kp-t4-id', 'kp-t4-context'],
    modelAnswerEn:
      'From the individual differences framework in SLA, the personal trait I most want to improve is lowering speaking anxiety and building stronger risk-taking. As a graduate student living in a non-English-speaking country, I read academic English every day, so my reading is much stronger than speaking freely in real time. However, fear of making grammar or pronunciation mistakes often keeps me quiet during class discussions, which directly limits my real speaking practice.\n\nLowering anxiety and taking more risks can help my SLA in three clear ways. First, speaking more boldly activates Swain’s Output Hypothesis: it forces me to pay attention to grammar and notice gaps in my English knowledge. Second, trying to speak creates real chances for Long’s interaction and negotiation for meaning, so teachers and classmates can give helpful recasts. Finally, repeated speaking practice with less stress helps turn slow, controlled processing into smooth automaticity.',
    modelAnswerZh:
      '【参考英文范文约 146 词，以下为中文构思对照】\n在个体差异框架里，我最想改善的是“降低口语焦虑、提高冒险意愿（risk-taking）”。作为身处非母语环境的研究生，我每天读英文文献，阅读比实时自由口语强很多。但因为怕犯语法或发音错误，课堂讨论总不敢开口，导致练习太少。\n\n这能从三方面帮到二语习得：第一，多开口激活 Swain 输出假说，逼自己注意语法并发现知识缺口（noticing the gap）；第二，敢说才有机会进入 Long 的互动和意义协商，拿到老师同学的重铸（recast）反馈；第三，低焦虑地反复练习，能让又慢又累的受控加工变成流畅的自动加工。',
    rubric: [
      { id: 'r-t4-1-a', point: '开头直接点明属于个体差异框架的可塑特质（如 anxiety / risk-taking / strategies）', weight: 2 },
      { id: 'r-t4-1-b', point: '紧密结合自身当前学习处境说明为何痛点突出', weight: 2 },
      { id: 'r-t4-1-c', point: '运用至少 2 个课程 SLA 机制说明如何起效（Output / Interaction / Noticing / Automaticity）', weight: 3 },
      { id: 'r-t4-1-d', point: '英文表达凝练，字数精准符合 ~150 词要求', weight: 1 },
    ],
    pitfalls: '忌选年龄或学能等不可改变特质，切忌脱离 SLA 理论术语写成空洞鸡汤。',
  },
  {
    id: 'q-t4-2',
    teacherId: 't4-sla',
    branchId: 'sla',
    importance: 'core',
    sourceLabel: '考纲范围示例',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['150词短文', '论述题'],
    difficulty: '高频进阶',
    suggestedScore: 12,
    wordTarget: { min: 135, max: 175, label: '考纲要求约 150 词英文作答' },
    promptEn:
      'Write a 150-word response to the following question: Which of the four hypotheses about adults’ accessibility of Universal Grammar to L2 acquisition — full, no, indirect, or partial — do you find most defensible, and why? You may state your position at the outset and support it with evidence.',
    promptZh:
      '请用约 150 个英文单词回答：关于成人二语习得中普遍语法（UG）可及性的四种假说——完全可及（full）、不可及（no）、间接可及（indirect）与部分可及（partial）——你认为哪一种最具辩护力，为什么？',
    citations: [
      { file: '04_应用语言学_01_二语习得内在机制_SLA_Session1.pptx', slides: 'Slides 5–15, 23' },
      { file: '04_应用语言学_02_情境中的学习者_SLA_Session2.pptx', slides: 'Slides 20–21' },
    ],
    relatedKnowledgeIds: ['kp-t4-ug'],
    modelAnswerEn:
      'Among the four hypotheses about adults’ access to Universal Grammar (UG) in SLA—full, no, indirect, and partial—I think Partial Access is the most convincing. It fits both adults’ real learning success and their clear limits.\n\nFirst, No Access and strict Indirect Access cannot explain why adult learners still follow universal principles like structure-dependency and learn new L2 parameters that are missing in their L1. For example, Chinese learners can still master English head-first relative clauses even though Chinese uses head-last noun phrases. As Session 2 notes, adult grammar is not doomed after puberty, and near-native results really happen. Second, Full Access cannot well explain common adult fossilization, lasting L1 transfer, and repeated errors like dropping third-person -s. Therefore, Partial Access explains the facts best: universal UG principles stay active, while certain L2 parameters become partly limited with age.',
    modelAnswerZh:
      '【参考英文范文约 140 词，以下为中文构思对照】\n关于成人二语习得中普遍语法（UG）的四种假说（完全/不可及/间接/部分），我觉得**部分可及假说（Partial Access）**最站得住脚，因为它同时解释了成人的成功和局限。\n\n一方面，不可及和严格间接可及解释不了：为什么成人依然遵守“结构依赖”原则，还能学会母语没有的新参数（比如汉语中心语在后，中国学习者仍能掌握英语中心语在前的定语从句；Session 2 也说青春期后语法不是注定失败）。另一方面，完全可及又解释不了常见的石化（fossilization）、母语迁移和第三人称单数 -s 反复漏掉。所以部分可及最合理：普遍原则还在起作用，但部分参数随年龄受限。',
    rubric: [
      { id: 'r-t4-2-a', point: '开篇直截了当表明所支持的一派假说（如 Partial Access）', weight: 2 },
      { id: 'r-t4-2-b', point: '准确运用 UG “原则 vs 参数”逻辑批驳对立极端假说', weight: 4 },
      { id: 'r-t4-2-c', point: '提供课程证据（结构依赖 / 中心语参数重置 / 成人语法非注定失败 vs 石化）', weight: 4 },
      { id: 'r-t4-2-d', point: '行文紧凑论证有力，词数严守约 150 词要求', weight: 2 },
    ],
    pitfalls: '不要把宝贵的 150 词浪费在逐个背诵四个假说定义上，应开门见山立论并用证据交锋。',
  },
  {
    id: 'q-t4-3',
    teacherId: 't4-sla',
    branchId: 'sla',
    importance: 'high',
    sourceLabel: '课件高频延伸',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题'],
    difficulty: '高频进阶',
    suggestedScore: 12,
    promptEn:
      'Compare the three internal mechanisms in SLA (Universal Grammar, Connectionism, and the Information-Processing Approach). In your answer, explain what "grammar leaks," the U-shaped developmental curve, fossilization, and Schmidt’s "noticing" mean.',
    promptZh: '对比二语习得中的三大内在机制（普遍语法、联结主义与信息加工观），并解释“语法渗漏（grammar leaks）”、U形发展曲线、化石化（fossilization）与注意（noticing）。',
    citations: [{ file: '04_应用语言学_01_二语习得内在机制_SLA_Session1.pptx', slides: 'Slides 5–32' }],
    relatedKnowledgeIds: ['kp-t4-internal', 'kp-t4-ug'],
    modelAnswerEn:
      'SLA Session 1 compares three views of internal L2 learning (Slide 32):\n1. Universal Grammar (UG): Learners use inborn principles and reset parameters using input (e.g., head-first vs. head-last).\n2. Connectionism: Instead of storing fixed rules, the brain builds stronger links through repeated input. Because no rule covers 100% of cases (e.g., plural -s fails on children, sheep, mice), "grammar leaks." Learners need rich context and practice.\n3. Information-Processing Approach: Our attention is limited. With practice, slow Controlled processing becomes fast Automatic processing.\n   • U-shaped curve (Slide 25): went → goed → went. The middle mistake shows the learner is rebuilding grammar rules, not going backward.\n   • Fossilization (Slide 23): Mistakes like "She work" become automatic before being fixed. Learners stop noticing them, so exposure alone does not help ("the price of fluency").\n   • Noticing (Schmidt, Slides 26–28): The gate turning input into intake. It depends on frequency, salience, teaching, task needs, readiness, and working memory.',
    modelAnswerZh:
      'Session 1 用三个视角解释二语习得的内在机制（Slide 32）：\n1. 普遍语法（UG）：靠先天原则，根据输入重设参数（如中心语在前还是在后）。\n2. 联结主义（Connectionism）：大脑不是死存规则，而是靠大量接触加强概率联结。因为规则总有例外（如复数 -s 对 children/sheep/mice 不管用），这就叫**“语法渗漏（grammar leaks）”**，要靠多在语境里重复接触来补。\n3. 信息加工观（Information-Processing）：人的注意力有限，练习多了，慢速的**受控加工**会变成流畅的**自动加工**。\n   • **U 形曲线**（went → goed → went）：中间出错不是退步，是在重新整理规则；\n   • **化石化（fossilization）**：像 “She work” 这种错形式还没改就先自动化了，人不再注意它，光多听也没用（“流利度的代价”）；\n   • **注意（Noticing）**：把输入（input）变成内化（intake）的门槛，受频率、显眼度、教学指导等影响。',
    rubric: [
      { id: 'r-t4-3-a', point: '清晰对比 UG、联结主义与信息加工三大内在视角', weight: 4 },
      { id: 'r-t4-3-b', point: '准确解释 grammar leaks 与 U-shaped curve（went→goed→went）', weight: 4 },
      { id: 'r-t4-3-c', point: '准确解释 fossilization（自动不再注意/流利度的代价）与 Schmidt Noticing 门槛', weight: 4 },
    ],
    pitfalls: '务必用 PPT 原例（复数渗漏、went→goed→went、She work）作证，且写清 Fossilization 发生于“自动化后不再分配注意力”。',
  },
  {
    id: 'q-t4-4',
    teacherId: 't4-sla',
    branchId: 'sla',
    importance: 'high',
    sourceLabel: '课件高频延伸',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn:
      'Why is comprehensible input "necessary but not sufficient" for second language acquisition? Explain how Krashen’s Input Hypothesis, Long’s Interaction Hypothesis, and Swain’s Output Hypothesis complement one another (and briefly note the age consensus under the Critical Period).',
    promptZh: '为什么“可理解输入”对二语习得而言只是必要条件而非充分条件？说明输入假说、互动假说与输出假说如何互补，并简述关键期假说的实证共识。',
    citations: [{ file: '04_应用语言学_02_情境中的学习者_SLA_Session2.pptx', slides: 'Slides 11–17, 20–21' }],
    relatedKnowledgeIds: ['kp-t4-context'],
    modelAnswerEn:
      'Krashen’s Input Hypothesis says learners need comprehensible input just above their current level (i+1). However, input alone is "necessary but not sufficient." You can watch 500 hours of English TV and still not speak well, because you can guess the meaning from context and skip grammar (Session 2, Slides 11–13).\n\nTwo other ideas fill this gap:\n1. Long’s Interaction Hypothesis (1996): In real conversation, negotiation for meaning—confirmation checks, clarification requests, and recasts—connects input to learners’ attention and gives helpful negative evidence.\n2. Swain’s Output Hypothesis: Speaking or writing forces learners to use grammar, notice gaps in their knowledge, and test their guesses. As the PPT summarizes: "Input is the fuel; interaction is the engine; output is the road test."\n3. Critical Period (Slides 20–21): Research shows age strongly affects pronunciation/accent after puberty, while grammar and vocabulary can still be learned well.',
    modelAnswerZh:
      'Krashen 的输入假说认为习得需要略高于当前水平的可理解输入（i+1）。但输入只是“必要不充分”条件——看 500 小时英文电视照样说不利索，因为光靠上下文就能猜懂意思，根本没认真处理语法（Slides 11–13）。\n\n所以还要靠另外两个假说补齐：\n1. **Long 互动假说（1996）**：聊天时的确认核实（confirmation checks）、澄清请求（clarification requests）和重铸（recasts），能把注意力拉到语言错误上，给出纠偏信息（negative evidence）；\n2. **Swain 输出假说**：说和写会逼自己动用语法、发现缺口并验证猜想。PPT 金句很好背：**“输入是燃料，互动是引擎，输出是路测。”**\n3. **关键期结论（Slides 20–21）**：青春期后，年龄对**口音/发音**影响最大，但**语法和词汇**依然学得会。',
    rubric: [
      { id: 'r-t4-4-a', point: '阐明 i+1 输入为何必要但不充分（理解可绕过句法）', weight: 2 },
      { id: 'r-t4-4-b', point: '解释 Long 互动假说（意义协商/recast）与 Swain 输出假说（逼迫句法加工/发现缺口）', weight: 4 },
      { id: 'r-t4-4-c', point: '准确概括关键期实证结论：口音最敏感，语法与词汇非绝境', weight: 2 },
    ],
    pitfalls: '不要遗漏 Long 的三个具体互动动作（confirmation check, clarification request, recast）及关键期中“口音 vs 语法”的区分。',
  },

  // =========================================================
  // Teacher 5 (楚军) · Semantics (5 Candidate Questions)
  // =========================================================
  {
    id: 'q-t5-sem1',
    teacherId: 't5-chu',
    branchId: 'semantics',
    importance: 'core',
    sourceLabel: '考纲重点 1',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn:
      'Differentiate the three semantic terms: denotation, reference, and sense, with examples.',
    promptZh: '请辨析语义学中的三个重要术语：指示意义（denotation）、所指意义（reference）与关系意义（sense），并举例说明。',
    citations: [{ file: '05_楚军_语义学01_导论_Introduction.ppt', slides: 'Slides 3–4' }],
    relatedKnowledgeIds: ['kp-t5-sem1'],
    modelAnswerEn:
      '1. Denotation: A word-to-world link between a word and a whole class of things in the real world. It is fixed (invariant) and does not change with the situation (utterance-independent). For example, "dog" denotes all dogs as a class.\n2. Reference: A link between words and the specific thing, event, action, or quality they point to when spoken in a real context. It is changeable (variable) and depends on the situation (utterance-dependent). For example, "the dog", "my dog", or "the dog biting the postman" point to different dogs in different situations.\n3. Sense: The network of meaning links between one word and other words inside the same language. It is a word-to-word, interlexical, and intralingual link—it stays inside the language system. For example, the sense of "bachelor" comes from its links with "unmarried", "adult", "male", and "spinster".',
    modelAnswerZh:
      '1. Denotation（指示意义）：词和现实世界中“一整类东西”的联系（word-to-world）。它是固定的（invariant），不随说话场合变化（utterance-independent）。比如词汇 “dog” 指的是现实世界里所有狗这一类。\n2. Reference（所指意义）：在具体说话场合里，词语指向的“某一个具体事物、事件或性质”。它是可变的（variable），依赖具体语境（utterance-dependent）。比如 “the dog / my dog / the dog biting the postman” 在不同场景下指各自不同的狗。\n3. Sense（关系意义）：同一门语言内部，一个词和其他词之间的语义关系网络（word-to-word），属于词际、语言内部的关系（interlexical & intralingual）。比如 “bachelor” 的关系意义就是它和 “unmarried / adult / male / spinster” 之间的联系。',
    rubric: [
      { id: 'r-t5-s1-a', point: 'Denotation：word-to-world 关系、指向类别、invariant 且 utterance-independent + 实例', weight: 3 },
      { id: 'r-t5-s1-b', point: 'Reference：词与特定实物/事件关系、variable 且 utterance-dependent + 实例', weight: 3 },
      { id: 'r-t5-s1-c', point: 'Sense：word-to-word 语义关系网络、intralingual / interlexical 语言系统内部关系', weight: 2 },
    ],
    pitfalls: '容易混淆 Denotation 与 Reference：记住“词典层面固定指向整类事物 = Denotation；说话时临时指向某一只具体的狗 = Reference”。',
  },
  {
    id: 'q-t5-sem2',
    teacherId: 't5-chu',
    branchId: 'semantics',
    importance: 'core',
    sourceLabel: '考纲重点 2',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn: 'Briefly explain the seven types of lexical meanings with English examples.',
    promptZh: '简述词汇意义的七种类型，并给出英语实例。',
    citations: [{ file: '05_楚军_语义学02_词义七大类型_Word_Meanings.ppt', slides: 'Slides 3–15' }],
    relatedKnowledgeIds: ['kp-t5-sem2'],
    modelAnswerEn:
      '1. Denotative (conceptual/cognitive/logical) meaning: The core, literal meaning linking a word to the real world (e.g., "woman" = [+Human +Adult -Male]).\n2. Connotative meaning: Extra ideas or associations people add to a word (e.g., "woman" suggests "gentle, emotional"; "Tom is a pig").\n3. Stylistic meaning: How formal or casual a word sounds depending on the situation, relationship, and topic (e.g., horse [neutral] / steed [poetic] / nag [slang]; home / residence / abode).\n4. Affective meaning: The speaker’s attitude or feeling—good or bad. This includes Purr words (positive, like slender, statesman) and Snarl words (negative, like skinny, politician).\n5. Reflected meaning: Another meaning or taboo idea pops into mind when we hear a word, so people prefer polite words (e.g., "communication" instead of "intercourse"; "abdomen" instead of "belly").\n6. Collocative meaning: Meaning a word gets from the words it usually goes with (e.g., "a blade of grass", "a herd of cattle", "a man of sense", not *"of meaning").\n7. Thematic meaning: Meaning shaped by word order and focus (e.g., "Mrs. Smith donated the first prize" vs. "The first prize was donated by Mrs. Smith").',
    modelAnswerZh:
      '词汇意义有七种（Slides 3–15）：\n1. Denotative meaning（指示/概念意义）：最核心的字面意思，把词和现实事物连起来，如 woman = 成年女性人类。\n2. Connotative meaning（内涵意义）：字面意思之外带来的联想，如 woman 让人想到温柔、感性，或 Tom is a pig。\n3. Stylistic meaning（文体意义）：正式还是随便，取决于场合和关系，如 horse（中性）/ steed（诗体）/ nag（俚语）；home / residence / abode。\n4. Affective meaning（情感意义）：说话人的褒贬态度，包括褒义 Purr words（slender, statesman）和贬义 Snarl words（skinny, politician）。\n5. Reflected meaning（反映意义）：听到一个词会联想到另一个意思或忌讳，所以人们改用委婉词（如用 abdomen 替 belly、Cheers! 替 Bottoms up!）。\n6. Collocative meaning（搭配意义）：靠固定搭配带出来的意思，如 a blade of grass、a herd of cattle、a man of sense。\n7. Thematic meaning（主位意义）：靠调整语序和重点表达的意思差别，如主动句 Mrs. Smith donated the first prize 和被动句 The first prize was donated by Mrs. Smith。',
    rubric: [
      { id: 'r-t5-s2-a', point: '完整写出 7 类词汇意义的英文术语（不得遗漏）', weight: 2 },
      { id: 'r-t5-s2-b', point: '每类界定准确（尤注意区分内涵联想 vs 情感褒贬 Purr/Snarl、反映意义与禁忌委婉）', weight: 4 },
      { id: 'r-t5-s2-c', point: '每类配以贴切的英语例词或对比句', weight: 2 },
    ],
    pitfalls: '7 类缺项会按项扣分，尤其容易漏掉 Reflected meaning（反映意义）或混淆 Thematic meaning（主位意义）。',
  },
  {
    id: 'q-t5-sem3',
    teacherId: 't5-chu',
    branchId: 'semantics',
    importance: 'core',
    sourceLabel: '考纲重点 3',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '高频进阶',
    suggestedScore: 8,
    promptEn:
      'What are the five major types of sense relations between words? Briefly define each and give subtypes/examples.',
    promptZh: '词汇之间的五大语义关系（sense relations）是什么？请简述各自定义并给出子类或实例。',
    citations: [{ file: '05_楚军_语义学03_词义关系_Sense_Relations.ppt', slides: 'Slides 2–40' }],
    relatedKnowledgeIds: ['kp-t5-sem3'],
    modelAnswerEn:
      'The five sense relations split into form-meaning relations (1–3) and meaning-meaning relations (4–5):\n1. Synonymy: Different words with the same core meaning. Complete synonyms are rare (fatherland–motherland). Most are relative synonyms that differ in degree (small–tiny), feeling (thrifty–niggardly), style (horse–steed), or collocation (a herd of cattle vs. a flock of sheep).\n2. Polysemy: One word with several related meanings (e.g., "table", "hand"). It has a primary meaning over time and a central meaning today, growing by radiation or concatenation (e.g., "candidate").\n3. Homonymy: Different, unrelated words sharing sound or spelling. There are four types: homophones (same sound: sun–son), homographs (same spelling: bow, lead), homoforms (same grammar form: found), and perfect homonyms (same sound and spelling: bank, page).\n4. Hyponymy: A specific word (hyponym/subordinate, e.g., red, walk/stride) is included inside a general word (superordinate, e.g., color, go).\n5. Antonymy: Words with opposite meanings, in three types: Contraries/gradable (rich–poor), Complementaries/either-or (alive–dead), and Conversives/two-way pairs (lend–borrow).',
    modelAnswerZh:
      '词际五大语义关系分两组——形义关系（1–3）和义际关系（4–5）（Slides 2–3）：\n1. Synonymy（同义关系）：词形不同、核心意思相同。分绝对同义词（少见，如 fatherland–motherland）和相对同义词（在程度、感情、文体、搭配上不同，如 thrifty–niggardly、horse–steed）。\n2. Polysemy（一词多义）：同一个词有好几个有关联的意思（如 hand, table），靠辐射（radiation）或连锁（concatenation，如 candidate）演变出来。\n3. Homonymy（同形同音异义）：毫无关系的词碰巧读音或拼写一样，分四类：完全同音同形（bank）、同音异形（sun–son）、同形异音（lead/bow）、同形语法形式（found）。\n4. Hyponymy（上下义关系）：小类词（hyponym，如 red, tulip）的意思被包在大类词（superordinate，如 color, flower）里面。\n5. Antonymy（反义关系）：意思相反，分三类：等级反义词（Contraries: rich–poor）、非此即彼的互补反义词（Complementaries: alive–dead）、互逆的关系反义词（Conversives: lend–borrow）。',
    rubric: [
      { id: 'r-t5-s3-a', point: '列出并准确界定全部 5 类关系（Synonymy, Polysemy, Homonymy, Hyponymy, Antonymy）', weight: 4 },
      { id: 'r-t5-s3-b', point: '包含关键子类区分：反义三类（Contraries / Complementaries / Conversives）及同音同形四类等', weight: 2 },
      { id: 'r-t5-s3-c', point: '为五类关系分别提供准确 PPT 实例', weight: 2 },
    ],
    pitfalls: '不要漏写 Hyponymy（上下义）或只答 Antonymy 而忘掉 Contraries / Complementaries / Conversives 三大语义子类。',
  },
  {
    id: 'q-t5-sem4',
    teacherId: 't5-chu',
    branchId: 'semantics',
    importance: 'core',
    sourceLabel: '考纲重点 4',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题', '实例分析'],
    difficulty: '压轴难点',
    suggestedScore: 12,
    promptEn:
      'What is Componential Analysis (CA)? Explain how CA can be applied to (1) differentiate synonyms and (2) explain sense relations among words, and briefly evaluate its limitations.',
    promptZh: '什么是义素分析（Componential Analysis）？请论述如何运用义素分析（1）区分同义词、（2）解释词际语义关系，并简评其局限性。',
    citations: [{ file: '05_楚军_语义学04_义素分析_Componential_Analysis.ppt', slides: 'Slides 3–20' }],
    relatedKnowledgeIds: ['kp-t5-sem4'],
    modelAnswerEn:
      'Componential Analysis (CA; Leech 1981: 84) breaks a word’s meaning into small semantic features (sememes) and labels them with "+" and "-" (e.g., woman = [+Human +Adult -Male]).\n\n(1) Separating synonyms (Slides 16–17): Complete synonyms have the exact same formula (e.g., "mother" = "female parent" = [+Human +Adult -Male +Married +Parent]). Relative synonyms share the core features but differ on five extra markers:\n• [Semantic Coverage]: agriculture > agronomy > farming.\n• [Connotation]: resolute [+Apprec.] vs. obstinate [-Apprec.] vs. stubborn [neutral].\n• [Intensity]: small–tiny–minute.\n• [Manner]: bring vs. take vs. fetch.\n• [Stylistic Coloring]: horse [neutral] vs. steed [poetic] vs. nag [slang].\n\n(2) Explaining sense relations (Slides 18–20):\n• Synonymy: same core features.\n• Polysemy: one word adds or drops features across senses—e.g., "man": [+Human] (all people), [+Human +Adult +Male] (male adult), [+Human +Adult +Male +Married] (husband).\n• Antonymy: same formula except one opposite sign—e.g., father [+Male] vs. mother [-Male].\n• Hyponymy: the hyponym has all features of the superordinate plus extra ones—e.g., human beings → woman → wife → mother.\n\nLimitations (Slides 9–10): CA works only for words with clear +/- pairs; it falls into a "vicious circle" by explaining English words with other English words; and it ignores real-world and context meanings (e.g., "Be a man!").',
    modelAnswerZh:
      '义素分析（CA，Leech 1981: 84）就是把词义拆成最小的语义特征（义素），用正负号 `+/-` 写出来（如 woman = [+Human +Adult -Male]）。\n\n（1）区分同义词（Slides 15–17）：完全同义词公式一模一样（如 mother 和 female parent）。相对同义词核心特征相同，但在五个附加标记上有区别：\n• [Semantic Coverage 语义覆盖面]：agriculture > agronomy > farming；\n• [Connotation 感情色彩]：resolute（褒）vs obstinate（贬）vs stubborn（中性）；\n• [Intensity 程度]：small, tiny, minute；\n• [Manner 方式]：bring / take / fetch；\n• [Stylistic Coloring 文体色彩]：horse（中性）/ steed（诗体）/ nag（俚语）。\n\n（2）解释四种词义关系（Slides 18–20）：① 同义：核心特征全相同；② 一词多义（以 man 为例）：特征加减得到不同意思，如 [+Human]（人类）→ [+Human +Male +Adult]（男人）→ [+Human +Male +Adult +Married]（丈夫）；③ 反义：只有一个关键特征正负相反，如 father [+Male] vs mother [-Male]；④ 上下义：下义词包含上义词的全部特征，还多出限定特征（human beings → woman → wife → mother）。\n\n（3）三大局限（Slides 9–10）：只适用于好拆成 +/- 的部分词群；用英语词解释英语词会陷入“恶性循环”；解释不了现实属性和语境里的延伸义（如 “Be a man!”）。',
    rubric: [
      { id: 'r-t5-s4-a', point: '准确定义 CA 及其二元 +/- 语义公式（附如 woman/man 例）', weight: 2 },
      { id: 'r-t5-s4-b', point: '用 5 个语义标记（覆盖面/褒贬/强度/方式/文体）说明如何精细区分同义词', weight: 4 },
      { id: 'r-t5-s4-c', point: '以具体义素式解释全部 4 种词义关系（Synonymy, Polysemy, Antonymy, Hyponymy）', weight: 4 },
      { id: 'r-t5-s4-d', point: '补充 CA 的三大局限（词汇覆盖有限、循环解释、缺乏客观语义阐释）', weight: 2 },
    ],
    pitfalls: '区分同义词时不能只说“+ 或 - 不同”，必须点出课件 Slide 16–17 给出的 [Connotation]、[Intensity]、[Stylistic Coloring] 等五个专业标记。',
  },
  {
    id: 'q-t5-sem5',
    teacherId: 't5-chu',
    branchId: 'semantics',
    importance: 'core',
    sourceLabel: '考纲重点 4 · 实例分析',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['实例分析', '论述题'],
    difficulty: '压轴难点',
    suggestedScore: 12,
    promptEn:
      'Why is lexical Componential Analysis insufficient for sentence meaning? Explain Predication Analysis—specifically monadic (one-place) and dyadic (two-place) predicates—and use it to analyze: (1) "My wife has a new dog" vs. "My new wife has a dog"; and (2) "John is sleeping" vs. "John is eating."',
    promptZh:
      '为什么词汇层面的义素分析不足以解释句子意义？请阐释述谓分析（Predication Analysis）中的一元谓词（monadic predicate）与二元谓词（dyadic predicate），并运用语义学知识分析以下语言实例：(1) "My wife has a new dog" 与 "My new wife has a dog"；(2) "John is sleeping" 与 "John is eating."',
    citations: [{ file: '05_楚军_语义学05_句义与述谓分析_Predication_Analysis.ppt', slides: 'Slides 2–12, 15–17' }],
    relatedKnowledgeIds: ['kp-t5-sem4'],
    modelAnswerEn:
      'Sentence meaning is not just the sum of word meanings (Slide 2). For example, "My wife has a new dog", "My new wife has a dog", and "My new dog has a wife" use the same words, yet mean completely different things. Word-level CA cannot explain this. Instead, Predication Analysis splits a sentence into a main Predicate and its Arguments (Slides 3–6):\n• Monadic (one-place, P1) predicate: takes one argument, written (a : P), e.g., "Alsatians are large" → (Alsatians : Large).\n• Dyadic (two-place, P2) predicate: takes two arguments and shows the relation/direction between them, written (a . P . b), e.g., "A man is in front of a woman" → (a man . In Front Of . a woman).\n\nAnalysis of the two pairs:\n(1) "My wife has a new dog" vs. "My new wife has a dog": Both use the dyadic predicate HAVE (possessor . Have . possessed). The word "new" is a downgraded qualifying predication (Slide 17) attached to a different argument. In sentence 1, (x : New) describes "dog"; in sentence 2, (y : New) describes "wife." That change gives a very different meaning.\n(2) "John is sleeping" vs. "John is eating": They look the same on the surface, but differ in predicate type (Slide 12). "Sleep" is a true monadic predicate: (John : Sleep). "Eat" is actually a dyadic predicate with an unstated null argument (Ø): (John . Eat . Ø).',
    modelAnswerZh:
      '句子意思不是把单词意思简单加起来（Slide 2）。比如 “My wife has a new dog”、“My new wife has a dog” 和 “My new dog has a wife” 用的词完全一样，意思却天差地别——光做词的义素分析解释不了。所以要用**述谓分析（Predication Analysis）**，把命题拆成主控的**谓词（Predicate）**和受它支配的**论元（Arguments）**（Slides 3–6）：\n• **一元谓词（Monadic / P1）**：只带 1 个论元，写成 `(a : P)`，如 `(Alsatians : Large)`；\n• **二元谓词（Dyadic / P2）**：带 2 个论元并标出关系方向，写成 `(a . P . b)`，如 `(a man . In Front Of . a woman)`。\n\n两组实例分析：\n（1）两句主谓词都是二元谓词 `HAVE`（拥有者 . Have . 被拥有者），区别在于 “new” 作为**降级修饰述谓（downgraded qualifying predication，Slide 17）**挂在不同论元上：第一句 `(x : New)` 修饰 `dog`，第二句 `(y : New)` 修饰 `wife`，句子意思就完全变了。\n（2）“John is sleeping” 和 “John is eating” 表面句式一样，但谓词价位不同（Slide 12）：前者是真正的一元谓词 `(John : Sleep)`；后者逻辑上必须有“吃的东西”，只是省略了，实质上是带**空论元（null argument `Ø`）**的二元谓词，写成 `(John . Eat . Ø)`。',
    rubric: [
      { id: 'r-t5-s5-a', point: '解释词义相加假说的失败与述谓分析（Predicate 支配 Argument）的必要性', weight: 2 },
      { id: 'r-t5-s5-b', point: '准确定义并给出公式：Monadic (P1: (a : P)) 与 Dyadic (P2: (a . P . b))', weight: 4 },
      { id: 'r-t5-s5-c', point: '实例(1)正确分析出“new”作为降级述谓分别附着于 dog 与 wife 两个不同论元上', weight: 3 },
      { id: 'r-t5-s5-d', point: '实例(2)点明 sleep 为一元谓词、eat 为带空论元 Ø 的二元谓词 (John . Eat . Ø)', weight: 3 },
    ],
    pitfalls: 'PPT Slide 12 专门对比了 John is eating vs John is sleeping 的一元与“二元+空论元 Ø”差异，如果把 John is eating 误判为一元谓词就踩中了出题人的核心陷阱。',
  },

  // =========================================================
  // Teacher 5 (楚军) · Sociolinguistics (5 Candidate Questions)
  // =========================================================
  {
    id: 'q-t5-soc1',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    importance: 'core',
    sourceLabel: '考纲重点 5',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题'],
    difficulty: '基础必拿',
    suggestedScore: 12,
    promptEn:
      'Discuss the relationship between language and culture, referring to anthropological and sociolinguistic perspectives (including Goodenough, British contextualism, and the Sapir-Whorf Hypothesis).',
    promptZh: '论述语言与文化之间的关系（请结合人类学语言学与社会语言学视角，包含 Goodenough 观点、英国情景学派及萨丕尔-沃尔夫假说）。',
    citations: [
      { file: '05_楚军_社会语言学_Language_Culture_Society.ppt', slides: 'Slides 2–9' },
      { file: '05_楚军_语义学01_导论_Introduction.ppt', slides: 'Slides 8–10' },
    ],
    relatedKnowledgeIds: ['kp-t5-soc1'],
    modelAnswerEn:
      'Culture is the shared set of signs, values, beliefs, knowledge, and habits of a community (Slides 2–4). Language and culture shape each other closely in three ways:\n1. Language is part of culture and carries it: Goodenough (1957) says "a society’s language is an aspect of its culture… the relation of language to culture is that of part to whole" (Slide 5). Language stores culture and passes it to the next generation.\n2. Culture shapes how we use language: In the British tradition (Slides 6–7), Malinowski saw language as action inside daily cultural life; Firth proposed the Context of Situation; and Halliday treated language as a social tool for "Meaning Potential." In North America, Boas, Sapir, and Whorf studied cultural context in the Ethnography of Communication (Slide 8).\n3. Language affects thought and worldview: The Sapir-Whorf Hypothesis (Slide 9) has two versions—a strong version (Linguistic determinism: language controls how we think) and a weak version (Linguistic relativism: different languages guide speakers to notice different things). Today, linguists reject extreme determinism, but accept the two-way influence between language, culture, and thought.',
    modelAnswerZh:
      '文化是一个群体共有的符号、价值观、信仰、知识和行为习惯（Slides 2–4）。语言和文化互相影响，可以分三点答：\n1. **语言是文化的一部分，也是载体**：Goodenough（1957）说得最直接——“一个社会的语言是其文化的一个方面……语言与文化是**部分与整体（part to whole）**的关系”（Slide 5）。语言把文化记下来并传给下一代。\n2. **文化决定语言怎么用**：英国学派（Slides 6–7）里，Malinowski 把语言看成文化生活里的行动；Firth 提出**情景语境（Context of Situation）**；Halliday 把语言看作实现“意义潜势（Meaning Potential）”的社会符号。北美学派 Boas、Sapir 和 Whorf 则推动了交际民族志（Ethnography of Communication）（Slide 8）。\n3. **语言反过来影响思维**：萨丕尔-沃尔夫假说（Sapir-Whorf Hypothesis，Slide 9）分两版——强版**语言决定论（linguistic determinism）**和弱版**语言相对论（linguistic relativism）**。现在学界一般不接受强决定论，但认同温和的相对论，即语言、文化和思维互相影响。',
    rubric: [
      { id: 'r-t5-soc1-a', point: '界定文化与 Goodenough (1957) “部分与整体 (part to whole)”关系', weight: 3 },
      { id: 'r-t5-soc1-b', point: '阐明文化对语言的影响及英美人类学派（Malinowski / Firth / Halliday / Boas 等）贡献', weight: 4 },
      { id: 'r-t5-soc1-c', point: '阐释 Sapir-Whorf 假说的强版（决定论）与弱版（相对论）并作客观评析', weight: 5 },
    ],
    pitfalls: '避免只用日常常识空谈“语言表达文化”，需准确写出 Goodenough、Firth Context of Situation、Sapir-Whorf 两版假说等学术锚点。',
  },
  {
    id: 'q-t5-soc2',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    importance: 'high',
    sourceLabel: '考纲重点 6',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn:
      'What are Eugene Nida’s five classifications of sub-cultures in cross-cultural communication, and what five features of English words does Nida generalize?',
    promptZh: '请列举尤金·奈达（Eugene Nida）在跨文化交际中划分的五类亚文化，以及他总结的英语词汇的五大特征。',
    citations: [{ file: '05_楚军_社会语言学_Language_Culture_Society.ppt', slides: 'Slides 10–11' }],
    relatedKnowledgeIds: ['kp-t5-soc2'],
    modelAnswerEn:
      'In translation and cross-cultural communication, Eugene Nida lists five types of sub-culture (Slide 10):\n1. Ecology (geography and climate);\n2. Material culture (food, clothes, tools, everyday objects);\n3. Social culture (customs, family ties, social systems);\n4. Religious culture (beliefs, taboos, religious references);\n5. Linguistic culture (sound, word, and grammar habits of a language).\n\nNida also lists five features of English words (Slide 11):\n1. Words are polysemantic (one word has many meanings in different contexts);\n2. Words are sometimes idiomatically-governed;\n3. Words are stylistically-governed;\n4. Words are sometimes culturally-specific;\n5. One-to-one equivalents across languages are possible, but few.',
    modelAnswerZh:
      '从翻译和跨文化交际出发，Eugene Nida 把亚文化分成五类（Slide 10）：\n1. Ecology（生态文化：地理、气候）；\n2. Material culture（物质文化：吃穿用度、工具）；\n3. Social culture（社会文化：风俗、亲属关系、制度）；\n4. Religious culture（宗教文化：信仰、禁忌、典故）；\n5. Linguistic culture（语言文化：语音、词汇和语法习惯）。\n\n同时他总结了英语词汇的五个特点（Slide 11）：\n1. 一词多义（polysemantic）；\n2. 有时受习语支配（idiomatically-governed）；\n3. 受文体风格支配（stylistically-governed）；\n4. 有时带特定文化含义（culturally-specific）；\n5. 跨语言“一对一完全对应”虽然有，但很少（possible, but few）。',
    rubric: [
      { id: 'r-t5-soc2-a', point: '准确列出 Nida 五类亚文化（ecology / material / social / religious / linguistic）', weight: 4 },
      { id: 'r-t5-soc2-b', point: '准确列出英语词汇 5 大特征（polysemantic / idiomatically / stylistically / culturally-specific / few 1-to-1 equivalents）', weight: 4 },
    ],
    pitfalls: '两份五条清单容易混淆记漏，考前务必对照 Slide 10–11 逐字默写一遍英文名称。',
  },
  {
    id: 'q-t5-soc3',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    importance: 'high',
    sourceLabel: '考纲重点 7',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn: 'What are the differences between sociolinguistics and the sociology of language?',
    promptZh: '社会语言学（sociolinguistics）与语言社会学（sociology of language）之间有哪些区别？',
    citations: [{ file: '05_楚军_社会语言学_Language_Culture_Society.ppt', slides: 'Slides 12–15' }],
    relatedKnowledgeIds: ['kp-t5-soc3'],
    modelAnswerEn:
      '1. Definition and focus: Sociolinguistics (micro-sociolinguistics) is the study of language in relation to society. It looks at how social context shapes language variation, structure, and meaning (with theoretical and applied branches). Sociology of Language (macro-sociolinguistics) is the study of society in relation to language. It uses language to study big social topics like language policy, bilingualism, and social inequality (Slides 12–13).\n2. Main difference: As Slide 14 notes, the difference is mostly about emphasis—whether the researcher cares more about language or about society, and whether they are better at studying language structure or social structure.',
    modelAnswerZh:
      '两者的区别抓紧两句话就够（Slides 12–14）：\n1. **定义与方向刚好相反**：社会语言学（Sociolinguistics，微观 micro-sociolinguistics）是“结合社会来研究语言（language in relation to society）”，重点看社会怎么影响语言变化；语言社会学（Sociology of language，宏观 macro-sociolinguistics）是“结合语言来研究社会（society in relation to language）”，重点通过语言研究语言政策、双语、社会不平等这类大问题。\n2. **核心差异在侧重点（Slide 14）**：它们不是完全割裂的，主要看研究者对“语言”还是“社会”更感兴趣，以及更擅长分析语言结构还是社会结构。',
    rubric: [
      { id: 'r-t5-soc3-a', point: '准确写出互逆定义：language in relation to society (micro) vs society in relation to language (macro)', weight: 4 },
      { id: 'r-t5-soc3-b', point: '阐明差异本质在于研究兴趣重心与语言/社会结构分析专长（Slide 14）并举例说明', weight: 4 },
    ],
    pitfalls: '不要把两者的“language in relation to society”与“society in relation to language”写反。',
  },
  {
    id: 'q-t5-soc4',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    importance: 'core',
    sourceLabel: '考纲重点 8',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn:
      'Explain the differences between dialect and register, and list Halliday’s three variables characterizing register.',
    promptZh: '请解释方言（dialect）与语域（register）的区别，并列出 Halliday 用于描写语域的三个变量。',
    citations: [{ file: '05_楚军_社会语言学_Language_Culture_Society.ppt', slides: 'Slides 27–31' }],
    relatedKnowledgeIds: ['kp-t5-soc4'],
    modelAnswerEn:
      '1. Dialect vs. Register (Slide 30): Dialects are varieties by USER—they show "who (or what) you are." They come from where you live (regional dialects mapped by isoglosses) or your social group like class, age, and gender (social dialects/sociolects), and they stay fairly fixed. Registers are varieties by USE—they show "what you are doing" in a certain situation. The same person often switches registers (e.g., legal language vs. casual chat).\n2. Halliday’s three variables for register (Slide 31):\n• Field: the topic and purpose ("why" and "about what").\n• Tenor: the relationship between speakers ("to whom").\n• Mode: the channel, like speech or writing ("how").',
    modelAnswerZh:
      '一、方言和语域的区别（Slide 30）：\n• **Dialect（方言）**：按**使用者（user）**分，说明“你是谁（who/what you are）”。包括地区差异（地域方言，用等语线划分）和社会阶层/年龄/性别差异（社会方言 sociolect），一般比较固定。\n• **Register（语域）**：按**使用场合/用途（use）**分，说明“你在做什么（what you are doing）”。同一个人会随场合随时切换（比如法律文书 vs 平时闲聊）。\n二、Halliday 描述语域的三个变量（Slide 31）：\n1. **Field（语场）**：谈什么主题、为什么谈（why & about what）；\n2. **Tenor（语旨）**：交际双方是什么关系（to whom）；\n3. **Mode（语式）**：用什么渠道，口语还是书面语（how）。',
    rubric: [
      { id: 'r-t5-soc4-a', point: '点明“user vs use”以及“who you are vs what you are doing”核心对照', weight: 4 },
      { id: 'r-t5-soc4-b', point: '简述地域/社会方言与动态语域切换特征', weight: 1 },
      { id: 'r-t5-soc4-c', point: '准确写出 Halliday 三变项：Field, Tenor, Mode 及其对应解释', weight: 3 },
    ],
    pitfalls: '写 Field / Tenor / Mode 时务必对应好“why & about what”、“to whom”、“how”，不可混淆。',
  },
  {
    id: 'q-t5-soc5',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    importance: 'high',
    sourceLabel: '考纲重点 9',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '高频进阶',
    suggestedScore: 8,
    promptEn:
      'How does non-verbal behavior function in speech communication? Explain its three major categories of markers.',
    promptZh: '非言语行为（non-verbal behavior）在言语交际中如何发挥作用？请阐释其三大类标记。',
    citations: [{ file: '05_楚军_社会语言学_Language_Culture_Society.ppt', slides: 'Slides 46–49' }],
    relatedKnowledgeIds: ['kp-t5-soc5'],
    modelAnswerEn:
      'As Abercrombie said, "We speak with our vocal organs, but we converse with our entire bodies" (Slide 46). Non-verbal behavior plays three main roles:\n1. Relation-markers (Slides 46–47): Physical distance shows social distance (power and solidarity). Standing close supports solidarity-face, but standing too close enters personal space and threatens power-face. So speakers must balance closeness and respect.\n2. Structure-markers (Slide 48): Signals that manage who speaks next (turn-taking). Listeners look at the speaker longer than speakers look at listeners. When a speaker is ready to stop and pass the turn, they look up at the listener’s eyes. Other cues include raising a hand, leaning forward, or clearing one’s throat.\n3. Content-markers (Slide 49): Body actions that directly express meaning, like nodding or shaking the head for yes/no, or counting numbers on fingers.',
    modelAnswerZh:
      '就像 Abercrombie 说的：“我们用发音器官说话，但用整个身体交谈”（Slide 46）。非言语行为在交际里主要有三类标记（Slides 46–49）：\n1. **Relation-markers（关系标记）**：用站的距离反映社会关系（权势与亲密）。站近能照顾亲密面子（solidarity-face），但太近会侵犯私人空间、威胁权势面子（power-face），所以要在“太近显得冒犯”和“太远显得冷淡”之间找平衡。\n2. **Structure-markers（结构标记）**：管谁先说谁后说（话轮转换 turn-taking）。听的人看说话人的眼睛时间更长；说话人快说完准备让话时，往往会抬头看对方。举手、前倾、清嗓子也是这类。\n3. **Content-markers（内容标记）**：直接表达意思的动作，比如点头/摇头表示是/否，用手指数数字。',
    rubric: [
      { id: 'r-t5-soc5-a', point: 'Relation-markers：物理距离反映社会距离及对 solidarity-face 与 power-face 的平衡', weight: 3 },
      { id: 'r-t5-soc5-b', point: 'Structure-markers：眼神注视（听长说短、说完抬头）等话轮转换调控机制', weight: 3 },
      { id: 'r-t5-soc5-c', point: 'Content-markers：点头摇头、手势计数等直接表达意义动作', weight: 2 },
    ],
    pitfalls: '易漏掉 Relation-markers 里“靠太近既巩固 solidarity-face 又威胁 power-face”的双向博弈分析。',
  },

  // =========================================================
  // Teacher 5 (楚军) · Pragmatics (4 Candidate Questions)
  // =========================================================
  {
    id: 'q-t5-prag1',
    teacherId: 't5-chu',
    branchId: 'pragmatics',
    importance: 'core',
    sourceLabel: '考纲重点 10',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn:
      'What are the three sub-types of speech acts proposed by J. L. Austin? Explain each with an illustrative example.',
    promptZh: 'J. L. Austin 提出的言语行为（speech acts）三个子类型是什么？请逐一解释并举一例综合说明。',
    citations: [{ file: '05_楚军_语用学_Pragmatics.ppt', slides: 'Slides 10–13' }],
    relatedKnowledgeIds: ['kp-t5-prag1'],
    modelAnswerEn:
      'In How to Do Things with Words, J. L. Austin said that when we say a sentence, we do three acts at the same time (Slide 11):\n1. Locutionary act: Simply saying a grammatical sentence with clear sense and reference (the literal words).\n2. Illocutionary act: Doing a social action by saying it—such as stating, promising, offering, warning, or requesting—using its conventional force. This is the core focus of pragmatics (Searle later grouped it into five types: representatives, directives, commissives, expressives, and declarations).\n3. Perlocutionary act: The real effect your words have on the listener’s thoughts or actions in that situation.\n\nExample ("It is cold in here" near an open window):\n• Locutionary act: stating that the room is cold.\n• Illocutionary act: indirectly asking the listener to close the window.\n• Perlocutionary act: the listener actually gets up and closes the window.',
    modelAnswerZh:
      'J. L. Austin 在《如何以言行事》里提出：说一句话时，通常同时完成三个动作（Slide 11）：\n1. **Locutionary act（言内行为）**：把一句合语法、有明确涵义（sense）和指称（reference）的话说出来（字面说了什么）。\n2. **Illocutionary act（言外行为）**：靠这句话约定俗成的交际力量（conventional force）去做一件事，比如陈述、承诺、请求、警告（语用学重点研究这个，Searle 把它分成五类）。\n3. **Perlocutionary act（言后行为）**：这句话在具体场合对听话人实际产生的心理或行动效果。\n\n举一个通俗例子——对着站在窗边的室友说 “It is cold in here.”：\n• 言内行为：陈述屋里冷这个字面事实；\n• 言外行为：间接请求对方关窗；\n• 言后行为：对方真的走过去把窗关上了。',
    rubric: [
      { id: 'r-t5-p1-a', point: 'Locutionary act：准确界定（说出含确定 sense 和 reference 的合语法句子）', weight: 2 },
      { id: 'r-t5-p1-b', point: 'Illocutionary act：准确界定（以言行事的规约交际力量，如陈述/承诺/请求）', weight: 3 },
      { id: 'r-t5-p1-c', point: 'Perlocutionary act：准确界定（在听话人身上实际引发的语境效果/后果）', weight: 2 },
      { id: 'r-t5-p1-d', point: '提供一个能同时贯通三层行为的完整实例', weight: 1 },
    ],
    pitfalls: '不要将 Austin 的“言内/言外/言后三行为”和 Searle 的“言外行为五分类”混为一谈；三子类型首选 Austin 三分。',
  },
  {
    id: 'q-t5-prag2',
    teacherId: 't5-chu',
    branchId: 'pragmatics',
    importance: 'core',
    sourceLabel: '考纲重点 11',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn:
      'List and briefly explain the four maxims in Grice’s Cooperative Principle (CP), and explain why violations of these maxims generate conversational implicature.',
    promptZh: '请列举并简述格莱斯合作原则（Grice’s Cooperative Principle）中的四大准则，并说明为什么违反准则会产生会话含义。',
    citations: [{ file: '05_楚军_语用学_Pragmatics.ppt', slides: 'Slides 6–9' }],
    relatedKnowledgeIds: ['kp-t5-prag2'],
    modelAnswerEn:
      'Grice (1967) proposed the Cooperative Principle (CP) to show how people talk smoothly and sensibly (Slide 6). It has four maxims:\n1. Maxim of Quantity: Give as much information as needed—no less, and no more.\n2. Maxim of Quality: Tell the truth—do not say what you know is false or have no proof for.\n3. Maxim of Relation (Relevance): Stay on topic.\n4. Maxim of Manner: Be clear—avoid unclear or confusing words, and be brief and orderly.\n\nWhy breaking a maxim creates implied meaning: When a speaker clearly breaks (flouts) a maxim on the surface, the listener still assumes the speaker is trying to cooperate underneath. So the listener looks for the hidden message—called conversational implicature. It has four features: calculability, cancellability, non-detachability, and non-conventionality (Slides 7–9).',
    modelAnswerZh:
      'Grice（1967）提出合作原则（CP），讲人们怎么合理高效地配合聊天（Slide 6），包括四大准则：\n1. **Quantity（数量准则）**：信息量给得刚刚好，不多不少；\n2. **Quality（质量准则）**：说真话——不说自己知道是假的，不说没证据的；\n3. **Relation / Relevance（关联准则）**：说话要切题；\n4. **Manner（方式准则）**：说清楚——别含糊、别有歧义，尽量简短有序。\n\n为什么违反准则会产生言外之意？因为说话人表面上故意不守某条准则时，听话人会默认“他本质上还是想好好交流的”，于是主动往深处推，推出字面以外的意思，这就是**会话含义（conversational implicature）**。它有四个特征：可推导性（calculability）、可取消性（cancellability）、不可分离性（non-detachability）和非规约性（non-conventionality）（Slides 7–9）。',
    rubric: [
      { id: 'r-t5-p2-a', point: '准确写出四大准则名称与核心要求（Quantity / Quality / Relation / Manner）', weight: 5 },
      { id: 'r-t5-p2-b', point: '解释表面违反 + 假定合作仍成立 → 推导会话含义的机制及四大特征', weight: 3 },
    ],
    pitfalls: '注意写准英文准则名 Quantity vs Quality（切勿拼混），以及 Relation 和 Manner 的具体子要求（avoid obscurity/ambiguity, be brief and orderly）。',
  },
  {
    id: 'q-t5-prag3',
    teacherId: 't5-chu',
    branchId: 'pragmatics',
    importance: 'core',
    sourceLabel: '考纲重点 12 · 对话分析',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['实例分析', '论述题'],
    difficulty: '高频进阶',
    suggestedScore: 12,
    promptEn:
      'Analyze the following dialogues pragmatically using Grice’s Cooperative Principle and Speech Act Theory:\n(1) A: Where does she live?  B: Somewhere in the South of France.\n(2) A: Let’s get the kids something.  B: Okay, but I veto I-C-E C-R-E-A-M-S.\n(3) A: That’s the telephone.  B: I’m in the bath.  A: O.K.',
    promptZh:
      '请运用格莱斯合作原则与言语行为理论对下列三组对话进行语用分析：\n(1) A: Where does she live?  B: Somewhere in the South of France.\n(2) A: Let’s get the kids something.  B: Okay, but I veto I-C-E C-R-E-A-M-S.\n(3) A: That’s the telephone.  B: I’m in the bath.  A: O.K.',
    citations: [{ file: '05_楚军_语用学_Pragmatics.ppt', slides: 'Slides 7–8, 14' }],
    relatedKnowledgeIds: ['kp-t5-prag3', 'kp-t5-prag1', 'kp-t5-prag2'],
    modelAnswerEn:
      '(1) Quantity vs. Quality (Slide 7): B gives a vague answer ("Somewhere in the South of France") instead of a city name, breaking the Maxim of Quantity (too little information). Assuming B is still cooperative, A figures B broke Quantity in order to keep the Maxim of Quality (not guessing without proof). Implicature: B does not know the exact city.\n\n(2) Maxim of Manner (Slide 8): B spells out "I-C-E C-R-E-A-M-S" instead of saying the word normally, breaking the Maxim of Manner (avoid obscurity / be brief). B wants to keep the children nearby from understanding. Implicature: "I don’t want to buy ice cream, and don’t let the kids hear."\n\n(3) Indirect Speech Acts (Slide 14): Literally, A’s "That’s the telephone" is just a statement, yet it works as an indirect request asking B to answer it. B’s reply "I’m in the bath" looks off-topic literally, but gives a reason why B cannot go—an indirect, polite refusal. A’s "O.K." shows A understood and accepted it.',
    modelAnswerZh:
      '三组对话都是课件原例，按“违反什么 → 为什么 → 什么含义”三步记：\n（1）**数量 vs 质量冲突（Slide 7）**：B 只说“法国南部某处”没说具体城市，表面违反**数量准则（Quantity）**。A 相信 B 依然合作，就推出 B 是为了守住**质量准则（Quality）**、不乱猜。含义：B 不知道她具体住哪座城市。\n（2）**违反方式准则（Slide 8）**：B 故意把简单词拆开逐个拼读，变得又绕又啰嗦，违反**方式准则（Manner）**。目的是防着旁边的孩子听懂。含义：“我不同意买冰淇淋，但别让孩子听到。”\n（3）**间接言语行为（Slide 14）**：A 说“电话响了”，字面是陈述，实际是间接请求 B 去接电话。B 答“我在洗澡”，字面没直接说去不去，实际是用客观原因做**礼貌的间接拒绝**；A 回 “O.K.” 说明听懂并接受了。',
    rubric: [
      { id: 'r-t5-p3-a', point: '对话(1)精准识别出“违反 Quantity”及“为了遵守 Quality → 不知道具体城市”的推论', weight: 4 },
      { id: 'r-t5-p3-b', point: '对话(2)精准识别出“违反 Manner”及针对第三者（孩子）制造屏障的语用意图', weight: 4 },
      { id: 'r-t5-p3-c', point: '对话(3)精准识别出“间接言语行为”（陈述表请求 + 声明障碍表礼貌拒绝）', weight: 4 },
    ],
    pitfalls: '对话(1)千万只写“违反数量准则”就结束，必须点明“若多说就会违反质量准则”这一关键逻辑链。',
  },
  {
    id: 'q-t5-prag4',
    teacherId: 't5-chu',
    branchId: 'pragmatics',
    importance: 'high',
    sourceLabel: '考纲重点 12 · 拓展分析',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['实例分析', '论述题'],
    difficulty: '高频进阶',
    suggestedScore: 12,
    promptEn:
      'Use Grice’s Cooperative Principle to explain how violations of Quality and Relation (in addition to Quantity and Manner) generate conversational implicatures in everyday dialogues. Provide clear dialogue examples and step-by-step pragmatic analyses.',
    promptZh:
      '请结合格莱斯的合作原则，说明除数量和方式准则外，对话中违反质量准则（Quality）与关联准则（Relation）如何产生会话含义，并给出具体对话实例进行语用分析。',
    citations: [{ file: '05_楚军_语用学_Pragmatics.ppt', slides: 'Slides 6–9' }],
    relatedKnowledgeIds: ['kp-t5-prag3', 'kp-t5-prag2'],
    modelAnswerEn:
      'Under Grice’s Cooperative Principle (Slides 6–9), speakers often break Quality or Relation on purpose to send a hidden meaning:\n1. Flouting the Maxim of Quality (telling the truth): When someone says something clearly untrue, we look for irony or a metaphor.\n• Example: A drops and breaks an expensive vase. B says: "Oh, brilliant! You’re such a careful genius!"\n• Analysis: B’s words are clearly false, breaking the Maxim of Quality. Assuming B is still cooperative, A understands the irony—B means A was very careless.\n2. Flouting the Maxim of Relation (staying on topic): When a reply suddenly changes the topic, we guess there is a polite or careful reason.\n• Example: A: "Wasn’t Professor Smith’s lecture dreadful?" B (seeing Professor Smith walk closer): "Look, isn’t the weather unusually nice today?"\n• Analysis: Talking about the weather has nothing to do with the lecture, breaking the Maxim of Relation. Assuming cooperation, A gets the message: "Stop talking about it—Professor Smith is right here."\nBoth examples show that implicatures are calculable from context and cancellable.',
    modelAnswerZh:
      '按 Grice 合作原则（Slides 6–9），说话人也常故意违反质量准则或关联准则，让对方猜出言外之意：\n一、违反质量准则（Maxim of Quality，常见反讽/比喻）：\n• 例子：A 打碎了贵花瓶，B 说：“Oh, brilliant! You’re such a careful genius!”\n• 分析：明显说了假话，故意违反“说真话”的质量准则。A 听得出是反话（irony），真实意思是责备 A 太毛躁。\n二、违反关联准则（Maxim of Relation，常见岔开话题/提醒）：\n• 例子：A 问：“史密斯教授今天讲座是不是无聊透了？”B（看到教授正走过来）说：“你看今天天气真好，对吧？”\n• 分析：回答和讲座完全不沾边，违反关联准则。A 默认 B 在配合自己，马上就懂了：“别说了，教授就在附近！”\n这两个例子都体现了会话含义的可推导性（calculability）和可取消性（cancellability）。',
    rubric: [
      { id: 'r-t5-p4-a', point: '解释故意违反（flouting）如何触发合作预设下的隐含意义推导', weight: 2 },
      { id: 'r-t5-p4-b', point: '正确构造违反 Quality 准则（如反语/隐喻）对话并按字面→准则→含义三步解析', weight: 5 },
      { id: 'r-t5-p4-c', point: '正确构造违反 Relation 准则（如岔开话题/回避评价）对话并完成三步语用解析', weight: 5 },
    ],
    pitfalls: '注意标注例子属于拓展备考案例，分析时千万不要把违反 Relation 错判为违反 Manner。',
  },

  // =========================================================
  // Teacher 5 (楚军) · Cognitive & Psycholinguistics (3 Candidate Questions)
  // =========================================================
  {
    id: 'q-t5-cog1',
    teacherId: 't5-chu',
    branchId: 'cognitive',
    importance: 'high',
    sourceLabel: '考纲重点 13',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn: 'What are the six research subjects of psycholinguistics? Briefly explain each.',
    promptZh: '心理语言学（psycholinguistics）的六大研究对象是什么？请简述每一项的研究内容。',
    citations: [{ file: '05_楚军_认知语言学_Cognitive_Linguistics.ppt', slides: 'Slides 7–28' }],
    relatedKnowledgeIds: ['kp-t5-cog1'],
    modelAnswerEn:
      'Psycholinguistics studies the mental states and processes behind using language (Slide 7). Slide 8 lists its six main subjects:\n1. Language acquisition (FLA / SLA): how people learn first and second languages—covering poverty of the stimulus, Chomsky’s LAD/UG, Lenneberg’s critical period, and child stages (one-word to fluent speech).\n2. Language comprehension: how the mind understands speech and text—word recognition (Cohort, Interactive, Race models; frequency/recency effects), sentence parsing (Serial vs. Parallel, Minimal Attachment, garden-path sentences like "The horse raced past the barn fell"), and text understanding (Resonance model, Schemas like [RESTAURANT]).\n3. Language production: how speakers turn ideas into words, grammar, and speech sounds.\n4. Disorders: studying language problems like aphasia to understand how normal language works.\n5. Language and Thought: whether language shapes or affects human thinking.\n6. Neurocognition: which brain areas and systems handle language.',
    modelAnswerZh:
      '心理语言学研究人使用语言时的心理活动（Slide 7）。Slide 8 列出它的六大研究对象：\n1. **Language acquisition（语言习得，FLA/SLA）**：母语和二语怎么学会——包括刺激贫乏论证、Chomsky 的 LAD/UG、关键期假说，以及儿童习得四阶段（单字期到流利对话）；\n2. **Language comprehension（语言理解）**：怎么听懂和读懂——包括认词（Cohort / Interactive / Race 模型与频率、新近效应）、句子分析（串行/平行、最小配属原则、花园幽径句如 The horse raced past the barn fell）和语篇理解（共振模型、图式 Schema）；\n3. **Language production（语言产出）**：人怎么把想说的话变成选词、造句和发音；\n4. **Disorders（语言障碍）**：通过失语症等病例，反过来了解正常人怎么用语言；\n5. **Language and Thought（语言与思维）**：语言和思考怎么互相影响；\n6. **Neurocognition（神经认知）**：大脑哪些区域和神经活动负责处理语言。',
    rubric: [
      { id: 'r-t5-c1-a', point: '准确列出心理语言学全部 6 个研究对象英文名称（Acquisition, Comprehension, Production, Disorders, Language & Thought, Neurocognition）', weight: 4 },
      { id: 'r-t5-c1-b', point: '对前两项结合课件核心理论举例说明（如 UG/LAD、花园幽径句、Schema 图式），对其余四项给出简明准确解释', weight: 4 },
    ],
    pitfalls: '切勿把后半部“认知语言学的 9 大认知能力（识解、隐喻等）”当成“心理语言学的 6 大研究对象”作答，两者分属课件前段（Slides 7–28）与后段（Slides 29–108）。',
  },
  {
    id: 'q-t5-cog2',
    teacherId: 't5-chu',
    branchId: 'cognitive',
    importance: 'high',
    sourceLabel: '考纲重点 14',
    examSection: 'I. 简答题 (Brief Answer)',
    questionTypes: ['简答题', '论述题'],
    difficulty: '基础必拿',
    suggestedScore: 8,
    promptEn:
      'Define the term "cognitive linguistics" and explain its guiding principle and main research topics.',
    promptZh: '请定义“认知语言学（cognitive linguistics）”，并阐明其核心指导原则与主要研究课题。',
    citations: [{ file: '05_楚军_认知语言学_Cognitive_Linguistics.ppt', slides: 'Slides 3, 29–32' }],
    relatedKnowledgeIds: ['kp-t5-cog2'],
    modelAnswerEn:
      '1. Definition: Cognitive linguistics is an approach to language "that is based on our experience of the world and the way we perceive and conceptualize it" (Ungerer & Schmid 1996: x; Slide 29).\n2. Guiding principle (Slides 3, 30): Chomsky saw language as its own separate, inborn module (modularity). Cognitive linguistics disagrees: it explains language using general human cognition—the same basic mental skills (perception, categorization, body experience) that we use for everything else, not just language.\n3. Main research topics (Slides 31–32):\n• Cognitive Models: Cognitive Model (CM), Idealized Cognitive Model (ICM), and Event Cognitive Model (ECM).\n• Nine human cognitive abilities: Construal, Attention, Comparison, Categorization, Prototype, Schema, Metaphor, Metonymy, and Conceptual Blending and Integration.',
    modelAnswerZh:
      '一、定义（Ungerer & Schmid 1996: x，Slide 29）：认知语言学是一种“建立在我们对世界的经验，以及我们**感知和概念化**世界的方式之上”的语言研究方法。\n二、指导原则（Slides 3, 30）：和 Chomsky 说“语言是大脑里单独的先天模块（modularity）”不同，认知语言学认为：语言要靠人类的**一般通用认知能力（general human cognition）**来解释，也就是和我们平时看世界、分类、做事同一套大脑能力。\n三、主要研究内容（Slides 31–32）：\n1. **三大认知模型**：CM、理想化认知模型 ICM、事件认知模型 ECM；\n2. **九大认知能力**：识解（Construal）、注意（Attention）、比较（Comparison）、范畴化（Categorization）、原型（Prototype）、图式（Schema）、隐喻（Metaphor）、转喻（Metonymy）和概念整合（Conceptual blending and integration）。',
    rubric: [
      { id: 'r-t5-c2-a', point: '准确写出 Ungerer & Schmid (1996) 定义关键词：经验、感知与概念化', weight: 3 },
      { id: 'r-t5-c2-b', point: '阐明通用认知指导原则（反对语言独立模块论，用一般心理认知解释语言）', weight: 2 },
      { id: 'r-t5-c2-c', point: '列出两大研究议题板块：Cognitive models (CM/ICM/ECM) 与 9 大认知能力', weight: 3 },
    ],
    pitfalls: '忘记写“general human cognition vs modularity（通用认知反对独立模块）”这个哲学前提，会使定义缺乏理论高度。',
  },
  {
    id: 'q-t5-cog3',
    teacherId: 't5-chu',
    branchId: 'cognitive',
    importance: 'core',
    sourceLabel: '考纲重点 15',
    examSection: 'II. 论述题 (Detailed Answer)',
    questionTypes: ['论述题'],
    difficulty: '压轴难点',
    suggestedScore: 12,
    promptEn:
      'List and briefly explain the nine cognitive abilities and processes of human beings studied in cognitive linguistics, illustrating each with a brief example.',
    promptZh: '请列举并简要阐释认知语言学所研究的人类九大认知能力与认知过程，每项各配一个简洁例子。',
    citations: [{ file: '05_楚军_认知语言学_Cognitive_Linguistics.ppt', slides: 'Slides 32–108' }],
    relatedKnowledgeIds: ['kp-t5-cog3'],
    modelAnswerEn:
      'Cognitive linguistics studies nine human cognitive abilities (Slides 32–108):\n1. Construal: Seeing and describing the same thing in different ways (e.g., calling saving money "stingy" vs. "thrifty"; or using "close" for space, time, color, and feelings).\n2. Attention: Using grammar to put focus on different parts (e.g., "The boy kicked over the vase" focuses on the boy; "The vase was kicked over" focuses on the vase).\n3. Comparison: Comparing things with familiar patterns, especially uneven Figure-Ground order (e.g., "The bike [Figure] is near the house [Ground]", not ??"The house is near the bike").\n4. Categorization: Grouping things into three levels—Superordinate (furniture), Basic (chair), and Subordinate (armchair).\n5. Prototype: Some members of a group are more typical than others (e.g., "chair/sofa" are better examples of furniture than "lamp" or "telephone").\n6. Schema: General patterns taken from real examples (like a phoneme over its sounds), plus body-based image schemas such as Containment ("deep in thought"), Path, Force, and Verticality ("fell in status").\n7. Metaphor: Understanding an abstract idea through a concrete one ("X is Y", Lakoff & Johnson 1980). Three types: Ontological (INFLATION IS AN ENTITY), Structural (ARGUMENT IS WAR), and Orientational (HAPPY IS UP; SAD IS DOWN).\n8. Metonymy: Using one thing to stand for another inside the SAME domain/ICM ("B for A"), e.g., "Buckingham Palace denied the rumours" (place for institution).\n9. Conceptual Blending & Integration: A four-space model (two Input Spaces, a Generic Space, and a Blended Space) that creates new Emergent Structure. For example, "The surgeon is a butcher" creates a new meaning neither word has alone: the surgeon is rough and unskilled.',
    modelAnswerZh:
      '认知语言学讲了九大认知能力（Slides 32–108），按顺序各记一句话和一个例子：\n1. **Construal（识解）**：同一件事换不同角度说，如省钱可以说 “stingy（小气）” 也能说 “thrifty（节俭）”，或 “close” 用在空间、时间、颜色和感情上。\n2. **Attention（注意）**：用句型把镜头对准不同部分，如主动句聚焦男孩，被动句 “The vase was kicked over” 聚焦花瓶。\n3. **Comparison（比较 / 图形-背景）**：小且动的是图形（Figure），大且静的是背景（Ground），不能反过来说，所以说 “The bike is near the house”，不说 ??“The house is near the bike”。\n4. **Categorization（范畴化）**：分三层——上位（furniture）、基本（chair）、下位（armchair）。\n5. **Prototype（原型）**：同一类里谁更典型，比如家具里 chair/sofa 比 lamp/telephone 更像典型家具。\n6. **Schema（图式）**：从具体例子里抽象出的通用模板（如音位），以及身体经验来的意象图式：容器（deep in thought）、路径、力量、垂直（fell in status）。\n7. **Metaphor（概念隐喻）**：用具体的理解抽象的（X is Y，跨两个域，Lakoff & Johnson 1980），分三类：实体（INFLATION IS AN ENTITY）、结构（ARGUMENT IS WAR）、方位（HAPPY IS UP）。\n8. **Metonymy（转喻）**：**同一个域 ICM 里**用 B 代 A，如 “Buckingham Palace denied the rumours”（地点代机构）。\n9. **Conceptual Blending（概念整合）**：四个空间（两个输入空间 + 类属空间 + 合成空间）拼出新意思（Emergent Structure），如 “The surgeon is a butcher” 得出两边原本都没有的新意思——“外科医生像屠夫一样粗暴不称职”。',
    rubric: [
      { id: 'r-t5-c3-a', point: '列出前 3 项（Construal, Attention, Comparison/Figure-Ground）+ 准确解释与例句', weight: 4 },
      { id: 'r-t5-c3-b', point: '列出中 3 项（Categorization 三层, Prototype, Schema/意象图式）+ 准确解释与例句', weight: 4 },
      { id: 'r-t5-c3-c', point: '列出后 3 项（Metaphor 三类, Metonymy, Conceptual Blending 四空间与新创结构）+ 准确解释与例句', weight: 4 },
    ],
    pitfalls: '项数高达 9 项，考试容易漏掉其中 1–2 项（尤其是 Comparison 或 Conceptual Blending）或把 Metaphor 与 Metonymy 的“跨域 vs 同域”区分写模糊。',
  },
];
