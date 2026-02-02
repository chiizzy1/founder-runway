"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface PremiumInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
  suffix?: React.ReactNode;
}

export function PremiumInput({ label, icon, suffix, className, ...props }: PremiumInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={cn("group relative flex flex-col gap-1.5", className)}>
      <label
        className={cn(
          "text-xs font-medium tracking-wide text-zinc-400 transition-colors uppercase font-heading",
          isFocused ? "text-[var(--color-primary)]" : "text-zinc-500",
        )}
      >
        {label}
      </label>
      <div className="relative">
        <div
          className={cn(
            "relative flex items-center gap-3 rounded-lg bg-black/20 border transition-all duration-300 px-4 py-3",
            isFocused ? "border-primary shadow-(--shadow-glow) bg-black/40" : "border-white/10 hover:border-white/20",
          )}
        >
          {icon && (
            <span className={cn("transition-colors duration-300", isFocused ? "text-[var(--color-primary)]" : "text-zinc-600")}>
              {icon}
            </span>
          )}

          <input
            className="flex-1 bg-transparent text-lg font-medium text-white placeholder:text-zinc-700 outline-none font-heading"
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            {...props}
          />

          {suffix && <span className="text-sm font-medium text-zinc-600">{suffix}</span>}
        </div>

        {/* Corner Brackets (Tech Feel) */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top Left */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: isFocused ? 1 : 0, opacity: isFocused ? 1 : 0 }}
            className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[var(--color-primary)]"
          />
          {/* Top Right */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: isFocused ? 1 : 0, opacity: isFocused ? 1 : 0 }}
            className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[var(--color-primary)]"
          />
          {/* Bottom Left */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: isFocused ? 1 : 0, opacity: isFocused ? 1 : 0 }}
            className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[var(--color-primary)]"
          />
          {/* Bottom Right */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: isFocused ? 1 : 0, opacity: isFocused ? 1 : 0 }}
            className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[var(--color-primary)]"
          />
        </div>
      </div>
    </div>
  );
}
