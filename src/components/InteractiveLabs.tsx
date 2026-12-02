import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Box,
  CheckCircle2,
  Compass,
  Flame,
  Info,
  Orbit,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Sun,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { ChapterId } from '../types/math';
import { MathBlock, MathText } from './MathText';

/* ============================================================================
 * Shared Math & Formatting Utilities
 * ============================================================================ */

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function formatSimplifiedFractionTex(num: number, den: number): string {
  if (den === 0) return '\\infty';
  if (num === 0) return '0';
  const sign = num * den < 0 ? '-' : '';
  const an = Math.abs(Math.round(num));
  const ad = Math.abs(Math.round(den));
  const g = gcd(an, ad);
  const sn = an / g;
  const sd = ad / g;
  if (sd === 1) return `${sign}${sn}`;
  return `${sign}\\frac{${sn}}{${sd}}`;
}

function formatCompactNumber(val: number, decimals = 4): string {
  if (!Number.isFinite(val)) return '∞';
  const abs = Math.abs(val);
  if (abs === 0) return '0';
  if (abs >= 1e6 || (abs > 0 && abs < 1e-4)) {
    return val.toExponential(3);
  }
  if (abs >= 1000) {
    return val.toLocaleString('id-ID', { maximumFractionDigits: 2 });
  }
  return Number(val.toFixed(decimals)).toString();
}

function formatSignedTerm(coef: number, variable: string): string {
  if (coef === 0) return '';
  if (coef > 0) return `+ ${coef}${variable}`;
  return `- ${Math.abs(coef)}${variable}`;
}

/* ============================================================================
 * BAB 1 LAB: Limit Fungsi Tangga & Trik Coret Limit Trigonometri
 * ============================================================================ */

const Bab1Lab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'piecewise' | 'trig'>('piecewise');

  // Tab A: Piecewise state
  const [k, setK] = useState<number>(1.5);

  // Tab B: Trig state
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(2);

  // --- Tab A Geometry ---
  const pwW = 540;
  const pwH = 310;
  const pwPad = { left: 48, right: 24, top: 22, bottom: 38 };
  const pwPlotW = pwW - pwPad.left - pwPad.right;
  const pwPlotH = pwH - pwPad.top - pwPad.bottom;
  const pwXMin = -2;
  const pwXMax = 6;
  const pwYMin = -4;
  const pwYMax = 12;

  const pwToX = (x: number) => pwPad.left + ((x - pwXMin) / (pwXMax - pwXMin)) * pwPlotW;
  const pwToY = (y: number) => pwPad.top + ((pwYMax - y) / (pwYMax - pwYMin)) * pwPlotH;

  const leftLimit = 4; // 2 + 2
  const rightLimit = Number((2 * k - 2).toFixed(2));
  const limitExists = Math.abs(rightLimit - leftLimit) < 1e-6;

  // --- Tab B Geometry ---
  const trigW = 540;
  const trigH = 300;
  const trigPad = { left: 48, right: 24, top: 24, bottom: 36 };
  const trigPlotW = trigW - trigPad.left - trigPad.right;
  const trigPlotH = trigH - trigPad.top - trigPad.bottom;
  const trigXMin = -3;
  const trigXMax = 3;
  const trigLimit = a / b;
  const trigYMin = -1.2;
  const trigYMax = Math.max(3.5, Math.ceil((trigLimit + 0.9) * 2) / 2);

  const trigToX = (x: number) => trigPad.left + ((x - trigXMin) / (trigXMax - trigXMin)) * trigPlotW;
  const trigToY = (y: number) => trigPad.top + ((trigYMax - y) / (trigYMax - trigYMin)) * trigPlotH;

  const { trigLeftPath, trigRightPath } = useMemo(() => {
    const buildPath = (start: number, end: number, steps: number) => {
      const pts: string[] = [];
      for (let i = 0; i <= steps; i++) {
        const x = start + ((end - start) * i) / steps;
        const y = Math.sin(a * x) / (b * x);
        const sx = trigPad.left + ((x - trigXMin) / (trigXMax - trigXMin)) * trigPlotW;
        const sy = trigPad.top + ((trigYMax - y) / (trigYMax - trigYMin)) * trigPlotH;
        pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(2)} ${sy.toFixed(2)}`);
      }
      return pts.join(' ');
    };
    return {
      trigLeftPath: buildPath(trigXMin, -0.025, 110),
      trigRightPath: buildPath(0.025, trigXMax, 110),
    };
  }, [a, b, trigYMax, trigPlotW, trigPlotH]);

  const trigTableRows = useMemo(() => {
    const xs = [0.5, 0.1, 0.01, 0.001];
    return xs.map((x) => {
      const val = Math.sin(a * x) / (b * x);
      const err = Math.abs(val - a / b);
      return { x, val, err };
    });
  }, [a, b]);

  const simplifiedTrigTex = formatSimplifiedFractionTex(a, b);
  const rawTrigTex = `\\frac{${a}}{${b}}`;
  const trigSummaryTex =
    simplifiedTrigTex === rawTrigTex
      ? `\\lim_{x \\to 0} \\frac{\\sin(${a}x)}{${b}x} = ${rawTrigTex} \\approx ${(a / b).toFixed(4)}`
      : `\\lim_{x \\to 0} \\frac{\\sin(${a}x)}{${b}x} = ${rawTrigTex} = ${simplifiedTrigTex} \\approx ${(a / b).toFixed(4)}`;

  return (
    <div className="space-y-5">
      {/* Sub-tab Switcher */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/70">
        <button
          type="button"
          onClick={() => setActiveTab('piecewise')}
          className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'piecewise'
              ? 'bg-white dark:bg-zinc-900 text-blue-700 dark:text-blue-400 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>A. Limit Fungsi Tangga (Piecewise)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('trig')}
          className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'trig'
              ? 'bg-white dark:bg-zinc-900 text-blue-700 dark:text-blue-400 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>B. Trik Coret sin(ax) / bx</span>
        </button>
      </div>

      {activeTab === 'piecewise' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG Coordinate Plane */}
          <div className="lg:col-span-7 bg-[#FAF8F5] dark:bg-zinc-950/70 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Grafik Piecewise di x = 2
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${
                  limitExists
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 ring-1 ring-emerald-500/40'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 ring-1 ring-rose-500/30'
                }`}
              >
                {limitExists ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Tersambung (k = 3)
                  </>
                ) : (
                  <>Terputus (Lompat {Math.abs(rightLimit - leftLimit).toFixed(1)} satuan)</>
                )}
              </span>
            </div>

            <svg viewBox={`0 0 ${pwW} ${pwH}`} className="w-full h-auto select-none">
              <defs>
                <clipPath id="clip-bab1-pw">
                  <rect x={pwPad.left} y={pwPad.top} width={pwPlotW} height={pwPlotH} />
                </clipPath>
              </defs>

              {/* Gridlines */}
              {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map((gx) => (
                <g key={`gx-${gx}`}>
                  <line
                    x1={pwToX(gx)}
                    y1={pwPad.top}
                    x2={pwToX(gx)}
                    y2={pwH - pwPad.bottom}
                    className={
                      gx === 0
                        ? 'stroke-zinc-400 dark:stroke-zinc-500'
                        : 'stroke-zinc-200 dark:stroke-zinc-800'
                    }
                    strokeWidth={gx === 0 ? 1.5 : 1}
                  />
                  <text
                    x={pwToX(gx)}
                    y={pwH - pwPad.bottom + 16}
                    textAnchor="middle"
                    className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                  >
                    {gx}
                  </text>
                </g>
              ))}

              {[-4, -2, 0, 2, 4, 6, 8, 10, 12].map((gy) => (
                <g key={`gy-${gy}`}>
                  <line
                    x1={pwPad.left}
                    y1={pwToY(gy)}
                    x2={pwW - pwPad.right}
                    y2={pwToY(gy)}
                    className={
                      gy === 0
                        ? 'stroke-zinc-400 dark:stroke-zinc-500'
                        : 'stroke-zinc-200 dark:stroke-zinc-800'
                    }
                    strokeWidth={gy === 0 ? 1.5 : 1}
                  />
                  <text
                    x={pwPad.left - 8}
                    y={pwToY(gy) + 3.5}
                    textAnchor="end"
                    className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                  >
                    {gy}
                  </text>
                </g>
              ))}

              {/* Boundary line x = 2 */}
              <line
                x1={pwToX(2)}
                y1={pwPad.top}
                x2={pwToX(2)}
                y2={pwH - pwPad.bottom}
                stroke={limitExists ? '#059669' : '#D97706'}
                strokeWidth={1.5}
                strokeDasharray="5 4"
              />
              <text
                x={pwToX(2) + 5}
                y={pwPad.top + 13}
                className="font-mono text-[10px] font-bold"
                fill={limitExists ? '#059669' : '#D97706'}
              >
                batas x = 2
              </text>

              {/* Jump gap line when disconnected */}
              {!limitExists && (
                <line
                  x1={pwToX(2)}
                  y1={pwToY(leftLimit)}
                  x2={pwToX(2)}
                  y2={pwToY(rightLimit)}
                  stroke="#E11D48"
                  strokeWidth={2.5}
                  strokeDasharray="3 2"
                />
              )}

              {/* Clipped branches */}
              <g clipPath="url(#clip-bab1-pw)">
                {/* Left branch: f(x) = x + 2 for x < 2 */}
                <line
                  x1={pwToX(-2)}
                  y1={pwToY(0)}
                  x2={pwToX(2)}
                  y2={pwToY(4)}
                  stroke="#1D4ED8"
                  strokeWidth={3}
                  strokeLinecap="round"
                />

                {/* Right branch: f(x) = kx - 2 for x >= 2 */}
                <line
                  x1={pwToX(2)}
                  y1={pwToY(2 * k - 2)}
                  x2={pwToX(6)}
                  y2={pwToY(6 * k - 2)}
                  stroke={limitExists ? '#059669' : '#D97706'}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              </g>

              {/* Glow ring when connected */}
              {limitExists && (
                <circle
                  cx={pwToX(2)}
                  cy={pwToY(4)}
                  r={11}
                  fill="#059669"
                  fillOpacity={0.2}
                  stroke="#059669"
                  strokeWidth={1.5}
                />
              )}

              {/* Open dot at (2, 4) for x < 2 */}
              <circle
                cx={pwToX(2)}
                cy={pwToY(4)}
                r={5.5}
                className="fill-white dark:fill-zinc-950"
                stroke="#1D4ED8"
                strokeWidth={2.5}
              />

              {/* Closed dot at (2, 2k - 2) for x >= 2 */}
              <circle
                cx={pwToX(2)}
                cy={pwToY(rightLimit)}
                r={limitExists ? 4.5 : 5.5}
                fill={limitExists ? '#059669' : '#D97706'}
                stroke={limitExists ? '#059669' : '#B45309'}
                strokeWidth={1.5}
              />

              {/* Coordinate callouts */}
              <text
                x={pwToX(0.3)}
                y={pwToY(2.8)}
                className="font-mono text-[10px] font-semibold fill-blue-700 dark:fill-blue-400"
              >
                y = x + 2
              </text>
              <text
                x={pwToX(3.3)}
                y={Math.max(pwPad.top + 18, Math.min(pwH - pwPad.bottom - 10, pwToY(3.3 * k - 2) - 8))}
                className="font-mono text-[10px] font-semibold"
                fill={limitExists ? '#059669' : '#D97706'}
              >
                y = {k}x - 2
              </text>

              {/* Axis labels */}
              <text
                x={pwW - pwPad.right}
                y={pwH - 6}
                textAnchor="end"
                className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
              >
                sumbu-x
              </text>
              <text
                x={pwPad.left + 4}
                y={pwPad.top - 7}
                className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
              >
                f(x)
              </text>
            </svg>

            <div className="flex flex-wrap items-center gap-4 mt-2 pt-2 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full border-2 border-blue-600 bg-white dark:bg-zinc-950 inline-block" />
                Bulatan kosong (x &lt; 2)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`w-3 h-3 rounded-full inline-block ${
                    limitExists ? 'bg-emerald-600' : 'bg-amber-600'
                  }`}
                />
                Bulatan penuh (x ≥ 2)
              </span>
            </div>
          </div>

          {/* Controls & Live Readouts */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Fungsi Uji
              </div>
              <MathBlock
                tex={`f(x) = \\begin{cases} x + 2, & x < 2 \\\\ ${k}x - 2, & x \\ge 2 \\end{cases}`}
              />

              {/* Slider k */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="bab1-k-slider"
                    className="text-sm font-semibold text-zinc-800 dark:text-zinc-200"
                  >
                    Parameter gradien <span className="font-mono text-amber-600 dark:text-amber-400">k</span>
                  </label>
                  <span className="font-mono text-sm font-bold px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 tabular-nums">
                    k = {k.toFixed(1)}
                  </span>
                </div>
                <input
                  id="bab1-k-slider"
                  type="range"
                  min={0}
                  max={5}
                  step={0.5}
                  value={k}
                  onChange={(e) => setK(parseFloat(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-zinc-400 mt-1">
                  <span>0</span>
                  <span>1</span>
                  <span>2</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">3 (Target)</span>
                  <span>4</span>
                  <span>5</span>
                </div>
              </div>

              {/* Quick preset pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[1, 2, 3, 4.5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setK(val)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors ${
                      k === val
                        ? val === 3
                          ? 'bg-emerald-600 text-white'
                          : 'bg-blue-700 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    k = {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Left vs Right Limit Comparison */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/50">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400 mb-1">
                  Limit Kiri
                </div>
                <MathText text={`$\\lim_{x \\to 2^-} f(x) = 4$`} className="text-sm font-medium" />
              </div>
              <div
                className={`p-3 rounded-xl border ${
                  limitExists
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60'
                    : 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/60'
                }`}
              >
                <div
                  className={`text-[11px] font-semibold uppercase tracking-wide mb-1 ${
                    limitExists
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  Limit Kanan
                </div>
                <MathText
                  text={`$\\lim_{x \\to 2^+} f(x) = 2(${k}) - 2 = ${rightLimit}$`}
                  className="text-sm font-medium"
                />
              </div>
            </div>

            {/* Status Banner */}
            <div
              className={`p-4 rounded-xl border transition-all ${
                limitExists
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800/70 text-rose-900 dark:text-rose-200'
              }`}
            >
              {limitExists ? (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-bold text-sm text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>LIMIT ADA! (k = 3 ⇒ L = 4)</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    <MathText text="Karena $\lim_{x \to 2^-} f(x) = \lim_{x \to 2^+} f(x) = 4$, kedua cabang grafik menyatu mulus tepat di titik $(2, 4)$!" />
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="font-bold text-sm text-rose-700 dark:text-rose-300">
                    LIMIT TIDAK ADA (Kiri ≠ Kanan)
                  </div>
                  <p className="text-xs leading-relaxed">
                    <MathText
                      text={`Limit kiri ($4$) $\\neq$ limit kanan ($${rightLimit}$). Geser slider $k$ hingga $2k - 2 = 4$!`}
                    />
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* TAB B: Trik Coret sin(ax) / bx */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG Plot */}
          <div className="lg:col-span-7 bg-[#FAF8F5] dark:bg-zinc-950/70 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Grafik y = sin({a}x) / ({b}x) di sekitar x = 0
              </span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                Lubang di (0, {a}/{b})
              </span>
            </div>

            <svg viewBox={`0 0 ${trigW} ${trigH}`} className="w-full h-auto select-none">
              <defs>
                <clipPath id="clip-bab1-trig">
                  <rect x={trigPad.left} y={trigPad.top} width={trigPlotW} height={trigPlotH} />
                </clipPath>
              </defs>

              {/* Vertical grid */}
              {[-3, -2, -1, 0, 1, 2, 3].map((gx) => (
                <g key={`tgx-${gx}`}>
                  <line
                    x1={trigToX(gx)}
                    y1={trigPad.top}
                    x2={trigToX(gx)}
                    y2={trigH - trigPad.bottom}
                    className={
                      gx === 0
                        ? 'stroke-zinc-400 dark:stroke-zinc-500'
                        : 'stroke-zinc-200 dark:stroke-zinc-800'
                    }
                    strokeWidth={gx === 0 ? 1.5 : 1}
                  />
                  <text
                    x={trigToX(gx)}
                    y={trigH - trigPad.bottom + 15}
                    textAnchor="middle"
                    className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                  >
                    {gx}
                  </text>
                </g>
              ))}

              {/* Horizontal grid */}
              {Array.from({ length: Math.floor(trigYMax) + 2 }, (_, i) => i - 1).map((gy) => (
                <g key={`tgy-${gy}`}>
                  <line
                    x1={trigPad.left}
                    y1={trigToY(gy)}
                    x2={trigW - trigPad.right}
                    y2={trigToY(gy)}
                    className={
                      gy === 0
                        ? 'stroke-zinc-400 dark:stroke-zinc-500'
                        : 'stroke-zinc-200 dark:stroke-zinc-800'
                    }
                    strokeWidth={gy === 0 ? 1.5 : 1}
                  />
                  <text
                    x={trigPad.left - 8}
                    y={trigToY(gy) + 3.5}
                    textAnchor="end"
                    className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                  >
                    {gy}
                  </text>
                </g>
              ))}

              {/* Horizontal dashed limit line y = a/b */}
              <line
                x1={trigPad.left}
                y1={trigToY(trigLimit)}
                x2={trigW - trigPad.right}
                y2={trigToY(trigLimit)}
                stroke="#D97706"
                strokeWidth={1.75}
                strokeDasharray="6 4"
              />
              <text
                x={trigW - trigPad.right - 4}
                y={trigToY(trigLimit) - 6}
                textAnchor="end"
                fill="#D97706"
                className="font-mono text-[11px] font-bold"
              >
                y = {a}/{b} = {trigLimit.toFixed(2)}
              </text>

              {/* Curve paths (left and right of x=0) */}
              <g clipPath="url(#clip-bab1-trig)">
                <path d={trigLeftPath} fill="none" stroke="#1D4ED8" strokeWidth={2.75} />
                <path d={trigRightPath} fill="none" stroke="#1D4ED8" strokeWidth={2.75} />

                {/* Sample convergence dots at x = 0.5 and x = 0.1 */}
                {[0.5, 0.1].map((sx) => {
                  const sy = Math.sin(a * sx) / (b * sx);
                  return (
                    <circle
                      key={`sample-${sx}`}
                      cx={trigToX(sx)}
                      cy={trigToY(sy)}
                      r={3.8}
                      fill="#059669"
                      stroke="#ffffff"
                      strokeWidth={1}
                    />
                  );
                })}
              </g>

              {/* Hollow hole at (0, a/b) */}
              <circle
                cx={trigToX(0)}
                cy={trigToY(trigLimit)}
                r={6}
                className="fill-white dark:fill-zinc-950"
                stroke="#D97706"
                strokeWidth={2.75}
              />
            </svg>

            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
              <MathText
                text={'Di $x = 0$ nilainya tak terdefinisi ($\\frac{0}{0}$, lubang berongga), tetapi dari kiri dan kanan kurva mendarat mulus di $y = \\frac{a}{b}$.'}
              />
            </p>
          </div>

          {/* Sliders & Numerical Convergence Table */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="bab1-a-slider" className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      Koefisien a
                    </label>
                    <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">a = {a}</span>
                  </div>
                  <input
                    id="bab1-a-slider"
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={a}
                    onChange={(e) => setA(parseInt(e.target.value, 10))}
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="bab1-b-slider" className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      Koefisien b
                    </label>
                    <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">b = {b}</span>
                  </div>
                  <input
                    id="bab1-b-slider"
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={b}
                    onChange={(e) => setB(parseInt(e.target.value, 10))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
                  <Zap className="w-3.5 h-3.5" />
                  Trik Coret Instan
                </div>
                <MathBlock tex={trigSummaryTex} />
              </div>
            </div>

            {/* Live Convergence Table */}
            <div className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
              <div className="px-4 py-2.5 bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Tabel Konvergensi Numerik (x → 0)
                </span>
                <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                  Target: {(a / b).toFixed(6)}
                </span>
              </div>
              <table className="w-full text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                    <th className="py-2 px-3 text-left">x</th>
                    <th className="py-2 px-3 text-right">sin({a}x) / ({b}x)</th>
                    <th className="py-2 px-3 text-right">Selisih ke a/b</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
                  {trigTableRows.map((row) => (
                    <tr key={row.x} className="text-zinc-800 dark:text-zinc-200">
                      <td className="py-2 px-3 font-semibold">{row.x}</td>
                      <td className="py-2 px-3 text-right text-blue-700 dark:text-blue-400 font-bold">
                        {row.val.toFixed(6)}
                      </td>
                      <td className="py-2 px-3 text-right text-zinc-500 dark:text-zinc-400">
                        {row.err < 0.0001 ? '< 0.0001' : row.err.toFixed(5)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * BAB 2 LAB: Simulator Limit Tak Hingga (Raja Pangkat & Selisih Akar)
 * ============================================================================ */

const Bab2Lab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'poly' | 'root'>('poly');

  // Tab A: Polynomial Ratio (a*x^n + 2) / (b*x^m + 1)
  const [n, setN] = useState<number>(2);
  const [m, setM] = useState<number>(2);
  const [a, setA] = useState<number>(4);
  const [b, setB] = useState<number>(2);

  // Tab B: Root Difference sqrt(a*x^2 + b*x + 1) - sqrt(a*x^2 + q*x + 1)
  const [rootA, setRootA] = useState<number>(4);
  const [rootB, setRootB] = useState<number>(6);
  const [rootQ, setRootQ] = useState<number>(-2);

  // --- Tab A Computations ---
  const evalPoly = (x: number) => (a * Math.pow(x, n) + 2) / (b * Math.pow(x, m) + 1);
  const polyRelation: 'less' | 'equal' | 'greater' = n < m ? 'less' : n === m ? 'equal' : 'greater';
  const polyLimitVal = polyRelation === 'less' ? 0 : polyRelation === 'equal' ? a / b : Infinity;

  const polyW = 540;
  const polyH = 290;
  const polyPad = { left: 54, right: 24, top: 24, bottom: 36 };
  const polyPlotW = polyW - polyPad.left - polyPad.right;
  const polyPlotH = polyH - polyPad.top - polyPad.bottom;
  const polyXMin = 1;
  const polyXMax = 50;

  const { polyPath, polyYMax } = useMemo(() => {
    const samples: { x: number; y: number }[] = [];
    let maxY = 1;
    for (let i = 0; i <= 120; i++) {
      const x = polyXMin + ((polyXMax - polyXMin) * i) / 120;
      const y = (a * Math.pow(x, n) + 2) / (b * Math.pow(x, m) + 1);
      samples.push({ x, y });
      if (y > maxY) maxY = y;
    }
    const yCap =
      n === m
        ? Math.max(maxY * 1.15, (a / b) * 1.45, 2)
        : n < m
        ? Math.max(maxY * 1.15, 1.5)
        : maxY * 1.12;
    const path = samples
      .map((pt, idx) => {
        const sx = polyPad.left + ((pt.x - polyXMin) / (polyXMax - polyXMin)) * polyPlotW;
        const sy = polyPad.top + ((yCap - pt.y) / yCap) * polyPlotH;
        return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(2)} ${sy.toFixed(2)}`;
      })
      .join(' ');
    return { polyPath: path, polyYMax: yCap };
  }, [a, b, n, m, polyPlotW, polyPlotH]);

  const polyToX = (x: number) => polyPad.left + ((x - polyXMin) / (polyXMax - polyXMin)) * polyPlotW;
  const polyToY = (y: number) => polyPad.top + ((polyYMax - y) / polyYMax) * polyPlotH;

  // --- Tab B Computations ---
  // Numerically stable conjugate form: ((b - q) * x) / (sqrt(ax^2 + bx + 1) + sqrt(ax^2 + qx + 1))
  const evalRootDiff = (x: number) => {
    const r1 = Math.sqrt(rootA * x * x + rootB * x + 1);
    const r2 = Math.sqrt(rootA * x * x + rootQ * x + 1);
    return ((rootB - rootQ) * x) / (r1 + r2);
  };

  const sqrtA = Math.sqrt(rootA); // exact integer 1, 2, or 3
  const rootLimitExact = (rootB - rootQ) / (2 * sqrtA);
  const rootF1000 = evalRootDiff(1000);

  const rootW = 540;
  const rootH = 290;
  const rootPad = { left: 54, right: 24, top: 24, bottom: 36 };
  const rootPlotW = rootW - rootPad.left - rootPad.right;
  const rootPlotH = rootH - rootPad.top - rootPad.bottom;
  const rootXMin = 10;
  const rootXMax = 200;

  const { rootPath, rootYMin, rootYMax } = useMemo(() => {
    const samples: { x: number; y: number }[] = [];
    let minVal = rootLimitExact;
    let maxVal = rootLimitExact;
    for (let i = 0; i <= 110; i++) {
      const x = rootXMin + ((rootXMax - rootXMin) * i) / 110;
      const r1 = Math.sqrt(rootA * x * x + rootB * x + 1);
      const r2 = Math.sqrt(rootA * x * x + rootQ * x + 1);
      const y = ((rootB - rootQ) * x) / (r1 + r2);
      samples.push({ x, y });
      if (y < minVal) minVal = y;
      if (y > maxVal) maxVal = y;
    }
    const span = Math.max(Math.abs(maxVal - minVal) * 2.2, 1.5);
    const center = (minVal + maxVal) / 2;
    const yLo = center - span / 2;
    const yHi = center + span / 2;
    const path = samples
      .map((pt, idx) => {
        const sx = rootPad.left + ((pt.x - rootXMin) / (rootXMax - rootXMin)) * rootPlotW;
        const sy = rootPad.top + ((yHi - pt.y) / (yHi - yLo)) * rootPlotH;
        return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(2)} ${sy.toFixed(2)}`;
      })
      .join(' ');
    return { rootPath: path, rootYMin: yLo, rootYMax: yHi };
  }, [rootA, rootB, rootQ, rootLimitExact, rootPlotW, rootPlotH]);

  const rootToX = (x: number) => rootPad.left + ((x - rootXMin) / (rootXMax - rootXMin)) * rootPlotW;
  const rootToY = (y: number) => rootPad.top + ((rootYMax - y) / (rootYMax - rootYMin)) * rootPlotH;

  return (
    <div className="space-y-5">
      {/* Sub-tab Switcher */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/70">
        <button
          type="button"
          onClick={() => setActiveTab('poly')}
          className={`flex-1 min-w-[210px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'poly'
              ? 'bg-white dark:bg-zinc-900 text-blue-700 dark:text-blue-400 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>A. Rasio Polinomial (Raja Pangkat)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('root')}
          className={`flex-1 min-w-[210px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'root'
              ? 'bg-white dark:bg-zinc-900 text-blue-700 dark:text-blue-400 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>B. Selisih Akar (b - q) / 2√a</span>
        </button>
      </div>

      {activeTab === 'poly' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG Plot */}
          <div className="lg:col-span-7 bg-[#FAF8F5] dark:bg-zinc-950/70 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Perilaku Kurva x = 1 → 50
              </span>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  polyRelation === 'less'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : polyRelation === 'equal'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                }`}
              >
                {polyRelation === 'less'
                  ? 'n < m ⇒ Limit = 0'
                  : polyRelation === 'equal'
                  ? `n = m ⇒ Limit = ${a}/${b}`
                  : 'n > m ⇒ Limit = +∞'}
              </span>
            </div>

            <svg viewBox={`0 0 ${polyW} ${polyH}`} className="w-full h-auto select-none">
              <defs>
                <clipPath id="clip-bab2-poly">
                  <rect x={polyPad.left} y={polyPad.top} width={polyPlotW} height={polyPlotH} />
                </clipPath>
              </defs>

              {/* Vertical grid */}
              {[1, 10, 20, 30, 40, 50].map((gx) => (
                <g key={`pgx-${gx}`}>
                  <line
                    x1={polyToX(gx)}
                    y1={polyPad.top}
                    x2={polyToX(gx)}
                    y2={polyH - polyPad.bottom}
                    className="stroke-zinc-200 dark:stroke-zinc-800"
                    strokeWidth={1}
                  />
                  <text
                    x={polyToX(gx)}
                    y={polyH - polyPad.bottom + 15}
                    textAnchor="middle"
                    className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                  >
                    {gx}
                  </text>
                </g>
              ))}

              {/* Horizontal grid (5 ticks from 0 to polyYMax) */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const gy = frac * polyYMax;
                return (
                  <g key={`pgy-${frac}`}>
                    <line
                      x1={polyPad.left}
                      y1={polyToY(gy)}
                      x2={polyW - polyPad.right}
                      y2={polyToY(gy)}
                      className={
                        frac === 0
                          ? 'stroke-zinc-400 dark:stroke-zinc-500'
                          : 'stroke-zinc-200 dark:stroke-zinc-800'
                      }
                      strokeWidth={frac === 0 ? 1.5 : 1}
                    />
                    <text
                      x={polyPad.left - 8}
                      y={polyToY(gy) + 3.5}
                      textAnchor="end"
                      className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                    >
                      {formatCompactNumber(gy, 1)}
                    </text>
                  </g>
                );
              })}

              {/* Horizontal Asymptote when n <= m */}
              {polyRelation !== 'greater' && (
                <>
                  <line
                    x1={polyPad.left}
                    y1={polyToY(polyLimitVal)}
                    x2={polyW - polyPad.right}
                    y2={polyToY(polyLimitVal)}
                    stroke={polyRelation === 'equal' ? '#D97706' : '#059669'}
                    strokeWidth={2}
                    strokeDasharray="6 4"
                  />
                  <text
                    x={polyW - polyPad.right - 4}
                    y={polyToY(polyLimitVal) - 7}
                    textAnchor="end"
                    fill={polyRelation === 'equal' ? '#D97706' : '#059669'}
                    className="font-mono text-[11px] font-bold"
                  >
                    Asimtot Datar: y = {polyRelation === 'less' ? '0' : `${a}/${b} (${(a / b).toFixed(2)})`}
                  </text>
                </>
              )}

              {/* Curve */}
              <g clipPath="url(#clip-bab2-poly)">
                <path
                  d={polyPath}
                  fill="none"
                  stroke={polyRelation === 'greater' ? '#E11D48' : '#1D4ED8'}
                  strokeWidth={2.8}
                />
              </g>

              {/* Divergence callout when n > m */}
              {polyRelation === 'greater' && (
                <g>
                  <text
                    x={polyW - polyPad.right - 8}
                    y={polyPad.top + 18}
                    textAnchor="end"
                    fill="#E11D48"
                    className="font-mono text-[11px] font-bold"
                  >
                    ↗ Melesat menuju +∞!
                  </text>
                </g>
              )}

              <text
                x={polyW - polyPad.right}
                y={polyH - 6}
                textAnchor="end"
                className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
              >
                nilai x
              </text>
            </svg>

            {/* Numerical table x = 10, 100, 1000 */}
            <div className="mt-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
              <table className="w-full text-xs font-mono tabular-nums">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-800/60 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                    <th className="py-2 px-3 text-left">Nilai x</th>
                    <th className="py-2 px-3 text-right">f(x) Numerik</th>
                    <th className="py-2 px-3 text-right">Menuju Limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
                  {[10, 100, 1000].map((xv) => (
                    <tr key={xv} className="text-zinc-800 dark:text-zinc-200">
                      <td className="py-1.5 px-3 font-semibold">x = {xv}</td>
                      <td className="py-1.5 px-3 text-right text-blue-700 dark:text-blue-400 font-bold">
                        {formatCompactNumber(evalPoly(xv), 5)}
                      </td>
                      <td className="py-1.5 px-3 text-right text-zinc-500 dark:text-zinc-400">
                        {polyRelation === 'less'
                          ? '→ 0'
                          : polyRelation === 'equal'
                          ? `→ ${(a / b).toFixed(4)}`
                          : '→ +∞'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
              <MathBlock
                tex={`\\lim_{x \\to \\infty} \\frac{${a}x^{${n}} + 2}{${b}x^{${m}} + 1} = ${
                  polyRelation === 'less'
                    ? '0'
                    : polyRelation === 'equal'
                    ? formatSimplifiedFractionTex(a, b)
                    : '\\infty'
                }`}
              />

              {/* Degree selectors n and m */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Pangkat Pembilang (<span className="font-mono text-blue-700 dark:text-blue-400">n</span>)
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {[1, 2, 3].map((deg) => (
                      <button
                        key={`n-${deg}`}
                        type="button"
                        onClick={() => setN(deg)}
                        className={`py-1.5 rounded-lg font-mono text-sm font-bold transition-all ${
                          n === deg
                            ? 'bg-blue-700 text-white shadow-sm'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                        }`}
                      >
                        x^{deg}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Pangkat Penyebut (<span className="font-mono text-amber-600 dark:text-amber-400">m</span>)
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {[1, 2, 3].map((deg) => (
                      <button
                        key={`m-${deg}`}
                        type="button"
                        onClick={() => setM(deg)}
                        className={`py-1.5 rounded-lg font-mono text-sm font-bold transition-all ${
                          m === deg
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                        }`}
                      >
                        x^{deg}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sliders a and b */}
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-zinc-700 dark:text-zinc-300">Koefisien a</span>
                    <span className="font-mono text-blue-700 dark:text-blue-400">{a}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={a}
                    onChange={(e) => setA(parseInt(e.target.value, 10))}
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-zinc-700 dark:text-zinc-300">Koefisien b</span>
                    <span className="font-mono text-amber-600 dark:text-amber-400">{b}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={b}
                    onChange={(e) => setB(parseInt(e.target.value, 10))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Live Rule Explanation */}
            <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <Zap className="w-3.5 h-3.5" />
                Aturan Raja Pangkat
              </div>
              <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {polyRelation === 'less' && (
                  <MathText text="Karena pangkat penyebut lebih besar ($n < m$), penyebut tumbuh jauh lebih cepat saat $x \to \infty$, sehingga hasil bagi menyusut ke $0$." />
                )}
                {polyRelation === 'equal' && (
                  <MathText
                    text={`Karena pangkat tertinggi setara ($n = m = ${n}$), abaikan konstanta $+2$ dan $+1$ — langsung ambil rasio koefisien pangkat tertinggi: $\\frac{${a}}{${b}} = ${formatSimplifiedFractionTex(a, b)}$.`}
                  />
                )}
                {polyRelation === 'greater' && (
                  <MathText text="Karena pangkat pembilang lebih besar ($n > m$), pembilang mendominasi tanpa batas sehingga kurva divergen menuju $+\infty$." />
                )}
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* TAB B: Selisih Akar */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG Plot */}
          <div className="lg:col-span-7 bg-[#FAF8F5] dark:bg-zinc-950/70 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Konvergensi Selisih Akar (x = 10 → 200)
              </span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                L = {rootLimitExact.toFixed(3)}
              </span>
            </div>

            <svg viewBox={`0 0 ${rootW} ${rootH}`} className="w-full h-auto select-none">
              <defs>
                <clipPath id="clip-bab2-root">
                  <rect x={rootPad.left} y={rootPad.top} width={rootPlotW} height={rootPlotH} />
                </clipPath>
              </defs>

              {[10, 50, 100, 150, 200].map((gx) => (
                <g key={`rgx-${gx}`}>
                  <line
                    x1={rootToX(gx)}
                    y1={rootPad.top}
                    x2={rootToX(gx)}
                    y2={rootH - rootPad.bottom}
                    className="stroke-zinc-200 dark:stroke-zinc-800"
                    strokeWidth={1}
                  />
                  <text
                    x={rootToX(gx)}
                    y={rootH - rootPad.bottom + 15}
                    textAnchor="middle"
                    className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                  >
                    {gx}
                  </text>
                </g>
              ))}

              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const gy = rootYMin + frac * (rootYMax - rootYMin);
                return (
                  <g key={`rgy-${frac}`}>
                    <line
                      x1={rootPad.left}
                      y1={rootToY(gy)}
                      x2={rootW - rootPad.right}
                      y2={rootToY(gy)}
                      className="stroke-zinc-200 dark:stroke-zinc-800"
                      strokeWidth={1}
                    />
                    <text
                      x={rootPad.left - 8}
                      y={rootToY(gy) + 3.5}
                      textAnchor="end"
                      className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                    >
                      {gy.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              {/* Fast trick target line y = (b - q)/(2 sqrt(a)) */}
              <line
                x1={rootPad.left}
                y1={rootToY(rootLimitExact)}
                x2={rootW - rootPad.right}
                y2={rootToY(rootLimitExact)}
                stroke="#D97706"
                strokeWidth={2}
                strokeDasharray="6 4"
              />
              <text
                x={rootW - rootPad.right - 4}
                y={rootToY(rootLimitExact) - 7}
                textAnchor="end"
                fill="#D97706"
                className="font-mono text-[11px] font-bold"
              >
                Trik Cepat: y = ({rootB} - ({rootQ})) / (2√{rootA}) = {rootLimitExact.toFixed(3)}
              </text>

              {/* Curve */}
              <g clipPath="url(#clip-bab2-root)">
                <path d={rootPath} fill="none" stroke="#1D4ED8" strokeWidth={2.8} />
              </g>

              <text
                x={rootW - rootPad.right}
                y={rootH - 6}
                textAnchor="end"
                className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
              >
                nilai x
              </text>
            </svg>

            {/* Side-by-side comparison: f(1000) vs Exact */}
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  Hitung Langsung f(1000)
                </div>
                <div className="font-mono text-lg font-bold text-blue-700 dark:text-blue-400 tabular-nums mt-0.5">
                  {rootF1000.toFixed(5)}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-amber-50/90 dark:bg-amber-950/30 border border-amber-300/80 dark:border-amber-800/70">
                <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                  Rumus Kilat (b - q) / 2√a
                </div>
                <div className="font-mono text-lg font-bold text-amber-800 dark:text-amber-300 tabular-nums mt-0.5">
                  {rootLimitExact.toFixed(5)}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
              <MathBlock
                tex={`\\lim_{x \\to \\infty} \\left(\\sqrt{${rootA}x^2 ${formatSignedTerm(rootB, 'x')} + 1} - \\sqrt{${rootA}x^2 ${formatSignedTerm(rootQ, 'x')} + 1}\\right)`}
              />

              {/* a selector: 1, 4, 9 */}
              <div>
                <div className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Koefisien kuadrat <span className="font-mono text-blue-700 dark:text-blue-400">a</span> (kuadrat sempurna)
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 4, 9].map((val) => (
                    <button
                      key={`ra-${val}`}
                      type="button"
                      onClick={() => setRootA(val)}
                      className={`py-2 rounded-lg font-mono text-sm font-bold transition-all ${
                        rootA === val
                          ? 'bg-blue-700 text-white shadow-sm'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                      }`}
                    >
                      a = {val} (√a={Math.sqrt(val)})
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider b */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-700 dark:text-zinc-300">Koefisien linear pertama (b)</span>
                  <span className="font-mono font-bold text-blue-700 dark:text-blue-400">b = {rootB}</span>
                </div>
                <input
                  type="range"
                  min={-8}
                  max={12}
                  step={1}
                  value={rootB}
                  onChange={(e) => setRootB(parseInt(e.target.value, 10))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>

              {/* Slider q */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-700 dark:text-zinc-300">Koefisien linear kedua (q)</span>
                  <span className="font-mono font-bold text-amber-600 dark:text-amber-400">q = {rootQ}</span>
                </div>
                <input
                  type="range"
                  min={-8}
                  max={12}
                  step={1}
                  value={rootQ}
                  onChange={(e) => setRootQ(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              {/* Live Formula Substitution */}
              <div className="p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
                  Substitusi Cara Cepat
                </div>
                <MathBlock
                  tex={`L = \\frac{b - q}{2\\sqrt{a}} = \\frac{${rootB} - (${rootQ})}{2\\sqrt{${rootA}}} = ${formatSimplifiedFractionTex(
                    rootB - rootQ,
                    2 * sqrtA
                  )}`}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * BAB 3 LAB: Simulator Optimasi Kotak Tanpa Tutup & Gerak Parabola
 * ============================================================================ */

const Bab3Lab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'box' | 'parabola'>('box');

  // Tab A: Open Box state
  const [P, setP] = useState<number>(24);
  const [L, setL] = useState<number>(15);
  const [cutX, setCutX] = useState<number>(3);

  const maxCutX = Math.max(0.5, Math.min(P, L) / 2 - 0.25);
  const safeCutX = Math.min(Math.max(0.2, cutX), maxCutX);

  useEffect(() => {
    if (cutX > maxCutX) {
      setCutX(Number(maxCutX.toFixed(1)));
    }
  }, [maxCutX, cutX]);

  const xOpt = ((P + L) - Math.sqrt(P * P - P * L + L * L)) / 6;
  const volAt = (x: number) => Math.max(0, x * (P - 2 * x) * (L - 2 * x));
  const dVolAt = (x: number) => 12 * x * x - 4 * (P + L) * x + P * L;
  const currentVol = volAt(safeCutX);
  const currentDeriv = dVolAt(safeCutX);
  const maxVol = volAt(xOpt);
  const isNearOpt = Math.abs(safeCutX - xOpt) < 0.08;

  // Box Volume Curve SVG
  const vW = 420;
  const vH = 240;
  const vPad = { left: 50, right: 20, top: 22, bottom: 34 };
  const vPlotW = vW - vPad.left - vPad.right;
  const vPlotH = vH - vPad.top - vPad.bottom;
  const vXMax = Math.min(P, L) / 2;
  const vYMax = Math.max(maxVol * 1.18, 10);

  const vToX = (x: number) => vPad.left + (x / vXMax) * vPlotW;
  const vToY = (v: number) => vPad.top + ((vYMax - v) / vYMax) * vPlotH;

  const volCurvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = (vXMax * i) / 100;
      const v = x * (P - 2 * x) * (L - 2 * x);
      const sx = vPad.left + (x / vXMax) * vPlotW;
      const sy = vPad.top + ((vYMax - v) / vYMax) * vPlotH;
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(2)} ${sy.toFixed(2)}`);
    }
    return pts.join(' ');
  }, [P, L, vXMax, vYMax, vPlotW, vPlotH]);

  // 2D Cardboard flat-pattern SVG
  const bW = 320;
  const bH = 240;
  const maxCardW = 230;
  const maxCardH = 165;
  const cardScale = Math.min(maxCardW / P, maxCardH / L);
  const rectW = P * cardScale;
  const rectH = L * cardScale;
  const rectX = (bW - rectW) / 2;
  const rectY = (bH - rectH) / 2 + 4;
  const cutPx = safeCutX * cardScale;

  // --- Tab B: Gerak Parabola & Kecekungan ---
  const [h0, setH0] = useState<number>(5);
  const [v0, setV0] = useState<number>(30);
  const [tVal, setTVal] = useState<number>(1.5);
  const [playingProj, setPlayingProj] = useState<boolean>(false);

  const tPeak = v0 / 10;
  const hMax = h0 + (v0 * v0) / 20;
  const tLand = (v0 + Math.sqrt(v0 * v0 + 20 * h0)) / 10;
  const safeT = Math.min(Math.max(0, tVal), tLand);

  useEffect(() => {
    if (tVal > tLand) {
      setTVal(Number(tLand.toFixed(2)));
    }
  }, [tLand, tVal]);

  useEffect(() => {
    if (!playingProj) return;
    const id = window.setInterval(() => {
      setTVal((prev) => {
        const next = prev + 0.08;
        if (next >= tLand) {
          setPlayingProj(false);
          return Number(tLand.toFixed(2));
        }
        return Number(next.toFixed(2));
      });
    }, 45);
    return () => window.clearInterval(id);
  }, [playingProj, tLand]);

  const currentH = Math.max(0, h0 + v0 * safeT - 5 * safeT * safeT);
  const currentV = v0 - 10 * safeT; // h'(t)
  const projPhase: 'up' | 'peak' | 'down' =
    Math.abs(currentV) <= 0.6 ? 'peak' : currentV > 0 ? 'up' : 'down';

  const pW = 540;
  const pH = 290;
  const pPad = { left: 50, right: 24, top: 24, bottom: 36 };
  const pPlotW = pW - pPad.left - pPad.right;
  const pPlotH = pH - pPad.top - pPad.bottom;
  const pXMax = Math.max(Math.ceil(tLand * 1.08), 3);
  const pYMax = Math.max(Math.ceil((hMax * 1.18) / 10) * 10, 20);

  const pToX = (t: number) => pPad.left + (t / pXMax) * pPlotW;
  const pToY = (h: number) => pPad.top + ((pYMax - h) / pYMax) * pPlotH;

  const { projUpPath, projDownPath } = useMemo(() => {
    const build = (tStart: number, tEnd: number, steps: number) => {
      const pts: string[] = [];
      for (let i = 0; i <= steps; i++) {
        const t = tStart + ((tEnd - tStart) * i) / steps;
        const h = Math.max(0, h0 + v0 * t - 5 * t * t);
        const sx = pPad.left + (t / pXMax) * pPlotW;
        const sy = pPad.top + ((pYMax - h) / pYMax) * pPlotH;
        pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(2)} ${sy.toFixed(2)}`);
      }
      return pts.join(' ');
    };
    return {
      projUpPath: build(0, tPeak, 50),
      projDownPath: build(tPeak, tLand, 60),
    };
  }, [h0, v0, tPeak, tLand, pXMax, pYMax, pPlotW, pPlotH]);

  // Tangent segment at (safeT, currentH)
  const dtTan = pXMax * 0.14;
  const tanT1 = safeT - dtTan;
  const tanH1 = currentH - currentV * dtTan;
  const tanT2 = safeT + dtTan;
  const tanH2 = currentH + currentV * dtTan;

  // Tangent segment on Volume curve
  const dxTan = vXMax * 0.15;
  const vTanX1 = safeCutX - dxTan;
  const vTanY1 = currentVol - currentDeriv * dxTan;
  const vTanX2 = safeCutX + dxTan;
  const vTanY2 = currentVol + currentDeriv * dxTan;

  return (
    <div className="space-y-5">
      {/* Sub-tab Switcher */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/70">
        <button
          type="button"
          onClick={() => setActiveTab('box')}
          className={`flex-1 min-w-[210px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'box'
              ? 'bg-white dark:bg-zinc-900 text-blue-700 dark:text-blue-400 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
          }`}
        >
          <Box className="w-4 h-4" />
          <span>A. Optimasi Kotak Tanpa Tutup</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('parabola')}
          className={`flex-1 min-w-[210px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            activeTab === 'parabola'
              ? 'bg-white dark:bg-zinc-900 text-blue-700 dark:text-blue-400 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
          }`}
        >
          <Activity className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>B. Gerak Parabola &amp; Kecekungan</span>
        </button>
      </div>

      {activeTab === 'box' ? (
        <div className="space-y-4">
          {/* Controls bar & Presets */}
          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Preset Karton:
                </span>
                {[
                  { label: 'Persegi 12 × 12', p: 12, l: 12 },
                  { label: 'Persegi Panjang 24 × 15', p: 24, l: 15 },
                  { label: 'Persegi 18 × 18', p: 18, l: 18 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setP(preset.p);
                      setL(preset.l);
                      const opt = ((preset.p + preset.l) - Math.sqrt(preset.p ** 2 - preset.p * preset.l + preset.l ** 2)) / 6;
                      setCutX(Number(opt.toFixed(1)));
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      P === preset.p && L === preset.l
                        ? 'bg-blue-700 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setCutX(Number(xOpt.toFixed(2)))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:hover:bg-amber-900/70 transition-colors"
              >
                <Zap className="w-3.5 h-3.5" />
                Loncat ke Puncak (x = {xOpt.toFixed(2)})
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-700 dark:text-zinc-300">Panjang Karton (P)</span>
                  <span className="font-mono font-bold text-blue-700 dark:text-blue-400">{P} cm</span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={30}
                  step={1}
                  value={P}
                  onChange={(e) => setP(parseInt(e.target.value, 10))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-700 dark:text-zinc-300">Lebar Karton (L)</span>
                  <span className="font-mono font-bold text-blue-700 dark:text-blue-400">{L} cm</span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={30}
                  step={1}
                  value={L}
                  onChange={(e) => setL(parseInt(e.target.value, 10))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-700 dark:text-zinc-300">Potongan Pojok (x)</span>
                  <span className="font-mono font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                    x = {safeCutX.toFixed(2)} cm
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={Number(maxCutX.toFixed(2))}
                  step={0.1}
                  value={safeCutX}
                  onChange={(e) => setCutX(parseFloat(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Dual Visuals: 2D Flat Pattern + V(x) Curve */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* 2D Flat Pattern */}
            <div className="lg:col-span-5 bg-[#FAF8F5] dark:bg-zinc-950/70 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                Pola 2D Karton ({P} × {L} cm)
              </div>
              <svg viewBox={`0 0 ${bW} ${bH}`} className="w-full h-auto select-none">
                {/* Outer cardboard */}
                <rect
                  x={rectX}
                  y={rectY}
                  width={rectW}
                  height={rectH}
                  className="fill-amber-100/70 dark:fill-amber-950/30 stroke-zinc-700 dark:stroke-zinc-400"
                  strokeWidth={1.5}
                />

                {/* 4 Cut corner squares */}
                {[
                  { cx: rectX, cy: rectY },
                  { cx: rectX + rectW - cutPx, cy: rectY },
                  { cx: rectX, cy: rectY + rectH - cutPx },
                  { cx: rectX + rectW - cutPx, cy: rectY + rectH - cutPx },
                ].map((c, idx) => (
                  <g key={idx}>
                    <rect
                      x={c.cx}
                      y={c.cy}
                      width={cutPx}
                      height={cutPx}
                      fill="#E11D48"
                      fillOpacity={0.22}
                      stroke="#E11D48"
                      strokeWidth={1.3}
                      strokeDasharray="3 2"
                    />
                    {cutPx > 18 && (
                      <text
                        x={c.cx + cutPx / 2}
                        y={c.cy + cutPx / 2 + 3}
                        textAnchor="middle"
                        fill="#E11D48"
                        className="font-mono text-[9px] font-bold"
                      >
                        x
                      </text>
                    )}
                  </g>
                ))}

                {/* Inner base rectangle (P-2x) x (L-2x) */}
                <rect
                  x={rectX + cutPx}
                  y={rectY + cutPx}
                  width={Math.max(0, rectW - 2 * cutPx)}
                  height={Math.max(0, rectH - 2 * cutPx)}
                  fill={isNearOpt ? '#059669' : '#1D4ED8'}
                  fillOpacity={0.18}
                  stroke={isNearOpt ? '#059669' : '#1D4ED8'}
                  strokeWidth={1.8}
                  strokeDasharray="5 3"
                />

                {/* Base label */}
                <text
                  x={bW / 2}
                  y={rectY + rectH / 2 + 4}
                  textAnchor="middle"
                  fill={isNearOpt ? '#059669' : '#1D4ED8'}
                  className="font-mono text-[10px] font-bold"
                >
                  Alas: {(P - 2 * safeCutX).toFixed(1)} × {(L - 2 * safeCutX).toFixed(1)}
                </text>

                {/* Top dimension P */}
                <text
                  x={bW / 2}
                  y={rectY - 10}
                  textAnchor="middle"
                  className="fill-zinc-700 dark:fill-zinc-300 font-mono text-[11px] font-semibold"
                >
                  P = {P} cm
                </text>

                {/* Left dimension L */}
                <text
                  x={rectX - 10}
                  y={rectY + rectH / 2}
                  textAnchor="middle"
                  transform={`rotate(-90 ${rectX - 10} ${rectY + rectH / 2})`}
                  className="fill-zinc-700 dark:fill-zinc-300 font-mono text-[11px] font-semibold"
                >
                  L = {L} cm
                </text>
              </svg>
            </div>

            {/* Volume Curve V(x) */}
            <div className="lg:col-span-7 bg-[#FAF8F5] dark:bg-zinc-950/70 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Kurva Volume V(x) = x(P - 2x)(L - 2x)
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    isNearOpt
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                      : 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {isNearOpt ? "MAKSIMUM! V'(x) ≈ 0" : `V'(x) = ${currentDeriv.toFixed(1)}`}
                </span>
              </div>

              <svg viewBox={`0 0 ${vW} ${vH}`} className="w-full h-auto select-none">
                <defs>
                  <clipPath id="clip-bab3-vol">
                    <rect x={vPad.left} y={vPad.top} width={vPlotW} height={vPlotH} />
                  </clipPath>
                </defs>

                {/* Horizontal grid */}
                {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                  const vy = f * vYMax;
                  return (
                    <g key={`vgy-${f}`}>
                      <line
                        x1={vPad.left}
                        y1={vToY(vy)}
                        x2={vW - vPad.right}
                        y2={vToY(vy)}
                        className={
                          f === 0
                            ? 'stroke-zinc-400 dark:stroke-zinc-500'
                            : 'stroke-zinc-200 dark:stroke-zinc-800'
                        }
                        strokeWidth={f === 0 ? 1.5 : 1}
                      />
                      <text
                        x={vPad.left - 6}
                        y={vToY(vy) + 3}
                        textAnchor="end"
                        className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[9px]"
                      >
                        {Math.round(vy)}
                      </text>
                    </g>
                  );
                })}

                {/* X ticks */}
                {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                  const vx = f * vXMax;
                  return (
                    <text
                      key={`vgx-${f}`}
                      x={vToX(vx)}
                      y={vH - vPad.bottom + 14}
                      textAnchor="middle"
                      className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[9px]"
                    >
                      {vx.toFixed(1)}
                    </text>
                  );
                })}

                {/* Peak vertical & horizontal guide */}
                <line
                  x1={vToX(xOpt)}
                  y1={vToY(maxVol)}
                  x2={vToX(xOpt)}
                  y2={vH - vPad.bottom}
                  stroke="#D97706"
                  strokeWidth={1.3}
                  strokeDasharray="4 3"
                />
                <line
                  x1={vPad.left}
                  y1={vToY(maxVol)}
                  x2={vToX(xOpt)}
                  y2={vToY(maxVol)}
                  stroke="#D97706"
                  strokeWidth={1.3}
                  strokeDasharray="4 3"
                />

                {/* Volume Curve & Local Tangent */}
                <g clipPath="url(#clip-bab3-vol)">
                  <path d={volCurvePath} fill="none" stroke="#1D4ED8" strokeWidth={2.6} />

                  {/* Local tangent line at current x */}
                  <line
                    x1={vToX(vTanX1)}
                    y1={vToY(vTanY1)}
                    x2={vToX(vTanX2)}
                    y2={vToY(vTanY2)}
                    stroke={isNearOpt ? '#059669' : '#E11D48'}
                    strokeWidth={2}
                  />
                </g>

                {/* Peak marker */}
                <circle cx={vToX(xOpt)} cy={vToY(maxVol)} r={5} fill="#D97706" stroke="#ffffff" strokeWidth={1.5} />
                <text
                  x={Math.min(vToX(xOpt) + 8, vW - 110)}
                  y={Math.max(vPad.top + 12, vToY(maxVol) - 7)}
                  fill="#D97706"
                  className="font-mono text-[10px] font-bold"
                >
                  Puncak ({xOpt.toFixed(2)}, {maxVol.toFixed(1)})
                </text>

                {/* Live current x point */}
                <circle
                  cx={vToX(safeCutX)}
                  cy={vToY(currentVol)}
                  r={5.5}
                  fill={isNearOpt ? '#059669' : '#1D4ED8'}
                  stroke="#ffffff"
                  strokeWidth={1.8}
                />
              </svg>
            </div>
          </div>

          {/* Live Readout Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Volume Saat Ini V({safeCutX.toFixed(2)})
              </div>
              <div className="font-mono text-xl font-bold text-blue-700 dark:text-blue-400 tabular-nums mt-0.5">
                {currentVol.toFixed(2)} cm³
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Turunan: <span className="font-mono font-semibold">V&apos;(x) = {currentDeriv.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                Volume Maksimum (Optimal)
              </div>
              <div className="font-mono text-xl font-bold text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5">
                {maxVol.toFixed(2)} cm³
              </div>
              <div className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5">
                Tercapai saat <span className="font-mono font-bold">x_opt = {xOpt.toFixed(2)} cm</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60">
              <div className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                <Zap className="w-3.5 h-3.5" />
                Rumus Kilat x_opt
              </div>
              <div className="mt-1">
                {P === L ? (
                  <MathText
                    text={`Persegi ($P=L=${P}$): $x_{\\text{opt}} = \\frac{s}{6} = \\frac{${P}}{6} = ${xOpt.toFixed(2)}$`}
                    className="text-xs"
                  />
                ) : (
                  <MathText
                    text={`$x_{\\text{opt}} = \\frac{(P+L)-\\sqrt{P^2-PL+L^2}}{6} = ${xOpt.toFixed(2)}$`}
                    className="text-xs"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TAB B: Gerak Parabola & Kecekungan */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG Trajectory */}
          <div className="lg:col-span-7 bg-[#FAF8F5] dark:bg-zinc-950/70 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Lintasan h(t) = {h0} + {v0}t - 5t²
              </span>
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  projPhase === 'up'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                    : projPhase === 'peak'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300'
                }`}
              >
                {projPhase === 'up'
                  ? "Naik: h'(t) > 0"
                  : projPhase === 'peak'
                  ? "Puncak Stasioner: h'(t) = 0"
                  : "Turun: h'(t) < 0"}
              </span>
            </div>

            <svg viewBox={`0 0 ${pW} ${pH}`} className="w-full h-auto select-none">
              <defs>
                <clipPath id="clip-bab3-proj">
                  <rect x={pPad.left} y={pPad.top} width={pPlotW} height={pPlotH} />
                </clipPath>
              </defs>

              {/* Vertical grid */}
              {Array.from({ length: Math.min(12, Math.floor(pXMax) + 1) }, (_, i) => i).map((gt) => (
                <g key={`pgt-${gt}`}>
                  <line
                    x1={pToX(gt)}
                    y1={pPad.top}
                    x2={pToX(gt)}
                    y2={pH - pPad.bottom}
                    className={
                      gt === 0
                        ? 'stroke-zinc-400 dark:stroke-zinc-500'
                        : 'stroke-zinc-200 dark:stroke-zinc-800'
                    }
                    strokeWidth={gt === 0 ? 1.5 : 1}
                  />
                  <text
                    x={pToX(gt)}
                    y={pH - pPad.bottom + 15}
                    textAnchor="middle"
                    className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                  >
                    {gt}s
                  </text>
                </g>
              ))}

              {/* Horizontal grid */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const gh = frac * pYMax;
                return (
                  <g key={`pgh-${frac}`}>
                    <line
                      x1={pPad.left}
                      y1={pToY(gh)}
                      x2={pW - pPad.right}
                      y2={pToY(gh)}
                      className={
                        frac === 0
                          ? 'stroke-zinc-400 dark:stroke-zinc-500'
                          : 'stroke-zinc-200 dark:stroke-zinc-800'
                      }
                      strokeWidth={frac === 0 ? 1.5 : 1}
                    />
                    <text
                      x={pPad.left - 8}
                      y={pToY(gh) + 3.5}
                      textAnchor="end"
                      className="fill-zinc-500 dark:fill-zinc-400 font-mono text-[10px]"
                    >
                      {Math.round(gh)}m
                    </text>
                  </g>
                );
              })}

              {/* Peak guide line */}
              <line
                x1={pToX(tPeak)}
                y1={pToY(hMax)}
                x2={pToX(tPeak)}
                y2={pH - pPad.bottom}
                stroke="#D97706"
                strokeWidth={1.3}
                strokeDasharray="4 3"
              />

              {/* Trajectory segments & tangent */}
              <g clipPath="url(#clip-bab3-proj)">
                <path d={projUpPath} fill="none" stroke="#059669" strokeWidth={2.8} />
                <path d={projDownPath} fill="none" stroke="#E11D48" strokeWidth={2.8} />

                {/* Live tangent line */}
                <line
                  x1={pToX(tanT1)}
                  y1={pToY(tanH1)}
                  x2={pToX(tanT2)}
                  y2={pToY(tanH2)}
                  stroke={projPhase === 'up' ? '#059669' : projPhase === 'peak' ? '#D97706' : '#E11D48'}
                  strokeWidth={2.3}
                  strokeDasharray="5 3"
                />
              </g>

              {/* Peak point */}
              <circle cx={pToX(tPeak)} cy={pToY(hMax)} r={4.5} fill="#D97706" stroke="#ffffff" strokeWidth={1.5} />
              <text
                x={pToX(tPeak)}
                y={Math.max(pPad.top + 12, pToY(hMax) - 9)}
                textAnchor="middle"
                fill="#D97706"
                className="font-mono text-[10px] font-bold"
              >
                Puncak (t={tPeak.toFixed(1)}s, h={hMax.toFixed(1)}m)
              </text>

              {/* Current object dot */}
              <circle
                cx={pToX(safeT)}
                cy={pToY(currentH)}
                r={6}
                fill={projPhase === 'up' ? '#059669' : projPhase === 'peak' ? '#D97706' : '#E11D48'}
                stroke="#ffffff"
                strokeWidth={2}
              />
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 mt-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                  Naik (h&apos; &gt; 0)
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-600 inline-block" />
                  Puncak (h&apos; = 0)
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block" />
                  Turun (h&apos; &lt; 0)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (safeT >= tLand - 0.05) setTVal(0);
                    setPlayingProj((p) => !p);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800"
                >
                  {playingProj ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {playingProj ? 'Jeda' : 'Putar'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlayingProj(false);
                    setTVal(Number(tPeak.toFixed(2)));
                  }}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/70"
                >
                  Ke Puncak
                </button>
              </div>
            </div>
          </div>

          {/* Sliders & Live Derivative Readouts */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-700 dark:text-zinc-300">Ketinggian Awal (h₀)</span>
                  <span className="font-mono font-bold text-blue-700 dark:text-blue-400">{h0} m</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={1}
                  value={h0}
                  onChange={(e) => {
                    setPlayingProj(false);
                    setH0(parseInt(e.target.value, 10));
                  }}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-700 dark:text-zinc-300">Kecepatan Awal (v₀)</span>
                  <span className="font-mono font-bold text-blue-700 dark:text-blue-400">{v0} m/s</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={2}
                  value={v0}
                  onChange={(e) => {
                    setPlayingProj(false);
                    setV0(parseInt(e.target.value, 10));
                  }}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-700 dark:text-zinc-300">Waktu Uji (t)</span>
                  <span className="font-mono font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                    t = {safeT.toFixed(2)} detik
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={Number(tLand.toFixed(2))}
                  step={0.05}
                  value={safeT}
                  onChange={(e) => {
                    setPlayingProj(false);
                    setTVal(parseFloat(e.target.value));
                  }}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Derivative Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  Ketinggian h(t)
                </div>
                <div className="font-mono text-lg font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
                  {currentH.toFixed(2)} m
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  Gradien / Kecepatan h&apos;(t)
                </div>
                <div
                  className={`font-mono text-lg font-bold tabular-nums ${
                    projPhase === 'up'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : projPhase === 'peak'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {currentV >= 0 ? '+' : ''}
                  {currentV.toFixed(2)} m/s
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 space-y-2">
              <MathText
                text={`**Turunan Pertama:** $h'(t) = ${v0} - 10t = 0 \\implies t_{\\text{puncak}} = \\frac{${v0}}{10} = ${tPeak.toFixed(1)}\\text{ s}$`}
                className="text-xs block"
              />
              <MathText
                text={`**Uji Kecekungan:** $h''(t) = -10 < 0$ (selalu cekung ke bawah $\\cap$, membuktikan $h_{\\max} = ${hMax.toFixed(1)}\\text{ m}$ adalah nilai **maksimum**).`}
                className="text-xs block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * BAB 4 LAB: Simulator Elips, Orbit Planet (Kepler) & Garis Singgung
 * ============================================================================ */

const Bab4Lab: React.FC = () => {
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [a, setA] = useState<number>(5);
  const [b, setB] = useState<number>(3);
  const [thetaDeg, setThetaDeg] = useState<number>(53);
  const [orbiting, setOrbiting] = useState<boolean>(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  // Orbit animation
  useEffect(() => {
    if (!orbiting) return;
    const id = window.setInterval(() => {
      setThetaDeg((prev) => (prev + 2) % 360);
    }, 35);
    return () => window.clearInterval(id);
  }, [orbiting]);

  const handleAChange = (nextA: number) => {
    setA(nextA);
    if (b > nextA) setB(nextA);
  };

  const handleBChange = (nextB: number) => {
    setB(nextB);
    if (a < nextB) setA(nextB);
  };

  const isHoriz = orientation === 'horizontal';
  const rx = isHoriz ? a : b;
  const ry = isHoriz ? b : a;
  const c = Math.sqrt(Math.max(0, a * a - b * b));
  const e = c / a;
  const perihelion = a - c;
  const aphelion = a + c;

  // Foci: Sun placed at F2 (+c on major axis)
  const f1 = isHoriz ? { x: -c, y: 0 } : { x: 0, y: -c };
  const sun = isHoriz ? { x: c, y: 0 } : { x: 0, y: c };

  const rad = (thetaDeg * Math.PI) / 180;
  const x1 = rx * Math.cos(rad);
  const y1 = ry * Math.sin(rad);

  const distSun = Math.hypot(x1 - sun.x, y1 - sun.y);
  const distF1 = Math.hypot(x1 - f1.x, y1 - f1.y);

  // Tangent line at P(x1, y1): direction (-rx sin t, ry cos t) — zero division-by-zero!
  const txDir = -rx * Math.sin(rad);
  const tyDir = ry * Math.cos(rad);
  const tLen = Math.hypot(txDir, tyDir) || 1;
  const tux = txDir / tLen;
  const tuy = tyDir / tLen;
  const tanSeg = {
    xA: x1 - 15 * tux,
    yA: y1 - 15 * tuy,
    xB: x1 + 15 * tux,
    yB: y1 + 15 * tuy,
  };

  // SVG Coordinate System [-10, 10] x [-10, 10]
  const size = 400;
  const pad = 28;
  const plot = size - 2 * pad;
  const domain = 10;
  const toX = (x: number) => pad + ((x + domain) / (2 * domain)) * plot;
  const toY = (y: number) => pad + ((domain - y) / (2 * domain)) * plot;

  const updateAngleFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * size;
    const py = ((clientY - rect.top) / rect.height) * size;
    const mx = ((px - pad) / plot) * 2 * domain - domain;
    const my = domain - ((py - pad) / plot) * 2 * domain;
    const angle = (Math.atan2(my / ry, mx / rx) * 180) / Math.PI;
    setThetaDeg(Math.round((angle + 360) % 360));
  };

  const rx2 = Number((rx * rx).toFixed(2));
  const ry2 = Number((ry * ry).toFixed(2));
  const x1Str = x1.toFixed(2);
  const y1Str = y1.toFixed(2);
  const y1Sign = y1 >= 0 ? '+' : '-';
  const y1Abs = Math.abs(y1).toFixed(2);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Interactive SVG Coordinate Plane */}
      <div className="lg:col-span-6 bg-[#FAF8F5] dark:bg-zinc-950/70 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Orbit Elips &amp; Garis Singgung (Seret Planet!)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setOrbiting((o) => !o)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800"
            >
              {orbiting ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {orbiting ? 'Jeda Orbit' : 'Orbit'}
            </button>
          </div>
        </div>

        <svg
          ref={svgRef}
          viewBox={`0 0 ${size} ${size}`}
          className="w-full max-w-[440px] mx-auto h-auto select-none cursor-crosshair touch-none"
          onPointerDown={(ev) => {
            setOrbiting(false);
            isDraggingRef.current = true;
            ev.currentTarget.setPointerCapture(ev.pointerId);
            updateAngleFromPointer(ev.clientX, ev.clientY);
          }}
          onPointerMove={(ev) => {
            if (!isDraggingRef.current) return;
            updateAngleFromPointer(ev.clientX, ev.clientY);
          }}
          onPointerUp={() => {
            isDraggingRef.current = false;
          }}
        >
          <defs>
            <clipPath id="clip-bab4-ellipse">
              <rect x={pad} y={pad} width={plot} height={plot} />
            </clipPath>
          </defs>

          {/* Gridlines -10 to 10 step 2 */}
          {[-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10].map((g) => (
            <g key={`eg-${g}`}>
              <line
                x1={toX(g)}
                y1={pad}
                x2={toX(g)}
                y2={size - pad}
                className={g === 0 ? 'stroke-zinc-400 dark:stroke-zinc-500' : 'stroke-zinc-200 dark:stroke-zinc-800'}
                strokeWidth={g === 0 ? 1.4 : 0.9}
              />
              <line
                x1={pad}
                y1={toY(g)}
                x2={size - pad}
                y2={toY(g)}
                className={g === 0 ? 'stroke-zinc-400 dark:stroke-zinc-500' : 'stroke-zinc-200 dark:stroke-zinc-800'}
                strokeWidth={g === 0 ? 1.4 : 0.9}
              />
              {g !== 0 && g % 4 === 0 && (
                <>
                  <text
                    x={toX(g)}
                    y={toY(0) + 12}
                    textAnchor="middle"
                    className="fill-zinc-400 font-mono text-[9px]"
                  >
                    {g}
                  </text>
                  <text
                    x={toX(0) - 6}
                    y={toY(g) + 3}
                    textAnchor="end"
                    className="fill-zinc-400 font-mono text-[9px]"
                  >
                    {g}
                  </text>
                </>
              )}
            </g>
          ))}

          {/* Major & Minor Axis Highlight */}
          <line
            x1={toX(-rx)}
            y1={toY(0)}
            x2={toX(rx)}
            y2={toY(0)}
            stroke={isHoriz ? '#1D4ED8' : '#71717A'}
            strokeWidth={isHoriz ? 1.6 : 1}
            strokeDasharray="4 3"
            opacity={0.7}
          />
          <line
            x1={toX(0)}
            y1={toY(-ry)}
            x2={toX(0)}
            y2={toY(ry)}
            stroke={!isHoriz ? '#1D4ED8' : '#71717A'}
            strokeWidth={!isHoriz ? 1.6 : 1}
            strokeDasharray="4 3"
            opacity={0.7}
          />

          {/* Ellipse path */}
          <ellipse
            cx={toX(0)}
            cy={toY(0)}
            rx={(rx / (2 * domain)) * plot}
            ry={(ry / (2 * domain)) * plot}
            fill="#1D4ED8"
            fillOpacity={0.06}
            stroke="#1D4ED8"
            strokeWidth={2.5}
          />

          {/* Clipped Tangent line via Metode Bagi Adil */}
          <g clipPath="url(#clip-bab4-ellipse)">
            <line
              x1={toX(tanSeg.xA)}
              y1={toY(tanSeg.yA)}
              x2={toX(tanSeg.xB)}
              y2={toY(tanSeg.yB)}
              stroke="#E11D48"
              strokeWidth={2.2}
            />
          </g>

          {/* Focal radii (F1 -> P and Sun F2 -> P) */}
          <line
            x1={toX(f1.x)}
            y1={toY(f1.y)}
            x2={toX(x1)}
            y2={toY(y1)}
            stroke="#71717A"
            strokeWidth={1.2}
            strokeDasharray="3 3"
            opacity={0.7}
          />
          <line
            x1={toX(sun.x)}
            y1={toY(sun.y)}
            x2={toX(x1)}
            y2={toY(y1)}
            stroke="#D97706"
            strokeWidth={1.8}
            strokeDasharray="4 3"
          />

          {/* Focus F1 */}
          <circle cx={toX(f1.x)} cy={toY(f1.y)} r={4.5} fill="#64748B" stroke="#ffffff" strokeWidth={1.2} />
          <text
            x={toX(f1.x) - 6}
            y={toY(f1.y) + 15}
            textAnchor="middle"
            className="fill-zinc-600 dark:fill-zinc-400 font-mono text-[10px] font-bold"
          >
            F₁
          </text>

          {/* Focus F2 (Sun!) */}
          <g transform={`translate(${toX(sun.x)}, ${toY(sun.y)})`}>
            <circle r={11} fill="#F59E0B" fillOpacity={0.22} />
            <circle r={6.5} fill="#D97706" stroke="#FEF3C7" strokeWidth={1.5} />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => {
              const ar = (ang * Math.PI) / 180;
              return (
                <line
                  key={ang}
                  x1={Math.cos(ar) * 8}
                  y1={Math.sin(ar) * 8}
                  x2={Math.cos(ar) * 11.5}
                  y2={Math.sin(ar) * 11.5}
                  stroke="#D97706"
                  strokeWidth={1.4}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
          <text
            x={toX(sun.x) + 12}
            y={toY(sun.y) + 17}
            textAnchor="middle"
            fill="#D97706"
            className="font-mono text-[10px] font-bold"
          >
            F₂ (Matahari)
          </text>

          {/* Planet P(x1, y1) */}
          <circle
            cx={toX(x1)}
            cy={toY(y1)}
            r={7}
            fill="#059669"
            stroke="#ffffff"
            strokeWidth={2}
          />
          <text
            x={toX(x1) + (x1 >= 0 ? 10 : -10)}
            y={toY(y1) + (y1 >= 0 ? -10 : 16)}
            textAnchor={x1 >= 0 ? 'start' : 'end'}
            fill="#059669"
            className="font-mono text-[10px] font-bold"
          >
            P({x1Str}, {y1Str})
          </text>
        </svg>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2 pt-2 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-amber-600" />
            Matahari di F₂
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
            Planet P
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-0.5 bg-rose-600 inline-block" />
            Garis Singgung
          </span>
        </div>
      </div>

      {/* Controls & Kepler / Bagi Adil Readouts */}
      <div className="lg:col-span-6 space-y-4">
        <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
          {/* Orientation Toggle */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Orientasi Elips
            </span>
            <div className="inline-flex rounded-lg bg-zinc-100 dark:bg-zinc-800 p-1">
              <button
                type="button"
                onClick={() => setOrientation('horizontal')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  isHoriz
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                Horizontal (a di X)
              </button>
              <button
                type="button"
                onClick={() => setOrientation('vertical')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  !isHoriz
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                Vertikal (a di Y)
              </button>
            </div>
          </div>

          <MathBlock tex={`\\frac{x^2}{${rx2}} + \\frac{y^2}{${ry2}} = 1`} />

          {/* Sliders a, b, theta */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-zinc-700 dark:text-zinc-300">Semi-Mayor (a)</span>
                <span className="font-mono font-bold text-blue-700 dark:text-blue-400">a = {a}</span>
              </div>
              <input
                type="range"
                min={3}
                max={9}
                step={0.5}
                value={a}
                onChange={(e) => handleAChange(parseFloat(e.target.value))}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-zinc-700 dark:text-zinc-300">Semi-Minor (b)</span>
                <span className="font-mono font-bold text-zinc-700 dark:text-zinc-300">b = {b}</span>
              </div>
              <input
                type="range"
                min={2}
                max={8}
                step={0.5}
                value={b}
                onChange={(e) => handleBChange(parseFloat(e.target.value))}
                className="w-full accent-zinc-600 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-zinc-700 dark:text-zinc-300">Sudut Posisi Planet (θ)</span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                θ = {thetaDeg}°
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              step={1}
              value={thetaDeg}
              onChange={(e) => {
                setOrbiting(false);
                setThetaDeg(parseInt(e.target.value, 10));
              }}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              <button
                type="button"
                onClick={() => {
                  setOrbiting(false);
                  setThetaDeg(isHoriz ? 0 : 90);
                }}
                className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/70"
              >
                Perihelion (Terdekat)
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrbiting(false);
                  setThetaDeg(isHoriz ? 180 : 270);
                }}
                className="px-2.5 py-1 rounded-md text-xs font-semibold bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              >
                Aphelion (Terjauh)
              </button>
            </div>
          </div>
        </div>

        {/* Kepler Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-[10px] font-semibold uppercase text-zinc-500 dark:text-zinc-400">Fokus c</div>
            <div className="font-mono text-base font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
              {c.toFixed(2)}
            </div>
            <div className="text-[10px] text-zinc-400">√(a² - b²)</div>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            <div className="text-[10px] font-semibold uppercase text-zinc-500 dark:text-zinc-400">Eksentrisitas</div>
            <div className="font-mono text-base font-bold text-blue-700 dark:text-blue-400 tabular-nums">
              {e.toFixed(3)}
            </div>
            <div className="text-[10px] text-zinc-400">{e === 0 ? 'Lingkaran' : 'e = c/a'}</div>
          </div>
          <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60">
            <div className="text-[10px] font-semibold uppercase text-amber-700 dark:text-amber-400">Perihelion</div>
            <div className="font-mono text-base font-bold text-amber-800 dark:text-amber-300 tabular-nums">
              {perihelion.toFixed(2)}
            </div>
            <div className="text-[10px] text-amber-700/80 dark:text-amber-400/80">a - c</div>
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700">
            <div className="text-[10px] font-semibold uppercase text-zinc-500 dark:text-zinc-400">Aphelion</div>
            <div className="font-mono text-base font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">
              {aphelion.toFixed(2)}
            </div>
            <div className="text-[10px] text-zinc-400">a + c</div>
          </div>
        </div>

        {/* Distance from Sun + Invariant */}
        <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
              Jarak Planet ke Matahari (F₂)
            </div>
            <div className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
              d(P, F₂) = {distSun.toFixed(2)} satuan
            </div>
          </div>
          <div className="text-right text-xs font-mono text-emerald-800/80 dark:text-emerald-300/80">
            <div>Sifat Elips: d₁ + d₂ = 2a</div>
            <div className="font-bold">
              {distF1.toFixed(2)} + {distSun.toFixed(2)} = {(2 * a).toFixed(2)}
            </div>
          </div>
        </div>

        {/* Live Metode Bagi Adil Tangent Line */}
        <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-800/60 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
            <Compass className="w-3.5 h-3.5" />
            Garis Singgung (Metode Bagi Adil)
          </div>
          <MathBlock
            tex={`\\frac{(${x1Str})x}{${rx2}} ${y1Sign} \\frac{(${y1Abs})y}{${ry2}} = 1`}
          />
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
            <MathText
              text={'Ganti $x^2 \\to x_1 x$ dan $y^2 \\to y_1 y$ langsung mendapatkan persamaan garis singgung merah di titik $P(x_1, y_1)$!'}
            />
          </p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * Main Export: InteractiveLabs
 * ============================================================================ */

const LAB_META: Record<
  ChapterId,
  { badge: string; title: string; subtitle: string; icon: React.ReactNode }
> = {
  'bab-1': {
    badge: 'Lab Visual Bab 1',
    title: 'Simulator Limit Fungsi Tangga & Limit Trigonometri',
    subtitle: 'Eksplorasi langsung mengapa limit kiri harus bertemu limit kanan dan bagaimana Trik Coret bekerja.',
    icon: <Sliders className="w-5 h-5 text-blue-700 dark:text-blue-400" />,
  },
  'bab-2': {
    badge: 'Lab Visual Bab 2',
    title: 'Simulator Limit Tak Hingga: Raja Pangkat & Selisih Akar',
    subtitle: 'Lihat bagaimana pangkat tertinggi mendominasi saat x membesar menuju tak hingga.',
    icon: <Flame className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
  },
  'bab-3': {
    badge: 'Lab Visual Bab 3',
    title: 'Simulator Optimasi Kotak & Gerak Parabola',
    subtitle: 'Amati titik stasioner saat garis singgung menjadi mendatar (turunan pertama = 0).',
    icon: <Box className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />,
  },
  'bab-4': {
    badge: 'Lab Visual Bab 4',
    title: 'Simulator Elips, Orbit Planet (Kepler) & Garis Singgung',
    subtitle: 'Geser planet di sepanjang orbit untuk menguji Perihelion, Aphelion, dan Metode Bagi Adil.',
    icon: <Orbit className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
  },
};

export const InteractiveLabs: React.FC<{ chapterId: ChapterId }> = ({ chapterId }) => {
  const meta = LAB_META[chapterId];
  const [resetKey, setResetKey] = useState(0);

  return (
    <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
      {/* Lab Header */}
      <div className="px-5 py-4 bg-gradient-to-r from-[#FAF8F5] to-white dark:from-zinc-900 dark:to-zinc-900/95 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200/70 dark:border-blue-800/60 shrink-0">
            {meta.icon}
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              <Info className="w-3.5 h-3.5" />
              {meta.badge}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
              {meta.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
              {meta.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setResetKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          title="Reset slider ke nilai awal"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Lab
        </button>
      </div>

      {/* Lab Body */}
      <div key={`${chapterId}-${resetKey}`} className="p-4 sm:p-5">
        {chapterId === 'bab-1' && <Bab1Lab />}
        {chapterId === 'bab-2' && <Bab2Lab />}
        {chapterId === 'bab-3' && <Bab3Lab />}
        {chapterId === 'bab-4' && <Bab4Lab />}
      </div>
    </section>
  );
};
