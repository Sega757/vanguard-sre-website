import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  GitPullRequest,
  Loader2,
  RotateCcw,
  Send,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import type { Translations } from '../data/i18n';
import { REPO_BLOB, REPO_URL } from '../data/repoData';

interface ContactSectionProps {
  t: Translations['contact'];
}

type CategoryKey = 'architecture' | 'bug' | 'security' | 'collaboration';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface DispatchReceipt {
  id: string;
  name: string;
  email: string;
  categoryKey: CategoryKey;
  categoryLabel: string;
  message: string;
}

function generateDispatchId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `VGD-${code}`;
}

export function ContactSection({ t }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<CategoryKey>('architecture');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isDispatching, setIsDispatching] = useState(false);
  const [receipt, setReceipt] = useState<DispatchReceipt | null>(null);

  const categories: { key: CategoryKey; label: string }[] = [
    { key: 'architecture', label: t.form.categories.architecture },
    { key: 'bug', label: t.form.categories.bug },
    { key: 'security', label: t.form.categories.security },
    { key: 'collaboration', label: t.form.categories.collaboration },
  ];

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = t.form.errors.nameRequired;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = t.form.errors.emailInvalid;
    }
    if (message.trim().length < 10) {
      next.message = t.form.errors.messageTooShort;
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsDispatching(true);
    const chosenLabel =
      categories.find((c) => c.key === category)?.label ?? t.form.categories.architecture;

    window.setTimeout(() => {
      setReceipt({
        id: generateDispatchId(),
        name: name.trim(),
        email: email.trim(),
        categoryKey: category,
        categoryLabel: chosenLabel,
        message: message.trim(),
      });
      setIsDispatching(false);
    }, 450);
  };

  const handleReset = () => {
    setReceipt(null);
    setName('');
    setEmail('');
    setMessage('');
    setCategory('architecture');
    setErrors({});
  };

  const buildGithubIssueUrl = (rec: DispatchReceipt): string => {
    const issueTitle = `[${rec.categoryLabel}] Feedback from ${rec.name} (${rec.id})`;
    const issueBody = [
      `**Category:** ${rec.categoryLabel}`,
      `**From:** ${rec.name} (${rec.email})`,
      `**Reference:** ${rec.id}`,
      '',
      rec.message,
    ].join('\n');
    const params = new URLSearchParams({
      title: issueTitle,
      body: issueBody,
    });
    return `${REPO_URL}/issues/new?${params.toString()}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-x-hidden border-b border-zinc-200 dark:border-zinc-800 py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-engineering-dots opacity-35" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span>{t.index}</span>
            <span aria-hidden="true">/</span>
            <span>Sega757/Vanguard-SRE</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>

        {/* Two-Column Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: About Vanguard SRE & Channels */}
          <div className="lg:col-span-5 space-y-5 min-w-0">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-6">
              <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                {t.aboutTitle}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.aboutBody}
              </p>

              <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 grid grid-cols-2 gap-4 font-mono text-xs">
                <div>
                  <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">
                    {t.aboutAuthorLabel}
                  </span>
                  <a
                    href="https://github.com/Sega757"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-semibold text-zinc-950 dark:text-zinc-50 hover:underline"
                  >
                    <span>Sega757</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
                <div>
                  <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">
                    {t.aboutLicenseLabel}
                  </span>
                  <a
                    href={`${REPO_BLOB}/LICENSE`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>Apache-2.0</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* 3 Compact Channel Cards */}
            <div className="space-y-3">
              <a
                href={`${REPO_URL}/issues`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-4 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <GitPullRequest className="h-4 w-4 text-zinc-500 dark:text-zinc-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                      {t.channels.issuesTitle}
                    </p>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {t.channels.issuesDesc}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 shrink-0 transition-colors" />
              </a>

              <a
                href={`${REPO_BLOB}/docs/security_spec.md`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-4 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-500 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                      {t.channels.securityTitle}
                    </p>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {t.channels.securityDesc}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 shrink-0 transition-colors" />
              </a>

              <div className="flex items-start gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#0C0C0E] p-4">
                <Terminal className="h-4 w-4 text-amber-600 dark:text-amber-500 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                    {t.channels.statusTitle}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                    {t.channels.statusDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Feedback & Dispatch Form (Demo UI) */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden">
              {/* Form Header Bar */}
              <div className="flex flex-col gap-1.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0C0C0E] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                  {t.form.title}
                </span>
                <span className="font-mono text-[11px] font-medium text-amber-600 dark:text-amber-400">
                  {t.form.demoBadge}
                </span>
              </div>

              {!receipt ? (
                <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-6 space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Name / Handle */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        {t.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={t.form.namePlaceholder}
                        disabled={isDispatching}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-md border px-3 py-2 text-xs bg-zinc-50 dark:bg-[#09090B] text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none transition-colors ${
                          errors.name
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-400 dark:focus:border-zinc-600'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 font-mono text-[11px] text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        {t.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={t.form.emailPlaceholder}
                        disabled={isDispatching}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-md border px-3 py-2 text-xs bg-zinc-50 dark:bg-[#09090B] text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-400 dark:focus:border-zinc-600'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 font-mono text-[11px] text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Category Selector */}
                  <div>
                    <span className="block font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      {t.form.categoryLabel}
                    </span>
                    <div role="radiogroup" aria-label={t.form.categoryLabel} className="flex flex-wrap gap-2">
                      {categories.map((cat) => {
                        const active = category === cat.key;
                        return (
                          <button
                            key={cat.key}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            disabled={isDispatching}
                            onClick={() => setCategory(cat.key)}
                            className={`rounded-md border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                                : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#09090B] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                            }`}
                          >
                            {cat.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="contact-message"
                        className="font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {t.form.messageLabel}
                      </label>
                      <span className="font-mono text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400">
                        {message.trim().length} / {t.form.minCharsHint}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder={t.form.messagePlaceholder}
                      disabled={isDispatching}
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full rounded-md border px-3 py-2.5 text-xs leading-relaxed bg-zinc-50 dark:bg-[#09090B] text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none transition-colors resize-y ${
                        errors.message
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-zinc-200 dark:border-zinc-800 focus:border-zinc-400 dark:focus:border-zinc-600'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 font-mono text-[11px] text-red-600 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="flex items-center justify-end pt-1">
                    <button
                      type="submit"
                      disabled={isDispatching}
                      className="inline-flex items-center gap-2 rounded-md bg-zinc-950 dark:bg-zinc-100 px-4 py-2.5 font-mono text-xs font-medium text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isDispatching ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>{t.form.dispatchingBtn}</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          <span>{t.form.submitBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* Confirmation Receipt Card */
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/5 px-4 py-3">
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span className="font-mono text-xs font-semibold">
                        {t.form.receipt.badge}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50 tabular-nums">
                      {receipt.id}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {t.form.receipt.title}
                    </h4>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#09090B] p-4 font-mono text-xs">
                      <div>
                        <span className="block text-[10px] text-zinc-500 dark:text-zinc-400">
                          {t.form.receipt.idLabel}
                        </span>
                        <span className="mt-1 block font-semibold text-zinc-950 dark:text-zinc-50 tabular-nums">
                          {receipt.id}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-zinc-500 dark:text-zinc-400">
                          {t.form.receipt.categoryLabel}
                        </span>
                        <span className="mt-1 block font-medium text-zinc-900 dark:text-zinc-100">
                          {receipt.categoryLabel}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] text-zinc-500 dark:text-zinc-400">
                          {t.form.receipt.senderLabel}
                        </span>
                        <span className="mt-1 block truncate text-zinc-900 dark:text-zinc-100">
                          {receipt.name}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-[#0C0C0E] p-3.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {t.form.receipt.demoNotice}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildGithubIssueUrl(receipt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-zinc-950 dark:bg-zinc-100 px-4 py-2 font-mono text-xs font-medium text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.form.receipt.openIssue}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090B] px-4 py-2 font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{t.form.receipt.sendAnother}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
