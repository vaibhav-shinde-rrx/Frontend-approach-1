# Contract: Auth Integration and Downstream Boundaries (009)

## Primary API dependency

Source: `specs/006-own-auth-authorization/contracts/auth-api.md`

### Login operation

- **Method/Path**: `POST /api/v1/auth/login`
- **Request JSON**:
  - `email` (string, required)
  - `password` (string, required)
- **Success (200)**:
  - `access_token` (string)
  - `token_type` (`bearer`)
  - `expires_in` (number)
  - `refresh_token` (optional)

### Error handling contract

- `401 AUTH_INVALID_CREDENTIALS`
  - Covers invalid credentials, inactive user, locked account
  - UI must show same generic message for this class
- `403 AUTH_FORBIDDEN` (or equivalent structured 403)
  - Used for inactive tenant / forbidden context
  - UI shows safe explanatory message

### Side-effects to respect

- On success: backend updates `last_login_at`, resets failed attempts/lock flags.
- On failure: backend increments failed attempts and may set lockout.
- Frontend must not reveal account existence/state details from 401 variants.

## Current user dependency (post-login)

- `GET /api/v1/users/me` may be used to populate authenticated context and permission keys.
- Missing/invalid token -> 401.

## Boundary with 007 contracts

Source: `specs/007-user-management-api/contracts/*.md` and `subspecs/updatedat-null-request-schemas/contract-updates.md`

- 007 `updatedAt` conventions apply to update/status endpoints after login, including:
  - `updatedAt` required in request body for PUT/PATCH status
  - value is current `UpdatedAt` from last GET, or `null` when GET returns null
- These rules **do not apply** to `POST /api/v1/auth/login`.

## Security and logging constraints

- Do not log plaintext passwords.
- Do not persist secrets in insecure storage.
- Preserve backend structured error payload consumption without exposing sensitive internals.
