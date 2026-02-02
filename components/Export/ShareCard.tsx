"use client";

import React, { useRef, useState, useCallback } from "react";
import { Share2, Twitter, Copy, Download, Check, Loader2, Link2 } from "lucide-react";
import type { RunwayMetrics } from "@/lib/calculations";
import { SITE_CONFIG } from "@/lib/config";

interface ShareCardProps {
  metrics: RunwayMetrics;
  shareUrl?: string;
}

export const ShareCard = ({ metrics, shareUrl }: ShareCardProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const runwayDisplay = metrics.runwayMonths === Infinity ? "∞" : metrics.runwayMonths.toFixed(1);

  const generateCard = useCallback(async (): Promise<Blob | null> => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Set canvas size (Twitter card ratio: 1.91:1)
    const width = 1200;
    const height = 628;
    canvas.width = width;
    canvas.height = height;

    // Background
    ctx.fillStyle = "#0a0a0b";
    ctx.fillRect(0, 0, width, height);

    // Grid pattern
    ctx.strokeStyle = "#27272a";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Card background
    ctx.fillStyle = "#121214";
    ctx.beginPath();
    ctx.roundRect(60, 60, width - 120, height - 120, 24);
    ctx.fill();

    // Brand logo area
    ctx.fillStyle = "#0df259";
    ctx.font = "bold 28px system-ui, -apple-system, sans-serif";
    ctx.fillText(SITE_CONFIG.siteName, 100, 130);

    // "Runway Analysis" subtitle
    ctx.fillStyle = "#71717a";
    ctx.font = "16px system-ui, -apple-system, sans-serif";
    ctx.fillText("Startup Runway Analysis", 100, 160);

    // Main runway number
    const runwayColor = metrics.stressScore === "critical" ? "#ef4444" : metrics.stressScore === "amber" ? "#f59e0b" : "#0df259";
    ctx.fillStyle = runwayColor;
    ctx.font = "bold 144px system-ui, -apple-system, sans-serif";
    ctx.fillText(runwayDisplay, 100, 340);

    // "Months" label
    ctx.fillStyle = "#a1a1aa";
    ctx.font = "48px system-ui, -apple-system, sans-serif";
    const monthsX = 100 + ctx.measureText(runwayDisplay).width + 20;
    ctx.font = "bold 144px system-ui, -apple-system, sans-serif";
    const runwayWidth = ctx.measureText(runwayDisplay).width;
    ctx.font = "48px system-ui, -apple-system, sans-serif";
    ctx.fillText(metrics.runwayMonths === Infinity ? "" : "Months", 100 + runwayWidth + 20, 340);

    // Default Alive badge
    const badgeText = metrics.isDefaultAlive ? "DEFAULT ALIVE" : "DEFAULT DEAD";
    const badgeColor = metrics.isDefaultAlive ? "#0df259" : "#ef4444";
    const badgeBg = metrics.isDefaultAlive ? "#0df25920" : "#ef444420";

    ctx.fillStyle = badgeBg;
    ctx.font = "bold 18px system-ui, -apple-system, sans-serif";
    const badgeWidth = ctx.measureText(badgeText).width + 32;
    ctx.beginPath();
    ctx.roundRect(100, 380, badgeWidth, 40, 8);
    ctx.fill();

    ctx.fillStyle = badgeColor;
    ctx.fillText(badgeText, 116, 408);

    // Zero Cash Date
    ctx.fillStyle = "#71717a";
    ctx.font = "14px system-ui, -apple-system, sans-serif";
    ctx.fillText("Zero Cash Date", 100, 480);

    ctx.fillStyle = "#fafafa";
    ctx.font = "bold 24px system-ui, -apple-system, sans-serif";
    const zeroCashDateStr = metrics.zeroCashDate
      ? metrics.zeroCashDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      : "Never (Sustainable)";
    ctx.fillText(zeroCashDateStr, 100, 510);

    // Footer
    ctx.fillStyle = "#52525b";
    ctx.font = "16px system-ui, -apple-system, sans-serif";
    ctx.fillText(`Built with ${SITE_CONFIG.siteName}`, 100, height - 90);

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), "image/png");
    });
  }, [metrics, runwayDisplay]);

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      const blob = await generateCard();
      if (!blob) return;

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `runway-${new Date().toISOString().split("T")[0]}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    setIsGenerating(true);
    try {
      const blob = await generateCard();
      if (!blob) return;

      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy image:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const handleShareTwitter = async () => {
    const text = `My startup runway: ${runwayDisplay} months ${
      metrics.isDefaultAlive ? "✅ Default Alive" : "⚠️ Default Dead"
    }\n\nCalculate yours →`;
    const url = shareUrl || SITE_CONFIG.siteUrl;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank");
  };

  return (
    <div className="space-y-4">
      {/* Hidden canvas for generation */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Share Button Group */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#18181B] hover:bg-[#202023] border border-border-dark text-white font-medium rounded-lg transition-colors text-sm"
        >
          <Share2 size={16} />
          Share Results
        </button>
      </div>

      {/* Share Options Panel */}
      {showPreview && (
        <div className="p-4 bg-[#121214] border border-border-dark rounded-xl space-y-4">
          <p className="text-sm text-gray-400">Share your runway analysis on social media</p>

          <div className="flex flex-wrap gap-2">
            {/* Copy Link - Primary action */}
            {shareUrl && (
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary font-medium rounded-lg transition-colors text-sm"
              >
                {linkCopied ? (
                  <>
                    <Check size={16} />
                    Link Copied!
                  </>
                ) : (
                  <>
                    <Link2 size={16} />
                    Copy Link
                  </>
                )}
              </button>
            )}

            <button
              onClick={handleShareTwitter}
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1DA1F2] hover:bg-[#1a8cd8] text-white font-medium rounded-lg transition-colors text-sm disabled:opacity-50"
            >
              <Twitter size={16} />
              Share on Twitter
            </button>

            <button
              onClick={handleCopy}
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#18181B] hover:bg-[#202023] border border-border-dark text-white font-medium rounded-lg transition-colors text-sm disabled:opacity-50"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-green-400" />
                  Copied!
                </>
              ) : isGenerating ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Copy size={16} />
                  Copy Image
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#18181B] hover:bg-[#202023] border border-border-dark text-white font-medium rounded-lg transition-colors text-sm disabled:opacity-50"
            >
              <Download size={16} />
              Download PNG
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
