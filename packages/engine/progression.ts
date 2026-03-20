/**
 * @pitchborn/engine/progression
 *
 * Handles player level progression and career stage transitions.
 *
 * In V0, progression covers levels 1–20 across two career stages:
 *   - Youth (1–10): Basic systems, starter content
 *   - Semi-Pro (11–20): Full V0 feature set
 *
 * XP sources: training drills, match performance, weekly objectives (V0.2).
 * XP curve follows the Scope Lock recommendation: level N requires
 * 100 * N^1.5 total cumulative XP.
 *
 * The checkLevelUp function is called after any XP-granting action.
 * It checks if the player has crossed the threshold for the next level
 * and returns any resulting changes (new level, stage transition,
 * stamina cap increase).
 *
 * This module does NOT handle attribute XP → attribute point conversion.
 * That logic lives in the training engine or a shared utility.
 *
 * @see GDD Section 5 — Progression Design
 * @see MVP Scope Lock — V0 Engine Modules, item 3
 */

import type { LevelUpResult, CareerStage } from "@pitchborn/shared";

/**
 * Check if a player has earned enough XP to level up.
 *
 * @param currentLevel - Player's current level (1–20)
 * @param currentXp    - Player's current total XP
 * @returns LevelUpResult indicating if a level-up occurred and its effects
 *
 * TODO: Implement in V0 Sprint 1 (Week 1–2). Simple function,
 * but important to get the XP curve right for pacing.
 */
export function checkLevelUp(
  currentLevel: number,
  currentXp: number,
): LevelUpResult {
  // TODO: Implementation
  //
  // Steps:
  // 1. Look up XP threshold for (currentLevel + 1) from balance config
  // 2. If currentXp >= threshold:
  //    a. Set leveledUp = true, newLevel = currentLevel + 1
  //    b. Check if newLevel crosses a stage boundary (10→11 = Semi-Pro)
  //    c. If stage changes, include stageChange in result
  //    d. Calculate any stamina cap increase for the new level
  // 3. If currentXp < threshold: return { leveledUp: false }
  //
  // Note: This should handle multiple level-ups in one call
  // (e.g., if a big XP grant skips a level). Loop until no more
  // thresholds are crossed.

  throw new Error("Not implemented — V0 Sprint 1");
}

/**
 * Calculate the XP threshold for a given level.
 * Formula: 100 * level^1.5 (cumulative, not incremental).
 *
 * @param level - Target level
 * @returns Total cumulative XP required to reach this level
 */
export function xpThresholdForLevel(level: number): number {
  return Math.floor(100 * Math.pow(level, 1.5));
}
