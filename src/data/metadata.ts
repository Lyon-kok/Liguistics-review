import type { BranchMeta, ImportanceTier, PptRenameRecord, TeacherMeta } from '../types';

export const COURSE_FOLDER_PATH = 'g:\\文件\\研究生\\2026秋\\外国语言学理论';

export interface ImportanceMetaItem {
  tier: ImportanceTier;
  label: string;
  shortLabel: string;
  description: string;
  cardClass: string;
  badgeClass: string;
  dotClass: string;
}

export const IMPORTANCE_META: Record<ImportanceTier, ImportanceMetaItem> = {
  core: {
    tier: 'core',
    label: '核心必背 · 考纲重点',
    shortLabel: '核心必背',
    description: 'Review 考纲明示重点或高概率直接命题范围，优先背熟中英核心表述',
    cardClass:
      'bg-rose-50/75 border-rose-200/90 border-l-4 border-l-rose-500 hover:bg-rose-50 hover:border-rose-300',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
    dotClass: 'bg-rose-500',
  },
  high: {
    tier: 'high',
    label: '课件高频 · 重点延伸',
    shortLabel: '课件高频',
    description: '教师 PPT 重点展开、极可能作为候选考题入选正式试卷的讲授内容',
    cardClass:
      'bg-sky-50/75 border-sky-200/90 border-l-4 border-l-sky-600 hover:bg-sky-50 hover:border-sky-300',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
    dotClass: 'bg-sky-600',
  },
  supplement: {
    tier: 'supplement',
    label: '拓展理解 · 辅助加分',
    shortLabel: '拓展理解',
    description: '深层次理论延伸或大题论证加分素材，理解框架即可提升答题上限',
    cardClass:
      'bg-white border-slate-200/90 border-l-4 border-l-slate-400 hover:bg-slate-50/80 hover:border-slate-300',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
    dotClass: 'bg-slate-400',
  },
};

export const TEACHERS: TeacherMeta[] = [
  {
    id: 't1-phonetics',
    code: '教师 1',
    nameZh: '何家勇副教授 · 语音学与音系学',
    nameEn: 'Phonetics & Phonology',
    examRule: '教师基于课件出多道候选考题，最终抽选 2 题入卷（考纲含核心示例）',
    summary: '涵盖元音极限舌位（[i]）、辅音四维描写与可能辅音空间，以及元音声学共振峰 F1/F2 与 IPA 跨语言功能。',
    colorClass: 'text-sky-800 bg-sky-50 border-sky-200',
    badgeClass: 'bg-sky-100 text-sky-800',
  },
  {
    id: 't2-comparative',
    code: '教师 2',
    nameZh: '比较语言学教师 · 历史比较语言学',
    nameEn: 'Historical-Comparative Linguistics',
    examRule: '教师基于课件出多道候选考题，最终抽选 2 题入卷（考纲含核心示例）',
    summary: '涵盖表面相似 vs 系统对应、比较重构与 *pətḗr、格林定律/内部重构/波浪模型、形态类型学及英汉对比修辞。',
    colorClass: 'text-amber-800 bg-amber-50 border-amber-200',
    badgeClass: 'bg-amber-100 text-amber-800',
  },
  {
    id: 't3-computational',
    code: '教师 3',
    nameZh: '李宪博老师 · 计算语言学',
    nameEn: 'Computational Linguistics',
    examRule: '教师基于课件出多道候选考题，最终抽选 2 题入卷（考纲含核心示例）',
    summary: '涵盖 CL 定义与跨学科性、理解/生成/应用三层基本问题、四代 NLP 技术演进（Transformer Q/K/V）与 LLM 哲学追问。',
    colorClass: 'text-violet-800 bg-violet-50 border-violet-200',
    badgeClass: 'bg-violet-100 text-violet-800',
  },
  {
    id: 't4-sla',
    code: '教师 4',
    nameZh: '应用语言学教师 · 二语习得 (SLA)',
    nameEn: 'Applied Linguistics / SLA',
    examRule: '教师基于课件出多道候选考题，最终抽选 2 题入卷（含 150 词短文示例）',
    summary: '涵盖个体差异三大类别、UG 四类成人可及性假说、联结主义/信息加工（石化/U形曲线/注意）及输入互动输出三假说。',
    colorClass: 'text-emerald-800 bg-emerald-50 border-emerald-200',
    badgeClass: 'bg-emerald-100 text-emerald-800',
  },
  {
    id: 't5-chu',
    code: '教师 5',
    nameZh: '楚军老师 · 语义 / 社会 / 语用 / 认知',
    nameEn: 'Semantics · Sociolinguistics · Pragmatics · Cognitive',
    examRule: '从四大分支 15 项考纲重点中命制多题，最终抽选 2 题入卷',
    summary: '涵盖语义学（4大重点）、社会语言学（5大重点）、语用学（3大重点）与认知/心理语言学（3大重点）。',
    colorClass: 'text-indigo-900 bg-indigo-50 border-indigo-200',
    badgeClass: 'bg-indigo-100 text-indigo-800',
  },
];

export const BRANCHES: BranchMeta[] = [
  { id: 'phonetics', teacherId: 't1-phonetics', nameZh: '语音学与音系学', nameEn: 'Phonetics & Phonology' },
  { id: 'comparative', teacherId: 't2-comparative', nameZh: '历史比较语言学', nameEn: 'Comparative Linguistics' },
  { id: 'computational', teacherId: 't3-computational', nameZh: '计算语言学与LLM', nameEn: 'Computational Linguistics' },
  { id: 'sla', teacherId: 't4-sla', nameZh: '应用语言学 / 二语习得', nameEn: 'Second Language Acquisition' },
  { id: 'semantics', teacherId: 't5-chu', nameZh: '语义学', nameEn: 'Semantics' },
  { id: 'sociolinguistics', teacherId: 't5-chu', nameZh: '社会语言学', nameEn: 'Sociolinguistics' },
  { id: 'pragmatics', teacherId: 't5-chu', nameZh: '语用学', nameEn: 'Pragmatics' },
  { id: 'cognitive', teacherId: 't5-chu', nameZh: '认知与心理语言学', nameEn: 'Psycholinguistics & Cognitive Linguistics' },
];

export const PPT_RENAME_MAP: PptRenameRecord[] = [
  {
    teacherId: 't1-phonetics',
    originalName: 'The Consonant System of Human Speech .pptx',
    renamedName: '01_语音学_01_辅音系统_Consonant_System.pptx',
    pagesOrSlides: '34 Slides',
    topicNote: '辅音定义、音节功能、11个发音部位、9种发音方法、清浊与肺部/非肺部气流、IPA可能辅音空间',
  },
  {
    teacherId: 't1-phonetics',
    originalName: 'The Vowel System of Human Speech .pptx',
    renamedName: '01_语音学_02_元音系统_Vowel_System.pptx',
    pagesOrSlides: '31 Slides',
    topicNote: '元音定义、Daniel Jones极限舌位与基本元音系统（Cardinal Vowels）、跨语言元音分布及F1/F2共振峰',
  },
  {
    teacherId: 't2-comparative',
    originalName: 'Chapter7_English_Handout.pdf',
    renamedName: '02_比较语言学_历史比较与重构_Chapter7.pdf',
    pagesOrSlides: '47 Pages (99 Slides)',
    topicNote: '7.1–7.2 历史比较与重构、7.3 语言类型学与蕴含共性、7.4 英汉对比语言学',
  },
  {
    teacherId: 't3-computational',
    originalName: 'Chap 12. Computational Linguistics.pdf',
    renamedName: '03_计算语言学_01_计算语言学导论_Chap12.pdf',
    pagesOrSlides: '97 Pages',
    topicNote: 'CL定义、跨学科网络、CL与NLP区分、理解/生成/应用问题、四代方法与Transformer Q/K/V',
  },
  {
    teacherId: 't3-computational',
    originalName: 'Introduction to Large Language Models.pdf',
    renamedName: '03_计算语言学_02_大语言模型导论_LLMs.pdf',
    pagesOrSlides: '49 Pages',
    topicNote: 'N-gram/神经/预训练模型演进、SFT/RM/PPO流程、NLP对语言学的依赖（第IV节）及LLM三大哲学问题',
  },
  {
    teacherId: 't4-sla',
    originalName: 'SLA_Session1_Internal_Mechanisms.pptx',
    renamedName: '04_应用语言学_01_二语习得内在机制_SLA_Session1.pptx',
    pagesOrSlides: '33 Slides',
    topicNote: '中介语、刺激贫乏论证、原则与参数、成人UG四假说、联结主义与信息加工（化石化/U形曲线/注意）',
  },
  {
    teacherId: 't4-sla',
    originalName: 'SLA_Session2_Learner_in_Context.pptx',
    renamedName: '04_应用语言学_02_情境中的学习者_SLA_Session2.pptx',
    pagesOrSlides: '24 Slides',
    topicNote: 'L1迁移与心理类型学、输入/互动/输出三假说、个体差异三大类别与关键期',
  },
  {
    teacherId: 't5-chu',
    originalName: '语义学1.-introduction.ppt',
    renamedName: '05_楚军_语义学01_导论_Introduction.ppt',
    pagesOrSlides: '14 Slides',
    topicNote: '语义学定义、Denotation/Reference/Sense精确区分、萨丕尔-沃尔夫假说及六种意义理论',
  },
  {
    teacherId: 't5-chu',
    originalName: '语义学2--Types of word-meanings.ppt',
    renamedName: '05_楚军_语义学02_词义七大类型_Word_Meanings.ppt',
    pagesOrSlides: '15 Slides',
    topicNote: '语法意义 vs 词汇意义七大类型（外延/内涵/文体/情感/反映/搭配/主位意义）及英语实例',
  },
  {
    teacherId: 't5-chu',
    originalName: '语义学3--Sense relations.ppt',
    renamedName: '05_楚军_语义学03_词义关系_Sense_Relations.ppt',
    pagesOrSlides: '40 Slides',
    topicNote: '五大语义关系（同义、多义[辐射/连锁]、同形同音异义[4类]、上下义[语义场]、反义[3大类与标记性]）',
  },
  {
    teacherId: 't5-chu',
    originalName: '语义学4--Componential Analysis.ppt',
    renamedName: '05_楚军_语义学04_义素分析_Componential_Analysis.ppt',
    pagesOrSlides: '25 Slides',
    topicNote: 'CA理论与二元义素式、局限性批判及六大应用（区分同义词、解释词义关系、选择限制、词义演变与修辞）',
  },
  {
    teacherId: 't5-chu',
    originalName: '语义学5--Sentence meaning--Predication Analysis.ppt',
    renamedName: '05_楚军_语义学05_句义与述谓分析_Predication_Analysis.ppt',
    pagesOrSlides: '35 Slides',
    topicNote: '述谓/论元/谓词、无元/一元(monadic)/二元(dyadic)/三元谓词、空论元(Ø)、从属与降级述谓、表达规则',
  },
  {
    teacherId: 't5-chu',
    originalName: '5. （2026）Langugae, culture & society.ppt',
    renamedName: '05_楚军_社会语言学_Language_Culture_Society.ppt',
    pagesOrSlides: '52 Slides',
    topicNote: '语言与文化关系、Nida五类亚文化与英语词五特征、社会语言学 vs 语言社会学、方言 vs 语域、非言语交际',
  },
  {
    teacherId: 't5-chu',
    originalName: '6. Pragmatics.ppt',
    renamedName: '05_楚军_语用学_Pragmatics.ppt',
    pagesOrSlides: '16 Slides',
    topicNote: '指示语、Grice合作原则四准则与会话含义（违反准则实例分析）、Austin言内/言外/言后行为、Searle五类与间接言语行为',
  },
  {
    teacherId: 't5-chu',
    originalName: '7. Cognitivism Linguistics.ppt',
    renamedName: '05_楚军_认知语言学_Cognitive_Linguistics.ppt',
    pagesOrSlides: '108 Slides',
    topicNote: '心理语言学六大研究对象、认知语言学定义与研究课题、九大认知能力与过程（识解/注意/比较/范畴/原型/图式/隐喻/转喻/概念整合）',
  },
];
