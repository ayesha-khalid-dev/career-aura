"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuraResult } from "@/lib/types";
import LoadingAura from "@/components/result/LoadingAura";
import AuraOrb from "@/components/orb/AuraOrb";
import AuraCard from "@/components/result/AuraCard";
import HomeButton from "@/components/layout/HomeButton";
import GradientMesh from "@/components/layout/GradientMesh";
import SideParticles from "@/components/layout/SideParticles";

export default function ResultPage() {
  const router = useRouter();
  const [aura, setAura] = useState<AuraResult | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("quizAnswers");

    if (!stored) {
      router.push("/quiz");
      return;
    }

    const answers = JSON.parse(stored);

    fetch("/api/generate-aura", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answers),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data: AuraResult) => setAura(data))
      .catch(() => setError(true));
  }, [router]);

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#08060f] px-6 text-center text-zinc-300">
        <p className="mb-4 text-lg">
          Something went wrong while forming your aura.
        </p>
        <button
          onClick={() => router.push("/quiz")}
          className="rounded-full bg-violet-500 px-6 py-2 text-white hover:bg-violet-400"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!aura) {
    return <LoadingAura />;
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center text-white">
      <GradientMesh
        primaryColor={aura.colorPalette.primary}
        secondaryColor={aura.colorPalette.secondary}
      />
      <SideParticles />

      <div className="relative z-10 flex flex-col items-center">

      <HomeButton />

      <AuraOrb colorPalette={aura.colorPalette} animationStyle={aura.animationStyle} />
      <h1 className="mt-4 text-3xl font-semibold">{aura.archetype}</h1>
      <p className="mt-4 max-w-md text-zinc-400">{aura.description}</p>

      <div className="mt-12">
        <AuraCard aura={aura} />
      </div>

      <button
        onClick={() => {
          sessionStorage.removeItem("quizAnswers");
          router.push("/quiz");
        }}
        className="mt-6 text-sm text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-300 hover:underline"
      >
        Retake Quiz
      </button>
      </div>
    </div>
  );
}