"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getBestScore } from "../../lib/storage";

const navItems = ["Home", "How to Play"];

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
              {item === "How to Play" && <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#D99A18]" />}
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
            <span className="text-base leading-none">-&gt;</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M8 4h8v4.2c0 3.1-1.8 5.1-4 5.8-2.2-.7-4-2.7-4-5.8V4Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m9.4 9.7 1.8 1.8 3.4-3.7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 14v3M9 20h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon({ direction }: { direction: "up" | "down" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
      {direction === "up" ? (
        <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M12 5v14M6.5 13.5 12 19l5.5-5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#D99A18]">{children}</p>;
}

function MiniPlayerCard({ player, stat, hidden = false }: { player: string; stat: string; hidden?: boolean }) {
  return (
    <div className="min-h-[156px] border border-[#E4DFD5] bg-[#FFFDFC] p-5 text-[#07152D]">
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#07152D]/55">Player</p>
      <h3 className="mt-2 text-[18px] font-black uppercase leading-none tracking-[-0.03em]">{player}</h3>
      <div className="mt-8 h-px w-full bg-[#E4DFD5]" />
      <p className="mt-4 text-[10px] font-black uppercase tracking-[0.08em] text-[#07152D]/60">Highest IPL Score</p>
      <p className="mt-2 text-[44px] font-black leading-none tracking-[-0.06em] text-[#D99A18]">{hidden ? "???" : stat}</p>
    </div>
  );
}

function FlowIcon({ index }: { index: number }) {
  const paths = [
    "M5 6h14v12H5z M8 10h8 M8 14h5",
    "M12 4v16 M6.5 9.5 12 4l5.5 5.5 M6.5 14.5 12 20l5.5-5.5",
    "M12 3.5 18.5 6v5.2c0 4.2-2.8 7.8-6.5 9.3-3.7-1.5-6.5-5.1-6.5-9.3V6L12 3.5Z",
  ];

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 text-[#D99A18]">
      <path d={paths[index]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProgressBlock({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "good" | "bad" }) {
  const toneClass = tone === "good" ? "border-emerald-700/25 bg-emerald-50/60" : tone === "bad" ? "border-red-700/25 bg-red-50/60" : "border-[#E4DFD5] bg-[#FFFDFC]";

  return <div className={["border px-5 py-4 text-center text-sm font-bold text-[#07152D]", toneClass].join(" ")}>{children}</div>;
}

export default function HowToPlayPage() {
  const [bestScore, setBestScore] = useState(12);

  useEffect(() => {
    const score = getBestScore();
    requestAnimationFrame(() => {
      setBestScore(score > 0 ? score : 12);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#07152D]">
      <Header bestScore={bestScore} />

      <main>
        <section className="border-b border-[#E8E5DE]">
          <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-10 lg:py-20">
            <div className="mb-8 flex items-center justify-center gap-4 md:justify-start">
              <span className="h-px w-28 bg-[#D99A18]" />
              <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#07152D]">The Ultimate Cricket Challenge</span>
            </div>
            <h1 className="max-w-[680px] text-center text-[56px] font-black uppercase leading-[0.92] tracking-[-0.055em] text-[#07152D] sm:text-[76px] md:text-left lg:text-[92px]">
              How To
              <span className="block text-[#D99A18]">Play.</span>
            </h1>
            <p className="mt-7 max-w-[610px] text-center text-[17px] font-medium leading-8 text-[#2F3745] md:text-left">
              Think you know cricket? Learn the rules, master the strategy, and build your streak.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 border-b border-[#E8E5DE] px-6 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-16">
          <div>
            <SectionLabel>01 - The Core Mechanic</SectionLabel>
            <h2 className="mt-5 max-w-[520px] text-[38px] font-black uppercase leading-[0.96] tracking-[-0.045em] sm:text-[48px]">
              Guess The Score.
              <span className="block">Keep The Streak.</span>
            </h2>
            <p className="mt-6 max-w-[520px] text-[15px] font-medium leading-8 text-[#394150]">
              Each round shows two cricket players. One player&apos;s highest score is revealed. Your job is to predict whether the next player&apos;s score is HIGHER or LOWER.
            </p>
          </div>

          <div className="border border-[#E4DFD5] bg-[#FDFBF7] p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <MiniPlayerCard player="Chris Gayle" stat="175" />
              <MiniPlayerCard player="Virat Kohli" stat="???" hidden />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4 text-[12px] font-black uppercase tracking-[0.08em]">
              <div className="flex h-[42px] items-center justify-center border border-[#E4DFD5] bg-white text-[#07152D]">&lt;- Lower</div>
              <div className="flex h-[42px] items-center justify-center bg-[#D99A18] text-[#07152D]">Higher -&gt;</div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] border-b border-[#E8E5DE] px-6 py-14 lg:px-10">
          <SectionLabel>02 - How A Round Works</SectionLabel>
          <div className="mt-8 grid grid-cols-1 border border-[#E4DFD5] bg-[#FFFDFC] md:grid-cols-3">
            {[
              ["SEE", "A player&apos;s highest score is revealed."],
              ["GUESS", "Choose whether the next player&apos;s score is higher or lower."],
              ["SURVIVE", "Get it right and the revealed player becomes the new benchmark."],
            ].map(([title, text], index) => (
              <div key={title} className={["min-h-[190px] p-7", index > 0 ? "border-t border-[#E4DFD5] md:border-l md:border-t-0" : ""].join(" ")}>
                <div className="flex items-center justify-between">
                  <span className="text-[38px] font-black leading-none tracking-[-0.06em] text-[#D99A18]">0{index + 1}</span>
                  <FlowIcon index={index} />
                </div>
                <h3 className="mt-8 text-[18px] font-black uppercase tracking-[-0.02em]">{title}</h3>
                <p className="mt-4 text-sm font-medium leading-7 text-[#394150]" dangerouslySetInnerHTML={{ __html: text }} />
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-9 border-b border-[#E8E5DE] px-6 py-14 lg:grid-cols-[0.82fr_1.18fr] lg:px-10">
          <div>
            <SectionLabel>The Benchmark Moves</SectionLabel>
            <h2 className="mt-5 text-[38px] font-black uppercase leading-[0.96] tracking-[-0.045em] sm:text-[48px]">Every Correct Guess Changes The Comparison.</h2>
            <p className="mt-6 border-l-2 border-[#D99A18] pl-5 text-[15px] font-semibold leading-8 text-[#07152D]">
              After every correct guess, the newly revealed player&apos;s score becomes the score you compare against in the next round.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-3">
              <p className="text-[11px] font-black uppercase tracking-[0.12em] text-red-700">Wrong Read</p>
              <ProgressBlock>Chris Gayle - <span className="text-[#D99A18]">175</span></ProgressBlock>
              <p className="text-center text-[#D99A18]">↓</p>
              <ProgressBlock>User chooses HIGHER</ProgressBlock>
              <p className="text-center text-[#D99A18]">↓</p>
              <ProgressBlock tone="bad">AB de Villiers - 133<br /><span className="text-red-700">Wrong: 133 &lt; 175</span></ProgressBlock>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-black uppercase tracking-[0.12em] text-emerald-700">Correct Flow</p>
              <ProgressBlock>Chris Gayle - <span className="text-[#D99A18]">175</span></ProgressBlock>
              <p className="text-center text-[#D99A18]">↓</p>
              <ProgressBlock>Virat Kohli - ???</ProgressBlock>
              <p className="text-center text-[#D99A18]">↓</p>
              <ProgressBlock>Choose LOWER</ProgressBlock>
              <p className="text-center text-[#D99A18]">↓</p>
              <ProgressBlock tone="good">Virat Kohli - 113<br /><span className="text-emerald-700">Correct. 113 becomes the benchmark.</span></ProgressBlock>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] border-b border-[#E8E5DE] px-6 py-14 lg:px-10">
          <SectionLabel>03 - Make Your Move</SectionLabel>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="border border-[#D99A18] bg-[#D99A18] p-7 text-[#07152D]">
              <button className="flex h-[66px] w-full items-center justify-center gap-3 bg-[#07152D] text-[20px] font-black uppercase text-white">
                <ArrowIcon direction="up" /> Higher
              </button>
              <h3 className="mt-7 text-[18px] font-black uppercase">Higher</h3>
              <p className="mt-3 text-sm font-semibold leading-7">Choose this when you think the hidden player&apos;s score will be greater than the current benchmark.</p>
            </div>
            <div className="border border-[#E4DFD5] bg-[#FFFDFC] p-7 text-[#07152D]">
              <button className="flex h-[66px] w-full items-center justify-center gap-3 border border-[#07152D] text-[20px] font-black uppercase">
                <ArrowIcon direction="down" /> Lower
              </button>
              <h3 className="mt-7 text-[18px] font-black uppercase">Lower</h3>
              <p className="mt-3 text-sm font-semibold leading-7 text-[#394150]">Choose this when you think the hidden player&apos;s score will be less than the current benchmark.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 border-b border-[#E8E5DE] px-6 py-14 lg:grid-cols-[0.75fr_1.25fr] lg:px-10">
          <div>
            <h2 className="text-[36px] font-black uppercase leading-[0.98] tracking-[-0.045em]">One Wrong Guess. Streak Over.</h2>
            <p className="mt-5 text-sm font-medium leading-7 text-[#394150]">Read the benchmark carefully. The game is strict, fast, and fair.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-emerald-700/25 bg-[#FFFDFC] p-6">
              <p className="text-[11px] font-black uppercase tracking-[0.1em] text-emerald-700">Correct Example</p>
              <div className="mt-5 space-y-2 text-sm font-bold text-[#07152D]">
                <p>Current score: <span className="text-[#D99A18]">175</span></p>
                <p>Prediction: LOWER</p>
                <p>Revealed: <span className="text-[#D99A18]">113</span></p>
                <p className="pt-3 text-emerald-700">✓ CORRECT</p>
              </div>
            </div>
            <div className="border border-red-700/25 bg-[#FFFDFC] p-6">
              <p className="text-[11px] font-black uppercase tracking-[0.1em] text-red-700">Incorrect Example</p>
              <div className="mt-5 space-y-2 text-sm font-bold text-[#07152D]">
                <p>Current score: <span className="text-[#D99A18]">113</span></p>
                <p>Prediction: HIGHER</p>
                <p>Revealed: <span className="text-[#D99A18]">78</span></p>
                <p className="pt-3 text-red-700">✕ WRONG</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1100px] px-6 py-14 lg:px-10">
          <div className="text-center">
            <SectionLabel>Build Your Streak</SectionLabel>
            <h2 className="mt-4 text-[38px] font-black uppercase tracking-[-0.045em]">No Limit. One Mistake.</h2>
            <p className="mx-auto mt-5 max-w-[580px] text-sm font-medium leading-7 text-[#394150]">Every correct prediction increases your streak. One incorrect prediction ends the run.</p>
          </div>
          <div className="mx-auto mt-9 grid max-w-[910px] grid-cols-1 border border-[#E4DFD5] bg-[#FFFDFC] md:grid-cols-3">
            {[
              ["01", "Current Streak"],
              ["05", "Correct Guesses"],
              ["∞", "No Limit"],
            ].map(([value, label], index) => (
              <div key={label} className={["flex h-[76px] items-center justify-center gap-5 px-5", index > 0 ? "border-t border-[#E4DFD5] md:border-l md:border-t-0" : ""].join(" ")}>
                <span className="text-[28px] font-black leading-none tracking-[-0.05em] text-[#D99A18]">{value}</span>
                <span className="text-[10px] font-black uppercase tracking-[0.1em] text-[#07152D]/70">{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 border-y border-[#E8E5DE] px-6 py-14 lg:grid-cols-2 lg:px-10">
          <div>
            <SectionLabel>One Game. Two Formats.</SectionLabel>
            <h2 className="mt-5 text-[38px] font-black uppercase leading-[0.96] tracking-[-0.045em]">IPL And T20I Can Appear Any Round.</h2>
            <p className="mt-6 text-sm font-medium leading-7 text-[#394150]">Every round can feature either a player&apos;s highest IPL score or highest T20I score. The format is revealed with the card, so stay sharp.</p>
            <div className="mt-7 flex gap-3">
              <span className="border border-[#D99A18] bg-[#D99A18] px-5 py-2 text-[11px] font-black uppercase tracking-[0.1em] text-[#07152D]">IPL</span>
              <span className="border border-[#E4DFD5] bg-[#FFFDFC] px-5 py-2 text-[11px] font-black uppercase tracking-[0.1em] text-[#07152D]">T20I</span>
            </div>
          </div>
          <div className="border border-[#E4DFD5] bg-[#FFFDFC] p-7">
            <ShieldIcon className="h-10 w-10 text-[#D99A18]" />
            <h2 className="mt-8 text-[28px] font-black uppercase tracking-[-0.04em]">100% Verified Records</h2>
            <p className="mt-5 text-sm font-medium leading-7 text-[#394150]">Player scores are based on verified individual batting records. No team totals. No combined scores. No filler data.</p>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 py-16 text-center lg:px-10 lg:py-20">
          <div className="mb-7 flex items-center justify-center gap-4">
            <span className="h-px w-24 bg-[#D99A18]" />
            <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#07152D]">Ready To Test Your Knowledge?</span>
            <span className="h-px w-24 bg-[#D99A18]" />
          </div>
          <h2 className="text-[46px] font-black uppercase leading-[0.95] tracking-[-0.055em] sm:text-[64px]">
            Think You Know Cricket?
            <span className="block text-[#D99A18]">Prove It.</span>
          </h2>
          <div className="mt-9 flex flex-wrap justify-center gap-5">
            <Link href="/play" className="flex h-[40px] w-[142px] items-center justify-center rounded-[6px] bg-[#D99A18] text-[12px] font-black uppercase text-[#07152D] transition hover:bg-[#C98D12]">
              Play Now -&gt;
            </Link>
            <Link href="/" className="flex h-[40px] w-[142px] items-center justify-center rounded-[6px] border border-[#D7C7A8] bg-[#FFFDFC] text-[12px] font-black uppercase text-[#07152D] transition hover:border-[#D99A18]">
              Back To Home
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
