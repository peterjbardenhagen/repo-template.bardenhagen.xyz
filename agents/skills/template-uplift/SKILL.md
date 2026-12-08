---
name: template-uplift
description: Promote a reusable engineering improvement from a downstream project into this repository template. Use when asked to make a fix a shared standard or when a recurring structural defect should be prevented in future projects. Not for project-specific features.
---

# Template uplift

## Promotion test

Promote an improvement only when both are true:
- The root cause is structural and would recur in projects generated from this template.
- The solution can be expressed as a reusable standard, test, workflow or scaffold without embedding a client/project-specific assumption.

If it is project-specific, leave it downstream and explain why.

## Workflow

1. Capture the original defect, evidence, affected projects and successful fix.
2. Generalise the failure mode into a rule or reusable implementation. Remove project names, tenant identifiers, secrets, environment-specific endpoints and private business data.
3. Locate the canonical source in this repository: AGENTS.md, agents/skills/, docs/, .github/workflows/, scripts/ or templates/.
4. Prefer extending an existing standard over adding another overlapping document.
5. Add acceptance criteria and automated regression tests where practical.
6. Work on a feature branch from the latest base. Preserve existing work; never commit directly to the default branch.
7. Update README, navigation, changelog and relevant rendered documentation in the same change.
8. Run relevant tests, security checks, link checks and build. Capture exact results.
9. Open a PR describing the recurring failure, generic rule, implementation, tests and downstream impact.
10. Propagate to downstream repositories only after the template PR is reviewed and merged, and only under their own change controls.

## Guardrails

- Do not rewrite unrelated project files or bulk-sync generated directories without an explicit plan.
- Do not promote secrets, customer data, proprietary code or one-off business logic.
- Do not bypass branch protections or auto-approve/merge the template PR.
- Keep generated agent-provider adapters derived from the canonical skills; do not manually fork their policy text.
