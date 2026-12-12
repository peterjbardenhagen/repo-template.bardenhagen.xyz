# Changelog

## [Unreleased]

### Changed
- Rename the project to **Agentic Baseline** across the site (title, metadata, OG/JSON-LD, navigation, footer, manifest and OG image), the README, docs and skills. The GitHub repository moves from `repo-template.bardenhagen.xyz` to `peterjbardenhagen/agentic-baseline` (GitHub redirects the old URL). The site URL `repo-template.bardenhagen.xyz` is unchanged, and the `gh repo create --template` quickstart now uses `peterjbardenhagen/agentic-baseline`.
- Add a shared `DocHero` abstract-image header (deterministic per-page image, breadcrumb, title and description) to every documentation page and the docs index; the duplicate H1 rendered from the markdown body is hidden.
- Make the "On this page" TOC unmistakably clickable — brand-coloured underlined links with a matching section icon, chevron, hover background and focus state — and turn "All docs" into a visible bordered pill button.

### Fixed
- Fix homepage Markdown inside HTML card containers by enabling the md_in_html extension.
- Enable Material icon shortcodes used in documentation cards.
- Refresh responsive documentation styling, navigation grouping, light/dark palette and maintainer/contribution paths.


### Added
- Add eval-driven agent capability and regression testing guidance, including multiple grader types, pass@k/pass^k reliability, sandbox/production parity and safeguards against agent self-review blind spots.


### Added
- Add a canonical Context7 documentation skill and rendered engineering guide for version-matched, primary-source technical research, with explicit privacy and trust boundaries.
- Add Context7 to the published skills catalogue and documentation navigation.
- Add a two-way template/product lifecycle diagram and promotion rules for safely upstreaming reusable product improvements.
- Publish documentation as rendered HTML with directory URLs, canonical metadata, sitemap and robots.txt.
- Add a static-site container build, source revision dates, responsive UI styling and strict rendered-link checks.
- Add documentation-site SEO, accessibility, performance and release-quality standards.

### Changed
- Clarify `agents/skills/` as the single source for first-party skills and classify `.agents/skills/` as a mixed legacy/third-party compatibility area; defer destructive cleanup until agent references and package provenance are audited.
- Improve MkDocs Material reading, tabbed content, details, task-list and keyboard-focus presentation while preserving existing routes and static-site tooling.
- Add a direct rendered-HTML documentation link and strengthen the documentation homepage entry points.
- Redirect legacy Markdown page URLs to rendered HTML routes and refresh the agentic SDLC guidance.
- Added October 2026 GitHub recommendations for rulesets, PR freshness, agentic workflows, MCP governance, security automation, and safe AI-assisted engineering.
- Five-phase Agentic AI SDLC mapping, branch/commit provenance conventions, and phased dynamic harness roadmap.
- GitHub control-plane index, path-specific instructions, Architect/Developer/Reviewer/SecOps role prompts, and structured issue templates.
- Repository architecture overview, ADR-000, and optional evaluation/benchmark scaffolding.



## [3.0.0] — 2026-10-14

### Changed (breaking: file locations)
- **Documentation consolidated.** Root markdown cut from 18 files to 6 (README, AGENTS, CLAUDE, CONTRIBUTING, SECURITY, CHANGELOG). Everything else moved into topic folders under `docs/` (agentic, cloud, engineering, security, quality, marketing, project, status, decisions); overlapping guides merged.
- `AI_CONTEXT.md` moved to `docs/project/context.md`, and `PROGRESS.md`, `HANDOFF.md` and `blockers.md` to `docs/status/`. Scripts updated to match.
- `COPILOT_INSTRUCTIONS.md` moved to `.github/copilot-instructions.md` (the path Copilot reads), and `CODE_OF_CONDUCT.md` and `SUPPORT.md` to `.github/`. `CODEX.md` removed, because Codex reads `AGENTS.md`.
- **Agent folders** cut from about 55 to the top 10 enterprise and top 10 open-source/personal agents. A single curated canonical skill set (24 skills) lives in `.agents/skills`.

### Added
- `docs/cloud/enterprise-ai-platforms.md`: best practices for Microsoft Foundry / Azure, Amazon Bedrock and Vertex AI / Gemini / AI Studio.
- AGENTS.md: refreshed Available Skills, plus agentic development practices reviewed October 2026.
- README: version, last-updated date and a "Start here" reading order with a docs map.

## [2.8.0] — 2026-08-14

### Added
- **Agent Observability:** Documented the five signals that matter (task completion rate, recursive loop detection, cost per output, hallucination rate, tool accuracy) in docs/agentic/sdlc.md
- **Eval Gates in CI:** Added agent-native CI/CD patterns for prompt linting, offline eval, shadow evaluation, and canary rollouts
- **Security Incident Response:** Created docs/security/incident-response.md with severity taxonomy, containment procedures, and escalation matrix
- **Agent Loop Safety:** Added scripts/agent-loop-healthcheck.sh with circuit breaker, CI verification, and cost guard
- **Deployment Verification:** Added scripts/verify-deployment.sh for post-deploy HTTP, content, and security header checks
- **Version Sync:** Added scripts/sync-versions.sh to keep README, CHANGELOG, and RELEASE_NOTES aligned
- **Kanban Refresh:** Moved completed backlog items to Done and added 10 new high-value tasks

### Changed
- **Unattended Loop:** Updated scripts/start-loop.sh and scripts/start-loop.ps1 to run pre-iteration health checks
- **README:** Fixed stale version badge (2.4.0 to 2.8.0)
- **CI/CD Docs:** Updated docs/engineering/ci-cd.md with 2026 best practices (immutable OIDC claims, actions/checkout safety, network firewall, cost tracking)
- **Branch Hygiene:** Deleted stale remote branches claude/template-uplift-2026-08 and template/add-missing-template-files (already superseded by main)

### Security
- **OIDC Hardening:** Documented opt-in process for GitHub immutable subject claims to prevent repository-recycling attacks
- **IR Runbook:** Added first-class security incident response procedures for supply chain, credential leakage, workflow drift, agent misbehavior, and deployment compromise

## [2.6.0] — 2026-08-09

### Added
- **Dockerfile security hardening:** Added non-root user (`nodejs`), installed `jq` in build stage, set proper ownership on `/app`
- **Pre-commit private key detection:** Added `detect-private-key` hook to `.pre-commit-config.yaml`
- **Expanded docs/status/handoff.md:** Added concrete examples for In Flight, Next Picks, Blockers, and Recent Decisions sections
- **Development docker-compose service:** Added commented `dev` service with bind mounts for live reload
- **Expanded issue template config:** Added contact links for Discussions, Contributing Guide, and Template Uplift

### Changed
- **Vercel CLI pinned to v58:** Changed `vercel@latest` to `vercel@58` in both `deploy-preview.yml` and `deploy-prod.yml` for reproducible deploys
- **docker-compose.yml:** Removed production volume bind-mount anti-pattern; app now runs from image only
- **.devcontainer:** Updated base image from `node:20` to `node:25` to match project baseline
- **.github/ISSUE_TEMPLATE/config.yml:** Added contact links for community resources

### Fixed
- **Dockerfile:** Fixed missing `jq` dependency that would cause `npm run build` check to fail
- **Dockerfile:** Fixed root user execution in production stage (security best practice)

## [2.5.0] — 2026-08-09

### Added
- **Vercel Analytics integration:** Added free Vercel Web Analytics and Speed Insights to `docs/index.html` and documented setup for both static sites and Next.js apps
- **Website enhancements:** Added SEO meta tags (description, Open Graph, Twitter Card), favicon, skip-to-content link, and `aria-label` to navigation
- **Contributing section on landing page:** New "How to Contribute" section in `docs/index.html` with CTAs to the Contributing Guide and GitHub Issues
- **Expanded CONTRIBUTING.md:** Added structured sections for AI agents, architecture decisions, template propagation, and PR checklist
- **How to Contribute in getting-started.md:** Added contribution guidance and template uplift instructions to the quick-start guide

### Changed
- **Canonical URL:** Updated from GitHub repo URL to `https://repo-template.bardenhagen.xyz/`
- **docs/index.html navigation:** Added Contribute link alongside GitHub, Docs, and SDLC links
- **docs/engineering/versioning.md:** Added Vercel Analytics section with Next.js and static HTML examples
- **docs/website-polishing-standards.md:** Added Analytics section to the polishing standards
- **README.md:** Added Vercel Analytics subsection under Vercel Integration with code examples

## [2.4.0] — 2026-08-09

### Added
- **Landing page:** New `docs/index.html` with dark theme, hero, feature grid, and explore pills for repo-template.bardenhagen.xyz
- **GitHub Repo Hygiene section:** 5-step cleanup checklist in `README.md` covering default branch enforcement, legacy branch merging, stale branch deletion, issue triage, and clean-state verification
- **`github-cleanup` Claude skill:** New `.claude/skills/github-cleanup/SKILL.md` enabling agents to run repo cleanup workflows directly

### Changed
- **README.md:** Restructured duplicate sections, expanded Project Structure diagram to reflect actual repository contents, updated TOC numbering
- **docs/index.html:** Bumped browser tab title to `Repo Template — AI Agentic SDLC`

## [2.3.0] — 2026-08-08

### Added
- **Supply chain security hardening:** OpenSSF Scorecard, Gitleaks, actionlint, SBOM generation, and SLSA provenance workflows
- **Structured content for AI:** `docs/agentic/agent-tooling.md` defines machine-readable context schema for agents
- **Spec-driven development:** `docs/agentic/spec-driven-development.md` with lightweight SDD methodology and two-way door test
- **MCP configuration:** `.mcp.json` with Context7, GitHub, and Playwright MCP servers pre-configured
- **PR body validation:** Enforces Conventional Commits format and linked issues on pull requests
- **CODEOWNERS:** Automatic review assignment for key directories
- **Worktree scripts:** `scripts/worktree-create.sh`, `worktree-list.sh`, `worktree-remove.sh` for parallel agent development
- **Harden-Runner:** Runtime security hardening added to CI and deploy workflows
- **docs/status/handoff.md:** Live working state template for agent session continuity
- **specs/ directory:** Constitution scaffold (`mission.md`, `tech-stack.md`, `initiatives/`) for spec-driven development
- **docs/security/supply-chain.md:** Comprehensive supply chain security reference

### Changed
- **CI workflow:** Added Harden-Runner step, updated node baseline from 20 to 25, added YAML anchors for reusable steps
- **Deploy workflows:** Added Harden-Runner, fixed bare expressions in job-level `if:` conditions, added per-step `if:` guards for VERCEL_TOKEN configuration
- **Dependabot:** Updated Docker base image from `node:20-alpine` to `node:25-alpine`
- **All GitHub Actions:** SHA pins verified against live upstream tags
- **AGENTS.md:** Added structured context loading principle, progressive disclosure guidance, and references to new files

### Fixed
- **Merge conflict resolution:** Resolved all `<<<<<<< HEAD` markers from prior branch merges
- **Dockerfile:** Bumped Node.js base image to current stable (`node:25-alpine`)

## [2.2.0] — 2026-08-08

### Fixed
- **Merge conflict resolution:** Resolved all `<<<<<<< HEAD` markers from `feat/agentic-template-upgrade` branch merge
  - Hardened `.github/workflows/deploy-preview.yml` and `security-scan.yml` with SHA-pinned actions and proper permissions
  - Unified CONTRIBUTING.md with both human and AI contribution workflows
  - Enhanced agent configs in `.claude/agents/` with more detailed principles (security by design, property-based testing, etc.)
  - Cleaned up `.gitignore` to remove duplicate entries

### Added
- `.pre-commit-config.yaml` with hooks to detect merge conflicts, YAML/JSON validation, trailing whitespace, and Markdown linting
- `docs/agentic/agent-tooling.md` — clarifies source of truth for AI tool configurations (.claude/ vs rules/ vs IDE-specific files)
- Pre-commit installation instructions in AGENTS.md

### Changed
- Upgraded GitHub Actions: `actions/checkout` to v7.0.1, `docker/build-push-action` to v7.3.0
- Dependabot configuration deduplicated and standardised to weekly Monday 09:00 AEST
- Docker base image moved from `node:26-alpine` to `node:20-alpine` (current LTS)
- All SHA pins verified against live upstream tags

## [2.0.0] — 2026-07-21
- Hardened GitHub Actions workflows: least-privilege permissions, SHA-pinned actions, concurrency cancellation
- New workflows: `dependency-review.yml`, `deploy-prod.yml`, `ghcr-push.yml`, `stale.yml`
- Security docs: `SECURITY.md`, `.github/CODE_OF_CONDUCT.md`
- Autonomous loop scripts: `scripts/start-loop.sh`, `scripts/start-loop.ps1`
- Loop state files: `docs/status/progress.md`, `docs/status/blockers.md`
- `.devcontainer/devcontainer.json` for GitHub Codespaces
- `.github/renovate.json` as alternative dependency automation
- Expanded `dependabot.yml` to cover npm, pip, cargo, gomod, nuget
- `docs/security/vercel-oidc.md` — Vercel OIDC Federation setup guide
- `docs/engineering/ci-cd.md` — Workflow index, permissions model, and troubleshooting
- Enhanced seeds for Next.js, Python, and .NET with checklists and recommended packages
- Improved `docs/engineering/template-guide.md` with template clone, GitHub setup, and Vercel steps
- Expanded `docs/engineering/architecture.md` with observability section
- Rewrote `CONTRIBUTING.md` with PR checklist and commit conventions

### Changed
- All GitHub Actions references pinned to SHAs or stable v4/v5+ tags
- CI, security, and deploy workflows now cancel in-progress runs on re-runs
- Dependabot auto-merge workflow upgraded to `v2.5.0`
- CodeQL analysis upgraded to `v3.27.1`
- README.md restructured with new GitHub Actions & Vercel Integration sections
- docs/project/context.md updated with GH Actions and Vercel conventions
- AGENTS.md file structure overview updated for new files

## [2.0.0] — 2026-07-21

### Added
- Comprehensive naming conventions guide (file, folder, repo, env vars, AI/ML)
- Git workflow documentation (trunk-based dev, Vercel vs non-Vercel deploy strategy)
- Agentic AI SDLC expansion: multi-agent handoff pipeline, error recovery, kanban integration
- AI/ML specific extensions (experiment tracking, model weights, data versioning)
- Repository organization guidance (monorepo vs separate repos)

### Changed
- Renamed from `perfect-repo-template-pjb` to `repo-template.bardenhagen.xyz`
- Default branch switched from `master` to `main`
- Updated all references throughout agent configs, scripts, and workflows
- README rewritten with table of contents and expanded across 5 major sections
- AGENTS.md updated with naming standards quick-reference table

### Fixed
- All branch references updated from `master` to `main` in workflows and scripts

## [1.0.0] — 2026-07-20

### Added
- Initial template structure: AI agent configs, role-based rules, GitHub workflows
- AGENTS.md, CLAUDE.md, AGENTS.md, .github/copilot-instructions.md, docs/project/context.md
- Role-based agent skill files (architect, coder, reviewer, tester, devops)
- CI/CD workflows, issue/PR templates, dependabot config
- Documentation structure with ADR support
- Project seeds for dotnet, nextjs, python
- Init and propagate scripts
- Dockerfile and docker-compose.yml
