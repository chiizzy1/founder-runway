"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue, useTransform, motion } from "motion/react";

interface CountUpProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export function CountUp({ value, prefix = "", suffix = "", decimals = 1, duration = 1.5, className = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  const displayValue = useTransform(motionValue, (latest) => {
    if (latest >= 1000000) {
      return prefix + (latest / 1000000).toFixed(decimals) + "M" + suffix;
    }
    if (latest >= 1000) {
      return prefix + (latest / 1000).toFixed(decimals) + "K" + suffix;
    }
    return prefix + latest.toFixed(decimals) + suffix;
  });

  useEffect(() => {
    if (isInView) {
      animate(motionValue, value, {
        duration,
        ease: "easeOut",
      });
    }
  }, [isInView, value, motionValue, duration]);

  useEffect(() => {
    // Update animation when value changes, even if already in view
    animate(motionValue, value, {
      duration: 0.5, // Faster update for slider changes
      ease: "easeOut",
    });
  }, [value, motionValue]);

  return (
    <motion.span ref={ref} className={className}>
      {displayValue}
    </motion.span>
  );
}
