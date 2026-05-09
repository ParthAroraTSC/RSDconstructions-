"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, MapPin, Clock, ArrowRight, Brain, Shield } from "lucide-react";

import CoreValues from "@/components/CoreValues";

export default function CareerPage() {

  return (
    <main className="flex min-h-screen flex-col items-stretch bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 bg-white shrink">
        <div className="max-w-[1440px] mx-auto space-y-16">
          <div className="max-w-4xl space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-semibold text-[#0A1A2F] tracking-tight leading-[0.9]"
            >
              RSD Constructions Careers
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-2xl"
            >
              Driven by an endless curiosity, we offer the freedom to forge new paths and the support to grow at your own pace. Embrace continuous learning and explore the vast opportunities ahead.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="relative w-full aspect-[21/9] rounded-[40px] overflow-hidden shadow-2xl border border-gray-100"
          >
            <Image 
              src="/office-hero.png" 
              alt="RSD Office" 
              fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
              className="object-cover" 
              priority
            />
          </motion.div>
        </div>
      </section>


      {/* Core Values Section */}
      <CoreValues />

      {/* Jobs Grid Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1200px] mx-auto">
          
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-6">
            <h2 className="text-4xl md:text-6xl font-semibold text-[#0A1A2F] tracking-tight">Join in our open roles</h2>
            <p className="text-gray-500 text-lg">Whether you're a strategist, an analyst, or an operations expert, RSD Constructions is a place where your ideas matter.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Electrical Technician",
                desc: "Looking for a skilled Electrical Technician to install, maintain, and repair electrical systems in new construction projects. Candidates should have technical training and at least 2 years of field experience. Must be familiar with local electrical codes.",
                location: "Chicago, IL",
                type: "Contract"
              },
              {
                title: "Construction Laborer",
                desc: "We are hiring Construction Laborers to perform physical labor on-site, including digging, lifting, loading, and assisting skilled tradespeople. No formal education required, but prior experience is preferred. Safety gear will be provided.",
                location: "Tokyo, Japan",
                type: "Full-time"
              },
              {
                title: "Civil Engineer",
                desc: "A motivated and experienced Civil Engineer is needed to manage project planning, design, and implementation. Responsibilities include site inspections, structural analysis, and quality assurance. Proficiency in AutoCAD and project estimation is required.",
                location: "Town, South Africa",
                type: "Full-time"
              },
              {
                title: "Site Supervisor",
                desc: "We are seeking a detail-oriented Site Supervisor to oversee daily operations at our construction sites. The role involves coordinating workers, monitoring progress, ensuring compliance with safety regulations, and reporting directly to the project manager. Strong leadership and communication skills",
                location: "Chicago, IL",
                type: "Paris, France"
              }
            ].map((job, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#F8F9FA] p-10 rounded-2xl border border-gray-50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <h3 className="text-3xl font-semibold text-[#0A1A2F]">{job.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-[15px]">
                    {job.desc}
                  </p>
                  
                  <div className="space-y-3 pt-4">
                    <div className="flex items-center gap-3 text-gray-500 font-medium">
                      <div className="w-5 h-5 rounded-full border-2 border-orange-500 flex items-center justify-center">
                         <div className="w-1 h-1 bg-orange-500 rounded-full" />
                      </div>
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-500 font-medium">
                      <Clock className="w-5 h-5 text-orange-500" />
                      <span>{job.type}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-10">
                   <button className="bg-orange-500 text-white px-8 py-3.5 rounded-full font-semibold text-[15px] hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20 block w-max ml-auto">
                     See Details
                   </button>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>



      {/* CTA Section */}
      <CtaSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
