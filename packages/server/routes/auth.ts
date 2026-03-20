import { Router } from "express";

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  // TODO: Validate with Zod, hash password, create User, create session
  res.status(501).json({ error: "Not implemented" });
});

authRouter.post("/login", async (req, res) => {
  // TODO: Validate, find user, compare hash, create session
  res.status(501).json({ error: "Not implemented" });
});

authRouter.post("/logout", (req, res) => {
  // TODO: Destroy session
  res.status(501).json({ error: "Not implemented" });
});
