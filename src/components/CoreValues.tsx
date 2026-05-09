"use client";

import { motion } from "framer-motion";
import { Brain, Heart, Shield, Users, TrendingUp, GraduationCap } from "lucide-react";

const values = [
  {
    icon: Brain,
    title: "Excellence and innovation",
    desc: "Prioritizing continuous improvement and creative solutions in our products and services.",
  },
  {
    icon: Heart,
    title: "Empathy and respect",
    desc: "Emphasizing understanding and consideration in our diverse and inclusive culture.",
  },
  {
    icon: Shield,
    title: "Integrity and accountability",
    desc: "Committing to ethical practices and taking responsibility for our actions.",
  },
  {
    icon: Users,
    title: "Teamwork and collaboration",
    desc: "Valuing cooperative efforts and shared achievements for greater success.",
  },
  {
    icon: TrendingUp,
    title: "Growth and development",
    desc: "Encouraging personal and professional advancement through proactive learning.",
  },
  {
    icon: GraduationCap,
    title: "Growth and development",
    desc: "Encouraging personal and professional advancement through proactive learning.",
  },
];

export default function CoreValues() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-medium text-[#0A1A2F] tracking-tight"
          >
            Our Core Values
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-[15px] leading-relaxed max-w-2xl"
          >
            Whether you're a strategist, an analyst, or an operations expert, RSD Constructions is a place where your ideas matter.
          </motion.p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col bg-[#F4F5F7] p-10 rounded-xl space-y-6 hover:bg-gray-100 transition-colors"
            >
              <div className="bg-white w-12 h-12 rounded-lg shadow-sm border border-gray-50 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-[#0A1A2F]" strokeWidth={1.5} />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-[#0A1A2F]">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
