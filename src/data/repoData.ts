import type { Language } from './i18n';

export const REPO_URL = 'https://github.com/Sega757/Vanguard-SRE';
export const REPO_BLOB = `${REPO_URL}/blob/main`;
export const REPO_TREE = `${REPO_URL}/tree/main`;

export const REPO_STACK_STATS = [
  { label: 'TypeScript', percent: 73.1 },
  { label: 'Python', percent: 26.3 },
  { label: 'Other', percent: 0.6 },
] as const;

export interface SecretRow {
  name: string;
  controlStatus: 'PRESENT' | 'OPTIONAL' | 'SHARED HMAC' | 'NOT MOUNTED';
  executionStatus: 'DENIED / ISOLATED' | 'SHARED HMAC' | 'HOST CONFIG';
  scope: Record<Language, string>;
}

export const SECRET_ISOLATION_MATRIX: SecretRow[] = [
  {
    name: 'GEMINI_API_KEY',
    controlStatus: 'PRESENT',
    executionStatus: 'DENIED / ISOLATED',
    scope: {
      en: 'Server-side LLM planning & diagnostic hypotheses only.',
      ru: 'Только для серверного планирования LLM и гипотез диагностики.',
    },
  },
  {
    name: 'Optional LLM Provider Keys',
    controlStatus: 'OPTIONAL',
    executionStatus: 'DENIED / ISOLATED',
    scope: {
      en: 'Multi-LLM routing in control-plane/server/llmRouter.ts.',
      ru: 'Multi-LLM роутинг в control-plane/server/llmRouter.ts.',
    },
  },
  {
    name: 'TELEGRAM_BOT_TOKEN',
    controlStatus: 'PRESENT',
    executionStatus: 'DENIED / ISOLATED',
    scope: {
      en: 'Two-way operator HITL approvals via telegramBridge.ts.',
      ru: 'Двустороннее HITL-подтверждение оператора через telegramBridge.ts.',
    },
  },
  {
    name: 'GITHUB_TOKEN',
    controlStatus: 'PRESENT',
    executionStatus: 'DENIED / ISOLATED',
    scope: {
      en: 'Repository metadata & PR integration in githubBridge.ts.',
      ru: 'Интеграция с репозиторием в githubBridge.ts.',
    },
  },
  {
    name: 'TRANSPONDER_SECRET',
    controlStatus: 'PRESENT',
    executionStatus: 'DENIED / ISOLATED',
    scope: {
      en: 'Control-plane audit chain verification secret.',
      ru: 'Секрет верификации цепочки аудита в Control Plane.',
    },
  },
  {
    name: 'VANGUARD_BRIDGE_HMAC_SECRET',
    controlStatus: 'SHARED HMAC',
    executionStatus: 'SHARED HMAC',
    scope: {
      en: 'Sole shared secret across /ws/bridge. Unset -> fail-closed 4003.',
      ru: 'Единственный общий секрет для /ws/bridge. Без него -> fail-closed 4003.',
    },
  },
  {
    name: 'VANGUARD_WORKSPACE_DIR / INVARIANT_SPEC',
    controlStatus: 'NOT MOUNTED',
    executionStatus: 'HOST CONFIG',
    scope: {
      en: 'Local Linux/WSL2 paths; keep INVARIANT_SPEC outside WORKSPACE_DIR.',
      ru: 'Локальные пути Linux/WSL2; INVARIANT_SPEC хранится вне WORKSPACE_DIR.',
    },
  },
];

export type BridgeScenarioId = 'valid' | 'missingSecret' | 'skew' | 'toctou';

export interface BridgeCheckItem {
  label: Record<Language, string>;
  status: 'PASS' | 'FAIL' | 'SKIPPED';
  detail: Record<Language, string>;
}

export interface BridgeScenario {
  id: BridgeScenarioId;
  dispositionCode: string;
  dispositionBadge: 'VERIFIED' | 'FAIL-CLOSED' | 'WARNING';
  dispositionSummary: Record<Language, string>;
  highlightField: 'signature' | 'timestamp' | 'expectedAnchorHash' | 'secret';
  frame: {
    timestamp: number;
    nonce: string;
    signature: string;
    payload: {
      type: string;
      taskId: string;
      decision: string;
      expectedAnchorHash: string;
      actualHeadHash?: string;
    };
  };
  checks: BridgeCheckItem[];
}

export const BRIDGE_SCENARIOS: Record<BridgeScenarioId, BridgeScenario> = {
  valid: {
    id: 'valid',
    dispositionCode: '200 / ACCEPTED',
    dispositionBadge: 'VERIFIED',
    dispositionSummary: {
      en: 'Canonical JSON verified via constant-time HMAC-SHA256. Nonce recorded in TTL cache and expectedAnchorHash matches HEAD.',
      ru: 'Canonical JSON подтверждён constant-time HMAC-SHA256. Nonce записан в TTL-кэш, expectedAnchorHash совпадает с HEAD.',
    },
    highlightField: 'signature',
    frame: {
      timestamp: 1764523800,
      nonce: '9f4c2b81e7a04d16b3c58e2f1a9047d2',
      signature: 'sha256:6b8e4f91d20a7c3e5f8129ab40c3d7e92a11f4c809e5b7d2c4a183f6e20b9c41',
      payload: {
        type: 'HITL_DECISION',
        taskId: 'sre-task-0419',
        decision: 'APPROVE_EFFECT',
        expectedAnchorHash: 'a94d8f2c1e0b73a5c6d4e2f1890ab3c7d5e4f128',
      },
    },
    checks: [
      {
        label: { en: 'VANGUARD_BRIDGE_HMAC_SECRET loaded', ru: 'Загружен VANGUARD_BRIDGE_HMAC_SECRET' },
        status: 'PASS',
        detail: { en: 'Shared HMAC secret present on both planes', ru: 'Общий HMAC-секрет присутствует на обеих плоскостях' },
      },
      {
        label: { en: 'HMAC-SHA256 constant-time match', ru: 'Constant-time совпадение HMAC-SHA256' },
        status: 'PASS',
        detail: { en: 'Canonical JSON parity verified (TS <-> Python)', ru: 'Паритет Canonical JSON подтверждён (TS <-> Python)' },
      },
      {
        label: { en: 'Timestamp skew <= 30s', ru: 'Расхождение времени <= 30s' },
        status: 'PASS',
        detail: { en: 'Delta: +1.4s within 30s anti-replay window', ru: 'Отклонение: +1.4s в пределах окна 30s' },
      },
      {
        label: { en: 'Nonce uniqueness (TTL cache)', ru: 'Уникальность nonce (TTL-кэш)' },
        status: 'PASS',
        detail: { en: 'Fresh 128-bit nonce stored with TTL eviction', ru: 'Свежий 128-бит nonce сохранён с TTL-очисткой' },
      },
      {
        label: { en: 'TOCTOU git anchor guard', ru: 'Защита TOCTOU (git-якорь)' },
        status: 'PASS',
        detail: { en: 'expectedAnchorHash == current L2 anchor', ru: 'expectedAnchorHash == текущий якорь L2' },
      },
    ],
  },
  missingSecret: {
    id: 'missingSecret',
    dispositionCode: 'CLOSE 4003 (FAIL-CLOSED)',
    dispositionBadge: 'FAIL-CLOSED',
    dispositionSummary: {
      en: 'VANGUARD_BRIDGE_HMAC_SECRET is unset or empty. Bridge startup is blocked and /ws/bridge terminates immediately with WebSocket code 4003.',
      ru: 'Переменная VANGUARD_BRIDGE_HMAC_SECRET не задана. Запуск моста заблокирован, /ws/bridge немедленно закрывается с кодом 4003.',
    },
    highlightField: 'secret',
    frame: {
      timestamp: 1764523805,
      nonce: '1c7d8a3f2b5e4091a8d6c2f0e3b7194a',
      signature: '<UNABLE_TO_VERIFY: SECRET_MISSING>',
      payload: {
        type: 'TASK_DISPATCH',
        taskId: 'sre-task-0420',
        decision: 'EXECUTE_STEP',
        expectedAnchorHash: 'a94d8f2c1e0b73a5c6d4e2f1890ab3c7d5e4f128',
      },
    },
    checks: [
      {
        label: { en: 'VANGUARD_BRIDGE_HMAC_SECRET loaded', ru: 'Загружен VANGUARD_BRIDGE_HMAC_SECRET' },
        status: 'FAIL',
        detail: { en: 'Missing secret -> immediate fail-closed close(4003)', ru: 'Секрет отсутствует -> мгновенное закрытие close(4003)' },
      },
      {
        label: { en: 'HMAC-SHA256 constant-time match', ru: 'Constant-time совпадение HMAC-SHA256' },
        status: 'SKIPPED',
        detail: { en: 'Never falls back to unsigned mode', ru: 'Переход в неподписанный режим запрещён' },
      },
      {
        label: { en: 'Timestamp skew <= 30s', ru: 'Расхождение времени <= 30s' },
        status: 'SKIPPED',
        detail: { en: 'Halted before frame processing', ru: 'Остановлено до обработки фрейма' },
      },
      {
        label: { en: 'Nonce uniqueness (TTL cache)', ru: 'Уникальность nonce (TTL-кэш)' },
        status: 'SKIPPED',
        detail: { en: 'Halted before frame processing', ru: 'Остановлено до обработки фрейма' },
      },
      {
        label: { en: 'TOCTOU git anchor guard', ru: 'Защита TOCTOU (git-якорь)' },
        status: 'SKIPPED',
        detail: { en: 'Execution Plane never receives payload', ru: 'Execution Plane не получает полезную нагрузку' },
      },
    ],
  },
  skew: {
    id: 'skew',
    dispositionCode: 'REJECTED (ANTI-REPLAY)',
    dispositionBadge: 'FAIL-CLOSED',
    dispositionSummary: {
      en: 'Frame timestamp deviates by 47s (> 30s window). Rejected to defeat delayed replay attacks even though the HMAC signature is valid.',
      ru: 'Метка времени фрейма отклоняется на 47s (> окна 30s). Фрейм отклонён для предотвращения replay-атак даже при валидной подписи HMAC.',
    },
    highlightField: 'timestamp',
    frame: {
      timestamp: 1764523753,
      nonce: '7a2e9c40d18b4f62a5e3c190b7d42e81',
      signature: 'sha256:9d4a21c8e7f305b6a1c92e4d80f7b3a5c6e19d48b2f0a7e3c5d8194b6a0e2f7c',
      payload: {
        type: 'TASK_DISPATCH',
        taskId: 'sre-task-0418',
        decision: 'EXECUTE_STEP',
        expectedAnchorHash: 'a94d8f2c1e0b73a5c6d4e2f1890ab3c7d5e4f128',
      },
    },
    checks: [
      {
        label: { en: 'VANGUARD_BRIDGE_HMAC_SECRET loaded', ru: 'Загружен VANGUARD_BRIDGE_HMAC_SECRET' },
        status: 'PASS',
        detail: { en: 'Shared HMAC secret present', ru: 'Общий HMAC-секрет загружен' },
      },
      {
        label: { en: 'HMAC-SHA256 constant-time match', ru: 'Constant-time совпадение HMAC-SHA256' },
        status: 'PASS',
        detail: { en: 'Signature authentic, checking freshness next', ru: 'Подпись подлинна, выполняется проверка свежести' },
      },
      {
        label: { en: 'Timestamp skew <= 30s', ru: 'Расхождение времени <= 30s' },
        status: 'FAIL',
        detail: { en: 'Delta: -47.0s exceeds strict 30s skew limit', ru: 'Отклонение: -47.0s превышает лимит 30s' },
      },
      {
        label: { en: 'Nonce uniqueness (TTL cache)', ru: 'Уникальность nonce (TTL-кэш)' },
        status: 'SKIPPED',
        detail: { en: 'Frame dropped as stale replay candidate', ru: 'Фрейм отброшен как устаревший replay' },
      },
      {
        label: { en: 'TOCTOU git anchor guard', ru: 'Защита TOCTOU (git-якорь)' },
        status: 'SKIPPED',
        detail: { en: 'No state transition permitted', ru: 'Изменение состояния запрещено' },
      },
    ],
  },
  toctou: {
    id: 'toctou',
    dispositionCode: 'REJECTED (TOCTOU GUARD)',
    dispositionBadge: 'WARNING',
    dispositionSummary: {
      en: 'Operator HITL approval references stale git anchor expectedAnchorHash. Workspace state drifted since review — effect aborted cleanly.',
      ru: 'HITL-подтверждение ссылается на устаревший git-якорь expectedAnchorHash. Состояние workspace изменилось с момента проверки — эффект отклонён.',
    },
    highlightField: 'expectedAnchorHash',
    frame: {
      timestamp: 1764523802,
      nonce: '4b8f1d2c9e6a4730b2d5c8f1a3e9067c',
      signature: 'sha256:3c7e9a1b4f2d8056e9a1c3f7b4d2e809a5c1f3b7d9e2a4c6f801b3d5e7a9c2f4',
      payload: {
        type: 'HITL_DECISION',
        taskId: 'sre-task-0419',
        decision: 'APPROVE_EFFECT',
        expectedAnchorHash: 'a94d8f2c1e0b73a5c6d4e2f1890ab3c7d5e4f128',
        actualHeadHash: 'f02c7e91b4a68d30e5c1f9a2b7d483e6c0a19f52',
      },
    },
    checks: [
      {
        label: { en: 'VANGUARD_BRIDGE_HMAC_SECRET loaded', ru: 'Загружен VANGUARD_BRIDGE_HMAC_SECRET' },
        status: 'PASS',
        detail: { en: 'Shared HMAC secret present', ru: 'Общий HMAC-секрет загружен' },
      },
      {
        label: { en: 'HMAC-SHA256 constant-time match', ru: 'Constant-time совпадение HMAC-SHA256' },
        status: 'PASS',
        detail: { en: 'Cryptographic signature valid', ru: 'Криптографическая подпись валидна' },
      },
      {
        label: { en: 'Timestamp skew <= 30s', ru: 'Расхождение времени <= 30s' },
        status: 'PASS',
        detail: { en: 'Delta: +2.0s within 30s window', ru: 'Отклонение: +2.0s в пределах окна 30s' },
      },
      {
        label: { en: 'Nonce uniqueness (TTL cache)', ru: 'Уникальность nonce (TTL-кэш)' },
        status: 'PASS',
        detail: { en: 'Fresh nonce accepted', ru: 'Уникальный nonce принят' },
      },
      {
        label: { en: 'TOCTOU git anchor guard', ru: 'Защита TOCTOU (git-якорь)' },
        status: 'FAIL',
        detail: { en: 'expectedAnchorHash != current HEAD (a94d8f2c != f02c7e91)', ru: 'expectedAnchorHash != текущий HEAD (a94d8f2c != f02c7e91)' },
      },
    ],
  },
};

export interface RepoModule {
  id: string;
  path: string;
  label: string;
  group: 'control-plane' | 'execution-plane' | 'docs' | 'root';
  isDir?: boolean;
  plane: Record<Language, string>;
  layer: string;
  runtime: string;
  githubUrl: string;
  summary: Record<Language, string>;
  mechanisms: Record<Language, string[]>;
  relatedIds: string[];
}

export const REPO_MODULES: RepoModule[] = [
  {
    id: 'cp-server-ts',
    path: 'control-plane/server.ts',
    label: 'server.ts',
    group: 'control-plane',
    plane: { en: 'Control Plane', ru: 'Control Plane' },
    layer: 'Bridge Gateway (/ws/bridge)',
    runtime: 'TypeScript / Node.js 22+',
    githubUrl: `${REPO_BLOB}/control-plane/server.ts`,
    summary: {
      en: 'HTTP and WebSocket entry point hosting the fail-closed /ws/bridge HMAC-SHA256 gateway and API routes for the operator console.',
      ru: 'HTTP/WS точка входа и fail-closed HMAC-шлюз /ws/bridge, обслуживающий API консоли оператора.',
    },
    mechanisms: {
      en: [
        'Enforces VANGUARD_BRIDGE_HMAC_SECRET presence on startup; closes unauthorized sockets with 4003',
        'Coordinates signed TASK_DISPATCH and non-blocking EMERGENCY_ABORT frames',
        'Bridges WebSocket telemetry to React operator dashboard',
      ],
      ru: [
        'Проверяет наличие VANGUARD_BRIDGE_HMAC_SECRET при запуске; закрывает неавторизованные сокеты с кодом 4003',
        'Координирует отправку подписанных TASK_DISPATCH и неблокирующих EMERGENCY_ABORT',
        'Транслирует телеметрию моста в React-консоль оператора',
      ],
    },
    relatedIds: ['cp-server-dir', 'ep-bridge-agent', 'verify-parity'],
  },
  {
    id: 'cp-server-dir',
    path: 'control-plane/server/',
    label: 'server/',
    group: 'control-plane',
    isDir: true,
    plane: { en: 'Control Plane', ru: 'Control Plane' },
    layer: 'Planning, Protocol & Auth',
    runtime: 'TypeScript / Zod',
    githubUrl: `${REPO_TREE}/control-plane/server`,
    summary: {
      en: 'Core Control Plane modules: sreEngine.ts, protocolSchema.ts, llmRouter.ts, totp.ts, telegramBridge.ts, and githubBridge.ts.',
      ru: 'Ключевые модули Control Plane: sreEngine.ts, protocolSchema.ts, llmRouter.ts, totp.ts, telegramBridge.ts и githubBridge.ts.',
    },
    mechanisms: {
      en: [
        'protocolSchema.ts: Canonical JSON serializer & Zod schemas matching Python byte-for-byte',
        'llmRouter.ts: Multi-LLM routing with schema-validated patch hypotheses',
        'totp.ts: RFC 6238 TOTP 2FA verification for privileged operator actions',
        'telegramBridge.ts & githubBridge.ts: Two-way Telegram HITL approvals & GitHub integration',
      ],
      ru: [
        'protocolSchema.ts: Canonical JSON сериализатор и Zod-схемы с побайтовым паритетом Python',
        'llmRouter.ts: Multi-LLM роутинг с валидацией гипотез патчей по схеме',
        'totp.ts: RFC 6238 TOTP 2FA верификация для привилегированных операций',
        'telegramBridge.ts и githubBridge.ts: двусторонний Telegram HITL и интеграция с GitHub',
      ],
    },
    relatedIds: ['cp-server-ts', 'cp-firestore-rules', 'verify-parity'],
  },
  {
    id: 'cp-src-dir',
    path: 'control-plane/src/',
    label: 'src/',
    group: 'control-plane',
    isDir: true,
    plane: { en: 'Control Plane', ru: 'Control Plane' },
    layer: 'Operator Console UI',
    runtime: 'React / Vite / TypeScript',
    githubUrl: `${REPO_TREE}/control-plane/src`,
    summary: {
      en: 'React/Vite operator console providing DAG visualization, HITL approval workflows, audit inspection, and emergency abort controls.',
      ru: 'React/Vite консоль оператора с визуализацией DAG-графа, HITL-подтверждениями, проверкой аудита и кнопкой экстренной отмены.',
    },
    mechanisms: {
      en: [
        'Visualizes SRE task DAG state transitions and cycle detection signals',
        'Renders operator HITL approval prompts bound to expectedAnchorHash',
        'Supports MOCK_DEMO, AI_SANDBOX, and LIVE_BRIDGE operational modes',
      ],
      ru: [
        'Визуализирует переходы состояний DAG-графа задач и сигналы детектора циклов',
        'Отображает HITL-запросы оператора с привязкой к expectedAnchorHash',
        'Поддерживает режимы MOCK_DEMO, AI_SANDBOX и LIVE_BRIDGE',
      ],
    },
    relatedIds: ['cp-server-ts', 'cp-server-dir'],
  },
  {
    id: 'cp-firestore-rules',
    path: 'control-plane/firestore.rules',
    label: 'firestore.rules',
    group: 'control-plane',
    plane: { en: 'Control Plane', ru: 'Control Plane' },
    layer: 'RBAC & Append-Only Audit',
    runtime: 'Firebase Security Rules',
    githubUrl: `${REPO_BLOB}/control-plane/firestore.rules`,
    summary: {
      en: 'Firestore security rules enforcing append-only auditLogs, owner-only 2FA TOTP secrets, and strict role-based access control.',
      ru: 'Правила безопасности Firestore: append-only auditLogs, доступ к 2FA-секретам только для владельца и строгий RBAC.',
    },
    mechanisms: {
      en: [
        'auditLogs collection is strictly append-only (updates and deletes denied)',
        'Owner-only read/write isolation for RFC 6238 TOTP 2FA secret documents',
        'Role-based access control separating viewers and authorized SRE operators',
      ],
      ru: [
        'Коллекция auditLogs строго append-only (изменение и удаление запрещены)',
        'Изоляция секретов 2FA (RFC 6238 TOTP) с доступом только для владельца',
        'RBAC-разграничение прав между наблюдателями и операторами SRE',
      ],
    },
    relatedIds: ['cp-server-dir', 'docs-security'],
  },
  {
    id: 'ep-bridge-agent',
    path: 'execution-plane/vanguard_bridge_agent.py',
    label: 'vanguard_bridge_agent.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'Bridge Client (Protocol v2.1)',
    runtime: 'Python 3.10+ / websockets',
    githubUrl: `${REPO_BLOB}/execution-plane/vanguard_bridge_agent.py`,
    summary: {
      en: 'Fail-closed WebSocket client connecting the Linux/WSL2 host to /ws/bridge using Protocol v2.1 HMAC-SHA256 and background worker threads.',
      ru: 'Защищённый WebSocket-клиент (protocol v2.1, fail-closed), подключающий Linux/WSL2 хост к /ws/bridge с выполнением задач в фоновых потоках.',
    },
    mechanisms: {
      en: [
        'Refuses to start if VANGUARD_BRIDGE_HMAC_SECRET is missing',
        'Validates 30s timestamp skew, TTL nonce cache, and Canonical JSON HMAC',
        'Runs tasks in worker threads so EMERGENCY_ABORT preempts without blocking',
      ],
      ru: [
        'Блокирует запуск при отсутствии VANGUARD_BRIDGE_HMAC_SECRET',
        'Проверяет окно времени 30s, TTL-кэш nonce и HMAC по Canonical JSON',
        'Выполняет задачи в фоновых потоках, сохраняя мгновенную обработку EMERGENCY_ABORT',
      ],
    },
    relatedIds: ['ep-bridge-adapter', 'cp-server-ts', 'verify-parity'],
  },
  {
    id: 'ep-bridge-adapter',
    path: 'execution-plane/bridge_adapter.py',
    label: 'bridge_adapter.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'BridgeCoreAdapter',
    runtime: 'Python 3.10+',
    githubUrl: `${REPO_BLOB}/execution-plane/bridge_adapter.py`,
    summary: {
      en: 'Adapter linking verified /ws/bridge protocol messages to Arbiter, EffectLedger, and Transponder.',
      ru: 'Адаптер, связывающий проверенные сообщения /ws/bridge с Arbiter, EffectLedger и Transponder.',
    },
    mechanisms: {
      en: [
        'Translates TASK_DISPATCH and HITL_DECISION payloads into deterministic engine calls',
        'Propagates expectedAnchorHash checks into EffectLedger approval hooks',
        'Streams structured execution and rollback telemetry back to Control Plane',
      ],
      ru: [
        'Преобразует TASK_DISPATCH и HITL_DECISION в детерминированные вызовы ядра',
        'Передаёт проверку expectedAnchorHash в хуки подтверждения EffectLedger',
        'Передаёт структурированные события исполнения и отката обратно в Control Plane',
      ],
    },
    relatedIds: ['ep-bridge-agent', 'ep-arbiter', 'ep-effects', 'ep-transponder'],
  },
  {
    id: 'ep-arbiter',
    path: 'execution-plane/arbiter.py',
    label: 'arbiter.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'Orchestrator (L2 / L3 / L4)',
    runtime: 'Python 3.10+',
    githubUrl: `${REPO_BLOB}/execution-plane/arbiter.py`,
    summary: {
      en: 'Deterministic step lifecycle engine handling AST patch fingerprinting, verifier gating, and coordinated 3-layer state rollback.',
      ru: 'Детерминированный цикл шагов: AST-фингерпринтинг патчей, шлюз верификации и оркестрация 3-слойного отката.',
    },
    mechanisms: {
      en: [
        'Fingerprints candidate code patches via AST to detect redundant or cyclic mutations',
        'Enforces ExternalVerifier pass before allowing step commitment',
        'Orchestrates 3-layer rollback across WorkspaceManager (L2/L4) and EffectLedger (L3)',
      ],
      ru: [
        'Вычисляет AST-фингерпринт патчей для обнаружения повторных или циклических правок',
        'Требует прохождения ExternalVerifier перед фиксацией шага',
        'Координирует 3-слойный откат через WorkspaceManager (L2/L4) и EffectLedger (L3)',
      ],
    },
    relatedIds: ['ep-verifier', 'ep-workspace', 'ep-effects', 'ep-audit'],
  },
  {
    id: 'ep-transponder',
    path: 'execution-plane/transponder.py',
    label: 'transponder.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'WAL Schema 1.1 (HMAC Chain)',
    runtime: 'Python 3.10+ / fcntl',
    githubUrl: `${REPO_BLOB}/execution-plane/transponder.py`,
    summary: {
      en: 'Single-writer HMAC-chained write-ahead log (schema 1.1) with external anchor binding and crash-safe locking.',
      ru: 'Single-writer HMAC-цепочка WAL (schema 1.1) с внешним якорем и защитой от обрыва записи.',
    },
    mechanisms: {
      en: [
        'Single-writer file lock via Linux fcntl to prevent concurrent WAL corruption',
        'Cryptographic HMAC chain across sequential WAL records (schema 1.1)',
        'External anchor binding verifiable independently by Control Plane',
      ],
      ru: [
        'Блокировка single-writer через Linux fcntl предотвращает повреждение WAL',
        'Криптографическая HMAC-цепочка последовательных записей WAL (schema 1.1)',
        'Привязка внешнего якоря с возможностью независимой проверки в Control Plane',
      ],
    },
    relatedIds: ['ep-blobstore', 'ep-tests', 'docs-security'],
  },
  {
    id: 'ep-verifier',
    path: 'execution-plane/verifier.py',
    label: 'verifier.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'Isolated ExternalVerifier',
    runtime: 'Python 3.10+ / os.waitid',
    githubUrl: `${REPO_BLOB}/execution-plane/verifier.py`,
    summary: {
      en: 'Two-process isolated ExternalVerifier with baseline calibration to evaluate invariant checks deterministically.',
      ru: 'Двухпроцессный изолированный ExternalVerifier с базовой калибровкой для детерминированной проверки инвариантов.',
    },
    mechanisms: {
      en: [
        'Separates verification runner across two isolated OS processes',
        'Performs baseline calibration before judging candidate patches',
        'Reads invariants from VANGUARD_INVARIANT_SPEC outside workspace directory',
      ],
      ru: [
        'Запускает проверку в двух изолированных системных процессах',
        'Выполняет базовую калибровку до оценки кандидатных патчей',
        'Читает инварианты из VANGUARD_INVARIANT_SPEC вне рабочей директории',
      ],
    },
    relatedIds: ['ep-arbiter', 'ep-workspace', 'docs-security'],
  },
  {
    id: 'ep-workspace',
    path: 'execution-plane/workspace.py',
    label: 'workspace.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'L2 Git Anchor + L4 /proc Isolation',
    runtime: 'Python 3.10+ / git / /proc / os.killpg',
    githubUrl: `${REPO_BLOB}/execution-plane/workspace.py`,
    summary: {
      en: 'WorkspaceManager providing L2 git state anchoring/restoration and L4 process group isolation via Linux /proc and os.killpg.',
      ru: 'WorkspaceManager: Git-якорение (L2) и изоляция/завершение групп процессов через /proc и os.killpg (L4).',
    },
    mechanisms: {
      en: [
        'L2: Anchors verified git commits and restores clean workspace state on failure or abort',
        'L4: Tracks child process groups via /proc and terminates stray trees with os.killpg',
        'Supplies current anchor hash for TOCTOU validation on HITL decisions',
      ],
      ru: [
        'L2: Фиксирует верифицированные git-якоря и откатывает workspace при сбое или отмене',
        'L4: Отслеживает группы процессов через /proc и завершает их через os.killpg',
        'Предоставляет актуальный хэш якоря для TOCTOU-проверки решений HITL',
      ],
    },
    relatedIds: ['ep-arbiter', 'ep-effects', 'ep-tests'],
  },
  {
    id: 'ep-effects',
    path: 'execution-plane/effects.py',
    label: 'effects.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'L3 EffectLedger + HITL Hook',
    runtime: 'Python 3.10+',
    githubUrl: `${REPO_BLOB}/execution-plane/effects.py`,
    summary: {
      en: 'Idempotent EffectLedger (L3) governing side-effect registration, compensation, and operator HITL approval gating.',
      ru: 'Идемпотентный EffectLedger (L3) с регистрацией побочных эффектов, компенсацией и хуком HITL-подтверждения.',
    },
    mechanisms: {
      en: [
        'Idempotency keys prevent duplicate side effects across retries or crashes',
        'Blocking HITL approval hook immediately cancellable by EMERGENCY_ABORT',
        'Integrates with Arbiter L3 rollback layer to revert recorded effects',
      ],
      ru: [
        'Ключи идемпотентности исключают повторное применение эффектов после сбоев',
        'Хук HITL-подтверждения мгновенно отменяется при EMERGENCY_ABORT',
        'Взаимодействует с Arbiter на слое L3 для отката зарегистрированных эффектов',
      ],
    },
    relatedIds: ['ep-arbiter', 'ep-bridge-adapter', 'ep-workspace'],
  },
  {
    id: 'ep-blobstore',
    path: 'execution-plane/blobstore.py',
    label: 'blobstore.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'CAS (SHA-256 Storage)',
    runtime: 'Python 3.10+',
    githubUrl: `${REPO_BLOB}/execution-plane/blobstore.py`,
    summary: {
      en: 'Atomic SHA-256 Content-Addressable Storage (CAS) preserving immutable artifacts, patches, and verification snapshots.',
      ru: 'Атомарное SHA-256 Content-Addressable Storage (CAS) для неизменяемых артефактов, патчей и снимков верификации.',
    },
    mechanisms: {
      en: [
        'Content addressed strictly by SHA-256 digest',
        'Atomic write-and-rename semantics survive sudden SIGKILL power cuts',
        'Immutable storage backing Transponder WAL references',
      ],
      ru: [
        'Адресация контента строго по SHA-256 дайджесту',
        'Атомарная запись и переименование устойчивы к внезапному SIGKILL',
        'Неизменяемое хранилище для ссылок из WAL Transponder',
      ],
    },
    relatedIds: ['ep-transponder', 'ep-tests'],
  },
  {
    id: 'ep-audit',
    path: 'execution-plane/audit.py',
    label: 'audit.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'DAG Tracker & Cycle Detector',
    runtime: 'Python 3.10+',
    githubUrl: `${REPO_BLOB}/execution-plane/audit.py`,
    summary: {
      en: 'Execution DAG state tracker and cycle detector preventing infinite remediation loops.',
      ru: 'Трекер состояний DAG-графа и детектор циклов, предотвращающий бесконечные петли исправлений.',
    },
    mechanisms: {
      en: [
        'Tracks directed acyclic state transitions across remediation steps',
        'Detects repeated AST/state cycles and halts execution fail-closed',
        'Produces deterministic trace artifacts for audit verification',
      ],
      ru: [
        'Отслеживает переходы DAG-состояний на каждом шаге исправления',
        'Обнаруживает повторяющиеся AST/state циклы и останавливает цикл по fail-closed',
        'Формирует детерминированный след для проверки аудита',
      ],
    },
    relatedIds: ['ep-arbiter', 'ep-transponder'],
  },
  {
    id: 'ep-tests',
    path: 'execution-plane/tests/test_sre.py',
    label: 'tests/test_sre.py',
    group: 'execution-plane',
    plane: { en: 'Execution Plane', ru: 'Execution Plane' },
    layer: 'Crash-Tolerance Suite (500× SIGKILL)',
    runtime: 'Python unittest / fork+SIGKILL',
    githubUrl: `${REPO_BLOB}/execution-plane/tests/test_sre.py`,
    summary: {
      en: 'Automated crash-tolerance and integrity test suite executing 500 cycles of fork+SIGKILL to verify WAL, CAS, and rollback durability.',
      ru: 'Набор тестов отказоустойчивости и целостности: 500 циклов fork+SIGKILL для проверки WAL, CAS и отката.',
    },
    mechanisms: {
      en: [
        'Runs 500 deterministic fork+SIGKILL crash injection cycles',
        'Verifies zero WAL corruption, atomic BlobStore integrity, and clean git rollback',
        'Invoked via python3 -m unittest -v tests.test_sre or make verify',
      ],
      ru: [
        'Выполняет 500 циклов принудительного завершения fork+SIGKILL',
        'Проверяет целостность WAL, атомарность BlobStore и чистый откат git',
        'Запускается через python3 -m unittest -v tests.test_sre или make verify',
      ],
    },
    relatedIds: ['ep-transponder', 'ep-workspace', 'ep-blobstore', 'makefile'],
  },
  {
    id: 'docs-security',
    path: 'docs/security_spec.md',
    label: 'security_spec.md',
    group: 'docs',
    plane: { en: 'Documentation', ru: 'Документация' },
    layer: 'Threat Model & Crypto Spec',
    runtime: 'Markdown Specification',
    githubUrl: `${REPO_BLOB}/docs/security_spec.md`,
    summary: {
      en: 'Authoritative threat model, cryptographic guarantees, Firestore RBAC rules, SSRF filters, and ephemeral secret handling guidelines.',
      ru: 'Детальная модель угроз, криптографические гарантии, Firestore RBAC, SSRF-фильтры и регламент эфемерных секретов.',
    },
    mechanisms: {
      en: [
        'Documents Zero-Trust trust boundaries and MVP host UID scope',
        'Specifies Bridge v2.1 HMAC-SHA256, Canonical JSON, and WAL schema 1.1',
        'Covers SSRF mitigations and isolation of VANGUARD_INVARIANT_SPEC',
      ],
      ru: [
        'Описывает границы доверия Zero-Trust и текущий охват MVP под host UID',
        'Специфицирует Bridge v2.1 HMAC-SHA256, Canonical JSON и WAL schema 1.1',
        'Описывает защиту от SSRF и изоляцию VANGUARD_INVARIANT_SPEC',
      ],
    },
    relatedIds: ['cp-firestore-rules', 'ep-transponder', 'verify-parity'],
  },
  {
    id: 'verify-parity',
    path: 'verify_parity.py',
    label: 'verify_parity.py',
    group: 'root',
    plane: { en: 'Cross-Plane Verification', ru: 'Кросс-плоскостная проверка' },
    layer: 'TS ↔ Python Parity Test',
    runtime: 'Python 3.10+ & Node.js 22+',
    githubUrl: `${REPO_BLOB}/verify_parity.py`,
    summary: {
      en: 'Cross-language verification script proving byte-for-byte HMAC-SHA256 and Canonical JSON parity between TypeScript and Python.',
      ru: 'Кросс-языковой тест паритета HMAC-SHA256 и Canonical JSON между TypeScript и Python.',
    },
    mechanisms: {
      en: [
        'Compares canonical serialization output of protocolSchema.ts and vanguard_bridge_agent.py',
        'Validates identical HMAC-SHA256 digests across edge-case JSON structures',
        'Part of the unified make verify gate',
      ],
      ru: [
        'Сравнивает каноническую сериализацию protocolSchema.ts и vanguard_bridge_agent.py',
        'Проверяет идентичность дайджестов HMAC-SHA256 на сложных JSON-структурах',
        'Входит в единую цель проверки make verify',
      ],
    },
    relatedIds: ['cp-server-dir', 'ep-bridge-agent', 'makefile'],
  },
  {
    id: 'makefile',
    path: 'Makefile',
    label: 'Makefile',
    group: 'root',
    plane: { en: 'Repository Root', ru: 'Корень репозитория' },
    layer: 'Unified Build & Verify (make verify)',
    runtime: 'GNU Make (Linux / WSL2)',
    githubUrl: `${REPO_BLOB}/Makefile`,
    summary: {
      en: 'Unified targets for linting, TypeScript production builds, cross-language parity verification, and 500-cycle crash-tolerance tests.',
      ru: 'Единые цели сборки, линтинга, кросс-языкового паритета и запуска тестов отказоустойчивости (make verify).',
    },
    mechanisms: {
      en: [
        'make verify runs Control Plane lint/build, verify_parity.py, and test_sre.py sequentially',
        'Standardizes developer and CI verification workflows on Linux / WSL2',
      ],
      ru: [
        'make verify последовательно запускает lint/build Control Plane, verify_parity.py и test_sre.py',
        'Стандартизирует локальный и CI-конвейер проверки на Linux / WSL2',
      ],
    },
    relatedIds: ['verify-parity', 'ep-tests', 'cp-server-ts'],
  },
];

export type ExecutionModeId = 'MOCK_DEMO' | 'AI_SANDBOX' | 'LIVE_BRIDGE';

export interface ExecutionModeSpec {
  id: ExecutionModeId;
  dryRun: boolean;
  llmCalls: Record<Language, string>;
  hostAccess: Record<Language, string>;
  mutationRisk: {
    level: 'NONE' | 'READ_ONLY' | 'CONTROLLED';
    label: Record<Language, string>;
  };
  scenario: Record<Language, string>;
  pipeline: {
    llmRouter: 'BYPASSED' | 'ACTIVE';
    wsBridge: 'BYPASSED' | 'ACTIVE';
    hostFs: 'BYPASSED' | 'READ_ONLY' | 'ACTIVE';
    rollback: 'SIMULATED' | 'ARMED';
  };
}

export const EXECUTION_MODES: ExecutionModeSpec[] = [
  {
    id: 'MOCK_DEMO',
    dryRun: true,
    llmCalls: {
      en: 'None',
      ru: 'Нет',
    },
    hostAccess: {
      en: 'None (dryRun: true)',
      ru: 'Нет (dryRun: true)',
    },
    mutationRisk: {
      level: 'NONE',
      label: { en: 'Zero Host Mutation', ru: 'Без мутаций хоста' },
    },
    scenario: {
      en: 'Offline operator UI verification, rollback drills, and HITL approval walkthroughs without external APIs or host access.',
      ru: 'Офлайн-проверка UI, тренировки откатов и прогон HITL-подтверждений без внешних API и доступа к хосту.',
    },
    pipeline: {
      llmRouter: 'BYPASSED',
      wsBridge: 'BYPASSED',
      hostFs: 'BYPASSED',
      rollback: 'SIMULATED',
    },
  },
  {
    id: 'AI_SANDBOX',
    dryRun: true,
    llmCalls: {
      en: 'Real server-side LLM router (Zod-validated)',
      ru: 'Реальный серверный LLM-роутер (Zod-валидация)',
    },
    hostAccess: {
      en: 'Read-only (dryRun: true)',
      ru: 'Только чтение (dryRun: true)',
    },
    mutationRisk: {
      level: 'READ_ONLY',
      label: { en: 'Read-Only Planning', ru: 'Только чтение' },
    },
    scenario: {
      en: 'SRE task decomposition into DAGs, patch hypotheses, and risk evaluation without modifying any files on disk.',
      ru: 'Декомпозиция SRE-задач в DAG, генерация гипотез патчей и оценка рисков без изменения файлов.',
    },
    pipeline: {
      llmRouter: 'ACTIVE',
      wsBridge: 'BYPASSED',
      hostFs: 'READ_ONLY',
      rollback: 'SIMULATED',
    },
  },
  {
    id: 'LIVE_BRIDGE',
    dryRun: false,
    llmCalls: {
      en: 'Optional planner + signed TASK_DISPATCH',
      ru: 'Опциональный планировщик + подписанный TASK_DISPATCH',
    },
    hostAccess: {
      en: 'Local Linux/WSL2 workspace via vanguard_bridge_agent.py',
      ru: 'Локальный Linux/WSL2 workspace через vanguard_bridge_agent.py',
    },
    mutationRisk: {
      level: 'CONTROLLED',
      label: { en: 'HITL + 3-Layer Rollback', ru: 'HITL + 3-слойный откат' },
    },
    scenario: {
      en: 'Full deterministic execution, two-process isolated verification, operator HITL gates, and 3-layer git/process rollback.',
      ru: 'Полное детерминированное исполнение, изолированная верификация, HITL-гейты и 3-слойный откат git/процессов.',
    },
    pipeline: {
      llmRouter: 'ACTIVE',
      wsBridge: 'ACTIVE',
      hostFs: 'ACTIVE',
      rollback: 'ARMED',
    },
  },
];

export type QuickStartTabId = 'control' | 'execution' | 'verify';

export const QUICK_START_COMMANDS: Record<QuickStartTabId, string> = {
  control: `cd control-plane
cp .env.example .env
# Set VANGUARD_BRIDGE_HMAC_SECRET (and optionally GEMINI_API_KEY)
npm install
npm run dev`,
  execution: `cd execution-plane
cp .env.example .env
# Set the exact same VANGUARD_BRIDGE_HMAC_SECRET
pip install websockets
set -a && source .env && set +a
python3 vanguard_bridge_agent.py`,
  verify: `# 1. Control Plane static type check & production bundle
cd control-plane && npm run lint && npm run build && cd ..

# 2. Cross-language Protocol v2.1 HMAC-SHA256 & Canonical JSON parity (TS <-> Python)
python3 verify_parity.py

# 3. Execution Plane crash-tolerance & rollback test suite (500 cycles)
cd execution-plane && python3 -m unittest -v tests.test_sre

# Or unified target (Linux / WSL2):
make verify`,
};
