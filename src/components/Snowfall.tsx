"use client";

import { useEffect, useState, useRef } from "react";

interface Snowflake {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  swing: number;
  swingSpeed: number;
}

export default function Snowfall() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Create snowflakes with initial positions above viewport
    const flakes: Snowflake[] = [];
    const flakeCount = 50;

    for (let i = 0; i < flakeCount; i++) {
      flakes.push({
        id: i,
        x: Math.random() * 100,
        y: -10 - Math.random() * 100, // Start above viewport
        size: Math.random() * 1.2 + 0.4,
        speed: Math.random() * 0.2 + 0.15,
        opacity: Math.random() * 0.5 + 0.3,
        swing: Math.random() * 0.5 - 1,
        swingSpeed: Math.random() * 0.02 + 0.01,
      });
    }

    setSnowflakes(flakes);
  }, []);

  useEffect(() => {
    if (snowflakes.length === 0) return;

    let lastTime = 0;
    const animate = (currentTime: number) => {
      if (!lastTime) lastTime = currentTime;
      const deltaTime = currentTime - lastTime;

      if (deltaTime > 16) {
        // Limit to ~60fps
        setSnowflakes((prevFlakes) =>
          prevFlakes.map((flake) => {
            let newY = flake.y + flake.speed;
            let newX = flake.x; // No horizontal movement

            // Reset snowflake when it goes off screen
            if (newY > 110) {
              newY = -10 - Math.random() * 20;
              newX = Math.random() * 100;
            }

            return { ...flake, x: newX, y: newY };
          }),
        );
        lastTime = currentTime;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [snowflakes.length]);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute will-change-transform"
          style={{
            left: `${flake.x}%`,
            top: `${flake.y}%`,
            fontSize: `${flake.size}rem`,
            opacity: flake.opacity,
            transform: "translateZ(0)",
            filter: "drop-shadow(0 0 2px rgba(147, 197, 253, 0.6))",
            color: "#93c5fd",
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
}
