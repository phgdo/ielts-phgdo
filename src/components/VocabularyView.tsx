import React, { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Layers, RotateCw, Volume2 } from 'lucide-react';
import { VOCAB_TOPICS } from '../data/vocabulary';
import { Level, SrsStatus, UserProgress } from '../types';
import { speakText } from '../utils/speech';
import { CorpusBrowser } from './CorpusBrowser';

interface Props {
  progress: UserProgress;
  onSetStatus: (wordId: string, status: SrsStatus) => void;
}

export const VocabularyView: React.FC<Props> = ({ progress, onSetStatus }) => {
  const [viewMode, setViewMode] = useState<'srs' | 'corpus'>('srs');
  const [levelFilter, setLevelFilter] = useState<'all' | Level>('all');
  const [topicId, setTopicId] = useState(VOCAB_TOPICS[0].id);
  const [mode, setMode] = useState<'flashcard' | 'list'>('flashcard');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filteredTopics = useMemo(
    () => VOCAB_TOPICS.filter((t) => levelFilter === 'all' || t.level === levelFilter),
    [levelFilter]
  );

  const topic = VOCAB_TOPICS.find((t) => t.id === topicId) || filteredTopics[0] || VOCAB_TOPICS[0];
  const word = topic.words[cardIdx] || topic.words[0];
  const status = progress.vocabSrs[word.id] || 'new';

  const nextCard = () => {
    setFlipped(false);
    setCardIdx((i) => (i + 1) % topic.words.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setCardIdx((i) => (i - 1 + topic.words.length) % topic.words.length);
  };

  const handleSrs = (s: SrsStatus) => {
    onSetStatus(word.id, s);
    nextCard();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setViewMode('srs')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            viewMode === 'srs'
              ? 'bg-emerald-600 text-white'
              : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          1. Flashcard SRS & Bảng từ
        </button>
        <button
          onClick={() => setViewMode('corpus')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            viewMode === 'corpus'
              ? 'bg-emerald-600 text-white'
              : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          2. Toàn bộ 45+ chủ đề & Bài tập gốc
        </button>
      </div>

      {viewMode === 'corpus' ? (
        <CorpusBrowser defaultModule="vocabulary" />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
      {/* Sidebar Topics */}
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
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                levelFilter === f.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {filteredTopics.map((t) => {
            const mastered = t.words.filter((w) => progress.vocabSrs[w.id] === 'mastered').length;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTopicId(t.id);
                  setCardIdx(0);
                  setFlipped(false);
                }}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  t.id === topic.id
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {mastered}/{t.words.length} đã thuộc
                  </span>
                </div>
                <div className="mt-1 font-semibold text-sm">{t.title}</div>
                <div className="mt-0.5 text-xs text-slate-500 line-clamp-1">{t.description}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Flashcard / List Area */}
      <div className="space-y-5 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-emerald-500" />
            <div>
              <h2 className="font-bold">{topic.title}</h2>
              <p className="text-xs text-slate-500">{topic.description}</p>
            </div>
          </div>
          <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              onClick={() => setMode('flashcard')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                mode === 'flashcard' ? 'bg-white shadow dark:bg-slate-700' : 'text-slate-500'
              }`}
            >
              Flashcard SRS
            </button>
            <button
              onClick={() => setMode('list')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                mode === 'list' ? 'bg-white shadow dark:bg-slate-700' : 'text-slate-500'
              }`}
            >
              Bảng từ vựng
            </button>
          </div>
        </div>

        {mode === 'flashcard' ? (
          <div className="space-y-4">
            <div
              onClick={() => setFlipped((f) => !f)}
              className="flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {cardIdx + 1} / {topic.words.length}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    status === 'mastered'
                      ? 'bg-emerald-100 text-emerald-700'
                      : status === 'learning'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {status === 'mastered' ? 'Đã thuộc' : status === 'learning' ? 'Đang ôn' : 'Từ mới'}
                </span>
              </div>

              {!flipped ? (
                <>
                  <div className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {word.word}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <span className="font-mono">{word.ipa}</span>
                    <span>•</span>
                    <span className="italic">({word.pos})</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(word.word);
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300"
                  >
                    <Volume2 className="h-4 w-4" />
                    Nghe phát âm
                  </button>
                  <div className="mt-6 flex items-center gap-1 text-xs text-slate-400">
                    <RotateCw className="h-3.5 w-3.5" />
                    Bấm vào thẻ để xem nghĩa & ví dụ
                  </div>
                </>
              ) : (
                <>
                  <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {word.meaning}
                  </div>
                  {word.collocation && (
                    <div className="mt-2 rounded-lg bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      Collocation: {word.collocation}
                    </div>
                  )}
                  <div className="mt-4 max-w-md rounded-xl bg-slate-50 p-3.5 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    "{word.example}"
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(word.example);
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:underline"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Đọc cả câu ví dụ
                  </button>
                </>
              )}
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={prevCard}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
              >
                <ChevronLeft className="h-4 w-4" />
                Trước
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => handleSrs('new')}
                  className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
                >
                  Chưa nhớ
                </button>
                <button
                  onClick={() => handleSrs('learning')}
                  className="rounded-xl bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300"
                >
                  Cần ôn lại
                </button>
                <button
                  onClick={() => handleSrs('mastered')}
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  <Check className="h-3.5 w-3.5" />
                  Đã thuộc
                </button>
              </div>

              <button
                onClick={nextCard}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
              >
                Sau
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {topic.words.map((w) => (
              <div key={w.id} className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{w.word}</span>
                    <span className="font-mono text-xs text-slate-400">{w.ipa}</span>
                    <span className="text-xs italic text-slate-400">({w.pos})</span>
                    <button onClick={() => speakText(w.word)} className="text-emerald-600 hover:text-emerald-500">
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{w.meaning}</div>
                  <div className="text-xs text-slate-500">{w.example}</div>
                </div>
                <button
                  onClick={() =>
                    onSetStatus(w.id, progress.vocabSrs[w.id] === 'mastered' ? 'learning' : 'mastered')
                  }
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    progress.vocabSrs[w.id] === 'mastered'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {progress.vocabSrs[w.id] === 'mastered' ? '✓ Đã thuộc' : 'Đánh dấu thuộc'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
      )}
    </div>
  );
};
