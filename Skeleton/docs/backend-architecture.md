# Backend Architecture (Rails API)

## Layers
- **Controllers** (`app/controllers/api/v1/*`): thin, params validation, delegate to services/queries.
- **Queries** (`app/queries`): read models with filters/pagination.
- **Services** (`app/services`): domain logic (cart, orders), orchestrate queries/repos, enforce auth.
- **Clients** (`app/services/clients`) & **Fakes** (`app/services/fakes`): per external/internal service. Selected via `SERVICE_MODE_*` env.
- **Serializers** (`app/serializers`): shape responses to shared schemas.
- **Models/Repositories**: ActiveRecord models with scopes; repositories wrap persistence concerns.

## Endpoints (initial)
- `GET /api/v1/assets` — list/search by text/tag/media_type, paginated.
- `GET /api/v1/assets/:id` — asset details.
- `GET /api/v1/creators/:id` — creator + assets.
- `GET /api/v1/cart` — current user cart.
- `POST /api/v1/cart/items` — add item.
- `DELETE /api/v1/cart/items/:id` — remove item.
- `POST /api/v1/orders` — checkout stub.

## Auth
- Supabase JWT from frontend in `Authorization: Bearer <token>`.
- Rack middleware decodes/validates; services receive current user id. Fakes can bypass with `USE_FAKE_SUPABASE=true`.

## Service toggles
- `SERVICE_MODE_catalog=real|fake`, etc. Registry chooses client or fake; fakes return fixtures keyed by `DATASET`.

## Adding logic
1. Add schema to Supabase migration.
2. Add model + repository + serializer.
3. Add query/service for use case.
4. Wire controller endpoint.
5. Add request + service specs, factories.

## Security
- rack-attack enabled; secure headers.
- Strong params + explicit validations in services.
- RLS in Supabase for per-user data.
