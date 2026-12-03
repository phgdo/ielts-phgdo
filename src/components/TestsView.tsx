import React, { useEffect, useState } from 'react';
import { Award, Clock, Play, RotateCcw } from 'lucide-react';
import { MOCK_TESTS } from '../data/tests';
import { MockTest, UserProgress } from '../types';
import { CorpusBrowser } from './CorpusBrowser';

interface Props {
  progress: UserProgress;
  onSaveScore: (testId: string, title: string, score: number, total: number) => void;
}

export const TestsView: React.FC<Props> = ({ progress, onSaveScore }) => {
  const [activeTest, setActiveTest] = useState<MockTest | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (!activeTest || submitted) return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTest, submitted, secondsLeft]);

  const startTest = (test: MockTest) => {
    setActiveTest(test);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(test.durationMinutes * 60);
  };

  const handleSubmit = () => {
    if (!activeTest || submitted) return;
    setSubmitted(true);
    const score = activeTest.questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    onSaveScore(activeTest.id, activeTest.title, score, activeTest.questions.length);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (activeTest) {
    const score = activeTest.questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="font-bold">{activeTest.title}</h2>
            <p className="text-xs text-slate-500">{activeTest.questions.length} câu hỏi</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-1.5 font-mono text-sm font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
              <Clock className="h-4 w-4" />
              {formatTime(secondsLeft)}
            </div>
            <button
              onClick={() => setActiveTest(null)}
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
            >
              Thoát
            </button>
          </div>
        </div>

        {submitted && (
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-5 text-white">
            <div className="text-sm font-medium">Kết quả bài thi</div>
            <div className="mt-1 text-3xl font-extrabold">
              {score} / {activeTest.questions.length} câu đúng (
              {Math.round((score / activeTest.questions.length) * 100)}%)
            </div>
            <button
              onClick={() => startTest(activeTest)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-indigo-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại bài này
            </button>
          </div>
        )}

        <div className="space-y-4">
          {activeTest.questions.map((q, idx) => {
            const picked = answers[q.id];
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="font-semibold text-sm">
                  Câu {idx + 1}: {q.question}
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    let cls =
                      'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800';
                    if (!submitted && picked === oIdx) {
                      cls = 'border-indigo-500 bg-indigo-50 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200';
                    } else if (submitted) {
                      if (oIdx === q.correctIndex) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
                      } else if (oIdx === picked) {
                        cls = 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
                      }
                    }
                    return (
                      <button
                        key={oIdx}
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <strong>Giải thích:</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submitted && (
          <button
            onClick={handleSubmit}
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow hover:bg-indigo-500"
          >
            Nộp bài & Chấm điểm
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Mini Test & Final Test (Chế độ bấm giờ)</h2>
        <p className="text-sm text-slate-500">
          Kiểm tra tổng hợp theo từng chặng và lưu lịch sử điểm số.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {MOCK_TESTS.map((t) => (
          <div
            key={t.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold uppercase text-indigo-600">{t.level}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {t.durationMinutes} phút
                </span>
              </div>
              <h3 className="mt-2 font-bold">{t.title}</h3>
              <p className="mt-1 text-xs text-slate-500">{t.description}</p>
            </div>
            <button
              onClick={() => startTest(t)}
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
            >
              <Play className="h-3.5 w-3.5" />
              Bắt đầu làm bài
            </button>
          </div>
        ))}
      </div>

      {progress.testScores.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 font-bold">
            <Award className="h-5 w-5 text-amber-500" />
            Lịch sử làm bài gần đây
          </h3>
          <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
            {progress.testScores.slice(0, 8).map((s, idx) => (
              <div key={idx} className="flex items-center justify-between py-2.5 text-sm">
                <span>{s.title}</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">
                  {s.score}/{s.total}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3 pt-4">
        <h3 className="text-lg font-bold">Kho đề Mini Test & Final Test gốc (kèm Đáp án)</h3>
        <CorpusBrowser onlyTests />
      </div>
    </div>
  );
};
