"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { quizQuestions } from "@/lib/quizData";
import { QuizAnswers } from "@/lib/types";
import QuizCard from "@/components/quiz/QuizCard";
import ProgressBar from "@/components/quiz/ProgressBar";
import HomeButton from "@/components/layout/HomeButton";
import GradientMesh from "@/components/layout/GradientMesh";
import SideParticles from "@/components/layout/SideParticles";

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const cardWrapperRef = useRef<HTMLDivElement>(null);

  const currentQuestion = quizQuestions[currentIndex];
  const isFirstQuestion = currentIndex === 0;

  const animateOut = (direction: "forward" | "backward", onDone: () => void) => {
    gsap.to(cardWrapperRef.current, {
      opacity: 0,
      scale: 0.85,
      rotate: direction === "forward" ? -4 : 4,
      y: -20,
      duration: 0.25,
      ease: "power2.in",
      onComplete: onDone,
    });
  };

  const animateIn = (direction: "forward" | "backward") => {
    gsap.fromTo(
      cardWrapperRef.current,
      { opacity: 0, scale: 0.85, rotate: direction === "forward" ? 4 : -4, y: 20 },
      {
        opacity: 1,
        scale: 1,
        rotate: 0,
        y: 0,
        duration: 0.55,
        ease: "back.out(1.6)",
      }
    );
  };

  const handleAnswer = (value: string) => {
    const updatedAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(updatedAnswers);

    const isLastQuestion = currentIndex === quizQuestions.length - 1;

    animateOut("forward", () => {
      if (isLastQuestion) {
        sessionStorage.setItem("quizAnswers", JSON.stringify(updatedAnswers));
        router.push("/result");
        return;
      }

      setCurrentIndex((prev) => prev + 1);
      animateIn("forward");
    });
  };

  const handleBack = () => {
    if (isFirstQuestion) {
      router.push("/");
      return;
    }

    animateOut("backward", () => {
      setCurrentIndex((prev) => prev - 1);
      animateIn("backward");
    });
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <GradientMesh />
      <SideParticles />

      <div className="relative z-10 flex flex-col items-center">

      <HomeButton />

      <button
        onClick={handleBack}
        className="fixed left-20 top-6 z-20 flex h-10 items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/70 px-4 text-sm text-zinc-300 backdrop-blur transition-colors hover:border-violet-500 hover:text-white"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
        Back
      </button>

      <div className="mb-12 w-full max-w-md">
        <ProgressBar current={currentIndex + 1} total={quizQuestions.length} />
      </div>

      <div ref={cardWrapperRef}>
        <QuizCard question={currentQuestion} onAnswer={handleAnswer} />
      </div>
      </div>
    </div>
  );
}