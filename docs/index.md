---
title: Enterprise engineering documentation
description: Azure, Azure SQL, GitHub Enterprise, Supabase and governed agentic engineering standards.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Repo Template Documentation

A reusable engineering baseline for modern software teams building and operating secure, enterprise-grade applications across **Microsoft Azure, Azure SQL, GitHub Personal and Enterprise, and Supabase** — with agentic AI integrated across the software delivery lifecycle.

The template is deliberately adaptable: select the controls and platform services that fit the project. Avoid unnecessary complexity, but do not compromise identity, data isolation, security, recoverability or production accountability.

**Maintainer:** [Peter Bardenhagen — profile](https://peter.bardenhagen.xyz/) · [LinkedIn](https://au.linkedin.com/in/peterbardenhagen)

## Start with the platform standards

<div class="grid cards" markdown>

-   :material-microsoft-azure:{ .lg .middle } **Azure engineering**

    ---

    Landing zones, Entra identity, managed identities, Key Vault, networking, IaC, OIDC, deployment and Well-Architected operations.

    [Azure standard](cloud/azure-engineering-standard.md)

-   :material-database:{ .lg .middle } **Azure SQL**

    ---

    Data architecture, Entra authentication, private connectivity, migration discipline, performance, backups and CI/CD.

    [Azure SQL standard](data/azure-sql-engineering-standard.md)

-   :material-github:{ .lg .middle } **GitHub Personal and Enterprise**

    ---

    Personal developer security, organisation governance, Enterprise controls, Actions, runners, rulesets and supply-chain security.

    [GitHub standard](engineering/github-personal-and-enterprise.md)

-   :material-elephant:{ .lg .middle } **Supabase**

    ---

    PostgreSQL, migrations, RLS, Auth, Storage, Edge Functions, CLI, MCP and production operations.

    [Supabase standard](data/supabase-engineering-standard.md)

-   :material-robot:{ .lg .middle } **Agentic engineering**

    ---

    Bounded agents, skills, MCP, multi-agent orchestration, evaluation, auditability, human approval and safe autonomy.

    [Agentic practices](agentic/agentic-engineering-practices.md)

</div>

## A coherent engineering system

The template combines a small, durable repository contract with task-specific skills, current vendor documentation and deterministic delivery checks. Keep the reusable baseline generic; add project-specific architecture and controls only where the workload needs them.

<div class="grid cards" markdown>

-   **Canonical skills**

    ---

    One maintained library for Azure architecture, .NET, Python, coding, testing, GitHub, diagramming and UI/UX.

    [Browse the skill catalogue](agentic/skills-catalogue.md)

-   **Current technical documentation**

    ---

    Resolve and query version-matched Context7 documentation before implementation; keep repository policy in the canonical skills.

    [Context7 engineering guide](agentic/context7.md)

-   **Architecture and diagrams**

    ---

    Use Mermaid for rendered, version-controlled engineering flows; Excalidraw for editable conceptual diagrams; Figma for polished design-system work.

    [Diagramming standard](agentic/diagramming-standard.md)

</div>

## Read the rendered documentation

Use the published documentation site for navigable HTML pages: [Open the documentation home](https://repo-template.bardenhagen.xyz/). Source Markdown remains available in the GitHub repository for review and contribution.

## Make this your repository template

Create a new repository from this template, then give the setup prompt below to your preferred coding agent. The agent must inspect the target repository before changing it and tailor the standards to the actual workload.

[**Create a repository and copy the agent prompt →**](engineering/make-this-your-repo-template.md) · [MCP and agent skills](engineering/mcp-and-agent-skills.md) · [Review MCP configuration](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/.mcp.json)

```text
Set up this repository using the Repo Template engineering contract. First read AGENTS.md, README.md, CONTRIBUTING.md, SECURITY.md and the relevant platform standards. Inspect the existing project before changing it. Identify the real requirements, data classification, trust boundaries, hosting model and operational constraints. Select only the Azure, Azure SQL, GitHub and Supabase capabilities the project needs; do not add services or agents without a justified requirement. Define acceptance criteria and a threat model. Use least-privilege identities, short-lived credentials and protected environments. For agentic work, define bounded tools, budgets, stop conditions and human approval points. Implement on a feature branch, run relevant tests and security checks, record evidence, and open a pull request. Never expose secrets, bypass branch protections, self-approve changes or deploy destructive/production changes without explicit human approval.
```

## Agentic software delivery

- [Agentic engineering practices](agentic/agentic-engineering-practices.md) — task contracts, trust boundaries, MCP, skills, multi-agent work, evaluations and human accountability.
- [Agentic AI ways of working](agentic/ways-of-working.md) — lifecycle, responsibilities, review, release, security and retrospectives.
- [Agentic SDLC](agentic/sdlc.md) — plan, build, verify, release and observe.
- [AI agent security testing](security/ai-agent-security-testing.md) — prompt injection, tool misuse, permissions and regression evaluation.

## Engineering and operations

- [Use the template](engineering/using-the-template.md) — create a repository from this template or retrofit an existing repository safely.
- [Git workflow](engineering/git-workflow.md)
- [GitHub Actions best practices](engineering/github-actions-best-practices.md)
- [GitHub CLI and secret management](engineering/github-cli-and-secret-management.md)
- [MCP and agent skills](engineering/mcp-and-agent-skills.md)
- [Security guide](security/guide.md)
- [Privacy, governance and security](security/privacy-governance-and-security.md)
- [Architecture decisions](decisions/README.md)

## Design principle

This repository is a starter standard, not a mandate to enable every feature in every derived repository. Prefer deterministic code for deterministic work; introduce agents where reasoning and adaptive orchestration add value. Keep architecture, permissions and operations understandable. Every production capability must have a named owner, observable behaviour, recovery path and verifiable security boundary.

[Open the source repository](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz) · [Discussions](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/discussions)
