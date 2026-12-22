# Mobtale dashboard

Next.js web app with three role-based views over the Mobtale API: Super Admin
(Mobtale operations), Brand (advertisers) and Publisher (apps that show gigs).
Backend: `Mobtale/mobtale-backend`. Owner: Ayush Shaw.

Read before working:

- `CODEBUILDING.md`: how code is written here. Follow it exactly.
- `ARCHITECTURE.md`: auth, roles, pages, data flow.
- Design doc: https://claude.ai/artifact/V8mwXcdnhiKZwiTE4NS5xS

## Non-negotiables

1. The dashboard token lives only in an httpOnly cookie and server code. Never
   send it to the browser, log it or put it in a URL.
2. The backend enforces roles; the dashboard also hides what a role may not see
   (`canViewPath`). Both, always.
3. Money is shown from `*Paise` fields with `formatPaise`. Never do money maths
   in the dashboard.
4. The API contract is `api/openapi.yaml`, copied from the backend. Never
   hand-edit generated types; run `npm run sync:spec`.
5. Never commit to `main` or merge. Branch, test, open a pull request.

## Commands

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run sync:spec    # copy ../mobtale-backend/api/openapi.yaml and regenerate types
npm run typecheck && npm test && npm run build
```

## Next, in order

1. Done: sign-in with a dashboard token, role-based navigation, Overview
   (emergency stop status), Campaigns list, Publisher earnings.
2. Super Admin actions. Done: emergency stop and clear (with reason), campaign
   detail page with fund, approve, pause, resume, end; brands, publishers, a
   publisher's apps and blocked brands, an app's placements and API keys
   (issue shows the secret once, revoke); campaign create (Video Poll draft
   with brand and placement pickers); dashboard users (token shown once,
   disable); a publisher's webhook endpoint (signing secret shown once).
   Every action is a server action that confirms first and shows the backend
   error code on failure (`runBackendAction`, `outcomePath`, `readActionNotice`).
3. Done: Reports for every role (`/admin/reports`, `/brand/reports`,
   `/publisher/reports`): date range and environment filter, campaign funnel
   (served → impressions → starts → verified, reversed) with spend and CPVE
   from `/v1/dashboard/reports/performance`, daily event summaries, and CSV
   export through `/reports/export`. Rows show campaign and app names (ids on
   hover); the CSV keeps ids.
4. Publisher. Done: payout history on Earnings (paged by `cursor`), blocked
   brands (block or unblock), webhook endpoint per environment (signing secret
   shown once), the portal shell (sidebar), Home, Configuration (apps,
   placements, brand restrictions, webhooks), Campaigns by phase, Analytics
   (delivery, engagement, audience, revenue), Transactions, Fraud & quality
   and Earnings with overview, breakdown and payouts, earnings per verified
   engagement and per 1,000 impressions, category controls, adding their own
   apps, placements and API keys, and pausing a placement. Still to do:
   commerce (order value) reports, app DAU, payment profile and retention.
5. Every role. Done: Notifications (unread count in the sidebar, mark all
   read, announcements tab; Super Admins post announcements there) and
   Support (brands and publishers open tickets, Super Admins answer; reply,
   close). Shared views under each role's own path (`roleBasePath`).
   Super Admins set each brand's advertising category on Brands.
   Sign-in with email and password (`/login`), an invite code sets the
   password (`/login/invite`), Team for brand and publisher owners (invite,
   role, new code, disable), Account to change the password; sign-out ends
   the backend session. Dashboard tokens still sign in, under a fold.
6. Audit log view and engagement reversal for Super Admin.
7. Pagination on every list (`nextCursor`).

## Open questions

- Hosting: a container (`Dockerfile`) next to the API behind Caddy, set up by
  the backend's `deploy/sandbox` for the hosted sandbox
