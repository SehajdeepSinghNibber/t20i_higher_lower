"use client";

import { GameItem } from "../../types/game";

interface CricketPlayerCardProps {
  item: GameItem;
  revealed: boolean;
  position: "left" | "right";
}

export default function CricketPlayerCard({ item, revealed, position }: CricketPlayerCardProps) {
  const isIPL = item.format === "IPL";

  return (
    <div className="w-full h-full flex flex-col bg-white border border-[#D7D2C8] rounded-sm overflow-hidden shadow-sm">
      {/* Card Header: Format Label */}
      <div className="px-5 pt-5 pb-2">
        <span className={`text-[10px] font-black uppercase tracking-[0.15em] ${isIPL ? "text-[#D99A18]" : "text-[#07152D]"}`}>
          {item.format}
        </span>
      </div>

      {/* Player Name */}
      <div className="px-5 pb-2">
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#07152D] leading-tight">
          {item.playerName}
        </h2>
      </div>

      {/* Team / Country */}
      <div className="px-5 pb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#333B48]">
          {item.team}
        </span>
      </div>

      {/* Thin Divider */}
      <div className="mx-5 h-px bg-[#E4DFD5]" />

      {/* Fun Fact Section */}
      <div className="px-5 py-4 flex-grow">
        <div className="flex items-start gap-3">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#D99A18] mt-0.5" aria-hidden="true">
            <path d="M12 2a7 7 0 0 0-7 7v1a3 3 0 0 0 0 6v1a7 7 0 0 0 14 0v-1a3 3 0 0 0 0-6V9a7 7 0 0 0-7-7z" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          </svg>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#D99A18] mb-1">
              DID YOU KNOW?
            </p>
            <p className="text-xs font-medium leading-relaxed text-[#333B48]">
              {item.funFact}
            </p>
          </div>
        </div>
      </div>

      {/* Thin Divider */}
      <div className="mx-5 h-px bg-[#E4DFD5]" />

      {/* Score Section */}
      <div className="px-5 py-4 mt-auto">
        <p className="text-[9px] font-black uppercase tracking-[0.12em] text-[#07152D]/60 mb-2">
          {item.statistic}
        </p>
        {revealed || position === "left" ? (
          <span className="text-4xl sm:text-5xl font-black tracking-tighter text-[#07152D]">
            {item.formattedValue}
          </span>
        ) : (
          <span className="text-4xl sm:text-5xl font-black tracking-tighter text-[#D99A18] animate-pulse">
            ???
          </span>
        )}
      </div>
    </div>
  );
}
