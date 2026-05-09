"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const teamMembers = [
  {
    name: "John Miller",
    role: "Project Manager",
    image: "/team_john_miller_1775061622689.png", // The one I just generated
  },
  {
    name: "Emily Roberts",
    role: "Structural Engineer",
    image: "/hero-engineer.png", // Reuse a nice placeholder
  },
  {
    name: "David Smith",
    role: "Site Supervisor",
    image: "/testimonial-avatar.png",
  },
  {
    name: "Olivia Johnson",
    role: "Architect",
    image: "/testimonial-avatar-2.png",
  },
];

export default function TeamSection() {
  return (
    <section className="w-full py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-bold text-gray-900 tracking-tighter"
          >
            Meet Our Experts
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg md:text-xl leading-relaxed font-light"
          >
            We offer a wide range of roofing services and products from trusted 
            manufacturers. Our professional team provides renovation works of all levels.
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/50 flex flex-col items-stretch group"
            >
              <div className="relative aspect-[1/1.1] w-full overflow-hidden">
                <Image 
                  src={member.image} 
                  alt={member.name} 
                  fill 
                  priority={index < 4}
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              
              {/* Info Area */}
              <div className="p-8 text-center space-y-2">
                <h3 className="text-2xl font-bold text-[#0A1A2F] tracking-tight">{member.name}</h3>
                <p className="text-[#4B5563]/60 font-medium text-base">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
