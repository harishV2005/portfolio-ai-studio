import { useEffect, useRef, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { RESUME_URL, type PortfolioSectionId, type ViewMode } from '../data/portfolio';

interface HeaderProps {
  currentView: ViewMode;
  activeSection: PortfolioSectionId;
  onNavigateView: (view: ViewMode, sectionId?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const PORTFOLIO_NAV_ITEMS: { id: Exclude<PortfolioSectionId, 'top'>; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
];

export function Header({
  currentView,
  activeSection,
  onNavigateView,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [currentView]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        window.requestAnimationFrame(() => {
          menuToggleRef.current?.focus();
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (view: ViewMode, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateView(view, sectionId);
  };

  const isSectionActive = (id: PortfolioSectionId) =>
    currentView === 'portfolio' && activeSection === id;

  return (
    <header className="sticky top-0 z-40 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md border-b border-light-outline dark:border-dark-outline">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-sm focus:bg-light-on-surface focus:text-light-surface focus:font-mono focus:text-mono-sm"
      >
        Skip to main content
      </a>

      {/* Clean 3-Zone Desktop Header (1024px+) */}
      <div className="hidden lg:flex w-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24 2xl:px-28 h-18 items-center justify-between gap-4 xl:gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('portfolio', 'top');
          }}
          className="font-headline text-title-lg tracking-tight uppercase text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
        >
          Harish V
        </a>

        <nav aria-label="Primary Navigation" className="flex items-center gap-5 xl:gap-7">
          {PORTFOLIO_NAV_ITEMS.map((item) => {
            const active = isSectionActive(item.id);
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('portfolio', item.id);
                }}
                className={`text-body-sm font-medium transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs ${
                  active
                    ? 'text-light-on-surface dark:text-dark-on-surface underline underline-offset-8 decoration-2 decoration-accent'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="#explore"
            aria-current={currentView === 'explore' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('explore');
            }}
            className={`text-body-sm font-medium transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs ${
              currentView === 'explore'
                ? 'text-light-on-surface dark:text-dark-on-surface underline underline-offset-8 decoration-2 decoration-accent'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            Archive
          </a>

          <a
            href="#contact"
            aria-current={isSectionActive('contact') ? 'location' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('portfolio', 'contact');
            }}
            className={`text-body-sm font-medium transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs ${
              isSectionActive('contact')
                ? 'text-light-on-surface dark:text-dark-on-surface underline underline-offset-8 decoration-2 decoration-accent'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5 xl:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light color theme' : 'Switch to dark color theme'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors duration-state-change cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <a
            href={RESUME_URL}
            download="Harish_V_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-2 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors duration-state-change text-body-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('portfolio', 'contact');
            }}
            className="px-3.5 xl:px-4 py-2 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent hover:text-on-accent transition-colors duration-state-change text-body-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Mobile & Tablet Header (<1024px) */}
      <div className="lg:hidden">
        <div className="px-6 md:px-12 h-16 flex items-center justify-between gap-3">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('portfolio', 'top');
            }}
            className="font-headline text-title-lg uppercase text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            Harish V
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light color theme' : 'Switch to dark color theme'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>
            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              {mobileMenuOpen ? (
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Compact Mobile & Tablet Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            className="px-6 md:px-12 pb-5 pt-2 border-t border-light-outline dark:border-dark-outline flex flex-col gap-2 bg-light-surface dark:bg-dark-surface"
          >
            {PORTFOLIO_NAV_ITEMS.map((item) => {
              const active = isSectionActive(item.id);
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('portfolio', item.id);
                  }}
                  className={`py-2 text-body-md font-medium text-light-on-surface dark:text-dark-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs ${
                    active ? 'underline underline-offset-4 decoration-2 decoration-accent' : ''
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#explore"
              aria-current={currentView === 'explore' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('explore');
              }}
              className={`py-2 text-body-md font-medium text-light-on-surface dark:text-dark-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs ${
                currentView === 'explore'
                  ? 'underline underline-offset-4 decoration-2 decoration-accent'
                  : ''
              }`}
            >
              Archive
            </a>
            <a
              href="#contact"
              aria-current={isSectionActive('contact') ? 'location' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('portfolio', 'contact');
              }}
              className={`py-2 text-body-md font-medium text-light-on-surface dark:text-dark-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs ${
                isSectionActive('contact')
                  ? 'underline underline-offset-4 decoration-2 decoration-accent'
                  : ''
              }`}
            >
              Contact
            </a>
            <div className="mt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={RESUME_URL}
                download="Harish_V_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('portfolio', 'contact');
                }}
                className="flex-1 inline-flex items-center justify-center py-2.5 px-4 rounded-sm bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface hover:bg-accent hover:text-on-accent transition-colors duration-state-change text-body-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                Get in Touch
              </a>
            </div>
          </nav>
        )}
      </div>

      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-r from-accent via-gold to-emerald-glow transition-[width] duration-75 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
    </header>
  );
}
