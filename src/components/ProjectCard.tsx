import { ArrowUpRight } from 'lucide-react';
import type { ArchiveWork } from '../data/portfolio';
import { useTilt3D } from '../hooks/useTilt3D';

interface ProjectCardProps {
  work: ArchiveWork;
  onOpenDetails: (work: ArchiveWork) => void;
  isRevealed?: boolean;
  revealDelayClass?: string;
}

const BADGE_CLASSES: Record<ArchiveWork['badgeTone'], string> = {
  accent: 'bg-accent text-on-accent',
  'accent-strong': 'bg-accent-strong text-on-accent-strong',
  dark: 'bg-dark-surface-container-high text-dark-on-surface',
  terracotta: 'bg-accent-terracotta text-on-accent-terracotta',
};

interface VariantStyleConfig {
  card: string;
  kicker: string;
  title: string;
  description: string;
  divider: string;
  chip: string;
  detailsBtn: string;
  liveBtn: string;
  repoBtn: string;
  footerMeta: string;
}

const VARIANT_STYLES: Record<ArchiveWork['cardVariant'], VariantStyleConfig> = {
  wide: {
    card: 'card-3d relative p-5 md:p-7 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline dark:border-dark-outline hover:border-emerald-strong/45 dark:hover:border-emerald-glow/45 hover:shadow-[0_20px_38px_-18px_rgba(16,185,129,0.22)] flex flex-col justify-between gap-6',
    kicker: 'font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant',
    title: 'font-headline text-title-lg md:text-headline-sm text-light-on-surface dark:text-dark-on-surface',
    description: 'font-body text-body-sm md:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant',
    divider: 'border-light-outline dark:border-dark-outline',
    chip: 'px-2.5 py-1 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline',
    detailsBtn:
      'px-3.5 py-2 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong',
    liveBtn:
      'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent text-on-accent font-mono text-mono-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong',
    repoBtn:
      'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent-strong text-on-accent-strong font-mono text-mono-sm hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong',
    footerMeta: 'font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant',
  },
  agri: {
    card: 'card-3d relative h-full p-5 md:p-7 rounded-md bg-agri-surface border border-light-outline hover:border-agri-green/50 hover:shadow-[0_20px_38px_-18px_rgba(16,185,129,0.25)] text-light-on-surface flex flex-col justify-between gap-5 md:gap-6',
    kicker: 'font-mono text-mono-sm text-agri-green font-semibold',
    title: 'font-headline text-title-lg md:text-headline-sm text-light-on-surface',
    description: 'font-body text-body-sm md:text-body-md text-light-on-surface-variant',
    divider: 'border-light-outline',
    chip: 'px-2.5 py-1 rounded-sm bg-light-surface border border-light-outline',
    detailsBtn:
      'px-3.5 py-2 rounded-sm border border-light-outline bg-light-surface text-light-on-surface font-mono text-mono-sm hover:border-agri-green transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong',
    liveBtn:
      'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-light-on-surface text-light-surface font-mono text-mono-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong',
    repoBtn:
      'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-agri-green text-light-surface font-mono text-mono-sm hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong',
    footerMeta: 'font-mono text-mono-sm text-light-on-surface-variant',
  },
  dark: {
    card: 'card-3d relative h-full p-5 md:p-7 rounded-md bg-dark-surface text-dark-on-surface border border-dark-outline hover:border-emerald-glow/45 hover:shadow-[0_20px_38px_-18px_rgba(16,185,129,0.28)] flex flex-col justify-between gap-5 md:gap-6',
    kicker: 'font-mono text-mono-sm text-accent',
    title: 'font-headline text-title-lg md:text-headline-sm text-dark-on-surface',
    description: 'font-body text-body-sm md:text-body-md text-dark-on-surface-variant',
    divider: 'border-dark-outline',
    chip: 'px-2.5 py-1 rounded-sm bg-dark-surface-container border border-dark-outline',
    detailsBtn:
      'px-3.5 py-2 rounded-sm border border-dark-outline bg-dark-surface-container text-dark-on-surface font-mono text-mono-sm hover:border-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
    liveBtn:
      'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent text-on-accent font-mono text-mono-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
    repoBtn:
      'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm font-mono text-mono-sm font-semibold transition-opacity border border-dark-outline bg-dark-surface-container text-dark-on-surface hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
    footerMeta: 'font-mono text-mono-sm text-dark-on-surface-variant',
  },
  surface: {
    card: 'card-3d relative h-full p-5 md:p-7 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-emerald-strong/45 dark:hover:border-emerald-glow/45 hover:shadow-[0_20px_38px_-18px_rgba(16,185,129,0.22)] flex flex-col justify-between gap-5 md:gap-6',
    kicker: 'font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant',
    title: 'font-headline text-title-lg md:text-headline-sm text-light-on-surface dark:text-dark-on-surface',
    description: 'font-body text-body-sm md:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant',
    divider: 'border-light-outline dark:border-dark-outline',
    chip: 'px-2.5 py-1 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline',
    detailsBtn:
      'px-3.5 py-2 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-mono text-mono-sm hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong',
    liveBtn:
      'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent font-mono text-mono-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong',
    repoBtn:
      'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface font-mono text-mono-sm hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong',
    footerMeta: 'font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant',
  },
};

export function ProjectCard({
  work,
  onOpenDetails,
  isRevealed = true,
  revealDelayClass = '',
}: ProjectCardProps) {
  const styles = VARIANT_STYLES[work.cardVariant];
  const badgeClass = BADGE_CLASSES[work.badgeTone];
  const { ref, tiltHandlers } = useTilt3D<HTMLElement>({ maxTilt: 4.5, liftPx: -4 });

  if (work.cardVariant === 'wide') {
    return (
      <div
        data-revealed={isRevealed ? 'true' : 'false'}
        className={`reveal-item ${revealDelayClass} scene-3d lg:col-span-12`}
      >
        <article ref={ref} {...tiltHandlers} className={styles.card}>
          <div
            aria-hidden="true"
            className="card-3d-glare pointer-events-none absolute inset-0 rounded-md"
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-center">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className={styles.kicker}>{work.kicker}</span>
                <span className={`px-2.5 py-0.5 rounded-sm font-mono text-mono-sm ${badgeClass}`}>
                  {work.badge}
                </span>
              </div>
              <h2 className={styles.title}>{work.title}</h2>
              <p className={styles.description}>{work.description}</p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              {work.metrics && (
                <div className="flex flex-wrap items-center gap-2 font-mono text-mono-sm tabular-nums">
                  {work.metrics.map((m) => (
                    <span
                      key={m.label}
                      className={`px-3 py-1.5 rounded-sm ${
                        m.highlight
                          ? 'bg-accent text-on-accent font-semibold'
                          : 'bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline'
                      }`}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenDetails(work)}
                  className={styles.detailsBtn}
                >
                  Details
                </button>
                {work.liveUrl && (
                  <a
                    href={work.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.liveBtn}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={work.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.repoBtn}
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const repoBtnClass =
    work.cardVariant === 'surface' && work.id === 'parkease'
      ? 'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent-strong text-on-accent-strong font-mono text-mono-sm hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong'
      : work.cardVariant === 'dark' && !work.liveUrl
        ? 'inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-accent text-on-accent font-mono text-mono-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
        : styles.repoBtn;

  return (
    <div
      data-revealed={isRevealed ? 'true' : 'false'}
      className={`reveal-item ${revealDelayClass} scene-3d lg:col-span-6`}
    >
      <article ref={ref} {...tiltHandlers} className={styles.card}>
        <div
          aria-hidden="true"
          className="card-3d-glare pointer-events-none absolute inset-0 rounded-md"
        />
        <div className="relative flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <span className={styles.kicker}>{work.kicker}</span>
            <span className={`px-2.5 py-0.5 rounded-sm font-mono text-mono-sm ${badgeClass}`}>
              {work.badge}
            </span>
          </div>
          <h2 className={styles.title}>{work.title}</h2>
          <p className={styles.description}>{work.description}</p>
        </div>

        <div className={`relative flex flex-col gap-4 pt-4 border-t ${styles.divider}`}>
          <div className="flex flex-wrap gap-1.5 font-mono text-mono-sm">
            {work.stack.map((tech) => (
              <span key={tech} className={styles.chip}>
                {tech}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {work.liveUrl && (
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.liveBtn}
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={work.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={repoBtnClass}
              >
                <span>View Repository</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onOpenDetails(work)}
                className={styles.detailsBtn}
              >
                Details
              </button>
            </div>
            <span className={styles.footerMeta}>{work.footerMeta}</span>
          </div>
        </div>
      </article>
    </div>
  );
}
