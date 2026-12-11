import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { LOCATION, RESUME_URL, type ViewMode } from '../../data/portfolio';
import { getStaggerDelayClass } from '../../hooks/useRevealInView';
import { useTilt3D } from '../../hooks/useTilt3D';

const HERO_PORTRAIT_IMAGE =
  '/assets/aistudio/Professional_LinkedIn_Portrait_on_White_Background_2844d4df.png';

interface HeroMetric {
  target: number;
  decimals: number;
  suffix: string;
  value: string;
  label: string;
  href?: string;
}

const HERO_METRICS: HeroMetric[] = [
  {
    target: 500,
    decimals: 0,
    suffix: '+',
    value: '500+',
    label: 'LeetCode Problems Solved',
    href: 'https://leetcode.com/u/Harish5057/',
  },
  {
    target: 2,
    decimals: 0,
    suffix: '',
    value: '2',
    label: 'Software & ML Internships',
  },
  {
    target: 5,
    decimals: 0,
    suffix: '',
    value: '5',
    label: 'Full-Stack & AI Builds',
  },
  {
    target: 8.07,
    decimals: 2,
    suffix: '',
    value: '8.07',
    label: 'B.Tech IT CGPA',
  },
];

function AnimatedMetricValue({
  metric,
  shouldAnimate,
  delayMs,
}: {
  metric: HeroMetric;
  shouldAnimate: boolean;
  delayMs: number;
}) {
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [displayText, setDisplayText] = useState(() =>
    prefersReducedMotion ? metric.value : `${(0).toFixed(metric.decimals)}${metric.suffix}`
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayText(metric.value);
      return;
    }
    if (!shouldAnimate) return;

    let rafId = 0;
    let startTimer = 0;
    const duration = 900;

    startTimer = window.setTimeout(() => {
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = metric.target * eased;

        if (progress >= 1) {
          setDisplayText(metric.value);
          return;
        }

        const formatted =
          metric.decimals > 0
            ? current.toFixed(metric.decimals)
            : String(Math.round(current));
        setDisplayText(`${formatted}${metric.suffix}`);
        rafId = window.requestAnimationFrame(step);
      };

      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, [metric, shouldAnimate, delayMs, prefersReducedMotion]);

  return (
    <span aria-label={metric.value}>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}

function HeroStatCard({
  item,
  index,
  metricsVisible,
}: {
  item: HeroMetric;
  index: number;
  metricsVisible: boolean;
}) {
  const anchorTilt = useTilt3D<HTMLAnchorElement>({ maxTilt: 9, liftPx: -5 });
  const divTilt = useTilt3D<HTMLDivElement>({ maxTilt: 9, liftPx: -5 });
  const staggerDelay = index * 65;
  const delayClass = getStaggerDelayClass(index, 4);

  const cardBaseClass =
    'card-3d group relative block h-full rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-gradient-to-br from-light-surface-container-low/75 via-gold-soft/15 to-emerald-soft/20 dark:from-dark-surface-container-low/75 dark:via-gold/5 dark:to-emerald-glow/10 p-4 sm:p-5 hover:border-emerald-strong/50 dark:hover:border-emerald-glow/55 hover:from-light-surface-container-low hover:to-emerald-soft/35 dark:hover:from-dark-surface-container dark:hover:to-emerald-glow/15 hover:shadow-[0_18px_34px_-14px_rgba(16,185,129,0.3)] dark:hover:shadow-[0_18px_34px_-14px_rgba(16,185,129,0.38)]';

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-sm"
      >
        <span className="card-3d-glare absolute inset-0" />
        <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent-strong via-gold-strong to-emerald-strong dark:from-accent dark:via-gold dark:to-emerald-glow origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-200 ease-out motion-reduce:transition-none" />
      </span>
      <div className="card-3d-depth-1 relative font-display text-headline-md md:text-headline-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-gold-strong dark:group-hover:text-gold transition-colors tabular-nums">
        <AnimatedMetricValue
          metric={item}
          shouldAnimate={metricsVisible}
          delayMs={staggerDelay}
        />
      </div>
      <div className="card-3d-depth-1 relative inline-flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant group-hover:text-light-on-surface dark:group-hover:text-dark-on-surface mt-1.5 transition-colors">
        <span
          className={
            item.href
              ? 'underline underline-offset-4 decoration-light-outline dark:decoration-dark-outline group-hover:decoration-current'
              : undefined
          }
        >
          {item.label}
        </span>
        {item.href && (
          <ArrowUpRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        )}
      </div>
    </>
  );

  return (
    <div
      data-revealed={metricsVisible ? 'true' : 'false'}
      className={`reveal-item ${delayClass} scene-3d`}
    >
      {item.href ? (
        <a
          ref={anchorTilt.ref}
          {...anchorTilt.tiltHandlers}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cardBaseClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong`}
        >
          {content}
        </a>
      ) : (
        <div ref={divTilt.ref} {...divTilt.tiltHandlers} className={cardBaseClass}>
          {content}
        </div>
      )}
    </div>
  );
}

interface HeroSectionProps {
  onNavigateView: (view: ViewMode, sectionId?: string) => void;
}

export function HeroSection({ onNavigateView }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [metricsVisible, setMetricsVisible] = useState(false);
  const metricsStripRef = useRef<HTMLDivElement>(null);
  const portraitTilt = useTilt3D<HTMLElement>({ maxTilt: 6.5, liftPx: -4 });

  useEffect(() => {
    const el = metricsStripRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMetricsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-light-outline dark:border-dark-outline"
    >
      {/* Subtle Ambient Green & Gold Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.16),rgba(230,185,77,0.06)_48%,transparent_72%)] dark:bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.22),rgba(230,185,77,0.07)_48%,transparent_72%)] blur-2xl"
      />
      <div className="relative w-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24 2xl:px-28 pt-5 pb-10 md:pt-7 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] gap-8 lg:gap-10 xl:gap-12 items-start">
        {/* Left Editorial Web Hero Column */}
        <div className="min-w-0 flex flex-col justify-start gap-6 md:gap-7">
          <div className="flex flex-col gap-3.5 md:gap-4">
            <h1 className="font-display text-[30px] leading-[1.1] tracking-[-0.025em] sm:text-[40px] md:text-[46px] xl:text-[50px] 2xl:text-[56px] md:leading-[1.06] md:tracking-[-0.03em] font-bold text-light-on-surface dark:text-dark-on-surface text-balance max-w-4xl">
              I turn ideas into software that solves{' '}
              <span className="text-accent-strong dark:text-accent underline decoration-gold-strong dark:decoration-gold decoration-4 underline-offset-8">
                real problems.
              </span>
            </h1>

            <div className="hero-name-enter flex flex-col gap-2.5 pt-1">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                <p className="font-display text-[48px] sm:text-[62px] md:text-[72px] xl:text-[80px] 2xl:text-[88px] leading-[0.98] tracking-[-0.035em] font-bold text-light-on-surface dark:text-dark-on-surface">
                  <span className="hero-name-shimmer">Harish</span>{' '}
                  <span className="inline-block text-accent-strong dark:text-accent drop-shadow-[0_6px_18px_rgba(185,28,28,0.28)] dark:drop-shadow-[0_6px_22px_rgba(255,77,90,0.42)] transition-transform duration-200 hover:scale-105 motion-reduce:hover:scale-100">
                    V
                  </span>
                </p>
                <span className="font-mono text-mono-lg text-emerald-strong dark:text-emerald-glow font-medium">
                  / Software Developer
                </span>
              </div>

              <div
                aria-hidden="true"
                className="relative h-[3px] w-44 sm:w-60 overflow-hidden rounded-full bg-light-outline/60 dark:bg-dark-outline/70"
              >
                <div className="hero-name-beam absolute inset-y-0 left-0 w-24 rounded-full bg-gradient-to-r from-accent-strong via-gold-strong to-emerald-strong dark:from-accent dark:via-gold dark:to-emerald-glow" />
              </div>
            </div>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-3xl text-pretty leading-relaxed pt-1">
              I&apos;m an Information Technology undergraduate focused on Java engineering,
              full-stack React &amp; TypeScript applications, and practical AI workflows.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:gap-5">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateView('portfolio', 'projects')}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent hover:text-on-accent transition-all duration-state-change hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 font-medium text-body-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>

              <a
                href={RESUME_URL}
                download="Harish_V_Resume.pdf"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent hover:opacity-90 transition-all duration-state-change hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 font-medium text-body-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="https://github.com/harishV2005"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-all duration-state-change hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 font-medium text-body-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>github.com/harishV2005</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Open to software development internships &amp; graduate engineering roles ·{' '}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateView('portfolio', 'contact');
                }}
                className="underline underline-offset-4 text-light-on-surface dark:text-dark-on-surface hover:text-accent-strong dark:hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
              >
                harishvenkatachalam21@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Right Studio Portrait Frame — matched 1100:1430 ratio, interactive 3D tilt, zero zoom/crop */}
        <div className="relative scene-3d flex justify-center items-start">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-xl bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.2),rgba(230,185,77,0.1)_45%,transparent_72%)] dark:bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.28),rgba(230,185,77,0.1)_45%,transparent_72%)] blur-xl"
          />

          <div className="portrait-3d-enter scene-3d w-full max-w-[260px] sm:max-w-[280px] lg:max-w-[268px] xl:max-w-[276px] 2xl:max-w-[280px]">
            <figure
              ref={portraitTilt.ref}
              {...portraitTilt.tiltHandlers}
              className="card-3d relative w-full rounded-md border border-gold-strong/35 dark:border-gold/35 bg-white dark:bg-dark-surface-container shadow-[0_18px_42px_-20px_rgba(16,185,129,0.28),0_12px_28px_-18px_rgba(133,88,6,0.22)] dark:shadow-[0_20px_48px_-20px_rgba(16,185,129,0.34),0_12px_28px_-18px_rgba(230,185,77,0.18)] flex flex-col"
            >
              <div className="relative overflow-hidden rounded-t-md">
                <span
                  aria-hidden="true"
                  className="block h-[2px] w-full bg-gradient-to-r from-accent-strong via-gold-strong to-emerald-strong dark:from-accent dark:via-gold dark:to-emerald-glow"
                />
                <div className="w-full aspect-[1100/1430] bg-white">
                  {!imgError ? (
                    <img
                      src={HERO_PORTRAIT_IMAGE}
                      alt="Harish V studio portrait"
                      width={1100}
                      height={1430}
                      loading="eager"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="block w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-light-surface-container to-gold-soft/40 dark:from-dark-surface-container dark:to-dark-surface-container-high">
                      <div className="w-16 h-16 rounded-full border-2 border-gold-strong dark:border-gold flex items-center justify-center bg-light-surface dark:bg-dark-surface mb-3">
                        <span className="font-display text-headline-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                          HV
                        </span>
                      </div>
                      <span className="font-display text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        Harish V
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1.5">
                        Java · React · TypeScript · AI
                      </span>
                    </div>
                  )}
                </div>
                <div
                  aria-hidden="true"
                  className="card-3d-glare pointer-events-none absolute inset-0"
                />
              </div>

              <figcaption className="relative px-3.5 py-2.5 border-t border-gold-strong/25 dark:border-gold/25 rounded-b-md bg-gradient-to-r from-light-surface-container-low via-gold-soft/25 to-emerald-soft/25 dark:from-dark-surface-container dark:via-gold/10 dark:to-emerald-glow/10 flex items-center justify-between gap-3">
                <div className="card-3d-depth-1">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-emerald-strong dark:bg-emerald-glow shadow-[0_0_8px_rgba(16,185,129,0.75)] animate-pulse motion-reduce:animate-none shrink-0"
                    />
                    <p className="font-headline text-title-lg leading-snug text-light-on-surface dark:text-dark-on-surface">
                      Harish V
                    </p>
                  </div>
                  <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                    {LOCATION}
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Full-Width Key Proof Strip */}
      <div
        ref={metricsStripRef}
        className="mt-8 md:mt-12 pt-8 border-t border-light-outline dark:border-dark-outline grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5"
      >
        {HERO_METRICS.map((item, idx) => (
          <HeroStatCard
            key={item.label}
            item={item}
            index={idx}
            metricsVisible={metricsVisible}
          />
        ))}
        </div>
      </div>
    </section>
  );
}
