"use client";

import React, { useState, useCallback } from "react";
import { Save, Trash2, BarChart2 } from "lucide-react";
import type { FinancialInputs } from "@/lib/calculations";

export interface SavedScenario {
  id: string;
  name: string;
  values: FinancialInputs;
  createdAt: Date;
}

interface ScenarioManagerProps {
  currentValues: FinancialInputs;
  onApplyScenario: (values: FinancialInputs) => void;
}

export const ScenarioManager = ({ currentValues, onApplyScenario }: ScenarioManagerProps) => {
  const [scenarios, setScenarios] = useState<SavedScenario[]>([]);
  const [scenarioName, setScenarioName] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSave = useCallback(() => {
    if (!scenarioName.trim()) return;

    const newScenario: SavedScenario = {
      id: Date.now().toString(),
      name: scenarioName.trim(),
      values: { ...currentValues },
      createdAt: new Date(),
    };

    setScenarios((prev) => [...prev, newScenario]);
    setScenarioName("");
  }, [currentValues, scenarioName]);

  const handleDelete = useCallback((id: string) => {
    setScenarios((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const handleApply = useCallback(
    (values: FinancialInputs) => {
      onApplyScenario(values);
    },
    [onApplyScenario],
  );

  if (scenarios.length === 0 && !isExpanded) {
    return (
      <div className="group relative w-full">
        <div className="absolute -inset-0.5 bg-linear-to-r from-primary/30 to-blue-500/30 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition duration-500" />
        <button
          onClick={() => setIsExpanded(true)}
          className="relative w-full flex items-center justify-center gap-2 bg-black/50 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white font-mono text-sm uppercase tracking-wider py-4 rounded-xl transition-all duration-300 overflow-hidden"
        >
          <Save size={16} className="group-hover:text-primary transition-colors" />
          <span className="font-bold">SAVE_SCENARIO</span>
          <div className="absolute right-0 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-white/10 to-transparent opacity-50" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3 p-4 bg-[#121214] border border-border-dark rounded-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-white">
          <BarChart2 size={16} className="text-primary" />
          Saved Scenarios ({scenarios.length})
        </div>
        {scenarios.length > 0 && (
          <button onClick={() => setIsExpanded(!isExpanded)} className="text-xs text-gray-500 hover:text-gray-300">
            {isExpanded ? "Collapse" : "Expand"}
          </button>
        )}
      </div>

      {/* Save new scenario */}
      <div className="flex gap-2">
        <input
          type="text"
          value={scenarioName}
          onChange={(e) => setScenarioName(e.target.value)}
          placeholder="Scenario name..."
          className="flex-1 bg-[#18181B] border border-border-dark rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-primary focus:outline-none"
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
        />
        <button
          onClick={handleSave}
          disabled={!scenarioName.trim()}
          className="px-3 py-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary font-medium rounded-lg transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save size={16} />
        </button>
      </div>

      {/* Scenario list */}
      {isExpanded && scenarios.length > 0 && (
        <div className="space-y-2 pt-2">
          {scenarios.map((scenario) => (
            <div
              key={scenario.id}
              className="flex items-center justify-between p-3 bg-[#18181B] border border-border-dark rounded-lg group hover:border-gray-600 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{scenario.name}</p>
                <p className="text-xs text-gray-500">
                  ${scenario.values.cash.toLocaleString()} cash • ${scenario.values.burn.toLocaleString()}/mo burn
                </p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleApply(scenario.values)}
                  className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                  title="Apply scenario"
                >
                  <BarChart2 size={14} />
                </button>
                <button
                  onClick={() => handleDelete(scenario.id)}
                  className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                  title="Delete scenario"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
