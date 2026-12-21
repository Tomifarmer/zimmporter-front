"use client";

import Lightfall from "@/components/Lightfall";

export default function LightfallBackground({ christmas = false }: { christmas?: boolean }) {
  return (
    <Lightfall
      colors={
        christmas ? ["#ef4444", "#22c55e", "#fbbf24", "#f8fafc"] : ["#40e0d0", "#1e3a8a", "#ef4444"]
      }
      backgroundColor={christmas ? "#071a15" : "#0f172a"}
      speed={christmas ? 0.35 : 0.5}
      streakCount={christmas ? 8 : 6}
      streakWidth={1}
      streakLength={1}
      glow={0.6}
      density={0.05}
      twinkle={1}
      zoom={1.8}
      backgroundGlow={0.3}
      opacity={christmas ? 0.55 : 0.5}
      mouseInteraction={false}
      mouseStrength={0.6}
      mouseRadius={0.7}
    />
  );
}
