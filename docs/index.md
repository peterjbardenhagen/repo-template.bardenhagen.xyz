---
title: Home
description: A practical, agent-neutral GitHub template for secure, human-governed agentic software delivery.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

<div class="home-hero" markdown>

<p class="eyebrow">THE ENGINEERING BASELINE FOR AGENTIC SOFTWARE DELIVERY</p>

# Ship with agents. Govern with confidence.

A clean, adaptable GitHub starter for teams building secure, enterprise-grade software with AI agents in the loop. It brings the engineering contract, architecture, delivery workflow, security controls and human approval points together in one place.

<div class="home-actions" markdown>

[Use this template](engineering/make-this-your-repo-template.md){.home-button .home-button-primary}
[Explore the Agentic SDLC](agentic/sdlc.md){.home-button .home-button-secondary}

</div>

<p class="hero-note">Agent-neutral by design · Human-governed delivery · Adopt only what your project needs</p>

</div>

## Start with the path that fits

<p class="home-section-lead">Use the template to start cleanly, or bring its practices into an existing repository in controlled, reviewable steps. It is a foundation — not a mandate to install every tool.</p>

<div class="grid cards" markdown>

-   :material-rocket-launch-outline:{ .lg .middle } **Starting a new project**

    ---

    Create a GitHub repository from the template, then use the guided setup prompt to tailor its controls, architecture and delivery workflow.

    [Create your repository](engineering/make-this-your-repo-template.md)

-   :material-source-branch:{ .lg .middle } **Improving an existing repo**

    ---

    Assess what already works, keep project-specific decisions, and adopt the standards that add real value without replacing the codebase.

    [Follow the adoption guide](engineering/using-the-template.md)

-   :material-robot-outline:{ .lg .middle } **Building with AI agents**

    ---

    Define bounded tasks, scoped tools, budgets, verification evidence and the human approval points that keep autonomy safe.

    [Explore agentic practices](agentic/agentic-engineering-practices.md)

-   :material-shield-check-outline:{ .lg .middle } **Strengthening engineering foundations**

    ---

    Apply practical patterns for identity, security, architecture, CI/CD, data, observability and recoverable production operations.

    [Browse the standards](engineering/implementation-checklist.md)

</div>

## A lifecycle with clear accountability

<p class="home-section-lead">The same delivery discipline applies whether work is performed by a developer, a coding agent or a coordinated team of agents.</p>

<ol class="home-steps">
  <li><strong>Discover</strong><br>Understand the problem, users, constraints and risks.</li>
  <li><strong>Plan</strong><br>Agree scope, acceptance criteria and architecture.</li>
  <li><strong>Build</strong><br>Work in bounded tasks on an isolated branch.</li>
  <li><strong>Verify</strong><br>Run independent tests, security checks and review.</li>
  <li><strong>Release</strong><br>Use explicit approval, deployment evidence and monitoring.</li>
</ol>

[Read the full Agentic SDLC](agentic/sdlc.md) · [See end-to-end delivery](agentic/e2e-sdlc.md) · [Review ways of working](agentic/ways-of-working.md)

## Reusable engineering foundations

<div class="grid cards" markdown>

-   :material-microsoft-azure:{ .lg .middle } **Cloud and platform architecture**

    ---

    Azure landing zones, Entra identity, managed identities, Key Vault, private networking, infrastructure as code and Well-Architected operations.

    [Azure engineering standard](cloud/azure-engineering-standard.md)

-   :material-database-outline:{ .lg .middle } **Data engineering**

    ---

    Azure SQL and Supabase patterns for identity, migrations, data isolation, performance, backup, recovery and deployment.

    [Azure SQL](data/azure-sql-engineering-standard.md) · [Supabase](data/supabase-engineering-standard.md)

-   :material-github:{ .lg .middle } **GitHub governance**

    ---

    Personal and enterprise account security, rulesets, pull-request workflows, Actions, runners and software supply-chain controls.

    [GitHub standards](engineering/github-standards.md)

-   :material-clipboard-check-outline:{ .lg .middle } **Quality and security**

    ---

    Risk-based testing, AI agent security, accessibility, privacy, dependency controls and verifiable release evidence.

    [Security guide](security/guide.md) · [Quality standards](quality/documentation-site-standard.md)

</div>

## Designed to stay adaptable

This template deliberately separates shared engineering policy from project-specific architecture. Start with the controls that matter to your workload, keep the rest optional, and document why a choice applies.

- **Agent-neutral:** use Codex, Copilot, Cursor, OpenCode, Aider, Claude Code or another compatible tool through the shared repository contract.
- **One canonical policy:** AGENTS.md routes agents to maintained standards and skills; provider-specific files should remain thin adapters.
- **Human accountability:** agents can prepare and verify work, but people own risk acceptance, approvals and production decisions.
- **Evidence over claims:** tests, security checks, deployment state and operational readiness must be demonstrated, not assumed.
- **Two-way improvement:** generalisable fixes can flow from the template into projects and from projects back into the template after review.

[Read the repository architecture](architecture.md) · [Explore the canonical agent skills](agentic/skills-catalogue.md) · [Review architecture decisions](decisions/README.md)

## Contribute and improve the template

Contributions from developers and AI agents are welcome. Open an issue before substantial changes, work on a focused branch, follow Conventional Commits, update relevant documentation and tests, and submit a pull request for review.

<div class="grid cards" markdown>

-   :material-lightbulb-on-outline:{ .lg .middle } **Suggest an improvement**

    ---

    Report a bug, request a capability or propose a reusable template uplift.

    [Open a GitHub issue](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/issues/new)

-   :material-source-pull:{ .lg .middle } **Contribute a change**

    ---

    Read the contribution process, branch conventions, review expectations and validation checklist.

    [Read CONTRIBUTING.md](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/CONTRIBUTING.md)

-   :material-shield-lock-outline:{ .lg .middle } **Report a security issue**

    ---

    Do not disclose vulnerabilities in a public issue. Use GitHub private vulnerability reporting or contact the maintainer directly.

    [Read the security policy](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/SECURITY.md)

</div>

## Maintainer and contact

<div class="maintainer-card" markdown>

**Peter Bardenhagen**  
Maintainer · Solution and AI architecture · Agentic engineering

<div class="maintainer-links" markdown>

[Personal website](https://peter.bardenhagen.xyz/) · [LinkedIn](https://au.linkedin.com/in/peterbardenhagen) · [GitHub](https://github.com/peterjbardenhagen) · [peter@bardenhagen.xyz](mailto:peter@bardenhagen.xyz)

</div>

For questions about the template, open a [GitHub discussion](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/discussions) or email the maintainer.

</div>
