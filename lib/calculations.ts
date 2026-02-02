/**
 * Core business logic for runway calculations.
 * Extracted for testability and reuse (PDF generation, etc.)
 */

export interface FinancialInputs {
  cash: number;
  mrr: number;
  burn: number;
  expenseReduction: number; // percentage (0-100)
  revenueGrowth: number; // percentage (0-100)
}

export interface RunwayMetrics {
  // Effective values after scenarios applied
  effectiveBurn: number;
  effectiveMrr: number;
  netBurn: number;

  // Core metrics
  runwayMonths: number;
  zeroCashDate: Date | null;

  // Status indicators
  isDefaultAlive: boolean;
  stressScore: "healthy" | "amber" | "critical";

  // Pro insights
  survivalGap: number;
  burnRatio: number;
  dailyBurn: number;
}

export interface ChartDataPoint {
  month: string;
  cash: number;
  baseline?: number; // Cash without scenarios for comparison
}

/**
 * Calculate all runway metrics from financial inputs.
 */
export function calculateMetrics(inputs: FinancialInputs): RunwayMetrics {
  const { cash, mrr, burn, expenseReduction, revenueGrowth } = inputs;

  // Apply scenario adjustments
  const effectiveBurn = burn * (1 - expenseReduction / 100);
  const effectiveMrr = mrr * (1 + revenueGrowth / 100);

  // Net burn (negative means profitable)
  const netBurn = effectiveBurn - effectiveMrr;

  // Default Alive check
  // True if: currently profitable OR scenarios lead to profitability
  const baseNetBurn = burn - mrr;
  const isCurrentlyProfitable = baseNetBurn <= 0;
  const isProjectedProfitable = netBurn <= 0;
  const isDefaultAlive = isCurrentlyProfitable || isProjectedProfitable;

  // Runway calculation
  let runwayMonths: number;
  if (isDefaultAlive) {
    runwayMonths = Infinity;
  } else if (netBurn <= 0) {
    runwayMonths = Infinity;
  } else {
    runwayMonths = cash / netBurn;
  }

  // Zero Cash Date
  let zeroCashDate: Date | null = null;
  if (runwayMonths !== Infinity && runwayMonths > 0) {
    zeroCashDate = new Date();
    zeroCashDate.setMonth(zeroCashDate.getMonth() + Math.floor(runwayMonths));
  }

  // Stress Score based on runway
  let stressScore: "healthy" | "amber" | "critical";
  if (runwayMonths === Infinity || runwayMonths > 12) {
    stressScore = "healthy";
  } else if (runwayMonths > 6) {
    stressScore = "amber";
  } else {
    stressScore = "critical";
  }

  // Pro Insights
  const survivalGap = Math.max(0, effectiveBurn - effectiveMrr);
  const burnRatio = effectiveMrr > 0 ? effectiveBurn / effectiveMrr : Infinity;
  const dailyBurn = isDefaultAlive ? 0 : netBurn / 30.5;

  return {
    effectiveBurn,
    effectiveMrr,
    netBurn,
    runwayMonths,
    zeroCashDate,
    isDefaultAlive,
    stressScore,
    survivalGap,
    burnRatio,
    dailyBurn,
  };
}

/**
 * Generate chart data points for cash projection over time.
 */
export function generateChartData(inputs: FinancialInputs, months: number = 12): ChartDataPoint[] {
  const { cash, mrr, burn, expenseReduction, revenueGrowth } = inputs;

  // Calculate net burns
  const baselineNetBurn = burn - mrr;
  const scenarioNetBurn = burn * (1 - expenseReduction / 100) - mrr * (1 + revenueGrowth / 100);

  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = 0; i <= months; i++) {
    const date = new Date(now);
    date.setMonth(date.getMonth() + i);

    const monthLabel = i === 0 ? "Now" : date.toLocaleDateString("en-US", { month: "short" });

    // Calculate cash at this point
    const scenarioCash = Math.max(0, cash - scenarioNetBurn * i);
    const baselineCash = Math.max(0, cash - baselineNetBurn * i);

    data.push({
      month: monthLabel,
      cash: Math.round(scenarioCash),
      baseline: Math.round(baselineCash),
    });

    // Stop if both lines hit zero
    if (scenarioCash <= 0 && baselineCash <= 0) {
      break;
    }
  }

  return data;
}

/**
 * Format a date for display.
 */
export function formatZeroCashDate(date: Date | null): string {
  if (!date) return "Never (Sustainable)";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Format large currency values for display.
 */
export function formatCurrency(value: number): string {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(0)}K`;
  }
  return `$${value.toFixed(0)}`;
}
