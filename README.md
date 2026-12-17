# Sam's Skills

A collection of Agent Skills, generated or handcrafted, that reflect my experience and preferences. Experimental, unpolished and not fully tested.

## Skills

| Skill | What it does |
|-------|--------------|
| [align-plan](skills/align-plan/SKILL.md) | Aligns on a plan before work starts |
| [align-struct](skills/align-struct/SKILL.md) | Reviews the structure of a feature against its goal |
| [blind-review](skills/blind-review/SKILL.md) | Reviews a diff with independent agents |
| [pr-review](skills/pr-review/SKILL.md) | Reviews another developer's PR |
| [pr-description](skills/pr-description/SKILL.md) | Writes a PR body |
| [slice-commits](skills/slice-commits/SKILL.md) | Slices the working tree into structured commits |
| [suggest-name](skills/suggest-name/SKILL.md) | Suggests better names |
| [better-prompt](skills/better-prompt/SKILL.md) | Turns a vague request into a clear prompt |
| [wait-what](skills/wait-what/SKILL.md) | Restates a confusing message in plain words |
| [brainstorm](skills/brainstorm/SKILL.md) | Brainstorms ideas in rounds that learn from your verdicts |
| [sam](skills/sam/SKILL.md) | My coding, writing and skill conventions, updated as I go |

## Install

Copy or link a skill folder into `~/.claude/skills/` for all projects, or into `.claude/skills/` of one project. Then run it as `/<name>`, for example `/pr-review <PR URL>`.

To link all skills into `~/.claude/skills/`, run `npm run link-skills`, or `npm run link-skills -- <folder>` for another folder. Run it again after you add, rename or remove a skill.

## My Principles

- **Low-level.** Simple and clear direction is more flexible than rigid directives. Overly comprehensive skills can hurt more than they help. Give the agent freedom when multiple approaches are valid.
- **Shareable.** A low-level skill stands on its own, is easy to reuse and adapt, and stays up to date. Project-specific context lives in separate files, referenced in a line or two, so it is easy to swap or update.

New skills follow [skill-style](skills/sam/references/skill-style.md).
