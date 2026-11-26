---
name: pr-review
description: Review another developer's pull request. Reads the PR description, test plan and all review threads first, then reports labelled findings as an overview and gives the details one finding per turn. Use when asked to review a PR. The argument is the PR URL.
---

Review the PR in the arguments.

## Scope

- Read the code from origin. Do not check out, edit, stage or commit anything.
- If the PR branch is not the branch of this worktree, say so in one line and continue.
- If the PR changes the `packages/common` pointer, read the companion common commit too.

## Before you look for findings

1. Read the PR description, the test plan, all reviews and all inline comments (`gh pr view <n> --json body,comments,reviews` and `gh api repos/<owner>/<repo>/pulls/<n>/comments`).
2. If the description names stacked PRs that were reviewed separately, read their comments too.
3. Make a list of the behaviour that the author or a reviewer confirmed as intended.

## What to look for, in this order

1. Bugs: wrong results, races, regressions, missing loading or error states.
2. Behaviour changes outside the PR's module.
3. My saved code preferences (memory `feedback_*.md` and `project_*.md`).
4. Repo conventions: `packages/app/AGENTS.md`, `.agents/docs/frontend-view-conventions.md`, `.agents/docs/code-comments.md`, `packages/common/AGENTS.md`.

## Filter each finding before you report it

- Compare with develop. State the baseline.
- Drop the finding if a PR comment already confirms the behaviour as intended. Report only the part that the comments do not answer.
- Drop the finding if a thread already reports it and the code has the fix.
- Label each finding as a bug, a behaviour change, or a preference nit. Do not present a nit as a bug.
- For a UI behaviour, ask if the behaviour makes sense for the user in that view before you call it a problem.

## Report

### Step 1: the overview

Give one numbered list of all findings and then stop.

- One line per finding: number, label, `file:line`, the claim in one sentence.
- Sort by label (bugs first), then by severity.
- Below the list, add my own review requests on the PR that the head commit does not have, and the threads with no reply.
- No details, no repro steps and no fix options in this step.
- Wait for my reply. I will name the findings to discard.

### Step 2: the details

Start from the top of the list that remains.

- One finding per turn. Wait for my reply before the next one.
- Keep the numbers from the overview.
- Each finding has `file:line`, the problem, the baseline, and repro steps or the rule it breaks. No fix options.
- Say when the repro steps come from the code path and were not run.
- Do not re-propose items I rejected before.
