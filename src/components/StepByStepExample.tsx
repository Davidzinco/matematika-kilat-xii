import React, { useState } from 'react';
import {
  Zap,
  BookOpen,
  Clock,
  ChevronRight,
  Eye,
  RotateCcw,
  CheckCircle2,
  Lightbulb,
  Lock,
} from 'lucide-react';
import type { WorkedExample } from '../types/math';
import { MathText, MathBlock } from './MathText';

interface StepByStepExampleProps {
  example: WorkedExample;
  index?: number;
}

type MethodMode = 'fast' | 'regular';

const difficultyStyles: Record<WorkedExample['difficulty'], string> = {
  Dasar:
    'bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60',
  Menengah:
    'bg-blue-50 text-blue-800 border-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60',
  HOTS:
    'bg-rose-50 text-rose-800 border-rose-200/80 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60',
};

export const StepByStepExample: React.FC<StepByStepExampleProps> = ({ example, index }) => {
  const [method, setMethod] = useState<MethodMode>('fast');
  const [revealedCount, setRevealedCount] = useState<{ fast: number; regular: number }>({
    fast: 1,
    regular: 1,
  });

  const activeData = method === 'fast' ? example.fastMethod : example.regularMethod;
  const steps = activeData.steps;
  const totalSteps = steps.length;
  const currentRevealed = Math.min(revealedCount[method], totalSteps);
  const allRevealed = currentRevealed >= totalSteps;

  const handleRevealNext = () => {
    setRevealedCount((prev) => ({
      ...prev,
      [method]: Math.min(prev[method] + 1, totalSteps),
    }));
  };

  const handleRevealAll = () => {
    setRevealedCount((prev) => ({
      ...prev,
      [method]: totalSteps,
    }));
  };

  const handleReset = () => {
    setRevealedCount((prev) => ({
      ...prev,
      [method]: 1,
    }));
  };

  const displayIndex = index !== undefined ? String(index + 1).padStart(2, '0') : null;

  return (
    <article
      id={example.id}
      className="bg-white dark:bg-[#181A1F] border border-[#E4E0D8] dark:border-[#2A2E37] rounded-2xl overflow-hidden transition-colors"
    >
      {/* Card Header */}
      <div className="px-5 py-4 sm:px-6 border-b border-[#E4E0D8] dark:border-[#2A2E37] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {displayIndex && (
            <span className="font-mono text-xs font-semibold tracking-wider text-zinc-500 dark:text-zinc-400 bg-[#F3EFE8] dark:bg-[#22252C] px-2 py-1 rounded-md tabular-nums">
              #{displayIndex}
            </span>
          )}
          <span className="font-mono text-xs font-medium px-2.5 py-1 rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
            {example.soalRef}
          </span>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${difficultyStyles[example.difficulty]}`}
          >
            {example.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
          <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span className="text-amber-700 dark:text-amber-400 font-semibold">
            Kilat {example.fastMethod.estimatedTime}
          </span>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">
            vs
          </span>
          <span>Reguler {example.regularMethod.estimatedTime}</span>
        </div>
      </div>

      {/* Problem Statement */}
      <div className="p-5 sm:p-6 space-y-5">
        <div>
          <h4 className="font-editorial text-lg sm:text-xl font-semibold text-zinc-900 dark:text-zinc-50 leading-snug mb-3">
            <MathText text={example.title} inline />
          </h4>

          <div className="bg-[#FAF8F5] dark:bg-[#13151A] border border-[#E4E0D8] dark:border-[#262A33] rounded-xl p-4 sm:p-5 text-[15px] leading-relaxed text-zinc-800 dark:text-zinc-100">
            <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
              Soal Latihan
            </div>
            <MathText text={example.problem} />

            {example.given && example.given.length > 0 && (
              <div className="mt-3.5 pt-3 border-t border-[#E4E0D8] dark:border-[#262A33]">
                <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 block mb-1.5">
                  Diketahui:
                </span>
                <ul className="flex flex-wrap gap-2">
                  {example.given.map((item, gIdx) => (
                    <li
                      key={gIdx}
                      className="text-xs sm:text-sm bg-white dark:bg-[#1C1F26] border border-[#E4E0D8] dark:border-[#2E333E] px-2.5 py-1 rounded-lg text-zinc-800 dark:text-zinc-200"
                    >
                      <MathText text={item} inline />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Method Toggle Switch */}
        <div
          role="tablist"
          aria-label="Pilih metode pembahasan"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-1.5 bg-[#F3EFE8] dark:bg-[#13151A] rounded-xl border border-[#E4E0D8] dark:border-[#262A33]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={method === 'fast'}
            onClick={() => setMethod('fast')}
            className={`flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors min-h-[44px] ${
              method === 'fast'
                ? 'bg-white dark:bg-[#22252E] text-amber-800 dark:text-amber-300 border border-amber-400/70 dark:border-amber-500/50'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 border border-transparent'
            }`}
          >
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Cara Cepat (Kilat)</span>
            </span>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-100/90 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 tabular-nums">
              {example.fastMethod.estimatedTime}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={method === 'regular'}
            onClick={() => setMethod('regular')}
            className={`flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors min-h-[44px] ${
              method === 'regular'
                ? 'bg-white dark:bg-[#22252E] text-blue-800 dark:text-blue-300 border border-blue-400/70 dark:border-blue-500/50'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 border border-transparent'
            }`}
          >
            <span className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>Cara Reguler (Konsep)</span>
            </span>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-blue-100/90 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 tabular-nums">
              {example.regularMethod.estimatedTime}
            </span>
          </button>
        </div>

        {/* Strategy Summary Strip */}
        <div
          className={`rounded-xl px-4 py-3 text-sm border ${
            method === 'fast'
              ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-800/50 text-amber-950 dark:text-amber-100'
              : 'bg-blue-50/70 dark:bg-blue-950/20 border-blue-200/80 dark:border-blue-800/50 text-blue-950 dark:text-blue-100'
          }`}
        >
          <span className="font-semibold mr-1.5">
            {method === 'fast' ? 'Strategi Kilat:' : 'Alur Konsep Reguler:'}
          </span>
          <MathText text={activeData.summary} inline />
        </div>

        {/* Progressive Step-by-Step List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <span>PEMBAHASAN STEP-BY-STEP</span>
            <span className="tabular-nums">
              Langkah {currentRevealed} / {totalSteps}
            </span>
          </div>

          <ol className="space-y-3">
            {steps.slice(0, currentRevealed).map((step, sIdx) => (
              <li
                key={`${method}-${sIdx}`}
                className="rounded-xl border border-[#E4E0D8] dark:border-[#2A2E37] bg-white dark:bg-[#14161B] p-4 transition-opacity"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`shrink-0 w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center tabular-nums ${
                      method === 'fast'
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'
                        : 'bg-blue-100 text-blue-900 dark:bg-blue-900/50 dark:text-blue-200'
                    }`}
                  >
                    {sIdx + 1}
                  </span>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="font-semibold text-sm sm:text-[15px] text-zinc-900 dark:text-zinc-100">
                      <MathText text={step.title} inline />
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      <MathText text={step.explanation} />
                    </p>

                    {step.math && (
                      <div className="bg-[#FAF8F5] dark:bg-[#1B1E25] border border-[#E4E0D8] dark:border-[#2C303A] rounded-lg px-3.5 py-2.5 text-zinc-900 dark:text-zinc-50">
                        <MathBlock tex={step.math} />
                      </div>
                    )}

                    {step.tip && (
                      <div className="flex items-start gap-2 text-xs sm:text-[13px] bg-amber-50/70 dark:bg-amber-950/25 text-amber-900 dark:text-amber-200 border border-amber-200/70 dark:border-amber-800/50 rounded-lg px-3 py-2">
                        <Zap className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span>
                          <strong className="font-semibold">Tip Kilat: </strong>
                          <MathText text={step.tip} inline />
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {!allRevealed && (
              <>
                <button
                  type="button"
                  onClick={handleRevealNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#1D4ED8] hover:bg-blue-800 active:bg-blue-900 text-white transition-colors min-h-[40px]"
                >
                  <span>Tampilkan Langkah Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleRevealAll}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-sm font-medium bg-white dark:bg-[#20232A] hover:bg-[#F3EFE8] dark:hover:bg-[#2A2E37] text-zinc-800 dark:text-zinc-200 border border-[#E4E0D8] dark:border-[#323742] transition-colors min-h-[40px]"
                >
                  <Eye className="w-4 h-4" />
                  <span>Buka Semua Langkah</span>
                </button>
              </>
            )}

            {currentRevealed > 1 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-[#F3EFE8] dark:hover:bg-[#22252C] transition-colors min-h-[40px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Final Answer & Key Takeaway */}
        {allRevealed ? (
          <div className="space-y-3 pt-2 border-t border-[#E4E0D8] dark:border-[#2A2E37]">
            <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300/80 dark:border-emerald-800/60 p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-mono uppercase tracking-wider font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                  Jawaban Akhir
                </div>
                <div className="text-base font-semibold text-emerald-950 dark:text-emerald-50">
                  <MathText text={example.finalAnswer} />
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#14161B] border border-[#E4E0D8] dark:border-[#2A2E37] p-4 flex items-start gap-3">
              <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  Poin Penting:{' '}
                </span>
                <MathText text={example.keyTakeaway} inline />
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#14161B] border border-dashed border-[#D6D0C4] dark:border-[#2F3440] px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            <span className="flex items-center gap-2">
              <Lock className="w-4 h-4 shrink-0" />
              <span>
                Buka seluruh {totalSteps} langkah untuk menampilkan Jawaban Akhir &amp; Poin Penting.
              </span>
            </span>
          </div>
        )}
      </div>
    </article>
  );
};

export default StepByStepExample;
