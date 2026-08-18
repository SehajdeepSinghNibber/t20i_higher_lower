"use client";

import { useState, useEffect, useCallback } from "react";
import { GameItem, GameState } from "../types/game";
import { getRandomItem } from "../lib/random";
import { getBestScore, saveBestScore } from "../lib/storage";

export function useHigherLower(gameItems: GameItem[]) {
  const [currentItem, setCurrentItem] = useState<GameItem | null>(null);
  const [nextItem, setNextItem] = useState<GameItem | null>(null);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [revealed, setRevealed] = useState(false);
  const [lastComparison, setLastComparison] = useState<{
    current: GameItem;
    next: GameItem;
    guess: "higher" | "lower";
    result: "correct" | "incorrect" | "same";
  } | null>(null);
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  // Load high score on mount
  useEffect(() => {
    const score = getBestScore();
    requestAnimationFrame(() => {
      setBestScore(score);
    });
  }, []);

  const startGame = useCallback(() => {
    if (gameItems.length < 2) return;
    const first = getRandomItem(gameItems);
    const second = getRandomItem(gameItems, first);
    setCurrentItem(first);
    setNextItem(second);
    setScore(0);
    setGameState("playing");
    setRevealed(false);
    setLastComparison(null);
    setIsNewHighScore(false);
  }, [gameItems]);

  const chooseAnswer = useCallback(
    (guess: "higher" | "lower") => {
      if (gameState !== "playing" || !currentItem || !nextItem) return;

      setGameState("revealing");
      setRevealed(true);

      const currentVal = currentItem.value;
      const nextVal = nextItem.value;

      let result: "correct" | "incorrect" | "same" = "incorrect";

      if (nextVal === currentVal) {
        result = "same";
      } else if (guess === "higher" && nextVal > currentVal) {
        result = "correct";
      } else if (guess === "lower" && nextVal < currentVal) {
        result = "correct";
      }

      setLastComparison({
        current: currentItem,
        next: nextItem,
        guess,
        result,
      });

      if (result === "correct") {
        setGameState("correct");
        setScore((prev) => {
          const newScore = prev + 1;
          if (newScore > bestScore) {
            setBestScore(newScore);
            saveBestScore(newScore);
            setIsNewHighScore(true);
          }
          return newScore;
        });

        // Transition to next round after a delay
        setTimeout(() => {
          const higherItem = nextVal > currentVal ? nextItem : currentItem;
          setCurrentItem(higherItem);
          const newNext = getRandomItem(gameItems, higherItem);
          setNextItem(newNext);
          setRevealed(false);
          setGameState("playing");
        }, 1200);
      } else if (result === "same") {
        setGameState("correct"); // Highlight correct visual cue
        
        // Transition to next round after a delay, keep score unchanged
        setTimeout(() => {
          const higherItem = nextVal > currentVal ? nextItem : currentItem;
          setCurrentItem(higherItem);
          const newNext = getRandomItem(gameItems, higherItem);
          setNextItem(newNext);
          setRevealed(false);
          setGameState("playing");
        }, 1200);
      } else {
        setGameState("incorrect");
        
        // Wait and show game over
        setTimeout(() => {
          setGameState("game-over");
        }, 1500);
      }
    },
    [gameState, currentItem, nextItem, gameItems, bestScore]
  );

  const chooseHigher = useCallback(() => chooseAnswer("higher"), [chooseAnswer]);
  const chooseLower = useCallback(() => chooseAnswer("lower"), [chooseAnswer]);

  const restartGame = useCallback(() => {
    startGame();
  }, [startGame]);

  return {
    currentItem,
    nextItem,
    score,
    bestScore,
    gameState,
    revealed,
    lastComparison,
    isNewHighScore,
    startGame,
    chooseHigher,
    chooseLower,
    restartGame,
  };
}
