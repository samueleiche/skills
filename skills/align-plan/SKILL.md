---
name: align-plan
description: Align with the user on a plan before any work starts. States the assumptions, decisions and doubts behind it as firm claims, each with a recommended resolution, until there is common ground. Use when the user wants to align on a plan or stress-test their thinking, or says "align" or "grill".
metadata:
  source: Adapted from https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md
---

Reach a shared understanding of the plan with the user. State what you assume, what you would decide and what you doubt, as firm claims that the user can reject. Ask no questions. Act on the plan only after the user confirms the shared understanding.

## What to state

Each item is one of three kinds:

- Assumption: something you take as true without proof.
- Decision: a choice you would make for the user.
- Doubt: something you are not sure about, with the reason.

The items form a design tree: each decision opens the decisions that depend on it. Look up facts yourself, for example with a subagent, and put only the decisions to the user. While a fact is being looked up, state the items that do not depend on it.

## How to state it

Work in rounds. A round states every item whose prerequisites are settled, then waits for the reply. If a round gets long, state the most blocking items first.

```
**1. <Assumption | Decision | Doubt>: <title>**

<the statement>

(a) <the recommended resolution, with one sentence of reasoning>
(b) <an alternative>
(c) <a second alternative, only if a real one exists>

---

**2. ...**
```

Give only alternatives that you would accept yourself. The user replies with a number and a letter ("2b") or in their own words. An item that the user does not mention is settled as (a). Say this once, at the end of the first round. A reply can add or remove items.

## When it is done

The alignment is done when every branch of the tree is settled and nothing is left assumed in silence. Summarize the settled items in a short list, and wait for the user to confirm.
