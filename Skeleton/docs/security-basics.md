# Security Basics

- **Auth**: Supabase JWT validated on API; per-user data guarded in services and by RLS.
- **RLS**: Tables for carts/orders scoped to `auth.uid()`.
- **Rate limiting**: rack-attack enabled on Rails.
- **Secure headers**: enforce defaults for API.
- **Input validation**: strong params + service validations; shared schemas on responses.
- **Secrets**: no secrets committed. `.env.example` documents required vars. Separate envs for local/test/prod.
- **Exposure**: API under `/api/v1`. Pagination required to prevent heavy responses. Index columns for filters.
- **Fakes**: Defaults to safe fakes for risky services in dev/CI. Explicit opt-in to real externals.
