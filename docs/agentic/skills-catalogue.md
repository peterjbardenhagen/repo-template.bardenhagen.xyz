---
title: Canonical agent skills
description: One maintained library of reusable engineering skills for Azure, .NET, Python, Supabase, GitHub, coding, testing, diagramming and UI/UX.
status: active
last_updated: 2026-12-08
owner: repository-maintainers
---

# Canonical agent skills

The repository's first-party skills live in one place: [`agents/skills/`](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/tree/main/agents/skills). This is the authoritative source for all agent clients.

## Skill domains

| Domain | Skill |
|---|---|
| Template uplift | [Template uplift](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/template-uplift/SKILL.md) | Promote reusable improvements into the template safely |
| GitHub cleanup | [GitHub cleanup](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/github-cleanup/SKILL.md) | Audit and plan repository cleanup without destructive defaults |
| Agentic engineering | [Agentic engineering](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/agentic-engineering/SKILL.md) |
| Azure architecture | [Azure architecture](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/azure-architecture/SKILL.md) |
| Azure SQL | [Azure SQL](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/azure-sql/SKILL.md) |
| .NET | [.NET engineering](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/dotnet/SKILL.md) |
| Python | [Python engineering](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/python/SKILL.md) |
| Supabase | [Supabase engineering](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/supabase/SKILL.md) |
| GitHub | [GitHub Personal and Enterprise](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/github/SKILL.md) |
| Coding | [Coding and code review](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/coding/SKILL.md) |
| Testing | [Testing and quality](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/testing/SKILL.md) |
| Diagramming | [Mermaid, Excalidraw and Figma](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/diagramming/SKILL.md) |
| UI/UX | [UI/UX engineering](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/ui-ux/SKILL.md) |
| Standards | [Engineering standards](https://github.com/peterjbardenhagen/repo-template.bardenhagen.xyz/blob/main/agents/skills/standards/SKILL.md) |

## Context7 documentation policy

Skills describe the repository's reusable process and quality expectations. Context7 retrieves current technical documentation at task time. It is not a second skills catalogue.

Before writing code, configuration or commands that depend on an SDK, API, library, framework, CLI or cloud service:
1. Resolve the exact Context7 library ID.
2. Query the relevant, current documentation and the target version.
3. Prefer official vendor documentation and note the source/version for material decisions.
4. Validate examples against the repository's pinned dependencies and tests.

If Context7 is unavailable, say so and use official primary documentation; do not fabricate a current API or pretend Context7 was consulted.

## Single-source-of-truth rule

Do not fork first-party skill content into tool-specific folders. `AGENTS.md` routes all agents to this catalogue. Existing third-party skills in `.agents/skills/` or `.claude/skills/` are optional external packages, not authoritative repository policy. Use them only after provenance, licence, version, permissions and content review.

## Skill selection

Load only the skills needed for the task (progressive disclosure). For a typical feature, load coding + the relevant domain skill + testing. For UI work, add UI/UX and accessibility. For architecture work, add Azure architecture/standards and diagramming as appropriate.
