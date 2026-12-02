---
name: pr-description
description: Write a pull request body for the current branch. Use when asked to write or give a PR description.
---

Write a PR body for the current branch. Read the diff against the PR base, and the current body if a PR exists. If the diff changes a submodule pointer, read the companion PR of the submodule too. Fill in the template, and add a section only when it clearly helps. Give the body in chat, ready to paste. Do not create or edit the PR.

## Template

````markdown
<submodule PR link>

### What

<One to three sentences on what changes for the user and why.>

- <1 to 3 bullets for the reviewer: a migration, a deliberate omission or a surprising decision.>

### Changes

<One short sentence.>

```diff
<the shape of the change>
```

### Test plan

1. <Manual step to verify the change.>
````

## Rules

- Leave out the submodule link, the bullets under What, or the Changes section when they add nothing.
- Changes shows the shape of the change, not a list of files. Use the views that help most, such as a schema change, a key type, pseudocode, a component tree or a file layout. Use a `diff` block when the shape already exists, and keep only the lines that make the point.
- The test plan has manual steps only, not lint, type or test commands.
- Write short and plain. Do not repeat yourself. Do not use internal tooling or process words.
