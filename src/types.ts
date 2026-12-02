export type Level = 'basic' | 'intermediate' | 'advanced';

export type NavTab =
  | 'dashboard'
  | 'roadmap'
  | 'grammar'
  | 'vocabulary'
  | 'listening'
  | 'speaking'
  | 'reading'
  | 'writing'
  | 'tests';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarLesson {
  id: string;
  level: Level;
  title: string;
  subtitle: string;
  summary: string;
  formulas: { label: string; formula: string; note?: string }[];
  usages: string[];
  examples: { en: string; vi: string }[];
  commonMistakes: { wrong: string; right: string; why: string }[];
  mindmapLessonMatch?: string;
  quiz: QuizQuestion[];
}

export interface VocabWord {
  id: string;
  word: string;
  ipa: string;
  pos: string;
  meaning: string;
  example: string;
  collocation?: string;
}

export interface VocabTopic {
  id: string;
  level: Level;
  title: string;
  description: string;
  words: VocabWord[];
}

export interface PronunciationLesson {
  id: string;
  level: Level;
  title: string;
  summary: string;
  rules: { title: string; detail: string; examples: string[] }[];
  drills: { text: string; ipa?: string; tip: string }[];
  audioFolderMatch?: string;
}

export interface DictationItem {
  prompt: string;
  lines: string[];
}

export interface DictationPart {
  id: string;
  title: string;
  audioUrl: string | null;
  items: DictationItem[];
}

export interface DictationLesson {
  id: string;
  lesson: string;
  parts: DictationPart[];
}

export interface ReadingPassage {
  id: string;
  level: Level;
  title: string;
  topic: string;
  passage: string[];
  highlights: { word: string; meaning: string }[];
  questions: QuizQuestion[];
}

export interface WritingTask {
  id: string;
  level: Level;
  title: string;
  type: 'sentence' | 'paragraph' | 'task1' | 'task2';
  prompt: string;
  grammarFocus: string;
  usefulStructures: string[];
  modelAnswer: string;
  rubric: string[];
}

export interface SpeakingCueCard {
  id: string;
  level: Level;
  part: 'Part 1' | 'Part 2';
  topic: string;
  questions: string[];
  usefulVocab: string[];
  sampleAnswer: string;
}

export interface MockTest {
  id: string;
  title: string;
  level: Level;
  durationMinutes: number;
  description: string;
  questions: QuizQuestion[];
}

export interface RoadmapStage {
  id: string;
  level: Level;
  title: string;
  targetBand: string;
  days: string;
  description: string;
  milestones: {
    id: string;
    dayRange: string;
    title: string;
    tab: NavTab;
    itemId?: string;
  }[];
}

export type SrsStatus = 'new' | 'learning' | 'mastered';

export interface UserProgress {
  completedLessons: string[];
  completedMilestones: string[];
  vocabSrs: Record<string, SrsStatus>;
  testScores: {
    testId: string;
    title: string;
    score: number;
    total: number;
    date: string;
  }[];
  writingDrafts: Record<string, string>;
  streakDays: number;
  lastStudyDate: string;
  dailyMinutes: number;
}
