import { Home } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-white pt-24 pb-8 border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          
          {/* Logo & Intro */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="text-[#FF6B00]">
                {/* Simulated house logo to match buildframe icon */}
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 4L4 18H8V36H32V18H36L20 4Z" fill="#FF6B00" />
                  <path d="M16 36V22H24V36H16Z" fill="#FFFFFF" />
                </svg>
              </div>
              <span className="text-[28px] font-semibold text-[#1A202C] tracking-tight">RSD Constructions</span>
            </Link>
            <p className="text-gray-500 leading-relaxed font-medium text-sm max-w-[280px]">
              Your dream home is within reach! At RSD Constructions, we're committed to making the building process simple.
            </p>
          </div>

        {/* Links Columns */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12 lg:gap-16">
          {/* Main Pages */}
          <div className="space-y-6">
            <h4 className="text-[#0A1A2F] font-bold uppercase tracking-[0.2em] text-[12px]">Main Pages</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">About Us</Link></li>
              <li><Link href="/service" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Service</Link></li>
              <li><Link href="/career" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Careers</Link></li>
              <li><Link href="/portfolio" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Portfolio</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-[#0A1A2F] font-bold uppercase tracking-[0.2em] text-[12px]">Services</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Residential Construction</Link></li>
              <li><Link href="#" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Interior Design</Link></li>
              <li><Link href="#" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Project Management</Link></li>
              <li><Link href="#" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">General Contracting</Link></li>
            </ul>
          </div>

          {/* Utility Pages */}
          <div className="space-y-6">
            <h4 className="text-[#0A1A2F] font-bold uppercase tracking-[0.2em] text-[12px]">Utility Pages</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Style Guide</Link></li>
              <li><Link href="#" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Licenses</Link></li>
              <li><Link href="#" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Change Log</Link></li>
              <li><Link href="#" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Password Portected</Link></li>
              <li><Link href="#" className="text-black font-medium hover:text-[#FF6B00] text-[15px] transition-colors">Error</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[14px] text-gray-500 font-medium">
          © 2025 RSD Constructions. | Made by <span className="text-[#FF6B00] underline cursor-pointer hover:text-orange-600 font-semibold">Electronthemes</span> | Powered by <span className="text-orange-600 cursor-pointer hover:underline">Webflow</span>
        </p>
        
        <div className="flex items-center gap-6 text-[14px] text-gray-500 font-medium">
          <Link href="#" className="hover:text-[#FF6B00] transition-colors">Privacy Policy</Link>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full shrink-0" />
          <Link href="#" className="hover:text-[#FF6B00] transition-colors">Terms & Conditions</Link>
        </div>

        <div className="flex items-center gap-2 border border-gray-100 rounded-md px-3 py-2 bg-white text-[12px] font-semibold text-[#1A202C] shadow-sm cursor-pointer hover:shadow-md transition-all group">
          <div className="w-5 h-5 bg-[#4353FF] rounded flex items-center justify-center group-hover:scale-110 transition-transform">
             <span className="text-white text-[10px] tracking-tighter">W</span>
          </div>
          Made in Webflow
        </div>
      </div>
      </div>
    </footer>
  );
}
