interface GradientMeshProps {
  primaryColor?: string;
  secondaryColor?: string;
}

export default function GradientMesh({
  primaryColor = "#7c3aed",
  secondaryColor = "#4c1d95",
}: GradientMeshProps) {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08060f]">
        <div
          className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full blur-[120px]"
          style={{
            background: primaryColor,
            opacity: 0.18,
            animation: "meshDrift1 14s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -bottom-40 -right-20 h-[450px] w-[450px] rounded-full blur-[120px]"
          style={{
            background: secondaryColor,
            opacity: 0.16,
            animation: "meshDrift2 18s ease-in-out infinite",
          }}
        />
        <div
          className="absolute left-1/2 top-1/3 h-[350px] w-[350px] -translate-x-1/2 rounded-full blur-[130px]"
          style={{
            background: primaryColor,
            opacity: 0.08,
            animation: "meshDrift3 16s ease-in-out infinite",
          }}
        />
      </div>
      <div className="noise-overlay" />
    </>
  );
}