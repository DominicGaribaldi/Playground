# ADR 0002: Composable Testing Toggles and Fakes

## Decision
All services (real or future microservices) are accessed via interfaces with env-driven mode switches. MSW provides frontend fakes; Rails has fake clients. Named datasets drive deterministic fixtures and seeds.

## Context
We need to mix real and fake dependencies per scenario (unit, integration, e2e, CI smoke) and support future services.

## Consequences
- Env vars like `SERVICE_MODE_catalog=real|fake`, `NEXT_PUBLIC_API_MODE=mock|real`, `DATASET=basic` select behavior.
- Shared fixtures live in `packages/shared/testing/fixtures`; fakes return aligned data.
- Cypress can run against real stack or mocked API without code changes.
- Contract tests ensure fakes stay honest relative to real implementations.
