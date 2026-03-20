/**
 * Player Routes — V0
 *
 * GET  /player  → Get the current user's player + attributes
 * POST /player  → Create a new character (role, name, appearance)
 *
 * Only 2 endpoints. A user has exactly one player (enforced by
 * unique userId FK on the Player table).
 *
 * GET /player is the most-called endpoint in the game — it powers
 * the dashboard. It must:
 *   1. Compute stamina regen since lastStaminaRegen (on-access, no cron)
 *   2. Return the player record with all attributes
 *   3. Include derived data: career stage, next level XP threshold
 *
 * POST /player handles character creation:
 *   1. Validate role, name, appearance
 *   2. Create Player record
 *   3. Create PlayerAttribute rows for the role's attribute set
 *      (starting values and caps from balance config)
 *   4. Return the new player
 *
 * @see MVP Scope Lock — V0 API Routes
 * @see shared/constants — ROLE_ATTRIBUTES for per-role attribute lists
 * @see shared/config/balance — Starting attribute values and caps
 */

import { Router } from "express";

export const playerRouter = Router();

// GET /player
playerRouter.get("/", async (req, res) => {
  // TODO: Require auth (session middleware)
  // TODO: Find player by session userId (include attributes)
  // TODO: Compute stamina regen on-access:
  //       elapsed = now - lastStaminaRegen
  //       regenAmount = elapsed_hours * STAMINA_REGEN_PER_HOUR
  //       newStamina = min(100, stamina + regenAmount)
  //       Update lastStaminaRegen if changed
  // TODO: Return player + attributes + derived career stage
  res.status(501).json({ error: "Not implemented" });
});

// POST /player
playerRouter.post("/", async (req, res) => {
  // TODO: Require auth (session middleware)
  // TODO: Check user doesn't already have a player
  // TODO: Validate request body with Zod (CreatePlayerRequest)
  // TODO: Create Player record
  // TODO: Create PlayerAttribute rows:
  //       - Look up ROLE_ATTRIBUTES[role] for which attributes this role uses
  //       - Set starting values and caps from balance config
  //         (primary role attrs get higher start/cap than secondary)
  // TODO: Return the new player + attributes
  res.status(501).json({ error: "Not implemented" });
});
