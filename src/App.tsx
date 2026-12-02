import { useCallback, useEffect, useState } from 'react';
import { ALL_CHAPTERS, ALL_QUIZ_QUESTIONS } from './data';
import type { ChapterId, QuizQuestion } from './types/math';
import { Layout, type ActiveView } from './components/Layout';
import { HomePage } from './components/HomePage';
import { ChapterView } from './components/ChapterView';
import { CheatSheetView } from './components/CheatSheetView';
import { QuizEngine } from './components/QuizEngine';

const COMPLETED_CHAPTERS_KEY = 'math_cepat_completed_chapters_v1';
const QUIZ_STORAGE_KEY = 'math_cepat_quiz_v1';
const THEME_STORAGE_KEY = 'math_cepat_theme';

function loadCompletedChapters(): ChapterId[] {
  try {
    const raw = localStorage.getItem(COMPLETED_CHAPTERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (id): id is ChapterId =>
          id === 'bab-1' || id === 'bab-2' || id === 'bab-3' || id === 'bab-4'
      );
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function loadInitialQuizScores(questions: QuizQuestion[]): Record<number, boolean> {
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};

    // Support multiple plausible persistence shapes from QuizEngine
    if (parsed.scores && typeof parsed.scores === 'object') {
      return parsed.scores as Record<number, boolean>;
    }
    if (parsed.answers && typeof parsed.answers === 'object') {
      const result: Record<number, boolean> = {};
      for (const q of questions) {
        const chosen = parsed.answers[q.id] ?? parsed.answers[String(q.id)];
        if (typeof chosen === 'number') {
          result[q.id] = chosen === q.correctIndex;
        }
      }
      return result;
    }

    // Flat Record<number, boolean> or Record<number, number>
    const result: Record<number, boolean> = {};
    for (const q of questions) {
      const val = parsed[q.id] ?? parsed[String(q.id)];
      if (typeof val === 'boolean') {
        result[q.id] = val;
      } else if (typeof val === 'number') {
        result[q.id] = val === q.correctIndex;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>({ type: 'home' });
  const [completedChapters, setCompletedChapters] = useState<ChapterId[]>(loadCompletedChapters);
  const [quizScores, setQuizScores] = useState<Record<number, boolean>>(() =>
    loadInitialQuizScores(ALL_QUIZ_QUESTIONS)
  );
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem(THEME_STORAGE_KEY, 'dark');
      } catch {
        // ignore
      }
    } else {
      document.documentElement.classList.remove('dark');
      try {
        localStorage.setItem(THEME_STORAGE_KEY, 'light');
      } catch {
        // ignore
      }
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(COMPLETED_CHAPTERS_KEY, JSON.stringify(completedChapters));
    } catch {
      // ignore
    }
  }, [completedChapters]);

  const handleNavigate = useCallback((view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleToggleComplete = useCallback((chapterId: ChapterId) => {
    setCompletedChapters((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  }, []);

  const handleScoreUpdate = useCallback((scores: Record<number, boolean>) => {
    setQuizScores(scores);
  }, []);

  const renderContent = () => {
    if (activeView.type === 'home') {
      return (
        <HomePage
          chapters={ALL_CHAPTERS}
          quizQuestions={ALL_QUIZ_QUESTIONS}
          completedChapters={completedChapters}
          quizScores={quizScores}
          onNavigate={handleNavigate}
        />
      );
    }

    if (activeView.type === 'chapter') {
      const idx = ALL_CHAPTERS.findIndex((c) => c.id === activeView.chapterId);
      const chapter = ALL_CHAPTERS[idx] ?? ALL_CHAPTERS[0];
      const nextChapter = idx >= 0 && idx < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[idx + 1] : undefined;

      return (
        <ChapterView
          chapter={chapter}
          nextChapter={nextChapter}
          isCompleted={completedChapters.includes(chapter.id)}
          focusSoal={activeView.focusSoal}
          onToggleComplete={handleToggleComplete}
          onStartChapterQuiz={(chapterId) =>
            handleNavigate({ type: 'quiz', initialChapter: chapterId })
          }
          onSelectChapter={(chapterId) => handleNavigate({ type: 'chapter', chapterId })}
          onGoHome={() => handleNavigate({ type: 'home' })}
        />
      );
    }

    if (activeView.type === 'cheatsheet') {
      return (
        <CheatSheetView
          chapters={ALL_CHAPTERS}
          initialChapter={activeView.initialChapter ?? 'all'}
          onOpenChapter={(chapterId) => handleNavigate({ type: 'chapter', chapterId })}
        />
      );
    }

    return (
      <div className="space-y-4">
        <QuizEngine
          key={activeView.initialChapter ?? 'all'}
          questions={ALL_QUIZ_QUESTIONS}
          initialChapterFilter={activeView.initialChapter ?? 'all'}
          onScoreUpdate={handleScoreUpdate}
        />
      </div>
    );
  };

  return (
    <Layout
      chapters={ALL_CHAPTERS}
      quizQuestions={ALL_QUIZ_QUESTIONS}
      activeView={activeView}
      completedChapters={completedChapters}
      quizScores={quizScores}
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode((d) => !d)}
      onNavigate={handleNavigate}
    >
      {renderContent()}
    </Layout>
  );
}

export default App;
