---
name: supabase-engineering
description: Design, build, secure, migrate or operate Supabase projects using PostgreSQL, Auth, Row Level Security, Storage, Edge Functions and the Supabase CLI. Produces reviewed migrations and security evidence. Not for Azure SQL-specific design.
---

# Supabase engineering

- Use Context7 for current Supabase platform, CLI, JavaScript/TypeScript client, Postgres and Edge Runtime documentation before implementation.
- Treat PostgreSQL as the data platform. Understand schema ownership, extensions, indexes, constraints, transaction boundaries and connection limits.
- Make RLS the default for exposed tables. Define explicit policies for each operation and role; test both authorised and unauthorised users, anonymous access, tenant isolation and service-role boundaries.
- Never expose service-role keys or privileged credentials to browsers, mobile apps, logs or agent prompts. Use server-side secret stores and least-privilege access.
- Store all schema changes as ordered, immutable migrations in version control. Never edit an already-applied migration; create a corrective migration. Detect duplicate versions and migration drift.
- Keep generated types in sync with schema and review diffs.
- Define Auth provider settings, redirect allowlists, session lifecycle, MFA and account recovery deliberately.
- Apply Storage bucket policies, object ownership and signed URL expiry appropriate to data sensitivity.
- Secure Edge Functions with JWT verification or explicit public endpoint controls, input validation, bounded execution, safe CORS and rate limits.
- Use local development and isolated preview/test projects. Production database changes require reviewed migration plans, backups and explicit approval.
- Test RLS, migrations, Auth, Storage, Functions, tenant boundaries, backup/restore and observability.
