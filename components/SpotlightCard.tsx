"use client";
import { useRef, type ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
};

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(240, 180, 80, 0.11)",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = ref.current;
    const glow = glowRef.current;
    if (!card || !glow) return;
    const rect = card.getBoundingClientRect();
    glow.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    glow.style.setProperty("--sy", `${e.clientY - rect.top}px`);
  };

  const setOpacity = (value: string) => {
    if (glowRef.current) glowRef.current.style.opacity = value;
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setOpacity("1")}
      onMouseLeave={() => setOpacity("0")}
      onFocus={() => setOpacity("1")}
      onBlur={() => setOpacity("0")}
      className={`relative overflow-hidden border border-line bg-surface/60 transition-colors duration-300 hover:border-accent/45 ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(480px circle at var(--sx, 50%) var(--sy, 50%), ${spotlightColor}, transparent 45%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
