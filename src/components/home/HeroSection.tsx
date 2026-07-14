"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Calendar, Users, ArrowDownRight, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

// Ultra-Premium Masked Word Reveal Animation
const AnimatedText = ({ text, className, delayOffset = 0 }: { text: string; className?: string, delayOffset?: number }) => {
  const words = text.split(" ");

  return (
    <div className={`flex flex-wrap ${className}`}>
      {words.map((word, wordIndex) => (
        <div key={wordIndex} className="overflow-hidden mr-4 lg:mr-6 pt-8 -mt-8 pb-4 -mb-4 px-2 -mx-2">
          <motion.div
            initial={{ y: "110%", opacity: 0, rotateZ: 3 }}
            animate={{ y: 0, opacity: 1, rotateZ: 0 }}
            transition={{
              duration: 1.4,
              ease: [0.16, 1, 0.3, 1],
              delay: delayOffset + wordIndex * 0.1,
            }}
            className="origin-bottom-left inline-block"
          >
            {word}
          </motion.div>
        </div>
      ))}
    </div>
  );
};

// GSAP Animated Flight Path Component
const PlaneSvgAnimation = () => {
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current || !planeRef.current) return;

    // Calculate total length for drawing effect
    const pathLength = pathRef.current.getTotalLength();

    // Initial reset
    gsap.set(pathRef.current, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    gsap.set(planeRef.current, {
      scale: 0,
      opacity: 0,
      transformOrigin: "center", // Plane is roughly around center of its bbox
    });

    // Draw the path then pop the plane
    const tl = gsap.timeline({ delay: 1.2 });

    tl.to(pathRef.current, {
      strokeDashoffset: 0,
      duration: 2.2,
      ease: "power2.inOut",
    }).to(
      planeRef.current,
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: "back.out(2)",
      },
      "-=0.15" // Sync perfectly with the exact moment the line touches the plane
    );

  }, []);

  return (
    <svg
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[65%] w-[120%] min-w-[700px] max-w-[1000px] z-[-1] pointer-events-none drop-shadow-xl"
      viewBox="0 0 813 301"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        ref={pathRef}
        d="M114.551 105.906C71.5656 79.4079 0.562361 124.905 3.06438 200.407C5.56641 275.908 62.0324 324.404 172.049 281.906C282.066 239.408 684.463 -64.9391 787.052 16.9061C836.566 56.4081 789.052 145.239 782.052 146.906"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        style={{ strokeDasharray: 3000, strokeDashoffset: 3000 }}
      />
      <path
        ref={planeRef}
        d="M727.329 218.339C730.906 221.136 736.082 220.449 738.805 216.815L753.709 196.928L797.079 205.626L804.759 195.805L767.399 178.661L782.74 158.192L794.24 158.664L801.182 149.788L783.897 146.01L776.065 130.145L769.123 139.021L772.353 150.068L756.183 169.889L730.542 137.761L722.862 147.581L741.753 187.577L726.043 206.834C723.172 210.352 723.753 215.542 727.329 218.339Z"
        fill="white"
        style={{ opacity: 0 }}
      />
    </svg>
  );
};

// Content configurations for each tab
const tabContent = {
  flights: {
    bg: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=100&w=2560&auto=format&fit=crop",
    h1Top: "Ascend To",
    h1Bottom: "The Skies",
    desc: "Charter private jets or book first-class cabins to the world's most exclusive destinations.",
  },
  hotels: {
    bg: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=100&w=2560&auto=format&fit=crop",
    h1Top: "Experience",
    h1Bottom: "The Extraordinary",
    desc: "Access the world's most exclusive destinations. Our intelligent concierge designs immaculate journeys tailored precisely to your desires.",
  },
  cabs: {
    bg: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=100&w=2560&auto=format&fit=crop",
    h1Top: "Arrive In",
    h1Bottom: "Absolute Elegance",
    desc: "Seamless premium airport transfers and private chauffeurs ensuring your journey is as luxurious as your destination.",
  },
  ai: {
    bg: "https://images.unsplash.com/photo-1531366936310-6cb1c8304ba5?q=100&w=2560&auto=format&fit=crop",
    h1Top: "Design Your",
    h1Bottom: "Perfect Escape",
    desc: "Let our intelligent concierge curate breathtaking, day-by-day itineraries tailored to your unique travel preferences.",
  },
};

type TabKey = keyof typeof tabContent;

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("flights");

  const tabs = [
    { id: "flights", label: "Flights" },
    { id: "hotels", label: "Hotels" },
    { id: "cabs", label: "Cabs" },
    { id: "ai", label: "AI Itinerary" },
  ] as const;

  const currentContent = tabContent[activeTab];

  return (
    <section className="relative h-[100svh] w-full overflow-hidden flex flex-col justify-between">

      {/* MASSIVE CINEMATIC BACKGROUND - Crossfading on Tab Change */}
      <div className="absolute inset-0 z-0 bg-[#0F172A]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={currentContent.bg}
              alt={currentContent.h1Top}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Dark Overlays for immense contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-transparent pointer-events-none z-10" />
        
        {/* Seamless Blend into next section */}
        <div className="absolute bottom-0 left-0 w-full h-[35vh] bg-gradient-to-t from-[#FAFAFA] via-[#FAFAFA]/80 to-transparent pointer-events-none z-10" />
      </div>

      <div className="relative z-20 w-full flex-1 flex flex-col items-center pt-32 px-4 sm:px-6">

        {/* ULTRA-REALISTIC GLASS SEARCH WIDGET */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="w-full max-w-6xl bg-white/10 backdrop-blur-3xl rounded-[2rem] border border-white/20 shadow-[0_40px_80px_rgba(0,0,0,0.2)] p-2 relative overflow-hidden"
        >
          {/* Active indicator overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center justify-between relative z-10">

            {/* Minimalist Tabs */}
            <div className="flex items-center gap-2 px-4 py-2 md:py-0 w-full md:w-auto shrink-0 overflow-x-auto hide-scrollbar border-b md:border-b-0 border-white/10 md:border-r md:pr-4 mr-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabKey)}
                    className={`relative px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-all whitespace-nowrap rounded-full ${isActive ? "bg-white text-[#0F172A]" : "text-white/60 hover:text-white hover:bg-white/10"
                      }`}
                  >
                    {tab.label}
                    {isActive && tab.id === 'ai' && (
                      <Sparkles className="inline w-3 h-3 ml-1 mb-0.5 text-[#D4AF37]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Input Sections */}
            <div className="flex-1 flex items-center gap-4 lg:gap-6 pl-4 lg:pl-8 pr-4 lg:pr-10 border-l border-white/10 ml-2 lg:ml-6">

              <div className="flex-1 flex flex-col justify-center min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-white/40 shrink-0" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-white/50 truncate">Destination</span>
                </div>
                <input
                  type="text"
                  placeholder="Where to?"
                  className="bg-transparent border-none outline-none text-white placeholder:text-white/60 text-sm lg:text-base font-serif w-full truncate"
                />
              </div>

              {/* Divider */}
              <div className="w-[1px] h-10 bg-white/10 hidden md:block shrink-0" />

              <div className="flex-1 flex flex-col justify-center min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-white/40 shrink-0" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-white/50 truncate">Dates</span>
                </div>
                <input
                  type="text"
                  placeholder="Check in -"
                  className="bg-transparent border-none outline-none text-white placeholder:text-white/60 text-sm lg:text-base font-serif w-full truncate"
                />
              </div>

              {/* Divider */}
              <div className="w-[1px] h-10 bg-white/10 hidden md:block shrink-0" />

              <div className="flex-1 flex flex-col justify-center min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <Users className="w-3.5 h-3.5 text-white/40 shrink-0" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-white/50 truncate">Guests</span>
                </div>
                <input
                  type="text"
                  placeholder="Add guests"
                  className="bg-transparent border-none outline-none text-white placeholder:text-white/60 text-sm lg:text-base font-serif w-full truncate"
                />
              </div>
            </div>

            {/* Luxurious Action Button */}
            <button className="w-full md:w-auto mt-4 md:mt-0 px-8 py-5 bg-[#D4AF37] rounded-2xl flex items-center justify-center gap-3 shrink-0 hover:bg-[#E5C158] hover:shadow-[0_10px_30px_rgba(212,175,55,0.3)] transition-all active:scale-[0.98] group border border-white/20">
              <span className="font-bold tracking-widest uppercase text-xs text-[#0F172A]">Explore</span>
              <Search className="w-4 h-4 text-[#0F172A] group-hover:rotate-90 transition-transform duration-500" />
            </button>

          </div>
        </motion.div>

        {/* JAW-DROPPING ANIMATED TYPOGRAPHY - Triggers on Tab Change */}
        <div className="flex-1 flex flex-col justify-center items-center text-center w-full max-w-7xl relative mt-10">

          <motion.div
            key={`badge-${activeTab}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="mb-8 flex items-center justify-center"
          >
            <div className="w-16 h-[1px] bg-white/30" />
            <span className="mx-6 text-[10px] font-bold uppercase tracking-[0.4em] text-white shadow-black drop-shadow-md">The Pinnacle of Travel</span>
            <div className="w-16 h-[1px] bg-white/30" />
          </motion.div>

          <div key={`title-${activeTab}`} className="flex flex-col items-center pt-4 relative">

            {activeTab === 'flights' && <PlaneSvgAnimation />}

            <AnimatedText
              text={currentContent.h1Top}
              className="text-6xl md:text-[7rem] lg:text-[9rem] leading-[0.9] font-serif text-white tracking-tighter justify-center drop-shadow-2xl"
              delayOffset={0.4}
            />
            <AnimatedText
              text={currentContent.h1Bottom}
              className="text-6xl md:text-[7rem] lg:text-[9rem] leading-[0.9] font-serif text-[#D4AF37] italic justify-center drop-shadow-2xl"
              delayOffset={0.7}
            />
          </div>

          <motion.p
            key={`desc-${activeTab}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}
            className="mt-10 text-lg md:text-xl text-white/90 max-w-2xl font-light leading-relaxed drop-shadow-lg"
          >
            {currentContent.desc}
          </motion.p>
        </div>

      </div>

      {/* LUXURY SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="relative z-20 w-full flex justify-between items-end p-8"
      >
        <div className="hidden md:flex flex-col gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0F172A]">01 / Overview</span>
          <div className="w-12 h-[2px] bg-[#D4AF37]" />
        </div>

        <div className="flex flex-col items-center gap-4 mx-auto md:mx-0">
          <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#0F172A]">Scroll to Discover</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 rounded-full border border-[#0F172A]/20 flex items-center justify-center bg-white/50 backdrop-blur-md"
          >
            <ArrowDownRight className="w-4 h-4 text-[#D4AF37]" />
          </motion.div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0F172A]">ITS Global</span>
        </div>
      </motion.div>

    </section>
  );
}
