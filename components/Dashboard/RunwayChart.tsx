"use client";

import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import type { ChartDataPoint } from "@/lib/calculations";

interface RunwayChartProps {
  data: ChartDataPoint[];
  stressScore: "healthy" | "amber" | "critical";
}

export const RunwayChart = ({ data, stressScore }: RunwayChartProps) => {
  // Color for the optimistic "with adjustments" line
  const optimisticColor = "#10b981"; // emerald green

  // Color for the "current path" based on stress
  const currentPathColor = {
    healthy: "#6366f1", // indigo (still good, just different)
    amber: "#f59e0b", // amber (warning)
    critical: "#ef4444", // red (danger)
  }[stressScore];

  const formatYAxis = (value: number) => {
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
    return `$${value}`;
  };

  const formatTooltip = (value: number | undefined) => {
    if (value === undefined) return "";
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="h-[220px] w-full mt-auto pt-10">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            {/* Gradient for optimistic line */}
            <linearGradient id="gradientOptimistic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={optimisticColor} stopOpacity={0.3} />
              <stop offset="100%" stopColor={optimisticColor} stopOpacity={0.05} />
            </linearGradient>
            {/* Gradient for current path */}
            <linearGradient id="gradientCurrent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={currentPathColor} stopOpacity={0.15} />
              <stop offset="100%" stopColor={currentPathColor} stopOpacity={0} />
            </linearGradient>
            {/* Glow effect for optimistic line */}
            <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#27272A" />

          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#52525B", fontSize: 11 }} dy={10} />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#52525B", fontSize: 11 }}
            tickFormatter={formatYAxis}
            width={60}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#121214",
              borderColor: "#27272A",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "#A1A1AA", marginBottom: "4px" }}
            formatter={formatTooltip}
            cursor={{ stroke: "#27272A", strokeDasharray: "4 4" }}
          />

          {/* Zero line reference */}
          <ReferenceLine y={0} stroke="#ef4444" strokeOpacity={0.5} />

          {/* Current path (without scenarios) - shows where you're headed */}
          <Area
            type="monotone"
            dataKey="baseline"
            stroke={currentPathColor}
            strokeWidth={2}
            strokeDasharray="6 4"
            fill="url(#gradientCurrent)"
            name="Current path"
          />

          {/* Optimistic projection (with scenarios) - shows the improvement */}
          <Area
            type="monotone"
            dataKey="cash"
            stroke={optimisticColor}
            strokeWidth={3}
            fill="url(#gradientOptimistic)"
            filter="url(#glowGreen)"
            name="With adjustments"
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-2 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 rounded" style={{ backgroundColor: optimisticColor }} />
          <span>With adjustments</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-4 h-0.5 rounded"
            style={{
              backgroundColor: currentPathColor,
              backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 2px, #121214 2px, #121214 4px)",
            }}
          />
          <span>Current path</span>
        </div>
      </div>
    </div>
  );
};
