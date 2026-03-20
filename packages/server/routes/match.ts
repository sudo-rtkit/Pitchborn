import { Router } from "express";

export const matchRouter = Router();

matchRouter.get("/current", async (req, res) => {
  // TODO: Find player's most recent match — pending or completed
  res.status(501).json({ error: "Not implemented" });
});

matchRouter.post("/set-tactics", async (req, res) => {
  // TODO: Validate stance, update pending match
  res.status(501).json({ error: "Not implemented" });
});

matchRouter.get("/:id/report", async (req, res) => {
  // TODO: Find match by ID, verify ownership, return report JSON
  res.status(501).json({ error: "Not implemented" });
});
