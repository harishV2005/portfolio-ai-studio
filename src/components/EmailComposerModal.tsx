import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';
import { copyTextToClipboard } from '../utils/clipboard';

interface EmailComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipientEmail: string;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SUBJECT_PRESETS = [
  'Internship / Software Role',
  'Project Collaboration',
  'General Inquiry',
];

export function EmailComposerModal({
  isOpen,
  onClose,
  recipientEmail,
}: EmailComposerModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Opportunity / Collaboration');
  const [message, setMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState<
    'idle' | 'copied-address' | 'copied-draft' | 'mail-app-hint' | 'error'
  >('idle');

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.requestAnimationFrame(() => {
      nameInputRef.current?.focus();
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
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !dialogRef.current.contains(document.activeElement)
          ) {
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
  }, [isOpen]);

  const formattedBody = useMemo(() => {
    const lines: string[] = [];
    if (message.trim()) {
      lines.push(message.trim());
    } else {
      lines.push('Hi Harish,');
      lines.push('');
      lines.push("I came across your portfolio and would love to connect.");
    }

    const footerLines: string[] = [];
    if (senderName.trim()) footerLines.push(`Name: ${senderName.trim()}`);
    if (senderEmail.trim()) footerLines.push(`Reply-to: ${senderEmail.trim()}`);

    if (footerLines.length > 0) {
      lines.push('');
      lines.push('---');
      lines.push(...footerLines);
    }

    return lines.join('\n');
  }, [message, senderName, senderEmail]);

  const resolvedSubject = subject.trim() || 'Portfolio Inquiry';

  const gmailUrl = useMemo(() => {
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: recipientEmail,
      su: resolvedSubject,
      body: formattedBody,
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  }, [recipientEmail, resolvedSubject, formattedBody]);

  const outlookUrl = useMemo(() => {
    const params = new URLSearchParams({
      to: recipientEmail,
      subject: resolvedSubject,
      body: formattedBody,
    });
    return `https://outlook.live.com/mail/0/deeplink/compose?${params.toString()}`;
  }, [recipientEmail, resolvedSubject, formattedBody]);

  const mailtoUrl = useMemo(() => {
    const query = `subject=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(formattedBody)}`;
    return `mailto:${recipientEmail}?${query}`;
  }, [recipientEmail, resolvedSubject, formattedBody]);

  const handleCopyAddress = async () => {
    const ok = await copyTextToClipboard(recipientEmail);
    setCopyStatus(ok ? 'copied-address' : 'error');
    window.setTimeout(() => setCopyStatus('idle'), 2600);
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${recipientEmail}\nSubject: ${resolvedSubject}\n\n${formattedBody}`;
    const ok = await copyTextToClipboard(draft);
    setCopyStatus(ok ? 'copied-draft' : 'error');
    window.setTimeout(() => setCopyStatus('idle'), 2600);
  };

  const handleOpenMailAppClick = () => {
    const draft = `To: ${recipientEmail}\nSubject: ${resolvedSubject}\n\n${formattedBody}`;
    void copyTextToClipboard(draft);
    setCopyStatus('mail-app-hint');
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-light-on-surface/65 dark:bg-dark-surface/85 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="email-composer-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface p-5 sm:p-7 flex flex-col gap-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-light-outline dark:border-dark-outline pb-4">
          <div className="flex flex-col gap-1.5">
            <span className="inline-flex items-center gap-2 font-mono text-mono-sm uppercase text-accent-strong dark:text-accent">
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Direct Email</span>
            </span>
            <h2
              id="email-composer-title"
              className="font-headline text-headline-sm sm:text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              Send an Email to Harish V
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close email composer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline dark:border-dark-outline hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        {/* Recipient bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-low px-3.5 py-2.5">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              To:
            </span>
            <span className="font-mono text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface break-all">
              {recipientEmail}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors font-mono text-mono-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            {copyStatus === 'copied-address' ? (
              <Check className="w-3.5 h-3.5 text-emerald-strong dark:text-emerald-glow" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copyStatus === 'copied-address' ? 'Copied' : 'Copy Address'}</span>
          </button>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="composer-name"
              className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Your Name
            </label>
            <input
              ref={nameInputRef}
              id="composer-name"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. Alex Johnson"
              className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-accent-strong"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="composer-email"
              className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Your Email
            </label>
            <input
              id="composer-email"
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-accent-strong"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="composer-subject"
              className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Subject
            </label>
            <div className="flex flex-wrap items-center gap-1.5">
              {SUBJECT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSubject(preset)}
                  className={`px-2 py-0.5 rounded-xs border text-label-sm font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                    subject === preset
                      ? 'border-accent-strong dark:border-accent bg-accent-strong/10 dark:bg-accent/15 text-accent-strong dark:text-accent'
                      : 'border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-on-surface dark:hover:border-dark-on-surface'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
          <input
            id="composer-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject of your message"
            className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-accent-strong"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="composer-message"
            className="font-mono text-mono-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            Message
          </label>
          <textarea
            id="composer-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a note about an internship, full-stack/AI project, or role..."
            className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 resize-y focus:outline-none focus:ring-2 focus:ring-accent-strong"
          />
        </div>

        {/* Status feedback */}
        <div
          aria-live="polite"
          className={copyStatus === 'idle' ? 'sr-only' : 'font-mono text-mono-sm'}
        >
          {copyStatus === 'copied-address' && (
            <span className="text-emerald-strong dark:text-emerald-glow">
              Email address copied to clipboard.
            </span>
          )}
          {copyStatus === 'copied-draft' && (
            <span className="text-emerald-strong dark:text-emerald-glow">
              Email draft copied to clipboard.
            </span>
          )}
          {copyStatus === 'mail-app-hint' && (
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Opening your default mail app. If nothing opens, no local mail client is set on this
              device — your draft is copied to clipboard, or use Gmail / Outlook Web below.
            </span>
          )}
          {copyStatus === 'error' && (
            <span className="text-accent-strong dark:text-accent">
              Unable to copy automatically — please select and copy {recipientEmail}.
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-light-outline dark:border-dark-outline">
          <button
            type="button"
            onClick={handleCopyDraft}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors font-mono text-label-lg uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            {copyStatus === 'copied-draft' ? (
              <Check className="w-4 h-4 text-emerald-strong dark:text-emerald-glow" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copyStatus === 'copied-draft' ? 'Draft Copied' : 'Copy Draft'}</span>
          </button>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
            <a
              href={mailtoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpenMailAppClick}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors font-mono text-label-lg uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Open Mail App</span>
            </a>

            <a
              href={outlookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors font-mono text-label-lg uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              <span>Outlook Web</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-accent-strong text-on-accent-strong dark:bg-accent dark:text-on-accent hover:opacity-90 transition-opacity font-mono text-label-lg uppercase font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              <span>Compose in Gmail</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
