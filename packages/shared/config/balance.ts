/**
 * Balance Config — All tunable parameters for V0.
 * This file gets edited during playtesting. Every number is a starting estimate.
 */

import { Role, Attribute, DrillType } from "../types";

// ─── XP Curves ───────────────────────────────────────────────────────

/** Attribute XP cost per point. baseCost * (currentValue / 10). */
export const ATTRIBUTE_XP_BASE_COST = 10;

// ─── Drill Definitions ───────────────────────────────────────────────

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
  [DrillType.SHOOTING_PRACTICE]: {
    name: "Shooting Practice",
    description: "Work on shot accuracy and power from various angles.",
    primaryAttributes: [Attribute.SHOOTING],
    secondaryAttributes: [Attribute.COMPOSURE],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 25,
  },
  [DrillType.SPRINT_TRAINING]: {
    name: "Sprint Training",
    description: "Short-burst sprints to build acceleration and top speed.",
    primaryAttributes: [Attribute.SPEED],
    secondaryAttributes: [Attribute.AGILITY],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 30,
  },
  [DrillType.HEADING_DRILLS]: {
    name: "Heading Drills",
    description: "Aerial duels and headed shots from crosses.",
    primaryAttributes: [Attribute.HEADING],
    secondaryAttributes: [Attribute.STRENGTH],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 20,
  },
  [DrillType.PASSING_PATTERNS]: {
    name: "Passing Patterns",
    description: "Short and long passing sequences under pressure.",
    primaryAttributes: [Attribute.PASSING],
    secondaryAttributes: [Attribute.VISION],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 20,
  },
  [DrillType.TACTICAL_POSITIONING]: {
    name: "Tactical Positioning",
    description: "Off-the-ball movement and spatial awareness.",
    primaryAttributes: [Attribute.POSITIONING],
    secondaryAttributes: [Attribute.WORK_RATE],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 20,
  },
  [DrillType.ENDURANCE_RUN]: {
    name: "Endurance Run",
    description: "Long-distance stamina building for full-match fitness.",
    primaryAttributes: [Attribute.STAMINA],
    secondaryAttributes: [Attribute.SPEED],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 35,
  },
  [DrillType.TACKLING_DRILLS]: {
    name: "Tackling Drills",
    description: "1v1 duels and challenge timing exercises.",
    primaryAttributes: [Attribute.TACKLING],
    secondaryAttributes: [Attribute.POSITIONING],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 25,
  },
  [DrillType.STRENGTH_TRAINING]: {
    name: "Strength Training",
    description: "Gym-based physical conditioning for aerial and ground duels.",
    primaryAttributes: [Attribute.STRENGTH],
    secondaryAttributes: [Attribute.HEADING],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 30,
  },
  [DrillType.DEFENSIVE_SHAPE]: {
    name: "Defensive Shape",
    description: "Positional discipline and backline organization.",
    primaryAttributes: [Attribute.POSITIONING],
    secondaryAttributes: [Attribute.LEADERSHIP],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 15,
  },
  [DrillType.REFLEX_TRAINING]: {
    name: "Reflex Training",
    description: "Close-range shot-stopping and reaction drills.",
    primaryAttributes: [Attribute.REFLEXES],
    secondaryAttributes: [Attribute.HANDLING],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 25,
  },
  [DrillType.DISTRIBUTION_PRACTICE]: {
    name: "Distribution Practice",
    description: "Goal kicks, throws, and passing accuracy from the back.",
    primaryAttributes: [Attribute.DISTRIBUTION],
    secondaryAttributes: [Attribute.COMPOSURE],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 15,
  },
  [DrillType.CROSS_CLAIMING]: {
    name: "Cross Claiming",
    description: "High-ball claiming, punch clearances, and box command.",
    primaryAttributes: [Attribute.COMMAND],
    secondaryAttributes: [Attribute.POSITIONING],
    baseXpPrimary: 15, baseXpSecondary: 5, staminaCost: 20,
  },
};

// ─── Starting Attributes ─────────────────────────────────────────────

export const DEFAULT_STARTING_VALUE_PRIMARY = 15;
export const DEFAULT_STARTING_VALUE_SECONDARY = 8;
export const DEFAULT_CAP_PRIMARY = 85;
export const DEFAULT_CAP_SECONDARY = 60;

// ─── Stamina & Fatigue ───────────────────────────────────────────────

export const STAMINA_REGEN_PER_HOUR = 4;
export const FATIGUE_DECAY_PER_REST_DAY = 30;
export const FATIGUE_DECAY_PER_SLEEP = 10;
export const FATIGUE_PENALTY_THRESHOLD = 60;
export const FATIGUE_INJURY_THRESHOLD = 80;
export const BASE_INJURY_CHANCE = 0.02;
export const FATIGUE_INJURY_CHANCE_PER_POINT = 0.01;

// ─── Diminishing Returns ─────────────────────────────────────────────

export const DIMINISHING_RETURNS_LOOKBACK_DAYS = 3;
export const DIMINISHING_RETURNS_REPEAT_MULTIPLIER = 0.7;

// ─── Match Simulation ────────────────────────────────────────────────

export const STANCE_MODIFIERS = {
  ATTACKING: { shotChance: 1.3, concessionRisk: 1.2, fatigueRate: 1.1 },
  BALANCED: { shotChance: 1.0, concessionRisk: 1.0, fatigueRate: 1.0 },
  DEFENSIVE: { shotChance: 0.7, concessionRisk: 0.8, fatigueRate: 0.9 },
};

// ─── NPC Scaling ─────────────────────────────────────────────────────

export const NPC_STAT_BASE_OFFSET = 10;
export const NPC_STAT_SCALING_FACTOR = 2.5;
