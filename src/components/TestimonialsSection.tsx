"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const testimonials = [
  {
    image: "/service-residential.png",
    quote: "Super professional and exceeded expectations!",
    text: "They brought a rare combination of vision and skill to the table. What started as a rough idea quickly turned into something polished and powerful. Every step of the way, their drive, creativity, and focus on quality pushed the project to a level beyond what I imagined.",
    author: "Carlos Rivera",
    role: "Construction Supervisor",
    avatar: "/testimonial-avatar.png",
  },
  {
    image: "/service-interior.png",
    quote: "Expertise and innovative solutions",
    text: "RSD Constructions transformed our vision into a reality that surpassed anything we could have imagined. Their team was professional, communicative, and delivered on time without compromising on the intricate details of the design.",
    author: "Emily Roberts",
    role: "Interior Designer",
    avatar: "/testimonial-avatar-2.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const active = testimonials[activeIndex];

  return (
    <section className="w-full py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-24 space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tighter">
            What our clients say about us
          </h2>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-light">
            Our clients appreciate the dedication, expertise, and innovative solutions we bring to every project.
          </p>
        </div>

        {/* Content Box */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Image Side */}
          <div className="w-full lg:w-[45%]">
            <div className="relative aspect-square w-full rounded-[3rem] overflow-hidden shadow-2xl">
              <Image
                src={active.image}
                alt="Client Project"
                fill
                className="object-cover"
                key={active.image}
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>

          {/* Testimonial Side */}
          <div className="w-full lg:w-[55%] space-y-12">
            <div className="space-y-8">
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 leading-[1.1] tracking-tight" key={active.quote}>
                &ldquo;{active.quote}&rdquo;
              </h3>
              <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-light" key={active.text}>
                {active.text}
              </p>
            </div>

            <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-4" key={active.author}>
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src={active.avatar}
                    alt={active.author}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">{active.author}</h4>
                  <p className="text-gray-400 font-semibold uppercase tracking-widest text-[10px]">{active.role}</p>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-4">
                <button
                  onClick={prevTestimonial}
                  className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-orange-500 hover:text-orange-500 transition-all group"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-orange-500 hover:text-orange-500 transition-all group"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
