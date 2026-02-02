"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BioStatusProps {
  status: "alive" | "dead";
  className?: string;
}

export function BioStatus({ status, className }: BioStatusProps) {
  const isAlive = status === "alive";
  const color = isAlive ? "var(--color-primary)" : "#ef4444";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-md",
        className,
      )}
    >
      {/* Heartbeat EKG */}
      <div className="relative w-8 h-4 overflow-hidden">
        <svg viewBox="0 0 40 20" className="w-full h-full stroke-2" style={{ stroke: color, fill: "none" }}>
          <motion.path
            d="M0 10 L5 10 L8 5 L12 15 L15 10 L40 10"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 0.5,
            }}
          />
        </svg>
      </div>

      <span className="text-xs font-bold tracking-[0.2em] uppercase font-heading" style={{ color }}>
        {isAlive ? "Default Alive" : "Default Dead"}
      </span>

      {/* Pulsing Dot */}
      <motion.div
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }}
      />
    </div>
  );
}
