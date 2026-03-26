# Research: Perceptiv login and landing screen

## Decision 1: Auth contract source and endpoint scope

- **Decision**: Use `specs/006-own-auth-authorization/contracts/auth-api.md` as the authoritative contract for login behavior (`POST /api/v1/auth/login`) and related error shapes.
- **Rationale**: FRD §5.0.8 defines the login screen behavior; 006 contract already codifies request/response, lockout side-effects, and generic 401 handling.
- **Alternatives considered**:
  - Derive from FRD only: rejected, less precise than existing contract tables.
  - Re-specify login under 009 contracts only: rejected, duplicates source-of-truth.

## Decision 2: Applicability of 007 contract updates

- **Decision**: Treat `specs/007-user-management-api/subspecs/updatedat-null-request-schemas/contract-updates.md` as **post-login API** guidance only; do not apply `updatedAt` request fields to login.
- **Rationale**: The update file explicitly targets tenant/user/group/role update and status endpoints; login request schema remains email/password.
- **Alternatives considered**:
  - Enforce `updatedAt` in all requests: rejected, contract violation for auth login.

## Decision 3: Route and redirect policy

- **Decision**: Login route is `/usermanagement/login`; successful auth redirects to preserved return URL when present, otherwise `/platform`.
- **Rationale**: Matches Constitution Principle XIV (module-prefixed routes + platform hub) and clarify-session outcomes.
- **Alternatives considered**:
  - Global `/login`: rejected for this feature scope.
  - Role-specific default destinations: rejected by clarification outcome.

## Decision 4: Secondary action behavior

- **Decision**: Replace self-registration affordance with request-access/contact-administrator path; no signup or forgot-password workflow in this feature.
- **Rationale**: Clarifications and FRD Phase 1 assumptions focus on admin-provisioned users.
- **Alternatives considered**:
  - Full self-registration flow: rejected (scope/security expansion).
  - Forgot-password now: rejected (separate future spec).

## Decision 5: Lockout UX behavior

- **Decision**: After 5 failed attempts, disable sign-in action for 15 minutes and show neutral retry-later message while preserving non-enumerating auth error semantics.
- **Rationale**: Aligns FRD §5.0.6 and auth contract side effects; reduces repeated invalid submissions.
- **Alternatives considered**:
  - Backend-only lockout handling: rejected due to poorer UX feedback.
  - CAPTCHA escalation: rejected (not in FRD/contracts).

## Decision 6: Design-system and component protocol

- **Decision**: Screenshot drives composition only; all visual styles use `.specify/memory/design-system.md` tokens and spacing. Primitives must come from `@/components/ui/*`; non-primitive decorative trend strip may be a shared tokenized component.
- **Rationale**: Required by Constitution XV/XVI and feature spec FR-UI rules.
- **Alternatives considered**:
  - Pixel-perfect color/spacing from screenshot: rejected (violates DS precedence).
  - Adding charting library for decorative bars: rejected as unnecessary complexity.

## Decision 7: MCP availability fallback

- **Decision**: When shadcn MCP registry is unreachable (TLS trust issue observed: local issuer certificate error), proceed using local installed primitives inventory and `components.json`; retry MCP before implementation closure.
- **Rationale**: Preserves delivery while honoring Principle XVI evidence/logging requirements.
- **Alternatives considered**:
  - Blocking implementation until MCP is fixed: rejected due to avoidable schedule risk.
  - Guessing undocumented variants: rejected as high-risk and non-compliant.

## Decision 8: Validation and test strategy

- **Decision**: Validate with lint + build + route-level functional tests covering success, 401 generic error, 403 inactive tenant, lockout disable behavior, deep-link return, and `/platform` fallback.
- **Rationale**: Directly verifies acceptance scenarios and clarifications.
- **Alternatives considered**:
  - Manual-only testing: rejected (insufficient regression protection).
