import { useState } from 'react';
import { AlertTriangle, CheckCircle2, MinusCircle, XCircle } from 'lucide-react';
import type { Language, Translations } from '../data/i18n';
import { BRIDGE_SCENARIOS, type BridgeScenarioId } from '../data/repoData';

interface BridgeSectionProps {
  lang: Language;
  t: Translations['bridge'];
}

export function BridgeSection({ lang, t }: BridgeSectionProps) {
  const [scenarioId, setScenarioId] = useState<BridgeScenarioId>('valid');
  const scenario = BRIDGE_SCENARIOS[scenarioId];

  const scenarioButtons: { id: BridgeScenarioId; label: string }[] = [
    { id: 'valid', label: t.inspector.scenarios.valid },
    { id: 'missingSecret', label: t.inspector.scenarios.missingSecret },
    { id: 'skew', label: t.inspector.scenarios.skew },
    { id: 'toctou', label: t.inspector.scenarios.toctou },
  ];

  const dispositionColor =
    scenario.dispositionBadge === 'VERIFIED'
      ? 'text-emerald-600 dark:text-emerald-400 border-emerald-500/40 bg-emerald-500/5'
      : scenario.dispositionBadge === 'WARNING'
        ? 'text-amber-600 dark:text-amber-400 border-amber-500/40 bg-amber-500/5'
        : 'text-red-600 dark:text-red-400 border-red-500/40 bg-red-500/5';

  // 5 check stages + final Decision stage synchronized with scenario.checks order
  const pipelineNodes: {
    id: string;
    label: string;
    status: 'PASS' | 'FAIL' | 'SKIPPED' | 'DECISION_OK' | 'DECISION_WARN' | 'DECISION_FAIL';
    sublabel: string;
  }[] = [
    {
      id: 'secret',
      label: t.inspector.pipelineStages.secret,
      status: scenario.checks[0].status,
      sublabel: scenario.checks[0].status === 'FAIL' ? '4003' : 'ENV OK',
    },
    {
      id: 'hmac',
      label: t.inspector.pipelineStages.hmac,
      status: scenario.checks[1].status,
      sublabel: scenario.checks[1].status === 'PASS' ? 'MATCH' : '—',
    },
    {
      id: 'skew',
      label: t.inspector.pipelineStages.skew,
      status: scenario.checks[2].status,
      sublabel:
        scenario.checks[2].status === 'FAIL'
          ? '-47s'
          : scenario.checks[2].status === 'PASS'
            ? '<=30s'
            : '—',
    },
    {
      id: 'nonce',
      label: t.inspector.pipelineStages.nonce,
      status: scenario.checks[3].status,
      sublabel: scenario.checks[3].status === 'PASS' ? 'UNIQUE' : '—',
    },
    {
      id: 'anchor',
      label: t.inspector.pipelineStages.anchor,
      status: scenario.checks[4].status,
      sublabel:
        scenario.checks[4].status === 'FAIL'
          ? 'DRIFT'
          : scenario.checks[4].status === 'PASS'
            ? 'HEAD=='
            : '—',
    },
    {
      id: 'decision',
      label: t.inspector.pipelineStages.decision,
      status:
        scenario.dispositionBadge === 'VERIFIED'
          ? 'DECISION_OK'
          : scenario.dispositionBadge === 'WARNING'
            ? 'DECISION_WARN'
            : 'DECISION_FAIL',
      sublabel:
        scenario.dispositionBadge === 'VERIFIED'
          ? '200 OK'
          : scenarioId === 'missingSecret'
            ? 'CLOSE 4003'
            : 'REJECTED',
    },
  ];

  const getNodeColors = (
    status: (typeof pipelineNodes)[number]['status']
  ): { stroke: string; fill: string; text: string } => {
    if (status === 'PASS' || status === 'DECISION_OK') {
      return { stroke: '#10B981', fill: 'rgba(16, 185, 129, 0.10)', text: '#10B981' };
    }
    if (status === 'FAIL' || status === 'DECISION_FAIL') {
      return { stroke: '#EF4444', fill: 'rgba(239, 68, 68, 0.12)', text: '#EF4444' };
    }
    if (status === 'DECISION_WARN') {
      return { stroke: '#F59E0B', fill: 'rgba(245, 158, 11, 0.12)', text: '#F59E0B' };
    }
    return { stroke: '#52525B', fill: 'rgba(113, 113, 122, 0.05)', text: '#71717A' };
  };

  return (
    <section
      id="bridge"
      className="relative border-b border-zinc-200 dark:border-zinc-800 py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-engineering-dots opacity-40" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span>{t.index}</span>
            <span aria-hidden="true">/</span>
            <span>/ws/bridge</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>

        {/* 4-Card Bento Grid of Protocol Guarantees */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {t.guarantees.map((item, idx) => {
            const spanClass = idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
            const metricColor =
              item.id === 'hmac'
                ? 'text-red-600 dark:text-red-400'
                : item.id === 'replay'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400';

            return (
              <div
                key={item.id}
                className={`${spanClass} rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {item.title}
                    </h3>
                    <span className={`font-mono text-xs font-medium whitespace-nowrap ${metricColor}`}>
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive /ws/bridge Frame Inspector */}
        <div className="mt-8 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden">
          <div className="border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {t.inspector.title}
              </h3>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                {t.inspector.subtitle}
              </p>
            </div>

            {/* Scenario Switcher Buttons */}
            <div
              role="tablist"
              aria-label={t.inspector.scenarioLabel}
              className="flex flex-wrap items-center gap-1.5"
            >
              {scenarioButtons.map((btn) => {
                const active = scenarioId === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScenarioId(btn.id)}
                    className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                        : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#09090B] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5-Stage + Decision Interactive SVG Packet Pipeline */}
          <div className="border-b border-zinc-200 dark:border-zinc-800 bg-engineering-grid px-5 py-4">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {t.inspector.pipelineTitle}
              </span>
              <span className="font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
                {scenario.dispositionCode}
              </span>
            </div>

            <div className="overflow-x-auto pb-1">
              <svg
                viewBox="0 0 1000 84"
                className="w-full min-w-[700px] h-auto block"
                role="img"
                aria-label={t.inspector.pipelineTitle}
              >
                {pipelineNodes.map((node, idx) => {
                  const nodeWidth = 136;
                  const gap = 34;
                  const x = 10 + idx * (nodeWidth + gap);
                  const y = 14;
                  const colors = getNodeColors(node.status);
                  const isFailed = node.status === 'FAIL' || node.status === 'DECISION_FAIL';
                  const isPassed = node.status === 'PASS' || node.status === 'DECISION_OK';

                  // Connector line to the next node
                  const nextNode = pipelineNodes[idx + 1];
                  const linkActive = isPassed && nextNode && nextNode.status !== 'SKIPPED';
                  const linkColor =
                    nextNode && (nextNode.status === 'FAIL' || nextNode.status === 'DECISION_FAIL')
                      ? '#EF4444'
                      : nextNode && nextNode.status === 'DECISION_WARN'
                        ? '#F59E0B'
                        : '#10B981';

                  return (
                    <g key={node.id}>
                      {nextNode && (
                        <g>
                          <line
                            x1={x + nodeWidth}
                            y1={y + 28}
                            x2={x + nodeWidth + gap}
                            y2={y + 28}
                            stroke={linkActive ? linkColor : '#52525B'}
                            strokeOpacity={linkActive ? 0.85 : 0.3}
                            strokeWidth={linkActive ? 2 : 1.5}
                            strokeDasharray={linkActive ? '5 4' : '3 4'}
                            className={linkActive ? 'animate-svg-flow' : undefined}
                          />
                          <polygon
                            points={`${x + nodeWidth + gap - 5},${y + 24} ${x + nodeWidth + gap},${y + 28} ${x + nodeWidth + gap - 5},${y + 32}`}
                            fill={linkActive ? linkColor : '#52525B'}
                            fillOpacity={linkActive ? 0.9 : 0.35}
                          />
                        </g>
                      )}

                      <rect
                        x={x}
                        y={y}
                        width={nodeWidth}
                        height={56}
                        rx="6"
                        className="fill-white dark:fill-[#09090B]"
                        stroke={colors.stroke}
                        strokeOpacity={node.status === 'SKIPPED' ? 0.35 : 0.9}
                        strokeWidth={isFailed || isPassed ? 1.6 : 1.2}
                      />
                      <rect
                        x={x}
                        y={y}
                        width={nodeWidth}
                        height={56}
                        rx="6"
                        fill={colors.fill}
                      />

                      {/* Stage index & status dot/symbol */}
                      <text
                        x={x + 12}
                        y={y + 23}
                        className="fill-zinc-900 dark:fill-zinc-100"
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        {node.label}
                      </text>
                      <text
                        x={x + 12}
                        y={y + 42}
                        fill={colors.text}
                        fontSize="9.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        {node.sublabel}
                      </text>

                      {/* Small Pass / Fail Marker Top-Right */}
                      {isPassed && (
                        <path
                          d={`M ${x + nodeWidth - 20} ${y + 19} l 3 3 l 6 -6`}
                          stroke="#10B981"
                          strokeWidth="1.7"
                          fill="none"
                        />
                      )}
                      {isFailed && (
                        <path
                          d={`M ${x + nodeWidth - 20} ${y + 15} l 7 7 M ${x + nodeWidth - 13} ${y + 15} l -7 7`}
                          stroke="#EF4444"
                          strokeWidth="1.7"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-zinc-200 dark:divide-zinc-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {/* Left: Wire JSON Frame */}
            <div className="p-5 bg-zinc-50/70 dark:bg-[#09090B]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  {t.inspector.frameTitle}
                </span>
                <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  v2.1 · UTF-8
                </span>
              </div>

              <pre className="overflow-x-auto rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-4 font-mono text-xs leading-6 text-zinc-800 dark:text-zinc-200">
                <code>
                  {'{\n'}
                  <span
                    className={
                      scenario.highlightField === 'timestamp'
                        ? 'block -mx-4 px-4 bg-red-500/10 text-red-700 dark:text-red-300'
                        : 'block'
                    }
                  >
                    {`  "timestamp": ${scenario.frame.timestamp},`}
                  </span>
                  <span className="block">{`  "nonce": "${scenario.frame.nonce}",`}</span>
                  <span
                    className={
                      scenario.highlightField === 'secret'
                        ? 'block -mx-4 px-4 bg-red-500/10 text-red-700 dark:text-red-300'
                        : scenario.highlightField === 'signature'
                          ? 'block -mx-4 px-4 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          : 'block'
                    }
                  >
                    {`  "signature": "${scenario.frame.signature}",`}
                  </span>
                  {'  "payload": {\n'}
                  {`    "type": "${scenario.frame.payload.type}",\n`}
                  {`    "taskId": "${scenario.frame.payload.taskId}",\n`}
                  {`    "decision": "${scenario.frame.payload.decision}",\n`}
                  <span
                    className={
                      scenario.highlightField === 'expectedAnchorHash'
                        ? 'block -mx-4 px-4 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        : 'block'
                    }
                  >
                    {`    "expectedAnchorHash": "${scenario.frame.payload.expectedAnchorHash}"${
                      scenario.frame.payload.actualHeadHash ? ',' : ''
                    }`}
                  </span>
                  {scenario.frame.payload.actualHeadHash && (
                    <span className="block -mx-4 px-4 bg-red-500/10 text-red-700 dark:text-red-300">
                      {`    "actualHeadHash": "${scenario.frame.payload.actualHeadHash}"`}
                    </span>
                  )}
                  {'  }\n}'}
                </code>
              </pre>
            </div>

            {/* Right: Validation Pipeline & Disposition */}
            <div className="p-5 flex flex-col justify-between gap-5">
              <div>
                <p className="font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                  {t.inspector.checksTitle}
                </p>
                <div className="space-y-2.5">
                  {scenario.checks.map((chk) => (
                    <div
                      key={chk.label.en}
                      className="flex items-start justify-between gap-3 rounded-md border border-zinc-200/80 dark:border-zinc-800/80 px-3 py-2.5 bg-zinc-50/40 dark:bg-[#0C0C0E]"
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        {chk.status === 'PASS' && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-500 shrink-0 mt-0.5" />
                        )}
                        {chk.status === 'FAIL' && (
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-500 shrink-0 mt-0.5" />
                        )}
                        {chk.status === 'SKIPPED' && (
                          <MinusCircle className="h-4 w-4 text-zinc-400 dark:text-zinc-600 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <p className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                            {chk.label[lang]}
                          </p>
                          <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                            {chk.detail[lang]}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[11px] font-semibold shrink-0 ${
                          chk.status === 'PASS'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : chk.status === 'FAIL'
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-zinc-400 dark:text-zinc-600'
                        }`}
                      >
                        {chk.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bridge Disposition Readout */}
              <div className={`rounded-md border p-4 ${dispositionColor}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] opacity-80">
                    {t.inspector.dispositionLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold">
                    {scenario.dispositionBadge === 'VERIFIED' ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : scenario.dispositionBadge === 'WARNING' ? (
                      <AlertTriangle className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    <span>{scenario.dispositionCode}</span>
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
                  {scenario.dispositionSummary[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
