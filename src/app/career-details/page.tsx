"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { MapPin, Clock, Briefcase, Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CareerDetailsPage() {
  const requirements = [
    "Bachelor's degree in Civil Engineering, Construction Management, or related field.",
    "Minimum 5-7 years of experience in senior project management or site supervision.",
    "Proven track record of managing multi-million dollar construction projects.",
    "Deep understanding of local building codes and safety regulations.",
    "Proficiency in construction management software (AutoCAD, Procore, etc.).",
    "Strong leadership, communication, and problem-solving skills."
  ];

  const responsibilities = [
    "Oversee all aspects of construction projects from planning to completion.",
    "Coordinate with architects, engineers, and sub-contractors to ensure design fidelity.",
    "Manage project budgets, schedules, and resource allocation.",
    "Conduct regular site inspections and ensure compliance with safety standards.",
    "Provide technical guidance and leadership to site teams.",
    "Maintain clear communication with stakeholders regarding project progress."
  ];

  return (
    <main className="flex min-h-screen flex-col items-stretch bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-6xl md:text-8xl font-semibold text-[#0A1A2F] tracking-tight leading-[0.9]"
            >
              Electrical <br /> Technician
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-xl"
            >
              Looking for a skilled Electrical Technician to install, maintain, and repair electrical systems in new construction projects. Candidates should have technical training and at least 2 years of field experience. Must be familiar with local electrical codes.
            </motion.p>
            
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="grid grid-cols-2 md:grid-cols-4 gap-8 py-4"
            >
               {[
                 { label: "Location", value: "Chicago, IL" },
                 { label: "Job Type", value: "Contract" },
                 { label: "Experience", value: "4+ years" },
                 { label: "Salary", value: "$40,000" }
               ].map((item, i) => (
                 <div key={i} className="space-y-1">
                   <p className="text-gray-400 font-semibold uppercase tracking-widest text-sm">{item.label}</p>
                   <p className="text-lg font-semibold text-[#0A1A2F]">{item.value}</p>
                 </div>
               ))}
            </motion.div>

            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
            >
               <button className="bg-orange-500 text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-orange-600 shadow-xl shadow-orange-500/20 transition-all flex items-center gap-2">
                 Apply Now <ArrowRight className="w-5 h-5 -rotate-45" />
               </button>
            </motion.div>
          </div>
          
          <div className="relative flex items-center gap-6 justify-center lg:justify-end">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 40 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               transition={{ duration: 0.8 }}
               className="relative w-[280px] aspect-[4/5] bg-pink-400 rounded-[30px] overflow-hidden shadow-2xl flex items-end justify-center"
             >
                <Image 
                  src="/hero-engineer.png" 
                  alt="Technician" 
                  fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                  className="object-cover opacity-90"
                />
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: -40 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="relative w-[280px] aspect-[4/5] bg-orange-600 rounded-[30px] overflow-hidden shadow-2xl flex items-end justify-center"
             >
                <Image 
                   src="/service-commercial.png" 
                   alt="Technician" 
                   fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                   className="object-cover opacity-90"
                 />
             </motion.div>
          </div>

        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          
          {/* Main Content Box */}
          <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 p-8 md:p-20 space-y-12 overflow-hidden">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-[#0A1A2F]">Overview</h2>
              <p className="text-gray-500 text-lg md:text-xl leading-relaxed">
                At BuildFrame, we are looking for a highly creative, visually strong UI Designer who has a great understanding of modern UI design. The core objective is to design modern web layouts, creating full-fledged templates with trendy interactions in mind. If you're passionate about clean, user-centric, and visually engaging design, we want to hear from you.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-[#0A1A2F]">What You'll Do:</h2>
              <ul className="space-y-6">
                {[
                  "Design complete web templates with a focus on modern layout and user experience",
                  "Create intuitive and visually appealing interfaces based on current design trends",
                  "Apply strong visual hierarchy, typography, spacing, and color theory",
                  "Collaborate with product managers, developers, and other designers",
                  "Ensure design consistency and usability across all components",
                  "Stay current with the latest UI/UX trends and best practices"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-gray-500">
                    <div className="w-1.5 h-1.5 bg-[#0A1A2F] rounded-full mt-2.5 shrink-0" />
                    <span className="text-lg md:text-xl">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-[#0A1A2F]">What We're Looking For:</h2>
              <div className="space-y-4">
                <p className="text-gray-500 text-lg md:text-xl leading-relaxed">
                  Details about the types of personal information collected, such as names, addresses, contact information, and possibly sensitive information related to interior services or projects.
                </p>
                <ul className="space-y-6 pt-4">
                  {[
                    "A strong portfolio showcasing modern UI designs, especially web layouts",
                    "Excellent understanding of color, shapes, white space, and visual hierarchy",
                    "Proficiency in Figma, or similar design tools",
                    "Deep understanding of typography, layout systems, and UX principles",
                    "Experience designing responsive, scalable design systems",
                    "Team player with strong communication and collaboration skills"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-gray-500">
                      <div className="w-1.5 h-1.5 bg-[#0A1A2F] rounded-full mt-2.5 shrink-0" />
                      <span className="text-lg md:text-xl">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-[#0A1A2F]">Why Join BuildFrame:</h2>
              <div className="space-y-6">
                <p className="text-gray-500 text-lg md:text-xl leading-relaxed">
                  Identification of the types of external entities with whom the agency may share personal information. This could include contractors, consultants, vendors, partner organizations, or other government agencies. Explanation of why the agency shares personal information with third parties. This might include facilitating services, conducting research or analysis, collaborating on projects, or complying with legal requirements.
                </p>
                <p className="text-gray-500 text-lg md:text-xl leading-relaxed">
                  Clarity on the specific categories of personal information shared with third parties and limitations on the purposes for which it may be used by those parties.
                </p>
              </div>
            </div>

            <div className="pt-12">
               <button className="bg-orange-500 text-white px-12 py-5 rounded-2xl font-semibold text-xl hover:bg-orange-600 shadow-xl shadow-orange-500/20 transition-all flex items-center gap-2 w-max">
                 Apply Now <ArrowRight className="w-6 h-6" />
               </button>
            </div>
          </div>
        </div>
      </section>


      {/* Footer */}
      <Footer />
    </main>
  );
}
