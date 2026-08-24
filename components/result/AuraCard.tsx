"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { AuraResult } from "@/lib/types";

interface AuraCardProps {
  aura: AuraResult;
}

export default function AuraCard({ aura }: AuraCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setDownloading(true);

    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: "#08060f",
      });

      const link = document.createElement("a");
      link.download = `${aura.archetype.replace(/\s+/g, "-").toLowerCase()}-aura.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Download failed:", err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={cardRef}
        className="flex w-[340px] flex-col items-center rounded-3xl p-8 text-center"
        style={{
          background: `linear-gradient(160deg, ${aura.colorPalette.primary}22, #08060f 60%)`,
          border: `1px solid ${aura.colorPalette.primary}55`,
        }}
      >
        <div
          className="mb-6 h-24 w-24 rounded-full"
          style={{
            background: `radial-gradient(circle at 35% 30%, ${aura.colorPalette.secondary}, ${aura.colorPalette.primary} 60%, ${aura.colorPalette.glow} 100%)`,
            boxShadow: `0 0 40px 8px ${aura.colorPalette.glow}66`,
          }}
        />

        <p className="mb-1 text-xs uppercase tracking-widest text-zinc-400">
          CareerAura
        </p>
        <h2 className="mb-3 text-2xl font-semibold text-white">
          {aura.archetype}
        </h2>

        <div className="mb-4 flex flex-wrap justify-center gap-2">
          {aura.traits.map((trait) => (
            <span
              key={trait}
              className="rounded-full px-3 py-1 text-xs font-medium text-white"
              style={{ backgroundColor: `${aura.colorPalette.primary}40` }}
            >
              {trait}
            </span>
          ))}
        </div>

        <p className="text-sm leading-relaxed text-zinc-400">
          {aura.description}
        </p>
      </div>

      <button
        onClick={handleDownload}
        disabled={downloading}
        className="mt-6 rounded-full bg-violet-500 px-6 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105 hover:bg-violet-400 disabled:opacity-50"
      >
        {downloading ? "Preparing..." : "Download Aura Card"}
      </button>
    </div>
  );
}