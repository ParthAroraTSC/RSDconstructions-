"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How long does a typical construction project take?",
    answer: "The duration of a construction project varies depending on the scale and complexity. A standard residential home typically takes 6-12 months, while larger commercial projects can take longer. We provide detailed timelines during the consultation phase."
  },
  {
    question: "Do you provide free estimates or consultations?",
    answer: "Yes, we offer complimentary initial consultations and estimates for all potential projects. We believe in transparency and helping you understand the scope and cost before any commitment."
  },
  {
    question: "Are your projects fully licensed and insured?",
    answer: "Absolutely. RSD Constructions is fully licensed, bonded, and insured. We prioritize safety and compliance with all local building codes and regulations."
  },
  {
    question: "Can I make changes during the construction process?",
    answer: "Yes, we understand that needs may evolve. We have a change-order process to accommodate modifications while keeping you informed about any impacts on timeline or budget."
  },
  {
    question: "What materials do you use for construction?",
    answer: "We use high-quality, sustainable materials sourced from trusted suppliers. Our selection is tailored to ensure durability, efficiency, and aesthetic excellence for every project."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-[#F8F9FA]">
      <div className="max-w-[1000px] mx-auto">
        <div className="bg-white rounded-[32px] p-8 md:p-16 shadow-xl shadow-gray-200/50">
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                <button 
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <span className="text-xl md:text-2xl font-semibold text-[#0A1A2F] leading-tight group-hover:text-orange-500 transition-colors">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 ml-4 w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all">
                    {openIndex === idx ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-6 text-gray-500 text-lg leading-relaxed max-w-3xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
