"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { gameItems } from "../../data/cricket";
import { getBestScore } from "../../lib/storage";
import GameBoard from "../../components/game/GameBoard";

const navItems = ["Home", "How to Play", "Leaderboard", "About"];

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M8 4h8v4.2c0 3.1-1.8 5.1-4 5.8-2.2-.7-4-2.7-4-5.8V4Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m9.4 9.7 1.8 1.8 3.4-3.7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 14v3M9 20h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Header({ bestScore }: { bestScore: number }) {
  return (
    <header className="h-[52px] border-b border-[#E8E5DE] bg-[#FBFAF7]">
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="IETE HighScore home">
          <span className="text-[30px] font-black italic leading-none tracking-[-0.08em] text-[#07152D]">IETE</span>
          <span className="h-5 w-px bg-[#D7D2C8]" />
          <span className="text-xs font-extrabold uppercase tracking-[0.03em] text-[#D99A18]">HighScore</span>
        </Link>

        <nav className="hidden h-full items-center gap-11 text-[12px] font-semibold text-[#07152D] md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : item === "How to Play" ? "/how-to-play" : "#"}
              className="relative flex h-full items-center"
            >
              {item}
              {item === "Home" && <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#D99A18]" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden h-[34px] items-center gap-3 rounded-[6px] border border-[#E4DFD5] bg-[#FFFDFC] px-4 text-[12px] font-semibold text-[#07152D] sm:flex">
            <ShieldIcon className="h-4 w-4 text-[#D99A18]" />
            <span>Personal Best</span>
            <span className="font-black text-[#D99A18]">{bestScore}</span>
          </div>
          <Link
            href="/play"
            className="flex h-[34px] w-[102px] items-center justify-center gap-3 rounded-[6px] bg-[#07152D] text-[12px] font-bold text-white shadow-[0_8px_18px_rgba(7,21,45,0.16)] transition hover:bg-[#0B1F40]"
          >
            Play Now
            <span className="text-base leading-none">→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function PlayPage() {
  const router = useRouter();
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    const score = getBestScore();
    requestAnimationFrame(() => {
      setBestScore(score > 0 ? score : 0);
    });
  }, []);

  const handleBackToHome = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#07152D] flex flex-col">
      <Header bestScore={bestScore} />

      {/* Game Hero Section */}
      <section className="mx-auto max-w-[1320px] px-6 pt-8 pb-4 lg:px-10">
        <div className="max-w-2xl">
          <span className="inline-block h-[2px] w-12 bg-[#D99A18] mb-4" />
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#07152D]/70">
            THE ULTIMATE CRICKET CHALLENGE
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-black uppercase leading-[0.95] tracking-[-0.045em] text-[#07152D]">
            HIGHER OR<br />
            <span className="text-[#D99A18]">LOWER?</span>
          </h1>
          <p className="mt-4 text-sm font-medium text-[#333B48] leading-relaxed">
            Think you know cricket? Keep the streak alive.
          </p>
        </div>
      </section>

      {/* Main Game Arena */}
      <main className="flex-1 w-full flex flex-col items-center">
        <GameBoard gameItems={gameItems} onBackToHome={handleBackToHome} />
      </main>
    </div>
  );
}
