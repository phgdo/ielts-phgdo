import React, { useState } from 'react';
import { CheckSquare, Eye, EyeOff, PenTool } from 'lucide-react';
import { WRITING_TASKS } from '../data/skills';
import { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  onSaveDraft: (taskId: string, text: string) => void;
}

export const WritingView: React.FC<Props> = ({ progress, onSaveDraft }) => {
  const [taskIdx, setTaskIdx] = useState(0);
  const [showModel, setShowModel] = useState(false);
  const [checkedRubric, setCheckedRubric] = useState<Record<number, boolean>>({});

  const task = WRITING_TASKS[taskIdx] || WRITING_TASKS[0];
  const draft = progress.writingDrafts[task.id] || '';
  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {WRITING_TASKS.map((t, idx) => (
          <button
            key={t.id}
            onClick={() => {
              setTaskIdx(idx);
              setShowModel(false);
              setCheckedRubric({});
            }}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              idx === taskIdx
                ? 'bg-cyan-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Writing Area */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
            <PenTool className="h-5 w-5" />
            <span className="text-xs font-bold uppercase">{task.grammarFocus}</span>
          </div>
          <h2 className="text-lg font-bold">{task.title}</h2>
          <p className="rounded-xl bg-slate-50 p-3.5 text-sm dark:bg-slate-800/70">{task.prompt}</p>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
              <span>Bài viết của bạn (tự động lưu)</span>
              <span className="font-semibold">{wordCount} từ</span>
            </div>
            <textarea
              value={draft}
              onChange={(e) => onSaveDraft(task.id, e.target.value)}
              rows={8}
              placeholder="Bắt đầu viết đoạn văn của bạn tại đây..."
              className="w-full rounded-xl border border-slate-200 p-3.5 text-sm leading-relaxed outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <button
            onClick={() => setShowModel((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
          >
            {showModel ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showModel ? 'Ẩn bài mẫu' : 'Xem bài mẫu đối chiếu'}
          </button>

          {showModel && (
            <div className="rounded-xl border border-cyan-200 bg-cyan-50/60 p-4 text-sm leading-relaxed dark:border-cyan-900 dark:bg-cyan-950/30">
              <div className="mb-1 text-xs font-bold uppercase text-cyan-700 dark:text-cyan-300">
                Bài mẫu gợi ý
              </div>
              {task.modelAnswer}
            </div>
          )}
        </div>

        {/* Structures & Self-Check Rubric */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold">Cấu trúc gợi ý áp dụng</h3>
            <ul className="mt-2.5 space-y-2">
              {task.usefulStructures.map((st, i) => (
                <li
                  key={i}
                  className="rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs dark:bg-slate-800"
                >
                  {st}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="flex items-center gap-1.5 text-sm font-bold">
              <CheckSquare className="h-4 w-4 text-emerald-500" />
              Checklist tự chấm (Rubric)
            </h3>
            <div className="mt-3 space-y-2.5">
              {task.rubric.map((r, i) => (
                <label key={i} className="flex cursor-pointer items-start gap-2.5 text-xs">
                  <input
                    type="checkbox"
                    checked={!!checkedRubric[i]}
                    onChange={(e) =>
                      setCheckedRubric((prev) => ({ ...prev, [i]: e.target.checked }))
                    }
                    className="mt-0.5 rounded border-slate-300"
                  />
                  <span className={checkedRubric[i] ? 'line-through text-slate-400' : ''}>{r}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
