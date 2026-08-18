"use client";

interface ScoreBoardProps {
  score: number;
  bestScore: number;
  isNewHighScore: boolean;
}

export default function ScoreBoard({ score, bestScore, isNewHighScore }: ScoreBoardProps) {
  return (
    <div className="flex items-center justify-center w-full max-w-md mx-auto px-4 mb-6">
      {/* Current Streak */}
      <div className="flex flex-col items-center bg-white border border-[#E4DFD5] rounded-sm py-3 px-6 shadow-sm w-[40%] text-center">
        <span className="text-[9px] font-black uppercase tracking-[0.12em] text-[#07152D]/60">
          Current Streak
        </span>
        <span className="text-3xl sm:text-4xl font-black tracking-tighter text-[#07152D] mt-1 animate-scale-up">
          {score}
        </span>
      </div>

      {/* VS Badge */}
      <div className="flex items-center justify-center bg-white border border-[#D7D2C8] text-[#07152D] font-black text-xs w-10 h-10 rounded-full shadow-sm mx-3 select-none">
        VS
      </div>

      {/* Personal Best */}
      <div className="flex flex-col items-center bg-white border border-[#E4DFD5] rounded-sm py-3 px-6 shadow-sm w-[40%] text-center relative">
        {isNewHighScore && (
          <div className="absolute -top-2 -right-2 bg-[#D99A18] text-[#07152D] text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm shadow-sm">
            New!
          </div>
        )}
        <span className="text-[9px] font-black uppercase tracking-[0.12em] text-[#07152D]/60">
          Personal Best
        </span>
        <span className="text-3xl sm:text-4xl font-black tracking-tighter text-[#D99A18] mt-1">
          {bestScore}
        </span>
      </div>
    </div>
  );
}
