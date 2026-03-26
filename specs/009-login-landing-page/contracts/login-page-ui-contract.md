# Contract: Login Page UI Behavior (009)

## Scope

Defines user-visible behavior for the unauthenticated login landing page for User Management.

## Route Contract

- Primary route: `/usermanagement/login`
- Access: unauthenticated users
- Redirect-in: protected-route guard stores optional `returnTo`

## Composition Contract

- Two-region layout:
  - Left: branding + narrative + decorative metrics/trend + trust footer
  - Right: login form surface
- Screenshot controls composition/structure only.
- Visual tokens, spacing, typography, radius, shadows from `.specify/memory/design-system.md` only.

## Form Contract

- Fields:
  - `email` (required, valid email format)
  - `password` (required)
- Actions:
  - Primary: `Sign in`
  - Secondary: `Request access / Contact administrator`
- Explicit exclusions:
  - No self-registration
  - No forgot-password flow

## State Contract

- `idle`: controls enabled, no errors.
- `submitting`: submit disabled/spinner optional.
- `error-401`: generic invalid credentials message (non-enumerating).
- `error-403`: tenant-inactive safe message.
- `lockout`: after five failed attempts, sign-in disabled for 15 minutes with neutral retry-later copy.
- `network-error`: retry-capable generic message.

## Redirect Contract

- On success:
  1. If valid internal `returnTo` exists -> navigate to `returnTo`.
  2. Else -> navigate to `/platform`.

## Accessibility Contract

- Labels bound to all inputs.
- Keyboard-only form completion supported.
- Focus-visible styles use ring tokens.
- Icon-only controls (e.g., password visibility toggle) require `aria-label`.

## Non-functional contract notes

- 320px minimum usable viewport.
- No horizontal clipping of form controls on supported breakpoints.
- Error text must remain generic for 401 auth failures.
