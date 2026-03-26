# MCP TLS Workaround (No Corporate Cert Changes)

## Context

Shadcn MCP queries can fail with:

- `unable to get local issuer certificate`

This blocks registry fetches from `ui.shadcn.com` in corporate environments where local trust chain updates are not allowed.

## Temporary workaround

Set Node TLS bypass **only for the shadcn MCP process** in `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["-y", "shadcn@latest", "mcp"],
      "cwd": "./frontend",
      "env": {
        "NODE_TLS_REJECT_UNAUTHORIZED": "0"
      }
    }
  }
}
```

## Required restart

After editing `.cursor/mcp.json`, restart MCP/Cursor session so the env change is applied.

## Validation gate (green signal)

Proceed with implementation only if this basic query succeeds:

- MCP tool: `list_items_in_registries`
- Args: `{"registries":["@shadcn"],"limit":20}`

If it succeeds: green signal to continue MCP-first workflow.  
If it still fails: stop MCP-dependent steps, use local component inventory fallback, and keep failure logged.

## Security note

`NODE_TLS_REJECT_UNAUTHORIZED=0` disables TLS certificate validation. This is insecure and must be treated as temporary.

- Scope it only to MCP process (do not set globally for all Node commands).
- Remove it once proper trust chain support is available.

## Rollback

Delete the `env` block from `.cursor/mcp.json`, restart Cursor/MCP, and rerun the MCP query gate.
