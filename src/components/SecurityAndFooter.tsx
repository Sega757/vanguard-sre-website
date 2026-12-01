import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Github,
  Info,
  ShieldAlert,
  X,
} from 'lucide-react';
import type { Translations } from '../data/i18n';
import { REPO_BLOB, REPO_URL } from '../data/repoData';

interface SecurityProps {
  t: Translations['security'];
}

export function SecuritySection({ t }: SecurityProps) {
  return (
    <section
      id="security"
      className="overflow-x-hidden border-b border-zinc-200 dark:border-zinc-800 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span>{t.index}</span>
            <span aria-hidden="true">/</span>
            <span>docs/security_spec.md</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>

        {/* Security Spec Callout Banner */}
        <div className="mt-8 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <FileText className="h-4 w-4" />
              <span>docs/security_spec.md</span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-zinc-950 dark:text-zinc-50">
              {t.specCardTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.specCardDesc}
            </p>
          </div>
          <a
            href={`${REPO_BLOB}/docs/security_spec.md`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 dark:bg-zinc-100 px-4 py-2.5 font-mono text-xs font-medium text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
          >
            <span>{t.specCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Honest MVP Boundaries Grid */}
        <div className="mt-8">
          <h3 className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-4">
            {t.mvpTitle}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {t.mvpItems.map((item) => {
              const isWarn = item.status === 'WARNING' || item.status === 'REQUIRED';
              const isFailClosed = item.status === 'FAIL-CLOSED';
              const statusColor = isFailClosed
                ? 'text-red-600 dark:text-red-400'
                : isWarn
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400';

              return (
                <div
                  key={item.label}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {item.label}
                    </h4>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold whitespace-nowrap ${statusColor}`}
                    >
                      {isFailClosed ? (
                        <ShieldAlert className="h-3.5 w-3.5" />
                      ) : isWarn ? (
                        <AlertTriangle className="h-3.5 w-3.5" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      )}
                      <span>{item.status}</span>
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Crisp Monochrome Developer Social Icons */
function IconX() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconReddit() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.8 11.33c.02.16.03.33.03.5 0 2.55-2.97 4.62-6.63 4.62s-6.63-2.07-6.63-4.62c0-.17.01-.34.04-.5a1.55 1.55 0 0 1-.61-1.23 1.57 1.57 0 0 1 2.68-1.1c1.1-.76 2.59-1.25 4.24-1.31l.8-3.77a.35.35 0 0 1 .42-.27l2.63.56a1.12 1.12 0 1 1-.14.69l-2.31-.49-.68 3.2c1.61.08 3.07.57 4.15 1.32a1.57 1.57 0 0 1 2.68 1.1c0 .5-.24.94-.67 1.2zm-8.55-.83a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1zm5.5 0a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1zm-5.23 3.43c-.15-.15-.15-.39 0-.54.15-.15.39-.15.54 0 .74.74 2.14.8 2.94.8.8 0 2.2-.06 2.94-.8.15-.15.39-.15.54 0 .15.15.15.39 0 .54-.96.96-2.54 1.03-3.48 1.03-.94 0-2.52-.07-3.48-1.03z" />
    </svg>
  );
}

function IconDiscord() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function IconTelegram() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function Footer({ t }: SecurityProps) {
  const [toastPlatform, setToastPlatform] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerSocialToast = (platform: string) => {
    setToastPlatform(platform);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastPlatform(null);
      timerRef.current = null;
    }, 3000);
  };

  const placeholderSocials = [
    { name: 'X (Twitter)', icon: <IconX /> },
    { name: 'Reddit', icon: <IconReddit /> },
    { name: 'Discord', icon: <IconDiscord /> },
    { name: 'Telegram', icon: <IconTelegram /> },
    { name: 'LinkedIn', icon: <IconLinkedIn /> },
  ];

  return (
    <>
      <footer className="overflow-x-hidden bg-[#FAFAFA] dark:bg-[#09090B] pt-12 pb-24 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="max-w-md">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Vanguard SRE
                </span>
                <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                  ·
                </span>
                <a
                  href={`${REPO_BLOB}/LICENSE`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                >
                  Apache-2.0
                </a>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.footerTagline}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                <span>TypeScript</span>
                <span aria-hidden="true">·</span>
                <span>Python</span>
                <span aria-hidden="true">·</span>
                <span>Zero-Trust</span>
                <span aria-hidden="true">·</span>
                <span>HMAC-SHA256</span>
              </div>

              {/* Developer Socials Bar */}
              <div className="mt-6">
                <p className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-2.5">
                  {t.socialsTitle}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {/* Real GitHub Link */}
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub — Sega757/Vanguard-SRE"
                    title="GitHub"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
                  >
                    <Github className="h-3.5 w-3.5" />
                  </a>

                  {/* Showcase Placeholder Social Buttons (Toast on Click) */}
                  {placeholderSocials.map((social) => (
                    <button
                      key={social.name}
                      type="button"
                      onClick={() => triggerSocialToast(social.name)}
                      aria-label={social.name}
                      title={social.name}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] text-zinc-500 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
                    >
                      {social.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                {t.footerLinksTitle}
              </p>
              <ul className="space-y-2 font-mono text-xs">
                <li>
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
                  >
                    <span>github.com/Sega757/Vanguard-SRE</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={`${REPO_BLOB}/docs/security_spec.md`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
                  >
                    <span>docs/security_spec.md</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={`${REPO_BLOB}/verify_parity.py`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
                  >
                    <span>verify_parity.py</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={`${REPO_BLOB}/LICENSE`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
                  >
                    <span>LICENSE (Apache-2.0)</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-zinc-200 dark:border-zinc-800 pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
            <span>{t.footerLicense}</span>
            <span>Sega757/Vanguard-SRE · Protocol v2.1</span>
          </div>
        </div>
      </footer>

      {/* Non-Blocking Bottom-Left Social Placeholder Toast (never collides with bottom-right Vanguard AI button) */}
      {toastPlatform && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-4 right-4 sm:right-auto sm:left-5 z-50 max-w-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#111113] px-3.5 py-3 shadow-xl flex items-start gap-2.5"
        >
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-zinc-800 dark:text-zinc-200 flex-1">
            {t.socialToast.replace('{platform}', toastPlatform)}
          </p>
          <button
            type="button"
            onClick={() => setToastPlatform(null)}
            aria-label="Dismiss notification"
            className="text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </>
  );
}

export function SecurityAndFooter({ t }: SecurityProps) {
  return (
    <>
      <SecuritySection t={t} />
      <Footer t={t} />
    </>
  );
}
