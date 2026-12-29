export type TeacherId =
  | 't1-phonetics'
  | 't2-comparative'
  | 't3-computational'
  | 't4-sla'
  | 't5-chu';

export type BranchId =
  | 'phonetics'
  | 'comparative'
  | 'computational'
  | 'sla'
  | 'semantics'
  | 'sociolinguistics'
  | 'pragmatics'
  | 'cognitive';

export type ExamQuestionType = '简答题' | '论述题' | '实例分析' | '150词短文';

export type DifficultyLevel = '基础必拿' | '高频进阶' | '压轴难点';

export type ImportanceTier = 'core' | 'high' | 'supplement';

export interface SlideCitation {
  file: string;
  slides: string;
  note?: string;
}

export interface PptCorePoint {
  heading: string;
  en: string;
  zh: string;
  slideRef?: string;
}

export interface SupplementPoint {
  heading: string;
  content: string;
}

export interface KnowledgePoint {
  id: string;
  teacherId: TeacherId;
  branchId: BranchId;
  titleEn: string;
  titleZh: string;
  importance: ImportanceTier;
  sourceLabel: string;
  oneLiner: string;
  examTypes: ExamQuestionType[];
  difficulty: DifficultyLevel;
  citations: SlideCitation[];
  pptCore: PptCorePoint[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  supplement?: SupplementPoint[];
  examStrategy: string;
  relatedQuestionIds: string[];
}

export interface RubricItem {
  id: string;
  point: string;
  weight: number;
}

export interface KeywordChainStep {
  label: string;
  keywordsEn: string;
  logicZh: string;
}

export interface PracticeQuestion {
  id: string;
  teacherId: TeacherId;
  branchId: BranchId;
  importance: ImportanceTier;
  sourceLabel: string;
  examSection: 'I. 简答题 (Brief Answer)' | 'II. 论述题 (Detailed Answer)';
  questionTypes: ExamQuestionType[];
  difficulty: DifficultyLevel;
  suggestedScore: number;
  wordTarget?: {
    min: number;
    max: number;
    label: string;
  };
  promptEn: string;
  promptZh: string;
  citations: SlideCitation[];
  relatedKnowledgeIds: string[];
  keywordChain: KeywordChainStep[];
  modelAnswerEn: string;
  modelAnswerZh: string;
  rubric: RubricItem[];
  pitfalls: string;
}

export interface TeacherMeta {
  id: TeacherId;
  code: string;
  nameZh: string;
  nameEn: string;
  examRule: string;
  summary: string;
  colorClass: string;
  badgeClass: string;
}

export interface BranchMeta {
  id: BranchId;
  teacherId: TeacherId;
  nameZh: string;
  nameEn: string;
}

export interface PptRenameRecord {
  teacherId: TeacherId;
  originalName: string;
  renamedName: string;
  pagesOrSlides: string;
  topicNote: string;
}

export interface ReviewProgressState {
  masteredKnowledgeIds: string[];
  questionDrafts: Record<string, string>;
  checkedRubrics: Record<string, string[]>;
  completedQuestionIds: string[];
}
