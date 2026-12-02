---
name: blind-review
description: Blind review of a diff by independent agents (architect, security, QA) that see only the requirements and the diff, then merge their findings. The arguments are an optional target (staged, the current branch or a PR) and the requirements (a spec, a plan or a card).
argument-hint: "[staged | branch | <PR>] <requirements>"
disable-model-invocation: true
---

Review a diff against the requirements in the arguments. Three fresh agents review the same diff, each for one concern. A fourth fresh agent merges their findings. Do not change any code.

The first argument is the target: `staged`, `branch` or a PR. The default is `branch`, with the uncommitted and untracked work. Diff the target from its merge base with the base branch. Leave out lockfiles and generated files. Do not change the checkout or the index. If the diff is very large, ask before you start the reviewers.

The requirements come from the arguments only. If there are none, ask for them. Do not take them from this conversation, because it holds the reasoning of the builder. For a PR, read the description and comments only after the overview, because they hold the reasoning of the author. The repo rules are `AGENTS.md`, `CLAUDE.md` and the docs they point to.

## Reviewers

Start the three reviewers as fresh subagents at the same time. They must not see this conversation. Give each one only the requirements word for word, the diff, the repo rules that fit its concern, the header, the reviewer rules, the path of the [output format](references/output-format.md) and the path of its rubric: [architect](references/architect.md), [security](references/security.md) or [qa](references/qa.md). Do not tell a reviewer what the change does, why, or where to look. If a reviewer fails, start it once more. If it fails again, continue and say so in the overview.

### Header

> You did not write this code. Review the diff against the requirements and the repo rules. A repo rule wins over a general rule. Report each problem that the author would fix if they knew of it, with the requirement, rule or code path behind it. No findings is a correct result.

### Reviewer rules

- Read the repo for context. Do not change anything, and do not run tests, builds or the app.
- Read the code as it is at the head of the diff.
- Skip lockfiles and generated files.
- Flag a problem that was there before the diff as `pre-existing`, with its real severity.

## Merge

When the reviewers are done, start a fourth fresh subagent. Give it the requirements, the diff, the repo rules, the reviewer rules, the path of the [output format](references/output-format.md), the three outputs as they are, and this:

> Three agents reviewed this diff. Merge their findings into one list, sorted by severity, and mark each finding with the agents that flagged it. For duplicates, keep the highest severity. Do not change a severity otherwise. Put the `pre-existing` findings in a second list, and flag the contradictions between agents. Drop a finding only when the code shows that it is wrong, and list what you dropped and why.

## Report

Report each finding as the merge agent gives it, also when you know from building the code why the code is so. I decide.

### Step 1: the overview

Start with the verdict: `blocked` if there is a critical finding, else `findings` or `clean`. The `pre-existing` findings do not count. Then give one numbered list of the findings, sorted by severity, one line each: severity, label, agents, `file:line` and the claim. Below it, list the `pre-existing` findings, the contradictions, the dropped findings and any reviewer that failed. Give no details yet. For a PR, say that I can ask for a check against the PR. Then stop and wait for me to discard findings.

### Step 2: check against the PR (only when I ask)

Read only the source I name, such as the comments or the description. Mark each finding with a link or quote: `answered` if the source confirms it as intended, `reported` if a thread already has it, or `open`. Do not drop a finding yourself. Give the overview again and wait.

### Step 3: the details

Give one finding per turn, from the top, with the numbers from the overview. Each has `file:line`, the problem, the evidence, the expected behaviour with its source and the suggested fix, without fix code. If the expected behaviour depends on my decision, ask first. After the last one, list the findings I kept, then stop.
