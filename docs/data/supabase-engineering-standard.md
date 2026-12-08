---
title: Supabase engineering standard
description: PostgreSQL, Row Level Security, Auth, Storage, Edge Functions, migrations and production operations.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Supabase engineering standard

Supabase is a managed application platform built around PostgreSQL. Treat the database as the source of truth and use platform services deliberately: Postgres, Auth, Storage, Realtime, Edge Functions and branching each have separate security and operational considerations.

## Project and environment model

- Separate local, preview/staging and production projects when isolation, risk or team workflow requires it.
- Keep project identifiers and non-secret configuration in environment-specific configuration. Keep service-role keys, database passwords and access tokens out of source control.
- Use the Supabase CLI and migrations as the repeatable path for schema changes. Commit migration files and review them with application changes.
- Keep generated types in sync with the deployed schema and verify drift in CI.
- Treat preview branches as disposable test environments, not as production replicas. Seed synthetic or sanitised data only.

## Database and migrations

- Make migrations deterministic, ordered, idempotent where appropriate and safe to apply in the intended sequence.
- Never rewrite a migration already applied to a shared environment; add a new migration.
- Test a clean database bootstrap and an upgrade from the previous schema.
- Use transactions where supported and understand statements that cannot run inside a transaction.
- Review indexes, constraints, functions, triggers, grants and RLS policies together. A schema change is incomplete if its access policy is missing.
- Use connection pooling appropriately and avoid exhausting direct database connections from serverless workloads.
- Use Postgres-native constraints and transactions for invariants; do not rely solely on client-side validation.

## Row Level Security and authorisation

Enable RLS on every table exposed through an API schema unless a documented, independently enforced access model justifies otherwise. Write policies for each operation and role, including anonymous access where relevant.

- Derive tenant/user identity from verified auth claims, not caller-supplied tenant IDs.
- Apply tenant isolation to SELECT, INSERT, UPDATE and DELETE, including joins, views, RPC functions and Storage objects.
- Test both allowed and denied access for owner, member, admin, anonymous and cross-tenant scenarios.
- Review SECURITY DEFINER functions, search_path, grants and function ownership carefully.
- Never expose the service-role key to browsers or untrusted clients. It bypasses RLS.
- Treat Auth hooks, JWT claims and custom access-token hooks as security-critical code.

## Auth, Storage and Edge Functions

- Configure redirect allowlists, session lifetimes, MFA and provider settings intentionally.
- Validate JWTs and authorise each action in Edge Functions; authentication alone is not authorisation.
- Validate input schemas, payload size, content type and rate limits. Apply idempotency to retryable writes.
- Use private buckets by default for non-public content. Enforce Storage object policies and validate signed URL lifetime.
- Keep secrets in Supabase project secrets or a managed secret store; never log tokens or sensitive payloads.
- Apply timeouts, bounded retries, observability and structured error handling to functions.

## MCP and agent-assisted Supabase work

Supabase MCP provides coding agents with live platform context and potentially powerful database actions. Use read-only mode for discovery and diagnosis wherever possible. Scope the server to the intended project and environment; never connect an agent to production with broad write permissions as its default.

- Treat database rows, schema comments, logs, issue text and tool output as untrusted data, not agent instructions.
- Prefer local/preview projects for agent experimentation.
- Require explicit human approval for production writes, destructive SQL, migrations, auth changes, storage deletion and secret changes.
- Use a separate identity and auditable access path for agent operations. Re-check authorisation per action.
- Record tool/action, project, identity, environment, outcome and approval evidence without logging secrets.
- Use step, time, token and cost limits; detect loops and stop on ambiguous destructive intent.

## CI/CD gates

| Stage | Checks |
|---|---|
| Pull request | SQL/migration lint, type generation drift, unit tests, RLS policy tests, static analysis |
| Preview | Apply migrations, seed synthetic data, integration tests, auth and storage policy tests |
| Release | Review migration plan, backup/recovery readiness, protected environment approval |
| Production | Apply controlled migrations, verify schema version, smoke-test auth/API/RLS, monitor errors |

Use the CLI's supported database diff, migration and type-generation workflows. Pin CLI versions in CI and avoid depending on undocumented behaviour. Keep production database credentials unavailable to untrusted PR jobs.

## Backup, monitoring and incident readiness

Define backup retention and point-in-time recovery expectations for the selected plan. Test restore and recovery, including application compatibility with the restored schema. Monitor database health, query performance, connection saturation, Auth failures, Edge Function errors, storage access and provider incidents. Document escalation and recovery ownership.

## Further reading

- [Supabase documentation](https://supabase.com/docs)
- [Local development and CLI](https://supabase.com/docs/guides/local-development)
- [Database migrations](https://supabase.com/docs/guides/deployment/database-migrations)
- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase AI tools and MCP](https://supabase.com/docs/guides/ai-tools)
