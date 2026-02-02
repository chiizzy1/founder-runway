"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useCallback } from "react";
import type { FinancialInputs } from "@/lib/calculations";
import { DEFAULT_VALUES } from "@/app/data/mockData";

/**
 * Hook to sync calculator state with URL parameters.
 * Enables shareable links with pre-filled values.
 */
export function useUrlState(values: FinancialInputs, setValues: React.Dispatch<React.SetStateAction<FinancialInputs>>) {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Read from URL on mount
  useEffect(() => {
    const urlValues: Partial<FinancialInputs> = {};

    const cash = searchParams.get("cash");
    const mrr = searchParams.get("mrr");
    const burn = searchParams.get("burn");
    const er = searchParams.get("er"); // expense reduction
    const rg = searchParams.get("rg"); // revenue growth

    if (cash) urlValues.cash = Math.max(0, parseInt(cash) || DEFAULT_VALUES.cash);
    if (mrr) urlValues.mrr = Math.max(0, parseInt(mrr) || DEFAULT_VALUES.mrr);
    if (burn) urlValues.burn = Math.max(0, parseInt(burn) || DEFAULT_VALUES.burn);
    if (er) urlValues.expenseReduction = Math.min(50, Math.max(0, parseInt(er) || 0));
    if (rg) urlValues.revenueGrowth = Math.min(100, Math.max(0, parseInt(rg) || 0));

    if (Object.keys(urlValues).length > 0) {
      setValues((prev) => ({ ...prev, ...urlValues }));
    }
  }, [searchParams, setValues]);

  // Generate shareable URL
  const generateShareUrl = useCallback(() => {
    const params = new URLSearchParams();
    params.set("cash", values.cash.toString());
    params.set("mrr", values.mrr.toString());
    params.set("burn", values.burn.toString());
    if (values.expenseReduction > 0) params.set("er", values.expenseReduction.toString());
    if (values.revenueGrowth > 0) params.set("rg", values.revenueGrowth.toString());

    const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
    return `${baseUrl}?${params.toString()}`;
  }, [values]);

  // Update URL without navigation (for copy functionality)
  const updateUrl = useCallback(() => {
    const params = new URLSearchParams();
    params.set("cash", values.cash.toString());
    params.set("mrr", values.mrr.toString());
    params.set("burn", values.burn.toString());
    if (values.expenseReduction > 0) params.set("er", values.expenseReduction.toString());
    if (values.revenueGrowth > 0) params.set("rg", values.revenueGrowth.toString());

    router.replace(`?${params.toString()}`, { scroll: false });
  }, [values, router]);

  return { generateShareUrl, updateUrl };
}

/**
 * Input validation constraints
 */
export const INPUT_CONSTRAINTS = {
  cash: { min: 0, max: 100_000_000, label: "Cash on Hand" },
  mrr: { min: 0, max: 10_000_000, label: "Monthly Revenue" },
  burn: { min: 0, max: 10_000_000, label: "Monthly Burn" },
  expenseReduction: { min: 0, max: 50, label: "Expense Reduction" },
  revenueGrowth: { min: 0, max: 100, label: "Revenue Growth" },
} as const;

/**
 * Validate and clamp input value
 */
export function validateInput(key: keyof FinancialInputs, value: number): number {
  const constraints = INPUT_CONSTRAINTS[key];
  return Math.min(constraints.max, Math.max(constraints.min, value));
}
