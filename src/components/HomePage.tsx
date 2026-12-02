import React from 'react';
import {
  Zap,
  ArrowRight,
  ClipboardCheck,
  CheckCircle2,
  BookOpen,
  Sliders,
  Layers,
} from 'lucide-react';
import type { ChapterData, ChapterId, QuizQuestion } from '../types/math';
import type { ActiveView } from './Layout';
import { MathText } from './MathText';

interface HomePageProps {
  chapters: ChapterData[];
  quizQuestions: QuizQuestion[];
  completedChapters: ChapterId[];
  quizScores: Record<number, boolean>;
  onNavigate: (view: ActiveView) => void;
}

const chapterAccentStyles: Record<
  ChapterData['accentColor'],
  { pill: string; numeral: string }
> = {
  blue: {
    pill: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60',
    numeral: 'text-[#1D4ED8] dark:text-blue-400',
  },
  teal: {
    pill: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800/60',
    numeral: 'text-teal-700 dark:text-teal-400',
  },
  amber: {
    pill: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60',
    numeral: 'text-amber-700 dark:text-amber-400',
  },
  rose: {
    pill: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60',
    numeral: 'text-rose-700 dark:text-rose-400',
  },
};

export const HomePage: React.FC<HomePageProps> = ({
  chapters,
  quizQuestions,
  completedChapters,
  quizScores,
  onNavigate,
}) => {
  const answeredIds = Object.keys(quizScores).map(Number);
  const answeredCount = answeredIds.length;
  const correctCount = Object.values(quizScores).filter(Boolean).length;
  const accuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const totalQuestions = quizQuestions.length || 25;
  const readinessPct = Math.round(
    ((completedChapters.length / Math.max(chapters.length, 1)) * 0.5 +
      (Math.min(answeredCount, totalQuestions) / totalQuestions) * 0.5) *
      100
  );

  // Recommend next incomplete chapter
  const nextChapter =
    chapters.find((c) => !completedChapters.includes(c.id)) ?? chapters[0];

  const totalTricks = chapters.reduce((sum, ch) => sum + ch.fastTricks.length, 0);
  const totalExamples = chapters.reduce((sum, ch) => sum + ch.examples.length, 0);

  return (
    <div className="space-y-10">
      {/* Editorial Asymmetric Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl sm:rounded-full bg-[#F3EFE8] dark:bg-[#1E2129] border border-[#E4E0D8] dark:border-[#2C303A] text-[11px] sm:text-xs font-mono text-zinc-700 dark:text-zinc-300 leading-snug">
            <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>ASAS Semester 1 · Matematika Lanjut XII · TA 2026/2027 · 25 Soal AKM · 90 Menit</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-[1.12]">
            Kuasai Matematika Lebih Cepat &amp; Paham Konsepnya.
          </h1>

          <p className="text-[15px] sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
            Dirancang khusus untuk menaklukkan Limit, Turunan, dan Elips tanpa menghafal buta. Setiap
            bab memadukan{' '}
            <strong className="font-semibold text-amber-800 dark:text-amber-300">
              Jurus Cara Cepat (Trik Kilat)
            </strong>{' '}
            untuk menghemat waktu ujian,{' '}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              Cara Reguler Step-by-Step
            </strong>
            , serta{' '}
            <strong className="font-semibold text-[#1D4ED8] dark:text-blue-400">
              Lab Visual Interaktif
            </strong>{' '}
            agar kamu paham logika di balik tiap rumus.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {nextChapter && (
              <button
                type="button"
                onClick={() => onNavigate({ type: 'chapter', chapterId: nextChapter.id })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#1D4ED8] hover:bg-blue-800 active:bg-blue-900 text-white transition-colors min-h-[46px]"
              >
                <span>
                  {completedChapters.length > 0
                    ? `Lanjut ke Bab ${nextChapter.number}`
                    : 'Mulai Belajar dari Bab 1'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate({ type: 'quiz', initialChapter: 'all' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white dark:bg-[#181A1F] hover:bg-[#F3EFE8] dark:hover:bg-[#22252C] text-zinc-900 dark:text-zinc-100 border border-[#E4E0D8] dark:border-[#2E333E] transition-colors min-h-[46px]"
            >
              <ClipboardCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Tryout 25 Soal</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ type: 'cheatsheet' })}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-colors min-h-[44px]"
            >
              <Zap className="w-4 h-4" />
              <span>Kartu Rumus Kilat</span>
            </button>
          </div>

          {/* Grounded Content Metrics Strip */}
          <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
            <div className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-xl px-3.5 py-3">
              <div className="font-mono text-xl font-bold text-amber-700 dark:text-amber-400 tabular-nums">
                {totalTricks}
              </div>
              <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">Jurus Trik Kilat</div>
            </div>
            <div className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-xl px-3.5 py-3">
              <div className="font-mono text-xl font-bold text-[#1D4ED8] dark:text-blue-400 tabular-nums">
                {totalExamples}
              </div>
              <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">Contoh Step-by-Step</div>
            </div>
            <div className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-xl px-3.5 py-3">
              <div className="font-mono text-xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {totalQuestions}
              </div>
              <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">Soal Tryout</div>
            </div>
          </div>
        </div>

        {/* Right Column: Academic Progress & Kisi-Kisi 1-25 Matrix */}
        <aside className="lg:col-span-5 bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E4E0D8] dark:border-[#2A2E37]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Ringkasan Progres
              </div>
              <div className="font-editorial text-lg font-bold text-zinc-900 dark:text-zinc-50">
                Peta Kesiapan Kisi-Kisi
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-2xl font-bold text-[#1D4ED8] dark:text-blue-400 tabular-nums">
                {readinessPct}%
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Kesiapan</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33] py-2.5 px-2">
              <div className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {completedChapters.length}/4
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Bab Selesai</div>
            </div>
            <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33] py-2.5 px-2">
              <div className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                {answeredCount}/{totalQuestions}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Soal Dijawab</div>
            </div>
            <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33] py-2.5 px-2">
              <div className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {answeredCount > 0 ? `${accuracyPct}%` : '—'}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Akurasi</div>
            </div>
          </div>

          {/* Interactive 1-25 Kisi-Kisi Matrix */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span>Klik nomor kisi-kisi untuk lompat ke bab:</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {quizQuestions.map((q) => {
                const status = quizScores[q.id];
                let tileStyle =
                  'bg-[#FAF8F5] dark:bg-[#13151A] text-zinc-700 dark:text-zinc-300 border-[#E4E0D8] dark:border-[#2A2E37] hover:border-[#1D4ED8] dark:hover:border-blue-400';
                if (status === true) {
                  tileStyle =
                    'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
                } else if (status === false) {
                  tileStyle =
                    'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-700';
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    title={`No. ${q.id}: ${q.subtopic}`}
                    onClick={() =>
                      onNavigate({ type: 'chapter', chapterId: q.chapterId, focusSoal: q.id })
                    }
                    className={`font-mono text-xs font-semibold py-2 rounded-lg border transition-colors tabular-nums min-h-[34px] ${tileStyle}`}
                  >
                    {String(q.id).padStart(2, '0')}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-4 pt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/80" />
                Benar
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-rose-500/80" />
                Perlu Ulang
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#E4E0D8] dark:bg-zinc-700" />
                Belum
              </span>
            </div>

            <div className="pt-2.5 mt-1 border-t border-[#E4E0D8] dark:border-[#262A33] text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              <span className="font-mono font-semibold text-zinc-700 dark:text-zinc-300">
                Format AKM Resmi:{' '}
              </span>
              <span>
                MC · Multiple Response (<span className="font-mono">No. 1, 9, 21</span>) · Complete (
                <span className="font-mono">No. 2</span>) · Benar/Salah (
                <span className="font-mono">No. 8, 20, 25</span>)
              </span>
            </div>
          </div>
        </aside>
      </section>

      {/* Interactive 4-Chapter Roadmap */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#E4E0D8] dark:border-[#2A2E37]">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#1D4ED8] dark:text-blue-400">
              Peta Jalan Belajar
            </div>
            <h2 className="font-editorial text-2xl sm:text-[26px] font-bold text-zinc-900 dark:text-zinc-50 mt-0.5">
              4 Bab Lengkap Sesuai Kisi-Kisi No. 1–25
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            Urutkan dari Bab 1 atau lompat langsung ke bab yang paling sering membuat bingung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {chapters.map((chapter) => {
            const isDone = completedChapters.includes(chapter.id);
            const styles = chapterAccentStyles[chapter.accentColor];
            const chapterQuestions = quizQuestions.filter((q) => q.chapterId === chapter.id);
            const chapterRight = chapterQuestions.filter((q) => quizScores[q.id] === true).length;

            return (
              <article
                key={chapter.id}
                className="group bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] hover:border-zinc-400 dark:hover:border-zinc-600 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-editorial text-3xl font-bold leading-none ${styles.numeral}`}
                      >
                        0{chapter.number}
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-md border ${styles.pill}`}
                      >
                        {chapter.soalRange}
                      </span>
                    </div>

                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-2.5 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Selesai</span>
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-editorial text-xl font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                      {chapter.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed line-clamp-3">
                      <MathText text={chapter.overview} inline />
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33]">
                      <BookOpen className="w-3 h-3" />
                      {chapter.concepts.length} Konsep
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/40 text-amber-900 dark:text-amber-300">
                      <Zap className="w-3 h-3" />
                      {chapter.fastTricks.length} Trik Kilat
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33]">
                      <Sliders className="w-3 h-3" />
                      1 Lab Visual
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33]">
                      <Layers className="w-3 h-3" />
                      {chapter.examples.length} Contoh
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E4E0D8] dark:border-[#2A2E37] flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                    Tryout Bab: {chapterRight}/{chapterQuestions.length} benar
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate({ type: 'quiz', initialChapter: chapter.id })}
                      className="px-3 py-2 rounded-lg text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-[#F3EFE8] dark:hover:bg-[#23262E] transition-colors min-h-[36px]"
                    >
                      Latihan
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate({ type: 'chapter', chapterId: chapter.id })}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-[#1D4ED8] dark:hover:bg-blue-400 dark:hover:text-zinc-950 transition-colors min-h-[36px]"
                    >
                      <span>Pelajari Bab</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Access Utility Strip */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-300/80 dark:border-amber-800/50 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <Zap className="w-3.5 h-3.5" />
              <span>Rangkuman Kilat</span>
            </div>
            <h3 className="font-editorial text-xl font-bold text-zinc-900 dark:text-zinc-50">
              Kartu Rumus Kilat (Siap Cetak)
            </h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Semua {totalTricks} jurus cara cepat, rumus inti, contoh instan, dan peringatan jebakan
              umum dari Bab 1–4 dalam satu lembar yang bisa dicari &amp; dicetak PDF.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'cheatsheet' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-colors min-h-[42px]"
            >
              <span>Buka Kartu Rumus</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Simulasi Ujian</span>
            </div>
            <h3 className="font-editorial text-xl font-bold text-zinc-900 dark:text-zinc-50">
              Tryout 25 Soal + Pembahasan Kilat
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Pilih <strong>Mode Latihan Cerdas</strong> untuk feedback cara cepat langsung setelah
              menjawab, atau <strong>Mode Ujian 90 Menit</strong> sesuai ASAS resmi lengkap dengan
              analisis akurasi per bab.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'quiz', initialChapter: 'all' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#1D4ED8] hover:bg-blue-800 text-white transition-colors min-h-[42px]"
            >
              <span>Mulai Tryout 25 Soal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
