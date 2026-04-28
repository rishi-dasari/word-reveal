// src/hooks/useGame.js
// ─────────────────────────────────────────────────────────────
// useGame — Central Game Logic Hook
// ─────────────────────────────────────────────────────────────
//
//  PHASES:
//    "domain"   → player picks a domain
//    "level"    → player picks difficulty (only on first round)
//    "playing"  → active round
//    "won"      → round won
//    "lost"     → round lost (7 guesses used)
//    "levelup"  → shown after 7 wins on Level 1 or 2 before advancing
//
//  LEVEL PROGRESSION RULES:
//    - Player picks a level ONCE when starting a domain session.
//    - After each WON round, winsOnLevel increments.
//    - After 7 wins on Level 1 → phase becomes "levelup", then
//      auto-advances to Level 2.
//    - After 7 wins on Level 2 → phase becomes "levelup", then
//      auto-advances to Level 3.
//    - Level 3 has no win limit — plays indefinitely.
//    - LOST rounds do NOT increment winsOnLevel but keep the
//      player in the same domain/level.
//    - "Next Round" / "Try Again" always stays in the same
//      domain at whatever level progression decides.
//    - Going HOME resets everything including progression.
// ─────────────────────────────────────────────────────────────

import { useState, useCallback } from "react";
import { DOMAINS, getRandomWord } from "../data/wordBank";
import {
  MAX_GUESSES,
  calcWinScore,
  calcLetterScore,
  getEfficiencyLabel,
} from "../utils/scoring";

// How many wins are needed on a level before advancing
const WINS_TO_LEVEL_UP = 7;

export function useGame() {
  // ── Navigation / session state ────────────────────────────
  const [phase,        setPhase]        = useState("domain");
  const [domain,       setDomainKey]    = useState(null);
  const [level,        setLevel]        = useState(null);

  // ── Level progression tracking ────────────────────────────
  // Counts consecutive wins on the current level this session.
  // Resets to 0 when level advances.
  const [winsOnLevel,  setWinsOnLevel]  = useState(0);

  // ── Round state ───────────────────────────────────────────
  const [secretWord,   setSecretWord]   = useState("");
  const [clue,         setClue]         = useState("");
  const [revealed,     setRevealed]     = useState([]);
  const [guessHistory, setGuessHistory] = useState([]);
  const [guessesLeft,  setGuessesLeft]  = useState(MAX_GUESSES);
  const [usedLetters,  setUsedLetters]  = useState({});
  const [roundScore,   setRoundScore]   = useState(0);
  const [winLabel,     setWinLabel]     = useState("");

  // ── Session state ─────────────────────────────────────────
  const [totalScore,   setTotalScore]   = useState(0);
  // Words already played this session to avoid repeats
  const [usedWords,    setUsedWords]    = useState([]);

  // ── Animation flag ────────────────────────────────────────
  const [shakeBoard,   setShakeBoard]   = useState(false);

  // ─────────────────────────────────────────────────────────
  // _startRound(domainKey, lvl)
  // Internal helper — picks a new word and resets round state.
  // Called by selectLevel and nextRound.
  // ─────────────────────────────────────────────────────────
  const _startRound = useCallback((domainKey, lvl, currentUsedWords) => {
    const entry = getRandomWord(domainKey, currentUsedWords);
    if (!entry) return;

    const word = entry.word.toUpperCase();
    setSecretWord(word);
    setClue(entry.clue);
    setRevealed(new Array(word.length).fill(false));
    setGuessHistory([]);
    setGuessesLeft(MAX_GUESSES);
    setUsedLetters({});
    setRoundScore(0);
    setShakeBoard(false);
    setPhase("playing");
  }, []);

  // ─────────────────────────────────────────────────────────
  // selectDomain(key)
  // Called from DomainPicker. Moves to level selection.
  // ─────────────────────────────────────────────────────────
  const selectDomain = useCallback((key) => {
    setDomainKey(key);
    setPhase("level");
  }, []);

  // ─────────────────────────────────────────────────────────
  // selectLevel(lvl, domainKey)
  // Called from LevelPicker. Sets level and starts first round.
  // Also resets win counter since this is a fresh level choice.
  // ─────────────────────────────────────────────────────────
  const selectLevel = useCallback((lvl, domainKey) => {
    setLevel(lvl);
    setWinsOnLevel(0);
    _startRound(domainKey, lvl, usedWords);
  }, [_startRound, usedWords]);

  // ─────────────────────────────────────────────────────────
  // _handleWin(newRoundScore, guessesUsed, currentUsedWords)
  // Internal helper called when a round is won.
  // Checks level progression and either:
  //   a) Sets phase to "won" for normal next round
  //   b) Sets phase to "levelup" to trigger the level-up screen
  // ─────────────────────────────────────────────────────────
  const _handleWin = useCallback((finalScore, guessesUsed, newUsedWords, currentLevel) => {
    setTotalScore((t) => t + finalScore);
    setWinLabel(getEfficiencyLabel(guessesUsed));
    setUsedWords(newUsedWords);

    // Count this win
    const newWins = winsOnLevel + 1;

    // Level 3 has no cap — always go to "won"
    if (currentLevel === 3) {
      setWinsOnLevel(newWins);
      setPhase("won");
      return;
    }

    // Level 1 or 2: check if we've hit the threshold
    if (newWins >= WINS_TO_LEVEL_UP) {
      // Threshold reached — trigger level-up flow
      setWinsOnLevel(newWins); // keep count so screen can show it
      setPhase("levelup");
    } else {
      setWinsOnLevel(newWins);
      setPhase("won");
    }
  }, [winsOnLevel]);

  // ─────────────────────────────────────────────────────────
  // submitGuess(input)
  // Main game action. Handles letter and full-word guesses.
  // ─────────────────────────────────────────────────────────
  const submitGuess = useCallback((input) => {
    if (phase !== "playing") return;

    const value = input.trim().toUpperCase();
    if (!value) return;

    const isLetter = value.length === 1 && /^[A-Z]$/.test(value);
    const isWord   = value.length > 1;
    if (!isLetter && !isWord) return;

    // Don't re-guess a used letter
    if (isLetter && usedLetters[value]) return;

    const newGuessesLeft = guessesLeft - 1;

    if (isLetter) {
      // ── Letter guess ──────────────────────────────────────
      const matchPositions = [];
      for (let i = 0; i < secretWord.length; i++) {
        if (secretWord[i] === value) matchPositions.push(i);
      }

      const isCorrect = matchPositions.length > 0;
      const newRevealed = [...revealed];
      if (isCorrect) matchPositions.forEach((i) => { newRevealed[i] = true; });

      const newUsedLetters = {
        ...usedLetters,
        [value]: isCorrect ? "correct" : "absent",
      };

      const pts = isCorrect ? calcLetterScore(matchPositions.length, level) : 0;
      const newRoundScore = roundScore + pts;

      setRevealed(newRevealed);
      setUsedLetters(newUsedLetters);
      setGuessesLeft(newGuessesLeft);
      setGuessHistory((prev) => [...prev, {
        type: "letter", value, correct: isCorrect,
        positions: matchPositions, score: pts,
      }]);
      setRoundScore(newRoundScore);

      if (!isCorrect) triggerShake();

      const allRevealed = newRevealed.every(Boolean);

      if (allRevealed) {
        // Win via letters
        const guessesUsed = MAX_GUESSES - newGuessesLeft;
        const finalScore  = calcWinScore(secretWord.length, guessesUsed, level);
        const total       = newRoundScore + finalScore;
        setRoundScore(total);
        const newUsed = [...usedWords, secretWord];
        _handleWin(total, guessesUsed, newUsed, level);
        return;
      }

      if (newGuessesLeft === 0) {
        setUsedWords((w) => [...w, secretWord]);
        setPhase("lost");
      }

    } else {
      // ── Full word guess ───────────────────────────────────
      const isExact = value === secretWord;

      if (isExact) {
        const allTrue     = new Array(secretWord.length).fill(true);
        const guessesUsed = MAX_GUESSES - newGuessesLeft;
        const finalScore  = calcWinScore(secretWord.length, guessesUsed, level);
        const total       = roundScore + finalScore;

        setRevealed(allTrue);
        setGuessHistory((prev) => [...prev, {
          type: "word", value, correct: true, score: finalScore,
        }]);
        setGuessesLeft(newGuessesLeft);
        setRoundScore(total);
        const newUsed = [...usedWords, secretWord];
        _handleWin(total, guessesUsed, newUsed, level);

      } else {
        // Wrong word — reveal any positionally correct letters
        const newRevealed    = [...revealed];
        const newUsedLetters = { ...usedLetters };
        let partialPts = 0;

        for (let i = 0; i < Math.min(value.length, secretWord.length); i++) {
          if (value[i] === secretWord[i] && !newRevealed[i]) {
            newRevealed[i] = true;
            newUsedLetters[value[i]] = "correct";
            partialPts += calcLetterScore(1, level);
          }
        }

        const newRoundScore = roundScore + partialPts;
        setRevealed(newRevealed);
        setUsedLetters(newUsedLetters);
        setGuessHistory((prev) => [...prev, {
          type: "word", value, correct: false, score: partialPts,
        }]);
        setGuessesLeft(newGuessesLeft);
        setRoundScore(newRoundScore);
        triggerShake();

        if (newGuessesLeft === 0) {
          setUsedWords((w) => [...w, secretWord]);
          setPhase("lost");
        }
      }
    }
  }, [phase, secretWord, revealed, usedLetters, guessesLeft,
      roundScore, level, usedWords, _handleWin]);

  // ─────────────────────────────────────────────────────────
  // nextRound()
  // Called by "Next Round" (won) or "Try Again" (lost).
  // Stays in same domain. Uses current level (no level change).
  // ─────────────────────────────────────────────────────────
  const nextRound = useCallback(() => {
    _startRound(domain, level, usedWords);
  }, [domain, level, usedWords, _startRound]);

  // ─────────────────────────────────────────────────────────
  // advanceLevel()
  // Called from the LevelUp screen when player taps Continue.
  // Increments level and starts a new round immediately.
  // ─────────────────────────────────────────────────────────
  const advanceLevel = useCallback(() => {
    const nextLevel = Math.min(level + 1, 3); // cap at 3
    setLevel(nextLevel);
    setWinsOnLevel(0);
    _startRound(domain, nextLevel, usedWords);
  }, [level, domain, usedWords, _startRound]);

  // ─────────────────────────────────────────────────────────
  // goHome()
  // Resets everything back to domain picker.
  // ─────────────────────────────────────────────────────────
  const goHome = useCallback(() => {
    setPhase("domain");
    setDomainKey(null);
    setLevel(null);
    setWinsOnLevel(0);
    setSecretWord("");
    setClue("");
    setRevealed([]);
    setGuessHistory([]);
    setGuessesLeft(MAX_GUESSES);
    setUsedLetters({});
    setRoundScore(0);
    setShakeBoard(false);
  }, []);

  // ─────────────────────────────────────────────────────────
  // goBack()
  // Navigate back one screen:
  //   playing/won/lost → level picker (if first round) or domain
  //   level picker     → domain picker
  //   domain           → nothing (already home)
  // ─────────────────────────────────────────────────────────
  const goBack = useCallback(() => {
    if (phase === "level") {
      setPhase("domain");
      setDomainKey(null);
    } else if (["playing", "won", "lost", "levelup"].includes(phase)) {
      // Go back to home — mid-game back means abandon round
      goHome();
    }
  }, [phase, goHome]);

  // ─────────────────────────────────────────────────────────
  // triggerShake() — briefly animate the board on wrong guess
  // ─────────────────────────────────────────────────────────
  function triggerShake() {
    setShakeBoard(true);
    setTimeout(() => setShakeBoard(false), 600);
  }

  // ── Derived values ────────────────────────────────────────
  const guessesUsed = MAX_GUESSES - guessesLeft;
  const domainData  = domain ? DOMAINS[domain] : null;
  const displayWord = secretWord
    ? secretWord.split("").map((ch, i) => (revealed[i] ? ch : null))
    : [];

  // Progress bar: how many wins toward the next level-up
  // (0–7, only relevant on levels 1 and 2)
  const winsProgress    = level === 3 ? null : winsOnLevel;
  const winsRequired    = WINS_TO_LEVEL_UP;

  return {
    phase,
    domain,
    domainData,
    level,
    winsOnLevel,
    winsProgress,
    winsRequired,
    secretWord,
    clue,
    displayWord,
    revealed,
    guessHistory,
    guessesLeft,
    guessesUsed,
    usedLetters,
    totalScore,
    roundScore,
    winLabel,
    shakeBoard,
    maxGuesses:   MAX_GUESSES,
    // Actions
    selectDomain,
    selectLevel,
    submitGuess,
    nextRound,
    advanceLevel,
    goHome,
    goBack,
  };
}
