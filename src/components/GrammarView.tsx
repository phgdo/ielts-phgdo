import React, { useMemo, useState } from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, Image as ImageIcon, X, ZoomIn } from 'lucide-react';
import { GRAMMAR_LESSONS } from '../data/grammar';
import mindmapsData from '../data/mindmaps.json';
import { Level, UserProgress } from '../types';
import { CorpusBrowser } from './CorpusBrowser';

interface MindmapEntry {
  level: string;
  lesson: string;
  url: string;
  size_kb: number;
}

interface Props {
  progress: UserProgress;
  onToggleComplete: (id: string) => void;
}

export const GrammarView: React.FC<Props> = ({ progress, onToggleComplete }) => {
  const [viewMode, setViewMode] = useState<'condensed' | 'corpus'>('condensed');
  const [levelFilter, setLevelFilter] = useState<'all' | Level>('all');
  const [selectedId, setSelectedId] = useState(GRAMMAR_LESSONS[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [zoomImg, setZoomImg] = useState<string | null>(null);

  const filtered = useMemo(
    () => GRAMMAR_LESSONS.filter((g) => levelFilter === 'all' || g.level === levelFilter),
    [levelFilter]
  );

  const current = GRAMMAR_LESSONS.find((g) => g.id === selectedId) || filtered[0] || GRAMMAR_LESSONS[0];

  const matchedMindmaps = useMemo(() => {
    const all = mindmapsData as MindmapEntry[];
    if (!current.mindmapLessonMatch) return [];
    return all.filter((m) => m.lesson.toLowerCase().includes(current.mindmapLessonMatch!.toLowerCase()));
  }, [current]);

  const isDone = progress.completedLessons.includes(current.id);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setViewMode('condensed')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            viewMode === 'condensed'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          1. Thẻ cô đọng & Mind map
        </button>
        <button
          onClick={() => setViewMode('corpus')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            viewMode === 'corpus'
              ? 'bg-indigo-600 text-white'
              : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          2. Toàn bộ bài tập & Đáp án gốc
        </button>
      </div>

      {viewMode === 'corpus' ? (
        <CorpusBrowser defaultModule="grammar" />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
      {/* Left Lesson List */}
      <div className="space-y-4 lg:col-span-4">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'Tất cả' },
            { id: 'basic', label: 'Cơ bản' },
            { id: 'intermediate', label: 'Trung cấp' },
            { id: 'advanced', label: 'Nâng cao' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setLevelFilter(f.id as 'all' | Level)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                levelFilter === f.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {filtered.map((lesson) => {
            const active = lesson.id === current.id;
            const done = progress.completedLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                onClick={() => {
                  setSelectedId(lesson.id);
                  setAnswers({});
                }}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-950/40'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                    {lesson.subtitle}
                  </span>
                  {done && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                </div>
                <div className="mt-1 font-semibold text-sm">{lesson.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Condensed Content */}
      <div className="space-y-5 lg:col-span-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                {current.subtitle}
              </span>
              <h2 className="mt-1 text-xl font-bold">{current.title}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{current.summary}</p>
            </div>
            <button
              onClick={() => onToggleComplete(current.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                isDone
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                  : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isDone ? 'Đã hoàn thành' : 'Đánh dấu đã học'}
            </button>
          </div>

          {/* Formulas */}
          <div className="mt-5">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-500">
              <BookOpen className="h-4 w-4 text-indigo-500" />
              Công thức cốt lõi
            </h3>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {current.formulas.map((f, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/30"
                >
                  <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    {f.label}
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
                    {f.formula}
                  </div>
                  {f.note && <div className="mt-1 text-xs text-slate-500">{f.note}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Usages & Examples */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-bold">Cách dùng nhanh</h4>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                {current.usages.map((u, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-indigo-500">•</span>
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold">Ví dụ minh họa</h4>
              <div className="mt-2 space-y-2">
                {current.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/70"
                  >
                    <div className="font-medium text-slate-900 dark:text-white">{ex.en}</div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{ex.vi}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Common Mistakes */}
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
            <h4 className="flex items-center gap-1.5 text-sm font-bold text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4" />
              Lỗi hay gặp cần tránh
            </h4>
            <div className="mt-2 space-y-2 text-sm">
              {current.commonMistakes.map((m, i) => (
                <div key={i} className="space-y-0.5">
                  <div>
                    <span className="line-through text-rose-600 dark:text-rose-400">{m.wrong}</span>
                    {' → '}
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">{m.right}</span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">{m.why}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mindmaps */}
          {matchedMindmaps.length > 0 && (
            <div className="mt-5">
              <h4 className="flex items-center gap-1.5 text-sm font-bold">
                <ImageIcon className="h-4 w-4 text-indigo-500" />
                Mind map tổng hợp ({matchedMindmaps.length} trang — bấm để phóng to)
              </h4>
              <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {matchedMindmaps.map((mm, idx) => (
                  <button
                    key={idx}
                    onClick={() => setZoomImg(mm.url)}
                    className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700"
                  >
                    <img
                      src={mm.url}
                      alt={mm.lesson}
                      loading="lazy"
                      className="h-28 w-full object-cover transition group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/30">
                      <ZoomIn className="h-5 w-5 text-white opacity-0 transition group-hover:opacity-100" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Practice Quiz */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-bold">Luyện tập nhanh ({current.quiz.length} câu)</h3>
          <div className="mt-4 space-y-4">
            {current.quiz.map((q, qIdx) => {
              const picked = answers[q.id];
              const isAnswered = picked !== undefined;
              return (
                <div key={q.id} className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                  <div className="font-medium text-sm">
                    Câu {qIdx + 1}: {q.question}
                  </div>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      let cls =
                        'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800';
                      if (isAnswered) {
                        if (optIdx === q.correctIndex) {
                          cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300';
                        } else if (optIdx === picked) {
                          cls = 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`rounded-lg border px-3 py-2 text-left text-sm transition ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div className="mt-2.5 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <strong>Giải thích:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mindmap Zoom Modal */}
      {zoomImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setZoomImg(null)}
        >
          <button
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setZoomImg(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={zoomImg}
            alt="Mindmap"
            className="max-h-[90vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
      )}
    </div>
  );
};
