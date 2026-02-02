"use client";

import React, { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import { RunwayPDFDocument } from "@/lib/pdf-template";
import type { FinancialInputs, RunwayMetrics } from "@/lib/calculations";

interface PDFExportProps {
  inputs: FinancialInputs;
  metrics: RunwayMetrics;
}

export const PDFExport = ({ inputs, metrics }: PDFExportProps) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleExport = async () => {
    try {
      setIsGenerating(true);

      // Generate PDF blob
      const blob = await pdf(<RunwayPDFDocument inputs={inputs} metrics={metrics} />).toBlob();

      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `runway-analysis-${new Date().toISOString().split("T")[0]}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="group relative w-full">
      <div className="absolute -inset-0.5 bg-linear-to-r from-primary/30 to-blue-500/30 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition duration-500" />
      <button
        onClick={handleExport}
        disabled={isGenerating}
        className="relative w-full flex items-center justify-center gap-2 bg-black/50 border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white font-mono text-sm uppercase tracking-wider py-4 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
      >
        {isGenerating ? (
          <>
            <Loader2 size={16} className="animate-spin text-primary" />
            <span className="animate-pulse">PROCESSING_MODEL...</span>
          </>
        ) : (
          <>
            <Download size={16} className="group-hover:text-primary transition-colors" />
            <span className="font-bold">EXPORT_MODEL</span>
            <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-linear-to-b from-transparent via-white/10 to-transparent opacity-50" />
          </>
        )}
      </button>
    </div>
  );
};
