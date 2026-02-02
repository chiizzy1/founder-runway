import React from "react";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { HolographicCard } from "@/components/ui/HolographicCard";
import { GlowButton } from "@/components/ui/GlowButton";

export const CTASection = () => {
  return (
    <section className="w-full mt-12 mb-8">
      {/* Main CTA Card */}
      <HolographicCard className="overflow-hidden" padding="p-8 md:p-12" enableGlint={false}>
        {/* Glow effect */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-20 pointer-events-none" />

        <div className="relative z-10">
          {/* Headline */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-tight max-w-2xl font-heading uppercase leading-tight">
            {SITE_CONFIG.ctaHeadline}
          </h2>
          <p className="mt-4 text-lg text-zinc-400 max-w-xl">{SITE_CONFIG.ctaSubline}</p>

          {/* CTA Group - Tech/Minimalist */}
          <div className="mt-10 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            {/* Primary - System Command Style */}
            <a
              href={SITE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 bg-white/5 border border-primary/40 px-6 py-4 rounded hover:bg-primary/10 transition-all duration-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="font-mono text-primary font-bold tracking-widest uppercase text-sm">INITIATE_CALL_SEQUENCE</span>
            </a>

            {/* Secondary Links - Just Text + Arrow */}
            <div className="flex items-center gap-6">
              <a
                href={SITE_CONFIG.portfolioUrl} // Assuming this exists or using generic
                className="text-zinc-500 hover:text-white transition-colors font-mono text-xs uppercase tracking-widest flex items-center gap-2 group"
              >
                [ VIEW_WORKS ]
                <ArrowRight
                  size={12}
                  className="group-hover:translate-x-1 transition-transform opacity-0 group-hover:opacity-100"
                />
              </a>
              <a
                href={SITE_CONFIG.twitterUrl}
                className="text-zinc-500 hover:text-white transition-colors font-mono text-xs uppercase tracking-widest flex items-center gap-2 group"
              >
                [ SIGNAL_COMMS ]
                <ArrowRight
                  size={12}
                  className="group-hover:translate-x-1 transition-transform opacity-0 group-hover:opacity-100"
                />
              </a>
            </div>
          </div>

          {/* Trust signals */}
          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-sm text-zinc-500 font-mono">
              // ENGINEERING_PROFILE: <span className="text-zinc-300">MVP_DEVELOPMENT</span>,{" "}
              <span className="text-zinc-300">AI_AUTOMATION</span>, <span className="text-zinc-300">UI_UX_DESIGN</span>.
              <br className="hidden sm:block" />
              // STATUS: <span className="text-emerald-500">AVAILABLE_FOR_CONTRACT</span>
            </p>
          </div>
        </div>
      </HolographicCard>

      {/* Footer */}
      <footer className="mt-8 text-center">
        <p className="text-sm text-zinc-600">
          Built with care by{" "}
          <a
            href={SITE_CONFIG.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-primary transition-colors"
          >
            {SITE_CONFIG.name}
          </a>{" "}
          • {SITE_CONFIG.siteName}
        </p>
      </footer>
    </section>
  );
};
