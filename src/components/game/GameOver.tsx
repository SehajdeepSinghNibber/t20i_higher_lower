"use client";

import { GameItem } from "../../types/game";

interface GameOverProps {
  score: number;
  bestScore: number;
  lastComparison: {
    current: GameItem;
    next: GameItem;
    guess: "higher" | "lower";
    result: "correct" | "incorrect" | "same";
  } | null;
  onRestart: () => void;
  onHome: () => void;
  isNewHighScore: boolean;
}

export default function GameOver({
  score,
  bestScore,
  lastComparison,
  onRestart,
  onHome,
  isNewHighScore,
}: GameOverProps) {
  const showComparison = lastComparison !== null;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-xl mx-auto px-6 py-10 bg-white border border-[#E4DFD5] rounded-sm shadow-sm relative overflow-hidden animate-scale-up">
      {/* Header */}
      <h1 className="text-4xl sm:text-5xl font-black text-[#07152D] tracking-tighter uppercase mb-2">
        GAME OVER
      </h1>
      
      {isNewHighScore && (
        <div className="mb-6 px-4 py-1.5 bg-[#D99A18] text-[#07152D] font-black rounded-sm text-xs uppercase tracking-widest">
          New High Score!
        </div>
      )}

      {/* Score Grid */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-8 mt-2">
        <div className="flex flex-col items-center bg-[#FAF9F6] border border-[#E4DFD5] rounded-sm p-4 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#07152D]/60">Score</span>
          <span className="text-3xl font-black tracking-tighter text-[#07152D] mt-1">{score}</span>
        </div>
        <div className="flex flex-col items-center bg-[#FAF9F6] border border-[#E4DFD5] rounded-sm p-4 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#07152D]/60">Best</span>
          <span className="text-3xl font-black tracking-tighter text-[#D99A18] mt-1">{bestScore}</span>
        </div>
      </div>

      {/* Detailed Loss Breakdown */}
      {showComparison && (
        <div className="w-full bg-[#FAF9F6] border border-[#E4DFD5] rounded-sm p-5 mb-8 text-center">
          <h2 className="text-xs font-bold text-[#07152D]/60 uppercase tracking-widest mb-3">
            Final Comparison
          </h2>
          
          <div className="flex flex-col items-center gap-2">
            <div className="text-sm font-semibold text-[#333B48]">
              <span className="font-bold text-[#07152D]">{lastComparison.current.playerName}</span>
              <span className="mx-2 text-[#D7D2C8] font-bold">vs</span>
              <span className="font-bold text-[#07152D]">{lastComparison.next.playerName}</span>
            </div>

            <div className="flex items-center gap-4 mt-1.5 font-mono text-xl font-black text-[#333B48]">
              <span className="text-[#07152D]">{lastComparison.current.formattedValue}</span>
              <span className="text-red-600 font-bold">
                {lastComparison.current.value > lastComparison.next.value ? ">" : "<"}
              </span>
              <span className="text-[#07152D]">{lastComparison.next.formattedValue}</span>
            </div>

            <div className="mt-3 text-xs bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-sm">
              You predicted: <span className="font-bold uppercase text-[#07152D]">{lastComparison.guess}</span>, but the score was{" "}
              <span className="font-bold text-[#07152D]">
                {lastComparison.next.value > lastComparison.current.value ? "HIGHER" : "LOWER"}
              </span>!
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <button
          onClick={onRestart}
          className="flex-1 py-4 px-6 rounded-sm bg-[#D99A18] hover:bg-[#C98D12] active:scale-[0.97] text-[#07152D] font-black text-lg tracking-wide uppercase shadow-sm border border-[#D99A18] transition-all duration-300"
        >
          Play Again
        </button>
        <button
          onClick={onHome}
          className="flex-1 py-4 px-6 rounded-sm bg-white hover:bg-[#FAF9F6] active:scale-[0.97] text-[#07152D] font-bold text-lg tracking-wide uppercase border border-[#D7D2C8] transition-all duration-300"
        >
          Home
        </button>
      </div>
    </div>
  );
}
