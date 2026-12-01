import { useState } from 'react';
import { ArrowUpRight, FileCode2, Folder, FolderOpen, Layers } from 'lucide-react';
import type { Language, Translations } from '../data/i18n';
import { REPO_MODULES, type RepoModule } from '../data/repoData';

interface RepoExplorerSectionProps {
  lang: Language;
  t: Translations['core'];
}

export function RepoExplorerSection({ lang, t }: RepoExplorerSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('ep-arbiter');

  const selected: RepoModule =
    REPO_MODULES.find((m) => m.id === selectedId) ?? REPO_MODULES[0];

  const groups: { key: RepoModule['group']; label: string }[] = [
    { key: 'control-plane', label: 'control-plane/' },
    { key: 'execution-plane', label: 'execution-plane/' },
    { key: 'docs', label: 'docs/' },
    { key: 'root', label: '/' },
  ];

  const relatedModules = selected.relatedIds
    .map((id) => REPO_MODULES.find((m) => m.id === id))
    .filter((m): m is RepoModule => Boolean(m));

  const rb = t.rollbackDiagram;

  return (
    <section
      id="core"
      className="overflow-x-hidden border-b border-zinc-200 dark:border-zinc-800 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span>{t.index}</span>
            <span aria-hidden="true">/</span>
            <span>vanguard-sre/</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>

        {/* 3-Layer Rollback Architecture Visual Block */}
        <div className="mt-10 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden">
          <div className="flex flex-col gap-1 border-b border-zinc-200 dark:border-zinc-800 px-4 py-4 sm:px-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {rb.title}
              </h3>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                {rb.subtitle}
              </p>
            </div>
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0">
              {rb.clickHint}
            </span>
          </div>

          <div className="bg-engineering-grid p-4 sm:p-5">
            {/* Mobile & Tablet Native Responsive Stack (Zero Horizontal Overflow) */}
            <div className="grid grid-cols-1 gap-3 lg:hidden">
              <button
                type="button"
                onClick={() => setSelectedId('ep-workspace')}
                className={`w-full text-left rounded-md border p-3.5 bg-white dark:bg-[#09090B] transition-colors cursor-pointer ${
                  selectedId === 'ep-workspace'
                    ? 'border-red-500/80'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-red-600 dark:text-red-400">
                    L4
                  </span>
                  <span className="font-mono text-[11px] text-red-600 dark:text-red-400">
                    workspace.py
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                  {rb.l4Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {rb.l4Desc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('ep-effects')}
                className={`w-full text-left rounded-md border p-3.5 bg-white dark:bg-[#09090B] transition-colors cursor-pointer ${
                  selectedId === 'ep-effects'
                    ? 'border-amber-500/80'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                    L3
                  </span>
                  <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                    effects.py
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                  {rb.l3Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {rb.l3Desc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('ep-workspace')}
                className={`w-full text-left rounded-md border p-3.5 bg-white dark:bg-[#09090B] transition-colors cursor-pointer ${
                  selectedId === 'ep-workspace'
                    ? 'border-emerald-500/80'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    L2
                  </span>
                  <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    workspace.py
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                  {rb.l2Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {rb.l2Desc}
                </p>
              </button>

              {/* Durability Rail (Mobile Grid) */}
              <div className="rounded-md border border-emerald-500/40 bg-white dark:bg-[#09090B] p-3.5">
                <p className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mb-2.5">
                  {rb.railTitle.toUpperCase()}
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setSelectedId('ep-transponder')}
                    className={`text-left rounded border p-3 bg-zinc-50 dark:bg-[#111113] transition-colors cursor-pointer ${
                      selectedId === 'ep-transponder'
                        ? 'border-emerald-500'
                        : 'border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <p className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                      {rb.railWal}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      fcntl single-writer lock · transponder.py →
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedId('ep-blobstore')}
                    className={`text-left rounded border p-3 bg-zinc-50 dark:bg-[#111113] transition-colors cursor-pointer ${
                      selectedId === 'ep-blobstore'
                        ? 'border-emerald-500'
                        : 'border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <p className="font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                      {rb.railCas}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      Atomic write & rename · blobstore.py →
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Layered Architectural SVG Diagram */}
            <div className="hidden lg:block w-full overflow-x-auto">
              <svg
                viewBox="0 0 980 250"
                className="w-full h-auto block"
                role="img"
                aria-label={rb.title}
              >
                {/* Downward Rollback Cascade Arrows between L4 -> L3 -> L2 */}
                <path
                  d="M 46 76 L 46 96 M 46 154 L 46 174"
                  stroke="#EF4444"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className="animate-svg-flow"
                />
                <polygon points="41,92 46,98 51,92" fill="#EF4444" />
                <polygon points="41,170 46,176 51,170" fill="#10B981" />

                {/* Horizontal Sync Lines to Durability Side Rail */}
                {[44, 122, 200].map((cy) => (
                  <g key={cy}>
                    <line
                      x1="670"
                      y1={cy}
                      x2="714"
                      y2={cy}
                      stroke="#10B981"
                      strokeOpacity="0.65"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                      className="animate-svg-flow"
                    />
                    <circle cx="714" cy={cy} r="3" fill="#10B981" />
                  </g>
                ))}

                {/* LAYER L4: /proc Process Group Termination */}
                <g
                  onClick={() => setSelectedId('ep-workspace')}
                  className="cursor-pointer group"
                >
                  <rect
                    x="18"
                    y="12"
                    width="652"
                    height="64"
                    rx="7"
                    className="fill-white dark:fill-[#09090B]"
                    stroke={selectedId === 'ep-workspace' ? '#EF4444' : '#3F3F46'}
                    strokeOpacity={selectedId === 'ep-workspace' ? 0.95 : 0.6}
                    strokeWidth={selectedId === 'ep-workspace' ? 1.8 : 1.3}
                  />
                  <rect x="30" y="24" width="42" height="40" rx="5" fill="#EF4444" fillOpacity="0.12" stroke="#EF4444" strokeOpacity="0.55" />
                  <text
                    x="51"
                    y="48"
                    textAnchor="middle"
                    fill="#EF4444"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    L4
                  </text>
                  <text
                    x="86"
                    y="38"
                    className="fill-zinc-950 dark:fill-zinc-50"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {rb.l4Title}
                  </text>
                  <text
                    x="86"
                    y="57"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="10.5"
                    fontFamily="Inter, sans-serif"
                  >
                    {rb.l4Desc}
                  </text>
                  <text
                    x="656"
                    y="38"
                    textAnchor="end"
                    fill="#EF4444"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    workspace.py
                  </text>
                </g>

                {/* LAYER L3: EffectLedger Idempotency & HITL Hook */}
                <g
                  onClick={() => setSelectedId('ep-effects')}
                  className="cursor-pointer group"
                >
                  <rect
                    x="18"
                    y="90"
                    width="652"
                    height="64"
                    rx="7"
                    className="fill-white dark:fill-[#09090B]"
                    stroke={selectedId === 'ep-effects' ? '#F59E0B' : '#3F3F46'}
                    strokeOpacity={selectedId === 'ep-effects' ? 0.95 : 0.6}
                    strokeWidth={selectedId === 'ep-effects' ? 1.8 : 1.3}
                  />
                  <rect x="30" y="102" width="42" height="40" rx="5" fill="#F59E0B" fillOpacity="0.12" stroke="#F59E0B" strokeOpacity="0.55" />
                  <text
                    x="51"
                    y="126"
                    textAnchor="middle"
                    fill="#F59E0B"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    L3
                  </text>
                  <text
                    x="86"
                    y="116"
                    className="fill-zinc-950 dark:fill-zinc-50"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {rb.l3Title}
                  </text>
                  <text
                    x="86"
                    y="135"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="10.5"
                    fontFamily="Inter, sans-serif"
                  >
                    {rb.l3Desc}
                  </text>
                  <text
                    x="656"
                    y="116"
                    textAnchor="end"
                    fill="#F59E0B"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    effects.py
                  </text>
                </g>

                {/* LAYER L2: WorkspaceManager Git Anchor Restore */}
                <g
                  onClick={() => setSelectedId('ep-workspace')}
                  className="cursor-pointer group"
                >
                  <rect
                    x="18"
                    y="168"
                    width="652"
                    height="64"
                    rx="7"
                    className="fill-white dark:fill-[#09090B]"
                    stroke={selectedId === 'ep-workspace' ? '#10B981' : '#3F3F46'}
                    strokeOpacity={selectedId === 'ep-workspace' ? 0.95 : 0.6}
                    strokeWidth={selectedId === 'ep-workspace' ? 1.8 : 1.3}
                  />
                  <rect x="30" y="180" width="42" height="40" rx="5" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeOpacity="0.55" />
                  <text
                    x="51"
                    y="204"
                    textAnchor="middle"
                    fill="#10B981"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    L2
                  </text>
                  <text
                    x="86"
                    y="194"
                    className="fill-zinc-950 dark:fill-zinc-50"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {rb.l2Title}
                  </text>
                  <text
                    x="86"
                    y="213"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="10.5"
                    fontFamily="Inter, sans-serif"
                  >
                    {rb.l2Desc}
                  </text>
                  <text
                    x="656"
                    y="194"
                    textAnchor="end"
                    fill="#10B981"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    workspace.py
                  </text>
                </g>

                {/* SIDE PERSISTENCE RAIL: Transponder HMAC WAL + SHA-256 BlobStore CAS */}
                <rect
                  x="714"
                  y="12"
                  width="248"
                  height="220"
                  rx="8"
                  className="fill-white dark:fill-[#09090B]"
                  stroke="#10B981"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                <text
                  x="732"
                  y="36"
                  fill="#10B981"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  {rb.railTitle.toUpperCase()}
                </text>

                {/* Transponder WAL card inside rail */}
                <g
                  onClick={() => setSelectedId('ep-transponder')}
                  className="cursor-pointer"
                >
                  <rect
                    x="730"
                    y="50"
                    width="216"
                    height="76"
                    rx="6"
                    className="fill-zinc-50 dark:fill-[#111113]"
                    stroke={selectedId === 'ep-transponder' ? '#10B981' : '#3F3F46'}
                    strokeOpacity={selectedId === 'ep-transponder' ? 1 : 0.45}
                  />
                  <text
                    x="742"
                    y="72"
                    className="fill-zinc-950 dark:fill-zinc-50"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {rb.railWal}
                  </text>
                  <text
                    x="742"
                    y="90"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    fcntl single-writer lock
                  </text>
                  <text
                    x="742"
                    y="108"
                    fill="#10B981"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    transponder.py →
                  </text>
                </g>

                {/* BlobStore CAS card inside rail */}
                <g
                  onClick={() => setSelectedId('ep-blobstore')}
                  className="cursor-pointer"
                >
                  <rect
                    x="730"
                    y="140"
                    width="216"
                    height="76"
                    rx="6"
                    className="fill-zinc-50 dark:fill-[#111113]"
                    stroke={selectedId === 'ep-blobstore' ? '#10B981' : '#3F3F46'}
                    strokeOpacity={selectedId === 'ep-blobstore' ? 1 : 0.45}
                  />
                  <text
                    x="742"
                    y="162"
                    className="fill-zinc-950 dark:fill-zinc-50"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {rb.railCas}
                  </text>
                  <text
                    x="742"
                    y="180"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Atomic write & rename
                  </text>
                  <text
                    x="742"
                    y="198"
                    fill="#10B981"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    blobstore.py →
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Two-Column Explorer */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr] items-start">
          {/* Left: Interactive File Tree */}
          <div className="min-w-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-4 py-3 bg-zinc-50 dark:bg-[#0C0C0E]">
              <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {t.treeHeader}
              </span>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                {REPO_MODULES.length} items
              </span>
            </div>

            <div className="p-2 max-h-[540px] overflow-y-auto space-y-3">
              {groups.map((grp) => {
                const items = REPO_MODULES.filter((m) => m.group === grp.key);
                return (
                  <div key={grp.key}>
                    {grp.key !== 'root' && (
                      <div className="flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                        <FolderOpen className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500 shrink-0" />
                        <span>{grp.label}</span>
                      </div>
                    )}
                    <div className={grp.key !== 'root' ? 'pl-3 space-y-0.5' : 'space-y-0.5'}>
                      {items.map((mod) => {
                        const isSelected = mod.id === selected.id;
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => setSelectedId(mod.id)}
                            aria-current={isSelected ? 'true' : undefined}
                            className={`w-full flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left font-mono text-xs transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-medium'
                                : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              {mod.isDir ? (
                                <Folder className="h-3.5 w-3.5 shrink-0 opacity-75" />
                              ) : (
                                <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-75" />
                              )}
                              <span className="truncate">{mod.label}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Technical Module Specification Card */}
          <div className="min-w-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-5 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-zinc-200 dark:border-zinc-800 pb-5">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {selected.plane[lang]} · {selected.runtime}
                </p>
                <h3 className="mt-1.5 font-mono text-lg font-semibold text-zinc-950 dark:text-zinc-50 break-all">
                  {selected.path}
                </h3>
              </div>

              <a
                href={selected.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#09090B] px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0 self-start"
              >
                <span>{t.viewOnGithub}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Metadata Grid */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-[#0C0C0E] p-3.5">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {t.layerLabel}
                </span>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <Layers className="h-3.5 w-3.5 shrink-0" />
                  <span>{selected.layer}</span>
                </p>
              </div>
              <div className="rounded-md border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-[#0C0C0E] p-3.5">
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {t.runtimeLabel}
                </span>
                <p className="mt-1 font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  {selected.runtime}
                </p>
              </div>
            </div>

            {/* Summary */}
            <p className="mt-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {selected.summary[lang]}
            </p>

            {/* Verified Mechanisms */}
            <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800/80">
              <h4 className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {t.mechanismsLabel}
              </h4>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                {selected.mechanisms[lang].map((mech) => (
                  <li key={mech} className="flex items-start gap-2.5">
                    <span className="font-mono text-emerald-600 dark:text-emerald-500 select-none">
                      +
                    </span>
                    <span>{mech}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connected Modules */}
            {relatedModules.length > 0 && (
              <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800/80">
                <h4 className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-2.5">
                  {t.relatedLabel}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {relatedModules.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setSelectedId(rel.id)}
                      className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
                    >
                      {rel.path}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
