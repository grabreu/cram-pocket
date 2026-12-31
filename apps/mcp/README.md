# MCP Server

Requires pnpm 12, which downloads Node.js. Run the commands from `apps/mcp`.

| Tool         | What                              |
| ------------ | --------------------------------- |
| `list_packs` | Lists the study packs in the feed |

## Run

Once:

```powershell
pnpm install
```

Then:

```powershell
pnpm dev
```

MCP server: <http://localhost:8787>. It reads the feed at `FEED_URL`, set in `wrangler.jsonc`.

## Commands

```powershell
# checks
pnpm check

# regenerate types after changing wrangler.jsonc
pnpm wrangler types

# update packages without major bumps
pnpm update
```

## Deploy

A merge to `main` deploys the MCP to Cloudflare Workers.
