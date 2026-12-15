---
name: slice-commits
description: Create one or more logical commits from the staged and unstaged changes. Stages one commit at a time, and the user makes each commit. Use when asked to structure, slice or split a diff or the working tree into commits.
---

Create one or more logical commits from the staged and unstaged changes.

Split unrelated changes into separate commits. Each commit is atomic: one logical change that can be understood, reviewed and reverted alone, and that passes the checks without the rest.

- Review the changes in the working tree.
- Group related changes into logical units.
- Stage one unit at a time, and give a commit message for it. Then wait for the user to commit and ask for the next unit.

Look at the status and the log before each unit, because the user can have changed, staged or committed something.

Write a short commit message that follows the recent commits and the preferences of the user.

A change that the user asks for between units applies to the entire working tree, the unstaged files too. Then stage its parts that belong to the staged unit.
