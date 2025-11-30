"use client";

import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export const BentoCard = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -8 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 hover:border-white/30 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20",
        className
      )}
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-r from-[#6A5ACD]/20 to-[#A78BFA]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />
      <div className="relative">{children}</div>
    </motion.div>
  );
};