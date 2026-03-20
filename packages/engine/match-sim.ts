/**
 * @pitchborn/engine/match-sim
 *
 * The match simulation engine generates a full match result from inputs.
 * Matches are NOT played in real-time — they are resolved server-side
 * as stat-driven weighted random simulations. The match report is the
 * player's "match experience."
 *
 * V0 scope: player vs. NPC team (solo match).
 * - Player's actual attributes are used
 * - NPC team stats are generated from opponentStrength
 * - Pre-match stance (Attacking/Balanced/Defensive) modifies probabilities
 *
 * The simulation walks through 90 minutes of game time, generating
 * events (shots, goals, tackles, saves, fouls) based on weighted
 * probability checks against the relevant attributes.
 *
 * Output: MatchSimResult containing:
 *   - Final score
 *   - Minute-by-minute event list (the match report narrative)
 *   - Aggregated stats (shots, passes, tackles, etc.)
 *   - Player performance rating (1.0–10.0)
 *   - XP earned from the match
 *   - Fatigue gained
 *
 * This is the most balance-sensitive module. Match event weights
 * (which stats matter for which events) live in the balance config
 * and will be tuned extensively during playtesting.
 *
 * Key design constraint: the match report must be engaging to read.
 * The Scope Lock doc says "the report IS the match experience."
 * Event text generation should be varied and role-aware.
 *
 * @see GDD Section 6 — Match Design
 * @see MVP Scope Lock — V0 Engine Modules, item 2
 */

import type {
  PlayerAttribute,
  Stance,
  MatchSimResult,
} from "@pitchborn/shared";

/**
 * Simulate a full match and produce the report.
 *
 * @param playerAttributes  - The player's current attribute values
 * @param opponentStrength  - NPC difficulty rating (scales with player level)
 * @param stance            - Pre-match tactical choice
 * @param playerForm        - Player's current form modifier (0–100)
 * @returns MatchSimResult with score, events, rating, XP, fatigue
 *
 * TODO: Implement in V0 Sprint 2 (Week 3). Build after training
 * engine is working so the full train→match loop can be tested.
 */
export function simulateMatch(
  playerAttributes: PlayerAttribute[],
  opponentStrength: number,
  stance: Stance,
  playerForm: number,
): MatchSimResult {
  // TODO: Implementation
  //
  // Steps:
  // 1. Generate NPC team stats from opponentStrength (see balance config)
  // 2. Apply stance modifiers to event generation rates
  // 3. Apply form modifier as a global probability shift
  // 4. Simulate 90 minutes in intervals (e.g., every 3–5 minutes):
  //    a. Roll for event type (shot, tackle, pass, foul, nothing)
  //    b. Determine which side initiates
  //    c. Resolve event outcome via weighted stat check
  //    d. Generate event text (role-aware, varied phrasing)
  //    e. Track running score, stats, and fatigue
  // 5. Calculate final player rating from involvement and outcomes
  // 6. Calculate XP earned (base + performance bonus)
  // 7. Package into MatchSimResult

  throw new Error("Not implemented — V0 Sprint 2");
}
