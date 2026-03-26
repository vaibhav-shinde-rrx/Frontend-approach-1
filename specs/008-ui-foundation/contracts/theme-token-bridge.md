# Contract: theme token bridge (design system → CSS → Tailwind)

**Feature**: 008-ui-foundation  
**Authority**: Constitution **Principle XVI.4** + `.specify/memory/design-system.md`

## Precedence

1. **Semantic meaning** of colors, surfaces, and text roles: `.specify/memory/design-system.md`
   (SSOT).
2. **Concrete HSL values** for CSS custom properties: `frontend/src/index.css` — must match the
   design system tables for each token name (light `:root` and dark `.dark`).
3. **Tailwind class names** (`bg-primary`, `text-muted-foreground`, …): defined in
   `tailwind.config.js` by mapping to `hsl(var(--token) / <alpha-value>)` (or project’s equivalent
   shadcn pattern).

## Naming

CSS variables use **kebab-case** with leading `--` as in the design system (e.g. `--primary`,
`--muted-foreground`). Tailwind `theme.extend.colors` keys must align with shadcn conventions so
utilities match component library expectations.

## Change process

1. Propose token semantic or value change in **design-system.md** first (or constitution amendment
   if governance-level).
2. Update `index.css` and verify Tailwind extension still valid.
3. Run visual smoke (see [quickstart.md](../quickstart.md)).

## Non-goals

- Duplicating the full HSL table in this contract file — use the design system + `index.css` as
  live sources.
