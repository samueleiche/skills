---
name: align-step
description: Align the structure of a feature with the final goal of its plan, and suggest the changes that make the next steps easy. Use between the steps of a plan, or when asked to look ahead or improve the structure toward a goal. The goal comes from the plan in the session, or from an optional argument.
argument-hint: "[goal]"
---

Align the structure of the feature with its final goal, not only the current step. Find where the remaining work will land in the code, and suggest the structure changes that make it easy. Do not change any code.

## What to align

- The goal is the final goal of the plan in this conversation, or the goal in the arguments. Ask only when the goal is ambiguous.
- The step is the staged and unstaged changes in the working tree. Use it to find the feature, then read all of the code that the feature touches.
- Read the project's agent instructions, such as `AGENTS.md` or `CLAUDE.md`, for its rules and patterns.

## Who aligns

This conversation holds the reasoning of the builder, which biases the result. When you can, give the work to a subagent with a fresh context. Give it the goal as written, the step and these instructions. Do not tell it what the step does or what you plan next.

Report the findings as the subagent wrote them. If you know a plan that changes a suggestion, add it below the report.

## How to align

1. List what the goal needs that the feature does not have yet.
2. For each item, find where it will land. Note the items that would spread over many files or callers.
3. For those items, find the smallest structure change now that keeps each one in one place.

Suggest only what the goal needs. Do not add abstractions for cases outside the goal. Prefer the patterns the project already uses. When the structure already fits the goal, say so.

## What to report

- The missing items, each with where it will land.
- A few changes, the strongest first. For each, give the goal item that needs it, the change, the callers it affects, and whether to do it now or with a later item. Show a short before and after when it helps.

Then stop and wait for the user to choose.
