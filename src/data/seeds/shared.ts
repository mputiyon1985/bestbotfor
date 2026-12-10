import type { AffiliateSeed, ToolSeed } from '@/lib/catalog-types'

/** Review and scout dates referenced by catalog entries. */
export const REVIEWED = '2026-10-15'
export const SCOUTED_2026_10_22 = '2026-10-22'
export const FRESHNESS_2026_10_22 = '2026-10-22'
export const FRESHNESS_2026_10_26 = '2026-10-26'
export const SCOUTED_2026_10_24 = '2026-10-24'
export const SCOUTED_2026_10_25 = '2026-10-25'
export const SCOUTED_2026_10_26 = '2026-10-26'
export const SCOUTED_2026_10_30 = '2026-10-30'
export const SCOUTED_2026_11_03 = '2026-11-03'
export const SCOUTED_2026_11_04 = '2026-11-04'
export const SCOUTED_2026_11_05 = '2026-11-05'
export const SCOUTED_2026_11_06 = '2026-11-06'
export const SCOUTED_2026_11_07 = '2026-11-07'
export const SCOUTED_2026_11_08 = '2026-11-08'
export const FRESHNESS_2026_11_09 = '2026-11-09'
export const SCOUTED_2026_11_09 = '2026-11-09'
export const SCOUTED_2026_11_10 = '2026-11-10'
export const SCOUTED_2026_11_11 = '2026-11-11'
export const SCOUTED_2026_11_12 = '2026-11-12'
export const SCOUTED_2026_11_13 = '2026-11-13'
export const SCOUTED_2026_11_14 = '2026-11-14'
export const SCOUTED_2026_11_15 = '2026-11-15'
export const SCOUTED_2026_11_16 = '2026-11-16'
export const SCOUTED_2026_11_17 = '2026-11-17'
export const SCOUTED_2026_11_18 = '2026-11-18'
export const SCOUTED_2026_11_21 = '2026-11-21'
export const SCOUTED_2026_11_22 = '2026-11-22'
export const SCOUTED_2026_11_30 = '2026-11-30'
export const SCOUTED_2026_12_01 = '2026-12-01'
export const SCOUTED_2026_12_05 = '2026-12-05'
export const FRESHNESS_2026_11_16 = '2026-11-16'
export const BACKLOG_BATCH_02 = '2026-10-25'
export const BACKLOG_BATCH_03 = '2026-10-25'

export const none: AffiliateSeed = {
  hasProgram: false,
  network: null,
  sourceUrl: null,
  status: 'none',
  commissionNote: null,
}

/** Identity helper so each catalog entry is type-checked as a ToolSeed. */
export function tool(entry: ToolSeed): ToolSeed {
  return entry
}
