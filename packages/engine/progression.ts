/**
 * Progression Engine — checkLevelUp()
 * XP curve: level N requires 100 * N^1.5 total XP.
 */

import type { LevelUpResult } from "@pitchborn/shared";

export function xpThresholdForLevel(level: number): number {
  return Math.floor(100 * Math.pow(level, 1.5));
}

export function checkLevelUp(
  currentLevel: number,
  currentXp: number,
): LevelUpResult {
  // TODO: Implementation (V0 Sprint 1)
  // 1. Look up XP threshold for currentLevel + 1
  // 2. If crossed, check for stage transition (10 -> 11 = Semi-Pro)
  // 3. Handle multiple level-ups in one call
  throw new Error("Not implemented");
}
