/**
 * Create Player Screen — Character Creation
 *
 * Shown once after registration. The player chooses:
 *   1. Role: Striker / Midfielder / Defender / Goalkeeper
 *      - Each shows a brief fantasy description and primary stats
 *      - Role is permanent (cannot be changed after creation)
 *   2. Name: Their footballer's name
 *   3. Appearance: Hair, skin tone, face (basic options for V0)
 *
 * After creation → redirect to Dashboard with a fresh character.
 *
 * Design notes:
 *   - Role selection is the most important choice. Make each role
 *     feel distinct and appealing. Show stat distribution preview.
 *   - Keep appearance options minimal for V0 (3–5 per category).
 *     Cosmetic expansion is post-MVP.
 *   - The GDD emphasizes that every role must feel meaningful —
 *     this screen is the first place to sell that.
 *
 * @see GDD Section 4 — Player Roles
 * @see server/routes/player.ts — POST /player
 */

import React from "react";

export function CreatePlayerScreen() {
  return (
    <div className="screen create-player-screen">
      <h1>Create Your Footballer</h1>

      {/* Step 1: Role selection */}
      {/* TODO: 4 role cards (Striker, Midfielder, Defender, Goalkeeper)
           Each showing: role name, fantasy tagline, primary stats,
           tactical options preview. Selectable, one at a time. */}

      {/* Step 2: Name input */}
      {/* TODO: Text input for footballer name */}

      {/* Step 3: Appearance */}
      {/* TODO: Hair style selector (3–5 options)
           TODO: Skin tone selector
           TODO: Face/head shape selector
           Minimal for V0 — visual preview if feasible */}

      {/* Submit */}
      {/* TODO: "Start Career" button → POST /player → redirect to / */}

      <p className="placeholder">[Character creation — not implemented]</p>
    </div>
  );
}
