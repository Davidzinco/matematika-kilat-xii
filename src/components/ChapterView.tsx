import React, { Component, useEffect, useState } from 'react';
import {
  BookOpen,
  Zap,
  Sliders,
  FileCheck2,
  AlertTriangle,
  CheckCircle2,
  Circle,
  ArrowRight,
  ChevronRight,
  Target,
  Sparkles,
} from 'lucide-react';
import type { ChapterData, ChapterId, WorkedExample } from '../types/math';
import { MathText, MathBlock } from './MathText';
import { StepByStepExample } from './StepByStepExample';
import { InteractiveLabs } from './InteractiveLabs';

interface ChapterViewProps {
  chapter: ChapterData;
  nextChapter?: ChapterData;
  isCompleted: boolean;
  focusSoal?: number;
  onToggleComplete: (chapterId: ChapterId) => void;
  onStartChapterQuiz: (chapterId: ChapterId) => void;
  onSelectChapter: (chapterId: ChapterId) => void;
  onGoHome: () => void;
}

type ChapterTab = 'all' | 'konsep' | 'trik' | 'lab' | 'contoh';

interface LabErrorBoundaryState {
  hasError: boolean;
}

class LabErrorBoundary extends Component<
  { children: React.ReactNode },
  LabErrorBoundaryState
> {
  state: LabErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): LabErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 p-5 text-sm text-rose-800 dark:text-rose-200">
          Lab visual sementara gagal dimuat. Muat ulang halaman untuk mencoba kembali.
        </div>
      );
    }
    return this.props.children;
  }
}

const accentHeaderBadge: Record<ChapterData['accentColor'], string> = {
  blue: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60',
  teal: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800/60',
  amber:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60',
  rose: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60',
};

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  nextChapter,
  isCompleted,
  focusSoal,
  onToggleComplete,
  onStartChapterQuiz,
  onSelectChapter,
  onGoHome,
}) => {
  const [activeTab, setActiveTab] = useState<ChapterTab>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'Semua' | WorkedExample['difficulty']>(
    'Semua'
  );

  useEffect(() => {
    setActiveTab('all');
    setDifficultyFilter('Semua');
  }, [chapter.id]);

  const filteredExamples =
    difficultyFilter === 'Semua'
      ? chapter.examples
      : chapter.examples.filter((ex) => ex.difficulty === difficultyFilter);

  const showSection = (section: Exclude<ChapterTab, 'all'>) =>
    activeTab === 'all' || activeTab === section;

  const tabs: { id: ChapterTab; label: string; count?: number; icon?: React.ReactNode }[] = [
    { id: 'all', label: 'Semua Bagian' },
    {
      id: 'konsep',
      label: '1. Konsep',
      count: chapter.concepts.length,
      icon: <BookOpen className="w-3.5 h-3.5" />,
    },
    {
      id: 'trik',
      label: '2. Trik Kilat',
      count: chapter.fastTricks.length,
      icon: <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />,
    },
    {
      id: 'lab',
      label: '3. Lab Visual',
      icon: <Sliders className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-blue-400" />,
    },
    {
      id: 'contoh',
      label: '4. Contoh Soal',
      count: chapter.examples.length,
      icon: <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Chapter Masthead */}
      <header className="space-y-4 pb-6 border-b border-[#E4E0D8] dark:border-[#2A2E37]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <button
              type="button"
              onClick={onGoHome}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              Beranda
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">
              Bab {chapter.number}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors min-h-[40px] ${
              isCompleted
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700'
                : 'bg-white dark:bg-[#181A1F] text-zinc-700 dark:text-zinc-200 border-[#E4E0D8] dark:border-[#2E333E] hover:border-zinc-400'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Circle className="w-4 h-4 text-zinc-400" />
            )}
            <span>{isCompleted ? 'Bab Selesai Dipelajari' : 'Tandai Bab Selesai'}</span>
          </button>
        </div>

        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-md border ${accentHeaderBadge[chapter.accentColor]}`}
            >
              BAB {chapter.number} · {chapter.soalRange}
            </span>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {chapter.fastTricks.length} Trik Kilat · {chapter.examples.length} Contoh Pembahasan
            </span>
          </div>

          <h1 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-tight">
            {chapter.title}
          </h1>

          <p className="text-[15px] sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
            <MathText text={chapter.overview} />
          </p>
        </div>

        {focusSoal !== undefined && (
          <div className="rounded-xl bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 px-4 py-3 text-sm text-blue-950 dark:text-blue-100 flex flex-wrap items-center justify-between gap-2">
            <span>
              Menampilkan materi untuk <strong className="font-mono">Kisi-Kisi No. {focusSoal}</strong>{' '}
              pada Bab {chapter.number}. Cek bagian Contoh Soal di bawah atau langsung latihan!
            </span>
            <button
              type="button"
              onClick={() => onStartChapterQuiz(chapter.id)}
              className="text-xs font-semibold text-[#1D4ED8] dark:text-blue-300 hover:underline inline-flex items-center gap-1"
            >
              <span>Kerjakan Soal Bab {chapter.number}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Learning Goals */}
        <div className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-zinc-500 dark:text-zinc-400 mb-3">
            <Target className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-blue-400" />
            <span>Target Penguasaan Bab {chapter.number}</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {chapter.learningGoals.map((goal, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
              >
                <span className="font-mono text-[11px] font-semibold text-[#1D4ED8] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-1.5 py-0.5 rounded mt-0.5 shrink-0 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>
                  <MathText text={goal} inline />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* Sticky Section Filter / Jump Bar */}
      <div className="sticky top-14 lg:top-0 z-20 -mx-4 px-4 sm:mx-0 sm:px-0 py-2.5 bg-[#FAF8F5]/95 dark:bg-[#111215]/95 backdrop-blur-sm border-b border-[#E4E0D8] dark:border-[#2A2E37]">
        <div
          role="tablist"
          aria-label="Bagian bab"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap border transition-colors min-h-[38px] ${
                  isActive
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-zinc-900 dark:border-zinc-100'
                    : 'bg-white dark:bg-[#181A1F] text-zinc-700 dark:text-zinc-300 border-[#E4E0D8] dark:border-[#2A2E37] hover:border-zinc-400'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded tabular-nums ${
                      isActive
                        ? 'bg-white/20 dark:bg-zinc-900/15 text-inherit'
                        : 'bg-[#F3EFE8] dark:bg-[#23262E] text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 1: Ringkasan Konsep & Cara Penerapan */}
      {showSection('konsep') && (
        <section id="section-konsep" className="space-y-5">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#1D4ED8] dark:text-blue-400">
                Bagian 01
              </span>
              <h2 className="font-editorial text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-0.5">
                Ringkasan Konsep &amp; Cara Penerapan Step-by-Step
              </h2>
            </div>
          </div>

          <div className="space-y-5">
            {chapter.concepts.map((concept, cIdx) => (
              <article
                key={concept.id}
                className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                        KONSEP {String(cIdx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#F3EFE8] dark:bg-[#23262E] text-zinc-700 dark:text-zinc-300">
                        {concept.soalRange}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                      <MathText text={concept.title} inline />
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                  <MathText text={concept.summary} />
                </p>

                {/* Key Formulas */}
                {concept.keyFormulas.length > 0 && (
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-zinc-500 dark:text-zinc-400">
                      Rumus Kunci
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {concept.keyFormulas.map((kf, fIdx) => (
                        <div
                          key={fIdx}
                          className="bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33] rounded-xl p-3.5 space-y-1.5"
                        >
                          <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                            <MathText text={kf.label} inline />
                          </div>
                          <div className="text-zinc-900 dark:text-zinc-50">
                            <MathBlock tex={kf.formula} />
                          </div>
                          {kf.note && (
                            <div className="text-xs text-zinc-600 dark:text-zinc-400 pt-1 border-t border-[#E4E0D8]/70 dark:border-[#262A33]">
                              <MathText text={kf.note} inline />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* How To Apply Steps */}
                {concept.howToApplySteps.length > 0 && (
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-zinc-500 dark:text-zinc-400">
                      Langkah Penerapan di Soal
                    </h4>
                    <ol className="space-y-2">
                      {concept.howToApplySteps.map((stepText, stIdx) => (
                        <li
                          key={stIdx}
                          className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                        >
                          <span className="shrink-0 w-6 h-6 rounded-md bg-blue-50 dark:bg-blue-950/50 text-[#1D4ED8] dark:text-blue-300 font-mono text-xs font-bold flex items-center justify-center mt-0.5 tabular-nums">
                            {stIdx + 1}
                          </span>
                          <span className="pt-0.5">
                            <MathText text={stepText} inline />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 2: Jurus Cara Cepat / Trik Kilat */}
      {showSection('trik') && (
        <section id="section-trik" className="space-y-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-amber-700 dark:text-amber-400 inline-flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              Bagian 02 · Prioritas Kecepatan Ujian
            </span>
            <h2 className="font-editorial text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-0.5">
              Jurus Cara Cepat (Trik Kilat)
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Gunakan pola kilat berikut untuk memangkas waktu pengerjaan, dan perhatikan kotak{' '}
              <strong className="text-rose-700 dark:text-rose-400">Jebakan Umum</strong> agar tidak
              salah pakai.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {chapter.fastTricks.map((trick, tIdx) => (
              <article
                key={trick.id}
                className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        Trik #{String(tIdx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-editorial text-lg font-bold text-zinc-900 dark:text-zinc-50 leading-snug mt-0.5">
                        <MathText text={trick.name} inline />
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                        <MathText text={trick.tagline} inline />
                      </p>
                    </div>
                  </div>

                  {/* When to use */}
                  <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33] px-3.5 py-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                      Kapan Dipakai:{' '}
                    </span>
                    <MathText text={trick.whenToUse} inline />
                  </div>

                  {/* Rumus Kilat */}
                  <div className="rounded-xl bg-amber-50/75 dark:bg-amber-950/25 border border-amber-300/80 dark:border-amber-800/60 px-4 py-3 text-zinc-900 dark:text-amber-50">
                    <div className="text-[10px] font-mono uppercase tracking-widest font-semibold text-amber-800 dark:text-amber-400 mb-1">
                      Rumus Kilat
                    </div>
                    <MathBlock tex={trick.formula} />
                  </div>

                  {/* Explanation */}
                  <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    <MathText text={trick.explanation} />
                  </p>

                  {/* Mini Instant Example */}
                  <div className="rounded-xl bg-emerald-50/65 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-800/50 p-3.5 space-y-1.5">
                    <div className="text-[11px] font-mono uppercase tracking-wider font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Contoh Instan</span>
                    </div>
                    <div className="text-sm text-zinc-800 dark:text-zinc-200">
                      <MathText text={trick.miniExample.question} />
                    </div>
                    <div className="text-sm font-semibold text-emerald-900 dark:text-emerald-200 pt-1 border-t border-emerald-200/70 dark:border-emerald-800/40">
                      Hasil Kilat: <MathText text={trick.miniExample.instantAnswer} inline />
                    </div>
                  </div>
                </div>

                {/* Pitfall */}
                <div className="rounded-xl bg-rose-50/75 dark:bg-rose-950/25 border border-rose-200/80 dark:border-rose-900/60 px-3.5 py-3 flex items-start gap-2.5 text-xs sm:text-[13px] text-rose-950 dark:text-rose-200">
                  <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Jebakan Umum: </span>
                    <MathText text={trick.pitfall} inline />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: Lab Visual Interaktif */}
      {showSection('lab') && (
        <section id="section-lab" className="space-y-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#1D4ED8] dark:text-blue-400 inline-flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5" />
              Bagian 03 · Eksplorasi Intuitif
            </span>
            <h2 className="font-editorial text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-0.5">
              {chapter.labTitle}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-3xl">
              <MathText text={chapter.labDescription} />
            </p>
          </div>

          <LabErrorBoundary key={chapter.id}>
            <InteractiveLabs chapterId={chapter.id} />
          </LabErrorBoundary>
        </section>
      )}

      {/* SECTION 4: Contoh Soal & Pembahasan Step-by-Step */}
      {showSection('contoh') && (
        <section id="section-contoh" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Bagian 04 · Latihan Terpandu
              </span>
              <h2 className="font-editorial text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-0.5">
                Contoh Soal &amp; Pembahasan Step-by-Step
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Bandingkan langsung <strong className="text-amber-700 dark:text-amber-400">Cara Cepat</strong>{' '}
                vs <strong className="text-[#1D4ED8] dark:text-blue-400">Cara Reguler</strong>, lalu
                buka langkah satu per satu untuk melatih daya ingat.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3EFE8] dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] self-start">
              {(['Semua', 'Dasar', 'Menengah', 'HOTS'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficultyFilter(level)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors min-h-[34px] ${
                    difficultyFilter === level
                      ? 'bg-white dark:bg-[#242832] text-zinc-900 dark:text-zinc-50 border border-[#E4E0D8] dark:border-[#343946]'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 border border-transparent'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {filteredExamples.length > 0 ? (
              filteredExamples.map((ex, idx) => (
                <StepByStepExample key={ex.id} example={ex} index={idx} />
              ))
            ) : (
              <div className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                Belum ada contoh soal dengan level &ldquo;{difficultyFilter}&rdquo; di bab ini.
              </div>
            )}
          </div>
        </section>
      )}

      {/* Chapter Bottom CTA & Progress */}
      <footer className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Langkah Selanjutnya · {chapter.soalRange}
          </div>
          <h3 className="font-editorial text-xl font-bold text-zinc-900 dark:text-zinc-50">
            Siap Uji Kecepatanmu di {chapter.shortTitle}?
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Kerjakan soal tryout khusus Bab {chapter.number} lengkap dengan pembahasan cara cepat instan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onStartChapterQuiz(chapter.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#1D4ED8] hover:bg-blue-800 text-white transition-colors min-h-[44px]"
          >
            <span>Latihan Soal Bab {chapter.number}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors min-h-[44px] ${
              isCompleted
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700'
                : 'bg-[#FAF8F5] dark:bg-[#13151A] text-zinc-800 dark:text-zinc-200 border-[#E4E0D8] dark:border-[#2E333E] hover:border-zinc-400'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Circle className="w-4 h-4 text-zinc-400" />
            )}
            <span>{isCompleted ? 'Selesai' : 'Tandai Selesai'}</span>
          </button>

          {nextChapter && (
            <button
              type="button"
              onClick={() => onSelectChapter(nextChapter.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-[#F3EFE8] dark:hover:bg-[#22252C] transition-colors min-h-[44px]"
            >
              <span>Lanjut Bab {nextChapter.number}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default ChapterView;
