import React from 'react';
import { ArrowRight, CheckCircle2, Circle, Map } from 'lucide-react';
import { ROADMAP_STAGES } from '../data/roadmap';
import { NavTab, UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  onToggleMilestone: (id: string) => void;
  onNavigate: (tab: NavTab) => void;
}

export const RoadmapView: React.FC<Props> = ({ progress, onToggleMilestone, onNavigate }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-indigo-100 p-2.5 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
          <Map className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Lộ trình 100 ngày tự học từ con số 0</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Chuyển thể từ tài liệu gốc <code className="text-xs">Lộ trình nền tảng.pdf</code> thành các chặng rõ ràng.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {ROADMAP_STAGES.map((stage) => {
          const doneCount = stage.milestones.filter((m) =>
            progress.completedMilestones.includes(m.id)
          ).length;
          const pct = Math.round((doneCount / stage.milestones.length) * 100);

          return (
            <div
              key={stage.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {stage.days}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      Band {stage.targetBand}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold">{stage.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{stage.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    {doneCount}/{stage.milestones.length} chặng ({pct}%)
                  </div>
                  <div className="mt-1 h-2 w-36 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full bg-indigo-600 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                {stage.milestones.map((m) => {
                  const done = progress.completedMilestones.includes(m.id);
                  return (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-3 py-3 first:pt-2 last:pb-0"
                    >
                      <button
                        onClick={() => onToggleMilestone(m.id)}
                        className="flex flex-1 items-center gap-3 text-left"
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-slate-300 dark:text-slate-600" />
                        )}
                        <div>
                          <span className="mr-2 text-xs font-semibold text-slate-400">
                            {m.dayRange}
                          </span>
                          <span
                            className={`text-sm font-medium ${
                              done ? 'line-through text-slate-400' : ''
                            }`}
                          >
                            {m.title}
                          </span>
                        </div>
                      </button>
                      <button
                        onClick={() => onNavigate(m.tab)}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-950"
                      >
                        Học ngay
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
