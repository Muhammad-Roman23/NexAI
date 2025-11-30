import { CardContainer } from "../Components/ui/3d-card/CardContainer";
import { CardBody } from "../Components/ui/3d-card/CardBody";
import { CardItem } from "../Components/ui/3d-card/CardItem";
import { Zap, Shield, Palette, Eye, Cpu, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Features() {
  const features = [
    { icon: <Zap className="w-8 h-8" />, title: "Lightning Fast", desc: "Deploy AI models in milliseconds with edge-optimized inference", color: "from-purple-500 to-violet-600" },
    { icon: <Shield className="w-8 h-8" />, title: "Bank-Grade Security", desc: "End-to-end encryption, SOC 2 compliant, zero trust architecture", color: "from-violet-500 to-purple-600" },
    { icon: <Palette className="w-8 h-8" />, title: "Modern Design", desc: "Beautiful, customizable UI components that just work", color: "from-purple-600 to-pink-500" },
    { icon: <Eye className="w-8 h-8" />, title: "Live Preview", desc: "See changes in real-time as you build — no refresh needed", color: "from-green-400 to-cyan-500" },
    { icon: <Cpu className="w-8 h-8" />, title: "GPU Accelerated", desc: "Run heavy models on dedicated GPUs without managing servers", color: "from-cyan-500 to-blue-600" },
    { icon: <Sparkles className="w-8 h-8" />, title: "AI-Powered", desc: "Built-in intelligence that adapts to your workflow", color: "from-pink-500 to-purple-600" },
  ];

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-[#0F0F1A]">
      {/* Hero jaisa Glowing Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#6A5ACD]/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-[#4ADE80]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#06b6d4]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content with Navbar ke jaisa padding */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 xl:px-0">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Built for the<br />
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#6A5ACD] bg-clip-text text-transparent">
              Modern Developer
            </span>
          </h2>
          <p className="mt-6 text-xl md:text-2xl text-[#E2E8F0]/70 max-w-4xl mx-auto">
            Everything you need to ship production-grade AI applications — fast, secure, and beautiful.
          </p>
        </motion.div>

        {/* 3D Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              className="group"
            >
              <CardContainer className="h-full">
                <CardBody className="relative h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-white/30 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20">
                  
                  <CardItem translateZ={60}>
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} text-white shadow-xl ring-4 ring-white/10`}>
                      {feature.icon}
                    </div>
                  </CardItem>

                  <CardItem translateZ={80} className="mt-6">
                    <h3 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">
                      {feature.title}
                    </h3>
                  </CardItem>

                  <CardItem translateZ={50} className="mt-4">
                    <p className="text-[#E2E8F0]/70 text-base lg:text-lg leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardItem>

                  {/* Bottom Glow Line */}
                  <CardItem translateZ={40} className="mt-10">
                    <div className="h-1 w-24 bg-gradient-to-r from-[#6A5ACD] to-[#A78BFA] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-sm" />
                  </CardItem>
                </CardBody>
              </CardContainer>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}