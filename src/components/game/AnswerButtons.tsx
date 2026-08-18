"use client";

import { GameState } from "../../types/game";

interface AnswerButtonsProps {
  onChooseHigher: () => void;
  onChooseLower: () => void;
  disabled: boolean;
  gameState: GameState;
  lastComparison: {
    guess: "higher" | "lower";
    result: "correct" | "incorrect" | "same";
  } | null;
}

export default function AnswerButtons({
  onChooseHigher,
  onChooseLower,
  disabled,
  gameState,
  lastComparison,
}: AnswerButtonsProps) {
  const isHigherSelected = lastComparison?.guess === "higher";
  const isLowerSelected = lastComparison?.guess === "lower";
  const isRevealingOrChecking = gameState === "revealing" || gameState === "correct" || gameState === "incorrect";

  const getHigherStyles = () => {
    if (isRevealingOrChecking && isHigherSelected) {
      if (lastComparison?.result === "correct" || lastComparison?.result === "same") {
        return "bg-[#07152D] border-[#07152D] text-white scale-[0.97]";
      }
      return "bg-red-600 border-red-600 text-white scale-[0.97]";
    }
    return "bg-white border-[#D7D2C8] text-[#07152D] hover:border-[#D99A18] hover:shadow-md focus:ring-2 focus:ring-[#D99A18]/30 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";
  };

  const getLowerStyles = () => {
    if (isRevealingOrChecking && isLowerSelected) {
      if (lastComparison?.result === "correct" || lastComparison?.result === "same") {
        return "bg-[#07152D] border-[#07152D] text-white scale-[0.97]";
      }
      return "bg-red-600 border-red-600 text-white scale-[0.97]";
    }
    return "bg-white border-[#D7D2C8] text-[#07152D] hover:border-[#D99A18] hover:shadow-md focus:ring-2 focus:ring-[#D99A18]/30 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto px-4 mt-6">
      <button
        onClick={onChooseHigher}
        disabled={disabled}
        className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-sm border font-bold text-lg tracking-wide uppercase transition-all duration-300 shadow-sm ${getHigherStyles()}`}
        aria-label="Predict Higher Score"
      >
        <span>HIGHER</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
        </svg>
      </button>

      <button
        onClick={onChooseLower}
        disabled={disabled}
        className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-sm border font-bold text-lg tracking-wide uppercase transition-all duration-300 shadow-sm ${getLowerStyles()}`}
        aria-label="Predict Lower Score"
      >
        <span>LOWER</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
        </svg>
      </button>
    </div>
  );
}
