---
name: slice-review
description: Review the structure of a minimal path or an incremental slice against the final goal of the feature, and suggest architecture changes that make the next slices easy. Use between slices, before you build the next one, or when asked to review a slice, look ahead or improve the structure. The argument is the final goal (a spec, a plan or a card) and optionally the slice.
argument-hint: "<goal> [slice files]"
---

Review the current slice of a feature against its final goal. The slice is a minimal path or one increment. Do not change any code.

## Inputs

- The final goal: the arguments only, never this conversation, which holds the reasoning of the builder. If an argument is a file path or a card URL, read it and use its text word for word. If there is none, ask for it.
- The slice: the files in the arguments. If there are none, it is the diff of the current branch from its merge base with the base branch. The base branch is the base of the open PR of the current branch, or the default branch if there is no PR. Fetch it and use the remote branch, not the local one.
- The diff includes the work that is not committed and the untracked files, also each file in a new directory. A submodule shows its changed code, not only a new pointer. Do not change the index to make the diff.
- Exclude lockfiles and files that a tool generates. Write the diff to one file in the scratchpad. If the diff is empty, say so and stop.
- Repo rules: the paths of `AGENTS.md`, `CLAUDE.md`, the docs they point to, and my memory files `feedback_*.md`. Pass the paths, not a summary. Pass a `project_*.md` memory file only when I name it.

## Reviewer

- Start one new `general-purpose` subagent. Never use `fork`.
- The brief has only: the goal word for word, the slice (the file paths or the path of the diff file), the paths of the repo rules, and the sections Steps, Conventions, Rules and Report format below. It does not say what the slice does, why, what was tried, what you plan next, or where to look.
- Give me the report as the reviewer wrote it. Do not drop or soften a change with what you know from building the code. If you know a plan that is not in the goal and that changes a suggestion, say so below the report. I decide.

## Steps

1. Read the repo rules.
2. List what the final goal needs that the slice does not have yet.
3. For each item, find where it will land in the current code. Will it go into one module, or must it change many files and callers?
4. Where it spreads, find the smallest change to the structure now that keeps it in one module.

## Conventions

- A module has one job. Its name says what that job is.
- A small interface hides a lot of behaviour. A caller does not need to know what is inside. A module that only passes calls through has no reason to exist.
- Code that changes together lives together. One concept is not spread over many small files.
- Data flows in one direction. A child does not change the state of its parent.
- A module gets its dependencies from outside. It does not create them.

## Rules

- Read the repo for context. Do not edit, stage or commit anything.
- Suggest only what an item in the final goal needs. Do not add a seam, a parameter or an abstraction for a case that is not in the goal.
- Each change that you suggest follows the conventions. A repo rule, or a pattern that the repo already uses for the same kind of problem, wins over a convention.
- When the structure already fits the goal, say so.

## Report format

- The missing items, one line each, with the module where each will land.
- 0 to 5 changes, the strongest first. Each has the files, the goal item that needs it, the problem, the change, the existing callers that the change affects, a short before and after as a `diff` block, and when to do it: now, or with `<item>`.

After the report, stop and wait for my choice.
