import type { PracticeQuestion } from '../types';
import { KEYWORD_CHAINS } from './keywordChains';

const RAW_PRACTICE_QUESTIONS: Array<Omit<PracticeQuestion, 'keywordChain'>> = [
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
      'A vowel is defined as a speech sound produced with an unobstructed outgoing airflow. To map all possible human vowels systematically, Daniel Jones (1917) proposed the Primary Cardinal Vowel system based on articulatory limits ("vowel limits"). Within this system, [i] marks the highest front-close, unrounded limit. The front of the tongue rises as close to the hard palate as possible, while the mouth opening stays minimal and the lips remain spread.\n\nIt cannot be placed any higher within the vowel space because raising the tongue further narrows the vocal tract too much. As a result, the outgoing airflow becomes constricted and creates audible friction or stoppage. Once this obstruction occurs, the sound is no longer a vowel but becomes a consonant—specifically a palatal fricative ([ʝ] / [ç]) or approximant ([j]). Acoustically, [i] also lies at the outer edge of the vowel space, with very low F1 (260 Hz) and very high F2 (2300 Hz).',
    modelAnswerZh:
      '首先，元音是指发音时呼出气流在声道中不受阻碍的语音（元音课件 Slide 4）。Daniel Jones（1917）依据“极限舌位”理念建立了基本元音系统（Slides 6–13）。其中，前、闭、不圆唇元音 [i] 处于生理极限基准点：舌前部向硬腭抬升至最高，口腔开口度缩至最小，同时双唇展开。\n\n在元音空间内，[i] 不能再“更高”，原因在于元音与辅音的界限。若继续抬高舌面，口腔前部通道会过于狭窄，呼出气流就会受阻并产生明显的摩擦音或闭塞。此时该音已不再符合元音“无阻”的定义，而是转化为硬腭擦音（[ʝ]/[ç]）或近音（[j]）。声学数据同样印证了这一点：/i/ 处于 F1 极低（260 Hz，开口最小）、F2 极高（2300 Hz，舌位最前）的极限位置。',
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
      'A consonant is a speech sound produced with an obstructed airflow, functioning as syllable onset or coda (Slides 4–5). Rather than listing sounds separately, phoneticians classify consonants along four independent articulatory dimensions:\n1. Airstream mechanism: pulmonic egressive vs. non-pulmonic (clicks, implosives, ejectives).\n2. Place of articulation (11 points from front to back): bilabial, labiodental, dental, alveolar, post-alveolar, retroflex, palatal, velar, uvular, pharyngeal, and glottal.\n3. Manner of articulation (9 pulmonic categories): plosive, nasal, trill, flap/tap, fricative, affricate, lateral fricative, approximant, and lateral approximant.\n4. Voicing: voiceless (left) vs. voiced (right) in each Place × Manner cell.\n\nCombining Place (horizontal axis) and Manner (vertical axis)—paired by voicing and supplemented by non-pulmonic mechanisms—forms the IPA Consonant Chart as a theoretical "possible consonant space." Any single language uses only a subset of this space (e.g., English uses 24 consonants). Meanwhile, empty cells serve three key functions: they mark physiologically impossible sounds, predict possible phonemes in other languages (such as bilabial fricatives /ɸ, β/ in Japanese, Chinese dialects, or Mawo Qiang), and help diagnose L2 contrasts (e.g., Mandarin velar [x] vs. English glottal [h]).',
    modelAnswerZh:
      '辅音是发音时气流受到阻碍、在音节中充当节首（onset）或节尾（coda）的语音（Slides 4–5）。语音学家并非零散罗列辅音，而是从四个相互独立的维度进行系统分类：\n一、气流机制：肺部气流 vs 非肺部气流（Click/Implosive/Ejective）；\n二、11 个发音部位（从双唇至声门）；\n三、9 种肺部发音方法（从塞音至边音）；\n四、声带清浊对立（每格左清右浊）。\n\n将“11 部位作横轴 × 9 方法作纵轴 × 清浊成对”并结合非肺部气流，就构成了 IPA 辅音表这一完整的组合矩阵，即“人类可能辅音空间”。单一语言只使用其中一部分（如英语使用 24 个辅音）。表中的空位同时有三项重要作用：标明生理上不可能发出的音、预测并记录其他语言中的可能音位（如麻窝羌语、日语及上海/江西等方言中的 /ɸ, β/），以及辅助识别二语学习中的发音对比（如汉语软腭 [x] vs 英语声门 [h]）。',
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
      'The most important acoustic parameters of vowels are formants (共振峰)—especially the first two formants, F1 and F2 (Vowel PPT Slides 23–28):\n1. F1 rises as tongue height falls (and as mouth opening increases): close/high vowels have low F1, whereas open/low vowels have high F1.\n2. F2 rises as the tongue moves forward: front vowels have high F2, whereas back vowels have low F2.\n\nExamples from the PPT measurements (Slides 23–24):\n• /i/: F1 = 260 Hz (lowest F1, highest tongue / smallest opening), F2 = 2300 Hz (highest F2, most front).\n• /a/: F1 = 720 Hz (highest F1, lowest tongue / largest opening), F2 = 1100 Hz (central/low-front).\n• /u/: F1 = 300 Hz (low F1, high tongue), F2 = 880 Hz (lowest F2, furthest back).\nPlotting inverted F1 against F2 reproduces the articulatory vowel space. It also explains why vowel systems across languages (from 3-vowel Eskimo to 12-vowel English) place vowels far apart to maximize acoustic contrast.',
    modelAnswerZh:
      '元音最重要的声学参数是共振峰（Formant），尤其是第一共振峰 F1 与第二共振峰 F2（Slides 23–28）：\n1. F1 与开口度正相关、与舌位高度负相关：开口越大（低元音）F1 越高，开口越小（高元音）F1 越低。\n2. F2 与舌位前后正相关：舌位越靠前 F2 越高，越靠后 F2 越低。\n\n课件实测对照实例：\n• /i/：F1 = 260 Hz（最低，开口最小），F2 = 2300 Hz（最高，最前）；\n• /a/：F1 = 720 Hz（最高，开口最大），F2 = 1100 Hz（居中偏低）；\n• /u/：F1 = 300 Hz（较低，高元音），F2 = 880 Hz（最低，最后）。\n将倒置的 F1 与 F2 作图可还原发音舌位图。这也解释了不同语言的元音系统（从 3 个元音到 12–15 个元音）为何倾向分布在三角或四角边缘，以拉大声学辨识度。',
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
      'In syllable structure, consonants function as the syllable onset (before the vowel peak) or coda (after the vowel peak) (Slide 5).\nThe IPA Consonant Chart serves two major practical functions in the lecture (§4, Slides 26–31):\n1. Cross-linguistic and dialect consonant study (§4.1): It provides a unified articulatory chart to locate and compare consonants absent in English across languages and dialects. For instance, it documents the voiceless bilabial fricative /ɸ/ and voiced /β/ in Mawo Qiang, Japanese (e.g., 財布 /sa i ɸ/), and 16 Chinese dialect locations (such as Shanghai and Jiangxi).\n2. Foreign language learning and error diagnosis (§4.2): Comparing L1 and L2 consonants on the same IPA chart reveals subtle articulatory differences. For example, it distinguishes Chinese pinyin <h> (a voiceless velar fricative [x], as in 喝水) from English <h> (a voiceless glottal fricative [h], as in Help!).',
    modelAnswerZh:
      '在音节结构中，辅音位于元音核心（peak）前后，承担**节首（onset）或节尾（coda）**的功能（Slide 5）。国际音标辅音表的两大实用价值如下（Slides 26–31）：\n1. 方言与跨语言辅音研究（§4.1）：提供统一的发音坐标系，用于定位并比较英语中所没有的非母语辅音。例如，清双唇擦音 /ɸ/ 与浊双唇擦音 /β/ 可见于麻窝羌语、日语（財布 /sa i ɸ/）以及中国音系数据库中的上海、江西方言。\n2. 外语学习与正音对比（§4.2）：将母语与目标语辅音放在同一张表上对比，可以清楚识别细微的发音差异。例如，汉语拼音 <h> 是软腭清擦音 [x]（“喝水”），而英语 /h/ 是声门清擦音 [h]（“Help!”）。',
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
      'In historical-comparative linguistics, mere surface similarity refers to isolated words across languages that happen to look or sound alike (e.g., Latin diēs and English day, Slide 18). By contrast, systematic correspondence means that sounds form regular, predictable pairings across the same phonetic environments in basic vocabulary.\n\nRegular correspondence—rather than surface similarity—proves genetic relatedness for three reasons:\n(1) Because linguistic signs are arbitrary, unrelated languages can still share accidental similarities or loanwords (Slide 9).\n(2) Surface similarities can be misleading false cognates. For example, Latin diēs and English day are NOT cognates, because the regular correspondence is Latin /d/ ↔ English /t/ (as in duo ↔ two).\n(3) Systematic sound shifts across large sets of basic vocabulary (such as Grimm’s Law, 1822) cannot result from chance. They can only be explained as historical developments from a shared proto-language.\n\nExamples among Sanskrit, Latin, French (Romance), and English (Germanic):\n• PIE *p- → Skt/Lat/Fr /p-/ ↔ Eng /f-/ (Grimm’s Law *p > f): Sanskrit pitā / Latin pater / French père ↔ English father; Latin pēs / French pied ↔ English foot; Latin piscis / French poisson ↔ English fish.\n• PIE *t- → Skt/Lat/Fr /t-/ ↔ Eng /θ-/ (*t > θ): Sanskrit tráyas / Latin trēs / French trois ↔ English three.\n• PIE *bh- → Skt /bh-/ ↔ Lat/Fr /f-/ ↔ Eng /b-/ (*bh > b): Sanskrit bhrātā / Latin frāter / French frère ↔ English brother.',
    modelAnswerZh:
      '在历史比较语言学中，“表面相似”指不同语言中少数孤立词在读音或拼写上的偶然相像（如 Latin diēs 与 English day，Slide 18）。相比之下，“系统语音对应”指大量基本词在相同语音环境中呈现出有规律、可预测的语音对应关系（Slide 9）。\n\n证明语言亲缘关系必须依靠规则对应，而非表面相似，原因有三：\n① 语言符号具有任意性，毫无亲缘关系的语言也可能出现偶然相似或借词；\n② 表面相似可能构成假同源词（false cognates），具有误导性。例如 Latin diēs 与 English day 并非同源，因为两者的规则对应是 Latin /d/ ↔ English /t/（如 duo ↔ two）；\n③ 贯穿整批核心词汇的系统音变（如格林定律 Grimm’s Law, 1822）不可能出于偶然，只能解释为源自同一共同祖语的历史演变。\n\n梵语、拉丁语、法语（罗曼语）与英语的规则对应实例：\n• *p- 对应（*p > f）：Skt pitā / Lat pater / Fr père ↔ Eng father；Lat pēs / Fr pied ↔ Eng foot；Lat piscis / Fr poisson ↔ Eng fish。\n• *t- 对应（*t > θ）：Skt tráyas / Lat trēs / Fr trois ↔ Eng three。\n• *bh- 对应（*bh > b）：Skt bhrātā / Lat frāter / Fr frère ↔ Eng brother。',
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
      'Comparative reconstruction is the main method in historical linguistics for inferring the unrecorded ancestral sounds, words, and sound systems of a proto-language from regular correspondences among related languages (Slides 14–16). Linguists group cognate sets, chart regular sound correspondences, and determine the most likely proto-sound at each position using majority rule and phonetic naturalness (the usual direction of sound change). As Slide 14 emphasizes, an asterisk (*) marks a hypothetical common ancestral form reconstructed by theory—not a real spelling found in any ancient text.\n\nReconstructing "father" (Latin pater, Sanskrit pitā, English father, French père → PIE *pətḗr / *ph₂tḗr):\n• Initial consonant: Lat p-, Skt p-, Fr p- vs. Eng f- → reconstruct *p- by majority rule and Grimm’s Law (*p > f).\n• First vowel: Lat a, Eng a, Fr e (< a) vs. Skt i → reflects PIE *ə (or laryngeal *h₂), giving i in Sanskrit and a in Western IE.\n• Medial consonant: Lat -t-, Skt -t- vs. Eng -ð- (-th-) and Fr Ø → reconstruct *-t-: English went through Grimm’s Law (*t > θ) and Verner’s Law voicing (/ð/), while French lost *-t- between vowels through sound weakening (lenition).\n• Final segment: Lat -er, Eng -er, Fr -re preserve *-r (PIE *-ḗr), while Sanskrit nominative pitā dropped -r (kept in stem pitar-).',
    modelAnswerZh:
      '比较重构是历史语言学的核心方法。在缺乏古代录音或文字记载时，它通过比较同源语言之间的系统语音对应，逆向还原共同祖语的语音、词形与音系（Slides 14–16）。具体步骤是：并列同源词、列出规则对应表，再依据**多数决原则**与**语音演变自然性**逐位推断最可能的祖语音段。词前星号（*）表明该词并非古籍中的真实拼写，而是理论构拟的**假定共同祖先形式**（Slide 14）。\n\n四语“父亲”祖语推导（*pətḗr / *ph₂tḗr）：\n1. 词首：拉丁 p-、梵语 p-、法语 p- 对应英语 f-，依多数决与格林定律 *p > f 构拟为 *p-。\n2. 第一元音：拉丁与英语为 a、法语为 e（由 a 演变而来），梵语为 i，对应原始印欧语 *ə（喉音 *h₂）。\n3. 词中辅音：拉丁与梵语保留 -t-，故构拟为 *-t-；英语经 *t > θ 后依维尔纳定律浊化为 /ð/，法语则在元音之间弱化脱落（lenition）。\n4. 词尾：拉丁、英语、法语均保留 *-r（*-ḗr），梵语仅在单数主格脱落（词干 pitar- 中仍保留）。',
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
      '1. Grimm’s Law (1822, Slide 12): Jacob Grimm discovered a three-row systematic consonant shift in Pre-Proto-Germanic.\n   • Voiceless stops became fricatives: p/t/k → f/θ/x (e.g., Latin piscis → English fish).\n   • Voiced stops became voiceless: b/d/g → p/t/k (e.g., Latin ego → Old English ic).\n   • Aspirated voiced stops became plain voiced stops: bh/dh/gh → b/d/g (e.g., Sanskrit bharami → OE beran).\n2. Internal Reconstruction (Slide 17): When no related languages exist, linguists infer earlier stages from internal sound-form irregularities. In Latin first/third conjugation perfects, figō gives fīxī (*figsī) and nūbō gives nūpsī (*nubsī). These forms reveal an earlier rule devoicing voiced stops /b, g/ before voiceless /s, t/.\n3. Family-Tree vs. Wave Model (Slides 19–20): Schleicher’s Family-Tree Model clearly shows genetic hierarchy and split times (e.g., Gothic vs. North/West Germanic). However, it wrongly suggests abrupt splits with no later contact. Schmidt’s (1856) Wave Model traces overlapping wave lines on dialect maps, showing ongoing contact and gradual change. Yet it is hard to draw clearly and cannot display historical stages over time on one chart. Therefore, the two models complement each other.',
    modelAnswerZh:
      '1. 格林定律（1822，Slide 12）：揭示前原始日耳曼语的三排系统辅音音变。\n   • 清塞音→擦音（p/t/k → f/θ/x，如 piscis → fish）；\n   • 浊塞音→清塞音（b/d/g → p/t/k，如 ego → ic）；\n   • 送气浊塞音→不送气浊塞音（bh/dh/gh → b/d/g，如 bharami → beran）。\n2. 内部重构（Slide 17）：当缺乏亲属语言时，可以从语言内部的形态与读音不规则现象反推早期规则。例如，拉丁语完成时 fīxī（预期 *figsī）与 nūpsī（预期 *nubsī）揭示了一条早期规则：浊塞音 /b, g/ 在清音 /s, t/ 前发生清化同化。\n3. 谱系树 vs 波浪模型（Slides 19–20）：Schleicher 谱系树清楚展示亲缘层级与分化先后，但假定语言分裂后不再接触。Schmidt（1856）波浪模型用波纹曲线反映分化后的持续接触与扩散，但绘制复杂，且难以在同一张图上呈现历时演变阶段。两者各有侧重，互为补充。',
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
      '1. Four morphological types (Slide 28):\n   • Isolating (no affixes, grammar via word order): Chinese, Vietnamese.\n   • Agglutinating (one affix per category): Turkish, Japanese.\n   • Inflectional (one affix combines multiple categories): Latin, Russian.\n   • Polysynthetic (verb incorporates object): North American indigenous languages.\n2. English analyticization (Slides 29–33): Old English was inflectional with free word order (Se gōda mann gifeð þǣm wīfe bēc). Modern English lost nearly all case and gender endings, keeping only plural -s and pronoun cases he/him/his. It shifted grammatical functions to fixed SVO word order and function words (articles, prepositions, auxiliaries).\n3. Universals (Slides 35–41): Unrestricted universals apply to all languages (e.g., all languages distinguish vowels and consonants). Implicational universals link two independent features to rule out impossible patterns. For example, Hawkins’ Universal XI (NDem → NRel) states that if demonstratives follow nouns, relative clauses also follow nouns, leaving RelN + NDem as a rarely attested gap.',
    modelAnswerZh:
      '1. 四大形态类型（Slide 28）：\n   • 孤立语（无词缀，靠词序表达语法）：现代汉语、越南语；\n   • 黏着语（一缀一范畴）：土耳其语、日语；\n   • 屈折语（一缀融合多范畴）：拉丁语、俄语；\n   • 多式综合语（动词并入宾语）：北美原住民语言。\n2. 英语的分析化历程（Slides 29–33）：古英语依靠丰富的格位屈折实现自由语序。现代英语词尾几近消失，仅保留名词复数 -s 与代词格变化 he/him/his。其语法功能转而依靠固定词序和虚词（冠词、介词、助动词）承担。\n3. 两类语言共性（Slides 35–41）：无限制共性适用于一切语言（如都区分元音与辅音）。蕴含共性则连接两个独立参数，限定相互依存关系。例如，Hawkins 共性 XI（NDem → NRel）表明：若指示词位于名词之后，关系从句也位于名词之后，从而使“前置从句 + 后置指示词”成为极少出现的空白类型。',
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
      'Tertium Comparationis (TC) is the common standard of comparison between two languages. It is evaluated through Halliday’s three metafunctions (Slides 75–79): ideational (propositional content), interpersonal (status, closeness, politeness), and textual (cohesion, tense-aspect, information flow). Full equivalence across all three is rare: for example, Chinese "吃了吗？" shares ideational content with eating, yet its interpersonal TC is "How are you?", not "Have you eaten?".\n\n1. Discourse contrast (Parataxis vs. Hypotaxis, Slides 84, 92–98): Chinese relies on parataxis, linking clauses directly without conjunctions ("下雨了，不去了"), often using word repetition and subject ellipsis. By contrast, English relies on hypotaxis, marking logical links explicitly with conjunctions ("Because it is raining, we will not go") and using pronouns or substitution.\n2. Pragmatic contrast (Politeness vs. Cooperative Principle, Slides 85–90): When face conflicts with directness, Chinese gives priority to Leech’s Politeness Principle, relaxing Quantity or Quality through indirect refusals ("再说吧") and modest self-effacement ("哪里哪里"). English gives priority to Grice’s Cooperative Principle, keeping answers direct ("Thank you" / "I’m afraid I can’t make it") and softening tone with modal verbs.',
    modelAnswerZh:
      '对比基准（Tertium Comparationis, TC）是跨语言对比所依据的共同衡量标准。它需通过 Halliday 三大元功能来检验等值（Slides 75–79）：概念意义（表达的事件内容）、人际意义（权势、亲疏与礼貌）和语篇意义（衔接与时体标记）。三层完全重合非常少见，例如汉语“吃了吗？”在人际功能上对应“How are you?”，而不是“Have you eaten?”。\n\n一、篇章对比（意合 vs 形合，Slides 84, 92–98）：汉语偏重**意合（parataxis）**，通常不用连词而直接靠语序、词汇重复和主语省略来暗示逻辑（如“下雨了，不去了”）。英语偏重**形合（hypotaxis）**，依靠连词、关系代词和指代替代显性连接分句（如“Because it is raining, we will not go”）。两者体现了螺旋综合与线性分析的思维差异。\n二、语用对比（礼貌原则 vs 合作原则，Slides 85–90）：当面子与坦率产生冲突时，汉语优先遵守 Leech 礼貌原则，可以放宽数量或质量准则（如婉拒“再说吧”、自谦“哪里哪里”）。英语则倾向优先遵守 Grice 合作原则，保持表达直接（如直接道谢“Thank you.”或明确拒绝“I’m afraid I can’t make it.”），再用情态动词缓和语气。',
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
      'Computational linguistics (CL) is an interdisciplinary field that studies the computational modeling of natural language and suitable computational methods for linguistic questions (Chap 12, p. 11). It works closely with NLP: NLP builds computer systems to process language, while CL studies how human language works using computational models (p. 13). Together, they enable machines to analyze, understand, and generate human language.\n\nCL is called an interdisciplinary field because it draws on and contributes to many areas across the humanities, formal sciences, and cognitive sciences (p. 11):\n• Linguistics (grammar rules, annotated corpora) and anthropology;\n• Computer science and artificial intelligence (algorithms, neural networks, LLMs);\n• Mathematics and logic (probability, statistics, formal semantics);\n• Philosophy, cognitive science, cognitive psychology, psycholinguistics, and neuroscience.',
    modelAnswerZh:
      '计算语言学（CL）是一门交叉学科，主要研究自然语言的计算建模，以及解决语言学问题的适当计算方法（Chap 12, Page 11）。它与自然语言处理（NLP）紧密配合：CL 侧重用计算模型研究人类语言的工作原理，NLP 侧重开发计算机系统来处理语言（Page 13）。\n\n之所以称它为交叉学科，是因为自然语言同时涉及形式规则、概率统计与心理认知，因此 CL 必须结合多门学科的知识与方法（Page 11）：\n• 语言学与人类学：提供语法规则、多语料库及语用标注；\n• 计算机科学与人工智能：提供算法、Transformer 与大模型技术；\n• 数学与逻辑学：提供概率统计模型与形式逻辑；\n• 哲学、认知科学、认知心理学、心理语言学与神经科学：为心智机制和神经网络表征提供启发。',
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
      'Based on Chap 12 (§12.1.1 & §12.1.4), Computational Linguistics studies core questions at three levels:\n1. Language Understanding (NLU): Basic tasks cover five linguistic levels: phonetics/ASR, morphology/POS tagging, syntax parsing, semantics/SRL/NER, and pragmatics/intent (p. 14). Beyond these, §12.1.1 asks, "Can a computer understand politeness?" (pp. 7–8). This examines how machines recognize directness, indirectness, positive/negative politeness, and face-threatening acts, and whether AI can distinguish polite grammar from genuine consideration.\n2. Language Generation (NLG): This includes speech synthesis and data-to-text generation ("Can a computer turn data into a human-readable explanation?", pp. 9–10). The main challenge is factual consistency and hallucination control. AI must keep numbers accurate without making unsupported claims, confusing correlation with causation, or inventing facts (studied via G2LDetect, LLMs p. 37).\n3. Language Application: Here, CL asks how language models solve real-world problems reliably. A key example is "Can AI distinguish fake news from real news?" using emotional words, exaggeration, certainty cues, and sentiment (pp. 5–6). Other applications include corpora, MT, QA, IR, summarization, chatbots, and domain systems (digital libraries, e-government, education, p. 15).',
    modelAnswerZh:
      '根据 Chap 12（§12.1.1 与 §12.1.4），计算语言学在三个层面探讨以下核心问题：\n一、语言理解层面（NLU）：基础任务涵盖五个层级，即语音识别、词法标注、句法分析、语义角色与命名实体识别，以及语用推理与意图识别（Page 14）。在此基础上，§12.1.1 进一步提出“计算机能否理解礼貌？”（Pages 7–8），研究机器如何识别直接与间接策略、正负礼貌和面子威胁行为，以及能否区分“语法上的客气”与“真正的体贴”。\n二、语言生成层面（NLG）：涵盖语音合成与结构化数据转文本（如天气数据自动播报，Pages 9–10）。核心难题是**事实一致性与防幻觉**，要求模型准确保留数据、不做无依据推断、不混淆相关与因果、也不编造虚假内容（对应 LLM 课件 G2LDetect 检测）。\n三、语言应用层面：关注如何用语言分析解决实际问题。代表性例子是“AI 能否分辨真假医疗新闻”（Pages 5–6），即借助情绪词、夸张表达、确定度线索与情感分数加以判断。此外还包括语料库建设、机器翻译、自动问答、信息检索、文本摘要、聊天机器人及行业系统（Page 15）。',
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
      'Chap 12 (§12.3) traces CL/NLP through four main approaches:\n1. Rule-Based Approaches: Linguist-written grammars and PCFGs calculate tree probabilities to select the most likely parse (e.g., "Book the flight through Houston"). These systems are accurate but hard to scale.\n2. Statistical Approaches: Text is turned into numerical matrices using TF-IDF for K-Means clustering, Naive Bayes classification, and N-gram probability prediction. However, N-grams cannot handle contexts longer than n, suffer severe data sparsity, and ignore word similarity (LLMs p. 11).\n3. Deep Learning Approaches: Based on Firth’s (1957) distributional hypothesis, neural models represent words as dense vectors and use the Transformer architecture (replacing RNN/LSTM).\n   • How Transformer Q/K/V disambiguates "apple" (Chap 12 pp. 70–76): Input tokens (fruit "apple" near oatmeal, "Apple iPhone", and friend’s nickname "Apple") combine word embeddings with Positional Encodings. Each token projects Query (what I seek), Key (what features I offer), and Value (information provided). Matching Q with all Ks gives different weights to surrounding words. Summing Vs updates each token’s representation, so across layers the three "apple" vectors move apart in semantic space.\n4. LLM-Based Approaches: Built through Pre-training + SFT (intent and human preference), Reward Modeling (ranking quality and safety), and PPO reinforcement learning. These models support In-Context Learning without retraining for each task (LLMs pp. 16–27).',
    modelAnswerZh:
      '计算语言学的四大核心方法流派演进如下（Chap 12 §12.3；LLMs §I–III）：\n1. 规则方法（Rule-Based）：依靠人工语法规则与 PCFG 概率上下文无关语法，计算不同句法树的概率（Pages 47–51）。优点是准确且可解释，缺点是难以扩展到大规模真实文本。\n2. 统计方法（Statistical）：通过 TF-IDF 将文本转为数值矩阵，支持 K-Means 聚类、朴素贝叶斯分类与 N-gram 概率预测。但 N-gram 受制于窗口长度 n，容易出现严重的数据稀疏，也无法识别近义词（LLMs Page 11）。\n3. 深度学习与 Transformer（Pages 67–77）：基于 Firth 分布式假设将词表示为稠密向量。以“eat fresh red apple / new Apple iPhone / nickname is Apple”为例，**Transformer 自注意力消歧过程**分为四步：\n   • 首先，将词嵌入与**位置编码（Positional Encoding）**相加；\n   • 其次，每个词元投射为 **Query（寻找什么）、Key（具备什么特征）、Value（提供什么信息）**；\n   • 再次，通过 Q 与各位置 K 计算点积相似度，并加权汇总 V；\n   • 最后，随着网络层数增加，差异逐步放大，三个语境中的“apple”向量在语义空间中逐渐拉开距离。\n4. 大语言模型（LLM-Based）：结合大规模预训练与上下文学习（ICL），并通过 **SFT（有监督微调）→ RM（奖励模型）→ PPO（强化学习）**三阶段对齐流程，实现通用问答与推理。',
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
      'Even with powerful LLMs, NLP still relies on linguistics in five areas (LLMs pp. 31–35):\n(1) Resources: Well-built corpora and lexicons covering dialects, genres, and reliable linguistic annotations.\n(2) Evaluation: Designing human evaluations, evaluating automatic metrics, and diagnosing hard cases like anaphora.\n(3) Low-resource settings: Providing structural guidance from linguistics when big data is unavailable.\n(4) Interpretability: Supplying precise concepts to explain black-box models.\n(5) Study of language: Core tasks such as parsing and entailment, plus documenting endangered languages.\n\nAt the same time, LLMs raise three big questions for linguistic theory (pp. 46–48):\n(1) Can linguistic knowledge be reduced to probability distributions P(Word|History), which resemble performance more than competence?\n(2) Do LLMs without physical or social experience change what counts as a "language user"?\n(3) If LLMs solve semantic tasks only through word co-occurrence statistics, do they capture meaning itself or only its shadow?',
    modelAnswerZh:
      '在大语言模型时代，NLP 依然在五个方面离不开语言学（LLMs Pages 31–35）：\n① 资源构建：建设覆盖不同方言与体裁的语料库、词典及高质量语言标注；\n② 评估诊断：设计人工评测标准，检验自动指标，并分析回指、方言等难点现象；\n③ 低资源场景：在缺乏大数据时，借助语言学提供结构指导（inductive bias）；\n④ 可解释性：提供分析黑盒模型的专业术语与概念工具；\n⑤ 语言本体研究：支撑句法分析、文本蕴涵及濒危语言记录等任务。\n\n同时，LLM 向语言学提出了三个基本理论问题（Pages 46–48）：\n① 语言知识能否归结为概率分布（这更接近语言行为 performance，而非语言能力 competence）？\n② 没有身体经验与社会互动史的 LLM，是否改变了“语言使用者”的定义边界？\n③ 如果 LLM 仅靠词共现统计完成语义任务，它究竟掌握了“意义”本身，还是只捕捉了“意义的影子”？',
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
      'Within the framework of individual differences in SLA, the personal trait I could most effectively improve is lowering foreign-language speaking anxiety while building greater risk-taking. As a graduate student focused mainly on English academic reading in a non-English-speaking setting, my reading comprehension is far stronger than my spontaneous speaking. Worry about grammatical or pronunciation mistakes often holds me back in seminars and discussions, which directly limits my speaking practice.\n\nBuilding higher risk-taking and lowering anxiety would strengthen my interlanguage development in three ways. First, speaking more actively engages Swain’s Output Hypothesis, pushing me to process syntax carefully and notice gaps in my knowledge instead of relying on passive reading. Second, willingness to take risks creates real chances for Long’s interaction and negotiation for meaning, bringing helpful recasts from peers and teachers. Finally, regular low-anxiety speaking speeds up the shift from slow, controlled processing to fluent automaticity.',
    modelAnswerZh:
      '【参考英文范文约 146 词，以下为中文构思对照】\n在二语习得的个体差异框架中，我当前最值得着力改善的特质是“降低外语口语焦虑并提升交际冒险意愿（risk-taking）”。作为身处非英语环境的研究生，我的英文学术阅读理解远强于即时口语表达。担心语法或发音出错往往让我在研讨中退缩，直接限制了口语练习机会。\n\n提升冒险意愿与降低焦虑可以从三方面促进中介语发展：\n• 第一，积极开口会激活 Swain 的输出假说，促使我进行更深入的句法加工并注意到知识缺口（noticing the gap）；\n• 第二，愿意试错能带来真实的 Long 式意义协商互动，从而获得同伴或教师的重铸（recast）反馈；\n• 第三，低焦虑下的反复表达能够加快慢速受控加工向流利自动加工的转化。',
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
      'Among the four hypotheses on adults’ access to Universal Grammar (UG) in SLA, I find Partial Access most defensible. It best balances adult learners’ real grammatical achievements with their lasting structural limits.\n\nOn the one hand, pure No Access and strict Indirect Access cannot explain two key facts. Adult learners reliably follow universal principles such as structure-dependency, and they acquire new L2 parameter settings absent from their L1. For example, Chinese learners master English head-first relative clauses even though Chinese noun phrases are head-last. As Session 2 notes, adult grammar is not doomed after puberty, and near-native syntactic attainment is possible.\n\nOn the other hand, Full Access cannot easily explain widespread adult fossilization, lasting L1 interference, and non-native morphological errors such as omitting third-person -s. Partial Access explains this mixed picture convincingly: universal UG principles remain active, while certain L2 parameters and age-sensitive areas become partly limited.',
    modelAnswerZh:
      '【参考英文范文约 147 词，以下为中文构思对照】\n关于成人二语习得中普遍语法（UG）可及性的四种假说，我认为“部分可及假说（Partial Access）”最具辩护力。它能够合理平衡成人学习者的实际句法成就与长期存在的结构局限。\n\n一方面，完全不可及与严格间接可及难以解释两个事实：成人能够遵循“结构依赖”等普遍原则，也能习得母语中不存在的二语参数设置。例如，汉语名词短语为中心语后置，中国学习者仍能掌握英语中心语前置的关系从句（Session 2 亦指出青春期后语法并非注定失败）。另一方面，完全可及难以解释普遍的成人化石化（fossilization）、持续的母语迁移以及第三人称单数 -s 脱落等固着偏误。部分可及合理说明了这一双重现象：普遍原则依然有效，而部分二语参数与年龄敏感领域则受到一定限制。',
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
      'SLA Session 1 presents three complementary views of internal L2 learning (Slide 32):\n1. Universal Grammar (UG): Treats acquisition as resetting innate parameters under the guidance of universal principles (e.g., head-first vs. head-last). Teachers should highlight underlying structure.\n2. Connectionism: Views learning not as storing explicit rules, but as strengthening probability links between nodes through repeated exposure. Because rules cover tendencies rather than every case (e.g., plural -s fails on children/sheep/mice), "grammar leaks," so rich contextual repetition is needed.\n3. Information-Processing Approach: Views the mind as a limited-capacity processor moving from slow, controlled processing to fluent automatic processing through practice.\n   • U-shaped curve (Slide 25): The stages went → goed → went show that temporary Stage-2 errors reflect active rule restructuring rather than true regression.\n   • Fossilization (Slide 23): Non-native forms (e.g., "She work") become automatic before correction. Because learners stop paying attention to them, simple exposure fails ("the price of fluency").\n   • Noticing (Schmidt, Slides 26–28): The gate that turns input into intake, shaped by frequency, salience, instruction, task demands, readiness, and working memory.',
    modelAnswerZh:
      'Session 1 从三个互补视角解释二语习得的内在机制（Slide 32）：\n1. 普遍语法（UG）：依托先天原则，并根据语言输入重新设置参数（如中心语位置）。\n2. 联结主义（Connectionism）：认为语言习得不是记忆硬性规则，而是通过大量接触强化节点间的概率联结。由于规则往往只适用于多数情况而存在例外（如复数 -s 对 children/sheep/mice 失效），即所谓**“语法渗漏（grammar leaks）”**，需要借助丰富的语境重复来弥补。\n3. 信息加工观（Information-Processing）：认为人脑注意资源有限，习得是通过练习从费力的**受控加工**走向流利的**自动加工**：\n   • **U 形曲线**（went → goed → went）：中间阶段的偏误其实是规则系统正在重组，而非真正的倒退；\n   • **化石化（fossilization）**：偏误形式在纠正前就已自动化，学习者不再对其分配注意，因而被称为“流利度的代价”；\n   • **注意（Noticing）**：输入转化为可吸收内容（intake）的门槛，受频率、凸显度、教学指导等因素影响。',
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
      'Krashen’s Input Hypothesis argues that learners acquire language by understanding input slightly above their current level (i+1). However, input alone is not enough, as shown by watching 500 hours of English TV without learning to speak. Comprehension can rely on context and vocabulary alone, bypassing syntax (Session 2, Slides 11–13).\n\nLong’s Interaction Hypothesis and Swain’s Output Hypothesis address this gap:\n(1) Long (1996) shows that negotiation for meaning—via confirmation checks, clarification requests, and recasts—connects external input to learners’ attention and provides useful negative evidence.\n(2) Swain shows that speaking or writing forces learners to make grammatical decisions, notice gaps in their interlanguage, and test rules ("Input is the fuel; interaction is the engine; output is the road test").\n\nFinally, on age and Lenneberg’s Critical Period (Slides 20–21), research reaches a clear conclusion: pronunciation and accent are strongly affected by age after puberty, while grammar and vocabulary remain achievable.',
    modelAnswerZh:
      'Krashen 的输入假说认为，语言习得需要略高于当前水平的可理解输入（i+1）。但仅有输入并不足够（例如看 500 小时英文电视仍难以开口），因为理解可以只靠语境与词汇猜测大意，而绕过句法加工（Slides 11–13）。\n\n因此，需要 Long 与 Swain 的假说加以补充：\n① **互动假说（Long 1996）**：对话中的确认核实（confirmation checks）、澄清请求（clarification requests）和重铸（recasts）能把外部输入与学习者注意连接起来，提供纠错所需的负证据。\n② **输出假说（Swain）**：语言输出迫使学习者做出语法和形态决策，发现中介语中的缺口并检验规则（课件总结：“输入是燃料，互动是引擎，输出是路测”）。\n\n关于年龄与关键期假说，实证研究的共识是：**青春期后语音和口音最受年龄限制，而语法与词汇依然可以掌握**（Slides 20–21）。',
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
      '1. Denotation: A primarily word-to-world relation linking a word to a whole class of things in the external world. It is invariant and utterance-independent (e.g., the word "dog" denotes the entire class of dogs).\n2. Reference: A relation between words and the specific things, events, actions, or qualities they stand for in a particular context of use. Unlike denotation, reference is variable and utterance-dependent (e.g., "the dog", "my dog", or "the dog biting the postman" refer to different individuals in different contexts).\n3. Sense: The network of meaning relations between one expression and other expressions in the same language. It is a word-to-word, interlexical, and intralingual relation inside the language system. Rather than pointing to the physical world, the sense of "bachelor" is defined by its relations with "unmarried", "adult", "male", and "spinster".',
    modelAnswerZh:
      '1. Denotation（指示意义）：主要是词项与外部世界中整类客观事物之间的联系（word-to-world relation）。它保持不变，不依赖具体话语（invariant, utterance-independent）。例如，单词“dog”指称现实中所有狗这一类别。\n2. Reference（所指意义）：指词语在特定交际场合中所代表的具体事物、事件、动作或性质之间的关系。它是可变的，并依赖具体语境（variable, utterance-dependent）。例如，“the dog / my dog / the dog biting the postman”在不同场景中指代不同的个体。\n3. Sense（关系意义）：指同一语言内部某个表达式与其他表达式构成的语义关系网络（word-to-word relation）。它是词与词之间的、完全位于语言系统内部的关系（interlexical & intralingual）。例如，“bachelor”与“unmarried / adult / male / spinster”之间的语义网络。',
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
      '1. Denotative (conceptual/cognitive/logical) meaning: The core word-to-world meaning that makes communication possible (e.g., "woman" = [+Human +Adult -Male]).\n2. Connotative meaning: Added communicative value coming from cultural or mental associations of a word (e.g., "woman" associated with "gentle, emotional"; "Tom is a pig").\n3. Stylistic meaning: Differences in style shaped by social relationship, occasion, topic, and mode, moving across formal–neutral–informal levels (e.g., horse [neutral] / steed [poetic] / nag [slang]; home / residence / abode).\n4. Affective meaning: Expression of the speaker’s feelings and attitude, including Purr (positive) words vs. Snarl (negative) words (e.g., slender vs. skinny; statesman vs. politician).\n5. Reflected meaning: Mental association with another sense or taboo meaning, which often leads to euphemisms (e.g., avoiding "intercourse" or "belly" and using "communication" or "abdomen").\n6. Collocative meaning: Meaning shaped by habitual word combinations (e.g., "a blade of grass", "a herd of cattle", "a man of sense" vs. *"of meaning").\n7. Thematic meaning: Meaning conveyed through word order and focus (e.g., "Mrs. Smith donated the first prize" vs. "The first prize was donated by Mrs. Smith").',
    modelAnswerZh:
      '词汇意义分为七种类型（Slides 3–15）：\n1. Denotative meaning（指示/概念意义）：词语与外部事物对应的核心字面义，是交际的基础。例：woman = [+Human +Adult -Male]。\n2. Connotative meaning（内涵意义）：附着在字面义之上的心理或文化联想。例：woman 令人联想到温柔多情，或 Tom is a pig。\n3. Stylistic meaning（文体意义）：随社交关系、场合与媒介变化的语体层次。例：horse（中性）/ steed（诗体）/ nag（俚语）；home / residence / abode。\n4. Affective meaning（情感意义）：表达说话人的情感和褒贬态度，包括褒义词 Purr words 与贬义词 Snarl words。例：slender / statesman vs. skinny / politician。\n5. Reflected meaning（反映意义）：听到一词时容易联想到另一层意义或禁忌义，因而常催生委婉语。例：用 abdomen 代替 belly，用 Cheers! 代替 Bottoms up!。\n6. Collocative meaning（搭配意义）：由常见固定搭配所决定的意义。例：a blade of grass、a herd of cattle、a man of sense。\n7. Thematic meaning（主位意义）：通过语序调整和焦点变化传达的信息差异。例：主动句 Mrs. Smith donated the first prize 与被动句 The first prize was donated by Mrs. Smith。',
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
      'The five sense relations fall into form-meaning relations (1–3) and meaning-meaning relations (4–5):\n1. Synonymy: Words with different forms that share the same core meaning. They divide into rare complete synonyms (fatherland–motherland) and relative synonyms differing in intensity (small–tiny), affect (thrifty–niggardly), style (horse–steed), or collocation (a herd of cattle vs. a flock of sheep).\n2. Polysemy: A single word with several related meanings (e.g., "table", "hand"). It is studied historically (primary meaning) or at one point in time (central meaning), developing through radiation or concatenation (e.g., "candidate").\n3. Homonymy: Different, unrelated words sharing the same sound (homophones: sun–son), spelling (homographs: bow, lead), grammatical form (homoforms: found), or both sound and spelling (perfect homonyms: bank, page).\n4. Hyponymy: A more specific meaning (hyponym/subordinate, e.g., red, walk/stride) included within a more general meaning (superordinate, e.g., color, go).\n5. Antonymy: Oppositeness of meaning, divided into three types: Contraries/gradable (rich–poor), Complementaries/binary either-or (alive–dead), and Conversives/interdependent (lend–borrow).',
    modelAnswerZh:
      '词际五大语义关系可分为“形义关系（1–3）”与“义际关系（4–5）”两大类（Slides 2–3）：\n1. Synonymy（同义关系）：词形不同但核心概念意义相同。包括极少见的绝对同义词（fatherland–motherland），以及在程度、感情、文体、搭配上有差异的相对同义词（如 thrifty–niggardly；horse–steed）。\n2. Polysemy（一词多义）：同一个词拥有多个相互关联的义项（如 hand、table）。它通常通过辐射式（radiation）和连锁式（concatenation，如 candidate）演变而来。\n3. Homonymy（同形同音异义）：不同且无关联的词在读音或拼写上偶然相同。可分为完全同音同形（bank）、同音异形（sun–son）、同形异音（lead/bow）及同形异义语法形式（found）。\n4. Hyponymy（上下义关系）：具体的下义词（hyponym，如 red、tulip）的意义包含在概括的上义词（superordinate，如 color、flower）之中。\n5. Antonymy（反义关系）：词义相互排斥。按对立性质可分为等级反义词（Contraries: rich–poor）、互补反义词（Complementaries: alive–dead）与关系/反向反义词（Conversives: lend–borrow）。',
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
      'Componential Analysis (CA; Leech 1981: 84) is a structural semantic method that breaks a word’s meaning into minimal contrastive features (semantic features / markers / sememes). These features are written with "+" and "-" signs (e.g., woman = [+Human +Adult -Male]).\n\n(1) Differentiating synonyms (Slides 15–17): Complete synonyms share the exact same feature formula (e.g., "mother" and "female parent" = [+Human +Adult -Male +Married +Parent]). Relative synonyms share core features, but differ in five additional markers:\n• [Semantic Coverage]: agriculture > agronomy > farming;\n• [Connotation]: resolute [+Apprec.] vs. obstinate [-Apprec.] vs. stubborn [neutral];\n• [Intensity]: small–tiny–minute;\n• [Manner]: bring vs. take vs. fetch;\n• [Stylistic Coloring]: horse [neutral] vs. steed [poetic] vs. nag [slang].\n\n(2) Explaining sense relations (Slides 18–20):\n• Synonymy: Two expressions share all core semantic features.\n• Polysemy: Different senses of one word add or drop features—e.g., "man": [+Human] (humanity), [+Human +Adult +Male] (male adult), [+Human +Adult +Male +Married] (husband).\n• Antonymy: Two formulas match except for opposite "+" / "-" signs on one key feature—e.g., father [+Male] vs. mother [-Male].\n• Hyponymy: A hyponym contains all features of its superordinate plus extra features—e.g., human beings → woman → wife → mother.\n\nLimitations (Slides 9–10):\n• CA works well only for vocabulary with clear binary contrasts.\n• It creates a "vicious circle" by defining English words using other English words.\n• It does not connect abstract features directly to real-world properties or context-based meanings (e.g., "Be a man!").',
    modelAnswerZh:
      '义素分析（Componential Analysis, CA）是结构主义语义学的方法（Leech 1981: 84）。它将词义拆解为最小的对比语义成分（semantic features / sense components），并用二元 +/- 记号写出公式（如 woman = [+Human +Adult -Male]）。\n\n一、区分同义词（Slides 15–17）：绝对同义词的义素式完全相同（如 mother 与 female parent）。大多数相对同义词共享核心概念义素，但在五个附加标记上有区别：\n① [Semantic Coverage 语义覆盖面]：agriculture > agronomy > farming；\n② [Connotation 感情倾向]：resolute（褒）vs obstinate（贬）vs stubborn（中性）；\n③ [Intensity 强度]：small、tiny、minute；\n④ [Manner 方式]：bring / take / fetch；\n⑤ [Stylistic Coloring 文体色彩]：horse（中性）/ steed（诗体）/ nag（俚语）。\n\n二、解释词义关系（Slides 18–20）：\n① 同义关系：两个词的义素集合完全一致；\n② 一词多义（如 man）：不同义项表现为特征的增减，如 [+Human]（人类）→ [+Human +Male +Adult]（男人）→ [+Human +Male +Adult +Married]（丈夫）；\n③ 反义关系：两者义素式在某一关键特征上正负相反，如 father [+Male ...] 与 mother [-Male ...]；\n④ 上下义关系：下义词包含上义词的全部义素，并增加新的限定特征（human beings → woman → wife → mother）。\n\n三、局限性（Slides 9–10）：\n① 仅适用于具有清晰二元对立的部分词汇；\n② 容易陷入“用英语词解释英语词”的恶性循环；\n③ 难以把抽象义素对应到现实世界属性或语境褒贬义（如“Be a man!”）。',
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
      'Sentence meaning is not simply the sum of individual word meanings (Slide 2). Lexical CA alone cannot explain why "My wife has a new dog", "My new wife has a dog", and "My new dog has a wife" have very different meanings even though they use the same words. To capture sentence-level relations, Predication Analysis divides a proposition into a governing Predicate and governed Arguments (Slides 3–6):\n• A monadic (one-place, P1) predicate governs one argument, written (a : P). It is usually expressed by intransitive verbs, nouns, or adjectives (e.g., "Alsatians are large" → (Alsatians : Large)).\n• A dyadic (two-place, P2) predicate governs two arguments and shows their relationship, written (a . P . b) (e.g., "A man is in front of a woman" → (a man . In Front Of . a woman)).\n\nAnalysis of the two pairs:\n(1) In both sentences, the main dyadic predicate is HAVE (possessor . Have . possessed). However, "new" acts as a downgraded qualifying predication (Slide 17) attached to different arguments. In the first sentence, (x : New) modifies "dog" (the possessed argument). In the second sentence, (y : New) modifies "wife" (the possessor argument). Changing which argument it modifies reverses the meaning.\n(2) "John is sleeping" and "John is eating" look similar in grammar, yet they differ in predicate valency (Slide 12). "Sleep" is a true monadic (one-place) predicate: (John : Sleep). By contrast, "eat" is semantically a dyadic (two-place) predicate with an unexpressed null argument (Ø), written as (John . Eat . Ø).',
    modelAnswerZh:
      '句子的意义不是各个词义的简单相加（Slide 2）。只看孤立词的义素，无法解释为什么“My wife has a new dog”和“My new wife has a dog”用词相同但含义截然不同。因此需要引入**述谓分析（Predication Analysis）**，把命题分解为支配地位的**谓词（Predicate）**与受其支配的**论元（Arguments）**（Slides 3–6）：\n• **Monadic predicate（一元谓词，P1）**：只支配 1 个论元，记作 `(a : P)`，常由不及物动词、形容词或名词表语充当，如 `(Alsatians : Large)`。\n• **Dyadic predicate（二元谓词，P2）**：支配 2 个论元并确定两者关系，记作 `(a . P . b)`，如 `(a man . In Front Of . a woman)`。\n\n实例分析：\n(1) 两句的主述谓都是二元谓词 `HAVE`（拥有者 . Have . 被拥有者）。区别在于“new”作为**降级修饰述谓（downgraded qualifying predication，Slide 17）**依附于不同论元：前句 `(x : New)` 修饰受事论元 `dog`；后句 `(y : New)` 修饰施事论元 `wife`，因此句义完全不同。\n(2) “John is sleeping” 与 “John is eating” 句法结构相似，但谓词价位（valency）不同（Slide 12）。前者是一元谓词 `(John : Sleep)`；后者在语义上需要“吃的对象”，实质上是带**空论元（Null argument `Ø`）**的二元谓词，记作 `(John . Eat . Ø)`。',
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
      'Culture includes the shared symbols, values, beliefs, knowledge, and behavioral patterns of a speech community (Slides 2–4). Language and culture are closely linked and influence each other:\n1. Language as part and carrier of culture: Goodenough (1957) states that "a society’s language is an aspect of its culture… the relation of language to culture is that of part to whole" (Slide 5). Language records, stores, and passes cultural traditions to later generations.\n2. Cultural context shapes language use: In the British Anthropological tradition (Slides 6–7), Malinowski showed that language acts as a mode of action in cultural life. Firth proposed the theory of Context of Situation, and Halliday viewed language as a social semiotic resource for "Meaning Potential." In North America, Boas, Sapir, and Whorf stressed cultural contexts in the Ethnography of Communication (Slide 8).\n3. Language influences thought and worldview: The Sapir-Whorf Hypothesis (Slide 9) argues that language shapes how speakers perceive and categorize the world. It has a strong version (Linguistic determinism: language determines thought) and a weak version (Linguistic relativism: structural differences lead speakers to think differently). Modern linguistics rejects extreme determinism, but accepts that language, culture, and thought influence one another.',
    modelAnswerZh:
      '文化是一个言语社团共享的符号、价值观、信仰、知识与行为模式的总和，具有习得性和代际传承等特征（Slides 2–4）。语言与文化紧密相连，彼此影响：\n一、语言是文化的一部分和主要载体：Goodenough（1957）指出，“一个社会的语言是其文化的一个方面……语言与文化的关系是部分与整体（part to whole）的关系”（Slide 5）。语言记录并传递文化传统。\n二、文化语境塑造语言使用：英国人类学派对这一点尤为重视（Slides 6–7）。Malinowski 认为语言是文化生活中的一种行动方式；Firth 提出“情景语境理论（Context of Situation）”；Halliday 则把语言视为实现意义潜势（Meaning Potential）的社会符号资源。在北美，Boas、Sapir 与 Whorf 在交际民族志（Ethnography of Communication）中同样强调文化语境（Slide 8）。\n三、语言影响思维与世界观：萨丕尔-沃尔夫假说（Sapir-Whorf Hypothesis，Slide 9）主张语言塑造人对世界的感知和分类方式。它分为强版“语言决定论（linguistic determinism）”与弱版“语言相对论（linguistic relativism）”。现代语言学普遍否定极端的决定论，但认同语言、文化与认知之间存在双向互动。',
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
    importance: 'core',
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
      'From the viewpoint of translation and cross-cultural communication, Eugene Nida identifies five types of sub-culture (Slide 10):\n1. Ecology (geography and climate);\n2. Material culture (food, clothing, tools, and daily objects);\n3. Social culture (customs, family ties, and social institutions);\n4. Religious culture (beliefs, taboos, and religious references);\n5. Linguistic culture (sound, word, and grammar conventions of a language).\n\nLooking at meaning in context, Nida lists five features of English words (Slide 11):\n1. Words are polysemantic (having multiple meanings in different contexts);\n2. Words are sometimes idiomatically-governed;\n3. Words are stylistically-governed;\n4. Words are sometimes culturally-specific;\n5. One-to-one equivalents across languages are possible, but few.',
    modelAnswerZh:
      '从翻译与跨文化交际角度，Eugene Nida 划分出五类亚文化（Slide 10）：\n1. Ecology（生态文化）；\n2. Material culture（物质文化）；\n3. Social culture（社会文化）；\n4. Religious culture（宗教文化）；\n5. Linguistic culture（语言文化）。\n\n结合语境与文化语义，Nida 总结了英语词汇的五大特征（Slide 11）：\n1. 具有一词多义性（polysemantic）；\n2. 有时受习语规律制约（idiomatically-governed）；\n3. 受文体语域支配（stylistically-governed）；\n4. 有时带有特定文化含义（culturally-specific）；\n5. 跨语言的一对一完全等值虽然可能，但数量很少（one-to-one equivalents are possible but few）。',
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
    importance: 'core',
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
      '1. Core definition and scope: Sociolinguistics (micro-sociolinguistics) is the study of language in relation to society. It studies how social context affects language variation, structure, and meaning (in both theoretical and applied areas). By contrast, Sociology of Language (macro-sociolinguistics) is the study of society in relation to language. It uses language to examine larger social patterns, language policy, bilingualism, and social inequality (Slides 12–13).\n2. Main difference in emphasis (Slide 14): There is no sharp dividing line between them. The difference depends mainly on whether the researcher focuses more on language or on society, and whether their strength lies in analyzing linguistic structures or social structures.',
    modelAnswerZh:
      '两者的区别主要在于研究定位、范围和侧重点（Slides 12–14）：\n1. 研究重心相反：\n   • **社会语言学（Sociolinguistics，微观社会语言学）**：定义为“结合社会来研究语言（study of language in relation to society）”。它关注社会语境如何影响语言变异、结构与意义，分为理论与应用两个方向。\n   • **语言社会学（Sociology of language，宏观社会语言学）**：定义为“结合语言来研究社会（study of society in relation to language）”。它借由语言分析社会结构、语言政策、双语现象与群体关系。\n2. 实质差异在于侧重点与专长（Slide 14）：两者之间并没有绝对界线。区分主要取决于研究者更关心“语言”还是“社会”，以及更擅长分析“语言结构”还是“社会结构”。',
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
      '1. Core contrast (Slide 30): Dialects are language varieties based on the USER, showing "who (or what) you are." They reflect relatively stable regional backgrounds (regional dialects mapped by isoglosses) or social traits like class, age, and gender (social dialects/sociolects). Registers are varieties based on USE, showing "what you are doing" in a specific situation. The same speaker regularly switches registers across situations (e.g., legal writing vs. casual conversation).\n2. Halliday’s three variables for register (Slide 31):\n• Field: the purpose and topic of communication ("why" and "about what");\n• Tenor: the social relationship between participants ("to whom");\n• Mode: the channel or medium of communication, such as speech or writing ("how").',
    modelAnswerZh:
      '一、方言与语域的核心区分（Slide 30）：\n• Dialect（方言）是**按使用者（user）划分的语言变体**，反映“你是谁（who/what you are）”。它包括由等语线划定的地域方言（regional dialect），以及受阶层、性别、年龄影响的社会方言（sociolect），总体较为稳定。\n• Register（语域）是**按使用用途与场合（use）划分的语言变体**，反映“你在做什么（what you are doing）”。同一个说话人会随场合灵活切换不同语域（如法律文书与日常聊天）。\n二、Halliday 描写语域的三个变量（Slide 31）：\n1. Field（语场）：交际的目的与主题内容（why & about what）；\n2. Tenor（语旨）：交际参与者之间的关系（to whom）；\n3. Mode（语式）：交际使用的渠道或媒介，如口语或书面语（how）。',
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
    importance: 'core',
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
      'As Abercrombie points out, "We speak with our vocal organs, but we converse with our entire bodies" (Slide 46). In spoken communication, non-verbal behavior works through three main types of markers:\n1. Relation-markers (Slides 46–47): Physical distance shows social distance (power and solidarity). Standing close supports solidarity-face, but standing too close invades personal space and threatens power-face. Speakers therefore balance being too close (rude) and too far (distant).\n2. Structure-markers (Slide 48): Signals that manage turn-taking in conversation. Listeners usually keep eye contact longer than speakers. When a speaker is ready to stop talking and listen, they look up at the listener’s eyes. Other cues include raising a hand, leaning forward, or clearing one’s throat.\n3. Content-markers (Slide 49): Body movements that directly express meaning, such as nodding or shaking the head for yes/no, or counting numbers on fingers.',
    modelAnswerZh:
      '正如 Abercrombie 所说，“我们用发声器官说话，但用整个身体交谈”（Slide 46）。在言语交际中，非言语行为主要通过三类标记发挥作用（Slides 46–49）：\n1. Relation-markers（关系标记）：通过身体距离体现社会距离（权势与亲密）。靠近有助于巩固“亲密面子（solidarity-face）”，但靠得太近又会侵犯私人空间，威胁对方的“权势面子（power-face）”。因此交际者需要在“太近显冒犯”与“太远显冷淡”之间保持平衡。\n2. Structure-markers（结构标记）：用于调节会话的话轮转换（turn-taking），以眼神接触最为常见。倾听者注视对方的时间通常长于说话者，而说话者即将结束发言时往往抬头看对方以示意让话。其他标记还包括举手、身体前倾或清嗓子。\n3. Content-markers（内容标记）：直接传达语义内容的动作，例如点头/摇头表示“是”与“否”，或用手指计数比划数字。',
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
      'In How to Do Things with Words, J. L. Austin proposed that speaking a sentence performs three related acts at the same time (Slide 11):\n1. Locutionary act: Saying a grammatical sentence with a clear sense and reference (the literal words spoken).\n2. Illocutionary act: Performing a communicative action—such as stating, promising, offering, warning, or requesting—through the conventional force of the utterance. This is the core focus of pragmatics. Searle divided it into five categories: representatives, directives, commissives, expressives, and declarations.\n3. Perlocutionary act: Producing real psychological or behavioral effects on the listener in a specific situation.\n\nExample ("It is cold in here" said near an open window):\n• Locutionary act: stating the literal fact that the room temperature is low.\n• Illocutionary act: making an indirect request asking the listener to close the window.\n• Perlocutionary act: the listener actually getting up and closing the window.',
    modelAnswerZh:
      'J. L. Austin 在《如何以言行事》（How to Do Things with Words）中提出，说出一句话时通常同时实施三种行为（Slide 11）：\n1. Locutionary act（言内行为 / 说话行为）：说出具有明确涵义（sense）和指称（reference）的合语法句子，即字面所说的内容。\n2. Illocutionary act（言外行为 / 行事行为）：借助话语的规约力量（conventional force）完成陈述、承诺、请求、警告等交际动作。这是语用学与 Searle 五分法（陈述类、指令类、承诺类、表达类、宣告类）的研究核心。\n3. Perlocutionary act（言后行为 / 取效行为）：话语在特定语境中对听话人实际产生的心理或行为效果（如说服、惊吓或促成行动）。\n\n综合实例：对站在开着窗户旁的室友说“It is cold in here.”\n• 言内行为：陈述室内温度低的字面内容；\n• 言外行为：间接请求对方关上窗户；\n• 言后行为：对方实际起身把窗关上。',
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
      'Grice (1967) proposed the Cooperative Principle (CP) to explain how people communicate rationally and efficiently—speaking sincerely, relevantly, clearly, and with enough information (Slide 6). Its four maxims are:\n1. Maxim of Quantity: Give as much information as the conversation requires, and do not give more than required.\n2. Maxim of Quality: Try to say what is true—do not say what you believe is false or lack sufficient evidence for.\n3. Maxim of Relation (Relevance): Be relevant to the current topic.\n4. Maxim of Manner: Be clear (perspicuous)—avoid obscurity and ambiguity, and be brief and orderly.\n\nWhen a speaker openly violates (flouts) a maxim on the surface, the listener assumes the speaker still follows the Cooperative Principle at a deeper level. Therefore, the listener infers an implied meaning beyond the literal words: conversational implicature. It has four features: calculability, cancellability, non-detachability, and non-conventionality (Slides 7–9).',
    modelAnswerZh:
      'H. P. Grice（1967）提出合作原则（CP），说明交际者如何理性、高效地配合交谈（说话真诚、切题、清楚且信息充分，Slide 6）。其四大准则为：\n1. Quantity（数量准则）：提供当前交际所需的足够信息，既不少给，也不多给；\n2. Quality（质量准则）：力求说话真实——不说自知为假的话，不说缺乏证据的话；\n3. Relation / Relevance（关联准则）：所说内容应切合当前话题；\n4. Manner（方式准则）：表达清楚明了，避免晦涩与歧义，做到简洁有序。\n\n当说话人表面上故意违反或因准则冲突未能遵守某条准则时，听话人仍假定对方在深层是合作的。基于这一预设，听话人会推理出字面之外的隐含意义，即“会话含义（conversational implicature）”。它具有四大特征：可推导（calculability）、可取消（cancellability）、不可分离（non-detachability）与非规约性（non-conventionality）（Slides 7–9）。',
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
      '(1) Maxim clash (Quantity vs. Quality, Slide 7): B gives a vague location ("Somewhere in the South of France") instead of a specific city. This violates the Maxim of Quantity (less information than A needs). Assuming B is still cooperative, A infers that B sacrificed Quantity to follow the Maxim of Quality. The implicature is that B does not know which exact city she lives in.\n\n(2) Flouting the Maxim of Manner (Slide 8): Instead of simply saying "ice creams", B spells the word out letter by letter. This violates the Maxim of Manner (avoid obscurity / be brief). B wants to stop the children present from understanding the refusal. The implied message to A is: "I do not want to buy the kids ice cream, and let us keep them from hearing this."\n\n(3) Indirect Speech Acts & Cooperative Inference (Slide 14): Literally, A’s "That’s the telephone" is a statement (declarative), yet pragmatically it acts as an indirect request for B to answer the phone. Literally, B’s reply "I’m in the bath" violates Relation or Quantity unless viewed cooperatively. By stating an objective obstacle, B makes an indirect polite refusal, which A accepts with "O.K."',
    modelAnswerZh:
      '三组对话均出自课件原例，语用分析如下：\n(1) 准则冲突下的数量准则违反（Slide 7）：B 的回答过于笼统，没有提供 A 需要的具体城市信息，表面上违反了**数量准则（Maxim of Quantity）**。在合作原则预设下，A 推断 B 是为了遵守**质量准则（Maxim of Quality）**而不随便猜测，因此产生会话含义：B 不知道她具体住在法国南部的哪座城市。\n(2) 故意违反方式准则（Slide 8）：B 故意将简单词汇逐字母拼读，显得晦涩啰嗦，明显违反了**方式准则（Maxim of Manner）**。其真实意图是防止在场的第三方（孩子）听懂拒绝内容，委婉地告诉 A：“我不想给孩子买冰淇淋，别让他们听到。”\n(3) 间接言语行为与语用推理（Slide 14）：A 字面陈述“电话响了”，实则以陈述句发出间接请求，让 B 去接电话。B 回答“我在洗澡”，仅看字面似乎偏离了“是否接电话”的问题；但从合作角度看，B 借说明客观障碍作出了**礼貌的间接拒绝**。A 回答“O.K.”说明已成功理解并接受了该拒绝。',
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
    importance: 'core',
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
      'Under Grice’s Cooperative Principle (Slides 6–9), speakers often intentionally violate (flout) the Maxims of Quality and Relation so that listeners infer implied meanings:\n1. Flouting the Maxim of Quality (truthfulness): When a sentence is clearly false on the literal level, listeners search for ironic or figurative meaning.\n• Example: A drops and breaks an expensive vase. B says: "Oh, brilliant! You’re such a careful genius!"\n• Analysis: B says something clearly untrue, flouting the Maxim of Quality. Assuming B is still cooperative, A recognizes irony and infers criticism ("You were very careless").\n2. Flouting the Maxim of Relation (relevance): When a reply sounds suddenly off-topic, listeners look for a polite or strategic reason for changing the subject.\n• Example: A: "Wasn’t Professor Smith’s lecture dreadful?" B (seeing Professor Smith walk over): "Look, isn’t the weather unusually nice today?"\n• Analysis: B’s comment on the weather has no literal link to A’s question, flouting the Maxim of Relation. Assuming cooperation, A infers: "Stop talking about the lecture—Professor Smith is nearby, or I prefer not to criticize him."\nIn both cases, the implicatures are calculable from context and cancellable rather than fixed in word meaning.',
    modelAnswerZh:
      '在格莱斯合作原则（Slides 6–9）框架下，说话人常故意违反质量准则与关联准则，使听话人在合作预设下推出隐含意义：\n一、违反质量准则（Maxim of Quality，常见于反讽与隐喻）：\n• 对话实例：A 打碎了昂贵的花瓶，B 说：“Oh, brilliant! You’re such a careful genius!”\n• 语用分析：B 的话明显与事实相反，故意违反了质量准则。基于合作预设，A 能够识别出反讽（irony），并推断出真实含义：B 在批评 A 太粗心。\n二、违反关联准则（Maxim of Relation，常见于礼貌回避或提示风险）：\n• 对话实例：A 问：“史密斯教授今天的讲座是不是很糟？”B（看到教授正走过来）回答：“你看今天天气真不错，对吧？”\n• 语用分析：B 对天气的评价在字面上与讲座无关，明显违反关联准则。A 假定 B 依然配合交谈，从而推出含义：“别再批评讲座了，教授就在附近（或不方便背后议论）”。\n两类含义都体现了 Slide 9 所总结的可推导性（calculability）与语境依赖性。',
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
    importance: 'core',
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
      'Psycholinguistics studies the mental states and processes behind language use (Slide 7). Slide 8 lists its six main research subjects:\n1. Language acquisition (FLA / SLA): How humans learn first and second languages. Topics include the poverty-of-the-stimulus argument, Chomsky’s LAD/UG, Lenneberg’s critical period, and child stages (one-word, two-word, three-word, and fluent speech).\n2. Language comprehension: How the mind processes spoken and written input at three levels:\n   • Word recognition: Cohort, Interactive, and Race models; frequency and recency effects.\n   • Sentence parsing: Serial vs. Parallel models, Minimal Attachment, and garden-path sentences (e.g., "The horse raced past the barn fell").\n   • Text understanding: Resonance model and Schemas (e.g., [RESTAURANT]).\n3. Language production: How speakers turn ideas into word choices, sentence structure, and speech sounds.\n4. Disorders: Studying language impairments (e.g., aphasia) to understand how normal language systems work.\n5. Language and Thought: Examining whether and how language shapes human thought and worldview.\n6. Neurocognition: Investigating the brain structures and neural processes that support language.',
    modelAnswerZh:
      '心理语言学研究语言使用背后的心理状态与认知过程（Slide 7）。课件 Slide 8 列出了它的六大研究对象：\n1. Language acquisition (FLA / SLA，语言习得)：研究母语与二语习得规律，涵盖刺激贫乏论证、LAD/UG、关键期假说以及儿童习得四阶段（单字期至流利会话期）。\n2. Language comprehension（语言理解）：研究大脑如何理解口语和书面语：\n   • 词汇识别：Cohort / Interactive / Race 模型及频率效应、新近效应；\n   • 句法加工：串行/平行模型、最小配属原则与花园幽径句（如 The horse raced past the barn fell）；\n   • 语篇理解：共振模型与图式 Schema。\n3. Language production（语言产出）：研究说话人如何将意图转化为选词、造句与发音动作。\n4. Disorders（语言障碍）：通过失语症等语言障碍病例，反推正常的语言心理机制。\n5. Language and Thought（语言与思维）：探讨语言与思维是否相互独立或彼此影响。\n6. Neurocognition（神经认知）：研究语言加工在大脑中的神经基础与脑区机制。',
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
    importance: 'core',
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
      '1. Definition (Ungerer & Schmid 1996: x; Slide 29): Cognitive linguistics is an approach to language "that is based on our experience of the world and the way we perceive and conceptualize it."\n2. Guiding principle (Slides 3, 30): Chomskyan modularity views language as an innate, independent mental module. By contrast, cognitive linguistics holds that language creation, learning, and use must be explained through general-purpose human cognition. These basic mental processes—such as perception, categorization, and bodily experience—apply to all areas of human intelligence, not only to language.\n3. Main research topics (Slides 31–32):\n• Cognitive Models: Cognitive Model (CM), Idealized Cognitive Model (ICM), and Event Cognitive Model (ECM).\n• Nine core human cognitive abilities/processes in language: Construal, Attention, Comparison, Categorization, Prototype, Schema, Metaphor, Metonymy, and Conceptual Blending and Integration.',
    modelAnswerZh:
      '一、定义（Ungerer & Schmid 1996: x，Slide 29）：认知语言学是一种建立在“我们对世界的经验，以及我们感知和概念化世界的方式”基础之上的语言研究方法。\n二、核心指导原则（Slides 3, 30）：乔姆斯基学派的模块论（modularity）把语言看作先天的独立心智模块。与之相反，认知语言学主张语言的创造、学习和运用必须通过人类的**一般通用认知能力（general-purpose human cognition）**来解释，即支配语言的基础心理机制同样适用于其他智力活动。\n三、主要研究课题（Slides 31–32）：\n1. 认知模型（Cognitive Models）：包括认知模型 CM、理想化认知模型 ICM 与事件认知模型 ECM。\n2. 九大认知能力与过程：识解（Construal）、注意（Attention）、比较（Comparison）、范畴化（Categorization）、原型（Prototype）、图式（Schema）、隐喻（Metaphor）、转喻（Metonymy）及概念整合（Conceptual blending and integration）。',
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
      'Cognitive linguistics highlights nine human cognitive abilities and processes (Slides 32–108):\n1. Construal: The ability to view and describe the same situation in different ways. For example, saving money can be described negatively as "stingy" or positively as "thrifty", and "close" works across space, time, color, and emotion.\n2. Attention: Using grammar to highlight one participant over another (e.g., "The boy kicked over the vase" focuses on the agent, while "The vase was kicked over" focuses on the patient).\n3. Comparison: Comparing a new scene with existing frames, especially through unequal Figure-Ground roles (e.g., "The bike [Figure] is near the house [Ground]", not ??"The house is near the bike").\n4. Categorization: Organizing experiences into three levels: Superordinate (furniture), Basic (chair), and Subordinate (armchair).\n5. Prototype: Unequal membership inside a category, where typical examples serve as the center (e.g., "chair/sofa" are more typical of furniture than "lamp" or "telephone").\n6. Schema: General patterns drawn from specific examples (e.g., phoneme over allophones). It also includes image schemas from bodily experience, such as Containment ("deep in thought"), Path, Force, and Verticality ("fell in status").\n7. Metaphor: Understanding an abstract target domain through a concrete source domain ("X is Y", Lakoff & Johnson 1980). It has three types: Ontological (INFLATION IS AN ENTITY), Structural (ARGUMENT IS WAR), and Orientational (HAPPY IS UP; SAD IS DOWN).\n8. Metonymy: A mapping within the same domain ("B for A") inside one ICM (e.g., "Buckingham Palace denied the rumours"—PLACE FOR INSTITUTION).\n9. Conceptual Blending & Integration: A four-space network (two Input Spaces, a Generic Space, and a Blended Space) that combines selected elements to create Emergent Structure. For example, "The surgeon is a butcher" creates the new meaning that the surgeon is incompetent.',
    modelAnswerZh:
      '认知语言学课件（Slides 32–108）介绍了人类的九大认知能力与过程：\n1. Construal（识解）：从不同角度或框架表达同一情景。例：同一消费习惯可称为“stingy（吝啬）”或“thrifty（节俭）”，“close”也可跨空间、时间、颜色与情感域使用。\n2. Attention（注意）：通过句法结构突出或弱化不同参与者。例：主动句 The boy kicked over the vase 突出施事，被动句 The vase was kicked over 突出受事。\n3. Comparison（比较与图形-背景）：将当前情景与已有框架对比，体现“图形—背景”的不对称性。例：可以说 The bike is near the house，却不能说 ??The house is near the bike。\n4. Categorization（范畴化）：将经验分为上位（furniture）、基本（chair）与下位（armchair）三个层级。\n5. Prototype（原型）：范畴成员有典型度差异。例：在“家具”范畴中，chair / sofa 比 mirror / telephone 更接近原型。\n6. Schema（图式）：从具体实例中抽象出的结构（如音位之于音位变体），以及源自身体经验的意象图式。例：容器图式（deep in thought）、路径图式与垂直图式（fell in status）。\n7. Metaphor（概念隐喻）：用具体源域理解抽象目标域（X is Y）。分为实体隐喻（INFLATION IS AN ENTITY）、结构隐喻（ARGUMENT IS WAR）与方位隐喻（HAPPY IS UP）。\n8. Metonymy（转喻）：在同一认知域 ICM 内“以 B 代 A”。例：地点代机构 Buckingham Palace denied the rumours。\n9. Conceptual Blending & Integration（概念整合）：两个输入空间通过类属空间映射，选择性地投射到合成空间并产生新创结构（Emergent Structure）。例：“The surgeon is a butcher”产生原本两侧都不单独具备的新意义——“这名外科医生像屠夫一样粗暴、医术极差”。',
    rubric: [
      { id: 'r-t5-c3-a', point: '列出前 3 项（Construal, Attention, Comparison/Figure-Ground）+ 准确解释与例句', weight: 4 },
      { id: 'r-t5-c3-b', point: '列出中 3 项（Categorization 三层, Prototype, Schema/意象图式）+ 准确解释与例句', weight: 4 },
      { id: 'r-t5-c3-c', point: '列出后 3 项（Metaphor 三类, Metonymy, Conceptual Blending 四空间与新创结构）+ 准确解释与例句', weight: 4 },
    ],
    pitfalls: '项数高达 9 项，考试容易漏掉其中 1–2 项（尤其是 Comparison 或 Conceptual Blending）或把 Metaphor 与 Metonymy 的“跨域 vs 同域”区分写模糊。',
  },
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = RAW_PRACTICE_QUESTIONS.map((q) => ({
  ...q,
  keywordChain: KEYWORD_CHAINS[q.id] ?? [],
}));
