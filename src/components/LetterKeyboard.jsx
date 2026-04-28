// src/components/LetterKeyboard.jsx
// ─────────────────────────────────────────────────────────────
// LetterKeyboard — Visual alphabet tracker
// ─────────────────────────────────────────────────────────────
// Shows all 26 letters. Each letter is coloured based on
// whether it's been tried and what the result was:
//
//   Neutral  — not yet guessed
//   Correct  — guessed and found in word (green)
//   Absent   — guessed and NOT in word (dim/crossed out)
//
// Players can also click a letter here to guess it directly,
// which makes the game more accessible on mobile.
// ─────────────────────────────────────────────────────────────

import React from "react";

const ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["Z","X","C","V","B","N","M"],
];

// Props:
//   usedLetters : { A: "correct" | "absent" }
//   onLetterClick: function(letter) — called when player clicks a key
//   disabled    : boolean
export default function LetterKeyboard({ usedLetters, onLetterClick, disabled }) {
  return (
    <div style={{ marginTop: 20 }}>
      {/* Section label */}
      <div style={{
        fontFamily:    "var(--font-mono)",
        fontSize:      9,
        letterSpacing: 3,
        color:         "var(--text-dim)",
        textAlign:     "center",
        marginBottom:  10,
      }}>
        LETTERS — CLICK TO GUESS
      </div>

      {/* Three rows of keys, centred */}
      {ROWS.map((row, rowIdx) => (
        <div key={rowIdx} style={{
          display:        "flex",
          justifyContent: "center",
          gap:            5,
          marginBottom:   5,
        }}>
          {row.map((letter) => {
            const state = usedLetters[letter]; // "correct" | "absent" | undefined

            // Colour based on state
            let bg      = "var(--bg-raised)";
            let border  = "var(--border)";
            let color   = "var(--text)";
            let opacity = 1;
            let shadow  = "none";

            if (state === "correct") {
              bg     = "var(--accent-dim)";
              border = "var(--correct)";
              color  = "var(--correct)";
              shadow = "0 0 6px var(--accent-glow)";
            } else if (state === "absent") {
              bg      = "var(--bg-card)";
              border  = "var(--text-faint)";
              color   = "var(--text-faint)";
              opacity = 0.5;
            }

            const isUsed     = !!state;
            const isClickable = !disabled && !isUsed;

            return (
              <button
                key={letter}
                onClick={() => isClickable && onLetterClick(letter)}
                disabled={!isClickable}
                style={{
                  width:       "clamp(26px, 6vw, 34px)",
                  height:      "clamp(30px, 7vw, 38px)",
                  background:  bg,
                  border:      `1px solid ${border}`,
                  color,
                  opacity,
                  boxShadow:   shadow,
                  fontFamily:  "var(--font-display)",
                  fontSize:    "clamp(12px, 3vw, 16px)",
                  letterSpacing: 0,
                  cursor:      isClickable ? "pointer" : "default",
                  transition:  "all 0.15s",
                  display:     "flex",
                  alignItems:  "center",
                  justifyContent: "center",
                  padding:     0,
                }}
              >
                {letter}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
