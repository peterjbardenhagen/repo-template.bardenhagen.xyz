---
name: azure-sql
description: Design, migrate, secure, tune or operate Azure SQL Database, Managed Instance or SQL Server workloads on Azure. Produces a data architecture, migration plan, operational controls and validation evidence. Not for Supabase/PostgreSQL-specific work.
---

# Azure SQL engineering

- Use Context7 for current Azure SQL, SQL Server, SqlClient, EF Core, DACFx, SqlPackage, Bicep and Azure CLI guidance before implementation.
- Select Azure SQL Database, Managed Instance or SQL Server on Azure VMs from compatibility, operational, scale, latency, HA/DR and cost requirements; do not default to one tier.
- Prefer Microsoft Entra authentication and managed identity; use contained users and least-privilege roles. Keep credentials out of connection strings and repositories.
- Define network access explicitly: private endpoints, DNS, firewall policy and approved egress where required.
- Use TLS, encryption at rest, TDE, auditing, Defender for SQL and data classification appropriate to the threat model.
- Treat schema changes as versioned migrations. Make changes backward-compatible where rolling deployments require it; separate expand and contract phases for breaking changes.
- Review execution plans, indexes, statistics, query store, parameter sensitivity, connection pooling and workload metrics before tuning.
- Define backup retention, point-in-time restore, long-term retention where required, geo-recovery/failover and regularly tested recovery objectives.
- Use CI/CD with schema drift detection, pre-deployment validation, non-production rehearsal, protected production approvals and rollback/forward-fix plans.
- Test migration correctness, data reconciliation, performance, permissions and restore. Never run destructive production migrations without explicit approval.
