"use client";

import React, { useMemo, useState } from "react";
import { TrendingUp, DollarSign, Target, Calendar } from "lucide-react";
import type { FinancialInputs } from "@/lib/calculations";

interface FundraisingCalculatorProps {
  values: FinancialInputs;
}

export const FundraisingCalculator = ({ values }: FundraisingCalculatorProps) => {
  const [targetMonths, setTargetMonths] = useState(18);
  const [isExpanded, setIsExpanded] = useState(false);

  const netBurn = values.burn - values.mrr;

  const recommendation = useMemo(() => {
    if (netBurn <= 0) {
      return {
        amountNeeded: 0,
        bufferAmount: 0,
        totalRaise: 0,
        recommendation: "You're cash flow positive! Focus on growth, not fundraising.",
        status: "profitable" as const,
      };
    }

    // Target runway in months worth of current net burn
    const amountNeeded = netBurn * targetMonths;

    // Add 20% buffer for unexpected expenses
    const bufferAmount = amountNeeded * 0.2;

    // Total recommended raise
    const totalRaise = amountNeeded + bufferAmount;

    let recommendation: string;
    if (targetMonths <= 12) {
      recommendation = "Consider extending runway - 18+ months is ideal.";
    } else if (targetMonths <= 18) {
      recommendation = "Good target. Gives time to hit milestones before next raise.";
    } else {
      recommendation = "Strong position. Focus on execution and growth.";
    }

    return {
      amountNeeded,
      bufferAmount,
      totalRaise,
      recommendation,
      status: "burning" as const,
    };
  }, [netBurn, targetMonths]);

  if (!isExpanded) {
    return (
      <div className="group relative w-full">
        <div className="absolute -inset-0.5 bg-linear-to-r from-purple-500/30 to-pink-500/30 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition duration-500" />
        <button
          onClick={() => setIsExpanded(true)}
          className="relative w-full flex items-center justify-center gap-2 bg-black/50 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white font-mono text-sm uppercase tracking-wider py-4 rounded-xl transition-all duration-300 overflow-hidden"
        >
          <TrendingUp size={16} className="text-purple-400 group-hover:text-purple-300 transition-colors" />
          <span className="font-bold">FUNDRAISING_CALC</span>
          <div className="absolute right-0 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-white/10 to-transparent opacity-50" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4 bg-linear-to-br from-purple-500/5 to-pink-500/5 border border-purple-500/20 rounded-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <TrendingUp size={16} className="text-purple-400" />
          How Much Should You Raise?
        </div>
        <button onClick={() => setIsExpanded(false)} className="text-xs text-gray-500 hover:text-gray-300">
          Close
        </button>
      </div>

      {/* Target runway slider */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Target Runway</span>
          <span className="text-purple-300 font-mono">{targetMonths} months</span>
        </div>
        <input
          type="range"
          min={6}
          max={36}
          step={1}
          value={targetMonths}
          onChange={(e) => setTargetMonths(Number(e.target.value))}
          className="w-full h-2 bg-[#27272A] rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-4
            [&::-webkit-slider-thumb]:h-4
            [&::-webkit-slider-thumb]:bg-purple-400
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:shadow-lg
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-moz-range-thumb]:w-4
            [&::-moz-range-thumb]:h-4
            [&::-moz-range-thumb]:bg-purple-400
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:border-0
            [&::-moz-range-thumb]:cursor-pointer"
          style={{
            background: `linear-gradient(to right, rgb(168 85 247 / 0.6) 0%, rgb(168 85 247 / 0.6) ${((targetMonths - 6) / 30) * 100}%, #27272A ${((targetMonths - 6) / 30) * 100}%, #27272A 100%)`,
          }}
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>6mo</span>
          <span>18mo (ideal)</span>
          <span>36mo</span>
        </div>
      </div>

      {/* Results */}
      {recommendation.status === "profitable" ? (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
          <p className="text-sm text-emerald-300">{recommendation.recommendation}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Breakdown */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-[#18181B] rounded-lg">
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                <Target size={12} />
                Base Amount
              </div>
              <p className="text-lg font-bold text-white">${(recommendation.amountNeeded / 1_000_000).toFixed(2)}M</p>
            </div>
            <div className="p-3 bg-[#18181B] rounded-lg">
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                <Calendar size={12} />
                +20% Buffer
              </div>
              <p className="text-lg font-bold text-gray-400">${(recommendation.bufferAmount / 1_000_000).toFixed(2)}M</p>
            </div>
          </div>

          {/* Total */}
          <div className="p-4 bg-linear-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-lg">
            <div className="flex items-center gap-1 text-xs text-purple-300 mb-1">
              <DollarSign size={12} />
              Recommended Raise
            </div>
            <p className="text-2xl font-bold text-white">${(recommendation.totalRaise / 1_000_000).toFixed(2)}M</p>
            <p className="text-xs text-purple-300/70 mt-1">{recommendation.recommendation}</p>
          </div>

          {/* Current metrics */}
          <div className="pt-2 border-t border-border-dark">
            <p className="text-xs text-gray-500">
              Based on ${netBurn.toLocaleString()}/mo net burn ({values.burn.toLocaleString()} burn -{" "}
              {values.mrr.toLocaleString()} MRR)
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
