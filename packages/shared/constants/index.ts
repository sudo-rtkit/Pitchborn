/**
 * @pitchborn/engine
 *
 * Pure game logic — no database, no HTTP, no side effects.
 * These modules take data in and return results out.
 * The server calls them; they never call the server.
 *
 * V0 modules:
 *   training.ts     — resolveDrill(): stat XP, stamina, fatigue, injury
 *   match-sim.ts    — simulateMatch(): full match report from stats
 *   progression.ts  — checkLevelUp(): XP thresholds, stage transitions
 */

export { resolveDrill } from "./training";
export { simulateMatch } from "./match-sim";
export { checkLevelUp } from "./progression";
