# Failure path QA

## Scenario A: Unauthenticated access

### Steps

1. Clear session / open fresh browser context.
2. Visit `/members` and `/admin` directly.

### Expected

- Redirect to `/sign-up` because no authenticated session.

## Scenario B: Member tries admin route

### Steps

1. Become `member` via `/members` role switch.
2. Visit `/admin`.

### Expected

- Server gate denies access and redirects to `/member?notice=admin-only`.
- Admin nav link is hidden for member role.
