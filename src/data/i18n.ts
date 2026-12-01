export type Language = 'en' | 'ru';

export interface Translations {
  nav: {
    architecture: string;
    bridge: string;
    core: string;
    modes: string;
    quickStart: string;
    security: string;
    contact: string;
    github: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    switchLanguage: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaGithub: string;
    ctaQuickStart: string;
    ctaAssistant: string;
    badges: {
      zeroTrust: string;
      hmac: string;
      rollback: string;
      sigkill: string;
      license: string;
    };
    stackLabel: string;
    showcase: {
      caption: string;
      fallbackTitle: string;
      fallbackSubtitle: string;
      statusBadge: string;
    };
    diagram: {
      title: string;
      nominalBtn: string;
      abortBtn: string;
      boundaryLabel: string;
      packetNominal: string;
      packetAbort: string;
      gateSeveredLabel: string;
      rollbackImpulseLabel: string;
      controlPlaneTitle: string;
      controlPlaneStack: string;
      controlPlaneStatusNominal: string;
      controlPlaneStatusAbort: string;
      bridgeTitle: string;
      bridgeSub: string;
      bridgeStatusNominal: string;
      bridgeStatusAbort: string;
      execPlaneTitle: string;
      execPlaneStack: string;
      execPlaneStatusNominal: string;
      execPlaneStatusAbort: string;
      stepsTitleNominal: string;
      stepsTitleAbort: string;
      nominalSteps: {
        stage: string;
        detail: string;
        tag: string;
      }[];
      abortSteps: {
        stage: string;
        detail: string;
        tag: string;
      }[];
    };
  };
  architecture: {
    index: string;
    title: string;
    subtitle: string;
    focusLabel: string;
    focusControl: string;
    focusBridge: string;
    focusExecution: string;
    boundaryLabel: string;
    stackHeading: string;
    responsibilitiesHeading: string;
    secretsHeading: string;
    controlPlane: {
      path: string;
      role: string;
      stack: string[];
      responsibilities: string[];
    };
    bridgeGate: {
      path: string;
      role: string;
      summary: string;
      checks: string[];
    };
    executionPlane: {
      path: string;
      role: string;
      stack: string[];
      responsibilities: string[];
    };
    matrix: {
      title: string;
      subtitle: string;
      colSecret: string;
      colControl: string;
      colExecution: string;
      colScope: string;
    };
  };
  bridge: {
    index: string;
    title: string;
    subtitle: string;
    guarantees: {
      id: string;
      title: string;
      metric: string;
      description: string;
    }[];
    inspector: {
      title: string;
      subtitle: string;
      pipelineTitle: string;
      pipelineStages: {
        secret: string;
        hmac: string;
        skew: string;
        nonce: string;
        anchor: string;
        decision: string;
      };
      scenarioLabel: string;
      frameTitle: string;
      checksTitle: string;
      dispositionLabel: string;
      scenarios: {
        valid: string;
        missingSecret: string;
        skew: string;
        toctou: string;
      };
    };
  };
  core: {
    index: string;
    title: string;
    subtitle: string;
    rollbackDiagram: {
      title: string;
      subtitle: string;
      clickHint: string;
      l4Title: string;
      l4Desc: string;
      l3Title: string;
      l3Desc: string;
      l2Title: string;
      l2Desc: string;
      railTitle: string;
      railWal: string;
      railCas: string;
    };
    treeHeader: string;
    selectHint: string;
    planeLabel: string;
    layerLabel: string;
    runtimeLabel: string;
    mechanismsLabel: string;
    relatedLabel: string;
    viewOnGithub: string;
  };
  modes: {
    index: string;
    title: string;
    subtitle: string;
    colMode: string;
    colLlm: string;
    colHost: string;
    colMutation: string;
    colScenario: string;
    boundaryPreviewTitle: string;
    llmRouterLabel: string;
    wsBridgeLabel: string;
    hostFsLabel: string;
    rollbackLabel: string;
    activeText: string;
    bypassedText: string;
    readOnlyText: string;
    armedText: string;
    simulatedText: string;
  };
  quickStart: {
    index: string;
    title: string;
    subtitle: string;
    reqTitle: string;
    reqControlLabel: string;
    reqControlValue: string;
    reqExecLabel: string;
    reqExecValue: string;
    tabControl: string;
    tabExecution: string;
    tabVerify: string;
    copyBtn: string;
    copiedBtn: string;
    terminalNote: string;
    benchmarks: {
      title: string;
      subtitle: string;
      parityTitle: string;
      parityMetric: string;
      parityDetail: string;
      sigkillTitle: string;
      sigkillMetric: string;
      sigkillDetail: string;
      sigkillScaleCaption: string;
    };
  };
  security: {
    index: string;
    title: string;
    subtitle: string;
    specCardTitle: string;
    specCardDesc: string;
    specCta: string;
    mvpTitle: string;
    mvpItems: {
      label: string;
      status: string;
      detail: string;
    }[];
    footerTagline: string;
    footerLicense: string;
    footerLinksTitle: string;
    socialsTitle: string;
    socialToast: string;
  };
  contact: {
    index: string;
    title: string;
    subtitle: string;
    aboutTitle: string;
    aboutBody: string;
    aboutAuthorLabel: string;
    aboutLicenseLabel: string;
    channels: {
      issuesTitle: string;
      issuesDesc: string;
      securityTitle: string;
      securityDesc: string;
      statusTitle: string;
      statusDesc: string;
    };
    form: {
      title: string;
      demoBadge: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      categoryLabel: string;
      categories: {
        architecture: string;
        bug: string;
        security: string;
        collaboration: string;
      };
      messageLabel: string;
      messagePlaceholder: string;
      minCharsHint: string;
      submitBtn: string;
      dispatchingBtn: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        messageTooShort: string;
      };
      receipt: {
        badge: string;
        title: string;
        idLabel: string;
        categoryLabel: string;
        senderLabel: string;
        demoNotice: string;
        sendAnother: string;
        openIssue: string;
      };
    };
  };
  assistant: {
    fabLabel: string;
    title: string;
    subtitle: string;
    modeTooltip: string;
    clearChat: string;
    closeChat: string;
    placeholder: string;
    send: string;
    thinking: string;
    welcome: string;
    sourcesLabel: string;
    fallbackNotice: string;
    starters: string[];
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      architecture: 'Architecture',
      bridge: 'Bridge',
      core: 'Core',
      modes: 'Modes',
      quickStart: 'Quick Start',
      security: 'Security',
      contact: 'Contact',
      github: 'GitHub',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      toggleTheme: 'Toggle color theme',
      switchLanguage: 'Switch language',
    },
    hero: {
      eyebrow: 'Open-Source Engineering Specification',
      title: 'Fail-Closed Autonomous SRE & State Rollback Engine',
      subtitle:
        'Strict Zero-Trust boundary between an LLM-assisted TypeScript Control Plane and a deterministic Python Execution Plane. Content-addressable storage, HMAC-chained WAL, and 3-layer state rollback.',
      ctaGithub: 'Explore GitHub',
      ctaQuickStart: 'Quick Start',
      ctaAssistant: 'Ask AI Assistant',
      badges: {
        zeroTrust: 'Zero-Trust Fail-Closed',
        hmac: 'HMAC-SHA256',
        rollback: '3-Layer Rollback',
        sigkill: '500× SIGKILL Tested',
        license: 'Apache-2.0',
      },
      stackLabel: 'Repository Composition',
      showcase: {
        caption: 'docs/architecture.png · Official Repository Diagram',
        fallbackTitle: 'Vanguard SRE Core Architecture',
        fallbackSubtitle: 'Zero-Trust Control Plane ⇄ Deterministic Python Rollback Engine',
        statusBadge: 'ROLLBACK READY',
      },
      diagram: {
        title: 'Execution Loop Telemetry',
        nominalBtn: 'Nominal Flow',
        abortBtn: 'EMERGENCY_ABORT',
        boundaryLabel: 'ZERO-TRUST BOUNDARY',
        packetNominal: 'SIGNED FRAME → VERIFIED → WAL APPENDED',
        packetAbort: 'EMERGENCY_ABORT → KILLPG /proc → RESTORE GIT ANCHOR',
        gateSeveredLabel: 'GATE SEVERED',
        rollbackImpulseLabel: 'KILLPG /proc → RESTORE GIT ANCHOR',
        controlPlaneTitle: 'control-plane/',
        controlPlaneStack: 'TypeScript · Express · React · Zod',
        controlPlaneStatusNominal: 'PLANNING & HITL DISPATCH',
        controlPlaneStatusAbort: 'ABORT SIGNAL SENT',
        bridgeTitle: '/ws/bridge',
        bridgeSub: 'Protocol v2.1 · HMAC-SHA256 · 30s Skew',
        bridgeStatusNominal: 'VERIFIED · CANONICAL JSON',
        bridgeStatusAbort: 'NON-BLOCKING PREEMPT',
        execPlaneTitle: 'execution-plane/',
        execPlaneStack: 'Python 3.10+ · Linux / WSL2 · /proc · git',
        execPlaneStatusNominal: 'ANCHORED · WAL APPENDED',
        execPlaneStatusAbort: 'HITL CANCELLED · L4/L2 ROLLBACK',
        stepsTitleNominal: 'Deterministic Execution Sequence',
        stepsTitleAbort: 'Non-Blocking Abort & Recovery Sequence',
        nominalSteps: [
          {
            stage: '01. Signed TASK_DISPATCH',
            detail: 'Canonical JSON frame signed with VANGUARD_BRIDGE_HMAC_SECRET crosses /ws/bridge.',
            tag: 'VERIFIED',
          },
          {
            stage: '02. Arbiter & ExternalVerifier',
            detail: 'Patch fingerprinted via AST and checked in a two-process isolated verifier with baseline calibration.',
            tag: 'PASS',
          },
          {
            stage: '03. EffectLedger HITL Gate',
            detail: 'Operator approves effect with expectedAnchorHash verification against TOCTOU drift.',
            tag: 'HITL GATE',
          },
          {
            stage: '04. Transponder WAL & L2 Anchor',
            detail: 'Single-writer HMAC-chained WAL (schema 1.1) records state and updates verified git anchor.',
            tag: 'ANCHORED',
          },
        ],
        abortSteps: [
          {
            stage: '01. Worker-Thread Preemption',
            detail: 'Background workers never block the WebSocket loop; EMERGENCY_ABORT executes immediately.',
            tag: 'EMERGENCY_ABORT',
          },
          {
            stage: '02. Pending HITL Gates Cancelled',
            detail: 'All awaiting EffectLedger approval hooks are revoked before side effects commit.',
            tag: 'HITL GATE',
          },
          {
            stage: '03. Process Group Termination (L4)',
            detail: 'Child process trees discovered via /proc and terminated atomically via os.killpg.',
            tag: 'FAIL-CLOSED',
          },
          {
            stage: '04. Git Anchor Restored (L2)',
            detail: 'WorkspaceManager reverts workspace to the last verified git anchor and logs abort to WAL.',
            tag: 'ANCHORED',
          },
        ],
      },
    },
    architecture: {
      index: '01',
      title: 'Architecture & Zero-Trust Boundary',
      subtitle:
        'LLMs propose plans, patch hypotheses, and diagnostics in control-plane/. Deterministic execution, isolated verification, and state recovery live exclusively in execution-plane/.',
      focusLabel: 'Inspect Plane',
      focusControl: 'Control Plane',
      focusBridge: 'Bridge Gate',
      focusExecution: 'Execution Plane',
      boundaryLabel: 'Zero-Trust Secret & Execution Boundary',
      stackHeading: 'Runtime & Primitives',
      responsibilitiesHeading: 'Responsibilities',
      secretsHeading: 'Credential Scope',
      controlPlane: {
        path: 'control-plane/',
        role: 'Planning, Operator Console & Identity',
        stack: ['TypeScript', 'Express', 'Vite / React', 'Zod', 'Firebase Auth / Firestore', 'WebSockets'],
        responsibilities: [
          'Multi-LLM routing with strict Zod schema validation',
          'Execution DAG visualization and operator audit console',
          'RBAC enforcement and RFC 6238 TOTP 2FA secrets',
          'Two-way operator HITL approvals via Telegram Bridge',
          'HMAC audit chain verification against Transponder logs',
        ],
      },
      bridgeGate: {
        path: '/ws/bridge',
        role: 'Fail-Closed Cryptographic Chokepoint',
        summary:
          'Only signed Protocol v2.1 frames cross the boundary. No API keys, OAuth tokens, or database credentials ever traverse the socket.',
        checks: [
          'Constant-time HMAC-SHA256 verification on every frame',
          'WebSocket close 4003 when VANGUARD_BRIDGE_HMAC_SECRET is unset',
          'Canonical JSON byte-for-byte parity between TS and Python',
          '30s timestamp skew check + TTL nonce replay cache',
        ],
      },
      executionPlane: {
        path: 'execution-plane/',
        role: 'Deterministic Engine & 3-Layer Rollback',
        stack: ['Python 3.10+', 'Linux / WSL2', 'fcntl', 'os.waitid', 'os.killpg', '/proc & git'],
        responsibilities: [
          'Deterministic Arbiter step loop & AST patch fingerprinting',
          'Two-process isolated ExternalVerifier with baseline calibration',
          'Idempotent EffectLedger (L3) with HITL approval hook',
          'Atomic SHA-256 BlobStore CAS & single-writer HMAC WAL',
          '3-layer WorkspaceManager rollback (git L2, effects L3, /proc L4)',
        ],
      },
      matrix: {
        title: 'Secret Isolation Matrix',
        subtitle:
          'The Execution Plane holds strictly VANGUARD_BRIDGE_HMAC_SECRET and local workspace paths—zero access to LLM, Telegram, GitHub, or Firebase credentials.',
        colSecret: 'Environment Variable / Secret',
        colControl: 'control-plane/',
        colExecution: 'execution-plane/',
        colScope: 'Boundary Guarantee',
      },
    },
    bridge: {
      index: '02',
      title: 'Bridge Protocol v2.1',
      subtitle:
        'Cryptographically authenticated WebSocket transport (/ws/bridge) designed to fail closed on missing secrets, clock drift, replay attempts, or anchor mismatch.',
      guarantees: [
        {
          id: 'hmac',
          title: 'Fail-Closed HMAC-SHA256',
          metric: 'CLOSE 4003',
          description:
            'Every frame carries { timestamp, nonce, signature, payload } checked with constant-time comparison. Missing VANGUARD_BRIDGE_HMAC_SECRET blocks startup and closes /ws/bridge with code 4003.',
        },
        {
          id: 'parity',
          title: 'Canonical JSON Parity',
          metric: 'TS ↔ Python',
          description:
            'Byte-for-byte deterministic JSON canonicalization across control-plane/server/protocolSchema.ts and execution-plane/vanguard_bridge_agent.py, continuously validated by verify_parity.py.',
        },
        {
          id: 'replay',
          title: 'Anti-Replay & TOCTOU Protection',
          metric: '30s Skew + Anchor',
          description:
            'Enforces a 30-second clock skew window, nonce deduplication with TTL eviction, and expectedAnchorHash verification on every operator HITL decision to prevent TOCTOU drift.',
        },
        {
          id: 'abort',
          title: 'Non-Blocking Emergency Abort',
          metric: '/proc + os.killpg',
          description:
            'Tasks execute in background worker threads so EMERGENCY_ABORT immediately cancels pending HITL gates, terminates process groups via /proc, and restores the last verified git anchor.',
        },
      ],
      inspector: {
        title: 'Interactive /ws/bridge Frame Inspector',
        subtitle: 'Select a validation scenario to inspect the canonical wire frame and bridge gate disposition.',
        pipelineTitle: '5-Stage Gate Verification Flow',
        pipelineStages: {
          secret: 'Secret Gate',
          hmac: 'HMAC-SHA256',
          skew: '30s Skew',
          nonce: 'Nonce TTL',
          anchor: 'Git Anchor',
          decision: 'Decision',
        },
        scenarioLabel: 'Verification Scenario',
        frameTitle: 'Wire Frame (Canonical JSON)',
        checksTitle: 'Gate Validation Pipeline',
        dispositionLabel: 'Bridge Disposition',
        scenarios: {
          valid: 'Valid Signed Frame',
          missingSecret: 'Missing Secret',
          skew: 'Timestamp Skew > 30s',
          toctou: 'Anchor Hash Mismatch',
        },
      },
    },
    core: {
      index: '03',
      title: 'Deterministic Core & Repository Map',
      subtitle:
        'Explore every module across vanguard-sre/. Inspect protection layers (L2, L3, L4), invariants, and jump directly to source files on GitHub.',
      rollbackDiagram: {
        title: '3-Layer Rollback Architecture',
        subtitle: 'Ordered teardown from OS process groups down to git anchors, backed by single-writer HMAC WAL and atomic SHA-256 CAS.',
        clickHint: 'Click any layer to inspect its Python module below',
        l4Title: 'L4 · /proc Process Group Termination (os.killpg)',
        l4Desc: 'Scans Linux /proc trees and kills entire spawned process groups so no stray workers survive abort.',
        l3Title: 'L3 · EffectLedger Idempotency & HITL Hook',
        l3Desc: 'Revokes pending operator approval hooks and compensates recorded side effects idempotently.',
        l2Title: 'L2 · WorkspaceManager Git Anchor Restore',
        l2Desc: 'Atomically restores workspace files to the last verified git commit hash (expectedAnchorHash).',
        railTitle: 'Durability Rail',
        railWal: 'Transponder HMAC WAL (Schema 1.1)',
        railCas: 'SHA-256 BlobStore CAS',
      },
      treeHeader: 'vanguard-sre/',
      selectHint: 'Select any module to inspect architecture metadata',
      planeLabel: 'Plane',
      layerLabel: 'Protection Layer',
      runtimeLabel: 'Runtime / Format',
      mechanismsLabel: 'Verified Mechanisms',
      relatedLabel: 'Connected Modules',
      viewOnGithub: 'Open file on GitHub',
    },
    modes: {
      index: '04',
      title: 'Execution Modes',
      subtitle:
        'Progressive operational boundaries from offline UI rehearsals to signed Linux/WSL2 workspace execution.',
      colMode: 'Mode',
      colLlm: 'LLM Calls',
      colHost: 'Host Access',
      colMutation: 'Mutation Risk',
      colScenario: 'Operational Scenario',
      boundaryPreviewTitle: 'Active Boundary Pipeline for',
      llmRouterLabel: 'Server LLM Router',
      wsBridgeLabel: '/ws/bridge Agent',
      hostFsLabel: 'Host Filesystem',
      rollbackLabel: '3-Layer Rollback',
      activeText: 'ACTIVE',
      bypassedText: 'BYPASSED',
      readOnlyText: 'READ-ONLY (dryRun)',
      armedText: 'ARMED (L2/L3/L4)',
      simulatedText: 'SIMULATED',
    },
    quickStart: {
      index: '05',
      title: 'Quick Start & Verification Matrix',
      subtitle:
        'Run Control Plane and Execution Plane locally with shared HMAC secret and validate protocol parity plus 500-cycle crash tolerance.',
      reqTitle: 'Environment Prerequisites',
      reqControlLabel: 'Control Plane',
      reqControlValue: 'Node.js 22+',
      reqExecLabel: 'Execution Plane',
      reqExecValue: 'Python 3.10+ (pip install websockets) on Linux or WSL2 — required for fcntl, os.waitid, os.killpg, /proc',
      tabControl: '1. Control Plane',
      tabExecution: '2. Execution Plane',
      tabVerify: '3. Verify Matrix',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      terminalNote: 'Both planes must share the exact same VANGUARD_BRIDGE_HMAC_SECRET. Never copy control-plane/.env into execution-plane/.',
      benchmarks: {
        title: 'Verification Benchmarks',
        subtitle: 'Reproducible engineering invariants executed by make verify on Linux / WSL2.',
        parityTitle: 'Cross-Language Parity (TS ↔ Python)',
        parityMetric: '100% Byte-for-Byte Match',
        parityDetail: 'verify_parity.py confirms identical Canonical JSON serialization & HMAC-SHA256 digests across protocolSchema.ts and vanguard_bridge_agent.py.',
        sigkillTitle: 'Crash-Tolerance Suite (tests.test_sre)',
        sigkillMetric: '500 / 500 fork+SIGKILL cycles · 0 WAL corruptions',
        sigkillDetail: '500 repeated hard crash injections validating fcntl single-writer WAL chaining, atomic BlobStore CAS renames, and clean L2 git anchor recovery.',
        sigkillScaleCaption: '50 blocks × 10 fork+SIGKILL cycles = 500/500 PASS',
      },
    },
    security: {
      index: '06',
      title: 'Security Scope & Honest MVP Boundaries',
      subtitle:
        'Engineering transparency over marketing claims. Review the documented threat model and current MVP isolation boundaries before running LIVE_BRIDGE.',
      specCardTitle: 'Full Cryptographic & Threat Specification',
      specCardDesc:
        'Detailed threat model, HMAC WAL chaining (schema 1.1), Firestore RBAC rules, SSRF filters, and ephemeral secret handling are documented in docs/security_spec.md.',
      specCta: 'Read docs/security_spec.md',
      mvpTitle: 'Current MVP Operational Boundaries',
      mvpItems: [
        {
          label: 'Host UID Execution (MVP)',
          status: 'WARNING',
          detail:
            'The current MVP Execution Plane runs agent code under the host UID. Container and Linux user namespace isolation are scheduled for the next hardening phase.',
        },
        {
          label: 'Invariant Spec Isolation',
          status: 'REQUIRED',
          detail:
            'Always store VANGUARD_INVARIANT_SPEC outside VANGUARD_WORKSPACE_DIR so candidate patches cannot tamper with verification invariants.',
        },
        {
          label: 'Strict .env Separation',
          status: 'FAIL-CLOSED',
          detail:
            'Keep control-plane/.env strictly isolated from the Execution Plane host or container. Pass only VANGUARD_BRIDGE_HMAC_SECRET to execution-plane/.',
        },
        {
          label: 'Crash-Tolerance Verification',
          status: 'VERIFIED',
          detail:
            'Validate WAL integrity and rollback guarantees via execution-plane/tests/test_sre.py (500 cycles of fork+SIGKILL) and python3 verify_parity.py.',
        },
      ],
      footerTagline: 'Fail-closed Autonomous SRE & State Rollback Engine with a Zero-Trust boundary.',
      footerLicense: 'Licensed under Apache-2.0',
      footerLinksTitle: 'Repository Artifacts',
      socialsTitle: 'Developer Channels',
      socialToast: '{platform} — Showcase placeholder link. Active project source & discussions live on GitHub.',
    },
    contact: {
      index: '07',
      title: 'About & Feedback Dispatch',
      subtitle:
        'Open-source architecture notes, direct issue channels, and an interactive feedback dispatch demo.',
      aboutTitle: 'About Vanguard SRE',
      aboutBody:
        'Vanguard SRE is an open-source engineering initiative focused on deterministic governance for autonomous SRE agents. Its development cycle separates LLM planning inside a Zero-Trust TypeScript Control Plane from a Python Execution Plane verified through reproducible open benchmarks.',
      aboutAuthorLabel: 'Maintainer',
      aboutLicenseLabel: 'License',
      channels: {
        issuesTitle: 'Repository & Issues',
        issuesDesc: 'Track architecture proposals, bug reports, and roadmap items on GitHub.',
        securityTitle: 'Security Policy',
        securityDesc: 'Inspect the threat model, HMAC WAL schema 1.1, and MVP boundaries.',
        statusTitle: 'Showcase Status',
        statusDesc: 'Static SPA · Zero-Leak Demo',
      },
      form: {
        title: 'Feedback & Dispatch Form',
        demoBadge: 'Interactive Demo · Local Simulation',
        nameLabel: 'Name / Handle',
        namePlaceholder: 'e.g. @sre-engineer',
        emailLabel: 'Email',
        emailPlaceholder: 'engineer@domain.org',
        categoryLabel: 'Category',
        categories: {
          architecture: 'Architecture Inquiry',
          bug: 'Bug Report',
          security: 'Security Feedback',
          collaboration: 'Collaboration',
        },
        messageLabel: 'Message',
        messagePlaceholder: 'Describe your question, reproduction steps, or collaboration proposal (min. 10 characters)...',
        minCharsHint: 'min 10 chars',
        submitBtn: 'Dispatch Feedback',
        dispatchingBtn: 'Dispatching...',
        errors: {
          nameRequired: 'Enter a name or GitHub handle.',
          emailInvalid: 'Enter a valid email address.',
          messageTooShort: 'Message must be at least 10 characters.',
        },
        receipt: {
          badge: 'DISPATCH LOGGED · DEMO MODE',
          title: 'Local Dispatch Receipt Generated',
          idLabel: 'Reference ID',
          categoryLabel: 'Category',
          senderLabel: 'Sender',
          demoNotice:
            'This is an interactive frontend demonstration form — no payload was transmitted to an external mail server. Use the GitHub button below to submit a real issue directly to the repository.',
          sendAnother: 'Send Another',
          openIssue: 'Open as GitHub Issue',
        },
      },
    },
    assistant: {
      fabLabel: 'Vanguard AI',
      title: 'Vanguard AI Assistant',
      subtitle: 'Open-Source Repo Guide · Automated Spec Consultant',
      modeTooltip:
        'Zero-Trust Build Policy: In public static builds (e.g. Vercel), LLM API keys are intentionally never embedded into the client bundle. The widget automatically runs LOCAL_SPEC_ENGINE offline, or upgrades to server-side LIVE_GEMINI when a backend runtime with GEMINI_API_KEY is present.',
      clearChat: 'Clear conversation',
      closeChat: 'Close assistant',
      placeholder: 'Ask about Bridge v2.1, rollback layers, or files...',
      send: 'Send',
      thinking: 'Querying specification...',
      welcome:
        'Autonomous guide for Sega757/Vanguard-SRE. Ask about Zero-Trust secret isolation, Bridge Protocol v2.1 (code 4003), Arbiter & 3-layer rollback, execution modes, or verification tests.',
      sourcesLabel: 'Referenced Repository Files',
      fallbackNotice: 'Server LLM unavailable — answered via deterministic LOCAL_SPEC_ENGINE.',
      starters: [
        'How does Zero-Trust secret isolation work?',
        'What happens during EMERGENCY_ABORT?',
        'Explain Bridge Protocol v2.1 and code 4003',
        'How is the 3-layer rollback implemented?',
        'How do I run the 500-cycle SIGKILL test?',
      ],
    },
  },
  ru: {
    nav: {
      architecture: 'Архитектура',
      bridge: 'Мост v2.1',
      core: 'Ядро',
      modes: 'Режимы',
      quickStart: 'Быстрый старт',
      security: 'Безопасность',
      contact: 'Контакт',
      github: 'GitHub',
      openMenu: 'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      toggleTheme: 'Переключить тему',
      switchLanguage: 'Сменить язык',
    },
    hero: {
      eyebrow: 'Инженерная спецификация Open-Source проекта',
      title: 'Fail-Closed автономный SRE и движок отката состояния',
      subtitle:
        'Жёсткая Zero-Trust граница между LLM Control Plane (TypeScript / React) и детерминированным Execution Plane (Python / Linux). Content-addressable storage, HMAC-цепочка WAL и трёхслойный откат состояния.',
      ctaGithub: 'Открыть GitHub',
      ctaQuickStart: 'Быстрый старт',
      ctaAssistant: 'Спросить AI-ассистента',
      badges: {
        zeroTrust: 'Zero-Trust Fail-Closed',
        hmac: 'HMAC-SHA256',
        rollback: '3-слойный откат',
        sigkill: '500× SIGKILL тестов',
        license: 'Apache-2.0',
      },
      stackLabel: 'Состав репозитория',
      showcase: {
        caption: 'docs/architecture.png · Официальная схема репозитория',
        fallbackTitle: 'Архитектура ядра Vanguard SRE',
        fallbackSubtitle: 'Zero-Trust Control Plane ⇄ Детерминированный движок отката на Python',
        statusBadge: 'ROLLBACK READY',
      },
      diagram: {
        title: 'Схема контура исполнения',
        nominalBtn: 'Штатный поток',
        abortBtn: 'EMERGENCY_ABORT',
        boundaryLabel: 'ZERO-TRUST BOUNDARY',
        packetNominal: 'SIGNED FRAME → VERIFIED → WAL APPENDED',
        packetAbort: 'EMERGENCY_ABORT → KILLPG /proc → RESTORE GIT ANCHOR',
        gateSeveredLabel: 'GATE SEVERED',
        rollbackImpulseLabel: 'KILLPG /proc → RESTORE GIT ANCHOR',
        controlPlaneTitle: 'control-plane/',
        controlPlaneStack: 'TypeScript · Express · React · Zod',
        controlPlaneStatusNominal: 'ПЛАНИРОВАНИЕ И HITL-ДИСПЕТЧЕР',
        controlPlaneStatusAbort: 'СИГНАЛ ABORT ОТПРАВЛЕН',
        bridgeTitle: '/ws/bridge',
        bridgeSub: 'Protocol v2.1 · HMAC-SHA256 · Окно 30s',
        bridgeStatusNominal: 'VERIFIED · CANONICAL JSON',
        bridgeStatusAbort: 'НЕБЛОКИРУЮЩЕЕ ПРЕРЫВАНИЕ',
        execPlaneTitle: 'execution-plane/',
        execPlaneStack: 'Python 3.10+ · Linux / WSL2 · /proc · git',
        execPlaneStatusNominal: 'ANCHORED · ЗАПИСАНО В WAL',
        execPlaneStatusAbort: 'HITL ОТМЕНЁН · ОТКАТ L4/L2',
        stepsTitleNominal: 'Детерминированная последовательность шагов',
        stepsTitleAbort: 'Неблокируемая отмена и восстановление',
        nominalSteps: [
          {
            stage: '01. Подписанный TASK_DISPATCH',
            detail: 'Canonical JSON-фрейм, подписанный VANGUARD_BRIDGE_HMAC_SECRET, проходит через /ws/bridge.',
            tag: 'VERIFIED',
          },
          {
            stage: '02. Arbiter и ExternalVerifier',
            detail: 'AST-фингерпринтинг патча и проверка в двухпроцессном изолированном раннере с базовой калибровкой.',
            tag: 'PASS',
          },
          {
            stage: '03. HITL-гейт EffectLedger',
            detail: 'Оператор подтверждает эффект с проверкой expectedAnchorHash для защиты от TOCTOU.',
            tag: 'HITL GATE',
          },
          {
            stage: '04. WAL Transponder и git-якорь L2',
            detail: 'Single-writer HMAC-цепочка WAL (schema 1.1) фиксирует состояние и обновляет верифицированный git-якорь.',
            tag: 'ANCHORED',
          },
        ],
        abortSteps: [
          {
            stage: '01. Вытеснение фонового worker-потока',
            detail: 'Задачи работают в фоновых потоках и не блокируют WS-цикл: EMERGENCY_ABORT срабатывает мгновенно.',
            tag: 'EMERGENCY_ABORT',
          },
          {
            stage: '02. Отмена ожидающих HITL-гейтов',
            detail: 'Все ожидающие хуки подтверждения EffectLedger немедленно отзываются до фиксации побочных эффектов.',
            tag: 'HITL GATE',
          },
          {
            stage: '03. Завершение групп процессов (L4)',
            detail: 'Фоновые деревья процессов находятся через /proc и завершаются через os.killpg.',
            tag: 'FAIL-CLOSED',
          },
          {
            stage: '04. Откат к git-якорю (L2)',
            detail: 'WorkspaceManager восстанавливает последний верифицированный git-якорь и записывает отмену в WAL.',
            tag: 'ANCHORED',
          },
        ],
      },
    },
    architecture: {
      index: '01',
      title: 'Архитектура и Zero-Trust граница',
      subtitle:
        'LLM предлагает планы, гипотезы патчей и диагностику в control-plane/. Детерминированное исполнение, изолированная верификация и откат состояния строго изолированы в execution-plane/.',
      focusLabel: 'Фокус анализа',
      focusControl: 'Control Plane',
      focusBridge: 'Шлюз Bridge',
      focusExecution: 'Execution Plane',
      boundaryLabel: 'Граница Zero-Trust для секретов и исполнения',
      stackHeading: 'Стек и системные примитивы',
      responsibilitiesHeading: 'Ответственность',
      secretsHeading: 'Доступ к секретам',
      controlPlane: {
        path: 'control-plane/',
        role: 'Планирование, консоль оператора и аутентификация',
        stack: ['TypeScript', 'Express', 'Vite / React', 'Zod', 'Firebase Auth / Firestore', 'WebSockets'],
        responsibilities: [
          'Multi-LLM роутинг со строгой валидацией схем через Zod',
          'Визуализация DAG-графа и консоль аудита оператора',
          'RBAC-доступ и 2FA на базе RFC 6238 TOTP',
          'Двустороннее HITL-управление оператором через Telegram Bridge',
          'Верификация HMAC-цепочек аудита Transponder',
        ],
      },
      bridgeGate: {
        path: '/ws/bridge',
        role: 'Fail-Closed криптографический шлюз',
        summary:
          'Через границу проходят только подписанные фреймы Protocol v2.1. Ключи LLM, токены Telegram/GitHub и учётные данные Firebase никогда не покидают Control Plane.',
        checks: [
          'Constant-time проверка HMAC-SHA256 на каждом фрейме',
          'Закрытие сокета с кодом 4003 при отсутствии VANGUARD_BRIDGE_HMAC_SECRET',
          'Побайтовый паритет Canonical JSON между TypeScript и Python',
          'Окно расхождения времени 30s + кэш дедупликации nonce с TTL',
        ],
      },
      executionPlane: {
        path: 'execution-plane/',
        role: 'Детерминированное ядро и 3-слойный откат',
        stack: ['Python 3.10+', 'Linux / WSL2', 'fcntl', 'os.waitid', 'os.killpg', '/proc и git'],
        responsibilities: [
          'Детерминированный цикл Arbiter и AST-фингерпринтинг патчей',
          'Двухпроцессный изолированный ExternalVerifier с базовой калибровкой',
          'Идемпотентный EffectLedger (L3) с хуком HITL-подтверждения',
          'Атомарный SHA-256 BlobStore CAS и single-writer HMAC WAL',
          'Трёхслойный откат WorkspaceManager (git L2, эффекты L3, /proc L4)',
        ],
      },
      matrix: {
        title: 'Матрица изоляции секретов',
        subtitle:
          'Execution Plane получает исключительно VANGUARD_BRIDGE_HMAC_SECRET и конфигурацию workspace — нулевой доступ к ключам LLM, Telegram, GitHub или Firebase.',
        colSecret: 'Переменная окружения / Секрет',
        colControl: 'control-plane/',
        colExecution: 'execution-plane/',
        colScope: 'Гарантия границы',
      },
    },
    bridge: {
      index: '02',
      title: 'Протокол моста Bridge v2.1',
      subtitle:
        'Криптографически защищённый WebSocket-транспорт (/ws/bridge), спроектированный по принципу fail-closed при отсутствии секрета, рассинхронизации часов, replay-атаках или смещении git-якоря.',
      guarantees: [
        {
          id: 'hmac',
          title: 'Fail-Closed HMAC-SHA256',
          metric: 'CLOSE 4003',
          description:
            'Каждый фрейм имеет структуру { timestamp, nonce, signature, payload } и проверяется constant-time сравнением. Отсутствие VANGUARD_BRIDGE_HMAC_SECRET блокирует запуск моста и закрывает /ws/bridge с кодом 4003.',
        },
        {
          id: 'parity',
          title: 'Паритет Canonical JSON',
          metric: 'TS ↔ Python',
          description:
            'Побайтово детерминированная сериализация между control-plane/server/protocolSchema.ts и execution-plane/vanguard_bridge_agent.py, подтверждаемая кросс-языковым тестом verify_parity.py.',
        },
        {
          id: 'replay',
          title: 'Защита от Replay и TOCTOU',
          metric: 'Окно 30s + Anchor',
          description:
            'Окно расхождения времени 30s, дедупликация nonce с TTL-очисткой и проверка git-якоря (expectedAnchorHash) при каждом решении оператора HITL.',
        },
        {
          id: 'abort',
          title: 'Неблокируемый Emergency Abort',
          metric: '/proc + os.killpg',
          description:
            'Задачи выполняются в фоновых worker-потоках, поэтому EMERGENCY_ABORT мгновенно отменяет ожидающие HITL-гейты, завершает группы процессов через /proc и восстанавливает последний верифицированный git-якорь.',
        },
      ],
      inspector: {
        title: 'Интерактивный инспектор фрейма /ws/bridge',
        subtitle: 'Переключайте сценарии валидации, чтобы увидеть JSON-фрейм, сработавшую проверку и решение шлюза.',
        pipelineTitle: '5-ступенчатый конвейер проверки пакета',
        pipelineStages: {
          secret: 'Secret Gate',
          hmac: 'HMAC-SHA256',
          skew: '30s Skew',
          nonce: 'Nonce TTL',
          anchor: 'Git Anchor',
          decision: 'Decision',
        },
        scenarioLabel: 'Сценарий проверки',
        frameTitle: 'Фрейм протокола (Canonical JSON)',
        checksTitle: 'Конвейер проверок шлюза',
        dispositionLabel: 'Решение моста',
        scenarios: {
          valid: 'Валидный подписанный фрейм',
          missingSecret: 'Отсутствует секрет',
          skew: 'Сдвиг времени > 30s',
          toctou: 'Несовпадение Anchor Hash',
        },
      },
    },
    core: {
      index: '03',
      title: 'Детерминированное ядро и карта репозитория',
      subtitle:
        'Интерактивное дерево vanguard-sre/. Изучите назначение каждого модуля, слои защиты (L2, L3, L4) и перейдите напрямую к исходному коду на GitHub.',
      rollbackDiagram: {
        title: 'Архитектура 3-слойного отката (3-Layer Rollback)',
        subtitle: 'Последовательный откат от групп процессов ОС до git-якоря с опорой на single-writer HMAC WAL и атомарный SHA-256 CAS.',
        clickHint: 'Нажмите на любой слой, чтобы открыть его Python-модуль ниже',
        l4Title: 'L4 · Завершение групп процессов через /proc (os.killpg)',
        l4Desc: 'Находит дочерние деревья процессов в Linux /proc и завершает их через os.killpg без «осиротевших» процессов.',
        l3Title: 'L3 · EffectLedger: идемпотентность и HITL-хук',
        l3Desc: 'Отзывает ожидающие HITL-подтверждения оператора и идемпотентно компенсирует зарегистрированные эффекты.',
        l2Title: 'L2 · WorkspaceManager: откат к git-якорю',
        l2Desc: 'Атомарно восстанавливает файлы workspace к последнему верифицированному git-якорю (expectedAnchorHash).',
        railTitle: 'Контур целостности',
        railWal: 'Transponder HMAC WAL (Schema 1.1)',
        railCas: 'SHA-256 BlobStore CAS',
      },
      treeHeader: 'vanguard-sre/',
      selectHint: 'Выберите модуль для просмотра технической карточки',
      planeLabel: 'Плоскость',
      layerLabel: 'Слой защиты',
      runtimeLabel: 'Среда / Формат',
      mechanismsLabel: 'Ключевые механизмы',
      relatedLabel: 'Связанные модули',
      viewOnGithub: 'Открыть файл на GitHub',
    },
    modes: {
      index: '04',
      title: 'Режимы исполнения (Execution Modes)',
      subtitle:
        'Градация операционных границ: от офлайн-тренировок UI до подписанного детерминированного исполнения на Linux/WSL2.',
      colMode: 'Режим',
      colLlm: 'Вызовы LLM',
      colHost: 'Доступ к хосту',
      colMutation: 'Риск мутаций',
      colScenario: 'Сценарий применения',
      boundaryPreviewTitle: 'Активный контур для режима',
      llmRouterLabel: 'Серверный LLM-роутер',
      wsBridgeLabel: 'Агент /ws/bridge',
      hostFsLabel: 'Файловая система хоста',
      rollbackLabel: '3-слойный откат',
      activeText: 'АКТИВЕН',
      bypassedText: 'ОТКЛЮЧЁН',
      readOnlyText: 'ТОЛЬКО ЧТЕНИЕ (dryRun)',
      armedText: 'ВЗВЕДЁН (L2/L3/L4)',
      simulatedText: 'СИМУЛЯЦИЯ',
    },
    quickStart: {
      index: '05',
      title: 'Быстрый старт и матрица верификации',
      subtitle:
        'Запустите Control Plane и Execution Plane локально с общим HMAC-секретом и прогоните тесты паритета и 500 циклов отказа.',
      reqTitle: 'Системные требования',
      reqControlLabel: 'Control Plane',
      reqControlValue: 'Node.js 22+',
      reqExecLabel: 'Execution Plane',
      reqExecValue: 'Python 3.10+ (pip install websockets) на Linux или WSL2 — требуется для fcntl, os.waitid, os.killpg, /proc',
      tabControl: '1. Control Plane',
      tabExecution: '2. Execution Plane',
      tabVerify: '3. Матрица верификации',
      copyBtn: 'Копировать',
      copiedBtn: 'Скопировано',
      terminalNote: 'Обе плоскости должны использовать идентичный VANGUARD_BRIDGE_HMAC_SECRET. Никогда не копируйте control-plane/.env в execution-plane/.',
      benchmarks: {
        title: 'Телеметрия верификации (Verification Benchmarks)',
        subtitle: 'Воспроизводимые инженерные проверки, выполняемые целью make verify на Linux / WSL2.',
        parityTitle: 'Кросс-языковой паритет (TS ↔ Python)',
        parityMetric: '100% Byte-for-Byte Match',
        parityDetail: 'verify_parity.py подтверждает побайтовую идентичность Canonical JSON и HMAC-SHA256 между protocolSchema.ts и vanguard_bridge_agent.py.',
        sigkillTitle: 'Стресс-тест отказоустойчивости (tests.test_sre)',
        sigkillMetric: '500 / 500 циклов fork+SIGKILL · 0 повреждений WAL',
        sigkillDetail: '500 последовательных инъекций жёсткого сбоя с проверкой single-writer блокировок fcntl WAL, атомарного BlobStore CAS и отката к git-якорю L2.',
        sigkillScaleCaption: '50 сегментов × 10 циклов fork+SIGKILL = 500/500 PASS',
      },
    },
    security: {
      index: '06',
      title: 'Политика безопасности и честные ограничения MVP',
      subtitle:
        'Прозрачные инженерные границы без маркетинговых преувеличений. Изучите модель угроз и текущие ограничения MVP перед использованием LIVE_BRIDGE.',
      specCardTitle: 'Полная криптоспецификация и модель угроз',
      specCardDesc:
        'Детальные криптографические гарантии, схема WAL 1.1, правила Firestore RBAC, SSRF-фильтры и работа с эфемерными секретами описаны в docs/security_spec.md.',
      specCta: 'Открыть docs/security_spec.md',
      mvpTitle: 'Текущие границы MVP',
      mvpItems: [
        {
          label: 'Исполнение под host UID (MVP)',
          status: 'WARNING',
          detail:
            'Текущий MVP Execution Plane запускает код агента под host UID. Изоляция через контейнеры и user namespaces запланирована на следующую фазу харденинга.',
        },
        {
          label: 'Вынос VANGUARD_INVARIANT_SPEC',
          status: 'REQUIRED',
          detail:
            'Держите VANGUARD_INVARIANT_SPEC строго вне VANGUARD_WORKSPACE_DIR, чтобы тестируемые патчи не могли изменить спецификацию инвариантов.',
        },
        {
          label: 'Строгая изоляция .env',
          status: 'FAIL-CLOSED',
          detail:
            'Изолируйте control-plane/.env от хоста или контейнера Execution Plane. В execution-plane/ передаётся только VANGUARD_BRIDGE_HMAC_SECRET.',
        },
        {
          label: 'Проверка отказоустойчивости',
          status: 'VERIFIED',
          detail:
            'Целостность WAL и отката подтверждается тестами execution-plane/tests/test_sre.py (500 циклов fork+SIGKILL) и скриптом python3 verify_parity.py.',
        },
      ],
      footerTagline: 'Fail-closed автономный SRE и движок отката состояния с Zero-Trust границей.',
      footerLicense: 'Лицензия Apache-2.0',
      footerLinksTitle: 'Артефакты репозитория',
      socialsTitle: 'Каналы сообщества',
      socialToast: '{platform} — Демо-ссылка витрины. Актуальный код и обсуждения доступны на GitHub.',
    },
    contact: {
      index: '07',
      title: 'О проекте и обратная связь',
      subtitle:
        'Инженерный контекст инициативы, прямые каналы репозитория и интерактивная демо-форма обращения.',
      aboutTitle: 'О проекте Vanguard SRE',
      aboutBody:
        'Vanguard SRE — open-source инициатива по детерминированному управлению автономными SRE-агентами. Архитектурный цикл жёстко разделяет LLM-планирование в Zero-Trust Control Plane (TypeScript) и детерминированное исполнение в Python Execution Plane с открытой воспроизводимой верификацией.',
      aboutAuthorLabel: 'Автор',
      aboutLicenseLabel: 'Лицензия',
      channels: {
        issuesTitle: 'Репозиторий и Issues',
        issuesDesc: 'Архитектурные предложения, баг-репорты и обсуждения на GitHub.',
        securityTitle: 'Политика безопасности',
        securityDesc: 'Модель угроз, HMAC WAL schema 1.1 и границы MVP в docs/security_spec.md.',
        statusTitle: 'Статус витрины',
        statusDesc: 'Static SPA · Zero-Leak Demo',
      },
      form: {
        title: 'Форма обратной связи (Dispatch)',
        demoBadge: 'Interactive Demo · Local Simulation',
        nameLabel: 'Имя / Handle',
        namePlaceholder: 'например, @sre-engineer',
        emailLabel: 'Email',
        emailPlaceholder: 'engineer@domain.org',
        categoryLabel: 'Категория',
        categories: {
          architecture: 'Architecture Inquiry',
          bug: 'Bug Report',
          security: 'Security Feedback',
          collaboration: 'Collaboration',
        },
        messageLabel: 'Сообщение',
        messagePlaceholder: 'Опишите вопрос, шаги воспроизведения или предложение по сотрудничеству (минимум 10 символов)...',
        minCharsHint: 'мин. 10 симв.',
        submitBtn: 'Отправить обращение',
        dispatchingBtn: 'Отправка...',
        errors: {
          nameRequired: 'Укажите имя или GitHub-никнейм.',
          emailInvalid: 'Введите корректный адрес электронной почты.',
          messageTooShort: 'Сообщение должно содержать минимум 10 символов.',
        },
        receipt: {
          badge: 'DISPATCH LOGGED · DEMO MODE',
          title: 'Локальная квитанция сформирована',
          idLabel: 'ID обращения',
          categoryLabel: 'Категория',
          senderLabel: 'Отправитель',
          demoNotice:
            'Это демонстрационная клиентская форма без реальной отправки на почтовый сервер. Чтобы отправить реальное обращение в проект, нажмите кнопку ниже для создания GitHub Issue.',
          sendAnother: 'Отправить ещё',
          openIssue: 'Открыть как GitHub Issue',
        },
      },
    },
    assistant: {
      fabLabel: 'Vanguard AI',
      title: 'Vanguard AI-ассистент',
      subtitle: 'Гид по репозиторию · Автономный консультант по спецификации',
      modeTooltip:
        'Принцип Zero-Trust: в публичной статической сборке (например, на Vercel) API-ключ LLM намеренно не вшивается в клиентский бандл. Виджет автономно работает через LOCAL_SPEC_ENGINE или автоматически использует серверный LIVE_GEMINI при наличии GEMINI_API_KEY на бэкенде.',
      clearChat: 'Очистить чат',
      closeChat: 'Закрыть ассистента',
      placeholder: 'Спросите про Bridge v2.1, слои отката или файлы...',
      send: 'Отправить',
      thinking: 'Поиск по спецификации...',
      welcome:
        'Автономный гид по репозиторию Sega757/Vanguard-SRE. Спросите об изоляции секретов Zero-Trust, Bridge Protocol v2.1 (код 4003), Arbiter и 3-слойном откате, режимах запуска или тестах SIGKILL.',
      sourcesLabel: 'Ссылки на файлы репозитория',
      fallbackNotice: 'Серверный LLM недоступен — ответ сформирован локальным движком LOCAL_SPEC_ENGINE.',
      starters: [
        'Как работает изоляция секретов Zero-Trust?',
        'Что происходит при EMERGENCY_ABORT?',
        'Объясни Bridge Protocol v2.1 и код 4003',
        'Как реализован 3-слойный откат?',
        'Как запустить тест 500 циклов SIGKILL?',
      ],
    },
  },
};
