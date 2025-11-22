# Local Development

## Prereqs
- Node 18+ (pnpm 9 recommended; see .tool-versions)
- Ruby 3.3+ via asdf/rbenv
- Docker + docker compose
- Supabase CLI (optional for advanced usage)

## Env files
- Copy `.env.example` to `.env` and adjust.
- Web: `apps/web/.env.local` (Supabase anon key, API base URL).
- API: `apps/api/.env` (DATABASE_URL from Supabase docker service, Supabase JWT secret, service mode flags).

## One-command stack
```
pnpm install
pnpm dev
```
Starts docker compose: Postgres/Supabase, Rails API, Next.js. Web runs on :3000, API on :4000.

## Frontend only (mocked API)
```
pnpm -C apps/web install
pnpm dev:web
```
Uses MSW handlers; no backend required.

## Backend only
```
cd apps/api
bundle install
bin/dev
```
Serves API on :4000; uses DATABASE_URL pointing to Supabase/Postgres.

## Seeding and datasets
```
cd apps/api
DATASET=basic bundle exec rails db:seed
```
Datasets: `basic`, `edge_cases`, `empty_state`. Seeds align with `packages/shared/testing/fixtures` for fakes.

## Reset DB
```
cd apps/api
bundle exec rails db:drop db:create db:migrate db:seed
```
For Supabase docker, this will recreate the local Postgres.

## Test profiles
- Unit/integration web: `pnpm -C apps/web test`
- API tests: `pnpm dev:api` (or `bundle exec rspec` in apps/api)
- E2E (Cypress): see `docs/testing-strategy.md` for running against real or mocked APIs.
