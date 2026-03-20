/**
 * Training Engine — resolveDrill()
 * Pure function. Takes state in, returns DrillResult out.
 * The server persists the returned changes.
 */

import type { DrillType, DrillResult, PlayerAttribute, TrainingLog } from "@pitchborn/shared";

export function resolveDrill(
  currentAttributes: PlayerAttribute[],
  drill: DrillType,
  currentStamina: number,
  currentFatigue: number,
  recentDrills: TrainingLog[],
): DrillResult {
  // TODO: Implementation (V0 Sprint 1)
  // 1. Look up drill config from DRILL_DEFINITIONS
  // 2. Check stamina >= staminaCost
  // 3. Count recent same-drill uses for diminishing returns
  // 4. Calculate fatigue penalty if above threshold
  // 5. Compute XP for primary + secondary attributes
  // 6. Roll injury check
  // 7. Return DrillResult
  throw new Error("Not implemented");
}
