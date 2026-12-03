import { existsSync, lstatSync, mkdirSync, readdirSync, readlinkSync, symlinkSync, unlinkSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'
import process from 'node:process'

const root = join(import.meta.dirname, '..')
const skillsDir = join(root, 'skills')

function expandHome(path) {
  return path.replace(/^~(?=$|[/\\])/, homedir())
}

function getTargetDir(arg) {
  return arg
    ? resolve(expandHome(arg))
    : join(homedir(), '.claude', 'skills')
}

function getSkillNames() {
  return readdirSync(skillsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(skillsDir, entry.name, 'SKILL.md')))
    .map(entry => entry.name)
}

function isInsideDir(dir, path) {
  const pathFromDir = relative(dir, path)
  return pathFromDir !== '' && !pathFromDir.startsWith('..') && !isAbsolute(pathFromDir)
}

function isStaleLink(link) {
  const target = resolve(dirname(link), readlinkSync(link))
  return isInsideDir(skillsDir, target) && !existsSync(target)
}

/**
 * Remove links to skills that no longer exist in this repo. Other links and folders stay.
 */
function removeStaleLinks(targetDir) {
  for (const entry of readdirSync(targetDir, { withFileTypes: true })) {
    const link = join(targetDir, entry.name)
    if (!entry.isSymbolicLink() || !isStaleLink(link))
      continue

    try {
      unlinkSync(link)
      console.log(`Removed: ${entry.name}`)
    }
    catch (e) {
      console.error(`Failed to remove ${entry.name}: ${e}`)
      process.exitCode = 1
    }
  }
}

function linkSkills(targetDir) {
  for (const name of getSkillNames()) {
    const link = join(targetDir, name)
    if (lstatSync(link, { throwIfNoEntry: false })) {
      console.log(`Skipped: ${name} already exists`)
      continue
    }

    try {
      // 'junction' needs no admin rights on Windows and is ignored on other platforms
      symlinkSync(join(skillsDir, name), link, 'junction')
      console.log(`Linked: ${name}`)
    }
    catch (e) {
      console.error(`Failed to link ${name}: ${e}`)
      process.exitCode = 1
    }
  }
}

function run() {
  const targetDir = getTargetDir(process.argv[2])
  mkdirSync(targetDir, { recursive: true })
  removeStaleLinks(targetDir)
  linkSkills(targetDir)
}

run()
