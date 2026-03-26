# Quickstart: Perceptiv login and landing screen

## Prerequisites

- Branch: `009-login-landing-page`
- Backend auth API available (`/api/v1/auth/login`)
- Frontend dependencies installed in `frontend/`
- RRDS tokens present in `frontend/src/index.css`
- shadcn config available in `frontend/components.json`

## 1) Verify referenced source documents

- Spec: `specs/009-login-landing-page/spec.md`
- Plan: `specs/009-login-landing-page/plan.md`
- FRD reference: `ref_docs/CMMS_User_Management_FRD.md` (�5.0.6, �5.0.8)
- Auth contract: `specs/006-own-auth-authorization/contracts/auth-api.md`
- 007 contracts + updates (post-login dependencies):
  - `specs/007-user-management-api/contracts/*.md`
  - `specs/007-user-management-api/subspecs/updatedat-null-request-schemas/contract-updates.md`
- Design system: `.specify/memory/design-system.md`

## 2) MCP/component preflight

1. Attempt component registry query via MCP.
2. If TLS/proxy failure occurs (known: local issuer certificate), apply the temporary MCP-only workaround in `specs/009-login-landing-page/mcp-tls-workaround.md`, restart Cursor MCP, and retry query.
3. Confirm the shadcn MCP server is loaded after restart (server/tools visible in Cursor MCP list) before re-running the query.
4. If MCP still fails, proceed with local installed component inventory under `frontend/src/components/ui/` and `frontend/components.json`.
5. Record query/fallback in `.specify/memory/component-library-insights.md`.
6. Retry MCP query before closing implementation tasks.

## 3) Run the app locally

```powershell
# Terminal 1
cd backend
uv run fastapi dev

# Terminal 2
cd frontend
npm install
npm run dev
```

## 4) Functional verification checklist

1. Open `/usermanagement/login`.
2. Confirm split composition matches screenshot structure (not pixel/color copy).
3. Confirm token-based styles only (no raw hex/rgb/arbitrary values).
4. Submit valid credentials -> redirected to return route or `/platform`.
5. Submit invalid credentials -> generic 401 message only.
6. Simulate inactive tenant/403 -> safe explanatory message.
7. Trigger 5 failed attempts -> sign-in disabled and neutral retry-later message.
8. Confirm secondary action is request-access/contact-admin (no sign-up, no forgot-password).

## 5) Quality gates

```powershell
cd frontend
npm run lint
npm run build
```

Optional E2E target (if available):

```powershell
cd frontend
npx playwright test
```

## 6) Evidence logging

Append/update `.specify/memory/component-library-insights.md` with:
- MCP query attempts and outcomes
- Component mapping for screenshot regions
- Token mapping table
- Shared-component gap decision for trend strip (if implemented)

## 7) Execution notes (2026-03-26)

- `npm run lint`: PASS
- `npm run build`: PASS
- MCP gate (`list_items_in_registries`): PASS after MCP runtime restart
