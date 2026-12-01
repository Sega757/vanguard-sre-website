import { useState } from 'react';
import { ShieldAlert, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import type { Language, Translations } from '../data/i18n';
import { EXECUTION_MODES, type ExecutionModeId } from '../data/repoData';

interface ExecutionModesSectionProps {
  lang: Language;
  t: Translations['modes'];
}

export function ExecutionModesSection({ lang, t }: ExecutionModesSectionProps) {
  const [activeModeId, setActiveModeId] = useState<ExecutionModeId>('LIVE_BRIDGE');
  const activeMode = EXECUTION_MODES.find((m) => m.id === activeModeId) ?? EXECUTION_MODES[0];

  const pipelineNodes = [
    {
      label: t.llmRouterLabel,
      state: activeMode.pipeline.llmRouter === 'ACTIVE' ? t.activeText : t.bypassedText,
      tone: activeMode.pipeline.llmRouter === 'ACTIVE' ? 'emerald' : 'muted',
    },
    {
      label: t.wsBridgeLabel,
      state: activeMode.pipeline.wsBridge === 'ACTIVE' ? t.activeText : t.bypassedText,
      tone: activeMode.pipeline.wsBridge === 'ACTIVE' ? 'emerald' : 'muted',
    },
    {
      label: t.hostFsLabel,
      state:
        activeMode.pipeline.hostFs === 'ACTIVE'
          ? t.activeText
          : activeMode.pipeline.hostFs === 'READ_ONLY'
            ? t.readOnlyText
            : t.bypassedText,
      tone:
        activeMode.pipeline.hostFs === 'ACTIVE'
          ? 'amber'
          : activeMode.pipeline.hostFs === 'READ_ONLY'
            ? 'emerald'
            : 'muted',
    },
    {
      label: t.rollbackLabel,
      state: activeMode.pipeline.rollback === 'ARMED' ? t.armedText : t.simulatedText,
      tone: activeMode.pipeline.rollback === 'ARMED' ? 'emerald' : 'muted',
    },
  ] as const;

  return (
    <section id="modes" className="border-b border-zinc-200 dark:border-zinc-800 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header & Mode Selector */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
              <span>{t.index}</span>
              <span aria-hidden="true">/</span>
              <span>dryRun · LIVE_BRIDGE</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.title}
            className="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-0.5 self-start md:self-end"
          >
            {EXECUTION_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={activeModeId === mode.id}
                onClick={() => setActiveModeId(mode.id)}
                className={`rounded px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeModeId === mode.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {mode.id}
              </button>
            ))}
          </div>
        </div>

        {/* Boundary Pipeline Preview for Active Mode */}
        <div className="mt-8 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-zinc-100 dark:border-zinc-800/80">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{t.boundaryPreviewTitle}</span>
              <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                {activeMode.id}
              </span>
            </div>
            <span
              className={`font-mono text-[11px] font-semibold ${
                activeMode.dryRun
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {activeMode.dryRun ? 'dryRun: true' : 'dryRun: false · Linux/WSL2 Host'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pipelineNodes.map((node) => {
              const stateColor =
                node.tone === 'emerald'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : node.tone === 'amber'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-zinc-400 dark:text-zinc-500';
              return (
                <div
                  key={node.label}
                  className="rounded-md border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-[#0C0C0E] p-3.5"
                >
                  <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {node.label}
                  </p>
                  <p className={`mt-1.5 font-mono text-xs font-semibold ${stateColor}`}>
                    {node.state}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Comparative Matrix Table */}
        <div className="mt-6 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0C0C0E] font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <th className="px-5 py-3.5 font-medium">{t.colMode}</th>
                  <th className="px-4 py-3.5 font-medium">{t.colLlm}</th>
                  <th className="px-4 py-3.5 font-medium">{t.colHost}</th>
                  <th className="px-4 py-3.5 font-medium">{t.colMutation}</th>
                  <th className="px-5 py-3.5 font-medium">{t.colScenario}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/80 text-xs">
                {EXECUTION_MODES.map((mode) => {
                  const isSelected = mode.id === activeModeId;
                  return (
                    <tr
                      key={mode.id}
                      onClick={() => setActiveModeId(mode.id)}
                      className={`transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-zinc-50 dark:bg-zinc-900/70'
                          : 'hover:bg-zinc-50/60 dark:hover:bg-zinc-900/30'
                      }`}
                    >
                      <td className="px-5 py-4 font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50 whitespace-nowrap">
                        {mode.id}
                      </td>
                      <td className="px-4 py-4 text-zinc-700 dark:text-zinc-300 min-w-[180px]">
                        {mode.llmCalls[lang]}
                      </td>
                      <td className="px-4 py-4 font-mono text-[11px] text-zinc-700 dark:text-zinc-300 min-w-[190px]">
                        {mode.hostAccess[lang]}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium ${
                            mode.mutationRisk.level === 'NONE'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : mode.mutationRisk.level === 'READ_ONLY'
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {mode.mutationRisk.level === 'CONTROLLED' ? (
                            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                          )}
                          <span>{mode.mutationRisk.label[lang]}</span>
                        </span>
                      </td>
                      <td className="px-5 py-4 text-zinc-600 dark:text-zinc-400 min-w-[260px] leading-relaxed">
                        {mode.scenario[lang]}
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
