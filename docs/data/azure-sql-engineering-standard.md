---
title: Azure SQL engineering standard
description: Architecture, migration, security, performance, resilience and operations for Azure SQL workloads.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Azure SQL engineering standard

Use Azure SQL Database or Azure SQL Managed Instance when the workload benefits from the SQL Server engine and managed Azure operations. Choose the deployment option against compatibility, networking, operational control, availability and cost requirements. Do not assume Managed Instance is required for every SQL Server migration.

## Design and data modelling

- Define transactional boundaries, consistency requirements, expected data volume, growth, concurrency and query patterns before selecting service tier or compute model.
- Use relational constraints, appropriate keys, normalised transactional models and deliberate denormalisation supported by measured access patterns.
- Define data classification, retention, residency, deletion and audit requirements. Minimise sensitive data and avoid copying production data into development.
- Design tenant isolation explicitly: database-per-tenant, schema-per-tenant or shared tables with enforced tenant keys are different risk and operating models. Document the selected model and test cross-tenant access.

## Identity and connectivity

- Prefer Microsoft Entra authentication and managed identities over SQL passwords for applications and automation.
- Restrict network access with private endpoints and controlled DNS where the threat model requires private-only connectivity. Minimise public firewall exceptions.
- Use least-privilege database roles. Applications should not run as database owner or server administrator.
- Store unavoidable credentials in Key Vault and rotate them. Never commit connection strings or production exports.
- Require TLS, validate certificates and use supported drivers with secure connection defaults.

## Schema change and migration lifecycle

Treat migrations as versioned application artefacts:
1. Make each migration deterministic, ordered and reviewed.
2. Test upgrade from the previous supported schema and, where required, rollback or forward-fix behaviour.
3. Prefer additive, backwards-compatible expand-and-contract changes for zero/low-downtime releases.
4. Separate schema deployment from application rollout when coordination is needed.
5. Take and verify backups before high-risk changes; define restore points and recovery objectives.
6. Never edit an already-applied migration in a shared environment. Add a new corrective migration.

For large tables, assess lock duration, transaction log growth, index rebuild impact, deployment windows and online options. Avoid destructive column drops in the same release that stops using them.

## Performance and reliability

- Capture representative query plans and baselines. Use Query Store and Azure Monitor to identify regressions.
- Index for measured workloads; review write amplification, storage and maintenance costs.
- Parameterise queries and use connection pooling. Apply bounded retries with exponential backoff and jitter only to transient faults; avoid retry storms.
- Set command timeouts and cancellation. Paginate large reads and avoid unbounded result sets.
- Test concurrency, deadlocks, failover behaviour and connection recovery.
- Configure automated backups and point-in-time restore according to RPO/RTO. Test restoration into an isolated environment.
- Evaluate zone redundancy, geo-replication and failover groups against business continuity requirements.

## CI/CD quality gates

| Stage | Required checks |
|---|---|
| Pull request | Migration lint/review, SQL static analysis where supported, unit tests, compatibility checks |
| Integration | Provision disposable/test database, apply all migrations from baseline, run integration tests |
| Pre-production | Upgrade from representative prior schema, performance smoke tests, backup/restore rehearsal for risky changes |
| Production | Protected environment approval, identity check, pre-deployment backup/restore point, migration execution and post-deploy health verification |

Never let an untrusted pull-request workflow access production credentials or databases. Use isolated ephemeral databases and synthetic or sanitised test data.

## Operational readiness

Document database ownership, service tier rationale, capacity thresholds, alert routing, backup retention, restore procedure, failover procedure, patch/maintenance expectations and incident contacts. Monitor availability, CPU/DTU or vCore utilisation, storage, connections, deadlocks, failed logins, long-running queries and replication health as relevant.

## Further reading

- [Azure SQL documentation](https://learn.microsoft.com/azure/azure-sql/)
- [Azure SQL security](https://learn.microsoft.com/azure/azure-sql/database/security-overview)
- [Query Store](https://learn.microsoft.com/azure/azure-sql/database/query-store)
- [Business continuity](https://learn.microsoft.com/azure/azure-sql/database/business-continuity-high-availability-disaster-recover-hadr-overview)
