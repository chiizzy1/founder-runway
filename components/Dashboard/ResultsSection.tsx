import React from "react";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from "lucide-react";
import { RunwayChart } from "./RunwayChart";
import { ProInsights } from "./ProInsights";
import { ShareCard } from "@/components/Export/ShareCard";
import type { ChartDataPoint, RunwayMetrics } from "@/lib/calculations";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { HolographicCard } from "@/components/ui/HolographicCard";
import { BioStatus } from "@/components/ui/BioStatus";

interface ResultsSectionProps {
  runwayMonths: number;
  zeroCashDate: string;
  isDefaultAlive: boolean;
  stressScore: "healthy" | "amber" | "critical";
  chartData: ChartDataPoint[];
  insights: {
    survivalGap: number;
    burnRatio: number;
    dailyBurn: number;
  };
  metrics: RunwayMetrics;
  shareUrl?: string;
}

export const ResultsSection = ({
  runwayMonths,
  zeroCashDate,
  isDefaultAlive,
  stressScore,
  chartData,
  insights,
  metrics,
  shareUrl,
}: ResultsSectionProps) => {
  // Dynamic styling based on stress score
  const runwayColorClass = {
    healthy: "text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]",
    amber: "text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.4)]",
    critical: "text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]",
  }[stressScore];

  const badgeStyles = isDefaultAlive
    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]"
    : "bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.1)]";

  const BadgeIcon = isDefaultAlive ? CheckCircle : AlertTriangle;

  return (
    <section className="flex-1 flex flex-col gap-6 min-w-0">
      {/* Hero Header Desktop */}
      <div className="hidden lg:block mb-2">
        <h2 className="text-4xl xl:text-5xl font-black tracking-[-0.02em] text-white leading-tight font-heading uppercase">
          When Will Your
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">Startup Die?</span>
        </h2>
      </div>

      {/* Main Results Card */}
      <HolographicCard className="relative w-full overflow-hidden min-h-[400px]" padding="p-6 md:p-10" enableGlint={false}>
        {/* Content Top */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            {/* Default Alive Badge */}
            <BioStatus status={isDefaultAlive ? "alive" : "dead"} className="mb-6" />

            {/* Runway Number */}
            <div className="flex items-baseline gap-2">
              {runwayMonths >= 99 ? (
                <span className="text-8xl md:text-9xl font-black tracking-tighter text-white font-heading">∞</span>
              ) : (
                <AnimatedNumber
                  value={runwayMonths}
                  format={(v) => v.toFixed(1)}
                  className="text-8xl md:text-9xl font-black tracking-tighter text-white font-heading"
                />
              )}
              <span className="text-2xl md:text-3xl text-zinc-600 font-light uppercase tracking-wide font-sans">
                {runwayMonths >= 99 ? "" : "Months"}
              </span>
            </div>
            <p className="text-zinc-400 mt-2 font-mono text-xs uppercase tracking-widest">
              {runwayMonths >= 99 ? "Sustainable runway detected" : "Until runway exhaustion"}
            </p>
          </div>

          {/* Zero Cash Date */}
          <div className="text-right">
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold mb-1">Zero Cash Date</p>
            <p className="text-2xl text-white font-bold tracking-tight font-heading">{zeroCashDate}</p>
            {stressScore === "critical" && (
              <p className="text-xs text-red-400 mt-2 flex items-center justify-end gap-1 font-bold bg-red-500/10 px-2 py-1 rounded">
                <TrendingDown size={12} />
                CRITICAL LEVEL
              </p>
            )}
            {stressScore === "healthy" && runwayMonths < 99 && (
              <p className="text-xs text-emerald-400 mt-2 flex items-center justify-end gap-1 font-bold bg-emerald-500/10 px-2 py-1 rounded">
                <TrendingUp size={12} />
                HEALTHY TRAJECTORY
              </p>
            )}
          </div>
        </div>

        {/* Chart Area */}
        <div className="relative z-10 mt-8">
          <RunwayChart data={chartData} stressScore={stressScore} />
        </div>
      </HolographicCard>

      {/* Pro Insights Grid - We keep ProInsights but expect it to likely use GlassCard internally if we refactor it, or we leave it for now */}
      <ProInsights
        survivalGap={insights.survivalGap}
        burnRatio={insights.burnRatio}
        dailyBurn={insights.dailyBurn}
        isDefaultAlive={isDefaultAlive}
      />

      {/* Share Card */}
      <ShareCard metrics={metrics} shareUrl={shareUrl} />
    </section>
  );
};
