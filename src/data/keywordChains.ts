import type { KeywordChainStep } from '../types';

export const KEYWORD_CHAINS: Record<string, KeywordChainStep[]> = {
  // =========================================================
  // Teacher 1: Phonetics & Phonology
  // =========================================================
  'q-t1-1': [
    {
      label: '① 本质对照',
      keywordsEn: 'Vowel (unobstructed outgoing airflow) vs. Consonant (obstructed airflow)',
      logicZh: '先下定义：元音气流不受阻 vs 辅音气流受阻',
    },
    {
      label: '② 基准定位',
      keywordsEn: 'Daniel Jones (1917) → Primary Cardinal Vowel system ("vowel limits") → [i] = highest front-close, unrounded limit (highest tongue + minimal mouth opening + spread lips)',
      logicZh: 'Jones (1917) 极限舌位思想 → [i] 为前、闭、不圆唇极限点（舌最高 + 开口最小 + 展唇）',
    },
    {
      label: '③ 不可更高',
      keywordsEn: 'Raise tongue further → vocal tract too narrow → constriction + audible friction/stoppage → violates vowel definition → becomes consonant: palatal fricative [ʝ]/[ç] or approximant [j]',
      logicZh: '再抬高舌面 → 声道过窄 → 摩擦或闭塞 → 违反无阻定义 → 越界成硬腭擦音 [ʝ]/[ç] 或近音 [j]',
    },
    {
      label: '④ 声学佐证',
      keywordsEn: 'Vowel-space outer edge → minimal F1 (260 Hz, smallest opening) + maximal F2 (2300 Hz, most front)',
      logicZh: '声学极值印证：F1 极低（260 Hz，开口最小）+ F2 极高（2300 Hz，舌位最前）',
    },
  ],
  'q-t1-2': [
    {
      label: '① 定义功能',
      keywordsEn: 'Consonant = obstructed airflow → syllable function: onset or coda',
      logicZh: '辅音定义（气流受阻）→ 音节功能（节首 onset / 节尾 coda）',
    },
    {
      label: '② 四大维度',
      keywordsEn: '(1) Airstream (pulmonic egressive vs. non-pulmonic: clicks/implosives/ejectives) + (2) 11 Places (bilabial → glottal) + (3) 9 Pulmonic Manners (plosive → lateral approximant) + (4) Voicing (voiceless left vs. voiced right)',
      logicZh: '四大独立维度：气流机制（肺部 vs 非肺部）+ 11 发音部位 + 9 发音方法 + 清浊对立（左清右浊）',
    },
    {
      label: '③ 空间构建',
      keywordsEn: 'Place (horizontal) × Manner (vertical) + voicing + non-pulmonic → IPA Consonant Chart = "possible consonant space" → single language = subset (English: 24 consonants)',
      logicZh: '部位横轴 × 方法纵轴 × 清浊 + 非肺部 → 构建 IPA 可能辅音空间 → 单一语言只占子集（英语 24 音）',
    },
    {
      label: '④ 空位作用',
      keywordsEn: 'Empty cells → (1) mark physiologically impossible sounds + (2) predict cross-linguistic phonemes (/ɸ, β/: Japanese, Chinese dialects, Mawo Qiang) + (3) diagnose L2 contrasts (Mandarin [x] vs. English [h])',
      logicZh: '空位三重价值：标示生理不可能音 + 预见跨语言音位 /ɸ, β/ + 诊断二语对比（汉语 [x] vs 英语 [h]）',
    },
  ],
  'q-t1-3': [
    {
      label: '① 核心参数',
      keywordsEn: 'Acoustic parameters of vowels = Formants (F1 & F2)',
      logicZh: '元音核心声学参数：共振峰 F1 与 F2',
    },
    {
      label: '② 对应规律',
      keywordsEn: 'F1 ↔ inverse tongue height / direct mouth opening (high vowel = low F1; low vowel = high F1) | F2 ↔ direct tongue frontness (front = high F2; back = low F2)',
      logicZh: 'F1 与舌高反比 / 与开口正比；F2 与前伸度正比（前高后低）',
    },
    {
      label: '③ 实测例证',
      keywordsEn: '/i/: F1 = 260 Hz (lowest), F2 = 2300 Hz (highest) | /a/: F1 = 720 Hz (highest), F2 = 1100 Hz (central/low-front) | /u/: F1 = 300 Hz (low), F2 = 880 Hz (lowest)',
      logicZh: '三音实测：/i/ 260/2300 → /a/ 720/1100 → /u/ 300/880',
    },
    {
      label: '④ 空间意义',
      keywordsEn: 'Inverted F1 × F2 plot → reproduces articulatory vowel space → explains dispersion (3-vowel Eskimo vs. 12-vowel English) to maximize acoustic contrast',
      logicZh: '倒置 F1–F2 图还原发音舌位图 → 解释跨语言元音散布在边缘以最大化声学对比',
    },
  ],
  'q-t1-4': [
    {
      label: '① 音节功能',
      keywordsEn: 'Consonant in syllable structure → onset (before vowel peak) or coda (after vowel peak)',
      logicZh: '音节功能：位于元音核心前后，充当节首 onset 或节尾 coda',
    },
    {
      label: '② 跨语研究',
      keywordsEn: '§4.1 Cross-linguistic & dialect study → unified articulatory chart → locate non-English sounds: /ɸ, β/ (Mawo Qiang, Japanese 財布 /sa i ɸ/, 16 Chinese dialects e.g. Shanghai/Jiangxi)',
      logicZh: '用途 1 跨语言与方言研究：统一坐标系定位 /ɸ, β/（麻窝羌语、日语、上海/江西等 16 方言点）',
    },
    {
      label: '③ 二语纠音',
      keywordsEn: '§4.2 L2 learning & error diagnosis → compare L1 vs. L2 on IPA chart → Chinese <h> [x] (velar, 喝水) vs. English <h> [h] (glottal, Help!)',
      logicZh: '用途 2 外语学习与正音：同表比对母语与目标语 → 汉语软腭 [x] vs 英语声门 [h]',
    },
  ],

  // =========================================================
  // Teacher 2: Historical-Comparative Linguistics
  // =========================================================
  'q-t2-1': [
    {
      label: '① 概念区分',
      keywordsEn: 'Mere surface similarity (isolated accidental look/sound match) vs. Systematic correspondence (regular, predictable pairings across same phonetic environments in basic vocabulary)',
      logicZh: '孤立表面偶然相似 vs 成批基本词同位置上的规则、可预测对应',
    },
    {
      label: '② 三条论证',
      keywordsEn: '(1) Arbitrary signs → accidental similarity / loanwords | (2) False cognates: Latin diēs ≠ English day (regular rule: Lat /d/ ↔ Eng /t/, duo ↔ two) | (3) Systematic shifts (Grimm’s Law, 1822) ≠ chance → shared proto-language',
      logicZh: '任意性容许巧合/借词 → 假同源反例 diēs ≠ day（真规律 d↔t）→ 系统音变（格林定律）只能由共同祖语解释',
    },
    {
      label: '③ 四语对应',
      keywordsEn: 'PIE *p- → Skt pitā / Lat pater / Fr père ↔ Eng father (pēs/pied↔foot, piscis/poisson↔fish) | *t- → tráyas/trēs/trois ↔ three | *bh- → bhrātā/frāter/frère ↔ brother',
      logicZh: '三组四语实例：*p>f（father/foot/fish）、*t>θ（three）、*bh>b（brother）',
    },
  ],
  'q-t2-2': [
    {
      label: '① 定义与星号',
      keywordsEn: 'Comparative reconstruction = infer unrecorded proto-language from regular correspondences | Asterisk (*) = hypothetical reconstructed common ancestor (NOT attested ancient spelling)',
      logicZh: '据规则对应逆推共同祖语；星号 (*) = 理论构拟的假定祖先形式（非古籍实存拼写）',
    },
    {
      label: '② 构拟原则',
      keywordsEn: 'Align cognates → chart correspondences → apply (1) majority rule + (2) phonetic naturalness (usual direction of sound change)',
      logicZh: '步骤与原则：并列同源词 → 列对应表 → 多数决原则 + 语音演变自然性',
    },
    {
      label: '③ 首音+元音',
      keywordsEn: 'Lat pater / Skt pitā / Eng father / Fr père → *pətḗr (*ph₂tḗr) | Slot 1: p/p/p vs. f → *p- (Grimm *p>f) | Slot 2: a/a/e(<a) vs. i → *ə (*h₂)',
      logicZh: '词首 p/p/p 对 f → *p-；第一元音 a/a/e 对 i → *ə（喉音 *h₂）',
    },
    {
      label: '④ 词中+词尾',
      keywordsEn: 'Slot 3: Lat/Skt -t- vs. Eng -ð- (Grimm *t>θ + Verner voicing) & Fr Ø (intervocalic lenition) → *-t- | Slot 4: -er/-er/-re vs. Skt -ā (stem pitar-) → *-r (*-ḗr)',
      logicZh: '词中 -t- → 英语维尔纳浊化 /ð/ + 法语元音间弱化脱落 Ø；词尾 *-r 梵语主格脱落（词干保留）',
    },
  ],
  'q-t2-3': [
    {
      label: '① 格林定律',
      keywordsEn: 'Grimm’s Law (1822, Pre-Proto-Germanic): p/t/k → f/θ/x (piscis → fish) | b/d/g → p/t/k (ego → ic) | bh/dh/gh → b/d/g (bharami → beran)',
      logicZh: '格林定律三排演变：清塞→擦、浊塞→清塞、送气浊塞→不送气浊塞',
    },
    {
      label: '② 内部重构',
      keywordsEn: 'Internal Reconstruction (no cognates) → internal sound-form irregularities → Latin perfects: figō → fīxī (*figsī), nūbō → nūpsī (*nubsī) → rule: /b, g/ devoice before voiceless /s, t/',
      logicZh: '无亲属语时用内部例外倒推 → figō/fīxī、nūbō/nūpsī → /b, g/ 在 /s, t/ 前清化',
    },
    {
      label: '③ 两模型对比',
      keywordsEn: 'Family-Tree (Schleicher): clear hierarchy + split times, BUT ignores post-split contact | Wave Model (Schmidt, 1856): captures contact + gradual diffusion, BUT hard to draw + no diachronic axis → complementary',
      logicZh: 'Schleicher 谱系树（层级清晰但忽略接触）vs Schmidt 波浪模型（反映接触扩散但难画历时）→ 互补而非替代',
    },
  ],
  'q-t2-4': [
    {
      label: '① 四形态类型',
      keywordsEn: 'Isolating (no affixes, word order: Chinese/Vietnamese) | Agglutinating (1 affix = 1 category: Turkish/Japanese) | Inflectional (fused categories: Latin/Russian) | Polysynthetic (verb + object: Native American)',
      logicZh: '四大形态：孤立语（汉/越）、黏着语（土/日）、屈折语（拉/俄）、多式综合语（北美原住民）',
    },
    {
      label: '② 英语分析化',
      keywordsEn: 'Old English (inflectional, free order: Se gōda mann...) → Modern English lost case/gender endings (only plural -s + he/him/his left) → fixed SVO + function words (articles/prepositions/auxiliaries)',
      logicZh: '古英语丰富屈折自由语序 → 现代英语仅留复数 -s 与 he/him/his → 固定 SVO + 虚词',
    },
    {
      label: '③ 语言共性',
      keywordsEn: 'Unrestricted universals (all languages, e.g., vowels vs. consonants) vs. Implicational universals (linked features) → Hawkins’ Universal XI: NDem → NRel (RelN + NDem = rare gap)',
      logicZh: '无限制共性（一切语言）vs 蕴含共性（参数依存）→ Hawkins 共性 XI：NDem → NRel',
    },
  ],
  'q-t2-5': [
    {
      label: '① TC 基准',
      keywordsEn: 'Tertium Comparationis (TC) = common standard of comparison → Halliday’s 3 metafunctions: ideational + interpersonal + textual | e.g., "吃了吗？" = "How are you?" (interpersonal ≠ "Have you eaten?")',
      logicZh: 'TC 共同对比尺度 → 用 Halliday 三大元功能（概念/人际/语篇）检验等值 → “吃了吗？”等值于 How are you?',
    },
    {
      label: '② 篇章对比',
      keywordsEn: 'Chinese: Parataxis (意合, no conjunctions, repetition/ellipsis: "下雨了，不去了") vs. English: Hypotaxis (形合, explicit conjunctions/pronouns: "Because it is raining...")',
      logicZh: '篇章：汉语意合 parataxis（隐性连接/复现省略）vs 英语形合 hypotaxis（显性连词/指代替代）',
    },
    {
      label: '③ 语用对比',
      keywordsEn: 'Chinese → Leech’s Politeness Principle ("再说吧" / "哪里哪里") vs. English → Grice’s Cooperative Principle (direct "Thank you" / "I’m afraid..." + modal verbs)',
      logicZh: '语用：汉语优先礼貌原则（婉拒/自谦）vs 英语优先合作原则（直接回应 + 情态缓和）',
    },
  ],

  // =========================================================
  // Teacher 3: Computational Linguistics
  // =========================================================
  'q-t3-1': [
    {
      label: '① 双向定义',
      keywordsEn: 'CL = computational modeling of natural language + computational methods for linguistic questions (analyze/understand/generate)',
      logicZh: '双向定义：自然语言的计算建模 + 语言学问题的计算解法',
    },
    {
      label: '② CL vs NLP',
      keywordsEn: 'CL (studies how human language works via computational models) ↔ NLP (builds computer systems to process language)',
      logicZh: 'CL 侧重借计算模型理解语言机制 vs NLP 侧重工程系统处理语言',
    },
    {
      label: '③ 交叉学科群',
      keywordsEn: 'Linguistics + anthropology | CS + AI (algorithms, neural networks, LLMs) | Math + logic (probability, statistics, formal semantics) | Philosophy + cognitive science + psychology + psycholinguistics + neuroscience',
      logicZh: '三大交叉板块：语言学/人类学 + CS/AI + 数学/逻辑 + 哲学/认知/心理/神经科学',
    },
  ],
  'q-t3-2': [
    {
      label: '① 理解层面',
      keywordsEn: 'NLU: 5 tiers (phonetics/ASR, morphology/POS, syntax parsing, semantics/SRL/NER, pragmatics/intent) + flagship question: "Can a computer understand politeness?" (directness, face-threatening acts, polite grammar vs. genuine consideration)',
      logicZh: '理解层面：五级分析任务 + “计算机能否理解礼貌”（直接/间接、面子威胁、客气 vs 真心体贴）',
    },
    {
      label: '② 生成层面',
      keywordsEn: 'NLG: speech synthesis + data-to-text ("turn data into human-readable explanation") → core challenge: factual consistency & hallucination control (accurate numbers, no unsupported claims, no correlation≠causation, no fabricated data; G2LDetect)',
      logicZh: '生成层面：语音合成与数据转文本 → 核心是事实一致性与防幻觉四维校验（G2LDetect）',
    },
    {
      label: '③ 应用层面',
      keywordsEn: 'Application: "Can AI distinguish fake news from real news?" (emotional words, exaggeration, certainty, sentiment) + corpora, MT, QA, IR, summarization, chatbots, domain systems',
      logicZh: '应用层面：真假医疗新闻识别（情绪/夸张/确定度/情感）+ 翻译/问答/检索/摘要/聊天机器人',
    },
  ],
  'q-t3-3': [
    {
      label: '① 四代流派',
      keywordsEn: '(1) Rule-Based (PCFG, accurate but hard to scale) → (2) Statistical (TF-IDF, K-Means, Naive Bayes, N-gram; limits: window n, sparsity, no synonymy) → (3) Deep Learning (Firth 1957, dense vectors, Transformer) → (4) LLM (Pre-training + ICL + SFT → RM → PPO)',
      logicZh: '四代演进：规则/PCFG → 统计/TF-IDF/N-gram（窗口/稀疏/无近义）→ 深度学习/Transformer → LLM（SFT→RM→PPO）',
    },
    {
      label: '② 注意力准备',
      keywordsEn: 'Transformer "apple" (fruit / Apple iPhone / nickname): Embeddings + Positional Encoding → linear projection into Q (what I seek), K (features offered), V (information provided)',
      logicZh: '输入：词嵌入 + Positional Encoding → 投射为 Q（寻找）、K（特征）、V（信息）',
    },
    {
      label: '③ 逐层消歧',
      keywordsEn: 'Match Q × K → contextual weights → weighted sum of V → update vectors across successive layers → 3 "apple" vectors move apart in semantic space',
      logicZh: 'Q·K 点积加权汇总 V → 逐层放大语境差异 → 三个 apple 向量在空间中拉开距离',
    },
  ],
  'q-t3-4': [
    {
      label: '① 五大依赖',
      keywordsEn: 'NLP relies on linguistics: (1) Resources (corpora/annotations) + (2) Evaluation (human eval, metrics, anaphora) + (3) Low-resource (structural guidance/inductive bias) + (4) Interpretability (explain black-box) + (5) Study of language (parsing/entailment/endangered languages)',
      logicZh: 'NLP 五大依赖：资源构建 + 评估诊断 + 低资源归纳偏置 + 可解释性 + 语言本体研究',
    },
    {
      label: '② 三大追问',
      keywordsEn: 'LLMs challenge linguistics: (1) P(Word|History) = performance vs. competence? | (2) No physical/social experience → redefine "language user"? | (3) Co-occurrence statistics → meaning itself or only its shadow?',
      logicZh: 'LLM 三大追问：概率分布 vs 语言能力 + 语言使用者边界 + 统计共现是意义还是意义的影子',
    },
  ],

  // =========================================================
  // Teacher 4: Applied Linguistics / SLA
  // =========================================================
  'q-t4-1': [
    {
      label: '① 开头立论',
      keywordsEn: 'Individual differences → improvable trait: lowering foreign-language speaking anxiety + building greater risk-taking',
      logicZh: '开篇点明可塑特质：降低口语焦虑 + 提升交际冒险意愿（risk-taking）',
    },
    {
      label: '② 自身处境',
      keywordsEn: 'Graduate student, non-English setting → academic reading comprehension >> spontaneous speaking; fear of errors limits seminars/practice',
      logicZh: '立足自身现状：学术阅读远强于即时口语，怕犯错限制研讨练习',
    },
    {
      label: '③ 三条机制',
      keywordsEn: 'Swain’s Output Hypothesis (deep syntax + noticing the gap) + Long’s Interaction / negotiation for meaning (recasts) + shift: controlled processing → fluent automaticity',
      logicZh: '三大 SLA 机制：Swain 输出（发现缺口）+ Long 互动协商（recast）+ 受控加工→自动加工',
    },
  ],
  'q-t4-2': [
    {
      label: '① 鲜明立场',
      keywordsEn: '4 UG hypotheses (Full / No / Indirect / Partial) → choose Partial Access (best balances adult achievements vs. structural limits)',
      logicZh: '开篇立论：四派中支持 Partial Access（兼顾成就与局限）',
    },
    {
      label: '② 驳无/间接',
      keywordsEn: 'Against No / Indirect Access: obey universal principles (structure-dependency) + reset new L2 parameters (Chinese head-last → English head-first relative clauses) + Session 2: adult grammar not doomed after puberty',
      logicZh: '反驳不可及/间接可及：遵循结构依赖 + 重设参数（汉语后置→英语前置从句）+ 成人语法非注定失败',
    },
    {
      label: '③ 驳全+收束',
      keywordsEn: 'Against Full Access: adult fossilization + lasting L1 interference + omitting 3rd-person -s → Conclusion: UG principles active, some parameters/age-sensitive areas partly limited',
      logicZh: '反驳完全可及：石化/母语迁移/三单 -s 脱落 → 结论：普遍原则有效、部分参数受限',
    },
  ],
  'q-t4-3': [
    {
      label: '① 三大机制',
      keywordsEn: 'UG (reset innate parameters by universal principles) vs. Connectionism (strengthen probability links by exposure) vs. Information-Processing (limited capacity: controlled → automatic processing)',
      logicZh: '三大视角：UG（原则与参数）vs 联结主义（概率联结）vs 信息加工（受控→自动）',
    },
    {
      label: '② 渗漏与U形',
      keywordsEn: 'Grammar leaks (rules = tendencies, exceptions like children/sheep/mice) | U-shaped curve (went → goed → went = rule restructuring, not regression)',
      logicZh: '语法渗漏（复数例外）+ U 形曲线（went→goed→went = 系统重构非倒退）',
    },
    {
      label: '③ 石化与注意',
      keywordsEn: 'Fossilization ("She work" automated before correction → no attention → "price of fluency") | Schmidt’s Noticing (gate: input → intake; frequency, salience, instruction, readiness, working memory)',
      logicZh: '化石化（过早自动化不再注意/流利度代价）+ Noticing（输入→intake 门槛）',
    },
  ],
  'q-t4-4': [
    {
      label: '① 输入局限',
      keywordsEn: 'Krashen’s Input Hypothesis (i+1) = necessary NOT sufficient (e.g., 500 hrs TV ≠ speaking) → comprehension bypasses syntax via context/vocab',
      logicZh: 'i+1 必要不充分（500 小时电视仍不会说）→ 理解可绕过句法',
    },
    {
      label: '② 互动+输出',
      keywordsEn: 'Long (1996) Interaction: negotiation for meaning (confirmation checks + clarification requests + recasts) → negative evidence | Swain Output: grammatical decisions + notice gaps + test rules ("fuel / engine / road test")',
      logicZh: 'Long 互动协商（确认/澄清/recast 负证据）+ Swain 输出（逼迫语法决策/发现缺口）',
    },
    {
      label: '③ 关键期共识',
      keywordsEn: 'Lenneberg’s Critical Period (narrowed by research): accent/pronunciation = strongly age-sensitive post-puberty; grammar & vocabulary = still achievable',
      logicZh: '关键期实证共识：口音最受年龄限制，语法与词汇仍可掌握',
    },
  ],

  // =========================================================
  // Teacher 5 (楚军) · Semantics
  // =========================================================
  'q-t5-sem1': [
    {
      label: '① Denotation',
      keywordsEn: 'Denotation = word-to-world relation → class of objects → invariant + utterance-independent (e.g., "dog" = whole class of dogs)',
      logicZh: '指示意义：词→世界整类对象；不变、独立于具体话语（dog = 所有狗）',
    },
    {
      label: '② Reference',
      keywordsEn: 'Reference = words ↔ specific thing/event in context → variable + utterance-dependent (e.g., "the dog" / "my dog" / "the dog biting the postman")',
      logicZh: '所指意义：词→特定语境实体；可变、依赖具体话语',
    },
    {
      label: '③ Sense',
      keywordsEn: 'Sense = word-to-word relation network → interlexical + intralingual (internal to language system; e.g., "bachelor" ↔ unmarried/adult/male/spinster)',
      logicZh: '关系意义：词→词语义关系网络；词际的、语言系统内部的',
    },
  ],
  'q-t5-sem2': [
    {
      label: '① 概念/内涵/文体',
      keywordsEn: '1. Denotative (core word-to-world, woman = [+Human +Adult -Male]) | 2. Connotative (associations: gentle / "Tom is a pig") | 3. Stylistic (formal–neutral–informal: horse/steed/nag; home/residence/abode)',
      logicZh: '1 指示/概念（字面核心）+ 2 内涵（文化联想）+ 3 文体（语体层次）',
    },
    {
      label: '② 情感/反映',
      keywordsEn: '4. Affective (attitude: Purr positive slender/statesman vs. Snarl negative skinny/politician) | 5. Reflected (other sense / taboo → euphemism: abdomen/belly, communication/intercourse)',
      logicZh: '4 情感（褒 Purr / 贬 Snarl）+ 5 反映（联想禁忌与委婉语）',
    },
    {
      label: '③ 搭配/主位',
      keywordsEn: '6. Collocative (habitual combinations: blade of grass / herd of cattle / man of sense) | 7. Thematic (word order & focus: active vs. passive Mrs. Smith)',
      logicZh: '6 搭配（习惯共现）+ 7 主位（语序与焦点差异）',
    },
  ],
  'q-t5-sem3': [
    {
      label: '① 形义关系(1–3)',
      keywordsEn: '1. Synonymy (complete: fatherland–motherland vs. relative: intensity/affect/style/collocation) | 2. Polysemy (1 word, related senses: radiation / concatenation e.g. candidate) | 3. Homonymy (homophones sun–son / homographs bow / homoforms found / perfect bank)',
      logicZh: '形义三类：同义（绝对/相对）+ 一词多义（辐射/连锁）+ 同音同形异义（四子类）',
    },
    {
      label: '② 义际关系(4–5)',
      keywordsEn: '4. Hyponymy (hyponym red/tulip ⊂ superordinate color/flower) | 5. Antonymy (Contraries rich–poor | Complementaries alive–dead | Conversives lend–borrow)',
      logicZh: '义际两类：上下义（下义⊂上义）+ 反义三子类（等级/互补/关系反向）',
    },
  ],
  'q-t5-sem4': [
    {
      label: '① CA 定义',
      keywordsEn: 'Componential Analysis (Leech 1981: 84) → minimal contrastive semantic features/markers/sememes → binary +/- formula (e.g., woman = [+Human +Adult -Male])',
      logicZh: '定义：拆解最小对比义素，二元 +/- 公式（如 woman = [+Human +Adult -Male]）',
    },
    {
      label: '② 区分同义词',
      keywordsEn: 'Complete = identical formula (mother/female parent) | Relative = 5 markers: [Semantic Coverage] agriculture>agronomy>farming | [Connotation] resolute/obstinate/stubborn | [Intensity] small–tiny–minute | [Manner] bring/take/fetch | [Stylistic Coloring] horse/steed/nag',
      logicZh: '五标记区分相对同义词：覆盖面 + 感情倾向 + 强度 + 方式 + 文体色彩',
    },
    {
      label: '③ 解释四关系',
      keywordsEn: 'Synonymy (same features) | Polysemy (add/drop features: man → male adult → husband) | Antonymy (opposite +/-: father [+Male] vs. mother [-Male]) | Hyponymy (subset + extra features: human → woman → wife → mother)',
      logicZh: '义素解释四关系：同义全等、多义增减、反义正负相反、上下义逐级包含叠加',
    },
    {
      label: '④ 三大局限',
      keywordsEn: '(1) Only neat binary vocabulary | (2) "Vicious circle" (English defining English) | (3) No grounding in real-world properties or context (e.g., "Be a man!")',
      logicZh: '三大局限：词汇覆盖有限 + 英语释英语恶性循环 + 脱离现实与语境褒贬',
    },
  ],
  'q-t5-sem5': [
    {
      label: '① 述谓与公式',
      keywordsEn: 'Sentence meaning ≠ sum of words → Predication Analysis (Predicate governs Arguments) | Monadic (P1): (a : P), e.g., (Alsatians : Large) | Dyadic (P2): (a . P . b), e.g., (a man . In Front Of . a woman)',
      logicZh: '句义≠词义相加 → 一元谓词 (a : P) + 二元谓词 (a . P . b)',
    },
    {
      label: '② 实例(1)解析',
      keywordsEn: 'Main predicate = HAVE (possessor . Have . possessed) | "new" = downgraded qualifying predication (Slide 17) → (x : New) modifies dog (possessed) vs. (y : New) modifies wife (possessor)',
      logicZh: '实例(1)：主谓词 HAVE + 降级修饰述谓 new 分别嵌套在 dog 与 wife 两个不同论元上',
    },
    {
      label: '③ 实例(2)解析',
      keywordsEn: 'Different predicate valency (Slide 12): "sleep" = true monadic (John : Sleep) vs. "eat" = dyadic with omitted null argument Ø → (John . Eat . Ø)',
      logicZh: '实例(2)：谓词价位不同 → sleep 一元 (John : Sleep) vs eat 带空论元 Ø 二元 (John . Eat . Ø)',
    },
  ],

  // =========================================================
  // Teacher 5 (楚军) · Sociolinguistics
  // =========================================================
  'q-t5-soc1': [
    {
      label: '① 部分整体论',
      keywordsEn: 'Culture = shared symbols/values/beliefs/knowledge → Goodenough (1957): language : culture = part to whole (records & transmits culture)',
      logicZh: 'Goodenough (1957)：语言之于文化 = 部分与整体（part to whole）',
    },
    {
      label: '② 英美人类学派',
      keywordsEn: 'British: Malinowski (mode of action) + Firth (Context of Situation) + Halliday (social semiotic / Meaning Potential) | North America: Boas, Sapir, Whorf (Ethnography of Communication)',
      logicZh: '英国学派（Malinowski / Firth 情景语境 / Halliday 意义潜势）+ 北美学派（Boas/Sapir/Whorf）',
    },
    {
      label: '③ 萨丕尔-沃尔夫',
      keywordsEn: 'Sapir-Whorf Hypothesis: strong = Linguistic determinism (language determines thought, rejected) vs. weak = Linguistic relativism (shapes thinking, reciprocal interaction accepted)',
      logicZh: 'Sapir-Whorf：强版决定论（否定）vs 弱版相对论（温和影响，双向互构）',
    },
  ],
  'q-t5-soc2': [
    {
      label: '① 五类亚文化',
      keywordsEn: 'Nida’s 5 sub-cultures (Slide 10): (1) Ecology + (2) Material culture + (3) Social culture + (4) Religious culture + (5) Linguistic culture',
      logicZh: '五类亚文化：生态 + 物质 + 社会 + 宗教 + 语言文化',
    },
    {
      label: '② 英语词五特征',
      keywordsEn: 'Nida’s 5 features of English words (Slide 11): (1) polysemantic + (2) idiomatically-governed + (3) stylistically-governed + (4) culturally-specific + (5) 1-to-1 equivalents possible, but few',
      logicZh: '英语词五特征：多义性 + 习语制约 + 文体支配 + 文化负载 + 一对一等值极少',
    },
  ],
  'q-t5-soc3': [
    {
      label: '① 互逆定义',
      keywordsEn: 'Sociolinguistics (micro) = language in relation to society (variation/structure/meaning) vs. Sociology of Language (macro) = society in relation to language (policy/bilingualism/inequality)',
      logicZh: '互逆定义：社会语言学（微观：结合社会研究语言）vs 语言社会学（宏观：结合语言研究社会）',
    },
    {
      label: '② 实质差异',
      keywordsEn: 'No sharp line (Slide 14) → difference of emphasis: interest (language vs. society) + analytical strength (linguistic structures vs. social structures)',
      logicZh: '差异本质：无绝对界线，在于兴趣重心与分析专长（语言结构 vs 社会结构）',
    },
  ],
  'q-t5-soc4': [
    {
      label: '① 核心对照',
      keywordsEn: 'Dialect = variety by USER ("who/what you are", stable: regional via isoglosses + social/sociolect) vs. Register = variety by USE ("what you are doing", situational switching)',
      logicZh: '核心对照：方言按使用者 user（你是谁）vs 语域按用途场合 use（你在做什么）',
    },
    {
      label: '② Halliday三变项',
      keywordsEn: 'Field (purpose & topic: "why / about what") + Tenor (relationship: "to whom") + Mode (channel/medium: "how", speech vs. writing)',
      logicZh: '三变项：语场 Field（why/about what）+ 语旨 Tenor（to whom）+ 语式 Mode（how）',
    },
  ],
  'q-t5-soc5': [
    {
      label: '① 关系标记',
      keywordsEn: 'Abercrombie: "converse with our entire bodies" | Relation-markers: physical distance = social distance → balance solidarity-face (closeness) vs. power-face (personal space)',
      logicZh: '关系标记：物理距离映社会距离 → 平衡亲密面子 solidarity-face 与权势面子 power-face',
    },
    {
      label: '② 结构标记',
      keywordsEn: 'Structure-markers: turn-taking → eye contact (listener longer > speaker; speaker looks up to yield turn) + raise hand / lean forward / clear throat',
      logicZh: '结构标记：调控话轮转换 → 眼神（听长说短、说完抬头）+ 举手/前倾/清嗓',
    },
    {
      label: '③ 内容标记',
      keywordsEn: 'Content-markers: directly express meaning → nod/shake head (yes/no) + count numbers on fingers',
      logicZh: '内容标记：直接表达命题意义 → 点头摇头 + 手指计数',
    },
  ],

  // =========================================================
  // Teacher 5 (楚军) · Pragmatics
  // =========================================================
  'q-t5-prag1': [
    {
      label: '① Austin 三行为',
      keywordsEn: 'Locutionary (literal grammatical sentence, sense + reference) | Illocutionary (conventional force: stating/promising/requesting; core of pragmatics; Searle’s 5 types) | Perlocutionary (actual effect on listener)',
      logicZh: '三分法：言内（字面意义）+ 言外（规约交际力量/Searle 五类）+ 言后（实际心理/行为效果）',
    },
    {
      label: '② 贯通实例',
      keywordsEn: '"It is cold in here" (near open window) → Locutionary (low temp statement) → Illocutionary (indirect request to close window) → Perlocutionary (listener shuts window)',
      logicZh: '实例贯通：“这里冷”→ 字面陈述 → 间接请求关窗 → 对方起身关窗',
    },
  ],
  'q-t5-prag2': [
    {
      label: '① 四大准则',
      keywordsEn: 'Grice (1967) CP → 1. Quantity (right amount of info) + 2. Quality (true + evidence) + 3. Relation (relevant) + 4. Manner (clear/perspicuous: avoid obscurity/ambiguity, brief, orderly)',
      logicZh: '四大准则：数量 Quantity + 质量 Quality（真/有据）+ 关联 Relation + 方式 Manner（清楚简明有序）',
    },
    {
      label: '② 推导与特征',
      keywordsEn: 'Openly violate (flout) maxim + assume deeper cooperation → infer conversational implicature | 4 features: calculability + cancellability + non-detachability + non-conventionality',
      logicZh: '表面违反 + 深层合作预设 → 推导会话含义（可推导/可取消/不可分离/非规约）',
    },
  ],
  'q-t5-prag3': [
    {
      label: '① 对话(1)南法',
      keywordsEn: 'Maxim clash: violates Quantity (too vague) to observe Quality (no guessing) → implicature: B does not know the exact city',
      logicZh: '(1) 违反数量准则以严守质量准则 → 含义：B 不知道具体哪座城市',
    },
    {
      label: '② 对话(2)拼读',
      keywordsEn: 'Flouts Manner (spells I-C-E C-R-E-A-M-S, obscure/not brief) → blocks third party (children) → implicature: refuse ice cream secretly',
      logicZh: '(2) 故意违反方式准则（逐字母拼）→ 屏蔽孩子 → 含义：委婉否决买冰淇淋',
    },
    {
      label: '③ 对话(3)电话',
      keywordsEn: 'Indirect Speech Acts: "That’s the telephone" (statement → indirect request) + "I’m in the bath" (flouts literal Relation/Quantity → indirect polite refusal by obstacle; accepted by "O.K.")',
      logicZh: '(3) 间接言语行为：陈述“电话响”表请求 + 声明障碍“在洗澡”表礼貌拒绝',
    },
  ],
  'q-t5-prag4': [
    {
      label: '① 核心机制',
      keywordsEn: 'Flouting Quality / Relation + assume cooperation → derive non-literal implicature (calculable + cancellable)',
      logicZh: '故意违反 + 合作预设 → 推导非字面会话含义（可推导/可取消）',
    },
    {
      label: '② 质量准则例',
      keywordsEn: 'Broken vase → "Oh, brilliant! Careful genius!" → literally false (flouts Quality) → irony → implies criticism ("You were very careless")',
      logicZh: '违反 Quality（反讽）：打碎花瓶反夸天才 → 字面假 → 批评太粗心',
    },
    {
      label: '③ 关联准则例',
      keywordsEn: '"Dreadful lecture?" → "Nice weather today!" → literally off-topic (flouts Relation) → polite avoidance ("Professor Smith is nearby")',
      logicZh: '违反 Relation（回避）：评讲座突然谈天气 → 字面无关 → 提醒教授在附近',
    },
  ],

  // =========================================================
  // Teacher 5 (楚军) · Cognitive & Psycholinguistics
  // =========================================================
  'q-t5-cog1': [
    {
      label: '① 前两项详解',
      keywordsEn: '1. Language acquisition (FLA/SLA: poverty-of-stimulus, LAD/UG, critical period, 4 stages) | 2. Language comprehension (word: Cohort/Interactive/Race; syntax: Minimal Attachment + garden-path "horse raced past the barn fell"; text: Resonance + [RESTAURANT] Schema)',
      logicZh: '1 语言习得（LAD/UG、关键期、四阶段）+ 2 语言理解（词识别、花园幽径句、Schema 图式）',
    },
    {
      label: '② 后四项名称',
      keywordsEn: '3. Language production (ideas → words/syntax/speech) | 4. Disorders (aphasia → normal system) | 5. Language and Thought | 6. Neurocognition (brain/neural processes)',
      logicZh: '3 语言产出 + 4 语言障碍（失语症）+ 5 语言与思维 + 6 神经认知（脑机制）',
    },
  ],
  'q-t5-cog2': [
    {
      label: '① 学术定义',
      keywordsEn: 'Ungerer & Schmid (1996: x): approach based on "experience of the world" + "the way we perceive and conceptualize it"',
      logicZh: '定义关键词：世界经验 + 感知方式 + 概念化方式',
    },
    {
      label: '② 指导原则',
      keywordsEn: 'General-purpose human cognition (perception/categorization/bodily experience) vs. Chomskyan modularity (innate independent module)',
      logicZh: '核心原则：一般通用认知解释语言 vs 乔姆斯基独立先天模块论',
    },
    {
      label: '③ 两大课题',
      keywordsEn: '(1) Cognitive Models: CM + ICM + ECM | (2) 9 cognitive abilities/processes: Construal → Attention → Comparison → Categorization → Prototype → Schema → Metaphor → Metonymy → Conceptual Blending',
      logicZh: '两大课题：认知模型（CM/ICM/ECM）+ 九大认知能力',
    },
  ],
  'q-t5-cog3': [
    {
      label: '① 前三项(1–3)',
      keywordsEn: '1. Construal (frame differently: stingy/thrifty; "close") | 2. Attention (active agent vs. passive patient vase) | 3. Comparison (Figure-Ground asymmetry: bike near house ≠ ??house near bike)',
      logicZh: '1 识解（视角框架）+ 2 注意（主动/被动聚焦）+ 3 比较（图形-背景不对称）',
    },
    {
      label: '② 中三项(4–6)',
      keywordsEn: '4. Categorization (Superordinate furniture / Basic chair / Subordinate armchair) | 5. Prototype (graded centrality: chair/sofa > lamp/phone) | 6. Schema (abstract pattern + image schemas: Containment/Path/Force/Verticality)',
      logicZh: '4 范畴化（三层级）+ 5 原型（典型度）+ 6 图式（抽象单元 + 意象图式）',
    },
    {
      label: '③ 后三项(7–9)',
      keywordsEn: '7. Metaphor (cross-domain X is Y: Ontological INFLATION/ENTITY, Structural ARGUMENT/WAR, Orientational HAPPY/UP) | 8. Metonymy (same ICM B for A: Buckingham Palace) | 9. Conceptual Blending (2 Input + Generic + Blended → Emergent Structure: "surgeon is a butcher" → incompetence)',
      logicZh: '7 概念隐喻（跨域三类）+ 8 转喻（同域代称）+ 9 概念整合（四空间 + 新创结构：外科医生医术差）',
    },
  ],
};
