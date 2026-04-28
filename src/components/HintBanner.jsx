// src/components/HintBanner.jsx
// ─────────────────────────────────────────────────────────────
// HintBanner — Displayed throughout the playing screen
// ─────────────────────────────────────────────────────────────
// Updated level behaviour:
//
//   Level 1: Category + full clue + first letter tile displayed
//   Level 2: Category + full clue only
//   Level 3: Category + full clue only (same info, but no blank
//            tiles shown in WordDisplay — handled there)
//
// All three levels now show the full clue. The difference
// between levels is what the WordDisplay renders, not the clue.
// Level 1 additionally reveals the first letter as a bonus hint.
// ─────────────────────────────────────────────────────────────

import React from "react";

// Props:
//   level       : number  — 1 | 2 | 3
//   domainData  : object  — { label, emoji, color }
//   clue        : string  — the one-line clue (shown on ALL levels)
//   wordLength  : number  — used on level 1 only (first letter box)
//   firstLetter : string  — first letter of secret word (level 1 only)
export default function HintBanner({ level, domainData, clue, wordLength, firstLetter }) {
  if (!domainData) return null;

  // Level colour tokens defined in index.css
  const levelColor = ["", "var(--lvl1)", "var(--lvl2)", "var(--lvl3)"][level];

  return (
    <div style={{
      border:       `1px solid ${levelColor}44`,
      background:   "#0f0f13",
      padding:      "16px 20px",
      marginBottom: 24,
      animation:    "fadeIn 0.4s ease both",
    }}>

      {/* ── Top row: domain label + level badge ──────────────── */}
      <div style={{
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        marginBottom:   12,
        flexWrap:       "wrap",
        gap:            8,
      }}>
        {/* Domain name + emoji */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>{domainData.emoji}</span>
          <div>
            <div style={{
              fontFamily:    "var(--font-mono)",
              fontSize:      9,
              letterSpacing: 3,
              color:         "var(--text-dim)",
              marginBottom:  2,
            }}>
              DOMAIN
            </div>
            <div style={{
              fontFamily:   "var(--font-display)",
              fontSize:     18,
              letterSpacing: 2,
              color:        domainData.color,
            }}>
              {domainData.label.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Level badge */}
        <div style={{
          fontFamily:   "var(--font-mono)",
          fontSize:     10,
          letterSpacing: 2,
          color:        levelColor,
          border:       `1px solid ${levelColor}`,
          padding:      "3px 10px",
          background:   `${levelColor}11`,
        }}>
          LVL {level}
        </div>
      </div>

      {/* ── Clue — shown on ALL three levels ─────────────────── */}
      <div style={{
        fontFamily:  "var(--font-mono)",
        fontSize:    13,
        color:       "var(--text)",
        lineHeight:  1.6,
        borderLeft:  `2px solid ${levelColor}`,
        paddingLeft: 12,
        marginBottom: level === 1 ? 14 : 0,
      }}>
        {/* "CLUE" label in the level colour */}
        <span style={{
          color:         levelColor,
          marginRight:   8,
          fontFamily:    "var(--font-mono)",
          fontSize:      9,
          letterSpacing: 2,
          verticalAlign: "middle",
        }}>
          CLUE
        </span>
        {clue}
      </div>

      {/* ── Level 1 only: first letter bonus hint ────────────────
          Shows the first letter of the word as a large tile.
          This is the extra advantage Level 1 gives over Level 2. */}
      {level === 1 && (
        <div style={{
          display:     "flex",
          alignItems:  "center",
          gap:         12,
          fontFamily:  "var(--font-mono)",
          fontSize:    11,
          color:       "var(--text-dim)",
          letterSpacing: 1,
        }}>
          <span>FIRST LETTER:</span>

          {/* Large glowing first-letter tile */}
          <div style={{
            fontFamily:     "var(--font-display)",
            fontSize:       28,
            color:          levelColor,
            border:         `2px solid ${levelColor}`,
            width:          48,
            height:         48,
            display:        "flex",
            alignItems:     "center",
            justifyContent: "center",
            textShadow:     `0 0 10px ${levelColor}`,
            boxShadow:      `0 0 8px ${levelColor}44`,
            letterSpacing:  0,
          }}>
            {firstLetter}
          </div>
        </div>
      )}

    </div>
  );
}
