# Release Notes

## Unreleased

- Added a Context7 skill and guide for current, version-specific technical documentation.
- Clarified the canonical first-party skills location and legacy/third-party compatibility boundary.
- Improved documentation navigation and accessibility, and documented the two-way template/product improvement lifecycle.


## v3.0.0 — 2026-10-14

- **Cleaner starting point:** six root documents (README, then AGENTS, then CLAUDE, plus CONTRIBUTING, SECURITY and CHANGELOG), with everything else under topic folders in `docs/`.
- **Fewer, better agent folders:** the top 10 enterprise and top 10 open-source agents, all sharing one curated set of 24 skills (find-skills, grill-me, TDD, code review, design and architecture, Microsoft Foundry).
- **Enterprise AI clouds:** new guide for Microsoft Foundry, Amazon Bedrock and Vertex AI / Gemini.
- **Breaking:** files moved. Update links to `AI_CONTEXT.md`, `PROGRESS.md`, `HANDOFF.md`, `blockers.md` and `RELEASE_NOTES.md` (see CHANGELOG).

## v2.8.0 — 2026-08-14

### Summary
Production safety and observability uplift: agent loop health checks, security IR runbook, deployment verification, and 2026 CI/CD best practices.

### Highlights
- Added **agent observability** patterns to docs/agentic/sdlc.md: five signals (task completion, recursive loop detection, cost per output, hallucination rate, tool accuracy), eval gates in CI, and shadow/canary rollout patterns
- Created **security incident response runbook** (docs/security/incident-response.md) with P0-P3 severity taxonomy, containment steps, and escalation matrix
- Added **agent-loop-healthcheck.sh** with pre-iteration circuit breaker, CI verification, and cost-per-task spike detection
- Updated **start-loop.sh** and **start-loop.ps1** to run health checks before each agent iteration
- Added **verify-deployment.sh** for automated post-deploy HTTP, content, and security header validation
- Added **sync-versions.sh** to keep README, CHANGELOG, and RELEASE_NOTES version badges synchronized
- Updated **docs/engineering/ci-cd.md** with 2026 production patterns: immutable OIDC claims, actions/checkout safety defaults, GitHub Actions network firewall, and cost tracking guidance
- Fixed **README version drift**: corrected stale 2.4.0 badge to 2.8.0
- Refreshed **kanban board**: archived 9 completed backlog items and added 10 new tasks aligned to 2026 platform acceleration

## v2.3.0 — 2026-08-08

### Summary
Supply chain hardening, structured content for AI agents, and spec-driven development scaffolding.

### Highlights
- Added OpenSSF Scorecard, Gitleaks, actionlint, and SBOM generation workflows
- Added SLSA provenance and cosign signing scaffold for release artifacts
- Added `.mcp.json` with Context7, GitHub, and Playwright MCP servers
- Added PR body validation workflow enforcing Conventional Commits and linked issues
- Added Harden-Runner runtime security hardening to CI and deploy workflows
- Added CODEOWNERS for automatic review assignment
- Added `specs/` directory with mission.md, tech-stack.md, and initiatives/ scaffold
- Added `docs/status/handoff.md` template for live working state documentation
- Added `docs/agentic/agent-tooling.md` defining machine-readable context schema for agents
- Added `docs/agentic/spec-driven-development.md` with lightweight SDD methodology
- Added `docs/security/supply-chain.md` comprehensive security reference
- Added worktree parallelism scripts (`worktree-create.sh`, `worktree-list.sh`, `worktree-remove.sh`)
- Updated CI workflow with Harden-Runner and YAML anchors for reusable steps
- Updated deploy workflows with Harden-Runner, bare expression fixes, and per-step VERCEL_TOKEN guards
- Bumped Docker base image from `node:20-alpine` to `node:25-alpine`
- Updated AGENTS.md with structured context loading principle and progressive disclosure guidance

## v2.2.0 — 2026-08-08

### Summary
Hardened supply-chain security and cleaned up long-standing template debt.

### Highlights
- Resolved all merge conflict markers from prior branch merges
- Upgraded `actions/checkout` to v7.0.1 and `docker/build-push-action` to v7.3.0
- Deduplicated and standardised Dependabot config (weekly Monday 09:00 AEST)
- Replaced bleeding-edge `node:26-alpine` base image with current LTS `node:20-alpine`
- Removed duplicate `.gitignore` entries
- Added `.pre-commit-config.yaml` with merge-conflict detection, YAML/JSON validation, and Markdown linting
- Fixed CONTRIBUTING.md merge conflict markers

## v2.0.0 — 2026-07-21

### Summary
Major rewrite consolidating naming conventions, git workflows, and the Agentic AI SDLC protocol into a single reusable template.

### Highlights
- Renamed from `perfect-repo-template-pjb` to `repo-template.bardenhagen.xyz`
- Default branch switched from `master` to `main`
- Comprehensive naming conventions guide (files, folders, repos, env vars, AI/ML)
- Expanded Agentic AI SDLC: multi-agent handoff pipeline, error recovery, kanban integration
- AI/ML extensions (experiment tracking, model weights, data versioning)
- Repository organisation guidance (monorepo vs separate repos)
- All GitHub Actions references pinned to SHAs or stable v4/v5+ tags
- Least-privilege permissions model across all workflows
- New workflows: dependency-review, deploy-prod, ghcr-push, stale
- Security docs: SECURITY.md, .github/CODE_OF_CONDUCT.md
- Autonomous loop scripts: start-loop.sh, start-loop.ps1
- Loop state files: docs/status/progress.md, docs/status/blockers.md
- .devcontainer config for GitHub Codespaces
- Renovate config as alternative to Dependabot
- Expanded Dependabot config (npm, pip, cargo, gomod, nuget)
- Vercel OIDC setup guide
- CI/CD workflow index and troubleshooting doc
- Enhanced project seeds (Next.js, Python, .NET)
- Rewritten CONTRIBUTING.md with PR checklist and commit conventions

## v1.0.0 — 2026-07-20

### Summary
Initial template structure with AI agent configs, role-based rules, GitHub workflows, and propagation scripts.

### What's New
- AGENTS.md, CLAUDE.md, AGENTS.md, .github/copilot-instructions.md, docs/project/context.md
- Role-based agent skill files (architect, coder, reviewer, tester, devops)
- CI/CD workflows, issue/PR templates, Dependabot config
- Documentation structure with ADR support
- Project seeds for dotnet, nextjs, python
- Init and propagate scripts
- Dockerfile and docker-compose.yml

## Origin

Synthesised from patterns and configs across:
- AI-agent projects (AGENTS.md, agentic-sdlc.md, CI workflows, Docker configs)
- ai-test-orchestrator (CLAUDE.md, Windsurf workflows)
- apartment-1507 (AI/ documentation directory)
- mydesk.digitalresponse.com.au (GitHub workflows)
- Various other repos (naming conventions, deployment patterns, CI templates)
