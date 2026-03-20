# Pitchborn

**2D Browser Football RPG — V0: Solo Loop**

Build the life and career of your own footballer. Grow from an unknown prospect into a club legend.

---

## Architecture

Monorepo with npm workspaces. TypeScript everywhere. Server-authoritative — all game state lives in PostgreSQL, all game logic runs server-side.

```
pitchborn/
├── packages/
│   ├── shared/         # Types, constants, balance config (no runtime deps)
│   ├── engine/         # Pure game logic (training, match sim, progression)
│   ├── server/         # Express API + Prisma ORM + PostgreSQL
│   └── client/         # React + Vite (thin UI layer)
├── package.json        # Workspace root
└── tsconfig.json       # Shared TS config
```

### Package Dependency Graph

```
shared ← engine ← server → PostgreSQL
shared ← client → server (HTTP)
```

- **shared** has zero dependencies. Types and config only.
- **engine** depends on shared. Pure functions, no I/O.
- **server** depends on shared + engine. Handles HTTP, DB, sessions.
- **client** depends on shared. Talks to server via REST API.

## V0 Scope (Solo Loop)

The MVP tests one question: *"Is training a single footballer and watching them perform in weekly matches compelling enough to bring players back daily?"*

### What's In

| System | Scope |
|---|---|
| Auth | Email + password, session-based |
| Character | 4 roles, name, basic appearance |
| Training | 3 drills per role, 2 slots/day, diminishing returns |
| Attributes | 8–10 per role, XP-based growth with caps |
| Matches | 1/week vs NPC, stance selection, text report |
| Progression | Levels 1–20 (Youth → Semi-Pro) |

### What's NOT In

Clubs, leagues, equipment, economy, chat, objectives, nutrition, archetypes, prestige, cosmetics, monetization. All deferred to V0.1/V0.2 per the Scope Lock doc.

### Data Model (5 tables)

`User` → `Player` → `PlayerAttribute` (8–10 rows per player)
`Player` → `TrainingLog` (daily entries)
`Player` → `Match` (weekly, solo vs NPC)

### Screens (4)

1. **Auth** — Login / Register → Character Creation
2. **Dashboard** — Stats, stamina, fatigue, next match
3. **Training** — Drill picker, slot tracker, rest day
4. **Match Center** — Tactics picker → Match report

### API Routes (13)

```
POST /auth/register
POST /auth/login
POST /auth/logout
GET  /player
POST /player
GET  /training/available
POST /training/train
POST /training/rest
GET  /match/current
POST /match/set-tactics
GET  /match/:id/report
GET  /health
```

### Engine Modules (3)

1. `training.ts` — resolveDrill()
2. `match-sim.ts` — simulateMatch()
3. `progression.ts` — checkLevelUp()

## Setup

```bash
# Prerequisites: Node.js 20+, PostgreSQL 15+

# Install dependencies
npm install

# Set up database
cp packages/server/.env.example packages/server/.env
# Edit .env with your PostgreSQL credentials
cd packages/server && npx prisma migrate dev

# Run dev servers
npm run dev
# → Server on http://localhost:3001
# → Client on http://localhost:5173
```

## Implementation Plan

Build order follows the Scope Lock doc:

1. **Lock balance parameters** in `shared/config/balance.ts`
2. **Training engine** — first module, fastest to validate
3. **Dashboard + Training screens** — the V0 daily experience
4. **Match simulation** — the weekly payoff
5. **Match screen** — report viewer
6. **Match scheduler job** — automated weekly fixtures
7. **Internal playtest** (1 week) before V0.1

## Version Roadmap

| Version | Codename | Proves | Timeline |
|---|---|---|---|
| V0 | Solo Loop | Train → Match → Progress feels good solo | 4 weeks |
| V0.1 | Club Play | Multiplayer matches add retention | 3 weeks |
| V0.2 | Item Chase | Equipment + economy add depth | 3 weeks |
