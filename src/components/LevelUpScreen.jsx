// src/components/LevelUpScreen.jsx
// ─────────────────────────────────────────────────────────────
// LevelUpScreen — Congratulations screen after 7 wins
// ─────────────────────────────────────────────────────────────
// Shown when phase === "levelup".
// Celebrates completing the level, shows stats,
// and has a single Continue button that calls advanceLevel().
// ─────────────────────────────────────────────────────────────

import React from "react";

// Props:
//   currentLevel  : number   — the level just completed (1 or 2)
//   nextLevel     : number   — the level being advanced to (2 or 3)
//   totalScore    : number   — cumulative score
//   domainData    : object   — { label, emoji, color }
//   onContinue    : function — calls advanceLevel()
//   onHome        : function — calls goHome()
export default function LevelUpScreen({
  currentLevel,
  nextLevel,
  totalScore,
  domainData,
  onContinue,
  onHome,
}) {
  // Level colours from CSS tokens
  const fromColor = ["", "var(--lvl1)", "var(--lvl2)", "var(--lvl3)"][currentLevel];
  const toColor   = ["", "var(--lvl1)", "var(--lvl2)", "var(--lvl3)"][nextLevel];
  const toColorHex = ["", "#ff6b6b", "#ffd166", "#b8ff57"][nextLevel];

  const levelNames = ["", "EASY", "MEDIUM", "HARD"];
  const levelIcons = ["", "💡", "🔸", "🔥"];

  return (
    <div style={{
      textAlign:  "center",
      padding:    "40px 20px 60px",
      animation:  "slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1) both",
    }}>

      {/* ── Big trophy / celebration icon ─────────────────── */}
      <div style={{
        fontSize:     72,
        marginBottom: 16,
        // Gentle bounce animation using existing CSS keyframe
        animation:    "winBounce 0.8s ease both",
      }}>
        🏆
      </div>

      {/* ── Headline ──────────────────────────────────────── */}
      <div style={{
        fontFamily:   "var(--font-display)",
        fontSize:     "clamp(1.8rem, 7vw, 3rem)",
        letterSpacing: 4,
        color:        "#ffffff",
        marginBottom: 8,
        lineHeight:   1,
      }}>
        LEVEL COMPLETE
      </div>

      {/* ── Subheading ────────────────────────────────────── */}
      <div style={{
        fontFamily:  "var(--font-mono)",
        fontSize:    12,
        color:       "var(--text-dim)",
        letterSpacing: 3,
        marginBottom: 32,
      }}>
        7 WINS ON {levelNames[currentLevel]}
      </div>

      {/* ── Domain badge ──────────────────────────────────── */}
      {domainData && (
        <div style={{
          display:       "inline-flex",
          alignItems:    "center",
          gap:           10,
          border:        `1px solid ${domainData.color}44`,
          background:    `${domainData.color}0a`,
          padding:       "8px 20px",
          marginBottom:  32,
        }}>
          <span style={{ fontSize: 20 }}>{domainData.emoji}</span>
          <span style={{
            fontFamily:   "var(--font-display)",
            fontSize:     16,
            letterSpacing: 2,
            color:        domainData.color,
          }}>
            {domainData.label.toUpperCase()}
          </span>
        </div>
      )}

      {/* ── Level transition arrow ────────────────────────── */}
      <div style={{
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        gap:            16,
        marginBottom:   32,
        padding:        "20px",
        background:     "var(--bg-card)",
        border:         "1px solid var(--border)",
      }}>
        {/* From level */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 32, marginBottom: 4 }}>{levelIcons[currentLevel]}</div>
          <div style={{
            fontFamily:   "var(--font-pixel)",
            fontSize:     "clamp(8px, 2vw, 11px)",
            color:        fromColor,
            letterSpacing: 1,
          }}>
            LEVEL {currentLevel}
          </div>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize:   10,
            color:      "var(--text-dim)",
          }}>
            {levelNames[currentLevel]}
          </div>
        </div>

        {/* Arrow */}
        <div style={{
          fontFamily: "var(--font-display)",
          fontSize:   28,
          color:      toColorHex,
          textShadow: `0 0 12px ${toColorHex}`,
        }}>
          →
        </div>

        {/* To level */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 32, marginBottom: 4 }}>{levelIcons[nextLevel]}</div>
          <div style={{
            fontFamily:   "var(--font-pixel)",
            fontSize:     "clamp(8px, 2vw, 11px)",
            color:        toColor,
            letterSpacing: 1,
            // Glow on the new level
            textShadow:   `0 0 8px ${toColorHex}`,
          }}>
            LEVEL {nextLevel}
          </div>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize:   10,
            color:      "var(--text-dim)",
          }}>
            {levelNames[nextLevel]}
          </div>
        </div>
      </div>

      {/* ── Score ─────────────────────────────────────────── */}
      <div style={{
        fontFamily:   "var(--font-mono)",
        fontSize:     11,
        color:        "var(--text-dim)",
        letterSpacing: 2,
        marginBottom: 8,
      }}>
        TOTAL SCORE
      </div>
      <div style={{
        fontFamily:   "var(--font-display)",
        fontSize:     "clamp(2rem, 7vw, 3rem)",
        color:        "var(--accent)",
        textShadow:   "0 0 16px var(--accent-glow)",
        letterSpacing: 2,
        marginBottom: 32,
      }}>
        {totalScore.toLocaleString()}
      </div>

      {/* ── Buttons ───────────────────────────────────────── */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>

        {/* Primary: advance to next level */}
        <button
          onClick={onContinue}
          style={{
            background:   toColorHex,
            color:        "#0a0a0a",
            border:       "none",
            padding:      "14px 40px",
            fontFamily:   "var(--font-display)",
            fontSize:     20,
            letterSpacing: 3,
            cursor:       "pointer",
            boxShadow:    `4px 4px 0 ${toColorHex}88`,
            transition:   "transform 0.1s, box-shadow 0.1s",
            minWidth:     240,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform  = "translate(2px,2px)";
            e.currentTarget.style.boxShadow  = `2px 2px 0 ${toColorHex}88`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform  = "none";
            e.currentTarget.style.boxShadow  = `4px 4px 0 ${toColorHex}88`;
          }}
        >
          {levelIcons[nextLevel]} LEVEL {nextLevel} — {levelNames[nextLevel]}
        </button>

        {/* Secondary: go home */}
        <button
          onClick={onHome}
          style={{
            background:   "none",
            color:        "var(--text-dim)",
            border:       "1px solid var(--border)",
            padding:      "10px 40px",
            fontFamily:   "var(--font-mono)",
            fontSize:     11,
            letterSpacing: 2,
            cursor:       "pointer",
            minWidth:     240,
          }}
        >
          ⌂ CHANGE CATEGORY
        </button>
      </div>
    </div>
  );
}
