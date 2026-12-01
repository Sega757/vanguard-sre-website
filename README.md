# Vanguard SRE — Interactive Engineering Showcase

[![React 19 / TypeScript](https://img.shields.io/badge/React_19-TypeScript-18181B?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-18181B?style=flat-square&logo=vite&logoColor=646CFF)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-18181B?style=flat-square&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Zero-Leak AI Widget](https://img.shields.io/badge/AI_Widget-Zero--Leak_Hybrid-059669?style=flat-square)](#zero-leak-ai-assistant-architecture)
[![Vercel Ready](https://img.shields.io/badge/Deploy-Vercel_Static_SPA-18181B?style=flat-square&logo=vercel&logoColor=FFFFFF)](#deployment-vercel-static-spa)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-2563EB?style=flat-square)](https://github.com/Sega757/Vanguard-SRE/blob/main/LICENSE)

> **Core Engine Repository:** [https://github.com/Sega757/Vanguard-SRE](https://github.com/Sega757/Vanguard-SRE)  
> **Live Deployment:** <!-- Replace with your Vercel URL, e.g. https://vanguard-sre.vercel.app -->

---

## Purpose & System Scope

This repository is the client-side engineering showcase and interactive specification for **[Vanguard SRE](https://github.com/Sega757/Vanguard-SRE)** — a *Fail-closed Autonomous SRE & State Rollback Engine with a Zero-Trust boundary*.

### Architectural Objective

Evaluating a dual-plane SRE engine typically requires provisioning both a Node.js 22+ Control Plane and a Linux/WSL2 Python 3.10+ Execution Plane (`fcntl`, `os.waitid`, `os.killpg`, `/proc`). This SPA provides a deterministic, visually inspectable interface for reviewing Vanguard SRE's core guarantees directly in the browser without standing up a local Linux/WSL2 host:

- **Zero-Trust Plane Separation:** Visualizes credential boundaries between `control-plane/` (TypeScript / React / Zod / Firebase) and `execution-plane/` (Python 3.10+ / Linux).
- **Bridge Protocol v2.1 (`/ws/bridge`):** Interactive wire-frame verification for fail-closed HMAC-SHA256 (`CLOSE 4003`), Canonical JSON parity, `30s` anti-replay skew, and `expectedAnchorHash` TOCTOU guards.
- **3-Layer State Rollback & Crash Tolerance:** Interactive inspection of `L4 /proc` process termination, `L3 EffectLedger` HITL gating, `L2` git anchoring, single-writer HMAC WAL (schema 1.1), SHA-256 CAS, and `500× fork+SIGKILL` verification metrics.

---

## Interactive Engineering Modules

| Module | Source Component | Engineering Function |
| :--- | :--- | :--- |
| **Hero & Live Telemetry SVG** | `src/components/HeroSection.tsx` | Official `docs/architecture.png` showcase (with resilient vector SVG fallback) and animated SVG execution loop toggling `Nominal Flow` vs `EMERGENCY_ABORT` (`GATE SEVERED` + `KILLPG /proc → RESTORE GIT ANCHOR`). |
| **Architecture & Secret Isolation** | `src/components/ArchitectureSection.tsx` | Interactive focus across `control-plane/`, `/ws/bridge`, and `execution-plane/` paired with a full Secret Isolation Matrix (`DENIED / ISOLATED` vs sole shared `VANGUARD_BRIDGE_HMAC_SECRET`). |
| **Bridge Protocol v2.1 Inspector** | `src/components/BridgeSection.tsx` | 4-card protocol guarantee grid, interactive 5-stage SVG verification pipeline (`Secret Gate → HMAC-SHA256 → 30s Skew → Nonce TTL → Git Anchor → Decision`), and wire-frame inspector (`200 / ACCEPTED`, `CLOSE 4003`, `ANTI-REPLAY`, `TOCTOU GUARD`). |
| **3-Layer Rollback & Repo Explorer** | `src/components/RepoExplorerSection.tsx` | Clickable layered stack (`L4 /proc` → `L3 EffectLedger` → `L2 Git Anchor` + `Transponder WAL / BlobStore CAS` durability rail) wired to a 17-node `vanguard-sre/` file explorer with direct GitHub links. |
| **Execution Modes Matrix** | `src/components/ExecutionModesSection.tsx` | Interactive operational boundary comparison for `MOCK_DEMO`, `AI_SANDBOX`, and `LIVE_BRIDGE` (`dryRun: true` vs local Linux/WSL2 host execution). |
| **Quick Start & Benchmarks** | `src/components/QuickStartSection.tsx` | Tabbed CLI terminal (`Control Plane`, `Execution Plane`, `Verify Matrix`) with clipboard copy and Verification Benchmarks panel (`TS ↔ Python` 100% byte-for-byte parity, 50-segment `500/500 fork+SIGKILL` stability chart). |
| **Security Scope, Contact & Footer** | `src/components/SecurityAndFooter.tsx`<br>`src/components/ContactSection.tsx` | Honest MVP boundary disclosure (`host UID`, `VANGUARD_INVARIANT_SPEC` isolation), validated local feedback dispatch demo with `VGD-XXXX` receipt and `Open as GitHub Issue` generator, plus Developer Channels bar with non-blocking toast. |
| **Localization & Theme Engine** | `src/data/i18n.ts`<br>`src/components/Header.tsx` | Full instant `EN / RU` dictionary preserving exact technical identifiers (`EMERGENCY_ABORT`, `VANGUARD_BRIDGE_HMAC_SECRET`, CLI commands) and zero-flash `Dark / Light` theme toggle (`#09090B` / `#FAFAFA`). |

---

## Zero-Leak AI Assistant Architecture

The embedded **Vanguard AI Assistant** (`src/components/AiAssistant.tsx`) follows the same Zero-Trust posture as the core engine: **LLM API keys are never embedded into the client bundle**.

```text
Browser SPA (AiAssistant.tsx)
   │
   ├── GET /api/assistant/status (checks res.ok && Content-Type: application/json)
   │
   ├──[1] Local Dev / Backend Runtime (GEMINI_API_KEY configured on server)
   │       │
   │       ▼
   │   Express Proxy (server.ts) ──► @google/genai (gemini-2.5-flash)
   │       │                         systemInstruction: assistantSpecPrompt.ts
   │       ▼
   │   Mode: LIVE_GEMINI (server-only secret, zero client exposure)
   │
   └──[2] Static Production / Vercel (no backend route or key unset)
           │
           ▼
       Deterministic Engine (src/data/assistantKnowledge.ts)
           │
           ▼
       Mode: LOCAL_SPEC_ENGINE (offline EN/RU intent router + GitHub file links)
```

| Mode | Trigger Condition | Execution Path | Client Key Exposure |
| :--- | :--- | :--- | :--- |
| **`LIVE_GEMINI`** | Express runtime (`server.ts`) active with server-side `GEMINI_API_KEY` | `POST /api/assistant/chat` → `@google/genai` (`gemini-2.5-flash`) grounded in `src/data/assistantSpecPrompt.ts` | **None** (server-side only) |
| **`LOCAL_SPEC_ENGINE`** | Static deployment (Vercel `dist/`), missing key, or upstream failure | Client detects non-OK or non-JSON status silently and routes queries to `src/data/assistantKnowledge.ts` with direct links to `Sega757/Vanguard-SRE` | **None** (zero network calls required) |

---

## Repository Layout

```text
.
├── .env.example                          # Optional server-side GEMINI_API_KEY template
├── .gitignore
├── index.html                            # Inter & JetBrains Mono fonts, OG meta, default dark class
├── metadata.json                         # Application metadata manifest
├── package.json                          # Vite SPA build + Express dev/start scripts
├── README.md                             # This specification
├── server.ts                             # Local dev Express server & /api/assistant/* Gemini proxy
├── tsconfig.json                         # Strict TypeScript compiler configuration
├── vercel.json                           # Static SPA deployment & rewrite configuration for Vercel
├── vite.config.ts                        # Vite + React + Tailwind CSS v4 configuration
└── src/
    ├── App.tsx                           # Root layout, EN/RU & Dark/Light state orchestration
    ├── index.css                         # Tailwind v4 @custom-variant dark, grids & SVG animations
    ├── main.tsx                          # React 19 entry point
    ├── components/
    │   ├── AiAssistant.tsx               # Global Zero-Leak hybrid assistant widget
    │   ├── ArchitectureSection.tsx       # Zero-Trust plane split & Secret Isolation Matrix
    │   ├── BridgeSection.tsx             # Bridge v2.1 Bento grid, 5-stage SVG pipeline & Frame Inspector
    │   ├── ContactSection.tsx            # About Vanguard SRE & local feedback dispatch demo
    │   ├── ExecutionModesSection.tsx     # MOCK_DEMO / AI_SANDBOX / LIVE_BRIDGE comparison matrix
    │   ├── Header.tsx                    # Sticky navigation, 1-click EN/RU & Dark/Light controls
    │   ├── HeroSection.tsx               # 2-column Hero showcase & animated SVG execution circuit
    │   ├── QuickStartSection.tsx         # Tabbed CLI terminal & Verification Benchmarks telemetry
    │   ├── RepoExplorerSection.tsx       # Interactive 3-Layer Rollback stack & 17-node file tree
    │   └── SecurityAndFooter.tsx         # Honest MVP security boundaries, Footer & Socials toast
    └── data/
        ├── assistantKnowledge.ts         # Deterministic bilingual LOCAL_SPEC_ENGINE knowledge base
        ├── assistantSpecPrompt.ts        # Authoritative systemInstruction for server-side Gemini
        ├── i18n.ts                       # Strictly typed EN / RU translation dictionary
        └── repoData.ts                   # Repository tree, secret matrix, Bridge v2.1 & CLI data
```

---

## Local Development & Verification

### Prerequisites

- **Node.js 20+** (Node.js 22+ recommended to align with Vanguard SRE Control Plane)
- **npm**

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Run local development server (serves Vite SPA + /api/assistant/* on http://localhost:3000)
npm run dev
```

By default, running without a `.env` file starts the AI widget cleanly in **`LOCAL_SPEC_ENGINE`** mode.

### Optional: Enable Local `LIVE_GEMINI` Proxy

To test the server-side Gemini proxy locally without exposing keys to the browser:

```bash
cp .env.example .env
# Edit .env and set GEMINI_API_KEY="your-key"
npm run dev
```

### Static Type Check & Production Build

```bash
npx tsc --noEmit && npm run build
```

---

## Deployment (Vercel Static SPA)

This project builds into a zero-dependency static bundle in `dist/` and deploys to Vercel in a single step using the included `vercel.json`:

| Vercel Setting | Value |
| :--- | :--- |
| **Framework Preset** | `Vite` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Environment Variables** | **None required** (`LOCAL_SPEC_ENGINE` activates automatically in Zero-Leak static mode) |

---

## Transparent Showcase Boundaries & License

In keeping with Vanguard SRE's engineering transparency:

- **Contact / Feedback Dispatch (`#contact`):** Operates strictly as an interactive client-side demo (`Interactive Demo · Local Simulation`). It does not collect PII or transmit payloads to an external mail server. Submitting the form generates a local reference receipt (`VGD-XXXX`) and provides an **Open as GitHub Issue** button pre-populated for `Sega757/Vanguard-SRE`.
- **Developer Channels (Footer):** The **GitHub** icon links directly to [https://github.com/Sega757/Vanguard-SRE](https://github.com/Sega757/Vanguard-SRE). The remaining community icons (`X`, `Reddit`, `Discord`, `Telegram`, `LinkedIn`) are explicit showcase placeholders that trigger a non-blocking informational toast pointing to GitHub.
- **Core Engine Scope:** Runtime execution invariants, host UID MVP limitations, and full threat-model details are maintained upstream in [`docs/security_spec.md`](https://github.com/Sega757/Vanguard-SRE/blob/main/docs/security_spec.md).

### License

Distributed under the **Apache-2.0 License**, matching the upstream core repository ([`Sega757/Vanguard-SRE/LICENSE`](https://github.com/Sega757/Vanguard-SRE/blob/main/LICENSE)).
