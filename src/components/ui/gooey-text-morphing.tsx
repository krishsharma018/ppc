"use client";

import * as React from "react";
import { cn } from "./utils";

interface GooeyTextProps {
  texts: string[];
  morphTime?: number;
  cooldownTime?: number;
  className?: string;
  textClassName?: string;
}

// Ease-in-out function for smooth transitions
const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export function GooeyText({
  texts,
  morphTime = 1.2,
  cooldownTime = 1.5,
  className,
  textClassName
}: GooeyTextProps) {
  const text1Ref = React.useRef<HTMLSpanElement>(null);
  const text2Ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    let textIndex = texts.length - 1;
    let time = new Date();
    let morph = 0;
    let cooldown = cooldownTime;

    const setMorph = (fraction: number) => {
      if (text1Ref.current && text2Ref.current) {
        // Apply ease-in-out curve for smoother animation
        const easedFraction = easeInOutCubic(fraction);
        
        // Enhanced blur effect with smoother transitions
        const blur1 = Math.min(8 / (1 - easedFraction + 0.01) - 8, 100);
        const blur2 = Math.min(8 / (easedFraction + 0.01) - 8, 100);
        
        text2Ref.current.style.filter = `blur(${blur2}px)`;
        text2Ref.current.style.opacity = `${Math.pow(easedFraction, 0.3) * 100}%`;

        text1Ref.current.style.filter = `blur(${blur1}px)`;
        text1Ref.current.style.opacity = `${Math.pow(1 - easedFraction, 0.3) * 100}%`;
        
        // Add subtle scale for better morphing effect
        text2Ref.current.style.transform = `scale(${0.95 + easedFraction * 0.05})`;
        text1Ref.current.style.transform = `scale(${1 - easedFraction * 0.05})`;
      }
    };

    const doCooldown = () => {
      morph = 0;
      if (text1Ref.current && text2Ref.current) {
        text2Ref.current.style.filter = "";
        text2Ref.current.style.opacity = "100%";
        text2Ref.current.style.transform = "scale(1)";
        text1Ref.current.style.filter = "";
        text1Ref.current.style.opacity = "0%";
        text1Ref.current.style.transform = "scale(1)";
      }
    };

    const doMorph = () => {
      morph -= cooldown;
      cooldown = 0;
      let fraction = morph / morphTime;

      if (fraction > 1) {
        cooldown = cooldownTime;
        fraction = 1;
      }

      setMorph(fraction);
    };

    function animate() {
      requestAnimationFrame(animate);
      const newTime = new Date();
      const shouldIncrementIndex = cooldown > 0;
      const dt = (newTime.getTime() - time.getTime()) / 1000;
      time = newTime;

      cooldown -= dt;

      if (cooldown <= 0) {
        if (shouldIncrementIndex) {
          textIndex = (textIndex + 1) % texts.length;
          if (text1Ref.current && text2Ref.current) {
            text1Ref.current.textContent = texts[textIndex % texts.length];
            text2Ref.current.textContent = texts[(textIndex + 1) % texts.length];
          }
        }
        doMorph();
      } else {
        doCooldown();
      }
    }

    animate();

    return () => {
      // Cleanup function if needed
    };
  }, [texts, morphTime, cooldownTime]);

  return (
    <div className={cn("relative", className)}>
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="threshold">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 255 -140"
            />
            <feGaussianBlur stdDeviation="0.5" />
          </filter>
        </defs>
      </svg>

      <div
        className="flex items-center justify-center"
        style={{ filter: "url(#threshold)", willChange: "filter" }}
      >
        <span
          ref={text1Ref}
          className={cn(
            "absolute inline-block select-none text-center",
            "text-foreground whitespace-nowrap",
            "transition-transform duration-300",
            textClassName
          )}
          style={{ willChange: "transform, opacity, filter" }}
        />
        <span
          ref={text2Ref}
          className={cn(
            "absolute inline-block select-none text-center",
            "text-foreground whitespace-nowrap",
            "transition-transform duration-300",
            textClassName
          )}
          style={{ willChange: "transform, opacity, filter" }}
        />
      </div>
    </div>
  );
}