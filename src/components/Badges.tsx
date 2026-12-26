import React, { useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { IMPORTANCE_META } from '../data/metadata';
import type {
  DifficultyLevel,
  ExamQuestionType,
  ImportanceTier,
  SlideCitation,
} from '../types';

export const DIFFICULTY_STYLES: Record<DifficultyLevel, string> = {
  基础必拿: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  高频进阶: 'bg-amber-50 text-amber-800 border-amber-200',
  压轴难点: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const EXAM_TYPE_STYLES: Record<ExamQuestionType, string> = {
  简答题: 'bg-sky-50 text-sky-700 border-sky-200',
  论述题: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  实例分析: 'bg-purple-50 text-purple-700 border-purple-200',
  '150词短文': 'bg-teal-50 text-teal-700 border-teal-200',
};

export function getImportanceCardClass(tier: ImportanceTier): string {
  return IMPORTANCE_META[tier].cardClass;
}

export const ImportanceBadge: React.FC<{ tier: ImportanceTier; sourceLabel?: string }> = ({
  tier,
  sourceLabel,
}) => {
  const meta = IMPORTANCE_META[tier];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-semibold rounded-md border ${meta.badgeClass}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
      <span>{meta.shortLabel}</span>
      {sourceLabel && <span className="opacity-75 font-normal">· {sourceLabel}</span>}
    </span>
  );
};

export const ImportanceLegendBar: React.FC<{
  selectedTier: 'all' | ImportanceTier;
  onSelectTier: (tier: 'all' | ImportanceTier) => void;
}> = ({ selectedTier, onSelectTier }) => {
  const tiers: ImportanceTier[] = ['core', 'high', 'supplement'];
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className="text-slate-500 font-medium">重要度底色：</span>
      <button
        type="button"
        onClick={() => onSelectTier('all')}
        className={`px-2.5 py-1.5 sm:py-1 rounded-lg border transition-colors cursor-pointer ${
          selectedTier === 'all'
            ? 'bg-slate-800 text-white border-slate-800'
            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
        }`}
      >
        全部层级
      </button>
      {tiers.map((tier) => {
        const meta = IMPORTANCE_META[tier];
        const active = selectedTier === tier;
        return (
          <button
            key={tier}
            type="button"
            onClick={() => onSelectTier(tier)}
            title={meta.description}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:py-1 rounded-lg border transition-all cursor-pointer ${
              active
                ? `${meta.badgeClass} ring-2 ring-offset-1 ring-slate-400 font-semibold`
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className={`w-2.5 h-2.5 rounded-xs ${meta.dotClass}`} />
            <span>{meta.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export const DifficultyBadge: React.FC<{ level: DifficultyLevel }> = ({ level }) => (
  <span
    className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-md border ${DIFFICULTY_STYLES[level]}`}
  >
    {level}
  </span>
);

export const ExamTypeBadge: React.FC<{ type: ExamQuestionType }> = ({ type }) => (
  <span
    className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-md border ${EXAM_TYPE_STYLES[type]}`}
  >
    {type}
  </span>
);

export const CitationList: React.FC<{ citations: SlideCitation[]; compact?: boolean }> = ({
  citations,
  compact = false,
}) => {
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  const handleCopy = (filename: string) => {
    navigator.clipboard
      ?.writeText(filename)
      .then(() => {
        setCopiedFile(filename);
        window.setTimeout(() => setCopiedFile((cur) => (cur === filename ? null : cur)), 1500);
      })
      .catch(() => {});
  };

  return (
    <div className={`flex flex-col ${compact ? 'gap-1.5' : 'gap-2'}`}>
      {citations.map((c, idx) => (
        <div
          key={`${c.file}-${idx}`}
          className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-2 sm:px-3 rounded-lg bg-slate-50 border border-slate-200/90 text-xs min-w-0"
        >
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <FileText className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
            <code className="font-mono text-[11.5px] font-semibold text-slate-800 break-all">
              {c.file}
            </code>
            <span className="px-1.5 py-0.5 rounded bg-indigo-100/80 text-indigo-900 font-medium shrink-0">
              {c.slides}
            </span>
            {c.note && <span className="text-slate-600">— {c.note}</span>}
          </div>
          <button
            type="button"
            onClick={() => handleCopy(c.file)}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-white text-slate-600 hover:text-indigo-800 hover:border-indigo-300 transition-colors shrink-0 cursor-pointer"
            title="复制重命名后的课件文件名"
          >
            {copiedFile === c.file ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                <span className="text-emerald-700">已复制</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>复制文件名</span>
              </>
            )}
          </button>
        </div>
      ))}
    </div>
  );
};
