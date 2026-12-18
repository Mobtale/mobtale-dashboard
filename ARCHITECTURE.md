# Dashboard architecture

Full design doc: https://claude.ai/artifact/V8mwXcdnhiKZwiTE4NS5xS

## Shape

```
Browser ── HTTPS ──► Next.js server (this app) ── Bearer dashboard token ──► Mobtale API
                     • httpOnly cookie holds the token
                     • Server Components load data
                     • server actions make changes
```

The browser never sees the dashboard token or calls the Mobtale API directly.

## Auth

1. A Super Admin creates a dashboard user in the backend
   (`POST /v1/admin/dashboard-users`), which returns an `mdt_...` token once.
2. The user signs in at `/login` with that token. The `signIn` server action
   checks it with `GET /v1/dashboard/me` and stores it in an httpOnly,
   `SameSite=Strict` cookie (secure in production, 8 h by default).
3. `middleware.ts` sends visitors without the cookie to `/login`.
4. Every page calls `requireSignedInActor()`; a 401 from the backend sends the
   user back to `/login?expired=1`.
5. `requirePathAccess(role, path)` keeps each role to its pages. The backend
   checks roles again on every call.

## Roles and pages

| Role          | Home                  | Pages now                            | Backend routes used                                       |
| ------------- | --------------------- | ------------------------------------ | --------------------------------------------------------- |
| `super_admin` | `/admin`              | Overview (emergency stop), Campaigns | `/v1/admin/*`, `/v1/dashboard/*`                          |
| `brand`       | `/brand/campaigns`    | Campaigns                            | `/v1/dashboard/campaigns`, `/v1/dashboard/reports/events` |
| `publisher`   | `/publisher/earnings` | Earnings                             | `/v1/dashboard/earnings`, `/v1/dashboard/reports/events`  |

## API contract

- Source of truth: `mobtale-backend/api/openapi.yaml`, copied to `api/openapi.yaml`.
- Types generated into `src/lib/api/generated/schema.ts`; CI fails if they drift.
- One backend call per file in `src/lib/api/`, all through `backendGet`
  (server-only, timeout from config, errors as `ApiError`).

## Money and time

- All amounts arrive as integer paise and are shown with `formatPaise` (₹, Indian grouping).
- Times are shown in Asia/Kolkata.
