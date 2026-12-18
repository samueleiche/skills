# Sam's Skills

A collection of Agent Skills, generated or handcrafted, that reflect my experience and preferences. Experimental, unpolished and not fully tested.

## Skills

### Engineering

For work on a codebase.

| Skill | What it does |
|-------|--------------|
| [align-plan](skills/align-plan/SKILL.md) | Aligns on a plan before work starts |
| [track-status](skills/track-status/SKILL.md) | Keeps a plan and a status file that any session can continue from |
| [show-status](skills/show-status/SKILL.md) | Reports where the work stands |
| [align-struct](skills/align-struct/SKILL.md) | Reviews the structure of a feature against its goal |
| [suggest-name](skills/suggest-name/SKILL.md) | Suggests better names for variables, functions and files |
| [blind-review](skills/blind-review/SKILL.md) | Reviews a diff with independent agents |
| [slice-commits](skills/slice-commits/SKILL.md) | Slices the working tree into structured commits |
| [pr-description](skills/pr-description/SKILL.md) | Writes a PR body |
| [pr-review](skills/pr-review/SKILL.md) | Reviews another developer's PR |
| [sam](skills/sam/SKILL.md) | My coding and skill conventions, updated as I go |

### Productivity

For any work, with or without code.

| Skill | What it does |
|-------|--------------|
| [brainstorm](skills/brainstorm/SKILL.md) | Brainstorms ideas in rounds that learn from your verdicts |
| [better-prompt](skills/better-prompt/SKILL.md) | Turns a vague request into a clear prompt |
| [wait-what](skills/wait-what/SKILL.md) | Restates a confusing message in plain words |
| [reframe](skills/reframe/SKILL.md) | Teaches the expert words for what you are building |

## Rules

Claude loads these in every session, for all projects.

| File | What it covers |
|------|----------------|
| [writing-style](rules/writing-style.md) | How Claude writes replies, docs, comments and text for others |

## Install

Link all skills:

```bash
npm run link-skills                                   # for all projects, into ~/.claude/skills
npm run link-skills -- ~/my-project/.claude/skills    # for one project
```

Link the rules for all projects, into `~/.claude/rules/sam`:

```bash
npm run link-rules
```

The links point to this repo, so a `git pull` updates the skills and the rules. Run `link-skills` again after a skill is added, renamed or removed.

## Use

Type `/` and the name of the skill in Claude Code:

```
/pr-review <PR URL>
```

Claude also starts most skills by itself when your request matches the description.

## My Principles

- **Low-level.** Simple and clear direction is more flexible than rigid directives. Overly comprehensive skills can hurt more than they help. Give the agent freedom when multiple approaches are valid.
- **Shareable.** A low-level skill stands on its own, is easy to reuse and adapt, and stays up to date. Project-specific context lives in separate files, referenced in a line or two, so it is easy to swap or update.

New skills follow [skill-style](skills/sam/references/skill-style.md).
