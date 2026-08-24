"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const PARTICLE_COUNT = 10;

interface IntroLoaderProps {
  onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: "power2.inOut",
          onComplete,
        });
      },
    });

    const particles = document.querySelectorAll(".intro-particle");

    particles.forEach((p, i) => {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
      const radius = 90;
      gsap.set(p, {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        opacity: 0,
      });
    });

    tl.to(".intro-particle", {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.9,
      stagger: 0.04,
      ease: "power2.in",
    })
      .fromTo(
        coreRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" },
        "-=0.3"
      )
      .to(coreRef.current, {
        scale: 1.4,
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
      })
      .fromTo(
        ".intro-word",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05 },
        "-=0.5"
      )
      .to({}, { duration: 0.4 });
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08060f]"
    >
      <div className="relative flex h-40 w-40 items-center justify-center">
        <div
          ref={coreRef}
          className="absolute h-10 w-10 rounded-full"
          style={{
            background: "radial-gradient(circle, #c4b5fd, #7c3aed 70%)",
            boxShadow: "0 0 30px 10px rgba(124,58,237,0.6)",
          }}
        />
        {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
          <div
            key={i}
            className="intro-particle absolute h-2 w-2 rounded-full bg-violet-400"
            style={{ boxShadow: "0 0 6px 2px rgba(167,139,250,0.7)" }}
          />
        ))}
      </div>

      <p className="mt-6 text-sm uppercase tracking-[0.3em] text-zinc-500">
        <span className="intro-word inline-block">Career</span>
        <span className="intro-word inline-block text-violet-400">Aura</span>
      </p>
    </div>
  );
}