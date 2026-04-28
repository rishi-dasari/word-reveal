// src/utils/scoring.js
// ─────────────────────────────────────────────────────────────
// SCORING SYSTEM
// ─────────────────────────────────────────────────────────────
// Score = Letter Placement Points × Guess Efficiency Multiplier
//
// Letter Placement Points:
//   Each correct letter placed in the right position = 10 pts.
//   So a 7-letter word guessed entirely correct = 70 base pts.
//
// Guess Efficiency Multiplier:
//   Guesses used → multiplier applied to the base score
//   1st guess:   ×5.0  (incredible — near perfect)
//   2nd guess:   ×4.0
//   3rd guess:   ×3.0
//   4th guess:   ×2.5
//   5th guess:   ×2.0
//   6th guess:   ×1.5
//   7th guess:   ×1.0  (just scraped through)
//
// Level Bonus (applied to FINAL score at round end):
//   Level 3 (hard — fewest hints): ×2.0
//   Level 2 (medium):              ×1.5
//   Level 1 (easy — most hints):   ×1.0
//
// Each correct letter guess also earns 5 pts immediately
// (single-letter guesses that land in the right place).
// ─────────────────────────────────────────────────────────────

export const MAX_GUESSES = 7;

// Multiplier for each guess number (index 0 = first guess)
const EFFICIENCY_MULTIPLIERS = [5.0, 4.0, 3.0, 2.5, 2.0, 1.5, 1.0];

// Bonus multiplier per difficulty level (1-indexed: levels 1, 2, 3)
const LEVEL_BONUS = { 1: 1.0, 2: 1.5, 3: 2.0 };

// Points per correctly placed letter
const PTS_PER_LETTER = 10;

// Points for a single correct letter guess (immediate reward)
export const PTS_SINGLE_LETTER = 5;

// ─────────────────────────────────────────────────────────────
// calcWinScore(wordLength, guessesUsed, level)
// → number (integer)
//
// Called when the player wins — either by guessing the full
// word or getting all letters through individual guesses.
//
// wordLength  : number — length of the secret word
// guessesUsed : number — 1-based count of guesses made
// level       : number — 1 | 2 | 3
// ─────────────────────────────────────────────────────────────
export function calcWinScore(wordLength, guessesUsed, level) {
  // Base: all letters correctly placed
  const base = wordLength * PTS_PER_LETTER;

  // Efficiency multiplier — clamp guessesUsed to valid range
  const idx = Math.min(MAX_GUESSES, Math.max(1, guessesUsed)) - 1;
  const efficiency = EFFICIENCY_MULTIPLIERS[idx];

  // Level bonus
  const levelMult = LEVEL_BONUS[level] ?? 1.0;

  return Math.round(base * efficiency * levelMult);
}

// ─────────────────────────────────────────────────────────────
// calcLetterScore(correctCount, level)
// → number
//
// Immediate score when a single-letter guess reveals some letters.
// correctCount : number — how many instances of that letter exist
// level        : number — 1 | 2 | 3
// ─────────────────────────────────────────────────────────────
export function calcLetterScore(correctCount, level) {
  const levelMult = LEVEL_BONUS[level] ?? 1.0;
  return Math.round(correctCount * PTS_SINGLE_LETTER * levelMult);
}

// ─────────────────────────────────────────────────────────────
// getEfficiencyLabel(guessesUsed) → string
// Returns a flavour label based on how quickly the player won.
// ─────────────────────────────────────────────────────────────
export function getEfficiencyLabel(guessesUsed) {
  if (guessesUsed === 1) return "TELEPATHIC";
  if (guessesUsed === 2) return "GENIUS";
  if (guessesUsed === 3) return "BRILLIANT";
  if (guessesUsed === 4) return "SHARP";
  if (guessesUsed === 5) return "SOLID";
  if (guessesUsed === 6) return "CLOSE CALL";
  return "MADE IT";
}
