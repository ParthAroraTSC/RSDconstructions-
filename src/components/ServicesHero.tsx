"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";

export default function ServicesHero() {
  return (
    <section className="w-full bg-white pt-12 pb-24 md:pt-24 md:pb-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Content */}
          <div className="flex flex-col items-start gap-12 lg:pr-12">
            <div className="space-y-6">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-5xl md:text-7xl font-medium text-[#0A1A2F] tracking-tight"
              >
                Our Services
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-gray-500 text-lg md:text-xl leading-relaxed font-light"
              >
                We are a global design agency dedicated to helping brands build exceptional SaaS, MVPs, software, mobile apps, brand identity, social media design, websites and much more tailored to your need.
              </motion.p>
            </div>

            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-orange-500 text-white px-8 py-3.5 rounded-full font-medium flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
            >
              See Pricing <ArrowRight className="w-5 h-5" />
            </motion.button>

            {/* Social Proof mapped exactly below taking space */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex items-center gap-4"
            >
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-[3px] border-white bg-gray-100 overflow-hidden relative">
                    <Image 
                      src={i % 2 === 0 ? '/testimonial-avatar.png' : '/testimonial-avatar-2.png'} 
                      alt="Client" 
                      fill 
                      className="object-cover" 
                      sizes="48px" 
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xl text-[#0A1A2F] leading-none">4.7/5</span>
                  <div className="flex text-orange-500 gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-[18px] h-[18px] fill-current" />)}
                  </div>
                </div>
                <span className="text-sm text-gray-500 font-medium underline cursor-pointer hover:text-gray-800">
                  See all 2300+ reviews
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Image Grid */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6 relative">
            {/* Left Image Array */}
            <div className="flex flex-col gap-4 lg:gap-6 pt-12">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg"
              >
                <Image src="/service-residential.png" alt="Poolside residential construction" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-lg"
              >
                <Image src="/service-commercial.png" alt="Evening modern house exterior" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
              </motion.div>
            </div>

            {/* Right Image Array */}
            <div className="flex flex-col gap-4 lg:gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg"
              >
                <Image src="/hero-engineer.png" alt="Builders checking plans" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg"
              >
                <Image src="/service-interior.png" alt="Contemporary interior design with red curtain" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
