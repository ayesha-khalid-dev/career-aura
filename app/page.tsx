"use client";

import { useState } from "react";
import Hero from "@/components/landing/Hero";
import IntroLoader from "@/components/layout/IntroLoader";

export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}
      <Hero startAnimation={introDone} />
    </>
  );
}