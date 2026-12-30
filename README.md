# Mobtale dashboard

Next.js app for Mobtale's Super Admin, Brand and Publisher views.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sign in at http://localhost:3000/login with a dashboard token (`mdt_...`) issued
by the backend's `POST /v1/admin/dashboard-users`.

## Container

```bash
docker build -t mobtale-dashboard .
docker run -p 3000:3000 -e MOBTALE_API_BASE_URL=http://host.docker.internal:8080 mobtale-dashboard
```

Settings from `.env.example` are read when the server starts. The image runs in
production mode, so the session cookie is `Secure`: serve it over https (the
backend's `deploy/sandbox` puts it behind Caddy).

See `CLAUDE.md`, `CODEBUILDING.md` and `ARCHITECTURE.md`.

## Licence

MIT. See [LICENSE](LICENSE).
