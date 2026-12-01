import { useState } from 'react';
import { Check, CheckCircle2, Copy, Terminal } from 'lucide-react';
import type { Translations } from '../data/i18n';
import { QUICK_START_COMMANDS, type QuickStartTabId } from '../data/repoData';

interface QuickStartSectionProps {
  t: Translations['quickStart'];
}

const STABILITY_SEGMENTS = Array.from({ length: 50 }, (_, i) => i);

export function QuickStartSection({ t }: QuickStartSectionProps) {
  const [activeTab, setActiveTab] = useState<QuickStartTabId>('control');
  const [copiedTab, setCopiedTab] = useState<QuickStartTabId | null>(null);

  const tabs: { id: QuickStartTabId; label: string; prompt: string }[] = [
    { id: 'control', label: t.tabControl, prompt: 'control-plane · bash' },
    { id: 'execution', label: t.tabExecution, prompt: 'execution-plane (Linux / WSL2) · bash' },
    { id: 'verify', label: t.tabVerify, prompt: 'vanguard-sre · make verify' },
  ];

  const currentCommand = QUICK_START_COMMANDS[activeTab];
  const currentTabMeta = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCommand);
      setCopiedTab(activeTab);
      window.setTimeout(() => {
        setCopiedTab((prev) => (prev === activeTab ? null : prev));
      }, 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = currentCommand;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedTab(activeTab);
      window.setTimeout(() => {
        setCopiedTab((prev) => (prev === activeTab ? null : prev));
      }, 2000);
    }
  };

  const isCopied = copiedTab === activeTab;
  const bm = t.benchmarks;

  return (
    <section
      id="quick-start"
      className="relative border-b border-zinc-200 dark:border-zinc-800 py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-engineering-dots opacity-35" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span>{t.index}</span>
            <span aria-hidden="true">/</span>
            <span>make verify</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>

        {/* Prerequisites Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-5">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {t.reqTitle} · {t.reqControlLabel}
            </span>
            <p className="mt-2 font-mono text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              {t.reqControlValue}
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-5">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {t.reqTitle} · {t.reqExecLabel}
            </span>
            <p className="mt-2 font-mono text-xs leading-relaxed font-medium text-zinc-900 dark:text-zinc-100">
              {t.reqExecValue}
            </p>
          </div>
        </div>

        {/* Interactive Tabbed Terminal */}
        <div className="mt-6 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0C0C0E] px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div role="tablist" aria-label={t.title} className="flex flex-wrap items-center gap-1">
              {tabs.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#111113] px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
            >
              {isCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-600 dark:text-emerald-400">{t.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
                  <span>{t.copyBtn}</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-zinc-950 dark:bg-[#09090B] p-5 text-zinc-100">
            <div className="mb-3 flex items-center gap-2 font-mono text-[11px] text-zinc-500">
              <Terminal className="h-3.5 w-3.5" />
              <span>{currentTabMeta.prompt}</span>
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-6 text-zinc-200">
              <code>
                {currentCommand.split('\n').map((line, idx) => {
                  const isComment = line.trim().startsWith('#');
                  return (
                    <span
                      key={idx}
                      className={`block ${isComment ? 'text-zinc-500' : 'text-zinc-100'}`}
                    >
                      {line || ' '}
                    </span>
                  );
                })}
              </code>
            </pre>
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#0C0C0E] px-5 py-3">
            <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
              {t.terminalNote}
            </p>
          </div>
        </div>

        {/* Verification Benchmarks Telemetry Panel */}
        <div className="mt-8 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden">
          <div className="border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {bm.title}
              </h3>
              <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                {bm.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>PASS · make verify</span>
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-zinc-200 dark:divide-zinc-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* Benchmark 1: Cross-Language Parity */}
            <div className="p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                    {bm.parityTitle}
                  </span>
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {bm.parityMetric}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {bm.parityDetail}
                </p>
              </div>

              {/* Parity Graphical Bar + Hash Alignment Visual */}
              <div className="rounded-md border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-[#09090B] p-3.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 dark:text-zinc-400 mb-2">
                  <span>TS: protocolSchema.ts</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">SHA-256 ===</span>
                  <span>PY: vanguard_bridge_agent.py</span>
                </div>
                <div className="h-2 w-full rounded-sm bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                  <div className="h-full w-full bg-emerald-500" />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400">
                  <span>verify_parity.py</span>
                  <span className="text-emerald-600 dark:text-emerald-400">100.0% · 0 byte drift</span>
                </div>
              </div>
            </div>

            {/* Benchmark 2: 500-Cycle fork+SIGKILL Crash-Tolerance */}
            <div className="p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                    {bm.sigkillTitle}
                  </span>
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {bm.sigkillMetric}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {bm.sigkillDetail}
                </p>
              </div>

              {/* Segmented 50-Block Crash Stability Chart (50 x 10 = 500 cycles) */}
              <div className="rounded-md border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-[#09090B] p-3.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 dark:text-zinc-400 mb-2 tabular-nums">
                  <span>Cycle #001</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    WAL Integrity · 0 Corruptions
                  </span>
                  <span>Cycle #500</span>
                </div>
                <div
                  className="flex w-full items-center gap-[2px]"
                  role="img"
                  aria-label={bm.sigkillScaleCaption}
                >
                  {STABILITY_SEGMENTS.map((idx) => (
                    <span
                      key={idx}
                      title={`Cycles ${idx * 10 + 1}–${(idx + 1) * 10}: PASS (0 WAL corruptions)`}
                      className="h-5 flex-1 rounded-[1px] bg-emerald-500/85 dark:bg-emerald-500/75 hover:bg-emerald-400 transition-colors"
                    />
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] tabular-nums text-zinc-500 dark:text-zinc-400">
                  <span>{bm.sigkillScaleCaption}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">VERIFIED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
