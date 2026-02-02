"use client";

import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface HolographicCardProps {
  children?: React.ReactNode;
  className?: string;
  padding?: string;
  enableGlint?: boolean;
}

export const HolographicCard = ({ children, className, padding = "p-8", enableGlint = true }: HolographicCardProps) => {
  const ref = useRef<HTMLDivElement>(null);

  // Raw mouse position (0-1 normalized)
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Smooth mouse for spotlight/glint
  const smoothMouseX = useSpring(mouseX, { stiffness: 300, damping: 30 });

  // Specular glint position (hard line that slides across)
  const glintX = useTransform(smoothMouseX, [0, 1], [-50, 150]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - left) / width);
    mouseY.set((e.clientY - top) / height);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return (
    <div className="h-full w-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "group relative flex flex-col h-full w-full overflow-hidden rounded-[24px]", // More organic rounding
          "bg-white/[0.03] backdrop-blur-2xl", // Heavy Frost
          "border border-white/5", // Ultra-subtle border
          "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02),0_20px_40px_-20px_rgba(0,0,0,0.5)]",
          "transition-colors duration-500 hover:bg-white/[0.04]", // Subtle lighten on hover
          className,
        )}
      >
        {/* Hard Specular Glint Line - Conditional */}
        {enableGlint && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: useMotionTemplate`
                linear-gradient(
                  105deg,
                  transparent ${glintX}%,
                  rgba(255, 255, 255, 0.4) ${glintX}%,
                  rgba(255, 255, 255, 0.0) calc(${glintX}% + 2%),
                  transparent calc(${glintX}% + 5%)
                )
              `,
            }}
          />
        )}

        {/* Content Layer */}
        <div className={cn("relative z-20 flex flex-col h-full", padding)}>{children}</div>
      </motion.div>
    </div>
  );
};
