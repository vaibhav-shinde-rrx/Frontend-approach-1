# Shared compositions (`components/shared`)

Approved **multi-primitive** UI built only from:

- `@/components/ui/*` (shadcn primitives)
- RRDS **semantic** Tailwind tokens (`bg-background`, `text-primary`, …)

Do **not** add raw hex, arbitrary `bg-[#…]`, or raw palette utilities here.

New shared components: `frontend/src/components/shared/{name}/{ComponentName}.tsx` plus colocated `README.md` (props, usage, tokens).

See constitution **Principle XVI.8** (`.specify/memory/constitution.md`).
