# Cram Pocket

[![Feed Pipeline](https://github.com/grabreu/cram-pocket/actions/workflows/feed.yml/badge.svg?branch=main)](https://github.com/grabreu/cram-pocket/actions/workflows/feed.yml)
[![License](https://img.shields.io/github/license/grabreu/cram-pocket)](LICENSE)

Study content published as an open feed. An MCP server for AI clients and an Android app are planned.

Docs: [`adr`](docs/adr), [`runbooks`](docs/runbooks).

## Architecture

```mermaid
flowchart LR
  client((Client)) -->|HTTPS| feed[Feed<br/>JSON Feed<br/>Cloudflare Workers]
  ci[GitHub Actions] -->|wrangler| feed
```

| Component | Stack     | Path                     |
| --------- | --------- | ------------------------ |
| Feed      | JSON Feed | [`apps/feed`](apps/feed) |

## License

Licensed under the [MIT License](LICENSE).
