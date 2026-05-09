"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "14+", label: "Years of experience" },
  { value: "25K", label: "Positive reviews" },
  { value: "94%", label: "Client Returns" },
  { value: "40+", label: "Projects" },
];

export default function TrustSection() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Top Part: Title & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start mb-16 pt-16">
          <div className="lg:col-span-5">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-bold text-[#0A1A2F] leading-[1] tracking-tighter"
            >
              Years of Building <br />
              Trust and Quality
            </motion.h2>
          </div>
          
          <div className="lg:col-span-7">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-500 text-base md:text-lg leading-relaxed font-normal"
            >
              Our journey has been marked by a relentless pursuit of excellence, a commitment 
              to quality, and a passion for innovation. Over the years, we've completed 
              numerous successful projects, each reflecting our core values of integrity, 
              craftsmanship, and customer satisfaction. From our humble beginnings to 
              becoming a trusted name in construction, our story is one of continuous growth 
              and evolution.
            </motion.p>
          </div>
        </div>

        {/* Divider */}
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="w-full h-[1px] bg-gray-100 mb-12 origin-left"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#0A1A2F] tracking-tighter tabular-nums mb-1">
                {stat.value}
              </h3>
              <p className="text-xs md:text-sm text-gray-400 font-medium leading-tight">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
