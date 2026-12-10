import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PortfolioView } from './components/PortfolioView';
import { SITE_URL, type PortfolioSectionId, type ViewMode } from './data/portfolio';
import { getScrollBehavior } from './utils/scroll';

const ExploreArchiveView = lazy(() =>
  import('./components/ExploreArchiveView').then((m) => ({ default: m.ExploreArchiveView }))
);

const TRACKED_SECTIONS: Exclude<PortfolioSectionId, 'top'>[] = [
  'projects',
  'experience',
  'about',
  'skills',
  'contact',
];

const VALID_SECTIONS: PortfolioSectionId[] = ['top', ...TRACKED_SECTIONS];

const PORTFOLIO_DESCRIPTION =
  'Portfolio and engineering archive for Harish V, showcasing full-stack web applications, AI-powered multi-agent systems, interactive algorithm visualizers, and internship projects.';
const EXPLORE_DESCRIPTION =
  'Explore full engineering archive of Harish V — filter across AI multi-agent systems, React & TypeScript applications, interactive algorithm visualizers, and internship builds.';

function parseLocationHash(): { view: ViewMode; sectionId: PortfolioSectionId } | null {
  if (typeof window === 'undefined') {
    return { view: 'portfolio', sectionId: 'top' };
  }
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'top') {
    return { view: 'portfolio', sectionId: 'top' };
  }
  if (hash === 'explore' || hash.startsWith('explore?')) {
    return { view: 'explore', sectionId: 'top' };
  }
  if (VALID_SECTIONS.includes(hash as PortfolioSectionId)) {
    return { view: 'portfolio', sectionId: hash as PortfolioSectionId };
  }
  return null;
}

export default function App() {
  const initialRoute = parseLocationHash() ?? { view: 'portfolio' as const, sectionId: 'top' as const };
  const [currentView, setCurrentView] = useState<ViewMode>(initialRoute.view);
  const [activeSection, setActiveSection] = useState<PortfolioSectionId>(initialRoute.sectionId);
  const pendingScrollSectionRef = useRef<PortfolioSectionId | null>(
    initialRoute.view === 'portfolio' && initialRoute.sectionId !== 'top'
      ? initialRoute.sectionId
      : null
  );

  const [followsOsTheme, setFollowsOsTheme] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = localStorage.getItem('theme');
      return saved !== 'dark' && saved !== 'light';
    } catch {
      return true;
    }
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage access restrictions
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Sync dark class and <meta name="theme-color">
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const themeColor = isDark ? '#141514' : '#F3F0E9';
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta, idx) => {
      if (idx === 0) {
        meta.setAttribute('content', themeColor);
        meta.removeAttribute('media');
      } else {
        meta.remove();
      }
    });
  }, [isDark]);

  // Follow OS theme changes until the user explicitly toggles manually
  useEffect(() => {
    if (!followsOsTheme) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleOsChange = (event: MediaQueryListEvent) => {
      setIsDark(event.matches);
    };
    media.addEventListener('change', handleOsChange);
    return () => media.removeEventListener('change', handleOsChange);
  }, [followsOsTheme]);

  const handleToggleTheme = () => {
    setFollowsOsTheme(false);
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage access restrictions
      }
      return next;
    });
  };

  // Keep canonical, OpenGraph, Twitter, and JSON-LD URLs synchronized with SITE_URL
  useEffect(() => {
    const base = SITE_URL.replace(/\/+$/, '');
    const canonicalHref = currentView === 'explore' ? `${base}/#explore` : `${base}/`;
    const ogImageUrl = `${base}/og-image.png`;
    const nextTitle =
      currentView === 'explore'
        ? 'Explore Archive — Harish V'
        : 'Harish V — Software Developer Portfolio';
    const nextDesc = currentView === 'explore' ? EXPLORE_DESCRIPTION : PORTFOLIO_DESCRIPTION;

    document.title = nextTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', nextDesc);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalHref);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalHref);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', nextTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', nextDesc);
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', ogImageUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', nextTitle);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', nextDesc);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', ogImageUrl);

    const ldScript = document.querySelector('script[type="application/ld+json"]');
    if (ldScript?.textContent) {
      try {
        const parsed = JSON.parse(ldScript.textContent) as Record<string, unknown>;
        parsed.url = `${base}/`;
        ldScript.textContent = JSON.stringify(parsed, null, 2);
      } catch {
        // Ignore malformed JSON-LD
      }
    }
  }, [currentView]);

  const scrollToElementAfterMount = useCallback((sectionId: string, behavior?: ScrollBehavior) => {
    const resolvedBehavior = behavior ?? getScrollBehavior();
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: resolvedBehavior });
        }
      });
    });
  }, []);

  // Scroll to deep-linked section on initial load (e.g. /#projects or /#contact)
  useEffect(() => {
    if (currentView === 'portfolio' && pendingScrollSectionRef.current) {
      const target = pendingScrollSectionRef.current;
      pendingScrollSectionRef.current = null;
      scrollToElementAfterMount(target, 'auto');
    }
  }, [currentView, scrollToElementAfterMount]);

  useEffect(() => {
    if (currentView !== 'portfolio') return;

    const handleScrollTop = () => {
      if (window.scrollY < 180) {
        setActiveSection('top');
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as PortfolioSectionId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScrollTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, [currentView]);

  // Restore view and scroll position via single hashchange listener on Back/Forward
  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseLocationHash();
      if (!parsed) return;

      const { view, sectionId } = parsed;
      setCurrentView(view);

      if (view === 'explore') {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (sectionId === 'top') {
        setActiveSection('top');
        window.scrollTo({ top: 0, behavior: getScrollBehavior() });
        return;
      }

      setActiveSection(sectionId);
      pendingScrollSectionRef.current = sectionId;
      scrollToElementAfterMount(sectionId);
    };

    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, [scrollToElementAfterMount]);

  const handleNavigateView = (view: ViewMode, sectionId?: string) => {
    if (view === 'explore') {
      if (!window.location.hash.startsWith('#explore')) {
        window.history.pushState({ view: 'explore' }, '', '#explore');
      }
      setCurrentView('explore');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const validSection: PortfolioSectionId =
      sectionId && VALID_SECTIONS.includes(sectionId as PortfolioSectionId)
        ? (sectionId as PortfolioSectionId)
        : 'top';
    const targetHash = validSection !== 'top' ? `#${validSection}` : '';
    const nextUrl = targetHash || `${window.location.pathname}${window.location.search}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState({ view: 'portfolio', sectionId: validSection }, '', nextUrl);
    }

    setCurrentView('portfolio');

    if (validSection === 'top') {
      setActiveSection('top');
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      return;
    }

    setActiveSection(validSection);
    scrollToElementAfterMount(validSection);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Header
        currentView={currentView}
        activeSection={activeSection}
        onNavigateView={handleNavigateView}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      {currentView === 'portfolio' ? (
        <PortfolioView onNavigateView={handleNavigateView} />
      ) : (
        <Suspense
          fallback={
            <main
              id="main-content"
              tabIndex={-1}
              className="flex-1 w-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24 2xl:px-28 py-16 focus:outline-none"
            >
              <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Loading engineering archive…
              </p>
            </main>
          }
        >
          <ExploreArchiveView />
        </Suspense>
      )}

      <Footer onNavigateView={handleNavigateView} />
    </div>
  );
}
