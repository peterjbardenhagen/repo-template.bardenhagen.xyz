---
name: github-engineering
description: Configure or operate GitHub Personal accounts, organisations, Enterprise Cloud, repositories, rulesets, Actions, runners, releases and supply-chain controls. Produces secure governance and auditable delivery workflows. Not for GitLab.
---

# GitHub Personal and Enterprise engineering

- Use Context7 for current GitHub REST/GraphQL APIs, CLI commands, Actions syntax, rulesets and security features before implementing or changing automation.
- Distinguish personal-account hygiene from organisation/Enterprise governance. Prefer managed organisation identities, SSO/SCIM and enterprise policy where available; do not apply enterprise controls to a personal repository as if they exist.
- Secure accounts with passkeys or strong MFA, recovery controls and minimal OAuth/PAT scopes. Prefer fine-grained, short-lived credentials and GitHub App identities for automation.
- Use rulesets/branch protection, required checks, code-owner review and protected environments according to repository risk.
- Set workflow permissions to read-only by default and elevate individual jobs only. Pin third-party Actions to verified full commit SHAs; review updates.
- Protect pull_request_target and workflow_run trust boundaries. Never execute untrusted PR code with privileged secrets or write tokens.
- Use OIDC federation for cloud deployments rather than long-lived Azure credentials. Restrict subject/claims to repository, branch, tag and environment.
- Use ephemeral runners for untrusted workloads; isolate self-hosted runners, restrict network egress and clean workspaces after execution.
- Generate provenance/SBOM and scan dependencies, secrets, code and artefacts. Keep release artefacts immutable and promote the same tested artefact.
- Keep personal projects, organisation-owned assets and Enterprise-managed resources distinct. Document ownership, billing, access, offboarding and break-glass paths.
- Never bypass branch protection, dismiss required reviews, rewrite shared history or merge/deploy without the required approval.
