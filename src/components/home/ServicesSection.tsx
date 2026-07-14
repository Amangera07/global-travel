"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PlaneTakeoff, Hotel, CarFront, Sparkles, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const services = [
  {
    id: "flights",
    title: "Premium Flights",
    description: "Charter private jets or secure first-class cabins with real-time global availability.",
    icon: PlaneTakeoff,
    img: "/services/flights.png",
  },
  {
    id: "hotels",
    title: "Luxury Stays",
    description: "Access the world's most exclusive resorts and private villas, curated for discerning tastes.",
    icon: Hotel,
    img: "/services/hotels.png",
  },
  {
    id: "cabs",
    title: "Private Transfers",
    description: "Seamless white-glove airport pickups and local transit ensuring absolute privacy.",
    icon: CarFront,
    img: "/services/cabs.png",
  },
  {
    id: "ai",
    title: "AI Concierge",
    description: "Plan your entire journey conversationally with our intelligent engine.",
    icon: Sparkles,
    img: "/services/ai.png",
  },
];

export default function ServicesSection() {
  const [itemOffset, setItemOffset] = useState<number>(0);
  const [canvasWidth, setCanvasWidth] = useState(1152); // Default to desktop width
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Auto-play interval
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setItemOffset((o) => o - 1);
    }, 5000); // Auto-advance every 5 seconds
    return () => clearInterval(interval);
  }, [isHovered]);

  // Bulletproof Resize Observer to prevent collapse glitch
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const updateWidth = () => {
      if (canvasRef.current && canvasRef.current.offsetWidth > 100) {
        setCanvasWidth(canvasRef.current.offsetWidth);
      }
    };

    // Initial measurement with a slight delay to ensure CSS has painted
    updateWidth();
    timeoutId = setTimeout(updateWidth, 100);

    window.addEventListener("resize", updateWidth);
    return () => {
      window.removeEventListener("resize", updateWidth);
      clearTimeout(timeoutId);
    };
  }, []);

  // Perimeter Math
  const W = canvasWidth;
  const H = 400; // Canvas Height
  const Rc = 48; // rounded-[3rem] corner radius

  const L_BR_STR = Math.max(0, W / 2 - Rc);
  const L_ARC = (Math.PI * Rc) / 2;
  const L_R_STR = Math.max(0, H - 2 * Rc);
  const L_T_STR = Math.max(0, W - 2 * Rc);
  const L_L_STR = Math.max(0, H - 2 * Rc);
  const L_BL_STR = Math.max(0, W / 2 - Rc);

  // Define the exact perimeter path segments (Counter-Clockwise starting from Bottom Center)
  type Segment = 
    | { type: "line"; len: number; dx: number; dy: number; startX: number; startY: number }
    | { type: "arc"; len: number; cx: number; cy: number; startAng: number; endAng: number };

  const segments: Segment[] = [
    { type: "line", dx: 1, dy: 0, len: L_BR_STR, startX: 0, startY: H / 2 },
    { type: "arc", cx: W / 2 - Rc, cy: H / 2 - Rc, startAng: Math.PI / 2, endAng: 0, len: L_ARC },
    { type: "line", dx: 0, dy: -1, len: L_R_STR, startX: W / 2, startY: H / 2 - Rc },
    { type: "arc", cx: W / 2 - Rc, cy: -H / 2 + Rc, startAng: 0, endAng: -Math.PI / 2, len: L_ARC },
    { type: "line", dx: -1, dy: 0, len: L_T_STR, startX: W / 2 - Rc, startY: -H / 2 },
    { type: "arc", cx: -W / 2 + Rc, cy: -H / 2 + Rc, startAng: -Math.PI / 2, endAng: -Math.PI, len: L_ARC },
    { type: "line", dx: 0, dy: 1, len: L_L_STR, startX: -W / 2, startY: -H / 2 + Rc },
    { type: "arc", cx: -W / 2 + Rc, cy: H / 2 - Rc, startAng: Math.PI, endAng: Math.PI / 2, len: L_ARC },
    { type: "line", dx: 1, dy: 0, len: L_BL_STR, startX: -W / 2 + Rc, startY: H / 2 },
  ];

  const TOTAL_L = segments.reduce((sum, s) => sum + s.len, 0);
  const NUM_ITEMS = 12; // Controls spacing between cards
  const D = TOTAL_L / NUM_ITEMS;

  const getPos = (d: number) => {
    let currentD = ((d % TOTAL_L) + TOTAL_L) % TOTAL_L;
    for (let seg of segments) {
      if (currentD <= seg.len + 0.001) {
        if (seg.type === "line") {
          return {
            x: seg.startX + seg.dx * currentD,
            y: seg.startY + seg.dy * currentD,
          };
        } else {
          const ratio = currentD / seg.len;
          const angle = seg.startAng + ratio * (seg.endAng - seg.startAng);
          return {
            x: seg.cx + Rc * Math.cos(angle),
            y: seg.cy + Rc * Math.sin(angle),
          };
        }
      }
      currentD -= seg.len;
    }
    return { x: 0, y: H / 2 };
  };

  const activeGlobalIndex = Math.round(-itemOffset);
  const currentActiveServiceIndex = ((activeGlobalIndex % 4) + 4) % 4;
  const activeService = services[currentActiveServiceIndex];
  const ActiveIcon = activeService.icon;

  // Render exactly the number of items needed to trace the whole perimeter
  const visibleIndices = Array.from({ length: NUM_ITEMS }).map((_, i) => activeGlobalIndex - Math.floor(NUM_ITEMS / 2) + i);

  const handleNext = () => setItemOffset((o) => o - 1);
  const handlePrev = () => setItemOffset((o) => o + 1);

  return (
    <section 
      id="services" 
      className="relative z-30 bg-[#FAFAFA] pt-4 pb-16 flex flex-col items-center overflow-x-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-6 relative z-30">
        
        {/* Structured Editorial Header */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between mb-20 relative">
          
          {/* Subtle Background Watermark */}
          <div className="absolute -top-10 -left-6 md:-top-16 md:-left-8 text-[8rem] md:text-[10rem] font-serif font-bold text-gray-900/[0.03] leading-none pointer-events-none select-none z-0 tracking-tighter">
            01
          </div>

          {/* Left: Heavy Typography */}
          <div className="flex flex-col relative z-10 max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-[#D4AF37]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">The Collection</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#0F172A] tracking-tight leading-[1.1]">
              Everything you need <br />
              <span className="text-[#D4AF37] italic font-light">for the perfect trip</span>
            </h2>
          </div>

          {/* Right: Architectural Description & Stats */}
          <div className="flex flex-col gap-8 max-w-md mt-12 lg:mt-0 lg:pl-12 lg:border-l border-gray-200 relative z-10">
            <p className="text-gray-500 text-sm md:text-base font-light leading-relaxed">
              Our platform eliminates the friction of travel planning by bringing all your luxury booking needs into one flawless, elegant experience. 
            </p>
            
            {/* Micro Stats / Details */}
            <div className="flex items-center gap-8">
               <div className="flex flex-col gap-1">
                 <span className="text-3xl font-serif text-[#0F172A] leading-none tracking-tight">04</span>
                 <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400">Exclusive Services</span>
               </div>
               <div className="w-[1px] h-10 bg-gray-200" />
               <div className="flex flex-col gap-1">
                 <span className="text-3xl font-serif text-[#0F172A] leading-none tracking-tight">24/7</span>
                 <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400">Global Concierge</span>
               </div>
            </div>
          </div>
        </div>

        {/* Master Canvas & Perimeter Carousel Wrapper */}
        <div 
          ref={canvasRef} 
          className="relative w-full max-w-6xl mx-auto h-[400px]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          
          {/* Master Canvas (z-20) */}
          <div className="absolute inset-0 z-20 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.15)] overflow-hidden bg-[#0F172A]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                {/* Image */}
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221] via-black/40 to-transparent z-10" />
                  <motion.img 
                    initial={{ scale: 1.05, filter: "blur(4px)" }}
                    animate={{ scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    src={activeService.img} 
                    alt={activeService.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Canvas Content */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="absolute bottom-12 left-8 md:bottom-16 md:left-16 z-20"
                >
                  <div className="max-w-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                        <ActiveIcon className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.5} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">Explore Collection</span>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-serif text-white mb-4 tracking-tight">
                      {activeService.title}
                    </h3>
                    <p className="text-white/80 text-sm leading-relaxed font-light mb-8">
                      {activeService.description}
                    </p>
                    <button className="flex items-center justify-center gap-3 bg-[#D4AF37] hover:bg-white text-white hover:text-[#0F172A] px-8 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] transition-all duration-300">
                      Book Now <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>

              </motion.div>
            </AnimatePresence>

            {/* Carousel Controls inside Canvas */}
            <div className="absolute bottom-12 right-8 md:bottom-16 md:right-16 z-30 flex gap-3">
              <button 
                onClick={handlePrev} 
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0F172A] hover:scale-110 transition-all duration-300 shadow-xl"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={handleNext} 
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0F172A] hover:scale-110 transition-all duration-300 shadow-xl"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Perimeter Carousel Track (z-30, absolutely centered) */}
          <div className="absolute top-1/2 left-1/2 z-30">
            {isMounted && visibleIndices.map((globalIdx) => {
              const serviceIndex = ((globalIdx % 4) + 4) % 4;
              const service = services[serviceIndex];
              const ServiceIcon = service.icon;
              const isActive = globalIdx === activeGlobalIndex;
              
              // Calculate distance along the perimeter track
              const d = (itemOffset + globalIdx) * D;
              const pos = getPos(d);

              // Fade out smoothly as they travel up the sides towards the top
              const opacity = pos.y < 50 ? Math.max(0, 1 - ((50 - pos.y) / 100)) : 1;

              return (
                <motion.div
                  key={globalIdx}
                  onClick={() => setItemOffset(-globalIdx)}
                  animate={{ 
                    x: pos.x - 110, // Center card horizontally (width 220px)
                    y: pos.y - 32, // Center card vertically (height 64px)
                    opacity: opacity,
                    scale: isActive ? 1.05 : 0.95,
                    zIndex: isActive ? 40 : 30
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 70, 
                    damping: 16,
                    mass: 0.8
                  }}
                  className={`absolute top-0 left-0 w-[220px] h-[64px] rounded-full flex items-center p-2 pr-6 gap-4 cursor-pointer transition-all duration-500 ${
                    isActive 
                      ? "bg-[#0B1221] border border-[#D4AF37]/40 shadow-[0_15px_30px_rgba(0,0,0,0.15),0_0_20px_rgba(212,175,55,0.15),inset_0_1px_1px_rgba(255,255,255,0.1)]" 
                      : "bg-white/85 backdrop-blur-3xl border-[0.5px] border-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.06),inset_0_1px_2px_rgba(255,255,255,1)] hover:bg-white"
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${
                    isActive 
                      ? "bg-gradient-to-br from-[#FDE68A] to-[#D4AF37] text-[#0F172A] shadow-[0_5px_15px_rgba(212,175,55,0.4)]" 
                      : "bg-gray-50 text-gray-400 shadow-[0_2px_10px_rgba(0,0,0,0.04),inset_0_1px_2px_rgba(255,255,255,1)]"
                  }`}>
                    <ServiceIcon className="w-5 h-5" strokeWidth={isActive ? 2 : 1.5} />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className={`text-[9px] font-bold tracking-widest uppercase transition-colors duration-500 mb-0.5 ${
                      isActive ? "text-[#D4AF37]" : "text-gray-400"
                    }`}>
                      0{serviceIndex + 1}
                    </span>
                    <span className={`text-[13px] font-serif tracking-tight truncate transition-colors duration-500 ${
                      isActive ? "text-white" : "text-[#0F172A]"
                    }`}>
                      {service.title}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
