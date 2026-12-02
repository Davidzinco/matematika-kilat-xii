import React, { useMemo, useState } from 'react';
import {
  Zap,
  Printer,
  Search,
  AlertTriangle,
  BookMarked,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import type { ChapterData, ChapterId } from '../types/math';
import { MathText, MathBlock } from './MathText';

interface CheatSheetViewProps {
  chapters: ChapterData[];
  initialChapter?: ChapterId | 'all';
  onOpenChapter: (chapterId: ChapterId) => void;
}

type ContentFilter = 'all' | 'tricks' | 'formulas';

const chapterBadgeTone: Record<ChapterData['accentColor'], string> = {
  blue: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60',
  teal: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800/60',
  amber:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60',
  rose: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60',
};

export const CheatSheetView: React.FC<CheatSheetViewProps> = ({
  chapters,
  initialChapter = 'all',
  onOpenChapter,
}) => {
  const [selectedChapter, setSelectedChapter] = useState<ChapterId | 'all'>(initialChapter);
  const [contentFilter, setContentFilter] = useState<ContentFilter>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    return chapters
      .filter((ch) => selectedChapter === 'all' || ch.id === selectedChapter)
      .map((ch) => {
        const tricks = ch.fastTricks.filter((t) => {
          if (!normalizedQuery) return true;
          const haystack = [
            t.name,
            t.tagline,
            t.whenToUse,
            t.formula,
            t.explanation,
            t.pitfall,
            t.miniExample.question,
            t.miniExample.instantAnswer,
            ch.title,
            ch.shortTitle,
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        });

        const formulaGroups = ch.concepts
          .map((c) => ({
            conceptTitle: c.title,
            soalRange: c.soalRange,
            formulas: c.keyFormulas.filter((f) => {
              if (!normalizedQuery) return true;
              const haystack = [f.label, f.formula, f.note || '', c.title, c.soalRange, ch.title]
                .join(' ')
                .toLowerCase();
              return haystack.includes(normalizedQuery);
            }),
          }))
          .filter((g) => g.formulas.length > 0);

        return {
          chapter: ch,
          tricks: contentFilter === 'formulas' ? [] : tricks,
          formulaGroups: contentFilter === 'tricks' ? [] : formulaGroups,
        };
      })
      .filter((entry) => entry.tricks.length > 0 || entry.formulaGroups.length > 0);
  }, [chapters, selectedChapter, contentFilter, normalizedQuery]);

  const totalTricks = filteredChapters.reduce((sum, item) => sum + item.tricks.length, 0);
  const totalFormulas = filteredChapters.reduce(
    (sum, item) => sum + item.formulaGroups.reduce((s, g) => s + g.formulas.length, 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E4E0D8] dark:border-[#2A2E37]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400 mb-2">
            <Zap className="w-3.5 h-3.5" />
            <span>Lembar Sakti Siap Cetak · Bab 1–4</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
            Kartu Rumus Kilat &amp; Trik Cepat
          </h1>
          <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 mt-1.5 max-w-2xl">
            Kumpulan jurus cara cepat, rumus inti kisi-kisi No. 1–25, contoh instan, dan peringatan
            jebakan ujian dalam satu halaman ringkas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 transition-colors shrink-0 min-h-[44px]"
        >
          <Printer className="w-4 h-4" />
          <span>Cetak / Simpan PDF</span>
        </button>
      </header>

      {/* Filter Toolbar */}
      <section
        aria-label="Filter kartu rumus"
        className="no-print bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-4 space-y-3.5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <label htmlFor="cheatsheet-search" className="sr-only">
              Cari rumus atau trik cepat
            </label>
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="cheatsheet-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari trik, rumus, atau jebakan (mis. cos, tak hingga, PGS, elips, rantai)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#2C303A] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-[#1D4ED8] dark:focus:border-blue-500 focus:outline-none min-h-[42px]"
            />
          </div>

          {/* Content Type Toggle */}
          <div className="inline-flex p-1 rounded-xl bg-[#F3EFE8] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#2A2E37] shrink-0">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'tricks', label: 'Trik Kilat' },
                { id: 'formulas', label: 'Rumus Inti' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setContentFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors min-h-[34px] ${
                  contentFilter === opt.id
                    ? 'bg-white dark:bg-[#22252E] text-zinc-900 dark:text-zinc-50 border border-[#E4E0D8] dark:border-[#343946]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 border border-transparent'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chapter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedChapter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors min-h-[34px] ${
                selectedChapter === 'all'
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#FAF8F5] dark:bg-[#13151A] text-zinc-700 dark:text-zinc-300 border-[#E4E0D8] dark:border-[#2C303A] hover:border-zinc-400'
              }`}
            >
              Semua Bab (1–4)
            </button>
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChapter(ch.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors min-h-[34px] ${
                  selectedChapter === ch.id
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#FAF8F5] dark:bg-[#13151A] text-zinc-700 dark:text-zinc-300 border-[#E4E0D8] dark:border-[#2C303A] hover:border-zinc-400'
                }`}
              >
                Bab {ch.number} · {ch.shortTitle}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
            Menampilkan {totalTricks} trik kilat &amp; {totalFormulas} rumus inti
          </div>
        </div>
      </section>

      {/* Results */}
      {filteredChapters.length === 0 ? (
        <div className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-10 text-center space-y-3">
          <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Tidak ditemukan rumus atau trik untuk &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Coba kata kunci lain seperti <span className="font-mono">sin</span>,{' '}
            <span className="font-mono">L&apos;Hôpital</span>,{' '}
            <span className="font-mono">stasioner</span>, atau <span className="font-mono">elips</span>.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedChapter('all');
              setContentFilter('all');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[#1D4ED8] text-white hover:bg-blue-800 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Filter</span>
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredChapters.map(({ chapter, tricks, formulaGroups }) => (
            <section key={chapter.id} className="space-y-5">
              {/* Chapter Group Divider */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E4E0D8] dark:border-[#2A2E37]">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-md border ${chapterBadgeTone[chapter.accentColor]}`}
                  >
                    BAB {chapter.number} · {chapter.soalRange}
                  </span>
                  <h2 className="font-editorial text-xl font-bold text-zinc-900 dark:text-zinc-50">
                    {chapter.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChapter(chapter.id)}
                  className="no-print inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline"
                >
                  <span>Buka Bab {chapter.number}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Fast Tricks Grid */}
              {tricks.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Jurus Cara Cepat ({tricks.length})</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tricks.map((trick) => (
                      <article
                        key={trick.id}
                        className="print-break-avoid print-clean-card bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5"
                      >
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-semibold text-base text-zinc-900 dark:text-zinc-50">
                              <MathText text={trick.name} inline />
                            </h4>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                              <MathText text={trick.tagline} inline />
                            </p>
                          </div>

                          <div className="text-xs bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33] rounded-lg px-3 py-2 text-zinc-700 dark:text-zinc-300">
                            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                              Kapan dipakai:{' '}
                            </span>
                            <MathText text={trick.whenToUse} inline />
                          </div>

                          <div className="bg-amber-50/70 dark:bg-amber-950/25 border border-amber-300/70 dark:border-amber-800/50 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-amber-50">
                            <MathBlock tex={trick.formula} />
                          </div>

                          <div className="text-xs sm:text-[13px] rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-800/50 px-3 py-2 space-y-1">
                            <div className="font-mono text-[10px] uppercase tracking-wider font-semibold text-emerald-800 dark:text-emerald-300">
                              Contoh Instan
                            </div>
                            <div className="text-zinc-800 dark:text-zinc-200">
                              <MathText text={trick.miniExample.question} inline />
                            </div>
                            <div className="font-semibold text-emerald-900 dark:text-emerald-200">
                              → <MathText text={trick.miniExample.instantAnswer} inline />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-2 text-xs bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200/80 dark:border-rose-900/60 rounded-lg px-3 py-2 text-rose-900 dark:text-rose-200">
                          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
                          <span>
                            <strong className="font-semibold">Jebakan: </strong>
                            <MathText text={trick.pitfall} inline />
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Formulas Ledger */}
              {formulaGroups.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-blue-400 flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5" />
                    <span>Rumus Inti Konsep</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {formulaGroups.flatMap((group) =>
                      group.formulas.map((f, fIdx) => (
                        <div
                          key={`${group.conceptTitle}-${fIdx}`}
                          className="print-break-avoid print-clean-card bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-xl p-4 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                              <MathText text={f.label} inline />
                            </span>
                            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0">
                              {group.soalRange}
                            </span>
                          </div>
                          <div className="bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33] rounded-lg px-3 py-2">
                            <MathBlock tex={f.formula} />
                          </div>
                          {f.note && (
                            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                              <MathText text={f.note} inline />
                            </p>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

export default CheatSheetView;
