# Data model: UI foundation (logical artifacts)

**Feature**: 008-ui-foundation  
**Note**: This feature introduces **no database tables**. The following **logical entities** govern
frontend consistency and evidence (see [spec.md](./spec.md) Key Entities).

---

## 1. DesignSystemDocument

| Attribute | Description |
|-----------|-------------|
| **Canonical path** | `.specify/memory/design-system.md` |
| **Bootstrap source** | `files/design_system.md` (copy when memory file missing per FR-001) |
| **Content** | RRDS tokens, typography, spacing (8px grid), radius, motion, component API notes,
  a11y (WCAG 2.1 AA target), naming, file structure |
| **Consumers** | Humans, AI agents, constitution Principle XVI.1 |
| **Validation** | SC-001, SC-002 (cross-check with `index.css`) |

---

## 2. ThemeTokenSet

| Attribute | Description |
|-----------|-------------|
| **Runtime location** | `frontend/src/index.css` (`:root`, `.dark`) |
| **Relationship** | Must **not contradict** `DesignSystemDocument` semantic roles (XVI.4) |
| **Tailwind mapping** | `frontend/tailwind.config.js` extended theme → `hsl(var(--…))` |
| **Validation** | SC-002; manual audit in [quickstart.md](./quickstart.md) |

---

## 3. PrimitiveComponentCatalog

| Attribute | Description |
|-----------|-------------|
| **Location** | `frontend/src/components/ui/*` |
| **Registry** | `frontend/components.json` (shadcn) |
| **Rules** | One import path pattern `@/components/ui/{name}`; no hand-rolled duplicates (XVI.3) |
| **Discovery** | shadcn MCP + local TypeScript props |
| **Validation** | SC-003; `npm run build` / `npm run lint` |

---

## 4. InsightsLog

| Attribute | Description |
|-----------|-------------|
| **Path** | `.specify/memory/component-library-insights.md` |
| **Structure** | Session template + **empty** “Log entries” at foundation merge (SC-004, FR-005) |
| **Lifecycle** | Append-only per implementation session after foundation (XVI.7) |

---

## 5. SharedCompositionFolder

| Attribute | Description |
|-----------|-------------|
| **Path** | `frontend/src/components/shared/` |
| **Purpose** | Approved compositions built only from `@/components/ui/*` + tokens (XVI.8) |
| **Documentation** | `README.md` required per FR-006 (preferred over `.gitkeep` alone) |
| **State at merge** | Empty of feature components; README explains protocol |

---

## Relationships (conceptual)

```text
DesignSystemDocument ──semantics──► ThemeTokenSet ──maps──► Tailwind utilities
        │                                                │
        └──────────────────────► PrimitiveComponentCatalog (props/variants via MCP)
                                        │
                                        ▼
                               SharedCompositionFolder (optional wrappers)
                                        │
                                        ▼
                                  InsightsLog (evidence)
```
