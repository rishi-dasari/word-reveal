// src/components/DomainPicker.jsx
// ─────────────────────────────────────────────────────────────
// DomainPicker — Step 1: choose a domain/category
// ─────────────────────────────────────────────────────────────
// Displays categories grouped by theme.
// Word count is NOT shown (per design requirement).
// ─────────────────────────────────────────────────────────────

import React from "react";
import { DOMAIN_GROUPS, DOMAINS } from "../data/wordBank";

export default function DomainPicker({ onSelect, totalScore }) {
  return (
    <div style={{ animation: "slideUp 0.35s ease both" }}>

      {/* ── Title ────────────────────────────────────────── */}
      <div style={{ textAlign: "center", marginBottom: 32, paddingTop: 32 }}>
        <h1 style={{
          fontFamily:    "var(--font-display)",
          fontSize:      "clamp(3rem, 10vw, 5rem)",
          letterSpacing: 6,
          color:         "var(--accent)",
          lineHeight:    1,
          textShadow:    "0 0 24px var(--accent-glow), 0 0 48px var(--accent-glow)",
          marginBottom:  6,
        }}>
          WORD REVEAL
        </h1>
        <p style={{
          fontFamily:    "var(--font-mono)",
          fontSize:      11,
          letterSpacing: 4,
          color:         "var(--text-dim)",
          textTransform: "uppercase",
        }}>
          Choose a category
        </p>
        {totalScore > 0 && (
          <div style={{
            marginTop:     16,
            display:       "inline-block",
            fontFamily:    "var(--font-display)",
            fontSize:      18,
            letterSpacing: 3,
            color:         "var(--accent)",
            border:        "1px solid var(--accent-dim)",
            padding:       "4px 20px",
          }}>
            TOTAL: {totalScore.toLocaleString()} PTS
          </div>
        )}
      </div>

      {/* ── Grouped category sections ─────────────────────── */}
      {DOMAIN_GROUPS.map((group) => (
        <div key={group.label} style={{ marginBottom: 28 }}>

          {/* Group heading */}
          <div style={{
            fontFamily:    "var(--font-mono)",
            fontSize:      10,
            letterSpacing: 4,
            color:         "var(--text-dim)",
            borderBottom:  "1px solid var(--border)",
            paddingBottom: 8,
            marginBottom:  12,
            textTransform: "uppercase",
          }}>
            {group.label}
          </div>

          {/* Domain cards grid — no word count shown */}
          <div style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap:                 10,
          }}>
            {group.keys.map((key) => {
              const domain = DOMAINS[key];
              if (!domain) return null;
              return (
                <DomainCard
                  key={key}
                  domainKey={key}
                  domain={domain}
                  onSelect={onSelect}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── DomainCard ────────────────────────────────────────────────
// Clean card — emoji + label only. No word count.
function DomainCard({ domainKey, domain, onSelect }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      onClick={() => onSelect(domainKey)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:  hovered ? "var(--bg-raised)" : "var(--bg-card)",
        border:      `1px solid ${hovered ? domain.color : "var(--border)"}`,
        padding:     "18px 12px",
        cursor:      "pointer",
        textAlign:   "center",
        transition:  "all 0.15s ease",
        boxShadow:   hovered ? `0 0 14px ${domain.color}44` : "none",
        transform:   hovered ? "translateY(-2px)" : "none",
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 8 }}>{domain.emoji}</div>
      <div style={{
        fontFamily:   "var(--font-display)",
        fontSize:     15,
        letterSpacing: 1,
        color:        hovered ? domain.color : "var(--text)",
        transition:   "color 0.15s",
        lineHeight:   1.2,
      }}>
        {domain.label.toUpperCase()}
      </div>
    </button>
  );
}
