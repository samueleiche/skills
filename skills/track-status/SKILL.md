---
name: track-status
description: Keep a plan file and a status file for a feature that is built in passes, so that any agent or session can continue from them. Use when asked to set up, continue or update a plan and its status, to start the next pass, or to hand the work to another session or model.
argument-hint: "[feature or plan file]"
---

Keep two files for the feature, so that a new agent can continue with no other context. The status file is the handoff. Update it without being asked. Before you end a turn, check that it matches the plan, the code and git, and that Next can be acted on.

Find the files from the arguments, the session or the project's local notes folder. If there are none, write `<feature>-plan.md` and `<feature>-status.md` there, and stop for approval of the plan. Follow the project's convention for committing such files. Without one, do not commit them.

## What goes where

Each fact has one home.

- The plan says what to build: the goal, the rules, the passes in order with how to verify each one, and the decisions that still matter, with their reasons.
- The status says where the work is. It describes the present, so replace old text and do not add a log. Keep it under about 60 lines.
- Git and the code say what was done. Do not copy file trees, lists of changes or test counts into the files.

## The status file

  # <Feature>: status

  Updated <date> at commit <hash>, branch <branch>. Plan: <path>.
  Read this file first, then the plan sections named under Next. Update this file after each decision, after each pass and when the next step changes.

  ## Next
  <The pass and step, what it needs first, the plan sections and the files to read.>

  ## Passes
  <One line per pass: done, in progress or not started. Say what is not committed or not merged.>

  ## Decisions
  <Only those that are not in the plan yet: date, decision, reason, and "user" or "agent, not confirmed".>

  ## Open
  <Questions for the user, known problems, and checks that nobody did. Say what each one blocks.>

  ## Environment
  <Only what a new session cannot find in the project docs.>

## When to update

- The user decides something, also in a side remark or a review: record it in the same turn. If it changes the plan, correct the plan text in place. If not, add it to Decisions.
- The user rejects an option that somebody is likely to propose again: record it with the reason.
- You decide something for the user: add it to Decisions as not confirmed. It goes into the plan only after the user confirms it.
- The work shows that the plan is wrong: correct the facts. If the correction changes what the user agreed to, ask first.
- A pass ends: update the status and empty Decisions. Move what still matters into the plan, and delete the rest. Unconfirmed decisions stay, and you put them to the user.
- Work happens outside a pass, such as review fixes, renames or a merge: update what it made wrong.

## How to continue

1. Read the status, then what it names under Next.
2. Compare it with the later commits, the working tree, the base branch and the pull request. They are correct where they differ. Fix the files before you start, and tell the user what was out of date.
3. Put the open questions that block the pass to the user.
4. Do one pass, verify it, update the status and stop.

If the user asks for a handoff, update the status and give a prompt of two or three lines that points to it.
