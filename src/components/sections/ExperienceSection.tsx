import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Layers } from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../../data/portfolio';
import { getStaggerDelayClass, useRevealInView } from '../../hooks/useRevealInView';
import { Tilt3DContainer } from '../Tilt3DContainer';

interface ExperienceVisualProps {
  imageUrl?: string;
  imageAlt?: string;
  title: string;
}

function ExperienceVisual({ imageUrl, imageAlt, title }: ExperienceVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (!imageUrl) return null;

  return (
    <div className="mt-5 w-full max-w-[300px] sm:max-w-[320px]">
      <Tilt3DContainer
        maxTilt={4.5}
        liftPx={-3}
        className="rounded-md overflow-hidden border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container shadow-[0_12px_26px_-16px_rgba(25,26,25,0.16)] dark:shadow-[0_16px_32px_-16px_rgba(16,185,129,0.22),0_8px_18px_-14px_rgba(230,185,77,0.16)] transition-shadow duration-200 hover:border-emerald-glow/55 dark:hover:border-emerald-glow/45"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          {!hasError ? (
            <>
              <img
                src={imageUrl}
                alt={imageAlt ?? title}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setHasError(true)}
                className="w-full h-full object-cover object-center transition-all duration-300 dark:brightness-[0.82] dark:contrast-[1.08] dark:saturate-[0.95]"
              />
              {/* Soft edge harmony for Light Mode */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-100 dark:opacity-0 bg-[radial-gradient(circle_at_50%_50%,transparent_58%,rgba(243,240,233,0.42)_100%)] transition-opacity duration-200"
              />
              {/* Adaptive obsidian vignette & subtle emerald/gold atmosphere for Dark Mode */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100 bg-[radial-gradient(circle_at_50%_48%,transparent_40%,rgba(20,21,20,0.72)_100%)] transition-opacity duration-200"
              />
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 bg-gradient-to-br from-light-surface-container via-light-surface-container-low to-emerald-soft/30 dark:from-dark-surface-container dark:via-dark-surface dark:to-emerald-strong/15 text-center">
              <Layers
                className="w-6 h-6 text-gold-strong dark:text-gold"
                aria-hidden="true"
              />
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {title}
              </span>
            </div>
          )}
        </div>
      </Tilt3DContainer>
    </div>
  );
}

function ExperienceArticle({ exp }: { exp: ExperienceItem }) {
  const { ref, isRevealed } = useRevealInView<HTMLElement>();

  return (
    <article
      ref={ref}
      className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    >
      {/* Left Meta Column */}
      <div
        data-revealed={isRevealed ? 'true' : 'false'}
        className="reveal-item reveal-delay-0 lg:col-span-4 flex flex-col gap-2"
      >
        <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          {exp.period}
        </p>
        <h3 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
          {exp.organization}
        </h3>
        <p className="font-body text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {exp.role}
        </p>
        <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
          {exp.stack.join(' · ')}
        </p>

        <ExperienceVisual
          imageUrl={exp.imageUrl}
          imageAlt={exp.imageAlt}
          title={exp.projectTitle.replace(/^Project:\s*/, '')}
        />
      </div>

      {/* Right Narrative & Architecture Column */}
      <div
        data-revealed={isRevealed ? 'true' : 'false'}
        className="reveal-item reveal-delay-1 lg:col-span-8 flex flex-col gap-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h4 className="font-headline text-title-lg md:text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            {exp.projectTitle.replace(/^Project:\s*/, '')}
          </h4>
          <div className="flex flex-wrap items-center gap-2">
            {exp.liveUrl && (
              <a
                href={exp.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent hover:opacity-90 font-mono text-mono-sm font-semibold transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={exp.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent hover:text-on-accent font-mono text-mono-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              <span>Repository</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
          {exp.summary}
        </p>

        {exp.metrics && (
          <div className="flex flex-wrap items-center gap-6 py-2 font-mono text-mono-sm tabular-nums">
            {exp.metrics.map((metric) => (
              <div key={metric.label} className="flex items-baseline gap-2">
                <span
                  className={
                    metric.highlight
                      ? 'text-accent-strong dark:text-accent font-semibold text-title-lg'
                      : 'text-light-on-surface dark:text-dark-on-surface font-semibold text-title-lg'
                  }
                >
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 pt-1 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
          {exp.bullets.map((bullet, idx) => (
            <p
              key={bullet}
              data-revealed={isRevealed ? 'true' : 'false'}
              className={`reveal-item ${getStaggerDelayClass(idx + 2, 8)} py-1.5 border-b border-light-outline-variant dark:border-dark-outline-variant`}
            >
              {bullet}
            </p>
          ))}
        </div>

        <details className="pt-2 group">
          <summary className="inline-flex items-center gap-2 cursor-pointer list-none font-mono text-mono-sm text-accent-strong dark:text-accent hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs">
            <span>Read implementation notes</span>
            <ChevronDown
              className="w-4 h-4 transition-transform duration-150 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-4 pl-4 border-l border-light-outline dark:border-dark-outline flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {exp.details.map((detail) => (
              <p key={detail.label}>
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  {detail.label}:
                </strong>{' '}
                {detail.text}
              </p>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-light-outline dark:border-dark-outline"
    >
      <div className="w-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24 2xl:px-28 py-16 md:py-24">
      <div className="flex flex-col gap-3 mb-10 md:mb-14">
        <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
          Experience
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
          Learning by building real applications.
        </h2>
      </div>

      <div className="divide-y divide-light-outline dark:divide-dark-outline border-y border-light-outline dark:border-dark-outline">
        {EXPERIENCES.map((exp) => (
          <ExperienceArticle key={exp.id} exp={exp} />
        ))}
      </div>
      </div>
    </section>
  );
}
