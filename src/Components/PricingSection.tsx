"use client";

import { motion } from "framer-motion";
import { Check, Zap, Star, Crown } from "lucide-react";
import { useState } from "react";

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      priceMonthly: 29,
      priceYearly: 290,
      description: "Perfect for individuals & small projects",
      features: [
        "Up to 3 projects",
        "10GB storage",
        "Basic AI tools",
        "Email support",
        "Community access",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Pro",
      priceMonthly: 99,
      priceYearly: 990,
      description: "Best for growing teams & agencies",
      features: [
        "Unlimited projects",
        "500GB storage",
        "Advanced AI suite",
        "Priority support",
        "API access",
        "Custom integrations",
        "Team collaboration",
      ],
      cta: "Get Started",
      popular: true,
      ribbon: "Most Popular",
    },
    {
      name: "Enterprise",
      priceMonthly: 299,
      priceYearly: 2990,
      description: "For large organizations with custom needs",
      features: [
        "Everything in Pro",
        "Unlimited storage",
        "Dedicated manager",
        "99.9% uptime SLA",
        "Custom AI training",
        "White-label option",
        "On-premise deployment",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section className="relative py-32 lg:py-48 overflow-hidden bg-[#0F0F1A]">
      {/* Same Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#6A5ACD]/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#4ADE80]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#06b6d4]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-17 lg:mb-15"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white">
            Simple, Transparent{" "}
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#6A5ACD] bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="mt-6 text-xl md:text-2xl text-white/60 font-light">
            Choose the perfect plan for your journey
          </p>
        </motion.div>

        {/* Toggle */}
        <div className="flex justify-center mb-20">
          <div className="inline-flex items-center gap-4 p-2 bg-white/5 backdrop-blur-xl rounded-full border border-white/10">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-8 py-4 rounded-full text-lg font-medium transition-all ${
                !isYearly ? "bg-white/20 text-white shadow-lg" : "text-white/60"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-8 py-4 rounded-full text-lg font-medium transition-all relative ${
                isYearly ? "bg-white/20 text-white shadow-lg" : "text-white/60"
              }`}
            >
              Yearly
              {isYearly && (
                <span className="absolute -top-2 -right-3 bg-gradient-to-r from-pink-500 to-purple-500 text-xs font-bold px-3 py-1 rounded-full">
                  Save 20%
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`relative group ${plan.popular ? "md:scale-110" : ""}`}
            >
              {/* Popular Ribbon */}
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-2xl">
                    <Crown className="w-4 h-4" />
                    {plan.ribbon}
                  </div>
                </div>
              )}

              {/* Card */}
              <div
                className={`relative h-full rounded-3xl p-10 text-center overflow-hidden transition-all duration-500
                  ${plan.popular 
                    ? "bg-white/10 backdrop-blur-2xl border-2 border-purple-500/50 shadow-2xl shadow-purple-500/30" 
                    : "bg-white/5 backdrop-blur-2xl border border-white/10 hover:border-white/30"
                  } group-hover:shadow-2xl group-hover:shadow-purple-500/20`}
              >
                {/* Glow on hover */}
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                )}

                <div className="relative z-10">
                  <h3 className="text-3xl font-black text-white mb-3">{plan.name}</h3>
                  <p className="text-white/60 mb-8">{plan.description}</p>

                  {/* Price */}
                  <div className="mb-10">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-5xl lg:text-5xl font-black text-white">
                        ${isYearly ? plan.priceYearly : plan.priceMonthly}
                      </span>
                      <span className="text-2xl text-white/60">
                        /{isYearly ? "year" : "month"}
                      </span>
                    </div>
                    {isYearly && (
                      <p className="text-green-400 text-sm mt-2">
                        ${(plan.priceYearly / 12).toFixed(0)} per month
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-5 mb-12 text-left">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-4">
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-3 rounded-2xl font-bold text-lg transition-all transform hover:scale-105
                      ${plan.popular
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-2xl hover:shadow-purple-500/50"
                        : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                      }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}