import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Flag,
  GraduationCap,
  Layers,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  XCircle,
  Zap,
} from 'lucide-react';
import { ChapterId, QuizQuestion, SolutionStep } from '../types/math';
import { MathBlock, MathText } from './MathText';

/* ============================================================================
 * Constants & Helpers
 * ============================================================================ */

const STORAGE_KEY = 'math_cepat_quiz_v1';
const EXAM_DURATION_SECONDS = 90 * 60; // 90 menit (5400 detik — resmi ASAS)
const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

const CHAPTER_LABELS: Record<ChapterId, { short: string; full: string; range: string }> = {
  'bab-1': { short: 'Bab 1', full: 'Limit Fungsi & Trigonometri', range: 'No. 1–5' },
  'bab-2': { short: 'Bab 2', full: 'Limit Tak Hingga', range: 'No. 6–8' },
  'bab-3': { short: 'Bab 3', full: 'Turunan & Aplikasi', range: 'No. 9–20' },
  'bab-4': { short: 'Bab 4', full: 'Irisan Kerucut: Elips', range: 'No. 21–25' },
};

const CHAPTER_ORDER: ChapterId[] = ['bab-1', 'bab-2', 'bab-3', 'bab-4'];

interface PersistedQuizData {
  practiceAnswers: Record<number, number>;
}

function loadPersistedAnswers(): Record<number, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<PersistedQuizData> | Record<string, number>;
    if (parsed && typeof parsed === 'object' && 'practiceAnswers' in parsed && parsed.practiceAnswers) {
      return parsed.practiceAnswers as Record<number, number>;
    }
    return {};
  } catch {
    return {};
  }
}

function savePersistedAnswers(practiceAnswers: Record<number, number>): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: PersistedQuizData = { practiceAnswers };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

function formatTimer(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function difficultyBadgeClass(diff: QuizQuestion['difficulty']): string {
  switch (diff) {
    case 'Dasar':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60';
    case 'Menengah':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800/60';
    case 'HOTS':
      return 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300 border-rose-200 dark:border-rose-800/60';
  }
}

function getAkmFormatMeta(questionId: number): { label: string; badgeClass: string } {
  if (questionId === 1 || questionId === 9 || questionId === 21) {
    return {
      label: 'AKM Multiple Response',
      badgeClass:
        'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800/70',
    };
  }
  if (questionId === 2) {
    return {
      label: 'AKM Complete (3 Pernyataan)',
      badgeClass:
        'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300 border-teal-200 dark:border-teal-800/70',
    };
  }
  if (questionId === 8 || questionId === 20 || questionId === 25) {
    return {
      label: 'AKM Benar / Salah',
      badgeClass:
        'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800/70',
    };
  }
  return {
    label: 'AKM Pilihan Ganda',
    badgeClass:
      'bg-[#F3EFE8] text-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700',
  };
}

/**
 * Safely renders step.math regardless of whether content authors provided raw TeX
 * or $-wrapped / $$-wrapped strings.
 */
const StepMathDisplay: React.FC<{ math: string }> = ({ math }) => {
  const trimmed = math.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
    return <MathBlock tex={trimmed.slice(2, -2).trim()} />;
  }
  if (trimmed.startsWith('$') && trimmed.endsWith('$') && !trimmed.slice(1, -1).includes('$')) {
    return <MathBlock tex={trimmed.slice(1, -1).trim()} />;
  }
  if (trimmed.includes('$')) {
    return <MathText text={trimmed} className="text-sm" />;
  }
  return <MathBlock tex={trimmed} />;
};

/* ============================================================================
 * Reusable Fast-Trick Solution Panel
 * ============================================================================ */

const FastSolutionPanel: React.FC<{
  question: QuizQuestion;
  selectedIndex: number | undefined;
}> = ({ question, selectedIndex }) => {
  const [showRegular, setShowRegular] = useState(false);
  const isCorrect = selectedIndex === question.correctIndex;
  const isUnanswered = selectedIndex === undefined;

  return (
    <div className="mt-5 space-y-4">
      {/* Status Banner */}
      <div
        className={`p-4 rounded-xl border flex flex-wrap items-start justify-between gap-3 ${
          isUnanswered
            ? 'bg-zinc-100 dark:bg-zinc-800/70 border-zinc-300 dark:border-zinc-700'
            : isCorrect
            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
            : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
        }`}
      >
        <div className="flex items-start gap-3">
          {isUnanswered ? (
            <AlertTriangle className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
          ) : isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          )}
          <div>
            <div
              className={`font-bold text-sm sm:text-base ${
                isUnanswered
                  ? 'text-zinc-800 dark:text-zinc-200'
                  : isCorrect
                  ? 'text-emerald-800 dark:text-emerald-300'
                  : 'text-rose-800 dark:text-rose-300'
              }`}
            >
              {isUnanswered
                ? `Belum Dijawab — Jawaban Benar: ${OPTION_LETTERS[question.correctIndex]}`
                : isCorrect
                ? `Benar! Jawaban tepat: ${OPTION_LETTERS[question.correctIndex]}`
                : `Kurang Tepat — Pilihanmu: ${OPTION_LETTERS[selectedIndex]}, Jawaban Benar: ${OPTION_LETTERS[question.correctIndex]}`}
            </div>
            <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-1">
              <span className="font-semibold">Kunci: </span>
              <MathText text={question.options[question.correctIndex]} />
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300/70 dark:border-amber-800">
          <Zap className="w-3.5 h-3.5" />
          {question.fastTrickUsed}
        </span>
      </div>

      {/* Cara Cepat Step-by-Step Card */}
      <div className="rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/90 dark:border-amber-800/60 overflow-hidden">
        <div className="px-4 py-3 bg-amber-100/70 dark:bg-amber-950/40 border-b border-amber-200/80 dark:border-amber-800/60 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-300">
            <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Pembahasan Cara Cepat (Step-by-Step)</span>
          </div>
          <span className="text-[11px] font-mono font-semibold text-amber-800/80 dark:text-amber-400/80">
            {question.fastSteps.length} Langkah Kilat
          </span>
        </div>

        <ol className="p-4 space-y-3.5">
          {question.fastSteps.map((step: SolutionStep, idx: number) => (
            <li
              key={idx}
              className="relative pl-9"
            >
              <span className="absolute left-0 top-0.5 w-6 h-6 rounded-full bg-amber-600 text-white font-mono text-xs font-bold flex items-center justify-center shadow-sm">
                {idx + 1}
              </span>
              <div className="space-y-1.5">
                <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  <MathText text={step.title} />
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  <MathText text={step.explanation} />
                </p>
                {step.math && (
                  <div className="px-3 py-2 rounded-lg bg-white dark:bg-zinc-900/90 border border-amber-200/70 dark:border-zinc-800 overflow-x-auto">
                    <StepMathDisplay math={step.math} />
                  </div>
                )}
                {step.tip && (
                  <div className="inline-flex items-start gap-1.5 text-xs text-amber-900 dark:text-amber-300 bg-amber-100/70 dark:bg-amber-950/50 px-2.5 py-1.5 rounded-lg">
                    <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <span>
                      <MathText text={step.tip} />
                    </span>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Catatan Cara Reguler */}
      <div className="rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/80 dark:border-blue-900/60 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowRegular((v) => !v)}
          className="w-full px-4 py-2.5 flex items-center justify-between text-left text-xs sm:text-sm font-semibold text-blue-800 dark:text-blue-300 hover:bg-blue-100/50 dark:hover:bg-blue-950/40 transition-colors"
        >
          <span className="inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Catatan Cara Reguler (Konsep Buku Teks)
          </span>
          {showRegular ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {showRegular && (
          <div className="px-4 pb-3.5 pt-1 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed border-t border-blue-200/60 dark:border-blue-900/50">
            <MathText text={question.regularNote} />
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * Main Component: QuizEngine
 * ============================================================================ */

export interface QuizEngineProps {
  questions: QuizQuestion[];
  initialChapterFilter?: ChapterId | 'all';
  onScoreUpdate?: (scores: Record<number, boolean>) => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  questions,
  initialChapterFilter = 'all',
  onScoreUpdate,
}) => {
  const sortedQuestions = useMemo(
    () => [...questions].sort((a, b) => a.id - b.id),
    [questions]
  );

  // Mode: 'practice' (default) vs 'exam'
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');

  // Persisted practice answers: questionId -> selected option index
  const [practiceAnswers, setPracticeAnswers] = useState<Record<number, number>>(() =>
    loadPersistedAnswers()
  );
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  // Practice mode state
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>(initialChapterFilter);
  const [practiceIdx, setPracticeIdx] = useState<number>(0);

  // Exam mode state
  const [examAnswers, setExamAnswers] = useState<Record<number, number>>({});
  const [examFlags, setExamFlags] = useState<Record<number, boolean>>({});
  const [examIdx, setExamIdx] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(EXAM_DURATION_SECONDS);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [examSubmitted, setExamSubmitted] = useState<boolean>(false);
  const [confirmSubmit, setConfirmSubmit] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');
  const [expandedReviewIds, setExpandedReviewIds] = useState<Record<number, boolean>>({});

  // Keep latest onScoreUpdate callback in ref to prevent effect loops
  const onScoreUpdateRef = useRef(onScoreUpdate);
  onScoreUpdateRef.current = onScoreUpdate;

  // Sync external initialChapterFilter changes
  useEffect(() => {
    setChapterFilter(initialChapterFilter);
    setPracticeIdx(0);
    if (initialChapterFilter !== 'all') {
      setMode('practice');
    }
  }, [initialChapterFilter]);

  // Persist practice answers & report scores upstream
  useEffect(() => {
    savePersistedAnswers(practiceAnswers);
    const scores: Record<number, boolean> = {};
    for (const q of sortedQuestions) {
      if (practiceAnswers[q.id] !== undefined) {
        scores[q.id] = practiceAnswers[q.id] === q.correctIndex;
      }
    }
    onScoreUpdateRef.current?.(scores);
  }, [practiceAnswers, sortedQuestions]);

  // Exam countdown timer
  useEffect(() => {
    if (mode !== 'exam' || examSubmitted || !timerRunning) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, examSubmitted, timerRunning]);

  // Auto-submit when exam timer hits 0
  useEffect(() => {
    if (mode === 'exam' && !examSubmitted && timeLeft === 0) {
      handleFinishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, mode, examSubmitted]);

  // Filtered questions for Practice Mode
  const filteredPracticeQuestions = useMemo(() => {
    if (chapterFilter === 'all') return sortedQuestions;
    return sortedQuestions.filter((q) => q.chapterId === chapterFilter);
  }, [sortedQuestions, chapterFilter]);

  const safePracticeIdx = Math.min(practiceIdx, Math.max(0, filteredPracticeQuestions.length - 1));
  const currentPracticeQ = filteredPracticeQuestions[safePracticeIdx];

  const safeExamIdx = Math.min(examIdx, Math.max(0, sortedQuestions.length - 1));
  const currentExamQ = sortedQuestions[safeExamIdx];

  // Overall Practice Stats
  const practiceStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of sortedQuestions) {
      if (practiceAnswers[q.id] !== undefined) {
        answered += 1;
        if (practiceAnswers[q.id] === q.correctIndex) correct += 1;
      }
    }
    return { answered, correct, total: sortedQuestions.length };
  }, [sortedQuestions, practiceAnswers]);

  // Exam Analytics
  const examAnalytics = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const byChapter: Record<ChapterId, { total: number; correct: number; answered: number }> = {
      'bab-1': { total: 0, correct: 0, answered: 0 },
      'bab-2': { total: 0, correct: 0, answered: 0 },
      'bab-3': { total: 0, correct: 0, answered: 0 },
      'bab-4': { total: 0, correct: 0, answered: 0 },
    };

    for (const q of sortedQuestions) {
      byChapter[q.chapterId].total += 1;
      const ans = examAnswers[q.id];
      if (ans === undefined) {
        unanswered += 1;
      } else {
        byChapter[q.chapterId].answered += 1;
        if (ans === q.correctIndex) {
          correct += 1;
          byChapter[q.chapterId].correct += 1;
        } else {
          wrong += 1;
        }
      }
    }

    const total = sortedQuestions.length || 1;
    const score = Math.round((correct / total) * 100);
    const weakChapters = CHAPTER_ORDER.filter((cid) => {
      const stat = byChapter[cid];
      return stat.total > 0 && stat.correct / stat.total < 0.75;
    });

    return { correct, wrong, unanswered, total: sortedQuestions.length, score, byChapter, weakChapters };
  }, [sortedQuestions, examAnswers]);

  const handleSelectPracticeOption = (questionId: number, optionIndex: number) => {
    setPracticeAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleClearSinglePractice = (questionId: number) => {
    setPracticeAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleResetAllProgress = () => {
    setPracticeAnswers({});
    setConfirmReset(false);
    setPracticeIdx(0);
  };

  const handleSwitchMode = (nextMode: 'practice' | 'exam') => {
    setMode(nextMode);
    if (nextMode === 'exam' && !examSubmitted) {
      setTimerRunning(true);
    }
  };

  const handleFinishExam = () => {
    setTimerRunning(false);
    setExamSubmitted(true);
    setConfirmSubmit(false);
    // Sync submitted exam answers into persisted progress so dashboard reflects score
    if (Object.keys(examAnswers).length > 0) {
      setPracticeAnswers((prev) => ({ ...prev, ...examAnswers }));
    }
    // Auto-expand wrong answers for immediate review
    const initialExpanded: Record<number, boolean> = {};
    for (const q of sortedQuestions) {
      if (examAnswers[q.id] !== q.correctIndex) {
        initialExpanded[q.id] = true;
      }
    }
    setExpandedReviewIds(initialExpanded);
  };

  const handleRestartExam = () => {
    setExamAnswers({});
    setExamFlags({});
    setExamIdx(0);
    setTimeLeft(EXAM_DURATION_SECONDS);
    setExamSubmitted(false);
    setConfirmSubmit(false);
    setReviewFilter('all');
    setTimerRunning(true);
  };

  const toggleExamFlag = (questionId: number) => {
    setExamFlags((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const examAnsweredCount = Object.keys(examAnswers).length;
  const examFlaggedCount = Object.values(examFlags).filter(Boolean).length;
  const timeUsedSeconds = EXAM_DURATION_SECONDS - timeLeft;

  if (sortedQuestions.length === 0) {
    return (
      <div className="p-8 text-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Belum ada soal yang dimuat.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Mode Switcher + Progress Summary Header */}
      <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Segmented Mode Switcher */}
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/70">
            <button
              type="button"
              onClick={() => handleSwitchMode('practice')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                mode === 'practice'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Mode Latihan Cerdas</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('exam')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                mode === 'exam'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Simulasi Tryout 25 Soal</span>
            </button>
          </div>

          {/* Persistent Progress Pill & Reset */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FAF8F5] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs font-mono">
              <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-zinc-600 dark:text-zinc-400">Progres:</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {practiceStats.answered}/{practiceStats.total}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">|</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {practiceStats.correct} Benar
              </span>
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                disabled={practiceStats.answered === 0}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/40 dark:hover:text-rose-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Reset Progres
              </button>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs">
                <span className="font-semibold text-rose-700 dark:text-rose-300">Hapus riwayat?</span>
                <button
                  type="button"
                  onClick={handleResetAllProgress}
                  className="px-2 py-0.5 rounded bg-rose-600 text-white font-bold hover:bg-rose-700"
                >
                  Ya
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-semibold"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mode Description */}
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          {mode === 'practice'
            ? 'Pilih jawaban untuk langsung melihat koreksi instan dan pembahasan Cara Cepat step-by-step. Jawaban tersimpan otomatis.'
            : 'Simulasi ujian penuh 25 soal (90 menit) tanpa bocoran jawaban di tengah jalan. Selesaikan untuk melihat analisis akurasi per Bab.'}
        </p>
      </div>

      {/* ====================================================================
          MODE 1: LATIHAN CERDAS (PRACTICE MODE)
         ==================================================================== */}
      {mode === 'practice' && currentPracticeQ && (
        <div className="space-y-5">
          {/* Chapter Filter Bar */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setChapterFilter('all');
                setPracticeIdx(0);
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                chapterFilter === 'all'
                  ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                  : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-400'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Semua ({sortedQuestions.length})</span>
            </button>

            {CHAPTER_ORDER.map((cid) => {
              const chapQs = sortedQuestions.filter((q) => q.chapterId === cid);
              const chapCorrect = chapQs.filter(
                (q) => practiceAnswers[q.id] === q.correctIndex
              ).length;
              const isSelected = chapterFilter === cid;
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => {
                    setChapterFilter(cid);
                    setPracticeIdx(0);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                    isSelected
                      ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                      : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-blue-400'
                  }`}
                >
                  <span>{CHAPTER_LABELS[cid].short}</span>
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md tabular-nums ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {chapCorrect}/{chapQs.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Compact Question Number Strip */}
          <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Pilih Nomor Soal ({filteredPracticeQuestions.length} Soal)
              </span>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                Soal {safePracticeIdx + 1} dari {filteredPracticeQuestions.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {filteredPracticeQuestions.map((q, idx) => {
                const ans = practiceAnswers[q.id];
                const isCurrent = idx === safePracticeIdx;
                const isRight = ans !== undefined && ans === q.correctIndex;
                const isWrong = ans !== undefined && ans !== q.correctIndex;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setPracticeIdx(idx)}
                    className={`w-8 h-8 rounded-lg font-mono text-xs font-bold transition-all tabular-nums ${
                      isCurrent
                        ? 'ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-zinc-900 '
                        : ''
                    }${
                      isRight
                        ? 'bg-emerald-600 text-white'
                        : isWrong
                        ? 'bg-rose-600 text-white'
                        : isCurrent
                        ? 'bg-blue-700 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Question Card */}
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 shadow-sm">
            {/* Meta Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-700 text-white">
                  Soal #{currentPracticeQ.id}
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                    getAkmFormatMeta(currentPracticeQ.id).badgeClass
                  }`}
                >
                  {getAkmFormatMeta(currentPracticeQ.id).label}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  {CHAPTER_LABELS[currentPracticeQ.chapterId].short}: {currentPracticeQ.subtopic}
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${difficultyBadgeClass(
                    currentPracticeQ.difficulty
                  )}`}
                >
                  {currentPracticeQ.difficulty}
                </span>
              </div>

              {practiceAnswers[currentPracticeQ.id] !== undefined && (
                <button
                  type="button"
                  onClick={() => handleClearSinglePractice(currentPracticeQ.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-blue-700 dark:text-zinc-400 dark:hover:text-blue-400"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Coba Ulang
                </button>
              )}
            </div>

            {/* Question Prompt */}
            <div className="py-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-100 leading-relaxed font-medium">
              <MathText text={currentPracticeQ.question} />
            </div>

            {/* Options A-E */}
            <div className="space-y-2.5">
              {currentPracticeQ.options.map((opt, optIdx) => {
                const chosen = practiceAnswers[currentPracticeQ.id];
                const hasAnswered = chosen !== undefined;
                const isSelected = chosen === optIdx;
                const isCorrectOpt = optIdx === currentPracticeQ.correctIndex;

                let btnStyle =
                  'bg-[#FAF8F5] dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/20 text-zinc-800 dark:text-zinc-200';
                let letterStyle =
                  'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700';

                if (hasAnswered) {
                  if (isCorrectOpt) {
                    btnStyle =
                      'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                    letterStyle = 'bg-emerald-600 text-white border-emerald-600';
                  } else if (isSelected && !isCorrectOpt) {
                    btnStyle =
                      'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-100';
                    letterStyle = 'bg-rose-600 text-white border-rose-600';
                  } else {
                    btnStyle =
                      'bg-zinc-50/70 dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-500 opacity-75';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectPracticeOption(currentPracticeQ.id, optIdx)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all flex items-center gap-3.5 ${btnStyle}`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg border font-mono text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${letterStyle}`}
                    >
                      {OPTION_LETTERS[optIdx]}
                    </span>
                    <div className="flex-1 min-w-0 text-sm sm:text-base leading-relaxed py-0.5 break-words">
                      <MathText text={opt} />
                    </div>
                    {hasAnswered && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                    {hasAnswered && isSelected && !isCorrectOpt && (
                      <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Cara Cepat Step-by-Step Feedback */}
            {practiceAnswers[currentPracticeQ.id] !== undefined && (
              <FastSolutionPanel
                question={currentPracticeQ}
                selectedIndex={practiceAnswers[currentPracticeQ.id]}
              />
            )}

            {/* Bottom Prev / Next Controls */}
            <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setPracticeIdx((i) => Math.max(0, i - 1))}
                disabled={safePracticeIdx === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Sebelumnya
              </button>

              <button
                type="button"
                onClick={() =>
                  setPracticeIdx((i) => Math.min(filteredPracticeQuestions.length - 1, i + 1))
                }
                disabled={safePracticeIdx >= filteredPracticeQuestions.length - 1}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Soal Berikutnya
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODE 2: SIMULASI UJIAN (TRYOUT 25 SOAL)
         ==================================================================== */}
      {mode === 'exam' && !examSubmitted && currentExamQ && (
        <div className="space-y-5">
          {/* Exam Sticky Control Bar */}
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            {/* Timer */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-base font-bold tabular-nums border ${
                  timeLeft <= 60
                    ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800 animate-pulse'
                    : timeLeft <= 300
                    ? 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
                    : 'bg-[#FAF8F5] text-zinc-900 border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:border-zinc-800'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatTimer(timeLeft)}</span>
              </div>

              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {timerRunning ? 'Pause' : 'Lanjut'}
              </button>

              <button
                type="button"
                onClick={handleRestartExam}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                title="Reset waktu & jawaban simulasi"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            {/* Status & Finish Button */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="text-xs font-mono text-zinc-600 dark:text-zinc-400 tabular-nums">
                Terjawab:{' '}
                <strong className="text-emerald-700 dark:text-emerald-400">
                  {examAnsweredCount}/{sortedQuestions.length}
                </strong>
                {examFlaggedCount > 0 && (
                  <>
                    {' '}
                    · Ragu:{' '}
                    <strong className="text-amber-600 dark:text-amber-400">{examFlaggedCount}</strong>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (examAnsweredCount < sortedQuestions.length) {
                    setConfirmSubmit(true);
                  } else {
                    handleFinishExam();
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                Selesai &amp; Lihat Analisis
              </button>
            </div>
          </div>

          {/* Inline Submit Confirmation (no blocking window.confirm) */}
          {confirmSubmit && (
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200 font-medium">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>
                  Masih ada{' '}
                  <strong>{sortedQuestions.length - examAnsweredCount} soal</strong> belum dijawab.
                  Yakin ingin mengakhiri simulasi dan melihat analisis?
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFinishExam}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  Ya, Lihat Analisis
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(false)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-700"
                >
                  Kembali Mengerjakan
                </button>
              </div>
            </div>
          )}

          {/* Exam Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Main Exam Question Card */}
            <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-600 text-white">
                    Tryout #{currentExamQ.id}
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                      getAkmFormatMeta(currentExamQ.id).badgeClass
                    }`}
                  >
                    {getAkmFormatMeta(currentExamQ.id).label}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    {CHAPTER_LABELS[currentExamQ.chapterId].short}: {currentExamQ.subtopic}
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${difficultyBadgeClass(
                      currentExamQ.difficulty
                    )}`}
                  >
                    {currentExamQ.difficulty}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleExamFlag(currentExamQ.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    examFlags[currentExamQ.id]
                      ? 'bg-amber-100 text-amber-800 border-amber-400 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-700'
                      : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-amber-400'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  {examFlags[currentExamQ.id] ? 'Ditandai Ragu-Ragu' : 'Tandai Ragu-Ragu'}
                </button>
              </div>

              <div className="py-5 text-base sm:text-lg text-zinc-900 dark:text-zinc-100 leading-relaxed font-medium">
                <MathText text={currentExamQ.question} />
              </div>

              {/* Exam Options (no reveal until submitted) */}
              <div className="space-y-2.5">
                {currentExamQ.options.map((opt, optIdx) => {
                  const isSelected = examAnswers[currentExamQ.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() =>
                        setExamAnswers((prev) => ({ ...prev, [currentExamQ.id]: optIdx }))
                      }
                      className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all flex items-center gap-3.5 ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-600 text-blue-950 dark:text-blue-100 shadow-sm'
                          : 'bg-[#FAF8F5] dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800 hover:border-blue-400 text-zinc-800 dark:text-zinc-200'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-lg border font-mono text-sm font-bold flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700'
                        }`}
                      >
                        {OPTION_LETTERS[optIdx]}
                      </span>
                      <div className="flex-1 min-w-0 text-sm sm:text-base leading-relaxed py-0.5 break-words">
                        <MathText text={opt} />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExamIdx((i) => Math.max(0, i - 1))}
                  disabled={safeExamIdx === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setExamIdx((i) => Math.min(sortedQuestions.length - 1, i + 1))
                  }
                  disabled={safeExamIdx >= sortedQuestions.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Berikutnya
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Sidebar: 1-25 Navigator Grid */}
            <aside className="lg:col-span-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Navigasi Soal (1–{sortedQuestions.length})
                </h4>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  #{currentExamQ.id}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {sortedQuestions.map((q, idx) => {
                  const isCurrent = idx === safeExamIdx;
                  const isAnswered = examAnswers[q.id] !== undefined;
                  const isFlagged = !!examFlags[q.id];

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setExamIdx(idx)}
                      className={`relative h-10 rounded-lg font-mono text-xs font-bold transition-all tabular-nums ${
                        isCurrent ? 'ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-zinc-900 ' : ''
                      }${
                        isFlagged
                          ? 'bg-amber-500 text-white'
                          : isAnswered
                          ? 'bg-emerald-600 text-white'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                      }`}
                    >
                      {q.id}
                      {isAnswered && (
                        <span className="block text-[9px] font-normal opacity-90 leading-none">
                          {OPTION_LETTERS[examAnswers[q.id]]}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-emerald-600 inline-block" />
                  <span>Sudah Dijawab</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-amber-500 inline-block" />
                  <span>Ragu-Ragu</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-zinc-200 dark:bg-zinc-700 inline-block" />
                  <span>Belum Dijawab</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded ring-2 ring-blue-600 inline-block" />
                  <span>Sedang Dibuka</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODE 2B: EXAM ANALYTICS & FULL REVIEW
         ==================================================================== */}
      {mode === 'exam' && examSubmitted && (
        <div className="space-y-6">
          {/* Score Hero Card */}
          <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-4">
                <div
                  className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-mono font-extrabold shadow-sm ${
                    examAnalytics.score >= 80
                      ? 'bg-emerald-600 text-white'
                      : examAnalytics.score >= 60
                      ? 'bg-amber-500 text-white'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  <span className="text-3xl leading-none tabular-nums">{examAnalytics.score}</span>
                  <span className="text-[10px] uppercase tracking-wider opacity-90 mt-1">Skor</span>
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    <Award className="w-4 h-4" />
                    Hasil Simulasi Tryout
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
                    {examAnalytics.score >= 85
                      ? 'Luar Biasa! Siap Tempur Ujian!'
                      : examAnalytics.score >= 70
                      ? 'Bagus! Tinggal Poles Beberapa Trik.'
                      : 'Terus Berlatih — Pelajari Cara Cepat di Bawah!'}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                    Waktu terpakai: <strong className="font-mono">{formatTimer(timeUsedSeconds)}</strong> ·{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                      {examAnalytics.correct} Benar
                    </span>{' '}
                    ·{' '}
                    <span className="text-rose-600 dark:text-rose-400 font-semibold">
                      {examAnalytics.wrong} Salah
                    </span>{' '}
                    · <span className="font-semibold">{examAnalytics.unanswered} Kosong</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRestartExam}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-blue-700 text-white hover:bg-blue-800 shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi Simulasi
              </button>
            </div>

            {/* Per-Chapter Accuracy Breakdown (Bab 1-4) */}
            <div className="pt-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-zinc-100">
                <BarChart3 className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                <span>Analisis Akurasi per Bab (Bab 1 – Bab 4)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {CHAPTER_ORDER.map((cid) => {
                  const st = examAnalytics.byChapter[cid];
                  const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
                  const statusColor =
                    pct >= 80
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : pct >= 60
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-rose-600 dark:text-rose-400';
                  const barColor =
                    pct >= 80 ? 'bg-emerald-600' : pct >= 60 ? 'bg-amber-500' : 'bg-rose-600';

                  return (
                    <div
                      key={cid}
                      className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-zinc-500 dark:text-zinc-400">
                          {CHAPTER_LABELS[cid].short} ({CHAPTER_LABELS[cid].range})
                        </span>
                        <span className={`font-mono text-sm font-extrabold tabular-nums ${statusColor}`}>
                          {pct}%
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 line-clamp-1">
                        {CHAPTER_LABELS[cid].full}
                      </div>
                      <div className="h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${barColor}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                        <span>
                          {st.correct}/{st.total} Benar
                        </span>
                        <span className={pct < 75 ? 'text-rose-600 dark:text-rose-400 font-bold' : 'text-emerald-600 dark:text-emerald-400 font-bold'}>
                          {pct < 75 ? 'Perlu Diulang' : 'Kuat'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Study Recommendation Banner */}
              <div
                className={`p-4 rounded-xl border ${
                  examAnalytics.weakChapters.length > 0
                    ? 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70'
                    : 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
                  Rekomendasi Strategi Belajar
                </div>
                {examAnalytics.weakChapters.length > 0 ? (
                  <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    Fokus ulangi materi &amp; kartu rumus kilat pada{' '}
                    <strong>
                      {examAnalytics.weakChapters
                        .map((cid) => `${CHAPTER_LABELS[cid].short} (${CHAPTER_LABELS[cid].full})`)
                        .join(', ')}
                    </strong>
                    , lalu latih kembali soal yang masih keliru di bawah ini!
                  </p>
                ) : (
                  <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    Seluruh bab sudah mencapai akurasi ≥ 75%! Pertahankan kecepatan pengerjaan dengan
                    meninjau jurus Cara Cepat pada soal-soal HOTS.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Full Question Review Section */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h4 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Review Lengkap &amp; Pembahasan Cara Cepat
              </h4>
              <div className="inline-flex gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800">
                {[
                  { id: 'all' as const, label: `Semua (${sortedQuestions.length})` },
                  {
                    id: 'wrong' as const,
                    label: `Salah / Kosong (${examAnalytics.wrong + examAnalytics.unanswered})`,
                  },
                  { id: 'correct' as const, label: `Benar (${examAnalytics.correct})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      reviewFilter === tab.id
                        ? 'bg-white dark:bg-zinc-900 text-blue-700 dark:text-blue-400 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {sortedQuestions
                .filter((q) => {
                  const right = examAnswers[q.id] === q.correctIndex;
                  if (reviewFilter === 'correct') return right;
                  if (reviewFilter === 'wrong') return !right;
                  return true;
                })
                .map((q) => {
                  const chosen = examAnswers[q.id];
                  const isRight = chosen === q.correctIndex;
                  const isOpen = !!expandedReviewIds[q.id];

                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedReviewIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-3 hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                              isRight
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                            }`}
                          >
                            #{q.id}
                          </span>
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                                  getAkmFormatMeta(q.id).badgeClass
                                }`}
                              >
                                {getAkmFormatMeta(q.id).label}
                              </span>
                              <span className="font-semibold text-zinc-500 dark:text-zinc-400">
                                {CHAPTER_LABELS[q.chapterId].short} · {q.subtopic}
                              </span>
                              <span
                                className={`font-bold ${
                                  isRight
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-rose-600 dark:text-rose-400'
                                }`}
                              >
                                {chosen === undefined
                                  ? 'Kosong'
                                  : isRight
                                  ? `Benar (${OPTION_LETTERS[chosen]})`
                                  : `Salah (${OPTION_LETTERS[chosen]} → Kunci ${OPTION_LETTERS[q.correctIndex]})`}
                              </span>
                            </div>
                            <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                              <MathText text={q.question} />
                            </div>
                          </div>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-zinc-400 shrink-0 mt-1" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-zinc-400 shrink-0 mt-1" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-5 border-t border-zinc-100 dark:border-zinc-800">
                          <FastSolutionPanel question={q} selectedIndex={chosen} />
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
