"use client";

import { motion } from "framer-motion";
import { Hammer, Lightbulb, Palette, Ruler, FlaskConical } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Client Consultation",
    desc: "Understand client vision, lifestyle needs, and budget for a tailored home design.",
    Icon: Hammer, // Representing tools / planning
  },
  {
    num: "02",
    title: "Site Evaluation",
    desc: "Analyze site conditions, zoning, and permits required for construction.",
    Icon: Ruler,
  },
  {
    num: "03",
    title: "Design & Approval",
    desc: "Develop architectural plans and secure client and regulatory approvals.",
    Icon: Palette,
  },
  {
    num: "04",
    title: "Construction Planning",
    desc: "Schedule trades, order materials, and prepare the site for building. Our AI systems help us a lot too.",
    Icon: Lightbulb,
  },
  {
    num: "05",
    title: "Build & Quality Control",
    desc: "Manage construction phases, perform inspections, and ensure standards are met.",
    Icon: FlaskConical, // Representing testing / control
  },
];

export default function WorkProcessSection() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Sticky Title */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#0A1A2F] leading-[1.1] tracking-tight"
            >
              Our captivating <br className="hidden md:block" />
              work process for <br className="hidden md:block" />
              your success
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-500 text-lg leading-relaxed max-w-[400px]"
            >
              We design homes based on your vision, manage permits, coordinate trades, and ensure quality craftsmanship throughout.
            </motion.p>
          </div>

          {/* Right Column: Cards */}
          <div className="lg:col-span-7 space-y-6 pb-24">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
                className="relative bg-[#F4F5F7] rounded-[24px] p-8 md:p-12 flex flex-col sm:flex-row gap-8 overflow-hidden group hover:bg-[#EDEEF0] transition-all duration-300 sticky z-10 border border-white shadow-[0_-10px_40px_-5px_rgba(0,0,0,0.08)]"
                style={{ top: `calc(100px + ${index * 24}px)` }}
              >
                {/* Background Icon */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[20%] text-gray-200/80 group-hover:text-gray-300/80 transition-colors pointer-events-none">
                  <step.Icon 
                    className="w-48 h-48 md:w-64 md:h-64 transform -rotate-12" 
                    strokeWidth={1.5}
                    fill="currentColor"
                  />
                </div>

                {/* Number */}
                <div className="flex-shrink-0 sm:border-r border-gray-300/50 sm:pr-8 flex items-center relative z-10 border-b sm:border-b-0 pb-6 sm:pb-0">
                  <span className="text-4xl md:text-5xl font-medium text-[#0A1A2F]">
                    {step.num}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-center max-w-[360px]">
                  <h3 className="text-xl md:text-[22px] font-medium text-[#0A1A2F] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[15px] md:text-base text-gray-500 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
