import React from "react";
import { Activity, AlertTriangle, TrendingDown, CheckCircle } from "lucide-react";
import { CountUp } from "@/components/Dashboard/CountUp";
import { HolographicCard } from "@/components/ui/HolographicCard";

interface ProInsightsProps {
  survivalGap: number;
  burnRatio: number;
  dailyBurn: number;
  isDefaultAlive: boolean;
}

export const ProInsights = ({ survivalGap, burnRatio, dailyBurn, isDefaultAlive }: ProInsightsProps) => {
  // Calculate dynamic progress for survival gap (how close to break-even)
  // Lower gap = better, so we invert for display
  const gapProgress = isDefaultAlive ? 100 : Math.max(0, Math.min(100, 100 - (survivalGap / 50000) * 100));

  // Burn ratio health (1.0 = break-even, lower = better)
  // 2.0+ is bad, 1.0 is perfect
  const burnRatioHealth = burnRatio <= 1 ? "healthy" : burnRatio <= 2 ? "amber" : "critical";
  const burnRatioProgress = Math.max(0, Math.min(100, (1 / burnRatio) * 100));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Insight 1: Survival Gap */}
      <HolographicCard className="hover:border-white/10 transition-colors group" padding="p-5">
        <div className="flex items-start justify-between mb-3">
          <p className="text-sm font-medium text-zinc-400 font-heading tracking-wide uppercase">Survival Gap</p>
          {isDefaultAlive ? (
            <CheckCircle className="text-emerald-400 opacity-80 group-hover:scale-110 transition-transform" size={20} />
          ) : (
            <Activity className="text-primary opacity-80 group-hover:scale-110 transition-transform" size={20} />
          )}
        </div>
        <div className="text-2xl font-bold text-white tracking-tight font-heading">
          {isDefaultAlive ? (
            <span className="text-emerald-400">$0</span>
          ) : (
            <>
              +<CountUp value={Math.abs(survivalGap)} prefix="$" decimals={0} />
            </>
          )}
        </div>
        <p className="text-xs text-zinc-500 mt-1 font-mono uppercase tracking-wider">
          {isDefaultAlive ? "You're sustainable!" : "MRR needed to break even"}
        </p>
        <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${isDefaultAlive ? "bg-emerald-400" : "bg-primary"}`}
            style={{ width: `${gapProgress}%` }}
          />
        </div>
      </HolographicCard>

      {/* Insight 2: Burn Ratio */}
      <HolographicCard className="hover:border-white/10 transition-colors group" padding="p-5">
        <div className="flex items-start justify-between mb-3">
          <p className="text-sm font-medium text-zinc-400 font-heading tracking-wide uppercase">Burn Multiple</p>
          <AlertTriangle
            className={`opacity-80 group-hover:scale-110 transition-transform ${
              burnRatioHealth === "healthy" ? "text-emerald-400" : burnRatioHealth === "amber" ? "text-amber-400" : "text-red-400"
            }`}
            size={20}
          />
        </div>
        <div className="text-2xl font-bold text-white tracking-tight font-heading">
          {burnRatio === Infinity ? "∞" : <CountUp value={burnRatio} suffix="x" decimals={1} />}
        </div>
        <p className="text-xs text-zinc-500 mt-1 font-mono uppercase tracking-wider">
          {burnRatio <= 1 ? "Efficient" : burnRatio <= 2 ? "Moderate" : "High Spend"}
        </p>
        <div className="mt-4 flex gap-1">
          <div className={`h-1 flex-1 rounded-full ${burnRatioProgress >= 33 ? "bg-primary" : "bg-white/5"}`} />
          <div className={`h-1 flex-1 rounded-full ${burnRatioProgress >= 66 ? "bg-primary" : "bg-white/5"}`} />
          <div className={`h-1 flex-1 rounded-full ${burnRatioProgress >= 100 ? "bg-primary" : "bg-white/5"}`} />
        </div>
      </HolographicCard>

      {/* Insight 3: Daily Burn */}
      <HolographicCard className="hover:border-white/10 transition-colors group" padding="p-5">
        <div className="flex items-start justify-between mb-3">
          <p className="text-sm font-medium text-zinc-400 font-heading tracking-wide uppercase">Net Daily Burn</p>
          {isDefaultAlive ? (
            <CheckCircle className="text-emerald-400 opacity-80 group-hover:scale-110 transition-transform" size={20} />
          ) : (
            <TrendingDown className="text-red-400 opacity-80 group-hover:scale-110 transition-transform" size={20} />
          )}
        </div>
        <div className={`text-2xl font-bold tracking-tight font-heading ${isDefaultAlive ? "text-emerald-400" : "text-white"}`}>
          {isDefaultAlive ? (
            "$0"
          ) : (
            <>
              -$
              <CountUp value={Math.abs(dailyBurn)} decimals={0} />
            </>
          )}
        </div>
        <p className="text-xs text-zinc-500 mt-1 font-mono uppercase tracking-wider">
          {isDefaultAlive ? "Cash flow positive" : "Per day average"}
        </p>
        <div className="mt-auto pt-4 w-full flex justify-end">
          {isDefaultAlive ? (
            <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
              Sustainable
            </span>
          ) : dailyBurn > 0 ? (
            <span className="text-[10px] uppercase tracking-widest font-bold text-red-400 bg-red-400/10 px-2 py-1 rounded">
              ${(dailyBurn * 30).toLocaleString()}/mo burn
            </span>
          ) : null}
        </div>
      </HolographicCard>
    </div>
  );
};
