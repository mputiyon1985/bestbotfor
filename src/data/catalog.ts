/**
 * The tool catalog, assembled in display order from src/data/seeds/.
 *
 * Each bot scout batch lives in its own file under seeds/tools/. To add a
 * batch, create seeds/tools/scout-YYYY-MM-DD.ts and append it below.
 */
import type { ToolSeed } from '@/lib/catalog-types'
import { musicSeoToolSeeds } from './music-seo'
import { editorialToolSeeds } from './seeds/tools/editorial'
import { scouted20261022ToolSeeds } from './seeds/tools/scout-2026-10-22'
import { scouted20261024ToolSeeds } from './seeds/tools/scout-2026-10-24'
import { scouted20261025ToolSeeds } from './seeds/tools/scout-2026-10-25'
import { scouted20261026ToolSeeds } from './seeds/tools/scout-2026-10-26'
import { scouted20261030ToolSeeds } from './seeds/tools/scout-2026-10-30'
import { scouted20261103ToolSeeds } from './seeds/tools/scout-2026-11-03'
import { scouted20261104ToolSeeds } from './seeds/tools/scout-2026-11-04'
import { scouted20261105ToolSeeds } from './seeds/tools/scout-2026-11-05'
import { scouted20261106ToolSeeds } from './seeds/tools/scout-2026-11-06'
import { scouted20261107ToolSeeds } from './seeds/tools/scout-2026-11-07'
import { scouted20261108ToolSeeds } from './seeds/tools/scout-2026-11-08'
import { scouted20261109ToolSeeds } from './seeds/tools/scout-2026-11-09'
import { scouted20261110ToolSeeds } from './seeds/tools/scout-2026-11-10'
import { scouted20261111ToolSeeds } from './seeds/tools/scout-2026-11-11'
import { scouted20261112ToolSeeds } from './seeds/tools/scout-2026-11-12'
import { scouted20261113ToolSeeds } from './seeds/tools/scout-2026-11-13'
import { scouted20261114ToolSeeds } from './seeds/tools/scout-2026-11-14'
import { scouted20261115ToolSeeds } from './seeds/tools/scout-2026-11-15'
import { scouted20261116ToolSeeds } from './seeds/tools/scout-2026-11-16'
import { scouted20261117ToolSeeds } from './seeds/tools/scout-2026-11-17'
import { scouted20261118ToolSeeds } from './seeds/tools/scout-2026-11-18'
import { scouted20261121ToolSeeds } from './seeds/tools/scout-2026-11-21'
import { scouted20261122ToolSeeds } from './seeds/tools/scout-2026-11-22'
import { scouted20261130AToolSeeds } from './seeds/tools/scout-2026-11-30-a'
import { scouted20261130BToolSeeds } from './seeds/tools/scout-2026-11-30-b'
import { scouted20261201ToolSeeds } from './seeds/tools/scout-2026-12-01'
import { scouted20261205ToolSeeds } from './seeds/tools/scout-2026-12-05'

export { taskSeeds } from './seeds/tasks'
export { comparePairSeeds } from './seeds/compare-pairs'
export { retiredFitSeeds } from './seeds/retired-fits'

export const toolSeeds: ToolSeed[] = [
  ...editorialToolSeeds,
  ...scouted20261022ToolSeeds,
  ...scouted20261024ToolSeeds,
  ...scouted20261025ToolSeeds,
  ...musicSeoToolSeeds,
  ...scouted20261026ToolSeeds,
  ...scouted20261030ToolSeeds,
  ...scouted20261103ToolSeeds,
  ...scouted20261104ToolSeeds,
  ...scouted20261105ToolSeeds,
  ...scouted20261106ToolSeeds,
  ...scouted20261107ToolSeeds,
  ...scouted20261108ToolSeeds,
  ...scouted20261109ToolSeeds,
  ...scouted20261110ToolSeeds,
  ...scouted20261111ToolSeeds,
  ...scouted20261112ToolSeeds,
  ...scouted20261113ToolSeeds,
  ...scouted20261114ToolSeeds,
  ...scouted20261115ToolSeeds,
  ...scouted20261116ToolSeeds,
  ...scouted20261117ToolSeeds,
  ...scouted20261118ToolSeeds,
  ...scouted20261121ToolSeeds,
  ...scouted20261122ToolSeeds,
  ...scouted20261130AToolSeeds,
  ...scouted20261130BToolSeeds,
  ...scouted20261201ToolSeeds,
  ...scouted20261205ToolSeeds,
]
