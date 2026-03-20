/**
 * Auth Screen — Login / Register
 *
 * The entry point for unauthenticated users. Contains both login
 * and registration forms in a togglable view.
 *
 * After successful registration → redirect to /create (character creation)
 * After successful login → redirect to / (dashboard)
 *
 * V0: Email + password only. No OAuth, no social login.
 *
 * @see server/routes/auth.ts — POST /auth/register, POST /auth/login
 */

import React, { useState } from "react";

export function AuthScreen() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="screen auth-screen">
      <h1>Pitchborn</h1>
      <p className="tagline">Build your football legend.</p>

      {/* TODO: Login form (email, password, submit) */}
      {/* TODO: Register form (email, password, confirm, submit) */}
      {/* TODO: Toggle between login/register */}
      {/* TODO: Error display */}
      {/* TODO: Loading state */}

      <p className="placeholder">
        [{mode === "login" ? "Login" : "Register"} form — not implemented]
      </p>

      <button onClick={() => setMode(mode === "login" ? "register" : "login")}>
        {mode === "login" ? "Need an account? Register" : "Have an account? Login"}
      </button>
    </div>
  );
}
