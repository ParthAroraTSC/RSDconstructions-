"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="relative h-[650px] overflow-hidden group w-full">
      {/* Background Image with Blur/Overlay */}
      <div className="absolute inset-0 z-0">
         <Image 
           src="/cta-bg.png" 
           alt="Project Background" 
           fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
           className="object-cover group-hover:scale-105 transition-transform duration-1000" 
         />
         <div className="absolute inset-0 bg-[#0A1A2F]/70 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-10 max-w-5xl mx-auto"
        >
          <h2 className="text-5xl md:text-8xl font-semibold text-white tracking-tighter leading-[0.9]">
            Ready to Start <br /> Your Project?
          </h2>
          <p className="text-gray-200 text-lg md:text-2xl leading-relaxed max-w-3xl mx-auto opacity-90">
            Let's build something powerful together — fast, reliable, and custom to your needs. Get in touch today and take the first step toward your next big project.
          </p>
          <div className="pt-6 flex justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-3 px-12 py-5 bg-[#FF6B00] text-white rounded-full font-semibold text-xl hover:bg-orange-600 shadow-2xl shadow-orange-500/40 transition-all active:scale-95 whitespace-nowrap">
              Get a Quote <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
