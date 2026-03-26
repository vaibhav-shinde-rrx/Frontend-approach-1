# Feature Specification: Perceptiv login and landing screen

**Feature Branch**: `009-login-landing-page`  
**Created**: 2026-03-26  
**Status**: Draft  
**Input**: User description: "I am building this screen i have attached as screen shot this is logign - landing page the apis are mentioned here @specs/007-user-management-api/subspecs/updatedat-null-request-schemas/contract-updates.md @specs/007-user-management-api/contracts the behavior for this page can be undrestood from the f@ref_docs/CMMS – User Management Module – FRD 1.pdf frd - login page - … screenshot is used for layout and composition all visual styles comes from .specify/memory/design-system.md and the components from component library using the mcp … route you can decide based on the frd … log the things cursor speckit flow does when using the shadcn mcp … test if the component library mcp is working first"

## Clarifications

### Session 2026-03-26

- Q: Should the secondary link be self-registration or admin-mediated access for Phase 1? → A: Replace "Sign up" with "Request access / Contact administrator" (no self-registration).
- Q: What is the default post-login destination when there is no deep-link return URL? → A: Use a single default route `/platform` for all users.
- Q: How should the UI behave after repeated failed sign-in attempts? → A: Disable sign-in after 5 failures and show generic failure with “Try again in 15 minutes”.
- Q: Should this feature include password recovery (“Forgot password”)? → A: No — login-only scope; no password recovery in this feature.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sign in with email and password (Priority: P1)

An unauthenticated user opens the application’s sign-in experience, enters a valid email and password, and gains access to the authenticated product experience.

**Why this priority**: Without successful sign-in, no other User Management or CMMS capability is reachable for standard users.

**Independent Test**: Submit valid credentials against the documented login contract; observe success path (token issued, user lands in the post-login destination) without using any admin CRUD screen.

**Acceptance Scenarios**:

1. **Given** the user is not signed in, **When** they submit a valid email and password, **Then** the system accepts the credentials and the client receives tokens (or equivalent session material) per the auth contract and the user is taken to the appropriate post-login entry.
2. **Given** the user is not signed in, **When** they submit credentials for an inactive user, locked account, or wrong password, **Then** the system responds with a single generic authentication failure message that does not reveal which factor failed, per FRD login rules.
3. **Given** the user is active but their tenant context is not valid for access, **When** they sign in, **Then** the system denies access with a clear, safe message appropriate to tenant inactivity (no credential oracle).

---

### User Story 2 - Understand the product before signing in (Priority: P2)

A visitor sees a branded marketing / product narrative alongside the sign-in form so they recognize the product and its value.

**Why this priority**: Supports trust, branding, and orientation; secondary to actually signing in.

**Independent Test**: Review the unauthenticated layout: left (or primary) narrative region and right (or secondary) sign-in region match the intended composition; content is readable and does not block sign-in.

**Acceptance Scenarios**:

1. **Given** the user opens the login landing experience, **When** the page loads, **Then** they see product branding, a short value proposition, and illustrative metrics or visuals that are clearly non-interactive decoration unless explicitly specified otherwise.
2. **Given** common viewport sizes, **When** the page is viewed, **Then** the sign-in form remains usable and the layout does not trap focus or hide required fields.

---

### User Story 3 - Recover from errors and complete sign-in safely (Priority: P2)

A user who mistypes credentials, loses network, or hits validation errors can correct input and retry without confusion.

**Why this priority**: Reduces failed attempts, support burden, and accidental lockouts.

**Independent Test**: Induce invalid credentials, network failure, and empty fields; verify inline or summary messaging, retry, and accessibility of the password field (including show/hide if offered).

**Acceptance Scenarios**:

1. **Given** the user leaves required fields empty, **When** they attempt to sign in, **Then** the UI explains what is missing before or instead of calling the server, as appropriate.
2. **Given** a transient network error, **When** sign-in is attempted, **Then** the user sees a recoverable error and can retry without losing entered email (password is not persisted in UI state beyond the session).

---

### Edge Cases

- Account lockout after repeated failures (FRD: five failures, fifteen-minute lock): user sees the same generic authentication failure as for bad password, without exposing lock state in a way that aids enumeration.
- After 5 consecutive failed attempts for the same account context, the sign-in action is temporarily disabled for 15 minutes with a neutral retry message, while preserving non-enumerating error behavior.
- Expired or cleared storage: user remains on sign-in until they authenticate again.
- Deep-link to a protected URL while signed out: user completes sign-in and is returned to the originally requested route when preserved; otherwise default landing is **`/platform`** (per FR-012).
- Refresh token handling: if the product uses refresh tokens, failed refresh leads back to sign-in without leaking technical details.
- **Secondary affordance in the reference composition**: For Phase 1, use a **request-access / contact administrator** path and do **not** expose live self-registration from this screen.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The product MUST present a dedicated unauthenticated **login landing** experience that includes email and password fields and a primary **Sign in** action.
- **FR-002**: On submit, the client MUST invoke the **login** operation defined in the **006 auth contract** (email + password in the request body, token response on success) and handle success and error outcomes consistently with that contract and FRD §5.0.8.
- **FR-003**: The system MUST enforce FRD validations: required email (well-formed), required password; successful response includes access token material and expiry metadata as specified; optional refresh token handling matches the auth contract.
- **FR-004**: The UI MUST show **generic** messaging for invalid credentials, inactive users, and locked accounts, with **no** distinction that would reveal whether an email exists in the system.
- **FR-005**: For **inactive tenant** or equivalent **403** responses from login, the UI MUST show a clear, user-safe message (wording may be product-specific) without exposing internal identifiers.
- **FR-006**: The **visual composition** (split panel: narrative / illustration region and sign-in region, hierarchy, and grouping of fields and actions) MUST follow the approved reference screenshot **only for structure and layout**; **colors, typography scale, spacing, radii, and shadows** MUST follow `.specify/memory/design-system.md` (Principle XV / XVI), not sampled pixel colors from the reference.
- **FR-007**: Unauthenticated users who navigate to protected module routes MUST be directed to this sign-in experience (or an equivalent entry) and, after successful authentication, MUST return to the originally requested protected route when present.
- **FR-008**: The experience MUST meet accessibility expectations for forms: labels associated with inputs, keyboard operability, visible focus, and sufficient contrast using design-system tokens.
- **FR-009**: **Dependencies**: Post-login administration and CRUD flows rely on **007 User Management** contracts; implementers MUST apply **optimistic locking** and **`updatedAt` semantics** from `specs/007-user-management-api/subspecs/updatedat-null-request-schemas/contract-updates.md` when calling those APIs. The login screen itself does not send `updatedAt`; this is a downstream requirement after authentication.
- **FR-010**: **Routing**: Under **Principle XIV**, User Management–scoped sign-in SHOULD use the **module-prefixed** path **`/usermanagement/login`**. The platform hub remains at `/` or `/platform` per constitution; a single global sign-in URL is out of scope unless planning explicitly records a platform-wide exception.
- **FR-011**: The secondary action/link on the login page MUST route users to **request access / contact administrator** guidance and MUST NOT create a self-registration account flow in Phase 1.
- **FR-012**: When no return URL is present after successful authentication, the default landing route MUST be **`/platform`** for all user roles.
- **FR-013**: After five failed sign-in attempts, the UI MUST disable further sign-in attempts for 15 minutes and display a generic retry-later message that does not disclose account-state specifics.
- **FR-014**: This feature MUST NOT include **forgot-password** or other self-service password recovery UI or flows; those are explicitly **out of scope** for Phase 1 unless added by a separate specification.

### Key Entities *(include if feature involves data)*

- **Credentials (in transit)**: Email and password entered by the user; password MUST NOT be stored in persistent client storage or logs.
- **Session material**: Access token (and refresh token if used) returned by the auth service; client holds them only for the active session per product security rules.
- **User context (post-login)**: Identity and permission keys obtained after sign-in (e.g. via current-user contract) for routing and UI gating.

## UI / Design System Compliance *(include when feature touches frontend)*

- **FR-UI-001**: Implementation MUST comply with **Principle XVI** — `.specify/memory/design-system.md` is the single source of truth; the screenshot governs **composition only**; tokens, spacing, typography, radius, shadows, and motion come from the design system, not sampled pixels or hex from mocks.
- **FR-UI-002**: UI primitives MUST come from `@/components/ui/*` (shadcn); the **component registry MCP** MUST be used to confirm props and variants before implementation; gaps MUST use `frontend/src/components/shared/` with a README or be explicitly deferred with rationale.
- **FR-UI-003**: Each implementation session MUST append evidence to `.specify/memory/component-library-insights.md` (queries, mappings, tokens, gaps).

## Screenshot decomposition (composition reference only)

Reference asset (workspace): `assets/c__Users_610176469_AppData_Roaming_Cursor_User_workspaceStorage_2a72676a906b7d88f99fda3217672445_images_image-bb84f605-8dba-4061-8696-dc5ace0cd3c0.png`.

| Region | Composition intent | Notes for implementation |
| --- | --- | --- |
| Left panel (~65–70% width) | Dark narrative area: logo lockup, product name, badge, headline (two-line emphasis), supporting paragraph | Background treatment uses **semantic** navy/surface tokens from the design system, not raw hex from the image |
| Metric strip | Four compact tiles (e.g. pressure, temperature, vibration, sensors) with status dots | Decorative; data may be static demo values; use **Card**-like surfaces with tokenized borders and **Badge** or dot patterns using **success / warning** semantic colors |
| Trend block | Label (“Asset Health Trend”), row of vertical bars, “Live” label | Likely **not** a stock shadcn primitive; see **Component gaps** below |
| Footer strip (left) | Two trust lines with icons | Icon + text rows; lucide icons per design system |
| Right panel (~30–35%) | White/light **surface** for form | Use `bg-background` / `bg-card` per light-theme tokens, not assumed pure white from mock |
| Form header | Title + subtitle | Typography classes from design-system scale |
| Email field | Label, input with leading mail icon, placeholder | **Input** + **Label**; icon as adornment pattern from design system / input group pattern |
| Password field | Label, input with lock icon, optional show/hide (eye) | Same; toggle MUST be accessible (button with `aria-label`); **no** “Forgot password” link (FR-014) |
| Primary CTA | Full-width sign-in button with optional trailing icon | **Button** primary variant per MCP-verified API |
| Footer link | Secondary line with emphasized link | Link copy targets **request access** / admin contact; no self-registration in Phase 1 |

## Speckit flow: screenshot → MCP → codebase (engineering log)

This subsection documents how Speckit / Cursor is expected to execute **Principle XVI** for this screen (for auditors and implementers).

1. **Decompose the screenshot** into regions (table above) and list **UI primitives** needed: layout grid, typography blocks, `Badge`, `Card`, `Input`, `Label`, `Button`, optional `Separator`, icons, form wrapper.
2. **Query MCP** (`list_items_in_registries`, `search_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items` as needed) for each primitive so **variant and prop names** are taken from the registry, not guessed.
3. **Reconcile with the repo**: for each component, check `frontend/src/components/ui/<name>.tsx`. If missing, run the **add** command suggested by MCP (e.g. `npx shadcn@latest add …`) then re-verify props via MCP.
4. **Map reference elements to components** (example): metric tiles → `Card` + typography + status dot; badge pill → `Badge`; form → React Hook Form + Zod per design-system **Form pattern**.
5. **Log** every MCP query and decision in `.specify/memory/component-library-insights.md` (session template), including **gaps**.
6. **MCP health check**: if the registry endpoint is unreachable (e.g. TLS / corporate proxy), document the failure in the insights log, fall back to **local** `frontend/src/components/ui/*` inventory and `components.json`, and **re-run** MCP when connectivity is restored—do not invent registry-only variant names.

### Component gaps vs standardization

- **Gap**: The “Asset Health Trend” bar visualization is a **custom marketing illustration**, not a standard data-viz deliverable in the base shadcn set.
- **Decision policy**: Prefer a **small shared** presentational component under `frontend/src/components/shared/` built only from design tokens and primitive UI pieces **or** a static SVG/CSS bar treatment—**avoid** importing a second charting stack solely for this decorative strip unless product later requires real data.
- **Standardization risk**: One-off visuals can drift from RRDS; mitigations: README in `shared/`, token-only styling, and a single reuse path if similar blocks appear on other marketing surfaces.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A typical user completes sign-in (valid credentials, stable network) in **under 60 seconds** from landing on the page, including reading the form.
- **SC-002**: **100%** of authentication failure cases exposed by the login API contract surface a **generic** credential message where required by FRD, with **zero** user-visible strings that distinguish “unknown email” vs “wrong password” vs “locked” for the same failure class.
- **SC-003**: **95%** of sign-in attempts on first visit succeed without support when credentials are correct (excluding lockout and user error), measured in UAT or analytics.
- **SC-004**: Automated **accessibility** checks (e.g. labels, focus order, contrast against WCAG targets for token-backed themes) report **no critical violations** on the login route.
- **SC-005**: Layout remains usable at **320px** minimum width (stacked or scrollable) and at **desktop** widths without horizontal clipping of the form.

## Assumptions

- **A-001**: Auth behavior and error codes follow **FRD §5.0** and **`specs/006-own-auth-authorization/contracts/auth-api.md`**; versioned path `/api/v1` is canonical.
- **A-002**: The **007 contract-updates** file applies to **admin APIs after login**, not to the login request body.
- **A-003**: Self-registration is out of scope for Phase 1; the secondary login-page action points to **request access / contact administrator** guidance.
- **A-004**: Decorative metrics and charts are **not** fed by live production telemetry in the first iteration unless explicitly added later.
- **A-005**: Password reset / recovery is **out of scope** for this feature; users rely on administrators or a future dedicated spec.

## Dependencies

- **FRD** (User Management Module): §5.0 Authentication and Authorization; §5.0.8 Screen: Login.
- **006** contracts: `specs/006-own-auth-authorization/contracts/auth-api.md` — login operation is **`POST /api/v1/auth/login`** with JSON body `email`, `password`; responses and errors as tabulated in that contract (refresh, logout, change password, current user are related but out of scope for this screen except as noted).
- **007** contracts: `specs/007-user-management-api/contracts/*` and `subspecs/updatedat-null-request-schemas/contract-updates.md` for post-login operations.
