# Agent Working Rules

## Scope
Apply these rules when implementing features, tests, or infra. Follow ADRs (`docs/adrs/*`) and docs (`docs/*`).

## Architecture & Boundaries
- Respect layout: `apps/web`, `apps/api`, `packages/shared`, `supabase`, `docs`.
- Contracts: `packages/shared` schemas are source of truth. Update contracts + serializers/clients together.
- Service toggles: honor `NEXT_PUBLIC_API_MODE`, `SERVICE_MODE_*`, `DATASET`. Default to safe fakes in dev/tests where possible.
- Layering: controllers thin; use services/queries (Rails). Frontend: feature folders, hooks for data, components for UI.

## Coding Practices
- Type safety: avoid `any`; validate inputs via schemas/strong params.
- Pagination: required on list endpoints/hooks.
- Security: env-driven secrets; RLS assumptions; auth check on user data.
- Performance: avoid N+1; index filtered columns; cache-ready design.
- Comments: only for non-obvious intent.

## Testing
- Use MSW/fakes for isolation; keep Cypress deterministic with mock/real modes.
- Contract tests keep Rails responses in sync with shared schemas.
- Fixtures/seeds stay aligned for datasets (`basic`, `edge_cases`, `empty_state`).

## Dev Experience
- Keep `pnpm dev`, `pnpm dev:web`, `pnpm dev:api` working.
- Env-first config; document new vars in `.env.example` and docs.

## Safety
- Do not revert user changes; avoid destructive commands unless asked.
- Default to ASCII unless file already uses Unicode.

## Frontend specifics
- Next.js App Router; React Query for data; MSW for mocks; accessible UI.

## Backend specifics
- Rails API-only under `/api/v1`; rack-attack + secure headers; services for business logic.

## Ephemeral readiness
- No baked hostnames; respect `BASE_URL`/service envs; seeds must target arbitrary DB URLs.
