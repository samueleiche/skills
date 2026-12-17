---
name: pr-review
description: Review another developer's pull request. Reads the PR description and all review threads first, then reports labelled findings as an overview and gives the details one finding per turn. Use when asked to review a PR. The argument is the PR URL.
argument-hint: "<PR URL>"
---

Review the PR in the arguments. Read the code from the remote. Do not check out, edit, stage or commit anything.

Before you look for findings, read the PR description, the test plan and all reviews and comments, also those of the stacked PRs that it names. Note the behaviour that the author or a reviewer confirmed as intended. If the PR changes a submodule pointer, read the change in the submodule too.

## What to look for

In this order:

1. Bugs: wrong results, edge cases, races, regressions, missing loading or error states.
2. Security: missing permission checks, unescaped input.
3. Behaviour changes outside the module of the PR.
4. Performance: requests or queries in a loop, work that grows with the size of the data.
5. Complexity and scalability: more code or abstractions than the change needs, logic that already exists elsewhere, and structure that makes the next change hard, such as a module with more than one job or one behaviour spread over many files.
6. Scope: changes that the description does not explain, and claims in it that the diff does not deliver.
7. Missing tests for changed behaviour.
8. Breaks of the repo rules: `AGENTS.md`, `CLAUDE.md` and the docs they point to.
9. Leftovers: debug code, dead code, commented-out code.
10. My code preferences, where you know them.

Compare each finding with the base branch and state the baseline. Drop a finding that a comment confirms as intended, or that a thread already reports and the code fixes. Label each finding as a bug, a behaviour change or a nit. Do not present a nit as a bug. For a UI behaviour, ask if it makes sense for the user in that view before you call it a problem.

## Report

Link each `file:line` to its line in the PR changes on GitHub: `<PR URL>/files#diff-<SHA-256 of the file path>R<line>`, or `L<line>` for the base side. If the line is not in the diff, link to the file at the head commit and say so.

### Step 1: the overview

Give one numbered list of the findings, one line each: label, `file:line` and the claim. Sort bugs first, then by severity. Below it, list my own review requests that the head commit does not have, and the threads with no reply. Give no details yet. Then stop and wait for me to discard findings.

### Step 2: the details

Give one finding per turn, from the top, with the numbers from the overview. Each has `file:line`, the problem, the baseline, and repro steps or the rule it breaks, without fix options. Say when the repro steps come from the code path and were not run. Do not re-propose what I rejected before.
