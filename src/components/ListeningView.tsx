import React, { useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Headphones, Play, Square, Volume2 } from 'lucide-react';
import dictationRaw from '../data/dictation.json';
import { DictationLesson } from '../types';
import { speakText, stopSpeaking } from '../utils/speech';

const DICTATION_LESSONS = dictationRaw as DictationLesson[];

interface ParsedToken {
  type: 'text' | 'blank';
  value: string;
  num?: string;
}

function parseLineWithBlanks(line: string): ParsedToken[] {
  // Matches patterns like " 1 bring " or " 2 broken ,"
  const regex = /\s(\d+)\s+([a-zA-Z'-]+(?:\s+[a-zA-Z'-]+)?)(?=\s|[.,?!]|$)/g;
  const tokens: ParsedToken[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: line.slice(lastIndex, match.index) + ' ' });
    }
    tokens.push({ type: 'blank', num: match[1], value: match[2].trim() });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < line.length) {
    tokens.push({ type: 'text', value: line.slice(lastIndex) });
  }
  return tokens;
}

function cleanLineForSpeech(line: string): string {
  return line.replace(/\s\d+\s+/g, ' ');
}

export const ListeningView: React.FC = () => {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [partIdx, setPartIdx] = useState(0);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const lesson = DICTATION_LESSONS[lessonIdx] || DICTATION_LESSONS[0];
  const part = lesson.parts[partIdx] || lesson.parts[0];

  const fullSpeechText = useMemo(() => {
    return part.items
      .map((it) => it.lines.map(cleanLineForSpeech).join(' '))
      .join(' ');
  }, [part]);

  const handleSpeedChange = (s: number) => {
    setSpeed(s);
    if (audioRef.current) {
      audioRef.current.playbackRate = s;
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Lesson Sidebar */}
      <div className="space-y-3 lg:col-span-4">
        <div className="flex items-center gap-2">
          <Headphones className="h-5 w-5 text-purple-500" />
          <h2 className="font-bold">Nghe chép chính tả ({DICTATION_LESSONS.length} bài)</h2>
        </div>
        <div className="grid max-h-[540px] gap-2 overflow-y-auto pr-1">
          {DICTATION_LESSONS.map((l, idx) => (
            <button
              key={l.id}
              onClick={() => {
                setLessonIdx(idx);
                setPartIdx(0);
                setInputs({});
                setChecked(false);
                setShowTranscript(false);
                stopSpeaking();
              }}
              className={`rounded-xl border p-3 text-left transition ${
                idx === lessonIdx
                  ? 'border-purple-500 bg-purple-50/70 dark:bg-purple-950/30'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="font-semibold text-sm">{l.lesson}</div>
              <div className="mt-0.5 text-xs text-slate-500">
                {l.parts.length} phần • {l.parts.some((p) => p.audioUrl) ? 'Có MP3 gốc' : 'Giọng đọc AI'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Dictation Player & Blanks */}
      <div className="space-y-5 lg:col-span-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          {/* Part Tabs */}
          <div className="flex flex-wrap gap-2">
            {lesson.parts.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => {
                  setPartIdx(idx);
                  setInputs({});
                  setChecked(false);
                  stopSpeaking();
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  idx === partIdx
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                Part {idx + 1}
              </button>
            ))}
          </div>

          {/* Audio Controls */}
          <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-semibold">{part.title}</div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-500">Tốc độ:</span>
                {[0.75, 1.0, 1.25].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSpeedChange(s)}
                    className={`rounded-md px-2 py-1 text-xs font-medium ${
                      speed === s
                        ? 'bg-purple-600 text-white'
                        : 'bg-white text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>

            {part.audioUrl ? (
              <audio
                ref={audioRef}
                key={part.audioUrl}
                controls
                src={part.audioUrl}
                className="mt-3 w-full"
                onPlay={() => {
                  if (audioRef.current) audioRef.current.playbackRate = speed;
                }}
              />
            ) : (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => speakText(fullSpeechText, speed)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500"
                >
                  <Play className="h-3.5 w-3.5" />
                  Nghe bài đọc (TTS {speed}x)
                </button>
                <button
                  onClick={stopSpeaking}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-medium dark:border-slate-600"
                >
                  <Square className="h-3.5 w-3.5" />
                  Dừng
                </button>
                <span className="text-xs text-slate-500">
                  (Dùng giọng đọc trình duyệt để tối ưu dung lượng web)
                </span>
              </div>
            )}
          </div>

          {/* Dictation Items */}
          <div className="mt-5 space-y-5">
            {part.items.slice(0, 6).map((item, iIdx) => (
              <div
                key={iIdx}
                className="rounded-xl border border-slate-100 p-4 dark:border-slate-800"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-bold text-purple-700 dark:text-purple-400">
                    {iIdx + 1}. {item.prompt}
                  </div>
                  <button
                    onClick={() => speakText(item.lines.map(cleanLineForSpeech).join(' '), speed)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium hover:bg-purple-50 dark:bg-slate-800"
                    title="Nghe riêng đoạn này"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe đoạn
                  </button>
                </div>

                <div className="mt-3 space-y-2.5 text-sm leading-relaxed">
                  {item.lines.map((line, lIdx) => {
                    const tokens = parseLineWithBlanks(line);
                    return (
                      <div key={lIdx} className="flex flex-wrap items-center gap-y-1.5">
                        {tokens.map((tok, tIdx) => {
                          if (tok.type === 'text') {
                            return <span key={tIdx}>{tok.value}</span>;
                          }
                          const key = `${iIdx}-${lIdx}-${tIdx}`;
                          const val = (inputs[key] || '').trim();
                          const isCorrect =
                            val.toLowerCase() === tok.value.toLowerCase();
                          return (
                            <span key={tIdx} className="mx-1 inline-flex items-center gap-1">
                              <input
                                type="text"
                                value={inputs[key] || ''}
                                onChange={(e) =>
                                  setInputs((prev) => ({ ...prev, [key]: e.target.value }))
                                }
                                placeholder={`(${tok.num})`}
                                className={`w-24 rounded-md border px-2 py-0.5 text-center text-xs font-semibold outline-none transition ${
                                  !checked
                                    ? 'border-slate-300 focus:border-purple-500 dark:border-slate-600 dark:bg-slate-800'
                                    : isCorrect
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                    : 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                                }`}
                              />
                              {(checked && !isCorrect) || showTranscript ? (
                                <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
                                  {tok.value}
                                </span>
                              ) : null}
                            </span>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={() => setChecked(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-purple-500"
            >
              <CheckCircle2 className="h-4 w-4" />
              Kiểm tra đáp án
            </button>
            <button
              onClick={() => setShowTranscript((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              {showTranscript ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showTranscript ? 'Ẩn đáp án' : 'Hiện toàn bộ đáp án'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
