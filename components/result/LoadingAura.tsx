"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import GradientMesh from "@/components/layout/GradientMesh";

const PARTICLE_COUNT = 14;

const STATUS_MESSAGES = [
  "Analyzing your answers...",
  "Mapping your traits...",
  "Choosing your colors...",
  "Shaping your aura...",
];

export default function LoadingAura() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    const particles = containerRef.current?.querySelectorAll(".particle");
    if (!particles) return;

    particles.forEach((particle, i) => {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
      const radius = 120;
      const startX = Math.cos(angle) * radius;
      const startY = Math.sin(angle) * radius;

      gsap.fromTo(
        particle,
        { x: startX, y: startY, opacity: 0, scale: 0.4 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: "power2.inOut",
          delay: i * 0.05,
          repeat: -1,
          repeatDelay: 0.6,
        }
      );
    });

    gsap.to(".core-glow", {
      scale: 1.15,
      opacity: 0.9,
      duration: 1,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <GradientMesh />

      <div className="relative z-10 flex flex-col items-center">
        <div
          ref={containerRef}
          className="relative flex h-64 w-64 items-center justify-center"
        >
          <div
            className="core-glow absolute h-16 w-16 rounded-full"
            style={{
              background:
                "radial-gradient(circle, #c4b5fd 0%, #7c3aed 60%, transparent 80%)",
              boxShadow: "0 0 40px 12px rgba(124,58,237,0.5)",
            }}
          />

          {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
            <div
              key={i}
              className="particle absolute h-2.5 w-2.5 rounded-full bg-violet-400"
              style={{ boxShadow: "0 0 8px 2px rgba(167,139,250,0.7)" }}
            />
          ))}
        </div>

        <p key={statusIndex} className="fade-in-text mt-10 text-lg text-zinc-400">
          {STATUS_MESSAGES[statusIndex]}
        </p>
      </div>
    </div>
  );
}