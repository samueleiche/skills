# Sam's Skills

A collection of Agent Skills, generated or handcrafted, that reflect my experience and preferences. Experimental, unpolished and not fully tested.

## Skills

| Skill | What it does |
|-------|--------------|
| [align-plan](skills/align-plan/SKILL.md) | Aligns on a plan before any work starts, with each assumption, decision and doubt as a firm claim to accept or reject |
| [align-struct](skills/align-struct/SKILL.md) | Reviews the structural health of a feature against the goal of the plan, and proposes terms and a file tree |
| [cold-review](skills/cold-review/SKILL.md) | Reviews a diff against the requirements with independent architect, security and QA agents |
| [pr-review](skills/pr-review/SKILL.md) | Reviews another developer's PR, with an overview first and then one finding per turn |
| [pr-description](skills/pr-description/SKILL.md) | Writes a PR body for the current branch |
| [suggest-name](skills/suggest-name/SKILL.md) | Suggests better names for an identifier |
| [sam](skills/sam/SKILL.md) | My opinionated tooling and coding conventions, an ongoing collection that I update as I go |

## Install

Copy or link a skill folder into `~/.claude/skills/` for all projects, or into `.claude/skills/` of one project. Then run it as `/<name>`, for example `/pr-review <PR URL>`.


## My Principles

- **Low-level.** Simple and clear direction is more flexible than rigid directives. Overly comprehensive skills can hurt more than they help. Give the agent freedom when multiple approaches are valid.
- **Shareable.** A low-level skill stands on its own, is easy to reuse and adapt, and stays up to date. Project-specific context lives in separate files, referenced in a line or two, so it is easy to swap or update.