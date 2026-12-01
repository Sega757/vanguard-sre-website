import type { Language } from './i18n';
import { REPO_BLOB, REPO_TREE, REPO_URL } from './repoData';

export interface KnowledgeLink {
  label: string;
  url: string;
}

export interface LocalAssistantReply {
  text: string;
  links: KnowledgeLink[];
}

interface KnowledgeTopic {
  id: string;
  keywords: string[];
  answer: Record<Language, string>;
  links: KnowledgeLink[];
}

const TOPICS: KnowledgeTopic[] = [
  {
    id: 'zero-trust-secrets',
    keywords: [
      'zero-trust',
      'zero trust',
      'secret',
      'secrets',
      'isolation',
      'isolated',
      'env',
      'gemini_api_key',
      'telegram',
      'github_token',
      'firebase',
      'transponder_secret',
      'секрет',
      'секреты',
      'изоляц',
      'ключ',
      'ключи',
      'границ',
    ],
    answer: {
      en: `Vanguard SRE enforces a hard Zero-Trust boundary between control-plane/ (TypeScript/Node.js/React) and execution-plane/ (Python 3.10+/Linux/WSL2):

• control-plane/ holds sensitive integration secrets: GEMINI_API_KEY, optional LLM provider keys, TELEGRAM_BOT_TOKEN, GITHUB_TOKEN, TRANSPONDER_SECRET, and VANGUARD_BRIDGE_HMAC_SECRET.
• execution-plane/ receives ONLY VANGUARD_BRIDGE_HMAC_SECRET and local workspace paths (VANGUARD_WORKSPACE_DIR, VANGUARD_INVARIANT_SPEC). It has zero access to LLM keys, Telegram, GitHub, or Firebase credentials.
• Operational rule: keep control-plane/.env strictly isolated from the Execution Plane host/container, and store VANGUARD_INVARIANT_SPEC outside VANGUARD_WORKSPACE_DIR.`,
      ru: `Vanguard SRE обеспечивает жёсткую Zero-Trust границу между control-plane/ (TypeScript/Node.js/React) и execution-plane/ (Python 3.10+/Linux/WSL2):

• control-plane/ хранит секреты интеграций: GEMINI_API_KEY, опциональные ключи LLM, TELEGRAM_BOT_TOKEN, GITHUB_TOKEN, TRANSPONDER_SECRET и VANGUARD_BRIDGE_HMAC_SECRET.
• execution-plane/ получает исключительно VANGUARD_BRIDGE_HMAC_SECRET и локальную конфигурацию workspace — нулевой доступ к ключам LLM, Telegram, GitHub или Firebase.
• Правило эксплуатации: строго изолируйте control-plane/.env от хоста/контейнера Execution Plane и храните VANGUARD_INVARIANT_SPEC вне VANGUARD_WORKSPACE_DIR.`,
    },
    links: [
      { label: 'docs/security_spec.md', url: `${REPO_BLOB}/docs/security_spec.md` },
      { label: 'control-plane/server.ts', url: `${REPO_BLOB}/control-plane/server.ts` },
      { label: 'execution-plane/vanguard_bridge_agent.py', url: `${REPO_BLOB}/execution-plane/vanguard_bridge_agent.py` },
    ],
  },
  {
    id: 'emergency-abort',
    keywords: [
      'emergency_abort',
      'emergency',
      'abort',
      'cancel',
      'killpg',
      'worker',
      'non-blocking',
      'proc',
      'экстрен',
      'отмен',
      'прерыв',
      'процесс',
    ],
    answer: {
      en: `EMERGENCY_ABORT is designed to be non-blocking end-to-end:

1. Background worker threads: vanguard_bridge_agent.py executes tasks off the WebSocket event loop, so an incoming EMERGENCY_ABORT frame is processed immediately.
2. HITL cancellation: any pending operator approval hooks inside EffectLedger (execution-plane/effects.py) are cancelled immediately before side effects commit.
3. Process group termination (L4): WorkspaceManager (execution-plane/workspace.py) inspects /proc and kills background process groups via os.killpg.
4. Git anchor recovery (L2): WorkspaceManager restores the workspace to the last verified git anchor and records the abort in the Transponder WAL.`,
      ru: `Механизм EMERGENCY_ABORT спроектирован полностью неблокируемым:

1. Фоновые worker-потоки: vanguard_bridge_agent.py исполняет задачи вне цикла событий WebSocket, поэтому фрейм EMERGENCY_ABORT обрабатывается мгновенно.
2. Отмена HITL-гейтов: все ожидающие хуки подтверждения оператора в EffectLedger (execution-plane/effects.py) немедленно отменяются до фиксации побочных эффектов.
3. Завершение групп процессов (L4): WorkspaceManager (execution-plane/workspace.py) находит фоновые группы процессов через /proc и завершает их через os.killpg.
4. Восстановление git-якоря (L2): WorkspaceManager откатывает workspace к последнему верифицированному git-якорю и фиксирует событие в WAL Transponder.`,
    },
    links: [
      { label: 'execution-plane/vanguard_bridge_agent.py', url: `${REPO_BLOB}/execution-plane/vanguard_bridge_agent.py` },
      { label: 'execution-plane/workspace.py', url: `${REPO_BLOB}/execution-plane/workspace.py` },
      { label: 'execution-plane/effects.py', url: `${REPO_BLOB}/execution-plane/effects.py` },
    ],
  },
  {
    id: 'bridge-protocol',
    keywords: [
      'bridge',
      'protocol',
      'v2.1',
      '4003',
      'hmac',
      'sha256',
      'canonical',
      'parity',
      'nonce',
      'replay',
      'toctou',
      '30s',
      'skew',
      'expectedanchorhash',
      'ws/bridge',
      'мост',
      'протокол',
      'код 4003',
      'паритет',
      'подпис',
    ],
    answer: {
      en: `Bridge Protocol v2.1 (/ws/bridge) enforces four cryptographic & runtime guarantees:

1. Fail-Closed HMAC-SHA256: every frame has structure { timestamp, nonce, signature, payload } verified with constant-time comparison. If VANGUARD_BRIDGE_HMAC_SECRET is missing, bridge startup is blocked and /ws/bridge closes with WebSocket code 4003.
2. Canonical JSON Parity: byte-for-byte deterministic serialization between TypeScript (control-plane/server/protocolSchema.ts) and Python (execution-plane/vanguard_bridge_agent.py), verified by python3 verify_parity.py.
3. Anti-Replay & TOCTOU Guard: enforces a 30s timestamp skew window, nonce deduplication with TTL eviction, and expectedAnchorHash verification on every HITL operator decision.
4. Non-Blocking EMERGENCY_ABORT: preempts worker threads, cancels HITL gates, kills /proc process groups, and restores the verified git anchor.`,
      ru: `Bridge Protocol v2.1 (/ws/bridge) обеспечивает четыре ключевые гарантии:

1. Fail-Closed HMAC-SHA256: каждый фрейм имеет структуру { timestamp, nonce, signature, payload } и проверяется constant-time сравнением. При отсутствии VANGUARD_BRIDGE_HMAC_SECRET запуск моста блокируется, а /ws/bridge закрывается с кодом 4003.
2. Паритет Canonical JSON: побайтово детерминированная сериализация между TypeScript (control-plane/server/protocolSchema.ts) и Python (execution-plane/vanguard_bridge_agent.py), проверяемая скриптом python3 verify_parity.py.
3. Защита от Replay и TOCTOU: окно расхождения времени 30s, дедупликация nonce с TTL-очисткой и проверка expectedAnchorHash при каждом HITL-решении оператора.
4. Неблокируемый EMERGENCY_ABORT: немедленно отменяет HITL-гейты, убивает группы процессов через /proc и откатывает git-якорь.`,
    },
    links: [
      { label: 'verify_parity.py', url: `${REPO_BLOB}/verify_parity.py` },
      { label: 'control-plane/server.ts', url: `${REPO_BLOB}/control-plane/server.ts` },
      { label: 'control-plane/server/', url: `${REPO_TREE}/control-plane/server` },
      { label: 'execution-plane/vanguard_bridge_agent.py', url: `${REPO_BLOB}/execution-plane/vanguard_bridge_agent.py` },
    ],
  },
  {
    id: 'rollback-layers',
    keywords: [
      'rollback',
      '3-layer',
      'three-layer',
      'layer',
      'l2',
      'l3',
      'l4',
      'arbiter',
      'workspace',
      'effectledger',
      'effects',
      'git anchor',
      'откат',
      'трёхслойн',
      'трехслойн',
      'слой',
      'слои',
      'арбитр',
    ],
    answer: {
      en: `Vanguard SRE implements a deterministic 3-layer state rollback orchestrated by execution-plane/arbiter.py:

• L2 — Git Anchoring (execution-plane/workspace.py): WorkspaceManager anchors verified git states and atomically restores the workspace to the last verified anchor on verification failure or abort.
• L3 — Idempotent EffectLedger (execution-plane/effects.py): tracks side effects idempotently with an operator HITL approval hook (bound to expectedAnchorHash) and compensates/revokes pending effects on rollback.
• L4 — Process Group Isolation (execution-plane/workspace.py): enumerates spawned process groups through Linux /proc and terminates entire trees using os.killpg so no orphaned processes survive rollback.
• Supporting durability: execution-plane/transponder.py (single-writer HMAC WAL schema 1.1) and execution-plane/blobstore.py (atomic SHA-256 CAS).`,
      ru: `В Vanguard SRE реализован детерминированный 3-слойный откат состояния под управлением execution-plane/arbiter.py:

• L2 — Git-якорение (execution-plane/workspace.py): WorkspaceManager фиксирует проверенные git-якоря и восстанавливает чистое состояние workspace при ошибке верификации или отмене.
• L3 — Идемпотентный EffectLedger (execution-plane/effects.py): ведёт идемпотентный журнал побочных эффектов с хуком HITL-подтверждения (проверка expectedAnchorHash) и отзывает/компенсирует эффекты при откате.
• L4 — Изоляция групп процессов (execution-plane/workspace.py): отслеживает дочерние группы процессов через /proc и завершает их через os.killpg, не оставляя «осиротевших» процессов.
• Целостность журнала и данных: execution-plane/transponder.py (single-writer HMAC WAL schema 1.1) и execution-plane/blobstore.py (атомарный SHA-256 CAS).`,
    },
    links: [
      { label: 'execution-plane/arbiter.py', url: `${REPO_BLOB}/execution-plane/arbiter.py` },
      { label: 'execution-plane/workspace.py', url: `${REPO_BLOB}/execution-plane/workspace.py` },
      { label: 'execution-plane/effects.py', url: `${REPO_BLOB}/execution-plane/effects.py` },
      { label: 'execution-plane/transponder.py', url: `${REPO_BLOB}/execution-plane/transponder.py` },
    ],
  },
  {
    id: 'sigkill-tests',
    keywords: [
      'sigkill',
      '500',
      'test',
      'tests',
      'test_sre',
      'crash',
      'verify',
      'make verify',
      'unittest',
      'fork',
      'тест',
      'тесты',
      'цикл',
      'отказоустойчив',
      'проверк',
    ],
    answer: {
      en: `You can run the 500-cycle fork+SIGKILL crash-tolerance suite and the full verification matrix on Linux or WSL2:

1. Run only the 500-cycle SIGKILL test suite:
   cd execution-plane && python3 -m unittest -v tests.test_sre

2. Run cross-language Protocol v2.1 HMAC & Canonical JSON parity:
   python3 verify_parity.py

3. Run Control Plane type-check & production bundle:
   cd control-plane && npm run lint && npm run build && cd ..

4. Or execute all three via the unified Makefile target:
   make verify

Prerequisites: Node.js 22+ for Control Plane, Python 3.10+ (pip install websockets) on Linux/WSL2 for fcntl, os.waitid, os.killpg, and /proc.`,
      ru: `Набор из 500 циклов fork+SIGKILL и полную матрицу верификации можно запустить на Linux или WSL2:

1. Только тесты отказоустойчивости (500 циклов SIGKILL):
   cd execution-plane && python3 -m unittest -v tests.test_sre

2. Кросс-языковой тест паритета Protocol v2.1 (TS <-> Python):
   python3 verify_parity.py

3. Проверка типов и production-сборка Control Plane:
   cd control-plane && npm run lint && npm run build && cd ..

4. Или всё сразу единой целью Makefile:
   make verify

Требования: Node.js 22+ для Control Plane; Python 3.10+ (pip install websockets) на Linux/WSL2 (нужно для fcntl, os.waitid, os.killpg, /proc).`,
    },
    links: [
      { label: 'execution-plane/tests/test_sre.py', url: `${REPO_BLOB}/execution-plane/tests/test_sre.py` },
      { label: 'verify_parity.py', url: `${REPO_BLOB}/verify_parity.py` },
      { label: 'Makefile', url: `${REPO_BLOB}/Makefile` },
    ],
  },
  {
    id: 'execution-modes',
    keywords: [
      'mode',
      'modes',
      'mock_demo',
      'ai_sandbox',
      'live_bridge',
      'dryrun',
      'dry run',
      'sandbox',
      'режим',
      'режимы',
      'песочниц',
    ],
    answer: {
      en: `Vanguard SRE supports three explicit Execution Modes:

• MOCK_DEMO — LLM Calls: None | Host Access: None (dryRun: true). Designed for offline UI checks, rollback drills, and HITL approval walkthroughs.
• AI_SANDBOX — LLM Calls: Real server-side LLM router with Zod validation | Host Access: Read-only (dryRun: true). Used for DAG task decomposition, patch hypotheses, and risk scoring without mutating files.
• LIVE_BRIDGE — LLM Calls: Optional planner + signed TASK_DISPATCH | Host Access: Local Linux/WSL2 workspace via vanguard_bridge_agent.py. Full deterministic execution, isolated ExternalVerifier, HITL gates, and 3-layer git/process rollback.`,
      ru: `В Vanguard SRE предусмотрены три режима исполнения:

• MOCK_DEMO — LLM: нет | Доступ к хосту: нет (dryRun: true). Офлайн-проверка UI, тренировки откатов и прогон HITL-подтверждений.
• AI_SANDBOX — LLM: реальный серверный LLM-роутер (Zod-валидация) | Доступ к хосту: Read-only (dryRun: true). Декомпозиция SRE-задач в DAG, гипотезы патчей и оценка рисков без изменения файлов.
• LIVE_BRIDGE — LLM: опциональный планировщик + подписанный TASK_DISPATCH | Доступ к хосту: локальный Linux/WSL2 workspace через vanguard_bridge_agent.py. Полное детерминированное исполнение, изолированная верификация, HITL-гейты и 3-слойный откат.`,
    },
    links: [
      { label: 'control-plane/server/', url: `${REPO_TREE}/control-plane/server` },
      { label: 'execution-plane/vanguard_bridge_agent.py', url: `${REPO_BLOB}/execution-plane/vanguard_bridge_agent.py` },
    ],
  },
  {
    id: 'wal-cas-verifier',
    keywords: [
      'transponder',
      'wal',
      'blobstore',
      'cas',
      'verifier',
      'externalverifier',
      'audit',
      'dag',
      'cycle',
      'ast',
      'schema 1.1',
      'fcntl',
      'waitid',
      'транспондер',
      'верификатор',
      'аудит',
      'цикл',
    ],
    answer: {
      en: `Core deterministic Execution Plane modules:

• execution-plane/transponder.py: single-writer HMAC-chained WAL (schema 1.1) using fcntl locking + external anchor binding.
• execution-plane/blobstore.py: atomic SHA-256 Content-Addressable Storage (CAS) for immutable snapshots and artifacts.
• execution-plane/verifier.py: two-process isolated ExternalVerifier (using os.waitid) with baseline calibration.
• execution-plane/arbiter.py: step lifecycle engine with AST patch fingerprinting and 3-layer rollback orchestration.
• execution-plane/audit.py: DAG state tracker and cycle detector.`,
      ru: `Ключевые детерминированные модули Execution Plane:

• execution-plane/transponder.py: single-writer HMAC-цепочка WAL (schema 1.1) на базе fcntl + внешний якорь.
• execution-plane/blobstore.py: атомарное SHA-256 Content-Addressable Storage (CAS) для неизменяемых снимков и артефактов.
• execution-plane/verifier.py: двухпроцессный изолированный ExternalVerifier (с использованием os.waitid) и базовой калибровкой.
• execution-plane/arbiter.py: жизненный цикл шагов, AST-фингерпринтинг патчей и оркестрация 3-слойного отката.
• execution-plane/audit.py: трекер DAG-состояний и детектор циклов.`,
    },
    links: [
      { label: 'execution-plane/transponder.py', url: `${REPO_BLOB}/execution-plane/transponder.py` },
      { label: 'execution-plane/blobstore.py', url: `${REPO_BLOB}/execution-plane/blobstore.py` },
      { label: 'execution-plane/verifier.py', url: `${REPO_BLOB}/execution-plane/verifier.py` },
      { label: 'execution-plane/audit.py', url: `${REPO_BLOB}/execution-plane/audit.py` },
    ],
  },
  {
    id: 'quick-start',
    keywords: [
      'start',
      'install',
      'setup',
      'run',
      'wsl',
      'wsl2',
      'node',
      'python',
      'pip',
      'websockets',
      'запуск',
      'запустить',
      'установ',
      'старт',
      'требован',
    ],
    answer: {
      en: `Quick Start steps:

1. Control Plane (Node.js 22+):
   cd control-plane
   cp .env.example .env  # Set VANGUARD_BRIDGE_HMAC_SECRET (+ optional GEMINI_API_KEY)
   npm install && npm run dev

2. Execution Plane (Linux / WSL2, Python 3.10+):
   cd execution-plane
   cp .env.example .env  # Set the exact same VANGUARD_BRIDGE_HMAC_SECRET
   pip install websockets
   set -a && source .env && set +a
   python3 vanguard_bridge_agent.py

Linux or WSL2 is required on the Execution Plane for fcntl, os.waitid, os.killpg, and /proc.`,
      ru: `Порядок быстрого запуска:

1. Control Plane (Node.js 22+):
   cd control-plane
   cp .env.example .env  # Задайте VANGUARD_BRIDGE_HMAC_SECRET (и опционально GEMINI_API_KEY)
   npm install && npm run dev

2. Execution Plane (Linux / WSL2, Python 3.10+):
   cd execution-plane
   cp .env.example .env  # Задайте точно такой же VANGUARD_BRIDGE_HMAC_SECRET
   pip install websockets
   set -a && source .env && set +a
   python3 vanguard_bridge_agent.py

Linux или WSL2 необходимы для системных примитивов fcntl, os.waitid, os.killpg и /proc.`,
    },
    links: [
      { label: 'Vanguard-SRE Repository', url: REPO_URL },
      { label: 'Makefile', url: `${REPO_BLOB}/Makefile` },
    ],
  },
  {
    id: 'mvp-security-license',
    keywords: [
      'mvp',
      'limit',
      'limitation',
      'uid',
      'container',
      'namespace',
      'firestore',
      'rbac',
      'totp',
      '2fa',
      'ssrf',
      'license',
      'apache',
      'ограничен',
      'безопасн',
      'лиценз',
      'контейнер',
    ],
    answer: {
      en: `Security Scope, MVP Limitations & License:

• MVP Boundary: The current Execution Plane runs agent code under the host UID. Container / user namespace isolation is planned for the next hardening phase.
• Mandatory Hygiene: Keep VANGUARD_INVARIANT_SPEC outside VANGUARD_WORKSPACE_DIR, and strictly isolate control-plane/.env from the Execution Plane host/container.
• Control Plane Hardening: control-plane/firestore.rules enforces append-only auditLogs, owner-only RFC 6238 TOTP 2FA secrets, and RBAC; docs/security_spec.md details SSRF filters and ephemeral secret handling.
• License: Apache-2.0 (Repository stack: TypeScript 73.1%, Python 26.3%, Other 0.6%).`,
      ru: `Ограничения MVP, безопасность и лицензия:

• Текущая граница MVP: Execution Plane запускает код агента под host UID. Изоляция через контейнеры и user namespaces запланирована на следующую фазу харденинга.
• Обязательные правила: храните VANGUARD_INVARIANT_SPEC вне VANGUARD_WORKSPACE_DIR и строго изолируйте control-plane/.env от хоста/контейнера Execution Plane.
• Харденинг Control Plane: control-plane/firestore.rules обеспечивает append-only auditLogs, доступ к секретам 2FA (RFC 6238 TOTP) только владельцу и RBAC; в docs/security_spec.md описаны SSRF-фильтры и работа с эфемерными секретами.
• Лицензия: Apache-2.0 (стек репозитория: TypeScript 73.1%, Python 26.3%, Other 0.6%).`,
    },
    links: [
      { label: 'docs/security_spec.md', url: `${REPO_BLOB}/docs/security_spec.md` },
      { label: 'control-plane/firestore.rules', url: `${REPO_BLOB}/control-plane/firestore.rules` },
      { label: 'LICENSE (Apache-2.0)', url: `${REPO_BLOB}/LICENSE` },
    ],
  },
];

function detectQueryLanguage(query: string, fallbackLang: Language): Language {
  const hasCyrillic = /[а-яА-ЯёЁ]/.test(query);
  const hasLatinWords = /\b(how|what|why|where|explain|run|test|does|work|layer|bridge|mode|secret|abort)\b/i.test(query);
  if (hasCyrillic) return 'ru';
  if (hasLatinWords) return 'en';
  return fallbackLang;
}

export function queryLocalSpecEngine(query: string, uiLang: Language): LocalAssistantReply {
  const normalized = query.toLowerCase().trim();
  const responseLang = detectQueryLanguage(query, uiLang);

  let bestTopic: KnowledgeTopic | null = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length >= 6 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && bestScore > 0) {
    return {
      text: bestTopic.answer[responseLang],
      links: bestTopic.links,
    };
  }

  // General overview response when query doesn't hit a specific keyword cluster
  const fallbackText: Record<Language, string> = {
    en: `Vanguard SRE is a Fail-closed Autonomous SRE & State Rollback Engine (Apache-2.0; TypeScript 73.1%, Python 26.3%, Other 0.6%).

• Architecture: control-plane/ handles Multi-LLM planning, DAG visualization, RBAC/TOTP 2FA, and Telegram HITL; execution-plane/ runs deterministic Arbiter execution, isolated ExternalVerifier, HMAC WAL (Transponder), SHA-256 CAS (BlobStore), and 3-layer rollback.
• Ask specifically about: Zero-Trust secret isolation, Bridge Protocol v2.1 & code 4003, EMERGENCY_ABORT, L2/L3/L4 rollback, execution modes (MOCK_DEMO / AI_SANDBOX / LIVE_BRIDGE), quick start, or the 500-cycle SIGKILL test.`,
    ru: `Vanguard SRE — Fail-closed автономный SRE и движок отката состояния (Apache-2.0; TypeScript 73.1%, Python 26.3%, Other 0.6%).

• Архитектура: control-plane/ отвечает за Multi-LLM планирование, DAG-визуализацию, RBAC/TOTP 2FA и Telegram HITL; execution-plane/ выполняет детерминированный цикл Arbiter, изолированный ExternalVerifier, HMAC WAL (Transponder), SHA-256 CAS (BlobStore) и 3-слойный откат.
• Спросите подробнее про: изоляцию секретов Zero-Trust, Bridge Protocol v2.1 и код 4003, EMERGENCY_ABORT, слои отката L2/L3/L4, режимы (MOCK_DEMO / AI_SANDBOX / LIVE_BRIDGE), быстрый старт или 500 циклов SIGKILL.`,
  };

  return {
    text: fallbackText[responseLang],
    links: [
      { label: 'Sega757/Vanguard-SRE', url: REPO_URL },
      { label: 'docs/security_spec.md', url: `${REPO_BLOB}/docs/security_spec.md` },
      { label: 'verify_parity.py', url: `${REPO_BLOB}/verify_parity.py` },
    ],
  };
}
