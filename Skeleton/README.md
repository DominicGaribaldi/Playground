# Creative Commerce Monorepo

Next.js + Rails + Supabase monorepo for a creative assets e-commerce demo. Focuses on strong boundaries, typed contracts, composable service toggles, and testability.

## High-level architecture
- **apps/web**: Next.js (App Router, TypeScript). Feature-first folders, React Query, MSW for mocks, Cypress for E2E.
- **apps/api**: Rails API-only. Controllers -> queries/services -> repositories -> Postgres (Supabase). Fakes wired via service mode envs.
- **packages/shared**: Contracts (Zod), generated typed client (placeholder), shared testing fixtures/handlers.
- **supabase/**: Schema and seeds for Postgres/RLS.
- **docs/**: Local dev, backend architecture, testing strategy, security basics, ADRs.

### Data flow (example: search assets)
1. Web uses typed client + React Query hook to call `/api/v1/assets` with filters.
2. Rails controller delegates to `AssetsQuery` and service layer, hitting Postgres via ActiveRecord.
3. Response serialized per shared schema; React Query caches on the client.

### Service toggles & fakes
- Env-driven modes: `NEXT_PUBLIC_API_MODE=real|mock`, `SERVICE_MODE_catalog=real|fake`, etc.
- Fakes implement same interfaces as real clients. MSW handlers on web, Ruby fakes on API.
- Named datasets (`DATASET=basic|edge_cases|empty_state`) for seeds and fixtures.

### Local dev entrypoints
- `pnpm dev` — docker compose: Supabase/Postgres + Rails + Next.js.
- `pnpm dev:web` — Next.js with MSW mocks.
- `pnpm dev:api` — Rails API only (bin/dev).

### Testing
- Web: Vitest + React Testing Library + MSW; Cypress E2E (real or mock API).
- API: RSpec request/service specs; FactoryBot.
- Contract checks: shared schemas validated against Rails responses.

See `docs/` for details and ADRs for design decisions.
