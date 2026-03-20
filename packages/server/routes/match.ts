/**
 * Match Routes — V0
 *
 * GET  /match/current     → Get pending or most recent match
 * POST /match/set-tactics → Set stance for a pending match
 * GET  /match/:id/report  → Get a completed match's full report
 *
 * Matches in V0 are solo: player vs. a generated NPC team.
 * They are auto-scheduled (1 per week) and auto-simulated at the
 * scheduled time. The player's only input is the pre-match stance.
 *
 * GET /match/current is the main entry point. It returns either:
 *   - A PENDING match (scheduled, not yet simulated) with countdown
 *   - The most recently COMPLETED match with results summary
 *   - null if no matches exist yet (new player)
 *
 * POST /match/set-tactics allows the player to choose Attacking,
 * Balanced, or Defensive stance before the match is simulated.
 * This is the player's primary influence on match outcomes.
 *
 * GET /match/:id/report returns the full MatchReport JSON for any
 * completed match. This is the match "experience" — it must be
 * engaging to read (the Scope Lock doc emphasizes this).
 *
 * Match lifecycle:
 *   1. Weekly job creates Match record (SCHEDULED, report=null)
 *   2. Player sets tactics (optional, defaults to BALANCED)
 *   3. At scheduled time, job calls simulateMatch() from engine
 *   4. Match record updated with score, rating, report, XP
 *   5. Player XP and fatigue updated from match results
 *
 * @see MVP Scope Lock — V0 Engine Modules, item 2
 * @see engine/match-sim.ts — simulateMatch()
 */

import { Router } from "express";

export const matchRouter = Router();

// GET /match/current
matchRouter.get("/current", async (req, res) => {
  // TODO: Require auth
  // TODO: Find player's most recent match (by scheduledAt DESC)
  // TODO: If match exists and playedAt is null → pending match
  //       Return: match details, opponent info, current stance, countdown
  // TODO: If match exists and playedAt is set → completed match
  //       Return: score, rating, xpEarned, summary (not full report)
  // TODO: If no match → return null (new player, first match not yet scheduled)
  res.status(501).json({ error: "Not implemented" });
});

// POST /match/set-tactics
matchRouter.post("/set-tactics", async (req, res) => {
  // TODO: Require auth
  // TODO: Validate stance from request body (Zod + SetTacticsRequest)
  // TODO: Find player's pending match (playedAt is null)
  // TODO: If no pending match → 400 error
  // TODO: Update match stance
  // TODO: Return updated match
  res.status(501).json({ error: "Not implemented" });
});

// GET /match/:id/report
matchRouter.get("/:id/report", async (req, res) => {
  // TODO: Require auth
  // TODO: Find match by ID, verify it belongs to the current player
  // TODO: If match not simulated yet → 400 (no report available)
  // TODO: Return full MatchReport JSON
  res.status(501).json({ error: "Not implemented" });
});
