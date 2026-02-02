"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring, useTransform } from "motion/react";

interface AnimatedNumberProps {
  value: number;
  format?: (value: number) => string;
  className?: string;
  springOptions?: {
    stiffness?: number;
    damping?: number;
    mass?: number;
  };
}

export function AnimatedNumber({
  value,
  format = (v) => v.toFixed(0),
  className,
  springOptions = { stiffness: 100, damping: 20, mass: 1 },
}: AnimatedNumberProps) {
  const spring = useSpring(value, springOptions);
  const display = useTransform(spring, (current) => format(current));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  // Sync motion value to text content for accessibility/SSR safety
  useEffect(() => {
    const unsubscribe = display.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = latest;
      }
    });
    return () => unsubscribe();
  }, [display]);

  return (
    <motion.span className={className} ref={ref}>
      {format(value)}
    </motion.span>
  );
}
