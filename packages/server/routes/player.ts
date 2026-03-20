import { Router } from "express";

export const playerRouter = Router();

playerRouter.get("/", async (req, res) => {
  // TODO: Auth check, load player + attributes, compute stamina regen on-access
  res.status(501).json({ error: "Not implemented" });
});

playerRouter.post("/", async (req, res) => {
  // TODO: Auth check, validate body, create Player + PlayerAttribute rows
  res.status(501).json({ error: "Not implemented" });
});
