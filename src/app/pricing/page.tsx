"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import { motion } from "framer-motion";
import { Check, ArrowRight, Briefcase, ShoppingBag, Zap } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const plans = [
  {
    name: "Starter",
    icon: Briefcase,
    priceMonthly: "$3,000",
    priceYearly: "$13,000",
    sqft: "/per project",
    desc: "Small new builds or basic renovations with quality control.",
    buttonText: "Get Started",
    highlight: false,
    features: [
      "Foundation & framing",
      "Basic finishes",
      "Plumbing & electrical rough-in",
      "Inspections",
      "Site cleanup"
    ]
  },
  {
    name: "Standart",
    icon: ShoppingBag,
    priceMonthly: "$8,000",
    priceYearly: "$18,000",
    sqft: "/per project",
    desc: "Medium-sized homes with enhanced customization.",
    buttonText: "Choose Plan",
    highlight: true,
    features: [
      "Custom layouts",
      "Mid-range finishes",
      "Plumbing & electrical rough-in",
      "Inspections",
      "Site cleanup"
    ]
  },
  {
    name: "Premium",
    icon: Zap,
    priceMonthly: "$15,000",
    priceYearly: "$25,000",
    sqft: "/per project",
    desc: "Full custom homes with premium materials and finishes.",
    buttonText: "Request a Custom Quote",
    highlight: false,
    features: [
      "Architectural design support",
      "High-end fixtures & finishes",
      "Landscaping & outdoor features",
      "Energy-efficient systems",
      "Warranty & post-build support"
    ]
  }
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-stretch bg-[#F4F7F8]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-12 px-6 text-center">
        <div className="max-w-[1440px] mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h1 className="text-6xl md:text-8xl font-semibold text-[#0A1A2F] tracking-tight">
              Flexible Pricing Plans
            </h1>
            <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Pricing varies by scope—flat rate or per sq ft. Transparent bids, no hidden fees.
            </p>
          </motion.div>

          {/* Toggle */}
          <div className="flex justify-center pt-8">
            <div className="bg-white p-1 rounded-full flex items-center shadow-lg border border-gray-100">
               <button 
                 onClick={() => setIsYearly(false)}
                 className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${!isYearly ? "bg-white text-[#1A202C]" : "text-gray-400"}`}
               >
                 Monthly
               </button>
               <button 
                 onClick={() => setIsYearly(true)}
                 className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${isYearly ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "text-orange-500 hover:bg-orange-50"}`}
               >
                 Yearly
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 px-6 mb-24">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {plans.map((plan, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className={`relative rounded-[30px] p-10 flex flex-col justify-between transition-all duration-300 border ${
                   plan.highlight 
                    ? "bg-[#2D3E4E] text-white border-[#2D3E4E] shadow-2xl scale-105 z-10" 
                    : "bg-[#ECF0F1] text-[#0A1A2F] border-transparent"
                 }`}
               >
                 {plan.highlight && (
                   <div className="absolute top-8 right-8 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-xl border border-white/30">
                     Most Popular
                   </div>
                 )}

                 <div className="space-y-8">
                   <div className="space-y-6">
                      <plan.icon className={`w-8 h-8 ${plan.highlight ? "text-white" : "text-[#0A1A2F]"}`} />
                      <div className="space-y-1">
                        <p className={`text-sm font-semibold uppercase tracking-widest opacity-60`}>{plan.name}</p>
                        <div className="flex items-baseline gap-1">
                           <h3 className="text-5xl font-semibold">{isYearly ? plan.priceYearly : plan.priceMonthly}</h3>
                           <p className="text-sm opacity-60">{plan.sqft}</p>
                        </div>
                      </div>
                      <p className={`text-base leading-relaxed opacity-80 h-16`}>{plan.desc}</p>
                   </div>

                   <div className="pt-2">
                      <button className={`w-full py-4 rounded-xl font-semibold text-sm transition-all ${
                        plan.highlight 
                          ? "bg-[#DA8C17] text-white hover:bg-orange-600" 
                          : "bg-[#1C2C3C] text-white hover:bg-opacity-90"
                      }`}>
                        {plan.buttonText}
                      </button>
                   </div>

                   <div className="space-y-6 pt-4">
                      <p className="text-sm font-semibold tracking-widest uppercase opacity-80">Features:</p>
                      <ul className="space-y-4">
                        {plan.features.map((f, idx) => (
                          <li key={idx} className="flex items-center gap-3">
                             <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${plan.highlight ? "border-white/30" : "border-black/10"}`}>
                               <Check className="w-3 h-3" />
                             </div>
                             <span className="text-sm font-medium opacity-90">{f}</span>
                          </li>
                        ))}
                      </ul>
                   </div>
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />

      {/* Cinematic CTA */}
      <CtaSection />

      <Footer />
    </main>
  );
}
