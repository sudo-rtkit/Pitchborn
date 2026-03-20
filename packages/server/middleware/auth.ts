/**
 * Auth Middleware
 *
 * Verifies the request has a valid session with a userId.
 * Applied to all routes except /auth/* and /health.
 *
 * Attaches req.userId for downstream handlers.
 * Returns 401 if no valid session exists.
 *
 * V0 uses express-session with in-memory store (dev) or
 * PostgreSQL/Redis store (production). No JWT.
 */

import { Request, Response, NextFunction } from "express";

// Extend Express Request to include our session data
declare module "express-session" {
  interface SessionData {
    userId?: string;
  }
}

/**
 * Require an authenticated session. Use as route middleware:
 *   router.get("/protected", requireAuth, handler);
 */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  // TODO: Implementation
  // 1. Check req.session.userId exists
  // 2. If not → res.status(401).json({ error: "Unauthorized" })
  // 3. If yes → next()
  next(); // Placeholder pass-through
}
