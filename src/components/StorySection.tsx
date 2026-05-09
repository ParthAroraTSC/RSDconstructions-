"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function StorySection() {
  return (
    <section className="w-full py-32 bg-white overflow-hidden space-y-48">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Block 1: Right-side image, Left-side text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tighter">
              Constructing with Passion
            </h2>
            <div className="space-y-6 text-gray-500 text-lg md:text-xl leading-relaxed font-light">
              <p>
                We are dedicated to transforming outdoor spaces into beautiful and functional landscapes 
                that inspire and rejuvenate. With a passion for gardening and a commitment to excellence, 
                we bring years of expertise and creativity to every project we undertake.
              </p>
              <p>
                Our ratings and testimonials not only reflect our past successes but also inspire us 
                to continuously strive for excellence in every project we undertake. We are grateful 
                to our clients for their trust and support, and we look forward to building lasting 
                relationships with future clients.
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] w-full rounded-[4rem] overflow-hidden shadow-2xl"
          >
            <Image src="/hero-engineer.png" alt="Passionate Construction" fill className="object-cover" sizes="100vw" />
          </motion.div>
        </div>

      </div>

      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Block 2: Left-side image, Right-side text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative aspect-[4/3] w-full rounded-[4rem] overflow-hidden shadow-2xl"
          >
            <Image src="/service-residential.png" alt="Trusted Partner" fill className="object-cover" sizes="100vw" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-12"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tighter leading-tight">
              Your Trusted Partner in Construction Works
            </h2>
            
            <div className="grid grid-cols-1 gap-8">
              {[
                { num: "01.", title: "Workforce Optimization Suite", desc: "Maximizing efficiency through expert resource management." },
                { num: "02.", title: "Compliance & Risk Management", desc: "Ensuring every project meets global safety and quality standards." },
                { num: "03.", title: "Employee Engagement Toolkit", desc: "Building a foundation of collaboration and excellence." },
                { num: "04.", title: "Talent Acquisition Platform", desc: "Recruiting the brightest minds in architecture and engineering." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-10 items-start group">
                  <span className="text-2xl font-bold text-[#0A1A2F]/20 group-hover:text-orange-500 transition-colors">{item.num}</span>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-400 font-light text-lg">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
