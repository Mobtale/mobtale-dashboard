# Code building standards (Next.js + TypeScript)

Same principles as the backend and SDK.

## 1. Files

- **One type per file**, kebab-case, named after it: `dashboard-config.ts`.
- **One function per file**: `format-paise.ts` holds `formatPaise`.
- **One component per file**: `stat-card.tsx` holds `StatCard`.
- **Tests sit next to the file they test**: `can-view-path.test.ts`.
- Pages (`page.tsx`) stay thin: check access, load data, render components.

## 2. Layout

| Folder               | Holds                                                          |
| -------------------- | -------------------------------------------------------------- |
| `src/app/`           | Routes, layouts, server actions (`sign-in.ts`)                 |
| `src/components/`    | Reusable UI components                                         |
| `src/lib/api/`       | One backend call per file, `types/` aliases of generated types |
| `src/lib/auth/`      | Session cookie and access checks                               |
| `src/lib/actions/`   | Server action outcomes: run, redirect path, notice to show     |
| `src/lib/campaigns/` | Campaign rules: allowed actions per status, id checks          |
| `src/lib/tenants/`   | Tenant input checks (ids, names, platforms, gig types)         |
| `src/lib/roles/`     | Role rules: home path, nav items, `canViewPath`                |
| `src/lib/config/`    | Environment config with defaults                               |
| `src/lib/format/`    | Display formatting (money, dates)                              |

Server-only modules import `"server-only"` so they can never be bundled for the browser.

## 3. Naming over comments

- Names say what and why: `requireSignedInActor`, `homePathForRole`, `canViewPath`.
- Comments only for the non-obvious "why". No JSDoc essays.
- Units in names: `pricePaise`, `requestTimeoutMs`, `sessionMaxAgeSeconds`.

## 4. Configuration

- Nothing hardcoded: API URL, timeouts and session length come from
  `getConfig()`, each with one named default. Document new keys in `.env.example`.

## 5. Practices

- Server Components by default; `"use client"` only for interactivity.
- Data loads on the server with the user's token; nothing sensitive in client props.
- Mutations are server actions in `src/app/(dashboard)/admin/actions/` that
  call the backend through `runBackendAction`, then `redirect(outcomePath(...))`.
  The page shows the result with `readActionNotice`. Every mutation that moves
  money or stops delivery asks for confirmation first (`ConfirmField`, checked
  again on the server with `isConfirmed`).
- An action that returns a secret uses `useActionState` with `SecretOnceState`
  and shows it with `SecretOnceNotice`; never redirect with a secret or log it.
  A long form that should keep its values on failure returns a `FormState`.
- Money a person types is parsed with `parseRupeesToPaise` (text, not floats).
  Anything that moves money sends an idempotency key made when the form renders.
- Every backend error is an `ApiError` with the backend's `code` and
  `requestId`; show the code and request id, never a stack trace.
- `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` stay on. No `any`.
- No UI kit or heavy dependency without a reason; plain CSS variables in `globals.css`.

## 6. Tests

- Every function in `src/lib` has a test next to it.
- Role rules are table-tested for every role.
- `npm run build` must pass in CI.

## 7. Workflow

- Branch from `main`, one feature per pull request.
- `npm run format`, `npm run typecheck`, `npm test`, `npm run build` before pushing.
- After a backend API change: `npm run sync:spec`, commit spec and types together.
- Ayush reviews and merges. Claude never merges to `main`.
