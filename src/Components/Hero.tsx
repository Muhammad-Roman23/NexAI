import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { AnimatedGradientText } from "./AnimatedGradientText";

export default function Hero() {
  return (
    <section className="relative md:pt-10 min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Glowing Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#6A5ACD]/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#4ADE80]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#06b6d4]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-accent/50 bg-accent/10 mb-10">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-neon"></span>
            </span>
            <span className="text-highlight font-medium">Public Beta • 10,000+ users</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            The Future of AI is<br />
            <AnimatedGradientText>Here & Now</AnimatedGradientText>
          </h1>

          <p className="mt-8 text-xl md:text-2xl text-text/70 max-w-4xl mx-auto">
            Build, deploy, and scale production-ready AI applications 10× faster with zero infrastructure headaches.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="shadow-2xl">Start Building Free</Button>
            <Button size="lg" variant="outline">Watch Demo →</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}