# TIKORA AI Centre

Independent AI platform repository for the TIKORA ecosystem.

## Product scope

- **TIKORA ONE**: universal assistant experience.
- **AI Studio**: coding, research, creative, and productivity workspaces.
- **Agent runtime**: scoped tools, durable task state, approval gates, and audit events.
- **Model gateway**: pluggable hosted or self-hosted model providers; no provider account is assumed.
- **Knowledge and memory**: user-owned collections with explicit access boundaries and retention controls.
- **Admin Intelligence**: separate privileged workflows using narrowly scoped, audited capabilities.

## Repository status

This repository was empty when discovered. This initial commit establishes the product boundary, security requirements, and development contract. It is **not a production AI engine** and does not claim that inference, agents, or deployment are operational.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/SECURITY.md](docs/SECURITY.md), and [docs/INTEGRATION.md](docs/INTEGRATION.md).

## Local development

Requires Node.js 24 or later.

```sh
npm install
npm run typecheck
npm test
```

Model execution is disabled until an explicitly configured provider or self-hosted inference runtime is available. Never place provider secrets in browser code or commit real credentials.

## Integration contract

The integrated TIKORA application remains the identity authority. Use its existing Supabase Auth session and profile identity; do not introduce a second login or create a new Render service. Server-side services must validate the caller's JWT and enforce per-user ownership. Admin operations require explicit capability grants and audit records.
