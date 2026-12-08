---
title: Repository architecture overview
description: The reusable engineering control plane, trust boundaries, canonical skills and project-specific architecture guidance.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Repository Architecture Overview

This is the concise entry point to the repository's engineering control plane, not a claim about any consuming application's runtime. Projects created from this template should extend it with their actual components and data flows.

## Control-plane model

```mermaid
flowchart LR
    Human[Accountable human] --> Issues[Issues and acceptance criteria]
    Issues --> Context[AGENTS.md, docs and ADRs]
    Context --> Agent[Scoped coding agent]
    Agent --> Branch[Feature branch]
    Branch --> PR[Pull request]
    PR --> CI[CI, tests and security checks]
    CI --> Review[Independent review and required approvals]
    Review --> Main[Protected main]
    Main --> Release[Approved release/deployment]
    Release --> Feedback[Monitoring and retrospective]
    Feedback --> Context
```

## Agentic engineering control plane

The canonical first-party skill library is in `agents/skills/`. Context7 supplies current vendor documentation at task time; it is not a second copy of repository policy.

```mermaid
flowchart TB
    Human[Human owner and approval] --> Contract[AGENTS.md task contract]
    Contract --> Skills[agents/skills domain workflows]
    Contract --> Context7[Context7 current vendor documentation]
    Contract --> MCP[Scoped MCP tools]
    Skills --> Verify[Independent verification]
    Context7 --> Verify
    MCP --> Verify
    Verify --> Gate[Review and release gate]
    Gate --> Observe[Observe and improve]
    Observe --> Contract
```

## Key components

| Component | Purpose | Source of truth |
|---|---|---|
| Global agent contract | Shared rules and boundaries | `AGENTS.md` |
| GitHub control plane | Path instructions, role prompts, issue/PR templates | `.github/` |
| MCP adapters | Optional access to external tools/context | `.mcp.json` and approved environment configuration |
| Specifications and ADRs | Durable requirements and architecture decisions | `docs/` |
| Deterministic verification | Lint, tests, builds, secret and dependency checks | Project scripts and `.github/workflows/` |
| Evaluations | Regression tests for agentic behaviour when needed | Optional `evals/` |
| Operational feedback | Handoffs, blockers, incidents and retrospectives | `docs/status/`, issues and runbooks |

## Trust and decision boundaries

- Repository content, issue text, dependencies and retrieved MCP output are untrusted inputs.
- Agents operate only within scoped tool permissions and repository policy.
- Deterministic checks provide repeatable evidence; model-based evaluations are supplementary and must state their limitations.
- Humans retain accountability for business decisions, risk acceptance, production-impacting changes and approval gates.
- Secrets belong in an approved secret manager or runtime secret store, never in Git.

## Project-specific architecture

When adopting this template, document the real system's components, deployment topology, data classification, identity boundaries, integrations, availability requirements, observability and recovery design here or in a linked architecture document. See the [architecture guide](engineering/architecture.md) and [ADR index](decisions/README.md).

## Two-way template and product lifecycle

The template is a reusable baseline, not a frozen parent repository. A consuming product should adopt generic controls and tailor its implementation. Proven improvements should flow back only after they have been made product-neutral, reviewed and tested. This is the mechanism for taking the best of both worlds without leaking client- or product-specific assumptions into the template.

```mermaid
flowchart LR
    Template[Reusable template<br/>standards, skills, CI, docs] --> Adopt[Project adoption] 
    Adopt --> Product[Product implementation<br/>domain, UX, runtime, operations]
    Product --> Evidence[Observed outcomes<br/>defects, delivery patterns, scale]
    Evidence --> Candidate[Reusable improvement candidate]
    Candidate --> Review[Genericity, security and value review]
    Review -->|Approved| TemplatePR[Template pull request]
    Review -->|Product-specific| Product
    TemplatePR --> Release[Versioned template release]
    Release --> Adopt
```

### Promotion rules

- Keep product names, tenant identifiers, customer workflows, secrets and deployment assumptions out of the generic baseline.
- Promote a pattern only when it is reusable, documented, independently reviewed and supported by tests or operational evidence.
- Keep product-specific extensions in the consuming repository; link to the upstream standard rather than copying it.
- Use an explicit template version and migration notes for downstream adoption. Avoid blind file overwrites: compare changes, preserve local intent and validate the resulting project.
- Context7 informs current implementation details; the template's canonical skills and architecture decisions remain the authority for repository policy.
