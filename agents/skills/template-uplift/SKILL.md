---
name: template-uplift
description: "Promote a reusable engineering improvement from a downstream project into this repository template so every future project inherits it. Use when the user says any of: 'add this to the template', 'uplift the template', 'promote this to repo-template', 'update the repo template', 'make this the standard', 'every project should do this' — or when a bug has just been fixed whose root cause would recur in any project built from the template (a responsive/layout trap, a CI or supply-chain gap, a git-workflow hole, a missing convention). Takes a concrete fix or pattern that already exists in a downstream repo; produces a committed, PR'd change to the template. Do NOT use for changes that only make sense in one project, or for editing a project's own AGENTS.md/CLAUDE.md."
---

# Template uplift

Turn a fix that worked in one project into a rule every future project inherits.

The template is `peterjbardenhagen/repo-template.bardenhagen.xyz`. Downstream
projects are generated from it and re-synced by `scripts/propagate-template.sh`.

## Promotion test

Promote an improvement only when both are true:
- The root cause is structural and would recur in projects generated from this template.
- The solution can be expressed as a reusable standard, test, workflow or scaffold without embedding a client/project-specific assumption.

| Promote | Leave downstream |
|---|---|
| A layout pattern that silently breaks on mobile | This app's card colours |
| An unpinned action / CI permission gap | This repo's deploy secrets |
| A build-provenance mechanism | This project's version number |
| A convention that stops a whole bug class | A one-off copy fix |

If it is project-specific, leave it downstream and explain why. A bloated template is worse than a thin one — every rule in it is read by every agent on every project.

## Workflow

1. Capture the original defect, evidence, affected projects and successful fix.
2. Generalise the failure mode into a rule or reusable implementation. Remove project names, tenant identifiers, secrets, environment-specific endpoints and private business data. Lead with the failure, not the fix; say why, so nobody "simplifies" it back; give the correct form as copyable code, both ✅ and ❌.
3. Locate the canonical source in this repository: AGENTS.md, agents/skills/, docs/, .github/workflows/, scripts/ or templates/. Prefer extending an existing standard over adding another overlapping document. Placement guide:

   | Kind of improvement | Goes in |
   |---|---|
   | Branching, commits, merging, force-push | `docs/engineering/git-workflow.md` |
   | Pipelines, permissions, supply chain | `docs/engineering/ci-cd.md` + `.github/workflows/` |
   | Responsive, layout, a11y, SEO | `docs/web-standards.md` |
   | React/Next structure, data layer | `docs/engineering/component-structure.md` |
   | Build provenance | `docs/engineering/versioning.md` |
   | A copyable file (script/component/CSS) | `templates/<kind>/` |
   | A short rule every agent must follow | `AGENTS.md` (and `CLAUDE.md` if Claude-specific) |
   | A repeatable multi-step workflow | a new skill under `agents/skills/<name>/SKILL.md` |

   `AGENTS.md` is a budget: everything in it is read on every session of every project. Put the one-line rule there and the explanation in a doc.
4. Make it enforceable where the improvement admits a check — a rule in prose is a suggestion. Add a `rg` regex in the doc's Quality Gates section, a case in an audit script, a CI step, or a line in the relevant rollout checklist. Verify the check against both inputs before shipping it: a scratch file with the bad pattern *and* the corrected one; confirm it flags exactly the first.
5. Add acceptance criteria and automated regression tests where practical.
6. Work on a feature branch from the latest base. Preserve existing work; never commit directly to the default branch. Check for unpushed local commits first (`git log --oneline origin/main..main`): the template's local `main` sometimes carries work that was never pushed — if it does, `git cherry-pick` those commits onto your branch rather than branching past them, otherwise the PR silently reverts them.
7. Update README, navigation, changelog and relevant rendered documentation in the same change.
8. Run relevant tests, security checks, link checks and build. Capture exact results. Verify: YAML changed? Parse every workflow. Script added? Run it, including its failure path and a simulated CI env. Pinned an action? Resolve the real SHA — never invent one — and let the guard confirm it (`./scripts/verify-action-pins.sh`).
9. Open a PR describing the recurring failure, generic rule, implementation, tests and downstream impact. Conventional commit; the body states the failure the rule prevents, not just the edit. Open the PR as a draft.
10. Propagate to downstream repositories only after the template PR is reviewed and merged, and only under their own change controls.

## Guardrails

- Do not rewrite unrelated project files or bulk-sync generated directories without an explicit plan.
- Do not promote secrets, customer data, proprietary code or one-off business logic.
- Do not bypass branch protections or auto-approve/merge the template PR.
- Keep generated agent-provider adapters derived from the canonical skills; do not manually fork their policy text.
- Never run `scripts/propagate-template.sh` unprompted, and never before the PR merges — it pushes template files into **every** downstream repo. Tell the user it exists and let them decide; always `--dry-run` first and read the diff before a real run.

## Definition of done

- [ ] Passed the promotion test above
- [ ] Generalised — no project-specific nouns
- [ ] States the failure mode and the reason, not just the rule
- [ ] Placed per step 3, extending a doc rather than adding one where possible
- [ ] Enforceable check added and verified against good *and* bad input
- [ ] Workflows parse; scripts run
- [ ] Committed conventionally, pushed, draft PR open
- [ ] Propagation offered, not executed
