import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  Eraser,
  FileCheck2,
  LayoutGrid,
  Link2,
  Shuffle,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { BRANCHES, IMPORTANCE_META, TEACHERS } from '../data/metadata';
import { PRACTICE_QUESTIONS } from '../data/questions';
import type {
  DifficultyLevel,
  ExamQuestionType,
  ImportanceTier,
  PracticeQuestion,
  TeacherId,
} from '../types';
import {
  CitationList,
  DifficultyBadge,
  ExamTypeBadge,
  ImportanceBadge,
  ImportanceLegendBar,
  getImportanceCardClass,
} from './Badges';

interface QaPracticeModuleProps {
  drafts: Record<string, string>;
  checkedRubrics: Record<string, string[]>;
  completedIds: string[];
  onSaveDraft: (questionId: string, text: string) => void;
  onToggleRubricItem: (questionId: string, rubricId: string) => void;
  onMarkCompleted: (questionId: string, completed: boolean) => void;
  onJumpToKnowledge: (knowledgeId: string) => void;
  focusedQuestionId: string | null;
  onClearFocusedQuestion: () => void;
}

type PracticeMode = 'topic' | 'mock';

const EXAM_TYPES: Array<'全部' | ExamQuestionType> = [
  '全部',
  '简答题',
  '论述题',
  '实例分析',
  '150词短文',
];

const DIFFICULTIES: Array<'全部' | DifficultyLevel> = [
  '全部',
  '基础必拿',
  '高频进阶',
  '压轴难点',
];

const DEFAULT_MOCK_PICKS: Record<TeacherId, [string, string]> = {
  't1-phonetics': ['q-t1-1', 'q-t1-2'],
  't2-comparative': ['q-t2-1', 'q-t2-2'],
  't3-computational': ['q-t3-1', 'q-t3-2'],
  't4-sla': ['q-t4-1', 'q-t4-2'],
  't5-chu': ['q-t5-sem1', 'q-t5-prag2'],
};

function countEnglishWords(text: string): number {
  const matches = text.trim().match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
  return matches ? matches.length : 0;
}

function countCjkChars(text: string): number {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

export const QaPracticeModule: React.FC<QaPracticeModuleProps> = ({
  drafts,
  checkedRubrics,
  completedIds,
  onSaveDraft,
  onToggleRubricItem,
  onMarkCompleted,
  onJumpToKnowledge,
  focusedQuestionId,
  onClearFocusedQuestion,
}) => {
  const [mode, setMode] = useState<PracticeMode>('topic');
  const [selectedTeacher, setSelectedTeacher] = useState<'all' | TeacherId>('all');
  const [selectedImportance, setSelectedImportance] = useState<'all' | ImportanceTier>('all');
  const [selectedType, setSelectedType] = useState<'全部' | ExamQuestionType>('全部');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'全部' | DifficultyLevel>('全部');

  const [activeTopicQuestionId, setActiveTopicQuestionId] = useState<string>(
    () => PRACTICE_QUESTIONS[0]?.id ?? ''
  );
  const [activeMockQuestionId, setActiveMockQuestionId] = useState<string>('q-t1-1');

  const [mockPicks, setMockPicks] =
    useState<Record<TeacherId, [string, string]>>(DEFAULT_MOCK_PICKS);
  const [showCustomPicker, setShowCustomPicker] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const activeFilterCount =
    (selectedImportance !== 'all' ? 1 : 0) +
    (selectedType !== '全部' ? 1 : 0) +
    (selectedDifficulty !== '全部' ? 1 : 0);

  const teacherMap = useMemo(() => new Map(TEACHERS.map((t) => [t.id, t])), []);
  const branchMap = useMemo(() => new Map(BRANCHES.map((b) => [b.id, b])), []);
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const filteredTopicQuestions = useMemo(() => {
    return PRACTICE_QUESTIONS.filter((q) => {
      if (selectedTeacher !== 'all' && q.teacherId !== selectedTeacher) return false;
      if (selectedImportance !== 'all' && q.importance !== selectedImportance) return false;
      if (selectedType !== '全部' && !q.questionTypes.includes(selectedType)) return false;
      if (selectedDifficulty !== '全部' && q.difficulty !== selectedDifficulty) return false;
      return true;
    });
  }, [selectedTeacher, selectedImportance, selectedType, selectedDifficulty]);

  const mockPaperQuestions = useMemo(() => {
    const selectedIds = TEACHERS.flatMap((t) => mockPicks[t.id]);
    const qMap = new Map(PRACTICE_QUESTIONS.map((q) => [q.id, q]));
    return selectedIds
      .map((id) => qMap.get(id))
      .filter((q): q is PracticeQuestion => Boolean(q));
  }, [mockPicks]);

  const mockBriefQuestions = useMemo(
    () => mockPaperQuestions.filter((q) => q.examSection.startsWith('I.')),
    [mockPaperQuestions]
  );
  const mockDetailedQuestions = useMemo(
    () => mockPaperQuestions.filter((q) => q.examSection.startsWith('II.')),
    [mockPaperQuestions]
  );
  const orderedMockQuestions = useMemo(
    () => [...mockBriefQuestions, ...mockDetailedQuestions],
    [mockBriefQuestions, mockDetailedQuestions]
  );

  // Sync active question when filters or mock picks change
  useEffect(() => {
    if (filteredTopicQuestions.length === 0) return;
    if (!filteredTopicQuestions.some((q) => q.id === activeTopicQuestionId)) {
      setActiveTopicQuestionId(filteredTopicQuestions[0].id);
    }
  }, [filteredTopicQuestions, activeTopicQuestionId]);

  useEffect(() => {
    if (orderedMockQuestions.length === 0) return;
    if (!orderedMockQuestions.some((q) => q.id === activeMockQuestionId)) {
      setActiveMockQuestionId(orderedMockQuestions[0].id);
    }
  }, [orderedMockQuestions, activeMockQuestionId]);

  // Cross-module jump from Knowledge Review
  useEffect(() => {
    if (!focusedQuestionId) return;
    const exists = PRACTICE_QUESTIONS.some((q) => q.id === focusedQuestionId);
    if (exists) {
      setMode('topic');
      setSelectedTeacher('all');
      setSelectedImportance('all');
      setSelectedType('全部');
      setSelectedDifficulty('全部');
      setActiveTopicQuestionId(focusedQuestionId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    onClearFocusedQuestion();
  }, [focusedQuestionId, onClearFocusedQuestion]);

  const currentList = mode === 'topic' ? filteredTopicQuestions : orderedMockQuestions;
  const currentActiveId = mode === 'topic' ? activeTopicQuestionId : activeMockQuestionId;
  const setCurrentActiveId = mode === 'topic' ? setActiveTopicQuestionId : setActiveMockQuestionId;

  const currentIndex = useMemo(
    () => currentList.findIndex((q) => q.id === currentActiveId),
    [currentList, currentActiveId]
  );
  const activeQuestion = currentIndex >= 0 ? currentList[currentIndex] : currentList[0] ?? null;

  const activeLabel = useMemo(() => {
    if (!activeQuestion) return '';
    if (mode === 'topic') {
      return `第 ${currentIndex + 1} / ${currentList.length} 题`;
    }
    if (activeQuestion.examSection.startsWith('I.')) {
      const idx = mockBriefQuestions.findIndex((q) => q.id === activeQuestion.id);
      return `I.${idx + 1}（简答题）`;
    }
    const idx = mockDetailedQuestions.findIndex((q) => q.id === activeQuestion.id);
    return `II.${idx + 1}（论述题）`;
  }, [activeQuestion, mode, currentIndex, currentList.length, mockBriefQuestions, mockDetailedQuestions]);

  // Group topic questions by teacher for the right-hand 答题卡
  const topicNavigatorGroups = useMemo(() => {
    let runningNumber = 0;
    return TEACHERS.map((teacher) => {
      const items = filteredTopicQuestions
        .filter((q) => q.teacherId === teacher.id)
        .map((q) => {
          runningNumber += 1;
          return { question: q, num: runningNumber };
        });
      return { teacher, items };
    }).filter((g) => g.items.length > 0);
  }, [filteredTopicQuestions]);

  const topicCompletedCount = useMemo(
    () => filteredTopicQuestions.filter((q) => completedSet.has(q.id)).length,
    [filteredTopicQuestions, completedSet]
  );

  const mockMaxScore = useMemo(
    () => orderedMockQuestions.reduce((sum, q) => sum + q.suggestedScore, 0),
    [orderedMockQuestions]
  );
  const mockEarnedScore = useMemo(() => {
    return orderedMockQuestions.reduce((sum, q) => {
      const checked = new Set(checkedRubrics[q.id] ?? []);
      const qScore = q.rubric
        .filter((r) => checked.has(r.id))
        .reduce((s, r) => s + r.weight, 0);
      return sum + qScore;
    }, 0);
  }, [orderedMockQuestions, checkedRubrics]);

  const applyDefaultMock = () => {
    setMockPicks(DEFAULT_MOCK_PICKS);
  };

  const randomizeAllTeachersMock = () => {
    const next: Record<TeacherId, [string, string]> = { ...DEFAULT_MOCK_PICKS };
    for (const t of TEACHERS) {
      const pool = PRACTICE_QUESTIONS.filter((q) => q.teacherId === t.id);
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      if (shuffled.length >= 2) {
        next[t.id] = [shuffled[0].id, shuffled[1].id];
      }
    }
    setMockPicks(next);
  };

  const toggleTeacherPick = (teacherId: TeacherId, qId: string) => {
    setMockPicks((prev) => {
      const pair = prev[teacherId];
      if (pair.includes(qId)) return prev;
      return {
        ...prev,
        [teacherId]: [pair[1], qId],
      };
    });
  };

  const resetTopicFilters = () => {
    setSelectedTeacher('all');
    setSelectedImportance('all');
    setSelectedType('全部');
    setSelectedDifficulty('全部');
  };

  const getRubricScore = (q: PracticeQuestion) => {
    const checked = new Set(checkedRubrics[q.id] ?? []);
    return q.rubric
      .filter((r) => checked.has(r.id))
      .reduce((s, r) => s + r.weight, 0);
  };

  const selectQuestion = (questionId: string, closeSheet = false) => {
    setCurrentActiveId(questionId);
    if (closeSheet) {
      setMobileSheetOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderNavigatorContent = (isMobileSheet: boolean) => {
    if (!activeQuestion) return null;
    if (mode === 'topic') {
      return (
        <div className="space-y-3.5">
          {!isMobileSheet && (
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div>
                <h3 className="text-sm font-bold text-slate-900">题库答题卡</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  当前筛选 {filteredTopicQuestions.length} 题 · 已自评 {topicCompletedCount} 题
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-indigo-900 bg-indigo-50 px-2 py-1 rounded-lg">
                {filteredTopicQuestions.length > 0
                  ? `${Math.round((topicCompletedCount / filteredTopicQuestions.length) * 100)}%`
                  : '0%'}
              </span>
            </div>
          )}

          {/* Teacher-grouped numbered tiles */}
          <div className={`space-y-3 ${isMobileSheet ? '' : 'max-h-[54vh] overflow-y-auto pr-1'}`}>
            {topicNavigatorGroups.map(({ teacher, items }) => (
              <div key={teacher.id} className="space-y-1.5">
                <div className="text-[11px] font-bold text-slate-600 flex items-center justify-between">
                  <span>{teacher.nameZh}</span>
                  <span className="font-mono text-slate-400">{items.length}题</span>
                </div>
                <div className="grid grid-cols-5 gap-2 sm:gap-1.5">
                  {items.map(({ question: q, num }) => {
                    const isActive = q.id === activeQuestion.id;
                    const isDone = completedSet.has(q.id);
                    const hasDraft = (drafts[q.id] ?? '').trim().length > 0;
                    const dotCls = IMPORTANCE_META[q.importance].dotClass;

                    let btnCls =
                      q.importance === 'core'
                        ? 'bg-rose-50/70 text-slate-800 border-rose-200 hover:border-rose-400'
                        : q.importance === 'high'
                          ? 'bg-sky-50/70 text-slate-800 border-sky-200 hover:border-sky-400'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400';

                    if (isActive) {
                      btnCls =
                        'bg-[#1E3A5F] text-white border-[#1E3A5F] ring-2 ring-indigo-300 font-bold';
                    } else if (isDone) {
                      btnCls =
                        'bg-emerald-50 text-emerald-800 border-emerald-300 hover:border-emerald-500 font-semibold';
                    } else if (hasDraft) {
                      btnCls =
                        'bg-amber-50 text-amber-800 border-amber-300 hover:border-amber-500 font-semibold';
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => selectQuestion(q.id, isMobileSheet)}
                        title={`${q.promptZh} (${q.suggestedScore}分)`}
                        className={`relative h-10 sm:h-9 rounded-lg border text-xs font-mono transition-all cursor-pointer flex items-center justify-center ${btnCls}`}
                      >
                        <span>{num}</span>
                        <span
                          className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${
                            isActive ? 'bg-white' : dotCls
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="pt-2.5 border-t border-slate-100 flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-[#1E3A5F]" /> 当前题
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-emerald-100 border border-emerald-400" />{' '}
              已自评
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-amber-100 border border-amber-400" />{' '}
              有草稿
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> 核心必背
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-600" /> 课件高频
            </span>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-3.5">
        {!isMobileSheet && (
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">模拟卷 10 题答题卡</h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                总分 {mockMaxScore} 分 · 已自评 {mockEarnedScore} 分
              </p>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-slate-700 flex items-center justify-between">
              <span>I. 简答题 ({mockBriefQuestions.length} 题)</span>
              <span className="font-mono text-slate-500">
                {mockBriefQuestions.reduce((s, q) => s + q.suggestedScore, 0)}分
              </span>
            </div>
            <div className="space-y-1.5">
              {mockBriefQuestions.map((q, idx) => {
                const isActive = q.id === activeQuestion.id;
                const isDone = completedSet.has(q.id);
                const score = getRubricScore(q);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => selectQuestion(q.id, isMobileSheet)}
                    className={`w-full px-2.5 py-2.5 sm:py-2 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] shadow-xs'
                        : getImportanceCardClass(q.importance)
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono font-bold px-1.5 py-0.5 rounded text-[11px] shrink-0 ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-900 text-white'
                        }`}
                      >
                        I.{idx + 1}
                      </span>
                      <span className="truncate font-medium">
                        {teacherMap.get(q.teacherId)?.code} · {q.promptZh}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-mono shrink-0 ${
                        isActive
                          ? 'text-slate-100'
                          : isDone
                            ? 'text-emerald-700 font-semibold'
                            : 'text-slate-500'
                      }`}
                    >
                      {isDone ? `${score}/${q.suggestedScore}` : `${q.suggestedScore}分`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-indigo-900 flex items-center justify-between">
              <span>II. 论述题 ({mockDetailedQuestions.length} 题)</span>
              <span className="font-mono text-slate-500">
                {mockDetailedQuestions.reduce((s, q) => s + q.suggestedScore, 0)}分
              </span>
            </div>
            <div className="space-y-1.5">
              {mockDetailedQuestions.map((q, idx) => {
                const isActive = q.id === activeQuestion.id;
                const isDone = completedSet.has(q.id);
                const score = getRubricScore(q);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => selectQuestion(q.id, isMobileSheet)}
                    className={`w-full px-2.5 py-2.5 sm:py-2 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] shadow-xs'
                        : getImportanceCardClass(q.importance)
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono font-bold px-1.5 py-0.5 rounded text-[11px] shrink-0 ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-900 text-white'
                        }`}
                      >
                        II.{idx + 1}
                      </span>
                      <span className="truncate font-medium">
                        {teacherMap.get(q.teacherId)?.code} · {q.promptZh}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-mono shrink-0 ${
                        isActive
                          ? 'text-slate-100'
                          : isDone
                            ? 'text-emerald-700 font-semibold'
                            : 'text-slate-500'
                      }`}
                    >
                      {isDone ? `${score}/${q.suggestedScore}` : `${q.suggestedScore}分`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-3 sm:p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            type="button"
            onClick={() => setMode('topic')}
            className={`inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'topic'
                ? 'bg-[#1E3A5F] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            <ClipboardList className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">分专题题库 ({PRACTICE_QUESTIONS.length})</span>
            <span className="hidden sm:inline">分专题候选大题库（{PRACTICE_QUESTIONS.length} 题）</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('mock')}
            className={`inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'mock'
                ? 'bg-[#1E3A5F] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            <FileCheck2 className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">10题模拟组卷</span>
            <span className="hidden sm:inline">期末 10 题模拟组卷（5师各抽2题）</span>
          </button>
        </div>

        <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-medium self-start md:self-auto">
          全库已自评：{completedIds.length} / {PRACTICE_QUESTIONS.length} 题
        </span>
      </div>

      {/* Mode-Specific Top Bar */}
      {mode === 'topic' ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-3 sm:p-3.5 space-y-2.5 text-xs">
          {/* Mobile Quick Teacher Strip + Filter Toggle */}
          <div className="sm:hidden flex items-center gap-2">
            <div className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 min-w-0">
              <button
                type="button"
                onClick={() => setSelectedTeacher('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedTeacher === 'all'
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                全部 ({PRACTICE_QUESTIONS.length})
              </button>
              {TEACHERS.map((t) => {
                const count = PRACTICE_QUESTIONS.filter((q) => q.teacherId === t.id).length;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTeacher(t.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedTeacher === t.id
                        ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {t.code} ({count})
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                mobileFiltersOpen || activeFilterCount > 0
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>筛选{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>
          </div>

          <div className="hidden sm:flex flex-wrap items-center gap-1.5">
            <span className="text-slate-500 font-medium mr-1">教师：</span>
            <button
              type="button"
              onClick={() => setSelectedTeacher('all')}
              className={`px-2.5 py-0.5 rounded-md border cursor-pointer ${
                selectedTeacher === 'all'
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              全部 ({PRACTICE_QUESTIONS.length})
            </button>
            {TEACHERS.map((t) => {
              const count = PRACTICE_QUESTIONS.filter((q) => q.teacherId === t.id).length;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTeacher(t.id)}
                  className={`px-2.5 py-0.5 rounded-md border cursor-pointer ${
                    selectedTeacher === t.id
                      ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {t.code} ({count})
                </button>
              );
            })}
          </div>

          <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} sm:block space-y-2.5`}>
            <ImportanceLegendBar
              selectedTier={selectedImportance}
              onSelectTier={setSelectedImportance}
            />

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-slate-500 font-medium mr-1">题型：</span>
                {EXAM_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedType(t)}
                    className={`px-2.5 sm:px-2 py-1 sm:py-0.5 rounded-md border cursor-pointer ${
                      selectedType === t
                        ? 'bg-indigo-900 text-white border-indigo-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <span className="text-slate-500 font-medium mr-1">难度：</span>
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDifficulty(d)}
                    className={`px-2.5 sm:px-2 py-1 sm:py-0.5 rounded-md border cursor-pointer ${
                      selectedDifficulty === d
                        ? 'bg-slate-800 text-white border-slate-800'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-indigo-200/80 shadow-xs p-4 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 font-academic">
                《外国语言学理论》期末 10 题模拟组卷（5 位教师范围内各抽 2 题）
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                每位教师基于所授课件命制多道候选大题，最终由组卷老师从每人范围内选取 2 题入卷。使用右侧答题卡或底部按钮切换试题。
              </p>
            </div>

            <div className="px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-center shrink-0">
              <div className="text-[11px] text-indigo-700 font-medium">当前试卷自评得分</div>
              <div className="text-lg font-bold text-indigo-950 font-mono">
                {mockEarnedScore} / {mockMaxScore} 分
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={applyDefaultMock}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" />
              <span>考纲核心默认组卷 (100分)</span>
            </button>

            <button
              type="button"
              onClick={randomizeAllTeachersMock}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1E3A5F] hover:bg-indigo-900 text-white text-xs font-medium cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>全卷随机重抽（5师各抽2题）</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCustomPicker((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{showCustomPicker ? '收起各师抽题面板' : '自选各师 2 题'}</span>
            </button>
          </div>

          {showCustomPicker && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="text-xs font-semibold text-slate-700">
                每位教师各自保留 2 道入选试题，点击卡片可替换该教师的入选题目：
              </div>
              <div className="space-y-3">
                {TEACHERS.map((t) => {
                  const pool = PRACTICE_QUESTIONS.filter((q) => q.teacherId === t.id);
                  const picked = mockPicks[t.id];
                  return (
                    <div key={t.id} className="space-y-1.5">
                      <div className="text-xs font-bold text-slate-800">
                        {t.nameZh}（已选 {picked.join(' + ')}）
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {pool.map((q) => {
                          const selected = picked.includes(q.id);
                          return (
                            <button
                              key={q.id}
                              type="button"
                              onClick={() => toggleTeacherPick(t.id, q.id)}
                              className={`text-left px-2.5 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-indigo-900 text-white border-indigo-900'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 font-semibold">
                                <span>
                                  {q.id} · {branchMap.get(q.branchId)?.nameZh}
                                </span>
                                <span>{q.suggestedScore}分</span>
                              </div>
                              <div className="truncate opacity-85 mt-0.5">{q.promptZh}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Classic 2-Column Question Bank Workspace */}
      {!activeQuestion ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
          <p className="text-sm text-slate-600">没有符合当前筛选条件的题目。</p>
          <button
            type="button"
            onClick={resetTopicFilters}
            className="px-4 py-2 rounded-xl bg-[#1E3A5F] text-white text-xs font-medium cursor-pointer"
          >
            重置全部筛选
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
          {/* Mobile Progress & Answer Sheet Trigger Bar */}
          <div className="lg:hidden bg-white rounded-2xl border border-slate-200/90 shadow-xs px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 font-mono">
                {activeLabel}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                {mode === 'topic'
                  ? `当前筛选已自评 ${topicCompletedCount} / ${filteredTopicQuestions.length} 题`
                  : `模拟卷自评 ${mockEarnedScore} / ${mockMaxScore} 分`}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-semibold shrink-0 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>打开答题卡</span>
            </button>
          </div>

          {/* Left Column: Active Question Workspace */}
          <div className="lg:col-span-8 min-w-0">
            <ActiveQuestionCard
              indexLabel={activeLabel}
              question={activeQuestion}
              teacherCode={teacherMap.get(activeQuestion.teacherId)?.code ?? ''}
              branchName={branchMap.get(activeQuestion.branchId)?.nameZh ?? ''}
              draft={drafts[activeQuestion.id] ?? ''}
              checkedRubricIds={checkedRubrics[activeQuestion.id] ?? []}
              isCompleted={completedSet.has(activeQuestion.id)}
              onSaveDraft={(txt) => onSaveDraft(activeQuestion.id, txt)}
              onToggleRubricItem={(rid) => onToggleRubricItem(activeQuestion.id, rid)}
              onMarkCompleted={(val) => onMarkCompleted(activeQuestion.id, val)}
              onJumpToKnowledge={onJumpToKnowledge}
              onOpenMobileSheet={() => setMobileSheetOpen(true)}
              hasPrev={currentIndex > 0}
              hasNext={currentIndex >= 0 && currentIndex < currentList.length - 1}
              onPrev={() => {
                if (currentIndex > 0) {
                  setCurrentActiveId(currentList[currentIndex - 1].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              onNext={() => {
                if (currentIndex >= 0 && currentIndex < currentList.length - 1) {
                  setCurrentActiveId(currentList[currentIndex + 1].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            />
          </div>

          {/* Right Column: Desktop Sticky Answer Sheet (答题卡) */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-20 space-y-3.5">
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4">
              {renderNavigatorContent(false)}
            </div>
          </aside>

          {/* Mobile Slide-Up Bottom Sheet 答题卡 Drawer */}
          {mobileSheetOpen && (
            <div
              className="fixed inset-0 z-50 lg:hidden bg-slate-900/50 backdrop-blur-xs flex items-end"
              onClick={() => setMobileSheetOpen(false)}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label="答题卡"
                className="w-full max-h-[78vh] flex flex-col bg-white rounded-t-3xl shadow-2xl overflow-hidden pb-[env(safe-area-inset-bottom)]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between gap-2 bg-slate-50/90 shrink-0">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {mode === 'topic' ? '题库答题卡' : '模拟卷 10 题答题卡'}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {mode === 'topic'
                        ? `当前筛选 ${filteredTopicQuestions.length} 题 · 已自评 ${topicCompletedCount} 题`
                        : `总分 ${mockMaxScore} 分 · 已自评 ${mockEarnedScore} 分`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileSheetOpen(false)}
                    className="p-2 rounded-xl text-slate-500 hover:bg-slate-200/70 cursor-pointer"
                    aria-label="关闭答题卡"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="overflow-y-auto p-4">
                  {renderNavigatorContent(true)}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface ActiveQuestionCardProps {
  indexLabel: string;
  question: PracticeQuestion;
  teacherCode: string;
  branchName: string;
  draft: string;
  checkedRubricIds: string[];
  isCompleted: boolean;
  onSaveDraft: (text: string) => void;
  onToggleRubricItem: (rubricId: string) => void;
  onMarkCompleted: (completed: boolean) => void;
  onJumpToKnowledge: (knowledgeId: string) => void;
  onOpenMobileSheet: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

const ActiveQuestionCard: React.FC<ActiveQuestionCardProps> = ({
  indexLabel,
  question,
  teacherCode,
  branchName,
  draft,
  checkedRubricIds,
  isCompleted,
  onSaveDraft,
  onToggleRubricItem,
  onMarkCompleted,
  onJumpToKnowledge,
  onOpenMobileSheet,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
}) => {
  const [showAnswer, setShowAnswer] = useState(false);
  const [showKeywordChain, setShowKeywordChain] = useState(false);

  useEffect(() => {
    setShowAnswer(false);
    setShowKeywordChain(false);
  }, [question.id]);

  const enWords = useMemo(() => countEnglishWords(draft), [draft]);
  const zhChars = useMemo(() => countCjkChars(draft), [draft]);
  const modelEnWords = useMemo(
    () => countEnglishWords(question.modelAnswerEn),
    [question.modelAnswerEn]
  );

  const checkedSet = useMemo(() => new Set(checkedRubricIds), [checkedRubricIds]);
  const selfScore = useMemo(
    () =>
      question.rubric
        .filter((r) => checkedSet.has(r.id))
        .reduce((s, r) => s + r.weight, 0),
    [question.rubric, checkedSet]
  );

  const wordStatus = useMemo(() => {
    if (!question.wordTarget) return null;
    if (enWords === 0) {
      return { label: question.wordTarget.label, cls: 'bg-slate-100 text-slate-600' };
    }
    if (enWords < question.wordTarget.min) {
      return {
        label: `当前 ${enWords} 词（偏少，建议 ${question.wordTarget.min}–${question.wordTarget.max} 词）`,
        cls: 'bg-amber-100 text-amber-800',
      };
    }
    if (enWords > question.wordTarget.max) {
      return {
        label: `当前 ${enWords} 词（略超，注意精简至 ~150 词）`,
        cls: 'bg-rose-100 text-rose-800',
      };
    }
    return {
      label: `当前 ${enWords} 词（符合约 150 词篇幅）`,
      cls: 'bg-emerald-100 text-emerald-800',
    };
  }, [question.wordTarget, enWords]);

  return (
    <article
      className={`rounded-2xl border shadow-xs overflow-hidden ${getImportanceCardClass(question.importance)}`}
    >
      {/* Question Header */}
      <div className="px-3.5 py-3 sm:px-5 sm:py-3.5 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white font-bold font-mono">
            {indexLabel}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white/90 border border-slate-200 text-slate-800 font-semibold">
            {teacherCode} · {branchName}
          </span>
          <ImportanceBadge tier={question.importance} sourceLabel={question.sourceLabel} />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {question.questionTypes.map((et) => (
            <ExamTypeBadge key={et} type={et} />
          ))}
          <DifficultyBadge level={question.difficulty} />
          <span className="px-2 py-0.5 rounded bg-slate-800 text-white text-xs font-mono font-semibold">
            {question.suggestedScore}分
          </span>
        </div>
      </div>

      {/* Question Body */}
      <div className="bg-white/95 p-3.5 sm:p-5 space-y-4">
        <div className="space-y-2">
          <p className="text-base sm:text-lg font-academic text-slate-900 font-semibold leading-relaxed whitespace-pre-line">
            {question.promptEn}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
            （{question.promptZh}）
          </p>
        </div>

        <CitationList citations={question.citations} compact />

        {/* Draft Box */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-700">在线作答区：</span>
            <div className="flex flex-wrap items-center gap-2">
              {wordStatus ? (
                <span className={`px-2 py-0.5 rounded font-medium ${wordStatus.cls}`}>
                  {wordStatus.label}
                </span>
              ) : (
                <span className="text-slate-500 font-mono">
                  英文 {enWords} 词 · 中文 {zhChars} 字
                </span>
              )}
              {draft.length > 0 && (
                <button
                  type="button"
                  onClick={() => onSaveDraft('')}
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  清空
                </button>
              )}
            </div>
          </div>

          <textarea
            rows={5}
            value={draft}
            onChange={(e) => onSaveDraft(e.target.value)}
            placeholder={
              question.wordTarget
                ? '在此键入约 150 词英文短文（实时统计词数）…'
                : '在此输入你的英文或双语答题要点草稿，随后点击下方查看参考答案与采分点进行自评…'
            }
            className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white text-base sm:text-sm text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
          />
        </div>

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setShowAnswer((v) => !v)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl bg-[#1E3A5F] hover:bg-indigo-900 text-white text-xs font-semibold cursor-pointer"
            >
              {showAnswer ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  <span>收起参考答案与采分点</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  <span>查看参考答案与采分点</span>
                </>
              )}
            </button>

            {question.relatedKnowledgeIds.map((kid, idx) => (
              <button
                key={kid}
                type="button"
                onClick={() => onJumpToKnowledge(kid)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 text-slate-700 hover:text-indigo-800 text-xs font-medium cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  回看对应知识点{question.relatedKnowledgeIds.length > 1 ? ` #${idx + 1}` : ''}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onMarkCompleted(!isCompleted)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
              isCompleted
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>{isCompleted ? `已自评完成 (${selfScore}/${question.suggestedScore})` : '标记为已练'}</span>
          </button>
        </div>

        {/* Collapsible Model Answer & Rubric */}
        {showAnswer && (
          <div className="pt-3 border-t border-slate-200 space-y-4">
            {/* Dedicated Collapsible Keyword-Chain Quick-Recall Answer */}
            {question.keywordChain.length > 0 && (
              <div className="rounded-xl bg-amber-50/75 border border-amber-200/90 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowKeywordChain((v) => !v)}
                  aria-expanded={showKeywordChain}
                  className="w-full px-4 py-3 text-left flex flex-wrap items-center justify-between gap-2 hover:bg-amber-100/50 transition-colors cursor-pointer"
                >
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-950">
                      <Link2 className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                      <span>关键词串连速记版 (Keyword-Chain Answer)</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-amber-100/90 text-amber-900 text-[11px] font-medium">
                      踩分关键词逻辑链 · {question.keywordChain.length} 步
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 shrink-0">
                    <span>{showKeywordChain ? '收起' : '展开'}</span>
                    {showKeywordChain ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {showKeywordChain && (
                  <div className="px-4 pb-4 pt-2.5 space-y-2 border-t border-amber-200/70">
                    {question.keywordChain.map((step, sIdx) => (
                      <div
                        key={`${question.id}-kc-${sIdx}`}
                        className="rounded-lg bg-white/90 border border-amber-200/75 px-3 py-2.5 space-y-1 min-w-0"
                      >
                        <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[11px] font-bold">
                          {step.label}
                        </span>
                        <p className="text-sm text-slate-900 font-academic leading-relaxed break-words">
                          {step.keywordsEn.split(' → ').map((part, pIdx, arr) => (
                            <React.Fragment key={pIdx}>
                              <span>{part}</span>
                              {pIdx < arr.length - 1 && (
                                <span className="text-amber-700 font-bold mx-1">→</span>
                              )}
                            </React.Fragment>
                          ))}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed break-words">
                          {step.logicZh}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-3.5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-indigo-900">
                    参考英文答案 (Model English Answer)
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {modelEnWords} words
                  </span>
                </div>
                <p className="text-sm text-slate-800 font-academic leading-relaxed whitespace-pre-line">
                  {question.modelAnswerEn}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-indigo-50/40 border border-indigo-100">
                <div className="text-xs font-bold text-indigo-950 mb-1.5">
                  参考中文精析 (Chinese Reference)
                </div>
                <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                  {question.modelAnswerZh}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-950">
                  采分点自评清单（勾选你答出的得分点）
                </span>
                <span className="text-xs font-mono font-bold text-emerald-800">
                  自评得分：{selfScore} / {question.suggestedScore} 分
                </span>
              </div>
              <div className="space-y-1.5">
                {question.rubric.map((r) => {
                  const checked = checkedSet.has(r.id);
                  return (
                    <label
                      key={r.id}
                      className="flex items-start gap-2.5 p-2.5 sm:p-2 rounded-lg bg-white/90 border border-emerald-100 hover:border-emerald-300 cursor-pointer text-xs sm:text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleRubricItem(r.id)}
                        className="mt-0.5 rounded border-emerald-400 text-emerald-700 focus:ring-emerald-500"
                      />
                      <span className="flex-1 text-slate-800">{r.point}</span>
                      <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono text-xs font-semibold shrink-0">
                        +{r.weight}分
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-rose-50/70 border border-rose-200/80 text-xs sm:text-sm text-rose-950">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="font-semibold">易错避坑提醒：</strong>
                {question.pitfalls}
              </p>
            </div>
          </div>
        )}

        {/* Bottom Prev / Sheet / Next Bar */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            className="inline-flex items-center gap-1 px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-xl border border-slate-200 bg-white hover:border-slate-300 text-xs font-semibold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>上一题</span>
          </button>

          <button
            type="button"
            onClick={onOpenMobileSheet}
            className="lg:hidden inline-flex items-center gap-1 px-3 py-2.5 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-900 text-xs font-semibold cursor-pointer"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>答题卡</span>
          </button>

          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            className="inline-flex items-center gap-1 px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-xl bg-[#1E3A5F] hover:bg-indigo-900 text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>下一题</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
};
