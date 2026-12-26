import React from 'react';
import { FolderOpen, X } from 'lucide-react';
import { COURSE_FOLDER_PATH, PPT_RENAME_MAP, TEACHERS } from '../data/metadata';

interface PptMapModalProps {
  open: boolean;
  onClose: () => void;
}

export const PptMapModal: React.FC<PptMapModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  const teacherMap = new Map(TEACHERS.map((t) => [t.id, t]));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-2.5 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ppt-map-modal-title"
        className="w-full max-w-5xl max-h-[90vh] sm:max-h-[86vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-200 bg-slate-50/80">
          <div className="min-w-0">
            <h2 id="ppt-map-modal-title" className="text-base sm:text-lg font-bold text-slate-900">
              课程课件重命名对照表（15 份 PPT / PDF）
            </h2>
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
              <FolderOpen className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
              <span>所在目录：</span>
              <code className="font-mono bg-slate-200/70 px-1.5 py-0.5 rounded text-slate-800 break-all">
                {COURSE_FOLDER_PATH}
              </code>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 shrink-0 cursor-pointer"
            aria-label="关闭窗口"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-3.5 sm:p-6">
          {/* Mobile card layout */}
          <div className="md:hidden space-y-2.5">
            {PPT_RENAME_MAP.map((row) => {
              const teacher = teacherMap.get(row.teacherId);
              return (
                <div
                  key={row.renamedName}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block px-2 py-0.5 rounded font-medium ${teacher?.badgeClass ?? 'bg-slate-100 text-slate-700'}`}
                    >
                      {teacher?.code}
                    </span>
                    <span className="text-slate-500 font-mono text-[11px]">
                      {row.pagesOrSlides}
                    </span>
                  </div>
                  <div className="font-mono font-semibold text-indigo-900 break-all leading-snug">
                    {row.renamedName}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 break-all">
                    原名：{row.originalName}
                  </div>
                  <p className="text-slate-700 leading-relaxed pt-0.5">
                    {row.topicNote}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Desktop table layout */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                  <th className="py-2.5 px-3 font-semibold w-24">授课教师</th>
                  <th className="py-2.5 px-3 font-semibold">重命名后文件名（工具内引用名）</th>
                  <th className="py-2.5 px-3 font-semibold">原文件名</th>
                  <th className="py-2.5 px-3 font-semibold w-28">页数</th>
                  <th className="py-2.5 px-3 font-semibold">涵盖核心内容</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PPT_RENAME_MAP.map((row) => {
                  const teacher = teacherMap.get(row.teacherId);
                  return (
                    <tr key={row.renamedName} className="hover:bg-slate-50/70 align-top">
                      <td className="py-2.5 px-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded font-medium ${teacher?.badgeClass ?? 'bg-slate-100 text-slate-700'}`}
                        >
                          {teacher?.code}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono font-semibold text-indigo-900 break-all">
                        {row.renamedName}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-slate-500 break-all">
                        {row.originalName}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                        {row.pagesOrSlides}
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 leading-relaxed">
                        {row.topicNote}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500 leading-relaxed">
            说明：原文件夹内的 13 张 Review 范围截图（.jpg）与 `期中\` 子文件夹均保持原样未动，仅对以上 15 份核心授课课件进行了前缀编号重命名，以便复习时直接与知识点卡片中的“课件溯源”一一对应。
          </p>
        </div>
      </div>
    </div>
  );
};
