---
title: GitHub Personal and Enterprise standard
description: Secure GitHub account, organisation, Enterprise, Actions, runners and supply-chain governance.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# GitHub Personal and Enterprise engineering standard

GitHub is the system of record for source, issues, pull requests, reviews, automation and release evidence. Apply controls proportionate to the account and organisation model; do not confuse a personal account's capabilities with organisation- or Enterprise-plan controls.

## Personal accounts and repositories

For an individual developer or small project:
- Enable passkeys or strong MFA, recovery methods and verified email.
- Keep personal access tokens fine-grained, resource-limited, short-lived and purpose-specific. Prefer GitHub CLI authentication or GitHub Apps where appropriate.
- Keep repositories private by default unless there is a deliberate open-source/publication decision.
- Protect the default branch with a ruleset: pull requests, required checks, conversation resolution, no force-push and no deletion.
- Use issue and pull-request templates, CODEOWNERS where useful, Dependabot, secret scanning and dependency review where available.
- Do not use a personal account token as a shared team credential or production deployment identity.

## GitHub Team, Enterprise Cloud and Enterprise Server

Use organisation and enterprise controls when multiple teams, regulated data, central governance or managed identity require them. Validate plan availability and product behaviour against current GitHub documentation before asserting a control is available.

Recommended governance:
- Enterprise/organisation rulesets for default branches and release branches.
- SAML SSO or Enterprise Managed Users where the identity model requires it; SCIM provisioning and deprovisioning where supported.
- Central Actions policies, allowed actions and reusable workflows.
- Managed runners or appropriately isolated self-hosted runners; ephemeral runners for untrusted or high-risk workloads.
- Required reviewers and protected environments for production.
- Audit log export, retention and alerting aligned to organisational requirements.
- Central security overview, secret scanning, code scanning, Dependabot and dependency review according to licence and repository support.
- Repository creation, visibility, fork, outside-collaborator and app-installation policies.
- GitHub Apps with narrowly scoped permissions instead of broad personal access tokens for integrations.

## Secure workflow baseline

```yaml
name: validate
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
jobs:
  validate:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@<REVIEWED_FULL_COMMIT_SHA>
        with:
          persist-credentials: false
      - name: Run project validation
        run: ./scripts/ci/validate.sh
```

The action SHA above is an intentional placeholder: replace it with a verified full commit SHA and review its source before use. Never copy an illustrative workflow into production unchanged.

## Pull request and release governance

- Keep changes small, scoped and linked to an issue or accepted specification.
- Require a human-owned acceptance decision for consequential changes. Agent-generated PRs are proposals, not approvals.
- Separate code review, build provenance and production deployment authorisation.
- Require all required checks to pass against the latest PR head.
- Use merge queues or strict up-to-date checks where throughput and branch contention justify them.
- Release immutable artefacts with SBOM and provenance; promote the same digest between environments.
- Record exceptions, expiry, owner and compensating controls.

## Actions and runner security

Treat workflow YAML, Actions, runners, caches, artefacts, secrets and environment variables as part of the software supply chain. Avoid `pull_request_target` with untrusted code checkout or execution. Do not expose secrets to fork PRs. Restrict runner network egress and credentials. Do not persist privileged workspaces across untrusted jobs.

## Personal versus Enterprise decision guide

| Need | Personal / small team | Organisation / Enterprise |
|---|---|---|
| Identity | Individual MFA/passkeys | SSO, lifecycle provisioning, managed identities as required |
| Governance | Repository rulesets | Enterprise and organisation policy plus repo rulesets |
| Automation | Repository workflows | Central Actions policy and reusable workflows |
| Audit | Repository activity | Central audit export, retention and alerting |
| Security | Repo-level available controls | Security overview and central policy at scale |
| Runners | GitHub-hosted or isolated self-hosted | Governed runner groups, ephemeral/scale-set options |
| Integrations | Fine-grained PAT/GitHub App | Approved GitHub Apps, org installation and permission policy |

## Further reading

- [GitHub security features](https://docs.github.com/code-security)
- [GitHub Actions security hardening](https://docs.github.com/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions)
- [About rulesets](https://docs.github.com/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
- [GitHub Enterprise Cloud documentation](https://docs.github.com/enterprise-cloud@latest)
