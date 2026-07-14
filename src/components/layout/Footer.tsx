"use client";

import { Facebook, Instagram, Linkedin, Twitter, ArrowUp } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAFAFA] pb-8 pt-4 px-4 md:px-8">
      {/* The Floating Frosted Glass Capsule */}
      <footer className="max-w-[90rem] mx-auto bg-white/70 backdrop-blur-3xl border border-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.03),inset_0_2px_10px_rgba(255,255,255,1)] relative overflow-hidden">
        
        {/* Subtle Gold Aura inside the capsule */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse,_rgba(212,175,55,0.04)_0%,_transparent_70%)] pointer-events-none" />

        <div className="relative z-10">
          
          {/* Main Horizontal Symmetrical Navigation */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-4 mb-10">
            
            {/* Left Links */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-8 w-full lg:w-1/3">
              {['Flights', 'Hotels', 'Cabs', 'Packages'].map((item) => (
                <Link key={item} href="#" className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#0F172A]/50 hover:text-[#D4AF37] transition-all hover:scale-105">
                  {item}
                </Link>
              ))}
            </div>

            {/* Center Logo */}
            <div className="w-full lg:w-1/3 flex justify-center shrink-0">
              <Link href="/" className="group">
                <span className="text-4xl font-serif tracking-tighter font-bold text-[#0F172A] group-hover:text-[#D4AF37] transition-colors">
                  Travel<span className="text-[#D4AF37] group-hover:text-[#0F172A] transition-colors">.</span>
                </span>
              </Link>
            </div>

            {/* Right Links */}
            <div className="flex flex-wrap justify-center lg:justify-end items-center gap-8 w-full lg:w-1/3">
              {['Concierge', 'Privacy', 'Terms', 'Cookies'].map((item) => (
                <Link key={item} href="#" className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#0F172A]/50 hover:text-[#D4AF37] transition-all hover:scale-105">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Divider & Legal */}
          <div className="border-t border-[#0F172A]/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Social Icons */}
            <div className="flex gap-5 w-full md:w-1/3 justify-center md:justify-start">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-8 h-8 rounded-full bg-white border border-[#0F172A]/5 flex items-center justify-center text-[#0F172A]/30 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 hover:shadow-[0_5px_15px_rgba(212,175,55,0.1)] transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>

            {/* Copyright Statement */}
            <div className="w-full md:w-1/3 flex justify-center text-center">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#0F172A]/30">
                © 2026 ITS Global <span className="hidden sm:inline mx-2">|</span> <span className="block sm:inline mt-1 sm:mt-0">Architecting Flawless Journeys.</span>
              </p>
            </div>

            {/* Back to Top */}
            <div className="w-full md:w-1/3 flex justify-center md:justify-end">
              <button 
                onClick={scrollToTop}
                className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#0F172A]/40 hover:text-[#D4AF37] transition-colors group"
              >
                Back to Top 
                <span className="w-6 h-6 rounded-full bg-white border border-[#0F172A]/5 flex items-center justify-center group-hover:border-[#D4AF37]/50 transition-colors">
                  <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </button>
            </div>

          </div>

        </div>
      </footer>
    </div>
  );
}
