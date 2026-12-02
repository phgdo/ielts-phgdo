import React, { useState } from 'react';
import { BookOpenCheck, CheckCircle2, Volume2 } from 'lucide-react';
import { READING_PASSAGES } from '../data/skills';
import { UserProgress } from '../types';
import { speakText } from '../utils/speech';

interface Props {
  progress: UserProgress;
  onToggleComplete: (id: string) => void;
}

export const ReadingView: React.FC<Props> = ({ progress, onToggleComplete }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const passage = READING_PASSAGES[selectedIdx] || READING_PASSAGES[0];
  const isDone = progress.completedLessons.includes(passage.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {READING_PASSAGES.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => {
              setSelectedIdx(idx);
              setAnswers({});
            }}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              idx === selectedIdx
                ? 'bg-amber-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Passage */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase text-amber-600">
                {passage.topic} • {passage.level}
              </span>
              <h2 className="mt-1 text-xl font-bold">{passage.title}</h2>
            </div>
            <button
              onClick={() => speakText(passage.passage.join(' '), 0.95)}
              className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-300"
            >
              <Volume2 className="h-3.5 w-3.5" />
              Nghe bài đọc
            </button>
          </div>

          <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
            {passage.passage.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-5 rounded-xl bg-amber-50/70 p-4 dark:bg-amber-950/20">
            <div className="text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
              Từ vựng trọng tâm trong bài
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {passage.highlights.map((h, i) => (
                <div key={i} className="text-xs">
                  <span className="font-bold text-slate-900 dark:text-white">{h.word}</span>
                  {' — '}
                  <span className="text-slate-600 dark:text-slate-300">{h.meaning}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-bold">
                <BookOpenCheck className="h-5 w-5 text-amber-500" />
                Câu hỏi đọc hiểu
              </h3>
              <button
                onClick={() => onToggleComplete(passage.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  isDone
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {isDone ? 'Đã xong' : 'Đánh dấu xong'}
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {passage.questions.map((q, qIdx) => {
                const picked = answers[q.id];
                const isAnswered = picked !== undefined;
                return (
                  <div key={q.id} className="space-y-2 border-b border-slate-100 pb-4 last:border-0 dark:border-slate-800">
                    <div className="text-sm font-semibold">
                      {qIdx + 1}. {q.question}
                    </div>
                    <div className="space-y-1.5">
                      {q.options.map((opt, optIdx) => {
                        let cls =
                          'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800';
                        if (isAnswered) {
                          if (optIdx === q.correctIndex) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300';
                          } else if (optIdx === picked) {
                            cls = 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300';
                          }
                        }
                        return (
                          <button
                            key={optIdx}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <div className="rounded-lg bg-slate-50 p-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
