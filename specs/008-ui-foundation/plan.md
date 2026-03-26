# Implementation Plan: UI foundation (design system, shadcn, MCP)

**Branch**: `008-ui-foundation` | **Date**: 2026-03-26 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/008-ui-foundation/spec.md`

## Summary

Establish a **reproducible frontend baseline** so future CMMS screens comply with **constitution
Principle XVI**: canonical RRDS rules in `.specify/memory/design-system.md`, **shadcn/ui**
primitives under `frontend/src/components/ui/`, **semantic CSS variables** in
`frontend/src/index.css` aligned to the design system, **shadcn MCP** configuration in
`.cursor/mcp.json`, **`cn()`** helper and **Lucide** icons, a **component insights log** template
with an empty session log, **`shared/`** compositions folder with README, and **optional**
`.cursor/rules/rrds-design-system.mdc`. Refactor existing placeholder routes to use **semantic
tokens only** (remove raw palette classes). **No new product journeys**, **no backend changes**.

**Verification (non-product):** After merge, developers can run the app locally and confirm tokens
+ a minimal composition render correctly; optional **dev-only** route (see §7) may be added in
implementation if tasks call for it — not a product screen.

---

## Technical Context

**Language/Version**: TypeScript ~5.6 (strict), Node 20 LTS  
**Primary Dependencies**: React 18.3, Vite 6, TanStack Router 1.x, TanStack Query 5.x, Tailwind CSS
3.4, PostCSS, Autoprefixer — **to add**: shadcn/ui (Radix-based), `class-variance-authority`,
`clsx`, `tailwind-merge`, `tailwindcss-animate`, `lucide-react`  
**Storage**: N/A (no new persistence)  
**Testing**: ESLint; manual visual + token audit per [quickstart.md](./quickstart.md); Playwright
unchanged this feature  
**Target Platform**: Browser (Vite dev + production build); Windows + Linux CI  
**Project Type**: Web frontend (CMMS SPA)  
**Performance Goals**: N/A beyond default Vite/React; no heavy new runtime  
**Constraints**: Constitution I–XVI; **no** raw hex / arbitrary Tailwind color utilities for product
UI (XVI.5); primitives **only** from `@/components/ui/*`; **Lucide-only** icons; path alias `@/*` →
`src/*` (existing `tsconfig.json`)  
**Scale/Scope**: Single-repo `frontend/`; baseline component set (see research.md), not every
shadcn component

---

## Constitution Check

*GATE: Passed before Phase 0. Re-checked after Phase 1 design below.*

| Gate | Status | Evidence / action |
|------|--------|-------------------|
| Principles I–IV, VI–XIII | **Pass** | No backend/schema changes; no new API surface |
| Principle V structure | **Pass** | Uses `frontend/src/components/ui/` and `shared/` per plan |
| Principle XVI | **Pass** | DS file, `index.css` bridge, MCP, insights log, shared README, token-only stubs |
| New dependencies | **Pass** | shadcn stack justified; document in research.md |
| Phase 0 greenfield | **N/A** | Not bootstrap phase constraint violation |

**Principle XVI checklist (this feature):**

- [x] `.specify/memory/design-system.md` — present; sync from `files/design_system.md` if missing
      or stale (FR-001).
- [x] `frontend/src/index.css` — will define HSL variables matching design-system semantics
      (FR-004).
- [x] `frontend/components.json` + shadcn init — created during implementation.
- [x] `.cursor/mcp.json` — shadcn MCP server entry added (FR-003); merge with any existing servers.
- [x] `.specify/memory/component-library-insights.md` — template + empty log entries (FR-005).
- [x] `frontend/src/components/shared/README.md` — purpose + link to XVI.8 (FR-006).
- [x] Existing `router.tsx` / placeholder pages — refactored off `bg-white`, `text-gray-*`,
      `text-blue-*` to semantic tokens.

**Post-design re-check:** Artifacts in this plan (research, data-model, contracts, quickstart)
align with XVI; no unjustified violations. **Complexity Tracking** empty.

---

## Project Structure

### Documentation (this feature)

```text
specs/008-ui-foundation/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1 (logical artifacts)
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1 (conventions, not OpenAPI)
└── tasks.md             # Phase 2 (/speckit.tasks)
```

### Source Code (repository root)

```text
frontend/
├── components.json              # shadcn config (new)
├── src/
│   ├── index.css                # @layer base + RRDS CSS variables (:root, .dark)
│   ├── lib/utils.ts             # cn() — new
│   ├── components/
│   │   ├── ui/                  # shadcn primitives only
│   │   └── shared/              # compositions + README.md
│   ├── router.tsx               # root layout: semantic background/foreground
│   └── routes/                  # placeholder pages: token-only classes
.specify/memory/
├── design-system.md             # canonical SSOT (sync from files/ if needed)
└── component-library-insights.md  # template + empty "## Log entries"
.cursor/
├── mcp.json                     # shadcn MCP (+ preserve other servers)
└── rules/
    └── rrds-design-system.mdc   # optional (FR-008); copy from files/02-cursor-rules-rrds.mdc
files/
└── design_system.md             # upstream bootstrap source for memory file
```

**Structure Decision**: CMMS **frontend** only; all UI primitives live under
`frontend/src/components/ui/`; compositions under `shared/` per XVI.8.

---

## Phase 0: Research

**Output:** [research.md](./research.md)

Resolved decisions (summary — see file for full rationale):

1. **shadcn init** in `frontend/` with Tailwind 3.4 (already present); do **not** migrate to Tailwind
   v4 in this feature.
2. **Style base**: align `components.json` / tailwind theme with shadcn **New York** defaults where
   compatible, but **color semantics** come from `.specify/memory/design-system.md` tables, not
   default zinc palette alone.
3. **Theme bridge**: Implement full `:root` and `.dark` HSL variables per design-system **Design
   Tokens** and **Dark Mode** sections; extend `tailwind.config.js` with `borderRadius`, `colors`
   mapping to `hsl(var(--token))`, and `tailwindcss-animate`.
4. **Minimum primitive set** (batch `npx shadcn@latest add …`): `button`, `input`, `label`,
   `card`, `badge`, `separator`, `skeleton`, `table`, `select`, `dialog`, `dropdown-menu`, `tabs`,
   `tooltip`, `checkbox`, `popover`, `scroll-area`. **Defer** `form` + RHF + Zod until a feature
   needs complex forms (reduces scope); document in research.
5. **MCP**: Run `npx shadcn@latest mcp init --client cursor`; commit resulting **merge** into
   `.cursor/mcp.json` (current repo has `"mcpServers": {}` — populate shadcn entry without dropping
   future servers).
6. **next-themes**: Design system mentions `next-themes`; this app uses Vite SPA. **Defer**
   `next-themes` for this PR; ship `.dark` CSS variables and document manual `class="dark"` on
   `<html>` for dark verification, or add `next-themes` in a follow-up if product requires toggle.
7. **Router doc drift**: Design system Quick Reference still mentions `react-router-dom`; **repo
   standard is TanStack Router** — implementation follows repo; optional doc fix in design-system
   later (non-blocking).

---

## Phase 1: Design & Contracts

### 1.1 Logical artifacts

**Output:** [data-model.md](./data-model.md)

Describes **governance artifacts** (not SQL tables): design-system document, theme token set,
primitive catalog, insights log, shared-folder convention.

### 1.2 Contracts

**Output:** [contracts/](./contracts/)

- [component-import-conventions.md](./contracts/component-import-conventions.md) — import paths,
  forbidden patterns (XVI.5).
- [theme-token-bridge.md](./contracts/theme-token-bridge.md) — SSOT order: design-system.md →
  `index.css` → Tailwind theme extension.

No REST/OpenAPI contracts (frontend-only foundation).

### 1.3 Quickstart

**Output:** [quickstart.md](./quickstart.md) — clone, install, MCP, token audit, build/lint.

### 1.4 Implementation notes (for tasks)

1. **FR-001**: If `.specify/memory/design-system.md` missing, copy from `files/design_system.md`. If
   both exist, ensure memory file is the **canonical** tracked path; reconcile diff if intentional.
2. **FR-002 / FR-003**: `npx shadcn@latest init` then `add` primitives; then `mcp init`.
3. **FR-004**: Port HSL custom properties from design-system into `index.css`; add `@layer base`
   for border/typography defaults per design-system **Typography** / **Border Radius** where
   specified.
4. **Stub pages**: Update `frontend/src/router.tsx` root wrapper and
   `frontend/src/routes/index.tsx` (and `protected.tsx` if present) to use `bg-background`,
   `text-foreground`, `text-primary`, `text-muted-foreground`, `border-border`, etc.
5. **FR-008 (optional)**: Copy `files/02-cursor-rules-rrds.mdc` → `.cursor/rules/rrds-design-system.mdc`
   (adjust frontmatter `description` if needed). **Recommended** for agent consistency.
6. **Dev-only verification (optional task)**: Add route e.g. `/__dev/ui-tokens` registered only when
   `import.meta.env.DEV` is true, rendering `Button` + `Card` with semantic classes — **not**
   linked from product nav. If tasks skip this, rely on quickstart manual checks only.

---

## Constitution Check (post-design)

All Phase 1 artifacts reinforce Principle XVI. **Proceed to `/speckit.tasks`** to break down
ordered work (init → tokens → components → MCP → docs → stub token migration → optional rule file).

---

## Complexity Tracking

> No violations requiring justification.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |
