"use client";

import React, { useState, useMemo, Suspense, useCallback } from "react";
import { motion } from "motion/react";
import { Navbar } from "@/components/Dashboard/Navbar";
import { Sidebar } from "@/components/Dashboard/Sidebar";
import { ResultsSection } from "@/components/Dashboard/ResultsSection";
import { CTASection } from "@/components/Conversion/CTASection";
import { ScenarioManager } from "@/components/Dashboard/ScenarioManager";
import { FundraisingCalculator } from "@/components/Dashboard/FundraisingCalculator";
import { DEFAULT_VALUES } from "@/app/data/mockData";
import { calculateMetrics, generateChartData, formatZeroCashDate, type FinancialInputs } from "@/lib/calculations";
import { useUrlState, validateInput } from "@/lib/url-state";

function Calculator() {
  const [values, setValues] = useState<FinancialInputs>(DEFAULT_VALUES);

  // URL state sync
  const { generateShareUrl } = useUrlState(values, setValues);

  const handleChange = useCallback((key: keyof FinancialInputs, val: number) => {
    const validatedVal = validateInput(key, val);
    setValues((prev) => ({ ...prev, [key]: validatedVal }));
  }, []);

  const handleApplyScenario = useCallback((scenarioValues: FinancialInputs) => {
    setValues(scenarioValues);
  }, []);

  // Calculate metrics using extracted business logic
  const metrics = useMemo(() => calculateMetrics(values), [values]);

  // Generate chart data based on current inputs
  const chartData = useMemo(() => generateChartData(values, 14), [values]);

  // Format display values
  const displayRunway = metrics.runwayMonths === Infinity ? 99.9 : Math.min(metrics.runwayMonths, 99.9);

  const zeroCashDateStr = formatZeroCashDate(metrics.zeroCashDate);

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
          },
        },
      }}
      className="flex flex-col gap-10"
    >
      {/* Calculator Section */}
      <div className="flex flex-col lg:flex-row gap-8">
        <motion.div
          layout
          variants={{
            hidden: { opacity: 0, x: -20 },
            show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
          }}
          className="w-full lg:w-[360px] flex flex-col gap-6 shrink-0"
        >
          <Sidebar values={values} metrics={metrics} onChange={handleChange} />

          {/* Scenario Manager */}
          <ScenarioManager currentValues={values} onApplyScenario={handleApplyScenario} />

          {/* Fundraising Calculator */}
          <FundraisingCalculator values={values} />
        </motion.div>

        <motion.div
          layout
          variants={{
            hidden: { opacity: 0, x: 20 },
            show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
          }}
          className="flex-1 min-w-0"
        >
          <ResultsSection
            runwayMonths={displayRunway}
            zeroCashDate={zeroCashDateStr}
            isDefaultAlive={metrics.isDefaultAlive}
            stressScore={metrics.stressScore}
            chartData={chartData}
            insights={{
              survivalGap: metrics.survivalGap,
              burnRatio: metrics.burnRatio,
              dailyBurn: metrics.dailyBurn,
            }}
            metrics={metrics}
            shareUrl={generateShareUrl()}
          />
        </motion.div>
      </div>

      {/* Conversion Section */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 30 },
          show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30, delay: 0.6 } },
        }}
      >
        <CTASection />
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans overflow-x-hidden selection:bg-primary/30">
      <Navbar />

      <main className="flex-1 w-full max-w-[1400px] mx-auto p-6 md:p-8 lg:p-10">
        <Suspense fallback={<div className="animate-pulse">Loading calculator...</div>}>
          <Calculator />
        </Suspense>
      </main>
    </div>
  );
}
