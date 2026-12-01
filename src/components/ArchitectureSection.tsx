import { useState } from 'react';
import { Lock, Shield, ShieldOff } from 'lucide-react';
import type { Language, Translations } from '../data/i18n';
import { SECRET_ISOLATION_MATRIX } from '../data/repoData';

interface ArchitectureSectionProps {
  lang: Language;
  t: Translations['architecture'];
}

type FocusZone = 'control' | 'bridge' | 'execution';

export function ArchitectureSection({ lang, t }: ArchitectureSectionProps) {
  const [focus, setFocus] = useState<FocusZone>('execution');

  return (
    <section id="architecture" className="border-b border-zinc-200 dark:border-zinc-800 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
              <span>{t.index}</span>
              <span aria-hidden="true">/</span>
              <span>{t.boundaryLabel}</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.subtitle}
            </p>
          </div>

          {/* Focus Selector */}
          <div className="flex flex-col gap-1.5 self-start md:self-end">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {t.focusLabel}
            </span>
            <div
              role="tablist"
              aria-label={t.focusLabel}
              className="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-0.5"
            >
              {(
                [
                  { id: 'control', label: t.focusControl },
                  { id: 'bridge', label: t.focusBridge },
                  { id: 'execution', label: t.focusExecution },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={focus === tab.id}
                  onClick={() => setFocus(tab.id)}
                  className={`rounded px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    focus === tab.id
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Column Plane Split with Zero-Trust Boundary Gate */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_260px_1fr] items-stretch">
          {/* Control Plane Panel */}
          <div
            onClick={() => setFocus('control')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setFocus('control')}
            className={`rounded-lg border p-6 transition-colors cursor-pointer bg-white dark:bg-[#111113] ${
              focus === 'control'
                ? 'border-zinc-950 dark:border-zinc-200'
                : 'border-zinc-200 dark:border-zinc-800 opacity-85 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-base font-semibold text-zinc-950 dark:text-zinc-50">
                {t.controlPlane.path}
              </span>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                TS / Node.js 22+
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              {t.controlPlane.role}
            </p>

            <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
              <p className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {t.stackHeading}
              </p>
              <p className="mt-2 font-mono text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed">
                {t.controlPlane.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
              <p className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {t.responsibilitiesHeading}
              </p>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {t.controlPlane.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-mono text-zinc-400 dark:text-zinc-600 select-none">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center Zero-Trust Bridge Chokepoint */}
          <div
            onClick={() => setFocus('bridge')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setFocus('bridge')}
            className={`flex flex-col justify-between rounded-lg border border-dashed p-5 transition-colors cursor-pointer bg-zinc-50 dark:bg-[#0D0D10] ${
              focus === 'bridge'
                ? 'border-emerald-600 dark:border-emerald-500'
                : 'border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600'
            }`}
          >
            <div>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Lock className="h-4 w-4 shrink-0" />
                <span className="font-mono text-xs font-semibold">ZERO-TRUST GATE</span>
              </div>
              <p className="mt-2 font-mono text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {t.bridgeGate.path}
              </p>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                {t.bridgeGate.role}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.bridgeGate.summary}
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
              {t.bridgeGate.checks.map((check) => (
                <div key={check} className="flex items-start gap-2 text-[11px] leading-snug text-zinc-700 dark:text-zinc-300">
                  <Shield className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500 shrink-0 mt-0.5" />
                  <span>{check}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Execution Plane Panel */}
          <div
            onClick={() => setFocus('execution')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setFocus('execution')}
            className={`rounded-lg border p-6 transition-colors cursor-pointer bg-white dark:bg-[#111113] ${
              focus === 'execution'
                ? 'border-zinc-950 dark:border-zinc-200'
                : 'border-zinc-200 dark:border-zinc-800 opacity-85 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-base font-semibold text-zinc-950 dark:text-zinc-50">
                {t.executionPlane.path}
              </span>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                Python 3.10+ / Linux
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              {t.executionPlane.role}
            </p>

            <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
              <p className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {t.stackHeading}
              </p>
              <p className="mt-2 font-mono text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed">
                {t.executionPlane.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
              <p className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {t.responsibilitiesHeading}
              </p>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {t.executionPlane.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-mono text-zinc-400 dark:text-zinc-600 select-none">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Secret Isolation Matrix */}
        <div className="mt-8 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden">
          <div className="border-b border-zinc-200 dark:border-zinc-800 px-5 py-4">
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              {t.matrix.title}
            </h3>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              {t.matrix.subtitle}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0C0C0E] font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <th className="px-5 py-3 font-medium">{t.matrix.colSecret}</th>
                  <th
                    className={`px-4 py-3 font-medium ${
                      focus === 'control' ? 'text-zinc-950 dark:text-zinc-50' : ''
                    }`}
                  >
                    {t.matrix.colControl}
                  </th>
                  <th
                    className={`px-4 py-3 font-medium ${
                      focus === 'execution' ? 'text-zinc-950 dark:text-zinc-50' : ''
                    }`}
                  >
                    {t.matrix.colExecution}
                  </th>
                  <th className="px-5 py-3 font-medium hidden md:table-cell">{t.matrix.colScope}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/80 text-xs">
                {SECRET_ISOLATION_MATRIX.map((row) => {
                  const isSharedHmac = row.name === 'VANGUARD_BRIDGE_HMAC_SECRET';
                  const isDeniedExec = row.executionStatus === 'DENIED / ISOLATED';
                  const highlightRow =
                    (focus === 'bridge' && isSharedHmac) ||
                    (focus === 'execution' && isDeniedExec);

                  return (
                    <tr
                      key={row.name}
                      className={`transition-colors ${
                        highlightRow
                          ? 'bg-zinc-50/90 dark:bg-zinc-900/50'
                          : 'hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30'
                      }`}
                    >
                      <td className="px-5 py-3 font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                        {row.name}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] whitespace-nowrap">
                        <span
                          className={
                            row.controlStatus === 'SHARED HMAC'
                              ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                              : row.controlStatus === 'NOT MOUNTED'
                                ? 'text-zinc-400 dark:text-zinc-500'
                                : 'text-zinc-700 dark:text-zinc-300'
                          }
                        >
                          {row.controlStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] whitespace-nowrap">
                        {isDeniedExec ? (
                          <span className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400 font-medium">
                            <ShieldOff className="h-3.5 w-3.5 shrink-0" />
                            <span>{row.executionStatus}</span>
                          </span>
                        ) : row.executionStatus === 'SHARED HMAC' ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                            <Lock className="h-3.5 w-3.5 shrink-0" />
                            <span>{row.executionStatus}</span>
                          </span>
                        ) : (
                          <span className="text-amber-600 dark:text-amber-400 font-medium">
                            {row.executionStatus}
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-zinc-600 dark:text-zinc-400 hidden md:table-cell">
                        {row.scope[lang]}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
