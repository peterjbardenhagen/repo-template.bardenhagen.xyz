# GitHub Auto Merge

## Hold the hard rules

- Never commit or push directly to main, and land everything through a pull request.

- Never force-push, reset hard, clean untracked files, rebase shared branches or bypass branch protection or required checks.

- Never delete a branch unless its changes are verified on main through the landed test below.

- Never write tokens or secrets anywhere, and scan every diff before merging.

- Merge against the exact head SHA with squash or rebase only, updating the branch onto latest main first, re-validating, and re-checking the base SHA immediately before merging.

- Treat production deployment as a separate SHA-bound release stage, and never deploy a pull request head or an unverified SHA.

- Leave a pull request open and record the exact blocker when a step cannot be verified.

- Never auto-approve tier C changes, and request the CODEOWNER review for any pull request that touches a tier C path, leaving it open.

## Inventory first

- Fetch and prune origin, list worktrees, check git status in every worktree, list all remote branches and all open pull requests, and record every branch tip SHA before changing anything so any deletion can be undone.

- Check what the session can do before promising it, since some environments refuse remote branch deletion and the GitHub toolset has no delete-branch tool.

- Test deletion once, and report the exact delete commands for the operator when it is refused rather than hunting for workarounds.

## Save uncommitted work

- Commit stray work in each worktree to a feature or safety branch named safety/<name>-<date>, and never commit it to main.

- Use a conventional commit message, push the branch, and never stash, since stashes are invisible to other clones.

- Report the branch rather than auto-merging it when the work is not part of the current task.

## Land open pull requests one at a time

- Process open pull requests oldest first, reading the real diff for each one.

- Scan added lines for secrets with patterns for keys, secrets, tokens, passwords, private key headers, sk- prefixes, ghp_ prefixes and AKIA prefixes, and treat a scan that errors as not clean until the pattern is fixed and rerun.

- Mark draft pull requests ready before proceeding.

- Stop and report when required checks are failing, absent or unverified, including startup failures, queued checks with no completed run, skipped required checks or runner-offline results, and record the run or check URL and exact conclusion.

- Say explicitly in the pull request and summary when a red status is an account or infrastructure outage rather than a code result, and confirm in branch protection that it is not required.

- Update the branch onto main with the expected head SHA, re-read the new head SHA, repeat when main moves, and re-run the fast gates of lint, typecheck, relevant tests and build.

- Classify the pull request by risk tier, and for tier A or B have an AI review the complete resulting diff and evidence, then submit a real APPROVE review through the authorised Neocortex GitHub App identity, which is distinct from the authoring identity.

- Never spoof an identity, use a second personal token or bypass a ruleset, and leave the pull request open with the exact blocker when GitHub rejects the approval or the ruleset needs a review the app identity cannot give.

- Merge with squash against the exact head SHA, verify the response shows merged true with the merge commit SHA, and remember that a closed pull request is not a merge.

- Return to the update step for the next pull request after each merge, since it is now out of date.

## Resolve conflicts

- Invoke the `github-merge-resolve` skill for every conflicted pull request.

- Identify the common ancestor, compare both sides independently, classify the conflict and reconcile overlapping behaviour while preserving both intents.

- Resolve straightforward and mechanical conflicts automatically, regenerate generated files and lockfiles with repository tooling, and escalate only ambiguous, destructive, security-significant or untestable outcomes.

- Record every resolved file and why, and re-run the complete validation gates against the exact updated head SHA before approval or merge.

## Apply the landed test to other branches

- Treat a branch as unrelated history when merge-base against origin main fails, such as orphans, stash-backup and safety branches, and keep it without merging or deleting.

- Treat a branch as landed when every file it changed has the same blob on main with no file existing only on the branch, and only then delete it.

- Treat a branch as unlanded or diverged when files differ or exist only on the branch, and keep it with the file counts reported.

- Keep any branch with an open pull request.

- Treat a branch whose files differ only because main has since evolved them as superseded rather than landed, and let the operator confirm before deleting.

- Never auto-merge stash-backup, safety or chore/local-changes branches, since they exist to preserve work.

## Clean up

- Delete only landed branches remotely, recording each tip SHA first, and fetch and prune first since GitHub may already have auto-deleted merged pull request branches.

- Check out main, fast-forward merge origin main, then delete merged local branches with git branch -d rather than -D unless the branch is verified landed.

- Prune worktrees that point at deleted branches with git worktree remove, and never use rm -rf on them.

- Never delete main, the default branch, release tags or a branch with an open pull request.

## Report

- Report per repo the pull requests merged with number and merge SHA, pull requests left open and why, branches deleted with restore SHA, branches kept and why, and any deletion the environment refused with the exact commands for the operator.

- Update the matching Dev Kanban task with blockers, and say plainly what was not validated.

## Remember the failure modes

- Expect self-approval to be rejected by GitHub with 422, and treat it as expected rather than an error to work around.

- Expect branch protection or a git proxy to refuse deletes, and report rather than retry or bypass.

- Expect a pull request to gain commits after you first read it, and rescan the diff at the final head SHA.

- Treat branches with thousands of commits and no merge base as backups rather than backlog.

## Available connectors

- [GitHub](/opt/hatch/connectors/github/CONNECTOR.md) for listing pull requests, reading diffs, updating branches, reviewing, merging and checking branch protection.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Pair this skill with `github-merge-resolve` for conflicts, `github-approve-as-pjb` for single pull requests needing the idle gate, and `github-issue-processor` when the sweep is driven by the issue backlog rather than open pull requests.
