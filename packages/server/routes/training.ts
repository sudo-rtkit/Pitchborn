import { Router } from "express";

export const trainingRouter = Router();

trainingRouter.get("/available", async (req, res) => {
  // TODO: Load player, get role drills, count today's slots used
  res.status(501).json({ error: "Not implemented" });
});

trainingRouter.post("/train", async (req, res) => {
  // TODO: Validate drill, check slots/stamina, call resolveDrill(), persist changes
  res.status(501).json({ error: "Not implemented" });
});

trainingRouter.post("/rest", async (req, res) => {
  // TODO: Check no training today, reduce fatigue by FATIGUE_DECAY_PER_REST_DAY
  res.status(501).json({ error: "Not implemented" });
});
