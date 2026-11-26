---
name: pr-description
description: Write a pull request body for the current branch. Use when asked to write or give a PR description.
---

Write a PR body for the current branch.

1. Read the diff against the PR base. If a PR exists, read its current body.
2. If the diff changes the `packages/common` pointer, read the companion common PR.
3. Fill in the template below. Add a section if clearly important or useful.

## Template

````markdown
<submodule PR link>

### What

<One to three sentences on what changes for the user and why.>

- <1 to 3 bullets for the reviewer: a migration, a client version gate, a deliberate omission or a surprising decision.>

### Changes

<One short sentence.>

```diff
<the shape of the change>
```

### Test plan

1. <Manual step to verify the change.>
````

## Rules

- Common link: leave it out when the PR does not change `packages/common`.
- What: leave out the bullets when there is nothing to note.
- Changes: show the shape of the change, not a file-by-file list. Use only the views that help, in the order that is easiest to follow: a GraphQL schema or database table change, a key type, pseudocode for the changed logic, a component tree, a call tree or a file layout. Leave out the section for a small change.
- Use a `diff` block when the shape exists already. Show the full block when most of it is new. Keep only the lines needed to make the point.
- Test plan: do not list lint, type-check or test commands.
- Write short and plain. Do not repeat yourself. Do not use internal tooling or process words.

Give the body in chat, ready to paste. Do not create or edit the PR.
