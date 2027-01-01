# Cram Pocket

[![Feed Pipeline](https://github.com/grabreu/cram-pocket/actions/workflows/feed.yml/badge.svg?branch=main)](https://github.com/grabreu/cram-pocket/actions/workflows/feed.yml)
[![MCP Pipeline](https://github.com/grabreu/cram-pocket/actions/workflows/mcp.yml/badge.svg?branch=main)](https://github.com/grabreu/cram-pocket/actions/workflows/mcp.yml)
[![License](https://img.shields.io/github/license/grabreu/cram-pocket)](LICENSE)

Study content published as an open feed, with an MCP server for AI clients. An Android app is planned.

Feed: <https://feed.cram-pocket.grabreu.dev/feed.json>

MCP server: <https://mcp.cram-pocket.grabreu.dev>

Docs: [`adr`](docs/adr), [`runbooks`](docs/runbooks).

## Architecture

```mermaid
flowchart LR
  ai((AI client)) -->|MCP| mcp[MCP server<br/>TypeScript<br/>Cloudflare Workers]
  mcp -->|HTTPS| feed[Feed<br/>JSON Feed<br/>Cloudflare Workers]
  ci[GitHub Actions] -->|wrangler| mcp
  ci -->|wrangler| feed
```

| Component  | Stack      | Path                     |
| ---------- | ---------- | ------------------------ |
| Feed       | JSON Feed  | [`apps/feed`](apps/feed) |
| MCP server | TypeScript | [`apps/mcp`](apps/mcp)   |

## License

Licensed under the [MIT License](LICENSE).
