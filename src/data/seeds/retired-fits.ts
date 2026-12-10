/**
 * Tool/task fits removed from the catalog. The seed only upserts tool_tasks,
 * so it deletes these exact pairs (safe to run more than once). Same idea as
 * drizzle/0004_retire_quiz_fits.sql, without a migration.
 */
export const retiredFitSeeds: ReadonlyArray<readonly [tool: string, task: string]> = [
  // Forge, Oct 18, 2026: Resemble AI is now deepfake detection and watermarking, with no included TTS usage.
  ['resemble-ai', 'voice'],
  // James, Dec 1, 2026: the #223 Make a video fit of 76 had no rubric, so the score and the pick are removed.
  ['burncaps', 'video'],
]
