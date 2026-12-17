# Comments

Rules for every code comment that you write or change. Check each comment against them before you finish.

The default is no comment. Code should be self-explanatory. If the name already says it, write nothing.

A comment says what the next lines are for, or the one constraint on them, not how they do it. Prefer prose to fragments, labels and lists. Use 1 or 2 plain sentences in the active voice and the present tense. Write them by the rules in [writing](writing.md).

Mark unfinished code with `TODO`, plus a ticket link when there is one.

## Forbidden patterns

Do not write these in a comment:
- History: "now", "still", "no longer", "added", "removed", "changed".
- The bug that the code prevents.
- Justification.
- The work process: "as requested", "per review", "step 2".

### Pompous verbs

Use plain verbs. Do not describe code as if it were a person or a physical object:
- "follows", when a thing reacts to another. Write "shows" or "updates with".
- "holds", when a thing has or stores another. Write "has" or "contains".
- "sits" or "lives", when a thing is in a place. Write "is".
- "carries", when a thing has or includes another. Write "has" or "includes".

These are examples, and the rule applies to all such verbs.