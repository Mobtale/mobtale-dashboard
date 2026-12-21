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

Every page sits in one shell: a sidebar with the role's sections (the
section of the current page is marked) and the page on the right. Charts are
plain SVG drawn on the server (`LineChart`, `FunnelBars`); there is no chart
library. Money totals by day and by placement come added up from the
backend, so the dashboard only adds up counts (`countBy`).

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

| Role          | Home               | Pages now                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Backend routes used                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `super_admin` | `/admin`           | Overview with emergency stop and clear; Campaigns list and detail with fund, approve, pause, resume, end; Brands with advertising category; Publishers with apps and blocked brands; App with placements and API keys; New campaign; Users; webhook endpoint on a publisher; Reports; Support (answer tickets); Notifications (post announcements); Users (invite by email); Account                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `/v1/admin/*`, `/v1/dashboard/*`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `brand`       | `/brand/campaigns` | Campaigns, Reports, Support, Notifications, Team, Account                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `/v1/dashboard/campaigns`, `/v1/dashboard/reports/*`                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `publisher`   | `/publisher`       | Home (earnings, running campaigns, impressions, verified, users reached, completion rate, earnings trend, integration health, funnel, recent engagements; quick date ranges), Configuration (apps with SDK version and integration state, adding apps, each app's placements and API keys, placements with requests, fill rate, served, verified, earnings, pause and resume, brand restrictions, category controls, webhooks), Campaigns by phase with each one's funnel, Analytics (delivery, engagement, audience, revenue), Transactions (engagements and credit redemptions, filtered by status, paged), Earnings (overview with trend, per verified engagement and per 1,000 impressions, and by placement, breakdown by day and campaign, payout history), Fraud & quality (submitted, verified, rejected, reversed, invalid rate, newest rejected and reversed), Reports, Support, Notifications, Team, Account | `/v1/dashboard/apps`, `/v1/dashboard/integration`, `/v1/dashboard/publisher-campaigns`, `/v1/dashboard/reports/*`, `/v1/dashboard/engagements`, `/v1/dashboard/redemptions`, `/v1/dashboard/earnings`, `/v1/dashboard/payouts`, `/v1/dashboard/brands`, `/v1/dashboard/blocked-brands*`, `/v1/dashboard/blocked-categories*`, `/v1/dashboard/placements/*`, `/v1/dashboard/api-credentials/*`, `/v1/dashboard/webhook-endpoints*`, `/v1/dashboard/support-tickets*`, `/v1/dashboard/notifications*`, `/v1/dashboard/announcements` |

## API contract

- Source of truth: `mobtale-backend/api/openapi.yaml`, copied to `api/openapi.yaml`.
- Types generated into `src/lib/api/generated/schema.ts`; CI fails if they drift.
- One backend call per file in `src/lib/api/`, all through `backendGet`,
  `backendPost`, `backendPut` or `backendDelete` over `backendRequest` (server-only, timeout from config, errors
  as `ApiError`).

## Actions

1. A form posts to a server action (works without browser JavaScript).
2. The action checks the signed-in role, the confirmation box and the input,
   then calls the backend.
3. It redirects back with `?done=...` or `?error=CODE&requestId=...`; the page
   shows the matching message. Codes and request ids are pattern-checked
   before they are shown.
4. Funding sends an idempotency key made when the form rendered, so a double
   submit funds once.
5. Three actions return a secret and do not redirect: issuing an API key,
   adding a dashboard user and setting a webhook endpoint. The secret comes back
   once as a `SecretOnceState` through `useActionState` to the page that asked,
   so it never lands in a URL, a log or a later page load. Lists show only a
   prefix.
6. Creating a campaign also uses `useActionState`, with a `FormState` that
   carries what was typed back on a failed check, and redirects to the new
   campaign on success. Times are typed in the display time zone
   (`displayTimeZone`) and sent as ISO instants (`zonedLocalToIso`).
7. Blocking a brand, revoking a key, disabling a user and replacing a webhook
   endpoint change what partners see, so each asks
   for confirmation like money actions do.

## Reports

- One `ReportsView` serves all three roles; each role's page only checks access
  and reads the filter. The backend scopes every row to the caller's role, and
  leaves spend and CPVE out for publishers, so the view shows money only when
  it arrives.
- The filter is a plain GET form (`from`, `to`, `environment`), so a report has
  a shareable address. With no dates it shows the last
  `MOBTALE_REPORT_DEFAULT_DAYS` days (7), today included, in the display time zone.
- CSV export is the route handler `/reports/export`: it reads the token from the
  cookie on the server and passes the backend's CSV through, so the browser
  never sees the token.
- A report the backend refuses (say, a range that is too long) or does not
  serve yet shows as a notice; the other report still loads.

## Money and time

- All amounts arrive as integer paise and are shown with `formatPaise` (₹, Indian grouping).
- Times are shown in Asia/Kolkata.
