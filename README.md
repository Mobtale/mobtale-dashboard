# Mobtale dashboard

Next.js app for Mobtale's Super Admin, Brand and Publisher views.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sign in at http://localhost:3000/login with a dashboard token (`mdt_...`) issued
by the backend's `POST /v1/admin/dashboard-users`.

See `CLAUDE.md`, `CODEBUILDING.md` and `ARCHITECTURE.md`.
