"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./Navbar";

export default function HeroSection() {
  return (
    <div className="relative w-full bg-white overflow-hidden">

      {/* Navbar Integration */}
      <Navbar />

      {/* Hero Content */}
      <div className="max-w-[1440px] mx-auto px-6 py-12 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left Column: Text */}
          <div className="lg:col-span-6 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6"
            >
              <h1 className="text-6xl md:text-8xl font-medium text-[#0A1A2F] leading-[1] tracking-tighter">
                Crafting <br />
                <span className="italic font-serif relative">
                  Solid
                  <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 0 100 5" stroke="#0A1A2F" strokeWidth="4" fill="transparent" />
                  </svg>
                </span> <br />
                <span className="font-bold">Foundations</span>
              </h1>
              <p className="text-gray-500 text-xl leading-relaxed max-w-lg font-light">
                From residential builds to commercial projects, we deliver durable, on-time, and high-quality construction solutions tailored to your needs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-8"
            >
              <button className="bg-orange-500 text-white px-10 py-5 rounded-full font-bold flex items-center gap-3 hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/30 text-lg">
                Get a Quote <ArrowRight className="w-5 h-5" />
              </button>

              {/* Social Proof */}
              <div className="flex flex-col gap-2">
                <div className="flex -space-x-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-100 overflow-hidden relative">
                      <Image src={i === 1 ? '/testimonial-avatar.png' : '/testimonial-avatar-2.png'} alt="Client" fill className="object-cover" sizes="48px" />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#0A1A2F]">4.7/5</span>
                  <div className="flex text-orange-500">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="text-sm text-gray-400 font-medium">See all 2300+ reviews</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visuals */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="relative flex gap-6 lg:gap-10">

              {/* Image 1: Engineer */}
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="w-[200px] md:w-[280px] aspect-[4/5] relative rounded-[2rem] overflow-hidden shadow-2xl z-10"
              >
                <Image
                  src="/hero-engineer.png"
                  alt="Engineer"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 200px, 280px"
                />
              </motion.div>

              {/* Image 2: House */}
              <motion.div
                initial={{ opacity: 0, y: -100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="w-[220px] md:w-[320px] aspect-[3/4] relative rounded-[2rem] overflow-hidden shadow-2xl mt-12 lg:mt-24"
              >
                <Image
                  src="/hero-house.png"
                  alt="Residential Architecture"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 220px, 320px"
                />
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-orange-50/50 -z-10 blur-3xl rounded-full" />
            </div>
          </div>

        </div>
      </div>

      {/* Logo Cloud Strip with Continuous Running Animation */}
      <div className="w-full bg-[#F4F5F7] py-16 overflow-hidden relative mt-12 md:mt-24">
        <p className="text-center text-[#0A1A2F] font-medium text-[15px] mb-12">
          Our story of 90% returning clients
        </p>

        <div className="relative flex flex-nowrap overflow-hidden max-w-[1440px] mx-auto">
          <motion.div
            animate={{
              x: [0, -1000],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex items-center gap-16 md:gap-24 pr-16 md:pr-24 whitespace-nowrap opacity-60"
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
            className="flex items-center gap-16 md:gap-24 pr-16 md:pr-24 whitespace-nowrap opacity-60"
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

        {/* Gradient Fades for the edges to blend into grey background */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#F4F5F7] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#F4F5F7] to-transparent z-10 pointer-events-none" />
      </div>

    </div>
  );
}
