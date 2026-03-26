# Tasks: Perceptiv login and landing screen

**Input**: Design documents from `specs/009-login-landing-page/`  
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Referenced sources (must be enforced in tasks):**
- FRD: `ref_docs/CMMS_User_Management_FRD.md` (�5.0.6, �5.0.8)
- Auth contract: `specs/006-own-auth-authorization/contracts/auth-api.md`
- 007 contracts: `specs/007-user-management-api/contracts/*.md`
- 007 contract updates: `specs/007-user-management-api/subspecs/updatedat-null-request-schemas/contract-updates.md`
- Design system SSOT: `.specify/memory/design-system.md`
- Insights log: `.specify/memory/component-library-insights.md`

**Organization**: Tasks are grouped by user story so each story can be implemented and tested independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependency)
- **[Story]**: `US1`, `US2`, `US3`
- All tasks include explicit paths
- **Hard rule**: Every UI task MUST include acceptance criteria with **item 1 = explicit MCP step**

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Validate environment, references, and feature baseline.

- [X] T001 Validate source references exist and align (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `quickstart.md`) in `specs/009-login-landing-page/`.
- [X] T002 Validate component tooling configuration in `frontend/components.json` and `.cursor/mcp.json`; append setup evidence to `.specify/memory/component-library-insights.md`.
- [X] T003 Create/verify feature files:
  - `frontend/src/routes/usermanagement/login.tsx`
  - `frontend/src/features/auth/login-page.tsx`
  - `frontend/src/features/auth/login.types.ts`
  - `frontend/src/features/auth/api/login.api.ts`
  - `frontend/src/features/auth/redirect.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Mandatory screenshot decomposition + MCP discovery protocol.  
**CRITICAL**: No UI implementation starts before this phase is complete.

- [X] T004 [US2] Execute mandatory screenshot decomposition and component discovery workflow using `specs/009-login-landing-page/spec.md` and write the first full session entry in `.specify/memory/component-library-insights.md`.
  - Acceptance criteria:
    1. **MCP step first**: Query MCP to list available/installed components and log tool name + response summary.
    2. Describe each screenshot region in plain text (no code).
    3. State component type candidate for each region.
    4. Query MCP to get exact API for each selected component.
    5. Install missing components with `npx shadcn@latest add {name}` (if any).
    6. Map each screenshot region -> chosen component + reason.
    7. Map each visible color/status -> RRDS token + rule reference from `.specify/memory/design-system.md`.
    8. Write draft insights log entry in `.specify/memory/component-library-insights.md` **before any other UI task starts**.
    9. Include this checklist in the log entry:
       - [ ] Every screenshot region has a named component
       - [ ] Every MCP query is recorded with tool name + response summary
       - [ ] Every status/color in reference has a named RRDS token
       - [ ] Gaps Found section lists anything not in shadcn
       - [ ] Insights log entry is written before any other task starts
- [X] T005 Define auth integration boundary notes in `frontend/src/features/auth/api/login.contract.ts` based on:
  - `specs/006-own-auth-authorization/contracts/auth-api.md`
  - `specs/007-user-management-api/subspecs/updatedat-null-request-schemas/contract-updates.md` (post-login only)
- [X] T006 [P] Implement typed API DTOs and parsers in:
  - `frontend/src/features/auth/login.types.ts`
  - `frontend/src/features/auth/api/login.api.ts`
- [X] T007 [P] Implement redirect policy helper (`returnTo` priority, `/platform` fallback) in `frontend/src/features/auth/redirect.ts`.
- [X] T008 Wire unauthenticated route entry for `/usermanagement/login` in `frontend/src/routes/usermanagement/login.tsx`.

**Checkpoint**: Foundation complete; user-story implementation may begin.

---

## Phase 3: User Story 1 - Sign in with email and password (Priority: P1) MVP

**Goal**: Deliver contract-compliant login flow and redirect behavior.

**Independent Test**: Valid credentials redirect correctly; invalid credentials remain generic; tenant inactive handling works.

- [X] T009 [US1] Implement login form state and validation in `frontend/src/features/auth/login-form.state.ts`.
  - Acceptance criteria:
    1. **MCP step first**: Re-query MCP for form primitives (`input`, `label`, `button`, `card`) and log usage evidence.
    2. Email/password required validation occurs before API call.
    3. Submit state prevents duplicate submissions.
- [X] T010 [US1] Build login form UI in `frontend/src/features/auth/login-page.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Verify exact APIs/variants for all UI primitives used; append MCP evidence.
    2. Uses only `@/components/ui/*` primitives.
    3. No self-registration or forgot-password affordance appears.
- [X] T011 [US1] Integrate `POST /api/v1/auth/login` in `frontend/src/features/auth/api/login.api.ts` and `frontend/src/features/auth/login-page.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Query MCP for any newly introduced UI primitive used in this task (if none, explicitly log �no new primitive�).
    2. Request/response match `specs/006-own-auth-authorization/contracts/auth-api.md`.
    3. 401 mapping stays generic; 403 mapping is safe/user-facing.
- [X] T012 [US1] Implement post-login redirect resolution in `frontend/src/features/auth/redirect.ts` and consume in `frontend/src/features/auth/login-page.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Confirm no new UI primitive requirements via MCP and log result.
    2. Redirect order: `returnTo` first, else `/platform`.
- [X] T013 [US1] Add route integration for `/usermanagement/login` in `frontend/src/routes/usermanagement/login.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Confirm route UI shell primitives via MCP and log result.
    2. Unauthenticated users can access route; successful login exits route.

**Checkpoint**: US1 independently functional.

---

## Phase 4: User Story 2 - Understand the product before signing in (Priority: P2)

**Goal**: Deliver screenshot-aligned composition with RRDS token compliance.

**Independent Test**: Landing composition matches decomposition; form remains usable.

- [X] T014 [US2] Implement split layout shell in `frontend/src/features/auth/login-page.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Verify layout-related primitives via MCP and log evidence.
    2. Composition follows screenshot region plan only (not pixel/hex copying).
- [X] T015 [P] [US2] Implement narrative/branding block in `frontend/src/features/auth/login-landing-panel.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Verify `badge`/`card`/text container primitives via MCP and log evidence.
    2. Typography and spacing use RRDS scales only.
- [X] T016 [P] [US2] Implement metric strip region in `frontend/src/features/auth/login-metric-strip.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Verify component APIs used for metric tiles/status chips via MCP.
    2. Every status color maps to semantic RRDS token and is logged.
- [X] T017 [US2] Implement trend-strip gap solution in:
  - `frontend/src/components/shared/login/AssetHealthTrend.tsx`
  - `frontend/src/components/shared/login/README.md`
  - Acceptance criteria:
    1. **MCP step first**: Verify gap still exists after MCP queries and log �Gaps Found� evidence.
    2. Shared component uses only RRDS tokens + approved primitives.
    3. README includes props, usage, and token constraints.
- [X] T018 [US2] Implement left footer trust items and right-panel integration in `frontend/src/features/auth/login-page.tsx` and `frontend/src/features/auth/login-landing-panel.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Verify any newly used primitives/icons via MCP and log evidence.
    2. Layout remains usable down to 320px.
- [X] T019 [US2] Finalize component mapping + token mapping tables in `.specify/memory/component-library-insights.md`.
  - Acceptance criteria:
    1. **MCP step first**: Final query sweep (or explicit MCP unavailability note) logged with tool names.
    2. Every screenshot region has named component mapping with reason.
    3. Every color/status has RRDS token + design-system rule reference.

**Checkpoint**: US2 independently functional and auditable.

---

## Phase 5: User Story 3 - Recover from errors and complete sign-in safely (Priority: P2)

**Goal**: Deliver lockout UX, safe error behavior, and accessibility support.

**Independent Test**: Empty fields, invalid credentials, lockout threshold, network failures are all handled safely.

- [X] T020 [US3] Implement lockout state handling in `frontend/src/features/auth/login-form.state.ts`.
  - Acceptance criteria:
    1. **MCP step first**: Verify any new primitives required for lockout UI and log result.
    2. 5 failed attempts trigger 15-minute disabled sign-in behavior.
- [X] T021 [US3] Implement lockout messaging and disabled CTA in `frontend/src/features/auth/login-page.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Verify button/error display APIs via MCP and log evidence.
    2. Message remains neutral/non-enumerating.
- [X] T022 [US3] Implement network-error retry behavior in `frontend/src/features/auth/api/login.api.ts` and `frontend/src/features/auth/login-page.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Verify any new alert/toast primitives via MCP and log evidence.
    2. Retry flow preserves email field and allows resubmit.
- [X] T023 [US3] Enforce accessibility requirements in `frontend/src/features/auth/login-page.tsx`.
  - Acceptance criteria:
    1. **MCP step first**: Verify final APIs for `input`, `label`, `button` and log evidence.
    2. All controls are keyboard reachable, labeled, and focus-visible.
- [X] T024 [US3] Confirm policy exclusions in `frontend/src/features/auth/login-page.tsx`:
  - no self-registration
  - no forgot-password flow
  - secondary action routes to request-access/contact-admin
  - Acceptance criteria:
    1. **MCP step first**: Verify any related link/button primitive usage and log evidence.
    2. UI matches clarifications FR-011 and FR-014.

**Checkpoint**: US3 independently functional and compliant.

---

## Phase 6: Polish & Cross-Cutting

- [X] T025 [P] Run RRDS compliance sweep across:
  - `frontend/src/features/auth/*.tsx`
  - `frontend/src/components/shared/login/*.tsx`
  - Acceptance criteria:
    1. **MCP step first**: Final primitive verification sweep via MCP and log evidence.
    2. No raw hex/rgb/inline style/arbitrary token classes remain.
- [X] T026 [P] Finalize `.specify/memory/component-library-insights.md` session entry with:
  - complete MCP query log
  - region->component map
  - color/status->token map
  - Gaps Found section
  - required checklist completion marks
- [ ] T027 Execute quickstart verification steps and record outcomes in `specs/009-login-landing-page/quickstart.md`.
- [X] T028 Run frontend quality gates:
  - `npm run lint`
  - `npm run build`
  - record outcomes in `specs/009-login-landing-page/quickstart.md`
- [X] T029 Validate contract boundary notes remain correct in:
  - `specs/009-login-landing-page/contracts/auth-integration-contract.md`
  - `frontend/src/features/auth/api/login.contract.ts`

---

## Mandatory Structured Process Task (must execute first)

- [X] T030 Execute this exact 8-step structured process and capture evidence in `.specify/memory/component-library-insights.md` before any other UI build task:
  1. Describe each region (what it is, what data it shows)
  2. Describe user actions in each region
  3. Query MCP � list all components
  4. For each region, decide component fit **after MCP results**
  5. Query MCP � get exact API for each chosen component
  6. Verify/install missing (`npx shadcn@latest add {name}`)
  7. Token mapping (visible status/color -> RRDS token + design rule)
  8. Write insights log entry

---

## Dependencies & Execution Order

- Phase 1 -> Phase 2 -> US phases -> Polish.
- T030 + T004 are hard blockers before any UI implementation task (T009 onward).
- US1 must be complete before US3 lockout/error hardening.
- US2 can run after foundation, partially in parallel with late US1 stabilization.

### Parallel Opportunities

- T006 and T007 in parallel.
- T015 and T016 in parallel after T014.
- T025 and T026 in parallel.

---

## Final Reflection Requirement

After completing implementation evidence tasks, include this exact question and answer in `.specify/memory/component-library-insights.md`:

- **Question**: "Is there anything in the screenshot that you would have built differently if you had not been given this structured process? If yes, describe it."
- **Answer**: [Required, explicit]

---

## Notes

- This task list intentionally duplicates MCP-first checks across UI tasks to enforce constitution compliance.
- If MCP registry is unreachable due to TLS/proxy issues, each MCP step must log the failure and fallback path (local component inventory + `frontend/components.json`) and then retry later.
