/**
 * Training Screen — The Daily Loop
 *
 * This is where players spend most of their daily session.
 * The entire V0 daily experience centers on this screen and the dashboard.
 *
 * Layout:
 *   1. Slot tracker: "1/2 drills completed today" (visual progress)
 *   2. Stamina display: current stamina, enough for next drill?
 *   3. Fatigue warning: if fatigue is high, warn about reduced XP / injury
 *   4. Drill cards: 3 drills available for the player's role
 *      - Each card shows: name, description, stamina cost,
 *        primary/secondary attributes, estimated XP
 *      - Disabled if: no slots left, insufficient stamina, injured today
 *   5. Rest day button: alternative to training, reduces fatigue
 *   6. Result display: after executing a drill, show XP gained per attribute,
 *      any attribute point increases, injury notification
 *
 * Data source: GET /training/available
 * Actions: POST /training/train, POST /training/rest
 *
 * Key UX goal: the player should complete training in under 3 minutes.
 * Drill selection should feel meaningful but not overwhelming.
 *
 * @see MVP Scope Lock — V0 Screens, item 3
 */

import React from "react";

export function TrainingScreen() {
  // TODO: useTraining() hook to fetch available drills + slot status
  // TODO: State for drill result display (after executing a drill)

  return (
    <div className="screen training-screen">
      <header className="training-header">
        <h1>Training</h1>
        {/* TODO: Slot tracker: "1/2 drills today" */}
        {/* TODO: Stamina display */}
      </header>

      {/* Fatigue warning */}
      {/* TODO: Show warning banner if fatigue > FATIGUE_PENALTY_THRESHOLD
           "High fatigue! Training XP reduced. Consider resting." */}

      {/* Drill cards */}
      <section className="drill-list">
        {/* TODO: Map over available drills → DrillCard components
             Each card: name, description, stamina cost, target attributes
             onClick → POST /training/train → show result */}
        <p className="placeholder">[3 drill cards — not implemented]</p>
      </section>

      {/* Rest day option */}
      <section className="rest-option">
        {/* TODO: "Take Rest Day" button
             Disabled if already trained today
             onClick → POST /training/rest → show fatigue reduction */}
      </section>

      {/* Drill result overlay / section */}
      {/* TODO: After drill execution, show:
           - XP gained per attribute (with +N animations)
           - Attribute point increase if threshold crossed
           - Stamina/fatigue changes
           - Injury notification if it occurred
           - Level up notification if triggered */}
    </div>
  );
}
