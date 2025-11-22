# Claude Code Working Rules

Use these alongside the global agent rules and `docs/Agents.md`.

- Follow architecture boundaries and layering described in ADRs and `Agents`.
- Treat `packages/shared` schemas as API truth; keep clients/serializers aligned.
- Honor service toggles and datasets: `NEXT_PUBLIC_API_MODE`, `SERVICE_MODE_*`, `DATASET`.
- Keep controllers thin; business logic in services/queries (Rails). Frontend data in hooks; UI in components.
- Maintain pagination on list endpoints and hooks.
- Enforce type safety and input validation; avoid `any` and unchecked params.
- Security: env-driven secrets; RLS assumptions; auth checks for user data.
- Tests: use MSW/fakes for isolation; Cypress for E2E with mock/real modes; keep fixtures/seeds in sync across datasets.
- Preserve dev scripts (`pnpm dev`, `pnpm dev:web`, `pnpm dev:api`) and env-based configuration.
- No destructive changes to user edits; default to ASCII unless file already uses Unicode.
- Avoid baked hostnames; respect env URLs for preview/ephemeral environments.
