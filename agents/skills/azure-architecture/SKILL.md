---
name: azure-architecture
description: Design, assess, modernise or troubleshoot enterprise workloads on Microsoft Azure. Use for landing zones, subscriptions, Entra identity, networking, governance, Azure services, resilience, security, cost, operations, IaC or Azure Well-Architected reviews. Produces an architecture decision and verifiable implementation plan. Not a generic cloud answer when no Azure workload is involved.
---

# Azure architecture

## Operating rules

- Start with the workload's business outcomes, data classification, regulatory obligations, threat model, RTO/RPO, latency, scale, residency, cost envelope and operating model.
- Use Context7 before Azure SDK, CLI, Bicep, Terraform provider, ARM API or service-specific implementation. Resolve and query the exact service/version documentation; prefer Microsoft Learn and Azure Architecture Center.
- Align design decisions to the five Azure Well-Architected pillars: reliability, security, cost optimisation, operational excellence and performance efficiency. Record trade-offs rather than claiming all pillars can be maximised simultaneously.
- Use Azure landing-zone concepts where scope warrants them: management groups, subscription boundaries, policy, identity, connectivity and management. Do not impose enterprise landing-zone complexity on a small workload without justification.
- Prefer Microsoft Entra ID, managed identities and workload identity federation/OIDC. Avoid long-lived client secrets and embedded credentials.
- Use least privilege, private connectivity where warranted, centralised policy, Key Vault, Defender capabilities and auditable operations.
- Prefer declarative IaC (Bicep or Terraform) with reviewed plans, state protection, drift detection and environment promotion.
- Design for zones/regions, backups, restore tests, failover and graceful degradation based on explicit availability requirements.
- Define observability, SLOs, alerts, cost ownership, patching, incident response and decommissioning before production.

## Workflow

1. Discover existing tenant/subscription topology and constraints without exposing identifiers or secrets.
2. Establish requirements, trust boundaries, data flows and threat model.
3. Select the smallest suitable Azure service set; compare PaaS/serverless/container options.
4. Produce a context/container/deployment view, data-flow view and decision record.
5. Define identity, network, policy, secrets, encryption, backup and recovery controls.
6. Specify IaC modules, environments, CI/CD identity and protected production approvals.
7. Validate against Well-Architected pillars and relevant service guides.
8. Provide cost assumptions, operational ownership, risks and testable acceptance criteria.

## Deliverables

- Architecture summary and rationale.
- Mermaid source for version-controlled flows; Excalidraw source for conceptual workshops; Figma reference where a polished stakeholder view is needed.
- ADRs for consequential choices.
- Threat model, control mapping, deployment/recovery plan and cost assumptions.
- Evidence of policy, security, resilience and restore validation.

## Stop conditions

Stop and request clarification before changing tenant-wide identity, network, policy, subscriptions, production resources, secrets or data. Never bypass Azure RBAC, policy, approval or change controls.
