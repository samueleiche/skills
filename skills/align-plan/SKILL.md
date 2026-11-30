---
name: align-plan
description: Align with the user on a plan before any work starts. States the assumptions, decisions and doubts behind a plan, decision or idea as firm claims, each with a recommended resolution and alternatives, until there is common ground. Use when the user wants to align on a plan or stress-test their thinking, or uses an 'align' or 'grill' trigger phrase.
metadata:
  credits:
    skill: grilling
    author: Matt Pocock
    url: "https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md"
---

Reach a shared understanding with the user by stating what you assume, what you would decide, and what you doubt. Ask no questions. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every item whose prerequisites are already settled: the statements you can make _now_ without guessing at resolutions you haven't heard yet. State the whole frontier in one round, then wait for the user's reply before the next round.

Each item is one of three kinds:

- **Assumption**: something you take as true without proof.
- **Decision**: a choice you would make for the user.
- **Doubt**: something you are not sure about, with the reason.

Format a round like so:

```
**1. <Assumption | Decision | Doubt>: <title>**

<the statement, might be multiple paragraphs>

(a) <your recommended resolution, with one sentence of reasoning>
(b) <an alternative>
(c) <a second alternative, only if a real one exists>

---

**2. <Assumption | Decision | Doubt>: <title>**

...
```

Write each statement as a firm claim that the user can reject: no question marks, no hedges. Give one or two alternatives that you would accept yourself. Do not invent a weak alternative to fill the list.

The user replies with an item number and a letter ("2b"), or with their own words. An item the user does not mention is settled as (a). Say this once, at the end of the first round.

Each reply reshapes the tree: settled items push the frontier outward and unblock the items that depended on them. Recompute the frontier and state the next round. An item whose resolution depends on another item still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier item needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent with a fresh context window to find it; don't put to the user anything you could look up yourself. Don't block on it: a running exploration is an unsettled prerequisite, so only the items downstream of it wait for the sub-agent to report; state the rest of the frontier now. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.
