# Contract: component import conventions (frontend)

**Feature**: 008-ui-foundation  
**Authority**: Constitution **Principle XVI** + `.specify/memory/design-system.md`

## MUST

1. Import UI **primitives** only from `@/components/ui/{component}` (path alias `@/` →
   `frontend/src/`).
2. Use **`cn()`** from `@/lib/utils` for conditional / merged `className` values on wrappers and
   compositions.
3. Use **Lucide** only for icons: `import { IconName } from "lucide-react"`.
4. Place **reusable compositions** (multi-primitive patterns) under
   `frontend/src/components/shared/{feature}/{Component}.tsx` with a colocated `README.md`
   (XVI.8).

## MUST NOT (product UI)

Per XVI.5 — do not use in application routes, pages, shared compositions, or feature components:

- Raw hex / `rgb()` / `rgba()` in inline `style` for color (except truly dynamic data viz with
  explicit exception in plan).
- Arbitrary Tailwind values such as `bg-[#...]`, `text-[#...]`, `p-[17px]`.
- Raw palette utilities such as `bg-blue-700`, `text-gray-400`, `bg-white` where a **semantic**
   token exists (`bg-background`, `text-muted-foreground`, etc.).

**Note**: Generated files under `components/ui/` are excluded from “product UI” definition but
should not be hand-edited away from shadcn upgrade path without team agreement.

## MCP workflow (agents)

Before adding or using a primitive:

1. Query **shadcn MCP** for installed components and props/variants (XVI.6).
2. If missing, run `npx shadcn@latest add <name>` and re-query.
3. Append session evidence to `.specify/memory/component-library-insights.md` when implementing
   non-trivial UI (XVI.7).

## Versioning

When shadcn or Radix versions change, regenerate or update components via CLI; record in insights
log.
