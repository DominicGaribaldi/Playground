# ADR 0001: Monorepo with Next.js, Rails API, Supabase

## Decision
Use a single repo with pnpm workspaces for Node packages and a Rails API-only app for backend. Supabase provides Postgres + Auth. Next.js (App Router, TS) serves frontend. Shared package holds API contracts and clients.

## Context
We need tight contracts, easy local dev, and end-to-end testing. Team is comfortable with TS/React/Rails.

## Consequences
- Clear boundaries: `apps/web`, `apps/api`, `packages/shared`.
- Shared schemas reduce drift between frontend/backend.
- Docker compose can run full stack locally.
- Ruby managed separately via asdf/rbenv; Node via pnpm.
