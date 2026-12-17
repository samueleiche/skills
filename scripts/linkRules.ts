import { mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { linkDir } from './linkDir.ts'

const sourceDir = join(import.meta.dirname, '..', 'rules')
const rulesDir = join(homedir(), '.claude', 'rules')

function linkRules(): void {
  mkdirSync(rulesDir, { recursive: true })

  const link = join(rulesDir, 'sam')
  if (linkDir(sourceDir, link))
    console.log(`Linked rules: ${link}`)
}

linkRules()
