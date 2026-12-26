import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Circle,
  Lightbulb,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { KNOWLEDGE_POINTS } from '../data/knowledgeIndex';
import { BRANCHES, TEACHERS } from '../data/metadata';
import type {
  DifficultyLevel,
  ExamQuestionType,
  ImportanceTier,
  KnowledgePoint,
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

interface KnowledgeReviewModuleProps {
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onJumpToQuestion: (questionId: string) => void;
  focusedKnowledgeId: string | null;
  onClearFocusedKnowledge: () => void;
}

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

const INITIAL_TEACHERS_OPEN: Record<TeacherId, boolean> = {
  't1-phonetics': true,
  't2-comparative': true,
  't3-computational': true,
  't4-sla': true,
  't5-chu': true,
};

export const KnowledgeReviewModule: React.FC<KnowledgeReviewModuleProps> = ({
  masteredIds,
  onToggleMastered,
  onJumpToQuestion,
  focusedKnowledgeId,
  onClearFocusedKnowledge,
}) => {
  const [selectedTeacher, setSelectedTeacher] = useState<'all' | TeacherId>('all');
  const [selectedImportance, setSelectedImportance] = useState<'all' | ImportanceTier>('all');
  const [selectedType, setSelectedType] = useState<'全部' | ExamQuestionType>('全部');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'全部' | DifficultyLevel>('全部');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [langMode, setLangMode] = useState<'bilingual' | 'en' | 'zh'>('bilingual');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Outer list (teachers) open by default; inner list (topics) collapsed by default
  const [expandedTeachers, setExpandedTeachers] =
    useState<Record<TeacherId, boolean>>(INITIAL_TEACHERS_OPEN);
  const [expandedPointIds, setExpandedPointIds] = useState<string[]>([]);

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const expandedPointSet = useMemo(() => new Set(expandedPointIds), [expandedPointIds]);
  const t5Branches = useMemo(
    () => BRANCHES.filter((b) => b.teacherId === 't5-chu'),
    []
  );
  const activeFilterCount =
    (selectedImportance !== 'all' ? 1 : 0) +
    (selectedType !== '全部' ? 1 : 0) +
    (selectedDifficulty !== '全部' ? 1 : 0) +
    (onlyUnmastered ? 1 : 0);

  useEffect(() => {
    if (!focusedKnowledgeId) return;
    const kp = KNOWLEDGE_POINTS.find((k) => k.id === focusedKnowledgeId);
    if (kp) {
      setSelectedTeacher('all');
      setSelectedImportance('all');
      setSelectedType('全部');
      setSelectedDifficulty('全部');
      setOnlyUnmastered(false);
      setSearchQuery('');
      setExpandedTeachers((prev) => ({ ...prev, [kp.teacherId]: true }));
      setExpandedPointIds((prev) => (prev.includes(kp.id) ? prev : [...prev, kp.id]));
      window.setTimeout(() => {
        const el = document.getElementById(`kp-row-${kp.id}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
    onClearFocusedKnowledge();
  }, [focusedKnowledgeId, onClearFocusedKnowledge]);

  const filteredPoints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KNOWLEDGE_POINTS.filter((kp) => {
      if (selectedTeacher !== 'all' && kp.teacherId !== selectedTeacher) return false;
      if (selectedImportance !== 'all' && kp.importance !== selectedImportance) return false;
      if (selectedType !== '全部' && !kp.examTypes.includes(selectedType)) return false;
      if (selectedDifficulty !== '全部' && kp.difficulty !== selectedDifficulty) return false;
      if (onlyUnmastered && masteredSet.has(kp.id)) return false;
      if (q) {
        const haystack = [
          kp.titleEn,
          kp.titleZh,
          kp.oneLiner,
          kp.examStrategy,
          ...kp.citations.map((c) => `${c.file} ${c.slides}`),
          ...kp.pptCore.map((s) => `${s.heading} ${s.en} ${s.zh}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    selectedTeacher,
    selectedImportance,
    selectedType,
    selectedDifficulty,
    onlyUnmastered,
    searchQuery,
    masteredSet,
  ]);

  const groupedByTeacher = useMemo(() => {
    return TEACHERS.map((teacher) => {
      const items = filteredPoints.filter((kp) => kp.teacherId === teacher.id);
      const totalForTeacher = KNOWLEDGE_POINTS.filter((kp) => kp.teacherId === teacher.id);
      const masteredCount = totalForTeacher.filter((kp) => masteredSet.has(kp.id)).length;
      return {
        teacher,
        items,
        totalCount: totalForTeacher.length,
        masteredCount,
      };
    }).filter((g) => g.items.length > 0);
  }, [filteredPoints, masteredSet]);

  const toggleTeacher = (id: TeacherId) => {
    setExpandedTeachers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const togglePoint = (id: string) => {
    setExpandedPointIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAllVisible = () => {
    const nextTeachers = { ...expandedTeachers };
    for (const g of groupedByTeacher) {
      nextTeachers[g.teacher.id] = true;
    }
    setExpandedTeachers(nextTeachers);
    setExpandedPointIds(filteredPoints.map((kp) => kp.id));
  };

  const collapseAllPoints = () => {
    setExpandedPointIds([]);
  };

  const resetFilters = () => {
    setSelectedTeacher('all');
    setSelectedImportance('all');
    setSelectedType('全部');
    setSelectedDifficulty('全部');
    setOnlyUnmastered(false);
    setSearchQuery('');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Compact Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-3 sm:p-3.5 space-y-2.5">
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索知识点、术语或课件名（如 [i]、*pater、monadic）…"
              className="w-full pl-9 pr-3 py-2 sm:py-1.5 text-base sm:text-sm rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {([
                ['bilingual', '双语'],
                ['en', '仅英文'],
                ['zh', '仅中文'],
              ] as const).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLangMode(mode)}
                  className={`px-2.5 sm:px-2 py-1 sm:py-0.5 rounded-lg text-xs font-medium cursor-pointer ${
                    langMode === mode
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className={`sm:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                mobileFiltersOpen || activeFilterCount > 0
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>筛选{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>

            <label className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
              <input
                type="checkbox"
                checked={onlyUnmastered}
                onChange={(e) => setOnlyUnmastered(e.target.checked)}
                className="rounded border-slate-300 text-indigo-700 focus:ring-indigo-500"
              />
              仅看未掌握
            </label>
          </div>
        </div>

        {/* Mobile Quick Teacher Pill Strip */}
        <div className="sm:hidden flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedTeacher('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer ${
              selectedTeacher === 'all'
                ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                : 'bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            全部教师
          </button>
          {TEACHERS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setSelectedTeacher(t.id);
                setExpandedTeachers((prev) => ({ ...prev, [t.id]: true }));
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer ${
                selectedTeacher === t.id
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {t.code}
            </button>
          ))}
        </div>

        {/* Detailed Filters (always visible on desktop, collapsible on mobile) */}
        <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} sm:block space-y-2.5 pt-1 sm:pt-0`}>
          <label className="sm:hidden inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
            <input
              type="checkbox"
              checked={onlyUnmastered}
              onChange={(e) => setOnlyUnmastered(e.target.checked)}
              className="rounded border-slate-300 text-indigo-700 focus:ring-indigo-500"
            />
            仅看未掌握考点
          </label>

          <ImportanceLegendBar
            selectedTier={selectedImportance}
            onSelectTier={setSelectedImportance}
          />

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 border-t border-slate-100 text-xs">
            <div className="hidden sm:flex flex-wrap items-center gap-1">
              <span className="text-slate-500 mr-1">教师:</span>
              <button
                type="button"
                onClick={() => setSelectedTeacher('all')}
                className={`px-2 py-0.5 rounded-md border cursor-pointer ${
                  selectedTeacher === 'all'
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                全部
              </button>
              {TEACHERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedTeacher(t.id);
                    setExpandedTeachers((prev) => ({ ...prev, [t.id]: true }));
                  }}
                  className={`px-2 py-0.5 rounded-md border cursor-pointer ${
                    selectedTeacher === t.id
                      ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {t.code}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              <span className="text-slate-500 mr-1">题型:</span>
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
              <span className="text-slate-500 mr-1">难度:</span>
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

      {/* Status & Batch Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
        <span>
          共显示 <strong className="text-slate-800">{filteredPoints.length}</strong> 个考点（点击任意考点标题下滑展开详情，再次点击收起）
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={expandAllVisible}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:border-slate-300 text-slate-700 cursor-pointer"
          >
            <ChevronsUpDown className="w-3.5 h-3.5" />
            <span>全部展开考点</span>
          </button>
          <button
            type="button"
            onClick={collapseAllPoints}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:border-slate-300 text-slate-700 cursor-pointer"
          >
            <ChevronsDownUp className="w-3.5 h-3.5" />
            <span>全部收起考点</span>
          </button>
        </div>
      </div>

      {/* Outer Teacher Accordion List */}
      {groupedByTeacher.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
          <p className="text-sm text-slate-600">没有符合当前筛选条件的考点。</p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-[#1E3A5F] text-white text-xs font-medium cursor-pointer"
          >
            重置全部筛选
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {groupedByTeacher.map(({ teacher, items, totalCount, masteredCount }) => {
            const teacherOpen = expandedTeachers[teacher.id] ?? true;

            return (
              <section
                key={teacher.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden"
              >
                {/* Outer Teacher Row */}
                <button
                  type="button"
                  aria-expanded={teacherOpen}
                  onClick={() => toggleTeacher(teacher.id)}
                  className="w-full px-3.5 sm:px-5 py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 bg-slate-50/90 hover:bg-slate-100/80 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                    <ChevronDown
                      className={`w-5 h-5 text-slate-600 shrink-0 mt-0.5 sm:mt-0 transition-transform duration-200 ${
                        teacherOpen ? 'rotate-0' : '-rotate-90'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-md text-xs font-bold ${teacher.badgeClass}`}
                        >
                          {teacher.code}
                        </span>
                        <h2 className="text-sm sm:text-base font-bold text-slate-900">
                          {teacher.nameZh.includes('·')
                            ? teacher.nameZh.split('·').slice(1).join('·').trim()
                            : teacher.nameZh}
                        </h2>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{teacher.examRule}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 text-xs font-mono pl-7 sm:pl-0">
                    <span
                      className={`px-2 py-0.5 rounded-md font-semibold ${
                        masteredCount === totalCount
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200/80 text-slate-700'
                      }`}
                    >
                      掌握 {masteredCount}/{totalCount}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600">
                      {items.length} 项
                    </span>
                  </div>
                </button>

                {/* Smooth Slide-Down Outer Body (Inner Knowledge Rows) */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    teacherOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-3 sm:p-4 space-y-2.5 border-t border-slate-200/80 bg-slate-50/30">
                      {teacher.id === 't5-chu' ? (
                        t5Branches.map((branch) => {
                          const branchItems = items.filter((k) => k.branchId === branch.id);
                          if (branchItems.length === 0) return null;
                          return (
                            <div key={branch.id} className="space-y-2">
                              <div className="flex items-center gap-2 px-1 pt-1">
                                <span className="text-xs font-bold text-indigo-900">
                                  {branch.nameZh}
                                </span>
                                <span className="text-[11px] text-slate-400 font-academic">
                                  {branch.nameEn}
                                </span>
                                <div className="flex-1 h-px bg-slate-200/80" />
                              </div>
                              <div className="space-y-2">
                                {branchItems.map((kp) => (
                                  <KnowledgeAccordionRow
                                    key={kp.id}
                                    kp={kp}
                                    isOpen={expandedPointSet.has(kp.id)}
                                    isMastered={masteredSet.has(kp.id)}
                                    langMode={langMode}
                                    onToggle={() => togglePoint(kp.id)}
                                    onToggleMastered={() => onToggleMastered(kp.id)}
                                    onJumpToQuestion={onJumpToQuestion}
                                  />
                                ))}
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        items.map((kp) => (
                          <KnowledgeAccordionRow
                            key={kp.id}
                            kp={kp}
                            isOpen={expandedPointSet.has(kp.id)}
                            isMastered={masteredSet.has(kp.id)}
                            langMode={langMode}
                            onToggle={() => togglePoint(kp.id)}
                            onToggleMastered={() => onToggleMastered(kp.id)}
                            onJumpToQuestion={onJumpToQuestion}
                          />
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface KnowledgeAccordionRowProps {
  kp: KnowledgePoint;
  isOpen: boolean;
  isMastered: boolean;
  langMode: 'bilingual' | 'en' | 'zh';
  onToggle: () => void;
  onToggleMastered: () => void;
  onJumpToQuestion: (questionId: string) => void;
}

const KnowledgeAccordionRow: React.FC<KnowledgeAccordionRowProps> = ({
  kp,
  isOpen,
  isMastered,
  langMode,
  onToggle,
  onToggleMastered,
  onJumpToQuestion,
}) => {
  return (
    <div
      id={`kp-row-${kp.id}`}
      className={`rounded-xl border transition-colors scroll-mt-24 overflow-hidden ${getImportanceCardClass(kp.importance)}`}
    >
      {/* Collapsed Title Bar (click to slide open/close) */}
      <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-3.5 sm:py-2.5 min-h-[48px]">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={onToggle}
          className="flex-1 flex items-start sm:items-center gap-2 sm:gap-2.5 text-left min-w-0 cursor-pointer"
        >
          <ChevronRight
            className={`w-4 h-4 text-slate-600 shrink-0 mt-1 sm:mt-0 transition-transform duration-200 ${
              isOpen ? 'rotate-90 text-indigo-800' : ''
            }`}
          />

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <ImportanceBadge tier={kp.importance} sourceLabel={kp.sourceLabel} />
              <span className="text-sm font-bold text-slate-900 break-words">{kp.titleZh}</span>
            </div>
            <div className="text-xs font-academic italic text-slate-600 line-clamp-2 sm:truncate break-words mt-0.5">
              {kp.titleEn}
            </div>
          </div>
        </button>

        <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
          <div className="hidden sm:flex items-center gap-1">
            {kp.examTypes.map((et) => (
              <ExamTypeBadge key={et} type={et} />
            ))}
            <DifficultyBadge level={kp.difficulty} />
          </div>

          <button
            type="button"
            onClick={onToggleMastered}
            title={isMastered ? '取消掌握标记' : '标记为已掌握'}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
              isMastered
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-white/90 text-slate-600 border-slate-200 hover:border-indigo-300'
            }`}
          >
            {isMastered ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>已掌握</span>
              </>
            ) : (
              <>
                <Circle className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden md:inline">掌握</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Smooth Slide-Down Content Panel */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-slate-200/80 bg-white/95 p-3 sm:p-4 space-y-3.5">
            {/* Mobile badges */}
            <div className="flex sm:hidden flex-wrap items-center gap-1">
              {kp.examTypes.map((et) => (
                <ExamTypeBadge key={et} type={et} />
              ))}
              <DifficultyBadge level={kp.difficulty} />
            </div>

            {/* PPT Citations */}
            <CitationList citations={kp.citations} compact />

            {/* Paired Bilingual PPT Core */}
            <div className="space-y-2.5">
              {kp.pptCore.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200/90 bg-white p-3.5 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      {item.heading}
                    </h4>
                    {item.slideRef && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {item.slideRef}
                      </span>
                    )}
                  </div>

                  {langMode !== 'zh' && (
                    <p className="text-sm text-slate-800 font-academic leading-relaxed break-words bg-slate-50/90 px-3 py-2 rounded-lg border border-slate-100">
                      {item.en}
                    </p>
                  )}

                  {langMode !== 'en' && (
                    <p className="text-sm text-slate-700 leading-relaxed break-words px-0.5">
                      {item.zh}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Comparison Table */}
            {kp.comparisonTable && (
              <div>
                <div className="sm:hidden text-[11px] text-slate-400 text-right mb-1">
                  ← 左右滑动查看完整对比表 →
                </div>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-[460px] sm:min-w-0 text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                      {kp.comparisonTable.headers.map((h, i) => (
                        <th key={i} className="py-2 px-3 font-semibold whitespace-pre-line">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {kp.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/70 align-top">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2 px-3 whitespace-pre-line ${
                              cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-700'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </div>
            )}

            {/* Supplement */}
            {kp.supplement && kp.supplement.length > 0 && (
              <div className="space-y-2">
                {kp.supplement.map((sup, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/80 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="text-xs sm:text-sm font-bold text-amber-950">
                        {sup.heading}
                      </h5>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-medium shrink-0">
                        考纲答题拓展
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">
                      {sup.content}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Exam Strategy + Jump */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1">
              <div className="flex items-start gap-2 text-xs sm:text-sm text-indigo-950 bg-indigo-50/70 border border-indigo-200/80 rounded-xl px-3.5 py-2 flex-1">
                <Lightbulb className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong className="font-semibold">答题要点与避坑：</strong>
                  {kp.examStrategy}
                </p>
              </div>

              {kp.relatedQuestionIds.length > 0 && (
                <div className="flex flex-wrap gap-1.5 shrink-0 w-full sm:w-auto">
                  {kp.relatedQuestionIds.map((qid, idx) => (
                    <button
                      key={qid}
                      type="button"
                      onClick={() => onJumpToQuestion(qid)}
                      className="inline-flex items-center justify-center gap-1 w-full sm:w-auto px-3 py-2.5 sm:py-2 rounded-xl bg-[#1E3A5F] hover:bg-indigo-900 text-white text-xs font-semibold cursor-pointer"
                    >
                      <span>
                        去做对应模拟题{kp.relatedQuestionIds.length > 1 ? ` #${idx + 1}` : ''}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
