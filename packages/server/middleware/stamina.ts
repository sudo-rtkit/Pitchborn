import { STAMINA_REGEN_PER_HOUR } from "@pitchborn/shared";

export function computeStaminaRegen(
  currentStamina: number,
  lastStaminaRegen: Date,
): { newStamina: number; newLastRegen: Date; changed: boolean } {
  const now = new Date();
  const elapsedMs = now.getTime() - lastStaminaRegen.getTime();
  const elapsedHours = elapsedMs / (1000 * 60 * 60);
  const regenAmount = Math.floor(elapsedHours * STAMINA_REGEN_PER_HOUR);

  if (regenAmount <= 0 || currentStamina >= 100) {
    return { newStamina: currentStamina, newLastRegen: lastStaminaRegen, changed: false };
  }

  return {
    newStamina: Math.min(100, currentStamina + regenAmount),
    newLastRegen: now,
    changed: true,
  };
}
