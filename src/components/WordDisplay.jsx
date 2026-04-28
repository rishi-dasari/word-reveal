// src/components/WordDisplay.jsx
// ─────────────────────────────────────────────────────────────
// WordDisplay — Blank/revealed letter tiles
// ─────────────────────────────────────────────────────────────
// Behaviour per level:
//
//   Level 1 & 2: blank tiles are shown for every unrevealed
//                letter — the classic hangman underline look.
//
//   Level 3: NO blank tiles shown. The row only renders tiles
//            for letters the player has already guessed correctly.
//            Unknown positions are completely invisible.
//            On win/loss the full word is revealed as normal.
//
// Props:
//   displayWord : (string|null)[]  — letter or null per position
//   shake       : boolean          — triggers shake on wrong guess
//   won         : boolean          — all tiles glow on win
//   lost        : boolean          — reveals missing letters on loss
//   secretWord  : string           — full word (for loss reveal)
//   level       : number           — 1 | 2 | 3 (controls blank visibility)
// ─────────────────────────────────────────────────────────────

import React from "react";

export default function WordDisplay({ displayWord, shake, won, lost, secretWord, level }) {
  if (!displayWord || displayWord.length === 0) return null;

  const roundOver = won || lost;

  // On Level 3, hide blank tile positions unless the round is over.
  // On win/loss we always show the full word regardless of level.
  const hideUnrevealedBlanks = level === 3 && !roundOver;

  // On Level 3 during play: only count revealed letters so the
  // word length hint isn't visible from the tile count.
  // We still map over the full array so indexes stay correct,
  // but blank tiles render as null (invisible) on Level 3.

  return (
    <div style={{
      display:        "flex",
      justifyContent: "center",
      flexWrap:       "wrap",
      gap:            8,
      margin:         "28px 0",
      // Shake animation on wrong guess
      animation:      shake ? "shake 0.5s ease" : "none",
      // Minimum height so the input doesn't jump when Level 3
      // has no visible tiles yet — prevents layout shift
      minHeight:      hideUnrevealedBlanks ? 0 : "clamp(46px, 11vw, 64px)",
    }}>

      {displayWord.map((letter, i) => {
        const isRevealed = letter !== null;
        const isLost     = lost && !isRevealed;

        // What to actually display in the tile
        const display = isRevealed
          ? letter
          : isLost
            ? secretWord[i]   // show answer on loss
            : null;

        // Level 3 during play: skip rendering blank tiles entirely.
        // Only render the tile if it has a letter to show.
        if (hideUnrevealedBlanks && !isRevealed) {
          return null;
        }

        return (
          <LetterTile
            key={i}
            letter={display}
            isRevealed={isRevealed}
            isLost={isLost}
            isWon={won}
            index={i}
          />
        );
      })}

      {/* Level 3 placeholder — shown when no letters guessed yet
          so the player knows the game is active              */}
      {hideUnrevealedBlanks && displayWord.every((l) => l === null) && (
        <div style={{
          fontFamily:   "var(--font-mono)",
          fontSize:     12,
          color:        "var(--text-dim)",
          letterSpacing: 3,
          padding:      "16px 0",
          textAlign:    "center",
          width:        "100%",
          border:       "1px dashed var(--border)",
          // Slow pulse to indicate this area is active
          animation:    "fadeIn 0.5s ease both",
        }}>
          START GUESSING — CORRECT LETTERS WILL APPEAR HERE
        </div>
      )}

    </div>
  );
}

// ── LetterTile ────────────────────────────────────────────────
// One individual square tile.
// Blank tiles show only a bottom border (underline style).
// Revealed tiles show the letter with a green glow.
function LetterTile({ letter, isRevealed, isLost, isWon, index }) {
  const size = "clamp(38px, 9vw, 56px)";

  let borderColor = "var(--blank)";
  let bgColor     = "var(--bg-card)";
  let textColor   = "var(--text)";
  let shadow      = "none";
  let animation   = "none";

  if (isWon && isRevealed) {
    // Win state — green glow, staggered bounce per tile
    borderColor = "var(--correct)";
    bgColor     = "var(--accent-dim)";
    textColor   = "var(--correct)";
    shadow      = "0 0 10px var(--accent-glow)";
    animation   = `winBounce 0.5s ease ${index * 50}ms both`;
  } else if (isLost) {
    // Loss state — dim red to show what the answer was
    borderColor = "#ff6b6b44";
    bgColor     = "#ff6b6b11";
    textColor   = "#ff6b6b99";
  } else if (isRevealed) {
    // Normal correct reveal — green glow, letter pops in
    borderColor = "var(--correct)";
    bgColor     = "var(--accent-dim)";
    textColor   = "var(--correct)";
    shadow      = "0 0 6px var(--accent-glow)";
    animation   = `letterReveal 0.4s ease ${index * 30}ms both`;
  }

  return (
    <div style={{
      width:          size,
      height:         size,
      display:        "flex",
      alignItems:     "center",
      justifyContent: "center",
      border:         `2px solid ${borderColor}`,
      background:     bgColor,
      boxShadow:      shadow,
      animation,
      // Blank tiles show only the bottom border — underline look
      borderWidth:    letter ? "2px" : "0 0 2px 0",
      transition:     "border-color 0.2s, background 0.2s",
    }}>
      {letter && (
        <span style={{
          fontFamily:   "var(--font-display)",
          fontSize:     "clamp(18px, 5vw, 28px)",
          color:        textColor,
          letterSpacing: 1,
          lineHeight:   1,
        }}>
          {letter}
        </span>
      )}
    </div>
  );
}
