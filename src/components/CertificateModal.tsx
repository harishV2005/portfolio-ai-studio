import { useEffect, useRef } from 'react';
import { ArrowUpRight, Download, FileCheck2, X } from 'lucide-react';
import type { CertificateItem } from '../data/portfolio';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!certificate) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      previousFocusRef.current?.focus();
    };
  }, [certificate]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-light-on-surface/65 dark:bg-dark-surface/85 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface p-5 sm:p-7 flex flex-col gap-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-light-outline dark:border-dark-outline pb-4">
          <div className="flex flex-col gap-1.5">
            <span className="inline-flex items-center gap-2 font-mono text-mono-sm uppercase text-accent-strong dark:text-accent">
              <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {certificate.organization} · {certificate.issuedDate}
              </span>
            </span>
            <h2
              id="certificate-modal-title"
              className="font-headline text-headline-sm sm:text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              {certificate.name}
            </h2>
            {(certificate.courseTitle || certificate.credentialId) && (
              <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {certificate.courseTitle ? `Course: ${certificate.courseTitle}` : ''}
                {certificate.courseTitle && certificate.credentialId ? ' · ' : ''}
                {certificate.credentialId ? `Credential ID: ${certificate.credentialId}` : ''}
              </p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate viewer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline dark:border-dark-outline hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <div className="w-full rounded-sm overflow-hidden border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface">
          <iframe
            src={`${certificate.pdfUrl}#view=FitH`}
            title={`${certificate.name} certificate`}
            className="w-full h-[55vh] min-h-[360px] sm:h-[62vh] border-0 bg-white block"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Verified certificate PDF · Use controls below if preview is restricted
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={certificate.pdfUrl}
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors font-mono text-label-lg uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <a
              href={certificate.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent hover:opacity-90 transition-opacity font-mono text-label-lg uppercase font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              <span>Open Full PDF</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
