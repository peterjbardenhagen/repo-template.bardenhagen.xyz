---
name: github-repository-cleanup
description: Audit GitHub repository hygiene, branch state, pull requests, rulesets and stale resources. Use when asked to tidy a repository or assess legacy branches. This skill is non-destructive by default and never bypasses protection or auto-merges.
---

# GitHub repository cleanup

## Safety contract

This skill is an audit-first workflow. It may inspect and prepare a cleanup plan, but it must not rename the default branch, merge branches, delete branches, close issues/PRs, change rulesets, disable protection or alter repository settings without explicit, scoped human approval.

Never:
- Approve your own PR or approve on behalf of another reviewer.
- Blindly accept ours or theirs for conflicts.
- Disable branch protection or rulesets to make an operation succeed.
- Force-push, reset hard, delete unmerged branches or discard a worktree.
- Bulk-delete branches or close issues based only on age or inactivity.

## Workflow

1. Inspect repository identity, visibility, default branch, rulesets, protected branches, open PRs, workflows and worktree state.
2. Inventory candidate legacy branches and determine whether they contain unique commits or open PR dependencies.
3. Classify branches as protected, active, PR-linked, merged-and-stale, unmerged or unknown.
4. Identify outdated workflows, stale issues and unused repository features; provide evidence and impact.
5. Produce a proposed action list with exact refs, commit SHAs, PR dependencies, recovery plan and risk.
6. Ask for explicit approval for each destructive or governance-changing action.
7. If approved, perform one bounded change at a time; preserve a backup ref and verify after each action.
8. Re-check default branch, branch protections, PRs, CI, releases and worktree status.

## Branch hygiene

- Keep the repository's configured default branch unless a planned migration is approved.
- Use PRs to merge legacy branches into the default branch.
- Never merge master/main by blind strategy; compare commits and resolve conflicts by intent.
- Delete only branches proven merged, not protected, not used by deployments, and explicitly approved for deletion.
- Retain branches linked to open PRs, releases, deployments, investigations or unmerged work.

## Evidence

Report the exact repository, branch, commit SHA, PR references, actions performed, validation and remaining candidates. If any state is ambiguous, stop and report it rather than guessing.
