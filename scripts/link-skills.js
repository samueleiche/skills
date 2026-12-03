// Links each skill of this repo into a skills folder, ~/.claude/skills by default.
// Usage: npm run link-skills [-- destination]
import { existsSync, lstatSync, mkdirSync, readdirSync, symlinkSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const sourceDir = join(import.meta.dirname, '..', 'skills')
const targetDir = process.argv[2]
  ? resolve(expandHome(process.argv[2]))
  : join(homedir(), '.claude', 'skills')

mkdirSync(targetDir, { recursive: true })

for (const name of getSkillNames(sourceDir)) {
  const link = join(targetDir, name)
  if (lstatSync(link, { throwIfNoEntry: false })) {
    console.log(`skipped ${name}, it already exists`)
    continue
  }

  try {
    // 'junction' needs no admin rights on Windows and is ignored on other platforms
    symlinkSync(join(sourceDir, name), link, 'junction')
    console.log(`linked ${name}`)
  } catch (error) {
    console.error(`failed ${name}: ${error.message}`)
    process.exitCode = 1
  }
}

function getSkillNames(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(dir, entry.name, 'SKILL.md')))
    .map((entry) => entry.name)
}

function expandHome(path) {
  return path.replace(/^~(?=$|[/\\])/, homedir())
}
