// src/components/GuessTracker.jsx
// ─────────────────────────────────────────────────────────────
// GuessTracker — Shows remaining attempts + guess history
// ─────────────────────────────────────────────────────────────
// Two parts:
//   1. Seven attempt dots (filled = used, empty = remaining)
//   2. A scrollable list of every guess made this round,
//      showing what was guessed and whether it was right/wrong.
// ─────────────────────────────────────────────────────────────

import React from "react";

// Props:
//   guessesLeft  : number   — remaining attempts
//   guessesUsed  : number   — attempts used so far
//   maxGuesses   : number   — always 7
//   guessHistory : array    — [{ type, value, correct, score }]
export default function GuessTracker({ guessesLeft, guessesUsed, maxGuesses, guessHistory }) {
  const danger = guessesLeft <= 2; // go red when nearly out

  return (
    <div style={{ marginBottom: 20 }}>

      {/* ── Attempt dots row ─────────────────────────────── */}
      <div style={{
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        gap:            8,
        padding:        "12px 0",
        borderTop:      "1px solid var(--border)",
        borderBottom:   "1px solid var(--border)",
        marginBottom:   16,
      }}>
        <span style={{
          fontFamily:   "var(--font-mono)",
          fontSize:     9,
          letterSpacing: 3,
          color:        danger ? "#ff6b6b" : "var(--text-dim)",
          marginRight:  4,
        }}>
          ATTEMPTS
        </span>

        {Array.from({ length: maxGuesses }).map((_, i) => {
          const isUsed = i < guessesUsed;
          // Colour: used dots turn red when in danger zone
          const col = isUsed
            ? (danger ? "#ff6b6b" : "var(--accent)")
            : "var(--border)";

          return (
            <div key={i} style={{
              width:      10,
              height:     10,
              background: isUsed ? col : "transparent",
              border:     `1px solid ${col}`,
              boxShadow:  isUsed ? `0 0 4px ${col}` : "none",
              transition: "all 0.2s",
            }} />
          );
        })}

        <span style={{
          fontFamily:   "var(--font-mono)",
          fontSize:     9,
          letterSpacing: 2,
          color:        danger ? "#ff6b6b" : "var(--text-dim)",
          marginLeft:   4,
        }}>
          {guessesLeft} LEFT
        </span>
      </div>

      {/* ── Guess history log ────────────────────────────── */}
      {guessHistory.length > 0 && (
        <div>
          <div style={{
            fontFamily:   "var(--font-mono)",
            fontSize:     9,
            letterSpacing: 3,
            color:        "var(--text-dim)",
            marginBottom: 8,
          }}>
            HISTORY
          </div>

          <div style={{
            display:       "flex",
            flexDirection: "column",
            gap:           4,
            maxHeight:     160,
            overflowY:     "auto",
          }}>
            {/* Newest first */}
            {[...guessHistory].reverse().map((entry, idx) => (
              <div key={idx} style={{
                display:        "flex",
                justifyContent: "space-between",
                alignItems:     "center",
                padding:        "5px 10px",
                background:     "var(--bg-card)",
                border:         `1px solid ${entry.correct ? "var(--correct)" : "var(--border)"}`,
                animation:      "fadeIn 0.2s ease",
              }}>
                {/* Guess value + type badge */}
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {/* Tick or cross */}
                  <span style={{
                    color:      entry.correct ? "var(--correct)" : "#ff6b6b",
                    fontSize:   14,
                    flexShrink: 0,
                  }}>
                    {entry.correct ? "✓" : "✗"}
                  </span>
                  {/* The guessed value */}
                  <span style={{
                    fontFamily:   "var(--font-display)",
                    fontSize:     16,
                    letterSpacing: 2,
                    color:        entry.correct ? "var(--correct)" : "var(--text-dim)",
                  }}>
                    {entry.value}
                  </span>
                  {/* Letter / Word badge */}
                  <span style={{
                    fontFamily:   "var(--font-mono)",
                    fontSize:     8,
                    letterSpacing: 1,
                    color:        "var(--text-dim)",
                    border:       "1px solid var(--border)",
                    padding:      "1px 5px",
                  }}>
                    {entry.type === "letter" ? "LTR" : "WORD"}
                  </span>
                </div>

                {/* Points earned */}
                {entry.score > 0 && (
                  <span style={{
                    fontFamily:  "var(--font-mono)",
                    fontSize:    11,
                    color:       "var(--accent)",
                    letterSpacing: 1,
                  }}>
                    +{entry.score}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
