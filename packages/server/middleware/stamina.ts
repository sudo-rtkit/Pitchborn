/**
 * Stamina Regeneration — On-Access Computation
 *
 * Per the Scope Lock doc: "Calculated on-access, not as a background
 * job. When any API call reads the player, compute elapsed time since
 * lastStaminaRegen and add stamina accordingly. Zero infrastructure needed."
 *
 * This utility is called by the player loader (used in GET /player
 * and at the start of any route that needs current player state).
 *
 * Formula:
 *   elapsedHours = (now - lastStaminaRegen) / 3600000
 *   regenAmount = floor(elapsedHours * STAMINA_REGEN_PER_HOUR)
 *   newStamina = min(100, currentStamina + regenAmount)
 *
 * If regenAmount > 0, updates the Player record and resets
 * lastStaminaRegen to now.
 *
 * @see shared/config/balance — STAMINA_REGEN_PER_HOUR
 */

// import { STAMINA_REGEN_PER_HOUR } from "@pitchborn/shared";

/**
 * Compute stamina regen for a player and return updated values.
 * Does NOT persist — the caller must save to DB.
 *
 * @param currentStamina    - Player's stored stamina value
 * @param lastStaminaRegen  - Timestamp of last regen calculation
 * @returns { newStamina, newLastRegen, changed }
 */
export function computeStaminaRegen(
  currentStamina: number,
  lastStaminaRegen: Date,
): { newStamina: number; newLastRegen: Date; changed: boolean } {
  // TODO: Implementation
  //
  // 1. Calculate elapsed milliseconds since lastStaminaRegen
  // 2. Convert to hours
  // 3. Multiply by STAMINA_REGEN_PER_HOUR, floor it
  // 4. If regen > 0, clamp newStamina to 100
  // 5. Return updated values + whether anything changed

  return {
    newStamina: currentStamina,
    newLastRegen: lastStaminaRegen,
    changed: false,
  };
}
