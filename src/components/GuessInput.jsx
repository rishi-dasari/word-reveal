// src/components/GuessInput.jsx
// ─────────────────────────────────────────────────────────────
// GuessInput — The main text input for guessing
// ─────────────────────────────────────────────────────────────
// Handles both single-letter and full-word guess types.
// Detects which type automatically:
//   - 1 character typed → treated as a letter guess
//   - Multiple characters → treated as a full-word guess
//
// Shows a toggle indicator so player knows which mode they're in.
// ─────────────────────────────────────────────────────────────

import React, { useRef, useEffect, useState } from "react";

// Props:
//   onSubmit    : function(value: string)
//   disabled    : boolean — true when round is over
//   guessesLeft : number
//   usedLetters : object — { A: "correct"|"absent" }
export default function GuessInput({ onSubmit, disabled, guessesLeft, usedLetters }) {
  const [value,   setValue]   = useState("");
  const [error,   setError]   = useState("");
  const inputRef = useRef(null);

  // Auto-focus on mount and when disabled changes to false
  useEffect(() => {
    if (!disabled) inputRef.current?.focus();
  }, [disabled]);

  // Clear error after 2 seconds
  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(""), 2000);
    return () => clearTimeout(t);
  }, [error]);

  const handleSubmit = () => {
    const v = value.trim().toUpperCase();
    if (!v || disabled) return;

    // Validate letters only
    if (!/^[A-Z]+$/.test(v)) {
      setError("Letters only!");
      return;
    }

    // Check if it's a single letter that was already tried
    if (v.length === 1 && usedLetters[v]) {
      setError(`"${v}" already tried!`);
      return;
    }

    onSubmit(v);
    setValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  // Determine input mode based on current value
  const mode = value.length <= 1 ? "LETTER" : "WORD";
  const modeColor = mode === "LETTER" ? "var(--lvl2)" : "var(--accent)";

  return (
    <div>
      {/* ── Mode indicator ─────────────────────────────────── */}
      <div style={{
        display:        "flex",
        justifyContent: "space-between",
        alignItems:     "center",
        marginBottom:   8,
      }}>
        <div style={{
          fontFamily:   "var(--font-mono)",
          fontSize:     10,
          letterSpacing: 2,
          color:        "var(--text-dim)",
        }}>
          {/* Show what type of guess is being made */}
          GUESS A{" "}
          <span style={{ color: modeColor }}>
            {mode === "LETTER" ? "LETTER" : "FULL WORD"}
          </span>
          {" "}— {guessesLeft} CHANCE{guessesLeft !== 1 ? "S" : ""} LEFT
        </div>

        {/* Small tip */}
        <div style={{
          fontFamily:  "var(--font-mono)",
          fontSize:    9,
          color:       "var(--text-faint)",
          letterSpacing: 1,
        }}>
          TYPE 1 LETTER OR FULL WORD
        </div>
      </div>

      {/* ── Input row ──────────────────────────────────────── */}
      <div style={{
        display:    "flex",
        gap:        8,
        background: "var(--bg-input)",
        border:     `1px solid ${error ? "#ff6b6b" : "var(--border-lit)"}`,
        padding:    "4px 4px 4px 16px",
        transition: "border-color 0.2s",
      }}>
        {/* Prompt */}
        <span style={{
          fontFamily:  "var(--font-mono)",
          fontSize:    18,
          color:       modeColor,
          alignSelf:   "center",
          flexShrink:  0,
          // Blinking cursor animation
          animation:   disabled ? "none" : "blink 1s step-end infinite",
        }}>
          &gt;
        </span>

        {/* Text input */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/[^a-zA-Z]/g, ""))}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={disabled ? "ROUND OVER" : "A  or  WORD..."}
          maxLength={30}
          style={{
            flex:        1,
            background:  "none",
            border:      "none",
            outline:     "none",
            fontFamily:  "var(--font-display)",
            fontSize:    "clamp(16px, 4vw, 22px)",
            letterSpacing: 4,
            color:       "var(--text)",
            padding:     "10px 0",
            caretColor:  "var(--accent)",
            textTransform: "uppercase",
          }}
        />

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          disabled={disabled || !value.trim()}
          style={{
            background:  (!disabled && value.trim()) ? "var(--accent)" : "var(--bg-raised)",
            color:       (!disabled && value.trim()) ? "#0f0f13" : "var(--text-dim)",
            border:      "none",
            padding:     "10px 20px",
            fontFamily:  "var(--font-display)",
            fontSize:    16,
            letterSpacing: 2,
            cursor:      (!disabled && value.trim()) ? "pointer" : "not-allowed",
            transition:  "all 0.15s",
            alignSelf:   "stretch",
          }}
        >
          GO
        </button>
      </div>

      {/* ── Error message ──────────────────────────────────── */}
      {error && (
        <div style={{
          fontFamily:  "var(--font-mono)",
          fontSize:    11,
          color:       "#ff6b6b",
          marginTop:   6,
          letterSpacing: 1,
          animation:   "fadeIn 0.2s ease",
        }}>
          ⚠ {error}
        </div>
      )}
    </div>
  );
}
