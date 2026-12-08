---
title: Azure engineering standard
description: Enterprise Azure architecture, landing zones, identity, networking, security, governance and operations.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Azure engineering standard

This standard is the default reference for projects hosted on Microsoft Azure. Select services from requirements and constraints; do not adopt Azure services merely because they are available. Record material choices in ADRs and validate the design against the Azure Well-Architected Framework (reliability, security, cost optimisation, operational excellence and performance efficiency).

## Landing zone and subscription design

- Separate production from non-production subscriptions where risk, billing, access or blast radius warrants it. Use management groups and Azure Policy for inherited guardrails.
- Define naming, tagging, region, data residency, resource ownership, environment and cost-centre conventions before provisioning.
- Use workload-specific resource groups and lifecycle boundaries. Avoid one shared resource group for unrelated applications.
- Prefer private networking for data services and management planes. Document ingress, egress, DNS, private endpoints, firewall rules and operational access.
- Set budgets, alerts, resource locks where justified, diagnostic settings and ownership tags as part of provisioning.

## Identity and secrets

- Use Microsoft Entra ID for workforce and workload identity. Prefer managed identities for Azure-hosted workloads and workload identity federation for GitHub Actions.
- Do not store client secrets, publish profiles, connection strings or long-lived cloud credentials in repositories or workflow variables.
- Use Azure Key Vault for secrets and keys; grant narrow data-plane roles at the smallest practical scope. Rotate and revoke credentials through a documented process.
- Separate human, automation and runtime identities. Never let a build identity inherit production runtime permissions by convenience.
- Require MFA and privileged identity management for privileged human access. Use Conditional Access and access reviews where available.

## Infrastructure as code

Prefer Bicep for Azure-native deployments or Terraform where multi-cloud/reusable provider workflows justify it. Pin tool/provider versions and review module sources. Keep environment-specific values in parameter files or approved configuration stores, never duplicated templates.

Every infrastructure change must:
1. Be reviewed through a pull request.
2. Run format, lint, validation and policy checks.
3. Produce a plan/what-if result for review before apply.
4. Deploy to non-production before production promotion.
5. Record the deployed commit, artefact and environment.
6. Have a documented rollback or forward-recovery strategy.

Do not use broad subscription-owner permissions for routine deployment. Separate plan and apply identities where practical.

## GitHub Actions to Azure

Use OIDC federation from GitHub Actions to Microsoft Entra ID. Bind federated credentials to the exact repository, branch or protected GitHub environment subject; do not use wildcard trust where a narrower subject is practical.

- Set workflow and job permissions explicitly; default to `contents: read`.
- Use protected environments for production, with required reviewers and deployment branch restrictions.
- Pin third-party Actions to full commit SHAs and review updates.
- Use reusable workflows for centrally governed deployment logic; pin reusable workflow references.
- Separate build/test from deployment. Promote the same immutable artefact between environments rather than rebuilding different binaries.
- Capture provenance, test results, deployment identity, commit SHA and environment in release evidence.

## Operations and resilience

Define SLOs, health probes, dashboards, alerts, diagnostic retention and on-call ownership. Test backup restoration, regional recovery and dependency failure rather than relying on configuration alone. Use availability zones and multi-region designs only when recovery objectives and economics justify them.

## Minimum project artefacts

- Architecture diagram and data-flow/trust-boundary diagram.
- ADRs for hosting, identity, network exposure, data stores and resilience.
- IaC modules and environment parameterisation.
- Threat model, data classification and access matrix.
- CI/CD workflow with OIDC and protected deployment environments.
- Runbook covering deploy, rollback, restore, incident response and cost ownership.

## Decision checklist

| Question | Evidence |
|---|---|
| Who can deploy and to which environment? | Entra roles, GitHub environments, OIDC subject |
| Can a compromised build identity reach production data? | Identity and network boundary review |
| Can the service recover within its objectives? | Restore and failover test results |
| Are costs and ownership visible? | Budgets, alerts and resource tags |
| Can a release be traced and reproduced? | Commit, artefact digest, provenance and deployment record |

## Further reading

- [Azure Well-Architected Framework](https://learn.microsoft.com/azure/well-architected/)
- [Azure landing zones](https://learn.microsoft.com/azure/cloud-adoption-framework/ready/landing-zone/)
- [Workload identity federation for GitHub Actions](https://learn.microsoft.com/azure/developer/github/connect-from-azure)
- [Azure security baseline](https://learn.microsoft.com/security/benchmark/azure/)
