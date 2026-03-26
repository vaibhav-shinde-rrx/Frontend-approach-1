# CMMS Login Screen Case Study

## What this document is

This is an end-to-end summary of what we did in this flow using Speckit + Cursor + MCP + RRDS design system, why the output looked the way it did, what issues we hit (especially TLS), and what architecture would make future runs easier.

---

## 1) Objective

Build a login/landing screen where:

- The screenshot is used as a **layout/composition reference**.
- The design system is the **visual source of truth**.
- The component library (shadcn via MCP) is the **implementation source of truth** for component APIs.
- Behavior follows FRD and API contracts.

Primary references used:

- `specs/009-login-landing-page/spec.md`
- `specs/009-login-landing-page/plan.md`
- `specs/009-login-landing-page/tasks.md`
- `.specify/memory/design-system.md`
- `.specify/memory/component-library-insights.md`
- `specs/006-own-auth-authorization/contracts/auth-api.md`
- `specs/007-user-management-api/contracts/*`
- `specs/007-user-management-api/subspecs/updatedat-null-request-schemas/contract-updates.md`
- `ref_docs/CMMS_User_Management_FRD.md`

---

## 2) What we expected vs what we got

### Expected behavior

We did **not** ask for pixel-perfect image cloning.
We asked for:

- screenshot-driven structure,
- design-system-driven colors/spacing/type,
- component-library-driven implementation.

### Actual outcome

The generated screen looked close in structure to the reference, but styling/details shifted toward the RRDS token/component baseline.  
This is expected and correct for the process we enforced.

In short:

- **Reference image** controlled _where blocks go_.
- **Design system** controlled _how blocks look_.
- **MCP + component library** controlled _what component APIs were used_.

---

## 3) How the system interpreted the screenshot

The screenshot was decomposed into regions (as documented in `spec.md` and insights log):

1. Left narrative panel (branding, headline, supporting copy)
2. Metric strip cards
3. Trend strip block
4. Trust footer
5. Right login panel (title, fields, CTA, secondary link)

For each region, the flow mapped to components first, then to tokens:

- CTA -> `Button`
- Inputs -> `Input` + `Label`
- Form shell -> `Card`
- Status pill -> `Badge`
- Trend strip -> shared component (`frontend/src/components/shared/login/AssetHealthTrend.tsx`) because no single primitive matched

This mapping and reasoning is recorded in:

- `.specify/memory/component-library-insights.md`

---

## 4) Why colors and styling differ from the screenshot

This is the key reason:

- Screenshot color values were **not copied** directly.
- Semantic tokens from `.specify/memory/design-system.md` and `frontend/src/index.css` were used instead.

Examples:

- dark hero panel -> `bg-primary`
- branded emphasis -> `text-success`
- form surface -> `bg-card`
- helper text -> `text-muted-foreground`
- error message -> `text-destructive`

This is also consistent with Constitution Principle XVI and the screen-build spec in:

- `files/UI-STANDARDIZATION-SPEC-02-SCREEN-BUILD-SPECKIT-FLOW.md`

---

## 5) API behavior alignment

Auth behavior was tied to `specs/006-own-auth-authorization/contracts/auth-api.md`:

- login endpoint request/response shape,
- generic 401 handling,
- 403 tenant-context handling,
- lockout-related behavior.

Important boundary handling:

- 007 contract updates (`updatedAt`) were treated as **post-login CRUD behavior**, not login request behavior.

This separation is documented in:

- `specs/009-login-landing-page/contracts/auth-integration-contract.md`

---

## 6) Real problems faced during implementation

## A) MCP / TLS issues

Observed error:

- `unable to get local issuer certificate`

Impact:

- MCP/CLI access to shadcn registry intermittently failed.

Workaround used:

- Temporary `NODE_TLS_REJECT_UNAUTHORIZED=0` (MCP-scoped and command-scoped, not global).

Documentation created:

- `specs/009-login-landing-page/mcp-tls-workaround.md`
- `specs/009-login-landing-page/quickstart.md` (preflight updates)
- `.specify/memory/component-library-insights.md` (risk + controls + gate checks)

Security note:

- This workaround is insecure and should be removed once trust chain is properly fixed.

## B) Tooling/runtime friction

- MCP server availability required runtime restart after config changes.
- CLI install and MCP availability were not always in lockstep.

Mitigation:

- explicit “green signal” gate query (`list_items_in_registries`) before implementation.

---

## 7) Evidence of process compliance

Evidence exists in these files:

- `.specify/memory/component-library-insights.md`
  - MCP tool calls
  - component decisions
  - token mapping
  - gaps and follow-up decisions
  - reflection answer
- `specs/009-login-landing-page/tasks.md`
  - MCP-first acceptance criteria pattern for UI tasks
  - completed task updates
- `specs/009-login-landing-page/quickstart.md`
  - execution notes and quality gate outcomes

Implementation artifacts:

- `frontend/src/features/auth/*`
- `frontend/src/routes/usermanagement/login.tsx`
- `frontend/src/components/ui/*`
- `frontend/src/components/shared/login/*`

Validation evidence:

- `npm run lint` passed
- `npm run build` passed

---

## 8) Why having a separate component repo (or sub-repo) would help

From strategy direction in `lovable-strategies-slides.html`, the strongest future model is:

- org-owned component package (for example `@org/ui`)
- org-owned token package (for example `@org/tokens`)
- monorepo/package-level CI enforcement

Why this would reduce friction:

1. Component API source is versioned in your own repo (not external runtime fetch first).
2. Token/component drift is caught earlier by CI.
3. AI tools can read local package code directly, reducing registry dependency.
4. Reduced dependence on network/TLS during critical implementation moments.
5. Better reproducibility across developer machines and corporate environments.

Practical next step:

- Keep current shadcn flow for speed, but start converging toward an internal package structure (or sub-repo) for components/tokens.

---

## 9) What this flow proves

This flow proves that:

- You can get predictable UI generation when design system + component library constraints are explicit.
- AI output quality improves when MCP and logging are mandatory.
- Most “unexpected visual differences” are actually expected governance outcomes, not model failure.

Also:

- The process was robust enough to continue despite TLS/tooling problems because decisions and fallbacks were documented.

---

## 10) Final reflection (plain language)

The output turned out this way because the workflow prioritized consistency over imitation.

If we wanted near-pixel parity with the screenshot, we would need a different objective and looser rules.  
But for enterprise-standardized UI delivery, this result is the right type of result:

- structurally faithful,
- system-consistent,
- maintainable,
- auditable.

