import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  BookOpenCheck,
  GraduationCap,
  Headphones,
  LayoutDashboard,
  Layers,
  Map,
  Menu,
  Mic,
  Moon,
  PenTool,
  Sun,
  X,
} from 'lucide-react';
import { NavTab } from './types';
import { useProgress } from './hooks/useProgress';
import { DashboardView } from './components/DashboardView';
import { RoadmapView } from './components/RoadmapView';
import { GrammarView } from './components/GrammarView';
import { VocabularyView } from './components/VocabularyView';
import { ListeningView } from './components/ListeningView';
import { SpeakingView } from './components/SpeakingView';
import { ReadingView } from './components/ReadingView';
import { WritingView } from './components/WritingView';
import { TestsView } from './components/TestsView';

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'roadmap', label: 'Lộ trình 100 ngày', icon: Map },
  { id: 'grammar', label: 'Ngữ pháp cô đọng', icon: BookOpen },
  { id: 'vocabulary', label: 'Từ vựng SRS', icon: Layers },
  { id: 'listening', label: 'Listening & Dictation', icon: Headphones },
  { id: 'speaking', label: 'Speaking & Phát âm', icon: Mic },
  { id: 'reading', label: 'Reading', icon: BookOpenCheck },
  { id: 'writing', label: 'Writing', icon: PenTool },
  { id: 'tests', label: 'Mini & Final Test', icon: Award },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const [mobileOpen, setMobileOpen] = useState(false);

  const {
    progress,
    toggleLessonComplete,
    toggleMilestoneComplete,
    setVocabStatus,
    addTestScore,
    saveWritingDraft,
    exportProgress,
    importProgress,
  } = useProgress();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleNav = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 lg:hidden">
        <div className="flex items-center gap-2 font-bold text-indigo-600 dark:text-indigo-400">
          <GraduationCap className="h-6 w-6" />
          <span>IELTS 0 → 4.0+</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark((d) => !d)}
            className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-200 bg-white p-4 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:static lg:block lg:translate-x-0 ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="mb-6 hidden items-center justify-between lg:flex">
            <div className="flex items-center gap-2.5">
              <div className="rounded-xl bg-indigo-600 p-2 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="font-extrabold text-sm leading-tight">IELTS Zero to Hero</div>
                <div className="text-[11px] text-slate-400">Cô đọng • 4 Kỹ năng</div>
              </div>
            </div>
            <button
              onClick={() => setDark((d) => !d)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Đổi giao diện Sáng/Tối"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-6 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
            <div className="font-semibold text-slate-700 dark:text-slate-200">Mẹo học nhanh</div>
            <p className="mt-1 leading-relaxed">
              Mỗi ngày chỉ cần hoàn thành 1 thẻ Ngữ pháp + 6 Flashcard + 1 bài Nghe chép chính tả.
            </p>
          </div>
        </aside>

        {/* Backdrop for mobile */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">
          {activeTab === 'dashboard' && (
            <DashboardView
              progress={progress}
              onNavigate={handleNav}
              onExport={exportProgress}
              onImport={importProgress}
            />
          )}
          {activeTab === 'roadmap' && (
            <RoadmapView
              progress={progress}
              onToggleMilestone={toggleMilestoneComplete}
              onNavigate={handleNav}
            />
          )}
          {activeTab === 'grammar' && (
            <GrammarView progress={progress} onToggleComplete={toggleLessonComplete} />
          )}
          {activeTab === 'vocabulary' && (
            <VocabularyView progress={progress} onSetStatus={setVocabStatus} />
          )}
          {activeTab === 'listening' && <ListeningView />}
          {activeTab === 'speaking' && <SpeakingView />}
          {activeTab === 'reading' && (
            <ReadingView progress={progress} onToggleComplete={toggleLessonComplete} />
          )}
          {activeTab === 'writing' && (
            <WritingView progress={progress} onSaveDraft={saveWritingDraft} />
          )}
          {activeTab === 'tests' && (
            <TestsView progress={progress} onSaveScore={addTestScore} />
          )}
        </main>
      </div>
    </div>
  );
}
