"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Star, Twitter, Linkedin, Globe } from "lucide-react";
import { useEffect, useState } from "react";

interface Testimonial {
  src: string;
  name: string;
  designation: string;
  company: string;
  quote: string;
  rating: number;
  twitter?: string;
  linkedin?: string;
  date: string;
}

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = true,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  const handleNext = () => setActive((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(handleNext, 7000);
    return () => clearInterval(interval);
  }, [autoplay, testimonials.length]);

  return (
    <section className="relative py-32 lg:py-48 overflow-hidden bg-[#0F0F1A]">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#6A5ACD]/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#4ADE80]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#06b6d4]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24 lg:mb-32"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white">
            Loved by{" "}
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#6A5ACD] bg-clip-text text-transparent">
              Builders
            </span>
          </h2>
          <p className="mt-6 text-xl md:text-2xl text-white/60 font-light">
            Real feedback from real people changing the game.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-28 items-center">
          {/* LEFT: 3D Photo Stack */}
          <div className="relative h-96 md:h-[580px]">
            <AnimatePresence mode="wait">
              {testimonials.map((t, i) => {
                const isActive = i === active;
                const depth = Math.abs(i - active);

                return (
                  <motion.div
                    key={i}
                    layout
                    initial={{ opacity: 0, scale: 0.85, y: 120, rotateX: 20, rotateY: -20 }}
                    animate={{
                      opacity: isActive ? 1 : depth === 1 ? 0.7 : 0.35,
                      scale: isActive ? 1 : 0.92,
                      y: isActive ? 0 : depth * 45,
                      rotateX: isActive ? 0 : 15,
                      rotateY: isActive ? 0 : i > active ? 18 : -18,
                      x: isActive ? 0 : i > active ? 50 : -50,
                      zIndex: 50 - depth,
                    }}
                    exit={{ opacity: 0, scale: 0.8, y: -150 }}
                    transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                    className="absolute inset-0"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="h-full w-full rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
                      <img src={t.src} alt={t.name} className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* RIGHT: Rich Content */}
          <div className="space-y-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.6 }}
                className="space-y-10"
              >
                {/* Name + Role */}
                <div>
                  <h3 className="text-5xl md:text-6xl font-black text-white">
                    {current.name}
                  </h3>
                  <p className="mt-4 text-2xl text-white/70">
                    {current.designation}
                    <span className="text-white/50 mx-2">•</span>
                    <span className="text-[#A78BFA] font-semibold">{current.company}</span>
                  </p>
                </div>

                {/* Star Rating */}
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-7 h-7 ${i < current.rating ? "fill-yellow-400 text-yellow-400" : "text-white/20"}`}
                    />
                  ))}
                  <span className="ml-4 text-lg text-white/60">{current.rating}.0 Excellent</span>
                </div>

                {/* Quote */}
                <blockquote className="text-2xl md:text-3xl leading-relaxed text-white/90 font-light">
                  “{current.quote}”
                </blockquote>

                {/* Social Links + Date */}
                <div className="flex items-center gap-6 pt-6 border-t border-white/10">
                  {current.twitter && (
                    <a href={current.twitter} target="_blank" rel="noopener noreferrer"
                      className="text-white/50 hover:text-[#1DA1F2] transition-colors">
                      <Twitter className="w-6 h-6" />
                    </a>
                  )}
                  {current.linkedin && (
                    <a href={current.linkedin} target="_blank" rel="noopener noreferrer"
                      className="text-white/50 hover:text-[#0077b5] transition-colors">
                      <Linkedin className="w-6 h-6" />
                    </a>
                  )}
                  <span className="ml-auto text-white/40 text-sm">{current.date}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex gap-6">
              <button onClick={handlePrev}
                className="group flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:scale-110 transition-all">
                <ArrowLeft className="h-7 w-7 text-white group-hover:-translate-x-1.5 transition-transform" />
              </button>
              <button onClick={handleNext}
                className="group flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:scale-110 transition-all">
                <ArrowRight className="h-7 w-7 text-white group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};