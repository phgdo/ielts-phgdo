import React, { useRef, useState } from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';
import { PRONUNCIATION_LESSONS } from '../data/pronunciation';
import { SPEAKING_CARDS } from '../data/skills';
import pronAudioRaw from '../data/pronunciation_audio.json';
import { speakText } from '../utils/speech';
import { CorpusBrowser } from './CorpusBrowser';

interface PronAudio {
  level: string;
  folder: string;
  name: string;
  url: string;
}

const PRON_AUDIOS = pronAudioRaw as PronAudio[];

export const SpeakingView: React.FC = () => {
  const [tab, setTab] = useState<'pronunciation' | 'cuecards' | 'corpus'>('pronunciation');
  const [recording, setRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mr.start();
      mediaRecorderRef.current = mr;
      setRecording(true);
    } catch {
      alert('Không thể truy cập micro. Hãy cấp quyền micro cho trình duyệt.');
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  return (
    <div className="space-y-6">
      {/* Header + Recorder Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center">
        <div>
          <h2 className="text-xl font-bold">Speaking & Phát âm chuẩn IPA</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Luyện IPA, Chunking, Nối âm và tự ghi âm giọng nói ngay trên trình duyệt.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!recording ? (
            <button
              onClick={startRecording}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500"
            >
              <Mic className="h-4 w-4" />
              Ghi âm giọng bạn
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="inline-flex animate-pulse items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
            >
              <Square className="h-4 w-4" />
              Dừng ghi âm
            </button>
          )}
          {recordedUrl && (
            <audio controls src={recordedUrl} className="h-9 max-w-[220px]" />
          )}
        </div>
      </div>

      {/* Mode Switch */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('pronunciation')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold ${
            tab === 'pronunciation'
              ? 'bg-rose-600 text-white'
              : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          1. Phát âm (Cơ bản → Nâng cao)
        </button>
        <button
          onClick={() => setTab('cuecards')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold ${
            tab === 'cuecards'
              ? 'bg-rose-600 text-white'
              : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          2. IELTS Speaking Cue Cards
        </button>
        <button
          onClick={() => setTab('corpus')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold ${
            tab === 'corpus'
              ? 'bg-rose-600 text-white'
              : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          3. Kho bài tập Phát âm gốc
        </button>
      </div>

      {tab === 'corpus' ? (
        <CorpusBrowser defaultModule="pronunciation" />
      ) : tab === 'pronunciation' ? (
        <div className="space-y-5">
          {PRONUNCIATION_LESSONS.map((lesson) => {
            const sampleAudios = PRON_AUDIOS.filter((a) => a.level === lesson.level).slice(0, 4);
            return (
              <div
                key={lesson.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="text-lg font-bold">{lesson.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{lesson.summary}</p>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {lesson.rules.map((r, i) => (
                    <div key={i} className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                      <div className="font-semibold text-sm text-rose-600 dark:text-rose-400">
                        {r.title}
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{r.detail}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {r.examples.map((ex, j) => (
                          <span
                            key={j}
                            className="rounded bg-white px-2 py-0.5 font-mono text-xs dark:bg-slate-900"
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    Câu luyện đọc (Shadowing)
                  </div>
                  <div className="mt-2 space-y-2">
                    {lesson.drills.map((d, i) => (
                      <div
                        key={i}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-slate-100 p-3 sm:flex-row sm:items-center dark:border-slate-800"
                      >
                        <div>
                          <div className="font-medium text-sm">{d.text}</div>
                          <div className="text-xs text-slate-500">{d.tip}</div>
                        </div>
                        <button
                          onClick={() => speakText(d.text, 0.9)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-950 dark:text-rose-300"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          Nghe mẫu
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {sampleAudios.length > 0 && (
                  <div className="mt-4">
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-400">
                      Audio gốc từ khóa học
                    </div>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {sampleAudios.map((a, idx) => (
                        <div key={idx} className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800">
                          <div className="truncate text-xs font-medium mb-1">{a.name}</div>
                          <audio controls src={a.url} className="h-8 w-full" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SPEAKING_CARDS.map((card) => (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                  {card.part}
                </span>
                <h3 className="mt-2 font-bold">{card.topic}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {card.questions.map((q, i) => (
                    <li key={i}>• {q}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {card.usefulVocab.map((v, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium dark:bg-slate-800"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/70">
                <div className="flex items-center justify-between font-semibold text-slate-700 dark:text-slate-200">
                  <span>Bài mẫu gợi ý</span>
                  <button
                    onClick={() => speakText(card.sampleAnswer, 0.95)}
                    className="inline-flex items-center gap-1 text-rose-600 hover:underline"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe
                  </button>
                </div>
                <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-300">
                  {card.sampleAnswer}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
