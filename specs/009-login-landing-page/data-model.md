# Data Model: Perceptiv login and landing screen

## 1) LoginCredentials (request payload)

- **Purpose**: Captures user-entered credentials for login.
- **Fields**:
  - `email`: string, required, valid email format.
  - `password`: string, required, non-empty.
- **Validation rules**:
  - Empty fields block submit at UI validation layer.
  - Payload must match auth contract request body shape.
- **Security constraints**:
  - Password never logged.
  - Password never persisted in long-term browser storage.

## 2) LoginResponse (success payload)

- **Purpose**: Represents successful auth response from `POST /api/v1/auth/login`.
- **Fields**:
  - `access_token`: string, required.
  - `token_type`: string (`bearer`), required.
  - `expires_in`: number (seconds), required.
  - `refresh_token`: string, optional.
- **Validation rules**:
  - Missing required keys treated as integration error.
  - `token_type` normalized case-insensitively to bearer semantics.

## 3) AuthErrorResponse (error payload)

- **Purpose**: Structured backend error surface.
- **Fields**:
  - `errorCode`: string.
  - `message`: string.
  - `details`: object, optional.
- **Key codes used by this feature**:
  - `AUTH_INVALID_CREDENTIALS` (401 generic)
  - `AUTH_FORBIDDEN` (403 tenant inactive/permission-related)
- **UI mapping**:
  - 401 invalid/inactive/locked ? same generic message.
  - 403 tenant inactive ? safe explanatory message.

## 4) LoginViewState (frontend state model)

- **Purpose**: Encodes UI state machine for login screen.
- **State fields**:
  - `status`: `idle | submitting | success | error`.
  - `fieldErrors`: validation messages per field.
  - `apiError`: user-facing message for auth/network failures.
  - `failedAttempts`: number (session-scoped helper for UX disable behavior).
  - `lockoutUntil`: timestamp or null.
- **Transitions**:
  - `idle -> submitting` on form submit.
  - `submitting -> success` on 200.
  - `submitting -> error` on 4xx/5xx/network.
  - `error -> idle` on input change or retry.

## 5) RedirectContext

- **Purpose**: Determines post-login navigation target.
- **Fields**:
  - `returnTo`: optional protected route captured before redirect to login.
  - `defaultRoute`: constant `/platform`.
- **Rules**:
  - If `returnTo` exists and is valid internal path, redirect there.
  - Otherwise redirect to `/platform`.

## 6) DecorativeLandingPanelModel (presentational only)

- **Purpose**: Drives left-side marketing composition.
- **Fields**:
  - `headline`, `subtext`.
  - `metricTiles[]`: label/value/statusColorRole.
  - `trendBars[]`: relative heights and color roles (token-mapped only).
  - `footerItems[]`: icon + text.
- **Constraints**:
  - No operational business data required for first iteration.
  - If extracted into shared component, include README in `frontend/src/components/shared/...`.

## Relationships

- `LoginCredentials` -> backend auth endpoint -> `LoginResponse` or `AuthErrorResponse`.
- `LoginResponse` updates auth/session context and triggers `RedirectContext` resolution.
- `LoginViewState` wraps request lifecycle and lockout UX behavior.

## Out-of-scope entities for this feature

- Password reset tokens/flows.
- Self-registration profiles.
- 007 CRUD payloads with `updatedAt` optimistic-lock fields.
