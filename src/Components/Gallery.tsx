import { PinContainer } from "../Components/ui/floating-card";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Globe, Rocket, ShieldCheck, Sparkles, Zap } from "lucide-react";

export default function Gallery() {
  const projects = [
    { name: "Neural",     title: "Neural Dashboard",     desc: "Real-time AI analytics platform",     icon: <Bot className="w-7 h-7" />,          color: "from-purple-500 to-pink-500" },
    { name: "Lumina",     title: "Lumina Studio",        desc: "Next-gen creative design suite",      icon: <Sparkles className="w-7 h-7" />,    color: "from-pink-500 to-rose-500" },
    { name: "Quantum",    title: "Quantum Terminal",     desc: "High-speed trading dashboard",        icon: <Rocket className="w-7 h-7" />,      color: "from-cyan-500 to-blue-600" },
    { name: "Aether",     title: "Aether Mobile",        desc: "Beautiful iOS & Android apps",        icon: <Globe className="w-7 h-7" />,       color: "from-emerald-500 to-teal-600" },
    { name: "Nova",       title: "Nova Landing",         desc: "High-converting marketing sites",     icon: <Zap className="w-7 h-7" />,         color: "from-orange-500 to-red-600" },
    { name: "Orion",      title: "Orion Security",       desc: "Enterprise-grade protection suite",   icon: <ShieldCheck className="w-7 h-7" />, color: "from-indigo-500 to-purple-600" },
  ];

  return (
    <section className="relative py-24 lg:py-40 overflow-hidden bg-[#0F0F1A]">
      {/* EXACT SAME GLOWING ORBS AS HERO & OTHER SECTIONS */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Purple Orb - Top Left */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#6A5ACD]/30 rounded-full blur-3xl animate-pulse" />
        
        {/* Green Orb - Bottom Right */}
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#4ADE80]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        
        {/* Cyan Orb - Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#06b6d4]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 lg:mb-32"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white">
            Beautiful Things We{" "}
            <span className="bg-gradient-to-r from-[#A78BFA] to-[#6A5ACD] bg-clip-text text-transparent">
              Build
            </span>
          </h2>
          <p className="mt-6 text-xl md:text-2xl text-[#E2E8F0]/70 max-w-4xl mx-auto">
            From AI dashboards to mobile apps — we craft digital experiences that stand out.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.9 }}
              className="flex justify-center"
            >
              <PinContainer title={`/${project.name.toLowerCase()}.app`}>
                <div className="relative w-full max-w-4xl">
                  <div className="bg-gray-950/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/10">
                    
                    {/* Screen */}
                    <div className="bg-black/90 rounded-3xl p-8 lg:p-12">
                      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 xl:gap-16">
                        
                        {/* Gradient Badge */}
                        <div className={`flex-shrink-0 inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r ${project.color} text-white font-bold text-xl shadow-2xl`}>
                          {project.icon}
                          {project.name}
                        </div>

                        {/* Title + Desc */}
                        <div className="flex-1">
                          <h3 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                            {project.title}
                          </h3>
                          <p className="mt-6 text-2xl lg:text-3xl text-white/60 font-light">
                            {project.desc}
                          </p>
                        </div>

                        {/* CTA */}
                        <div className="lg:ml-auto">
                          <div className="flex items-center gap-4 text-[#A78BFA] text-xl font-semibold hover:gap-7 transition-all duration-300 cursor-pointer">
                            Explore <ArrowRight className="w-7 h-7" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Laptop Base */}
                    <div className="h-10 bg-gray-900 relative">
                      <div className="absolute inset-x-0 bottom-0 h-3 bg-gray-800 rounded-b-3xl" />
                      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-48 h-2 bg-gray-700 rounded-t-lg" />
                    </div>
                  </div>
                </div>
              </PinContainer>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}