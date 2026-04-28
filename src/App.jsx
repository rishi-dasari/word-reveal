// src/App.jsx
// ─────────────────────────────────────────────────────────────
// App — Root Component / Phase Router
// ─────────────────────────────────────────────────────────────
// Phases:
//   "domain"  → DomainPicker
//   "level"   → LevelPicker
//   "playing" → PlayScreen
//   "won"     → PlayScreen + ResultBanner
//   "lost"    → PlayScreen + ResultBanner
//   "levelup" → LevelUpScreen (7 wins on level 1 or 2)
//
// Swipe-back gesture:
//   A right-swipe (≥60px horizontal, <40px vertical delta)
//   anywhere on the page triggers goBack() — same as pressing
//   the browser back button. Works on iOS and Android.
// ─────────────────────────────────────────────────────────────

import React, { useEffect, useRef } from "react";
import { useGame }        from "./hooks/useGame";
import DomainPicker       from "./components/DomainPicker";
import LevelPicker        from "./components/LevelPicker";
import HintBanner         from "./components/HintBanner";
import WordDisplay        from "./components/WordDisplay";
import GuessInput         from "./components/GuessInput";
import GuessTracker       from "./components/GuessTracker";
import LetterKeyboard     from "./components/LetterKeyboard";
import ResultBanner       from "./components/ResultBanner";
import LevelUpScreen      from "./components/LevelUpScreen";

// ── Swipe detection thresholds ────────────────────────────────
const SWIPE_MIN_X  = 60;   // minimum horizontal distance for a valid swipe (px)
const SWIPE_MAX_Y  = 40;   // maximum vertical movement allowed (keeps it horizontal)
const SWIPE_EDGE   = 40;   // how close to the left edge the swipe must START (px)
//                           (mimics iOS edge-swipe back gesture)

export default function App() {
  const game = useGame();

  // ── Refs to track touch start position ───────────────────
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  // ── Swipe gesture handler ─────────────────────────────────
  // Attaches to the document so it catches swipes anywhere.
  useEffect(() => {
    const handleTouchStart = (e) => {
      const touch = e.touches[0];
      touchStartX.current = touch.clientX;
      touchStartY.current = touch.clientY;
    };

    const handleTouchEnd = (e) => {
      if (touchStartX.current === null) return;

      const touch    = e.changedTouches[0];
      const deltaX   = touch.clientX - touchStartX.current;
      const deltaY   = Math.abs(touch.clientY - touchStartY.current);
      const startedNearLeftEdge = touchStartX.current <= SWIPE_EDGE;

      // Valid back swipe: rightward, mostly horizontal, from near the left edge
      if (
        deltaX >= SWIPE_MIN_X &&
        deltaY <= SWIPE_MAX_Y &&
        startedNearLeftEdge
      ) {
        game.goBack();
      }

      // Reset refs
      touchStartX.current = null;
      touchStartY.current = null;
    };

    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchend",   handleTouchEnd,   { passive: true });

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend",   handleTouchEnd);
    };
  }, [game.goBack]); // re-register whenever goBack identity changes

  return (
    <div style={{
      maxWidth: 600,
      margin:   "0 auto",
      padding:  "0 16px 60px",
    }}>

      {/* ── Persistent top bar (shown on all non-home screens) */}
      {game.phase !== "domain" && (
        <TopBar
          totalScore={game.totalScore}
          domain={game.domainData}
          level={game.level}
          winsProgress={game.winsProgress}
          winsRequired={game.winsRequired}
          onHome={game.goHome}
        />
      )}

      {/* ── Phase routing ─────────────────────────────────── */}

      {game.phase === "domain" && (
        <DomainPicker
          onSelect={game.selectDomain}
          totalScore={game.totalScore}
        />
      )}

      {game.phase === "level" && (
        <LevelPicker
          domain={game.domainData}
          domainKey={game.domain}
          onSelect={game.selectLevel}
          onBack={game.goBack}
        />
      )}

      {(game.phase === "playing" || game.phase === "won" || game.phase === "lost") && (
        <PlayScreen game={game} />
      )}

      {game.phase === "levelup" && (
        <LevelUpScreen
          currentLevel={game.level}
          nextLevel={Math.min(game.level + 1, 3)}
          totalScore={game.totalScore}
          domainData={game.domainData}
          onContinue={game.advanceLevel}
          onHome={game.goHome}
        />
      )}

    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// PlayScreen — Active round UI
// ═══════════════════════════════════════════════════════════
function PlayScreen({ game }) {
  const roundOver = game.phase === "won" || game.phase === "lost";

  return (
    <div>
      <HintBanner
        level={game.level}
        domainData={game.domainData}
        clue={game.clue}
        wordLength={game.secretWord.length}
        firstLetter={game.secretWord[0]}
      />

      {roundOver && (
        <ResultBanner
          won={game.phase === "won"}
          secretWord={game.secretWord}
          roundScore={game.roundScore}
          winLabel={game.winLabel}
          guessesUsed={game.guessesUsed}
          onNext={game.nextRound}
        />
      )}

      <WordDisplay
        displayWord={game.displayWord}
        shake={game.shakeBoard}
        won={game.phase === "won"}
        lost={game.phase === "lost"}
        secretWord={game.secretWord}
        level={game.level}
      />

      <GuessTracker
        guessesLeft={game.guessesLeft}
        guessesUsed={game.guessesUsed}
        maxGuesses={game.maxGuesses}
        guessHistory={game.guessHistory}
      />

      {!roundOver && (
        <GuessInput
          onSubmit={game.submitGuess}
          disabled={roundOver}
          guessesLeft={game.guessesLeft}
          usedLetters={game.usedLetters}
        />
      )}

      <LetterKeyboard
        usedLetters={game.usedLetters}
        onLetterClick={game.submitGuess}
        disabled={roundOver}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// TopBar — Persistent header
// ═══════════════════════════════════════════════════════════
// Shows:
//   - HOME button (top-left)
//   - Domain + level badge (centre)
//   - Total score (top-right)
//   - Level progress bar (below, only on levels 1 and 2)
// ═══════════════════════════════════════════════════════════
function TopBar({ totalScore, domain, level, winsProgress, winsRequired, onHome }) {
  const levelColor    = level ? ["", "var(--lvl1)", "var(--lvl2)", "var(--lvl3)"][level] : "var(--text-dim)";
  const levelColorHex = level ? ["", "#ff6b6b",    "#ffd166",    "#b8ff57"   ][level] : "#666";
  const showProgress  = level === 1 || level === 2; // no bar on level 3

  return (
    <div style={{
      borderBottom:  "1px solid var(--border)",
      marginBottom:  20,
      paddingBottom: showProgress ? 12 : 0,
    }}>

      {/* ── Main row ────────────────────────────────────── */}
      <div style={{
        display:        "flex",
        justifyContent: "space-between",
        alignItems:     "center",
        padding:        "14px 0 10px",
      }}>

        {/* Home button */}
        <button
          onClick={onHome}
          style={{
            background:  "none",
            border:      "1px solid var(--border)",
            color:       "var(--text-dim)",
            fontFamily:  "var(--font-mono)",
            fontSize:    10,
            letterSpacing: 2,
            padding:     "5px 12px",
            cursor:      "pointer",
          }}
        >
          ⌂ HOME
        </button>

        {/* Domain + level badge */}
        {domain && (
          <div style={{
            fontFamily:  "var(--font-mono)",
            fontSize:    10,
            letterSpacing: 2,
            color:       "var(--text-dim)",
            display:     "flex",
            alignItems:  "center",
            gap:         8,
          }}>
            <span>{domain.emoji}</span>
            <span style={{ color: domain.color }}>{domain.label.toUpperCase()}</span>
            {level && (
              <span style={{
                color:      levelColor,
                border:     `1px solid ${levelColor}`,
                padding:    "1px 6px",
                fontSize:   9,
              }}>
                LVL {level}
              </span>
            )}
          </div>
        )}

        {/* Score */}
        <div style={{
          fontFamily:   "var(--font-mono)",
          fontSize:     11,
          letterSpacing: 2,
          color:        "var(--accent)",
        }}>
          {totalScore.toLocaleString()} PTS
        </div>
      </div>

      {/* ── Level progress bar (levels 1 and 2 only) ────── */}
      {/* Shows how many wins toward the next level-up.
          7 filled segments = level complete.               */}
      {showProgress && (
        <div>
          {/* Label row */}
          <div style={{
            display:        "flex",
            justifyContent: "space-between",
            fontFamily:     "var(--font-mono)",
            fontSize:       9,
            letterSpacing:  2,
            color:          "var(--text-dim)",
            marginBottom:   5,
          }}>
            <span>LEVEL PROGRESS</span>
            <span style={{ color: levelColorHex }}>
              {winsProgress} / {winsRequired} WINS
            </span>
          </div>

          {/* Segment bar — one block per required win */}
          <div style={{
            display: "flex",
            gap:     3,
          }}>
            {Array.from({ length: winsRequired }).map((_, i) => {
              const filled = i < winsProgress;
              return (
                <div
                  key={i}
                  style={{
                    flex:       1,
                    height:     6,
                    background: filled ? levelColorHex : "var(--border)",
                    boxShadow:  filled ? `0 0 4px ${levelColorHex}88` : "none",
                    transition: "background 0.3s, box-shadow 0.3s",
                  }}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
