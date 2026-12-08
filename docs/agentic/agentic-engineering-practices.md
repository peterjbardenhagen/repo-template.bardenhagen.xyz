---
title: Agentic engineering practices
description: Governance, task contracts, safe autonomy, evaluations and human accountability for AI-assisted software delivery.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Agentic engineering practices

Agentic engineering is a governed way to deliver software with agents that can plan, inspect, use tools, change code and evaluate outcomes. It is not unrestricted autonomy. Use deterministic software for deterministic work and agents where reasoning, ambiguity or adaptive tool selection adds measurable value.

## Operating model: intent to evidence

```mermaid
flowchart LR
  A[Intent and context] --> B[Plan and acceptance criteria]
  B --> C[Bounded agent execution]
  C --> D[Tests and independent evaluation]
  D --> E[Human review and merge]
  E --> F[Protected deployment]
  F --> G[Observe and learn]
  G --> B
```

Each stage produces an inspectable artefact:
- **Intent:** issue, user need, constraints and non-goals.
- **Plan:** task decomposition, assumptions, risks and measurable acceptance criteria.
- **Build:** branch, code changes, tests and decision notes.
- **Verify:** test results, security findings, eval scores and known limitations.
- **Release:** reviewed commit, immutable artefact, provenance and deployment approval.
- **Observe:** operational signals, incidents, user feedback and follow-up work.

## Define bounded agent contracts

Every agent task must specify:
- Purpose and expected output.
- Permitted repositories, files, environments and tools.
- Read/write/delete/deploy permissions.
- Data classification and prohibited data.
- Maximum steps, runtime, token/cost budget and retry policy.
- Success criteria, required evidence and stop conditions.
- Human approval points and accountable owner.

Prefer task-scoped credentials and just-in-time access. An agent's permission must not exceed the task's need or the initiating user's authority. Re-authorise every consequential tool action; session-level access is not blanket approval.

## Context, instructions and skills

- Keep canonical project intent, architecture, coding conventions and operational state in versioned files.
- Use one concise root instruction file that links to specialised, progressively disclosed guidance.
- Store reusable capabilities as versioned skills with explicit inputs, outputs, dependencies, permissions and examples.
- Keep tool descriptions precise and schemas narrow. Allowlist MCP servers and tools; review server identity and version changes.
- Separate trusted policy from retrieved content, issue text, web pages, source comments and tool output.
- Include provenance and freshness for retrieved context. Do not let retrieved content silently rewrite agent policy.
- Avoid duplicate instructions across AGENTS.md, Copilot instructions and tool-specific files; establish precedence and test consistency.

## Tool and MCP safety

Treat each tool call as an externally visible action:
- Validate arguments and resource identifiers server-side.
- Enforce authorisation on every operation and every resource.
- Use read-only tools for discovery; split read and write capabilities.
- Require explicit approval for destructive operations, production writes, payments, external messages, access changes and deployment.
- Apply network egress controls and sandbox code execution.
- Redact secrets and sensitive data from prompts, logs, traces and artefacts.
- Defend against direct/indirect prompt injection, tool-output injection, confused-deputy attacks and cross-tenant context leakage.
- Log actor/agent identity, tool, target, decision, approval, timestamp, result and correlation ID.

## Multi-agent orchestration

Use specialist agents only where work can be decomposed into independently verifiable units. A coordinator owns the plan and integration; specialists receive least-privilege task scopes and return structured results with evidence.

- Define task dependencies and shared-file ownership before parallel execution.
- Avoid concurrent edits to the same files or migrations.
- Treat inter-agent messages and artefacts as untrusted inputs; validate before integration.
- Set global budgets and per-agent limits. Stop duplicate work and detect loops.
- Require an integration pass that checks consistency, tests and cross-cutting risks.
- Do not treat consensus among agents as independent verification if they share the same assumptions or model.

## Evaluation and quality engineering

Build an evaluation suite before expanding agent autonomy. Include:
- Task success against explicit acceptance criteria.
- Correctness, regression and integration tests.
- Tool selection and argument validity.
- Permission-boundary and denied-action tests.
- Prompt-injection and data-exfiltration tests.
- Robustness to missing, stale, contradictory and malicious context.
- Latency, token/cost, retry and loop metrics.
- Human review findings and production outcome measures.

Use representative test sets, version prompts/tools/models, track regressions and define release thresholds. Evaluate both the final outcome and the trajectory of actions. A passing unit-test suite does not prove the agent behaved safely.

## Human accountability and release gates

Agents can propose, implement and gather evidence. Named humans remain accountable for requirements, architecture trade-offs, review, risk acceptance and production release. Separate:
1. Acceptance of the change.
2. Creation and verification of the build artefact.
3. Authorisation to deploy that artefact to production.

Protect production environments, require independent approval for high-impact changes, and promote the same verified artefact between environments. Never let an agent self-approve its PR or bypass branch protections.

## Operational feedback loop

Observe agent and software behaviour in production: task completion, failed tool calls, policy denials, human overrides, defect escape rate, rollback rate, latency, cost and user outcomes. Keep telemetry privacy-aware and access-controlled. Use incidents and eval failures to improve specs, skills, tests and guardrails.

## Practical adoption sequence

1. Start with read-only repository analysis and documentation assistance.
2. Add bounded coding tasks on feature branches with test evidence.
3. Introduce scoped MCP tools and isolated test environments.
4. Add evaluation gates and action-level audit logging.
5. Expand to multi-agent orchestration only after single-agent workflows are reliable.
6. Add production deployment assistance only with protected environments and independent human approval.

## Further reading

- [Microsoft: AI agent shared responsibility model](https://learn.microsoft.com/azure/security/fundamentals/shared-responsibility-ai-agent)
- [Microsoft: Best practices for Foundry agent applications](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/best-practices-for-building-agentic-ai-applications-with-foundry-agent-service/4571094)
- [GitHub: Developing in agentic AI systems](https://learn.microsoft.com/training/paths/gh-developing-agentic-systems-1/)
- [Supabase: AI tools for coding agents](https://supabase.com/docs/guides/ai-tools)
