---
name: structure-review
description: Review the structural health of the feature that a diff touches (boundaries, dependencies, locality, duplication, consistency, size, file and component names), rate it and propose terminology and a file tree. Use when asked to review the structure, the file tree or the names of a feature.
---

The goal is a codebase that is easy to make changes in.

Review the structural health of the feature that this diff touches. This diff is one slice of a feature that will grow, so judge the structure by how well it will take the next changes, not only by how it fits today. Do not review correctness. Read all files in the feature folder, not only the changed lines.

Before you judge a name, read what the file does. Do not assume that an existing name is correct.

Check each of these:
1. Boundaries: flag a module that has more than one responsibility, or code that is not in the place where a reader would look for it.
2. Dependencies: flag a dependency that points the wrong way between layers, or a use of the internals of a different module.
3. Locality: flag one change in behaviour that needed edits in many unrelated files, and name the missing abstraction.
4. Duplication: flag logic or a data definition that already exists. Search the codebase before you report on this item.
5. Consistency: flag a solution that is different from the existing pattern for the same problem.
6. Size: flag an addition to a file or function that is already large, when the new code could go in its own unit.
7. File and component names: read the file tree of each folder the diff touches as an outline of the feature. Flag a file or component whose name does not say what it is or what part of the feature it owns. Flag names too vague to tell a reader what belongs in the file (for example utils, helpers, Wrapper, Container, Item). Flag names that do not show the relation between a parent and its parts (for example InvoiceTable with a child named Row and not InvoiceTableRow). Flag files of the same kind that use different name patterns (for example InvoiceListView next to PaymentsPage). Flag a folder name that does not match what its files have in common. Do not report function or variable names.

Give the output in these sections:
A. Rating from 1 to 10, with two sentences on what is good and what costs points.
B. Findings. For each one, give the file and line, the problem in one sentence, and one suggested fix.
C. Terminology. A table of the terms the feature needs, each with one meaning.
D. Proposed file tree, with the old name next to each renamed file.

Do not report style preferences. If a section has no content, say so.
