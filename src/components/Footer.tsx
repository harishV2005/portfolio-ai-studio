import { ArrowUp } from 'lucide-react';
import type { ViewMode } from '../data/portfolio';
import { getScrollBehavior } from '../utils/scroll';

interface FooterProps {
  onNavigateView: (view: ViewMode, sectionId?: string) => void;
}

export function Footer({ onNavigateView }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  };

  return (
    <footer className="bg-light-surface dark:bg-dark-surface border-t border-light-outline dark:border-dark-outline py-8 md:py-10">
      {/* Desktop Footer */}
      <div className="hidden md:flex w-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24 2xl:px-28 items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onNavigateView('portfolio', 'top')}
            className="font-headline text-title-lg uppercase text-light-on-surface dark:text-dark-on-surface text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            Harish V
          </button>
          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            &quot;Designed with curiosity. Built with code.&quot;
          </span>
        </div>

        <div className="flex items-center gap-6 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <a
            href="https://github.com/harishV2005"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            GitHub
          </a>
          <a
            href="https://leetcode.com/u/Harish5057/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            LeetCode
          </a>
          <a
            href="https://www.linkedin.com/in/harishdharani/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={() => onNavigateView('explore')}
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            Explore Archive
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateView('portfolio', 'contact');
            }}
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            Email
          </a>
          <span>© 2026</span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <span>Top</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className="md:hidden px-6 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-headline text-title-lg uppercase text-light-on-surface dark:text-dark-on-surface">
            Harish V
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1 font-mono text-mono-sm underline text-light-on-surface dark:text-dark-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex items-center gap-4 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <a
            href="https://github.com/harishV2005"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            GitHub
          </a>
          <a
            href="https://leetcode.com/u/Harish5057/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            LeetCode
          </a>
          <a
            href="https://www.linkedin.com/in/harishdharani/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            LinkedIn
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateView('portfolio', 'contact');
            }}
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong rounded-xs"
          >
            Email
          </a>
        </div>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          &quot;Designed with curiosity. Built with code.&quot; · © 2026
        </p>
      </div>
    </footer>
  );
}
