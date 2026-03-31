# better-auth-role-org-starter

Deliberately small Better Auth + Drizzle starter proving one narrow role/org flow.

## Narrow proof (what this repo is for)

This repository intentionally proves only this:

1. Sign up with email/password.
2. Create one organization.
3. Change one membership role (`admin` <-> `member`).
4. Show that server gates and UI gates both honor the same shared access-policy source.

The shared access-policy source for screen gating is `src/lib/role-policy.ts`.

## Explicit non-goals

- Not a generic SaaS starter.
- Not a broad RBAC framework.
- Not an invitation email system.
- Not a multi-provider auth template.
- Not production-hardening guidance for every auth edge case.

## Stack

- Next.js App Router + TypeScript
- Better Auth (email/password + organization plugin)
- Drizzle ORM + SQLite (`data/app.db`)
- Vitest for policy/smoke tests

## Local setup

```bash
npm install
cp .env.example .env.local
npm run migrate
npm run dev
```

Open `http://localhost:3000`.

## Demo flow

1. Go to `/sign-up`, create an account.
2. Go to `/org/create`, create your org.
3. Go to `/members`, click **Switch my role**.
4. Verify:
   - `/admin` is allowed only for `admin`.
   - `/member` is allowed for `member` and `admin`.
   - nav links change with role.

`Switch my role` is an intentionally narrow self-toggle demo control. It exists only to prove that role persistence, server gates, and UI gates react to the same membership value; it is not presented as a production-ready admin-managed role workflow.

## Scripts

- `npm run install:local` — convenience alias for local install
- `npm run migrate` — apply Drizzle migrations
- `npm run dev` — run local app
- `npm run lint` — lint
- `npm run typecheck` — TypeScript checks
- `npm run test` — unit tests with coverage
- `npm run e2e` — smallest credible schema-mapping smoke test
- `npm run build` — production build

## Evidence documents

- `evidence/demand.md`
- `evidence/selection-scorecard.md`
- `evidence/qa/happy-path.md`
- `evidence/qa/failure-path.md`
- `evidence/release.md`
