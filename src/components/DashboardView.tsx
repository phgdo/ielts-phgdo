import React, { useRef } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  Flame,
  Headphones,
  Layers,
  Mic,
  PenTool,
  Sparkles,
  Target,
  Upload,
} from 'lucide-react';
import { NavTab, UserProgress } from '../types';
import { GRAMMAR_LESSONS } from '../data/grammar';
import { VOCAB_TOPICS } from '../data/vocabulary';
import { READING_PASSAGES, WRITING_TASKS } from '../data/skills';
import { ROADMAP_STAGES } from '../data/roadmap';

interface Props {
  progress: UserProgress;
  onNavigate: (tab: NavTab) => void;
  onExport: () => void;
  onImport: (file: File) => void;
}

export const DashboardView: React.FC<Props> = ({ progress, onNavigate, onExport, onImport }) => {
  const fileRef = useRef<HTMLInputElement>(null);

  const totalVocab = VOCAB_TOPICS.reduce((acc, t) => acc + t.words.length, 0);
  const masteredVocab = Object.values(progress.vocabSrs).filter((s) => s === 'mastered').length;
  const totalMilestones = ROADMAP_STAGES.reduce((acc, s) => acc + s.milestones.length, 0);
  const doneMilestones = progress.completedMilestones.length;

  const grammarDone = GRAMMAR_LESSONS.filter((g) => progress.completedLessons.includes(g.id)).length;
  const readingDone = READING_PASSAGES.filter((r) => progress.completedLessons.includes(r.id)).length;
  const writingDone = WRITING_TASKS.filter((w) => (progress.writingDrafts[w.id] || '').trim().length > 20).length;

  const overallPct = Math.round(
    ((doneMilestones + grammarDone + masteredVocab / 3) /
      Math.max(1, totalMilestones + GRAMMAR_LESSONS.length + totalVocab / 3)) *
      100
  );
  const estimatedBand = (Math.min(4.5, (overallPct / 100) * 4.5)).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 p-6 text-white shadow-lg">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Lộ trình cô đọng 0 → 4.0+ IELTS
            </div>
            <h1 className="mt-2 text-2xl font-bold md:text-3xl">
              Chào mừng bạn trở lại!
            </h1>
            <p className="mt-1 max-w-xl text-sm text-blue-100">
              Toàn bộ kiến thức Ngữ pháp, Từ vựng, Phát âm và 4 Kỹ năng đã được cô đọng thành thẻ học nhanh, mind map và bài tập tương tác.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('roadmap')}
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 shadow hover:bg-blue-50 transition"
            >
              Xem Lộ trình 100 ngày
            </button>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Band ước tính</span>
            <Target className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {estimatedBand} <span className="text-sm font-normal text-slate-400">/ 4.5</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">Hoàn thành {overallPct}% lộ trình</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Chuỗi ngày học</span>
            <Flame className="h-4 w-4 text-orange-500" />
          </div>
          <div className="mt-2 text-2xl font-bold">{progress.streakDays} ngày</div>
          <div className="mt-1 text-xs text-slate-500">Duy trì mỗi ngày 15–20 phút</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Từ vựng đã thuộc</span>
            <Layers className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-bold">
            {masteredVocab} <span className="text-sm font-normal text-slate-400">/ {totalVocab}</span>
          </div>
          <div className="mt-1 text-xs text-slate-500">Hệ thống Flashcard SRS</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Bài kiểm tra</span>
            <Award className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold">{progress.testScores.length} lượt</div>
          <div className="mt-1 text-xs text-slate-500">
            {progress.testScores[0]
              ? `Gần nhất: ${progress.testScores[0].score}/${progress.testScores[0].total}`
              : 'Chưa làm bài test nào'}
          </div>
        </div>
      </div>

      {/* Quick Modules Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          {
            tab: 'grammar' as NavTab,
            title: 'Ngữ pháp cô đọng',
            desc: `${grammarDone}/${GRAMMAR_LESSONS.length} chuyên đề + Mind map`,
            icon: BookOpen,
            color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400',
          },
          {
            tab: 'vocabulary' as NavTab,
            title: 'Từ vựng Flashcard SRS',
            desc: `${VOCAB_TOPICS.length} chủ đề cốt lõi 0–4.0+`,
            icon: Layers,
            color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400',
          },
          {
            tab: 'listening' as NavTab,
            title: 'Listening & Chép chính tả',
            desc: '15 bài Dictation kèm Audio + Transcript',
            icon: Headphones,
            color: 'bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400',
          },
          {
            tab: 'speaking' as NavTab,
            title: 'Speaking & Phát âm IPA',
            desc: 'Audio mẫu + Ghi âm trực tiếp',
            icon: Mic,
            color: 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400',
          },
          {
            tab: 'reading' as NavTab,
            title: 'Reading Comprehension',
            desc: `${readingDone}/${READING_PASSAGES.length} bài đọc có highlight từ`,
            icon: CheckCircle2,
            color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
          },
          {
            tab: 'writing' as NavTab,
            title: 'Writing Practice',
            desc: `${writingDone}/${WRITING_TASKS.length} bài viết + Rubric tự chấm`,
            icon: PenTool,
            color: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-950/50 dark:text-cyan-400',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.tab}
              onClick={() => onNavigate(item.tab)}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
            >
              <div className={`rounded-xl p-3 ${item.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Backup / Restore Progress */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-semibold">Sao lưu & Khôi phục tiến độ học</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tiến độ được lưu tự động trên trình duyệt (localStorage). Bạn có thể xuất file JSON để chuyển sang máy khác.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={onExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            Xuất JSON
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            <Upload className="h-3.5 w-3.5" />
            Nhập JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onImport(f);
            }}
          />
        </div>
      </div>
    </div>
  );
};
