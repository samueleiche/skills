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

### Ethos

Models continually improve: there is no falling behind. Crafting elaborate prompts is a waste of time.

Think ahead: prepare yourself for a world where there is no model picker and no effort slider.

Learn the basics: stop chasing tricks and guesses. Become a versatile artist with the ability to work in any style.

### Skills

Skills are for what the agent cannot find out by itself: aligning the goal and decisions, defining boundaries, verifying outcomes, managing context and communicating with the user. Outside these, the agent is free to work the way it finds most efficient.

Context is the agent's biggest weakness.

Overly comprehensive prompts can hurt more than they help.

Give the agent freedom when multiple approaches are valid and the task tolerates variation.

For me, a good skill is:

- **Low-level.** Simple and clear direction is more flexible than rigid directives.

- **Modular.** It stands on its own and is reusable and adaptable. Project-specific context lives in separate files that the skill knows to look for.

New skills follow [skill-style](skills/sam/references/skill-style.md).
