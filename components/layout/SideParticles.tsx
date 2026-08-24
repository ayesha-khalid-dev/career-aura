const LEFT_PARTICLES = [
  { top: "12%", size: 6, duration: 7, delay: 0 },
  { top: "28%", size: 3, duration: 9, delay: 1.2 },
  { top: "48%", size: 5, duration: 8, delay: 0.5 },
  { top: "65%", size: 4, duration: 10, delay: 2 },
  { top: "82%", size: 3, duration: 7.5, delay: 0.8 },
];

const RIGHT_PARTICLES = [
  { top: "18%", size: 4, duration: 8.5, delay: 0.3 },
  { top: "35%", size: 6, duration: 7, delay: 1.5 },
  { top: "55%", size: 3, duration: 9.5, delay: 0.6 },
  { top: "72%", size: 5, duration: 8, delay: 2.2 },
  { top: "88%", size: 4, duration: 6.5, delay: 1 },
];

interface ParticleDotProps {
  top: string;
  size: number;
  duration: number;
  delay: number;
  side: "left" | "right";
}

function ParticleDot({ top, size, duration, delay, side }: ParticleDotProps) {
  return (
    <div
      className="absolute rounded-full bg-violet-400"
      style={{
        top,
        [side]: "6%",
        width: size,
        height: size,
        opacity: 0.5,
        boxShadow: "0 0 8px 2px rgba(167,139,250,0.5)",
        animation: `sideFloat ${duration}s ease-in-out ${delay}s infinite`,
      }}
    />
  );
}

export default function SideParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 hidden sm:block">
      {LEFT_PARTICLES.map((p, i) => (
        <ParticleDot key={`l-${i}`} {...p} side="left" />
      ))}
      {RIGHT_PARTICLES.map((p, i) => (
        <ParticleDot key={`r-${i}`} {...p} side="right" />
      ))}
    </div>
  );
}