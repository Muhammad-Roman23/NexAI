// src/components/ui/stats/StatsCard.tsx
// import { cn } from "@/lib/utils";
import { cn } from "../../../lib/utils";

import { NumberTicker } from "./NumberTicker";

interface StatsCardProps {
  icon: React.ReactNode;
  value: number;
  label: string;
}

export const StatsCard = ({ icon, value, label }: StatsCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-10 text-center transition-all duration-700 hover:bg-white/10 hover:border-white/30 hover:shadow-2xl hover:shadow-purple-500/20">
      
      {/* Same Glassy Hover Glow as Gallery Cards */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-transparent" />
        <div className="absolute -inset-10 bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-3xl scale-0 group-hover:scale-100 transition-transform duration-1000" />
      </div>

      <div className="relative z-10">
        {/* Icon */}
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md border border-white/20">
          {icon}
        </div>

        {/* Number with GLOW + FLOAT Effect */}
        <div className="relative inline-block mb-3">
          <div className="text-7xl lg:text-8xl font-black text-white tracking-tight">
            <NumberTicker value={value} />
            <span className="text-5xl text-purple-400">+</span>
          </div>

          {/* Floating Glow Pulse */}
          <div className="absolute -inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute inset-0 animate-ping rounded-full bg-purple-400/30 blur-xl" />
            <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-r from-purple-500/40 to-pink-500/40 blur-2xl" />
          </div>
        </div>

        {/* Label */}
        <p className="text-xl lg:text-2xl text-white/70 font-light tracking-wider uppercase">
          {label}
        </p>
      </div>

      {/* Subtle bottom reflection */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-gradient-to-t from-white/10 to-transparent blur-xl opacity-50" />
    </div>
  );
};