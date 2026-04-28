// src/components/ResultBanner.jsx
// ─────────────────────────────────────────────────────────────
// ResultBanner — End-of-round result overlay
// ─────────────────────────────────────────────────────────────
// Fix: StatCell now uses solid dark background + bright text
// so Score / Guesses / Rating are always clearly legible.
// Stats grid is now much larger and prominent.
// ─────────────────────────────────────────────────────────────

import React from "react";

export default function ResultBanner({ won, secretWord, roundScore, winLabel, guessesUsed, onNext }) {
  const color     = won ? "var(--accent)" : "#ff6b6b";
  const colorHex  = won ? "#b8ff57"       : "#ff6b6b";

  return (
    <div style={{
      border:       `2px solid ${color}`,
      background:   "#0f0f13",   // always solid dark — no transparent bg
      padding:      "28px 24px",
      textAlign:    "center",
      marginBottom: 24,
      animation:    "slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1) both",
      boxShadow:    `0 0 28px ${colorHex}44`,
    }}>

      {/* ── Result headline ──────────────────────────────── */}
      <div style={{
        fontFamily:   "var(--font-display)",
        fontSize:     "clamp(2.2rem, 9vw, 3.6rem)",
        letterSpacing: 6,
        color,
        textShadow:   `0 0 24px ${colorHex}88`,
        marginBottom: 16,
        lineHeight:   1,
      }}>
        {won ? "YOU GOT IT!" : "GAME OVER"}
      </div>

      {/* ── The word ─────────────────────────────────────── */}
      <div style={{ marginBottom: 24 }}>
        <div style={{
          fontFamily:  "var(--font-mono)",
          fontSize:    10,
          letterSpacing: 4,
          color:       "#888",
          marginBottom: 8,
          textTransform: "uppercase",
        }}>
          The word was
        </div>
        <div style={{
          fontFamily:   "var(--font-display)",
          fontSize:     "clamp(2rem, 8vw, 3rem)",
          letterSpacing: 10,
          color:        "#ffffff",
          textShadow:   `0 0 16px ${colorHex}66`,
        }}>
          {secretWord}
        </div>
      </div>

      {/* ── Stats grid (win only) ────────────────────────── */}
      {won && (
        <div style={{
          display:             "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap:                 3,
          marginBottom:        24,
          background:          "#222",   // gap colour between cells
        }}>
          <StatCell label="SCORE"   value={roundScore.toLocaleString()} accent={colorHex} />
          <StatCell label="GUESSES" value={`${guessesUsed} / 7`}        accent={colorHex} />
          <StatCell label="RATING"  value={winLabel}                     accent={colorHex} />
        </div>
      )}

      {/* ── Next button ──────────────────────────────────── */}
      <button
        onClick={onNext}
        style={{
          background:   colorHex,
          color:        "#0a0a0a",
          border:       "none",
          padding:      "14px 36px",
          fontFamily:   "var(--font-display)",
          fontSize:     20,
          letterSpacing: 4,
          cursor:       "pointer",
          boxShadow:    `4px 4px 0 ${colorHex}88`,
          transition:   "transform 0.1s, box-shadow 0.1s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform  = "translate(2px,2px)";
          e.currentTarget.style.boxShadow  = `2px 2px 0 ${colorHex}88`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform  = "none";
          e.currentTarget.style.boxShadow  = `4px 4px 0 ${colorHex}88`;
        }}
      >
        {won ? "NEXT ROUND →" : "TRY AGAIN →"}
      </button>
    </div>
  );
}

// ── StatCell ─────────────────────────────────────────────────
// Fix: solid dark bg (#1a1a1a), large white value text,
// smaller coloured label above. Always legible.
function StatCell({ label, value, accent }) {
  return (
    <div style={{
      background:  "#1a1a1a",   // solid — not transparent
      padding:     "16px 8px",
      textAlign:   "center",
    }}>
      {/* Label — small, muted */}
      <div style={{
        fontFamily:    "var(--font-mono)",
        fontSize:      9,
        letterSpacing: 3,
        color:         "#666",
        marginBottom:  8,
        textTransform: "uppercase",
      }}>
        {label}
      </div>

      {/* Value — large, white, prominent */}
      <div style={{
        fontFamily:   "var(--font-display)",
        fontSize:     "clamp(20px, 5vw, 28px)",
        letterSpacing: 2,
        color:        "#ffffff",   // always white — never blends with bg
        lineHeight:   1,
      }}>
        {value}
      </div>

      {/* Accent underline bar */}
      <div style={{
        width:        32,
        height:       2,
        background:   accent,
        margin:       "8px auto 0",
        boxShadow:    `0 0 6px ${accent}`,
      }} />
    </div>
  );
}
