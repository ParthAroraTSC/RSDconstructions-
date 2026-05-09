"use client";

import Image from "next/image";
import { 
  Building, Home, Leaf, Box, 
  Layout, Armchair, Lightbulb, Palette,
  Home as HomeAdd, Hammer, Paintbrush, Wrench,
  DollarSign, ShieldCheck, Users,
  Scan
} from "lucide-react";

const services = [
  {
    title: "Residential Construction",
    subtitle: "Crafting homes that stand the test of time.",
    image: "/service-residential.png",
    tags: [
      { name: "Urban Projects", icon: Building },
      { name: "Custom Home Builds", icon: Home },
      { name: "Eco-Friendly Homes", icon: Leaf },
      { name: "Modular & Prefab Homes", icon: Box },
    ],
  },
  {
    title: "Interior design",
    subtitle: "Building better — one detail at a time.",
    image: "/service-interior.png",
    tags: [
      { name: "Space Planning", icon: Layout },
      { name: "Furniture Selection", icon: Armchair },
      { name: "Lighting Design", icon: Lightbulb },
      { name: "Material Consultation", icon: Palette },
    ],
  },
  {
    title: "General Contracting",
    subtitle: "Building better — one detail at a time.",
    image: "/service-commercial.png", // reusing existing images
    tags: [
      { name: "Home Additions", icon: HomeAdd },
      { name: "Interior Remodeling", icon: Paintbrush },
      { name: "Exterior Renovations", icon: Hammer },
      { name: "Structural Repairs", icon: Wrench },
    ],
  },
  {
    title: "Project Management",
    subtitle: "Flawless execution from blueprint to final build.",
    image: "/service-residential.png", // reusing since we don't have project management specific
    tags: [
      { name: "Budget Control", icon: DollarSign },
      { name: "Safety Oversight", icon: ShieldCheck },
      { name: "Contractor Coordination", icon: Users },
    ],
  }
];

const featuresList = [
  "Custom layouts",
  "Mid-range finishes",
  "HVAC installation",
  "Interior & exterior work",
  "Permitting assistance"
];

export default function ServicesListSection() {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <h2 className="text-4xl md:text-[44px] font-medium text-[#0A1A2F] tracking-tight">
            The Foundation of Excellence
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-xl mx-auto">
            The Foundation of Excellence We believe in delivering exceptional construction services through a systematic
          </p>
        </div>

        {/* List of Services */}
        <div className="space-y-16">
          {services.map((service, idx) => (
            <div key={idx} className="flex flex-col border-b border-gray-100 pb-16 last:border-0 last:pb-0">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr_1fr] gap-10 lg:gap-16 items-center">
                
                {/* Left: Titles & Tags */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-[22px] font-medium text-[#0A1A2F]">
                      {service.title}
                    </h3>
                    <p className="text-[13px] text-gray-500">
                      {service.subtitle}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    {service.tags.map((tag, tIdx) => (
                      <div 
                        key={tIdx} 
                        className="flex items-center gap-2 px-3 py-1.5 bg-[#F4F5F7] text-gray-600 rounded-md text-[11px] font-medium"
                      >
                        <tag.icon className="w-3 h-3 text-gray-400" strokeWidth={2} />
                        {tag.name}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Center: Image */}
                <div className="relative w-full aspect-[16/9] md:aspect-[3/2] rounded-xl overflow-hidden shadow-sm">
                  <Image 
                    src={service.image}
                    alt={service.title}
                    fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                {/* Right: Features */}
                <div className="lg:pl-8">
                  <h4 className="text-[13px] font-semibold text-[#0A1A2F] mb-4">Features:</h4>
                  <ul className="space-y-3">
                    {featuresList.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-[13px] text-gray-500">
                        <Scan className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
