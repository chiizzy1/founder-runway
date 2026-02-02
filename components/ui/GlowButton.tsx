"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "motion/react";

interface GlowButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  icon?: React.ReactNode;
}

export function GlowButton({ children, className, variant = "primary", icon, ...props }: GlowButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, boxShadow: "0 0 20px var(--color-primary-dim)" }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative flex items-center justify-center gap-2 rounded-lg font-bold uppercase tracking-wide transition-all font-heading",
        variant === "primary"
          ? "bg-primary text-black shadow-(--shadow-glow)"
          : "bg-white/5 text-white border border-white/10 hover:bg-white/10",
        "px-6 py-3.5 text-sm sm:text-base",
        className,
      )}
      {...props}
    >
      {/* Radiant Gradient Overlay (Primary only) */}
      {variant === "primary" && (
        <div className="absolute inset-0 rounded-lg bg-linear-to-br from-white/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      )}

      <span className="relative flex items-center gap-2">
        {children}
        {icon && <span className="text-lg">{icon}</span>}
      </span>
    </motion.button>
  );
}
