// src/components/LevelPicker.jsx
// ─────────────────────────────────────────────────────────────
// LevelPicker — Step 2 of the game flow
// ─────────────────────────────────────────────────────────────
// Updated difficulty levels:
//
//   Level 1 (Easy)   — Category + full clue + first letter + blanks shown
//   Level 2 (Medium) — Category + full clue + blanks shown (no first letter)
//   Level 3 (Hard)   — Category + full clue + NO blanks shown
//                      (letters appear only as you guess them correctly)
// ─────────────────────────────────────────────────────────────

import React from "react";

// Props:
//   domain     : object  — { label, emoji, color }
//   domainKey  : string
//   onSelect   : function(level, domainKey)
//   onBack     : function
export default function LevelPicker({ domain, domainKey, onSelect, onBack }) {
  if (!domain) return null;

  const levels = [
    {
      level:    1,
      name:     "EASY",
      colorVar: "var(--lvl1)",
      // What the player sees before and during the round
      hint:     "Category + clue + first letter revealed + blank tiles",
      bonus:    "×1.0 score",
      icon:     "💡",
    },
    {
      level:    2,
      name:     "MEDIUM",
      colorVar: "var(--lvl2)",
      hint:     "Category + clue + blank tiles (no first letter)",
      bonus:    "×1.5 score",
      icon:     "🔸",
    },
    {
      level:    3,
      name:     "HARD",
      colorVar: "var(--lvl3)",
      // No blanks — only letters you've correctly guessed appear
      hint:     "Category + clue only — no blank tiles shown",
      bonus:    "×2.0 score",
      icon:     "🔥",
    },
  ];

  return (
    <div style={{ animation: "slideUp 0.35s ease both" }}>

      {/* ── Back button ──────────────────────────────────────── */}
      <button
        onClick={onBack}
        style={{
          background:   "none",
          border:       "1px solid var(--border)",
          color:        "var(--text-dim)",
          fontFamily:   "var(--font-mono)",
          fontSize:     11,
          letterSpacing: 2,
          padding:      "6px 14px",
          cursor:       "pointer",
          marginBottom: 24,
        }}
      >
        ← BACK
      </button>

      {/* ── Domain header ──────────────────────────────────────── */}
      <div style={{
        textAlign:    "center",
        marginBottom: 32,
        padding:      "20px",
        border:       `1px solid ${domain.color}44`,
        background:   `${domain.color}0a`,
      }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>{domain.emoji}</div>
        <div style={{
          fontFamily:   "var(--font-display)",
          fontSize:     28,
          letterSpacing: 4,
          color:        domain.color,
        }}>
          {domain.label.toUpperCase()}
        </div>
        <div style={{
          fontFamily:  "var(--font-mono)",
          fontSize:    11,
          color:       "var(--text-dim)",
          marginTop:   6,
          letterSpacing: 2,
        }}>
          SELECT DIFFICULTY
        </div>
      </div>

      {/* ── Level cards ──────────────────────────────────────── */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {levels.map(({ level, name, colorVar, hint, bonus, icon }) => (
          <LevelCard
            key={level}
            level={level}
            name={name}
            colorVar={colorVar}
            hint={hint}
            bonus={bonus}
            icon={icon}
            onSelect={() => onSelect(level, domainKey)}
          />
        ))}
      </div>
    </div>
  );
}

// ── LevelCard ─────────────────────────────────────────────────
function LevelCard({ level, name, colorVar, hint, bonus, icon, onSelect }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display:    "flex",
        alignItems: "center",
        gap:        16,
        background: hovered ? "var(--bg-raised)" : "var(--bg-card)",
        border:     `1px solid ${hovered ? colorVar : "var(--border)"}`,
        padding:    "16px 20px",
        cursor:     "pointer",
        textAlign:  "left",
        transition: "all 0.15s",
        boxShadow:  hovered ? `0 0 12px ${colorVar}33` : "none",
        transform:  hovered ? "translateX(4px)" : "none",
      }}
    >
      <span style={{ fontSize: 28, flexShrink: 0 }}>{icon}</span>

      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily:   "var(--font-display)",
          fontSize:     20,
          letterSpacing: 3,
          color:        hovered ? colorVar : "var(--text)",
          marginBottom: 4,
          transition:   "color 0.15s",
        }}>
          LEVEL {level} — {name}
        </div>
        <div style={{
          fontFamily:  "var(--font-mono)",
          fontSize:    11,
          color:       "var(--text-dim)",
          letterSpacing: 0.5,
          lineHeight:  1.5,
        }}>
          {hint}
        </div>
      </div>

      <div style={{
        fontFamily:  "var(--font-mono)",
        fontSize:    11,
        color:       colorVar,
        border:      `1px solid ${colorVar}`,
        padding:     "3px 8px",
        flexShrink:  0,
        letterSpacing: 1,
        background:  `${colorVar}11`,
      }}>
        {bonus}
      </div>
    </button>
  );
}
