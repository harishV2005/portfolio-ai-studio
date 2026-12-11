import { useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { RESUME_URL } from '../../data/portfolio';
import { copyTextToClipboard } from '../../utils/clipboard';
import { EmailComposerModal } from '../EmailComposerModal';

const EMAIL_ADDRESS = 'harishvenkatachalam21@gmail.com';

export function ContactSection() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [isComposerOpen, setIsComposerOpen] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(EMAIL_ADDRESS);
    if (ok) {
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2500);
    } else {
      setCopyState('error');
      window.setTimeout(() => setCopyState('idle'), 4000);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-light-on-surface dark:bg-dark-surface-container-high text-light-surface dark:text-dark-on-surface py-12 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.2),rgba(230,185,77,0.06)_50%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none scene-3d hidden sm:block absolute -top-12 right-6 w-[320px] h-[320px]"
      >
        <div className="orbit-ring-3d-a absolute inset-4 rounded-full border border-emerald-glow/20" />
        <div className="orbit-ring-3d-b absolute inset-12 rounded-full border border-gold/20" />
      </div>
      <div className="relative w-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24 2xl:px-28 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-3 md:gap-4">
          <span className="font-mono text-mono-sm text-accent">Contact</span>
          <h2 className="font-display text-headline-lg-mobile md:text-display-lg text-light-surface dark:text-dark-on-surface max-w-3xl text-balance">
            Have an interesting problem? Let&apos;s build something.
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant max-w-2xl">
            I&apos;m always interested in learning, collaborating and exploring opportunities to build
            useful software.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setIsComposerOpen(true)}
            className="font-mono md:font-headline text-body-md md:text-headline-lg text-accent underline md:no-underline md:hover:underline underline-offset-8 break-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
          >
            {EMAIL_ADDRESS}
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-dark-outline text-dark-on-surface-variant hover:text-light-surface hover:border-emerald-glow/60 transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 font-mono text-mono-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {copyState === 'copied' ? (
              <Check className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copyState === 'copied' ? 'Copied' : 'Copy'}</span>
          </button>
          <span
            aria-live="polite"
            className={`font-mono text-mono-sm ${
              copyState === 'idle'
                ? 'sr-only'
                : copyState === 'error'
                  ? 'text-accent'
                  : 'text-dark-on-surface-variant'
            }`}
          >
            {copyState === 'copied'
              ? 'Email address copied to clipboard'
              : copyState === 'error'
                ? 'Copy failed — select the address manually'
                : ''}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:flex-wrap md:items-center justify-between gap-6 pt-4 md:pt-6 border-t border-dark-outline">
          <div className="flex flex-wrap items-center gap-6 font-mono text-mono-sm text-dark-on-surface-variant">
            <a
              href="https://www.linkedin.com/in/harishdharani/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
            >
              LinkedIn: linkedin.com/in/harishdharani
            </a>
            <a
              href="https://github.com/harishV2005"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
            >
              GitHub: github.com/harishV2005
            </a>
            <a
              href="https://leetcode.com/u/Harish5057/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-surface dark:hover:text-dark-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xs"
            >
              LeetCode: leetcode.com/u/Harish5057
            </a>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 md:gap-4">
            <button
              type="button"
              onClick={() => setIsComposerOpen(true)}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 rounded-sm bg-accent text-on-accent font-mono text-label-lg uppercase font-semibold hover:opacity-90 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(255,77,90,0.45)] motion-reduce:hover:translate-y-0 text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send an Email</span>
            </button>
            <a
              href={RESUME_URL}
              download="Harish_V_Resume.pdf"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 md:py-3.5 rounded-sm border border-dark-outline text-light-surface dark:text-dark-on-surface font-mono text-label-lg uppercase hover:border-emerald-glow/70 transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </div>

      <EmailComposerModal
        isOpen={isComposerOpen}
        onClose={() => setIsComposerOpen(false)}
        recipientEmail={EMAIL_ADDRESS}
      />
    </section>
  );
}
