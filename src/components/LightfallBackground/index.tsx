"use client";

import Lightfall from "@/components/Lightfall";
import { useChristmasTheme } from "@/providers/christmas-provider";

export default function LightfallBackground() {
  const { isChristmas } = useChristmasTheme();

  return (
    <Lightfall
      colors={
        isChristmas
          ? ["#ef4444", "#22c55e", "#fbbf24", "#f8fafc"]
          : ["#40e0d0", "#1e3a8a", "#ef4444"]
      }
      backgroundColor={isChristmas ? "#071a15" : "#0f172a"}
      speed={isChristmas ? 0.35 : 0.5}
      streakCount={isChristmas ? 8 : 6}
      streakWidth={1}
      streakLength={1}
      glow={0.6}
      density={0.05}
      twinkle={1}
      zoom={1.8}
      backgroundGlow={0.3}
      opacity={isChristmas ? 0.55 : 0.5}
      mouseInteraction={false}
      mouseStrength={0.6}
      mouseRadius={0.7}
    />
  );
}
