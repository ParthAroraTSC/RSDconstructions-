import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaSection from "@/components/CtaSection";
import RelatedArticles from "@/components/RelatedArticles";
import Image from "next/image";
import { Calendar, User, Tag } from "lucide-react";

export const metadata = {
  title: 'Blog Details | RSD Constructions',
  description: 'Detailed insights on our latest construction and architecture work.',
}

export default function BlogDetailsPage() {
  return (
    <main className="flex min-h-screen flex-col items-stretch justify-between bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Blog Details Content */}
      <article className="max-w-[1440px] mx-auto px-6 py-24 w-full">
        <div className="max-w-[1000px] mx-auto">
          {/* Article Header */}
          <header className="mb-12 space-y-6 text-center">
            <div className="flex items-center justify-center gap-6 text-[14px] font-medium text-gray-500 uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-orange-500" />
                15 Jul 2025
              </span>
              <span className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-orange-500" />
                Interior Design
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-semibold text-[#0A1A2F] leading-tight">
              Building Solutions for a Better Tomorrow
            </h1>
            <p className="text-gray-500 text-lg md:text-xl max-w-3xl mx-auto">
              Explore how modern construction techniques, sustainable practices, and smart technology are reshaping the building industry stronger.
            </p>
          </header>

          {/* Hero Image */}
          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden mb-16 shadow-2xl">
            <Image 
              src="/hero-house.png" 
              alt="Building Solutions" 
              fill 
              priority
              className="object-cover" 
              sizes="(max-width: 1440px) 100vw, 1000px"
            />
          </div>

          {/* Article Content Body */}
          <div className="space-y-12 text-gray-500 text-lg leading-relaxed">
            
            <section className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1A2F]">Construction Introduction</h2>
              <p>
                Construction projects today face more challenges than ever before, from rising material costs to tighter timelines and complex client demands. Modern builders must balance speed with quality, ensuring structures are safe, durable, and built to last. Whether it's a small home extension or a massive commercial facility, good planning is the foundation of every successful build. Skilled teams, efficient machinery, and the right materials all contribute to delivering a project on time and on budget. In this changing landscape, professional construction firms.
              </p>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1A2F]">Modern Techniques</h2>
              <p>
                New construction techniques are transforming how buildings are designed and built. For example, prefabricated concrete panels and modular systems save valuable time on site while maintaining structural strength. Advanced machinery such as automated brick-laying robots are improving speed and reducing human error. Construction companies are also adopting digital planning tools, including 3D modeling and Building Information Modeling (BIM), to coordinate projects more effectively. These innovations help reduce waste, lower costs, and minimize project delays. As the industry evolves, staying updated with modern techniques.
              </p>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1A2F]">Steps to Build Sustainably</h2>
              <p>
                These innovations help reduce waste, lower costs, and minimize project delays. If you want to build a greener project, follow these steps:
              </p>
              <ul className="list-decimal pl-6 space-y-3 font-medium text-[#0A1A2F]">
                <li>Plan with sustainability in mind</li>
                <li>Select certified green materials</li>
                <li>Hire skilled eco-conscious contractors</li>
                <li>Reduce waste during construction</li>
                <li>Use smart home technology for efficiency</li>
              </ul>
            </section>

            <section className="space-y-8 pt-8">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1A2F]">The Future of Construction</h2>
              <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-lg">
                <Image 
                  src="/hero-engineer.png" 
                  alt="Future of Construction" 
                  fill 
                  className="object-cover" 
                  sizes="(max-width: 1440px) 100vw, 1000px"
                />
              </div>
              <p>
                Looking forward, construction will continue to grow smarter and more sustainable. Green materials, energy-efficient designs, and smart building systems will shape the way we live and work in the next decade. Safety will also remain a top priority, with stricter standards and advanced protective equipment keeping workers secure on-site. At the same time, construction companies will need to invest in skilled labor and technology to stay competitive in a rapidly changing market. With collaboration, innovation, and a focus on quality, the future of construction looks.
              </p>

            </section>

            <section className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1A2F]">Construction Techniques</h2>
              <p>
                Construction projects today face more challenges than ever before, from rising material costs to tighter timelines and complex client demands. Modern builders must balance speed with quality, ensuring structures are safe, durable, and built to last. Whether it's a small home extension or a massive commercial facility, good planning is the foundation of every successful build. Skilled teams, efficient machinery, and the right materials all contribute to delivering a project on time and on budget. In this changing landscape, professional construction firms.
              </p>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1A2F]">Design Innovations</h2>
              <ul className="list-disc pl-6 space-y-3 font-medium text-[#0A1A2F]">
                <li>Use low-VOC paints to improve indoor air quality and reduce chemical</li>
                <li>Consider green roofing to manage storm water and reduce heat</li>
                <li>Install energy-efficient windows to limit heat gain and loss</li>
                <li>Optimize site orientation to maximize natural light</li>
                <li>Invest in rainwater harvesting systems for landscape irrigation</li>
              </ul>
            </section>

            <section className="space-y-8 pt-8">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1A2F]">Why Sustainable Construction Matters</h2>
              <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-lg">
                <Image 
                  src="/service-commercial.png" 
                  alt="Sustainable Construction Matters" 
                  fill 
                  className="object-cover" 
                  sizes="(max-width: 1440px) 100vw, 1000px"
                />
              </div>
              <p>
                New technologies are making sustainable construction more practical than ever. Builders can now source recycled materials that maintain the strength and durability of traditional supplies while dramatically lowering their environmental impact. Smart building systems, like automated lighting and energy-efficient HVAC, help reduce power consumption without sacrificing comfort.
              </p>
              <p>
                Innovations in insulation, window glazing, and roofing systems also play a vital role in keeping buildings thermally efficient. Even site planning has evolved to optimize natural sunlight and airflow, cutting down the need for artificial heating or cooling. All of these features come together to make sustainable construction.
              </p>
            </section>

            <div className="space-y-12">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-[#0A1A2F]">1. Maintain Proper Drainage</h3>
                <p>
                  Water is one of the biggest threats to any foundation. If water pools around your home, it can seep into the soil, causing it to expand and put pressure on the structure. Over time, this can lead to cracks and settlement. Make sure your gutters are clean, downspouts extend far enough, and the yard slopes away from the foundation to protect your home. Even if your foundation seems solid, problems can hide beneath the surface. Hiring a qualified inspector every few years can reveal early warning signs of settlement, moisture damage, or shifting that you might miss. Investing in inspections can save you from major structural.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-[#0A1A2F]">2. Repair Cracks Early</h3>
                <p>
                  Small cracks may seem harmless, but they can quickly grow into much larger structural problems if ignored. Regularly inspect your foundation for visible cracks or shifting, and seal them as soon as possible. Early repairs are far more affordable than a full foundation rebuild down the line. Before you build or renovate, it's essential to understand what kind of soil supports your foundation. Some soils expand or shrink dramatically with moisture, putting stress on the structure. Compacted, tested soil with good bearing capacity will prevent shifting and sinking, ensuring a long-lasting foundation.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-[#0A1A2F]">3. Use Quality Materials</h3>
                <p>
                  The strength of your foundation starts with the quality of its materials. Always choose high-grade concrete and strong steel reinforcement to avoid weak spots or premature failure. Cheap or poorly mixed materials might save money upfront but can cost you far more in repairs later. Before you build or renovate, it's essential to understand what kind of soil supports your foundation. Some soils expand or shrink dramatically with moisture, putting stress on the structure.
                </p>
              </div>
            </div>

            <section className="space-y-6 pt-12 border-t border-gray-100">
              <h2 className="text-3xl font-semibold text-[#0A1A2F]">Conclusion</h2>
              <p>
                Protecting your home's foundation is one of the smartest investments you can make as a homeowner. By following these simple steps—from maintaining good drainage to scheduling regular inspections—you can avoid costly repairs and keep your house strong for years to come. A solid foundation supports not only the structure itself but also your peace of mind. Start taking action today.
              </p>
              <p>
                By choosing quality materials and working with trusted professionals, you ensure that your home can stand up to the challenges of time and weather. Remember, a small investment in prevention now can save thousands later. Stay proactive, stay informed, and build with confidence for a safer tomorrow.
              </p>
            </section>

          </div>
        </div>
      </article>

      {/* Related Articles Section */}
      <RelatedArticles />

      {/* CTA Section */}
      <CtaSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
