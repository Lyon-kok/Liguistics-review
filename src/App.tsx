import { useEffect, useState } from 'react';
import { BookOpen, ClipboardCheck, FolderGit2, GraduationCap } from 'lucide-react';
import { KnowledgeReviewModule } from './components/KnowledgeReviewModule';
import { PptMapModal } from './components/PptMapModal';
import { QaPracticeModule } from './components/QaPracticeModule';
import { KNOWLEDGE_POINTS } from './data/knowledgeIndex';
import { PRACTICE_QUESTIONS } from './data/questions';
import type { ReviewProgressState } from './types';

type ActiveModule = 'knowledge' | 'practice';

const STORAGE_KEY = 'linguistics_review_v1';

const INITIAL_STATE: ReviewProgressState = {
  masteredKnowledgeIds: [],
  questionDrafts: {},
  checkedRubrics: {},
  completedQuestionIds: [],
};

function loadProgress(): ReviewProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<ReviewProgressState>;
    return {
      masteredKnowledgeIds: Array.isArray(parsed.masteredKnowledgeIds)
        ? parsed.masteredKnowledgeIds
        : [],
      questionDrafts:
        parsed.questionDrafts && typeof parsed.questionDrafts === 'object'
          ? parsed.questionDrafts
          : {},
      checkedRubrics:
        parsed.checkedRubrics && typeof parsed.checkedRubrics === 'object'
          ? parsed.checkedRubrics
          : {},
      completedQuestionIds: Array.isArray(parsed.completedQuestionIds)
        ? parsed.completedQuestionIds
        : [],
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function App() {
  const [activeModule, setActiveModule] = useState<ActiveModule>('knowledge');
  const [progress, setProgress] = useState<ReviewProgressState>(loadProgress);
  const [showPptModal, setShowPptModal] = useState(false);
  const [focusedKnowledgeId, setFocusedKnowledgeId] = useState<string | null>(null);
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleMastered = (id: string) => {
    setProgress((prev) => {
      const exists = prev.masteredKnowledgeIds.includes(id);
      return {
        ...prev,
        masteredKnowledgeIds: exists
          ? prev.masteredKnowledgeIds.filter((item) => item !== id)
          : [...prev.masteredKnowledgeIds, id],
      };
    });
  };

  const saveDraft = (questionId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      questionDrafts: {
        ...prev.questionDrafts,
        [questionId]: text,
      },
    }));
  };

  const toggleRubricItem = (questionId: string, rubricId: string) => {
    setProgress((prev) => {
      const current = prev.checkedRubrics[questionId] ?? [];
      const exists = current.includes(rubricId);
      const next = exists
        ? current.filter((id) => id !== rubricId)
        : [...current, rubricId];
      const nextCompleted =
        next.length > 0 && !prev.completedQuestionIds.includes(questionId)
          ? [...prev.completedQuestionIds, questionId]
          : prev.completedQuestionIds;
      return {
        ...prev,
        checkedRubrics: {
          ...prev.checkedRubrics,
          [questionId]: next,
        },
        completedQuestionIds: nextCompleted,
      };
    });
  };

  const markCompleted = (questionId: string, completed: boolean) => {
    setProgress((prev) => {
      const exists = prev.completedQuestionIds.includes(questionId);
      if (completed && !exists) {
        return {
          ...prev,
          completedQuestionIds: [...prev.completedQuestionIds, questionId],
        };
      }
      if (!completed && exists) {
        return {
          ...prev,
          completedQuestionIds: prev.completedQuestionIds.filter((id) => id !== questionId),
        };
      }
      return prev;
    });
  };

  const handleJumpToQuestion = (questionId: string) => {
    setFocusedQuestionId(questionId);
    setActiveModule('practice');
  };

  const handleJumpToKnowledge = (knowledgeId: string) => {
    setFocusedKnowledgeId(knowledgeId);
    setActiveModule('knowledge');
  };

  const handleSwitchModule = (next: ActiveModule) => {
    setActiveModule(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-slate-900">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center shrink-0 shadow-xs">
              <GraduationCap className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-bold text-slate-900 truncate">
                外国语言学理论
                <span className="hidden sm:inline"> · 期末精研室</span>
              </div>
              <div className="hidden lg:block text-[11px] text-slate-500 truncate">
                五位教师候选命题范围全覆盖 · 紧凑卡片双语精讲 · 课件逐页溯源
              </div>
            </div>
          </div>

          <nav
            aria-label="主模块切换"
            className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl shrink-0"
          >
            <button
              type="button"
              onClick={() => handleSwitchModule('knowledge')}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeModule === 'knowledge'
                  ? 'bg-white text-[#1E3A5F] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>知识复习</span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchModule('practice')}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeModule === 'practice'
                  ? 'bg-white text-[#1E3A5F] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>问答题模拟</span>
            </button>
          </nav>

          {/* Desktop right controls */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <div className="px-3 py-1.5 rounded-xl bg-slate-100 text-xs text-slate-700 font-medium font-mono">
              考点 {progress.masteredKnowledgeIds.length}/{KNOWLEDGE_POINTS.length} · 模拟{' '}
              {progress.completedQuestionIds.length}/{PRACTICE_QUESTIONS.length}
            </div>

            <button
              type="button"
              onClick={() => setShowPptModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 hover:text-indigo-900 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-indigo-700" />
              <span>PPT 命名对照</span>
            </button>
          </div>

          {/* Mobile compact right controls */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <span className="px-2 py-1 rounded-lg bg-slate-100 text-[11px] text-slate-700 font-mono font-medium whitespace-nowrap">
              {progress.masteredKnowledgeIds.length}/{KNOWLEDGE_POINTS.length} ·{' '}
              {progress.completedQuestionIds.length}/{PRACTICE_QUESTIONS.length}
            </span>
            <button
              type="button"
              onClick={() => setShowPptModal(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px] font-semibold text-indigo-800 whitespace-nowrap cursor-pointer"
            >
              <FolderGit2 className="w-3.5 h-3.5 shrink-0" />
              <span>PPT对照</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-3.5 sm:py-5 pb-24 md:pb-6 min-w-0">
        <div className={activeModule === 'knowledge' ? '' : 'hidden'}>
          <KnowledgeReviewModule
            masteredIds={progress.masteredKnowledgeIds}
            onToggleMastered={toggleMastered}
            onJumpToQuestion={handleJumpToQuestion}
            focusedKnowledgeId={focusedKnowledgeId}
            onClearFocusedKnowledge={() => setFocusedKnowledgeId(null)}
          />
        </div>
        <div className={activeModule === 'practice' ? '' : 'hidden'}>
          <QaPracticeModule
            drafts={progress.questionDrafts}
            checkedRubrics={progress.checkedRubrics}
            completedIds={progress.completedQuestionIds}
            onSaveDraft={saveDraft}
            onToggleRubricItem={toggleRubricItem}
            onMarkCompleted={markCompleted}
            onJumpToKnowledge={handleJumpToKnowledge}
            focusedQuestionId={focusedQuestionId}
            onClearFocusedQuestion={() => setFocusedQuestionId(null)}
          />
        </div>
      </main>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label="移动端模块切换"
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-2px_10px_rgba(15,23,42,0.06)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-2">
          <button
            type="button"
            onClick={() => handleSwitchModule('knowledge')}
            className={`relative min-h-[54px] py-1.5 flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
              activeModule === 'knowledge'
                ? 'text-[#1E3A5F]'
                : 'text-slate-500 active:bg-slate-50'
            }`}
          >
            {activeModule === 'knowledge' && (
              <span className="absolute top-0 left-6 right-6 h-0.5 bg-[#1E3A5F] rounded-full" />
            )}
            <BookOpen className="w-5 h-5" />
            <span className="text-xs font-bold leading-tight">知识复习</span>
            <span className="text-[10px] font-mono opacity-75 leading-tight">
              已掌握 {progress.masteredKnowledgeIds.length}/{KNOWLEDGE_POINTS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchModule('practice')}
            className={`relative min-h-[54px] py-1.5 flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
              activeModule === 'practice'
                ? 'text-[#1E3A5F]'
                : 'text-slate-500 active:bg-slate-50'
            }`}
          >
            {activeModule === 'practice' && (
              <span className="absolute top-0 left-6 right-6 h-0.5 bg-[#1E3A5F] rounded-full" />
            )}
            <ClipboardCheck className="w-5 h-5" />
            <span className="text-xs font-bold leading-tight">问答题模拟</span>
            <span className="text-[10px] font-mono opacity-75 leading-tight">
              已自评 {progress.completedQuestionIds.length}/{PRACTICE_QUESTIONS.length}
            </span>
          </button>
        </div>
      </nav>

      <PptMapModal open={showPptModal} onClose={() => setShowPptModal(false)} />
    </div>
  );
}

export default App;
