"use client";

import { ArrowRight, ChevronDown, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/service" },
    { name: "Portfolio", href: "/portfolio" },
    {
      name: "All Pages",
      href: "#",
      hasDropdown: true,
      dropdownItems: [
        { name: "Blog", href: "/blog" },
        { name: "Blog Details (CMS)", href: "/blog-details" },
        { name: "Careers", href: "/career" },
        { name: "Careers Details (CMS)", href: "/career-details" },
        { name: "Team", href: "/team" },
        { name: "Contact", href: "/contact" },
        { name: "Reviews", href: "/reviews" },
      ]
    },
  ];

  return (
    <header className="sticky top-0 w-full bg-white/95 backdrop-blur-xl z-50 border-b border-gray-50/50">
      <nav className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand Logo Group */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="text-[#FF6B00]">
            <Home className="w-7 h-7 fill-current" />
          </div>
          <span className="text-[22px] font-semibold text-[#1A202C] tracking-tight hover:opacity-80 transition-opacity">
            RSD Constructions
          </span>
        </Link>

        {/* Navigation Links - Center Group */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            if (item.hasDropdown) {
               return (
                 <div key={item.name} className="relative group">
                   <button className="text-[15px] transition-all flex items-center gap-1.5 py-4 text-black font-bold hover:text-[#FF6B00]">
                     {item.name}
                     <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-180" />
                   </button>

                   {/* Dropdown Menu */}
                   <div className="absolute top-[90%] left-0 pt-2 w-[220px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-50">
                     <div className="bg-white rounded-xl shadow-xl overflow-hidden py-3 border border-gray-100">
                       {item.dropdownItems?.map((dropItem) => (
                         <Link
                           key={dropItem.name}
                           href={dropItem.href}
                           className="block px-6 py-2.5 text-black hover:text-[#FF6B00] hover:bg-orange-50/50 transition-colors text-[14px] font-bold"
                         >
                           {dropItem.name}
                         </Link>
                       ))}
                     </div>
                   </div>
                 </div>
               );
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                className="text-[15px] transition-all flex items-center gap-1 py-4 text-black font-bold hover:text-[#FF6B00]"
              >
                {item.name}
              </Link>
            );
          })}
        </div>


        {/* Buttons Area */}
        <div className="flex items-center gap-3">
          <Link href="/pricing" className="hidden md:flex px-6 py-2.5 rounded-full border-[1.5px] border-[#1A202C]/20 text-[#1A202C] font-medium text-[15px] hover:border-[#1A202C] transition-all bg-white whitespace-nowrap">
            See Pricing
          </Link>
          <button className="bg-[#FF6B00] text-white px-6 py-2.5 rounded-full font-medium text-[15px] inline-flex items-center justify-center gap-2 hover:bg-orange-600 transition-all shadow-md shadow-orange-500/20 whitespace-nowrap w-fit">
            Get a Quote <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </nav>
    </header>
  );
}
