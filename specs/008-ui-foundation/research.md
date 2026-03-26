# Phase 0 research: UI foundation (008-ui-foundation)

**Date**: 2026-03-26  
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## 1. shadcn/ui on existing Vite + Tailwind 3 stack

**Decision**: Use `npx shadcn@latest init` inside `frontend/` with **Tailwind CSS v3** (already in
`package.json` 3.4.x). Accept shadcn defaults for **React + Vite** where prompted; set **base
color** to align with RRDS navy/blue semantics via **CSS variables** in `index.css`, not only the
default zinc scale.

**Rationale**: shadcn officially supports Vite; upgrading to Tailwind v4 in the same feature
increases risk and is unrelated to spec outcomes.

**Alternatives considered**:

- Tailwind v4 migration — rejected (scope creep, more regression surface).
- Manual copy of Radix components without shadcn CLI — rejected (violates XVI.3 / maintenance).

---

## 2. Theme and token bridge (`index.css`)

**Decision**: Define **all** semantic color tokens from `.specify/memory/design-system.md` sections
*Design Tokens* and *Dark Mode* as HSL custom properties on `:root` and `.dark`. Map them in
`tailwind.config.js` using the standard shadcn pattern `hsl(var(--name) / <alpha-value>)` where
applicable. Add **typography** and **radius** base rules from the design system (`--radius`, font
stack) in `@layer base`.

**Rationale**: Constitution XVI.4 requires variable **semantics** to match the design system; shadcn
Tailwind utilities expect this wiring.

**Alternatives considered**:

- Rely on default shadcn zinc theme only — rejected (fails SC-002 / RRDS branding).
- Inline theme in JS — rejected (violates token model and XVI.5 patterns).

---

## 3. Minimum primitive component set

**Decision**: Install these via `npx shadcn@latest add` (names as CLI expects):

`button`, `input`, `label`, `card`, `badge`, `separator`, `skeleton`, `table`, `select`, `dialog`,
`dropdown-menu`, `tabs`, `tooltip`, `checkbox`, `popover`, `scroll-area`

**Rationale**: Covers tables, dialogs, navigation patterns, and forms basics without pulling in
`form` + **react-hook-form** + **zod** until a feature needs full form validation (keeps deps and
tasks smaller).

**Alternatives considered**:

- Full shadcn “kitchen sink” — rejected (unnecessary churn).
- Button-only minimum — rejected (fails “building blocks” intent and US2).

---

## 4. Icons and `cn()`

**Decision**: Add **`lucide-react`**; add **`src/lib/utils.ts`** with `cn` from `clsx` +
`tailwind-merge`; ensure shadcn init pulls **`class-variance-authority`** where components require
it.

**Rationale**: Constitution stack + design-system Quick Reference; XVI.5 Lucide-only.

**Alternatives considered**:

- Heroicons / inline SVG ad hoc — rejected.

---

## 5. Dark mode / `next-themes`

**Decision**: **Defer** `next-themes` in this feature. Ship **CSS** `.dark` variables; document
toggling `class="dark"` on `<html>` for manual checks in [quickstart.md](./quickstart.md).

**Rationale**: SPA without theme toggle in product scope yet; avoids extra provider wiring before
UX defines toggle placement.

**Alternatives considered**:

- Add `next-themes` now — acceptable follow-up; deferred to reduce moving parts.

---

## 6. shadcn MCP + `.cursor/mcp.json`

**Decision**: Run `npx shadcn@latest mcp init --client cursor` after `components.json` exists.
**Merge** the generated shadcn server entry into `.cursor/mcp.json` without removing unrelated MCP
servers the team may add later.

**Rationale**: FR-003; agents query real component APIs (XVI.6).

**Alternatives considered**:

- MCP optional — rejected for this feature (explicit FR-003). **Fallback** if MCP tooling fails:
  document manual verification via component source + TypeScript props in quickstart (spec edge
  case).

---

## 7. Optional Cursor rule file (FR-008)

**Decision**: **Include** by copying `files/02-cursor-rules-rrds.mdc` to
`.cursor/rules/rrds-design-system.mdc` unless explicitly descoped during implementation.

**Rationale**: Low cost; reinforces Principle XVI for every Cursor session.

**Alternatives considered**:

- Skip — valid per spec “optional”; plan recommends include.

---

## 8. Design-system.md vs `files/design_system.md`

**Decision**: Canonical path **`.specify/memory/design-system.md`**. Bootstrap or refresh from
`files/design_system.md` when memory file is absent or intentionally updated from source of truth.

**Rationale**: FR-001; matches constitution and existing repo layout.

---

## Open items for tasks.md (not blocking plan)

- Exact shadcn CLI prompts (path aliases, CSS file path) — follow on-screen defaults aligned with
  `frontend/src` and `@/*`.
- Whether to add **dev-only** verification route — optional task in plan §1.4.
