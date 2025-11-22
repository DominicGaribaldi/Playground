# Testing Strategy

## Frontend (apps/web)
- **Unit/Integration**: Vitest + React Testing Library. MSW handlers for API. Example tests cover util (price formatting), hook (data fetch), component (AssetCard), page integration (SearchResults with mocked API).
- **Mocks**: `src/mocks/handlers.ts` grouped per service; override per test.
- **E2E**: Cypress in `apps/web/cypress`. Configurable base URL. Two modes:
  - Real stack: run docker compose (API+DB) and `pnpm -C apps/web cypress:open`.
  - Mocked API: run `pnpm dev:web` (MSW) and `CYPRESS_API_MODE=mock pnpm -C apps/web cypress:open`.

## Backend (apps/api)
- **RSpec** with request + service specs. Factories via FactoryBot. Separate test DB.
- **Service fakes**: set `SERVICE_MODE_*` to use fake clients in tests.

## Contract tests
- Node tests consuming Rails endpoints and validating against shared Zod schemas (in `packages/shared/testing/contract.test.ts`). Run with API in real mode.

## Datasets
- `DATASET=basic|edge_cases|empty_state` to pick seeds and fixtures. Frontend tests import matching fixtures from `packages/shared/testing/fixtures`.

## Running test suites
- Web unit/integration: `pnpm -C apps/web test`
- API specs: `cd apps/api && bundle exec rspec`
- Contract tests: `pnpm -C packages/shared test:contract`
- E2E: `pnpm -C apps/web cypress:run` (env chooses real vs mock).

## Switching real vs fake services
- Web: `NEXT_PUBLIC_API_MODE=mock|real` toggles MSW. Cypress uses same.
- API: `SERVICE_MODE_*` toggles clients vs fakes; `USE_FAKE_SUPABASE=true` skips JWT validation for pure unit tests.
- DB: use real Supabase docker Postgres; for isolated tests, can use in-memory SQLite (future), or dedicated test database.
