---
name: align-struct
description: Review the structural health of a feature, rate it, and propose terminology and a file tree. When a plan or goal is known, judge the structure against it. Use between the steps of a plan, or when asked to review the structure, the file tree or the names of a feature.
argument-hint: "[goal or feature]"
---

The goal is a feature or codebase that is easy to make changes in.

Review the structural health of the feature. If a plan or goal is known from the session or the arguments, judge the structure against it. Otherwise, judge it by how well it will take the next changes, not only by how it fits today.

Do not review correctness.

## What to review

- The feature in the arguments. Without one, the feature that the staged and unstaged changes touch.
- Read all of the files of the feature, not only the changed lines.
- Read the project's agent instructions, such as `AGENTS.md` or `CLAUDE.md`, for its rules and patterns.

## How to review

Look for what makes the next change hard, for example:

- A module with more than one job, or code that is not where a reader would look for it.
- A dependency that points the wrong way between layers, or a use of the internals of another module.
- One behaviour, or one part of the goal, that is spread over many unrelated files.
- Logic or data that already exists elsewhere. Search before you report it.
- A solution that is different from the existing pattern for the same problem.
- A file or function that keeps growing when the new code could be its own unit.
- File, component and folder names that do not say what they own, are too vague (`utils`, `helpers`), hide the parent of a part (`Row` under `InvoiceTable`), or mix patterns for the same kind of file.

Read what a file does before you judge its name. Do not assume that an existing name is correct. Skip style preferences and the names of functions and variables.

Suggest only what the goal needs. Do not add abstractions for cases outside the goal.

## What to report

1. A rating from 1 to 10, with two sentences on what is good and what costs points.
2. The findings, each with the file and line, the problem in one sentence, and one suggested fix.
3. The terms the feature needs, each with one meaning.
4. A proposed file tree, with the old name next to each renamed file.

If a section has nothing, say so.
