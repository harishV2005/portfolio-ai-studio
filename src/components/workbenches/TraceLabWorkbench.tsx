import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';

type CodeLang = 'Java' | 'C++' | 'Python';

const BUBBLE_SNIPPETS: Record<CodeLang, string> = {
  Java: `if (arr[j] > arr[j + 1]) {\n  swap(arr, j, j + 1);\n}`,
  'C++': `if (arr[j] > arr[j + 1]) {\n  std::swap(arr[j], arr[j + 1]);\n}`,
  Python: `if arr[j] > arr[j + 1]:\n  arr[j], arr[j + 1] = arr[j + 1], arr[j]`,
};

interface SortBar {
  id: number;
  value: number;
}

const INITIAL_BARS: SortBar[] = [68, 42, 88, 30, 55, 76].map((value, idx) => ({
  id: idx + 1,
  value,
}));

export function TraceLabWorkbench() {
  const [bars, setBars] = useState<SortBar[]>(INITIAL_BARS);
  const [passI, setPassI] = useState(0);
  const [indexJ, setIndexJ] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [codeLang, setCodeLang] = useState<CodeLang>('Java');

  const isDone = passI >= bars.length - 1;

  const stepSort = useCallback(() => {
    if (passI >= bars.length - 1) {
      setIsPlaying(false);
      return;
    }

    const nextBars = [...bars];
    let nextSwaps = swaps;
    if (nextBars[indexJ].value > nextBars[indexJ + 1].value) {
      const tmp = nextBars[indexJ];
      nextBars[indexJ] = nextBars[indexJ + 1];
      nextBars[indexJ + 1] = tmp;
      nextSwaps += 1;
    }

    let nextJ = indexJ + 1;
    let nextI = passI;
    if (nextJ >= nextBars.length - 1 - passI) {
      nextJ = 0;
      nextI += 1;
    }

    setBars(nextBars);
    setSwaps(nextSwaps);
    setIndexJ(nextJ);
    setPassI(nextI);
    if (nextI >= nextBars.length - 1) {
      setIsPlaying(false);
    }
  }, [bars, indexJ, passI, swaps]);

  const resetSort = () => {
    setIsPlaying(false);
    setBars(INITIAL_BARS);
    setPassI(0);
    setIndexJ(0);
    setSwaps(0);
  };

  useEffect(() => {
    if (!isPlaying || isDone) return;
    const timer = window.setTimeout(() => {
      stepSort();
    }, 520);
    return () => window.clearTimeout(timer);
  }, [isPlaying, isDone, stepSort]);

  return (
    <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline dark:border-dark-outline pb-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface font-semibold">
            TraceLab — Execution Workbench
          </span>
          <span className="px-2 py-0.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Bubble Sort
          </span>
          {isDone && (
            <span className="px-2 py-0.5 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-mono text-mono-sm font-semibold">
              Sorted!
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            disabled={isDone}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface dark:hover:border-dark-on-surface disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={stepSort}
            disabled={isDone}
            className="px-3 py-1 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-mono text-mono-sm font-semibold hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            Step
          </button>
          <button
            type="button"
            onClick={resetSort}
            className="px-3 py-1 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface dark:hover:border-dark-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Algorithm Bars with stable IDs for smooth swap animations */}
      <div className="h-44 p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-end justify-center gap-2 sm:gap-3">
        {bars.map((bar, idx) => {
          const isSortedTail = isDone || idx >= bars.length - passI;
          const isActiveCompare = !isDone && (idx === indexJ || idx === indexJ + 1);
          const barClass = isSortedTail
            ? 'bg-accent-terracotta text-on-accent-terracotta font-bold'
            : isActiveCompare
              ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-bold'
              : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline';
          return (
            <motion.div
              key={bar.id}
              layout
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className={`w-8 sm:w-10 rounded-t-sm flex items-end justify-center pb-2 font-mono text-mono-sm transition-colors duration-150 tabular-nums ${barClass}`}
              style={{ height: `${bar.value}%` }}
            >
              {bar.value}
            </motion.div>
          );
        })}
      </div>

      {/* Live Variable Tracking + Code View */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 font-mono text-mono-sm">
        <div className="sm:col-span-5 p-3 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col gap-2 tabular-nums">
          <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
            VARIABLE TRACKER
          </span>
          <div className="flex justify-between">
            <span>pass (i):</span>
            <span className="text-accent-strong dark:text-accent font-semibold">{passI}</span>
          </div>
          <div className="flex justify-between">
            <span>index (j):</span>
            <span className="text-accent-strong dark:text-accent font-semibold">{indexJ}</span>
          </div>
          <div className="flex justify-between">
            <span>swaps:</span>
            <span className="text-light-on-surface dark:text-dark-on-surface font-semibold">
              {swaps}
            </span>
          </div>
        </div>
        <div className="sm:col-span-7 p-3 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline">
          <div className="flex items-center justify-between text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1.5 gap-2">
            <span>LIVE CODE</span>
            <div className="flex items-center gap-1.5">
              {(['Java', 'C++', 'Python'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setCodeLang(lang)}
                  className={`px-1.5 py-0.5 rounded-sm cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                    codeLang === lang
                      ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                      : 'hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
          <pre className="text-light-on-surface dark:text-dark-on-surface overflow-x-auto">
            <code>{BUBBLE_SNIPPETS[codeLang]}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

export default TraceLabWorkbench;
