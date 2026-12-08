# Provider skill adapters

First-party skills are maintained only in [`agents/skills/`](../../agents/skills/README.md). This directory is intentionally not a second copy. Agent clients that discover skills only here should load the matching canonical skill file by relative path or use a thin provider-specific adapter that contains no duplicated policy.
