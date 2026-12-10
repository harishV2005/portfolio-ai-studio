import { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ChevronUp } from 'lucide-react';

const MATH_SYMBOLS = [
  { symbol: '∫', latex: String.raw`\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}` },
  { symbol: '∑', latex: String.raw`\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}` },
  { symbol: '∂', latex: String.raw`\frac{\partial u}{\partial t} = \alpha \nabla^2 u` },
  { symbol: '√', latex: String.raw`\sqrt{r^2 \cos^2\theta + r^2 \sin^2\theta} = r` },
  { symbol: '∞', latex: String.raw`\lim_{x\to\infty}\left(1 + \frac{1}{x}\right)^x = e` },
  { symbol: 'lim', latex: String.raw`\lim_{\theta\to 0}\frac{\sin(\theta)}{\theta} = 1` },
];

export function CalculusHubPreview() {
  const [voted, setVoted] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState('∫');
  const [previewLang, setPreviewLang] = useState<'EN' | 'HI' | 'TA'>('EN');

  const questionTitles: Record<'EN' | 'HI' | 'TA', string> = {
    EN: 'Evaluating the Gaussian Integral using polar coordinates',
    HI: 'ध्रुवीय निर्देशांक का उपयोग करके गॉसियन समाकलन का मूल्यांकन',
    TA: 'துருவ ஆயங்களைப் பயன்படுத்தி காஸியன் தொகையீட்டை மதிப்பிடுதல்',
  };

  const activeLatex =
    MATH_SYMBOLS.find((item) => item.symbol === selectedSymbol)?.latex ??
    MATH_SYMBOLS[0].latex;

  const renderedKatexHtml = katex.renderToString(activeLatex, {
    throwOnError: false,
    displayMode: true,
  });

  return (
    <div className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-5 sm:p-6 text-light-on-surface dark:text-dark-on-surface flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2 border-b border-light-outline dark:border-dark-outline pb-3">
        <span className="font-mono text-mono-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
          Calculus Hub — Q&amp;A Thread
        </span>
        <span className="px-2.5 py-1 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-mono text-mono-sm font-semibold">
          KaTeX Rendered
        </span>
      </div>

      {/* Math Symbol Picker Strip */}
      <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-mono text-body-md">
        <span className="text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mr-2">
          SYMBOLS:
        </span>
        {MATH_SYMBOLS.map((item) => {
          const active = selectedSymbol === item.symbol;
          return (
            <button
              key={item.symbol}
              type="button"
              onClick={() => setSelectedSymbol(item.symbol)}
              aria-pressed={active}
              className={`px-2.5 py-1 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                active
                  ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                  : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface'
              }`}
            >
              {item.symbol}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <div className="p-5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex gap-5">
        <button
          type="button"
          onClick={() => setVoted((prev) => !prev)}
          aria-pressed={voted}
          aria-label="Upvote question"
          className={`flex flex-col items-center justify-center gap-1 font-mono text-mono-sm tabular-nums px-2 py-1 rounded-sm transition-colors cursor-pointer self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
            voted
              ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent'
              : 'hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
          }`}
        >
          <ChevronUp className="w-[18px] h-[18px]" aria-hidden="true" />
          <span className="font-bold text-title-lg">{voted ? 43 : 42}</span>
          <span
            className={
              voted
                ? 'text-on-accent-strong dark:text-on-accent'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }
          >
            votes
          </span>
        </button>

        <div className="flex-1 flex flex-col gap-3 min-w-0">
          <h4 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
            {questionTitles[previewLang]}
          </h4>
          <div
            className="p-4 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-center overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: renderedKatexHtml }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>#integration #multivariable</span>
            <div className="flex items-center gap-1.5">
              <span>Translated:</span>
              {(['EN', 'HI', 'TA'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setPreviewLang(code)}
                  className={`px-1.5 py-0.5 rounded-sm cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                    previewLang === code
                      ? 'bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-semibold'
                      : 'hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CalculusHubPreview;
