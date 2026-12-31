# Set up the deploy

> **Status:** tested on 2026-12-31

Once, before the first deploy. PowerShell, with `gh` logged in, from the repository root. The GitHub environment `prd` must already exist.

## Steps

1. In Cloudflare, create the API token `cram-pocket-deploy` from the **Edit Cloudflare Workers** template.

2. Set the account ID and the token in the `prd` environment:

   ```powershell
   gh variable set CLOUDFLARE_ACCOUNT_ID --env prd --body (Read-Host "Account ID")
   gh secret set CLOUDFLARE_API_TOKEN --env prd
   ```
