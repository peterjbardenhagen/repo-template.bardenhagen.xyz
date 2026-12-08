# Legacy and third-party agent skill packages

The first-party skills and repository policy have one canonical source: [`agents/skills/`](../../agents/skills/README.md). Add or update first-party skills there only.

This directory is retained for compatibility while consumers are migrated. It is a mixed legacy area and may contain older first-party copies as well as third-party skill packages. Treat every folder here as non-authoritative until classified.

## Rules

- If a skill has a canonical counterpart under `agents/skills/`, use that version. Do not edit or extend the legacy copy.
- Do not create new first-party skills here.
- Do not assume every package is first-party or safe merely because it is checked in.
- Before enabling a third-party package, verify author, upstream repository, version, licence, provenance, scripts, dependencies, network access, credentials and requested permissions.
- Review instructions for destructive operations, self-approval, branch-protection bypasses, global installs and production deployment.
- Load only the package needed for the task. Repository policy in `AGENTS.md` and `agents/skills/` always takes precedence.
- Remove or relocate a legacy copy only after checking all agent-client references and preserving any unique, reviewed third-party content.

Context7 retrieves current technical documentation; it does not replace the canonical repository skills, security policy, tests or human approval. See [`agents/skills/context7/`](../../agents/skills/context7/SKILL.md).
