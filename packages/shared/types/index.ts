// ─── Enums ───────────────────────────────────────────────────────────

export enum Role {
  STRIKER = "STRIKER",
  MIDFIELDER = "MIDFIELDER",
  DEFENDER = "DEFENDER",
  GOALKEEPER = "GOALKEEPER",
}

export enum Attribute {
  SPEED = "SPEED",
  STAMINA = "STAMINA",
  STRENGTH = "STRENGTH",
  AGILITY = "AGILITY",
  SHOOTING = "SHOOTING",
  PASSING = "PASSING",
  DRIBBLING = "DRIBBLING",
  TACKLING = "TACKLING",
  HEADING = "HEADING",
  CROSSING = "CROSSING",
  POSITIONING = "POSITIONING",
  VISION = "VISION",
  COMPOSURE = "COMPOSURE",
  LEADERSHIP = "LEADERSHIP",
  WORK_RATE = "WORK_RATE",
  REFLEXES = "REFLEXES",
  HANDLING = "HANDLING",
  DISTRIBUTION = "DISTRIBUTION",
  COMMAND = "COMMAND",
}

export enum DrillType {
  SHOOTING_PRACTICE = "SHOOTING_PRACTICE",
  SPRINT_TRAINING = "SPRINT_TRAINING",
  HEADING_DRILLS = "HEADING_DRILLS",
  PASSING_PATTERNS = "PASSING_PATTERNS",
  TACTICAL_POSITIONING = "TACTICAL_POSITIONING",
  ENDURANCE_RUN = "ENDURANCE_RUN",
  TACKLING_DRILLS = "TACKLING_DRILLS",
  STRENGTH_TRAINING = "STRENGTH_TRAINING",
  DEFENSIVE_SHAPE = "DEFENSIVE_SHAPE",
  REFLEX_TRAINING = "REFLEX_TRAINING",
  DISTRIBUTION_PRACTICE = "DISTRIBUTION_PRACTICE",
  CROSS_CLAIMING = "CROSS_CLAIMING",
}

export enum Stance {
  ATTACKING = "ATTACKING",
  BALANCED = "BALANCED",
  DEFENSIVE = "DEFENSIVE",
}

export enum CareerStage {
  YOUTH = "YOUTH",
  SEMI_PRO = "SEMI_PRO",
}

export enum MatchEventType {
  GOAL = "GOAL",
  SHOT = "SHOT",
  SAVE = "SAVE",
  TACKLE = "TACKLE",
  PASS = "PASS",
  FOUL = "FOUL",
  CORNER = "CORNER",
  FREE_KICK = "FREE_KICK",
  YELLOW_CARD = "YELLOW_CARD",
  RED_CARD = "RED_CARD",
  INJURY = "INJURY",
  HALF_TIME = "HALF_TIME",
  FULL_TIME = "FULL_TIME",
}

// ─── Entity Types ────────────────────────────────────────────────────

export interface PlayerAppearance {
  hair: string;
  skinTone: string;
  face: string;
}

export interface Player {
  id: string;
  userId: string;
  name: string;
  role: Role;
  level: number;
  xp: number;
  stamina: number;
  fatigue: number;
  form: number;
  lastStaminaRegen: Date;
  appearance: PlayerAppearance;
  createdAt: Date;
}

export interface PlayerAttribute {
  id: string;
  playerId: string;
  attribute: Attribute;
  value: number;
  xp: number;
  cap: number;
}

export interface TrainingLog {
  id: string;
  playerId: string;
  drillType: DrillType;
  xpGained: Record<string, number>;
  staminaCost: number;
  createdAt: Date;
}

export interface MatchEvent {
  minute: number;
  type: MatchEventType;
  text: string;
}

export interface MatchStats {
  player: { shots: number; shotsOnTarget: number; passes: number; tackles: number; saves?: number };
  opponent: { shots: number; shotsOnTarget: number; passes: number; tackles: number };
}

export interface MatchReport {
  events: MatchEvent[];
  stats: MatchStats;
  summary: string;
}

export interface Match {
  id: string;
  playerId: string;
  opponentName: string;
  opponentStrength: number;
  stance: Stance;
  playerScore: number;
  opponentScore: number;
  playerRating: number;
  xpEarned: number;
  report: MatchReport;
  playedAt: Date;
}

// ─── Engine I/O Types ────────────────────────────────────────────────

export interface DrillResult {
  attrXpChanges: Record<string, number>;
  staminaCost: number;
  fatigueGain: number;
  injuryOccurred: boolean;
}

export interface MatchSimResult {
  playerScore: number;
  opponentScore: number;
  events: MatchEvent[];
  stats: MatchStats;
  playerRating: number;
  xpEarned: number;
  fatigueGained: number;
}

export interface LevelUpResult {
  leveledUp: boolean;
  newLevel?: number;
  stageChange?: CareerStage;
  staminaCapIncrease?: number;
}

// ─── API Request/Response Types ──────────────────────────────────────

export interface RegisterRequest { email: string; password: string }
export interface LoginRequest { email: string; password: string }
export interface CreatePlayerRequest { name: string; role: Role; appearance: PlayerAppearance }
export interface TrainRequest { drillType: DrillType }
export interface SetTacticsRequest { stance: Stance }

export interface TrainingAvailability {
  drills: DrillDefinition[];
  slotsUsed: number;
  slotsMax: number;
  stamina: number;
  fatigue: number;
}

export interface DrillDefinition {
  type: DrillType;
  name: string;
  description: string;
  staminaCost: number;
  primaryAttributes: Attribute[];
  secondaryAttributes: Attribute[];
}
