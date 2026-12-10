import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const DATA_DIR = join(process.cwd(), 'src/data')

/**
 * Catalog source files in the order the old single-file catalog.ts used:
 * shared dates and helpers, tasks, the barrel, each tool batch in catalog
 * order, then compare pairs and retired fits. Tool batch order is read from
 * the barrel's imports, so a new scout file is picked up without editing this.
 */
export function catalogSourceFiles(): string[] {
  const barrel = readFileSync(join(DATA_DIR, 'catalog.ts'), 'utf8')
  const toolFiles = [...barrel.matchAll(/from '\.\/(seeds\/tools\/[\w-]+)'/g)].map((m) => `src/data/${m[1]}.ts`)
  return [
    'src/data/seeds/shared.ts',
    'src/data/seeds/tasks.ts',
    'src/data/catalog.ts',
    ...toolFiles,
    'src/data/seeds/compare-pairs.ts',
    'src/data/seeds/retired-fits.ts',
  ]
}

/** The full catalog source as one string, for tests that check comments, links or wording. */
export function readCatalogSource(): string {
  return catalogSourceFiles()
    .map((file) => readFileSync(join(process.cwd(), file), 'utf8'))
    .join('\n')
}
