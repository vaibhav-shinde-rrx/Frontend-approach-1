# Quickstart: verify UI foundation (008-ui-foundation)

**Audience**: Developers and reviewers after [plan](./plan.md) is implemented.

## 1. Prerequisites

- Node 20 LTS, npm
- Repo root: `CMMS-v2`

## 2. Install and build

```bash
cd frontend
npm ci
npm run build
npm run lint
```

Expect **no** ESLint errors. Build must succeed with new shadcn components and `cn()` usage.

## 3. Design system SSOT (FR-001, SC-001)

1. Open `.specify/memory/design-system.md`.
2. Confirm **Spacing & Layout** documents **8px base grid**.
3. Confirm **primary** semantic color / token usage is described (navy RRDS).

If the file is missing, copy from `files/design_system.md` and re-run review.

## 4. Token bridge (FR-004, SC-002)

1. Open `frontend/src/index.css` — confirm `:root` HSL variables exist for at least: `background`,
   `foreground`, `primary`, `primary-foreground`, `secondary`, `muted`, `destructive`, `card`,
   `border`, `ring`.
2. Cross-check values against `.specify/memory/design-system.md` **Design Tokens** tables.
3. Confirm `.dark` block exists for dark-mode semantics.

## 5. Primitives location (FR-002, SC-003)

1. List `frontend/src/components/ui/` — expect installed primitives (see [research.md](./research.md)).
2. Grep under `frontend/src` for **forbidden** patterns (should find **none** in product UI code):

```bash
# From frontend/ — examples; adjust for your shell
rg "bg-\[#|text-\[#|p-\[|bg-blue-|text-gray-" src --glob '!**/ui/**'
```

Constitution XVI.5 disallows raw palette utilities for product UI; `components/ui` generated code
may contain internal utilities — focus on **routes**, **pages**, **shared**, **lib**.

## 6. shadcn MCP (FR-003)

1. Confirm `frontend/components.json` exists.
2. Open `.cursor/mcp.json` — a **shadcn** (or similarly named) MCP server entry should exist after
   `npx shadcn@latest mcp init --client cursor`.
3. In Cursor, verify the MCP server appears enabled (team-dependent). **Fallback**: open a
   component under `components/ui/` and confirm TypeScript exports/props match shadcn docs.

## 7. Insights log (FR-005, SC-004)

Open `.specify/memory/component-library-insights.md`:

- Session **template** present.
- **Log entries** section has **no** completed sessions (foundation merge).

## 8. Shared folder (FR-006)

Open `frontend/src/components/shared/README.md` — links to **Principle XVI.8** and explains
composition rules.

## 9. Optional Cursor rule (FR-008)

If included: `.cursor/rules/rrds-design-system.mdc` exists and references **Principle XVI** and
token/MCP checks.

## 10. Run dev server (smoke)

```bash
cd frontend
npm run dev
```

- Load `/` — placeholder content uses **semantic** classes (`bg-background`, `text-foreground`,
  etc.), not `bg-white` / `text-gray-*` / `text-blue-*`.
- Optionally hit dev-only verification route if tasks added it (`import.meta.env.DEV` only).

## 11. Constitution Check gate

Before marking feature done, confirm [plan.md](./plan.md) **Constitution Check** table still holds
after implementation (especially XVI.5 on stub routes).
