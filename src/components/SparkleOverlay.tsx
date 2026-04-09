"use client";

import { useEffect, useState } from "react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

export default function SparkleOverlay({ active }: { active: boolean }) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    if (!active) {
      setSparkles([]);
      return;
    }
    const generated: Sparkle[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 16 + 8,
      delay: Math.random() * 0.5,
    }));
    setSparkles(generated);
  }, [active]);

  if (!active || sparkles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute animate-sparkle-float text-yellow-300"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: `${s.size}px`,
            animationDelay: `${s.delay}s`,
          }}
        >
          ✨
        </span>
      ))}
    </div>
  );
}
