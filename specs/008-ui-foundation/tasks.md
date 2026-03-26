---
description: "Task list for 008-ui-foundation — UI baseline, shadcn, MCP, RRDS tokens"
---

# Tasks: UI foundation (design system, shadcn, MCP)

**Input**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)  
**Prerequisites**: plan.md (required), spec.md (required)

**Tests**: Not requested in spec — verification via `npm run build`, `npm run lint`, and [quickstart.md](./quickstart.md) manual steps.

## Notes: CSS, Tailwind, and the design system (read before implementing)

- **We are not throwing away Tailwind or “replacing CSS” with a new stack.** Tailwind stays. The current `frontend/src/index.css` only contains the three `@tailwind` lines; those lines remain the **global style entry**.
- **What changes in `index.css`:** Add **RRDS semantic tokens** as **CSS custom properties** on `:root` and `.dark` (HSL) using **the same names and values** documented in `.specify/memory/design-system.md` (*Design Tokens*, *Dark Mode*, plus *Typography* / *Border Radius* for globals). Add **`@layer base`** (e.g. `body` → `bg-background text-foreground`, border color, font stack). This is **additive**: design system → variables → Tailwind utilities like `bg-primary`.
- **What changes in `tailwind.config.js`:** **Extend** (not delete) with shadcn + RRDS mapping so classes resolve `hsl(var(--…))` per [contracts/theme-token-bridge.md](./contracts/theme-token-bridge.md).
- **What changes in TSX:** **Refactor** placeholders off **raw palette utilities** (`bg-white`, `text-gray-*`, `text-blue-*`) to **semantic** classes (XVI.5). Meaning comes from the design system; **appearance** comes from variables in `index.css`.
- **Order of truth:** `.specify/memory/design-system.md` (SSOT) → `frontend/src/index.css` (runtime values) → Tailwind usage in components.

---

## Format: `[ID] [P?] [Story] Description`

- **[P]**: parallelizable when safe
- **[Story]**: [US1]…[US4] per spec

## Path Conventions

- `frontend/src/`, `frontend/components.json`, `.specify/memory/`, `.cursor/`, `files/design_system.md`

---

## Phase 1: Setup

**Purpose**: Blockers and upstream file presence.

- [x] T001 [P] Verify `files/design_system.md` exists at repository root; if missing, stop and recover source (spec edge case).

---

## Phase 2: Foundational (blocking)

**Purpose**: Canonical doc in memory **before** token port; then shadcn + theme bridge + primitives.

**Checkpoint**: `cd frontend && npm run build` succeeds.

- [x] T002 Ensure `.specify/memory/design-system.md` exists and is current: if missing, copy from `files/design_system.md`; if both exist, reconcile so the **memory** path is canonical and values match intentional RRDS export (FR-001) **before** editing `index.css`.
- [x] T003 Run `npx shadcn@latest init` in `frontend/` (Tailwind v3, TypeScript, `@/*` → `src/*`, components `src/components/ui`, CSS `src/index.css` per [plan.md](./plan.md)); commit `frontend/components.json` and related changes.
- [x] T004 Align `frontend/tailwind.config.js`: `content` includes `src/components/ui`, `tailwindcss-animate` plugin, `theme.extend` colors/radius (and animations) for CSS variables per [contracts/theme-token-bridge.md](./contracts/theme-token-bridge.md) and [research.md](./research.md).
- [x] T005 Expand `frontend/src/index.css`: **retain** `@tailwind base`, `@tailwind components`, `@tailwind utilities`; add `:root` and `.dark` HSL variables from `.specify/memory/design-system.md`; add `@layer base` for body, borders, fonts, `--radius` (FR-004, SC-002).
- [x] T006 Ensure `frontend/src/lib/utils.ts` exports `cn()` with `clsx` + `tailwind-merge` (fix if init misplaced it).
- [x] T007 Verify `frontend/package.json` includes `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tailwindcss-animate`; add any missing entries.
- [x] T008 Run `npx shadcn@latest add` in `frontend/` for: `button` `input` `label` `card` `badge` `separator` `skeleton` `table` `select` `dialog` `dropdown-menu` `tabs` `tooltip` `checkbox` `popover` `scroll-area` ([research.md](./research.md)).
- [x] T009 Run `cd frontend && npm run build` until exit code 0.

---

## Phase 3: User Story 1 — Authoritative visual rules (Priority: P1)

**Goal**: Discoverability of SSOT (SC-001); T002 already satisfied FR-001 content.

**Independent test**: New contributor finds design system path and 8px rule via `frontend/README.md` + opening the doc.

- [x] T010 [US1] Add **Visual source of truth** subsection to `frontend/README.md` with link to `.specify/memory/design-system.md` and explicit **8px spacing grid** statement (SC-001).

---

## Phase 4: User Story 2 — Primitives + MCP (Priority: P2)

**Goal**: MCP + config hygiene (FR-002, FR-003).

**Independent test**: `components.json` valid; `.cursor/mcp.json` includes shadcn MCP; UI folder populated.

- [x] T011 [US2] Run `npx shadcn@latest mcp init --client cursor` from `frontend/`; **merge** shadcn MCP server into `.cursor/mcp.json` without dropping other servers (FR-003).
- [x] T012 [US2] Verify `frontend/components.json` `aliases`/`iconLibrary`/`style` match repo; add MCP troubleshooting line to `frontend/README.md` (run MCP init from `frontend/`).

---

## Phase 5: User Story 3 — Tokens in the running app (Priority: P2)

**Goal**: Stubs and shell use semantic tokens only (US3, XVI.5).

**Independent test**: Dev server — `/` and `/protected` have no `bg-white`, `text-gray-*`, `text-blue-*` in `router.tsx` / `routes/*.tsx`.

- [x] T013 [US3] Refactor `frontend/src/router.tsx` root layout: `bg-background text-foreground` instead of `bg-white text-gray-900`.
- [x] T014 [US3] Refactor `frontend/src/routes/index.tsx`: semantic text/link classes (`text-muted-foreground`, `text-primary`, underline utilities); no raw blue/gray palette utilities.
- [x] T015 [US3] Refactor `frontend/src/routes/protected.tsx`: same semantic rules as index for links and text.
- [x] T016 [P] [US3] *(Optional)* Add `frontend/src/routes/dev-ui-tokens.tsx` with `Button` + `Card` from `@/components/ui/*`; register in `frontend/src/router.tsx` only when `import.meta.env.DEV` (plan verification aid).

---

## Phase 6: User Story 4 — Governance & evidence (Priority: P3)

**Goal**: Insights log, shared README, optional Cursor rule (FR-005, FR-006, FR-008).

**Independent test**: Empty insights log section; `shared/README.md` references XVI.8; optional `.cursor/rules/rrds-design-system.mdc`.

- [x] T017 [US4] Confirm `.specify/memory/component-library-insights.md` has session template and **empty** `## Log entries` (SC-004); fix if drifted.
- [x] T018 [US4] Add `frontend/src/components/shared/README.md` (purpose, `@/components/ui/*` + tokens only, link to Principle XVI.8); keep or remove `.gitkeep` per git non-empty folder rules (FR-006).
- [x] T019 [P] [US4] *(Optional FR-008)* Copy `files/02-cursor-rules-rrds.mdc` → `.cursor/rules/rrds-design-system.mdc`; fix frontmatter `description`; reference Principle XVI.

---

## Phase 7: Polish & verification

- [x] T020 Run `cd frontend && npm run lint`; fix errors in touched files.
- [x] T021 [P] Ripgrep `frontend/src` excluding `frontend/src/components/ui` for `bg-white`, `text-gray-`, `text-blue-`, `bg-blue-` in app/route code; fix or document justified exceptions (XVI.5).
- [x] T022 Execute `specs/008-ui-foundation/quickstart.md` §§3–10 manually; note results in PR.

---

## Dependencies & execution order

- **Phase 2**: Strict sequence T002 → T003 → T004 → T005 → T006 → T007 → T008 → T009 (T004/T005 depend on T003; T008 after theme/utils).
- **Phases 3–6**: Start after Phase 2 **T009** passes; US4/US3 can parallelize with US1/US2 **after** T009 except optional T016 needs UI components (satisfied by T008).
- **Phase 7**: After all in-scope story tasks complete.

### User story dependency

- **US1**: T002 + T010 (doc discoverability).
- **US2**: T011–T012 (MCP + config).
- **US3**: T013–T016 (shell + stubs + optional dev route).
- **US4**: T017–T019 (governance artifacts).

### Parallel opportunities

- After T009: T010, T011, T013 can proceed in parallel if different authors (separate files).
- T016, T019, T021 are marked [P] where independent.

---

## Parallel example (post Phase 2)

```bash
# After T009 green, different developers can split:
Task: "T010 [US1] frontend/README.md design-system pointer"
Task: "T011 [US2] mcp init + .cursor/mcp.json"
Task: "T013 [US3] router.tsx semantic layout"
```

---

## Implementation strategy

1. Complete Phase 1–2 (blocking) — **stop if T009 fails**.
2. **MVP for governance demo**: US1 + US2 + US3 + US4 minimal (skip T016 optional dev route and T019 optional rule if time-boxed).
3. Polish Phase 7 before merge.

---

## Task summary

| Phase | Task IDs | Count |
|-------|-----------|-------|
| Setup | T001 | 1 |
| Foundational | T002–T009 | 8 |
| US1 | T010 | 1 |
| US2 | T011–T012 | 2 |
| US3 | T013–T016 | 4 |
| US4 | T017–T019 | 3 |
| Polish | T020–T022 | 3 |
| **Total** | **T001–T022** | **22** |
