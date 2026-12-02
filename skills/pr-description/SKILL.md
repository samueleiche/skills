---
name: pr-description
description: Write a pull request body for the current branch. Use when asked to write or give a PR description.
---

Write a PR body for the current branch. Read the diff against the PR base, and the current body if a PR exists. If the diff changes a submodule pointer, read the companion PR of the submodule too. Give the body in chat, ready to paste. Do not create or edit the PR.

Pick the sections that the reviewer needs, in the order below. Summary and Test plan are always there. Add another section only when its condition is true, and do not invent content to fill a heading. Use `###` headings.

## Sections

### Submodule link

When the diff changes a submodule pointer. Put the link to the submodule PR on the first line, with no heading.

### Summary

Always. One to three sentences: the problem or the capability first, then what changes for the user and why this approach. Below them, add 1 to 3 bullets only for a migration, a deliberate omission or a surprising decision.

### Changes

When the reviewer needs the shape of the change to read the diff. One short sentence, then the view that helps most, such as a schema change, a key type, pseudocode, a component tree or a file layout. Use a `diff` block when the shape already exists, and keep only the lines that make the point. Show the shape, not a list of files.

When the diff touches several modules or moves responsibility between them, use a table with one row per module:

| Module | Before | After | Reason |
| --- | --- | --- | --- |

When the order, async work or state changes, use a Mermaid flow, sequence or state diagram. Use the real module and symbol names, and label each arrow with a call, an event or data. For a fix, give a Before and an After diagram at the same level and name the step that changed.

### Risks

When the change has real failure modes, migrations or external effects. One row per risk that matters:

| Invariant | Failure mode | Protection |
| --- | --- | --- |

Write `Not verified` when nothing in the diff protects it.

### Follow-up

When there are known gaps, feature flags or follow-up PRs. Say for each gap if it blocks the merge.

### Test plan

Always. Numbered manual steps, not lint, type or test commands. For a UI change, name each surface to check, such as a page, a dialog, a breakpoint or a theme. A change to a shared component lists several places that use it.

## Writing

Write short and plain. Do not repeat yourself. Do not use internal tooling or process words.
