/**
 * Dashboard Screen — Character Overview
 *
 * The first thing the player sees each session. Must communicate
 * "what should I do today?" in under 5 seconds.
 *
 * V0 Dashboard shows:
 *   - Character name, role, level, career stage
 *   - Stamina bar (can I train?)
 *   - Fatigue bar (should I rest?)
 *   - Form indicator (am I in good shape?)
 *   - Stats summary (key attributes with values)
 *   - Next match countdown ("Match in 3 days" or "Match today!")
 *   - Quick-action buttons: "Train" → Training tab, "View Match" → Match tab
 *
 * V0 does NOT show: gold balance, equipped items, club info,
 * weekly objectives, morale, or reputation.
 *
 * Data source: GET /player (includes stamina regen on-access)
 *
 * @see MVP Scope Lock — V0 Screens, item 2
 */

import React from "react";

export function DashboardScreen() {
  // TODO: usePlayer() hook to fetch player data
  // TODO: useMatch() hook to fetch next/recent match

  return (
    <div className="screen dashboard-screen">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        {/* TODO: Player name, role badge, level */}
      </header>

      {/* Resource bars */}
      <section className="resource-bars">
        {/* TODO: Stamina bar (0–100) with color coding
             Green ≥60, Yellow 30–59, Red <30 */}
        {/* TODO: Fatigue bar (0–100) with color coding
             Green ≤30, Yellow 31–59, Red ≥60 */}
        {/* TODO: Form indicator (text: "Poor" / "Average" / "Good" / "Excellent") */}
      </section>

      {/* Stats summary */}
      <section className="stats-summary">
        {/* TODO: Grid of key attributes with values and mini progress bars
             Show all role-relevant attributes (8–10) */}
      </section>

      {/* Next match */}
      <section className="next-match">
        {/* TODO: Countdown to next match OR "Match ready!" */}
        {/* TODO: Opponent name preview if match is scheduled */}
      </section>

      {/* Quick actions */}
      <section className="quick-actions">
        {/* TODO: "Go to Training" button */}
        {/* TODO: "View Match" button (if match available) */}
      </section>

      <p className="placeholder">[Dashboard — not implemented]</p>
    </div>
  );
}
