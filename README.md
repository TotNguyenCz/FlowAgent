# FlowAgent

MVP for policy-controlled USDC treasury operations on Arc Testnet.

## Start

1. Install Node.js 22+ and pnpm 9+.
2. Copy `.env.example` to `.env` and replace all non-development secrets.
3. Run `docker compose up -d`, then `pnpm install` and `pnpm dev`.

Apply SQL migrations in `apps/api/migrations` before starting a staging or production API. Development uses the ephemeral mandate store; staging/production use PostgreSQL.

The API is fail-closed outside development when security configuration is missing. See `docs/ADR-001-api-runtime.md` and `docs/OPERATIONS.md`.
