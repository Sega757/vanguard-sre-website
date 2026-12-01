import { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  OctagonAlert,
  Terminal,
} from 'lucide-react';
import type { Translations } from '../data/i18n';
import { REPO_STACK_STATS, REPO_URL } from '../data/repoData';

interface HeroSectionProps {
  t: Translations['hero'];
  onOpenAssistant: () => void;
}

const ARCH_BANNER_URL =
  'https://raw.githubusercontent.com/Sega757/Vanguard-SRE/main/docs/architecture.png';

function CoreFallbackIllustration({
  title,
  subtitle,
  statusBadge,
}: {
  title: string;
  subtitle: string;
  statusBadge: string;
}) {
  return (
    <div className="relative w-full aspect-[16/10] bg-[#0B0B0E] dark:bg-[#09090B] text-zinc-100 p-4 flex flex-col justify-between overflow-hidden select-none">
      <div className="absolute inset-0 bg-engineering-grid opacity-80 pointer-events-none" />
      <svg
        viewBox="0 0 640 360"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label={title}
      >
        <defs>
          <linearGradient id="vanguard-emerald-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#10B981" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="vanguard-node-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle ambient glow behind center gate */}
        <circle cx="320" cy="175" r="110" fill="url(#vanguard-node-glow)" />

        {/* Vertical Zero-Trust Boundary */}
        <line
          x1="320"
          y1="24"
          x2="320"
          y2="326"
          stroke="#27272A"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <rect x="258" y="14" width="124" height="20" rx="3" fill="#111113" stroke="#27272A" />
        <text
          x="320"
          y="27"
          textAnchor="middle"
          fill="#10B981"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          ZERO-TRUST GATE
        </text>

        {/* Left: Control Plane DAG Graph */}
        <rect x="24" y="54" width="246" height="240" rx="8" fill="#111113" stroke="#27272A" />
        <text
          x="40"
          y="78"
          fill="#E4E4E7"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          control-plane/
        </text>
        <text
          x="40"
          y="94"
          fill="#71717A"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          DAG Planner · Zod · TOTP 2FA
        </text>

        {/* DAG Nodes & Edges */}
        <path
          d="M 76 142 L 146 122 M 76 142 L 146 172 M 186 122 L 234 150 M 186 172 L 234 150 M 146 172 L 146 218 L 234 198"
          stroke="#3F3F46"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M 76 142 L 146 122 L 234 150"
          stroke="#10B981"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          fill="none"
          className="animate-svg-flow"
        />
        {[
          { cx: 76, cy: 142, label: 'DIAG', active: true },
          { cx: 146, cy: 122, label: 'PLAN', active: true },
          { cx: 146, cy: 172, label: 'AST', active: false },
          { cx: 146, cy: 218, label: 'HITL', active: false },
          { cx: 234, cy: 150, label: 'SIGN', active: true },
        ].map((n) => (
          <g key={n.label}>
            <circle
              cx={n.cx}
              cy={n.cy}
              r="18"
              fill="#09090B"
              stroke={n.active ? '#10B981' : '#3F3F46'}
              strokeWidth="1.5"
            />
            <text
              x={n.cx}
              y={n.cy + 3}
              textAnchor="middle"
              fill={n.active ? '#34D399' : '#A1A1AA'}
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              {n.label}
            </text>
          </g>
        ))}

        {/* Control Plane Secrets footer */}
        <rect x="40" y="254" width="214" height="24" rx="4" fill="#09090B" stroke="#27272A" />
        <text
          x="147"
          y="269"
          textAnchor="middle"
          fill="#A1A1AA"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          GEMINI · TELEGRAM · GITHUB · TOTP
        </text>

        {/* Center Bridge Connector */}
        <path
          d="M 270 150 L 370 150"
          stroke="url(#vanguard-emerald-line)"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="animate-svg-flow"
        />
        <rect x="284" y="135" width="72" height="30" rx="5" fill="#09090B" stroke="#10B981" />
        <text
          x="320"
          y="148"
          textAnchor="middle"
          fill="#34D399"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          /ws/bridge
        </text>
        <text
          x="320"
          y="159"
          textAnchor="middle"
          fill="#71717A"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
        >
          HMAC v2.1
        </text>

        {/* Right: Execution Plane Stack */}
        <rect x="370" y="54" width="246" height="240" rx="8" fill="#111113" stroke="#27272A" />
        <text
          x="386"
          y="78"
          fill="#E4E4E7"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          execution-plane/
        </text>
        <text
          x="386"
          y="94"
          fill="#71717A"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          Python 3.10+ · Linux / WSL2
        </text>

        {/* Stacked Engine Layers */}
        {[
          { y: 110, label: 'Arbiter + ExternalVerifier', tag: 'ISOLATED', color: '#38BDF8' },
          { y: 152, label: 'L4 /proc + L3 EffectLedger', tag: 'GUARDED', color: '#F59E0B' },
          { y: 194, label: 'L2 Git Anchor + WAL 1.1', tag: 'ANCHORED', color: '#10B981' },
        ].map((layer) => (
          <g key={layer.label}>
            <rect
              x="386"
              y={layer.y}
              width="214"
              height="32"
              rx="4"
              fill="#09090B"
              stroke="#27272A"
            />
            <text
              x="396"
              y={layer.y + 19}
              fill="#D4D4D8"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {layer.label}
            </text>
            <text
              x="590"
              y={layer.y + 19}
              textAnchor="end"
              fill={layer.color}
              fontSize="8"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              {layer.tag}
            </text>
          </g>
        ))}

        {/* Bottom Status Bar inside SVG */}
        <rect x="386" y="242" width="214" height="36" rx="4" fill="#052E16" fillOpacity="0.45" stroke="#10B981" strokeOpacity="0.5" />
        <text
          x="398"
          y="258"
          fill="#34D399"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          {statusBadge}
        </text>
        <text
          x="398"
          y="270"
          fill="#A1A1AA"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
        >
          500× SIGKILL · SHA-256 CAS
        </text>

        {/* Caption footer */}
        <text
          x="24"
          y="334"
          fill="#71717A"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          {subtitle}
        </text>
      </svg>
    </div>
  );
}

export function HeroSection({ t, onOpenAssistant }: HeroSectionProps) {
  const [flowMode, setFlowMode] = useState<'nominal' | 'abort'>('nominal');
  const [bannerError, setBannerError] = useState(false);

  const isAbort = flowMode === 'abort';
  const steps = isAbort ? t.diagram.abortSteps : t.diagram.nominalSteps;

  const badgeList = [
    t.badges.zeroTrust,
    t.badges.hmac,
    t.badges.rollback,
    t.badges.sigkill,
    t.badges.license,
  ];

  return (
    <section
      id="top"
      className="relative border-b border-zinc-200 dark:border-zinc-800 bg-hero-spotlight overflow-hidden"
    >
      {/* Subtle Engineering Dot Grid Layer */}
      <div className="pointer-events-none absolute inset-0 bg-engineering-dots opacity-70" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        {/* Two-Column Hero Composition */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Headline, Subtitle, Badges & CTAs */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {t.eyebrow}
            </p>

            <h1
              className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {t.title}
            </h1>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.subtitle}
            </p>

            {/* Compact Technical Metadata Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-zinc-700 dark:text-zinc-300">
              {badgeList.map((label, idx) => (
                <span key={label} className="inline-flex items-center gap-2.5">
                  <span className="whitespace-nowrap">{label}</span>
                  {idx < badgeList.length - 1 && (
                    <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-zinc-950 dark:bg-zinc-50 px-4 py-2.5 text-sm font-medium text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
              >
                <span>{t.ctaGithub}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#quick-start"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#111113] px-4 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
              >
                <Terminal className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                <span>{t.ctaQuickStart}</span>
              </a>

              <button
                type="button"
                onClick={onOpenAssistant}
                className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-[#111113]/70 px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
              >
                <Bot className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                <span>{t.ctaAssistant}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Official Architecture Showcase Card with Soft Emerald-Blue Radial Glow */}
          <div className="lg:col-span-6 relative">
            {/* Soft Emerald-Blue Ambient Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-2xl blur-2xl opacity-55 dark:opacity-75"
              style={{
                background:
                  'radial-gradient(circle at 30% 30%, rgba(16, 185, 129, 0.20), rgba(56, 189, 248, 0.14) 55%, transparent 78%)',
              }}
            />

            <div className="relative rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden shadow-lg shadow-zinc-950/5 dark:shadow-black/40">
              {/* Window Title Bar */}
              <div className="flex items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0C0C0E] px-3.5 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300 truncate">
                    vanguard-sre // state-rollback-engine-v2
                  </span>
                </div>
                <span className="font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0">
                  {t.showcase.statusBadge}
                </span>
              </div>

              {/* Official Repository Graphic with Graceful Vector SVG Fallback */}
              <div className="bg-[#0B0B0E] dark:bg-[#09090B]">
                {!bannerError ? (
                  <img
                    src={ARCH_BANNER_URL}
                    alt="Vanguard SRE official architecture diagram showing Zero-Trust boundary between TypeScript Control Plane and Python Execution Plane"
                    referrerPolicy="no-referrer"
                    onError={() => setBannerError(true)}
                    className="w-full h-auto object-cover block"
                  />
                ) : (
                  <CoreFallbackIllustration
                    title={t.showcase.fallbackTitle}
                    subtitle={t.showcase.fallbackSubtitle}
                    statusBadge={t.showcase.statusBadge}
                  />
                )}
              </div>

              {/* Subtle Caption Bar */}
              <div className="flex items-center justify-between gap-2 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-[#0C0C0E] px-3.5 py-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                <span className="truncate">{t.showcase.caption}</span>
                <a
                  href={`${REPO_URL}/blob/main/docs/security_spec.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 whitespace-nowrap shrink-0"
                >
                  <span>Spec</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Animated SVG Circuit Diagram */}
        <div className="mt-14 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden">
          {/* Diagram Toolbar */}
          <div className="flex flex-col gap-3 border-b border-zinc-200 dark:border-zinc-800 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                {t.diagram.title}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                /
              </span>
              <span
                className={`font-mono text-[11px] font-semibold ${
                  isAbort
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {isAbort ? t.diagram.packetAbort : t.diagram.packetNominal}
              </span>
            </div>

            {/* Interactive Mode Toggle */}
            <div
              role="tablist"
              aria-label={t.diagram.title}
              className="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#09090B] p-0.5 self-start sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isAbort}
                onClick={() => setFlowMode('nominal')}
                className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !isAbort
                    ? 'bg-emerald-600 text-white dark:bg-emerald-500/20 dark:text-emerald-400'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{t.diagram.nominalBtn}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isAbort}
                onClick={() => setFlowMode('abort')}
                className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isAbort
                    ? 'bg-red-600 text-white dark:bg-red-500/20 dark:text-red-400'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                <OctagonAlert className="h-3.5 w-3.5" />
                <span>{t.diagram.abortBtn}</span>
              </button>
            </div>
          </div>

          {/* Animated Responsive SVG Block Diagram */}
          <div className="bg-engineering-grid p-4 sm:p-6">
            <div className="overflow-x-auto pb-2">
              <svg
                viewBox="0 0 1040 248"
                className="w-full min-w-[740px] h-auto block"
                role="img"
                aria-label={`${t.diagram.controlPlaneTitle} to ${t.diagram.execPlaneTitle} via ${t.diagram.bridgeTitle}`}
              >
                <defs>
                  <filter id="packet-glow-emerald" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="packet-glow-red" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Vertical ZERO-TRUST BOUNDARY Barrier */}
                <line
                  x1="520"
                  y1="14"
                  x2="520"
                  y2="234"
                  stroke={isAbort ? '#EF4444' : '#10B981'}
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <rect
                  x="434"
                  y="6"
                  width="172"
                  height="22"
                  rx="4"
                  className="fill-white dark:fill-[#09090B]"
                  stroke={isAbort ? '#EF4444' : '#10B981'}
                  strokeOpacity="0.6"
                />
                <text
                  x="520"
                  y="20"
                  textAnchor="middle"
                  fill={isAbort ? '#EF4444' : '#10B981'}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {t.diagram.boundaryLabel}
                </text>

                {/* Primary Connector Track: Control Plane -> Bridge -> Execution Plane */}
                {/* Left Track (Control Plane <-> Bridge) */}
                <path
                  id="circuit-path-left"
                  d="M 310 116 L 414 116"
                  fill="none"
                  stroke={isAbort ? '#EF4444' : '#10B981'}
                  strokeOpacity="0.28"
                  strokeWidth="2.5"
                />
                <path
                  d="M 310 116 L 414 116"
                  fill="none"
                  stroke={isAbort ? '#EF4444' : '#10B981'}
                  strokeWidth="2.5"
                  strokeDasharray="8 8"
                  className={isAbort ? 'animate-svg-flow-fast' : 'animate-svg-flow'}
                />

                {/* Right Track (Bridge <-> Execution Plane) */}
                <path
                  id="circuit-path-right"
                  d="M 626 116 L 730 116"
                  fill="none"
                  stroke={isAbort ? '#EF4444' : '#10B981'}
                  strokeOpacity="0.28"
                  strokeWidth="2.5"
                />
                <path
                  d="M 626 116 L 730 116"
                  fill="none"
                  stroke={isAbort ? '#EF4444' : '#10B981'}
                  strokeWidth="2.5"
                  strokeDasharray="8 8"
                  className={isAbort ? 'animate-svg-flow-fast' : 'animate-svg-flow'}
                />

                {/* Return Telemetry / Audit Track */}
                <path
                  d="M 730 152 L 626 152 M 414 152 L 310 152"
                  fill="none"
                  stroke={isAbort ? '#F59E0B' : '#71717A'}
                  strokeOpacity={isAbort ? '0.65' : '0.4'}
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  className="animate-svg-flow-reverse"
                />

                {/* Animated Travelling Light-Pulse Packets */}
                {!isAbort ? (
                  <>
                    <circle r="4.5" fill="#10B981" filter="url(#packet-glow-emerald)">
                      <animateMotion dur="1.7s" repeatCount="indefinite" path="M 310 116 L 414 116" />
                    </circle>
                    <circle r="4.5" fill="#10B981" filter="url(#packet-glow-emerald)">
                      <animateMotion
                        dur="1.7s"
                        begin="0.45s"
                        repeatCount="indefinite"
                        path="M 626 116 L 730 116"
                      />
                    </circle>
                  </>
                ) : (
                  <>
                    <circle r="5" fill="#EF4444" filter="url(#packet-glow-red)">
                      <animateMotion dur="0.9s" repeatCount="indefinite" path="M 310 116 L 414 116" />
                    </circle>
                    <circle r="5" fill="#EF4444" filter="url(#packet-glow-red)">
                      <animateMotion
                        dur="0.9s"
                        begin="0.2s"
                        repeatCount="indefinite"
                        path="M 626 116 L 730 116"
                      />
                    </circle>
                  </>
                )}

                {/* NODE 1: CONTROL PLANE */}
                <g transform="translate(20, 44)">
                  <rect
                    width="290"
                    height="172"
                    rx="8"
                    className="fill-white dark:fill-[#09090B]"
                    stroke={isAbort ? '#EF4444' : '#3F3F46'}
                    strokeOpacity={isAbort ? '0.75' : '0.65'}
                    strokeWidth="1.5"
                  />
                  {/* Icon box */}
                  <rect
                    x="16"
                    y="16"
                    width="28"
                    height="28"
                    rx="5"
                    className="fill-zinc-100 dark:fill-[#18181B]"
                    stroke="#3F3F46"
                    strokeOpacity="0.4"
                  />
                  <path
                    d="M25 25 h10 v10 h-10 z M28 21 v4 M32 21 v4 M28 35 v4 M32 35 v4 M21 28 h4 M21 32 h4 M35 28 h4 M35 32 h4"
                    stroke={isAbort ? '#EF4444' : '#10B981'}
                    strokeWidth="1.4"
                    fill="none"
                  />
                  <text
                    x="56"
                    y="29"
                    className="fill-zinc-950 dark:fill-zinc-50"
                    fontSize="13"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {t.diagram.controlPlaneTitle}
                  </text>
                  <text
                    x="56"
                    y="45"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {t.diagram.controlPlaneStack}
                  </text>

                  {/* Internal Sub-blocks */}
                  <rect
                    x="16"
                    y="64"
                    width="124"
                    height="36"
                    rx="4"
                    className="fill-zinc-50 dark:fill-[#111113]"
                    stroke="#52525B"
                    strokeOpacity="0.35"
                  />
                  <text
                    x="24"
                    y="80"
                    className="fill-zinc-800 dark:fill-zinc-200"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    llmRouter + DAG
                  </text>
                  <text
                    x="24"
                    y="93"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Zod · Hypotheses
                  </text>

                  <rect
                    x="150"
                    y="64"
                    width="124"
                    height="36"
                    rx="4"
                    className="fill-zinc-50 dark:fill-[#111113]"
                    stroke="#52525B"
                    strokeOpacity="0.35"
                  />
                  <text
                    x="158"
                    y="80"
                    className="fill-zinc-800 dark:fill-zinc-200"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    Telegram HITL
                  </text>
                  <text
                    x="158"
                    y="93"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    RBAC · TOTP 2FA
                  </text>

                  {/* Status Strip */}
                  <line x1="16" y1="122" x2="274" y2="122" stroke="#52525B" strokeOpacity="0.25" />
                  <text
                    x="16"
                    y="148"
                    fill={isAbort ? '#EF4444' : '#10B981'}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {isAbort
                      ? t.diagram.controlPlaneStatusAbort
                      : t.diagram.controlPlaneStatusNominal}
                  </text>
                </g>

                {/* NODE 2: /ws/bridge GATEWAY */}
                <g transform="translate(414, 58)">
                  <rect
                    width="212"
                    height="144"
                    rx="8"
                    className="fill-white dark:fill-[#09090B]"
                    stroke={isAbort ? '#EF4444' : '#10B981'}
                    strokeWidth="1.75"
                  />
                  {/* Shield icon */}
                  <path
                    d="M106 16 l12 5 v8 c0 7.5 -5 13 -12 15.5 c-7 -2.5 -12 -8 -12 -15.5 v-8 z"
                    fill="none"
                    stroke={isAbort ? '#EF4444' : '#10B981'}
                    strokeWidth="1.6"
                  />
                  {isAbort ? (
                    <path d="M102 27 l8 8 M110 27 l-8 8" stroke="#EF4444" strokeWidth="1.6" />
                  ) : (
                    <path d="M101 31 l3.5 3.5 l6.5 -7" stroke="#10B981" strokeWidth="1.6" fill="none" />
                  )}

                  <text
                    x="106"
                    y="62"
                    textAnchor="middle"
                    className="fill-zinc-950 dark:fill-zinc-50"
                    fontSize="13"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {t.diagram.bridgeTitle}
                  </text>
                  <text
                    x="106"
                    y="78"
                    textAnchor="middle"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Protocol v2.1 · HMAC-SHA256
                  </text>

                  {/* Dynamic Gate Marker */}
                  {isAbort ? (
                    <g>
                      <rect
                        x="26"
                        y="94"
                        width="160"
                        height="34"
                        rx="4"
                        fill="#EF4444"
                        fillOpacity="0.14"
                        stroke="#EF4444"
                        strokeWidth="1.2"
                      />
                      <text
                        x="106"
                        y="110"
                        textAnchor="middle"
                        fill="#EF4444"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="700"
                      >
                        {t.diagram.gateSeveredLabel}
                      </text>
                      <text
                        x="106"
                        y="122"
                        textAnchor="middle"
                        fill="#FCA5A5"
                        fontSize="8"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        PREEMPT WORKER THREADS
                      </text>
                    </g>
                  ) : (
                    <g>
                      <rect
                        x="20"
                        y="94"
                        width="172"
                        height="34"
                        rx="4"
                        fill="#10B981"
                        fillOpacity="0.1"
                        stroke="#10B981"
                        strokeOpacity="0.45"
                      />
                      <text
                        x="106"
                        y="110"
                        textAnchor="middle"
                        fill="#10B981"
                        fontSize="9.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        SIGNED FRAME → VERIFIED
                      </text>
                      <text
                        x="106"
                        y="122"
                        textAnchor="middle"
                        className="fill-zinc-500 dark:fill-zinc-400"
                        fontSize="8"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        30s Skew · Nonce TTL · 4003
                      </text>
                    </g>
                  )}
                </g>

                {/* NODE 3: EXECUTION PLANE */}
                <g transform="translate(730, 44)">
                  <rect
                    width="290"
                    height="172"
                    rx="8"
                    className="fill-white dark:fill-[#09090B]"
                    stroke={isAbort ? '#F59E0B' : '#3F3F46'}
                    strokeOpacity={isAbort ? '0.85' : '0.65'}
                    strokeWidth="1.5"
                  />
                  {/* Terminal icon box */}
                  <rect
                    x="16"
                    y="16"
                    width="28"
                    height="28"
                    rx="5"
                    className="fill-zinc-100 dark:fill-[#18181B]"
                    stroke="#3F3F46"
                    strokeOpacity="0.4"
                  />
                  <path
                    d="M23 26 l4 4 l-4 4 M30 34 h6"
                    stroke={isAbort ? '#F59E0B' : '#10B981'}
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <text
                    x="56"
                    y="29"
                    className="fill-zinc-950 dark:fill-zinc-50"
                    fontSize="13"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {t.diagram.execPlaneTitle}
                  </text>
                  <text
                    x="56"
                    y="45"
                    className="fill-zinc-500 dark:fill-zinc-400"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {t.diagram.execPlaneStack}
                  </text>

                  {/* Execution Plane Rollback Impulse Overlay or Nominal Boxes */}
                  {isAbort ? (
                    <g>
                      <rect
                        x="16"
                        y="64"
                        width="258"
                        height="44"
                        rx="4"
                        fill="#EF4444"
                        fillOpacity="0.1"
                        stroke="#EF4444"
                        strokeDasharray="6 4"
                        className="animate-svg-flow-fast"
                      />
                      <text
                        x="145"
                        y="83"
                        textAnchor="middle"
                        fill="#EF4444"
                        fontSize="9.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="700"
                      >
                        {t.diagram.rollbackImpulseLabel}
                      </text>
                      <text
                        x="145"
                        y="98"
                        textAnchor="middle"
                        fill="#F59E0B"
                        fontSize="8.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        L4 os.killpg → L3 HITL Cancel → L2 Git Reset
                      </text>
                    </g>
                  ) : (
                    <>
                      <rect
                        x="16"
                        y="64"
                        width="124"
                        height="36"
                        rx="4"
                        className="fill-zinc-50 dark:fill-[#111113]"
                        stroke="#52525B"
                        strokeOpacity="0.35"
                      />
                      <text
                        x="24"
                        y="80"
                        className="fill-zinc-800 dark:fill-zinc-200"
                        fontSize="9.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        Arbiter + Verifier
                      </text>
                      <text
                        x="24"
                        y="93"
                        className="fill-zinc-500 dark:fill-zinc-400"
                        fontSize="8.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        AST · 2-Proc Check
                      </text>

                      <rect
                        x="150"
                        y="64"
                        width="124"
                        height="36"
                        rx="4"
                        className="fill-zinc-50 dark:fill-[#111113]"
                        stroke="#52525B"
                        strokeOpacity="0.35"
                      />
                      <text
                        x="158"
                        y="80"
                        className="fill-zinc-800 dark:fill-zinc-200"
                        fontSize="9.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        WAL + BlobStore
                      </text>
                      <text
                        x="158"
                        y="93"
                        className="fill-zinc-500 dark:fill-zinc-400"
                        fontSize="8.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        HMAC 1.1 · SHA-256
                      </text>
                    </>
                  )}

                  {/* Status Strip */}
                  <line x1="16" y1="122" x2="274" y2="122" stroke="#52525B" strokeOpacity="0.25" />
                  <text
                    x="16"
                    y="148"
                    fill={isAbort ? '#F59E0B' : '#10B981'}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {isAbort
                      ? t.diagram.execPlaneStatusAbort
                      : t.diagram.execPlaneStatusNominal}
                  </text>
                </g>
              </svg>
            </div>

            {/* Step Execution Trace */}
            <div className="mt-4 border-t border-zinc-200 dark:border-zinc-800 pt-5">
              <p className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-3">
                {isAbort ? t.diagram.stepsTitleAbort : t.diagram.stepsTitleNominal}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step) => {
                  const tagColor =
                    step.tag === 'EMERGENCY_ABORT' || step.tag === 'FAIL-CLOSED'
                      ? 'text-red-600 dark:text-red-400'
                      : step.tag === 'HITL GATE'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-emerald-600 dark:text-emerald-400';

                  return (
                    <div
                      key={step.stage}
                      className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090B] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-mono text-[11px] font-semibold ${tagColor}`}>
                          {step.tag}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs font-medium text-zinc-950 dark:text-zinc-100">
                        {step.stage}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {step.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Repository Language Composition Footer Bar */}
          <div className="flex flex-col gap-2 border-t border-zinc-200 dark:border-zinc-800 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 bg-zinc-50/70 dark:bg-[#0C0C0E]">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {t.stackLabel}
            </span>
            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] tabular-nums text-zinc-700 dark:text-zinc-300">
              {REPO_STACK_STATS.map((item) => (
                <span key={item.label} className="inline-flex items-center gap-1.5">
                  <span className="text-zinc-500 dark:text-zinc-400">{item.label}</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.percent.toFixed(1)}%
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
