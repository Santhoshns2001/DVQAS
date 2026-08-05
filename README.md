# VeritasQA — Digital Vehicle Quality Audit Console

A React + TypeScript + Vite front end for a digital vehicle quality audit system: authentication (login, forgot/reset password), role-based user management, and a live quality dashboard (first-pass yield, defect rates by station, recent audit verdicts).

## Tech stack

| Layer            | Choice                                   |
|-------------------|-------------------------------------------|
| Build tool         | Vite 8                                    |
| Framework          | React 19.2                                |
| Language           | TypeScript 6 (strict)                     |
| Routing            | React Router 7                            |
| Styling            | Tailwind CSS 4 (CSS-first `@theme` tokens)|
| HTTP client        | Axios (with auth interceptors)            |
| Charts             | Recharts                                  |
| Icons              | lucide-react                              |

> **Node.js**: this project targets **Node 24.x** (the same major line as `v24.15.0`). It was verified to build cleanly on Node 22 as well; anything ≥ 20 will work with Vite 8.

## Getting started

```bash
npm install
cp .env.example .env      # optional — defaults to mock data, no backend needed
npm run dev                # http://localhost:5173
```

The app runs **fully standalone out of the box** — `VITE_USE_MOCK_API=true` (the default) serves realistic in-memory mock data for auth, users, and audits, so you can log in and click around without a backend. Any email + a 4+ character password will sign you in.

To connect a real backend, set in `.env`:

```
VITE_API_BASE_URL=https://your-api.example.com/api
VITE_USE_MOCK_API=false
```

and implement the endpoints listed in `src/api/*.api.ts` (`/auth/login`, `/auth/forgot-password`, `/auth/reset-password`, `/users`, `/audits/...`).

## Scripts

```bash
npm run dev        # start dev server
npm run build       # type-check + production build to dist/
npm run preview     # preview the production build locally
npm run lint         # oxlint
```

## Architecture

Feature-based structure so each domain (auth, dashboard, users, audits) owns its pages and components, while cross-cutting concerns live in shared top-level folders:

```
src/
├── api/                 # Axios instance + one *.api.ts service per domain (swap mock↔real here)
├── components/
│   ├── ui/               # Design-system primitives: Button, Input, Card, Badge
│   ├── layout/            # AuthLayout, DashboardLayout, Sidebar, Topbar
│   └── common/            # PageLoader, etc.
├── context/               # AuthContext (session state)
├── hooks/                 # useAuth, etc.
├── features/
│   ├── auth/               # Login, Forgot Password, Reset Password
│   ├── dashboard/           # KPI cards, gauge, charts, recent audits
│   ├── users/                # User management table + invite/edit modal
│   └── audits/                # Full audit log
├── routes/                 # AppRoutes (route table, lazy-loaded pages), ProtectedRoute
├── types/                   # Shared TS types per domain
├── utils/                    # Constants, validators
└── styles/                    # Tailwind v4 theme tokens (index.css)
```

**Conventions**
- Pages live under `features/<domain>/pages`; reusable pieces for that domain under `features/<domain>/components`. Shared UI goes in `components/ui`.
- All network access goes through `src/api/*.api.ts` — components never call `axios` directly, so swapping mock data for a real API is a one-line env change per file.
- `ProtectedRoute` guards authenticated routes; unauthenticated users are redirected to `/login` with the original path preserved for post-login redirect.
- Path alias `@/*` → `src/*` is configured in both `tsconfig.app.json` and `vite.config.ts`.
- Routes are lazy-loaded (`React.lazy` + `Suspense`) to keep the initial bundle small.

## Design system

The visual language ("Inspection Console") is themed around the audit domain rather than a generic admin template:

- **Palette** — graphite navy console chrome, signal blue as the primary accent, and dedicated semantic colors for audit verdicts: pass (green), fail (red), conditional/pending (amber).
- **Type** — Space Grotesk for headings, Inter for body/UI text, JetBrains Mono for tabular data (VINs, scores, timestamps) so numbers stay legible and evoke instrumentation.
- **Signature element** — the circular `AuditGauge` on the dashboard, styled like a torque/inspection dial with a target tick mark, used for first-pass yield.

All tokens are defined once in `src/styles/index.css` under `@theme`, and consumed as Tailwind utilities (`bg-signal-600`, `text-fail-700`, `font-mono-data`, etc.) — change a hex value there to re-theme the whole app.

## Auth flow

1. **Login** (`/login`) — email + password, "keep me signed in" toggle, redirects back to the originally requested route after sign-in.
2. **Forgot password** (`/forgot-password`) — collects email, always shows a neutral confirmation message (no user enumeration).
3. **Reset password** (`/reset-password?token=...`) — reads the reset token from the URL query string, enforces an 8-character minimum with a live strength meter, confirms the password twice.

Session (`accessToken` + `user`) is persisted to `localStorage`/`sessionStorage` depending on "keep me signed in", and Axios automatically attaches the bearer token and redirects to `/login` on a `401`.

## Next steps for production

- Replace the mock `*.api.ts` implementations with real endpoints and set `VITE_USE_MOCK_API=false`.
- Add refresh-token rotation in the Axios response interceptor.
- Add role-based route/UI guards (the `UserRole` type already models `admin` / `quality_manager` / `auditor` / `viewer`).
- Wire up real form validation/error messages from your backend's error shape in `LoginPage`, `UserFormModal`, etc.
