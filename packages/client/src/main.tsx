/**
 * @pitchborn/client — Entry Point
 *
 * Mounts the React app into the DOM. Wraps with:
 *   - BrowserRouter for client-side routing
 *   - (Future: AuthProvider, PlayerProvider contexts)
 *
 * V0 has 4 screens: Auth, Dashboard, Training, Match Center
 * Navigation is a 3-tab bar (Dashboard, Training, Match) shown
 * only when authenticated with a created character.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
