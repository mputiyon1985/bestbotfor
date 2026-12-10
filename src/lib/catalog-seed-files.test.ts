import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { toolSeeds } from '@/data/catalog'

const dataDir = join(process.cwd(), 'src/data')
const barrel = readFileSync(join(dataDir, 'catalog.ts'), 'utf8')
const batchFiles = readdirSync(join(dataDir, 'seeds/tools')).filter((file) => file.endsWith('.ts'))

describe('catalog seed files', () => {
  it('imports and spreads every tool batch file exactly once', () => {
    expect(batchFiles.length).toBeGreaterThan(0)
    for (const file of batchFiles) {
      const source = readFileSync(join(dataDir, 'seeds/tools', file), 'utf8')
      const exported = source.match(/^export const (\w+): ToolSeed\[\] = \[/m)?.[1]
      expect(exported, `${file} exports one ToolSeed[]`).toBeTruthy()
      expect(barrel, `catalog.ts imports ${file}`).toContain(`from './seeds/tools/${file.replace(/\.ts$/, '')}'`)
      expect(barrel.split(`...${exported},`).length - 1, `catalog.ts spreads ${exported} once`).toBe(1)
    }
  })

  it('keeps tool slugs unique across batch files', () => {
    const slugs = toolSeeds.map((tool) => tool.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })
})
