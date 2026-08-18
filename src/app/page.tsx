"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getBestScore } from "../lib/storage";
import gayleStrom from "../images/Gayle_Strom.png";

const navItems = ["Home", "How to Play"];

const stripItems = [
  {
    label: "100% Verified Records",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
        <path d="M12 3.5 18.5 6v5.2c0 4.2-2.8 7.8-6.5 9.3-3.7-1.5-6.5-5.1-6.5-9.3V6L12 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m8.9 12 2 2 4.2-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Quick & Addictive",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
        <path d="m13 2-7 12h5l-1 8 8-13h-5l0-7Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Test Your Knowledge",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
        <path d="M5 19v-6M12 19V5M19 19v-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

const featureItems = [
  {
    title: "MIXED FORMATS",
    lines: ["Every round randomly loads either", "an IPL or T20I highest score."],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
        <path d="M16 3h5v5M4 20l17-17M21 16v5h-5M15 15l6 6M4 4l6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "DYNAMIC CARDS",
    lines: ["Beautiful player cards with team", "colors and milestone moments."],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
        <path d="M5 5.5h14v13H5z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 9h3M14 9h2M14 12h2M8 15h8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="9.5" cy="12" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "STRICT & FAIR",
    lines: ["No fillers. Only verified highest", "individual scores. Always."],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
        <path d="M12 3.5 19 6v5.4c0 4.1-2.9 7.7-7 9.1-4.1-1.4-7-5-7-9.1V6l7-2.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m8.8 12.1 2.1 2.1 4.5-4.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const statItems = [
  {
    label: "PLAYERS",
    value: "500+",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8">
        <path d="M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM15.5 10a2.5 2.5 0 1 0 0-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M3.5 19v-1.2c0-2.6 2.2-4.3 5-4.3s5 1.7 5 4.3V19M15.5 13.5c2.8.1 5 1.8 5 4.3V19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "SCORES VERIFIED",
    value: "100%",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 text-[#D99A18]">
        <path d="M8 4h8v4.5c0 3.5-1.8 5.7-4 6.5-2.2-.8-4-3-4-6.5V4Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 6H4.5c0 3 1.1 4.8 4.1 5.3M16 6h3.5c0 3-1.1 4.8-4.1 5.3M12 15v3.5M8.5 20h7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "GAME MODE",
    value: "HIGHER / LOWER",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8">
        <path d="m13 3-7 9h5l-1 9 8-11h-5l0-7Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="m16 6 3-3 2 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "SKILL TESTED",
    value: "KNOWLEDGE",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 12 20 4M17 4h3v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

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
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 text-[#D99A18]">
              <path d="M8 4h8v4.2c0 3.1-1.8 5.1-4 5.8-2.2-.7-4-2.7-4-5.8V4Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M8 6H5c0 2.8 1 4.3 3.2 4.8M16 6h3c0 2.8-1 4.3-3.2 4.8M12 14v3M9 20h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span>Personal Best</span>
            <span className="font-black text-[#D99A18]">{bestScore}</span>
          </div>
          <Link
            href="/play"
            className="flex h-[34px] w-[102px] items-center justify-center gap-3 rounded-[6px] bg-[#07152D] text-[12px] font-bold text-white shadow-[0_8px_18px_rgba(7,21,45,0.16)] transition hover:bg-[#0B1F40]"
          >
            Play Now
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
              <path d="m9 6 9 6-9 6V6Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}

function ScoreCard({
  variant,
  className,
}: {
  variant: "front" | "back";
  className?: string;
}) {
  const isFront = variant === "front";
  const card = isFront
    ? {
        label: "HIGHEST IPL SCORE",
        score: "175*",
        player: "CHRIS GAYLE",
        detail: "RCB vs PWI",
        year: "2013",
        image: gayleStrom.src,
        fallbackImage: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Chris_Gayle_IPL_2011.jpg",
      }
    : {
        label: "HIGHEST T20I SCORE",
        score: "122*",
        player: "CHRIS GAYLE",
        detail: "RCB vs PWI",
        year: "2013",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/79/Aaron_Finch_%2852956630970%29_%28cropped%29.jpg",
        fallbackImage: "",
      };

  return (
    <article
      className={[
        "absolute overflow-hidden rounded-[14px] border",
        isFront
          ? "h-[340px] w-[340px] border-[#0D1C34] bg-[#07152D] text-white shadow-[0_24px_45px_rgba(7,21,45,0.27)]"
          : "h-[250px] w-[200px] border-[#E8E1D3] bg-[#EDE6D8] text-[#07152D] shadow-[0_16px_28px_rgba(96,76,42,0.12)]",
        className ?? "",
      ].join(" ")}
    >
      <div className={isFront ? "absolute inset-0 bg-[#07152D]" : "absolute inset-0 bg-[#EDE6D8]"} />
      <img
        src={card.image}
        alt={card.player}
        className={[
          "absolute bottom-0 object-cover",
          isFront
            ? "right-[-28px] bottom-[-4px] h-[310px] w-[270px] object-[58%_16%] opacity-95 saturate-110 contrast-105"
            : "right-[-26px] bottom-[-4px] h-[178px] w-[170px] grayscale object-[50%_18%] opacity-70",
        ].join(" ")}
        onError={(event) => {
          if (card.fallbackImage && event.currentTarget.src !== card.fallbackImage) {
            event.currentTarget.src = card.fallbackImage;
          }
        }}
      />
      {isFront ? (
        <>
          <div className="absolute inset-y-0 left-0 w-[54%] bg-[#07152D]/96" />
          <div className="absolute inset-y-0 right-0 w-[52%] bg-gradient-to-l from-transparent via-[#07152D]/5 to-[#07152D]/70" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07152D]/90 to-transparent" />
        </>
      ) : (
        <div className="absolute inset-x-0 bottom-0 h-20 bg-[#EDE6D8]/85" />
      )}

      <div className={["relative z-10 flex h-full flex-col", isFront ? "p-9" : "p-7"].join(" ")}>
        <p className={isFront ? "text-[12px] font-black uppercase text-white" : "text-[11px] font-black uppercase text-[#07152D]"}>
          {card.label}
        </p>
        <p className={isFront ? "mt-6 text-[76px] font-black leading-[0.82] tracking-[-0.07em] text-[#D99A18]" : "mt-5 text-[47px] font-black leading-[0.82] tracking-[-0.07em]"}>
          {card.score}
        </p>
        <p className={isFront ? "mt-5 text-[12px] font-black" : "mt-5 text-[11px] font-black"}>{card.player}</p>
        <p className={isFront ? "mt-3 text-[11px] font-semibold text-white/70" : "mt-3 text-[10px] font-semibold text-[#07152D]/65"}>{card.detail}</p>
        <p className={isFront ? "mt-2 text-[11px] font-semibold text-white/70" : "mt-2 text-[10px] font-semibold text-[#07152D]/65"}>{card.year}</p>
        {isFront && (
          <div className="mt-auto flex items-end gap-5">
            <span className="text-[14px] font-medium text-white/90">01 / 06</span>
            <span className="mb-1 h-px flex-1 bg-[#D99A18]/55" />
          </div>
        )}
      </div>
    </article>
  );
}

function Hero() {
  return (
    <section className="relative border-b border-[#E8E5DE]">
      <div className="mx-auto grid min-h-[360px] max-w-[1320px] grid-cols-1 items-center px-6 py-10 lg:grid-cols-[0.98fr_1.02fr] lg:px-10 lg:py-0">
        <div className="relative z-10 pt-2">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-31 bg-[#D99A18]" />
            <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#07152D]">The Ultimate Cricket Challenge</span>
          </div>
          <h1 className="max-w-[590px] text-[48px] font-black uppercase leading-[0.98] tracking-[-0.045em] text-[#07152D] sm:text-[62px] lg:text-[68px]">
            Know Cricket?
            <span className="block text-[#D99A18]">Prove It.</span>
          </h1>
          <p className="mt-7 max-w-[570px] text-[17px] font-medium leading-8 text-[#2F3745]">
            Compare the highest individual scores in IPL and T20I.
            <br />
            Guess higher or lower and keep your streak alive.
          </p>

          <div className="mt-8 flex flex-wrap gap-5">
            <Link
              href="/play"
              className="flex h-[38px] w-[154px] items-center justify-center gap-4 rounded-[6px] bg-[#D99A18] text-[12px] font-black uppercase text-[#07152D] transition hover:bg-[#C98D12]"
            >
              Start Playing
              <span className="text-lg leading-none">-&gt;</span>
            </Link>
            <Link
              href="/how-to-play"
              className="flex h-[38px] w-[147px] items-center justify-center gap-3 rounded-[6px] border border-[#D7C7A8] bg-[#FFFDFC] text-[12px] font-black uppercase text-[#07152D] transition hover:border-[#D99A18]"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path d="m10.5 8.8 5 3.2-5 3.2V8.8Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
              How To Play
            </Link>
          </div>

          <FeatureStrip />
        </div>

        <div className="relative mt-10 h-[330px] lg:mt-0">
          <ContourLines />
          <ScoreCard variant="front" className="left-[10%] top-[8px] z-10 -rotate-[3deg] max-sm:left-[2%]" />
        </div>
      </div>
    </section>
  );
}

function FeatureStrip() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-y-3 text-[12px] font-semibold text-[#07152D]">
      {stripItems.map((item, index) => (
        <div key={item.label} className="flex items-center">
          <span className="mr-3 text-[#07152D]">{item.icon}</span>
          <span>{item.label}</span>
          {index < stripItems.length - 1 && <span className="mx-7 h-5 w-px bg-[#D7D2C8]" />}
        </div>
      ))}
    </div>
  );
}

function ContourLines() {
  return (
    <div className="pointer-events-none absolute bottom-0 right-0 h-[240px] w-[360px] overflow-hidden opacity-35">
      {Array.from({ length: 7 }).map((_, index) => (
        <span
          key={index}
          className="absolute rounded-[45%] border border-[#D99A18]/30"
          style={{
            width: `${230 + index * 34}px`,
            height: `${78 + index * 20}px`,
            right: `${-58 - index * 12}px`,
            bottom: `${-7 + index * 15}px`,
            transform: "rotate(-12deg)",
          }}
        />
      ))}
    </div>
  );
}

function FeatureSection() {
  return (
    <section className="mx-auto max-w-[1320px] px-6 pb-5 pt-5 lg:px-10">
      <div className="mb-7 text-center">
        <p className="text-[11px] font-black uppercase tracking-[0.08em] text-[#07152D]">Built For True Cricket Fans</p>
        <span className="mx-auto mt-3 block h-px w-13 bg-[#D99A18]" />
      </div>

      <div className="mx-auto grid max-w-[1030px] grid-cols-1 gap-y-8 md:grid-cols-3">
        {featureItems.map((feature, index) => (
          <div
            key={feature.title}
            className={[
              "flex items-center gap-7 px-6",
              index > 0 ? "md:border-l md:border-[#D7D2C8]" : "",
            ].join(" ")}
          >
            <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-full border border-[#D9B76C] text-[#07152D]">
              {feature.icon}
            </div>
            <div>
              <h2 className="text-[13px] font-black text-[#07152D]">{feature.title}</h2>
              <p className="mt-3 text-[12px] font-medium leading-[1.75] text-[#333B48]">
                {feature.lines[0]}
                <br />
                {feature.lines[1]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="mx-auto w-full max-w-[1100px] px-6 pb-8">
      <div className="mx-auto grid max-w-[910px] grid-cols-2 rounded-[8px] border border-[#E4DFD5] bg-[#FFFDFC] md:grid-cols-4">
        {statItems.map((item, index) => (
          <div
            key={item.label}
            className={[
              "flex h-[67px] items-center justify-center gap-5 px-5 text-[#07152D]",
              index > 0 ? "md:border-l md:border-[#E4DFD5]" : "",
              index % 2 === 1 ? "max-md:border-l max-md:border-[#E4DFD5]" : "",
              index > 1 ? "max-md:border-t max-md:border-[#E4DFD5]" : "",
            ].join(" ")}
          >
            {item.icon}
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.08em] text-[#07152D]/70">{item.label}</p>
              <p className="mt-1 text-[15px] font-black uppercase leading-none text-[#D99A18]">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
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
        <Hero />
        <FeatureSection />
        <StatsBar />
      </main>
    </div>
  );
}





