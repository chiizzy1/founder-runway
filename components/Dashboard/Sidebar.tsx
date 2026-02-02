import React from "react";
import { Wallet, CreditCard, Flame, Sliders } from "lucide-react";
import type { FinancialInputs, RunwayMetrics } from "@/lib/calculations";
import { PDFExport } from "@/components/Export/PDFExport";
import { PremiumInput } from "@/components/ui/PremiumInput";
import { GlassCard } from "@/components/ui/GlassCard";

interface SidebarProps {
  values: FinancialInputs;
  metrics: RunwayMetrics;
  onChange: (key: keyof FinancialInputs, value: number) => void;
}

export const Sidebar = ({ values, metrics, onChange }: SidebarProps) => {
  return (
    <div className="flex flex-col gap-8">
      {/* Mobile Title */}
      <div className="lg:hidden">
        <h2 className="text-3xl font-black tracking-tight text-white mb-2 font-heading">RunwayOS</h2>
        <p className="text-zinc-400 text-sm">Bio-digital financial modeling.</p>
      </div>

      {/* Inputs */}
      <div className="flex flex-col gap-5">
        <PremiumInput
          label="Cash on Hand"
          icon={<Wallet size={18} />}
          value={values.cash.toLocaleString()}
          onChange={(e) => {
            const val = parseInt(e.target.value.replace(/[^0-9]/g, "")) || 0;
            onChange("cash", val);
          }}
        />
        <PremiumInput
          label="Monthly Revenue (MRR)"
          icon={<CreditCard size={18} />}
          value={values.mrr.toLocaleString()}
          onChange={(e) => {
            const val = parseInt(e.target.value.replace(/[^0-9]/g, "")) || 0;
            onChange("mrr", val);
          }}
        />
        <PremiumInput
          label="Monthly Burn"
          icon={<Flame size={18} />}
          value={values.burn.toLocaleString()}
          onChange={(e) => {
            const val = parseInt(e.target.value.replace(/[^0-9]/g, "")) || 0;
            onChange("burn", val);
          }}
        />
      </div>

      <div className="absolute -bottom-px left-0 right-0 h-px bg-linear-to-r from-transparent via-(--glass-border) to-transparent opacity-50 my-2" />

      {/* Scenarios */}
      <GlassCard className="flex flex-col gap-6 p-6">
        <div className="flex items-center gap-2 mb-1">
          <Sliders size={16} className="text-[var(--color-primary)]" />
          <h3 className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest font-heading">
            Hyper-Simulation
          </h3>
        </div>

        <SliderField
          label="Reduce Expenses"
          value={values.expenseReduction}
          suffix="%"
          max={50}
          onChange={(v) => onChange("expenseReduction", v)}
        />
        <SliderField
          label="Revenue Growth"
          value={values.revenueGrowth}
          suffix="%"
          max={100}
          onChange={(v) => onChange("revenueGrowth", v)}
        />
      </GlassCard>

      {/* Export */}
      {/* Export & Actions */}
      <div className="mt-auto pt-2 flex flex-col gap-3">
        <PDFExport inputs={values} metrics={metrics} />

        {/* Placeholder for other actions if they exist in user's mind, but for now just styling the container if needed */}
      </div>
    </div>
  );
};

const SliderField = ({
  label,
  value,
  suffix,
  max,
  onChange,
}: {
  label: string;
  value: number;
  suffix: string;
  max: number;
  onChange: (v: number) => void;
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    onChange(newValue);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs uppercase tracking-wide font-medium">
        <span className="text-zinc-400">{label}</span>
        <span className={value > 0 ? "text-primary" : "text-zinc-600"}>
          {value > 0 ? "+" : ""}
          {value}
          {suffix}
        </span>
      </div>
      <div className="relative h-6 flex items-center">
        <input
          type="range"
          min={0}
          max={max}
          step={1}
          value={value}
          onChange={handleChange}
          className="w-full relative z-10"
          style={{
            background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${(value / max) * 100}%, rgba(255,255,255,0.1) ${(value / max) * 100}%, rgba(255,255,255,0.1) 100%)`,
          }}
        />
        {/* Glow effect behind the active part could be added here if needed, but sticking to CSS shadow for performance */}
      </div>
    </div>
  );
};
