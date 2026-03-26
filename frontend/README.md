# CMMS Frontend

React 18 + TypeScript (strict) + Vite + Tailwind. TanStack Router and TanStack Query. UI primitives via **shadcn/ui** (`src/components/ui/`).

## Visual source of truth

All color, typography, spacing ( **8px base grid** ), radius, motion, and accessibility rules live in the repository SSOT:

**[`.specify/memory/design-system.md`](../.specify/memory/design-system.md)** (RRDS).

Implement features against that document and constitution **Principle XVI** — not ad-hoc hex or raw Tailwind palette classes.

## shadcn MCP (Cursor)

The repo root [`.cursor/mcp.json`](../.cursor/mcp.json) registers the **shadcn** MCP server with `cwd` set to `./frontend` so `components.json` resolves correctly.

If tools are missing, from this directory run:

```bash
npx shadcn@latest mcp init --client cursor
```

Then merge any new server block into the **root** `.cursor/mcp.json` (keep `cwd: "./frontend"`). Reload Cursor and use MCP to **list project components** and fetch **props/variants** before coding.

## Setup

```bash
npm install
```

## Run dev server

```bash
npm run dev
```

Open http://localhost:5173. Public placeholder at `/`, protected stub at `/protected`.

In **development** only: token/primitive smoke page at `/__dev/ui-tokens`.

## Lint / type check

```bash
npm run lint
npx tsc --noEmit
```

## Build

```bash
npm run build
```

## Docker

From the repository root (not `frontend/`):

```bash
docker compose build frontend
docker compose up -d --build
```

Frontend image listens on host port **8081** by default (`FRONTEND_PORT`).
