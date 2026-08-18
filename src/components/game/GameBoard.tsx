"use client";

import { useEffect } from "react";
import { GameItem } from "../../types/game";
import { useHigherLower } from "../../hooks/useHigherLower";
import CricketPlayerCard from "./CricketPlayerCard";
import ScoreBoard from "./ScoreBoard";
import AnswerButtons from "./AnswerButtons";
import GameOver from "./GameOver";

interface GameBoardProps {
  gameItems: GameItem[];
  onBackToHome: () => void;
}

export default function GameBoard({ gameItems, onBackToHome }: GameBoardProps) {
  const {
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
  } = useHigherLower(gameItems);

  // Automatically start game on mount
  useEffect(() => {
    startGame();
  }, [startGame]);

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing inside any input/textarea
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (gameState === "playing") {
        if (e.key === "ArrowUp" || e.key === "h" || e.key === "H") {
          e.preventDefault();
          chooseHigher();
        } else if (e.key === "ArrowDown" || e.key === "l" || e.key === "L") {
          e.preventDefault();
          chooseLower();
        }
      } else if (gameState === "game-over" || gameState === "idle") {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          restartGame();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [gameState, chooseHigher, chooseLower, restartGame]);

  if (gameState === "idle" || !currentItem || !nextItem) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[#D99A18] border-t-transparent rounded-sm animate-spin"></div>
        <p className="text-[#333B48] font-bold mt-4 animate-pulse">Preparing player deck...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 flex flex-col items-center justify-center relative min-h-[80vh] py-6">
      {gameState === "game-over" ? (
        <GameOver
          score={score}
          bestScore={bestScore}
          lastComparison={lastComparison}
          onRestart={restartGame}
          onHome={onBackToHome}
          isNewHighScore={isNewHighScore}
        />
      ) : (
        <>
          {/* Top Score Bar */}
          <ScoreBoard score={score} bestScore={bestScore} isNewHighScore={isNewHighScore} />

          {/* Cards Grid Arena */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-4 relative items-stretch max-w-4xl">
            {/* Left Card: Known Score */}
            <div key={`left-${currentItem.id}`} className="animate-fade-in-left h-[420px] sm:h-[460px]">
              <CricketPlayerCard item={currentItem} revealed={true} position="left" />
            </div>

            {/* Mobile VS and Desktop VS Graphic overlap */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center bg-white border border-[#D7D2C8] text-[#07152D] font-extrabold text-sm w-14 h-14 rounded-full shadow-sm z-30 select-none">
              VS
            </div>

            {/* Right Card: Hidden Score */}
            <div key={`right-${nextItem.id}`} className="animate-fade-in-right relative h-[420px] sm:h-[460px]">
              <CricketPlayerCard item={nextItem} revealed={revealed} position="right" />

              {/* Success / Tie / Error Overlay banners */}
              {gameState === "correct" && lastComparison && (
                <div className="absolute inset-0 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center rounded-sm z-40 border border-[#E4DFD5] animate-fade-in">
                  <div className="bg-[#07152D] text-white font-black text-xl px-6 py-3 rounded-sm uppercase tracking-widest shadow-sm">
                    {lastComparison.result === "same" ? "SAME! KEEP GOING" : "CORRECT!"}
                  </div>
                  <p className="text-[#333B48] text-xs font-semibold mt-3">
                    {lastComparison.result === "same" ? `Scores match (${lastComparison.current.value})` : "Great call. The streak continues."}
                  </p>
                </div>
              )}

              {gameState === "incorrect" && lastComparison && (
                <div className="absolute inset-0 bg-white/95 backdrop-blur-xs flex flex-col items-center justify-center rounded-sm z-40 border border-[#E4DFD5] animate-fade-in">
                  <div className="bg-red-600 text-white font-black text-xl px-6 py-3 rounded-sm uppercase tracking-widest shadow-sm">
                    WRONG CALL
                  </div>
                  <p className="text-[#333B48] text-sm font-bold mt-3">
                    The streak ends here.
                  </p>
                  <p className="text-[#07152D] text-xs font-semibold mt-1">
                    {lastComparison.next.playerName}&apos;s score: {lastComparison.next.formattedValue}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Action Prediction Controls */}
          <AnswerButtons
            onChooseHigher={chooseHigher}
            onChooseLower={chooseLower}
            disabled={gameState !== "playing"}
            gameState={gameState}
            lastComparison={lastComparison}
          />

          {/* Accessibility / Helper text */}
          <p className="hidden md:block text-[#333B48] text-xs mt-6 font-semibold uppercase tracking-wider bg-[#FAF9F6] px-4 py-2 rounded-sm border border-[#E4DFD5]">
            Keyboard Controls: <kbd className="bg-white text-[#07152D] px-1.5 py-0.5 rounded-sm border border-[#D7D2C8] mx-1 font-mono">↑</kbd> / <kbd className="bg-white text-[#07152D] px-1.5 py-0.5 rounded-sm border border-[#D7D2C8] mx-1 font-mono">H</kbd> for Higher • <kbd className="bg-white text-[#07152D] px-1.5 py-0.5 rounded-sm border border-[#D7D2C8] mx-1 font-mono">↓</kbd> / <kbd className="bg-white text-[#07152D] px-1.5 py-0.5 rounded-sm border border-[#D7D2C8] mx-1 font-mono">L</kbd> for Lower
          </p>
        </>
      )}
    </div>
  );
}
