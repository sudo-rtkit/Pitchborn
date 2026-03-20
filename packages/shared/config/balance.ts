/**
 * @pitchborn/shared/config/balance
 *
 * All tunable balance parameters for V0.
 * This is the file the design team edits during playtesting.
 *
 * Every number here is a starting estimate. The MVP Scope Lock doc
 * explicitly states these are "game design parameters, not engineering
 * decisions" and should be defined here and tuned during playtesting.
 *
 * Categories:
 *   - XP curves (player level and attribute growth)
 *   - Drill definitions (stat mappings, costs, base XP per drill)
 *   - Starting attributes (per role)
 *   - Stamina and fatigue parameters
 *   - Match simulation weights
 *   - NPC scaling
 *   - Diminishing returns
 *
 * TODO: Lock final values before V0 coding begins. Current values are
 * placeholder estimates following the Scope Lock recommendations.
 */

import { Role, Attribute, DrillType } from "../types";

// ─── XP Curves ───────────────────────────────────────────────────────

/**
 * Player level XP thresholds.
 * Scope Lock recommends: level N requires 100 * N^1.5 total XP.
 * Stored as cumulative XP needed to reach each level.
 */
export const LEVEL_XP_THRESHOLDS: Record<number, number> = {};
// TODO: Generate with formula: Math.floor(100 * Math.pow(level, 1.5))
// Will be populated during balance lock.

/**
 * Attribute XP cost per point.
 * Scope Lock recommends: baseCost * (currentValue / 10).
 * This means early growth is fast, late growth is slow.
 */
export const ATTRIBUTE_XP_BASE_COST = 10;

// ─── Drill Definitions ───────────────────────────────────────────────

/**
 * Complete drill definitions: which attributes they train, how much
 * XP they give, and how much stamina they cost.
 *
 * Structure: { primaryAttrs (higher XP), secondaryAttrs (lower XP),
 *              baseXpPrimary, baseXpSecondary, staminaCost }
 *
 * TODO: Final values need design sign-off.
 */
export interface DrillConfig {
  name: string;
  description: string;
  primaryAttributes: Attribute[];
  secondaryAttributes: Attribute[];
  baseXpPrimary: number;
  baseXpSecondary: number;
  staminaCost: number;
}

export const DRILL_DEFINITIONS: Record<DrillType, DrillConfig> = {
  // ── Striker ──
  [DrillType.SHOOTING_PRACTICE]: {
    name: "Shooting Practice",
    description: "Work on shot accuracy and power from various angles.",
    primaryAttributes: [Attribute.SHOOTING],
    secondaryAttributes: [Attribute.COMPOSURE],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 25,
  },
  [DrillType.SPRINT_TRAINING]: {
    name: "Sprint Training",
    description: "Short-burst sprints to build acceleration and top speed.",
    primaryAttributes: [Attribute.SPEED],
    secondaryAttributes: [Attribute.AGILITY],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 30,
  },
  [DrillType.HEADING_DRILLS]: {
    name: "Heading Drills",
    description: "Aerial duels and headed shots from crosses.",
    primaryAttributes: [Attribute.HEADING],
    secondaryAttributes: [Attribute.STRENGTH],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 20,
  },

  // ── Midfielder ──
  [DrillType.PASSING_PATTERNS]: {
    name: "Passing Patterns",
    description: "Short and long passing sequences under pressure.",
    primaryAttributes: [Attribute.PASSING],
    secondaryAttributes: [Attribute.VISION],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 20,
  },
  [DrillType.TACTICAL_POSITIONING]: {
    name: "Tactical Positioning",
    description: "Off-the-ball movement and spatial awareness.",
    primaryAttributes: [Attribute.POSITIONING],
    secondaryAttributes: [Attribute.WORK_RATE],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 20,
  },
  [DrillType.ENDURANCE_RUN]: {
    name: "Endurance Run",
    description: "Long-distance stamina building for full-match fitness.",
    primaryAttributes: [Attribute.STAMINA],
    secondaryAttributes: [Attribute.SPEED],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 35,
  },

  // ── Defender ──
  [DrillType.TACKLING_DRILLS]: {
    name: "Tackling Drills",
    description: "1v1 duels and challenge timing exercises.",
    primaryAttributes: [Attribute.TACKLING],
    secondaryAttributes: [Attribute.POSITIONING],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 25,
  },
  [DrillType.STRENGTH_TRAINING]: {
    name: "Strength Training",
    description: "Gym-based physical conditioning for aerial and ground duels.",
    primaryAttributes: [Attribute.STRENGTH],
    secondaryAttributes: [Attribute.HEADING],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 30,
  },
  [DrillType.DEFENSIVE_SHAPE]: {
    name: "Defensive Shape",
    description: "Positional discipline and backline organization.",
    primaryAttributes: [Attribute.POSITIONING],
    secondaryAttributes: [Attribute.LEADERSHIP],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 15,
  },

  // ── Goalkeeper ──
  [DrillType.REFLEX_TRAINING]: {
    name: "Reflex Training",
    description: "Close-range shot-stopping and reaction drills.",
    primaryAttributes: [Attribute.REFLEXES],
    secondaryAttributes: [Attribute.HANDLING],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 25,
  },
  [DrillType.DISTRIBUTION_PRACTICE]: {
    name: "Distribution Practice",
    description: "Goal kicks, throws, and passing accuracy from the back.",
    primaryAttributes: [Attribute.DISTRIBUTION],
    secondaryAttributes: [Attribute.COMPOSURE],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 15,
  },
  [DrillType.CROSS_CLAIMING]: {
    name: "Cross Claiming",
    description: "High-ball claiming, punch clearances, and box command.",
    primaryAttributes: [Attribute.COMMAND],
    secondaryAttributes: [Attribute.POSITIONING],
    baseXpPrimary: 15,
    baseXpSecondary: 5,
    staminaCost: 20,
  },
};

// ─── Starting Attributes ─────────────────────────────────────────────

/**
 * Starting attribute values per role.
 * Primary stats for the role start higher; secondary stats start lower.
 * Caps define the maximum a role can reach without archetype (V0 ceiling).
 *
 * TODO: Exact per-attribute starting values and caps.
 * Placeholder: primary attrs start at 15/cap 85, secondary at 8/cap 60.
 */
export const DEFAULT_STARTING_VALUE_PRIMARY = 15;
export const DEFAULT_STARTING_VALUE_SECONDARY = 8;
export const DEFAULT_CAP_PRIMARY = 85;
export const DEFAULT_CAP_SECONDARY = 60;

// ─── Stamina & Fatigue ───────────────────────────────────────────────

/**
 * Stamina regeneration rate.
 * Must support 2 drills/day with ~16 hours between sessions.
 * If drills cost 20–35 stamina, player needs ~60 stamina recovered in 16h.
 * → ~3.75 stamina/hour. Round to 4.
 */
export const STAMINA_REGEN_PER_HOUR = 4;

/**
 * Fatigue decay — how much fatigue naturally reduces per day.
 * A rest day should noticeably reduce fatigue.
 */
export const FATIGUE_DECAY_PER_REST_DAY = 30;
export const FATIGUE_DECAY_PER_SLEEP = 10; // Passive overnight decay

/**
 * Fatigue thresholds.
 * At PENALTY_THRESHOLD, training XP gain is reduced.
 * At INJURY_THRESHOLD, injury probability increases significantly.
 */
export const FATIGUE_PENALTY_THRESHOLD = 60;
export const FATIGUE_INJURY_THRESHOLD = 80;

/** Base injury probability per training session (0–1). */
export const BASE_INJURY_CHANCE = 0.02;
/** Additional injury chance per fatigue point above threshold. */
export const FATIGUE_INJURY_CHANCE_PER_POINT = 0.01;

// ─── Diminishing Returns ─────────────────────────────────────────────

/**
 * Repeating the same drill type within LOOKBACK_DAYS reduces XP.
 * Each repetition multiplies XP by REPEAT_MULTIPLIER.
 * e.g., 3 consecutive Shooting Practice sessions: 100%, 70%, 49% XP.
 */
export const DIMINISHING_RETURNS_LOOKBACK_DAYS = 3;
export const DIMINISHING_RETURNS_REPEAT_MULTIPLIER = 0.7;

// ─── Match Simulation ────────────────────────────────────────────────

/**
 * Match simulation weights — how stats translate to event outcomes.
 *
 * TODO: This is the most balance-sensitive configuration. Needs dedicated
 * design work and iterative tuning. Placeholder structure below.
 *
 * Each event type has a set of relevant attributes and their weights.
 * The simulation checks these as weighted random rolls.
 */
export interface EventWeight {
  attribute: Attribute;
  weight: number; // 0–1, relative importance
}

// Placeholder: to be fully defined during implementation of match-sim.ts
export const MATCH_EVENT_WEIGHTS: Record<string, EventWeight[]> = {
  // TODO: Define per-event attribute weights
};

/**
 * Stance modifiers — how tactical stance shifts simulation probabilities.
 * Values are multipliers applied to event generation rates.
 */
export const STANCE_MODIFIERS = {
  ATTACKING: { shotChance: 1.3, concessionRisk: 1.2, fatigueRate: 1.1 },
  BALANCED: { shotChance: 1.0, concessionRisk: 1.0, fatigueRate: 1.0 },
  DEFENSIVE: { shotChance: 0.7, concessionRisk: 0.8, fatigueRate: 0.9 },
};

// ─── NPC Scaling ─────────────────────────────────────────────────────

/**
 * How opponentStrength (derived from player level) translates
 * to NPC team stat arrays.
 *
 * TODO: Define scaling formula. Placeholder:
 * NPC base stat = opponentStrength * SCALING_FACTOR + BASE_OFFSET
 */
export const NPC_STAT_BASE_OFFSET = 10;
export const NPC_STAT_SCALING_FACTOR = 2.5;
