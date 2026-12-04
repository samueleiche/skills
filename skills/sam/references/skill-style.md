# Skill Style

How to write an Agent Skill. Keep it simple, and give the agent freedom where more than one approach works.

## Frontmatter

- `name` is verb-noun: `align-plan`, `suggest-name`, `blind-review`.
- `description` says what the skill does, then "Use when…".
- Add `argument-hint` when the skill takes arguments.

## Body

- Open with one or two short paragraphs: the task, where the inputs come from, and the limits.
- Add a section only when it carries structure. A title says what the section answers: "What to review", "How to review", "What to report".
- Say the intent and let the agent choose the tools. Use general terms, such as "a submodule pointer" and "`AGENTS.md`, `CLAUDE.md` and the docs they point to".
- Leave out what the agent does well without being told.
- Give checks as examples: "Look for what makes the next change hard, for example:".
- Keep the rules that give the skill its value, such as who decides, what the agent must not see, and when to stop and wait.
- State each rule as the direction to follow. Leave out the old way that a change corrected.
- Indent code examples with 2 spaces.
- Aim for about 30 to 50 lines.

## References

- Text that goes whole to a subagent, such as a rubric or an output format, goes in the skill's own `references/` folder. Pass the path.
- A skill stands on its own. Each skill has its own references.

## Before you add a skill

- Check the existing skills for overlap, and extend one when it fits.
- If the repo lists its skills, add a row of a few words.

Write the text by the rules in [writing](writing.md).
