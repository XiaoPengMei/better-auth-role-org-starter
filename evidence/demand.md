# Demand framing

## User/job to be done

Developers need a tiny, local-first reference that proves Better Auth + Drizzle organization roles can be wired safely without turning into a full SaaS scaffold.

## Why this narrow starter exists

- Common examples are too broad and hide role-policy drift.
- Better Auth org setup can fail when schema/role config diverges across server/client.
- Teams need a minimal baseline that is easy to inspect, test, and fork.

## Proof this repo targets

1. Email/password sign-up and sign-in.
2. Organization creation.
3. A single membership role change.
4. Shared policy enforcement in both server route guards and UI affordances.
