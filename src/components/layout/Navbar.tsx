"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, User, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Flights", href: "#flights" },
    { name: "Hotels", href: "#hotels" },
    { name: "Cabs", href: "#cabs" },
    { name: "Packages", href: "#packages" },
    { name: "AI Itinerary", href: "#itinerary" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-lg shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="ITS Global" 
            className={`h-10 w-auto object-contain transition-all duration-300 hover:opacity-100 ${
              isScrolled ? "brightness-0 opacity-80" : "brightness-0 invert opacity-80 drop-shadow-md"
            }`}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-[11px] font-bold uppercase tracking-[0.15em] transition-colors ${
                isScrolled ? "text-[#0F172A]/70 hover:text-[#D4AF37]" : "text-white/80 hover:text-white drop-shadow-sm"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className={`flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.15em] transition-colors ${
            isScrolled ? "text-[#0F172A]/70 hover:text-[#D4AF37]" : "text-white/80 hover:text-white drop-shadow-sm"
          }`}>
            <Globe className="w-4 h-4" /> EN <ChevronDown className="w-3 h-3" />
          </button>
          <button className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.15em] transition-all premium-shadow ${
            isScrolled 
              ? "bg-[#0F172A] text-white hover:bg-[#0F172A]/90" 
              : "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20"
          }`}>
            <User className="w-4 h-4" /> Sign In
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 transition-colors ${isScrolled ? "text-primary" : "text-white"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-gray-800 py-2 border-b border-gray-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <button className="mt-4 flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-xl text-base font-medium">
                <User className="w-5 h-5" /> Sign In / Register
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
