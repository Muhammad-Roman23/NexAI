"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { Users, Briefcase, Trophy, Zap, Globe, Sparkles } from "lucide-react";

const Counter = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });

  useEffect(() => {
    if (!isInView || !ref.current) return;

    let start = 0;
    const end = value;
    const duration = 2800;
    const startTime = performance.now();

    const timer = setInterval(() => {
      const now = performance.now();
      const progress = Math.min((now - startTime) / duration, 1);
      const current = Math.floor(progress * (end - start) + start);

      if (ref.current) {
        ref.current.textContent = current.toLocaleString();
      }

      if (progress === 1) clearInterval(timer);
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="inline-block min-w-[140px] tabular-nums">
      0
    </span>
  );
};

export default function StatsSection() {
  const stats = [
    { icon: <Users className="w-14 h-14" />, value: 120, label: "Happy Clients" },
    { icon: <Briefcase className="w-14 h-14" />, value: 380, label: "Projects Delivered" },
    { icon: <Trophy className="w-14 h-14" />, value: 12, label: "Awards Won" },
    { icon: <Zap className="w-14 h-14" />, value: 50, label: "Team Members" },
    { icon: <Globe className="w-14 h-14" />, value: 28, label: "Countries Served" },
    { icon: <Sparkles className="w-14 h-14" />, value: 6, label: "Years of Excellence" },
  ];

  return (
    <section className="relative py-32 lg:py-48 overflow-hidden bg-[#0F0F1A]">
      {/* EXACT SAME BACKGROUND ORBS AS HERO & GALLERY */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Purple Orb - Top Left */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#6A5ACD]/30 rounded-full blur-3xl animate-pulse" />
        
        {/* Green Orb - Bottom Right */}
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#4ADE80]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        
        {/* Cyan Orb - Center (largest) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#06b6d4]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-28"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white">
            Our Happy{" "}
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#6A5ACD] bg-clip-text text-transparent">
              Numbers
            </span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 1, type: "spring", stiffness: 80 }}
              className="group perspective-1000"
              whileHover={{ 
                rotateY: 10, 
                rotateX: 10, 
                y: -20,
                scale: 1.05 
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Glass Card */}
              <div className="relative h-full rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 p-12 text-center overflow-hidden
                shadow-2xl shadow-black/50
                hover:border-white/30 hover:bg-white/10
                transition-all duration-700">
                
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-pink-500/20" />
                </div>

                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md border border-white/20 mb-10
                  group-hover:scale-110 transition-transform duration-500">
                  <div className="text-white/90 group-hover:text-white transition-colors text-3xl">
                    {stat.icon}
                  </div>
                </div>

                {/* Counter + Plus */}
                <div className="mb-6">
                  <div className="text-5xl lg:text-5xl font-bold text-white tracking-tight">
                    <Counter value={stat.value} />
                    <span className="text-6xl text-purple-400 ml-2">+</span>
                  </div>
                </div>

                {/* Label */}
                <p className="text-2xl lg:text-2xl font-light text-white/70 tracking-wider">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}