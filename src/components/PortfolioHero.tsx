"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function PortfolioHero() {
  return (
    <section className="w-full bg-white pt-12 pb-24 md:pt-24 md:pb-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Main Hero grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="space-y-8 lg:pr-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-7xl font-medium text-[#0A1A2F] tracking-tight"
            >
              Our Portfolios
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-gray-500 text-[17px] leading-relaxed max-w-xl font-light"
            >
              Our journey has been marked by a relentless pursuit of excellence, a commitment to quality, and a passion for innovation. Our journey has been marked by a relentless pursuit of excellence, a commitment to quality, and a passion for innovation.
            </motion.p>
            
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-orange-500 text-white px-8 py-3.5 rounded-full font-medium flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
            >
              Get a Quote <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Right Visuals Column */}
          <div className="relative flex justify-end gap-6 h-[400px] md:h-[500px]">
             {/* Middle Image (Left staggered) */}
             <motion.div 
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="relative w-1/2 md:w-[45%] h-[280px] md:h-[350px] rounded-2xl overflow-hidden shadow-xl self-start"
             >
               <Image 
                 src="/service-residential.png" 
                 alt="Corridor Project Architecture" 
                 fill 
                 priority
                 className="object-cover" 
                 sizes="(max-width: 768px) 50vw, 30vw"
               />
             </motion.div>
             
             {/* Right Image (Bottom pushed down) */}
             <motion.div 
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.4 }}
               className="relative w-1/2 md:w-[45%] h-[320px] md:h-[420px] rounded-2xl overflow-hidden shadow-xl self-end"
             >
               <Image 
                 src="/service-interior.png" 
                 alt="Luxury Interior Living Space" 
                 fill 
                 priority
                 className="object-cover" 
                 sizes="(max-width: 768px) 50vw, 30vw"
               />
             </motion.div>
          </div>
        </div>

        {/* Logo Cloud Strip */}
        <div className="mt-32 pt-16 overflow-hidden relative border-t-0">
          <p className="text-center text-[#0A1A2F] font-medium text-base mb-12">
            Our story of 90% returning clients
          </p>
          
          <div className="relative flex flex-nowrap overflow-hidden">
            <motion.div 
              animate={{ 
                x: [0, -1000],
              }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex items-center gap-16 md:gap-24 pr-16 md:pr-24 whitespace-nowrap opacity-50"
            >
              {[
                { name: "Logoipsum", icon: "❖" },
                { name: "LOOO", icon: "" },
                { name: "Logoipsum", icon: "✜" },
                { name: "co", icon: "∞" },
                { name: "Logoipsum", icon: "✺" },
                { name: "IPSUM", icon: "" },
                { name: "Logoipsum", icon: "❖" },
                { name: "LOOO", icon: "" },
                { name: "Logoipsum", icon: "✜" },
              ].map((logo, i) => (
                <div key={i} className="flex items-center gap-2 text-[#0A1A2F]">
                  {logo.icon && <span className="text-2xl">{logo.icon}</span>}
                  <span className={`text-xl md:text-2xl font-bold tracking-tighter ${logo.name === 'IPSUM' ? 'font-serif italic' : ''}`}>
                    {logo.name}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Duplicated for seamless loop */}
            <motion.div 
              animate={{ 
                x: [0, -1000],
              }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex items-center gap-16 md:gap-24 pr-16 md:pr-24 whitespace-nowrap opacity-50"
            >
              {[
                { name: "Logoipsum", icon: "❖" },
                { name: "LOOO", icon: "" },
                { name: "Logoipsum", icon: "✜" },
                { name: "co", icon: "∞" },
                { name: "Logoipsum", icon: "✺" },
                { name: "IPSUM", icon: "" },
                { name: "Logoipsum", icon: "❖" },
                { name: "LOOO", icon: "" },
                { name: "Logoipsum", icon: "✜" },
              ].map((logo, i) => (
                <div key={i} className="flex items-center gap-2 text-[#0A1A2F]">
                  {logo.icon && <span className="text-2xl">{logo.icon}</span>}
                  <span className={`text-xl md:text-2xl font-bold tracking-tighter ${logo.name === 'IPSUM' ? 'font-serif italic' : ''}`}>
                    {logo.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Fades for smooth carousel edges */}
          <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
