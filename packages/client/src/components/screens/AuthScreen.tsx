import React, { useState } from "react";

export function AuthScreen() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="screen auth-screen">
      <h1>Pitchborn</h1>
      <p className="tagline">Build your football legend.</p>
      <p className="placeholder">[{mode === "login" ? "Login" : "Register"} form — not implemented]</p>
      <button onClick={() => setMode(mode === "login" ? "register" : "login")}>
        {mode === "login" ? "Need an account? Register" : "Have an account? Login"}
      </button>
    </div>
  );
}
