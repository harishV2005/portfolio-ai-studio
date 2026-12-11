import { Fragment, Suspense, lazy, useState, type ComponentType } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import {
  ARCHIVE_WORKS,
  CERTIFICATIONS,
  MILESTONES_SECONDARY,
  type ArchiveWork,
  type CertificateItem,
  type ViewMode,
} from '../../data/portfolio';
import { getStaggerDelayClass, useRevealInView } from '../../hooks/useRevealInView';
import { AgriSevaWorkbench } from '../ProjectWorkbenches';
import { CertificateModal } from '../CertificateModal';
import { ProjectDetailModal } from '../ProjectDetailModal';
import { Tilt3DContainer } from '../Tilt3DContainer';

const CalculusHubPreview = lazy(() => import('../workbenches/CalculusHubPreview'));
const TraceLabWorkbench = lazy(() => import('../workbenches/TraceLabWorkbench'));

interface ProjectsSectionProps {
  onNavigateView: (view: ViewMode, sectionId?: string) => void;
}

const WORKBENCH_MAP: Record<string, ComponentType> = {
  'agriseva-ai': AgriSevaWorkbench,
  'calculus-hub': CalculusHubPreview,
  tracelab: TraceLabWorkbench,
};

function FeaturedProjectRow({
  work,
  isReversed,
  onSelectProject,
}: {
  work: ArchiveWork;
  isReversed: boolean;
  onSelectProject: (work: ArchiveWork) => void;
}) {
  const Workbench = WORKBENCH_MAP[work.id];
  const { ref, isRevealed } = useRevealInView<HTMLElement>();

  return (
    <article
      ref={ref}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      <div
        data-revealed={isRevealed ? 'true' : 'false'}
        className={`reveal-item reveal-delay-0 lg:col-span-7 ${
          isReversed ? 'order-1 lg:order-2' : ''
        }`}
      >
        {Workbench ? (
          <Tilt3DContainer
            maxTilt={4}
            liftPx={-4}
            className="rounded-md transition-shadow duration-200 hover:shadow-[0_22px_44px_-18px_rgba(16,185,129,0.22),0_12px_24px_-16px_rgba(230,185,77,0.16)] dark:hover:shadow-[0_24px_48px_-18px_rgba(16,185,129,0.3),0_12px_24px_-16px_rgba(230,185,77,0.14)]"
          >
            <Suspense
              fallback={
                <div className="min-h-[340px] rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline p-6 flex items-center justify-center font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Loading interactive preview…
                </div>
              }
            >
              <Workbench />
            </Suspense>
          </Tilt3DContainer>
        ) : null}
      </div>

      <div
        data-revealed={isRevealed ? 'true' : 'false'}
        className={`reveal-item reveal-delay-2 lg:col-span-5 flex flex-col gap-5 ${
          isReversed ? 'order-2 lg:order-1' : ''
        }`}
      >
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {work.kicker}
        </span>
        <h3 className="font-headline text-headline-sm md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          {work.title}
        </h3>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
          {work.description}
        </p>
        <p className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface border-t border-light-outline dark:border-dark-outline pt-4">
          {work.stack.join(' · ')}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {work.liveUrl && (
            <a
              href={work.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent hover:opacity-90 transition-opacity duration-state-change text-body-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
          <a
            href={work.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent hover:text-on-accent transition-colors duration-state-change text-body-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <span>View Repository</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onSelectProject(work)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors text-body-sm font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <span>Project Specs</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ onNavigateView }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ArchiveWork | null>(null);
  const archiveBannerReveal = useRevealInView<HTMLDivElement>();

  const featuredWorks = ARCHIVE_WORKS.filter((work) => work.featured);
  const nonFeaturedWorks = ARCHIVE_WORKS.filter((work) => !work.featured);

  return (
    <section
      id="projects"
      className="border-b border-light-outline dark:border-dark-outline"
    >
      <div className="w-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24 2xl:px-28 section-y-projects">
      <div className="flex flex-wrap items-end justify-between gap-4 section-head-gap">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
            Selected Work
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Some things I&apos;ve built.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onNavigateView('explore')}
          className="inline-flex items-center gap-2 text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface underline underline-offset-4 hover:text-accent-strong dark:hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
        >
          <span>Explore full archive ({ARCHIVE_WORKS.length} works)</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-14 md:gap-20">
        {featuredWorks.map((work, idx) => (
          <FeaturedProjectRow
            key={work.id}
            work={work}
            isReversed={idx % 2 === 1}
            onSelectProject={setSelectedProject}
          />
        ))}
      </div>

      {/* Clear link to Explore view for remaining archive works */}
      <div
        ref={archiveBannerReveal.ref}
        data-revealed={archiveBannerReveal.isRevealed ? 'true' : 'false'}
        className="reveal-item reveal-delay-1 mt-12 md:mt-14 pt-8 border-t border-light-outline dark:border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Plus {nonFeaturedWorks.length} additional works —{' '}
          {nonFeaturedWorks.map((work, idx) => (
            <Fragment key={work.id}>
              {idx > 0 && (idx === nonFeaturedWorks.length - 1 ? ' and ' : ', ')}
              <strong className="text-light-on-surface dark:text-dark-on-surface">
                {work.subtitle}
              </strong>{' '}
              ({work.footerMeta})
            </Fragment>
          ))}{' '}
          — indexed in the archive.
        </p>
        <button
          type="button"
          onClick={() => onNavigateView('explore')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors font-mono text-mono-sm cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
        >
          <span>View all {ARCHIVE_WORKS.length} works in Archive</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <ProjectDetailModal work={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
}

export function MilestonesAndEducationSection() {
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const milestonesReveal = useRevealInView<HTMLDivElement>();
  const educationReveal = useRevealInView<HTMLDivElement>();
  const certificationsReveal = useRevealInView<HTMLDivElement>();

  const allMilestones: {
    index: string;
    label: string;
    title: string;
    href?: string;
  }[] = [
    {
      index: '01',
      label: 'leetcode.com/u/Harish5057',
      title: '500+ LeetCode Problems Solved (100-Day Badge)',
      href: 'https://leetcode.com/u/Harish5057/',
    },
    ...MILESTONES_SECONDARY.slice(1).map((m, idx) => {
      const [prefix] = m.index.split(' / ');
      const categoryMap: Record<string, string> = {
        '03': 'Athletics',
      };
      return {
        index: String(idx + 2).padStart(2, '0'),
        label: categoryMap[prefix] ?? 'Milestone',
        title: m.title,
      };
    }),
  ];

  return (
    <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline dark:border-dark-outline">
      <div className="w-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24 2xl:px-28 section-y flex flex-col gap-12 md:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Milestones & Recognition */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
                Milestones
              </span>
              <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Consistency &amp; Recognition
              </h2>
            </div>

            <div
              ref={milestonesReveal.ref}
              className="divide-y divide-light-outline dark:divide-dark-outline border-y border-light-outline dark:border-dark-outline"
            >
              {allMilestones.map((item, idx) => (
                <div
                  key={item.index}
                  data-revealed={milestonesReveal.isRevealed ? 'true' : 'false'}
                  className={`reveal-item ${getStaggerDelayClass(idx)} py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-mono-sm text-gold-strong dark:text-gold tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface font-medium">
                      {item.title}
                    </span>
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-mono-sm text-accent-strong dark:text-accent hover:underline underline-offset-4 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className={`font-mono text-mono-sm shrink-0 ${
                        item.label === 'Athletics'
                          ? 'text-gold-strong dark:text-gold font-semibold'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
                Background
              </span>
              <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Education
              </h2>
            </div>

            <div
              ref={educationReveal.ref}
              className="divide-y divide-light-outline dark:divide-dark-outline border-y border-light-outline dark:border-dark-outline"
            >
              <div
                data-revealed={educationReveal.isRevealed ? 'true' : 'false'}
                className="reveal-item reveal-delay-0 py-5 flex flex-col gap-1.5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    V.S.B Engineering College, Karur
                  </h3>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                    2023–2027
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  B.Tech — Information Technology · CGPA: 8.07 through 6th semester
                </p>
              </div>

              <div
                data-revealed={educationReveal.isRevealed ? 'true' : 'false'}
                className="reveal-item reveal-delay-1 py-5 flex flex-col gap-1.5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    Bharathiyar Matriculation HSS
                  </h3>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                    2022–2023
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Mathematics and Computer Science · 76.6%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 2-Column Left & Right Certifications Grid */}
        <div className="flex flex-col gap-6 pt-12 border-t border-light-outline dark:border-dark-outline">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
                Credentials
              </span>
              <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Certifications
              </h2>
            </div>

            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Select a credential to inspect certificate
            </span>
          </div>

          <div ref={certificationsReveal.ref} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.id}
                data-revealed={certificationsReveal.isRevealed ? 'true' : 'false'}
                className={`reveal-item ${getStaggerDelayClass(idx, 6)}`}
              >
                <Tilt3DContainer maxTilt={4} liftPx={-3} className="rounded-md h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(cert)}
                    aria-label={`View certificate for ${cert.name} issued by ${cert.organization}`}
                    className="group w-full h-full text-left p-5 rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline hover:border-emerald/60 dark:hover:border-emerald/50 hover:shadow-[0_14px_30px_-14px_rgba(16,185,129,0.22),0_8px_18px_-12px_rgba(230,185,77,0.16)] transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
                  >
                    <div className="flex items-center justify-between gap-3 w-full">
                      <span className="font-mono text-mono-sm text-gold-strong dark:text-gold tabular-nums">
                        {String(idx + 1).padStart(2, '0')} · {cert.issuer}
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {cert.issuedDate}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-accent-strong dark:group-hover:text-accent transition-colors">
                        {cert.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {cert.organization}
                        {cert.courseTitle ? ` · ${cert.courseTitle}` : ''}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-light-outline/80 dark:border-dark-outline flex items-center justify-between gap-3 w-full">
                      <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-emerald-strong dark:text-emerald font-medium">
                        <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>View Certificate</span>
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant group-hover:text-accent-strong dark:group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </Tilt3DContainer>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
