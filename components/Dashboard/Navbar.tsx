import React from "react";
import { Activity } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export const Navbar = () => {
  return (
    <nav className="w-full border-b border-(--glass-border) bg-black/50 backdrop-blur-xl sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-default">
          <div className="w-8 h-8 rounded-lg bg-(--color-primary-dim) flex items-center justify-center text-primary shadow-(--shadow-glow) transition-all group-hover:scale-110">
            <Activity size={20} />
          </div>
          <h1 className="font-bold text-lg tracking-tight text-white font-heading uppercase">{SITE_CONFIG.siteName}</h1>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-sm text-zinc-500 font-medium tracking-wide">Free for founders</span>
          <a
            href={SITE_CONFIG.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 hover:text-[var(--color-primary)] transition-colors font-medium"
          >
            Built by {SITE_CONFIG.name}
          </a>
        </div>
      </div>
    </nav>
  );
};
