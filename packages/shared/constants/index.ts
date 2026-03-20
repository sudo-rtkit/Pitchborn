import { Role, Attribute, DrillType, CareerStage } from "../types";

export const MAX_LEVEL_V0 = 20;
export const TRAINING_SLOTS_PER_DAY = 2;
export const ATTRIBUTE_MIN = 1;
export const ATTRIBUTE_MAX = 100;
export const RATING_MIN = 1.0;
export const RATING_MAX = 10.0;
export const RESOURCE_MIN = 0;
export const RESOURCE_MAX = 100;

export const ROLE_ATTRIBUTES: Record<Role, Attribute[]> = {
  [Role.STRIKER]: [
    Attribute.SPEED, Attribute.STRENGTH, Attribute.AGILITY,
    Attribute.SHOOTING, Attribute.DRIBBLING, Attribute.HEADING,
    Attribute.POSITIONING, Attribute.COMPOSURE,
  ],
  [Role.MIDFIELDER]: [
    Attribute.SPEED, Attribute.STAMINA, Attribute.AGILITY,
    Attribute.PASSING, Attribute.DRIBBLING, Attribute.TACKLING,
    Attribute.POSITIONING, Attribute.VISION, Attribute.WORK_RATE,
  ],
  [Role.DEFENDER]: [
    Attribute.SPEED, Attribute.STAMINA, Attribute.STRENGTH,
    Attribute.TACKLING, Attribute.HEADING, Attribute.POSITIONING,
    Attribute.LEADERSHIP, Attribute.WORK_RATE,
  ],
  [Role.GOALKEEPER]: [
    Attribute.SPEED, Attribute.STRENGTH, Attribute.REFLEXES,
    Attribute.HANDLING, Attribute.DISTRIBUTION, Attribute.COMMAND,
    Attribute.POSITIONING, Attribute.COMPOSURE,
  ],
};

export const ROLE_DRILLS: Record<Role, DrillType[]> = {
  [Role.STRIKER]: [DrillType.SHOOTING_PRACTICE, DrillType.SPRINT_TRAINING, DrillType.HEADING_DRILLS],
  [Role.MIDFIELDER]: [DrillType.PASSING_PATTERNS, DrillType.TACTICAL_POSITIONING, DrillType.ENDURANCE_RUN],
  [Role.DEFENDER]: [DrillType.TACKLING_DRILLS, DrillType.STRENGTH_TRAINING, DrillType.DEFENSIVE_SHAPE],
  [Role.GOALKEEPER]: [DrillType.REFLEX_TRAINING, DrillType.DISTRIBUTION_PRACTICE, DrillType.CROSS_CLAIMING],
};

export const CAREER_STAGE_THRESHOLDS: Record<CareerStage, { min: number; max: number }> = {
  [CareerStage.YOUTH]: { min: 1, max: 10 },
  [CareerStage.SEMI_PRO]: { min: 11, max: 20 },
};

export function getCareerStage(level: number): CareerStage {
  if (level <= 10) return CareerStage.YOUTH;
  return CareerStage.SEMI_PRO;
}

export const NPC_TEAM_NAMES: string[] = [
  "Riverside United", "Irongate FC", "Ashwood Rangers", "Stonebridge City",
  "Northmere Athletic", "Copperfield Town", "Duskwater FC", "Thornwall Wanderers",
  "Millhaven United", "Greenhollow FC", "Bayshore Athletic", "Crestwood City",
  "Harrowfield Town", "Blackfen Rovers", "Lakemoor United", "Redvale FC",
  "Kingsport Athletic", "Oakshade Rangers", "Summit FC", "Coldridge Town",
];
