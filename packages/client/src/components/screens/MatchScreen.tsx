/**
 * Match Center Screen — The Weekly Payoff
 *
 * Two states depending on match status:
 *
 * State A: PENDING MATCH (pre-match)
 *   - Opponent info: NPC team name, strength indicator
 *   - Tactical stance picker: Attacking / Balanced / Defensive
 *     with descriptions of how each affects simulation
 *   - Countdown to match time
 *   - "Set Tactics" button → POST /match/set-tactics
 *
 * State B: COMPLETED MATCH (post-match)
 *   - Score display: "Your Team 2 – 1 Riverside United"
 *   - Player rating (1.0–10.0) with visual indicator
 *   - XP earned summary
 *   - Match report: scrollable minute-by-minute event list
 *     THIS IS THE MATCH EXPERIENCE. The Scope Lock doc says
 *     "the report IS the match." It must be engaging to read.
 *   - "Next match in X days" footer
 *
 * State C: NO MATCH (new player, no match scheduled yet)
 *   - "Your first match will be scheduled soon" message
 *
 * Data source: GET /match/current, GET /match/:id/report
 *
 * @see GDD Section 6 — Match Design
 * @see MVP Scope Lock — V0 Screens, item 4
 */

import React from "react";

export function MatchScreen() {
  // TODO: useMatch() hook to fetch current match state
  // TODO: Derive view state: "pending" | "completed" | "none"

  return (
    <div className="screen match-screen">
      <header className="match-header">
        <h1>Match Center</h1>
      </header>

      {/* Pre-match view */}
      <section className="pre-match">
        {/* TODO: Opponent card: name + strength indicator */}
        {/* TODO: Stance picker: 3 options (Attacking/Balanced/Defensive)
             Each with tooltip explaining effect on simulation
             Currently selected stance highlighted */}
        {/* TODO: Match countdown: "Kicks off in 2d 14h" */}
        {/* TODO: "Confirm Tactics" button */}
        <p className="placeholder">[Pre-match setup — not implemented]</p>
      </section>

      {/* Post-match view */}
      <section className="post-match">
        {/* TODO: Score banner: "Your Team 2 – 1 Riverside United" */}
        {/* TODO: Rating display: "Your Rating: 7.4 / 10" */}
        {/* TODO: XP earned breakdown */}
        {/* TODO: Match report timeline:
             Scrollable list of MatchEvent entries
             Each shows: minute, event type icon, narrative text
             Goals highlighted, player-specific events emphasized */}
        {/* TODO: "Next match in X days" */}
        <p className="placeholder">[Match report — not implemented]</p>
      </section>
    </div>
  );
}
