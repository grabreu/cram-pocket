# Feed

Requires pnpm 12, which downloads Node.js. Run the commands from `apps/feed`.

## Run

Once:

```powershell
pnpm install
```

Then:

```powershell
pnpm dev
```

Feed: <http://localhost:8787/feed.json>.

## Commands

```powershell
# checks
pnpm check

# update packages without major bumps
pnpm update
```

## Deploy

A merge to `main` deploys the feed to Cloudflare Workers.
