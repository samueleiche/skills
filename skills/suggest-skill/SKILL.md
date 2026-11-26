---
name: suggest-skill
description: Find tasks I do again and again in my recent sessions that should be skills instead of one-off prompts. Use when asked which skills to create or what work repeats.
---

Find the tasks in my recent sessions that should be skills.

1. List my recent sessions, archived sessions included. Read the titles to find tasks that repeat.
2. Search the session transcripts for:
   - the same prompt pasted into more than one session
   - the same kind of request in different words, for example "better name for X"
   - a prompt template or a reusable prompt that I asked for
3. Count each candidate. A candidate needs at least 3 sessions.
4. Drop a candidate that an existing skill already covers. Look in `~/.claude/skills/`, the project skills, the installed plugins and this [skills](https://github.com/samueleiche/skills) repo.

For each candidate, give:

- the skill name
- the evidence: the number of sessions and 2 or 3 session titles or quoted prompts

Sort the candidates by the number of sessions. Below the list, name the weak signals in one line each. Do not write any skill files.
