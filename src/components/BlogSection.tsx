import { ArrowRight, Calendar, LayoutGrid } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BlogSection() {
  const blogs = [
    {
      image: "/blog-1.png",
      date: "15 Jul 2025",
      category: "Interior Design",
      title: "5 Simple Ways to Strengthen Your Home's Foundation",
      excerpt: "Explore how modern construction techniques, sustainable practices, and smart technology are reshaping the building industry stronger.",
    },
    {
      image: "/blog-2.png",
      date: "15 Jul 2025",
      category: "Interior Design",
      title: "What's Coming in the future Building Code Updates?",
      excerpt: "How modern construction techniques, sustainable practices, and smart technology are reshaping the building industry for a safer.",
    },
    {
      image: "/blog-3.png",
      date: "15 Jul 2025",
      category: "Interior Design",
      title: "The Importance of Safety Gear for Worker's",
      excerpt: "Explore how modern construction techniques, sustainable practices, and smart technology are reshaping the building industry.",
    },
  ];

  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
              Construction Insights
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed font-light">
              Stay Informed with the Latest Trends, Tips, and News in the Construction Industry. 
              Our team of skilled professionals is dedicated to exceeding client expectations.
            </p>
          </div>
          <div className="shrink-0 flex items-center h-full">
            <Link 
              href="/blog"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center gap-2 whitespace-nowrap shadow-lg shadow-orange-500/20"
            >
              See All Blog
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div 
              key={index} 
              className="group bg-[#F4F7F8] rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col"
            >
              <div className="relative h-80 w-full overflow-hidden">
                <Image 
                  src={blog.image} 
                  alt={blog.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              
              <div className="p-10 space-y-8 flex-1 flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="flex items-center gap-6 text-sm text-gray-500 font-medium">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      {blog.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-orange-500" />
                      {blog.category}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0A1A2F] group-hover:text-orange-500 transition-colors duration-300 leading-tight">
                    {blog.title}
                  </h3>

                  <p className="text-gray-800 leading-relaxed font-medium line-clamp-3">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="pt-4">
                  <Link 
                    href="#" 
                    className="inline-flex items-center gap-2 text-black font-bold group/link uppercase text-base tracking-widest"
                    style={{ color: '#000000' }}
                  >
                    <span className="relative">
                      Read Blog
                      <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-orange-500 scale-x-0 group-hover/link:scale-x-100 transition-transform duration-300 origin-left" />
                    </span>
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/link:translate-x-1" strokeWidth={6} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
