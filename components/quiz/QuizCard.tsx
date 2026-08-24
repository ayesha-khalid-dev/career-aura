"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { QuizQuestion } from "@/lib/types";

interface QuizCardProps {
  question: QuizQuestion;
  onAnswer: (value: string) => void;
}

export default function QuizCard({ question, onAnswer }: QuizCardProps) {
  const optionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const buttons = optionsRef.current?.querySelectorAll(".option-btn");
    if (!buttons) return;

    gsap.fromTo(
      buttons,
      { opacity: 0, y: 16, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.45,
        ease: "back.out(1.7)",
        stagger: 0.08,
        delay: 0.15,
      }
    );
  }, [question]);

  return (
    <div className="quiz-card w-full max-w-md">
      <h2 className="mb-8 text-center text-2xl font-semibold text-white sm:text-3xl">
        {question.question}
      </h2>

      <div ref={optionsRef} className="flex flex-col gap-4">
        {question.options.map((option) => (
          <button
            key={option.value}
            onClick={() => onAnswer(option.value)}
            className="option-btn rounded-2xl border border-zinc-700 bg-zinc-900/60 px-6 py-4 text-left text-lg text-zinc-200 transition-all hover:border-violet-500 hover:bg-violet-500/10 hover:text-white hover:scale-[1.02] active:scale-[0.97]"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}