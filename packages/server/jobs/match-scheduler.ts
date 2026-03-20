/**
 * Match Scheduling Job — V0
 *
 * Two-phase weekly job (or manual trigger during development):
 *
 * Phase 1: scheduleMatches()
 *   - Runs once per week (e.g., Monday)
 *   - Finds all players without a pending match
 *   - Creates a Match record for each:
 *     - Picks a random NPC team name
 *     - Sets opponentStrength based on player level
 *     - Sets scheduledAt to the upcoming match day
 *   - Default stance is BALANCED (player can change before match time)
 *
 * Phase 2: resolveMatches()
 *   - Runs at the scheduled match time (e.g., Saturday)
 *   - Finds all matches where scheduledAt <= now and playedAt is null
 *   - For each match:
 *     1. Load the player's current attributes
 *     2. Call simulateMatch() from @pitchborn/engine
 *     3. Update Match record with results (score, report, rating, XP)
 *     4. Update Player record (add XP, add fatigue, update form)
 *     5. Check for level-up via checkLevelUp()
 *
 * In V0 dev, both phases can be triggered manually via internal endpoints.
 * In production, use node-cron or an external scheduler.
 *
 * @see MVP Scope Lock — V0 Scheduled Jobs
 * @see engine/match-sim.ts — simulateMatch()
 * @see engine/progression.ts — checkLevelUp()
 * @see shared/constants — NPC_TEAM_NAMES
 */

// import { simulateMatch, checkLevelUp } from "@pitchborn/engine";
// import { NPC_TEAM_NAMES } from "@pitchborn/shared";

/**
 * Create pending matches for all players who don't have one.
 * Called weekly (Phase 1).
 */
export async function scheduleMatches(): Promise<void> {
  // TODO: Implementation
  //
  // 1. Query all players who have no Match with playedAt = null
  // 2. For each player:
  //    a. Pick random NPC team name from NPC_TEAM_NAMES
  //    b. Calculate opponentStrength from player.level
  //       (see NPC_STAT_SCALING_FACTOR in balance config)
  //    c. Create Match record:
  //       - playerId, opponentName, opponentStrength
  //       - stance: BALANCED (default)
  //       - scheduledAt: next match day
  //       - playerScore, opponentScore, report, playedAt: null

  console.log("[job] scheduleMatches — not implemented");
}

/**
 * Simulate all matches that are due.
 * Called at match time (Phase 2).
 */
export async function resolveMatches(): Promise<void> {
  // TODO: Implementation
  //
  // 1. Query all matches where scheduledAt <= now AND playedAt is null
  // 2. For each match:
  //    a. Load player with attributes
  //    b. Call simulateMatch(attributes, opponentStrength, stance, form)
  //    c. Update match with results (score, report, rating, xpEarned)
  //    d. Update player: add xpEarned to xp, add fatigue, update form
  //    e. Call checkLevelUp(player.level, player.xp)
  //    f. If leveled up, update player level
  // 3. All updates in a transaction per match

  console.log("[job] resolveMatches — not implemented");
}
