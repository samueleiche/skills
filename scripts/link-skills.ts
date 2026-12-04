import { existsSync, lstatSync, mkdirSync, readdirSync, readlinkSync, symlinkSync, unlinkSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'
import process from 'node:process'

const root = join(import.meta.dirname, '..')
const skillsDir = join(root, 'skills')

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

function getLinkTarget(link: string): string {
  return resolve(dirname(link), readlinkSync(link))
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
  let linkedCount = 0

  for (const name of getSkillNames()) {
    const link = join(targetDir, name)
    const skillDir = join(skillsDir, name)
    const stats = lstatSync(link, { throwIfNoEntry: false })

    if (stats?.isSymbolicLink() && getLinkTarget(link) === skillDir) {
      linkedCount++
      continue
    }

    if (stats) {
      console.log(`Skipped: ${name} exists and does not link to this repo`)
      continue
    }

    try {
      // 'junction' needs no admin rights on Windows and is ignored on other platforms
      symlinkSync(skillDir, link, 'junction')
      linkedCount++
      console.log(`Link added: ${name}`)
    }
    catch (e) {
      console.error(`Failed to link ${name}: ${e}`)
      process.exitCode = 1
    }
  }

  console.log(`Linked count: ${linkedCount}`)
}

function run(): void {
  const targetDir = getTargetDir(process.argv[2])
  mkdirSync(targetDir, { recursive: true })
  removeStaleLinks(targetDir)
  linkSkills(targetDir)
}

run()
