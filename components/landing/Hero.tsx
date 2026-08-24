"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import GradientMesh from "@/components/layout/GradientMesh";

const titleWords = ["Discover", "Your", "Professional", "Aura"];

interface HeroProps {
  startAnimation: boolean;
}

export default function Hero({ startAnimation }: HeroProps) {
  const router = useRouter();
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!startAnimation) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      orbRef.current,
      { scale: 0, opacity: 0, filter: "blur(20px)" },
      { scale: 1, opacity: 1, filter: "blur(0px)", duration: 1.1 }
    )
      .fromTo(
        ".word-reveal",
        { y: 50, opacity: 0, filter: "blur(12px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.12,
        },
        "-=0.6"
      )
      .fromTo(
        ".hero-subtitle",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        "-=0.3"
      )
      .fromTo(
        ".hero-cta",
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.3"
      );

    gsap.to(orbRef.current, {
      y: -18,
      duration: 2.6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: 1.2,
    });
  }, [startAnimation]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <GradientMesh />

      <div className="relative z-10 flex flex-col items-center">
        <div
          ref={orbRef}
          className="relative mb-10 h-40 w-40 rounded-full opacity-0"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #a78bfa, #7c3aed 45%, #4c1d95 80%)",
            boxShadow:
              "0 0 60px 10px rgba(167,139,250,0.45), 0 0 120px 40px rgba(124,58,237,0.25)",
          }}
        />

        <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          {titleWords.map((word, i) => (
            <span key={i} className="word-reveal mr-3 inline-block opacity-0">
              <span className={i >= 2 ? "text-violet-400" : ""}>{word}</span>
            </span>
          ))}
        </h1>

        <p className="hero-subtitle relative mt-6 max-w-xl text-lg text-zinc-400 opacity-0">
          Answer a few quick questions and watch your career identity take shape
          as a living, glowing orb — built for you, by AI.
        </p>

        <button
          onClick={() => router.push("/quiz")}
          className="hero-cta group relative mt-10 overflow-hidden rounded-full bg-violet-500 px-8 py-3 text-base font-medium text-white opacity-0 transition-transform hover:scale-105 active:scale-95"
        >
          <span
            className="pointer-events-none absolute inset-0 -z-10 rounded-full"
            style={{
              boxShadow: "0 0 25px 6px rgba(167,139,250,0.55)",
              animation: "pulseGlow 2.4s ease-in-out infinite",
            }}
          />
          <span className="relative z-10">Reveal My Aura</span>
          <span
            className="absolute inset-y-0 left-0 z-0 w-1/3 bg-white/25 opacity-0 group-hover:opacity-100"
            style={{ animation: "shineSweep 1.1s ease-in-out infinite" }}
          />
        </button>
      </div>
    </div>
  );
}