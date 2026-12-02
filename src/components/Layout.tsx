import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Home,
  BookOpen,
  Zap,
  ClipboardCheck,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import type { ChapterData, ChapterId, QuizQuestion } from '../types/math';
import { MathText } from './MathText';

export type ActiveView =
  | { type: 'home' }
  | { type: 'chapter'; chapterId: ChapterId; focusSoal?: number }
  | { type: 'cheatsheet'; initialChapter?: ChapterId | 'all' }
  | { type: 'quiz'; initialChapter?: ChapterId | 'all' };

interface LayoutProps {
  chapters: ChapterData[];
  quizQuestions: QuizQuestion[];
  activeView: ActiveView;
  completedChapters: ChapterId[];
  quizScores: Record<number, boolean>;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigate: (view: ActiveView) => void;
  children: React.ReactNode;
}

const chapterAccentDot: Record<ChapterData['accentColor'], string> = {
  blue: 'bg-blue-600 dark:bg-blue-400',
  teal: 'bg-teal-600 dark:bg-teal-400',
  amber: 'bg-amber-600 dark:bg-amber-400',
  rose: 'bg-rose-600 dark:bg-rose-400',
};

export const Layout: React.FC<LayoutProps> = ({
  chapters,
  quizQuestions,
  activeView,
  completedChapters,
  quizScores,
  darkMode,
  onToggleDarkMode,
  onNavigate,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [jumpQuery, setJumpQuery] = useState('');
  const [jumpFocused, setJumpFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setJumpFocused(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setJumpFocused(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const answeredCount = Object.keys(quizScores).length;
  const totalQuizCount = quizQuestions.length || 25;
  const totalProgressPct = Math.round(
    ((completedChapters.length / Math.max(chapters.length, 1)) * 0.5 +
      (Math.min(answeredCount, totalQuizCount) / totalQuizCount) * 0.5) *
      100
  );

  const jumpResults = useMemo(() => {
    const q = jumpQuery.trim().toLowerCase();
    if (!q) return [];
    const numMatch = q.match(/^#?(\d{1,2})$/);
    if (numMatch) {
      const targetNum = parseInt(numMatch[1], 10);
      return quizQuestions.filter((item) => item.id === targetNum);
    }
    return quizQuestions
      .filter((item) => {
        const ch = chapters.find((c) => c.id === item.chapterId);
        const hay = `${item.id} no ${item.id} soal ${item.id} ${item.subtopic} ${item.fastTrickUsed} ${
          ch ? `${ch.shortTitle} ${ch.title} bab ${ch.number}` : ''
        }`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 7);
  }, [jumpQuery, quizQuestions, chapters]);

  const handleNav = (view: ActiveView) => {
    onNavigate(view);
    setMobileOpen(false);
    setJumpFocused(false);
  };

  const handleJumpSelect = (q: QuizQuestion, mode: 'chapter' | 'quiz') => {
    setJumpQuery('');
    setJumpFocused(false);
    setMobileOpen(false);
    if (mode === 'chapter') {
      onNavigate({ type: 'chapter', chapterId: q.chapterId, focusSoal: q.id });
    } else {
      onNavigate({ type: 'quiz', initialChapter: q.chapterId });
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div className="px-5 pt-5 pb-4 border-b border-[#E4E0D8] dark:border-[#2A2E37] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => handleNav({ type: 'home' })}
          className="flex items-center gap-3 text-left group"
        >
          <span className="w-9 h-9 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-editorial text-lg font-bold flex items-center justify-center shrink-0">
            ∫
          </span>
          <div className="leading-tight min-w-0">
            <div className="font-editorial text-base font-bold text-zinc-900 dark:text-zinc-50 tracking-tight group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors">
              Matematika Kilat
            </div>
            <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 leading-snug mt-0.5">
              ASAS Smt 1 · Mat Lanjut XII · TA 2026/2027
            </div>
            <div className="font-mono text-[10px] text-amber-700 dark:text-amber-400 font-medium">
              25 Soal AKM · 90 Menit
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Tutup menu navigasi"
          className="lg:hidden p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-[#F3EFE8] dark:hover:bg-[#22252C]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Quick Jump by Nomor Kisi-Kisi 1–25 */}
      <div ref={searchWrapRef} className="px-4 py-3.5 border-b border-[#E4E0D8] dark:border-[#2A2E37] relative">
        <label htmlFor="kisi-jump-input" className="sr-only">
          Cari atau lompat ke Nomor Kisi-Kisi 1 sampai 25
        </label>
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="kisi-jump-input"
            type="text"
            value={jumpQuery}
            onFocus={() => setJumpFocused(true)}
            onChange={(e) => {
              setJumpQuery(e.target.value);
              setJumpFocused(true);
            }}
            placeholder="Lompat No. 1–25 / topik..."
            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#2C303A] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-[#1D4ED8] dark:focus:border-blue-500 focus:outline-none min-h-[38px]"
          />
        </div>

        {jumpFocused && jumpQuery.trim().length > 0 && (
          <div className="absolute left-4 right-4 top-[54px] z-40 bg-white dark:bg-[#1E2129] border border-[#E4E0D8] dark:border-[#323744] rounded-xl shadow-lg overflow-hidden max-h-72 overflow-y-auto">
            {jumpResults.length === 0 ? (
              <div className="px-3.5 py-3 text-xs text-zinc-500 dark:text-zinc-400">
                Tidak ada kisi-kisi yang cocok untuk &ldquo;{jumpQuery}&rdquo;.
              </div>
            ) : (
              <ul className="divide-y divide-[#E4E0D8] dark:divide-[#2A2E37]">
                {jumpResults.map((q) => {
                  const ch = chapters.find((c) => c.id === q.chapterId);
                  return (
                    <li key={q.id} className="p-2.5 hover:bg-[#FAF8F5] dark:hover:bg-[#252933]">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleJumpSelect(q, 'chapter')}
                          className="text-left flex-1 min-w-0"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#1D4ED8] dark:text-blue-400">
                              No. {String(q.id).padStart(2, '0')}
                            </span>
                            {ch && (
                              <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                                · Bab {ch.number}
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate mt-0.5">
                            <MathText text={q.subtopic} inline />
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleJumpSelect(q, 'quiz')}
                          title={`Latihan Bab ${ch?.number ?? ''}`}
                          className="shrink-0 inline-flex items-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 hover:bg-amber-100"
                        >
                          <span>Latih</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Main Navigation Links */}
      <nav aria-label="Navigasi utama" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {/* Home */}
        <div>
          <button
            type="button"
            onClick={() => handleNav({ type: 'home' })}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[40px] ${
              activeView.type === 'home'
                ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900'
                : 'text-zinc-700 dark:text-zinc-300 hover:bg-[#F3EFE8] dark:hover:bg-[#20232B]'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>Beranda &amp; Peta Kisi-Kisi</span>
          </button>
        </div>

        {/* Chapters 1–4 */}
        <div className="space-y-1">
          <div className="px-3 text-[11px] font-mono uppercase tracking-wider font-semibold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 mb-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Materi per Bab</span>
          </div>
          {chapters.map((ch) => {
            const isActive = activeView.type === 'chapter' && activeView.chapterId === ch.id;
            const isDone = completedChapters.includes(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleNav({ type: 'chapter', chapterId: ch.id })}
                className={`w-full flex items-start justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition-colors min-h-[44px] ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-950 dark:text-blue-100 border border-blue-200 dark:border-blue-800/60'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-[#F3EFE8] dark:hover:bg-[#20232B] border border-transparent'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${chapterAccentDot[ch.accentColor]}`} />
                    <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400">
                      Bab {ch.number} · {ch.soalRange.replace('Soal ', '')}
                    </span>
                  </div>
                  <div
                    className={`text-sm mt-0.5 truncate ${
                      isActive ? 'font-semibold' : 'font-medium'
                    }`}
                  >
                    {ch.shortTitle}
                  </div>
                </div>

                {isDone && (
                  <CheckCircle2
                    aria-label="Selesai"
                    className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tools */}
        <div className="space-y-1">
          <div className="px-3 text-[11px] font-mono uppercase tracking-wider font-semibold text-zinc-500 dark:text-zinc-400 mb-1.5">
            Alat Ujian
          </div>
          <button
            type="button"
            onClick={() => handleNav({ type: 'cheatsheet' })}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[42px] ${
              activeView.type === 'cheatsheet'
                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 border border-amber-300/80 dark:border-amber-700/60'
                : 'text-zinc-700 dark:text-zinc-300 hover:bg-[#F3EFE8] dark:hover:bg-[#20232B] border border-transparent'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Kartu Rumus Kilat</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav({ type: 'quiz', initialChapter: 'all' })}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[42px] ${
              activeView.type === 'quiz'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 border border-emerald-300/80 dark:border-emerald-700/60'
                : 'text-zinc-700 dark:text-zinc-300 hover:bg-[#F3EFE8] dark:hover:bg-[#20232B] border border-transparent'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <ClipboardCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Tryout 25 Soal</span>
            </span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-[#F3EFE8] dark:bg-[#23262E] text-zinc-700 dark:text-zinc-300 tabular-nums">
              {answeredCount}/{totalQuizCount}
            </span>
          </button>
        </div>
      </nav>

      {/* Bottom Progress & Theme Footer */}
      <div className="p-4 border-t border-[#E4E0D8] dark:border-[#2A2E37] space-y-3 bg-[#FAF8F5]/70 dark:bg-[#14161B]">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-600 dark:text-zinc-400">Progres Belajar</span>
            <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
              {totalProgressPct}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#E4E0D8] dark:bg-[#272B35] overflow-hidden">
            <div
              className="h-full bg-[#1D4ED8] dark:bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${totalProgressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span>{completedChapters.length}/4 Bab</span>
            <span>{answeredCount}/25 Soal</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#1C1F26] border border-[#E4E0D8] dark:border-[#2D323E] text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 transition-colors min-h-[38px]"
        >
          <span className="flex items-center gap-2">
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-zinc-600" />
            )}
            <span>{darkMode ? 'Mode Terang' : 'Mode Gelap'}</span>
          </span>
          <span className="font-mono text-[10px] uppercase text-zinc-400">
            {darkMode ? 'Dark' : 'Light'}
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF8F5] dark:bg-[#111215] text-[#18181B] dark:text-[#F4F4F5]">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white dark:bg-[#181A1F] border-r border-[#E4E0D8] dark:border-[#2A2E37]">
        {sidebarContent}
      </aside>

      {/* Mobile Top Bar */}
      <header className="no-print lg:hidden sticky top-0 z-30 h-14 px-4 bg-white/95 dark:bg-[#181A1F]/95 backdrop-blur-sm border-b border-[#E4E0D8] dark:border-[#2A2E37] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Buka menu navigasi"
            className="p-2 -ml-2 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-[#F3EFE8] dark:hover:bg-[#23262E] min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleNav({ type: 'home' })}
            className="font-editorial text-base font-bold text-zinc-900 dark:text-zinc-50"
          >
            Matematika Kilat
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold px-2 py-1 rounded-md bg-[#F3EFE8] dark:bg-[#23262E] text-zinc-700 dark:text-zinc-300 tabular-nums">
            {totalProgressPct}%
          </span>
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="p-2 rounded-lg border border-[#E4E0D8] dark:border-[#2D323E] text-zinc-700 dark:text-zinc-200 min-w-[38px] min-h-[38px] flex items-center justify-center"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-zinc-950/50 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] h-full bg-white dark:bg-[#181A1F] border-r border-[#E4E0D8] dark:border-[#2A2E37]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
