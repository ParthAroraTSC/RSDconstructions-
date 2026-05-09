"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative w-full pt-20 pb-32 overflow-hidden bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Text Area */}
        <div className="text-center max-w-4xl mx-auto space-y-8 mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-medium text-[#0A1A2F] leading-[1] tracking-tighter"
          >
            Know <br className="md:hidden" />
            <span className="font-bold">our </span>
            <span className="italic font-serif relative">
              journey
              <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 0 100 5" stroke="#0A1A2F" strokeWidth="4" fill="transparent" />
              </svg>
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-xl md:text-2xl leading-relaxed font-light max-w-2xl mx-auto"
          >
            We take pride in our attention to detail and commitment to customer satisfaction. 
            Whether you require regular maintenance.
          </motion.p>
        </div>

        {/* Overlapping Images Area */}
        <div className="relative mt-20 flex justify-center items-center h-[600px]">
           {/* Left Rotated Image */}
           <motion.div 
             initial={{ opacity: 0, x: -100, rotate: -25 }}
             animate={{ opacity: 1, x: 0, rotate: -15 }}
             transition={{ duration: 1, ease: "easeOut" }}
             className="absolute left-[10%] lg:left-[20%] w-[350px] aspect-[1/1.2] rounded-[3rem] overflow-hidden shadow-2xl z-10"
           >
              <Image 
                src="/team_john_miller_1775061622689.png" 
                alt="Engineer" 
                fill 
                priority
                className="object-cover" 
                sizes="(max-width: 768px) 100vw, 350px" 
              />
           </motion.div>

           {/* Center Large Image */}
           <motion.div 
             initial={{ opacity: 0, y: 100 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="relative w-[450px] aspect-[1/1.2] rounded-[3rem] overflow-hidden shadow-2xl z-20 border-[12px] border-white"
           >
              <Image 
                src="/service-residential.png" 
                alt="Building" 
                fill 
                priority
                className="object-cover" 
                sizes="(max-width: 768px) 100vw, 450px" 
              />
           </motion.div>

           {/* Right Rotated Image */}
           <motion.div 
             initial={{ opacity: 0, x: 100, rotate: 25 }}
             animate={{ opacity: 1, x: 0, rotate: 15 }}
             transition={{ duration: 1, ease: "easeOut" }}
             className="absolute right-[10%] lg:right-[20%] w-[350px] aspect-[1/1.2] rounded-[3rem] overflow-hidden shadow-2xl z-10"
           >
              <Image 
                src="/service-commercial.png" 
                alt="Architecture" 
                fill 
                className="object-cover" 
                sizes="(max-width: 768px) 100vw, 350px" 
              />
           </motion.div>
        </div>

      </div>
    </section>
  );
}
