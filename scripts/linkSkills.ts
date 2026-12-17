import { existsSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs'
import { homedir } from 'node:os'
import { isAbsolute, join, relative, resolve } from 'node:path'
import process from 'node:process'
import { getLinkTarget, linkDir } from './linkDir.ts'

const skillsDir = join(import.meta.dirname, '..', 'skills')

function expandHome(path: string): string {
  return path.replace(/^~(?=$|[/\\])/, homedir())
}

function getTargetDir(arg?: string): string {
  return arg
    ? resolve(expandHome(arg))
    : join(homedir(), '.claude', 'skills')
}

function getSkillNames(): string[] {
  return readdirSync(skillsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(skillsDir, entry.name, 'SKILL.md')))
    .map(entry => entry.name)
}

function isInsideDir(dir: string, path: string): boolean {
  const pathFromDir = relative(dir, path)
  return pathFromDir !== '' && !pathFromDir.startsWith('..') && !isAbsolute(pathFromDir)
}

function isStaleLink(link: string): boolean {
  const target = getLinkTarget(link)
  return isInsideDir(skillsDir, target) && !existsSync(target)
}

/**
 * Remove links to skills that no longer exist in this repo. Other links and folders stay.
 */
function removeStaleLinks(targetDir: string): void {
  for (const entry of readdirSync(targetDir, { withFileTypes: true })) {
    const link = join(targetDir, entry.name)
    if (!entry.isSymbolicLink() || !isStaleLink(link))
      continue

    try {
      unlinkSync(link)
      console.log(`Link removed: ${entry.name}`)
    }
    catch (e) {
      console.error(`Failed to remove ${entry.name}: ${e}`)
      process.exitCode = 1
    }
  }
}

function linkSkills(targetDir: string): void {
  mkdirSync(targetDir, { recursive: true })
  removeStaleLinks(targetDir)

  const linkedNames = getSkillNames().filter(name => linkDir(join(skillsDir, name), join(targetDir, name)))
  console.log(`Linked skills: ${linkedNames.length}`)
}

linkSkills(getTargetDir(process.argv[2]))
