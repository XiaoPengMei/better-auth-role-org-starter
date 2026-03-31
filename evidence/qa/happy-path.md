# Happy path QA

## Scenario

Sign up -> create org -> switch role -> verify admin/member gates.

## Manual steps

1. Start app: `npm run dev`.
2. Open `/sign-up` and create account.
3. Open `/org/create` and create an organization.
4. Open `/members` and click **Switch my role**.
5. Visit `/admin` and `/member` to verify gate behavior.

## Expected outcomes

- Account is created and session established.
- Organization is created and membership exists.
- Membership role flips between `admin` and `member`.
- `/admin` redirects away for non-admin role.
- `/member` remains accessible for both roles.

## Automated checks

See `evidence/release.md` for command results (lint/typecheck/test/e2e/build).
