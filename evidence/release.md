# Release readiness

## Scope check

- [x] Next.js App Router + TypeScript app
- [x] Better Auth + Drizzle (SQLite) wired
- [x] Organization membership flow present
- [x] Shared access-policy source used for server/UI screen gating
- [x] Narrow pages only (landing, sign-up, org create, members, admin, member)
- [x] Evidence docs completed

## Verification commands

Run locally:

```bash
npm run lint
npm run typecheck
npm run test
npm run e2e
npm run build
```

## Recorded results (2026-03-31)

- `npm run db:generate` ✅
- `npm run migrate` ✅
- `npm run lint` ✅
- `npm run typecheck` ✅
- `npm run test` ✅ (3 tests passed)
- `npm run e2e` ✅ (1 schema-mapping smoke test passed)
- `npm run build` ✅

### Notes

- Next.js build prints a non-blocking workspace-root warning about an external lockfile
  (`/Users/davidmei/yarn.lock`). Build still exits successfully.
- The members page includes an intentional self-toggle demo control to prove role persistence and gate changes; it is not documented as a production-ready admin-managed role workflow.
