"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote, ArrowRight } from "lucide-react";

const reviews = [
  {
    name: "Fatima Noor",
    role: "Principal Architect",
    content: "I was blown away by their ability to balance vision with execution. They didn't just lead the project — they elevated it. Their professionalism, communication, and drive made all the difference.",
    stars: 5,
    logo: "♾️",
    image: "/testimonial-avatar.png"
  },
  {
    name: "Olivia Chen",
    role: "Chief Architect",
    content: "Working with this person was an absolute game-changer for our campaign. They brought not only strategic insights but also a calm, confident leadership style that helped us stay focused and effective.",
    stars: 5,
    logo: "IPSUM",
    image: "/testimonial-avatar-2.png"
  },
  {
    name: "Julian Park",
    role: "Founding Partner",
    content: "Their ability to turn vague ideas into clear, impactful solutions is unmatched. Throughout the process, they showed a rare combination of technical mastery and creative flair that made collaboration a joy.",
    stars: 5,
    logo: "LOGO",
    image: "/team_john_miller_1775061622689.png"
  },
  {
    name: "Marcus Bell",
    role: "Managing Director",
    content: "I was blown away by their ability to balance vision with execution. They didn't just lead the project — they elevated it. Their professionalism, communication, and drive made all the difference.",
    stars: 5,
    logo: "Logoipsum",
    image: "/carlos-operator.png"
  },
  {
    name: "Rina Patel",
    role: "Design Principal",
    content: "Every step of the way, they brought clarity, energy, and results. What stood out most was how effortlessly they adapted to changes and solved problems under pressure. A true professional.",
    stars: 5,
    logo: "Logoipsum",
    image: "/olivia-safety.png"
  },
  {
    name: "Thomas Gat",
    role: "Studio Director",
    content: "Their work ethic is impeccable. They handled complex tasks with grace and offered solutions before problems even appeared. I'd work with them again in a heartbeat.",
    stars: 5,
    logo: "♾️",
    image: "/michael-masonry.png"
  }
];

export default function ReviewsPage() {
  return (
    <main className="flex min-h-screen flex-col items-stretch bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 bg-white shrink text-center">
        <div className="max-w-[1440px] mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h1 className="text-6xl md:text-8xl font-semibold text-[#0A1A2F] tracking-tight">
              Client Reviews
            </h1>
            <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              We take pride in our attention to detail and commitment to customer satisfaction. Whether you require regular maintenance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#F8F9FA] p-10 rounded-[40px] border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all group"
              >
                <div className="space-y-6">
                  {/* Card Header: Avatar + Info + Logo */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative w-14 h-14 rounded-full overflow-hidden">
                        <Image src={review.image} alt={review.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#0A1A2F] text-lg leading-tight">{review.name}</h4>
                        <p className="text-gray-400 text-sm font-medium">{review.role}</p>
                      </div>
                    </div>
                    <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest pt-2">
                       {review.logo}
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-5 h-5 fill-orange-500 text-orange-500" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <div className="space-y-4">
                    <p className="text-gray-500 text-base leading-relaxed">
                      {review.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <CtaSection />


      <Footer />
    </main>
  );
}
