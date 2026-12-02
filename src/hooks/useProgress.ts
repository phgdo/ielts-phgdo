import { useState, useEffect, useCallback } from 'react';
import { SrsStatus, UserProgress } from '../types';

const STORAGE_KEY = 'ielts_phgdo_progress_v1';

const todayStr = () => new Date().toISOString().slice(0, 10);

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  completedMilestones: [],
  vocabSrs: {},
  testScores: [],
  writingDrafts: {},
  streakDays: 1,
  lastStudyDate: todayStr(),
  dailyMinutes: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as UserProgress;
      const today = todayStr();
      if (parsed.lastStudyDate !== today) {
        const prev = new Date(parsed.lastStudyDate);
        const curr = new Date(today);
        const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
          streakDays: diffDays === 1 ? (parsed.streakDays || 0) + 1 : 1,
          lastStudyDate: today,
        };
      }
      return { ...DEFAULT_PROGRESS, ...parsed };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const toggleLessonComplete = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(id);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((x) => x !== id)
          : [...prev.completedLessons, id],
      };
    });
  }, []);

  const toggleMilestoneComplete = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.completedMilestones.includes(id);
      return {
        ...prev,
        completedMilestones: exists
          ? prev.completedMilestones.filter((x) => x !== id)
          : [...prev.completedMilestones, id],
      };
    });
  }, []);

  const setVocabStatus = useCallback((wordId: string, status: SrsStatus) => {
    setProgress((prev) => ({
      ...prev,
      vocabSrs: { ...prev.vocabSrs, [wordId]: status },
    }));
  }, []);

  const addTestScore = useCallback((testId: string, title: string, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      testScores: [
        { testId, title, score, total, date: new Date().toISOString() },
        ...prev.testScores.slice(0, 29),
      ],
    }));
  }, []);

  const saveWritingDraft = useCallback((taskId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      writingDrafts: { ...prev.writingDrafts, [taskId]: text },
    }));
  }, []);

  const exportProgress = useCallback(() => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ielts-phgdo-progress-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [progress]);

  const importProgress = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(String(e.target?.result || '{}'));
        setProgress({ ...DEFAULT_PROGRESS, ...parsed });
      } catch {
        alert('File JSON không hợp lệ.');
      }
    };
    reader.readAsText(file);
  }, []);

  return {
    progress,
    toggleLessonComplete,
    toggleMilestoneComplete,
    setVocabStatus,
    addTestScore,
    saveWritingDraft,
    exportProgress,
    importProgress,
  };
}
