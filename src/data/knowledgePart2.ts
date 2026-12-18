import type { KnowledgePoint } from '../types';

export const KNOWLEDGE_PART_2: KnowledgePoint[] = [
  // =========================================================
  // Teacher 5 (楚军) · Branch A: Semantics (4 Review Items)
  // =========================================================
  {
    id: 'kp-t5-sem1',
    teacherId: 't5-chu',
    branchId: 'semantics',
    titleEn: 'Differentiating Denotation, Reference, and Sense',
    titleZh: '语义学三概念辨析：Denotation、Reference 与 Sense',
    importance: 'core',
    sourceLabel: '考纲重点 1 · 必背辨析',
    oneLiner: '以“词-世界 vs 词-词”及“语境恒定 vs 话语可变”两把尺子，一键厘清指示、所指与关系意义。',
    examTypes: ['简答题', '论述题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_语义学01_导论_Introduction.ppt',
        slides: 'Slides 2–4',
        note: 'Denotation / Reference / Sense 逐条课件英文定义与 dog 系列示例',
      },
    ],
    pptCore: [
      {
        heading: '1. Denotation（指示意义 / 外延）',
        en: 'A primarily word-to-world relation relating expressions to classes of physical entities in the external world; it is invariant and utterance-independent (e.g., "dog").',
        zh: '词项与外部世界实体类别之间的对应关系（word-to-world），稳定不变且不依赖具体话语情景（invariant, utterance-independent），如词典词项“dog”指代狗这一整类生物。',
        slideRef: 'Slide 3',
      },
      {
        heading: '2. Reference（所指意义 / 指称）',
        en: 'A relation between words and the specific things, events, actions, and qualities they stand for in actual use; it is variable and utterance-dependent (e.g., "the dog", "my dog", "the dog biting the postman").',
        zh: '具体说话时词与特定事物、事件、动作或性质之间的关系，随交际情景不断变化（variable, utterance-dependent），如“the dog / my dog”。',
        slideRef: 'Slide 4',
      },
      {
        heading: '3. Sense（关系意义 / 涵义）',
        en: 'The set or network of sense-relations between one expression and others of the same language—a word-to-word, interlexical, and wholly intralingual relation internal to the language system.',
        zh: '同一语言内部一个词与其他词之间的语义关系网络（word-to-word），是词际的、完全存在于语言系统内部的（intralingual），如同义、反义与上下义关系。',
        slideRef: 'Slide 4',
      },
    ],
    comparisonTable: {
      headers: ['对比维度', 'Denotation（指示意义）', 'Reference（所指意义）', 'Sense（关系意义）'],
      rows: [
        ['关系方向', 'Word-to-World（词 → 外界类）', 'Utterance-to-World（词 → 特定个体）', 'Word-to-Word（词 ↔ 同语言他词）'],
        ['语境依赖 / 稳定性', 'Utterance-independent / Invariant', 'Utterance-dependent / Variable', 'Intralingual（系统固有网络）'],
        ['PPT 实例', 'dog（泛指“狗”这一类）', 'the dog, my dog, the dog biting the postman', 'bachelor ↔ unmarried/adult/male'],
      ],
    },
    examStrategy:
      '期中期末均极爱成组辨析：写出两对核心对立（word-to-world vs word-to-word；invariant vs variable）再配 dog / my dog 实例即可稳拿全分。',
    relatedQuestionIds: ['q-t5-sem1'],
  },
  {
    id: 'kp-t5-sem2',
    teacherId: 't5-chu',
    branchId: 'semantics',
    titleEn: 'Seven Types of Lexical Meanings',
    titleZh: '词汇意义的七大类型（外延、内涵、文体、情感、反映、搭配、主位）',
    importance: 'core',
    sourceLabel: '考纲重点 2 · 必背清单',
    oneLiner: '精准背出 Leech 七类词汇意义英文名、定义核心与成对实例，区分于语法意义（词类与屈折形式）。',
    examTypes: ['简答题', '论述题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_语义学02_词义七大类型_Word_Meanings.ppt',
        slides: 'Slides 2–15',
        note: '词汇意义七大类型定义与全套 PPT 英文对比实例',
      },
    ],
    pptCore: [
      {
        heading: '1–4. 外延、内涵、文体与情感意义',
        en: '(1) Denotative (conceptual/cognitive/logical): core word-to-world meaning. (2) Connotative: supplementary psychological/cultural associations (woman: gentle/emotional; Tom is a pig). (3) Stylistic: appropriateness across formal–neutral–informal styles (horse/steed/nag; home/residence/abode). (4) Affective: speaker’s attitude via Purr words (slender, statesman) vs. Snarl words (skinny, politician).',
        zh: '① 指示意义（交际核心字面义）；② 内涵意义（附加文化/心理联想，如 woman 的情感联想）；③ 文体意义（按关系/场合/话题/方式分正式-中性-非正式五级）；④ 情感意义（表达说话人褒贬倾向：Purr 褒义词 vs Snarl 贬义词，及 Coleridge 所举 old soul / woman / witch）。',
        slideRef: 'Slides 4–10',
      },
      {
        heading: '5–7. 反映、搭配与主位意义',
        en: '(5) Reflected: triggered taboo or euphemistic associations (avoiding "intercourse"/"belly" for "communication"/"abdomen"). (6) Collocative: meaning shown through habitual co-occurrence ("a blade of grass", "a herd of cattle", "a man of sense"). (7) Thematic: information focus altered via word order/voice ("Mrs. Smith donated the first prize" vs. passive).',
        zh: '⑤ 反映意义（引发多义词负面联想，衍生禁忌词与委婉语 abdomen/Cheers!）；⑥ 搭配意义（词在特定共现搭配中显现的意义，风格混搭 *mounted his gee-gee 只产生幽默反差）；⑦ 主位意义（语序与主被动改变信息焦点）。',
        slideRef: 'Slides 11–15',
      },
    ],
    comparisonTable: {
      headers: ['词义类型', '英文原名', 'PPT 核心代表例'],
      rows: [
        ['1. 指示/概念意义', 'Denotative meaning', 'woman = female adult human being'],
        ['2. 内涵意义', 'Connotative meaning', 'woman (frail, gentle); Tom is a pig; Mary is a fox'],
        ['3. 文体意义', 'Stylistic meaning', 'horse(neutral)/steed(poetic)/nag(slang)/gee-gee(childish)'],
        ['4. 情感意义', 'Affective meaning', 'slender(Purr) vs skinny(Snarl); statesman vs politician'],
        ['5. 反映意义', 'Reflected meaning', 'intercourse→communication; abdomen→belly; Cheers!'],
        ['6. 搭配意义', 'Collocative meaning', 'a blade of grass; a herd of cattle; man of sense (*of meaning)'],
        ['7. 主位意义', 'Thematic meaning', 'Mrs. Smith donated the first prize vs passive'],
      ],
    },
    examStrategy:
      '易混点：Connotative 是客观事物引发的社会联想，Affective 是说话人主动赋予的褒贬态度（Purr/Snarl）。7 项每项写清英文名称+定义+1组例子。',
    relatedQuestionIds: ['q-t5-sem2'],
  },
  {
    id: 'kp-t5-sem3',
    teacherId: 't5-chu',
    branchId: 'semantics',
    titleEn: 'Five Types of Sense Relations Between Words',
    titleZh: '词际五大语义关系（同义、多义、同音同形、上下义、反义）',
    importance: 'core',
    sourceLabel: '考纲重点 3 · 必背清单',
    oneLiner: '分“形义关系（同义/多义/同音同形）”与“义际关系（上下义/反义）”两组展开，重点掌握多义演进与反义三分类。',
    examTypes: ['简答题', '论述题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '05_楚军_语义学03_词义关系_Sense_Relations.ppt',
        slides: 'Slides 2–40',
        note: '五大关系总框架、多义辐射/连锁、同音同形四类、反义三类与语义场',
      },
    ],
    pptCore: [
      {
        heading: '1. 形义组三关系：Synonymy / Polysemy / Homonymy',
        en: 'Synonymy = multiple forms sharing core denotation (complete: fatherland–motherland; relative differing in intensity/affect/style/collocation). Polysemy = one word with related senses developed via Radiation or Concatenation (e.g., hand, table, candidate). Homonymy = distinct words sharing form—perfect homonyms (bank), homophones (sun–son), homographs (bow/lead), homoforms (found).',
        zh: '① 同义关系：分绝对同义与相对同义（程度/情感/文体/搭配四差）；② 一词多义：历时原始义 vs 共时核心义，借词义辐射（radiation）与词义连锁（concatenation，如 candidate）演变；③ 同音同形异义：分完全同音同形、同音异形、同形异音与同形异义语法形式四类（双关修辞基础）。',
        slideRef: 'Slides 2–25',
      },
      {
        heading: '2. 义际组两关系：Hyponymy & Antonymy',
        en: 'Hyponymy = semantic inclusion of hyponym within superordinate (color → red; walk → stride/limp; linked to Trier’s Semantic Field). Antonymy = semantic exclusion classified into Contraries (gradable: rich–poor), Complementaries (binary either-or: alive–dead), and Conversives (interdependent: lend–borrow), plus marked/unmarked pairs (old/young).',
        zh: '④ 上下义关系：下义词义包含于上义词（延伸为 Trier 语义场与同义主导词）；⑤ 反义关系：等级反义词（Contraries，可加程度副词）、互补反义词（Complementaries，非此即彼）与反向/关系反义词（Conversives，互相预设），另有无标记成员（如 old/big）。',
        slideRef: 'Slides 26–40',
      },
    ],
    examStrategy:
      'Polysemy（同一词有联系的多义）vs Homonymy（不同词偶然重合）与 Antonymy 三小类是阅卷必查细目。',
    relatedQuestionIds: ['q-t5-sem3'],
  },
  {
    id: 'kp-t5-sem4',
    teacherId: 't5-chu',
    branchId: 'semantics',
    titleEn: 'Componential Analysis & Predication Analysis (Monadic & Dyadic Predicates)',
    titleZh: '义素分析（区分同义词/解释词义关系）与述谓分析（一元/二元谓词）',
    importance: 'core',
    sourceLabel: '考纲重点 4 · 压轴分析大题',
    oneLiner: 'CA 用二元义素区分近义词（5标记）与四种词义关系；述谓分析用一元 P1 / 二元 P2 谓词及空论元 Ø 剖析句义。',
    examTypes: ['实例分析', '论述题', '简答题'],
    difficulty: '压轴难点',
    citations: [
      {
        file: '05_楚军_语义学04_义素分析_Componential_Analysis.ppt',
        slides: 'Slides 3–25',
        note: 'CA 定义、二元式、3 大局限与 6 大应用（区分同义词 5 标记及 4 种词义关系）',
      },
      {
        file: '05_楚军_语义学05_句义与述谓分析_Predication_Analysis.ppt',
        slides: 'Slides 2–17',
        note: '句义不可简单相加、论元/谓词、P0/P1(monadic)/P2(dyadic)、空论元 Ø 与降级述谓',
      },
    ],
    pptCore: [
      {
        heading: '1. CA 定义、区分同义词与解释语义关系 (语义学4 Slides 3–20)',
        en: 'Componential Analysis (Leech 1981: 84) breaks senses into minimal binary features (woman = [+Human +Adult -Male]). It differentiates synonyms via [Semantic Coverage], [Connotation], [Intensity], [Manner], and [Stylistic Coloring], and formalizes sense relations: synonymy (identical features), polysemy (added/dropped features on "man"), antonymy (opposite +/- polarity on father/mother), and hyponymy (formula inclusion).',
        zh: 'CA 将词义拆为二元对比义素。① 区分近义词靠五标记：[Coverage] agriculture>agronomy、[Connotation] resolute/obstinate、[Intensity] small/tiny、[Manner] bring/take/fetch、[Style] horse/steed/nag；② 解释词义关系：同义=全同、多义=增减特征、反义=关键义素取反、上下义=特征逐级包含。局限：覆盖词群有限、循环释义、脱离真实世界属性（“Be a man!”）。',
        slideRef: '语义学4 Slides 3–20',
      },
      {
        heading: '2. 述谓分析：一元谓词 (Monadic P1) 与二元谓词 (Dyadic P2)',
        en: 'Because lexical CA alone cannot distinguish "My wife has a new dog" from "My new wife has a dog", Predication Analysis decomposes propositions into a governing Predicate and governed Arguments: a monadic (P1) predicate governs one argument (a : P) as in (John : Sleep); a dyadic (P2) predicate governs two (a . P . b) as in (a man . In Front Of . a woman). Note "John is eating" is dyadic with a null argument: (John . Eat . Ø).',
        zh: '词汇 CA 相加无法区分“My wife has a new dog”与“My new wife has a dog”（后者差在降级述谓 new 附着的不同论元）。述谓分析切分为支配者 Predicate 与论元 Arguments：**一元谓词 monadic (P1)** 记 `(a : P)`，如 `(John : Sleep)`；**二元谓词 dyadic (P2)** 记 `(a . P . b)`，如 `(the red car . Hit . the wall)`。特别区分：`John is eating` 实为带空论元的二元谓词 `(John . Eat . Ø)`。',
        slideRef: '语义学5 Slides 2–17',
      },
    ],
    comparisonTable: {
      headers: ['分析工具 / 谓词类型', '核心形式', '典型语言应用实例'],
      rows: [
        ['CA 区分同义词', '5 个辅助语义标记', 'resolute (+Apprec) vs obstinate (-Apprec) vs stubborn (neutral)'],
        ['CA 解释词义关系', '二元式同/异/包含', 'man: [+Human] vs [+Human +Male +Adult]; father vs mother (+Male/-Male)'],
        ['Monadic (P1 一元)', '(a : P)', 'John is sleeping; Alsatians are large; The train departed.'],
        ['Dyadic (P2 二元)', '(a . P . b)', 'A man is in front of a woman; John is eating → (John . Eat . Ø)'],
      ],
    },
    examStrategy:
      '语义学最易出实例分析大题！见到“John is eating vs sleeping”一定要点出 `Ø` 空论元；见到“My wife has a new dog vs My new wife has a dog”点出降级修饰述谓所依附的论元位置不同。',
    relatedQuestionIds: ['q-t5-sem4', 'q-t5-sem5'],
  },

  // =========================================================
  // Teacher 5 (楚军) · Branch B: Sociolinguistics (5 Review Items)
  // =========================================================
  {
    id: 'kp-t5-soc1',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    titleEn: 'Relationship Between Language and Culture',
    titleZh: '语言与文化的关系（Goodenough 部分整体论与英美人类学派）',
    importance: 'core',
    sourceLabel: '考纲重点 5',
    oneLiner: 'Goodenough（1957）定性“语言是文化的部分与整体关系”，配合英国情景学派与北美 Sapir-Whorf 假说展开。',
    examTypes: ['论述题', '简答题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_社会语言学_Language_Culture_Society.ppt',
        slides: 'Slides 2–9',
        note: '文化七特征、Goodenough (1957)、Malinowski/Firth/Halliday 与 Boas/Sapir-Whorf',
      },
      {
        file: '05_楚军_语义学01_导论_Introduction.ppt',
        slides: 'Slides 8–10',
        note: 'Sapir-Whorf 假说强弱版及反驳依据',
      },
    ],
    pptCore: [
      {
        heading: '1. Goodenough 部分整体论与文化特征 (Part to Whole)',
        en: 'Culture is a learned, symbol-based, transmitted, adaptive deposit of values and behaviors. As Goodenough (1957) puts it, "a society’s language is an aspect of its culture… the relation of language to culture is that of part to whole."',
        zh: '文化是言语社团共享的符号与价值体系（习得性、代际传递、可变等七特征）。Goodenough（1957）指出语言是文化的一个方面，两者是“部分与整体（part to whole）”的关系，语言承载并传递文化。',
        slideRef: 'Slides 2–5',
      },
      {
        heading: '2. 英国人类学派 vs. 北美传统与萨丕尔-沃尔夫假说',
        en: 'The British school (Malinowski’s mode of action, Firth’s Context of Situation, Halliday’s social semiotic Meaning Potential) emphasizes cultural context. The North American tradition (Boas, Sapir, Whorf) founded Ethnography of Communication and the Sapir-Whorf Hypothesis—comprising strong Linguistic Determinism and weak Linguistic Relativism.',
        zh: '英国派（Malinowski、Firth 情景语境、Halliday 社会符号意义潜势）强调文化语境塑造语言意义；北美派（Boas、Sapir、Whorf）提出语言不仅反映文化，还塑造思维世界观——分强版“语言决定论”与弱版“语言相对论”（学界肯定相对交互而否定极端决定论）。',
        slideRef: 'Slides 6–9 / 语义学1 Slides 8–10',
      },
    ],
    examStrategy:
      '答论述题沿着“文化定义与 Goodenough（载体）→ 文化制约语言（英伦语境派）→ 语言反塑思维（Sapir-Whorf 强弱两版评价）”三段论展开，层次分明。',
    relatedQuestionIds: ['q-t5-soc1'],
  },
  {
    id: 'kp-t5-soc2',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    titleEn: 'Nida’s Five Sub-Cultures & Five Features of English Words',
    titleZh: 'Nida 五类亚文化与英语词汇五大特征',
    importance: 'high',
    sourceLabel: '考纲重点 6 · 精准枚举',
    oneLiner: '两套各五条清晰枚举：生态/物质/社会/宗教/语言文化，以及一词多义/习语/文体/文化负载/少一一对应。',
    examTypes: ['简答题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_社会语言学_Language_Culture_Society.ppt',
        slides: 'Slides 10–11',
        note: 'Nida 跨文化翻译 5 类亚文化与情境语义下英语词汇 5 特征',
      },
    ],
    pptCore: [
      {
        heading: '1. Nida 划分的五大亚文化 (Five Sub-Cultures, Slide 10)',
        en: 'For cross-cultural communication and translation, Eugene Nida identifies five sub-cultures: (1) ecology, (2) material culture, (3) social culture, (4) religious culture, and (5) linguistic culture.',
        zh: 'Nida 从跨文化翻译出发归纳五类亚文化：① 生态文化（ecology）、② 物质文化（material）、③ 社会文化（social）、④ 宗教文化（religious）、⑤ 语言文化（linguistic）。',
        slideRef: 'Slide 10',
      },
      {
        heading: '2. Nida 概括的英语词五大特征 (Five Features of English Words, Slide 11)',
        en: '(1) Words are polysemantic; (2) words are sometimes idiomatically-governed; (3) words are stylistically-governed; (4) words are sometimes culturally-specific; (5) one-to-one equivalents are possible but few.',
        zh: '英语词五特征：① 一词多义（polysemantic）；② 受习语支配（idiomatically-governed）；③ 受文体支配（stylistically-governed）；④ 具文化专有性（culturally-specific）；⑤ 跨语言一对一等值虽可能但极少（one-to-one equivalents are possible but few）。',
        slideRef: 'Slide 11',
      },
    ],
    examStrategy:
      '标准 8 分默写简答题，背准十个英文关键词并在每项后附半句简短解释。',
    relatedQuestionIds: ['q-t5-soc2'],
  },
  {
    id: 'kp-t5-soc3',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    titleEn: 'Sociolinguistics vs. Sociology of Language',
    titleZh: '社会语言学与语言社会学的差异（微观 vs 宏观）',
    importance: 'high',
    sourceLabel: '考纲重点 7 · 术语辨析',
    oneLiner: '核心区分在于研究本位相反（社会中的语言 micro vs 语言折射的社会 macro）及研究者的分析专长侧重。',
    examTypes: ['简答题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_社会语言学_Language_Culture_Society.ppt',
        slides: 'Slides 12–15',
        note: 'Micro vs Macro 界定、理论/应用区分与研究侧重本质',
      },
    ],
    pptCore: [
      {
        heading: '1. 互逆定义与微宏观尺度 (Micro vs. Macro, Slides 12–13)',
        en: 'Sociolinguistics (micro-sociolinguistics) is the study of language in relation to society (including theoretical sociolinguistics on linguistic variables and applied sociolinguistics on inequality in courts/schools/hospitals). Sociology of language (macro-sociolinguistics) is the study of society in relation to language.',
        zh: '社会语言学（微观）= 结合社会研究语言（关注语言变异与法庭/学校等公共领域语言不平等）；语言社会学（宏观）= 结合语言研究社会（关注宏观社会结构、语言规划与双语政策）。',
        slideRef: 'Slides 12–13',
      },
      {
        heading: '2. 差异实质 (Matter of Emphasis, Slide 14)',
        en: 'The difference is largely one of emphasis—depending on whether the investigator is more interested in language or society, and more skilled in analyzing linguistic or social structures.',
        zh: '两者差异实质是侧重点（emphasis）之别：取决于研究者对“语言”还是“社会”更感兴趣，以及更擅长分析“语言结构”还是“社会结构”。',
        slideRef: 'Slide 14',
      },
    ],
    examStrategy:
      '千万写准两个互逆短语：language in relation to society vs society in relation to language，切勿写颠倒。',
    relatedQuestionIds: ['q-t5-soc3'],
  },
  {
    id: 'kp-t5-soc4',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    titleEn: 'Differences Between Dialect and Register',
    titleZh: '方言（Dialect）与语域（Register）区分及 Halliday 三变项',
    importance: 'core',
    sourceLabel: '考纲重点 8 · 高频辨析',
    oneLiner: '方言按使用者（user，揭示“你是谁”），语域按用途（use，揭示“你在做什么”），由 Field/Tenor/Mode 决定。',
    examTypes: ['简答题', '论述题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_社会语言学_Language_Culture_Society.ppt',
        slides: 'Slides 27–31',
        note: 'User vs Use、地域/社会方言及 Halliday Field/Tenor/Mode',
      },
    ],
    pptCore: [
      {
        heading: '1. 本质对立：User vs. Use (Slide 30)',
        en: 'Dialects refer to "varieties according to user," showing who (or what) you are—including regional dialects (isogloss, wave theory) and social dialects/sociolects (syntax = cohesion, vocabulary = division, pronunciation = group identity). Registers refer to "varieties according to use," showing what you are doing.',
        zh: '方言是按**使用者（user）**划分的变体，揭示“你是谁”（含以等语线 isogloss 划分的地域方言与阶层/性别/年龄驱动的社会方言）；语域是按**用途（use）**划分的变体，揭示“你在做什么”，同一人随场合动态切换。',
        slideRef: 'Slides 27–30',
      },
      {
        heading: '2. Halliday 语域三变项 (Field, Tenor, Mode, Slide 31)',
        en: 'Halliday’s three register variables: Field (purpose and subject-matter: "why" & "about what"), Tenor (participant relation: "to whom"), and Mode (medium such as speech or writing: "how").',
        zh: '决定语域的 Halliday 三变量：语场 Field（目的与话题）、语旨 Tenor（参与者关系）、语式 Mode（口语或书面媒介）。',
        slideRef: 'Slide 31',
      },
    ],
    examStrategy:
      '“user vs use”、“who you are vs what you are doing”与“Field / Tenor / Mode”是三大铁定采分点。',
    relatedQuestionIds: ['q-t5-soc4'],
  },
  {
    id: 'kp-t5-soc5',
    teacherId: 't5-chu',
    branchId: 'sociolinguistics',
    titleEn: 'Non-Verbal Behavior in Speech Communication',
    titleZh: '言语交际中的非言语行为（关系/结构/内容三大标记）',
    importance: 'high',
    sourceLabel: '考纲重点 9 · 课件专属',
    oneLiner: '遵循 PPT 专属三分法：关系标记（空间距离平衡两类面子）、结构标记（眼神调控话轮）与内容标记（点头/计数）。',
    examTypes: ['简答题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '05_楚军_社会语言学_Language_Culture_Society.ppt',
        slides: 'Slides 46–49',
        note: 'Abercrombie 名言与 Relation-markers / Structure-markers / Content-markers',
      },
    ],
    pptCore: [
      {
        heading: '1. 关系标记与结构标记 (Relation-markers & Structure-markers)',
        en: 'Abercrombie: "We speak with our vocal organs, but we converse with our entire bodies." (1) Relation-markers: physical distance mirrors social distance—closeness supports solidarity-face yet threatens power-face via intrusion. (2) Structure-markers: eye-movement regulates turn-taking (longer gaze while listening; looking up when finishing to speak), plus raising hands, leaning forward, or throat-clearing.',
        zh: '① **关系标记**：物理距离与社会距离成正比，靠近巩固亲密面子（solidarity-face），过近却侵犯领地威胁权势面子（power-face），需微妙平衡；② **结构标记**：调控话轮转换，倾听者直视时间长于说话者，说话将结束时抬头注视对方示意让话，另有举手、前倾、清嗓等。',
        slideRef: 'Slides 46–48',
      },
      {
        heading: '2. 内容标记 (Content-markers, Slide 49)',
        en: '(3) Content-markers directly express propositional content—such as head-movements indicating yes/no, counting on fingers, and displaying numbers.',
        zh: '③ **内容标记**：直接传递语义内容的身体动作，如点头/摇头表示是与否、掰手指计数或比划数字。',
        slideRef: 'Slide 49',
      },
    ],
    examStrategy:
      '此题必须严格按 PPT 独有的 `Relation-markers / Structure-markers / Content-markers` 三分法作答，不可只用普通体态语常识作答。',
    relatedQuestionIds: ['q-t5-soc5'],
  },

  // =========================================================
  // Teacher 5 (楚军) · Branch C: Pragmatics (3 Review Items)
  // =========================================================
  {
    id: 'kp-t5-prag1',
    teacherId: 't5-chu',
    branchId: 'pragmatics',
    titleEn: 'Three Sub-Types of Speech Acts & Indirect Speech Acts',
    titleZh: 'Austin 言语行为三子类型（言内/言外/言后）与间接言语行为',
    importance: 'core',
    sourceLabel: '考纲重点 10 · 必背三分',
    oneLiner: '精准区分 Locutionary / Illocutionary / Perlocutionary 三层行为，结合 Searle 五分类与间接言语行为例析。',
    examTypes: ['简答题', '实例分析'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_语用学_Pragmatics.ppt',
        slides: 'Slides 10–16',
        note: '施为/表述句、言内/言外/言后三行为定义、Searle 五类与间接言语行为对话',
      },
    ],
    pptCore: [
      {
        heading: '1. Austin 三种行为子类型 (Three Kinds of Acts, Slide 11)',
        en: '(1) Locutionary act: uttering a sentence with determinate sense and reference. (2) Illocutionary act: making a statement, offer, or promise in uttering a sentence via its conventional force. (3) Perlocutionary act: bringing about actual effects on the audience depending on the circumstances.',
        zh: '① **Locutionary act（言内行为）**：说出具有确定涵义和指称的句子本身；② **Illocutionary act（言外行为）**：依靠话语规约力量实施陈述、请求、承诺等意图（核心）；③ **Perlocutionary act（言后行为）**：话语在特定情境中对听话人实际造成的心理或行动后果。',
        slideRef: 'Slide 11',
      },
      {
        heading: '2. Searle 五类与间接言语行为 (Searle & Indirect Speech Acts)',
        en: 'Searle classifies illocutionary acts into Representatives, Directives, Commissives, Expressives, and Declarations. In Indirect Speech Acts, utterance meaning diverges from literal sentence meaning—e.g., A: "That’s the telephone." (request) / B: "I’m in the bath." (polite refusal).',
        zh: 'Searle 将言外行为分断言、指令、承诺、表达、宣告五类；**间接言语行为**指字面句式与实际交际意图不一致，如“That’s the telephone.”用陈述句实施指令请求。',
        slideRef: 'Slides 12–16',
      },
    ],
    examStrategy:
      '三个英文单词拼写零失误，回答时最好用一个生活例句（如 “It’s cold in here.”）把三层行为贯通串讲一遍。',
    relatedQuestionIds: ['q-t5-prag1'],
  },
  {
    id: 'kp-t5-prag2',
    teacherId: 't5-chu',
    branchId: 'pragmatics',
    titleEn: 'Four Maxims in Grice’s Cooperative Principle',
    titleZh: '格莱斯合作原则的四大准则与会话含义四大特征',
    importance: 'core',
    sourceLabel: '考纲重点 11 · 必背准则',
    oneLiner: 'Quantity(足量) / Quality(真实) / Relation(切题) / Manner(清晰) 四准则配会话含义四大特征（可推/可消等）。',
    examTypes: ['简答题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_语用学_Pragmatics.ppt',
        slides: 'Slides 6–9',
        note: 'Grice (1967) 合作原则总括、四准则要求及会话含义 4 特征',
      },
    ],
    pptCore: [
      {
        heading: '1. 合作原则总则与四大准则 (CP & Four Maxims, Slide 6)',
        en: 'Grice’s (1967) Cooperative Principle specifies speakers converse rationally by speaking sincerely (Quality: be truthful, no lack of evidence), relevantly (Relation: be relevant), clearly (Manner: avoid obscurity/ambiguity, be brief and orderly), and providing sufficient information (Quantity: neither too little nor too much).',
        zh: 'Grice（1967）合作原则要求交际者理性合作，对应四准则：① **Quantity（数量准则）**：信息足够不多不少；② **Quality（质量准则）**：说真话不编造；③ **Relation（关联准则）**：切合当前话题；④ **Manner（方式准则）**：避免晦涩歧义、简练有序。',
        slideRef: 'Slides 6–8',
      },
      {
        heading: '2. 会话含义的四大特征 (Features of Implicature, Slide 9)',
        en: 'Conversational implicatures—whether standard or arising from maxim violation—are characterized by calculability, cancellability, non-detachability, and non-conventionality.',
        zh: '无论遵守或刻意违反准则产生的会话含义，均具有可推导性（calculability）、可取消性（cancellability）、不可分离性（non-detachability）与非规约性（non-conventionality）。',
        slideRef: 'Slides 7–9',
      },
    ],
    examStrategy:
      '注意拼写区分 Quantity vs Quality，并且答出“表面违反 + 假定对方依然合作 → 推导出字面之外的会话含义”这一机制。',
    relatedQuestionIds: ['q-t5-prag2'],
  },
  {
    id: 'kp-t5-prag3',
    teacherId: 't5-chu',
    branchId: 'pragmatics',
    titleEn: 'Pragmatic Analysis of Dialogues (Violating Maxims)',
    titleZh: '语用对话分析实战：各准则违反与会话含义推导公式',
    importance: 'core',
    sourceLabel: '考纲重点 12 · 压轴分析大题',
    oneLiner: '掌握“字面期待→违反/冲突哪条准则→推导何种含义”三步法，精熟 PPT 南法住址与拼写冰激凌原装案例。',
    examTypes: ['实例分析', '论述题'],
    difficulty: '高频进阶',
    citations: [
      {
        file: '05_楚军_语用学_Pragmatics.ppt',
        slides: 'Slides 7–8, 14',
        note: 'PPT 准则冲突与故意违反示例及间接拒绝分析',
      },
    ],
    pptCore: [
      {
        heading: '1. PPT 准则冲突案例 (Quantity Clashing with Quality, Slide 7)',
        en: 'A: "Where does she live?" — B: "Somewhere in the South of France." B violates Quantity (giving too vague an answer) only because giving a specific city would violate Quality; A infers B does not know which city she lives in.',
        zh: '案例一（Slide 7）：“住在法国南部某处”表面违反**数量准则**（信息不足），实则是为了严守**质量准则**（不胡乱说不确定的地名），从而隐含“B 不知道具体城市”。',
        slideRef: 'Slide 7',
      },
      {
        heading: '2. PPT 故意晦涩案例 (Flouting Manner, Slide 8)',
        en: 'A: "Let’s get the kids something." — B: "Okay, but I veto I-C-E C-R-E-A-M-S." B deliberately spells the words out, flouting Manner (avoid obscurity) to block the third-party children from understanding the refusal.',
        zh: '案例二（Slide 8）：B 逐字母拼出 I-C-E C-R-E-A-M-S 故意制造晦涩，违反**方式准则**，旨在对在场小孩屏蔽信息、避免引发哭闹。',
        slideRef: 'Slide 8',
      },
    ],
    supplement: [
      {
        heading: '拓展备考模板：Quality（反语/隐喻）与 Relation（顾左右言他）',
        content:
          '考场若遇到讽刺如“What a genius!”（打碎花瓶后），属故意违反 **Quality 质量准则**，推导批评反语；若遇到生硬岔开话题如“今天天气真不错”，属故意违反 **Relation 关联准则**，暗示回避敏感评价或提醒当事人在场。',
      },
    ],
    examStrategy:
      '面对任意对话分析题，一律按“① 字面说了什么 → ② 违反/冲突了哪一条准则 → ③ 听话人在合作前提下推断出什么会话含义”三段作答。',
    relatedQuestionIds: ['q-t5-prag3', 'q-t5-prag4'],
  },

  // =========================================================
  // Teacher 5 (楚军) · Branch D: Psycholinguistics & Cognitive Linguistics (3 Review Items)
  // =========================================================
  {
    id: 'kp-t5-cog1',
    teacherId: 't5-chu',
    branchId: 'cognitive',
    titleEn: 'Six Research Subjects of Psycholinguistics',
    titleZh: '心理语言学的六大研究对象',
    importance: 'high',
    sourceLabel: '考纲重点 13',
    oneLiner: '精准区别于狭义认知语言学：熟记心理语言学 6 大对象，重点配以花园幽径句与 Schema 图式模型。',
    examTypes: ['简答题', '论述题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_认知语言学_Cognitive_Linguistics.ppt',
        slides: 'Slides 7–28',
        note: '心理语言学定义（Slide 7）、6 大研究对象（Slide 8）及习得与理解各心理模型',
      },
    ],
    pptCore: [
      {
        heading: '1. 六大研究对象精确清单 (Six Subjects, Slide 8)',
        en: 'Psycholinguistics studies mental processes of language across six subjects: (1) Language acquisition (FLA/SLA), (2) Language comprehension, (3) Language production, (4) Disorders, (5) Language and Thought, and (6) Neurocognition.',
        zh: '心理语言学六大研究课题：① 语言习得（FLA/SLA）；② 语言理解（Language comprehension）；③ 语言产出（Language production）；④ 语言障碍（Disorders）；⑤ 语言与思维（Language and Thought）；⑥ 神经认知（Neurocognition）。',
        slideRef: 'Slides 7–8',
      },
      {
        heading: '2. 习得与理解核心心理模型 (Slides 9–28)',
        en: 'Acquisition examines poverty of stimulus, LAD/UG, critical period, and 4 child stages. Comprehension covers word recognition (Cohort/Interactive/Race models; frequency & recency), sentence parsing (Minimal Attachment & garden-path sentences like "The horse raced past the barn fell"), and text comprehension (Resonance model & Schemas like [RESTAURANT]).',
        zh: '课件重点展开前两项：习得含刺激贫乏、LAD/UG、关键期及四阶段；理解含词汇集群/交互/竞争模型、句法最小配属原则与花园幽径句（The horse raced past the barn fell），以及语篇共振模型与图式（Schema）。',
        slideRef: 'Slides 9–28',
      },
    ],
    examStrategy:
      '注意分辨：6 大对象属于课件前半段（Slides 7–28）“心理语言学”，9 大认知能力属于后半段（Slides 29–108）“认知语言学”，万勿混淆。',
    relatedQuestionIds: ['q-t5-cog1'],
  },
  {
    id: 'kp-t5-cog2',
    teacherId: 't5-chu',
    branchId: 'cognitive',
    titleEn: 'Definition & Main Research Topics of Cognitive Linguistics',
    titleZh: '认知语言学的学术定义、通用认知原则与主要课题',
    importance: 'high',
    sourceLabel: '考纲重点 14',
    oneLiner: '核心在于“经验感知 + 概念化”定义、反对语言模块独立论的“通用认知指导原则”，以及 CM/ICM/ECM 与九大认知能力。',
    examTypes: ['简答题', '论述题'],
    difficulty: '基础必拿',
    citations: [
      {
        file: '05_楚军_认知语言学_Cognitive_Linguistics.ppt',
        slides: 'Slides 3, 29–32',
        note: 'Ungerer & Schmid (1996) 定义、通用认知原则及研究课题纲要',
      },
    ],
    pptCore: [
      {
        heading: '1. 权威定义与通用认知指导原则 (Definition & Principle, Slides 29–30)',
        en: 'Cognitive linguistics is an approach to language "that is based on our experience of the world and the way we perceive and conceptualize it" (Ungerer & Schmid 1996: x). Rejecting Chomskyan modularity, its guiding principle explains language via general human cognitive processes shared across all intelligence.',
        zh: '定义（Ungerer & Schmid 1996）：基于人类世界经验以及感知、概念化世界方式的语言研究。指导原则：反对独立“语言模块论”，主张用支配一般智力活动的通用人类认知过程解释语言创造与使用。',
        slideRef: 'Slides 3, 29–30',
      },
      {
        heading: '2. 主要研究课题 (Main Topics, Slides 31–32)',
        en: 'Major topics fall into: (1) Cognitive Models (CM, Idealized Cognitive Model ICM, Event Cognitive Model ECM) and (2) Nine Cognitive Abilities (Construal, Attention, Comparison, Categorization, Prototype, Schema, Metaphor, Metonymy, Conceptual Blending and Integration).',
        zh: '两大研究板块：① 认知模型（CM / ICM / ECM）；② 九大认知能力与概念化过程（识解、注意、比较、范畴化、原型、图式、隐喻、转喻、概念整合）。',
        slideRef: 'Slides 31–32',
      },
    ],
    examStrategy:
      '短小精悍的 8 分简答高频点，重点记准 Ungerer & Schmid 英文关键词、通用认知原则及两大研究板块清单。',
    relatedQuestionIds: ['q-t5-cog2'],
  },
  {
    id: 'kp-t5-cog3',
    teacherId: 't5-chu',
    branchId: 'cognitive',
    titleEn: 'Nine Human Cognitive Abilities and Processes',
    titleZh: '人类九大认知能力与概念化过程全解（识解→概念整合）',
    importance: 'core',
    sourceLabel: '考纲重点 15 · 压轴论述',
    oneLiner: '按“识解注意比较 → 范畴原型图式 → 隐喻转喻整合”三组三连记熟全部 9 项及其 PPT 原生例句。',
    examTypes: ['论述题', '简答题'],
    difficulty: '压轴难点',
    citations: [
      {
        file: '05_楚军_认知语言学_Cognitive_Linguistics.ppt',
        slides: 'Slides 32–108',
        note: '77 张幻灯片逐一精讲 9 大人类认知能力与概念整合网络图解',
      },
    ],
    pptCore: [
      {
        heading: '1–3. 视角突显组：Construal、Attention、Comparison',
        en: '(1) Construal: portraying one scene alternatively (stingy vs. thrifty; "close" across space/time/color/emotion). (2) Attention: syntactic focal adjustment ("The boy kicked over the vase" vs. "The vase is in bits"). (3) Comparison: asymmetrical Figure-Ground alignment ("The bike is near the house" vs. ??"The house is near the bike").',
        zh: '① **识解**：以不同框架/精度概念化同一情景（stingy vs thrifty；close 跨四域）；② **注意**：通过句法构式聚焦/背景化施受事；③ **比较**：基于参照框架对比，呈现图形-背景不对称（bike 作图形、house 作背景）。',
        slideRef: 'Slides 33–48',
      },
      {
        heading: '4–6. 归类抽象组：Categorization、Prototype、Schema',
        en: '(4) Categorization: Superordinate (furniture) – Basic (chair) – Subordinate (armchair). (5) Prototype: graded centrality (chair/sofa more central than lamp/mirror). (6) Schema: schematic abstraction over instances plus 9 embodied image schemas (Containment "deep in thought", Force, Path, Verticality "fell in status", etc.).',
        zh: '④ **范畴化**：上位–基本（日常最常用）–下位三层级；⑤ **原型**：范畴成员具代表性等级中心度；⑥ **图式**：高于实例的抽象单元及 9 种源自身体经验的意象图式（容器、路径、力、垂直等）。',
        slideRef: 'Slides 49–80',
      },
      {
        heading: '7–9. 映射整合组：Metaphor、Metonymy、Conceptual Blending',
        en: '(7) Metaphor (Lakoff & Johnson 1980): cross-domain "X is Y"—Ontological (INFLATION IS AN ENTITY), Structural (ARGUMENT IS WAR), Orientational (HAPPY IS UP). (8) Metonymy: intra-domain "B for A" within one ICM ("Buckingham Palace denied the rumours"). (9) Conceptual Blending: two Input Spaces + Generic Space → Blended Space generating Emergent Structure ("The surgeon is a butcher" → incompetence).',
        zh: '⑦ **概念隐喻**：跨域映射 X is Y（实体/结构/方位三类）；⑧ **转喻**：同域 ICM 内 B 代 A（地点代机构）；⑨ **概念整合**：双输入空间与类属空间部分映射投射到合成空间，生成新创结构（“外科医生是屠夫”→医术极不称职）。',
        slideRef: 'Slides 81–108',
      },
    ],
    comparisonTable: {
      headers: ['分组', '认知能力 (1–9)', 'PPT 经典例证'],
      rows: [
        ['视角突显', '1. Construal · 2. Attention · 3. Comparison', 'stingy/thrifty · kick over the vase · The bike is near the house'],
        ['归类抽象', '4. Categorization · 5. Prototype · 6. Schema', 'furniture–chair–armchair · chair>lamp · Containment / Verticality'],
        ['映射整合', '7. Metaphor · 8. Metonymy · 9. Blending', 'ARGUMENT IS WAR · Buckingham Palace · The surgeon is a butcher'],
      ],
    },
    examStrategy:
      '9 项缺一不可，牢记“三组三连”口诀，尤其写清 Metaphor（跨域）与 Metonymy（同域）及 Blending（产生原空间所没有的 Emergent Structure）三者的界限。',
    relatedQuestionIds: ['q-t5-cog3'],
  },
];
