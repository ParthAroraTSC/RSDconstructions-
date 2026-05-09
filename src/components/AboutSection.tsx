"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Header - Matching "Foundation of Excellence" Style */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-6">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-bold text-gray-900 tracking-tighter"
          >
            The Foundation of Excellence
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg md:text-xl leading-relaxed font-light"
          >
            <span className="font-semibold text-gray-900">The Foundation of Excellence</span> We believe in delivering exceptional construction services through a systematic approach that prioritizes quality, safety, and architectural brilliance.
          </motion.p>
        </div>

        {/* Content Split 5:7 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          <div className="lg:col-span-5 h-[400px] bg-gray-100 rounded-[3rem] overflow-hidden relative">
             <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent" />
             <div className="p-12 h-full flex flex-col justify-end">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Our History</h3>
                <p className="text-gray-500 leading-relaxed font-light">
                   Decades of experience building the finest architectural landmarks with precision and care.
                </p>
             </div>
          </div>
          <div className="lg:col-span-7 space-y-10">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-10 bg-[#F9FAFB] rounded-[2.5rem] space-y-4">
                   <h4 className="text-xl font-bold text-gray-900 uppercase tracking-widest text-xs">Innovation</h4>
                   <p className="text-gray-500 font-light leading-relaxed">
                      Using the latest technologies to ensure long-lasting and sustainable structures.
                   </p>
                </div>
                <div className="p-10 bg-[#F9FAFB] rounded-[2.5rem] space-y-4">
                   <h4 className="text-xl font-bold text-gray-900 uppercase tracking-widest text-xs">Reliability</h4>
                   <p className="text-gray-500 font-light leading-relaxed">
                      We deliver on time and within budget, with zero compromises on quality.
                   </p>
                </div>
             </div>
             <p className="text-gray-500 text-lg leading-relaxed font-light italic border-l-4 border-orange-500 pl-8 py-2">
                "Our journey is defined by the trust our clients place in us, and we strive to honor that trust in every brick we lay."
             </p>
          </div>
        </div>

      </div>
    </section>
  );
}
