# Claude Code skill adapters

First-party engineering skills are maintained in one place: [agents/skills/](../../agents/skills/README.md). Read the matching canonical SKILL.md from that directory rather than copying its content here.

Provider-specific SKILL.md files may be thin adapters with the required Claude Code frontmatter and a pointer to the canonical skill. Do not fork repository policy or duplicate first-party instructions.

Third-party packages installed in this directory are optional dependencies. Review their provenance, licence, scripts, permissions and destructive behaviour before use. Never run a skill that self-approves PRs, blindly resolves conflicts, disables branch protection, deletes branches, or deploys production without explicit human approval.

See [canonical skills](../../agents/skills/README.md) and [external skill package governance](../../.agents/skills/README.md).
