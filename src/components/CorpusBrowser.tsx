import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, FileText, Search, Volume2 } from 'lucide-react';
import { Level } from '../types';
import { speakText } from '../utils/speech';

export interface CorpusDoc {
  title: string;
  ext: string;
  kind: 'exercise' | 'answer' | 'test' | 'lecture';
  text: string;
}

export interface CorpusLesson {
  id: string;
  module: 'grammar' | 'vocabulary' | 'pronunciation';
  level: Level;
  lesson: string;
  docs: CorpusDoc[];
}

interface Props {
  defaultModule?: 'all' | 'grammar' | 'vocabulary' | 'pronunciation';
  onlyTests?: boolean;
}

let cachedCorpus: CorpusLesson[] | null = null;

export const CorpusBrowser: React.FC<Props> = ({ defaultModule = 'all', onlyTests = false }) => {
  const [corpus, setCorpus] = useState<CorpusLesson[]>(cachedCorpus || []);
  const [loading, setLoading] = useState(!cachedCorpus);
  const [moduleFilter, setModuleFilter] = useState<'all' | 'grammar' | 'vocabulary' | 'pronunciation'>(defaultModule);
  const [levelFilter, setLevelFilter] = useState<'all' | Level>('all');
  const [query, setQuery] = useState('');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    if (cachedCorpus) return;
    fetch('/data/full_corpus.json')
      .then((r) => r.json())
      .then((data: CorpusLesson[]) => {
        cachedCorpus = data;
        setCorpus(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return corpus.filter((c) => {
      if (moduleFilter !== 'all' && c.module !== moduleFilter) return false;
      if (levelFilter !== 'all' && c.level !== levelFilter) return false;
      if (onlyTests && !c.docs.some((d) => d.kind === 'test' || c.lesson.toLowerCase().includes('test'))) {
        return false;
      }
      if (!q) return true;
      return (
        c.lesson.toLowerCase().includes(q) ||
        c.docs.some((d) => d.title.toLowerCase().includes(q) || d.text.toLowerCase().includes(q))
      );
    });
  }, [corpus, moduleFilter, levelFilter, onlyTests, query]);

  const activeLesson =
    filteredLessons.find((l) => l.id === selectedLessonId) || filteredLessons[0] || null;

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
        Đang tải kho 594 tài liệu từ bộ nguồn...
      </div>
    );
  }

  const levelBadge = (lvl: Level) =>
    lvl === 'basic'
      ? 'Cơ bản'
      : lvl === 'intermediate'
      ? 'Trung cấp'
      : 'Nâng cao';

  const kindLabel = (kind: CorpusDoc['kind']) => {
    if (kind === 'answer') return { text: 'Đáp án', cls: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' };
    if (kind === 'test') return { text: 'Đề Test', cls: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' };
    if (kind === 'lecture') return { text: 'Bài giảng', cls: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' };
    return { text: 'Bài tập', cls: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' };
  };

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài học, chủ đề từ vựng, điểm ngữ pháp..."
            className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {defaultModule === 'all' &&
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'grammar', label: 'Ngữ pháp' },
              { id: 'vocabulary', label: 'Từ vựng' },
              { id: 'pronunciation', label: 'Phát âm' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setModuleFilter(m.id as any)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                  moduleFilter === m.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          {[
            { id: 'all', label: 'Mọi trình độ' },
            { id: 'basic', label: 'Cơ bản' },
            { id: 'intermediate', label: 'Trung cấp' },
            { id: 'advanced', label: 'Nâng cao' },
          ].map((l) => (
            <button
              key={l.id}
              onClick={() => setLevelFilter(l.id as any)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                levelFilter === l.id
                  ? 'bg-slate-900 text-white dark:bg-indigo-500'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Master-Detail */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="max-h-[580px] space-y-2 overflow-y-auto pr-1 lg:col-span-4">
          <div className="text-xs font-semibold text-slate-400">
            Tìm thấy {filteredLessons.length} bài học
          </div>
          {filteredLessons.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                setSelectedLessonId(l.id);
                setShowAnswers(false);
              }}
              className={`w-full rounded-xl border p-3 text-left transition ${
                activeLesson?.id === l.id
                  ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-semibold uppercase text-indigo-600 dark:text-indigo-400">
                  {levelBadge(l.level)}
                </span>
                <span>{l.docs.length} tài liệu</span>
              </div>
              <div className="mt-1 font-semibold text-sm">{l.lesson}</div>
            </button>
          ))}
        </div>

        <div className="space-y-4 lg:col-span-8">
          {activeLesson ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-indigo-500" />
                  <div>
                    <h3 className="font-bold">{activeLesson.lesson}</h3>
                    <p className="text-xs text-slate-500">
                      {levelBadge(activeLesson.level)} • {activeLesson.docs.length} file trích xuất
                    </p>
                  </div>
                </div>
                {activeLesson.docs.some((d) => d.kind === 'answer') && (
                  <button
                    onClick={() => setShowAnswers((s) => !s)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                      showAnswers
                        ? 'bg-emerald-600 text-white'
                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {showAnswers ? 'Đang hiện Đáp án' : 'Hiện Đáp án'}
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {activeLesson.docs
                  .filter((d) => showAnswers || d.kind !== 'answer')
                  .map((doc, idx) => {
                    const badge = kindLabel(doc.kind);
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-slate-400" />
                            <span className="font-semibold text-sm">{doc.title}</span>
                            <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${badge.cls}`}>
                              {badge.text}
                            </span>
                          </div>
                          <button
                            onClick={() => speakText(doc.text.slice(0, 600), 0.95)}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium hover:bg-indigo-50 dark:bg-slate-800"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                            Đọc mẫu
                          </button>
                        </div>
                        <pre className="mt-3 max-h-[420px] overflow-y-auto whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {doc.text}
                        </pre>
                      </div>
                    );
                  })}
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              Không tìm thấy bài học phù hợp.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
