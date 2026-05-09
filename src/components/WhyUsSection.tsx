"use client";

import { motion } from "framer-motion";
import { Brain, Award, MessageSquareText, PiggyBank, TrendingUp, Clock } from "lucide-react";

const reasons = [
  {
    title: "Excellence and innovation",
    desc: "Prioritizing continuous improvement and creative solutions in our products and services.",
    Icon: Brain,
  },
  {
    title: "Skilled & Licensed Experts",
    desc: "We only hire certified, vetted professionals. We only hire certified, vetted professionals.",
    Icon: Award,
  },
  {
    title: "Client-Focused Communication",
    desc: "We update you at every stage — no guesswork, no stress.",
    Icon: MessageSquareText,
  },
  {
    title: "Respect for Your Budget",
    desc: "Transparent pricing, no surprises. Transparent pricing, no surprises.",
    Icon: PiggyBank,
  },
  {
    title: "Durability and Design",
    desc: "Your home will look stunning — and last for decades.",
    Icon: TrendingUp,
  },
  {
    title: "On-Time Delivery",
    desc: "We stick to your timeline and make it happen. We stick to your timeline and make it happen.",
    Icon: Clock,
  },
];

export default function WhyUsSection() {
  return (
    <section className="w-full py-24 bg-[#F4F5F7]">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-medium text-[#0A1A2F] leading-tight tracking-tight"
          >
            Why us as for your <br className="hidden md:block" />
            construction site partner
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-[15px] leading-relaxed max-w-xl mx-auto"
          >
            Whether you're a strategist, an analyst, or an operations expert, RSD Constructions is a place where your ideas matter.
          </motion.p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {reasons.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-10 h-10 mb-6 text-[#0A1A2F]">
                <item.Icon className="w-full h-full" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-medium text-[#0A1A2F] mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
