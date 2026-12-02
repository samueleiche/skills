# Sam's Skills

A collection of Agent Skills, generated or handcrafted, that reflect my experience and preferences. Experimental, unpolished and not fully tested.

[`skills/sam`](skills/sam/SKILL.md) holds my opinionated tooling and coding conventions, an ongoing collection that I update as I go.

## Install

Copy or link a skill folder into `~/.claude/skills/` for all projects, or into `.claude/skills/` of one project. Then run it as `/<name>`, for example `/pr-review <PR URL>`.


## My Principles

- **Low-level.** Simple and clear direction is more flexible than rigid directives. Overly comprehensive skills can hurt more than they help. Give the agent freedom when multiple approaches are valid.
- **Shareable.** A low-level skill stands on its own, is easy to reuse and adapt, and stays up to date. Project-specific context lives in separate files, referenced in a line or two, so it is easy to swap or update.