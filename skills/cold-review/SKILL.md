---
name: cold-review
description: Cold review of a diff by independent agents (architect, security, QA) that see only the requirements and the diff, then merge their findings. The arguments are an optional target (staged, the current branch or a PR) and the requirements (a spec, a plan or a card).
argument-hint: "[staged | branch | <PR>] <requirements>"
disable-model-invocation: true
---

Review a diff against the requirements in the arguments. Three fresh agents review the same diff, each for one concern. A fourth fresh agent merges their findings. Do not change any code.

## Inputs

The first argument can be a target. If there is none, the target is `branch`. The rest of the arguments are the requirements.

| Target | The diff holds |
|---|---|
| `staged` | The staged changes only, against `HEAD` |
| `branch` | The current branch from its merge base with the base branch, with the work that is not committed and the untracked files |
| PR URL or number | The PR head from its merge base with the base branch |

- The base branch is the base of the PR. For the target `branch`, it is the base of the open PR of the current branch. If there is no PR, it is the default branch. Fetch it and use the remote branch, not the local one.
- For a PR, fetch `refs/pull/<n>/head` and the base branch. Do not check out and do not change the index. If the local `HEAD` is the PR head, the reviewers read the working tree. If not, they read the code at the PR head from git (see the reviewer rules). If the fetch fails, say so and stop. Make the PR diff with local git, because `gh pr diff` shows only the pointer of a submodule.
- A submodule shows its changed code, not only a new pointer. This includes the work in the submodule that is not committed and its untracked files. Use paths from the repo root.
- When the reviewers read from git, find for each changed submodule the commits that the head and the baseline record for it (`git ls-tree <commit> <submodule path>`). Fetch them in the submodule. If a fetch fails, say so and stop.
- Untracked files include each file in a new directory.
- Do not change the index to make the diff.
- For the target `staged`, the baseline is `HEAD` and the diff has no head commit. Name in the overview the files that also have unstaged changes. The reviewers read the working tree, which is different from the diff for these files.
- Exclude lockfiles and files that a tool generates (generated types, snapshots, translation catalogs). Keep a list of the excluded paths.
- Write the diff to one file in the scratchpad. If the diff is empty, say so and stop.
- If the diff has more than 3000 changed lines, tell me the count and ask before you start the reviewers.
- Requirements: the arguments only. If an argument is a file path or a card URL, read it and use its text word for word. If there are none, ask for them. If I say there are none, the reviewers skip the requirement checks.
- Do not take requirements from this conversation. It holds the reasoning of the builder.
- For a PR, do not read the description, the reviews or the comments before the overview. They hold the reasoning of the author.
- Repo rules: the paths of `AGENTS.md`, `CLAUDE.md`, the docs they point to, and my memory files `feedback_*.md`. Pass the paths, not a summary. Pass a `project_*.md` memory file only when I name it. These files can hold the reasoning of the current task.
- When the reviewers read from git, pass the repo rules at the head (`<head>:AGENTS.md`). The memory files stay local paths.

## Reviewers

- Start the three reviewers as new `general-purpose` subagents in one message. Never use `fork`, because a fork has this conversation.
- The brief has only: the header, the requirements word for word, the head and baseline commits (for `staged`, the baseline `HEAD` and the files with unstaged changes), the path and the head and baseline commits of each changed submodule, the path of the diff file, the excluded paths, the paths of the repo rules, the reviewer rules, the rubric of the reviewer and the output format.
- The Architect gets all the repo rule paths. Security gets only the root `AGENTS.md` and `CLAUDE.md`. QA gets these two and the docs on testing that they point to.
- Do not tell a reviewer what the change does, why, what was tried, or where to look. Do not summarize the diff.
- If a reviewer fails or returns nothing, start it one more time. If it fails again, continue and say so in the overview.

### Header

> You did not write this code. Review the diff against the requirements. Report each problem that the author would fix if they knew of it. Each finding has a requirement, a repo rule or a code path that supports it. A review with no findings is a correct result. Read the repo rules first. A repo rule wins over a general rule.

### Reviewer rules

- Read the repo for context. Do not edit, stage or commit anything. Do not run tests, builds or the app.
- If the local `HEAD` is not the head of the diff, read the code with `git show <head>:<path>` and search with `git grep <pattern> <head> -- <paths>`. Never read source code from the working tree. Use the baseline commit from the brief for the baseline.
- These commands cannot read a path in a submodule from the commits of the main repo. For such a path, use `git -C <submodule path>` with the submodule commits from the brief and the path from the submodule root.
- The excluded paths are in the change but not in the diff file. Do not review their content. Report a path that the change should not touch.
- A problem that was there before the diff gets the flag `pre-existing` and keeps its real severity and label.

### Architect rubric

- Repo rules that the diff breaks. Name the file and the rule.
- Patterns that the repo already uses for the same kind of problem.
- Breaking changes for existing callers.
- Structure: code that changes together lives together, and no module only passes calls through.
- Performance: queries or requests in a loop, and work that grows with the size of the data.
- Suggest only what the requirements need. Do not ask for an abstraction for a case that is not in the requirements.

### Security rubric

- Injection: input that gets to SQL, a shell command, HTML or a file path without escaping.
- Auth: missing permission checks, checks only in the UI, data of other users or tenants.
- Input validation at the boundaries.
- Secrets and data that leak in code, logs, errors, responses or the client bundle.
- New dependencies: what the package does and if the repo already has one for the same job.
- Migrations that delete data or that cannot be reverted.

### QA rubric

- Correctness: for each requirement, does the diff do what it says?
- Scope: changes that no requirement asks for.
- Edge cases, error handling and async problems.
- Regressions: read the callers and the users of each changed function, component and query. Compare with the base and state the baseline.
- Tests: missing tests, and tests that check the implementation instead of the behaviour.

### Output format

- One line per finding: `file:line` in the new file, severity, label, the flag `pre-existing` if it applies, the claim in one sentence, the evidence (the code path or the rule it breaks), the expected behaviour, the suggested fix.
- Expected behaviour: one sentence, with its source (the requirement, the repo rule or the baseline). If no source gives it, write the question that I must answer instead.
- Suggested fix: one direction in one or two sentences. If it depends on that question, give the fix for each answer.
- Severity:
  - critical: data loss, a security hole, or a requirement that is missing or fails in the usual case.
  - major: a requirement that fails in an edge case, wrong behaviour in a usual case that no requirement covers, a broken repo rule, or a breaking change.
  - minor: all else.
- Label: `bug`, `behaviour change`, `requirement`, `design`, `rule` or `test`.
- No fix code. Say that a repro comes from the code path and was not run.
- If there are no findings, say so.

## Merge

Start a fourth new `general-purpose` subagent after the reviewers are done. Its brief has only the requirements, the same commits as the brief of the reviewers (with those of each changed submodule), the path of the diff file, the excluded paths, all the repo rule paths, the reviewer rules, the three outputs labelled by agent and not edited, and this:

> Three agents reviewed this diff. Merge their findings into one list sorted by severity. Remove duplicates. When duplicates have different severities, keep the highest. When duplicates have different expected behaviours or suggested fixes, keep each one with its agent. Do not change a severity yourself. Mark each finding with the agents that flagged it. Put the findings with the flag `pre-existing` in a second list. Flag the contradictions between agents. Check each finding against the diff and the repo, and drop it only if the code shows that it is wrong. List what you dropped and why. Keep the output format of the reviewers.

## Report

Report each finding as the merge agent gives it, also when you know from building the code why the code is so. I decide.

### Step 1: the overview

- The verdict in one line: `blocked` if there is a critical finding, else `findings` or `clean`. The `pre-existing` findings do not count.
- One line with the target, the base, the number of changed lines and the excluded paths. Add the reviewers that returned no output and, for `staged`, the files with unstaged changes.
- One numbered list of the findings: number, severity, label, the agents that flagged it, `file:line`, the claim in one sentence. Sort by severity: critical, major, minor.
- A second list with the `pre-existing` findings. The numbers continue.
- Then the contradictions between agents and what the merge agent dropped.
- No details, no repro steps and no fix options.
- For a PR, add one line: I can ask to check the findings against the PR comments, or against the PR description.
- Wait for my reply. I will name the findings to discard.

### Step 2: check against the PR (only when I ask)

Read only the source I name: the reviews and inline comments, or the description and test plan. Give each finding one of these marks, with a link or quote:

- `answered`: the source confirms the behaviour as intended. Say which part of the finding it does not answer.
- `reported`: a thread already reports it. Say if the head commit has the fix.
- `open`: the source does not mention it.

Do not drop a finding yourself. Give the overview again with the marks and wait for my reply.

### Step 3: the details

- One finding per turn, from the top of the list that remains. Wait for my reply before the next one.
- Keep the numbers from the overview.
- Each finding has `file:line`, the problem, the evidence, repro steps or the rule it breaks, the expected behaviour with its source, and the suggested fix. If the expected behaviour depends on a decision of mine, give the question first, then the fix for each answer. No fix code.
- After the last finding, give the list of the findings I kept, with their numbers. Then stop.
