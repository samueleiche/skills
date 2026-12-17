import { lstatSync, readlinkSync, symlinkSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import process from 'node:process'

export function getLinkTarget(link: string): string {
  return resolve(dirname(link), readlinkSync(link))
}

/**
 * Link a folder of this repo and return if the link is in place. An existing file or folder stays.
 */
export function linkDir(dir: string, link: string): boolean {
  const name = basename(link)
  const stats = lstatSync(link, { throwIfNoEntry: false })

  if (stats?.isSymbolicLink() && getLinkTarget(link) === dir)
    return true

  if (stats) {
    console.log(`Skipped: ${name} exists and does not link to this repo`)
    return false
  }

  try {
    // 'junction' needs no admin rights on Windows and is ignored on other platforms
    symlinkSync(dir, link, 'junction')
    console.log(`Link added: ${name}`)
    return true
  }
  catch (e) {
    console.error(`Failed to link ${name}: ${e}`)
    process.exitCode = 1
    return false
  }
}
