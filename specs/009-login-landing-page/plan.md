# Implementation Plan: Perceptiv login and landing screen

**Branch**: `009-login-landing-page` | **Date**: 2026-03-26 | **Spec**: `specs/009-login-landing-page/spec.md`
**Input**: Feature specification from `specs/009-login-landing-page/spec.md`

## Summary

Build the unauthenticated User Management login landing page using screenshot-driven composition and RRDS design-system tokens, integrating with the existing auth contract (`POST /api/v1/auth/login`) and enforcing clarified behavior: request-access link (no self-registration), 5-attempt lockout UX messaging, deep-link return priority, and `/platform` default fallback.

## Technical Context

**Language/Version**: TypeScript ~5.6 (strict), React 18.3  
**Primary Dependencies**: Vite 6, TanStack Router, TanStack Query, shadcn/ui, Tailwind CSS, lucide-react  
**Storage**: Browser session state for auth tokens/session material (implementation detail finalized in tasks; no persistent plaintext secrets)  
**Testing**: Frontend lint (`npm run lint`), TypeScript build (`npm run build`), Playwright (targeted login flow E2E)  
**Target Platform**: Web SPA (desktop-first; responsive down to 320px)  
**Project Type**: Web application (frontend + backend API integration)  
**Performance Goals**: User can complete valid sign-in in under 60 seconds (SC-001); no visible layout shift that blocks form interaction on first render  
**Constraints**: RRDS token-only styling, 8px spacing grid, shadcn MCP-first component validation, no self-registration/forgot-password in this feature, generic 401 auth messaging only  
**Scale/Scope**: Single route (`/usermanagement/login`) + auth integration + redirect handling for module/platform entry

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Phase 0 Gate

- **I. Layered Architecture**: PASS — confined to presentation + API client integration boundaries.
- **II. Async-by-Default**: PASS — login and current-user fetch modeled as async network interactions.
- **III. API Contract-First**: PASS — explicit references to `specs/006-own-auth-authorization/contracts/auth-api.md` and 007 parent contracts for post-login operations.
- **IV. DB Change Discipline**: PASS — no schema changes in this feature.
- **V. Frontend Structure**: PASS — route/page/component work under `frontend/src/*`; shared decorative component (if needed) under `frontend/src/components/shared/`.
- **VI. Security & Secrets**: PASS — no credential logging, generic auth errors, no plaintext token persistence requirement introduced.
- **VII. Observability**: PASS — reuse existing auth/audit backend events; frontend adds user-safe error states only.
- **VIII. Authentication/RBAC**: PASS — login and authorization behavior follows FRD + auth contract.
- **IX. Testing Discipline**: PASS — plan includes unit/integration/E2E test coverage for happy path and auth failures.
- **X. Backward Compatibility**: PASS — additive UI route and no API contract mutations.
- **XI. Quality Gates**: PASS — lint/build/E2E in quickstart.
- **XII. SOC 2 Controls**: PASS — no secrets in logs; auth event behavior remains contract-compliant.
- **XIII. SpecKit Alignment**: PASS — spec?plan traceability maintained.
- **XIV. Route Convention**: PASS — module-prefixed `/usermanagement/login`, platform fallback `/platform`.
- **XV. Visual Reference Precedence**: PASS — screenshot drives composition only; style from design system.
- **XVI. Design System & Component Library Enforcement**: PASS with note — shadcn MCP registry currently unreachable due to TLS trust issue; fallback to local `frontend/src/components/ui/*` inventory is allowed by spec and must be re-validated when MCP connectivity is restored.

### Post-Phase 1 Re-check

- PASS — generated artifacts preserve all gates; no unresolved constitutional violations.

## Project Structure

### Documentation (this feature)

```text
specs/009-login-landing-page/
+-- plan.md
+-- research.md
+-- data-model.md
+-- quickstart.md
+-- contracts/
¦   +-- login-page-ui-contract.md
¦   +-- auth-integration-contract.md
+-- tasks.md            # generated later by /speckit.tasks
```

### Source Code (repository root)

```text
backend/
+-- app/

frontend/
+-- src/
¦   +-- routes/
¦   +-- components/
¦   ¦   +-- ui/
¦   ¦   +-- shared/
¦   +-- lib/
¦   +-- index.css
+-- components.json

specs/
+-- 009-login-landing-page/
```

**Structure Decision**: Use existing monorepo web-app layout (`backend/`, `frontend/`) and keep this feature frontend-first with API contract consumption only.

## Phase 0: Research Plan

Research inputs to resolve and lock decisions:

1. Auth error handling and lockout UX behavior from FRD §5.0.6/5.0.8 and auth contract.
2. Redirect policy for deep-link return and `/platform` fallback with module-prefixed routes.
3. RRDS token mapping for screenshot composition, including custom decorative trend strip gap policy.
4. MCP reliability fallback strategy when shadcn registry cannot be queried (TLS/certificate issue).
5. Cross-reference boundaries for 007 `updatedAt` conventions to avoid misapplying to login request.

Output file: `specs/009-login-landing-page/research.md`.

## Phase 1: Design & Contracts

1. **Data model extraction** ? `data-model.md` (credentials payload, auth response/session material, view model, redirect context, lockout state).
2. **Interface contracts** ? `contracts/login-page-ui-contract.md` and `contracts/auth-integration-contract.md`.
3. **Quickstart / validation flow** ? `quickstart.md` with local verification, lint/build/test sequence, and MCP connectivity retest.
4. **Agent context update** via `.specify/scripts/powershell/update-agent-context.ps1 -AgentType cursor-agent`.

## Implementation Strategy (Phase 2 prep)

1. Route shell and unauthenticated page entry (`/usermanagement/login`).
2. Form composition with shadcn primitives (`Card`, `Input`, `Label`, `Button`, optional `Badge`) and token-only classes.
3. API integration to `POST /api/v1/auth/login`; parse structured error payloads.
4. State handling: pending, validation errors, generic auth failure, tenant-inactive (403), temporary lockout UI disable, retry countdown display.
5. Redirect logic: preserved return URL first; else `/platform`.
6. Decorative panel implementation using existing primitives; if trend strip remains a gap, implement shared presentational component + README.
7. Tests and evidence logging in `.specify/memory/component-library-insights.md`.

## Complexity Tracking

No constitutional violations requiring exception.
