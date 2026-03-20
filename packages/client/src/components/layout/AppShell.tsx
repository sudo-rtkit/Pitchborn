/**
 * AppShell — Main Layout
 *
 * The persistent wrapper for authenticated gameplay screens.
 * Contains the 3-tab navigation bar at the bottom:
 *   - Dashboard (home icon)
 *   - Training (dumbbell/drill icon)
 *   - Match (trophy/ball icon)
 *
 * V0: 3 tabs only. No Profile, Equipment, Shop, or Club tabs.
 * The tab bar follows mobile-first design (bottom nav) but is
 * responsive — on wider screens it can shift to a sidebar or top nav.
 *
 * Design principles (from GDD):
 *   - Lightweight UI, no heavy animations
 *   - Responsive from day one
 *   - Optimized for low-end devices
 *   - Short sessions (5–10 min), so navigation must be instant
 */

import React from "react";
import { NavLink } from "react-router-dom";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      {/* Main content area — screens render here */}
      <main className="app-content">
        {children}
      </main>

      {/* Bottom tab navigation — 3 tabs in V0 */}
      <nav className="app-nav">
        <NavLink to="/" className="nav-tab" end>
          {/* TODO: Icon */}
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/training" className="nav-tab">
          {/* TODO: Icon */}
          <span>Training</span>
        </NavLink>
        <NavLink to="/match" className="nav-tab">
          {/* TODO: Icon */}
          <span>Match</span>
        </NavLink>
      </nav>
    </div>
  );
}
