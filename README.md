# Pitchborn

**2D Browser Football RPG — V0: Solo Loop**

Build the life and career of your own footballer. Grow from an unknown prospect into a club legend.

## Quick Start

```bash
npm install
cp packages/server/.env.example packages/server/.env
# Edit .env with your PostgreSQL credentials
cd packages/server && npx prisma migrate dev --name init && cd ../..
npm run dev
```

Server: http://localhost:3001 | Client: http://localhost:5173

## Architecture

```
pitchborn/
├── packages/
│   ├── shared/     # Types, constants, balance config
│   ├── engine/     # Pure game logic (training, match sim, progression)
│   ├── server/     # Express + Prisma + PostgreSQL
│   └── client/     # React + Vite
```

## V0 Scope

5 tables: User, Player, PlayerAttribute, TrainingLog, Match
13 API endpoints | 3 engine modules | 4 screens
