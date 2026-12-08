# Skills — canonical location

`/agents/skills/` is the **single canonical location** for this template's
curated agent skills. New skills go here — not under any agent-specific
folder.

## Consolidation note

Skills used to live in `.agents/skills/`, with the same set symlinked into
each agent folder (`.claude/skills/`, `.kilo/skills/`, …). That layout had
three problems:

1. `.gitignore` ignored `.agents/`, so new files added under the old skills
   location were silently uncommittable.
2. The symlinked set drifted per agent (Windsurf had 15 skills, not 24; the
   security tranche was symlinked nowhere).
3. Repo-specific skills (`template-uplift`, `vercel-deploy`) were copied,
   not symlinked, into individual agent folders and drifted.

This directory replaces that layout. `.agents/skills/` remains as the legacy
mirror pending a deletion pass, along with the unused agent folders and
dangling symlinks — removing them is a separate change, not part of the
consolidation PR.

## The 19 skills

| Skill | What it does |
|---|---|
| `code-review` | Review a change or PR for correctness, quality and risk |
| `create-github-action-workflow-specification` | Write a spec for a new GitHub Actions workflow |
| `create-github-issues-feature-from-implementation-plan` | Turn an implementation plan into GitHub issues |
| `create-github-pull-request-from-specification` | Open a PR from a specification |
| `design-taste-frontend` | Frontend design taste and judgement |
| `find-skills` | Discover which skill fits the task at hand |
| `frontend-design` | Frontend design patterns and guidance |
| `git-commit` | Conventional-commit discipline |
| `git-flow-branch-creator` | Branch creation following the repo's git flow |
| `github-actions-security` | Secure GitHub Actions (the security tranche, previously unshared) |
| `github-auto-merge` | Sweep open PRs: verify, approve where allowed, merge, clean up landed branches |
| `github-issues` | Create, triage and manage GitHub issues |
| `impeccable` | Impeccable frontend design, review and polish |
| `template-uplift` | Promote a fix back into this template (repo-specific) |
| `ui-ux-pro-max` | UI/UX design at maximum depth |
| `ux-copy` | UX writing and microcopy |
| `vercel-deploy` | Deploy to Vercel with env switching (repo-specific) |
| `vercel-react-best-practices` | React / Next.js / Vercel best practices and rules |
| `web-design-guidelines` | Web design guidelines and standards |

## Rules

- New skills go in `/agents/skills/<skill>/` with a top-level `SKILL.md`.
- Never add skills under `.agents/skills/` — it is the legacy mirror.
- Do not re-add `git-guardrails-claude-code` or `using-git-worktrees`:
  Neocortex deliberately excluded them (the first blocks every `git push`;
  the second conflicts with the no-worktrees project rule).
- Skills not carried over in the consolidation (deliberately):
  `brand-guidelines-generator`, `codebase-design`,
  `enterprise-architecture`, `grill-me`, `microsoft-foundry`,
  `solution-architecture`, `tdd`, `ai-security-testing`,
  `azure-well-architected`, `privacy-governance-security`,
  `github-cleanup`, `pr-auto-merge` (superseded by `github-auto-merge`).
