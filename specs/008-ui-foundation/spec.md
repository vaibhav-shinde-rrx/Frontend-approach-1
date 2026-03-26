# Feature Specification: UI foundation (design system, components, MCP)

**Feature Branch**: `008-ui-foundation`  
**Created**: 2026-03-26  
**Status**: Draft  
**Input**: User description: "UI foundation — our design system, shadcn/ui, MCP, and constitution alignment"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Authoritative visual rules in one place (Priority: P1)

A developer or AI agent starting frontend work needs a **single, authoritative place** that defines
colors, typography, spacing, radius, motion, accessibility expectations, and naming — so new UI
does not drift into one-off values or conflicting interpretations.

**Why this priority**: Without this, every screen risks inconsistent branding and rework; it blocks
all other UI work.

**Independent Test**: Open the designated design-system document; confirm it answers “what color
token for a primary action?” and “what is the spacing grid?” without reading application source.

**Acceptance Scenarios**:

1. **Given** the repository after this feature, **when** someone looks for official visual rules,
   **then** they find one canonical document path and it matches the organization’s RRDS semantics.
2. **Given** the canonical file is missing from `.specify/memory/`, **when** the foundation setup
   runs, **then** it is populated from the agreed source copy in `files/design_system.md`.

---

### User Story 2 - Approved UI building blocks and agent-safe discovery (Priority: P2)

Implementers (human or agent) need **standard UI building blocks** and a **reliable way to learn
each component’s props and variants** before coding, so implementations stay consistent and
accessible.

**Why this priority**: Wrong or guessed component APIs cause defects and duplicate “home-grown”
controls.

**Independent Test**: From a clean clone after foundation work, confirm building blocks live in
the agreed folder, and that the IDE/agent workflow can query the component catalog without reading
guessed APIs from memory.

**Acceptance Scenarios**:

1. **Given** the frontend app, **when** a developer inspects where primitives live, **then** all
   standard controls resolve from the shared `ui` folder path (no scattered copies).
2. **Given** the MCP setup for the component library, **when** an agent queries the catalog,
   **then** it receives accurate props/variants for installed primitives.

---

### User Story 3 - Tokens applied consistently in the running app (Priority: P2)

Semantic roles (primary, secondary, muted, destructive, surfaces, etc.) must **look correct in the
browser** and align with the same meanings documented in the design system — not divergent
hard-coded palettes.

**Why this priority**: Mismatch between documentation and runtime undermines trust and breaks
dark/light and theme evolution.

**Independent Test**: Compare documented semantic roles to what the app applies for background,
text, and primary actions on a minimal smoke page or app shell.

**Acceptance Scenarios**:

1. **Given** the design system semantics, **when** the app’s global theme variables are reviewed,
   **then** each documented semantic role maps to the variable strategy described in the design
   system.
2. **Given** a simple screen using semantic classes only, **when** it is rendered, **then** no
   product UI relies on ad-hoc palette names or raw color literals for those elements.

---

### User Story 4 - Governance hooks and evidence trail (Priority: P3)

The organization needs **lightweight governance**: Cursor rules pointing at constitution Principle
XVI, a **component insights log** ready for session entries, and a **shared compositions** folder
so gaps are handled deliberately — not via inline hacks.

**Why this priority**: Prevents silent erosion after the initial setup.

**Independent Test**: Confirm the insights log file exists with an empty “log entries” section;
confirm `shared` folder exists with placeholder or README; optionally confirm the Cursor rule file
references Principle XVI.

**Acceptance Scenarios**:

1. **Given** the repo, **when** reviewers open the insights log, **then** they see a template and
   an empty entries area ready for append-only session notes.
2. **Given** optional Cursor RRDS rules are in scope, **when** enabled, **then** they summarize
   token and MCP checks and reference Principle XVI.

---

### Edge Cases

- **Design system source missing**: If `files/design_system.md` is absent, the team must recover
  the source or freeze a known-good export before claiming foundation complete.
- **MCP or registry not yet available**: Document manual verification steps (installed primitives,
  props from local type definitions) until MCP is configured; do not block merge on transient IDE
  tooling if constitution allows documented fallback.
- **Future org registry (RRDS)**: Foundation today uses the current shadcn workflow; migrating to
  an org registry later must not fork a second parallel component system (constitution XVI.9).

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The project MUST maintain **one canonical design system document** at
  `.specify/memory/design-system.md`. If that file is absent during setup, it MUST be created by
  copying from `files/design_system.md` (same content lineage as RRDS).
- **FR-002**: The frontend MUST include **shadcn-style UI primitives** under
  `frontend/src/components/ui/` (add primitives with the project’s standard generator command;
  no hand-rolled duplicate buttons, inputs, tables, etc.).
- **FR-003**: The Cursor environment MUST be configured for **shadcn MCP** using
  `npx shadcn@latest mcp init --client cursor`, and the repo MUST retain the resulting MCP config
  (e.g. `.cursor/mcp.json`) so agents query real APIs instead of guessing.
- **FR-004**: Global theme variables for the app MUST live in `frontend/src/index.css` and MUST
  reflect the **same semantic meanings** documented in `.specify/memory/design-system.md` (RRDS
  semantic token model).
- **FR-005**: `.specify/memory/component-library-insights.md` MUST exist, initialized from the
  project template, with an **empty log-entries section** ready for append-only session records
  (per Principle XVI.7).
- **FR-006**: `frontend/src/components/shared/` MUST exist for approved compositions; it MUST
  include at minimum a **README** describing purpose and linking to Principle XVI.8 **or** a
  `.gitkeep` with the same intent documented in the spec/plan follow-up (README preferred when
  feasible).
- **FR-007**: This feature MUST **not** implement product screens, user journeys, or backend API
  changes (explicitly out of scope).
- **FR-008** *(optional)*: Add `.cursor/rules/rrds-design-system.mdc` summarizing token checks,
  MCP-first component verification, layout-vs-token precedence, and a pointer to **constitution
  Principle XVI**.

### Key Entities

- **Design system specification**: The written RRDS rules and tokens (canonical file under
  `.specify/memory/`).
- **Primitive component set**: Installed shadcn/ui building blocks under `components/ui/`.
- **Insights log**: Append-only session evidence for MCP queries, installs, and token mapping.

### Assumptions

- `files/design_system.md` remains the **upstream** copy for bootstrapping
  `.specify/memory/design-system.md` when needed.
- Constitution **Principle XVI** already defines enforcement; this feature **implements** the
  baseline artifacts that make XVI operable.
- Icons remain **Lucide-only** for product UI per existing stack rules.

## UI / Design System Compliance

This feature **establishes** the infrastructure required by **Principle XVI** (constitution v1.4+):

- Deliverables MUST satisfy XVI.1 (single SSOT file), XVI.3–XVI.4 (primitives + variable bridge),
  XVI.6–XVI.7 (MCP protocol + insights log), and XVI.8 (`shared/` path).
- No product UI screens are in scope; a minimal smoke or Storybook-style page **may** be used in
  implementation **only** if the plan explicitly lists it as a verification aid (not a product
  feature).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A new contributor can locate the canonical visual rules document and state the
  spacing grid rule within **15 minutes** using repository docs only.
- **SC-002**: A review of `frontend/src/index.css` against `.specify/memory/design-system.md`
  finds **no conflicting definitions** for documented semantic roles (primary, background,
  destructive, muted, etc.) — or any conflicts are listed and resolved before merge.
- **SC-003**: **100%** of standard UI primitives intended for reuse resolve from
  `frontend/src/components/ui/` (no duplicate primitive implementations elsewhere).
- **SC-004**: The insights log file exists with template + **zero completed session entries** at
  foundation merge (ready for future append-only use).
